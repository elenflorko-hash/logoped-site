(function () {
  window.ZVUKI_R = window.ZVUKI_R || {};
  function row(n, name, inner) {    return '<li class="l8-task" data-l8="' + n + '"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">' + n + '</span><p class="l8-task__name">' + name + '</p></div><div class="l8-speech">' + inner + '</div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>';
  }
  function MOTO() {
    return '<div class="pg-game zmo-game" data-i="0"><div class="pg-stage"><svg class="pg-scene" viewBox="-140 -215 1130 405" aria-hidden="true">' +
      '<line class="pg-track" x1="90" y1="148" x2="800" y2="148"/>' +
      '<g class="pg-ticks"><line x1="167" y1="148" x2="167" y2="156"/><line x1="244" y1="148" x2="244" y2="156"/><line x1="321" y1="148" x2="321" y2="156"/><line x1="398" y1="148" x2="398" y2="156"/><line x1="475" y1="148" x2="475" y2="156"/><line x1="552" y1="148" x2="552" y2="156"/><line x1="629" y1="148" x2="629" y2="156"/><line x1="706" y1="148" x2="706" y2="156"/><line x1="783" y1="148" x2="783" y2="156"/></g>' +
      '<image class="zmo-cafe" href="assets/homework/pg/pg-cafe.png?v=1" x="630" y="-93" width="380" height="241"/>' +
      '<g class="zmo-treat" opacity="0"><image href="assets/homework/pg/pg-burger.png?v=1" x="723" y="-200" width="195" height="143"/></g>' +
      '<g class="zmo-token" transform="translate(150 85)"><image href="assets/homework/r1/r7-moto.png?v=2" x="-115" y="-77" width="230" height="154"/></g>' +
      '</svg><p class="pg-msg" hidden>Вкусно и точка!</p></div>' +
      '<div class="pg-controls zcar-controls"><button type="button" class="zcar-btn zmo-btn">др-др-дррр!</button><span class="pg-count">Поездок: <b class="zmo-trips">0</b> из 3</span><button type="button" class="l8-pairs__reset zmo-reset">Заново</button></div>';
  }
  function CAR() {
    return '<div class="pg-game zcar-game" data-i="0"><div class="pg-stage"><svg class="pg-scene" viewBox="-140 -215 1130 405" aria-hidden="true">' +
      '<line class="pg-track" x1="90" y1="148" x2="800" y2="148"/>' +
      '<g class="pg-ticks"><line x1="167" y1="148" x2="167" y2="156"/><line x1="244" y1="148" x2="244" y2="156"/><line x1="321" y1="148" x2="321" y2="156"/><line x1="398" y1="148" x2="398" y2="156"/><line x1="475" y1="148" x2="475" y2="156"/><line x1="552" y1="148" x2="552" y2="156"/><line x1="629" y1="148" x2="629" y2="156"/><line x1="706" y1="148" x2="706" y2="156"/><line x1="783" y1="148" x2="783" y2="156"/></g>' +
      '<image class="zmo-cafe" href="assets/homework/pg/pg-cafe.png?v=1" x="630" y="-93" width="380" height="241"/>' +
      '<g class="zmo-treat" opacity="0"><image href="assets/homework/pg/pg-burger.png?v=1" x="723" y="-200" width="195" height="143"/></g>' +
      '<g class="zcar-token" transform="translate(150 83)"><g transform="scale(-1 1)"><image href="assets/homework/r1/r4-car.png?v=2" x="-130" y="-91" width="260" height="181"/></g></g>' +
      '</svg><p class="pg-msg" hidden>Доехала! Молодец!</p></div>' +
      '<div class="pg-controls zcar-controls"><button type="button" class="zcar-btn">трррр!</button><span class="pg-count">Поездок: <b class="zcar-trips">0</b> из 3</span><button type="button" class="l8-pairs__reset zcar-reset">Заново</button></div>';
  }
  function TIGR() {
    return '<div class="pg-game tig-game"><div class="pg-stage tig-stage">' +
      '<div class="tig-wrap">' +
      '<button type="button" class="tig-img tig-cub" aria-label="Нажми на тигрёнка — он зарычит"><img src="assets/homework/r1/r9-tiglet.png?v=1" alt="Тигрёнок" loading="lazy"></button>' +
      '<button type="button" class="tig-img tig-adult" aria-label="Нажми на тигра — он зарычит"><img src="assets/homework/r1/r9-tiger.png?v=1" alt="Тигр" loading="lazy"></button>' +
      '</div></div>' +
      '<p class="l8-poem tig-hint">Нажми на тигра и на тигрёнка &mdash; они зарычат «р-р-р»!</p>';
  }
  var R1 = [];
  R1.push(row(1, 'Артикуляционная гимнастика.',
    '<p>Выполняется перед зеркалом вместе со взрослым.</p>'));
  R1.push(row(2, '&laquo;Мотоцикл&raquo; &mdash; проговори чётко др-др-дрррр. Нажимай и держи кнопку &mdash; мотоцикл едет к кафе, а там его ждёт вкусняшка!',
    '<p class="l8-poem"><b>др-др-др-дррррр...</b></p>' + MOTO()));
  R1.push(row(3, 'Повтори, прочитай слоги.',
    '<div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(3,auto)"><div>дра<br>дро<br>дру<br>дры</div><div>дра-дро<br>дру-дры<br>дро-дру<br>дры-дра</div><div>дра-дру-дры<br>дро-дра-дру<br>дры-дро-дра<br>дру-дры-дро</div></div>'));
  R1.push(row(4, 'Повтори, прочитай слова. Поиграй в игру «Исправь взрослого» (взрослый произносит слова неправильно, копируя ребёнка: «дъуг» &mdash; друг, «дйап» &mdash; драп, «дловa» &mdash; дрова).',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-cols l8-cols--3"><div><b>дра</b><br>драп<br>драка<br>дразнит</div><div><b>дро</b><br>дрозд<br>дробь<br>дорожки</div><div><b>дру</b><br>друг<br>дружный<br>дружба</div></div><p class="l8-sub"><b>б)</b></p><div class="l8-cols l8-cols--3"><div><b>дра</b><br>драчун<br>дракон<br>драгоценность<br>драже</div><div><b>дро</b><br>дрожать<br>дрофа<br>дрова<br>дровосек</div><div><b>дру</b><br>друзья<br>дружина<br>Дружок<br>другой</div></div>'));
  R1.push(row(5, 'Посчитай слова от 1 до 5. Пример: один дрозд, два дрозда, три дрозда и т.д.',
    '<div class="l8-cols l8-cols--2"><div>дрозд<br>друг<br>дракон<br>дровосек</div></div>'));
  R1.push(row(6, 'Поиграй в игру «Один &mdash; много».',
    '<div class="l8-cols l8-cols--2"><div>дрозд &mdash; <b>дрозды</b><br>драка &mdash; ...<br>драчун &mdash; ...<br>дракон &mdash; ...</div><div>друг &mdash; ...<br>дробь &mdash; ...<br>дрофа &mdash; ...<br>драгоценность &mdash; ...</div></div>'));
  R1.push(row(7, '&laquo;Назови ласково&raquo;.',
    '<div class="l8-cols l8-cols--3"><div>дракон &mdash; <b>дракончик</b></div><div>друг &mdash; ...</div><div>дрова &mdash; ...</div></div>'));
  R1.push(row(8, 'Изменяй предложение. Пример:',
    '<p class="l8-poem">Я звоню другу.<br>Ты звонишь другу.<br>Он звонит другу.<br>Она звонит другу.<br>Мы звоним другу.<br>Вы звоните другу.<br>Они звонят другу.</p>' +
    '<p>1) Я покупаю дорожки. Ты... Он... Она... Мы... Вы... Они.</p><p>2) Я вижу дрозда.</p><p>3) Я дрожу от холода.</p><p>4) Я несу дрова.</p><p>5) Я читаю о драконах.</p><p>6) Я съем другое драже.</p>'));
  R1.push(row(9, 'Прочитай слова, вставляя пропущенные слоги.',
    '<div class="l8-cols l8-cols--3"><div><b>РА</b><br>Д__ка<br>Д__кон<br>Д__же<br>Д__чун</div><div><b>РО</b><br>Д__зд<br>Д__ва<br>Д__жит<br>Д__жжи</div><div><b>РУ</b><br>Д__жный<br>Д__гой<br>Д__жба<br>Д__жина</div></div>' +
    '<button type="button" class="l8-btn" data-hint>Показать подсказку</button><p class="l8-wordline" hidden><b>Ответы:</b> РА &mdash; драка, дракон, драже, драчун; РО &mdash; дрозд, дрова, дрож&shy;жит, дрожжи; РУ &mdash; дружный, другой, дружба, дружина.</p>'));
  R1.push(row(10, 'Повтори, прочитай предложения.',
    '<p>Дрозды &mdash; лесные птицы.</p><p>Дрожжи нужны для теста.</p><p>Алмаз &mdash; драгоценный камень.</p><p>Нельзя дразнить собак.</p><p>Друзья любят есть драже.</p><p>Дровосек заготавливает дрова.</p><p>Друзья помогают друг другу.</p><p>Драчуны затеяли драку.</p>'));
  R1.push(row(11, 'Прочитай слова из слогов, соединив начало и конец.',
    '<p>Дра &mdash; ка, кон, чун, же.</p><p>Дру &mdash; зья, гой, жный, жба.</p><p>Дро &mdash; ва, жжи, зды, восек.</p>' +
    '<button type="button" class="l8-btn" data-hint>Показать подсказку</button><p class="l8-wordline" hidden><b>Ответы:</b> Дра &mdash; драка, дракон, драчун, драже; Дру &mdash; друзья, другой, дружный, дружба; Дро &mdash; дрова, дрожжи, звезды, дровосек.</p>'));
  R1.push(row(12, 'Вставь в предложение пропущенный предлог. Нажми на подходящий &mdash; он загорится зелёным.',
    '<div class="l8-chips">Заяц дрожит <span class="l8-chip" data-c="1">под</span><span class="l8-chip" data-c="0">от</span><span class="l8-chip" data-c="0">с</span> кустом.</div>' +
    '<div class="l8-chips">Таня дрожит <span class="l8-chip" data-c="1">от</span><span class="l8-chip" data-c="0">под</span><span class="l8-chip" data-c="0">за</span> холода.</div>' +
    '<div class="l8-chips">Ваня дружит <span class="l8-chip" data-c="1">с</span><span class="l8-chip" data-c="0">из-за</span><span class="l8-chip" data-c="0">на</span> Петей.</div>' +
    '<div class="l8-chips">Не надо драться <span class="l8-chip" data-c="1">из-за</span><span class="l8-chip" data-c="0">от</span><span class="l8-chip" data-c="0">под</span> мячика.</div>' +
    '<div class="l8-chips">Дрозд сидит <span class="l8-chip" data-c="1">на</span><span class="l8-chip" data-c="0">за</span><span class="l8-chip" data-c="0">с</span> ветке.</div>' +
    '<div class="l8-chips">Друзья бегут <span class="l8-chip" data-c="1">за</span><span class="l8-chip" data-c="0">на</span><span class="l8-chip" data-c="0">от</span> Дружком.</div>'));
  R1.push('<li class="l8-task" data-l8="13"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">13</span><p class="l8-task__name">Назови картинки. Кого можно увидеть в зоопарке, а кого &mdash; нет? Объясни, почему. Нажимай на картинку, чтобы проверить себя.</p></div><div class="l8-speech" style="display:block">' +
    '<div class="l10-pics l16-pics">' +
    '<figure><img src="assets/homework/r1/r1-dragon.png" alt="" loading="lazy"><figcaption class="l16-lbl">дракон</figcaption><figcaption class="l10-ans">Дракон &mdash; сказочный герой, в зоопарке его не увидишь.</figcaption></figure>' +
    '<figure><img src="assets/homework/r1/r1-drofa.png" alt="" loading="lazy"><figcaption class="l16-lbl">дрофа</figcaption><figcaption class="l10-ans">Дрофа &mdash; редкая полевая птица, её держат в зоопарке.</figcaption></figure>' +
    '<figure><img src="assets/homework/r1/r1-drozd.png" alt="" loading="lazy"><figcaption class="l16-lbl">дрозд</figcaption><figcaption class="l10-ans">Дрозд &mdash; лесная птица, есть в зоопарке.</figcaption></figure>' +
    '</div><p class="l8-wordline"><b>Скажи сам:</b> почему дракона нет в зоопарке, а дрофа и дрозд &mdash; есть?</p></div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>');
  window.ZVUKI_R['1'] = R1.join("");
  var R2 = [];
  R2.push(row(1, 'Артикуляционная гимнастика.',
    '<p>Выполняется перед зеркалом вместе со взрослым.</p>'));
  R2.push(row(2, '&laquo;Мотоцикл&raquo; &mdash; проговори чётко др-др-дрррр. Нажимай и держи кнопку &mdash; мотоцикл едет к кафе, а там его ждёт вкусняшка!',
    '<p class="l8-poem"><b>др-др-др-дррррр...</b></p>' + MOTO()));
  R2.push(row(3, 'Повтори, прочитай слоги.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(2,auto)"><div>дра-дро-дру<br>дро-дры-дра</div><div>дру-дра-дры<br>дры-дру-дро</div></div><p class="l8-sub"><b>б)</b></p><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(2,auto)"><div>адра<br>одро<br>удру<br>идры</div><div>адра-идры<br>одро-удру<br>идры-одро<br>удру-адра</div></div><p class="l8-sub"><b>в)</b></p><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(2,auto)"><div>адр<br>одр<br>удр<br>идр</div><div>адр-одр-удр<br>одр-удр-идр<br>удр-идр-адр<br>идр-адр-одр</div></div>'));
  R2.push(row(4, 'Повтори, прочитай слова.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-cols l8-cols--2"><div>ядро<br>ведро<br>бедро</div><div>квадрат<br>подросток<br>подруга</div></div><p class="l8-sub"><b>б)</b></p><div class="l8-cols l8-cols--2"><div>пудра<br>выдра<br>эскадра</div><div>бодрый<br>мудрый<br>щедрый</div></div>'));
  R2.push(row(5, 'Поиграй в игру «Один &mdash; много».',
    '<div class="l8-cols l8-cols--2"><div>кедр &mdash; <b>кедры</b><br>кадр &mdash; ...<br>ведро &mdash; ...</div><div>выдра &mdash; ...<br>подруга &mdash; ...<br>эскадра &mdash; ...</div></div>'));
  R2.push(row(6, 'Изменяй предложения. Пример:',
    '<p class="l8-poem">Я несу ведро.<br>Ты несёшь ведро.<br>Он несёт ведро.<br>Она несёт ведро.<br>Мы несём ведро.<br>Вы несёте ведро.<br>Они несут ведро.</p>' +
    '<p>1) Я звоню подруге.</p><p>2) Я обведу квадрат.</p><p>3) Я вижу кедр.</p><p>4) Я найду кедровые шишки.</p>'));
  R2.push(row(7, 'Прочитай предложения, вставляя букву р.',
    '<p>Д.озд сел на кед.</p><p>У под.уги болит бед.о.</p><p>Выд.ы живут в д.угром лесу.</p><p>Для печки нужны д.рова.</p>' +
    '<button type="button" class="l8-btn" data-hint>Показать подсказку</button><p class="l8-wordline" hidden><b>Ответы:</b> Др&shy;озд сел на кедр. У подруги болит бедро. Выдры живут в другом лесу. Для печки нужны дрова.</p>'));
  R2.push(row(8, 'Повтори, прочитай предложения.',
    '<p>У Кати много подруг и друзей.</p><p>Подросток несёт ведро с водой.</p><p>Таня с подругами гуляет в кедровом лесу.</p><p>У кедровых шишек вкусные ядрышки.</p><p>Эскадра самолётов дружно летит на юг.</p><p>Мама купила пудру в квадратной баночке.</p>'));
  R2.push(row(9, 'Ответь на вопрос полным предложением. Пример: Кто затевает драки? &mdash; <i>Драки затевает драчун</i>.',
    '<p>1) Кто рубит дрова?</p><p>2) Где живёт выдра?</p><p>3) Когда дрозды улетают на юг?</p><p>4) Чем достают воду из колодца?</p><p>5) Во что кладут дрожжи?</p><p>6) Что умеет делать дракон?</p><p>7) Что бывает квадратным?</p>'));
  R2.push(row(10, '&laquo;Назови ласково&raquo;.',
    '<div class="l8-cols l8-cols--2"><div>друг &mdash; <b>дружок</b><br>подруга &mdash; ...<br>дракон &mdash; ...<br>квадрат &mdash; ...</div><div>дрова &mdash; <b>дровишки</b><br>ведро &mdash; ...<br>ядро &mdash; ...<br>бедро &mdash; ...</div></div>'));
  R2.push(row(11, 'Прочитай слова «наоборот». Напиши слова, которые получились. Пример: <i>дзорд</i> &mdash; дрозд.',
    '<div class="l8-cols l8-cols--2"><div>гурд &mdash; ...<br>акард &mdash; ...<br>аворд &mdash; ...</div><div>ордев &mdash; ...<br>ардуп &mdash; ...<br>ардив &mdash; ...</div></div>' +
    '<button type="button" class="l8-btn" data-hint>Показать подсказку</button><p class="l8-wordline" hidden><b>Ответы:</b> гурд &mdash; друг, акард &mdash; драка, аворд &mdash; дрова, ордев &mdash; ведро, ардуп &mdash; пудра, ардив &mdash; выдра.</p>'));
  R2.push(row(12, 'Прочитай слова-родственники. Придумай с каждым словом предложение.',
    '<p>ДРУГ<br>ДРУЖочек<br>ДРУЖище<br>поДРУГа<br>поДРУЖенька<br>ДРУЖба<br>ДРУЖный<br>ДРУЖеский<br>ДРУЖина<br>ДРУЖинник</p>'));
  R2.push('<li class="l8-task" data-l8="13"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">13</span><p class="l8-task__name">Найди и назови слова, в которых встречается звуковое сочетание др. Составь предложения с этими словами по рисунку.</p></div><div class="l8-speech" style="display:block">' +
    '<img class="r1-hero" src="assets/homework/r1/r1-l2-camp.png" alt="Лагерь у реки" loading="lazy">' +
    '<button type="button" class="l8-btn" data-hint>Показать подсказку</button><p class="l8-wordline" hidden><b>Слова с др:</b> дрова, ведро, кедр, друзья, подросток.</p>' +
    '<p class="l8-wordline"><b>Скажи сам:</b> что ещё начинается на «др» в этом рисунке?</p></div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>');
  window.ZVUKI_R['2'] = R2.join("");
  var R3 = [];
  R3.push(row(1, 'Артикуляционная гимнастика.',
    '<p>Выполняется перед зеркалом вместе со взрослым.</p>'));
  R3.push(row(2, '&laquo;Машина&raquo; &mdash; проговори чётко тр-тр-трррр. Нажимай и держи кнопку &mdash; машинка едет к кафе, а там её ждёт вкусняшка!',
    '<p class="l8-poem"><b>тр-тр-тр-тррррр...</b></p>' + CAR()));
  R3.push(row(3, 'Повтори, прочитай слоги.',
    '<div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(3,auto)"><div>тра<br>тро<br>тру<br>тры</div><div>тра-тро<br>тры-тру<br>тро-тры<br>тру-тра</div><div>тро-тру-тра<br>тру-тра-тры<br>тры-тро-тра<br>тра-тры-тро</div></div>'));
  R3.push(row(4, 'Повтори, прочитай слова. Поиграй в игру «Исправь взрослого».',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-cols l8-cols--3"><div><b>тра</b><br>трап<br>травка<br>трасса<br>трапеза<br>травушка</div><div><b>тро</b><br>трос<br>трон<br>тройка<br>тропка<br>трогать</div><div><b>тру</b><br>труд<br>трус<br>трубка<br>трудный<br>трутень</div></div><p class="l8-sub"><b>б)</b></p><div class="l8-cols l8-cols--3"><div><b>тра</b><br>трава<br>трамвай<br>трамплин<br>траншея<br>традиция</div><div><b>тро</b><br>тропинка<br>троллейбус<br>тростник<br>Трофим<br>тромбон</div><div><b>тру</b><br>труба<br>трубач<br>трубочист<br>трудиться<br>трущоба</div></div>'));
  R3.push(row(5, 'Посчитай слова от 1 до 5 и обратно. Пример: одна тройка, две тройки, три тройки и т.д.',
    '<div class="l8-cols l8-cols--2"><div>тройка<br>трубка<br>трамвай<br>трубач</div></div>'));
  R3.push(row(6, 'Составь предложения с данными словами. Пример: Дима, тройка. &mdash; <i>Дима получил тройку за диктант</i>.',
    '<p>Алеша, трамвай;</p><p>машина, трасса;</p><p>тростник, болото;</p><p>трус, собака;</p><p>трава, траншея;</p><p>Трофим, трамплин.</p>'));
  R3.push(row(7, 'Доскажи предложение словом со звуком р.',
    '<p>Король сидит на ...</p><p>Трубочист чистит печные ...</p><p>Трубач играет на ...</p><p>Тромбонист играет на ...</p><p>По рельсам в городе ездит ...</p><p>Петя не может решить задачу, она очень ...</p><p>Коля сделал в диктанте много ошибок, ему поставили ...</p><p>Весной вырастает мягкая, зелёная ...</p><p>Труженик не ленится, он много ...</p><p>Гоночные машины мчатся по ...</p>' +
    '<p class="l8-wordline"><i>Слова: троне, трубы, трубе, тромбоне, трамвай, трудная, тройку, трава, тр&uacute;дится, трассе.</i></p>' +
    '<button type="button" class="l8-btn" data-hint>Показать подсказку</button><p class="l8-wordline" hidden><b>Ответы:</b> троне &middot; трубы &middot; трубе &middot; тромбоне &middot; трамвай &middot; трудная &middot; тройку &middot; трава &middot; трудится &middot; трассе.</p>'));
  R3.push(row(8, 'Изменяй предложения. Пример:',
    '<p class="l8-poem">Я бегаю по травке.<br>Ты бегаешь по травке.<br>Он бегает по травке.<br>Она бегает по травке.<br>Мы бегаем по травке.<br>Вы бегаете по травке.<br>Они бегают по травке.</p>' +
    '<div class="l8-cols l8-cols--2"><div>1) Я иду по тропинке.</div><div>4) Я жду троллейбус.</div><div>2) Я копаю траншею.</div><div>5) Я буду трудиться.</div><div>3) Я поеду на трамвае.</div><div>6) Я трогаю мягкую травку.</div></div>'));
  R3.push(row(9, 'Выучи скороговорки.',
    '<p class="l8-poem">Труба трубит, труба поёт, трубач по улице идёт.</p><p class="l8-poem">На траве тропка, на тропке травка.</p>'));
  R3.push('<li class="l8-task" data-l8="10"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">10</span><p class="l8-task__name">Назови картинки. Нажимай на картинку, чтобы проверить себя.</p></div><div class="l8-speech" style="display:block">' +
    '<div class="l10-pics l16-pics">' +
    '<figure><img src="assets/homework/r1/r3-troika.png" alt="" loading="lazy"><figcaption class="l10-ans">тройка</figcaption></figure>' +
    '<figure><img src="assets/homework/r1/r3-tram.png" alt="" loading="lazy"><figcaption class="l10-ans">трамвай</figcaption></figure>' +
    '<figure><img src="assets/homework/r1/r3-trolleybus.png" alt="" loading="lazy"><figcaption class="l10-ans">троллейбус</figcaption></figure>' +
    '<figure><img src="assets/homework/r1/r3-trampolin.png" alt="" loading="lazy"><figcaption class="l10-ans">трамплин</figcaption></figure>' +
    '</div><p class="l8-wordline"><b>Скажи сам:</b> где в этих словах прятался звук [р]?</p></div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>');
  window.ZVUKI_R['3'] = R3.join("");
  var R4 = [];
  R4.push(row(1, 'Артикуляционная гимнастика.',
    '<p>Выполняется перед зеркалом вместе со взрослым.</p>'));
  R4.push(row(2, '&laquo;Машина&raquo; &mdash; проговори чётко тр-тр-трррр. Нажимай и держи кнопку &mdash; машинка едет к кафе, а там её ждёт вкусняшка!',
    '<p class="l8-poem"><b>тр-тр-тр-тррррр...</b></p>' + CAR()));
  R4.push(row(3, 'Повтори, прочитай слоги.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(4,auto)"><div>тра-тры-тро</div><div>тру-тра-тры</div><div>тры-тро-тра</div><div>тро-тру-тры</div></div><p class="l8-sub"><b>б)</b></p><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(2,auto)"><div>атра<br>отро<br>утру<br>итры</div><div>атра-отро<br>итры-атра<br>утру-итры<br>отро-утру</div></div><p class="l8-sub"><b>в)</b></p><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(2,auto)"><div>атр<br>отр<br>утр<br>итр</div><div>атр-итр-утр<br>итр-отр-атр<br>утр-атр-итр<br>отр-утр-атр</div></div>'));
  R4.push(row(4, 'Повтори, прочитай слова. Поиграй в игру «Один &mdash; много».',
    '<div class="l8-cols l8-cols--3"><div>а) матрас<br>тетрадь<br>отрава</div><div>б) метро<br>ситро<br>патрон</div><div>в) ватрушка<br>петрушка<br>отрывок</div><div>г) утро<br>гетры<br>отруби<br>отражение</div><div>д) метр<br>литр<br>Пётр<br>театр</div><div>е) осётр<br>осмотр<br>сантиметр<br>педиатр</div></div>'));
  R4.push(row(5, '&laquo;Назови ласково&raquo;.',
    '<div class="l8-cols l8-cols--2"><div>матрас &mdash; <b>матрасик</b><br>патрон &mdash; ...<br>тетрадь &mdash; ...</div><div>матрос &mdash; ...<br>ватрушка &mdash; ...<br>отрывок &mdash; ...</div></div>'));
  R4.push(row(6, 'Доскажи предложение словом со звуком р. Нажми на правильный вариант &mdash; он загорится зелёным.',
    '<div class="l8-chips">Под землёй ездят (на чём?) &mdash; <span class="l8-chip" data-c="1">метро</span><span class="l8-chip" data-c="0">театр</span><span class="l8-chip" data-c="0">матрас</span></div>' +
    '<div class="l8-chips">Ученик достал книги и (что?) &mdash; <span class="l8-chip" data-c="1">тетради</span><span class="l8-chip" data-c="0">патрон</span><span class="l8-chip" data-c="0">утром</span></div>' +
    '<div class="l8-chips">Бабушка испекла с творогом (что?) &mdash; <span class="l8-chip" data-c="1">ватрушки</span><span class="l8-chip" data-c="0">тетради</span><span class="l8-chip" data-c="0">гетры</span></div>' +
    '<div class="l8-chips">Вечером папа и мама пойдут (куда?) &mdash; <span class="l8-chip" data-c="1">театр</span><span class="l8-chip" data-c="0">метро</span><span class="l8-chip" data-c="0">матрас</span></div>' +
    '<div class="l8-chips">Для ружья нужен (что?) &mdash; <span class="l8-chip" data-c="1">патрон</span><span class="l8-chip" data-c="0">осётр</span><span class="l8-chip" data-c="0">утром</span></div>' +
    '<div class="l8-chips">Детский врач &mdash; это (кто?) &mdash; <span class="l8-chip" data-c="1">педиатр</span><span class="l8-chip" data-c="0">метро</span><span class="l8-chip" data-c="0">патрон</span></div>' +
    '<div class="l8-chips">На кровати лежит мягкий (что?) &mdash; <span class="l8-chip" data-c="1">матрас</span><span class="l8-chip" data-c="0">театр</span><span class="l8-chip" data-c="0">патрон</span></div>' +
    '<div class="l8-chips">Зарядку делают (когда?) &mdash; <span class="l8-chip" data-c="1">утром</span><span class="l8-chip" data-c="0">метро</span><span class="l8-chip" data-c="0">педиатр</span></div>'));
  R4.push(row(7, 'Повтори, прочитай предложения. Поиграй в игру «Исправь взрослого».',
    '<p>У Петрова в тетради тройка.</p><p>Папа потрошит осётра.</p><p>Матрас идёт по трапу.</p><p>Трофим сажает петрушку.</p><p>Пётр едет в школу на метро.</p><p>Трое матросов ждут трамвай.</p><p>Мама ведёт сына на осмотр к педиатру.</p><p>У метро будет театр для детей.</p>'));
  R4.push(row(8, 'Изменяй предложения.',
    '<p>1) Я ем ватрушку. Ты... Он... Она... Мы... Вы... Они...</p><p>2) Я буду матросом.</p><p>3) Я пойду в театр.</p><p>4) Я не трогаю чужую тетрадь.</p>'));
  R4.push(row(9, 'Продолжи предложение по образцу. Пример: Катя заходит в метро, а Коля выходит из метро.',
    '<p>Ваня заходит в трамвай, а Дима ...</p><p>Таня убирает тетрадь, а Валя ...</p><p>Миша идёт в театр, а Петя ...</p><p>Николай продаёт трубу, а Трофим ...</p><p>Маша садится на матрас, а Даша ...</p><p>Дима поднимается на трамплин, а Толя ...</p><p>Вова копает траншею, а Ваня ...</p>' +
    '<p class="l8-wordline"><i>Слова: выходит, достаёт, уходит, покупает, встаёт, прыгает, закапывает.</i></p>'));
  R4.push(row(10, 'Выучи потешки.',
    '<p class="l8-poem">Тра-тра-тра, в детский сад идём с утра.<br>Тро-тро-тро, Пётр едет на метро.<br>Тру-тру-тру, зубы чистим поутру.<br>Тры-тры-тры, в сказках гномики хитры.</p>'));
  R4.push(row(11, 'Составь слова из слогов. Напиши слова, которые получились. Пример: ро, ут &mdash; <i>утро</i>.',
    '<p>трас, ма &mdash; ____</p><p>традь, те &mdash; ____</p><p>тро, ме &mdash; ____</p><p>трон, па &mdash; ____</p><p>атр, те &mdash; ____</p><p>мотр, ос &mdash; ____</p><p>плин, трам &mdash; ____</p><p>трос, ма &mdash; ____</p>' +
    '<button type="button" class="l8-btn" data-hint>Показать подсказку</button><p class="l8-wordline" hidden><b>Ответы:</b> матрас &middot; тетрадь &middot; метро &middot; патрон &middot; театр &middot; осётр &middot; трамплин &middot; матрос.</p>'));
  R4.push('<li class="l8-task" data-l8="12"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">12</span><p class="l8-task__name">Помоги Петрушке найти среди остальных слова со звуком р. Нажимай на картинку &mdash; если в слове есть звук [р], она станет зелёной, если нет &mdash; красной.</p></div><div class="l8-speech" style="display:block">' +
    '<div class="l8-pics r4-pics">' +
    '<figure data-c="1"><img src="assets/homework/r1/r4-petrushka.png" alt="" loading="lazy"><figcaption class="l16-lbl">Петрушка</figcaption></figure>' +
    '<figure data-c="0"><img src="assets/homework/r1/r4-clown.png" alt="" loading="lazy"><figcaption class="l16-lbl">клоун</figcaption></figure>' +
    '<figure data-c="0"><img src="assets/homework/r1/r4-podushka.png" alt="" loading="lazy"><figcaption class="l16-lbl">подушка</figcaption></figure>' +
    '<figure data-c="1"><img src="assets/homework/r1/r4-matras.png" alt="" loading="lazy"><figcaption class="l16-lbl">матрас</figcaption></figure>' +
    '<figure data-c="0"><img src="assets/homework/r1/r4-baton.png" alt="" loading="lazy"><figcaption class="l16-lbl">батон</figcaption></figure>' +
    '<figure data-c="1"><img src="assets/homework/r1/r4-vatrushka.png" alt="" loading="lazy"><figcaption class="l16-lbl">ватрушка</figcaption></figure>' +
    '<figure data-c="0"><img src="assets/homework/r1/r4-akula.png" alt="" loading="lazy"><figcaption class="l16-lbl">акула</figcaption></figure>' +
    '<figure data-c="1"><img src="assets/homework/r1/r4-osetr.png" alt="" loading="lazy"><figcaption class="l16-lbl">осётр</figcaption></figure>' +
    '<figure data-c="0"><img src="assets/homework/r1/r4-kniga.png" alt="" loading="lazy"><figcaption class="l16-lbl">книга</figcaption></figure>' +
    '<figure data-c="1"><img src="assets/homework/r1/r4-tetrad.png" alt="" loading="lazy"><figcaption class="l16-lbl">тетрадь</figcaption></figure>' +
    '</div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>');
  window.ZVUKI_R['4'] = R4.join("");
  var R5 = [];
  R5.push(row(1, 'Артикуляционная гимнастика.',
    '<p>Выполняется перед зеркалом вместе со взрослым.</p>'));
  R5.push(row(2, '&laquo;Мотоцикл&raquo; &mdash; проговори чётко др-др-дррр. Нажимай и держи кнопку &mdash; мотоцикл едет к кафе, а там его ждёт вкусняшка!',
    '<p class="l8-poem"><b>др-др-дррррр...</b></p>' + MOTO()));
  R5.push(row(3, '&laquo;Машина&raquo; &mdash; произнеси трррр...',
    '<p class="l8-poem"><b>тррррр...</b></p>'));
  R5.push(row(4, 'Проговори, прочитай слоги.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(2,auto)"><div>тра-дра<br>дро-тро<br>дру-тру<br>тры-дры</div><div>дра-дра-тра<br>тро-дро-дро<br>дру-тру-тру<br>тры-дры-тры</div></div><p class="l8-sub"><b>б)</b></p><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(2,auto)"><div>атр-адр<br>отр-одр<br>удр-утр<br>идр-итр</div><div>адр-атр-атр<br>отр-одр-одр<br>удр-утр-удр<br>итр-идр-итр</div></div>'));
  R5.push(row(5, 'Поиграй в игру «Внимательные ушки»: хлопай в ладоши только тогда, когда слышишь звук [р]. Нажимай на те слоги, где есть [р].',
    '<div class="l8-chips"><span class="l8-chip" data-c="0">са-са-са</span><span class="l8-chip" data-c="1">ра-ра-ра</span><span class="l8-chip" data-c="0">шо-шо-ша</span><span class="l8-chip" data-c="1">ри-ри-ри</span><span class="l8-chip" data-c="1">ра-ру-ро</span><span class="l8-chip" data-c="0">та-те-то</span><span class="l8-chip" data-c="1">ру-ры-ро</span><span class="l8-chip" data-c="0">ша-шо-шу</span><span class="l8-chip" data-c="1">ра-ре-ри</span><span class="l8-chip" data-c="0">за-зи-зо</span></div>'));
  R5.push(row(6, 'Вставь в слово после первого звука звук р. Пример: топка &mdash; тропка.',
    '<p>дать &mdash; ____</p><p>дама &mdash; ____</p><p>тон &mdash; ____</p><p>тут &mdash; ____</p>' +
    '<button type="button" class="l8-btn" data-hint>Показать подсказку</button><p class="l8-wordline" hidden><b>Ответы:</b> драть &middot; драма &middot; трон &middot; трут.</p>'));
  R5.push(row(7, 'Посчитай слова от 1 до 5 и обратно. Пример: одна тетрадь, две тетради, три тетради и т.д.',
    '<p>патрон</p><p>трамплин</p><p>кедр</p><p>метр</p>'));
  R5.push(row(8, 'Прочитай слова и предложения, вставляя пропущенную букву р.',
    '<p><b>а)</b> Нажимай на окошко &mdash; в нём выпрыгнет пропущенная буква.</p><div class="l8-cols l8-cols--3"><div>т<i class="zpop" data-c="1"><b>р</b></i>ава<br>т<i class="zpop" data-c="1"><b>р</b></i>амвай<br>т<i class="zpop" data-c="1"><b>р</b></i>ойка<br>т<i class="zpop" data-c="1"><b>р</b></i>омбон</div><div>мат<i class="zpop" data-c="1"><b>р</b></i>ос<br>мет<i class="zpop" data-c="1"><b>р</b></i>о<br>пуд<i class="zpop" data-c="1"><b>р</b></i>а<br>квад<i class="zpop" data-c="1"><b>р</b></i>ат</div><div>т<i class="zpop" data-c="1"><b>р</b></i>удный<br>хит<i class="zpop" data-c="1"><b>р</b></i>ый<br>муд<i class="zpop" data-c="1"><b>р</b></i>ый<br>щед<i class="zpop" data-c="1"><b>р</b></i>ый</div></div>' +
    '<p class="l8-sub"><b>б)</b></p><p>У Пет<i class="zpop" data-c="1"><b>р</b></i>а много д<i class="zpop" data-c="1"><b>р</b></i>узей.</p><p>Т<i class="zpop" data-c="1"><b>р</b></i>амваи идут один за д<i class="zpop" data-c="1"><b>р</b></i>угим.</p><p>У т<i class="zpop" data-c="1"><b>р</b></i>оих под<i class="zpop" data-c="1"><b>р</b></i>ужек костюмы снежинок.</p><p>Т<i class="zpop" data-c="1"><b>р</b></i>удно под<i class="zpop" data-c="1"><b>р</b></i>ажать пению д<i class="zpop" data-c="1"><b>р</b></i>озда.</p>'));
  R5.push(row(9, 'Составь предложения с данными словами. Пример: в ведро. &mdash; <i>Таня наливает воду в ведро.</i>',
    '<p>на траве</p><p>из трубы</p><p>с подругой</p><p>в квадрате</p><p>к метро</p>'));
  R5.push(row(10, 'Продолжи предложение по образцу. Пример: Таня дотронулась до стенки, и Ваня дотрагивается до стенки.',
    '<p>Оля подражала трубочисту, и Дима ...</p><p>Ива отражалась в воде, и берёза ...</p><p>Настя отрывала листок, и Петя ...</p><p>Юля дрожала от холода, и Саша ...</p><p>Даша дрыгала ногой, и Миша ...</p><p>Лена трубила на тромбоне, и Тёма ...</p><p>Наташа дрила песком ведро, и Олег ...</p>'));
  R5.push(row(11, 'Повтори, выучи чистоговорки.',
    '<p class="l8-poem">Дра-дра-дра, ливень льёт, как из ведра.<br>Дро-дро-дро, матрос несёт ведро.<br>Дру-дру-дру, трутень лезет по ведру.<br>Дры-дры-дры, хитры гномы и мудры.</p>'));
  R5.push(row(12, 'Вставь в предложение пропущенный предлог (до, на, в, для, из, над, с, под). Нажми на правильный &mdash; он загорится зелёным.',
    '<div class="l8-chips">Папа дотрагивается ____ шкафа &mdash; <span class="l8-chip" data-c="1">до</span><span class="l8-chip" data-c="0">на</span><span class="l8-chip" data-c="0">из</span></div>' +
    '<div class="l8-chips">Мама едет ____ трамвае &mdash; <span class="l8-chip" data-c="1">на</span><span class="l8-chip" data-c="0">в</span><span class="l8-chip" data-c="0">под</span></div>' +
    '<div class="l8-chips">Сын отражается ____ блестящей трубе &mdash; <span class="l8-chip" data-c="1">в</span><span class="l8-chip" data-c="0">на</span><span class="l8-chip" data-c="0">до</span></div>' +
    '<div class="l8-chips">Бабушка печёт ватрушки ____ Петра &mdash; <span class="l8-chip" data-c="1">для</span><span class="l8-chip" data-c="0">с</span><span class="l8-chip" data-c="0">над</span></div>' +
    '<div class="l8-chips">Дедушка выходит ____ троллейбуса &mdash; <span class="l8-chip" data-c="1">из</span><span class="l8-chip" data-c="0">до</span><span class="l8-chip" data-c="0">на</span></div>' +
    '<div class="l8-chips">Тётя Тоня беседует ____ подругой &mdash; <span class="l8-chip" data-c="1">с</span><span class="l8-chip" data-c="0">над</span><span class="l8-chip" data-c="0">до</span></div>' +
    '<div class="l8-chips">Дядя Трофим сидит ____ кедром &mdash; <span class="l8-chip" data-c="1">под</span><span class="l8-chip" data-c="0">на</span><span class="l8-chip" data-c="0">из</span></div>'));
  R5.push(row(13, 'Составь из слогов слова. Пример: бус, тро, ллей &mdash; троллейбус.',
    '<p>дру, га, по &mdash; ____</p><p>труш, Пе, ка &mdash; ____</p><p>сек, дро, во &mdash; ____</p><p>тры, о, вок &mdash; ____</p><p>пе, атр, ди &mdash; ____</p><p>эс, дра, ка &mdash; ____</p>' +
    '<button type="button" class="l8-btn" data-hint>Показать подсказку</button><p class="l8-wordline" hidden><b>Ответы:</b> подружка &middot; Петрушка &middot; дровосек &middot; отрывок &middot; педиатр &middot; эскадра.</p>'));
  R5.push('<li class="l8-task" data-l8="14"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">14</span><p class="l8-task__name">Назови картинки. Матрос может поехать только на том транспорте, в названии которого есть звук р. Нажимай на картинку &mdash; если в слове есть [р], она станет зелёной, если нет &mdash; красной.</p></div><div class="l8-speech" style="display:block">' +
    '<div class="r5-row"><figure class="r5-hero"><img src="assets/homework/r1/r5-matros.png" alt="Матрос" loading="lazy"></figure>' +
    '<div class="l8-pics r5-pics">' +
    '<figure data-c="1"><img src="assets/homework/r1/r3-tram.png" alt="" loading="lazy"><figcaption class="l16-lbl">трамвай</figcaption></figure>' +
    '<figure data-c="0"><img src="assets/homework/r1/r5-taxi.png" alt="" loading="lazy"><figcaption class="l16-lbl">такси</figcaption></figure>' +
    '<figure data-c="1"><img src="assets/homework/r1/r3-trolleybus.png" alt="" loading="lazy"><figcaption class="l16-lbl">троллейбус</figcaption></figure>' +
    '<figure data-c="1"><img src="assets/homework/r1/r5-metro.png" alt="" loading="lazy"><figcaption class="l16-lbl">метро</figcaption></figure>' +
    '<figure data-c="0"><img src="assets/homework/r1/r5-avtobus.png" alt="" loading="lazy"><figcaption class="l16-lbl">автобус</figcaption></figure>' +
    '</div></div><p class="l8-wordline"><b>Ответ:</b> матрос поедет на трамвае, троллейбусе и в метро.</p></div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>');
  window.ZVUKI_R['5'] = R5.join("");
  var R6 = [];
  R6.push(row(1, 'Артикуляционная гимнастика.',
    '<p>Выполняется перед зеркалом вместе со взрослым.</p>'));
  R6.push(row(2, '&laquo;Мотоцикл&raquo; &mdash; проговори чётко др-др-дррр. Нажимай и держи кнопку &mdash; мотоцикл едет к кафе, а там его ждёт вкусняшка!',
    '<p class="l8-poem"><b>др-др-дррррр...</b></p>' + MOTO()));
  R6.push(row(3, '&laquo;Машина&raquo; &mdash; произнеси трррр...',
    '<p class="l8-poem"><b>тррррр...</b></p>'));
  R6.push(row(4, 'Проговори, прочитай слоги.',
    '<div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(4,auto)"><div>стра<br>стро<br>стру<br>стры</div><div>втра<br>втро<br>втру<br>втры</div><div>штра<br>штро<br>штру<br>штры</div><div>здра<br>здро<br>здру<br>здры</div><div>стра-стро<br>стры-стру<br>стро-стры</div><div>втра-втры<br>втро-втру<br>втру-втра</div><div>штры-штра<br>штру-штро<br>штра-штры</div><div>здру-здро<br>здры-здру<br>здра-здро</div></div>'));
  R6.push(row(5, 'Проговори, прочитай слова.',
    '<div class="l8-cols l8-cols--3"><div>страх<br>страус<br>стража<br>стройка<br>строчка<br>стружка<br>иностранец<br>сестра</div><div>страна<br>строгать<br>струя<br>страница<br>остров<br>острая<br>быстрая<br>пёстрая</div><div>штраф<br>втроём<br>завтра<br>завтрак<br>здравствуй<br>здравница<br>поздравлять<br>поздравление</div></div>'));
  R6.push(row(6, 'Повтори, прочитай предложения.',
    '<p>Трамвай едет быстро.</p><p>У страуса быстрые ноги.</p><p>У сестры много пёстрых лент.</p><p>Завтра утром я поздравлю маму.</p><p>На завтрак у Петра чай с ватрушками.</p><p>Строители быстро построили дом.</p><p>Папа строгает доски, поэтому летят стружки.</p><p>На странице строчки на иностранном языке.</p>'));
  R6.push(row(7, 'Составь предложения с данными словами. Пример: с травами. &mdash; <i>Мама любит чай с травами.</i>',
    '<p>с трудом</p><p>с трусом</p><p>с дровами</p><p>с другом</p><p>с драконом</p>'));
  R6.push(row(8, 'Изменяй предложения.',
    '<p>1) Я строю дом. Ты... Он... Она... Мы... Вы... Они...</p><p>2) Я вижу страуса.</p><p>3) Я подметаю стружки.</p><p>4) Я иду завтракать.</p><p>5) Я покупаю острый нож.</p><p>6) Я быстро читаю.</p><p>7) Я еду в другую страну.</p><p>8) Я построю домик для дроздов.</p>'));
  R6.push(row(9, 'Выучи скороговорки.',
    '<p class="l8-poem">Трое трубачей трубили в трубы.</p><p class="l8-poem">Друг &mdash; у друга, подруга &mdash; у подруги.<br>Дружат с другом, дружат и с подругой.</p>'));
  R6.push(row(10, 'Продолжи предложение по образцу. Пример: У Нади 1 (одна) пёстрая лента, а у Кати 2 (две) пёстрые ленты.',
    '<p>У Вани 1 острый ножик, а у Вити 2 ...</p><p>У Тани 1 пёстрый носок, а у Жени 2 ...</p><p>У Пети 1 страшный мультфильм, а у Алеши 2 ...</p><p>У Димы 1 быстрая машинка, а у Миши 2 ...</p><p>У Трофима 1 иностранная книга, а у Петра 2 ...</p><p>У Саши 1 строгий учитель, а у Людмилы 2 ...</p>' +
    '<button type="button" class="l8-btn" data-hint>Показать подсказку</button><p class="l8-wordline" hidden><b>Ответы:</b> два острых ножика &middot; два пёстрых носка &middot; два страшных мультфильма &middot; две быстрые машинки &middot; две иностранные книги &middot; два строгих учителя.</p>'));
  R6.push(row(11, 'Добавь (впиши) в слово пропущенный слог, прочитай (проговори) слово.',
    '<p>Нажимай на окошко &mdash; в нём выпрыгнет пропущенный слог.</p><div class="l8-cols l8-cols--3"><div>строй<i class="zpop" data-c="1"><b>ка</b></i><br>струж<i class="zpop" data-c="1"><b>ка</b></i><br>завтр<i class="zpop" data-c="1"><b>ак</b></i></div><div>страни<i class="zpop" data-c="1"><b>ца</b></i><br>иностран<i class="zpop" data-c="1"><b>ец</b></i><br>поздравле<i class="zpop" data-c="1"><b>ние</b></i></div><div>строит<i class="zpop" data-c="1"><b>ель</b></i><br>страшили<i class="zpop" data-c="1"><b>ще</b></i><br>устройст<i class="zpop" data-c="1"><b>во</b></i></div></div>'));
  R6.push(row(12, 'Прочитай слова-родственники. Придумай с каждым словом предложение.',
    '<div class="l8-cols"><div><b>СТРАН</b>а<br>СТРАНник<br>СТРАНница<br>СТРАНствие<br>иноСТРАНец<br>иноСТРАНный<br>СТРАНствовать</div><div><b>СТРАХ</b><br>СТРАШный<br>СТРАШненький<br>СТРАШила<br>СТРАШилище<br>уСТРАШать<br>бесСТРАШный</div></div>'));
  R6.push(row(13, 'Прочти и отгадай загадку. Ответь на вопрос загадки.',
    '<p class="l8-poem">И петь не поёт,<br>И летать не летает...<br>За что же тогда его<br>Птицей считают?</p>' +
    '<div class="r6-riddle"><figure class="r5-hero r6-ostrich"><img src="assets/homework/r1/r6-ostrich.png" alt="Загадочная птица" loading="lazy"></figure>' +
    '<button type="button" class="r6-cover" aria-label="Проверить ответ"><svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9.2 9a2.9 2.9 0 1 1 4 2.7c-.9.5-1.2 1-1.2 1.9"/><circle cx="12" cy="17.4" r=".6" fill="currentColor"/><circle cx="12" cy="12" r="9.4"/></svg><span>Догадался? Нажми и проверь!</span></button></div>' +
    '<button type="button" class="l8-btn" data-hint>Показать подсказку</button><p class="l8-wordline" hidden><b>Ответ:</b> это <b>страус</b> — птица, которая не летает и не поёт.</p>'));
  window.ZVUKI_R['6'] = R6.join("");
  var R7 = [];
  R7.push(row(1, 'Артикуляционная гимнастика.',
    '<p>Выполняется перед зеркалом вместе со взрослым.</p>'));
  R7.push(row(2, '&laquo;Мотоцикл&raquo; &mdash; проговори чётко др-др-дррр. Нажимай и держи кнопку &mdash; мотоцикл едет к кафе, а там его ждёт вкусняшка!',
    '<p class="l8-poem"><b>др-др-дррррр...</b></p>' + MOTO()));
  R7.push(row(3, 'Повтори, прочитай слоги.',
    '<div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(2,auto)"><div>ра<br>ро<br>ру<br>ры</div><div>ра-ро-ру<br>ры-ру-ра<br>ро-ра-ры<br>ру-ры-ро</div></div>'));
  R7.push(row(4, 'Повтори, прочитай слова.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-cols l8-cols--3"><div>рак<br>радио<br>радуга<br>радость<br>раковина</div><div>рот<br>роза<br>Рома<br>робот<br>Родина</div><div>ручка<br>русский<br>рысь<br>рыба<br>рынок</div></div>' +
    '<p class="l8-sub"><b>б)</b></p><div class="l8-cols l8-cols--3"><div>работа<br>ракета<br>ракушка<br>рассказ<br>расчёска</div><div>рука<br>ручей<br>рукав<br>рубашка<br>рукавица</div><div>рыбак<br>рычаг<br>роса<br>родник<br>Россия</div></div>'));
  R7.push(row(5, 'Повтори, прочитай предложения. Поиграй в игру «Исправь взрослого».',
    '<p>У Раи отец &mdash; рабочий.</p><p>У Ромы на руке рана.</p><p>На кухне работает радио.</p><p>На Рому нападает рой ос.</p><p>На рынке много рыбы.</p><p>Рысь рыщет за добычей.</p><p>Рая расчёсывает волосы расчёской.</p><p>Мама зашивает рукав у рубашки.</p>'));
  R7.push(row(6, 'Прочитай предложения, вставляя пропущенную букву р (нажимай на окошко &mdash; буква выпрыгнет).',
    '<p><i class="zpop" data-c="1"><b>Р</b></i>ысь <i class="zpop" data-c="1"><b>р</b></i>оет ямку.</p>' +
    '<p><i class="zpop" data-c="1"><b>Р</b></i>ыбак пошёл на <i class="zpop" data-c="1"><b>р</b></i>ыбалку.</p>' +
    '<p><i class="zpop" data-c="1"><b>Р</b></i>усские живут в <i class="zpop" data-c="1"><b>Р</b></i>оссии.</p>' +
    '<p><i class="zpop" data-c="1"><b>Р</b></i>ая видит <i class="zpop" data-c="1"><b>р</b></i>ака на дне <i class="zpop" data-c="1"><b>р</b></i>учья.</p>' +
    '<p><i class="zpop" data-c="1"><b>Р</b></i>абочий <i class="zpop" data-c="1"><b>р</b></i>аботает на заводе.</p>' +
    '<p><i class="zpop" data-c="1"><b>Р</b></i>ома написал в тет<i class="zpop" data-c="1"><b>р</b></i>ади <i class="zpop" data-c="1"><b>р</b></i>ассказ.</p>'));
  R7.push(row(7, 'Изменяй предложения.',
    '<p>1) Я мою руки. Ты... Он... Она... Мы... Вы... Они...</p><p>2) Я поймаю рыбу.</p><p>3) Я пишу в тетради ровно.</p><p>4) Я разыщу рака.</p><p>5) Я радуюсь новому ранцу.</p>'));
  R7.push(row(8, 'Проговори, прочитай слова-родственники. Составь предложения с каждым словом.',
    '<div class="l8-cols"><div><b>РЫБ</b>а<br>РЫБка<br>РЫБёшка<br>РЫБачить<br>РЫБина<br>РЫБак<br>РЫБачка<br>РЫБный<br>РЫБалка</div><div><b>РОЗ</b>а<br>РОЗочка<br>РОЗовый<br>РОЗовенький<br>РОЗоватый<br>РОЗоветь<br>РОЗовеющий</div></div>'));
  R7.push(row(9, 'Замени первый звук в слове на звук р. Какое новое слово получилось? Напиши его. Пример: танец &mdash; ранец, кот &mdash; рот, мычать &mdash; рычать.',
    '<div class="l8-cols l8-cols--3"><div>забота &mdash; ____<br>хобот &mdash; ____<br>высь &mdash; ____<br>макеты &mdash; ____<br>нога &mdash; ____</div><div>газ &mdash; ____<br>мука &mdash; ____<br>мама &mdash; ____<br>козы &mdash; ____<br>Жучка &mdash; ____</div><div>дубить &mdash; ____<br>пугать &mdash; ____<br>Тома &mdash; ____<br>пыжик &mdash; ____<br>жакетка &mdash; ____</div></div>' +
    '<button type="button" class="l8-btn" data-hint>Показать подсказку</button><p class="l8-wordline" hidden><b>Ответы:</b> работа &middot; робот &middot; рысь &middot; ракеты &middot; рога &middot; раз &middot; рука &middot; рама &middot; розы &middot; Ручка &middot; рубить &middot; ругать &middot; Рома &middot; рыжик &middot; ракетка.</p>'));
  R7.push(row(10, 'Продолжи предложение по образцу.',
    '<div class="l8-cols l8-cols--2"><div><b>Я радуюсь...</b> радуга · робот · рыжик · ракета</div><div><b>Он работает на...</b> рынок · трактор · радио · рыбозавод</div><div><b>Она раздаёт...</b> ракетка · роза · ручка · рубашка</div><div><b>Мы разглядываем...</b> раскопки · равнина · рубин · рысь</div></div>'));
  R7.push(row(11, 'Отгадай загадки. Найди ответы на картинках. Составь предложения с каждым словом.',
    '<p>1) Сам металлический &mdash; мозг электрический.</p><p>2) Стальной конёк по белому полю бегает. За собой чёрные следы оставляет.</p><p>3) Стоят в лугах сестрички &mdash; золотой глазок, белые реснички.</p><p>4) Ползает наоборот, задом наперёд &mdash; всё под водой хватает клешнёй.</p><p>5) Блещет в речке чистой спинкой серебристой.</p><p>6) Хожу-брожу не по лесам, а по усам, по волосам, и зубы у меня длинней, чем у волков и медведей.</p>' +
    '<div class="l10-pics r4-pics">' +
    '<figure><img src="assets/homework/r1/r7-romashka.png" alt="Загадка 3" loading="lazy"><figcaption class="l10-ans">ромашка</figcaption></figure>' +
    '<figure><img src="assets/homework/r1/r7-robot.png" alt="Загадка 1" loading="lazy"><figcaption class="l10-ans">робот</figcaption></figure>' +
    '<figure><img src="assets/homework/r1/r7-ryba.png" alt="Загадка 5" loading="lazy"><figcaption class="l10-ans">рыба</figcaption></figure>' +
    '<figure><img src="assets/homework/r1/r7-ruchka.png" alt="Загадка 2" loading="lazy"><figcaption class="l10-ans">ручка</figcaption></figure>' +
    '<figure><img src="assets/homework/r1/r7-rak.png" alt="Загадка 4" loading="lazy"><figcaption class="l10-ans">рак</figcaption></figure>' +
    '<figure><img src="assets/homework/r1/r7-rascheska.png" alt="Загадка 6" loading="lazy"><figcaption class="l10-ans">расчёска</figcaption></figure>' +
    '</div>'));
  window.ZVUKI_R['7'] = R7.join("");
  var R8 = [];
  R8.push(row(1, 'Артикуляционная гимнастика.',
    '<p>Выполняется перед зеркалом вместе со взрослым.</p>'));
  R8.push(row(2, '&laquo;Мотор&raquo; &mdash; произнеси длительно звук р. Нажимай и держи кнопку &mdash; машинка едет к кафе, а там её ждёт вкусняшка!',
    '<p class="l8-poem"><b>р-р-р-рррр...</b></p>' + CAR()));
  R8.push(row(3, 'Повтори, прочитай слоги.',
    '<div class="l8-abv"><div><b>а)</b><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(2,auto)"><div>ра-ро-ру<br>ры-ру-ра</div><div>ро-ра-ры<br>ру-ры-ро</div></div></div><div><b>б)</b><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(2,auto)"><div>ара<br>оро<br>уру<br>иры</div><div>ара-оро<br>уру-ара<br>оро-иры<br>иры-уру</div></div></div><div><b>в)</b><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(2,auto)"><div>ра-ара<br>ро-оро</div><div>ру-уру<br>ры-иры</div></div></div></div>'));
  R8.push(row(4, 'Выполни слоговые упражнения. Произнеси выделенные слоги громче и дольше (с ударением).',
    '<div class="l8-abv"><div><b>а)</b><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(4,auto)"><div><b>рá</b>ра...<br>ра<b>ра́</b>...<br>рара<b>ра́</b>...</div><div><b>рó</b>ро...<br>ро<b>ро́</b>...<br>роро<b>ро́</b>...</div><div><b>рá</b>ру...<br>ру<b>ру́</b>...<br>руру<b>ру́</b>...</div><div><b>рá</b>ры...<br>ры<b>ры́</b>...<br>рыры<b>ры́</b>...</div></div></div><div><b>б)</b><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(2,auto)"><div>ру<b>ру́</b>...<br>ра<b>ру́</b>...<br>папа<b>ру́</b>...</div><div>ру<b>ры́</b>...<br>ры<b>ры́</b>...<br>руру<b>ры́</b>...</div></div></div></div>'));
  R8.push(row(5, 'Повтори, прочитай слова.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-cols l8-cols--4"><div>гора<br>нора<br>дыра<br>баран<br>сарай<br>операция</div><div>перо<br>народ<br>пирог<br>сироп<br>сорока<br>ворона</div><div>оружие<br>Маруся<br>кенгуру<br>кукуруза<br>старуха<br>зарубка</div><div>нарыв<br>корыто<br>порыв<br>шары<br>дворы<br>топоры</div></div><p class="l8-sub"><b>б)</b></p><div class="l8-cols l8-cols--2"><div>фара<br>пещера<br>ураган<br>муравей<br>барабан<br>парашют</div><div>парус<br>поручение<br>карусель<br>подарок<br>паровоз<br>пёрышко</div></div>'));
  R8.push(row(6, '&laquo;Назови ласково&raquo;.',
    '<div class="l8-cols l8-cols--2"><div>корова &mdash; <b>коровка</b><br>коробка &mdash; ...<br>дорога &mdash; ...<br>пирамида &mdash; ...<br>подарок &mdash; ...<br>перо &mdash; ...</div><div>пирожок &mdash; <b>пирожочек</b><br>дырка &mdash; ...<br>норка &mdash; ...<br>корка &mdash; ...<br>творог &mdash; ...<br>сарафан &mdash; ...</div></div>'));
  R8.push(row(7, 'Изменяй предложения.',
    '<p>1) Я еду в гараж. Ты... Он... Она... Мы... Вы... Они...</p><p>2) Я учу уроки.</p><p>3) Я ем макароны.</p><p>4) Я собираю ракушки.</p><p>5) Я стираю рубашку.</p><p>6) Я работаю на огороде.</p>'));
  R8.push(row(8, 'Проговори, прочитай слова-родственники. Составь с каждым словом предложение.',
    '<div class="l8-cols l8-cols--3"><div>РУКa<br>РУЧка<br>РУЧонка<br>РУЧенька<br>РУЧища<br>РУЧной<br>по РУЧение<br>вы РУЧка<br>на РУЧники<br>РУКав<br>РУКавчик<br>РУКавица<br>РУКавичка</div><div>ГОРОД<br>ГОРОДок<br>ГОРОДище<br>ГОРОДской<br>ГОРОДничный<br>ГОРОЖанин<br>ГОРОЖанка<br>за ГОРОДный<br>за ГОРОДка<br>за ГОРАЖивать<br>на ГОРОДИть<br>О ГОРОД<br>О ГОРОДник</div><div>МОРОЗ<br>МОРОЗец<br>МОРОЗИще<br>МОРОЗИть<br>МОРОЗный<br>МОРОЗко<br>МОРОЗИльник<br>МОРОЖеное<br>за МОРОЗИть<br>за МОРОЗки<br>за МОРОЖенный<br>от МОРОЗИть<br>об МОРОЖение</div></div>'));
  R8.push(row(9, 'Повтори, прочитай предложения.',
    '<p>Ира собирает ракушки.</p><p>Рома едет на пароходе.</p><p>Корова подходит к воротам.</p><p>Ворона сидит в огороде.</p><p>Шуру ведут за ручку.</p><p>У старухи старое корыто.</p><p>Шофёры завели моторы.</p><p>У Юры на руке нарыв.</p><p>От мороза на окне разные узоры.</p><p>У мамы на руках румяный карапуз.</p><p>В нашем городе широкие дороги.</p><p>Маруся катается на карусели второй раз.</p>'));
  R8.push(row(10, 'Выучи чистоговорку.',
    '<p class="l8-poem">Ра-ра-ра, у мышки старая нора.<br>Ро-ро-ро, у норы лежит перо.<br>Ру-ру-ру, загораживает вход в нору.<br>Ры-ры-ры, никак не выйти из норы.</p>'));
  R8.push(row(11, 'Прочитай слова и предложения, вставляя пропущенную букву р.',
    '<p><b>а)</b> Нажимай на окошко &mdash; в нём выпрыгнет пропущенная буква.</p><div class="l8-cols l8-cols--4"><div>га<i class="zpop" data-c="1"><b>р</b></i>аж<br>гита<i class="zpop" data-c="1"><b>р</b></i>а<br>пи<i class="zpop" data-c="1"><b>р</b></i>амида<br>ка<i class="zpop" data-c="1"><b>р</b></i>андаш</div><div>ко<i class="zpop" data-c="1"><b>р</b></i>она<br>мо<i class="zpop" data-c="1"><b>р</b></i>оз<br>во<i class="zpop" data-c="1"><b>р</b></i>ота<br>ого<i class="zpop" data-c="1"><b>р</b></i>од</div><div>во<i class="zpop" data-c="1"><b>р</b></i>обей<br>опе<i class="zpop" data-c="1"><b>р</b></i>ация<br>мака<i class="zpop" data-c="1"><b>р</b></i>оны<br>миксту<i class="zpop" data-c="1"><b>р</b></i>а</div><div>ста<i class="zpop" data-c="1"><b>р</b></i>ый<br>се<i class="zpop" data-c="1"><b>р</b></i>ый<br>о<i class="zpop" data-c="1"><b>р</b></i>анжевый<br>до<i class="zpop" data-c="1"><b>р</b></i>огий</div></div><p class="l8-sub"><b>б)</b></p><p>И<i class="zpop" data-c="1"><b>р</b></i>а несёт <i class="zpop" data-c="1"><b>р</b></i>озу.</p><p>Ю<i class="zpop" data-c="1"><b>р</b></i>а учит у<i class="zpop" data-c="1"><b>р</b></i>оки.</p><p>Шу<i class="zpop" data-c="1"><b>р</b></i>а моет <i class="zpop" data-c="1"><b>р</b></i>аму.</p><p>Мама Ки<i class="zpop" data-c="1"><b>р</b></i>ы <i class="zpop" data-c="1"><b>р</b></i>аботает вече<i class="zpop" data-c="1"><b>р</b></i>ом.</p><p>Шофё<i class="zpop" data-c="1"><b>р</b></i>ы идут в га<i class="zpop" data-c="1"><b>р</b></i>аж.</p><p>В се<i class="zpop" data-c="1"><b>р</b></i>ой ко<i class="zpop" data-c="1"><b>р</b></i>обке лежат ста<i class="zpop" data-c="1"><b>р</b></i>ые ка<i class="zpop" data-c="1"><b>р</b></i>андаши.</p>' +
    '<button type="button" class="l8-btn" data-hint>Показать подсказку</button><p class="l8-wordline" hidden><b>Ответы:</b> гараж, гитара, пирамида, калоши; корова, мороз, ворота, огород; воробей, операция, макароны, микстура; старый, серый, оранжевый, дорогой. Ира несёт розу; Юра учит уроки; Шура моет маму; мама Киры работает вечером; шофёры идут в гараж; в серой коробке лежат старые калоши.</p>'));
  R8.push(row(12, 'Допиши пропущенный слог. Какое слово получилось?',
    '<div class="l8-cols l8-cols--3"><div>коро___<br>воро___<br>соро___<br>коры___</div><div>стару___<br>миксту___<br>кенгу___<br>бара___</div><div>макаро___<br>пирами___<br>кукуру___<br>сыроеж___</div></div>' +
    '<button type="button" class="l8-btn" data-hint>Показать подсказку</button><p class="l8-wordline" hidden><b>Ответы:</b> корова, ворона, сорока, корыто; старуха, микстура, кенгуру, барабан; макароны, пирамида, кукуруза, сыроежка.</p>'));
  R8.push(row(13, 'Выучи скороговорку.',
    '<p class="l8-poem">Барабанщик барабанит в барабан.</p>'));
  R8.push(row(14, 'Доскажи слово в рифму.',
    '<p class="l8-poem">Ра-ра-ра, на рукаве ...<br>Ра-ра-ра, на дубе толстая ...<br>Ро-ро-ро, воробьиное ...<br>Ру-ру-ру, быстро скачет ...<br>Ру-ру-ру, мама шопает ...<br>Ры-ры-ры, в лесу летают ...<br>Ры-ры-ры, на ниточках ...</p>' +
    '<p class="l8-wordline"><b>Слова:</b> дыра · кора · перо · кенгуру · дыру · комары · шары</p>'));
  R8.push(row(15, 'Выучи стихотворение.',
    '<p class="l8-poem"><b>Горошина</b><br>Горошина, горошина,<br>Какая ты хорошая.<br>Какая ты хорошая,<br>Зелёная горошина.</p>'));
  R8.push('<li class="l8-task" data-l8="16"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">16</span><p class="l8-task__name">Назови картинки. Найди лишнюю картинку. Почему она не подходит к остальным? Найди домашних и диких животных. Нажми на картинку, чтобы проверить себя.</p></div><div class="l8-speech" style="display:block">' +
    '<div class="l10-pics l16-pics">' +
    '<figure><img src="assets/homework/r1/r8-baran.png?v=1" alt="" loading="lazy"><figcaption class="l16-lbl">баран</figcaption><figcaption class="l10-ans">Баран &mdash; домашнее животное.</figcaption></figure>' +
    '<figure><img src="assets/homework/r1/r8-korova.png?v=1" alt="" loading="lazy"><figcaption class="l16-lbl">корова</figcaption><figcaption class="l10-ans">Корова &mdash; домашнее животное.</figcaption></figure>' +
    '<figure><img src="assets/homework/r1/r8-zhiraf.png?v=1" alt="" loading="lazy"><figcaption class="l16-lbl">жираф</figcaption><figcaption class="l10-ans">Жираф &mdash; дикое животное, живёт в Африке.</figcaption></figure>' +
    '<figure><img src="assets/homework/r1/r8-kenguru.png?v=1" alt="" loading="lazy"><figcaption class="l16-lbl">кенгуру</figcaption><figcaption class="l10-ans">Кенгуру &mdash; дикое животное, живёт в Австралии.</figcaption></figure>' +
    '<figure><img src="assets/homework/r1/r8-muravey.png?v=1" alt="" loading="lazy"><figcaption class="l16-lbl">муравей</figcaption><figcaption class="l10-ans">Муравей &mdash; лишняя картинка: это насекомое, а все остальные &mdash; животные.</figcaption></figure>' +
    '</div><p class="l8-wordline"><b>Скажи сам:</b> кто из животных домашний, а кто дикий? Почему муравей лишний?</p></div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>');
  window.ZVUKI_R['8'] = R8.join("");
  var R9 = [];
  R9.push(row(1, 'Артикуляционная гимнастика.',
    '<p>Выполняется перед зеркалом вместе со взрослым.</p>'));
  R9.push(row(2, '&laquo;Тигр и тигрёнок&raquo; &mdash; нажимай и держи кнопку: тигр рычит долго &laquo;р-р-р&raquo;. Переключай: большой тигр рычит низким голосом, тигрёнок &mdash; высоким. Сделай 4 рыка!',
    '<p class="l8-poem"><b>р-р-р-рррр...</b></p>' + TIGR()));
  R9.push(row(3, 'Повтори, прочитай слоги.',
    '<div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(3,auto)"><div>ар<br>ор<br>ур<br>ир</div><div>ар-ор<br>ор-ур<br>ур-ир<br>ир-ар</div><div>ар-ур-ир<br>ор-ир-ур<br>ур-ар-ор<br>ир-ор-ар</div></div>'));
  R9.push(row(4, 'Повтори, прочитай слова. Поиграй в игру &laquo;Исправь взрослого&raquo;.',
    '<div class="l8-grid" style="grid-template-columns:repeat(5,auto)"><div><b>ар</b><br>пар<br>удар<br>загар<br>комар<br>повар<br>пожар</div><div><b>ор</b><br>хор<br>бор<br>забор<br>мотор<br>топор<br>спор</div><div><b>ир, ур</b><br>мир<br>жир<br>сыр<br>кефир<br>зефир<br>шнур</div><div><b>ёр</b><br>ковёр<br>актёр<br>костёр<br>боксёр<br>шофёр<br>монтёр</div><div><b>ер</b><br>веер<br>пионер<br>катер<br>ветер<br>вечер<br>свитер</div></div>'));
  R9.push(row(5, 'Изменяй предложения.',
    '<p>1) Я несу топор. Ты... Он... Она... Мы... Вы... Они...</p><p>2) Я пью кефир.</p><p>3) Я ем помидор.</p><p>4) Я тяну шнур.</p><p>5) Я жду катер.</p><p>6) Я найду мухомор.</p>'));
  R9.push(row(6, 'Доскажи слово со звуком р в рифму. Повтори чистоговорки.',
    '<p>Ар-ар-ар, из чайника идёт ...<br>Ар-ар-ар, Вову укусил ...<br>Ар-ар-ар, в доме начался ...<br>Ор-ор-ор, в зале выступает ...<br>Ор-ор-ор, на даче высокий ...<br>Ор-ор-ор, у машины завели ...<br>Ур-ур-ур, за телефоном тянется ...<br>Ир-ир-ир, Таня пьёт...<br>Ыр-ыр-ыр, мама покупает...<br>Ёр-ёр-ёр, дети потешат...<br>Ёр-ёр-ёр, папа чистит ...<br>Ёр-ёр-ёр, машины водит...</p>' +
    '<p class="l8-poem"><b>Слова:</b> <span class="p">пар</span>, <span class="p">комар</span>, <span class="p">пожар</span>, <span class="p">хор</span>, <span class="p">забор</span>, <span class="p">мотор</span>, <span class="p">шнур</span>, <span class="p">кефир</span>, <span class="p">сыр</span>, <span class="p">костёр</span>, <span class="p">ковёр</span>, <span class="p">шофёр</span>.</p>'));
  R9.push(row(7, 'Повтори, прочитай предложения. Поиграй в игру &laquo;Исправь взрослого&raquo;.',
    '<p>Егор ест зефир.</p><p>Дровосеку нужен топор.</p><p>Шофёр заводит мотор.</p><p>Ветер усиливает пожар.</p><p>Повар моет помидор.</p><p>Самовар пускает пар.</p><p>Комар съедет на забор.</p><p>Завтра надо купить сыр и кефир.</p>'));
  R9.push(row(8, 'Выучи скороговорку.',
    '<p class="l8-poem">&mdash; Егор, Егор, покажи свой двор!<br>&mdash; А вот мой двор, зелёный забор.</p>'));
  R9.push(row(9, 'Прочитай слова наоборот. Какие слова получились? Напиши их. Пример: <i>рим</i> &mdash; мир.',
    '<div class="l8-cols l8-cols--2"><div>рыс &mdash; ____<br>раш &mdash; ____<br>риж &mdash; ____<br>рох &mdash; ____</div><div>равоп &mdash; ____<br>робаз &mdash; ____<br>рамок &mdash; ____<br>ропот &mdash; ____</div></div>' +
    '<p>рётсок &mdash; ____<br>ретивс &mdash; ____<br>рётфил &mdash; ____<br>рётхаш &mdash; ____</p>' +
    '<button type="button" class="l8-btn" data-hint>Показать подсказку</button><p class="l8-wordline" hidden><b>Ответы:</b> сыр &middot; шар &middot; жир &middot; хор &middot; повар &middot; забор &middot; комар &middot; топор &middot; костёр &middot; свитер &middot; лифтёр &middot; шахтёр.</p>'));
  R9.push(row(10, 'Проговори названия профессий. Расскажи или спроси о них.',
    '<p>Пример: Шофёр. &mdash; <i>Шофёр водит машину.</i><br>Монтёр. &mdash; <i>Кто такой монтёр?</i></p>' +
    '<div class="l8-cols l8-cols--2"><div>шофёр<br>шахтёр<br>лифтёр<br>актёр<br>комбайнёр<br>повар</div><div>гончар<br>кочегар<br>кондуктор<br>экзаменатор<br>композитор<br>инкассатор</div></div>' +
    '<p><b>Послушай предложения. Назови профессии (скажи, кто это).</b></p><p>Водит машину.<br>Работает в шахте, добывает уголь.<br>Играет в кино и в театре.<br>Ремонтирует лифт.<br>Работает на комбайне, убирает хлеб.<br>Работает в ресторане, готовит еду.<br>Лепит из глины горшки и вазы.<br>Работает в котельной.<br>Выдаёт билеты в трамвае и автобусе.<br>Экзаменует студентов на экзамене.<br>Пишет музыку.<br>Перевозит деньги.</p>' +
    '<button type="button" class="l8-btn" data-hint>Показать подсказку</button><p class="l8-wordline" hidden><b>Ответы:</b> шофёр &middot; шахтёр &middot; актёр &middot; лифтёр &middot; комбайнёр &middot; повар &middot; гончар &middot; кочегар &middot; кондуктор &middot; экзаменатор &middot; композитор &middot; инкассатор.</p>'));
  var TPR_ROWS = [
    ["комар", "повар", "повар", "комар", "забор"],
    ["пожар", "топор", "топор", "пожар", "сыр"],
    ["комар", "забор", "кефир", "зефир", "топор"],
    ["сыр", "рис", "рис", "сыр", "зефир"],
    ["зефир", "кефир", "комар", "рис", "забор"]
  ];
  var TPR_KEY = { "комар": "komar", "повар": "povar", "пожар": "pozhar", "забор": "zabor", "топор": "topor", "сыр": "syr", "кефир": "kefir", "зефир": "zefir", "рис": "ris" };
  var tprTotal = 0;
  for (var q9 = 0; q9 < TPR_ROWS.length; q9++) tprTotal += TPR_ROWS[q9].length;
  var tpr = '<div class="l8-pairs__hint"><b>&laquo;Тропинка звука [Р]&raquo;.</b> Нажми на самую первую карточку &mdash; это шаг 1. Дальше веди дорожку мышкой (влево-вправо) или стрелками на клавиатуре. Проходитесь по всем ' + tprTotal + ' карточкам и называйте слова громко, выделяя звук [р].</div>';
  tpr += '<div class="tp-grid">';
  for (var r9 = 0; r9 < TPR_ROWS.length; r9++) {
    for (var c9 = 0; c9 < TPR_ROWS[r9].length; c9++) {
      var w9 = TPR_ROWS[r9][c9];
      tpr += '<button type="button" class="tp-cell" data-word="' + w9 + '"><img src="assets/homework/r1/tp-' + TPR_KEY[w9] + '.png?v=2" alt="' + w9 + '" loading="lazy"><span class="tp-cap">' + w9 + '</span></button>';
    }
  }
  tpr += '</div>';
  tpr += '<p class="tp-count">Пройдено шагов: <b>0</b> из ' + tprTotal + '</p>';
  tpr += '<p class="tp-out" hidden>Молодец! Вся тропинка звука [Р] пройдена! Проговори слова ещё раз, выделяя [р].</p>';
  tpr += '<button type="button" class="l8-pairs__reset">Заново</button>';
  R9.push(row(11, 'Игра &laquo;Тропинка звука [Р]&raquo;. Нажимай на карточки и называй слова, выделяя звук [р].', tpr));
  window.ZVUKI_R['9'] = R9.join("");
  var R10 = [];
  R10.push(row(1, 'Артикуляционная гимнастика.',
    '<p>Выполняется перед зеркалом вместе со взрослым.</p>'));
  R10.push(row(2, '&laquo;Тигр и тигрёнок&raquo; &mdash; произноси длительно звук [р] сначала низким, затем высоким голосом.',
    '<p class="l8-poem"><b>р-р-р-рррр...</b></p>' + TIGR()));
  R10.push(row(3, 'Повтори, прочитай слоги.',
    '<div class="l8-grid l8-grid--chain" style="grid-template-columns:auto"><div>ар-ур-ир<br>ор-ир-ур<br>ур-ар-ор<br>ир-ор-ар</div></div>'));
  function syl8(rows4) {
    var s = '<div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(8,auto)">';
    for (var i = 0; i < rows4.length; i++) s += '<div>' + rows4[i].split(" ").join('<br>') + '</div>';
    return s + '</div>';
  }
  R10.push(row(4, 'Повтори слоги, прочитай их по столбикам и по строчкам.',
    '<p class="l8-sub"><b>а)</b></p>' +
    syl8(["арпа орпо урпу ирпы", "арба орбо урбу ирбы", "арфа орфо урфу ирфы", "арва орво урву ирвы", "арта орто урту ирты", "арда ордо урду ирды", "арка орко урку ирки", "арга орго ургу ирги"]) +
    syl8(["арма ормо урму ирмы", "арна орно урну ирны", "арса орсо урсу ирсы", "арза орзо урзу ирзы", "арца орцо урцу ирцы", "арша оршо уршу ирши", "арща орщо урщу ирщи", "арча орчо урчу ирчи"]) +
    '<p class="l8-sub"><b>б)</b></p>' +
    syl8(["рпа рпо рпу рпы", "рба рбо рбу рбы", "рфа рфо рфу рфы", "рва рво рву рвы", "рта рто рту рты", "рда рдо рду рды", "рка рко рку рки", "рга рго ргу рги"]) +
    syl8(["рма рмо рму рмы", "рна рно рну рны", "рса рсо рсу рсы", "рза рзо рзу рзы", "рца рцо рцу рцы", "рша ршо ршу рши", "рща рщо рщу рщи", "рча рчо рчу рчи"])));
  function chain2(rows) {
    var s = '<div class="l8-abv">';
    for (var i = 0; i < rows.length; i++) s += '<div class="l8-grid l8-grid--chain" style="grid-template-columns:auto"><div>' + rows[i].join('<br>') + '</div></div>';
    return s + '</div>';
  }
  R10.push(row(5, 'Повтори, прочитай слоги.',
    chain2(["арп-ирп-орп орп-урп-арп".split(" "), "арс-урс-ирс урс-арс-орс".split(" "), "арф-орф-урф ирф-урф-орф".split(" "), "арм-ирм-урм урм-арм-орм".split(" "), "арт-урт-орт урт-арт-урт".split(" "), "арн-орн-ирн урн-арн-орн".split(" "), "арк-орк-ирк ирк-урк-урк".split(" "), "арш-урш-орш ирш-урш-арш".split(" ")])));
  R10.push(row(6, 'Повтори, прочитай слова. Поиграй в игру &laquo;Исправь взрослого&raquo;.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-cols l8-cols--3"><div>арбуз<br>арфа<br>марка<br>артист<br>парта<br>карта<br>картина<br>карман<br>фартук</div><div>форма<br>горка<br>норка<br>корка<br>орден<br>норма<br>корзина<br>георгин<br>тормоз</div><div>Мурка<br>шкурка<br>пурга<br>куртка<br>ферма<br>верба<br>зерно<br>черта<br>дырка</div></div>' +
    '<p class="l8-sub"><b>б)</b></p><div class="l8-cols l8-cols--3"><div>март<br>карп<br>зоопарк<br>марш</div><div>торт<br>корм<br>морж<br>шторм</div><div>корт<br>сорт<br>порт<br>насморк</div></div>'));
  R10.push(row(7, 'Повтори, прочитай предложения. Поиграй в игру &laquo;Исправь взрослого&raquo;.',
    '<p>В кармане дырка.</p><p>В корзине огурцы.</p><p>Шофёр тормозит.</p><p>У Мурки мягкая шёрстка.</p><p>У мышки в норке корка.</p><p>В зоопарке живет морж.</p><p>Дует северный ветер.</p><p>В августе идёт уборка зерна.</p><p>Сержанту дали орден.</p><p>Картошка кипит в горшочке.</p><p>У старшей сестры насморк.</p><p>Барбос любит мясные консервы.</p><p>В кармане куртки лежат перчатки.</p><p>Для борща нужны свёкла, морковь, капуста и картошка.</p>'));
  R10.push(row(8, 'Изменяй предложения.',
    '<p>1) Я покупаю торт. Ты... Он... Она... Мы... Вы... Они...</p><p>2) Я чищу картошку.</p><p>3) Я вешаю картину.</p><p>4) Я несу арбуз.</p><p>5) Я топаю по паркету.</p><p>6) Я вырву сорняк.</p><p>7) Я первым сяду за парту.</p><p>8) Я держу корзину с огурцами.</p>'));
  R10.push(row(9, 'Замени третий звук в слове на звук [р]. Какое новое слово получилось?',
    '<div class="l8-cols l8-cols--2"><div>кошка &mdash; корка<br>гонка &mdash; ____<br>ночка &mdash; ____<br>маска &mdash; ____<br>каста &mdash; ____</div><div>палка &mdash; парта<br>почка &mdash; ____<br>дымка &mdash; ____<br>паста &mdash; ____<br>метка &mdash; ____</div></div>' +
    '<button type="button" class="l8-btn" data-hint>Показать подсказку</button><p class="l8-wordline" hidden><b>Ответы:</b> горка &middot; норка &middot; марка &middot; карта &middot; порка &middot; дырка &middot; парка &middot; мерка.</p>'));
  R10.push(row(10, 'Выучи стихотворение.',
    '<p class="l8-poem"><b>Мухомор</b><br>В яркой куртке мухомор<br>Гордо сел на косогор.<br>Нам не нужен мухомор,<br>Не пойдём на косогор.</p>'));
  R10.push(row(11, 'Продолжи предложение по образцу. Пример: Нина отдаст торт, а Витя возьмёт торт.',
    '<p>Дима поднимается на горку, а Егор ...</p><p>Катя входит в зоопарк, а Женя ...</p><p>Мама моет паркет, а щенок ...</p><p>Папа вешает картину, а дедушка ...</p><p>Бабушка снимает фартук, а мама ...</p><p>Мышка залезает в норку, а мышонок ...</p><p>Таня сажает картошку, а Артём ...</p><p>Аня садится за парту, а Егор ...</p>' +
    '<p class="l8-poem"><i>Слова: спускается, выходит, пачкает, снимает, надевает, вылезает, выкапывает, встаёт.</i></p>'));
  R10.push(row(12, 'Придумай предложения с данными словами. Пример: новая куртка. &mdash; Маше купили новую куртку.',
    '<div class="l8-cols l8-cols--2"><div>рваный карман<br>морской порт<br>сердитый барсук</div><div>бархатная куртка<br>твёрдый картон<br>чёрный портфель</div></div>'));
  R10.push(row(13, 'Прочитай слова-родственники. Придумай с каждым словом предложение.',
    '<div class="l8-cols l8-cols--3"><div><b>ВАР</b><br><b>ВАР</b>ка<br>по<b>ВАР</b><br>от<b>ВАР</b><br>от<b>ВАР</b>ной<br>на<b>ВАР</b><br>за<b>ВАР</b>ка<br>за<b>ВАР</b>ной</div><div><b>ГОРД</b>ый<br><b>ГОРД</b>ость<br><b>ГОРД</b>еливый<br><b>ГОРД</b>иться<br>за<b>ГОРД</b>иться<br><b>ГОРД</b>ыня<br><b>ГОРД</b>ец<br><b>ГОРД</b>ячка</div><div><b>ВЕР</b>а<br><b>ВЕР</b>но<br>на<b>ВЕР</b>но<br>на<b>ВЕР</b>няка<br><b>ВЕР</b>ный<br><b>ВЕР</b>ность<br>не<b>ВЕР</b>но<br>за<b>ВЕ</b>рить</div></div>'));
  R10.push(row(14, 'Назови картинки. Подбери пары картинок из разных столбиков, подходящие друг другу. Составь с ними предложения. Пример: карман и куртка. &mdash; <i>На куртке есть карманы.</i>',
    '<div class="l10-pics show-ans">' +
    '<figure><img src="assets/homework/r1/t10-kur.png?v=1" alt="Куртка" loading="lazy"><figcaption class="l10-ans">куртка</figcaption></figure>' +
    '<figure><img src="assets/homework/r1/t10-georg.png?v=2" alt="Георгины" loading="lazy"><figcaption class="l10-ans">георгины</figcaption></figure>' +
    '<figure><img src="assets/homework/r1/t10-korz.png?v=1" alt="Корзина" loading="lazy"><figcaption class="l10-ans">корзина</figcaption></figure>' +
    '<figure><img src="assets/homework/r1/t10-torka.png?v=1" alt="Тёрка" loading="lazy"><figcaption class="l10-ans">тёрка</figcaption></figure>' +
    '<figure><img src="assets/homework/r1/t10-kart.png?v=1" alt="Картина" loading="lazy"><figcaption class="l10-ans">картина</figcaption></figure>' +
    '<figure><img src="assets/homework/r1/t10-karm.png?v=2" alt="Карман" loading="lazy"><figcaption class="l10-ans">карман</figcaption></figure>' +
    '<figure><img src="assets/homework/r1/t10-mork.png?v=1" alt="Морковка" loading="lazy"><figcaption class="l10-ans">морковка</figcaption></figure>' +
    '<figure><img src="assets/homework/r1/t10-ogur.png?v=1" alt="Огурцы" loading="lazy"><figcaption class="l10-ans">огурцы</figcaption></figure>' +
    '</div>'));
  window.ZVUKI_R['10'] = R10.join("");
  var R11 = [];
  R11.push(row(1, 'Артикуляционная гимнастика.',
    '<p>Выполняется перед зеркалом вместе со взрослым.</p>'));
  function sylR(rows4, n) {
    var s = '<div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(' + n + ',auto)">';
    for (var i = 0; i < rows4.length; i++) s += '<div>' + rows4[i].join('<br>') + '</div>';
    return s + '</div>';
  }
  var K11 = ['п', 'б', 'к', 'г', 'ф', 'в', 'с', 'з', 'м', 'н'];
  var A11 = [], B11 = [];
  for (var q11 = 0; q11 < K11.length; q11++) {
    var k11 = K11[q11];
    A11.push(['ра-ар' + k11 + 'а', 'ро-ор' + k11 + 'о', 'ру-ур' + k11 + 'у', 'ры-ир' + k11 + 'ы']);
    B11.push(['р' + k11 + 'а-ра', 'р' + k11 + 'о-ро', 'р' + k11 + 'у-ру', 'р' + k11 + 'ы-ры']);
  }
  R11.push(row(2, 'Повтори слоги.',
    '<p class="l8-sub"><b>а)</b></p>' + sylR([['ра-ро-ру', 'ры-ру-ра', 'ро-ры-ра'], ['ор-ур-ир', 'ур-ир-ар', 'ар-ор-ур']], 2) +
    '<p class="l8-sub"><b>б)</b></p>' + sylR(A11.slice(0, 5), 5) + sylR(A11.slice(5), 5) +
    '<p class="l8-sub"><b>в)</b></p>' + sylR(B11.slice(0, 5), 5) + sylR(B11.slice(5), 5) +
    '<p class="l8-wordline">Заменив звук <b>п (б)</b> на звуки <b>к, г, ф, в, с, з, м, н</b>, проговори новые слоговые упражнения.</p>'));
  R11.push(row(3, 'Послушай слова, повтори только те, в которых есть звук р. Нажимай на слова со звуком [р] &mdash; они загорятся зелёным.',
    '<div class="l8-chips"><span class="l8-wordtag">а)</span><span class="l8-chip" data-c="0">нога</span><span class="l8-chip" data-c="1">роза</span><span class="l8-chip" data-c="1">рука</span><span class="l8-chip" data-c="1">пирог</span><span class="l8-chip" data-c="0">коса</span></div>' +
    '<div class="l8-chips"><span class="l8-wordtag">б)</span><span class="l8-chip" data-c="1">баран</span><span class="l8-chip" data-c="0">вагон</span><span class="l8-chip" data-c="1">пирог</span><span class="l8-chip" data-c="0">батон</span></div>' +
    '<div class="l8-chips"><span class="l8-wordtag">в)</span><span class="l8-chip" data-c="1">нора</span><span class="l8-chip" data-c="1">гора</span><span class="l8-chip" data-c="0">вата</span><span class="l8-chip" data-c="0">вода</span></div>' +
    '<div class="l8-chips"><span class="l8-wordtag">г)</span><span class="l8-chip" data-c="0">сок</span><span class="l8-chip" data-c="1">сыр</span><span class="l8-chip" data-c="0">шум</span><span class="l8-chip" data-c="1">пар</span></div>' +
    '<div class="l8-chips"><span class="l8-wordtag">д)</span><span class="l8-chip" data-c="0">носок</span><span class="l8-chip" data-c="0">палец</span><span class="l8-chip" data-c="1">забор</span><span class="l8-chip" data-c="1">топор</span></div>' +
    '<div class="l8-chips"><span class="l8-wordtag">е)</span><span class="l8-chip" data-c="1">карта</span><span class="l8-chip" data-c="0">майка</span><span class="l8-chip" data-c="1">дырка</span><span class="l8-chip" data-c="1">норка</span></div>' +
    '<button type="button" class="l8-btn" data-hint>Показать подсказку</button><p class="l8-wordline" hidden><b>Ответы:</b> роза, рука, пирог &middot; баран, пирог &middot; нора, гора &middot; сыр, пар &middot; забор, топор &middot; карта, дырка, норка.</p>'));
  R11.push(row(4, 'Повтори, прочитай цепочки слов. Назови эти предметы одним-двумя словами (скажи, что это такое). Пример: карась, карп, ёрш. &mdash; <i>Это рыбы.</i> Нажимай на окошко &mdash; в нём выпрыгнет ответ.',
    '<p>сыр, кефир, творог <i class="zpop" data-c="1"><b>молочные продукты</b></i><br>воробей, ворона, сорока <i class="zpop" data-c="1"><b>дикие птицы</b></i><br>пирамидка, шар, квадрат <i class="zpop" data-c="1"><b>игрушки</b></i><br>барабан, арфа, гитара <i class="zpop" data-c="1"><b>музыкальные инструменты</b></i><br>муравей, таракан, комар <i class="zpop" data-c="1"><b>насекомые</b></i></p>' +
    '<p>помидор, морковь, картошка, кукуруза <i class="zpop" data-c="1"><b>овощи</b></i><br>носорог, жираф, кенгуру, мартышка <i class="zpop" data-c="1"><b>дикие животные</b></i><br>баранка, пирог, макароны, пирожок <i class="zpop" data-c="1"><b>изделия из муки</b></i><br>рукавицы, перчатки, куртка, рубашка <i class="zpop" data-c="1"><b>одежда</b></i><br>портфель, ручка, карандаш, парта, ранец <i class="zpop" data-c="1"><b>школьные принадлежности</b></i></p>'));
  R11.push(row(5, 'Ответь на вопрос: что где находится? Составь предложения с данными словами. Пример: Где находится парк? &mdash; <i>Парк находится возле озера.</i> Нажимай на предлог &mdash; правильный загорится зелёным.',
    '<div class="l8-chips">Карусель находится <span class="l8-chip" data-c="0">возле</span><span class="l8-chip" data-c="1">в</span><span class="l8-chip" data-c="0">у</span><span class="l8-chip" data-c="0">за</span><span class="l8-chip" data-c="0">на</span> парке.</div>' +
    '<div class="l8-chips">Театр находится <span class="l8-chip" data-c="0">в</span><span class="l8-chip" data-c="1">на</span><span class="l8-chip" data-c="0">возле</span><span class="l8-chip" data-c="0">у</span><span class="l8-chip" data-c="0">за</span> дороге.</div>' +
    '<div class="l8-chips">Роща находится <span class="l8-chip" data-c="0">в</span><span class="l8-chip" data-c="0">на</span><span class="l8-chip" data-c="1">за</span><span class="l8-chip" data-c="0">у</span><span class="l8-chip" data-c="0">возле</span> озером.</div>' +
    '<div class="l8-chips">Цирк находится <span class="l8-chip" data-c="0">в</span><span class="l8-chip" data-c="1">на</span><span class="l8-chip" data-c="0">у</span><span class="l8-chip" data-c="0">за</span><span class="l8-chip" data-c="0">возле</span> равнине.</div>' +
    '<div class="l8-chips">Рынок находится <span class="l8-chip" data-c="0">в</span><span class="l8-chip" data-c="0">на</span><span class="l8-chip" data-c="0">за</span><span class="l8-chip" data-c="1">у</span><span class="l8-chip" data-c="0">под</span> порта.</div>' +
    '<button type="button" class="l8-btn" data-hint>Показать подсказку</button><p class="l8-wordline" hidden><b>Образцы:</b> Карусель находится в парке. &middot; Театр находится на дороге. &middot; Роща находится за озером. &middot; Цирк находится на равнине. &middot; Рынок находится у порта.</p>'));
  R11.push(row(6, 'Повтори, прочитай предложения.',
    '<p>Артём стоит у парты.</p><p>Арбузы растут на огороде.</p><p>Вера живёт на Арбате.</p><p>Ира нарвала ромашек.</p><p>Фёдор надевает куртку и перчатки.</p><p>В порту много кораблей и катеров.</p><p>У Шуры на фартуке карман.</p><p>Кира отвечает урок за партой.</p><p>Осенью идёт уборка урожая.</p><p>Барбос рычит на Мурку.</p><p>Дежурный раздаёт тетради.</p><p>Верба распускается рано весной.</p><p>Рая вертит ручку мясорубки.</p><p>На вершине горы стоит горный баран.</p><p>В руках у дяди Егора рубанок и топор.</p><p>Зимой Рома катается в парке с горки.</p>'));
  R11.push(row(7, 'Ответь на вопрос: кого вы вчера кормили в зоопарке? Нажимай на тех, кого кормят в зоопарке, и скажи правильно &mdash; кормили (кого?)',
    '<div class="l8-pics zoo-pics">' +
    '<figure data-c="1"><img src="assets/homework/r1/r8-zhiraf.png?v=1" alt="жираф" loading="lazy"><figcaption class="l16-lbl">жираф</figcaption></figure>' +
    '<figure data-c="1"><img src="assets/homework/r1/r8-korova.png?v=1" alt="корова" loading="lazy"><figcaption class="l16-lbl">корова</figcaption></figure>' +
    '<figure data-c="1"><img src="assets/homework/r1/t11-vorobey.png?v=1" alt="воробей" loading="lazy"><figcaption class="l16-lbl">воробей</figcaption></figure>' +
    '<figure data-c="1"><img src="assets/homework/r1/t11-morzh.png?v=1" alt="морж" loading="lazy"><figcaption class="l16-lbl">морж</figcaption></figure>' +
    '<figure data-c="1"><img src="assets/homework/r1/r8-baran.png?v=1" alt="баран" loading="lazy"><figcaption class="l16-lbl">баран</figcaption></figure>' +
    '<figure data-c="0"><img src="assets/homework/r1/t11-komar.png?v=1" alt="комар" loading="lazy"><figcaption class="l16-lbl">комар</figcaption></figure>' +
    '<figure data-c="1"><img src="assets/homework/r1/r8-kenguru.png?v=1" alt="кенгуру" loading="lazy"><figcaption class="l16-lbl">кенгуру</figcaption></figure>' +
    '<figure data-c="0"><img src="assets/homework/r1/t11-tarakan.png?v=1" alt="таракан" loading="lazy"><figcaption class="l16-lbl">таракан</figcaption></figure>' +
    '<figure data-c="1"><img src="assets/homework/l11/t11-ryis.png?v=1" alt="рысь" loading="lazy"><figcaption class="l16-lbl">рысь</figcaption></figure>' +
    '</div>' +
    '<button type="button" class="l8-btn" data-hint>Показать подсказку</button><p class="l8-wordline" hidden><b>Ответы:</b> жирафа &middot; корову &middot; воробья &middot; моржа &middot; барана &middot; кенгуру &middot; рысь. Комара и таракана в зоопарке не кормят.</p>'));
  R11.push(row(8, 'Изменяй предложения.',
    '<p>1) Я работаю поваром. Ты... Он... Она... Мы... Вы... Они...</p><p>2) Я рву ромашки.</p><p>3) Я разведу костёр.</p><p>4) Я каркаю, как ворона.</p><p>5) Я собираюсь в цирк.</p><p>6) Я порву старый билет.</p><p>7) Я разведу руки в стороны.</p><p>8) Я вырываю сорняки на огороде.</p><p>9) Я рано разбужу Артёма.</p><p>10) Я разведу костёр у ручья.</p>'));
  R11.push(row(9, 'Продолжи предложение по образцу. Пример: Катя встаёт поздно, а Рома <i>рано</i>.',
    '<p>У Тани белый кот, а у Раи&hellip;</p><p>Петя ходит больной, а Егор&hellip;</p><p>У Коли куртка новая, а у Ромы&hellip;</p><p>Валя пишет криво, а Федя&hellip;</p><p>Черепаха ползает медленно, а таракан&hellip;</p><p>У Зои коса длинная, а у Шуры&hellip;</p><p>У Вовы оценки плохие, а у Юры&hellip;</p><p>Заяц зимой белый, а летом&hellip;</p><p>Белка зимой серая, а летом&hellip;</p><p>В деревне дороги узкие, а в большом городе&hellip;</p><p>У кошки лапы мягкие, а у лошади копыта&hellip;</p><p>У Нади сестра младшая, а у Фёдора&hellip;</p>' +
    '<p class="l8-poem"><i>Слова: чёрный, здоровый, старая, ровно, быстро, короткая, хорошие, серый, рыжая, широкие, твёрдые, старшая.</i></p>'));
  R11.push(row(10, 'Выучи стихотворение.',
    '<p class="l8-poem"><b>Обжоры</b><br>В огороде тёти Доры<br>Собираем помидоры.<br>Вдруг мы видим: две овцы<br>Пожирают огурцы.</p><p class="l8-wordline">С. Жихарева</p>'));
  R11.push(row(11, 'Доскажи слова в рифму. Прочитай снова все стихотворения. Нажимай на окошко &mdash; в нём выпрыгнет слово в рифму.',
    '<p class="l8-poem">Шура утром ест зефир,<br>А под вечер пьёт &hellip; <i class="zpop" data-c="1"><b>кефир</b></i></p>' +
    '<p class="l8-poem">Вор унёс у нас топор,<br>Дров не рубим мы с тех &hellip; <i class="zpop" data-c="1"><b>пор</b></i></p>' +
    '<p class="l8-poem">Сыр, кургу, сухую корку &mdash;<br>Все это тащит мышка в &hellip; <i class="zpop" data-c="1"><b>норку</b></i></p>' +
    '<p class="l8-poem">Защищает Кира друга &mdash;<br>Настоящая &hellip; <i class="zpop" data-c="1"><b>подруга</b></i></p>' +
    '<p class="l8-poem">Возле крупных голубей<br>Скачет серый &hellip; <i class="zpop" data-c="1"><b>воробей</b></i></p>' +
    '<p class="l8-poem">Светит солнышко с утра,<br>В детский сад идти &hellip; <i class="zpop" data-c="1"><b>пора</b></i></p>' +
    '<p class="l8-poem">Солнце светит очень ярко.<br>Бегемоту стало &hellip; <i class="zpop" data-c="1"><b>жарко</b></i></p>' +
    '<p class="l8-wordline"><b>Слова:</b> кефир &middot; пор &middot; норку &middot; подруга &middot; воробей &middot; пора &middot; жарко.</p>'));
  R11.push(row(12, 'Назови картинки. Посмотри и скажи, где чей корм. Пример: Вот трава. Это корм для коровы.',
    '<p class="l8-pairs__hint"><b>Кто что ест?</b> Нажми карточку животного в левом столбике, а затем его корм в правом. Получившуюся пару проговори целиком, выделяя звук [р].</p>' +
    '<div class="l8-pairs" data-done="Молодец! Все пары собраны. Скажи ещё раз: трава &mdash; корм для коровы, мясо &mdash; для рыси, рыба &mdash; для моржа, зёрнышки &mdash; для воробья.">' +
    '<div class="l8-pairs__col" data-col="A">' +
    '<button type="button" class="pair" data-pair="trava" data-word="корова"><img src="assets/homework/r1/r8-korova.png?v=1" alt="корова" loading="lazy"><span class="pair__cap">корова</span></button>' +
    '<button type="button" class="pair" data-pair="myaso" data-word="рысь"><img src="assets/homework/l11/t11-ryis.png?v=1" alt="рысь" loading="lazy"><span class="pair__cap">рысь</span></button>' +
    '<button type="button" class="pair" data-pair="ryba" data-word="морж"><img src="assets/homework/r1/t11-morzh.png?v=1" alt="морж" loading="lazy"><span class="pair__cap">морж</span></button>' +
    '<button type="button" class="pair" data-pair="zyorna" data-word="воробей"><img src="assets/homework/r1/t11-vorobey.png?v=1" alt="воробей" loading="lazy"><span class="pair__cap">воробей</span></button>' +
    '</div>' +
    '<div class="l8-pairs__col" data-col="B">' +
    '<button type="button" class="pair" data-pair="zyorna" data-word="зёрнышки" data-say="Во<span class=&quot;zs&quot;>р</span>обей клюёт зё<span class=&quot;zs&quot;>р</span>нышки."><img src="assets/homework/r1/t11-zyorna.png?v=1" alt="зёрнышки" loading="lazy"><span class="pair__cap">зёрнышки</span></button>' +
    '<button type="button" class="pair" data-pair="trava" data-word="трава" data-say="Ко<span class=&quot;zs&quot;>р</span>ова любит свежую т<span class=&quot;zs&quot;>р</span>аву."><img src="assets/homework/r1/t11-trava.png?v=1" alt="трава" loading="lazy"><span class="pair__cap">трава</span></button>' +
    '<button type="button" class="pair" data-pair="ryba" data-word="рыба" data-say="Мо<span class=&quot;zs&quot;>р</span>ж ест <span class=&quot;zs&quot;>р</span>ыбу."><img src="assets/homework/r1/t11-ryba.png?v=1" alt="рыба" loading="lazy"><span class="pair__cap">рыба</span></button>' +
    '<button type="button" class="pair" data-pair="myaso" data-word="мясо" data-say="Рысь ест мясо &mdash; это её корм."><img src="assets/homework/r1/t11-myaso.png?v=1" alt="мясо" loading="lazy"><span class="pair__cap">мясо</span></button>' +
    '</div></div>' +
    '<ol class="l8-pairs__out"></ol>' +
    '<button type="button" class="l8-pairs__reset">Заново</button>'));
  window.ZVUKI_R['11'] = R11.join("");
  var R12 = [];
  R12.push(row(1, 'Артикуляционная гимнастика.',
    '<p>Выполняется перед зеркалом вместе со взрослым.</p>'));
  R12.push(row(2, 'Повтори, прочитай слоги.',
    '<p class="l8-sub"><b>а)</b></p>' +
    sylR([['пра', 'про', 'пру', 'пры'], ['пра-про-пру', 'про-пру-пры', 'пру-пры-пра', 'пры-пра-про'], ['апр', 'опр', 'упр', 'ипр'], ['апр-опр-упр', 'опр-упр-ипр', 'упр-ипр-апр', 'ипр-апр-опр']], 4) +
    sylR([['бра', 'бро', 'бру', 'бры'], ['бра-бру-бры', 'бро-бры-бра', 'бру-бра-бро', 'бры-бро-бру'], ['абр', 'обр', 'убр', 'ибр'], ['абр-ибр-обр', 'обр-убр-абр', 'убр-обр-ибр', 'ибр-абр-убр']], 4) +
    '<p class="l8-sub"><b>б)</b></p>' +
    sylR([['кра', 'кро', 'кру', 'кры'], ['кра-кро-кру', 'кро-кру-кры', 'кру-кры-кра', 'кры-кра-кро'], ['акр', 'окр', 'укр', 'икр'], ['акр-окр-укр', 'окр-укр-икр', 'укр-икр-акр', 'икр-акр-окр']], 4) +
    sylR([['гра', 'гро', 'гру', 'гры'], ['гра-гры-гру', 'гро-гра-гры', 'гру-гро-гра', 'гры-гру-гро'], ['агр', 'огр', 'угр', 'игр'], ['агр-огр-игр', 'огр-угр-агр', 'угр-игр-огр', 'игр-агр-угр']], 4)));
  R12.push(row(3, 'Повтори, прочитай слова. Поиграй в игру &laquo;Исправь взрослого&raquo;.',
    '<div class="l8-cols" style="grid-template-columns:auto minmax(80px,150px) minmax(80px,150px) auto minmax(80px,150px) minmax(80px,150px)"><div><b>а)</b></div><div>правда<br>праздник<br>прачка<br>провод<br>продукт<br>простуда<br>простыня<br>пруд<br>пружина<br>прыжок</div><div>брат<br>брак<br>браслет<br>брошка<br>брови<br>бросать<br>брусника<br>брызги<br>брынза<br>брыкается</div><div><b>в)</b></div><div>кран<br>краска<br>крапива<br>кровь<br>крошка<br>круг<br>кружка<br>крупа<br>крыса<br>крыжовник</div><div>град<br>градусник<br>график<br>граната<br>гром<br>гроза<br>группа<br>груша<br>грузовик<br>грызун</div></div>' +
    '<div class="l8-cols" style="grid-template-columns:auto minmax(80px,150px) minmax(80px,150px) auto minmax(80px,150px) minmax(80px,150px)"><div><b>б)</b></div><div>направо<br>напротив<br>оправа<br>запрос<br>запруда<br>упругий</div><div>обрыв<br>собрание<br>кобра<br>образ<br>зебра<br>доброта</div><div><b>г)</b></div><div>икра<br>микроб<br>вокруг<br>сокровище<br>укрытие<br>мокрый</div><div>игра<br>фотография<br>угроза<br>сугроб<br>огрызок<br>фотограф</div></div>'));
  R12.push(row(4, 'Повтори, прочитай предложения.',
    '<p><b>а)</b> У брата простуда.</p><p>Зебра брыкается.</p><p>Продукты продают в магазине.</p><p>Продавец продаёт брынзу.</p><p>У брата завтра праздник.</p><p>Направо от пруда стоят кедры.</p><p>Бобры построили запруду.</p><p>Подруги собрали бруснику.</p><p>Мама провожает папу на собрание.</p><p>У прабабушки прочная оправа для очков.</p>' +
    '<p class="l8-sub"><b>б)</b> Крыса грызёт крупу.</p><p>Крысы &mdash; это грызуны.</p><p>Грузовик везёт груши.</p><p>Друзья нашли сокровище.</p><p>Мама покупает красную икру.</p><p>Идёт гроза, грохочет гром.</p><p>У друзей красивые кружки.</p><p>Скамейка покрашена красной краской.</p><p>Зимой вокруг дома много сугробов.</p><p>На фотографии крапива и крыжовник.</p><p>Друзья играют с подъёмным краном, они строят дом.'));
  function zr(w, a) { return w.replace(".", '<i class="zpop" data-c="1"><b>р</b></i>'); }
  function zrowR12(list) {
    var s = '<p>';
    for (var i = 0; i < list.length; i++) s += zr(list[i], "") + (i < list.length - 1 ? "&nbsp;&nbsp;&nbsp;" : "");
    return s + '</p>';
  }
  R12.push(row(5, '&laquo;Назови ласково&raquo;.',
    '<div class="l8-cols l8-cols--2"><div>брат &mdash; <b>братик</b><br>браслет &mdash; ...<br>пружина &mdash; ...<br>пруд &mdash; ...<br>прыжок &mdash; ...<br>простыня &mdash; ...</div><div>краска &mdash; <b>красочка</b><br>кружка &mdash; ...<br>графин &mdash; ...<br>груша &mdash; ...<br>грузовик &mdash; ...<br>игрушка &mdash; ...</div></div>'));
  R12.push(row(6, 'Прочитай слова, вставляя пропущенную букву р. Нажимай на окошко &mdash; в нём выпрыгнет буква.',
    '<p class="l8-sub"><b>а)</b></p>' +
    zrowR12(["п.уд", "б.ат", "п.осо", "б.аво"]) + zrowR12(["п.утик", "б.ошка", "п.огноз", "б.аслет"]) +
    zrowR12(["уп.угий", "доб.ый", "об.уч", "об.ыв"]) + zrowR12(["п.остой", "нап.отив", "п.авдивый", "нап.аво"]) +
    '<p class="l8-sub"><b>б)</b></p>' +
    zrowR12(["к.ай", "г.ач", "к.ан", "г.ом"]) + zrowR12(["г.охот", "к.апива", "г.амота", "г.аница"]) +
    zrowR12(["мок.ый", "ог.омный", "к.асивый", "г.устный"]) + zrowR12(["ок.ошка", "ук.ытие", "уг.оза", "наг.ада"]) +
    '<button type="button" class="l8-btn" data-hint>Показать подсказку</button><p class="l8-wordline" hidden><b>Ответы:</b> а) пруд, брат, просо, браво; прутик, брошка, прогноз, браслет; упругий, добрый, обруч, обрыв; простой, напротив, правдивый, направо. б) край, грач, кран, гром; грохот, крапива, грамота, граница; мокрый, огромный, красивый, грустный; крошка, укрытие, угроза, награда.</p>'));
  R12.push(row(7, 'Изменяй предложения.',
    '<p>1) Я продаю продукты. Ты... Он... Она... Мы... Вы... Они...</p><p>2) Я брошу пружинку.</p><p>3) Я грызу грушу.</p><p>4) Я накрою ведро крышкой.</p><p>5) Я боюсь грозы и грома.</p><p>6) Я играю на траве с игрушками.</p>'));
  R12.push(row(8, 'Проговори, прочитай слова-родственники. Составь предложение с каждым словом.',
    '<div class="l8-cols l8-cols--2"><div><b>ГРУЗ</b><br><b>ГРУЗ</b>ный<br><b>ГРУЗ</b>чик<br><b>ГРУЗ</b>чица<br><b>ГРУЗ</b>ило<br><b>ГРУЗ</b>овик<br><b>ГРУЗ</b>овичок<br><b>ГРУЗ</b>овой<br>на<b>ГРУЗ</b>ка<br>по<b>ГРУЗ</b>ка<br>вы<b>ГРУЗ</b>ка<br>за<b>ГРУЗ</b>ка<br>за<b>ГРУЖ</b>енный<br>на<b>ГРУЖ</b>енный</div><div><b>КРАС</b>ота<br><b>КРАС</b>отка<br><b>КРАС</b>авица<br><b>КРАС</b>авец<br><b>КРАС</b>ивый<br>по<b>КРАС</b>ка<br>о<b>КРАСКА</b><br><b>КРАС</b>ильщик<br><b>КРАС</b>ильщица<br>за<b>КРАШ</b>енный<br>у<b>КРАШ</b>ение<br>у<b>КРАШ</b>енный<br>на<b>КРАШ</b>енный<br>по<b>КРАШ</b>енный</div></div>'));
  R12.push(row(9, 'Прочитай предложения, вставляя пропущенный предлог. Нажимай на подходящий &mdash; он загорится зелёным.',
    '<div class="l8-chips">Вова убегает <span class="l8-chip" data-c="0">в</span><span class="l8-chip" data-c="0">у</span><span class="l8-chip" data-c="1">от</span><span class="l8-chip" data-c="0">на</span><span class="l8-chip" data-c="0">из</span> зебры.</div>' +
    '<div class="l8-chips">Маша идёт <span class="l8-chip" data-c="0">в</span><span class="l8-chip" data-c="0">у</span><span class="l8-chip" data-c="0">от</span><span class="l8-chip" data-c="1">на</span><span class="l8-chip" data-c="0">из</span> праздник.</div>' +
    '<div class="l8-chips">Витя прыгает <span class="l8-chip" data-c="1">над</span><span class="l8-chip" data-c="0">у</span><span class="l8-chip" data-c="0">от</span><span class="l8-chip" data-c="0">на</span><span class="l8-chip" data-c="0">из</span> сугробом.</div>' +
    '<div class="l8-chips">Галя лечится <span class="l8-chip" data-c="1">от</span><span class="l8-chip" data-c="0">в</span><span class="l8-chip" data-c="0">у</span><span class="l8-chip" data-c="0">на</span><span class="l8-chip" data-c="0">из</span> простуды.</div>' +
    '<div class="l8-chips">Много яда <span class="l8-chip" data-c="0">в</span><span class="l8-chip" data-c="1">у</span><span class="l8-chip" data-c="0">от</span><span class="l8-chip" data-c="0">на</span><span class="l8-chip" data-c="0">из</span> кобры.</div>' +
    '<div class="l8-chips">Дима любит сок <span class="l8-chip" data-c="0">в</span><span class="l8-chip" data-c="0">у</span><span class="l8-chip" data-c="0">от</span><span class="l8-chip" data-c="0">на</span><span class="l8-chip" data-c="1">из</span> груши.</div>' +
    '<div class="l8-chips">Женя бежит <span class="l8-chip" data-c="0">в</span><span class="l8-chip" data-c="0">у</span><span class="l8-chip" data-c="0">от</span><span class="l8-chip" data-c="1">за</span><span class="l8-chip" data-c="0">над</span> братом.</div>' +
    '<div class="l8-chips">Грачи летают <span class="l8-chip" data-c="1">над</span><span class="l8-chip" data-c="0">у</span><span class="l8-chip" data-c="0">от</span><span class="l8-chip" data-c="0">на</span><span class="l8-chip" data-c="0">из</span> крышей.</div>'));
  R12.push(row(10, 'Выучи скороговорки.',
    '<p class="l8-poem">Гроза грозна, грозит гроза.</p><p class="l8-poem">Тимошка Трошке крошит в окрошку крошки.</p>'));
  R12.push('<li class="l8-task" data-l8="11"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">11</span><p class="l8-task__name">Скажи, сколько животных нарисовано. Пример: два бобра. Кто здесь лишний, почему? Нажми на картинку, чтобы проверить себя.</p></div><div class="l8-speech" style="display:block">' +
    '<div class="l10-pics">' +
    '<figure><img src="assets/homework/r1/t12-krysy.png?v=1" alt="Крысы" loading="lazy"><figcaption class="l10-ans">четыре крысы</figcaption></figure>' +
    '<figure><img src="assets/homework/r1/t12-bobry.png?v=1" alt="Бобры" loading="lazy"><figcaption class="l10-ans">два бобра</figcaption></figure>' +
    '<figure><img src="assets/homework/r1/t12-zebra.png?v=1" alt="Зебра" loading="lazy"><figcaption class="l10-ans">одна зебра</figcaption></figure>' +
    '<figure><img src="assets/homework/r1/t12-tigry.png?v=1" alt="Тигры" loading="lazy"><figcaption class="l10-ans">два тигра</figcaption></figure>' +
    '<figure><img src="assets/homework/r1/t12-kobra.png?v=1" alt="Кобра" loading="lazy"><figcaption class="l10-ans">одна кобра</figcaption></figure>' +
    '</div><p class="l8-wordline"><b>Скажи сам:</b> кто здесь лишний и почему? Кобра &mdash; это змея, пресмыкающееся, а крысы, бобры, тигры и зебра &mdash; млекопитающие.</p></div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>');
  window.ZVUKI_R['12'] = R12.join("");
  var R13 = [];
  R13.push(row(1, 'Артикуляционная гимнастика.',
    '<p>Выполняется перед зеркалом вместе со взрослым.</p>'));
  function sylR13(ks) {
    var g = [];
    for (var i = 0; i < ks.length; i++) g.push([ks[i] + "а", ks[i] + "о", ks[i] + "у", ks[i] + "ы"]);
    return sylR(g, 6);
  }
  R13.push(row(2, 'Повтори, прочитай слоги по столбикам и по строчкам.',
    sylR13(["пр", "бр", "фр", "вр", "кр", "гр"]) +
    sylR13(["ср", "зр", "хр", "мр", "нр", "шр"])));
  function sylR13b(ks) {
    var g = [];
    for (var i = 0; i < ks.length; i++) {
      var k = ks[i];
      g.push([k + "а-" + k + "ы-" + k + "у", k + "о-" + k + "у-" + k + "а"]);
    }
    return sylR(g, 4);
  }
  R13.push(row(3, 'Повтори, прочитай слоги.',
    sylR13b(["фр", "вр", "ср", "зр"]) + sylR13b(["хр", "мр", "шр", "нр"]) +
    '<p class="l8-wordline">Заменив звук <b>ф (с, х)</b> на звуки <b>в, з, м, н, ш</b>, проговори новые слоговые упражнения.</p>'));
  R13.push(row(4, 'Повтори, прочитай слова.',
    '<div class="l8-cols" style="grid-template-columns:repeat(5,minmax(80px,150px))"><div>фраза<br>француз<br>фрукт<br>фронт</div><div>врач<br>враг<br>вращение<br>овраг</div><div>сразу<br>сравнение<br>сражение<br>справка</div><div>мрак<br>сумрак<br>домра<br>нрав</div><div>храп<br>хруст<br>храм<br>шрам</div></div>'));
  R13.push(row(5, 'Изменяй предложения.',
    '<p>1) Я продаю ковры. Ты&hellip; Он&hellip; Она&hellip; Мы&hellip; Вы&hellip; Они&hellip;</p><p>2) Я прыгаю, как пантера.</p><p>3) Я рою норку, как крот.</p><p>4) Я пью кефир из кружки.</p><p>5) Я грызу твёрдую баранку.</p><p>6) Я кручу обруч на руке.</p>'));
  R13.push(row(6, 'Прочитай слова-родственники. Придумай с каждым словом предложение.',
    '<div class="l8-cols l8-cols--2"><div><b>ХРАНИ</b>ть<br><b>ХРАНЕ</b>ние<br><b>ХРАНИ</b>лище<br>о<b>ХРАНЯ</b>ть<br>о<b>ХРАННИК</b><br>со<b>ХРАНЯ</b>ть<br>со<b>ХРАННОСТЬ</b><br>со<b>ХРАНЕНИЕ</b><br>со<b>ХРАНЁННЫЙ</b></div><div><b>ГРАНИЦА</b><br>по<b>ГРАНИЧНЫЙ</b><br>по<b>ГРАНИЧНИК</b><br>за<b>ГРАНИЦА</b><br>за<b>ГРАНИЧНЫЙ</b><br>о<b>ГРАНИЧИТЬ</b><br>о<b>ГРАНИЧЕНИЕ</b><br>о<b>ГРАНИЧЕННЫЙ</b><br>о<b>ГРАНИЧИТЕЛЬ</b></div></div>'));
  function zpR13(w) { return '<i class="zpop" data-c="1"><b>' + w + '</b></i>'; }
  R13.push(row(7, 'Вставь в слово после первого звука звук р. Какое новое слово получилось? Нажимай на окошко &mdash; в нём выпрыгнет ответ.',
    '<div class="l8-cols l8-cols--2"><div>ковать &mdash; <b>кровать</b><br>кошка &mdash; ' + zpR13('крошка') + '<br>гаммы &mdash; ' + zpR13('граммы') + '<br>каска &mdash; ' + zpR13('краска') + '<br>построй &mdash; ' + zpR13('простой') + '<br>сочный &mdash; ' + zpR13('срочный') + '</div><div>кот &mdash; <b>крот</b><br>бак &mdash; ' + zpR13('брак') + '<br>мак &mdash; ' + zpR13('мрак') + '<br>пуд &mdash; ' + zpR13('пруд') + '<br>повод &mdash; ' + zpR13('провод') + '<br>фаза &mdash; ' + zpR13('фраза') + '</div></div>'));
  R13.push(row(8, 'Повтори, прочитай предложения. Поиграй в игру &laquo;Исправь взрослого&raquo;.',
    '<p><b>а)</b> Пруд зарос травой.</p><p>Роман чинит пружину.</p><p>Воробей прыгает по дорожке.</p><p>Проводник размещает пассажиров.</p><p>Брат работает инженером-строителем.</p><p>У Артёма чёрные брови.</p><p>С огорода собран урожай.</p><p>Рая обрызгивает розы водой.</p><p>У Вероники &mdash; брошка и браслет с изумрудами.</p><p>Прабабушка готовит брусничный морс.</p>' +
    '<p class="l8-sub"><b>б)</b> Врач промывает рану.</p><p>Фрося собирает фрукты в корзинку.</p><p>Коровы пьют воду в ручье.</p><p>У Юры в руке карандаш.</p><p>В универмаге продают ковры.</p><p>Петрушка растёт в огороде.</p><p>Труттни не собирают мёд.</p><p>Друзья собираются на экскурсию.</p><p>Шура открывает кран.</p><p>Кур кормят крупой.</p>' +
    '<p class="l8-sub"><b>в)</b> Продаются консервы из крабов.</p><p>Крот портит корни растений.</p><p>Вокруг забора растёт крапива.</p><p>Егор пьёт кефир из кружки.</p><p>На воротнике красивые кружева.</p><p>Крыша покрашена красной краской.</p><p>В овраге протекает ручей.</p><p>Вера грызёт грушу.</p><p>Грузовик везёт арбузы на рынок.</p><p>Пограничники охраняют границу.</p>'));
  var PLR = '<i class="zpop" data-c="1"><b>р</b></i>';
  R13.push(row(9, 'Прочитай предложения, вставляя пропущенную букву р. Нажимай на окошко &mdash; в нём выпрыгнет буква.',
    '<p>У мамы к' + PLR + 'асивый б' + PLR + 'аслет на ' + PLR + 'уке.</p>' +
    '<p>У папы в га' + PLR + 'аже стоит г' + PLR + 'узовик.</p>' +
    '<p>У Его' + PLR + 'а иг' + PLR + 'ушечная зеб' + PLR + 'а.</p>' +
    '<p>У деда на даче ' + PLR + 'астёт к' + PLR + 'ыжовник.</p>' +
    '<p>У п' + PLR + 'абабушки живёт хит' + PLR + 'ая кошка Му' + PLR + 'ка.</p>' +
    '<p>У Ма' + PLR + 'уси мок' + PLR + 'ые пе' + PLR + 'чатки.</p>'));
  R13.push(row(10, 'Ответь на вопрос полным ответом. Пример: Кто лечит простуду? &mdash; <i>Простуду лечит врач.</i>',
    '<p>1) Кто продаёт продукты в магазине?</p><p>2) Кто грузит различные грузы?</p><p>3) Кто живёт во Франции?</p><p>4) Что растёт в саду?</p><p>5) Кто роет норы под землёй?</p><p>6) Кто делает фотографии?</p><p>7) Что грохочет в грозу?</p><p>8) Кто живёт в пруду?</p><p>9) Что продают в продуктовом магазине?</p>' +
    '<p class="l8-wordline"><i>Слова: продавец, грузчик, французы, фрукты, крот, фотограф, гром, рыба, продукты.</i></p>' +
    '<button type="button" class="l8-btn" data-hint>Показать подсказку</button><p class="l8-wordline" hidden><b>Образцы:</b> Продукты в магазине продаёт продавец. &middot; Различные грузы грузит грузчик. &middot; Во Франции живут французы. &middot; В саду растут фрукты. &middot; Норы под землёй роет крот. &middot; Фотографии делает фотограф. &middot; В грозу грохочет гром. &middot; В пруду живёт рыба. &middot; В продуктовом магазине продают продукты.</p>'));
  R13.push(row(11, 'Соедини два слова в одно. Скажи, какое слово получилось. Пример: на пару ходит &mdash; <i>парохóд</i>. Нажимай на окошко &mdash; в нём выпрыгнет ответ.',
    '<div class="l8-cols l8-cols--2"><div>на пару возит &mdash; ' + zpR13('паровоз') + '<br>сухие фрукты &mdash; ' + zpR13('сухофрукты') + '<br>кофе варит &mdash; ' + zpR13('кофеварка') + '</div><div>мусор возит &mdash; ' + zpR13('мусоровоз') + '<br>газом сваривает &mdash; ' + zpR13('газоварка') + '<br>мясо рубит &mdash; ' + zpR13('мясорубка') + '</div></div>' +
    '<p class="l8-wordline"><i>Слова: паровоз, сухофрукты, кофеварка, мусоровоз, газоварка, мясорубка.</i></p>'));
  R13.push(row(12, 'Выучи стихотворение.',
    '<p class="l8-poem"><b>Крот</b><br>Дни и ночи напролёт<br>Роет крот подземный ход.<br>Что же надо там кроту?<br>&mdash; Потемнее темноту.</p><p class="l8-wordline">А. Кондратьев</p>'));
  R13.push(row(13, 'Выучи скороговорки.',
    '<p class="l8-poem">Трут морковь на тёрке Рае и Егорке.</p><p class="l8-poem">У крутой горки котовые норки.</p><p class="l8-poem">У Кондрата куртка коротковата.</p>'));
  R13.push(row(14, '&laquo;Назови ласково&raquo;.',
    '<p>красный карандаш &mdash; <b>красненький карандашик</b></p><p>чёрное перо &mdash; ' + zpR13('черненькое пёрышко') + '</p><p>розовая брошка &mdash; ' + zpR13('розовенькая брошечка') + '</p><p>хорошая рубашка &mdash; ' + zpR13('хорошенькая рубашечка') + '</p><p>короткий рассказ &mdash; ' + zpR13('коротенький рассказик') + '</p><p>красивый браслет &mdash; ' + zpR13('красивенький браслетик') + '</p>'));
  R13.push(row(15, 'Доскажи слова в рифму. Повтори, прочитай стихотворения. Нажимай на окошко &mdash; в нём выпрыгнет слово в рифму.',
    '<div class="l8-cols l8-cols--2"><div><p class="l8-poem">В баржу загружают грузы:<br>Груши, огурцы &hellip; ' + zpR13('арбузы') + '</p><p class="l8-poem">Рыжий Карп стоит у арки,<br>Продаёт прохожим &hellip; ' + zpR13('марки') + '</p><p class="l8-poem">По дороге бродит рысь.<br>Нам не страшно, кошка, &hellip; ' + zpR13('брысь') + '!</p><p class="l8-poem">Грач клюёт наверняка<br>В земле чёрной &hellip; ' + zpR13('червяка') + '</p></div><div><p class="l8-poem">У забора так красиво<br>Жгучая растёт &hellip; ' + zpR13('крапива') + '</p><p class="l8-poem">Над прудом поутру пар &mdash;<br>Рыбы ставят &hellip; ' + zpR13('самовар') + '</p><p class="l8-poem">Рае хочется и Роме<br>Прокатиться на &hellip; ' + zpR13('пароме') + '</p><p class="l8-poem">Если тонет в воде друг,<br>Срочно бросьте другу &hellip; ' + zpR13('круг') + '</p></div></div>' +
    '<p class="l8-wordline">С. Жихарева</p><p class="l8-wordline"><i>Слова: арбузы, марки, брысь, червяка, крапива, самовар, пароме, круг.</i></p>'));
  R13.push(row(16, 'Продолжи предложения по образцу. Пример: Из винограда выжмут сок, будет <i>виноградный</i> сок. Нажимай на окошко &mdash; в нём выпрыгнет ответ.',
    '<p>Из брусники готовят морс, будет ' + zpR13('брусничный') + '.</p><p>Из моркови выжмут сок, будет ' + zpR13('морковный') + '.</p><p>Из граната выжмут сок, будет ' + zpR13('гранатовый') + '.</p><p>Из шерсти вяжут шарф, будет ' + zpR13('шерстяной') + '.</p><p>Из рыбы готовят котлеты, будут ' + zpR13('рыбные') + '.</p><p>Из сыра готовят пирог, будет ' + zpR13('сырный') + '.</p><p>Из кружев шьют воротник, будет ' + zpR13('кружевной') + '.</p>'));
  function chR13(t, c) { return '<span class="l8-chip" data-c="' + c + '">' + t + '</span>'; }
  R13.push(row(17, 'Игра &laquo;Часть &mdash; целое, или угадай, где это есть&raquo;. Пример: стержень &mdash; у ручки, фломастера. Нажимай на подходящий вариант &mdash; он загорится зелёным.',
    '<div class="l8-chips">страница &mdash; в ' + chR13('тетради', 1) + chR13('книге', 1) + chR13('чашке', 0) + chR13('гараже', 0) + '</div>' +
    '<div class="l8-chips">рога &mdash; у ' + chR13('барана', 1) + chR13('козы', 1) + chR13('коровы', 1) + chR13('собаки', 0) + '</div>' +
    '<div class="l8-chips">верхушка &mdash; у ' + chR13('горы', 1) + chR13('дома', 0) + chR13('рака', 0) + '</div>' +
    '<div class="l8-chips">патрон &mdash; в ' + chR13('автомате', 1) + chR13('часах', 0) + chR13('тетради', 0) + '</div>' +
    '<div class="l8-chips">цифры &mdash; на ' + chR13('часах', 1) + chR13('градуснике', 1) + chR13('странице', 0) + '</div>' +
    '<div class="l8-chips">палец &mdash; на ' + chR13('руке', 1) + chR13('ноге', 1) + chR13('крыше', 0) + '</div>' +
    '<div class="l8-chips">клешня &mdash; у ' + chR13('рака', 1) + chR13('краба', 1) + chR13('крота', 0) + '</div>' +
    '<div class="l8-chips">крыша &mdash; на ' + chR13('доме', 1) + chR13('сарае', 1) + chR13('ботинке', 0) + '</div>' +
    '<div class="l8-chips">шнурки &mdash; на ' + chR13('ботинках', 1) + chR13('кроссовках', 1) + chR13('часах', 0) + '</div>' +
    '<div class="l8-chips">кузов &mdash; у ' + chR13('грузовика', 1) + chR13('горы', 0) + chR13('рака', 0) + '</div>' +
    '<p class="l8-wordline"><i>Слова: тетрадь, книга; корова, баран, коза; гора; рожь, автомат; часы, градусник; нога, рука; рак, краб; дом, сарай; ботинки, кроссовки; грузовик.</i></p>'));
  function llR13(k, w, grp) { return '<button type="button" class="ll-cell" data-line="' + grp + '" data-word="' + w + '"><img src="assets/homework/r1/t13-' + k + '.png?v=2" alt="' + w + '" loading="lazy" draggable="false"><span>' + w + '</span></button>'; }
  R13.push(row(18, 'Назови картинки. Перетащи фрукты к вазе, а овощи к корзинке (или нажми картинку, затем вазу/корзинку) &mdash; в списке ниже появятся «линии». Какая картинка лишняя? Почему? Нажми на неё или тоже перетащи. Назови слово, в котором нет звука р.',
    '<div class="l8-lines" data-done="Молодец! Фрукты в вазе: груша, персик, гранат. Овощи в корзинке: картофель, морковь, кукуруза, помидор. А веточка вишни &mdash; лишняя: в слове «вишня» нет звука [р].">' +
    '<div class="l8-lines__top"><div class="l8-lines__items">' +
    llR13("grusha", "груша", "fr") + llR13("kartoshka", "картофель", "veg") + llR13("persik", "персик", "fr") + llR13("morkovka", "морковь", "veg") +
    llR13("granat", "гранат", "fr") + llR13("kukuruza", "кукуруза", "veg") + llR13("pomidor", "помидор", "veg") +
    '<button type="button" class="ll-cell" data-line="odd" data-word="вишня"><img src="assets/homework/r1/t13-vishnya.png?v=1" alt="веточка с ягодами" loading="lazy" draggable="false"><span>&nbsp;</span></button>' +
    '</div>' +
    '<div class="l8-lines__targets">' +
    '<button type="button" class="ll-cell ll-target" data-dest="fr" data-into="в вазу &mdash; это фрукт"><img src="assets/homework/r1/t13-vaza.png?v=1" alt="ваза" loading="lazy" draggable="false"><span>ваза</span></button>' +
    '<button type="button" class="ll-cell ll-target" data-dest="veg" data-into="в корзинку &mdash; это овощ"><img src="assets/homework/r1/t13-korzinka.png?v=1" alt="корзинка" loading="lazy" draggable="false"><span>корзинка</span></button>' +
    '</div></div>' +
    '<ol class="l8-lines__out"></ol>' +
    '<p class="l8-lines__msg" hidden><b>Лишняя картинка &mdash; вишня!</b> В слове «вишня» нет звука [р], а все остальные слова &mdash; груша, картофель, морковь, персик, гранат, кукуруза, помидор &mdash; со звуком [р].</p>' +
    '<button type="button" class="l8-lines__reset">Заново</button></div>'));
  window.ZVUKI_R['13'] = R13.join("");
  var R14 = [];
  R14.push(row(1, 'Артикуляционная гимнастика.',
    '<p>Выполняется перед зеркалом вместе со взрослым.</p>'));
  R14.push(row(2, 'Повтори слоги.',
    '<p class="l8-sub"><b>а)</b></p>' + sylR([['пра-рпа', 'про-рпо', 'пру-рпу', 'пры-рпы'], ['бра-рба', 'бро-рбо', 'бру-рбу', 'бры-рбы']], 2) +
    '<p class="l8-sub"><b>б)</b></p>' + sylR([['рар', 'рор', 'рур', 'рыр'], ['рар-рыр-рур', 'рор-рар-рыр', 'рыр-рур-рар', 'рур-рыр-рор']], 2) +
    '<p class="l8-wordline">Заменив звуки <b>п (б)</b> на звуки <b>ф, в, к, г, с, з, м, н</b>, проговори новые слоговые упражнения.</p>'));
  R14.push(row(3, 'Повтори, прочитай слова.',
    '<div class="l8-cols l8-cols--3"><div>размер<br>раствор<br>разговор<br>проверка<br>простор<br>мрамор<br>кругозор<br>прорубь</div><div>оркестр<br>фарфор<br>квартира<br>маршрут<br>аэродром<br>термометр<br>транспорт<br>трактор</div><div>прорыть<br>разорвать<br>пробраться<br>раскрывать<br>разворачивать<br>разгружать<br>разбирать<br>сортировать</div></div>'));
  R14.push(row(4, 'Повтори, прочитай предложения.',
    '<p>С горы бежит проворный ручеёк.</p><p>У Фёдора квартира на втором этаже.</p><p>Зимой рыбаки прорубают проруби во льду.</p><p>В порту разгружают пароходы и баржи.</p><p>У Ромы много разных книг-раскрасок.</p><p>Машину загрузили утром и разгрузили вечером.</p><p>Трамвай идёт по первому маршруту.</p><p>Маруся разворачивает подарок от подруги.</p><p>Метро украшено мрамором и гранитом.</p><p>В аэропорту пассажиры проходят проверку багажа.</p>'));
  R14.push(row(5, 'Изменяй предложения.',
    '<p>1) Я убираю квартиру. Ты&hellip; Он&hellip; Она&hellip; Мы&hellip; Вы&hellip; Они&hellip;</p><p>2) Я разбираю игрушечный трактор.</p><p>3) Я прорубаю прорубь.</p><p>4) Я фотографирую друзей.</p><p>5) Я прочитываю скороговорку.</p><p>6) Я маршрутирую с оркестром.</p><p>7) Я разгружаю грузовик с арбузами.</p><p>8) Я раскрашиваю картинки с транспортом.</p>'));
  function zwr(w) { return w.replace(/\./g, '<i class="zpop" data-c="1"><b>р</b></i>'); }
  R14.push(row(6, 'Прочитай слова, вставляя пропущенную букву р. Нажимай на окошко &mdash; в нём выпрыгнет буква.',
    '<div class="l8-cols l8-cols--3"><div>' + zwr('п.ог.амма') + '<br>' + zwr('т.отуа.') + '<br>' + zwr('ско.огово.ка') + '<br>' + zwr('лите.ату.а') + '</div><div>' + zwr('фе.ме.') + '<br>' + zwr('аэ.опо.т') + '<br>' + zwr('ша.ова.ы') + '<br>' + zwr('я.ма.ка') + '</div><div>' + zwr('п.офессо.') + '<br>' + zwr('буте.б.од') + '<br>' + zwr('со.ти.овщик') + '<br>' + zwr('а.хитекто.') + '</div></div>' +
    '<button type="button" class="l8-btn" data-hint>Показать подсказку</button><p class="l8-wordline" hidden><b>Ответы:</b> программа, тротуар, скороговорка, литература &middot; фермер, аэропорт, шаровары, ярмарка &middot; профессор, бутерброд, сортировщик, архитектор.</p>'));
  R14.push(row(7, 'Доскажи слово со звуком р в рифму. Повтори все стихотворения. Нажимай на окошко &mdash; в нём выпрыгнет слово в рифму.',
    '<div class="l8-cols l8-cols--2"><div><p class="l8-poem">Мышка убежала в норку<br>И грызёт тихонько &hellip; ' + zpR13('корку') + '</p><p class="l8-poem">Под водою рак живёт.<br>В поле красный мак &hellip; ' + zpR13('растёт') + '</p><p class="l8-poem">На виду у детворы<br>Крышу красят &hellip; ' + zpR13('маляры') + '</p><p class="l8-poem">Таит снег. Течёт ручей.<br>Много на ветвях &hellip; ' + zpR13('грачей') + '</p><p class="l8-poem">Громыкает летний гром,<br>Тучи на небе &hellip; ' + zpR13('кругом') + '</p></div><div><p class="l8-poem">Не пугайся, не робей,<br>Это просто &hellip; ' + zpR13('воробей') + '</p><p class="l8-poem">В пёстрой шапке мухомор<br>Вылезает на &hellip; ' + zpR13('бугор') + '</p><p class="l8-poem">За воротами &mdash; трава,<br>На траве лежат &hellip; ' + zpR13('дрова') + '</p><p class="l8-poem">Альпинисты любят горы,<br>Лыжи и снежные &hellip; ' + zpR13('просторы') + '</p><p class="l8-poem">Пошла Вера на базар<br>И купила &hellip; ' + zpR13('самовар') + '</p></div></div>' +
    '<p class="l8-wordline"><i>Слова: корку, растёт, маляры, грачей, кругом, воробей, бугор, дрова, просторы, самовар.</i></p>'));
  R14.push(row(8, 'Составь слова из слогов. Какое слово получилось? Нажимай на окошко &mdash; в нём выпрыгнет ответ. Пример: тор, трак &mdash; <i>трактор</i>.',
    '<div class="l8-cols l8-cols--2"><div>фор, фар &mdash; ' + zpR13('фарфор') + '<br>мор, мра &mdash; ' + zpR13('мрамор') + '<br>мер, раз &mdash; ' + zpR13('размер') + '<br>рубь, про &mdash; ' + zpR13('прорубь') + '<br>мер, фер &mdash; ' + zpR13('фермер') + '</div><div>вер, ка, про &mdash; ' + zpR13('проверка') + '<br>вор, го, раз &mdash; ' + zpR13('разговор') + '<br>яр, ка, мар &mdash; ' + zpR13('ярмарка') + '<br>ти, ра, квар &mdash; ' + zpR13('квартира') + '<br>тро, ар, ту &mdash; ' + zpR13('трактор') + '</div></div>' +
    '<p class="l8-wordline"><i>А ещё напиши эти слова в тетради.</i></p>'));
  R14.push(row(9, 'Продолжи предложение по образцу. Пример: Маша любит проказничать, она &mdash; <i>проказница</i>. Нажимай на окошко &mdash; в нём выпрыгнет ответ.',
    '<p>Нина быстро тараторит, она &mdash; ' + zpR13('тараторка') + '.</p><p>Паша часто ворчит, он &mdash; ' + zpR13('ворчун') + '.</p><p>Петя любит драться, он &mdash; ' + zpR13('драчун') + '.</p><p>Вика очень трусливая, она &mdash; ' + zpR13('трусиха') + '.</p><p>Алёша часто озорничает, он &mdash; ' + zpR13('озорник') + '.</p><p>Лена очень разумная, она &mdash; ' + zpR13('разумница') + '.</p><p>Витя много говорит, он &mdash; ' + zpR13('говорун') + '.</p><p>Катя любит попрыгать, она &mdash; ' + zpR13('попрыгунья') + '.</p>' +
    '<p class="l8-wordline"><i>Слова: тараторка, ворчун, драчун, трусиха, озорник, разумница, говорун, попрыгунья.</i></p>'));
  R14.push(row(10, 'Выучи скороговорки.',
    '<p class="l8-poem">Проворонила ворона воронёнка.</p><p class="l8-poem">Два брата у Прохора: Захар и Егор.<br>Захар рубит дрова, Егор метёт двор.</p><p class="l8-poem">Прыгают на языке скороговорки,<br>Как караси на сковородке.<br>Мама дала Ромаше<br>Сыворотку из-под простокваши.</p>'));
  R14.push(row(11, 'Продолжи ряд слов подходящими по смыслу словами. Нажимай на правильный вариант &mdash; он загорится зелёным.',
    '<div class="l8-chips">аккордеон, гитара, рояль &hellip; ' + chR13('тромбон', 1) + chR13('ручка', 0) + chR13('барабан', 0) + '</div>' +
    '<div class="l8-chips">паук, пчела, муравей &hellip; ' + chR13('карась', 0) + chR13('таракан', 1) + chR13('комар', 1) + '</div>' +
    '<div class="l8-chips">яблоко, персик, лимон &hellip; ' + chR13('груша', 1) + chR13('трава', 0) + chR13('брусника', 0) + '</div>' +
    '<div class="l8-chips">кукуруза, баклажан, помидор &hellip; ' + chR13('картошка', 1) + chR13('морковь', 1) + chR13('крапива', 0) + '</div>' +
    '<div class="l8-chips">тигр, лев, леопард &hellip; ' + chR13('гепард', 1) + chR13('рысь', 1) + chR13('кролик', 0) + '</div>' +
    '<div class="l8-chips">ворона, голубь, воробей &hellip; ' + chR13('петух', 0) + chR13('страус', 0) + chR13('сорока', 1) + '</div>' +
    '<div class="l8-chips">ботинки, валенки, босоножки &hellip; ' + chR13('шарф', 0) + chR13('кроссовки', 1) + chR13('шнурки', 0) + '</div>' +
    '<div class="l8-chips">диван, сервант, шкаф &hellip; ' + chR13('торшер', 0) + chR13('крыша', 0) + chR13('кровать', 1) + '</div>' +
    '<p class="l8-wordline"><i>Слова: тромбон; таракан, комар; груша; картошка, морковь; гепард, рысь; сорока; кроссовки; кровать.</i></p>'));
  function llR14(k, w, grp) { return '<button type="button" class="ll-cell" data-line="' + grp + '" data-word="' + w + '"><img src="assets/homework/r1/t14-' + k + '.png?v=1" alt="' + w + '" loading="lazy" draggable="false"><span>' + w + '</span></button>'; }
  R14.push(row(12, 'Назови картинки. Разберись, где транспорт (для перевозки людей и грузов), а где строительные машины. Перетащи картинки к гаражу или к стройплощадке (или нажми картинку, затем цель). Отгадай загадку и выучи её наизусть.',
    '<p class="l8-poem">К нам во двор пробрался крот.<br>Роет землю у ворот.<br>Тонна в рот земли войдёт,<br>Если крот раскроет рот.</p>' +
    '<div class="l8-lines l14-big" data-done="Молодец! Транспорт: трамвай, вертолёт, трактор, грузовик. Строительные машины: подъёмный кран, экскаватор, бульдозер. А загадка &mdash; про экскаватор!">' +
    '<div class="l8-lines__top"><div class="l8-lines__items">' +
    llR14("tram", "трамвай", "tr") + llR14("kran", "подъёмный кран", "str") + llR14("ekskavator", "экскаватор", "str") + llR14("vertolyot", "вертолёт", "tr") +
    llR14("traktor", "трактор", "tr") + llR14("buldozer", "бульдозер", "str") + llR14("gruzovik", "грузовик", "tr") +
    '</div><div class="l8-lines__targets">' +
    '<button type="button" class="ll-cell ll-target" data-dest="tr" data-into="к гаражу &mdash; это транспорт"><img src="assets/homework/r1/t14-garazh.png?v=1" alt="гараж" loading="lazy" draggable="false"><span>гараж</span></button>' +
    '<button type="button" class="ll-cell ll-target" data-dest="str" data-into="на стройплощадку &mdash; это строительная машина"><img src="assets/homework/r1/t14-stroika.png?v=1" alt="стройплощадка" loading="lazy" draggable="false"><span>стройплощадка</span></button>' +
    '</div></div>' +
    '<ol class="l8-lines__out"></ol>' +
    '<button type="button" class="l8-lines__reset">Заново</button></div>'));
  window.ZVUKI_R['14'] = R14.join("");
  var R15 = [];
  R15.push(row(1, 'Повтори, прочитай слоговые упражнения.',
    '<p class="l8-sub"><b>а)</b></p>' + sylR([['ла-ра', 'ло-ро', 'лу-ру', 'лы-ры'], ['ра-ла', 'ро-ло', 'ру-лу', 'ры-лы'], ['ра-ла-ла', 'ро-ро-ло', 'лу-ру-ру', 'ры-лы-ры']], 3) +
    '<p class="l8-sub"><b>б)</b></p>' + sylR([['ал-ар', 'ол-ор', 'ул-ур', 'ил-ир'], ['ар-ал', 'ор-ол', 'ур-ул', 'ир-ил'], ['ал-ар-ар', 'ор-ол-ол', 'ур-ур-ул', 'ир-ил-ир']], 3) +
    '<p class="l8-sub"><b>в)</b></p>' + sylR([['лар', 'лор', 'лур', 'лыр'], ['лар-лор-лыр', 'лор-лур-лар', 'лур-лыр-лор', 'лыр-лар-лур']], 2) +
    '<p class="l8-sub"><b>г)</b></p>' + sylR([['рал', 'рол', 'рул', 'рыл'], ['рал-рул-рыл', 'рол-рал-рул', 'рул-рыл-рол', 'рыл-рол-рал']], 2)));
  function pzc(w1, w2, w3) { return '<div class="pzcol">' + w1 + '<br>' + w2 + '<br>' + w3 + '</div>'; }
  R15.push(row(2, '&laquo;Поезд&raquo; &mdash; произноси слоговые упражнения, меняя ударение. Выделенный слог &mdash; ударный.',
    '<div class="poezd">' +
    pzc('рал<b>а&#769;</b>', 'р<b>а</b>ла', 'рорал<b>а&#769;</b>') +
    pzc('лор<b>о&#769;</b>', 'л<b>о</b>ро', 'лолор<b>о&#769;</b>') +
    pzc('рул<b>у&#769;</b>', 'р<b>у</b>лу', 'рурул<b>у&#769;</b>') +
    pzc('лыр<b>ы&#769;</b>', 'л<b>ы</b>ры', 'лылыр<b>ы&#769;</b>') +
    '</div>'));
  R15.push(row(3, 'Повтори, прочитай слова.',
    '<div class="l8-cols" style="grid-template-columns:repeat(5,minmax(0,1fr))"><div>зеркало<br>рулон<br>рассол<br>крыло<br>горло</div><div>мармелад<br>спортзал<br>планшет<br>рыболов<br>берлога</div><div>проволока<br>журнал<br>разлука<br>карнавал<br>раздевалка</div><div>разлом<br>прохлада<br>раскладушка<br>эскалатор<br>километр</div><div>рыхлый<br>круглый<br>рослый<br>взрослый<br>коралловый</div></div>'));
  function lpR15(a, b) { return '<p>' + a + ' &mdash; ' + zpR13(b) + '</p>'; }
  R15.push(row(4, 'Образуй новые слова, замени звук л на звук р. Нажимай на окошко &mdash; в нём выпрыгнет новое слово.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-cols l8-cols--2"><div>' + lpR15('лом', 'ром') + lpR15('лак', 'рак') + lpR15('лот', 'рот') + lpR15('лад', 'рад') + lpR15('лаз', 'раз') + lpR15('лама', 'рама') + lpR15('лозы', 'розы') + lpR15('ложь', 'рожь') + lpR15('ложки', 'рожки') + '</div><div><p class="l8-sub"><b>б)</b></p>' + lpR15('жил', 'жир') + lpR15('мил', 'мир') + lpR15('сел', 'сер') + lpR15('пил', 'пир') + lpR15('дал', 'дар') + lpR15('вал', 'вар') + lpR15('бал', 'бар') + lpR15('стал', 'стар') + lpR15('укол', 'укор') + '</div></div>' +
    '<p class="l8-sub"><b>в)</b></p><div class="l8-cols l8-cols--2"><div>' + lpR15('голод', 'город') + lpR15('колобок', 'коробок') + lpR15('колонка', 'коронка') + lpR15('полка', 'порка') + lpR15('свалка', 'сварка') + lpR15('жалко', 'жарко') + '</div><div><p class="l8-sub"><b>г)</b></p>' + lpR15('плот', 'прут') + lpR15('плыть', 'преть') + lpR15('клан', 'кран') + lpR15('класть', 'красть') + lpR15('болт', 'борт') + lpR15('игла', 'игра') + '</div></div>'));
  function zwl(w, ch) { return w.replace(/\./g, '<i class="zpop" data-c="1"><b>' + ch + '</b></i>'); }
  R15.push(row(5, 'Правильно прочитай слова и фразы, вставляя буквы л и р. Нажимай на окошко &mdash; в нём выпрыгнет буква.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-cols" style="grid-template-columns:repeat(5,minmax(0,1fr))"><div>' + zwl('.акета', 'р') + '<br>' + zwl('.опата', 'л') + '<br>' + zwl('.ужа', 'л') + '<br>' + zwl('.омашка', 'р') + '<br>' + zwl('.учка', 'р') + '</div><div>' + zwl('забо.', 'р') + '<br>' + zwl('шофё.', 'р') + '<br>' + zwl('дятеле.', 'й') + '<br>' + zwl('пена.', 'л') + '<br>' + zwl('помидо.', 'р') + '</div><div>' + zwl('ма.ыш', 'л') + '<br>' + zwl('ко.обка', 'л') + '<br>' + zwl('ко.ольчик', 'р') + '<br>' + zwl('ко.ова', 'р') + '<br>' + zwl('по.овина', 'л') + '</div><div>' + zwl('а.буз', 'р') + '<br>' + zwl('па.ка', 'л') + '<br>' + zwl('ка.тошка', 'р') + '<br>' + zwl('ба.кон', 'л') + '<br>' + zwl('бе.ка', 'л') + '</div><div>' + zwl('п.аток', 'л') + '<br>' + zwl('с.он', 'л') + '<br>' + zwl('в.ач', 'р') + '<br>' + zwl('к.ошка', 'р') + '<br>' + zwl('к.аска', 'р') + '</div></div>' +
    '<p class="l8-sub"><b>б)</b></p>' +
    '<p>' + zwl('к.асивое', 'р') + ' ' + zwl('об.ако', 'л') + ' &nbsp; ' + zwl('бе.ый', 'л') + ' ' + zwl('па.ус', 'р') + ' &nbsp; ' + zwl('мо.ские', 'р') + ' ' + zwl('во.ны', 'л') + '</p><p>' + zwl('с.абый', 'л') + ' ' + zwl('вете.ок', 'р') + ' &nbsp; ' + zwl('.озовое', 'р') + ' ' + zwl('п.атье', 'л') + ' &nbsp; ' + zwl('го.убой', 'л') + ' ' + zwl('ка.андаш', 'р') + '</p>' +
    '<button type="button" class="l8-btn" data-hint>Показать подсказку</button><p class="l8-wordline" hidden><b>Ответы:</b> ракета, лопата, лужа, ромашка, ручка &middot; забор, шофёр, дятелей, пенал, помидор &middot; малыш, колобка, корольчик, корова, половина &middot; арбуз, палка, картошка, балкон, белка &middot; платок, слон, врач, крошка, краска. б) красивое облако, белый парус, морские волны, слабый ветерок, розовое платье, голубой карандаш.</p>'));
  R15.push(row(6, 'Повтори, прочитай предложения.',
    '<p>Краской красят, а лаком лакируют.</p><p>Мылом мылят, а крахмалом крахмалят.</p><p>У волка &mdash; логово, а у медведя &mdash; берлога.</p><p>У крота &mdash; нора, а у белки &mdash; дупло.</p><p>Сковородка для жарки, а котелок для варки.</p><p>У вороны &mdash; воронята, а у галки &mdash; галчата.</p><p>Горы высокие, а овраги глубокие.</p><p>С лампой светло, а с костром тепло.</p><p>Сахар хранят в сахарнице, а чернила &mdash; в чернильнице.</p><p>На лице &mdash; глаза, а в небе &mdash; гроза.</p><p>Для металла &mdash; сварка, а для мусора &mdash; свалка.</p>'));
  R15.push(row(7, 'Изменяй предложения.',
    '<p>1) Я выучил правило. Ты&hellip; Он&hellip; Она&hellip; Мы&hellip; Вы&hellip; Они&hellip;</p><p>2) Я пролила чернила.</p><p>3) Я прогулял урок.</p><p>4) Я отправилась на экскурсию.</p><p>5) Я сломала карандаш.</p><p>6) Я прошёл километр.</p><p>7) Я раскладываю раскладушку.</p><p>8) Я разбил круглое зеркало.</p>'));
  R15.push(row(8, 'Повтори скороговорки.',
    '<p class="l8-poem">У горного орла два огромных крыла.<br>Хорош козёл, да рогат и зол.<br>У орла и перо орлиное.</p><p class="l8-poem">Ввинтили болт в корабельный борт.<br>В храм не носят хлам.</p><p class="l8-poem">Плошка у Прошки, ел Прошка из плошки.</p><p class="l8-poem">В праздничный пир я воду пил.<br>Хитрый плут взял тонкий прут.</p>'));
  R15.push(row(9, 'Доскажи в рифму слова со звуками л, р. Проговори чистоговорку целиком. Нажимай на окошко &mdash; в нём выпрыгнет слово.',
    '<p class="l8-poem">Ро-ро-ло, у орла огромное &hellip; ' + zpR13('крыло') + '</p><p class="l8-poem">Ры-лы-лы, шары всегда &hellip; ' + zpR13('круглы') + '</p><p class="l8-poem">Ар-ар-ал, спортсмены идут в &hellip; ' + zpR13('спортзал') + '</p><p class="l8-poem">Ар-ар-ал, папа прочитал &hellip; ' + zpR13('журнал') + '</p><p class="l8-poem">Ар-ар-ал, завтра праздник &hellip; ' + zpR13('карнавал') + '</p>' +
    '<p class="l8-wordline"><i>Слова: крыло, круглы, спортзал, журнал, карнавал.</i></p>'));
  R15.push(row(10, 'Выучи стихотворение.',
    '<p class="l8-poem"><b>Уборка</b><br>Шура рамы промывала,<br>Стёкла в рамках протирала,<br>Окна настежь раскрывала,<br>Красно солнышко впускала.</p>'));
  R15.push(row(11, 'Продолжи предложение по образцу. Выделенные два слова соедини в одно. Нажимай на окошко &mdash; в нём выпрыгнет ответ. Пример: В этом доме четырнадцать этажей, он &mdash; <i>четырнадцатиэтажный</i>.',
    '<p>У этой машины очень быстрый ход, она &mdash; ' + zpR13('быстроходная') + '.</p><p>У моей подруги серые глаза, она &mdash; ' + zpR13('сероглазая') + '.</p><p>Идёт дедушка с седой бородой, он &mdash; ' + zpR13('седобородый') + '.</p><p>У моего друга чёрные волосы, он &mdash; ' + zpR13('черноволосый') + '.</p><p>У ласточки быстрые крылья, она &mdash; ' + zpR13('быстрокрылая') + '.</p><p>Сидит малыш с круглым лицом, он &mdash; ' + zpR13('круглолицый') + '.</p><p>У карапуза красные щёки, он &mdash; ' + zpR13('краснощёкий') + '.</p><p>У дятла красная голова, он &mdash; ' + zpR13('красноголовый') + '.</p><p>У аиста острый клюв, он &mdash; ' + zpR13('остроклювый') + '.</p><p>У лошади быстрые ноги, она &mdash; ' + zpR13('быстроногая') + '.</p>' +
    '<p class="l8-wordline"><i>Слова: быстроходная, сероглазая, седобородый, черноволосый, быстрокрылая, круглолицый, краснощёкий, красноголовый, остроклювый, быстроногая.</i></p>'));
  function tf(t, ok) { return '<span class="taf-w"' + (ok ? ' data-ok="1"' : '') + '>' + t + '</span>'; }
  R15.push(row(12, 'Скажи грамотно. Убери (зачеркни) из предложения ненужное слово &mdash; нажми на него. Пример: У Юры живёт <i>молодой</i> барсучонок.',
    '<div class="taf-box">' +
    '<p class="taf-row">' + tf('Пётр', 0) + ' ' + tf('сконструировал', 0) + ' ' + tf('конструкцию', 1) + ' ' + tf('планера.', 0) + '</p>' +
    '<p class="taf-row">' + tf('Ковёр', 0) + ' ' + tf('запылился', 0) + ' ' + tf('пылью.', 1) + '</p>' +
    '<p class="taf-row">' + tf('Мама', 0) + ' ' + tf('натопила', 0) + ' ' + tf('жирный', 1) + ' ' + tf('жир.', 0) + '</p>' +
    '<p class="taf-row">' + tf('Маруся', 0) + ' ' + tf('споткнулась', 0) + ' ' + tf('о', 0) + ' ' + tf('бугорчатый', 1) + ' ' + tf('бугорок.', 0) + '</p>' +
    '<p class="taf-row">' + tf('Артём', 0) + ' ' + tf('спросил', 0) + ' ' + tf('вопрос', 1) + ' ' + tf('у учителя.', 0) + '</p>' +
    '<p class="taf-row">' + tf('Малыш', 0) + ' ' + tf('дрожит', 0) + ' ' + tf('от страха', 0) + ' ' + tf('и', 0) + ' ' + tf('шепчет', 0) + ' ' + tf('шёпотом.', 1) + '</p>' +
    '<p class="taf-row">' + tf('Дедушка', 0) + ' ' + tf('был', 0) + ' ' + tf('ворчливым', 1) + ' ' + tf('ворчуном.', 0) + '</p>' +
    '<p class="taf-row">' + tf('В кондитерской', 0) + ' ' + tf('продают', 0) + ' ' + tf('сладкие', 1) + ' ' + tf('сладости.', 0) + '</p>' +
    '<p class="taf-row">' + tf('Ворона', 0) + ' ' + tf('клевала', 0) + ' ' + tf('клювом', 1) + ' ' + tf('кота', 0) + ' ' + tf('Барсика.', 0) + '</p>' +
    '<p class="taf-row">' + tf('На лугу', 0) + ' ' + tf('белели', 0) + ' ' + tf('белые', 1) + ' ' + tf('ромашки.', 0) + '</p>' +
    '<p class="taf-msg" hidden>Молодец! Лишние слова убраны &mdash; предложения стали грамотными.</p></div>'));
  function pwR15(k, img, word, say) {
    return '<button type="button" class="pair" data-pair="' + k + '" data-word="' + word + '"' + (say ? ' data-say="' + say + '"' : '') + '><img src="assets/homework/r1/t15-' + img + '.png?v=1" alt="' + word + '" loading="lazy" draggable="false"></button>';
  }
  R15.push(row(13, 'Скажи, кто где живёт.',
    '<div class="l8-pairs l15-pairs" data-done="Молодец! Все пары соединены. Скажи ещё раз: муравьи &mdash; муравейник, медведь &mdash; берлога, овцы &mdash; овчарня, свиньи &mdash; свинарник, коровы &mdash; коровник, кролики &mdash; крольчатник.">' +
    '<div class="l8-pairs__col" data-col="A">' +
    pwR15('mur', 'muravi', 'муравьи') + pwR15('med', 'medved', 'медведь') + pwR15('ovc', 'ovtsy', 'овцы') +
    pwR15('svi', 'svini', 'свиньи') + pwR15('kor', 'korovy', 'коровы') + pwR15('kro', 'kroliki', 'кролики') +
    '</div><div class="l8-pairs__col" data-col="B">' +
    pwR15('ovc', 'ovcharnya', 'овчарня', 'Овцы живут в овчарне.') + pwR15('kor', 'korovnik', 'коровник', 'Коровы живут в ко<span class=&quot;zs&quot;>р</span>овнике.') +
    pwR15('mur', 'muraveynik', 'муравейник', 'Муравьи живут в му<span class=&quot;zs&quot;>р</span>авейнике.') + pwR15('med', 'berloga', 'берлога', 'Медведь живёт в бе<span class=&quot;zs&quot;>р</span>логе.') +
    pwR15('kro', 'krolchatnik', 'крольчатник', 'Кролики живут в к<span class=&quot;zs&quot;>р</span>ольчатнике.') + pwR15('svi', 'svinarnik', 'свинарник', 'Свиньи живут в свина<span class=&quot;zs&quot;>р</span>нике.') +
    '</div><ol class="l8-pairs__out"></ol><button type="button" class="l8-pairs__reset">Заново</button></div>'));
  R15.push(row(14, 'Прочитай, выучи наизусть. Посмотри рисунки к стихотворениям и нарисуй свои.',
    '<div class="t14-poems">' +
    '<p class="l8-poem">1) Нужен рыбе хвост-правило,<br>Чтоб теченьем не крутило.</p>' +
    '<img src="assets/homework/r1/t15-poem1.png?v=2" alt="рак и судак в траве" loading="lazy">' +
    '<p class="l8-poem">2) Метил в ворону,<br>А попал в корову.<br>Метил в воробья,<br>А попал в журавля.</p>' +
    '<img src="assets/homework/r1/t15-poem2.png?v=2" alt="охотник целится в дерево" loading="lazy">' +
    '<p class="l8-poem">3) Егор поймал большого рака.<br>И вышла из-за рака драка:<br>Это Фёдор &mdash; забияка<br>Снова в воду бросил рака.</p>' +
    '<span></span>' +
    '<p class="l8-poem">4) Шёл спозаранку<br>Назар на базар.<br>Купил там козу<br>И корзинку Назар.</p>' +
    '<img src="assets/homework/r1/t15-poem4.png?v=2" alt="Назар ведёт козу с корзинкой" loading="lazy">' +
    '</div>' +
    '<p class="l8-wordline"><b>Спомоги себе:</b> «спозаранку» &mdash; очень рано, до восхода солнца; «назар» &mdash; старинное имя; «базар» &mdash; рынок. Рак и судак &mdash; рисунок к стихотворению 1, охотник &mdash; к 2, Назар с козой &mdash; к 4.</p>'));
  function llR15z(k, w, grp) { return '<button type="button" class="ll-cell" data-line="' + grp + '" data-word="' + w + '"><img src="assets/homework/r1/t15-' + k + '.png?v=2" alt="' + w + '" loading="lazy" draggable="false"><span>' + w + '</span></button>'; }
  R15.push(row(15, 'Посмотри на картинки и скажи, что нужно взрослому человеку, а что &mdash; малышу. Перетащи картинку к взрослому или к малышу (или нажми картинку, затем его).',
    '<div class="l8-lines l14-big l15game" data-done="Молодец! Взрослому: раскладушка, зеркало, журнал. Малышу: рубашечка, горшочек, пирамидка.">' +
    '<div class="l8-lines__top"><div class="l8-lines__items">' +
    llR15z("lezhak", "раскладушка", "ad") + llR15z("zerkalo", "зеркало", "ad") + llR15z("zhurnal", "журнал", "ad") +
    llR15z("gorshok", "горшочек", "ba") + llR15z("piramidka", "пирамидка", "ba") + llR15z("rubashka", "рубашечка", "ba") +
    '</div><div class="l8-lines__targets">' +
    '<button type="button" class="ll-cell ll-target" data-dest="ad" data-into="&mdash; это нужно взрослому"><img src="assets/homework/r1/t15-vzroslyy.png?v=1" alt="взрослый" loading="lazy" draggable="false"><span>взрослый</span></button>' +
    '<button type="button" class="ll-cell ll-target" data-dest="ba" data-into="&mdash; это нужно малышу"><img src="assets/homework/r1/t15-malysh.png?v=1" alt="малыш" loading="lazy" draggable="false"><span>малыш</span></button>' +
    '</div></div>' +
    '<ol class="l8-lines__out"></ol>' +
    '<button type="button" class="l8-lines__reset">Заново</button></div>'));
  window.ZVUKI_R['15'] = R15.join("");
  var R16 = [];
  R16.push(row(1, 'Повтори, прочитай слоги.',
    '<div class="l8-cols l8-cols--2" style="align-items:start"><div><p class="l8-sub"><b>а)</b></p>' + sylR([['ля-ля-ра', 'ро-ро-ле', 'лю-ру-лю', 'ры-ли-ры']], 1) + '</div><div><p class="l8-sub"><b>б)</b></p>' + sylR([['аль-аль-ар', 'ор-оль-оль', 'ур-уль-ур', 'иль-ир-ир']], 1) + '</div></div>' +
    '<div class="l8-cols l8-cols--2" style="align-items:start"><div><p class="l8-sub"><b>в)</b></p>' + sylR([['ляр', 'лир', 'лер', 'люр'], ['люр-ляр-лир', 'лер-лер-ляр', 'лир-люр-лер', 'лер-лир-люр']], 2) + '</div><div><p class="l8-sub"><b>г)</b></p>' + sylR([['раль', 'роль', 'руль', 'рыль'], ['раль-раль-роль', 'рыль-роль-раль', 'раль-руль-рыль', 'роль-рыль-руль']], 2) + '</div></div>'));
  function wplR16(w, p) { return '<p>' + w + ' &mdash; ' + zpR13(p) + '</p>'; }
  R16.push(row(2, 'Повтори, прочитай слова. Поиграй в игру «Один &mdash; много»: нажми на пустое окошко &mdash; в нём выпрыгнет слово во множественном числе.',
    '<div class="l8-cols" style="grid-template-columns:repeat(5,minmax(0,1fr))"><div>' + wplR16('руль', 'рули') + wplR16('роль', 'роли') + wplR16('патруль', 'патрули') + wplR16('марля', 'марли') + wplR16('люстра', 'люстры') + '</div><div>' + wplR16('пароль', 'пароли') + wplR16('пролив', 'проливы') + wplR16('карусель', 'карусели') + wplR16('разлив', 'разливы') + wplR16('кролик', 'кролики') + '</div><div>' + wplR16('рулет', 'рулеты') + wplR16('леопард', 'леопарды') + wplR16('иллюстрация', 'иллюстрации') + wplR16('лекарство', 'лекарства') + wplR16('лесоруб', 'лесорубы') + '</div><div>' + wplR16('рояль', 'рояли') + wplR16('маляр', 'маляры') + wplR16('столяр', 'столяры') + wplR16('верблюд', 'верблюды') + wplR16('распылитель', 'распылители') + '</div><div>' + wplR16('телеграмма', 'телеграммы') + wplR16('телеграф', 'телеграфы') + wplR16('культура', 'культуры') + wplR16('контролёр', 'контролёры') + wplR16('пропеллер', 'пропеллеры') + '</div></div>'));
  R16.push(row(3, 'Повтори, прочитай предложения.',
    '<p>У Рая большой портфель.</p><p>Маляр красит потолок.</p><p>Леопард напал на зебру.</p><p>На лугу растут ромашки и клевер.</p><p>У рояля белые и чёрные клавиши.</p><p>У самолёта большой пропеллер.</p><p>Полярник летит на Север работать.</p><p>Столяр склеивает мебель столярным клеем.</p><p>Стул сделали в столярной мастерской.</p><p>Контролёр штрафует пассажиров, у которых нет билета.</p>'));
  R16.push(row(4, 'Ответь на вопросы полным предложением. Нажми на окошко &mdash; в нём выпрыгнет подсказка.',
    '<p>1) Кто красит стены? &mdash; ' + zpR13('Стены красит маляр.') + '</p><p>2) Кто делает мебель? &mdash; ' + zpR13('Мебель делает столяр.') + '</p><p>3) Кто живёт в крольчатнике? &mdash; ' + zpR13('В крольчатнике живут кролики.') + '</p><p>4) Кто живёт в берлоге? &mdash; ' + zpR13('В берлоге живёт медведь.') + '</p><p>5) Что прописывает врач больным? &mdash; ' + zpR13('Врач прописывает больным лекарства.') + '</p><p>6) С помощью чего летает птица? &mdash; ' + zpR13('Птица летает с помощью крыльев.') + '</p><p>7) Кто может оштрафовать в троллейбусе, если нет билета? &mdash; ' + zpR13('Пассажиров без билета штрафует контролёр.') + '</p><p>8) Что отправляют с телеграфа? &mdash; ' + zpR13('С телеграфа отправляют телеграммы.') + '</p>' +
    '<p class="l8-wordline"><i>Слова: маляр, столяр, кролики, медведь, лекарства, крылья, контролёр, телеграмма.</i></p>'));
  R16.push(row(5, 'Изменяй предложения.',
    '<p>1) Я отправляю телеграмму. Ты&hellip; Он&hellip; Она&hellip; Мы&hellip; Вы&hellip; Они&hellip;</p><p>2) Я покупаю лекарства.</p><p>3) Я играю на рояле.</p><p>4) Я кормлю кроликов клевером.</p><p>5) Я раскрашиваю самолёт с пропеллером.</p><p>6) Я вытираю с люстры пыль.</p>' +
    '<button type="button" class="l8-btn" data-hint>Показать подсказку</button><p class="l8-wordline" hidden><b>Ответы:</b> 1) Ты отправляешь телеграмму. Он отправляет телеграмму. Она отправляет телеграмму. Мы отправляем телеграмму. Вы отправляете телеграмму. Они отправляют телеграмму. &middot; 2) Ты покупаешь лекарства. Он покупает лекарства. Она покупает лекарства. Мы покупаем лекарства. Вы покупаете лекарства. Они покупают лекарства. &middot; 3) Ты играешь на рояле. Он играет на рояле. Она играет на рояле. Мы играем на рояле. Вы играете на рояле. Они играют на рояле. &middot; 4) Ты кормишь кроликов клевером. Он кормит кроликов клевером. Она кормит кроликов клевером. Мы кормим кроликов клевером. Вы кормите кроликов клевером. Они кормят кроликов клевером. &middot; 5) Ты раскрашиваешь самолёт с пропеллером. Он раскрашивает самолёт с пропеллером. Она раскрашивает самолёт с пропеллером. Мы раскрашиваем самолёт с пропеллером. Вы раскрашиваете самолёт с пропеллером. Они раскрашивают самолёт с пропеллером. &middot; 6) Ты вытираешь с люстры пыль. Он вытирает с люстры пыль. Она вытирает с люстры пыль. Мы вытираем с люстры пыль. Вы вытираете с люстры пыль. Они вытирают с люстры пыль.</p>'));
  R16.push(row(6, 'Составь предложения с этими словами. Нажми на окошко &mdash; в нём выпрыгнет пример. Пример: на рояле. &mdash; Пианист играет на рояле.',
    '<p>на карусели &mdash; ' + zpR13('Дети катаются на карусели.') + '</p><p>в телеграмме &mdash; ' + zpR13('Бабушка сообщила об этом в телеграмме.') + '</p><p>у верблюда &mdash; ' + zpR13('У верблюда на спине горб.') + '</p><p>из распылителя &mdash; ' + zpR13('Из распылителя поливают клумбу.') + '</p><p>для кролика &mdash; ' + zpR13('Для кролика купили клетку.') + '</p><p>от леопарда &mdash; ' + zpR13('Зебра убежала от леопарда.') + '</p>'));
  R16.push(row(7, 'Выучи стихотворение.',
    '<p class="l8-poem"><b>Драка</b><br>Скачут, каркают вороны:<br>&mdash; Кар &mdash; кар! Кар &mdash; кар!<br>Из-за корочки подрались,<br>Во все горло разорались:<br>&mdash; Кар &mdash; кар! Кар &mdash; кар!</p>'));
  R16.push(row(8, 'Выучи скороговорки.',
    '<p class="l8-poem">Краб крабу сделал грабли.<br>Подал грабли крабу краб:<br>&mdash; Сено грабь граблями, краб.</p>' +
    '<figure style="margin:6px 0;text-align:center"><img src="assets/homework/r1/t16-krabi.png?v=1" alt="Крабы с граблями" loading="lazy" style="max-width:280px;width:100%;height:auto"></figure>' +
    '<p class="l8-poem">Роя норку, старый крот<br>Разрыхлил нам огород.</p>'));
  R16.push(row(9, 'Соедини два слова в одно. Нажми на окошко &mdash; в нём выпрыгнет ответ. Пример: чистит картофель &mdash; <i>картофелечистка</i>.',
    '<div class="l8-cols l8-cols--2"><div>' + wplR16('землю черпает', 'землечерпалка') + wplR16('трубы укладывает', 'трубоукладчик') + wplR16('зверей ловит', 'зверолов') + wplR16('рыбу ловит', 'рыболов') + '</div><div>' + wplR16('лес рубит', 'лесоруб') + wplR16('крыс ловит', 'крысолов') + wplR16('скоро варит', 'скороварка') + wplR16('на пару варит', 'пароварка') + '</div></div>' +
    '<p class="l8-wordline"><i>Слова: землечерпалка, трубоукладчик, зверолов, рыболов, лесоруб, крысолов, скороварка, пароварка.</i></p>'));
  function pwR16(k, img, word, say) {
    return '<button type="button" class="pair" data-pair="' + k + '" data-word="' + word + '"' + (say ? ' data-say="' + say + '"' : '') + '><img src="assets/homework/r1/t16-' + img + '.png?v=1" alt="' + word + '" loading="lazy" draggable="false"></button>';
  }
  R16.push(row(10, 'Назови профессии людей и скажи, кому и что нужно для работы. Соедини картинку человека с предметом его работы: нажми на картинку, потом на пару.',
    '<div class="l8-pairs l15-pairs l16-pairs" data-done="Молодец! Маляру нужны ведро с краской и кисть, врачу &mdash; лекарства, повару &mdash; половник, полицейскому &mdash; наручники, машинистке &mdash; печатная машинка.">' +
    '<div class="l8-pairs__col" data-col="A">' +
    pwR16('mal', 'malyar', 'маляр') + pwR16('vra', 'vrach', 'врач') + pwR16('pov', 'povar', 'повар') +
    pwR16('pol', 'policseyskiy', 'полицейский') + pwR16('msh', 'mashinistka', 'машинистка') +
    '</div><div class="l8-pairs__col" data-col="B">' +
    pwR16('pol', 'naruchniki', 'наручники', 'Полицейскому нужны наручники.') + pwR16('vra', 'lekarstva', 'лекарства', 'Врачу нужны лекарства.') +
    pwR16('msh', 'mashinka', 'печатная машинка', 'Машинистке нужна печатная машинка.') + pwR16('pov', 'polovnik', 'половник', 'Повару нужен половник.') +
    pwR16('mal', 'vedro', 'ведро с кистью', 'Маляру нужны ведро с краской и кисть.') +
    '</div><ol class="l8-pairs__out"></ol><button type="button" class="l8-pairs__reset">Заново</button></div>' +
    '<p class="l8-wordline"><b>Спомоги себе:</b> рассмотри рисунки страницы 95 книги &mdash; там ещё медсестра, маляр и рояль. Назови, что нужно каждому, и раскрась рисунки.</p>'));
  window.ZVUKI_R['16'] = R16.join("");
  function llEval(lb, it, tg) {
    var lmsg = lb.querySelector(".l8-lines__msg");
    it.classList.remove("is-sel");
    if (it.getAttribute("data-line") === "odd") {
      it.classList.add("is-bad");
      if (lmsg) lmsg.hidden = false;
      setTimeout(function () { it.classList.remove("is-bad"); }, 800);
      lb.__la = null;
      return false;
    }
    if (it.getAttribute("data-line") === tg.getAttribute("data-dest")) {
      it.classList.add("is-ok");
      tg.classList.add("is-hit");
      lb.__la = null;
      if (lmsg) lmsg.hidden = true;
      var lo = lb.querySelector(".l8-lines__out");
      if (lo) {
        var lli = document.createElement("li");
        lli.innerHTML = "<b>" + it.getAttribute("data-word") + "</b> &mdash; " + tg.getAttribute("data-into");
        lo.appendChild(lli);
        lb.__lm = (lb.__lm || 0) + 1;
        var ltot = lb.querySelectorAll(".ll-cell[data-line]:not([data-line=odd])").length;
        if (lb.__lm === ltot) {
          var lfin = document.createElement("li");
          lfin.className = "l8-lines__done";
          lfin.innerHTML = lb.getAttribute("data-done") || "Молодец!";
          lo.appendChild(lfin);
        }
      }
      return true;
    }
    lb.__llLock = true;
    it.classList.add("is-bad"); tg.classList.add("is-bad");
    setTimeout(function () {
      it.classList.remove("is-bad"); tg.classList.remove("is-bad");
      lb.__la = null; lb.__llLock = false;
    }, 650);
    return false;
  }
  var LLD = null;
  document.addEventListener("pointerdown", function (e) {
    var c = e.target && e.target.closest ? e.target.closest(".ll-cell") : null;
    if (!c || c.classList.contains("ll-target") || c.classList.contains("is-ok")) return;
    var img = c.querySelector("img"); if (!img) return;
    e.preventDefault();
    LLD = { c: c, img: img, x0: e.clientX, y0: e.clientY, ghost: null, over: null, id: e.pointerId };
  });
  document.addEventListener("pointermove", function (e) {
    if (!LLD || e.pointerId !== LLD.id) return;
    var dx = e.clientX - LLD.x0, dy = e.clientY - LLD.y0;
    if (!LLD.ghost) {
      if (dx * dx + dy * dy < 64) return;
      LLD.ghost = document.createElement("div");
      LLD.ghost.className = "ll-ghost";
      var im = document.createElement("img");
      im.src = LLD.img.src; im.alt = ""; im.draggable = false;
      LLD.ghost.appendChild(im);
      document.body.appendChild(LLD.ghost);
      LLD.c.classList.add("is-drag");
      var lb0 = LLD.c.closest(".l8-lines");
      if (lb0 && lb0.__la === LLD.c) { LLD.c.classList.remove("is-sel"); lb0.__la = null; }
    }
    LLD.ghost.style.left = e.clientX + "px";
    LLD.ghost.style.top = e.clientY + "px";
    var el = document.elementFromPoint(e.clientX, e.clientY);
    var tg = el && el.closest ? el.closest(".ll-target") : null;
    if (LLD.over && LLD.over !== tg) LLD.over.classList.remove("is-over");
    if (tg && tg !== LLD.over) tg.classList.add("is-over");
    LLD.over = tg;
  });
  document.addEventListener("pointerup", function (e) {
    if (!LLD || e.pointerId !== LLD.id) return;
    var d = LLD; LLD = null;
    if (!d.ghost) return;
    d.c.classList.remove("is-drag");
    d.c.__llDragged = true;
    setTimeout(function () { d.c.__llDragged = false; }, 120);
    if (d.ghost.parentNode) d.ghost.parentNode.removeChild(d.ghost);
    if (d.over) d.over.classList.remove("is-over");
    var lb = d.c.closest(".l8-lines");
    if (lb && d.over && !lb.__llLock && !d.c.classList.contains("is-ok")) llEval(lb, d.c, d.over);
  });
  document.addEventListener("pointercancel", function (e) {
    if (!LLD || e.pointerId !== LLD.id) return;
    var d = LLD; LLD = null;
    if (!d.ghost) return;
    d.c.classList.remove("is-drag");
    d.c.__llDragged = true;
    setTimeout(function () { d.c.__llDragged = false; }, 120);
    if (d.ghost.parentNode) d.ghost.parentNode.removeChild(d.ghost);
    if (d.over) d.over.classList.remove("is-over");
  });
  document.addEventListener("click", function (e) {
    if (!e.target || !e.target.closest) return;
    var mr = e.target.closest(".zmo-reset, .zcar-reset");
    if (mr) {
      var mrg = mr.closest(".zmo-game") || mr.closest(".zcar-game"); if (!mrg) return;
      driveStop(mrg);
      mrg._fin = false; mrg._p = 0;
      zmoBase(mrg); zmoRender(mrg, 0);
      var mrt = mrg.querySelector(".zmo-treat"); if (mrt) { mrt.setAttribute("opacity", "0"); mrt.classList.remove("is-pop"); }
      var mrm = mrg.querySelector(".pg-msg"); if (mrm) { mrm.hidden = true; mrm.textContent = mrg._msgDef || "Вкусно и точка!"; }
      var mrc = mrg.querySelector(".zmo-trips") || mrg.querySelector(".zcar-trips"); if (mrc) mrc.textContent = "0";
      return;
    }
    var rd = e.target.closest(".r6-cover");
    if (rd && rd.parentNode) { rd.parentNode.classList.add("is-open"); return; }
    var z = e.target.closest(".zpop");
    if (z) {
      z.classList.add("is-open");
      return;
    }
    var ll = e.target.closest(".ll-cell");
    if (ll) {
      if (ll.__llDragged) return;
      var lb = ll.closest(".l8-lines"); if (!lb) return;
      if (lb.__llLock || ll.classList.contains("is-ok")) return;
      var lmsg = lb.querySelector(".l8-lines__msg");
      if (ll.getAttribute("data-line") === "odd") {
        ll.classList.add("is-bad");
        if (lmsg) lmsg.hidden = false;
        setTimeout(function () { ll.classList.remove("is-bad"); }, 800);
        return;
      }
      if (ll.classList.contains("ll-target")) {
        var it = lb.__la;
        if (!it) {
          ll.classList.add("is-bad");
          setTimeout(function () { ll.classList.remove("is-bad"); }, 650);
          return;
        }
        llEval(lb, it, ll);
        return;
      }
      if (lb.__la === ll) { ll.classList.remove("is-sel"); lb.__la = null; return; }
      if (lb.__la) lb.__la.classList.remove("is-sel");
      ll.classList.add("is-sel"); lb.__la = ll;
      return;
    }
    var lrr = e.target.closest(".l8-lines__reset");
    if (lrr) {
      var lbx = lrr.closest(".l8-lines"); if (!lbx) return;
      var lcs = lbx.querySelectorAll(".ll-cell");
      for (var lq = 0; lq < lcs.length; lq++) lcs[lq].classList.remove("is-ok", "is-hit", "is-sel", "is-bad");
      var lou = lbx.querySelector(".l8-lines__out"); if (lou) lou.innerHTML = "";
      var lrm = lbx.querySelector(".l8-lines__msg"); if (lrm) lrm.hidden = true;
      lbx.__la = null; lbx.__lm = 0;
      return;
    }
    var rr = e.target.closest(".l8-stepreset");
    if (rr) {
      var task = rr.closest(".l8-task"); if (!task) return;
      var zs = task.querySelectorAll(".zpop");
      for (var q = 0; q < zs.length; q++) { zs[q].classList.remove("is-open"); }
    }
  });
  var ZMO = {};
  function zmoToken(gg) { return gg.querySelector(".zmo-token") || gg.querySelector(".zcar-token"); }
  function zmoBase(gg) {
    if (gg._y0 != null) return;
    var tk = zmoToken(gg);
    var m = tk && /translate\(([-\d.]+)[ ,]+([-\d.]+)\)/.exec(tk.getAttribute("transform") || "");
    gg._x0 = m ? parseFloat(m[1]) : 150;
    gg._y0 = m ? parseFloat(m[2]) : 88;
    var pm = gg.querySelector(".pg-msg");
    gg._msgDef = pm ? pm.textContent : "";
    gg._p = 0;
  }
  function zmoCtx() {
    if (ZMO.ctx === undefined) {
      try { ZMO.ctx = window.HW_SND ? window.HW_SND.ctx() : new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ZMO.ctx = null; }
    }
    return ZMO.ctx;
  }
  function driveEnsure(gg) {
    if (gg._g) return;
    var c = zmoCtx(); if (!c) return;
    try {
      var gain = c.createGain();
      gain.gain.value = 0.0001;
      gain.connect(window.HW_SND ? window.HW_SND.bus() : c.destination);
      var trem = c.createGain();
      trem.gain.value = 0.5;
      trem.connect(gain);
      var lp = c.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 760;
      lp.Q.value = 1.2;
      lp.connect(trem);
      var osc = c.createOscillator();
      osc.type = "sawtooth";
      osc.frequency.value = 58;
      var oscG = c.createGain();
      oscG.gain.value = 0.8;
      osc.connect(oscG);
      oscG.connect(lp);
      var sub = c.createOscillator();
      sub.type = "square";
      sub.frequency.value = 29;
      var subG = c.createGain();
      subG.gain.value = 0.35;
      sub.connect(subG);
      subG.connect(lp);
      var lfo = c.createOscillator();
      lfo.type = "sine";
      lfo.frequency.value = 12.5;
      var lfoG = c.createGain();
      lfoG.gain.value = 0.45;
      lfo.connect(lfoG);
      lfoG.connect(trem.gain);
      var drift = c.createOscillator();
      drift.type = "sine";
      drift.frequency.value = 0.7;
      var driftG = c.createGain();
      driftG.gain.value = 3;
      drift.connect(driftG);
      driftG.connect(osc.frequency);
      osc.start();
      sub.start();
      lfo.start();
      drift.start();
      gg._g = gain;
    } catch (e) {}
  }
  function driveStart(gg) {
    zmoBase(gg);
    gg._drive = true;
    driveEnsure(gg);
    var c = zmoCtx();
    if (gg._g && c) {
      if (c.state === "suspended") c.resume();
      gg._g.gain.cancelScheduledValues(c.currentTime);
      gg._g.gain.setTargetAtTime(0.13, c.currentTime, 0.08);
    }
  }
  function driveStop(gg) {
    gg._drive = false;
    var c = zmoCtx();
    if (gg._g && c) {
      gg._g.gain.cancelScheduledValues(c.currentTime);
      gg._g.gain.setTargetAtTime(0.0001, c.currentTime, 0.12);
    }
  }
  function zmoRender(gg, ts) {
    var tk = zmoToken(gg); if (!tk) return;
    var x = gg._x0 + 640 * gg._p;
    var y = gg._y0 + (gg._drive && gg._p > 0 && gg._p < 1 ? Math.sin(ts / 45) * 1.6 : 0);
    tk.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")");
  }
  var TREATS = [
    "assets/homework/pg/pg-burger.png?v=1",
    "assets/homework/pg/pg-treat-pizza.png?v=1",
    "assets/homework/pg/pg-treat-icecream.png?v=1",
    "assets/homework/pg/pg-treat-donut.png?v=1",
    "assets/homework/pg/pg-treat-hotdog.png?v=1",
    "assets/homework/pg/pg-treat-popcorn.png?v=1",
    "assets/homework/pg/pg-treat-cake.png?v=1",
    "assets/homework/pg/pg-treat-lolly.png?v=1",
    "assets/homework/pg/pg-treat-apple.png?v=1",
    "assets/homework/pg/pg-treat-pretzel.png?v=1",
    "assets/homework/pg/pg-treat-shake.png?v=1"
  ];
  function popTreat() {
    var c = zmoCtx();
    if (!c) return;
    var on = true;
    try { on = localStorage.getItem("florko_hw_pg_sound") !== "0"; } catch (e) {}
    if (!on) return;
    try {
      if (c.state === "suspended") c.resume();
      var bus = window.HW_SND ? window.HW_SND.bus() : c.destination;
      var t0 = c.currentTime;
      var notes = [660, 880, 1100, 1470];
      for (var i = 0; i < notes.length; i++) {
        var o = c.createOscillator();
        o.type = "triangle";
        o.frequency.value = notes[i];
        var g = c.createGain();
        var t = t0 + i * 0.085;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.13, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
        o.connect(g);
        g.connect(bus);
        o.start(t);
        o.stop(t + 0.32);
      }
    } catch (e) {}
  }
  function zmoArrive(gg) {
    driveStop(gg);
    gg._fin = true;
    var tr = gg.querySelector(".zmo-treat");
    if (tr) {
      var k = Math.floor(Math.random() * TREATS.length);
      if (k === gg._t) k = (k + 1) % TREATS.length;
      gg._t = k;
      var ti = tr.querySelector("image");
      if (ti) ti.setAttribute("href", TREATS[k]);
      tr.setAttribute("opacity", "1");
      tr.classList.remove("is-pop");
      (function (el) {
        requestAnimationFrame(function () {
          requestAnimationFrame(function () { el.classList.add("is-pop"); });
        });
      })(tr);
      popTreat();
    }
    var msg = gg.querySelector(".pg-msg");
    var cnt = gg.querySelector(".zmo-trips") || gg.querySelector(".zcar-trips");
    var t = (parseInt(cnt && cnt.textContent, 10) || 0) + 1;
    if (cnt) cnt.textContent = String(Math.min(t, 3));
    if (t >= 3) { if (msg) { msg.textContent = "Три поездки! Ты настоящий водитель!"; msg.hidden = false; } return; }
    if (msg) msg.hidden = false;
    setTimeout(function () {
      gg._fin = false; gg._p = 0;
      if (msg) msg.hidden = true;
      zmoRender(gg, 0);
    }, 1600);
  }
  var ZMO_LAST = 0;
  function zmoLoop(ts) {
    var dt = ZMO_LAST ? Math.min(0.05, (ts - ZMO_LAST) / 1000) : 0;
    ZMO_LAST = ts;
    var els = document.querySelectorAll(".zmo-game, .zcar-game");
    for (var i = 0; i < els.length; i++) {
      var gg = els[i];
      zmoBase(gg);
      if (gg._fin) continue;
      if (gg._drive) {
        gg._p = Math.min(1, gg._p + dt / 4.5);
        if (gg._p >= 1) { zmoRender(gg, ts); zmoArrive(gg); continue; }
      }
      zmoRender(gg, ts);
    }
    requestAnimationFrame(zmoLoop);
  }
  requestAnimationFrame(zmoLoop);
  document.addEventListener("pointerdown", function (e) {
    var b = e.target && e.target.closest ? e.target.closest(".zcar-btn") : null;
    if (!b) return;
    var gg = b.closest(".zmo-game") || b.closest(".zcar-game");
    if (!gg || gg._fin) return;
    e.preventDefault();
    try { b.setPointerCapture(e.pointerId); } catch (err) {}
    b.classList.add("is-pressing");
    driveStart(gg);
  }, true);
  ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (ev) {
    document.addEventListener(ev, function (e) {
      var b = e.target && e.target.closest ? e.target.closest(".zcar-btn") : null;
      if (!b) return;
      b.classList.remove("is-pressing");
      var gg = b.closest(".zmo-game") || b.closest(".zcar-game");
      if (gg) driveStop(gg);
    }, true);
  });
  function tigPlay(box, cub) {
    var on = true;
    try { on = localStorage.getItem("florko_hw_pg_sound") !== "0"; } catch (e) {}
    if (!on) return;
    try {
      if (!box._growl) { box._growl = new Audio("assets/homework/snd/tiger-growl.mp3"); box._growl.preload = "auto"; }
      var a = box._growl;
      if (box._gt) { clearTimeout(box._gt); box._gt = 0; }
      a.currentTime = 0;
      a.volume = cub ? 0.35 : 0.9;
      try { a.preservesPitch = false; a.mozPreservesPitch = false; a.webkitPreservesPitch = false; } catch (e) {}
      a.playbackRate = cub ? 1.45 : 1;
      a.play();
      box._gt = setTimeout(function () { try { a.pause(); a.currentTime = 0; } catch (e) {} }, 3500);
    } catch (e) {}
  }
  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target.closest(".tig-img") : null;
    if (!t) return;
    var box = t.closest(".tig-game"); if (!box) return;
    tigPlay(box, t.classList.contains("tig-cub"));
  });
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) return;
    document.querySelectorAll(".tig-game").forEach(function (gg) {
      if (gg._growl) { try { gg._growl.pause(); gg._growl.currentTime = 0; } catch (e) {} }
    });
  });
  document.addEventListener("click", function (e) {
    var w = e.target && e.target.closest ? e.target.closest(".taf-w") : null;
    if (!w) return;
    if (w.classList.contains("is-out")) return;
    if (w.getAttribute("data-ok") === "1") {
      w.classList.add("is-out");
      var bx = w.closest(".taf-box"); if (!bx) return;
      if (bx.querySelectorAll(".taf-w.is-out").length === bx.querySelectorAll(".taf-w[data-ok]").length) {
        var m = bx.querySelector(".taf-msg"); if (m) m.hidden = false;
      }
    } else {
      w.classList.add("is-bad");
      setTimeout(function () { w.classList.remove("is-bad"); }, 600);
    }
  });
  if (window.__reRenderLessonR) window.__reRenderLessonR();
})();
