import os
import shutil
import time
import numpy as np
from PIL import Image, ImageFilter

OUT_DIR = r'assets/homework/hands'
BACKUP_BASE = r'outputs\hands_backup'
BACKUP_DIR = os.path.join(BACKUP_BASE, time.strftime('%Y%m%d-%H%M%S'))
SRC = {
    'sheet1': (r'C:\Users\Лена\Desktop\артикуляция\кулак ребро ладонь.png', ['fist', 'edge', 'open']),
    'sheet2': (r'C:\Users\Лена\Desktop\артикуляция\б-4.png', ['ring1', 'ring2', 'ring3', 'ring4']),
    'sheet3': (r'C:\Users\Лена\Desktop\артикуляция\зайчик коза.png', ['rabbit', 'goat']),
    'sheet4': (r'C:\Users\Лена\Desktop\артикуляция\верх-них.png', ['blinUp', 'blinDown']),
}

def label_components(mask):
    h, w = mask.shape
    lab = np.zeros((h, w), dtype=np.int32)
    comps = []
    nxt = 1
    for y in range(h):
        for x in range(w):
            if mask[y, x] == 0 or lab[y, x]:
                continue
            stack = [(x, y)]
            lab[y, x] = nxt
            xs = []
            ys = []
            while stack:
                cx, cy = stack.pop()
                xs.append(cx)
                ys.append(cy)
                for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    nx, ny = cx + dx, cy + dy
                    if 0 <= nx < w and 0 <= ny < h and mask[ny, nx] and not lab[ny, nx]:
                        lab[ny, nx] = nxt
                        stack.append((nx, ny))
            comps.append({'id': nxt, 'size': len(xs),
                          'bbox': (min(xs), min(ys), max(xs), max(ys)),
                          'cx': sum(xs) / len(xs), 'cy': sum(ys) / len(ys)})
            nxt += 1
    return lab, comps

def flood_bg(whiteish):
    h, w = whiteish.shape
    seen = np.zeros((h, w), dtype=bool)
    stack = []
    for x in range(w):
        for y in (0, h - 1):
            if whiteish[y, x] and not seen[y, x]:
                seen[y, x] = True
                stack.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            if whiteish[y, x] and not seen[y, x]:
                seen[y, x] = True
                stack.append((x, y))
    while stack:
        cx, cy = stack.pop()
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nx, ny = cx + dx, cy + dy
            if 0 <= nx < w and 0 <= ny < h and whiteish[ny, nx] and not seen[ny, nx]:
                seen[ny, nx] = True
                stack.append((nx, ny))
    return seen

