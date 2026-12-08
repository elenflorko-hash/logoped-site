import os
from PIL import Image

SRC = r"D:\ДОУ логопед Флорко Е.Н\Найди тень"
OUT = os.path.join(os.path.dirname(__file__), "..", "img", "shadow")
os.makedirs(OUT, exist_ok=True)

A = os.path.join(SRC, "3f6c9562297338d8e1a191ab5728cc6f.jpg")
B = os.path.join(SRC, "Без названия.png")

GROW_MAX = 40
GROW_STEP = 2

def is_ink(px):
    r, g, b = px
    return (r+g+b)/3 < 235 or (max(r,g,b)-min(r,g,b)) > 25

def col_profile(px, y0, y1, x0, x1):
    cols = [0]*(x1-x0)
    for x in range(x0, x1):
        for y in range(y0, y1, 2):
            if is_ink(px[x, y]):
                cols[x-x0] += 1
    return cols

def row_profile(px, x0, x1, y0, y1):
    rows = [0]*(y1-y0)
    for y in range(y0, y1):
        for x in range(x0, x1, 2):
            if is_ink(px[x, y]):
                rows[y-y0] += 1
    return rows

def bands(profile, gap=6):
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
    return res

def ring_white(px, w, h, x0, y0, x1, y1):
    for y in range(y0, y1):
        for x in (x0-1, x1):
            if 0 <= x < w and is_ink(px[x, y]):
                return False
    for x in range(x0, x1):
        for y in (y0-1, y1):
            if 0 <= y < h and is_ink(px[x, y]):
                return False
    return True

def grow(px, w, h, box):
    x0, y0, x1, y1 = box
    grown = 0
    while grown < GROW_MAX:
        if ring_white(px, w, h, x0, y0, x1, y1):
            return (max(0, x0-GROW_STEP), max(0, y0-GROW_STEP),
                    min(w, x1+GROW_STEP), min(h, y1+GROW_STEP))
        x0 = max(0, x0-GROW_STEP); y0 = max(0, y0-GROW_STEP)
        x1 = min(w, x1+GROW_STEP); y1 = min(h, y1+GROW_STEP)
        grown += GROW_STEP
    return (x0, y0, x1, y1)

def split_two(profile):
    thr = max(12, int(max(profile)*0.10))
    ink = [v > thr for v in profile]
    runs = []
    start = None
    for i, v in enumerate(ink):
        if not v:
            if start is None: start = i
        else:
            if start is not None: runs.append((start, i-1)); start = None
    if start is not None: runs.append((start, len(profile)-1))
    runs = [r for r in runs if r[1]-r[0] >= 3]
    if not runs:
        raise AssertionError("no white gap")
    div = max(runs, key=lambda r: r[1]-r[0])
    mid = (div[0]+div[1])//2
    first = next(i for i, v in enumerate(ink) if v)
    last = next(i for i in range(len(profile)-1, -1, -1) if ink[i])
    return [(first, mid), (mid+1, last)]

def trim_edges(img, px, h, bx0, bx1):
    cb = col_profile(px, 0, h, bx0, bx1)
    while cb and cb[0] > h*0.45:
        cb = cb[1:]; bx0 += 1
    while cb and cb[-1] > h*0.45:
        cb = cb[:-1]; bx1 -= 1
    return bx0, bx1

def proc(path, tag, rot):
    img = Image.open(path).convert("RGB").transpose(rot)
    px = img.load()
    w, h = img.size
    cb = col_profile(px, 0, h, 0, w)
    bb = split_two(cb)
    bb = [trim_edges(img, px, h, x0, x1) for (x0, x1) in bb]
    bb = [(x0, x1) for (x0, x1) in bb if x1-x0 > w*0.25]
    print(tag, w, h, "blocks:", bb)
    assert len(bb) == 2, (tag, bb)
    for bi, (bx0, bx1) in enumerate(bb):
        idx = 0
        rb = row_profile(px, bx0, bx1, 0, h)
        rws = bands(rb, 8)
        rws = [b for b in rws if b[1]-b[0] > h*0.08]
        print("  block rows:", rws)
        assert len(rws) == 3, (tag, rws)
        cc = col_profile(px, rws[0][0], rws[-1][1], bx0, bx1)
        cls = bands(cc, 6)
        bw = bx1-bx0
        cls = [b for b in cls if b[1]-b[0] > bw*0.18]
        print("  block cols:", cls)
        assert len(cls) == 2, (tag, cls)
        for (ry0, ry1) in rws:
            for (cx0, cx1) in cls:
                ox, oy = bx0+cx0, ry0
                t = img.crop((ox, oy, bx0+cx1, ry1))
                lb = t.convert("L").point(lambda v: 0 if v < 235 else 255)
                bbox = lb.getbbox()
                if not bbox:
                    print("empty cell", tag, bi, idx); idx += 1; continue
                abox = (ox+bbox[0], oy+bbox[1], ox+bbox[2], oy+bbox[3])
                box = grow(px, w, h, abox)
                box = (max(bx0, box[0]), max(0, ry0-10),
                       min(bx0+bw, box[2]), min(h, ry1+10))
                t = img.crop(box)
                t.save(os.path.join(OUT, "%s%d_%d.png" % (tag, bi, idx)))
                idx += 1
        assert idx == 6, (tag, bi, idx)

def saturation(p):
    im = Image.open(p).convert("RGB")
    px = im.load()
    tot = n = 0
    for y in range(0, im.height, 4):
        for x in range(0, im.width, 4):
            r, g, b = px[x, y]
            tot += max(r,g,b)-min(r,g,b); n += 1
    return tot/max(n,1)

if __name__ == "__main__":
    for path, tag in ((A, "a"), (B, "b")):
        proc(path, tag, Image.ROTATE_270)
        for i in range(6):
            p0 = os.path.join(OUT, "%s0_%d.png" % (tag, i))
            p1 = os.path.join(OUT, "%s1_%d.png" % (tag, i))
            s0, s1 = saturation(p0), saturation(p1)
            color, shadow = (p0, p1) if s0 > s1 else (p1, p0)
            for src, dst in ((color, "%s%d_c.png" % (tag, i+1)), (shadow, "%s%d_s.png" % (tag, i+1))):
                t = Image.open(src); t.thumbnail((440, 440)); t.save(os.path.join(OUT, dst))
            os.remove(p0); os.remove(p1)
    print(sorted(os.listdir(OUT)))
