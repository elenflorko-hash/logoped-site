import json, re, shutil
from pathlib import Path

SITE = Path(r"E:\Project\мой сайт 2")
SRC_IMGS = Path(r"D:\ДОУ логопед Флорко Е.Н\Сухова. Диагностика 3-4 года\картинки 1-2")
IMG_JS = SITE / "js" / "attn-images.js"
DST = SITE / "картинки"

raw = IMG_JS.read_text(encoding="utf-8")
m = re.search(r"window\.ATTN_IMG\s*=\s*(\{.*?\});", raw, re.S)
cur = json.loads(m.group(1))

restore = {
 "s028.mp3": "assets/homework/sounds/s028.png",
 "s040.mp3": "assets/homework/sounds/s040.png",
 "s038.mp3": "картинки/gen_s038.png",
}
assign = {
 "s030.mp3": "12.jpg",
 "s058.mp3": "27.jpg",
 "s073.mp3": "45.jpg",
 "s076.mp3": "48.jpg",
 "s132.mp3": "52.jpg",
 "s205.mp3": "57.jpg",
 "s106.mp3": "78.jpg",
 "s111.mp3": "83.jpg",
 "s135.mp3": "97.jpg",
}
for f, img in assign.items():
    code = f.replace(".mp3", "")
    dst_name = "src_" + code + ".jpg"
    shutil.copy2(SRC_IMGS / img, DST / dst_name)
    cur[f] = "картинки/" + dst_name

for f in cur:
    pass
cur.update(restore)

for code in ("s028", "s040", "s038"):
    p = DST / ("src_" + code + ".jpg")
    if p.exists():
        p.unlink()

lines = ["// картинка-ответ для звука в игре «Слуховое внимание»; отсутствующие звуки показываются эмодзи",
         "window.ATTN_IMG = {"]
for k in sorted(cur):
    lines.append(f'{json.dumps(k, ensure_ascii=False)}: {json.dumps(cur[k], ensure_ascii=False)},')
lines[-1] = lines[-1].rstrip(",")
lines.append("};")
IMG_JS.write_text("\n".join(lines) + "\n", encoding="utf-8")

# verify all referenced images exist
bad = []
for k, v in cur.items():
    p = SITE / v
    if not p.exists():
        bad.append((k, v))
print("map entries:", len(cur))
print("broken refs:", bad)

SOUNDS_JS = SITE / "js" / "attn-sounds.js"
m2 = re.search(r"=\s*(\[.*\])\s*;?\s*$", SOUNDS_JS.read_text(encoding="utf-8").strip(), re.S)
sounds = json.loads(m2.group(1))
missing = [{"f": s["f"], "t": s["t"]} for s in sounds if s["f"] not in cur]
print("still missing:", len(missing))
with open(SITE / "outputs" / "attn_gen_list.json", "w", encoding="utf-8") as fh:
    json.dump(missing, fh, ensure_ascii=False, indent=1)
