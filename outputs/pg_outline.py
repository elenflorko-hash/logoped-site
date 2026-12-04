import os
from PIL import Image, ImageDraw

SRC = os.path.expandvars(r"%TEMP%\pg_docx2\x\word\media")
DST = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "homework", "hands")

BG = (247, 248, 250)
LAV = (201, 183, 245)
DARK = (45, 46, 50)
FINAL = 256
DIA = 216
HAND_MAX = 122

JOBS = [
    ("image10.png", (34, 60, 172, 310), "ring1"),
    ("image10.png", (168, 60, 308, 310), "ring2"),
    ("image10.png", (300, 60, 446, 310), "ring3"),
    ("image10.png", (438, 55, 582, 310), "ring4"),
    ("image11.png", (4, 0, 155, 287), "fist"),
    ("image11.png", (150, 0, 335, 287), "edge"),
    ("image11.png", (340, 0, 599, 287), "open"),
    ("image6.png", (50, 25, 210, 370), "goat"),
    ("image3.png", (5, 0, 160, 210), "blinDown"),
    ("image13.png", (28, 10, 292, 472), "rabbit"),
    ("image7.png", (28, 10, 208, 240), "blinUp"),
]

for src_name, box, dst_name in JOBS:
    im = Image.open(os.path.join(SRC, src_name)).convert("RGBA").crop(box)
    w, h = im.size
    px = im.load()
    out = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    op = out.load()
    xs = []
    ys = []
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a > 90:
                op[x, y] = (*DARK, a)
                xs.append(x)
                ys.append(y)
    if not xs:
        print(dst_name, "EMPTY")
        continue
    minx, maxx, miny, maxy = min(xs), max(xs), min(ys), max(ys)
    crop = out.crop((minx, miny, maxx + 1, maxy + 1))
    bw, bh = crop.size
    scale = HAND_MAX / max(bw, bh)
    nh = crop.resize((max(1, round(bw * scale)), max(1, round(bh * scale))), Image.LANCZOS)
    canvas = Image.new("RGBA", (FINAL, FINAL), BG + (255,))
    d = ImageDraw.Draw(canvas)
    off = (FINAL - DIA) // 2
    d.ellipse([off, off, off + DIA - 1, off + DIA - 1], fill=LAV + (255,))
    canvas.alpha_composite(nh, (FINAL // 2 - nh.size[0] // 2, FINAL // 2 - nh.size[1] // 2))
    canvas.convert("RGB").save(os.path.join(DST, dst_name + ".png"), optimize=True)
    print(dst_name, "bbox=", (bw, bh), "->", nh.size)