def make_icon(crop, faded=False, gentle=False):
    arr = np.asarray(crop.convert('RGB')).astype(np.int16)
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
    mx = np.maximum(np.maximum(r, g), b)
    mn = np.minimum(np.minimum(r, g), b)
    if faded:
        whiteish = (mn > 145) & ((mx - mn) < 55)
    else:
        whiteish = (mn > 165) & ((mx - mn) < 45)
    bg = flood_bg(whiteish)
    alpha = np.where(bg, 0, 255).astype(np.uint8)
    a_img = Image.fromarray(alpha, 'L')
    if gentle:
        a_img = a_img.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.MinFilter(5))
    else:
        a_img = a_img.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(3))
        if faded:
            a_img = a_img.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.MinFilter(3))
    alpha = (np.asarray(a_img) > 127).astype(np.uint8) * 255
    lab_a, a_comps = label_components((alpha > 0).astype(np.uint8))
    remove_ids = {c['id'] for c in a_comps if c['size'] < 40}
    if remove_ids:
        alpha[np.isin(lab_a, list(remove_ids))] = 0
    out = crop.convert('RGBA')
    out.putalpha(Image.fromarray(alpha, 'L'))
    ys, xs = np.where(alpha > 0)
    x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    out = out.crop((x0, y0, x1 + 1, y1 + 1))
    alpha = alpha[y0:y1 + 1, x0:x1 + 1]
    side = max(out.width, out.height) + 24
    canvas = Image.new('RGBA', (side, side), (0, 0, 0, 0))
    canvas.paste(out, ((side - out.width) // 2, (side - out.height) // 2), Image.fromarray(alpha, 'L'))
    return canvas

def trim_bars(img):
    arr = np.asarray(img.convert('RGB')).astype(np.int16)
    dark = (arr[:, :, 0] + arr[:, :, 1] + arr[:, :, 2]) < 400
    h, w = dark.shape
    top = 0
    while top < h and dark[top].mean() > 0.5:
        top += 1
    bottom = h
    while bottom > top and dark[bottom - 1].mean() > 0.5:
        bottom -= 1
    left = 0
    while left < w and dark[:, left].mean() > 0.5:
        left += 1
    right = w
    while right > left and dark[:, right - 1].mean() > 0.5:
        right -= 1
    return img.crop((left, top, right, bottom)), left, top

def process_sheet(path, names, ink_thr=500):
    img0 = Image.open(path).convert('RGB')
    img, off_x, off_y = trim_bars(img0)
    arr = np.asarray(img).astype(np.int16)
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
    pink = (r > 140) & (b > 120) & ((r - g) > 35) & ((b - g) > 25)
    ink = (r + g + b) < ink_thr
    mask = (pink | ink).astype(np.uint8)
    lab, comps = label_components(mask)
    pink_lab, pink_comps = label_components(pink.astype(np.uint8))
    pink_comps = [c for c in pink_comps if c['size'] > 200]
    merged = []
    for c in pink_comps:
        merged.append({'id': c['id'], 'size': c['size'], 'bbox': list(c['bbox'])})
    changed = True
    while changed:
        changed = False
        for i in range(len(merged)):
            for j in range(i + 1, len(merged)):
                a, b = merged[i], merged[j]
                ax0, ay0, ax1, ay1 = a['bbox']
                bx0, by0, bx1, by1 = b['bbox']
                if not (bx0 - 4 > ax1 or bx1 + 4 < ax0 or by0 - 4 > ay1 or by1 + 4 < ay0):
                    a['bbox'] = [min(ax0, bx0), min(ay0, by0), max(ax1, bx1), max(ay1, by1)]
                    a['size'] += b['size']
                    merged.pop(j)
                    changed = True
                    break
            if changed:
                break
    circles = [m for m in merged if m['size'] > 1200 and
               m['bbox'][2] - m['bbox'][0] < 0.3 * img.width]
    if len(circles) != len(names):
        ys_p, xs_p = np.where(pink)
        xs_p = xs_p.astype(np.float64)
        q = np.linspace(xs_p.min(), xs_p.max(), len(names) + 1)[1:-1]
        cents = [(xs_p[xs_p < q[0]]).mean(),
                 *(xs_p[(xs_p >= q[i]) & (xs_p < q[i + 1])].mean() for i in range(len(names) - 2)),
                 xs_p[xs_p >= q[-1]].mean()]
        for _ in range(30):
            idx = np.argmin(np.abs(xs_p[:, None] - np.array(cents)[None, :]), axis=1)
            new = [xs_p[idx == k].mean() for k in range(len(names))]
            if np.allclose(new, cents):
                break
            cents = new
        circles = []
        n = len(names)
        for k, cxp in enumerate(cents):
            lo = -np.inf if k == 0 else (cents[k - 1] + cxp) / 2
            hi = np.inf if k == n - 1 else (cxp + cents[k + 1]) / 2
            sel = (xs_p >= lo) & (xs_p < hi)
            cys = ys_p[sel]
            xss = xs_p[sel]
            circles.append({'id': -(k + 1), 'size': int(sel.sum()),
                            'bbox': [xss.min(), cys.min(), xss.max(), cys.max()]})
    circles.sort(key=lambda c: c['bbox'][0])
    if len(circles) != len(names):
        raise SystemExit('%s: expected %d circles, got %d' % (path, len(names), len(circles)))
    centers = [(c['bbox'][0] + c['bbox'][2]) / 2 for c in circles]
    slices = []
    for i in range(len(circles)):
        left = 0 if i == 0 else (circles[i - 1]['bbox'][2] + circles[i]['bbox'][0]) / 2
        right = img.width if i == len(circles) - 1 else (circles[i]['bbox'][2] + circles[i + 1]['bbox'][0]) / 2
        slices.append((left, right))
    results = []
    for name, circ, (sx0, sx1) in zip(names, circles, slices):
        cx0, cy0, cx1, cy1 = circ['bbox']
        x0, y0, x1, y1 = cx0, cy0 - 14, cx1, cy1 + 20
        for c in comps:
            if c['size'] < 60 or not (sx0 <= c['cx'] < sx1):
                continue
            bx0, by0, bx1, by1 = c['bbox']
            x0, y0 = min(x0, max(bx0, sx0)), min(y0, by0)
            x1, y1 = max(x1, min(bx1, sx1)), max(y1, by1)
        m = 6
        x0 = max(sx0, int(x0) - m)
        y0 = max(0, int(y0) - m)
        x1 = min(sx1, int(x1) + m + 1)
        y1 = min(img.height, int(y1) + m + 1)
        results.append((name, (x0, y0, x1, y1)))
    return img, results

FADED = {'goat', 'blinUp', 'blinDown'}
GENTLE = {'rabbit', 'goat'}
SHEET_OPTS = {'sheet3': {'ink_thr': 650}}

def main():
    os.makedirs(BACKUP_DIR, exist_ok=True)
    for f in os.listdir(OUT_DIR):
        shutil.copy2(os.path.join(OUT_DIR, f), os.path.join(BACKUP_DIR, f))
    for key, (path, names) in SRC.items():
        img, boxes = process_sheet(path, names, **SHEET_OPTS.get(key, {}))
        for name, box in boxes:
            crop = img.crop(box)
            final = make_icon(crop, faded=name in FADED, gentle=name in GENTLE).resize((512, 512), Image.LANCZOS)
            final.save(os.path.join(OUT_DIR, name + '.png'), optimize=True)
            print('wrote', name + '.png', box, crop.size)

if __name__ == '__main__':
    main()
