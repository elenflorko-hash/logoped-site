import io

p = 'js/attn-sounds.js'
s = io.open(p, encoding='utf-8').read()
reps = [
    ('"Арфа (harp)"', '"Арфа"'),
    ('"Вертолет Bell UH-1D посадка"', '"Вертолет, посадка"'),
    ('Собака злобно рычит, собачий рык (loop)', 'Собака злобно рычит, собачий рык'),
]
for a, b in reps:
    assert a in s, a
    s = s.replace(a, b)
io.open(p, 'w', encoding='utf-8').write(s)
print('titles fixed')
