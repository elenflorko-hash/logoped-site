# -*- coding: utf-8 -*-
import os, re, html, json, subprocess
import imageio_ffmpeg

SRC = r"C:\Users\Лена\Desktop\Звуки для нейрогимнастики\Звуки всего"
DST = r"E:\Project\мой сайт 2\assets\sounds\attn"
MAN = r"E:\Project\мой сайт 2\js\attn-sounds.js"
MAP = json.load(open(r"E:\Project\мой сайт 2\outputs\emoji_map.json", encoding="utf-8"))
FF = imageio_ffmpeg.get_ffmpeg_exe()
os.makedirs(DST, exist_ok=True)

EXCL = re.compile(u"кала[шs]|автомат|сирен|скорая|бензопил|отбойн|столкновени|визг торм|гром|петард", re.I)
UNKNOWN = re.compile(r"^\d{3,}$|^[0-9a-f]{12,}$", re.I)
TRANS = {
    "olen": u"Олень", "vorona": u"Ворона", "zvuk-kozy1": u"Звук козы",
    "church_bells1702313152": u"Колокольный звон",
    "ding_dong_single": u"Дверной звонок динь-донь",
    "dolphin-chirping_g1t1lpn_": u"Писк дельфина",
}

def title_of(name):
    stem = os.path.splitext(name)[0]
    if stem.lower() in TRANS:
        return TRANS[stem.lower()]
    t = html.unescape(stem).replace("&quot;", " ").replace("_", " ")
    t = re.sub(r"^\d+\s*", "", t)
    t = re.sub(u"№\\s*\\d+", "", t)
    t = re.sub(r"\s+", " ", t).strip(" ,.")
    return (t[:60] if t else stem)

def emoji_of(title):
    low = title.lower()
    for k, e in MAP:
        if k in low:
            return e
    return u"❓"

items = []
skipped = []
files = sorted(os.listdir(SRC))
for name in files:
    stem = os.path.splitext(name)[0]
    if not name.lower().endswith((".mp3", ".wav")):
        continue
    title = title_of(name)
    if UNKNOWN.match(stem) or EXCL.search(title):
        skipped.append(name)
        continue
    n = len(items) + 1
    out = "s%03d.mp3" % n
    dst = os.path.join(DST, out)
    cmd = [FF, "-y", "-v", "error", "-i", os.path.join(SRC, name),
           "-t", "10", "-af", "loudnorm=I=-16:TP=-1.5:LRA=11",
           "-ar", "44100", "-ac", "1", "-b:a", "128k", dst]
    r = subprocess.run(cmd, capture_output=True, text=True, errors="replace")
    if r.returncode != 0 or not os.path.exists(dst) or os.path.getsize(dst) < 3000:
        skipped.append(name + " (encode)")
        if os.path.exists(dst):
            os.remove(dst)
        continue
    items.append({"f": out, "t": title, "e": emoji_of(title)})
    print(n, name, "->", out, "|", title, items[-1]["e"])

with open(MAN, "w", encoding="utf-8") as f:
    f.write("// автогенерация: outputs/make_attn_sounds.py — звуки для игры «Слуховое внимание»\n")
    f.write("window.ATTN_SOUNDS = " + json.dumps(items, ensure_ascii=False, indent=0) + ";\n")

total = sum(os.path.getsize(os.path.join(DST, i["f"])) for i in items)
print("DONE:", len(items), "files,", total // 1024, "KB; skipped:", len(skipped))
for s in skipped:
    print("SKIP:", s)
