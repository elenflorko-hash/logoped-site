import re, io, os

files = ["index.html", "homework.html", "admin.html", "privacy.html"]
for d in ("css", "js"):
    for fn in sorted(os.listdir(d)):
        files.append(d + "/" + fn)

ent = re.compile("&#(x?)([0-9a-fA-F]+);")

def emoji_cp(cp):
    return (0x1F000 <= cp <= 0x1FAFF or 0x2600 <= cp <= 0x27BF or
            0x2B00 <= cp <= 0x2BFF or 0x2300 <= cp <= 0x23FF or
            0x1F1E6 <= cp <= 0x1F1FF or cp == 0xFE0F or cp == 0x2139 or
            0x1F900 <= cp <= 0x1F9FF)

out = io.open("outputs/emoji_entities.txt", "w", encoding="utf-8")
for f in files:
    text = io.open(f, encoding="utf-8", errors="replace").read()
    for i, line in enumerate(text.splitlines(), 1):
        for m in ent.finditer(line):
            cp = int(m.group(2), 16 if m.group(1) else 10)
            if emoji_cp(cp):
                s = line.strip()
                if len(s) > 150: s = s[:150] + "..."
                out.write("%s:%d: %s (U+%04X %s) | %s\n" % (f, i, m.group(0), cp, chr(cp), s))
out.close()
print("done")
