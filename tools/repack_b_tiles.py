import os
import sys
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.join(os.path.dirname(__file__), "..")
EDIT_DIR = os.path.join(ROOT, "outputs")
OUT = os.path.join(ROOT, "img", "shadow")

GROW_MAX = 40
GROW_STEP = 2


def is_ink(px, x, y):
    r, g, b = px[x, y]
    return (r + g + b) / 3 < 235 or (max(r, g, b) - min(r, g, b)) > 25


def ring_white(px, w, h, x0, y0, x1, y1):
    for y in range(y0, y1):
        for x in (x0 - 1, x1):
            if 0 <= x < w and is_ink(px, x, y):
                return False
    for x in range(x0, x1):
        for y in (y0 - 1, y1):
            if 0 <= y < h and is_ink(px, x, y):
                return False
    return True


def grow(px, w, h, box):
    x0, y0, x1, y1 = box
    grown = 0
    while grown < GROW_MAX:
        if ring_white(px, w, h, x0, y0, x1, y1):
            return (max(0, x0 - GROW_STEP), max(0, y0 - GROW_STEP),
                    min(w, x1 + GROW_STEP), min(h, y1 + GROW_STEP))
        x0 = max(0, x0 - GROW_STEP)
        y0 = max(0, y0 - GROW_STEP)
        x1 = min(w, x1 + GROW_STEP)
        y1 = min(h, y1 + GROW_STEP)
        grown += GROW_STEP
    return (x0, y0, x1, y1)


def trim_edge_bands(img):
    px = img.load()
    w, h = img.width, img.height

    def dark_row(y, x0, x1):
        cnt = sum(1 for x in range(x0, x1) if sum(px[x, y][:3]) / 3 < 150)
        return cnt > (x1 - x0) * 0.3

    def dark_col(x, y0, y1):
        cnt = sum(1 for y in range(y0, y1) if sum(px[x, y][:3]) / 3 < 150)
        return cnt > (y1 - y0) * 0.3

    x0, y0, x1, y1 = 0, 0, w, h
    for _ in range(40):
        if dark_row(y0, x0, x1):
            y0 += 1
        elif dark_row(y1 - 1, x0, x1):
            y1 -= 1
        elif dark_col(x0, y0, y1):
            x0 += 1
        elif dark_col(x1 - 1, y0, y1):
            x1 -= 1
        else:
            break
    if (x0, y0, x1, y1) == (0, 0, w, h):
        return img
    return img.crop((x0, y0, x1, y1))


def content_box(img):
    lb = img.convert("L").point(lambda v: 0 if v < 200 else 255)
    bbox = lb.getbbox()
    if not bbox:
        raise AssertionError("empty edit image")
    return grow(img.load(), img.width, img.height, bbox)


def largest_cc(mask):
    w, h = mask.size
    vals = list(mask.getdata())
    best = None
    best_size = -1
    seen = bytearray(len(vals))
    for i, v in enumerate(vals):
        if v != 255 or seen[i]:
            continue
        comp = [i]
        seen[i] = 1
        stack = [i]
        while stack:
            p = stack.pop()
            px, py = p % w, p // w
            if px > 0 and vals[p - 1] == 255 and not seen[p - 1]:
                seen[p - 1] = 1; comp.append(p - 1); stack.append(p - 1)
            if px < w - 1 and vals[p + 1] == 255 and not seen[p + 1]:
                seen[p + 1] = 1; comp.append(p + 1); stack.append(p + 1)
            if py > 0 and vals[p - w] == 255 and not seen[p - w]:
                seen[p - w] = 1; comp.append(p - w); stack.append(p - w)
            if py < h - 1 and vals[p + w] == 255 and not seen[p + w]:
                seen[p + w] = 1; comp.append(p + w); stack.append(p + w)
        if len(comp) > best_size:
            best_size = len(comp)
            best = comp
    out = bytearray(w * h)
    for p in best:
        out[p] = 255
    return Image.frombytes("L", (w, h), bytes(out))


def silhouette(img, keep_largest=True):
    w, h = img.size
    px = img.load()
    mask = Image.new("L", (w, h), 255)
    mp = mask.load()
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            if (r + g + b) / 3 < 230:
                mp[x, y] = 0
    seeds = []
    for x in range(0, w, 16):
        seeds += [(x, 0), (x, h - 1)]
    for y in range(0, h, 16):
        seeds += [(0, y), (w - 1, y)]
    for s in seeds:
        if mask.getpixel(s) == 255:
            ImageDraw.floodfill(mask, s, 128)
    sil = mask.point(lambda v: 255 if v != 128 else 0)
    try:
        sil = sil.filter(ImageFilter.MedianFilter(5))
    except AttributeError:
        sil = sil.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.MinFilter(3))
    if keep_largest:
        sil = largest_cc(sil)
    return sil


def shadow_from_color(color_path):
    img = Image.open(color_path).convert("RGB")
    sil = silhouette(img)
    gray = Image.new("RGB", sil.size, (255, 255, 255))
    gray.paste((0x7A, 0x7A, 0x7A), (0, 0, sil.size[0], sil.size[1]), sil)
    gray.save(color_path.replace("_c.png", "_s.png"))
    print("shadow from original", os.path.basename(color_path), gray.size)


def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else "auto"
    missing = []
    for n in range(1, 7):
        src = os.path.join(EDIT_DIR, "b%d_edit.png" % n)
        if os.path.exists(src):
            img = trim_edge_bands(Image.open(src).convert("RGB"))
            sil = silhouette(img)
            bbox = sil.getbbox()
            if not bbox:
                raise AssertionError("empty silhouette b%d" % n)
            box = grow(img.load(), img.width, img.height, bbox)
            color = img.crop(box)
            color.thumbnail((440, 440))
            color.save(os.path.join(OUT, "b%d_c.png" % n))

            gray = Image.new("RGB", sil.size, (255, 255, 255))
            gray.paste((0x7A, 0x7A, 0x7A), (0, 0, sil.size[0], sil.size[1]), sil)
            shadow = gray.crop(box)
            shadow.thumbnail((440, 440))
            shadow.save(os.path.join(OUT, "b%d_s.png" % n))
            print("b%d repacked from edit box=%s color=%s shadow=%s"
                  % (n, box, color.size, shadow.size))
        elif mode == "fallback":
            shadow_from_color(os.path.join(OUT, "b%d_c.png" % n))
        else:
            missing.append(n)
    if missing:
        print("MISSING edit files for:", missing)
        print("rerun with 'fallback' to regenerate shadows from originals")


if __name__ == "__main__":
    main()
