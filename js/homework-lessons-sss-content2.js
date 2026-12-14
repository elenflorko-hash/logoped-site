/* Контент «Задание 2» — пособие Е. Н. Четверушкиной. Вызывается из homework-lessons-sss.js */
window.SSS_LESSON2 = function (zp) {
  var L = [];
  function pairCol(cls, pairs) {
    return '<div class="' + cls + '">' + pairs.map(function (it) { return "<div>" + it[0] + " — " + zp(it[1]) + "</div>"; }).join("") + "</div>";
  }
  function chipRows(rows) {
    return rows.map(function (row) {
      return '<p class="l8-wordline">' + row.map(function (w) {
        return '<button type="button" class="l8-chip" data-c="' + w[1] + '">' + w[0] + "</button>";
      }).join(" ") + "</p>";
    }).join("");
  }
  function omCol(items) {
    return '<div class="sss-om">' + items.map(function (it) {
      var im = '<img src="assets/homework/sss/icons/' + it[2] + '.jpg?v=4" alt="' + it[0] + '" loading="lazy">';
      return '<button type="button" class="sss-om-card"><span class="sss-om__pics">' + im +
        '<span class="sss-om__more">' + im + '</span></span>' +
        '<span class="sss-om__word">' + it[0] + " — " + zp(it[1]) + "</span></button>";
    }).join("") + "</div>";
  }
  L.push({ name: "«Один — много» (окончание -ы)", h:
    '<p class="sss-lesshint">Нажми на карточку — картинка умножится! Проговори: «панама — панамы», а в окошке проверь.</p>' +
    omCol([["панама","панамы","panama"],["филин","филины","eagleowl"],["минута","минуты","hourglass"],["кабан","кабаны","boar"],["ягода","ягоды","berry"],["пион","пионы","peonyfl"],["поляна","поляны","meadow"],["буфет","буфеты","sideboard"],["канава","канавы","ditch"],["батон","батоны","loaf"],["вагон","вагоны","wagon"],["бутон","бутоны","bud"],["банан","бананы","banana"],["диван","диваны","sofa2"],["букет","букеты","bouquet"],["бидон","бидоны","milkcan"],["билет","билеты","ticket"]]) });
  L.push({ name: "«Один — много» (окончание -и)", h:
    '<p class="sss-lesshint">Здесь во множественном числе слышится «и»: кубик — кубики. Нажми на карточку!</p>' +
    omCol([["томат","томаты","tomato"],["кубик","кубики","dice"],["веник","веники","broom"],["пудель","пудели","poodle"],["паук","пауки","spider"],["петух","петухи","rooster2"],["тюлень","тюлени","seal"],["педаль","педали","pedal"],["олень","олени","deer2"],["медаль","медали","medal"],["лебедь","лебеди","swan2"]]) });
  L.push({ name: "Назови детенышей", h:
    '<div class="l8-cols l8-cols--2 sss-say"><div>У кошки — ' + zp("котята.") + "<br>У утки — " + zp("утята.") + "<br>У коровы — " + zp("телята.") + "</div>" +
    "<div>У гусыни — " + zp("гусята.") + "<br>У лисицы — " + zp("лисята.") + "<br>У ежихи — " + zp("ежата.") + "</div></div>" +
    '<div class="sss-zoo sss-zoo--one">' + ["b_cat","b_duck","b_cow","b_goose","b_fox","b_hog"].map(function (k) {
      return '<img src="assets/homework/sss/baby/' + k + '.jpg?v=2" alt="">';
    }).join("") + "</div>" +
    '<p class="l8-note">Гусята и лисята — со звуком [с’]; ежата — только если ребёнок правильно говорит [ж].</p>' });
  L.push({ name: "Что сделали? (налили — вылили — полили — залили)", h:
    '<p class="l8-note">Покажи действие и спроси: «Что сделали?».</p>' +
    '<div class="l8-cols l8-cols--2 sss-say"><div>Воду в чашку… — ' + zp("налили.") + "<br>Воду из чашки… — " + zp("вылили.") + "<br>Цветы водой… — " + zp("полили.") + "</div>" +
    "<div>Дети воду в лейку (что сделали?) — " + zp("налили.") + "<br>Мальчики водой цветы (что сделали?) — " + zp("полили.") + "<br>Наташа и Галина воду из ведра (что сделали?) — " + zp("вылили.") + "<br>Зимой ребята водой каток (что сделали?) — " + zp("залили.") + "</div></div>" +
    '<p class="l8-note">Так же поиграй с глаголами: мыли, умыли, помыли, вымыли.</p>' });
  L.push({ name: "«Кого ты видел?»", h:
    '<div class="l8-cols l8-cols--2 sss-say"><div>Это олень. Кого ты видел? — ' + zp("оленя.") + "<br>Это тюлень. — " + zp("тюленя.") + "<br>Это филин. — " + zp("филина.") + "<br>Это енот. — " + zp("енота.") + "<br>Это кабан. — " + zp("кабана.") + "</div>" +
    "<div>Это лебедь. — " + zp("лебедя.") + "<br>Это паук. — " + zp("паука.") + "<br>Это хомяк. — " + zp("хомяка.") + "<br>Это удав. — " + zp("удава.") + "<br>Это макака. — " + zp("макаку.") + "</div></div>" +
    '<div class="sss-zoo sss-zoo--row">' + [["icons","deer2"],["icons","seal"],["icons","eagleowl"],["zoo","raccoon"],["icons","boar"],["icons","swan2"],["icons","spider"],["zoo","hamster"],["zoo","python"],["zoo","macaque"]].map(function (it) {
      return '<img src="assets/homework/sss/' + it[0] + '/' + it[1] + '.jpg?v=4" alt="">';
    }).join("") + "</div>" });
  L.push({ name: "Найди нужное слово", h:
    '<p class="sss-lesshint">Слушай категорию и нажми подходящее слово.</p>' +
    '<div class="sss-catrows">' +
    '<p class="l8-wordline"><b>Ягоды:</b> <button type="button" class="l8-chip" data-c="0">дыня</button> <button type="button" class="l8-chip" data-c="1">малина</button> <button type="button" class="l8-chip" data-c="0">мак</button></p>' +
    '<p class="l8-wordline"><b>Мебель:</b> <button type="button" class="l8-chip" data-c="0">дом</button> <button type="button" class="l8-chip" data-c="0">комната</button> <button type="button" class="l8-chip" data-c="1">диваны</button></p>' +
    '<p class="l8-wordline"><b>Овощи:</b> <button type="button" class="l8-chip" data-c="1">томаты</button> <button type="button" class="l8-chip" data-c="0">липа</button> <button type="button" class="l8-chip" data-c="0">мука</button></p>' +
    '<p class="l8-wordline"><b>Фрукты:</b> <button type="button" class="l8-chip" data-c="0">какао</button> <button type="button" class="l8-chip" data-c="0">лилии</button> <button type="button" class="l8-chip" data-c="1">лимоны</button></p>' +
    '<p class="l8-wordline"><b>Цветы:</b> <button type="button" class="l8-chip" data-c="0">липа</button> <button type="button" class="l8-chip" data-c="1">пионы</button> <button type="button" class="l8-chip" data-c="0">малина</button></p></div>' });
  L.push({ name: "Где правильное слово?", h:
    '<p class="sss-lesshint">Слова перепутаны — нажми настоящее!</p>' +
    chipRows([[["тонема",0],["номета",0],["монета",1]],[["беледи",0],["лебеди",1],["дебели",0]],[["тупехи",0],["хетупи",0],["петухи",1]],[["покыто",0],["топыко",0],["копыто",1]],[["номидо",0],["мидано",0],["домино",1]],[["габума",0],["магабу",0],["бумага",1]]]) });
  L.push({ name: "Скажи про себя — «Что ты делаешь?»", h:
    '<div class="l8-cols l8-cols--2 sss-say"><div>Он копает. — ' + zp("Я копаю.") + "<br>Он катает. — " + zp("Я катаю.") + "<br>Он болеет. — " + zp("Я болею.") + "<br>Он гуляет. — " + zp("Я гуляю.") + "<br>Он думает. — " + zp("Я думаю.") + "</div>" +
    "<div>Он падает. — " + zp("Я падаю.") + "<br>Он бегает. — " + zp("Я бегаю.") + "<br>Он кидает. — " + zp("Я кидаю.") + "</div></div>" });
  L.push({ name: "Наоборот (противоположности)", h:
    '<div class="l8-cols l8-cols--2 sss-say"><div>Острая лопата — ' + zp("тупая лопата.") + "<br>Домашние гуси — " + zp("дикие гуси.") + "<br>Гладкая бумага — " + zp("мятая бумага.") + "<br>Громкая музыка — " + zp("тихая музыка.") + "</div>" +
    "<div>Старая панама — " + zp("новая панама.") + "<br>До дома близко — " + zp("до дома далеко.") + "<br>Иду направо — " + zp("иду налево.") + "</div></div>" });
  L.push({ name: "«Чьи вещи?»", h:
    '<div class="l8-cols l8-cols--2 sss-say"><div>У мамы помада. Это чья помада? — ' + zp("Мамина.") + "<br>У папы медали. Это чьи медали? — " + zp("Папины.") + "<br>У Вовы кубики. Это чьи кубики? — " + zp("Вовины.") + "<br>У тети утята. Это чьи утята? — " + zp("Тетины.") + "</div>" +
    "<div>У Вани монеты. Это чьи монеты? — " + zp("Ванины.") + "<br>У Коли билеты. Это чьи билеты? — " + zp("Колины.") + "<br>У Пети бумага. Это чья бумага? — " + zp("Петина.") + "<br>У дяди погоны. Это чьи погоны? — " + zp("Дядины.") + "</div></div>" });
  L.push({ name: "Стихотворение «Что делали метели?»", h:
    '<p class="l8-note">Послушай стихотворение и ответь: «Что делали метели?» (можно выучить).</p>' +
    '<p class="l8-poem">Зимой над лугами летели метели. — Что делали? ' + zp("Летели.") + "<br>У дома завыли, на поле гудели. — Что делали? " + zp("Завыли, гудели.") + "<br>Напели метели мотивы зимы. — Что делали? " + zp("Напели.") + "<br>И кутали снегом поля до весны. — Что делали? " + zp("Кутали.") + "</p>" });
  L.push({ name: "«Найди лишнее слово»", h:
    '<p class="sss-lesshint">Слушай цепочку — одно слово лишнее! Нажми окошко и назови его.</p>' +
    '<div class="l8-cols l8-cols--2 sss-say"><div>Канава — канава — какао — канава — ' + zp("какао!") + "<br>Минута — монета — минута — минута — " + zp("монета!") + "<br>Калина — малина — малина — малина — " + zp("калинка!") + "</div>" +
    "<div>Колено — колено — колено — полено — " + zp("полено!") + "<br>Полина — Галина — Полина — Полина — " + zp("Галина!") + "<br>Панама — панама — помада — панама — " + zp("помадка!") + "</div></div>" });
  L.push({ name: "Проговори чистоговорки", h:
    '<p class="sss-lines">Ама-ама — у Дианы панама<br>Ада-ада — у Фаины помада<br>Ага-ага — у Ивана бумага<br>Ата-ата — у Вадима опята<br>Ая-ая — Фаина худая<br>Аны-аны — у воды туманы<br>Ите-ите — хотите — будите</p>' });
  L.push({ name: "Слухоречевая память: повтори цепочку", h:
    '<p class="l8-note">Скажи 3–4 слова один раз! Ребенок проговаривает в правильной последовательности. Не справился — берем следующую цепочку.</p>' +
    '<p class="l8-wordline"><b>Слова:</b> кабина · бумага · минута · помада · панама · ягоды · монета · дубина · какао · идея · поэма · обои · опята · мимика · наука · охота · магия · мафия · пехота · выгода · кубики · утята · пауки · пакеты · батоны · тумаки · худая · убегу · добегу · одену · надену · ходите · будите.</p>' });
  L.push({ name: "Повтори", h:
    '<div class="l8-cols l8-cols--3"><div class="sss-lines">Мы видели филина.<br>У хаты тополя.<br>Я догоню Олега.<br>Макаки кидали бананы.<br>У домика пели петухи.<br>Лилии и пионы увяли.<br>У дома воды по колено.<br>Бабуля выпила пилюли.<br>Полено вынули из камина.<br>У Полины новая помада.</div>' +
    '<div class="sss-lines">На поляне гуляли олени.<br>Катя и Вова вымыли ягоды.<br>Дима и Петя удили налима.<br>Коля и Толя ходили на охоту.<br>Мама и няня купали Полину.<br>До обеда мы гуляли на поляне.<br>Полина и Елена копали канаву.<br>Галина и Никита лепили лебедя.</div>' +
    '<div class="sss-lines">На камине дети увидели паука.<br>У Никиты болело левое колено.<br>У дома малина, лилии и пионы.<br>Таня и Катя полили пионы и томаты.<br>Алена и Галина выпили какао.</div></div>' });
  L.push({ name: "Игра «Дорожки»", h:
    '<p class="sss-lesshint">Чётко проговори слова по цепочке, нажимая на каждую картинку. Дойдёшь до конца дорожки — стрелка вниз ведёт на следующую.</p>' +
    '<div class="sss-chains" tabindex="0">' + [
      ["Кубики — ягоды", ["cubes","berry","berry","cubes","cubes","berry"]],
      ["Музыка — бузина", ["notes","viburnum","viburnum","notes","notes","viburnum"]],
      ["Курица — радуга", ["hen","rainbow2","rainbow2","hen","hen","rainbow2"]],
      ["Хижина — пугало", ["house","scarecrow","house","scarecrow","house","scarecrow"]],
      ["Собака — акула", ["dog2","shark","shark","dog2","dog2","shark"]],
      ["Кабина — машина", ["truck","car","truck","car","truck","car"]],
      ["Мимоза — монета", ["mimosa","coin","mimosa","mimosa","coin","coin"]],
      ["Бананы — панама", ["banana","panama","banana","panama","banana","panama"]],
      ["Сапоги — утюги", ["boots","iron","iron","boots","boots","iron"]],
      ["Семена — лебеда", ["flaxseeds","flaxseeds","goosefoot","flaxseeds","goosefoot","goosefoot"]],
      ["Домино — молоко", ["domino","milk","domino","milk","domino","milk"]],
      ["Колесо — бузина", ["wheel","viburnum","wheel","wheel","viburnum","viburnum"]]
    ].map(function (c) {
      return '<div class="sss-chain"><p class="sss-chain__lbl">' + c[0] + '</p><div class="sss-steps">' +
        c[1].map(function (k) { return '<button type="button" class="sss-step" aria-label="Карточка"><img src="assets/homework/sss/icons/' + k + '.jpg?v=6" alt=""></button>'; }).join("") +
        "</div></div>";
    }).join("") + "</div>" });
  function giftCard(who, name, face, items, f) {
    return '<div class="sss-gift" data-gen="' + who + '" data-name="' + name + '"' + (f ? ' data-f="1"' : "") + ">" +
      '<button type="button" class="sss-gift__face"><img src="assets/homework/sss/icons/' + face + '.jpg?v=3" alt="' + name + '"></button>' +
      '<div class="sss-gift__main"><div class="sss-gift__items">' + items.map(function (it) {
        return '<button type="button" class="sss-gift__item" data-w="' + it[0] + '"><img src="assets/homework/sss/icons/' + it[1] + '.jpg?v=3" alt="' + it[0] + '"></button>';
      }).join("") + "</div>" +
      '<p class="sss-gift__log">Нажми на ' + name + " — и начинай собирать " + (f ? "её" : "его") + " вещи.</p></div></div>";
  }
  L.push({ name: "Игра «Гостинец и потеряшки»", h:
    '<p class="sss-lesshint">Сначала кликни на ребёнка, потом нажимай на его вещи и проговаривай: «У Никиты бананы», «У Наташи молоко». Соберёшь все — начнём искать потеряшки!</p>' +
    giftCard("Никиты", "Никита", "nikita", [["ягоды","berry"],["машина","car"],["мимоза","mimosa"],["галоши","galoshes"],["бананы","banana"],["собака","dog2"],["монета","coin"],["панама","panama"]]) +
    giftCard("Наташи", "Наташа", "natasha", [["молоко","milk"],["петухи","rooster2"],["домино","domino"],["семена","flaxseeds"],["утюг","iron"],["бузина","elderberry"],["лебеда","goosefoot"],["сапоги","boots"]], true) +
    '<div class="sss-mark"><button type="button" class="btn btn--tiny sss-reset">Заново</button><span class="sss-v sss-v--ok" data-mark="ok">Удалось</span><span class="sss-v sss-v--try" data-mark="try">Тренируемся</span></div>' });
  return L;
};
