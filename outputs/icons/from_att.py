import os
from PIL import Image, ImageDraw, ImageFilter

PREV = r"C:\Users\Лена\AppData\Roaming\Code\User\globalStorage\kilocode.kilo-code\image-preview"
DST = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "assets", "homework", "hands")

FILES = {
    "fist": os.path.join(PREV, "1796304752217-image.png"),
    "edge": os.path.join(PREV, "1796304759329-image.png"),
    "open": os.path.join(PREV, "1796304601809-image.png"),
}

BG = (247, 248, 250)
LAV = (188, 165, 240)
DARK = (43, 44, 52)
WHITE = (255, 255, 255)
FINAL = 256
HAND_MAX = 152
HALO_D = 196
HALO_BLUR = 20

for name, path in FILES.items():
    im = Image.open(path).convert("RGB")
    px = im.load()
    w, h = im.size
    out = im.copy()
    opx = out.load()
    minx, miny, maxx, maxy = w, h, -1, -1
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            luma = (r + g + b) // 3
            if luma < 130:
                opx[x, y] = DARK
                if x < minx: minx = x
                if x > maxx: maxx = x
                if y < miny: miny = y
                if y > maxy: maxy = y
            elif g - r >= 8:
                opx[x, y] = BG
            else:
                opx[x, y] = WHITE
    pad = 2
    x0, y0 = max(0, minx - pad), max(0, miny - pad)
    x1, y1 = min(w, maxx + 1 + pad), min(h, maxy + 1 + pad)
    hand = out.crop((x0, y0, x1, y1))
    hw, hh = hand.size
    scale = HAND_MAX / max(hw, hh)
    nh = hand.resize((max(1, round(hw * scale)), max(1, round(hh * scale))), Image.LANCZOS)

    canvas = Image.new("RGB", (FINAL, FINAL), BG)
    halo = Image.new("RGBA", (FINAL, FINAL), (0, 0, 0, 0))
    d = ImageDraw.Draw(halo)
    o = (FINAL - HALO_D) // 2
    d.ellipse([o, o, o + HALO_D - 1, o + HALO_D - 1], fill=LAV + (255,))
    halo = halo.filter(ImageFilter.GaussianBlur(HALO_BLUR))
    canvas = canvas.convert("RGBA")
    canvas.alpha_composite(halo)
    canvas.paste(nh, (FINAL // 2 - nh.size[0] // 2, FINAL // 2 - nh.size[1] // 2), nh)
    canvas.convert("RGB").save(os.path.join(DST, name + ".png"), optimize=True)
    print(name, "hand=", (hw, hh), "->", nh.size)
