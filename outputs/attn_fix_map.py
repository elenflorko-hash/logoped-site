import json, pathlib, sys

sys.stdout.reconfigure(encoding="utf-8")
BASE = pathlib.Path(r"E:\Project\мой сайт 2")
MAP = json.loads((BASE / "outputs" / "attn_mapping.json").read_text(encoding="utf-8"))
items = json.loads((BASE / "js" / "attn-sounds.js").read_text(encoding="utf-8").split("=", 1)[1].strip().rstrip(";"))
canon = set()
for ln in (BASE / "outputs" / "attn_gen3.txt").read_text(encoding="utf-8").splitlines():
    ln = ln.strip()
    if ln and not ln.startswith("#"):
        canon.add(ln.split("|", 1)[0])
DUP = {"s046": "s027", "s069": "s042", "s072": "s037", "s139": "s089"}

added = 0
unknown = []
for it in items:
    f = it["f"]
    if f in MAP:
        continue
    sid = f.rsplit(".", 1)[0]
    if sid in canon:
        MAP[f] = ["g", sid]
    elif sid in DUP:
        MAP[f] = ["g", DUP[sid]]
    else:
        unknown.append(f)
        continue
    added += 1

(BASE / "outputs" / "attn_mapping.json").write_text(json.dumps(MAP, ensure_ascii=False, indent=0), encoding="utf-8")
print(f"added={added} total={len(MAP)} unknown={unknown or '-'}")
