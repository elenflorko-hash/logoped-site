import os
import shutil
import time
import numpy as np
from PIL import Image, ImageFilter

OUT_DIR = r'assets/homework/hands'
BACKUP_BASE = r'outputs\hands_backup'
BACKUP_DIR = os.path.join(BACKUP_BASE, time.strftime('%Y%m%d-%H%M%S'))
SRC = {
    'sheet1': r'C:\Users\Лена\Desktop\артикуляция\кулак ребро ладонь.png',
    'sheet2': r'C:\Users\Лена\Desktop\артикуляция\б-4.png',
    'sheet3': r'C:\Users\Лена\Desktop\артикуляция\зайчик коза.png',
    'sheet4': r'C:\Users\Лена\Desktop\артикуляция\верх-них.png',
}

POSES = [
    ('fist',     'sheet1', (14, 19, 146, 140)),
    ('edge',     'sheet1', (178, 14, 358, 140)),
    ('open',     'sheet1', (382, 20, 517, 141)),
    ('ring1',    'sheet2', (11, 24, 150, 225)),
    ('ring2',    'sheet2', (165, 33, 300, 226)),
    ('ring3',    'sheet2', (316, 27, 450, 221)),
    ('ring4',    'sheet2', (469, 22, 596, 213)),
    ('rabbit',   'sheet3', (18, 37, 166, 202)),
    ('goat',     'sheet3', (188, 16, 315, 222)),
    ('blinUp',   'sheet4', (10, 32, 278, 175)),
    ('blinDown', 'sheet4', (349, 18, 623, 177)),
]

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

def drop_islands(alpha, min_size):
    h, w = alpha.shape
    seen = np.zeros((h, w), dtype=bool)
    for y in range(h):
        for x in range(w):
            if alpha[y, x] == 0 or seen[y, x]:
                continue
            stack = [(x, y)]
            seen[y, x] = True
            comp = []
            while stack:
                cx, cy = stack.pop()
                comp.append((cy, cx))
                for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    nx, ny = cx + dx, cy + dy
                    if 0 <= nx < w and 0 <= ny < h and alpha[ny, nx] and not seen[ny, nx]:
                        seen[ny, nx] = True
                        stack.append((nx, ny))
            if len(comp) < min_size:
                for cy, cx in comp:
                    alpha[cy, cx] = 0
    return alpha

def make_icon(crop):
    arr = np.asarray(crop.convert('RGB')).astype(np.int16)
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
    mx = np.maximum(np.maximum(r, g), b)
    mn = np.minimum(np.minimum(r, g), b)
    whiteish = (mn > 165) & ((mx - mn) < 45)
    bg = flood_bg(whiteish)
    alpha = np.where(bg, 0, 255).astype(np.uint8)
    a_img = Image.fromarray(alpha, 'L').filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(3))
    alpha = (np.asarray(a_img) > 127).astype(np.uint8) * 255
    alpha = drop_islands(alpha, 40)
    out = crop.convert('RGBA')
    out.putalpha(Image.fromarray(alpha, 'L'))
    ys, xs = np.where(alpha > 0)
    x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    out = out.crop((x0, y0, x1 + 1, y1 + 1))
    alpha = alpha[y0:y1 + 1, x0:x1 + 1]
    side = out.width + 24 if out.width >= out.height else out.height + 24
    canvas = Image.new('RGBA', (side, side), (0, 0, 0, 0))
    canvas.paste(out, ((side - out.width) // 2, (side - out.height) // 2), Image.fromarray(alpha, 'L'))
    return canvas

def main():
    os.makedirs(BACKUP_DIR, exist_ok=True)
    for f in os.listdir(OUT_DIR):
        shutil.copy2(os.path.join(OUT_DIR, f), os.path.join(BACKUP_DIR, f))
    sources = {k: Image.open(v).convert('RGB') for k, v in SRC.items()}
    for name, sheet, box in POSES:
        crop = sources[sheet].crop(box)
        final = make_icon(crop).resize((512, 512), Image.LANCZOS)
        final.save(os.path.join(OUT_DIR, name + '.png'), optimize=True)
        print('wrote', name + '.png', crop.size)

if __name__ == '__main__':
    main()
