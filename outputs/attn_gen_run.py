import json, sys, time, base64, copy, re, pathlib, urllib.request

sys.stdout.reconfigure(encoding="utf-8")
BASE = pathlib.Path(r"E:\Project\мой сайт 2")
OUT = BASE / "картинки"
OUT.mkdir(exist_ok=True)
TPL = json.loads(pathlib.Path(r"C:\Users\Лена\.config\kilo\skills\comfyui-image-gen\templates\qwen2.1-t2i.send.api.json").read_text(encoding="utf-8"))

ITEMS = []
for ln in (BASE / "outputs" / "attn_gen3.txt").read_text(encoding="utf-8").splitlines():
    ln = ln.strip()
    if ln and not ln.startswith("#"):
        cid, desc = ln.split("|", 1)
        ITEMS.append((cid, desc))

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
        "clientInfo": {"name": "attn-gen-driver", "version": "1.0"}}})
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

url, headers = load_cfg()
init(url, headers)
UUID = re.compile(r"[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}")

todo = [(c, d) for c, d in ITEMS if not (OUT / f"gen_{c}.png").exists()]
print(f"subjects={len(ITEMS)} to_generate={len(todo)}", flush=True)
jobs = []
for i, (cid, desc) in enumerate(todo):
    wf = copy.deepcopy(TPL)
    wf["466"]["inputs"]["prompt"] = STYLE + desc
    wf["466"]["inputs"]["negative_prompt"] = "text, letters, watermark, photo, realistic"
    wf["469"]["inputs"]["width"] = 640
    wf["469"]["inputs"]["height"] = 640
    wf["471"]["inputs"]["seed"] = 740000 + i
    wf["461"]["inputs"]["filename_prefix"] = "mcp-agent/attn2"
    t, _ = call(url, headers, "enqueue_workflow", {"action": "enqueue", "workflow": wf})
    m = UUID.search(t)
    if not m:
        print("ENQUEUE FAIL:", cid, t[:300], flush=True)
        continue
    jobs.append((cid, desc, m.group(0)))
print(f"enqueued {len(jobs)}", flush=True)

deadline = time.time() + 2.5 * 3600
while time.time() < deadline:
    t, _ = call(url, headers, "queue", {"action": "list"})
    pr = re.search(r'"pending"\s*:\s*(\d+)', t)
    rr = re.search(r'"running"\s*:\s*(\d+)', t)
    pending = int(pr.group(1)) if pr else 0
    running = int(rr.group(1)) if rr else 1
    print(f"queue: pending~{pending}", flush=True)
    if pending == 0 and running == 0:
        break
    time.sleep(15)

got = {}
for cid, desc, pid in jobs:
    t, _ = call(url, headers, "get_history", {"action": "list", "prompt_id": pid})
    m = re.search(r"mcp-agent/attn2/[^\s*`\"|]+\.png", t)
    if not m:
        print("HISTORY MISS:", cid, desc, flush=True)
        continue
    t2, imgs = call(url, headers, "get_image", {"action": "get", "filename": m.group(0)})
    if not imgs:
        print("GET MISS:", cid, m.group(0), t2[:200], flush=True)
        continue
    (OUT / f"gen_{cid}.png").write_bytes(base64.b64decode(imgs[0]["data"]))
    got[cid] = True
    print(f"saved {len(got)}/{len(jobs)} {cid}", flush=True)
print(f"DONE generated={len(got)}/{len(jobs)}", flush=True)
