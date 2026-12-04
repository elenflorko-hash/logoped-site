import sys
from PIL import Image

def proj(path, w=100):
    im = Image.open(path).convert("RGBA")
    W, H = im.size
    a = im.getchannel("A").resize((w, max(1, H // 4)))
    px = a.load()
    cols = []
    for x in range(w):
        s = sum(px[x, y] for y in range(a.size[1]))
        cols.append(min(9, s // 3000))
    print(path, im.size)
    print("".join(str(c) for c in cols))
    rows = []
    for y in range(a.size[1]):
        s = sum(px[x, y] for x in range(w))
        rows.append(min(9, s // 8000))
    print("".join(str(r) for r in rows))

for p in sys.argv[1:]:
    proj(p)
