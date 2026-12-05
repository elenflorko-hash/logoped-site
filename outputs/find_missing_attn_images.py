import json
import os
import re

def load_js_value(path, pattern):
    text = open(path, encoding='utf-8').read()
    match = re.search(pattern, text, re.S)
    value = match.group(1)
    value = re.sub(r',(\s*[}\]])', r'\1', value)
    return json.loads(value)

img_map = load_js_value('js/attn-images.js', r'window\.ATTN_IMG\s*=\s*({.*?});')
sounds = load_js_value('js/attn-sounds.js', r'window\.ATTN_SOUNDS\s*=\s*(\[.*\]);')
title_by_file = {s['f']: s['t'] for s in sounds}

missing = {}
for sound_file, image_file in img_map.items():
    if not os.path.exists(image_file):
        missing.setdefault(image_file, []).append(title_by_file.get(sound_file, ''))

os.makedirs('outputs', exist_ok=True)
with open('outputs/missing_attn_images.json', 'w', encoding='utf-8') as f:
    json.dump({img: titles[0] for img, titles in sorted(missing.items())}, f, ensure_ascii=False, indent=2)
with open('outputs/missing_attn_images.txt', 'w', encoding='utf-8') as f:
    for img, titles in sorted(missing.items()):
        f.write(f'{img}\t{titles[0]}\n')
