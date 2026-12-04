import json, re, pathlib, sys

sys.stdout.reconfigure(encoding="utf-8")
BASE = pathlib.Path(r"E:\Project\мой сайт 2")
KART = BASE / "картинки"

raw = (BASE / "js" / "attn-sounds.js").read_text(encoding="utf-8")
ITEMS = json.loads(raw.split("=", 1)[1].strip().rstrip(";"))
TEXT = {it["f"]: it["t"] for it in ITEMS}
IDS = {it["f"][:-4]: it["f"] for it in ITEMS}

lines = [l.strip() for l in (BASE / "outputs" / "attn_ex.txt").read_text(encoding="utf-8").splitlines() if l.strip() and not l.startswith("#")]
mapping, missing_jpg, bad_sid, gen_canon = {}, [], [], {}
for ln in lines:
    sid, val = ln.split("|", 1)
    if sid not in IDS:
        bad_sid.append(sid)
        continue
    f = IDS[sid]
    if val.startswith("g:"):
        canon = val[2:]
        if canon not in IDS:
            bad_sid.append(canon)
            continue
        gen_canon[sid] = canon
        mapping[f] = ("g", canon)
    else:
        if not (KART / val).exists():
            missing_jpg.append((sid, val))
        mapping[f] = ("jpg", val)

print(f"sounds={len(ITEMS)} mapped={len(mapping)} jpg={sum(1 for v in mapping.values() if v[0]=='jpg')} gen={len(gen_canon)}")
print("bad ids:", bad_sid or "-")
print("missing jpgs:", missing_jpg or "-")

uniq = {}
for sid, canon in sorted(gen_canon.items(), key=lambda kv: kv[1]):
    t = TEXT[IDS[canon]]
    k = re.sub(r"\W+", " ", t.lower()).strip()
    if k not in uniq:
        uniq[k] = (canon, t)
gen2 = "\n".join(f"{c}|{t}" for c, t in uniq.values())
(BASE / "outputs" / "attn_gen2.txt").write_text(gen2 + "\n#END\n", encoding="utf-8")
print(f"unique subjects to generate: {len(uniq)}")

old = {}
gp = BASE / "outputs" / "attn_gen.txt"
if gp.exists():
    for ln in gp.read_text(encoding="utf-8").splitlines():
        ln = ln.strip()
        if ln and not ln.startswith("#"):
            cid, desc = ln.split("|", 1)
            old[cid] = desc
print("gen.txt ids not in uniq canon:", sorted(set(old) - {c for c, _ in uniq.values()}) or "-")
print("uniq canon not in gen.txt:", sorted({c for c, _ in uniq.values()} - set(old)) or "-")

(BASE / "outputs" / "attn_mapping.json").write_text(json.dumps(mapping, ensure_ascii=False, indent=1), encoding="utf-8")
