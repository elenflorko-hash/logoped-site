/* ============ Игры для «Задания 1» (hwPanel7): акварельные карточки (ComfyUI, правило 11) ============ */
window.SSS_LESSON1_GAMES = function () {
  var D = "assets/homework/sss/icons/";
  function pic(k) { return '<img src="' + D + k + ".jpg?v=3\" alt=\"\" loading=\"lazy\">"; }
  var arrow = '<span class="sss-fix-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#c0392b" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h14M13 6l6 6-6 6"/></svg></span>';
  var L = [];
  var fixWords = [["мама", "mama"], ["папа", "papa"], ["баба", "baba"], ["деда", "deda"], ["дыня", "melon"], ["муха", "fly"], ["кеды", "sneaker"], ["каша", "porridge"]];
  var fix = fixWords.map(function (w) {
    return '<button type="button" class="sss-fix" aria-label="Почини картинку: ' + w[0] + '">' +
      '<span class="sss-half is-l">' + pic(w[1]) + '</span><span class="sss-half is-r">' + pic(w[1]) + "</span>" + arrow +
      '<span class="sss-fix-word">' + w[0] + "</span></button>";
  }).join("");
  L.push({ name: "«Почини картинку»", h:
    '<p class="sss-lesshint">Картинки сломались! Нажми на стрелочку — половинки съедутся, и ты назовёшь слово.</p>' +
    '<div class="sss-fixgrid">' + fix + "</div>" +
    '<div class="sss-mark"><button type="button" class="btn btn--tiny sss-reset">Заново</button><span class="sss-v sss-v--ok" data-mark="ok">Удалось</span><span class="sss-v sss-v--try" data-mark="try">Тренируемся</span></div>' });
  function chainCard(title, hint, chs) {
    var body = chs.map(function (c) {
      return '<div class="sss-chain"><p class="sss-chain__lbl">' + c[0] + '</p><div class="sss-steps">' +
        c[1].map(function (ic) { return '<button type="button" class="sss-step" aria-label="Карточка">' + pic(ic) + "</button>"; }).join("") +
        "</div></div>";
    }).join("");
    return { name: title, h: '<p class="sss-lesshint">' + hint + '</p><div class="sss-chains" tabindex="0">' + body + "</div>" +
      '<div class="sss-mark"><button type="button" class="btn btn--tiny sss-reset">Заново</button><span class="sss-v sss-v--ok" data-mark="ok">Удалось</span><span class="sss-v sss-v--try" data-mark="try">Тренируемся</span></div>' };
  }
  L.push(chainCard("Дорожки",
    "Нажми на первую картинку дорожки и иди по ней стрелками влево-вправо, чётко проговаривая слова. Дойдёшь до конца дорожки — нажми стрелку вниз, и загорится первая картинка следующей дорожки.",
    [["Муха — туча", ["fly", "cloud", "fly", "cloud", "fly", "cloud"]],
     ["Боты — ноты", ["boots", "notes", "notes", "boots", "boots", "notes"]],
     ["Каша — Маша", ["porridge", "girl", "porridge", "porridge", "girl", "girl"]],
     ["Вата — баня", ["cotton", "bath", "cotton", "bath", "cotton", "bath"]],
     ["Дыня — рыба", ["melon", "fish", "fish", "melon", "melon", "fish"]],
     ["Вода — сова", ["tap", "owl", "tap", "owl", "tap", "owl"]]]));
  L.push(chainCard("Дорожки со словами: ноты, муха, дети, вата, кеды",
    "Те же слова в новых дорожках. Проходи стрелками так же, как предыдущие.",
    [["Муха — дети", ["fly", "kids", "fly", "kids", "fly", "kids"]],
     ["Ноты — кеды", ["notes", "sneaker", "sneaker", "notes", "notes", "sneaker"]],
     ["Вата — дети", ["cotton", "kids", "cotton", "cotton", "kids", "cotton"]]]));
  function giftCard(who, name, face, items, f) {
    return '<div class="sss-gift" data-gen="' + who + '" data-name="' + name + '"' + (f ? ' data-f="1"' : "") + ">" +
      '<button type="button" class="sss-gift__face"><img src="assets/homework/sss/icons/' + face + '.jpg?v=2" alt="' + name + '"></button>' +
      '<div class="sss-gift__main"><div class="sss-gift__items">' + items.map(function (it) {
        return '<button type="button" class="sss-gift__item" data-w="' + it[0] + '"><img src="assets/homework/sss/icons/' + it[1] + '.jpg?v=2" alt="' + it[0] + '"></button>';
      }).join("") + '</div>' +
      '<p class="sss-gift__log">Нажми на ' + name + " — и начинай собирать " + (f ? "её" : "его") + " вещи.</p></div></div>";
  }
  L.push({ name: "Игра «Гостинец и потеряшки»", h:
    '<p class="sss-lesshint">Сначала кликни на маму или папу, потом нажимай на их вещи и проговаривай: «У мамы Таня», «У папы весы». Соберёшь все — начнём искать потеряшки!</p>' +
    giftCard("мамы", "мама", "mama", [["миша","teddy"],["киви","kiwi"],["ваза","vase"],["кофе","coffee"],["Таня","tanya"],["рыба","fish"],["Ваня","vanya"],["шуба","furcoat"]], true) +
    giftCard("папы", "папа", "papa", [["ванна","bath"],["ноты","notes"],["пони","pony"],["киви","kiwi"],["дыня","melon"],["весы","scales"],["кеды","sneaker"],["мыло","soap"]]) +
    '<div class="sss-mark"><button type="button" class="btn btn--tiny sss-reset">Заново</button><span class="sss-v sss-v--ok" data-mark="ok">Удалось</span><span class="sss-v sss-v--try" data-mark="try">Тренируемся</span></div>' });
  return L;
};
