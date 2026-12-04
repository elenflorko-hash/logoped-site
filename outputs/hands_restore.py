from PIL import Image
import os

SRC = r"E:\Project\мой сайт 2\outputs\icons"
DST = r"E:\Project\мой сайт 2\assets\homework\hands"
MAP = {
    "fist.png": "fist.png",
    "edge.png": "edge.png",
    "openpalm.png": "open.png",
    "goat.png": "goat.png",
    "ring1.png": "ring1.png",
    "ring2.png": "ring2.png",
    "ring3.png": "ring3.png",
    "ring4.png": "ring4.png",
    "rabbit.png": "rabbit.png",
    "blinup.png": "blinUp.png",
    "blindown.png": "blinDown.png",
}
for src, dst in MAP.items():
    im = Image.open(os.path.join(SRC, src)).convert("RGBA")
    im = im.resize((256, 256), Image.LANCZOS)
    im.save(os.path.join(DST, dst))
    print(dst, im.size)
