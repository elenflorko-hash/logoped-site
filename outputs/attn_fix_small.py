import sys, pathlib
import cv2
import numpy as np

sys.stdout.reconfigure(encoding="utf-8")
KART = pathlib.Path(r"E:\Project\мой сайт 2") / "картинки"
BACKUP = pathlib.Path(r"E:\Project\мой сайт 2") / "outputs" / "scans_backup"

def flatten(img):
    out = img.astype(np.float32)
    g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY).astype(np.float32)
    blur = cv2.GaussianBlur(g, (0, 0), max(g.shape) / 25)
    gain = np.clip(235.0 / np.maximum(blur, 80), 1.0, 1.30).astype(np.float32)
    out *= gain[..., None]
    for c in range(3):
        lo, hi = np.percentile(out[..., c], 0.5), np.percentile(out[..., c], 99.6)
        out[..., c] = np.clip((out[..., c] - lo) * (255.0 / max(hi - lo, 1)), 0, 255)
    return np.clip(out, 0, 255).astype(np.uint8)

def del_numbers(img):
    h, w = img.shape[:2]
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    hue, s = hsv[..., 0], hsv[..., 1]
    red = (((hue < 12) | (hue > 168)) & (s > 130))
    dark = (g < 130) | red
    dark = (dark.astype(np.uint8) * 255)
    dark = cv2.morphologyEx(dark, cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8))
    n, labels, stats, _ = cv2.connectedComponentsWithStats(dark, 8)
    mask = np.zeros(dark.shape, np.uint8)
    found = 0
    for i in range(1, n):
        x, y, bw, bh, area = stats[i]
        if x + bw < 0.70 * w or y + bh < 0.74 * h:
            continue
        if area < 300 or area > 0.04 * w * h or bw > 0.30 * w or bh > 0.14 * h:
            continue
        comp = (labels == i)
        dil = cv2.dilate(comp.astype(np.uint8), np.ones((9, 9), np.uint8)) > 0
        dil2 = cv2.dilate(comp.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0
        ring = dil & ~dil2
        if ring.sum() < 50:
            continue
        rg = g[ring]
        cg = g[comp].mean()
        cs = s[comp].mean()
        rs_ = s[ring].mean()
        if not (cg < rg.mean() - 45 or (cs > 110 and rs_ < 90) or (cs > rs_ + 50 and cg < rg.mean() + 10)):
            continue
        mask[comp] = 255
        found += 1
    mid = cv2.adaptiveThreshold(g, 255, cv2.ADAPTIVE_THRESH_MEAN_C, cv2.THRESH_BINARY_INV, 41, 12)
    mid = cv2.morphologyEx(mid, cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8))
    top_open = cv2.morphologyEx(mid, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    n3, lab3, st3, _ = cv2.connectedComponentsWithStats(top_open, 8)
    n2b, lab2b, st2b = n3, lab3, st3
    for i in range(1, n2b):
        x, y, bw, bh, area = st2b[i]
        if not (x >= 0.30 * w and y <= 0.10 * h and y + bh <= 0.13 * h):
            continue
        if area < 250 or area > 0.02 * w * h or bw > 0.18 * w or bh > 0.12 * h:
            continue
        comp = (lab2b == i)
        if mask[comp].any():
            continue
        dilt = cv2.dilate(comp.astype(np.uint8), np.ones((13, 13), np.uint8)) > 0
        dil2 = cv2.dilate(comp.astype(np.uint8), np.ones((7, 7), np.uint8)) > 0
        ring = dilt & ~dil2
        if ring.sum() < 50:
            continue
        rp = hsv[ring].astype(np.float32)
        rgm = float(np.median(g[ring]))
        rsm = float(np.median(rp[..., 1]))
        if rgm < 200:
            continue
        cg = g[comp].mean()
        cs = s[comp].mean()
        contrast = rgm - cg
        if not (contrast > 35 or (cs > 110 and rsm < 90) or (contrast > 15 and cs < 90)):
            continue
        mask[comp] = 255
        found += 1
    n2, lab2, st2, _ = cv2.connectedComponentsWithStats(mid, 8)
    for i in range(1, n2):
        x, y, bw, bh, area = st2[i]
        in_br = x + bw >= 0.70 * w and y + bh >= 0.74 * h
        in_tr = x >= 0.30 * w and y <= 0.10 * h and y + bh <= 0.13 * h
        if not (in_br or in_tr):
            continue
        if area < 300 or area > 0.03 * w * h or bw > 0.18 * w or bh > 0.12 * h:
            continue
        comp = (lab2 == i)
        if mask[comp].any():
            continue
        dilt = cv2.dilate(comp.astype(np.uint8), np.ones((13, 13), np.uint8)) > 0
        dil2 = cv2.dilate(comp.astype(np.uint8), np.ones((7, 7), np.uint8)) > 0
        ring = dilt & ~dil2
        if ring.sum() < 50:
            continue
        rp = hsv[ring].astype(np.float32)
        rgm = float(np.median(g[ring]))
        rsm = float(np.median(rp[..., 1]))
        if rgm < 200:
            continue
        cg = g[comp].mean()
        cs = s[comp].mean()
        contrast = rgm - cg
        if not (contrast > 35 or (cs > 110 and rsm < 90) or (cs > rsm + 50 and cg < rgm + 10) or (contrast > 18 and rgm > 205 and cs < 80)):
            continue
        mask[comp] = 255
        grow = cv2.dilate(comp.astype(np.uint8), np.ones((9, 9), np.uint8)) > 0
        mask[grow & (mid > 0)] = 255
        found += 1
    if not found:
        return img, 0
    mask = cv2.dilate(mask, np.ones((5, 5), np.uint8))
    img = cv2.inpaint(img, mask, 8, cv2.INPAINT_TELEA)
    g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    rows = np.where(g.mean(axis=1) > 110)[0]
    cols = np.where(g.mean(axis=0) > 110)[0]
    if rows.size and cols.size:
        img = img[rows[0]:rows[-1] + 1, cols[0]:cols[-1] + 1]
    return img, found

fixed = 0
for p in sorted(KART.glob("*.jpg"), key=lambda x: int(x.stem)):
    if int(p.stem) < 68:
        continue
    img = cv2.imdecode(np.fromfile(str(BACKUP / p.name), dtype=np.uint8), cv2.IMREAD_COLOR)
    if img is None:
        continue
    img = flatten(img)
    img, num = del_numbers(img)
    out = cv2.fastNlMeansDenoisingColored(img, None, 3, 3, 7, 21)
    ok, buf = cv2.imencode(".jpg", out, [cv2.IMWRITE_JPEG_QUALITY, 88])
    buf.tofile(str(p))
    fixed += 1
    print(f"{p.name}: num={num}", flush=True)
print(f"DONE fixed={fixed}")
