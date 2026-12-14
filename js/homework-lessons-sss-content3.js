/* Контент «Задание 3» — пособие Е. Н. Четверушкиной. Вызывается из homework-lessons-sss.js */
window.SSS_LESSON3 = function (zp) {
  var L = [];
  function omCol(items) {
    return '<div class="sss-om sss-om--rev">' + items.map(function (it) {
      var src = /\.png$/.test(it[2]) ? it[2] : it[2] + ".jpg?v=3";
      var im = '<img src="assets/homework/sss/' + src + '" alt="' + it[0] + '" loading="lazy">';
      return '<button type="button" class="sss-om-card"><span class="sss-om__pics">' + im +
        '<span class="sss-om__more">' + im + '</span></span>' +
        '<span class="sss-om__word">' + it[0] + " — " + zp(it[1]) + "</span></button>";
    }).join("") + "</div>";
  }
  L.push({ name: "«Много — один»", h:
    '<p class="sss-lesshint">Слушай много предметов — назови один! Нажми на карточку.</p>' +
    omCol([["коты","кот","icons/cat"],["века","век","icons/eye"],["киты","кит","icons/whale"],["дома","дом","icons/house"],["быки","бык","zoo/byk.png"],["меха","мех","icons/furcoat"],["дубы","дуб","icons/oak"],["тени","тень","icons/shadow"],["кони","конь","icons/horse"],["дни","день","icons/day"],["бои","бой","icons/fight"],["пни","пень","icons/stump"]]) });
  L.push({ name: "Скажи со словом «мой»", h:
    '<div class="l8-cols l8-cols--3"><div>дед — ' + zp("мой дед") + "</div><div>мех — " + zp("мой мех") + "</div><div>тюль — " + zp("мой тюль") + "</div>" +
    "<div>лёд — " + zp("мой лёд") + "</div><div>пух — " + zp("мой пух") + "</div><div>пень — " + zp("мой пень") + "</div></div>" });
  L.push({ name: "«Скажи наоборот»", h:
    '<div class="l8-cols l8-cols--2 sss-say"><div>Да — ' + zp("нет.") + "<br>Ночь — " + zp("день.") + "<br>Взять — " + zp("дать.") + "</div>" +
    "<div>Север — " + zp("юг.") + "<br>Верх — " + zp("низ.") + "</div></div>" });
  L.push({ name: "Посчитай от 1 до 5", h:
    '<p class="sss-lesshint">Возьми любую фишку — она сама встанет в клеточку. Называй: «1 — муха, 2 — липа…» Все 5 клеточек заполнены — посчитали!</p>' +
    (function () {
      var nums = "", slots = "", tray = "";
      for (var i = 1; i <= 5; i++) nums += '<span class="sss-cnt5__num"><img src="assets/homework/sss/icons/num' + i + '.jpg?v=1" alt="' + i + '"><i class="sss-tw">' + i + "</i></span>";
      for (var j = 0; j < 5; j++) slots += '<span class="sss-cnt5__slot"></span>';
      [["муха","fly"],["липа","linden"],["дыня","melon"],["нота","notes"],["хата","house"],["пуля","bullet"],["ива","willow"]].forEach(function (it) {
        tray += '<button type="button" class="sss-cnt5__chip"><img src="assets/homework/sss/icons/' + it[1] + '.jpg?v=4" alt="' + it[0] + '"><span class="sss-tw">' + it[0] + "</span></button>";
      });
      return '<div class="sss-cnt5"><span class="sss-cnt5__grid"><span class="sss-cnt5__row sss-cnt5__row--nums">' + nums +
        '</span><span class="sss-cnt5__row sss-cnt5__row--slots">' + slots + '</span></span><span class="sss-cnt5__tray">' + tray + "</span></div>";
    })() });
  L.push({ name: "Запомни 3 слова и повтори под хлопки", h:
    '<p class="l8-note">Скажи ребёнку 3 слова из столбика (один раз!). Ребенок повторяет их по порядку, хлопая один раз на каждое слово. Получилось — нажми на столбик. Не справился — берем следующий.</p>' +
    '<div class="sss-memcols">' + (function () {
      var ws = "кит конь дуб мёд кот ток тон день бок куб дом дым мех док дух пух май кум маг ген медь мак меч мох миф код бег хит гид хек пять ночь чай буй печь пан чин йод юг яд вид вот тут там мой Дик Ким Том Кай Кен Бах Дон дуй дай вой".split(" ");
      var out = "";
      for (var i = 0; i < ws.length; i += 3) {
        out += '<button type="button" class="sss-mem">' + ws.slice(i, i + 3).map(function (w) { return "<span>" + w + "</span>"; }).join("") + "</button>";
      }
      return out;
    })() + "</div>" });
  L.push({ name: "Узнай по описанию", h:
    '<p class="sss-lesshint">Слушай подсказки и отгадай слово! Нажми на стикер — увидишь картинку-отгадку.</p>' +
    '<div class="sss-riddles">' + [["Ветвистая, высокая, зелёная, колючая","ель","spruce"],["Старый, кирпичный, двухэтажный","дом","dom"],["Грозный, большой, с лохматой гривой","лев","lion"],["Большой, круглый, снежный","ком","snowball"],["Белый, лёгкий, птичий","пух","fluff"],["Пушистый, мягкий, мяукает, ловит мышей","кот","cat"]]
      .map(function (it) {
        return '<button type="button" class="sss-riddle"><span class="sss-riddle__q">' + it[0] + ' —</span><span class="sss-riddle__a"><img src="assets/homework/sss/icons/' + it[2] + '.jpg?v=1" alt="' + it[1] + '"><b>' + it[1] + "</b></span></button>";
      }).join("") + "</div>" });
  L.push({ name: "Назови другим словом", h:
    '<div class="l8-cols l8-cols--2 sss-say"><div>Здание — ' + zp("дом.") + "<br>Лошадь — " + zp("конь.") + "<br>Книга — " + zp("том.") + "</div>" +
    "<div>Дорога — " + zp("путь.") + "<br>Битва — " + zp("бой.") + "</div></div>" });
  L.push({ name: "Игра «Дорожки»", h:
    '<p class="sss-lesshint">Чётко проговори слова по цепочке, нажимая на каждую картинку. Дойдёшь до конца дорожки — стрелка вниз ведёт на следующую.</p>' +
    '<div class="sss-chains" tabindex="0">' + [
      ["Мёд – мышь", ["honey","mouse","honey","mouse","honey","mouse"]],
      ["Бак – лак", ["bak","bak","lak","bak","lak","lak"]],
      ["Лук – лев", ["onion","lion","lion","onion","onion","lion"]],
      ["Мак – мяч", ["poppy","ball","poppy","ball","ball","ball"]],
      ["Фен – мел", ["dryer","chalk","chalk","dryer","chalk","dryer"]]
    ].map(function (c) {
      return '<div class="sss-chain"><p class="sss-chain__lbl">' + c[0] + '</p><div class="sss-steps">' +
        c[1].map(function (k) { return '<button type="button" class="sss-step" aria-label="Карточка"><img src="assets/homework/sss/icons/' + k + '.jpg?v=1" alt=""></button>'; }).join("") +
        "</div></div>";
    }).join("") + "</div>" });
  L.push({ name: "Что лишнее?", h:
    '<p class="sss-lesshint">В каждом ряду одна картинка лишняя — найди её и нажми!</p>' +
    '<div class="sss-oddrows">' + [
      ["iron", [["cat","кот"],["whale","кит"],["horse","конь"],["iron","утюг"]]],
      ["house", [["oak","дуб"],["linden","липа"],["willow","ива"],["house","дом"]]],
      ["boots", [["banana","банан"],["melon","дыня"],["tomato","помидор"],["boots","сапоги"]]],
      ["melon", [["car","машина"],["truck","грузовик"],["wagon","вагончик"],["melon","дыня"]]]
    ].map(function (row) {
      return '<div class="sss-odd" data-x="' + row[0] + '"><span class="sss-odd__q">Что лишнее?</span>' + row[1].map(function (it) {
        return '<button type="button" class="sss-odd__i" data-k="' + it[0] + '"><img src="assets/homework/sss/icons/' + it[0] + '.jpg?v=1" alt=""><span class="sss-tw">' + it[1] + '</span><span class="sss-odd__mark"></span></button>';
      }).join("") + "</div>";
    }).join("") + "</div>" });
  L.push({ name: "Посчитай слоги", h:
    '<p class="sss-lesshint">Проговори слово по слогам и нажми на цифру, сколько слогов получилось.</p>' +
    '<div class="sss-syls">' + [
      ["кот","cat",1],["дом","house",1],["муха","fly",2],["дыня","melon",2],["машина","car",3],["помидор","tomato",3]
    ].map(function (row) {
      var nums = "";
      for (var i = 1; i <= 3; i++) nums += '<button type="button" class="sss-syl__n" data-n="' + i + '"><img src="assets/homework/sss/icons/num' + i + '.jpg?v=1" alt="' + i + '"><i class="sss-tw">' + i + "</i></button>";
      return '<div class="sss-syl" data-n="' + row[2] + '"><span class="sss-syl__w"><img src="assets/homework/sss/icons/' + row[1] + '.jpg?v=1" alt=""><b>' + row[0] + "</b></span><span class=\"sss-syl__nums\">" + nums + "</span></div>";
    }).join("") + "</div>" });
  return L;
};
