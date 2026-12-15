/* ============ Занятия звука [З] по пособию Е. Журавлевой, Е. Норкиной «Автоматизация звуков» ============
   Подключается после homework-games.js. Формат заданий — как в js/homework-lessons-r.js (Занятие 5, стр. 25–28). */
(function () {
  window.ZVUKI_Z = window.ZVUKI_Z || {};
  function row(n, name, inner) {    return '<li class="l8-task" data-l8="' + n + '"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">' + n + '</span><p class="l8-task__name">' + name + '</p></div><div class="l8-speech">' + inner + '</div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>';
  }
  function ZP() { return '<i class="zpop" data-c="1"><b>з</b></i>'; }
  var Z5 = [];
  Z5.push(row(1, 'Артикуляционная гимнастика.',
    '<p>Выполняется перед зеркалом вместе со взрослым.</p>'));
  Z5.push(row(2, '&laquo;Комарик&raquo; &mdash; позвени звонко-презвонко «з-з-з», как колокольчик: нажимай и держи кнопку &mdash; комарик летит к цветку. Долети 3 раза!',
    '<p class="l8-poem"><b>з-з-з-з-з...</b></p><div class="mosq-slot"></div>'));
  Z5.push(row(3, 'Повтори, прочитай слоги и цепочки слогов.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(2,auto)"><div>вза<br>взо<br>взу<br>взы</div><div>вза&mdash;взы&mdash;взу<br>взо&mdash;взу&mdash;вза<br>взу&mdash;взо&mdash;взы<br>взы&mdash;вза&mdash;взо</div></div>' +
    '<p class="l8-sub"><b>б)</b> Выполни новые слоговые упражнения &mdash; меняй звуки в сочетании местами (зва &mdash; вза).</p>' +
    '<div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(2,auto)"><div>зва&mdash;вза<br>зво&mdash;взо<br>зву&mdash;взу<br>звы&mdash;взы</div><div>зна&mdash;нза<br>зно&mdash;нзо<br>зну&mdash;нзу<br>зны&mdash;нзы</div><div>зла&mdash;лза<br>зло&mdash;лзо<br>злу&mdash;лзу<br>злы&mdash;лзы</div><div>зра&mdash;рза<br>зро&mdash;рзо<br>зру&mdash;рзу<br>зры&mdash;рзы</div></div>'));
  Z5.push(row(4, 'Повтори, прочитай слова.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-cols l8-cols--3"><div>взамен<br>взломать<br>вздохнуть<br>взмахнуть<br><u>взболтать</u><br><u>взор</u><br><u>взаперти</u></div>' +
    '<div><b>б)</b><br>звезда<br>заноза<br>заказать<br>замазать<br><u>разузнать</u><br><u>замёрзнуть</u><br><u>заподозрить</u></div>' +
    '<div>беззвёздный<br>безглазый<br><u>безвыездно</u><br><u>безнаказанно</u><br><u>безвозмездно</u><br><u>безвозвратно</u><br><u>безобразно</u></div></div>' +
    '<p class="l8-wordline">Слова под чёртой &mdash; со стечением согласных, произноси их медленно и чётко.</p>'));
  Z5.push(row(5, 'Повтори, прочитай предложения.',
    '<p>На западе видны две звезды.</p><p>У Лизы звонко зазвонил телефон.</p><p>На вокзале надо заказать билеты.</p><p>Захар заказал кукурузу взамен арбуза.</p><p>Дрозды могут замёрзнуть от мороза.</p>'));
  Z5.push(row(6, 'Изменяй предложения. Пример: <i>Я вздохну и задую огонь.</i> &mdash; Ты... Он... Она... Мы... Вы... Они...',
    '<p>Я вздохну и задую огонь. &mdash; Ты... Он... Она... Мы... Вы... Они...</p><p>Я показываю занозу Зое.</p><p>Я замерзну в избе без огня.</p><p>Я разузнаю у Назара про звёзды.</p>'));
  Z5.push(row(7, 'Прочитай слова и предложения, вставляя пропущенную букву з. Нажимай на окошко &mdash; в нём выпрыгнет пропущенная буква.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-cols l8-cols--4"><div>му' + ZP() + 'ыка<br>вы' + ZP() + 'ов<br>' + ZP() + 'ападня<br>и' + ZP() + 'мена</div>' +
    '<div>поль' + ZP() + 'а<br>гне' + ZP() + 'до<br>во' + ZP() + 'дух<br>' + ZP() + 'акон</div>' +
    '<div>' + ZP() + 'намя<br>в' + ZP() + 'лом<br>ле' + ZP() + 'вие<br>эк' + ZP() + 'амен</div>' +
    '<div>баль' + ZP() + 'ам<br>' + ZP() + 'ано' + ZP() + 'а<br>а' + ZP() + 'бука<br>' + ZP() + 'ве' + ZP() + 'да</div></div>' +
    '<p class="l8-sub"><b>б)</b></p><p>У Ли' + ZP() + 'ы ' + ZP() + 'ано' + ZP() + 'а на ноге.</p><p>' + ZP() + 'мея ' + ZP() + 'апол' + ZP() + 'ла под гру' + ZP() + 'овик.</p><p>Папа пока' + ZP() + 'ывает свою Полярную ' + ZP() + 'ве' + ZP() + 'ду.</p><p>На' + ZP() + 'ар опо' + ZP() + 'дал на эк' + ZP() + 'амен.</p>'));
  Z5.push(row(8, 'Выучи стихотворение.',
    '<p class="l8-poem"><b>Золотой закат</b><br>На закате затихли звуки,<br>Золотит мои руки закат,<br>Золотит позолотой руки,<br>Возвращает звёзды назад.<br>&mdash; Л. Парамонова</p>'));
  Z5.push(row(9, 'Прочитай, продолжи предложения по образцу. Пример: <i>Зоя мерзла-мерзла и замерзла.</i>',
    '<p>Лиза лезла-лезла на забор и ...</p><p>Захар резал-резал арбуз и ...</p><p>Назар вязал-вязал узлы и ...</p><p>Злата мазала-мазала мозоль и ...</p><p>Изабелла грызла-грызла орех и ...</p>' +
    '<button type="button" class="l8-btn" data-hint>Показать подсказку</button><p class="l8-wordline" hidden><b>Слова:</b> залезла &middot; разрезал &middot; завязал &middot; замазала &middot; разгрызла.</p>'));
  Z5.push(row(10, 'Прочитай слова-родственники. Составь предложение с каждым словом.',
    '<div class="l8-cols l8-cols--2"><div><b>уКАЗ</b>ать<br>уКАЗывать<br>уКАЗание<br>уКАЗательный<br>заКАЗать<br>заКАЗной<br>приКАЗать<br>приКАЗной<br>наКАЗать<br>наКАЗание</div>' +
    '<div><b>ПОЛЗ</b>ать<br>ПОЛЗком<br>ПОЛЗание<br>выПОЛЗать<br>приПОЛЗать<br>заПОЛЗать<br>отПОЛЗать<br>переПОЛЗать<br>ПОЛЗучий<br>ПОЛЗунок</div></div>'));
  Z5.push('<li class="l8-task" data-l8="11"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">11</span><p class="l8-task__name">Рассмотри картинку и найди слова со звуком [з]. Что художник нарисовал неверно? Ответь полным ответом на вопросы.</p></div><div class="l8-speech" style="display:block">' +
    '<div class="l8-heropics"><img src="assets/homework/lz/lz5-plotka2.jpg?v=1" alt="Сюжетная картинка: коза жуёт незабудки, фазан в гнезде на берёзе, зайка выглядывает из-за берёзы, подберёзовик, синий грузовик везёт кукурузу, на кузове красная звезда" loading="lazy"></div>' +
    '<p>1) Откуда взлетает фазан? Где его гнездо?</p><p>2) Кто жуёт незабудки?</p><p>3) Где стоит подберёзовик?</p><p>4) Откуда выглядывает зайка?</p><p>5) Что везут на грузовике?</p><p>6) Что нарисовано на кузове грузовика?</p>' +
    '<p class="l8-wordline"><b>Слова со звуком [з]:</b> коза, зайка, гнездо, фазан, грузовик, незабудки, подберёзовик, берёза, кузов, глаз.</p></div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>');
  window.ZVUKI_Z['5'] = Z5.join("");
  if (window.__reRenderLessonZ) window.__reRenderLessonZ();
})();
