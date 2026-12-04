import json, io, os, subprocess, sys, time

PROJ = r'E:\Project\мой сайт 2'
EDIT = r'C:\Users\1288~1\.config\kilo\skills\comfyui-image-edit\scripts\edit_run.py'
MASTERS = r'C:\Users\1288~1\AppData\Local\Temp\kilo\attn_masters'
LOG = r'C:\Users\1288~1\AppData\Local\Temp\kilo\attn_progress.log'
os.makedirs(MASTERS, exist_ok=True)

uniq = json.load(io.open(r'C:\Users\1288~1\AppData\Local\Temp\kilo\attn_unique.json', encoding='utf-8'))
m = json.load(io.open(os.path.join(PROJ, 'outputs', 'attn_gen_map.json'), encoding='utf-8'))
base_seed = 91000

def log(msg):
    line = '%s %s' % (time.strftime('%H:%M:%S'), msg)
    with io.open(LOG, 'a', encoding='utf-8') as f:
        f.write(line + '\n')

def run_one(sid, desc, seed, dest):
    wf = os.path.join(PROJ, 'outputs', '_edit_%s.json' % sid)
    p = subprocess.run([sys.executable, EDIT,
        '--image1', os.path.join(PROJ, 'картинки', 'gen_s094.png'),
        '--prompt', 'Replace the elephant with %s. Keep the exact same gentle watercolor children\'s illustration style, thin dark ink outlines, muted pastel colors, plain white background, single centered object, no text, no letters.' % desc,
        '--negative', 'text, letters, words, watermark, signature',
        '--width', '1024', '--height', '1024',
        '--seed', str(seed),
        '--dest', dest], capture_output=True, text=True, timeout=600)
    try:
        os.remove(wf)
    except OSError:
        pass
    out = (p.stdout or '') + (p.stderr or '')
    ok = 'SAVED:' in out and p.returncode == 0 and os.path.exists(dest)
    if not ok:
        log('FAIL %s rc=%s :: %s' % (sid, p.returncode, out.strip().replace('\n', ' ')[:400]))
    return ok

todo = []
for i, x in enumerate(uniq):
    sid = x['f'][:-4]
    if sid not in m:
        continue
    dest = os.path.join(MASTERS, sid + '.png')
    if os.path.exists(dest) and os.path.getsize(dest) > 100000:
        continue
    todo.append((i, sid, m[sid], dest))

log('START total=%d todo=%d' % (len(m), len(todo)))
fails = []
for idx, (i, sid, desc, dest) in enumerate(todo):
    ok = run_one(sid, desc, base_seed + i, dest)
    if not ok:
        time.sleep(5)
        ok = run_one(sid, desc, base_seed + 7777 + i, dest)
    if ok:
        log('OK  %s (%d/%d)' % (sid, idx + 1, len(todo)))
    else:
        fails.append(sid)
log('DONE ok=%d fail=%d fails=%s' % (len(todo) - len(fails), len(fails), ','.join(fails)))
