import json, io, os
from PIL import Image

PROJ = r'E:\Project\мой сайт 2'
MASTERS = r'C:\Users\1288~1\AppData\Local\Temp\kilo\attn_masters'
OUT = os.path.join(PROJ, 'assets', 'homework', 'sounds')
os.makedirs(OUT, exist_ok=True)

uniq = json.load(io.open(r'C:\Users\1288~1\AppData\Local\Temp\kilo\attn_unique.json', encoding='utf-8'))
rep = {x['f'][:-4]: None for x in uniq}

def master_path(sid):
    cands = [
        os.path.join(MASTERS, sid + '.png'),
        os.path.join(OUT, sid + '.png'),
    ]
    if sid == 's094':
        cands.append(os.path.join(PROJ, 'картинки', 'gen_s094.png'))
    for c in cands:
        if os.path.exists(c):
            return c
    return None

made, missing = 0, []
for sid in rep:
    src = master_path(sid)
    if not src:
        missing.append(sid)
        continue
    img = Image.open(src).convert('RGB')
    img = img.resize((480, 480), Image.LANCZOS)
    dst = os.path.join(OUT, sid + '.webp')
    img.save(dst, 'WEBP', quality=88, method=6)
    made += 1
    if src.lower().endswith('.png') and os.path.dirname(src) == OUT:
        os.remove(src)

captions_rep = {x['t'].strip().lower(): x['f'][:-4] for x in uniq}
sounds = json.load(io.open(os.path.join(PROJ, 'js', 'attn-sounds.js'), encoding='utf-8-sig'))
lines = []
for d in sounds:
    sid = captions_rep.get(d['t'].strip().lower(), d['f'][:-4])
    lines.append('"%s": "assets/homework/sounds/%s.webp"' % (d['f'], sid))
missing_files = []
for d, l in zip(sounds, lines):
    if not os.path.exists(os.path.join(OUT, d['f'][:-4] if False else l.split('"')[3].split('/')[-1])):
        missing_files.append(d['f'])
js = 'window.ATTN_IMG = {\n' + ',\n'.join(lines) + '\n};\n'
io.open(os.path.join(PROJ, 'js', 'attn-images.js'), 'w', encoding='utf-8').write(js)
print('webp made', made, 'missing masters', len(missing), missing)
print('entries', len(lines), 'missing webp', len(missing_files))
