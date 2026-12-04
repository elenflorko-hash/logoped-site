import json, pathlib, sys

sys.stdout.reconfigure(encoding="utf-8")
p = pathlib.Path(r"E:\Project\мой сайт 2\js\attn-sounds.js")
items = json.loads(p.read_text(encoding="utf-8").split("=", 1)[1].strip().rstrip(";"))

FIX = {
    "s152.mp3": "Поцелуй в щёку",
    "s182.mp3": "Громкий поцелуй",
    "s185.mp3": "Кошка зовёт котёнка",
    "s147.mp3": "Компот наливают в стакан",
    "s236.mp3": "Тяжёлое дыхание (после бега)",
    "s181.mp3": "Блеяние козла",
    "s244.mp3": "Шаги на каблуках",
    "s235.mp3": "Трубит сердитый слон",
}
n = 0
for it in items:
    if it["f"] in FIX:
        it["t"] = FIX[it["f"]]
        n += 1
p.write_text("window.ATTN_SOUNDS = " + json.dumps(items, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
print(f"fixed={n}")
