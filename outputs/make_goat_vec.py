import math
import numpy as np
from PIL import Image, ImageDraw

S = 4
W, H = 512 * S, 512 * S
PINK = (222, 118, 203, 255)
INK = (30, 28, 32, 255)
FILL = (255, 255, 255, 255)

img = Image.new('RGBA', (W, H), (0, 0, 0, 0))
dr = ImageDraw.Draw(img)

cx, cy, cr = 256 * S, 288 * S, 148 * S
dr.ellipse([cx - cr, cy - cr, cx + cr, cy + cr], fill=PINK)

def arc_pts(x0, y0, x1, y1, bulge, n=28):
    x0, y0, x1, y1 = x0 * S, y0 * S, x1 * S, y1 * S
    mx, my = (x0 + x1) / 2, (y0 + y1) / 2
    dx, dy = x1 - x0, y1 - y0
    ln = math.hypot(dx, dy) or 1
    nx, ny = -dy / ln, dx / ln
    qx, qy = mx + nx * bulge * S, my + ny * bulge * S
    pts = []
    for i in range(n + 1):
        t = i / n
        a = (1 - t) ** 2
        b = 2 * t * (1 - t)
        c = t ** 2
        pts.append((a * x0 + b * qx + c * x1, a * y0 + b * qy + c * y1))
    return pts

def chain(segments):
    pts = []
    for seg in segments:
        if isinstance(seg, tuple) and len(seg) == 3 and seg[2] is None:
            pts.append((seg[0] * S, seg[1] * S))
        elif isinstance(seg, tuple) and len(seg) == 3:
            s, e, b = seg
            pts.extend(arc_pts(s[0], s[1], e[0], e[1], b)[1:])
    return pts

outline = chain([
    ((190, 466), (181, 296), 14),
    ((181, 296), (174, 148), -6),
    ((174, 148), (226, 144), -60),
    ((226, 144), (233, 214), 4),
    ((233, 214), (262, 178), -14),
    ((262, 178), (290, 232), 12),
    ((290, 232), (312, 202), -18),
    ((312, 202), (336, 240), 10),
    ((336, 240), (340, 152), -8),
    ((340, 152), (370, 162), -34),
    ((370, 162), (360, 300), 6),
    ((360, 300), (324, 466), 14),
    ((324, 466), (190, 466), 6),
])
dr.polygon(outline, fill=FILL)

def stroke(pts, width):
    r = width * S / 2
    for i in range(len(pts) - 1):
        x0, y0 = pts[i]
        x1, y1 = pts[i + 1]
        ln = math.hypot(x1 - x0, y1 - y0)
        steps = max(1, int(ln / (S * 0.6)))
        for k in range(steps + 1):
            t = k / steps
            x, y = x0 + (x1 - x0) * t, y0 + (y1 - y0) * t
            dr.ellipse([x - r, y - r, x + r, y + r], fill=INK)

def closed(pts, width):
    stroke(pts + pts[:1], width)

SW = 9
closed(outline, SW)

thumb = chain([
    ((196, 306), (252, 322), 26),
    ((252, 322), (278, 300), 16),
])
stroke(thumb, SW - 1)
dr.ellipse([270 * S, 292 * S, 288 * S, 310 * S], fill=FILL, outline=INK, width=7 * S)

for (x, y) in ((200, 176), (202, 202), (348, 196)):
    stroke([(x * S, y * S), ((x + 16) * S, (y + 2) * S)], 6)

stroke([(204 * S, 452 * S), (258 * S, 450 * S)], 6)
stroke([(272 * S, 450 * S), (318 * S, 452 * S)], 6)

out = img.resize((512, 512), Image.LANCZOS)
out.save(r'assets/homework/hands/goat.png', optimize=True)
print('goat vector icon written')
