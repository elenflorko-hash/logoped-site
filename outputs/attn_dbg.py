import sys, pathlib
import cv2, numpy as np
sys.path.insert(0, str(pathlib.Path(r"E:\Project\мой сайт 2\outputs")))
sys.stdout.reconfigure(encoding="utf-8")
import importlib.util
spec = importlib.util.spec_from_file_location("afs", r"E:\Project\мой сайт 2\outputs\attn_fix_scans.py")
# don't execute main loop: instead copy needed funcs by reading source above guard — simpler: redefine minimal pipeline here
exec(open(r"E:\Project\мой сайт 2\outputs\attn_fix_scans.py", encoding="utf-8").read().split("fixed = skipped")[0])

OUT = pathlib.Path(r"E:\Project\мой сайт 2\outputs\test")
OUT.mkdir(exist_ok=True)
name = sys.argv[1] if len(sys.argv) > 1 else "17.jpg"
img = cv2.imdecode(np.fromfile(str(pathlib.Path(r"E:\Project\мой сайт 2\outputs\scans_backup") / name), np.uint8), cv2.IMREAD_COLOR)
h0, w0 = img.shape[:2]
scale = 1400.0 / max(h0, w0)
work = cv2.resize(img, (int(w0 * scale), int(h0 * scale)), interpolation=cv2.INTER_AREA)
c = find_card(work)
print("contour found:", c is not None)
card = warp_card(work, c)
def mean_px(im, ry, rx):
    h, w = im.shape[:2]
    return im[int(ry * h) - 40:int(ry * h) + 40, int(rx * w) - 40:int(rx * w) + 40].reshape(-1, 3).mean(0)
print("warped face BGR:", mean_px(card, 0.5, 0.45), "top BGR:", mean_px(card, 0.2, 0.5))
card2 = clean_corners(card)
print("cleaned face BGR:", mean_px(card2, 0.5, 0.45), "top BGR:", mean_px(card2, 0.2, 0.5))
card3 = flatten(card2)
print("flattened face BGR:", mean_px(card3, 0.5, 0.45), "top BGR:", mean_px(card3, 0.2, 0.5))
if max(card3.shape[:2]) > 950:
    s2 = 950.0 / max(card3.shape[:2])
    card3 = cv2.resize(card3, (int(card3.shape[1] * s2), int(card3.shape[0] * s2)), interpolation=cv2.INTER_AREA)
card4 = cv2.fastNlMeansDenoisingColored(card3, None, 4, 4, 7, 21)
print("denoised face BGR:", mean_px(card4, 0.5, 0.45), "top BGR:", mean_px(card4, 0.2, 0.5))
for nm, im in (("warp.jpg", card), ("clean.jpg", card2), ("flat.jpg", card3)):
    ok, buf = cv2.imencode(".jpg", im, [cv2.IMWRITE_JPEG_QUALITY, 90])
    buf.tofile(str(OUT / (name + "." + nm)))
print("saved stages")
