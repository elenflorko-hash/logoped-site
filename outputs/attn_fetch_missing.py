import json, sys, re, base64, copy, pathlib

sys.stdout.reconfigure(encoding="utf-8")
BASE = pathlib.Path(r"E:\Project\мой сайт 2")
OUT = BASE / "картинки"
TMP = BASE / "outputs" / "fetch_tmp"
TMP.mkdir(exist_ok=True)

ITEMS = []
for ln in (BASE / "outputs" / "attn_gen3.txt").read_text(encoding="utf-8").splitlines():
    ln = ln.strip()
    if ln and not ln.startswith("#"):
        cid, desc = ln.split("|", 1)
        ITEMS.append((cid, desc))
todo = [c for c, d in ITEMS if not (OUT / f"gen_{c}.png").exists()]
print(f"missing cids={len(todo)}: {todo}", flush=True)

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

import urllib.request

def init(url, headers):
    post(url, headers, {"method": "initialize", "params": {
        "protocolVersion": "2024-11-05", "capabilities": {},
        "clientInfo": {"name": "attn-fetch", "version": "1.0"}}})
    post(url, headers, {"method": "notifications/initialized", "params": {}}, want_resp=False)

def call(url, headers, tool, args):
    r = post(url, headers, {"method": "tools/call", "params": {"name": tool, "arguments": args}})
    res = (r or {}).get("result") or {}
    texts = [c["text"] for c in res.get("content", []) if c.get("type") == "text"]
    images = [c for c in res.get("content", []) if c.get("type") == "image"]
    return "\n".join(texts), images

url, headers = load_cfg()
init(url, headers)

listing, _ = call(url, headers, "get_image", {"action": "list_outputs", "pattern": "attn2", "limit": 100})
files = re.findall(r"mcp-agent/attn2_(\d+)_[^ \t]*\.png", listing)
nums = sorted(set(int(n) for n in files))
if not nums:
    raise SystemExit("no attn2 files found")
NEW = [n for n in nums if n > 56]
NEW = sorted(NEW)
print(f"new server files: {NEW}", flush=True)
if len(NEW) < len(todo):
    raise SystemExit(f"only {len(NEW)} new server files for {len(todo)} missing cids, wait and rerun")

for cid, n in zip(todo, NEW):
    fname = f"mcp-agent/attn2_{n:05d}_.png"
    t, imgs = call(url, headers, "get_image", {"action": "get", "filename": fname})
    if not imgs:
        print(f"GET MISS {cid} {fname}: {t[:200]}", flush=True)
        continue
    (OUT / f"gen_{cid}.png").write_bytes(base64.b64decode(imgs[0]["data"]))
    print(f"saved {cid} <- {fname}", flush=True)
print(f"DONE fetched ok, remaining missing: {[c for c in todo if not (OUT / f'gen_{c}.png').exists()]}", flush=True)
