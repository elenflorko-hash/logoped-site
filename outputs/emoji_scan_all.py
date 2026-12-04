import re, sys, io

files = [
    "index.html", "homework.html", "admin.html", "privacy.html",
    "css/style.css", "css/homework.css", "css/admin.css",
]
import os
for d in ("css", "js"):
    for fn in sorted(os.listdir(d)):
        p = d + "/" + fn
        if p not in files:
            files.append(p)

pat = re.compile(
    "[\U0001F000-\U0001FAFF\U00002600-\U000027BF\U0001F1E6-\U0001F1FF\u2B00-\u2BFF\u2190-\u21FF\u2139\uFE0F\u203C\u2049]"
)

out = io.open("outputs/emoji_all.txt", "w", encoding="utf-8")
for f in files:
    if not os.path.exists(f):
        out.write("MISSING " + f + "\n")
        continue
    try:
        text = io.open(f, encoding="utf-8").read()
    except UnicodeDecodeError:
        text = io.open(f, encoding="cp1251", errors="replace").read()
    for i, line in enumerate(text.splitlines(), 1):
        ms = list(pat.finditer(line))
        if not ms:
            continue
        s = line.strip()
        if len(s) > 160:
            s = s[:160] + "..."
        codes = " ".join("U+%04X" % ord(m.group(0)) for m in ms)
        out.write("%s:%d: %s | %s\n" % (f, i, codes, s))
out.close()
print("done")
