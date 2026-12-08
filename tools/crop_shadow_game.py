import os
from PIL import Image

SRC = r"D:\ДОУ логопед Флорко Е.Н\Найди тень"
OUT = os.path.join(os.path.dirname(__file__), "..", "img", "shadow")
os.makedirs(OUT, exist_ok=True)

A = os.path.join(SRC, "3f6c9562297338d8e1a191ab5728cc6f.jpg")
B = os.path.join(SRC, "Без названия.png")

def ink(cols, rows, px, x, y):
    r, g, b = px[x, y]
    if (r+g+b)/3 < 235 or (max(r,g,b)-min(r,g,b)) > 25:
        cols[x] += 1
        rows[y] += 1

def row_profile(img):
    px = img.convert("RGB").load()
    w, h = img.size
    rows = [0]*h
    for y in range(h):
        for x in range(0, w, 2):
            ink([0]*w, rows, px, x, y)
    return rows

def col_profile(img, x0, x1, y0, y1):
    px = img.convert("RGB").load()
    cols = [0]*(x1-x0)
    for x in range(x0, x1):
        for y in range(y0, y1, 2):
            r, g, b = px[x, y]
            if (r+g+b)/3 < 235 or (max(r,g,b)-min(r,g,b)) > 25:
                cols[x-x0] += 1
    return cols

def bands(profile, gap=8):
    mx = max(profile)
    thr = max(12, int(mx*0.10))
    res = []
    start = None
    zero = 0
    for i, v in enumerate(profile):
        if v > thr:
            if start is None: start = i
            zero = 0
        else:
            if start is not None:
                zero += 1
                if zero > gap:
                    res.append((start, i-zero)); start = None
    if start is not None: res.append((start, len(profile)-1))
    return res, thr

OVERRIDE = {
    ("b", 0, 1, 0): (457, 46, 675, 412),
    ("b", 1, 1, 0): (465, 977, 678, 1297),
}

def proc(path, tag):
    img = Image.open(path).convert("RGB")
    w, h = img.size
    rows = row_profile(img)
    rb, thr = bands(rows, 8)
    mx = max(rows)
    rb = [b for b in rb if b[1]-b[0] > h*0.06 and sum(rows[b[0]:b[1]+1])/(b[1]-b[0]) < 0.8*mx]
    rb.sort(key=lambda b: b[1]-b[0], reverse=True)
    rb = sorted(rb[:4])
    print(tag, w, h, "thr", thr, "rowbands:", rb)
    assert len(rb) == 4, (tag, rb)
    half = 2
    blocks = [(rb[0][0], rb[half-1][1]), (rb[half][0], rb[-1][1])]
    for bi, (by0, by1) in enumerate(blocks):
        cols = col_profile(img, 0, w, by0, by1)
        cb, _ = bands(cols, 6)
        cb = [b for b in cb if b[1]-b[0] > w*0.10]
        cb.sort(key=lambda b: b[1]-b[0], reverse=True)
        cb = sorted(cb[:3])
        print("  block", bi, "cols:", cb)
        assert len(cb) == 3, (tag, bi, cb)
        cellrows = [r for r in rb if r[0] >= by0-1 and r[1] <= by1+1]
        for ci, (cx0, cx1) in enumerate(cb):
            for ri, (ry0, ry1) in enumerate(cellrows):
                cx0, ry0, cx1, ry1 = OVERRIDE.get((tag, bi, ci, ri), (cx0, ry0, cx1, ry1))
                t = img.crop((cx0, ry0, cx1, ry1))
                lb = t.convert("L").point(lambda v: 0 if v < 235 else 255)
                bb = lb.getbbox()
                if bb: t = t.crop(bb)
                t.save(os.path.join(OUT, "%s%d_%d.png" % (tag, bi, ci*2+ri)))

def saturation(p):
    im = Image.open(p).convert("RGB")
    px = im.load()
    tot = n = 0
    for y in range(0, im.height, 4):
        for x in range(0, im.width, 4):
            r, g, b = px[x, y]
            tot += max(r,g,b)-min(r,g,b); n += 1
    return tot/max(n,1)

for path, tag in ((A, "a"), (B, "b")):
    proc(path, tag)
    for idx in range(6):
        p0 = os.path.join(OUT, "%s0_%d.png" % (tag, idx))
        p1 = os.path.join(OUT, "%s1_%d.png" % (tag, idx))
        if not (os.path.exists(p0) and os.path.exists(p1)):
            print("missing", tag, idx); continue
        s0, s1 = saturation(p0), saturation(p1)
        color, shadow = (p0, p1) if s0 > s1 else (p1, p0)
        for src, dst in ((color, "%s%d_c.png" % (tag, idx+1)), (shadow, "%s%d_s.png" % (tag, idx+1))):
            t = Image.open(src); t.thumbnail((440, 440)); t.save(os.path.join(OUT, dst))
        os.remove(p0); os.remove(p1)
print(sorted(os.listdir(OUT)))
