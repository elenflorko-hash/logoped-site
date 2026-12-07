# -*- coding: utf-8 -*-
"""Генерация коротких MP3-озвучек для тренажёра «Поймай звук» (edge-tts + ffmpeg-обрезка тишины)."""
import asyncio
import math
import os
import struct
import subprocess
import sys
import tempfile
import wave

import edge_tts
import imageio_ffmpeg

FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.normpath(os.path.join(HERE, "..", "assets", "homework", "audio_phonetics"))
VOICE = "ru-RU-SvetlanaNeural"
RATE = "+12%"
PITCH = "+4Hz"
TTS_TIMEOUT = 25
TTS_TRIES = 8

# key -> (candidates, mode)  mode: "first" = первый кандидат, "short" = самый короткий, "long" = самый длинный (<=1.4с)
# «ш-ш-ш» у edge-tts отдаёт пустой поток (NoAudioReceived), поэтому для sh первым идёт «шшш».
CONSO = {
    "s":   (["ссс", "с-с-с"], "first"),
    "z":   (["з-з-з", "ззз"], "first"),
    "sh":  (["шшш", "ш-ш-ш", "шу-шу-шу"], "first"),
    "sch": (["щ-щ-щ", "щу"], "first"),
    "zh":  (["ж-ж-ж", "жжж"], "first"),
    "ts":  (["ц", "ц-ц"], "short"),
    "ch":  (["ч", "ч-ч"], "short"),
    "k":   (["к", "к-к"], "short"),
    "p":   (["п", "п-п"], "short"),
    "t":   (["т", "т-т"], "short"),
    "b":   (["б", "б-б"], "short"),
    "d":   (["д", "д-д"], "short"),
    "m":   (["м-м", "ммм", "м-м-м"], "long"),
    "n":   (["н-н", "ннн", "н-н-н"], "long"),
    "v":   (["в-в", "ввв", "в-в-в"], "long"),
    "r":   (["ррр", "р-р", "р-р-р"], "long"),
    "l":   (["л-л", "ллл", "л-л-л"], "long"),
}
SYLL = ["са", "со", "су", "сы", "ас", "ос", "ша", "шо", "шу", "шы", "аш", "ош",
        "за", "зо", "зу", "зы", "аз", "оз", "цу", "щи", "жа", "ши"]
WORDS = ["миска", "мишка", "крыса", "крыша", "каска", "кашка", "маска", "Машка",
         "усы", "уши", "басня", "башня", "коза", "коса", "роза", "роса",
         "зуб", "суп", "зайка", "сайка"]

SYL_KEY = {
    "са": "sa", "со": "so", "су": "su", "сы": "sy", "ас": "as", "ос": "os",
    "ша": "sha", "шо": "sho", "шу": "shu", "шы": "shy", "аш": "ash", "ош": "osh",
    "за": "za", "зо": "zo", "зу": "zu", "зы": "zy", "аз": "az", "оз": "oz",
    "цу": "cu", "щи": "shchi", "жа": "zha", "ши": "shi",
}
WRD_KEY = {
    "миска": "miska", "мишка": "mishka", "крыса": "krisa", "крыша": "krysha",
    "каска": "kaska", "кашка": "kashka", "маска": "maska", "Машка": "mashka",
    "усы": "usy", "уши": "ushi", "басня": "basnya", "башня": "bashnya",
    "коза": "koza", "коса": "kosa", "роза": "roza", "роса": "rosa",
    "зуб": "zub", "суп": "sup", "зайка": "zaika", "сайка": "saika",
}


async def tts_to_mp3(text, path, retries=TTS_TRIES):
    for attempt in range(retries):
        try:
            com = edge_tts.Communicate(text, VOICE, rate=RATE, pitch=PITCH)
            await asyncio.wait_for(com.save(path), TTS_TIMEOUT)
            if os.path.getsize(path) > 500:
                return True
        except Exception as e:
            if attempt == retries - 1:
                print("FAIL tts", repr(text), type(e).__name__, e, flush=True)
        await asyncio.sleep(min(10.0, 1.2 * (attempt + 1)))
    return False


def decode_wav(mp3, wav):
    r = subprocess.run([FFMPEG, "-y", "-loglevel", "error", "-i", mp3,
                        "-ar", "24000", "-ac", "1", "-sample_fmt", "s16", wav],
                       capture_output=True)
    return r.returncode == 0


