import json, pathlib, sys

sys.stdout.reconfigure(encoding="utf-8")
BASE = pathlib.Path(r"E:\Project\мой сайт 2")
MAP = json.loads((BASE / "outputs" / "attn_mapping.json").read_text(encoding="utf-8"))

out = {}
for f, (kind, val) in MAP.items():
    name = val if kind == "jpg" else f"gen_{val}.png"
    out[f] = "картинки/" + name

lines = ["// автогенерация: outputs/attn_build_js.py — картинка-ответ для звука в игре «Слуховое внимание»",
         "window.ATTN_IMG = {"]
for f in sorted(out):
    lines.append(f'{json.dumps(f, ensure_ascii=False)}: {json.dumps(out[f], ensure_ascii=False)},')
lines.append("};")
(BASE / "js" / "attn-images.js").write_text("\n".join(lines) + "\n", encoding="utf-8")

kart = {p.name for p in (BASE / "картинки").iterdir() if p.suffix.lower() in (".jpg", ".png")}
miss = sorted(v.split("/")[-1] for v in out.values() if v.split("/")[-1] not in kart)
gen_missing = [m for m in miss if m.startswith("gen_")]
print(f"mapped={len(out)}; absent non-gen files: {[m for m in miss if not m.startswith('gen_')] or '-'}; gen pending={len(gen_missing)}")
