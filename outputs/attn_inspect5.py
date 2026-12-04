import json, io, re, sys

s = io.open('js/attn-sounds.js', encoding='utf-8').read()
start = s.index('[')
# find matching bracket
depth = 0
end = None
in_str = False
esc = False
for i in range(start, len(s)):
    c = s[i]
    if in_str:
        if esc: esc = False
        elif c == '\\': esc = True
        elif c == '"': in_str = False
    else:
        if c == '"': in_str = True
        elif c == '[': depth += 1
        elif c == ']':
            depth -= 1
            if depth == 0:
                end = i
                break
data = json.loads(s[start:end+1])
m = json.load(io.open('outputs/attn_mapping.json', encoding='utf-8'))

pats = ['наливают', 'снегу', 'дыхание', 'звонок в дверь', 'кашель']
print('=== complained titles ===')
for d in data:
    if any(p in d['t'] for p in pats):
        print(repr(d['t']), d['f'], m.get(d['f']))

print('=== titles with latin letters ===')
for d in data:
    if re.search(r'[A-Za-z]', d['t']):
        print(d['f'], repr(d['t']))