def trim_silence(wav_in, wav_out, thresh=280, win_ms=40, pad_head_ms=35, pad_tail_ms=80):
    with wave.open(wav_in, "rb") as w:
        rate = w.getframerate()
        n = w.getnframes()
        raw = w.readframes(n)
    samples = struct.unpack("<%dh" % n, raw)
    win = max(1, int(rate * win_ms / 1000))
    first, last = None, None
    for i in range(0, n, win):
        seg = samples[i:i + win]
        rms = math.sqrt(sum(x * x for x in seg) / len(seg))
        if rms > thresh:
            if first is None:
                first = i
            last = i + len(seg)
    if first is None:
        first, last = 0, n
    first = max(0, first - int(rate * pad_head_ms / 1000))
    last = min(n, last + int(rate * pad_tail_ms / 1000))
    with wave.open(wav_out, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(rate)
        w.writeframes(struct.pack("<%dh" % (last - first), *samples[first:last]))
    return (last - first) / rate


def encode_mp3(wav, mp3):
    r = subprocess.run([FFMPEG, "-y", "-loglevel", "error", "-i", wav,
                        "-codec:a", "libmp3lame", "-b:a", "48k", mp3],
                       capture_output=True)
    return r.returncode == 0


async def gen_item(key, texts, mode):
    cands = []
    for text in texts:
        tmp = os.path.join(TMPD, "raw.mp3")
        wav1 = os.path.join(TMPD, "raw.wav")
        wav2 = os.path.join(TMPD, "cut.wav")
        dst = os.path.join(OUT, key + ".mp3")
        alt = os.path.join(TMPD, "alt.mp3")
        if not await tts_to_mp3(text, tmp):
            continue
        if not decode_wav(tmp, wav1):
            print("FAIL decode", key, repr(text))
            continue
        dur = trim_silence(wav1, wav2)
        target = alt if len(texts) > 1 else dst
        if not encode_mp3(wav2, target):
            print("FAIL encode", key, repr(text))
            continue
        cands.append((text, dur, target))
    if not cands:
        return None
    if mode == "first":
        best = cands[0]
    elif mode == "short":
        best = min(cands, key=lambda c: c[1])
    else:  # long but <=1.4s
        ok = [c for c in cands if c[1] <= 1.4]
        best = max(ok or cands, key=lambda c: c[1])
    dst = os.path.join(OUT, key + ".mp3")
    if best[2] != dst:
        with open(best[2], "rb") as f:
            data = f.read()
        with open(dst, "wb") as f:
            f.write(data)
    return best


def variants(word):
    """Основной текст + запасные варианты: edge-tts иногда отдаёт пустой поток на коротком слове."""
    return [word, word[:1].upper() + word[1:], word + "!"]


def main():
    global TMPD
    os.makedirs(OUT, exist_ok=True)
    TMPD = tempfile.mkdtemp(prefix="phon_")
    items = []
    for key, (texts, mode) in CONSO.items():
        items.append((key, texts, mode))
    for w in SYLL:
        items.append((SYL_KEY[w], variants(w), "first"))
    for w in WORDS:
        items.append((WRD_KEY[w], variants(w), "first"))
    failed, results = [], []
    for key, texts, mode in items:
        dst = os.path.join(OUT, key + ".mp3")
        if os.path.exists(dst) and os.path.getsize(dst) > 500:
            results.append((key, "(cached)", 0.0))
            print("%-10s cached" % key, flush=True)
            continue
        best = asyncio.run(gen_item(key, texts, mode))
        if best is None:
            failed.append((key, texts, mode))
            print("%-10s FAIL (повтор позже)" % key, flush=True)
        else:
            results.append((key, best[0], round(best[1], 2)))
            print("%-10s %-8s %5.2fs  из %r" % (key, "ok", best[1], best[0]), flush=True)
    for key, texts, mode in list(failed):
        print("-- second pass:", key, flush=True)
        best = asyncio.run(gen_item(key, texts, mode))
        if best is None:
            continue
        failed.remove((key, texts, mode))
        results.append((key, best[0], round(best[1], 2)))
        print("%-10s %-8s %5.2fs  из %r" % (key, "ok*", best[1], best[0]), flush=True)
    print("---- done:", len(results), "files, failed:", [f[0] for f in failed] or "none", flush=True)
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
