import json, sys, time, base64, copy, re, pathlib, urllib.request

sys.stdout.reconfigure(encoding="utf-8")
BASE = pathlib.Path(r"E:\Project\мой сайт 2")
OUT = BASE / "картинки"
OUT.mkdir(exist_ok=True)
TPL = json.loads(pathlib.Path(r"C:\Users\Лена\.config\kilo\skills\comfyui-image-gen\templates\qwen2.1-t2i.send.api.json").read_text(encoding="utf-8"))
ITEMS = json.loads((BASE / "js" / "attn-sounds.js").read_text(encoding="utf-8").split("=", 1)[1].strip().rstrip(";"))

CFG = [pathlib.Path.home() / ".config" / "kilo" / p for p in ("kilo.jsonc", "kilo.json")]

def load_cfg():
    for p in CFG:
        if p.exists():
            raw = "\n".join(l for l in p.read_text(encoding="utf-8").splitlines() if not l.strip().startswith("//"))
            mcp = json.loads(raw).get("mcp", {}).get("comfyui")
            if mcp and mcp.get("url"):
                return mcp["url"], (mcp.get("headers") or {})
    raise SystemExit("mcp.comfyui.url not found")

SESSION = None
NID = [0]

def post(url, headers, payload, want_resp=True):
    global SESSION
    NID[0] += 1
    payload["jsonrpc"] = "2.0"
    if want_resp:
        payload["id"] = NID[0]
    req = urllib.request.Request(url, data=json.dumps(payload).encode(), method="POST")
    req.add_header("Content-Type", "application/json")
    req.add_header("Accept", "application/json, text/event-stream")
    for k, v in headers.items():
        req.add_header(k, v)
    if SESSION:
        req.add_header("Mcp-Session-Id", SESSION)
    with urllib.request.urlopen(req, timeout=300) as r:
        SESSION = r.headers.get("Mcp-Session-Id") or SESSION
        body = r.read().decode("utf-8", "replace")
        ctype = r.headers.get("Content-Type", "")
    if not want_resp:
        return None
    if "text/event-stream" in ctype:
        msgs = [json.loads(l[5:].strip()) for ev in body.split("\n\n") for l in ev.splitlines() if l.startswith("data:")]
        for m in msgs:
            if m.get("id") == payload["id"]:
                return m
        return msgs[-1] if msgs else None
    return json.loads(body)

def init(url, headers):
    post(url, headers, {"method": "initialize", "params": {
        "protocolVersion": "2024-11-05", "capabilities": {},
        "clientInfo": {"name": "attn-img-driver", "version": "1.0"}}})
    post(url, headers, {"method": "notifications/initialized", "params": {}}, want_resp=False)

def call(url, headers, tool, args):
    r = post(url, headers, {"method": "tools/call", "params": {"name": tool, "arguments": args}})
    res = (r or {}).get("result") or {}
    texts = [c["text"] for c in res.get("content", []) if c.get("type") == "text"]
    images = [c for c in res.get("content", []) if c.get("type") == "image"]
    return "\n".join(texts), images

STYLE = ("watercolor children's picture book illustration, soft pastel colors, "
         "isolated centered object on pure white background, simple clean shapes, "
         "no text, no letters, no watermark. Subject: ")

def key_of(t):
    return re.sub(r"\W+", " ", t.lower()).strip()

uniq = {}
order = []
for it in ITEMS:
    k = key_of(it["t"])
    if k not in uniq:
        uniq[k] = it["f"]
        order.append(it)

url, headers = load_cfg()
init(url, headers)
UUID = re.compile(r"[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}")

print(f"unique subjects: {len(order)} of {len(ITEMS)} sounds", flush=True)
jobs = []
for i, it in enumerate(order):
    wf = copy.deepcopy(TPL)
    wf["466"]["inputs"]["prompt"] = STYLE + it["t"]
    wf["466"]["inputs"]["resolution"] = 640
    wf["469"]["inputs"]["width"] = 640
    wf["469"]["inputs"]["height"] = 640
    wf["471"]["inputs"]["seed"] = 730000 + i
    wf["461"]["inputs"]["filename_prefix"] = "mcp-agent/attn"
    t, _ = call(url, headers, "enqueue_workflow", {"action": "enqueue", "workflow": wf})
    m = UUID.search(t)
    if not m:
        print("ENQUEUE FAIL:", it["f"], t[:300], flush=True)
        continue
    jobs.append((it["f"], it["t"], m.group(0)))
    if (i + 1) % 20 == 0 or i + 1 == len(order):
        print(f"enqueued {i+1}/{len(order)}", flush=True)

deadline = time.time() + 2.5 * 3600
while time.time() < deadline:
    t, _ = call(url, headers, "queue", {"action": "list"})
    running = len(re.findall(r'"prompt_id"', t[:t.find("queue_pending")] if "queue_pending" in t else t))
    m = re.search(r'"queue_pending"\s*:\s*\[(.*)', t, re.S)
    pending = len(UUID.findall(m.group(1))) if m else 0
    print(f"queue: running~{running} pending~{pending}", flush=True)
    if pending == 0 and running == 0:
        break
    time.sleep(20)

print("downloading", flush=True)
got = {}
for f, title, pid in jobs:
    t, _ = call(url, headers, "get_history", {"action": "list", "prompt_id": pid})
    m = re.search(r"mcp-agent/attn/[^\s*`\"|]+\.png", t)
    if not m:
        print("HISTORY MISS:", f, title, flush=True)
        continue
    t2, imgs = call(url, headers, "get_image", {"action": "get", "filename": m.group(0)})
    if not imgs:
        print("GET IMG MISS:", f, m.group(0), t2[:200], flush=True)
        continue
    dest = OUT / (pathlib.Path(f).stem + ".png")
    dest.write_bytes(base64.b64decode(imgs[0]["data"]))
    got[f] = dest.name
    if len(got) % 20 == 0:
        print(f"saved {len(got)}/{len(jobs)}", flush=True)

manifest = []
for it in ITEMS:
    img = got.get(it["f"]) or got.get(uniq[key_of(it["t"])])
    manifest.append({"f": it["f"], "t": it["t"], "e": it["e"], "img": img})
(OUT / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=1), encoding="utf-8")
print(f"DONE images={len(got)}/{len(jobs)} mapped={sum(1 for m in manifest if m['img'])}/{len(ITEMS)}", flush=True)
