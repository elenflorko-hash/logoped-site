import os
from collections import deque
from PIL import Image, ImageFilter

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

def morph(mask, w, h, op, r):
    img = Image.frombytes("L", (w, h), bytes(255 if v else 0 for row in mask for v in row))
    f = ImageFilter.MaxFilter if op == "d" else ImageFilter.MinFilter
    img = img.filter(f(2 * r + 1))
    d = img.load()
    return [[d[x, y] > 128 for x in range(w)] for y in range(h)]

def dilate(mask, w, h, r=2):
    return morph(mask, w, h, "d", r)

def erode(mask, w, h, r=1):
    return morph(mask, w, h, "e", r)

def largest_cc(mask, w, h):
    seen = [[False] * w for _ in range(h)]
    best = None
    best_size = 0
    for y in range(h):
        for x in range(w):
            if mask[y][x] and not seen[y][x]:
                q = deque([(y, x)])
                seen[y][x] = True
                comp = []
                while q:
                    cy, cx = q.popleft()
                    comp.append((cy, cx))
                    for ny, nx in ((cy-1,cx),(cy+1,cx),(cy,cx-1),(cy,cx+1)):
                        if 0 <= ny < h and 0 <= nx < w and mask[ny][nx] and not seen[ny][nx]:
                            seen[ny][nx] = True
                            q.append((ny, nx))
                if len(comp) > best_size:
                    best_size = len(comp)
                    best = comp
    out = [[False] * w for _ in range(h)]
    for cy, cx in best:
        out[cy][cx] = True
    return out, best_size

for src_name, box, dst_name in JOBS:
    im = Image.open(os.path.join(SRC, src_name)).convert("RGBA").crop(box)
    w, h = im.size
    px = im.load()
    mask = [[px[x, y][3] > 90 for x in range(w)] for y in range(h)]
    maskd = erode(dilate(mask, w, h, r=5), w, h, r=3)
    halo = dilate(mask, w, h, r=1)
    seen = [[False] * w for _ in range(h)]
    q = deque()
    for x in range(w):
        for y in (0, h - 1):
            if not maskd[y][x] and not seen[y][x]:
                seen[y][x] = True
                q.append((y, x))
    for y in range(h):
        for x in (0, w - 1):
            if not maskd[y][x] and not seen[y][x]:
                seen[y][x] = True
                q.append((y, x))
    while q:
        cy, cx = q.popleft()
        for ny, nx in ((cy-1,cx),(cy+1,cx),(cy,cx-1),(cy,cx+1)):
            if 0 <= ny < h and 0 <= nx < w and not maskd[ny][nx] and not seen[ny][nx]:
                seen[ny][nx] = True
                q.append((ny, nx))
    sil = [[maskd[y][x] or not seen[y][x] for x in range(w)] for y in range(h)]
    keep, size = largest_cc(sil, w, h)
    keep = erode(keep, w, h, r=1)
    xs = [cx for cy in range(h) for cx in range(w) if keep[cy][cx]]
    ys = [cy for cy in range(h) for cx in range(w) if keep[cy][cx]]
    minx, maxx, miny, maxy = min(xs), max(xs), min(ys), max(ys)
    bw, bh = maxx - minx + 1, maxy - miny + 1
    hand = Image.new("RGBA", (bw, bh), (0, 0, 0, 0))
    hp = hand.load()
    for cy in range(miny, maxy + 1):
        for cx in range(minx, maxx + 1):
            if keep[cy][cx]:
                hp[cx - minx, cy - miny] = (255, 255, 255, 255) if mask[cy][cx] is False else (*DARK, 255)
    scale = HAND_MAX / max(bw, bh)
    nh = hand.resize((max(1, round(bw * scale)), max(1, round(bh * scale))), Image.LANCZOS)
    canvas = Image.new("RGBA", (FINAL, FINAL), BG + (255,))
    from PIL import ImageDraw
    d = ImageDraw.Draw(canvas)
    off = (FINAL - DIA) // 2
    d.ellipse([off, off, off + DIA - 1, off + DIA - 1], fill=LAV + (255,))
    canvas.alpha_composite(nh, (FINAL // 2 - nh.size[0] // 2, FINAL // 2 - nh.size[1] // 2))
    canvas.convert("RGB").save(os.path.join(DST, dst_name + ".png"), optimize=True)
    print(dst_name, "bbox=", (bw, bh), "->", nh.size, "cc=", size)
