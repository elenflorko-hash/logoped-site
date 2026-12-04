import sys, pathlib
from PIL import Image

SRC = pathlib.Path(r"C:\Users\1288~1\AppData\Local\Temp\kilo\pg_docx\word\media")
OUT = pathlib.Path("outputs/pg/crops")
OUT.mkdir(parents=True, exist_ok=True)

def alpha_mask(im, thr=30):
    im = im.convert("RGBA")
    w, h = im.size
    px = im.load()
    grid = [[px[x, y][3] >= thr for x in range(w)] for y in range(h)]
    return grid, w, h

def components(grid, w, h, dil=3):
    if dil > 0:
        g = [[False]*w for _ in range(h)]
        for y in range(h):
            for x in range(w):
                if grid[y][x]:
                    for dy in range(-dil, dil+1):
                        for dx in range(-dil, dil+1):
                            ny, nx = y+dy, x+dx
                            if 0 <= ny < h and 0 <= nx < w:
                                g[ny][nx] = True
        grid = g
    seen = [[False]*w for _ in range(h)]
    comps = []
    for y0 in range(h):
        for x0 in range(w):
            if grid[y0][x0] and not seen[y0][x0]:
                stack = [(x0, y0)]
                seen[y0][x0] = True
                minx, miny, maxx, maxy = x0, y0, x0, y0
                while stack:
                    x, y = stack.pop()
                    if x < minx: minx = x
                    if x > maxx: maxx = x
                    if y < miny: miny = y
                    if y > maxy: maxy = y
                    for dx, dy in ((1,0),(-1,0),(0,1),(0,-1)):
                        nx, ny = x+dx, y+dy
                        if 0 <= nx < w and 0 <= ny < h and grid[ny][nx] and not seen[ny][nx]:
                            seen[ny][nx] = True
                            stack.append((nx, ny))
                comps.append((minx, miny, maxx, maxy))
    return comps

for name in sys.argv[1:]:
    p = SRC / name
    im = Image.open(p)
    scale = 2 if max(im.size) > 1600 else 1
    if scale > 1:
        im = im.resize((im.width // scale, im.height // scale), Image.LANCZOS)
    grid, w, h = alpha_mask(im)
    comps = components(grid, w, h)
    big = [c for c in comps if (c[2]-c[0]) > w*0.05 and (c[3]-c[1]) > h*0.08]
    big.sort(key=lambda c: ((c[1]) // (h // 4), c[0]))
    stem = p.stem
    n = 0
    for (x0, y0, x1, y1) in big:
        pad = 6
        x0 = max(0, x0*scale - pad); y0 = max(0, y0*scale - pad)
        x1 = min(im.width*scale, x1*scale + pad); y1 = min(im.height*scale, y1*scale + pad)
        if scale > 1:
            base = Image.open(p).convert("RGBA")
            crop = base.crop((x0, y0, x1, y1))
        else:
            crop = im.crop((x0, y0, x1, y1))
        n += 1
        out = OUT / (stem + "_" + str(n) + ".png")
        crop.save(out)
    print(stem, "hands:", n, [((c[2]-c[0])*scale, (c[3]-c[1])*scale) for c in big])
