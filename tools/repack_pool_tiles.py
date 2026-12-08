import os
import sys
from PIL import Image

sys.path.insert(0, os.path.dirname(__file__))
from repack_b_tiles import silhouette, trim_edge_bands, grow

ROOT = os.path.join(os.path.dirname(__file__), "..")
SRC = os.path.join(ROOT, "outputs", "pool")
OUT = os.path.join(ROOT, "img", "shadow")

IDS = ["fr1", "fr2", "fr3", "fr4", "fr5", "fr6",
       "ve1", "ve2", "ve3", "ve4", "ve5", "ve6",
       "tr1", "tr2", "tr3", "tr4",
       "to1", "to2", "to3", "to4"]

for fid in IDS:
    src = os.path.join(SRC, fid + ".png")
    if not os.path.exists(src):
        print("missing", fid)
        continue
    img = trim_edge_bands(Image.open(src).convert("RGB"))
    sil = silhouette(img)
    bbox = sil.getbbox()
    if not bbox:
        print("EMPTY sil", fid)
        continue
    box = grow(img.load(), img.width, img.height, bbox)
    color = img.crop(box)
    color.thumbnail((440, 440))
    color.save(os.path.join(OUT, "%s_c.png" % fid))
    gray = Image.new("RGB", sil.size, (255, 255, 255))
    gray.paste((0x7A, 0x7A, 0x7A), (0, 0, sil.size[0], sil.size[1]), sil)
    shadow = gray.crop(box)
    shadow.thumbnail((440, 440))
    shadow.save(os.path.join(OUT, "%s_s.png" % fid))
    print(fid, "box=%s color=%s shadow=%s" % (box, color.size, shadow.size))
