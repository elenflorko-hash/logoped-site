import json, io

p = 'outputs/attn_mapping.json'
m = json.load(io.open(p, encoding='utf-8'))
fix = {
    's004.mp3': 's004', 's161.mp3': 's004', 's129.mp3': 's004',
    's032.mp3': 's032', 's070.mp3': 's070',
    's140.mp3': 's140', 's141.mp3': 's141', 's147.mp3': 's147',
    's209.mp3': 's209', 's236.mp3': 's236',
}
for k, g in fix.items():
    assert k in m, k
    m[k] = ['g', g]
io.open(p, 'w', encoding='utf-8').write(json.dumps(m, ensure_ascii=False, indent=1))
print('mapping fixed:', len(fix))
