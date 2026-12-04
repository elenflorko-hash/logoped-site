import pathlib, sys

sys.stdout.reconfigure(encoding="utf-8")
BASE = pathlib.Path(r"E:\Project\мой сайт 2")
kart = {p.name for p in (BASE / "картинки").iterdir()}
missing = []
for ln in (BASE / "js" / "attn-images.js").read_text(encoding="utf-8").splitlines():
    if "картинки/" in ln:
        name = ln.split("картинки/")[1].strip().rstrip(",").strip('"')
        if name not in kart:
            missing.append(name)
print(len(missing), sorted(missing))
