import json, re, shutil
from pathlib import Path
from PIL import Image

SITE = Path(r"E:\Project\мой сайт 2")
BASE = Path(r"D:\ДОУ логопед Флорко Е.Н\Сухова. Диагностика 3-4 года")
ZV = [BASE / "слушать интересно ч1" / "звуки", BASE / "слушать интересно ч2" / "звуки"]
IMG_SRC = BASE / "картинки 1-2"
SND_DST = SITE / "assets" / "sounds" / "attn"
IMG_DST = SITE / "картинки"

pat = re.compile(r"^(\d{1,3})\s*(.*)$")
sounds = {}
for d in ZV:
    for f in d.glob("*.mp3"):
        m = pat.match(f.stem.strip())
        if not m:
            continue
        n = int(m.group(1))
        t = m.group(2).strip()
        if 1 <= n <= 99 and t:
            sounds[n] = t

missing = [n for n in range(1, 100) if n not in sounds]
print("parsed", len(sounds), "missing:", missing)

old = (SITE / "js" / "attn-sounds.js").read_text(encoding="utf-8")
old_items = json.loads(re.search(r"window\.ATTN_SOUNDS = (\[.*\]);", old, re.S).group(1))
emoji_by_title = {}
for it in old_items:
    emoji_by_title.setdefault(it["t"].strip().lower(), it.get("e", ""))

MANUAL = {
    "коза": "🐐", "осел": "🫏", "волк": "🐺", "медведь": "🐻", "кошка шипит": "🐱",
    "слон": "🐘", "ягуар": "🐆", "обезьянки": "🐒", "мышь": "🐭", "змея": "🐍",
    "жаба": "🐸", "кит": "🐳", "дельфин": "🐬", "тюлень": "🦭", "индюк": "🦃",
    "гусь": "🪿", "цыпленок": "🐤", "утка": "🦆", "попугай": "🦜", "орел": "🦅",
    "дятел": "🐦", "голубь": "🕊️", "соловей": "🐦", "филин": "🦉", "кукушка": "🐦",
    "комар": "🦟", "шмель": "🐝", "стрекоза": "🪰", "сверчок": "🦗", "мухи": "🪰",
    "гармонь": "🪗", "скрипка": "🎻", "маракас": "🪇", "гитара": "🎸", "балалайка": "🪈",
    "флейта": "🪈", "арфа": "🎼", "рояль": "🎹", "саксофон": "🎷",
}

items = []
noemoji = []
for n in range(1, 100):
    t = sounds[n]
    e = emoji_by_title.get(t.lower()) or MANUAL.get(t.lower(), "")
    if not e:
        noemoji.append(t)
    items.append({"f": "a%03d.mp3" % n, "t": t, "e": e})
print("no emoji:", noemoji)

copied = 0
for d in ZV:
    for f in d.glob("*.mp3"):
        m = pat.match(f.stem.strip())
        if not m:
            continue
        n = int(m.group(1))
        if 1 <= n <= 99 and m.group(2).strip():
            shutil.copy2(f, SND_DST / ("a%03d.mp3" % n))
            copied += 1
print("sounds copied:", copied)

resized = 0
for n in range(1, 100):
    src = IMG_SRC / ("%d.jpg" % n)
    im = Image.open(src).convert("RGB")
    w, h = im.size
    if max(w, h) > 900:
        sc = 900 / max(w, h)
        im = im.resize((round(w * sc), round(h * sc)), Image.LANCZOS)
    im.save(IMG_DST / ("a%03d.jpg" % n), "JPEG", quality=82)
    resized += 1
print("images written:", resized)

js = "window.ATTN_SOUNDS = " + json.dumps(items, ensure_ascii=False, separators=(",", ":")) + ";\n"
(SITE / "js" / "attn-sounds.js").write_text(js, encoding="utf-8")

img_map = {it["f"]: "картинки/" + ("a%03d.jpg" % int(it["f"][1:4])) for it in items}
imjs = "window.ATTN_IMG = " + json.dumps(img_map, ensure_ascii=False, indent=0) + ";\n"
(SITE / "js" / "attn-images.js").write_text(imjs, encoding="utf-8")
print("js rewritten")
