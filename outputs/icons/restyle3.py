import os
from PIL import Image, ImageDraw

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
FINAL = 256
DIA = 216
HAND_MAX = 122

def is_dark(r, g, b): return min(r, g, b) < 180
def is_skin(r, g, b): return (r - b) >= 5 and r > 140

for src_name, dst_name in MAP.items():
    im = Image.open(os.path.join(SRC, src_name + ".png")).convert("RGB")
    px = im.load()
    w, h = im.size
    minx, miny, maxx, maxy = w, h, -1, -1
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            if is_dark(r, g, b) or is_skin(r, g, b):
                if x < minx: minx = x
                if x > maxx: maxx = x
                if y < miny: miny = y
                if y > maxy: maxy = y
    hand = im.crop((minx, miny, maxx + 1, maxy + 1))
    hp = hand.load()
    hw, hh = hand.size
    for y in range(hh):
        for x in range(hw):
            r, g, b = hp[x, y]
            if is_dark(r, g, b):
                hp[x, y] = DARK
            elif is_skin(r, g, b):
                hp[x, y] = WHITE
            else:
                hp[x, y] = LAV
    scale = HAND_MAX / max(hw, hh)
    nh = hand.resize((max(1, round(hw * scale)), max(1, round(hh * scale))), Image.LANCZOS)
    canvas = Image.new("RGB", (FINAL, FINAL), BG)
    d = ImageDraw.Draw(canvas)
    off = (FINAL - DIA) // 2
    d.ellipse([off, off, off + DIA - 1, off + DIA - 1], fill=LAV)
    cx, cy = FINAL // 2, FINAL // 2
    canvas.paste(nh, (cx - nh.size[0] // 2, cy - nh.size[1] // 2))
    canvas.save(os.path.join(DST, dst_name + ".png"), optimize=True)
    print(dst_name, "hand=", hand.size, "->", nh.size)
