import os
from PIL import Image

SRC = os.path.dirname(os.path.abspath(__file__))
DST = os.path.join(SRC, "..", "..", "assets", "homework", "hands")

MAP = {
    "fist": "fist", "edge": "edge", "openpalm": "open",
    "ring1": "ring1", "ring2": "ring2", "ring3": "ring3", "ring4": "ring4",
    "rabbit": "rabbit", "goat": "goat", "blinup": "blinUp", "blindown": "blinDown",
}

BG = (247, 248, 250)
LAV = (201, 183, 245)
WHITE = (255, 255, 255)
DARK = (45, 46, 50)
SIDE = 216
FINAL = 256

for src_name, dst_name in MAP.items():
    im = Image.open(os.path.join(SRC, src_name + ".png")).convert("RGB")
    px = im.load()
    w, h = im.size
    out = im.copy()
    opx = out.load()
    minx, miny, maxx, maxy = w, h, -1, -1
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            if min(r, g, b) < 110:
                opx[x, y] = DARK
            elif r - b >= 5:
                opx[x, y] = WHITE
            elif b - r >= 3:
                opx[x, y] = LAV
                if x < minx: minx = x
                if x > maxx: maxx = x
                if y < miny: miny = y
                if y > maxy: maxy = y
            else:
                opx[x, y] = BG
    side = max(maxx - minx, maxy - miny) + 8
    cx, cy = (minx + maxx) // 2, (miny + maxy) // 2
    x0 = max(0, cx - side // 2)
    y0 = max(0, cy - side // 2)
    x1 = min(w, x0 + side)
    y1 = min(h, y0 + side)
    side = max(x1 - x0, y1 - y0)
    crop = out.crop((x0, y0, x0 + side, y0 + side))
    small = crop.resize((SIDE, SIDE), Image.LANCZOS)
    canvas = Image.new("RGB", (FINAL, FINAL), BG)
    off = (FINAL - SIDE) // 2
    canvas.paste(small, (off, off))
    canvas.save(os.path.join(DST, dst_name + ".png"), optimize=True)
    print(dst_name, "->", canvas.size, "circle_px=", side)
