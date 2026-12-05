import json, re, shutil, unicodedata
from pathlib import Path

SITE = Path(r"E:\Project\мой сайт 2")
SRC_IMGS = Path(r"D:\ДОУ логопед Флорко Е.Н\Сухова. Диагностика 3-4 года\картинки 1-2")
TXT = SITE / "outputs" / "missing_attn_images.txt"
SOUNDS_JS = SITE / "js" / "attn-sounds.js"
IMG_JS = SITE / "js" / "attn-images.js"
DST = SITE / "картинки"

raw = SOUNDS_JS.read_text(encoding="utf-8")
m = re.search(r"=\s*(\[.*\])\s*;?\s*$", raw.strip(), re.S)
sounds = json.loads(m.group(1))

def norm(s):
    s = s.strip().lower().replace("ё", "е")
    s = re.sub(r"\s+", " ", s)
    return s

by_title = {}
for s in sounds:
    by_title.setdefault(norm(s["t"]), []).append(s)

entries = []
for line in TXT.read_text(encoding="utf-8").splitlines():
    if not line.strip():
        continue
    img, title = line.split("\t")
    entries.append((img, title))
    entries = [(i, t) for i, t in entries if not i.split("/")[-1].startswith("gen_")]

added = {}      # sound file -> image url
problems = []
for img, title in entries:
    if img.startswith("gen_"):
        continue
    fname = img.split("/")[-1]
    key = norm(title)
    cands = by_title.get(key)
    if not cands:
        cands = [s for k, v in by_title.items() if key in k or k in key for s in v]
    if not cands:
        problems.append(("NO_SOUND", img, title))
        continue
    if len(cands) > 1:
        codes = [s["f"] for s in cands]
        problems.append(("AMBIG", img, title, codes))
    s = min(cands, key=lambda x: x["f"])
    dst_name = "src_" + s["f"].replace(".mp3", "") + ".jpg"
    src = SRC_IMGS / fname
    if not src.exists():
        problems.append(("NO_FILE", img, title))
        continue
    shutil.copy2(src, DST / dst_name)
    added[s["f"]] = "картинки/" + dst_name

gen6 = ["s051", "s059", "s075", "s192", "s196", "s245"]
for g in gen6:
    added[g + ".mp3"] = "картинки/gen_" + g + ".png"

# rewrite attn-images.js preserving existing entries, adding new ones
m2 = re.search(r"window\.ATTN_IMG\s*=\s*(\{.*?\});", IMG_JS.read_text(encoding="utf-8"), re.S)
cur = json.loads(re.sub(r",\s*}", "}", m2.group(1)))
cur.update(added)

lines = ["// картинка-ответ для звука в игре «Слуховое внимание»; отсутствующие звуки показываются эмодзи",
         "window.ATTN_IMG = {"]
for k in sorted(cur):
    lines.append(f'{json.dumps(k, ensure_ascii=False)}: {json.dumps(cur[k], ensure_ascii=False)},')
lines[-1] = lines[-1].rstrip(",")
lines.append("};")
IMG_JS.write_text("\n".join(lines) + "\n", encoding="utf-8")

# coverage report
missing = [s for s in sounds if s["f"] not in cur]
json.dump({"copied": len(added), "still_missing": [{"f": s["f"], "t": s["t"]} for s in missing]},
          open(SITE / "outputs" / "attn_wire_report.json", "w", encoding="utf-8"),
          ensure_ascii=False, indent=1)
print("added:", len(added))
print("problems:", problems)
print("still missing images:", len(missing))
for s in missing:
    print("  ", s["f"], s["t"])
