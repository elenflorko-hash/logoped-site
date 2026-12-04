import sys, pathlib, shutil
import cv2
import numpy as np

sys.stdout.reconfigure(encoding="utf-8")
BASE = pathlib.Path(r"E:\Project\мой сайт 2")
KART = BASE / "картинки"
BACKUP = BASE / "outputs" / "scans_backup"
BACKUP.mkdir(exist_ok=True)

def order_pts(pts):
    pts = pts.reshape(4, 2).astype(np.float32)
    s = pts.sum(1)
    d = np.diff(pts, axis=1).ravel()
    return np.array([pts[np.argmin(s)], pts[np.argmin(d)], pts[np.argmax(s)], pts[np.argmax(d)]], np.float32)

def bg_color(img):
    h, w = img.shape[:2]
    cs = max(24, min(h, w) // 14)
    patches = [img[:cs, :cs], img[:cs, -cs:], img[-cs:, :cs], img[-cs:, -cs:]]
    return np.median(np.concatenate([p.reshape(-1, 3) for p in patches]), axis=0).astype(np.float32)

def find_card(img):
    dist = np.linalg.norm(img.astype(np.float32) - bg_color(img), axis=2)
    t = np.percentile(dist, 92)
    if t < 40:
        return None
    thr = max(22.0, t * 0.35)
    m = (dist > thr).astype(np.uint8) * 255
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8))
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((7, 7), np.uint8))
    cnts, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    if not cnts:
        return None
    big = max(cnts, key=cv2.contourArea)
    if cv2.contourArea(big) < 0.3 * dist.shape[0] * dist.shape[1]:
        return None
    filled = np.zeros(dist.shape, np.uint8)
    cv2.drawContours(filled, [big], -1, 255, -1)
    cnts, _ = cv2.findContours(filled, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    return max(cnts, key=cv2.contourArea)

def warp_card(img, contour):
    box = order_pts(cv2.boxPoints(cv2.minAreaRect(contour)))
    a0, b0, c0, d0 = box
    w = int(round((np.linalg.norm(b0 - a0) + np.linalg.norm(c0 - d0)) / 2))
    h = int(round((np.linalg.norm(d0 - a0) + np.linalg.norm(c0 - b0)) / 2))
    dst = np.array([[0, 0], [w, 0], [w, h], [0, h]], np.float32)
    M = cv2.getPerspectiveTransform(box, dst)
    return cv2.warpPerspective(img, M, (w, h), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)

def clean_corners(img):
    h, w = img.shape[:2]
    m = np.zeros((h + 2, w + 2), np.uint8)
    for seed in ((1, 1), (w - 2, 1), (1, h - 2), (w - 2, h - 2)):
        if m[seed[1], seed[0]]:
            continue
        cv2.floodFill(img, m, seed, (255, 255, 255), loDiff=(14, 14, 14), upDiff=(14, 14, 14), flags=4 | (255 << 8) | cv2.FLOODFILL_FIXED_RANGE)
    return img

def remove_corner_number(img):
    h, w = img.shape[:2]
    x0, y0 = int(0.72 * w), int(0.76 * h)
    roi = img[y0:h, x0:w]
    g = cv2.cvtColor(roi, cv2.COLOR_BGR2GRAY)
    dark = (g < 150).astype(np.uint8) * 255
    dark = cv2.morphologyEx(dark, cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8))
    n, labels, stats, _ = cv2.connectedComponentsWithStats(dark, 8)
    mask = np.zeros(dark.shape, np.uint8)
    found = 0
    for i in range(1, n):
        x, y, bw, bh, area = stats[i]
        if area < 0.0004 * w * h or area > 0.03 * w * h:
            continue
        comp = (labels == i).astype(np.uint8)
        ring = cv2.dilate(comp, np.ones((11, 11), np.uint8)) - comp
        ring &= 1
        rs = int(ring.sum())
        if rs == 0:
            continue
        if (g[ring > 0] > 175).mean() < 0.85:
            continue
        mask |= comp
        found += 1
    if not found:
        return img, 0
    mask = cv2.dilate(mask, np.ones((3, 3), np.uint8))
    img[y0:h, x0:w] = cv2.inpaint(roi, mask, 3, cv2.INPAINT_TELEA)
    return img, found

def flatten(img):
    out = img.astype(np.float32)
    g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY).astype(np.float32)
    blur = cv2.GaussianBlur(g, (0, 0), max(g.shape) / 25)
    gain = np.clip(230.0 / np.maximum(blur, 60), 0.85, 1.4).astype(np.float32)
    out *= gain[..., None]
    for c in range(3):
        lo, hi = np.percentile(out[..., c], 0.5), np.percentile(out[..., c], 99.6)
        out[..., c] = np.clip((out[..., c] - lo) * (255.0 / max(hi - lo, 1)), 0, 255)
    return np.clip(out, 0, 255).astype(np.uint8)

fixed = skipped = fallback = 0
targets = [KART / a for a in sys.argv[1:]] if len(sys.argv) > 1 else sorted(KART.glob("*.jpg"))
for p in targets:
    src = BACKUP / p.name
    if not src.exists():
        shutil.copy2(p, src)
    img = cv2.imdecode(np.fromfile(str(src), dtype=np.uint8), cv2.IMREAD_COLOR)
    if img is None:
        skipped += 1
        print(f"{p.name}: DECODE FAIL", flush=True)
        continue
    h0, w0 = img.shape[:2]
    scale = 1400.0 / max(h0, w0)
    work = cv2.resize(img, (int(w0 * scale), int(h0 * scale)), interpolation=cv2.INTER_AREA) if scale < 1 else img.copy()
    c = find_card(work)
    if c is not None:
        card = warp_card(work, c)
        card = clean_corners(card)
        card = flatten(card)
        card, nnum = remove_corner_number(card)
        state = "crop num=%d" % nnum
    else:
        card = flatten(work)
        state = "plain"
        fallback += 1
    if max(card.shape[:2]) > 950:
        s2 = 950.0 / max(card.shape[:2])
        card = cv2.resize(card, (int(card.shape[1] * s2), int(card.shape[0] * s2)), interpolation=cv2.INTER_AREA)
    card = cv2.fastNlMeansDenoisingColored(card, None, 4, 4, 7, 21)
    ok, buf = cv2.imencode(".jpg", card, [cv2.IMWRITE_JPEG_QUALITY, 88])
    buf.tofile(str(p))
    fixed += 1
    print(f"{p.name}: {w0}x{h0} -> {card.shape[1]}x{card.shape[0]} {state}", flush=True)
print(f"DONE fixed={fixed} skipped={skipped} fallback={fallback}")
