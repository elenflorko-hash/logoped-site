import os
import shutil
import time
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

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
    ('fist',     'sheet1', (11, 19, 146, 140)),
    ('edge',     'sheet1', (178, 14, 358, 140)),
    ('open',     'sheet1', (382, 20, 517, 141)),
    ('ring1',    'sheet2', (11, 24, 150, 225)),
    ('ring2',    'sheet2', (165, 33, 300, 226)),
    ('ring3',    'sheet2', (316, 27, 450, 221)),
    ('ring4',    'sheet2', (469, 22, 596, 213)),
    ('rabbit',   'sheet3', (18, 37, 166, 202)),
    ('goat',     'sheet3', (188, 16, 315, 222)),
    ('blinUp',   'sheet4', (7, 32, 278, 175)),
    ('blinDown', 'sheet4', (349, 18, 626, 177)),
]

def connected_remove(mask, seed_mask, min_unseeded, min_any):
    h, w = mask.shape
    seen = np.zeros((h, w), dtype=bool)
    for y in range(h):
        for x in range(w):
            if mask[y, x] == 0 or seen[y, x]:
                continue
            stack = [(x, y)]
            seen[y, x] = True
            comp = []
            seeded = False
            while stack:
                cx, cy = stack.pop()
                comp.append((cy, cx))
                if seed_mask[cy, cx]:
                    seeded = True
                for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    nx, ny = cx + dx, cy + dy
                    if 0 <= nx < w and 0 <= ny < h and mask[ny, nx] and not seen[ny, nx]:
                        seen[ny, nx] = True
                        stack.append((nx, ny))
            if (not seeded and len(comp) < min_unseeded) or len(comp) < min_any:
                for cy, cx in comp:
                    mask[cy, cx] = 0
    return mask

def pink_info(crop):
    arr = np.asarray(crop.convert('RGB')).astype(np.int16)
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
    pink = (r > 140) & (b > 120) & ((r - g) > 35) & ((b - g) > 25)
    if not np.any(pink):
        raise SystemExit('no pink')
    ys, xs = np.where(pink)
    bbox = (int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max()))
    colors = arr[pink]
    color = (int(colors[:, 0].mean()), int(colors[:, 1].mean()), int(colors[:, 2].mean()))
    return bbox, color

def build_line_mask(crop, circle_mask_arr):
    arr = np.asarray(crop.convert('RGB')).astype(np.int16)
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
    pink = (r > 130) & (b > 110) & ((r - g) > 25) & ((b - g) > 15)
    total = arr[:, :, 0] + arr[:, :, 1] + arr[:, :, 2]
    mask = ((total < 700) & ~pink).astype(np.uint8) * 255
    mask = Image.fromarray(mask, 'L').filter(ImageFilter.MedianFilter(3))
    mask = (np.asarray(mask) > 127).astype(np.uint8) * 255
    seed = (circle_mask_arr > 0) | (total < 350)
    mask = connected_remove(mask, seed, 70, 20)
    mask = Image.fromarray(mask, 'L').filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.MinFilter(3))
    mask = (np.asarray(mask) > 127).astype(np.uint8) * 255
    mask = connected_remove(mask, seed, 90, 25)
    return mask

def make_icon(crop):
    bbox, color = pink_info(crop)
    rgb = Image.new('RGB', crop.size, (255, 255, 255))
    draw = ImageDraw.Draw(rgb)
    draw.ellipse(bbox, fill=color)
    circle_mask = Image.new('L', crop.size, 0)
    ImageDraw.Draw(circle_mask).ellipse(bbox, fill=255)
    circle_mask_arr = np.asarray(circle_mask)
    line_mask = build_line_mask(crop, circle_mask_arr)

    rgb_arr = np.array(rgb)
    rgb_arr[line_mask > 0] = (18, 18, 18)
    union = np.maximum(circle_mask_arr, line_mask)
    out = Image.fromarray(rgb_arr, 'RGB').convert('RGBA')
    alpha = Image.fromarray(union, 'L')
    out.putalpha(alpha)

    ys, xs = np.where(union > 0)
    if len(xs) == 0:
        raise SystemExit('empty icon')
    x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    side = max(x1 - x0, y1 - y0) + 24
    paste_x = (side - crop.width) // 2
    paste_y = (side - crop.height) // 2
    canvas = Image.new('RGBA', (side, side), (0, 0, 0, 0))
    canvas.paste(out, (paste_x, paste_y), alpha)
    return canvas

def main():
    os.makedirs(BACKUP_DIR, exist_ok=True)
    for f in os.listdir(OUT_DIR):
        shutil.copy2(os.path.join(OUT_DIR, f), os.path.join(BACKUP_DIR, f))

    sources = {k: Image.open(v).convert('RGB') for k, v in SRC.items()}
    for name, sheet, (left, top, right, bottom) in POSES:
        crop = sources[sheet].crop((left, top, right, bottom))
        final = make_icon(crop).resize((512, 512), Image.LANCZOS)
        final.save(os.path.join(OUT_DIR, name + '.png'), optimize=True)
        print('wrote', name + '.png', crop.size, '->', final.size)

if __name__ == '__main__':
    main()
