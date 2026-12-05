import json, shutil
from pathlib import Path

site = Path(r"E:\Project\мой сайт 2")
src = Path(r"D:\ДОУ логопед Флорко Е.Н\Сухова. Диагностика 3-4 года\картинки 1-2")
shutil.copy2(src / "83.jpg", site / "картинки" / "src_s038.jpg")

p = site / "js" / "attn-images.js"
raw = p.read_text(encoding="utf-8")
raw = raw.replace('"s038.mp3": "картинки/gen_s038.png"', '"s038.mp3": "картинки/src_s038.jpg"')
p.write_text(raw, encoding="utf-8")

gen = [
 {"f": "s051.mp3", "t": "шаги"},
 {"f": "s059.mp3", "t": "капель"},
 {"f": "s075.mp3", "t": "хлопки"},
 {"f": "s192.mp3", "t": "Листание страниц толстой книги"},
 {"f": "s196.mp3", "t": "Монета долгое вращение на твердой поверхности"},
 {"f": "s245.mp3", "t": "Щелчок пальцами (1 раз)"},
]
lst = json.load(open(site / "outputs" / "attn_gen_list.json", encoding="utf-8"))
lst = gen + lst
json.dump(lst, open(site / "outputs" / "attn_gen_list.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("gen list:", len(lst))
