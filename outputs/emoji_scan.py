import io, os, re, unicodedata

pat = re.compile(r'\p{Extended_Pictographic}') if False else None
import sys

def is_emoji(ch):
    try:
        return unicodedata.category(ch) == 'So' and (
            ord(ch) >= 0x2190 or ord(ch) in (0x2B50,))
    except Exception:
        return False

# better: use regex ranges
emoji_re = re.compile(
    '[\U0001F000-\U0001FAFF\U0001F100-\U0001F9FF'
    '\u2300-\u23FF\u24C2\u25B6\u25C0\u2600-\u27BF\u2B50\uFE0F\u203C\u2049\u20E3'
    '\U0001F3FB-\U0001F3FF]')
ent_re = re.compile(r'&#(x)?([0-9a-fA-F]+);')

for root in ('.', 'js', 'css'):
    for fn in sorted(os.listdir(root)):
        if not fn.endswith(('.html', '.css', '.js')):
            continue
        p = os.path.join(root, fn)
        txt = io.open(p, encoding='utf-8', errors='replace').read()
        for ln, line in enumerate(txt.splitlines(), 1):
            ms = emoji_re.findall(line)
            ents = []
            for hx, code in ent_re.findall(line):
                try:
                    ch = chr(int(code, 16 if hx else 10))
                except ValueError:
                    continue
                if emoji_re.match(ch) or emoji_re.search(ch):
                    ents.append(f'&#{hx or ""}{code};')
            css_esc = re.findall(r'\\([0-9a-fA-F]{4,6})\s?', line)
            for code in css_esc:
                try:
                    ch = chr(int(code, 16))
                except ValueError:
                    continue
                if emoji_re.match(ch):
                    ents.append('\\' + code)
            if ms or ents:
                uniq = []
                for m in ms:
                    if m not in uniq:
                        uniq.append(m)
                print(f"{p}:{ln}: {''.join(uniq)}{' ' + ' '.join(ents) if ents else ''}  |  {line.strip()[:110]}")
