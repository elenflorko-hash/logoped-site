/* Занятие 2 (звук [С]) — тексты по пособию, подключается после homework-games.js */
(function () {
  window.ZVUKI_C = window.ZVUKI_C || {};
  var L2 = [];
  function row(n, name, inner) {
    return '<li class="l8-task" data-l8="' + n + '"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">' + n + '</span><p class="l8-task__name">' + name + '</p></div><div class="l8-speech">' + inner + '</div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>';
  }
  function mk(n, name, inner) {
    n = L2.length + 1;
    return row(n, name, inner);
  }
  L2.push(mk(2, 'Повтори, прочитай слоги и цепочки слогов.',
     '<div class="l8-cols"><div><b>аса</b></div><div>са &mdash; аса</div><div><b>осо</b></div><div>со &mdash; осо</div><div><b>усу</b></div><div>су &mdash; усу</div><div><b>исы</b></div><div>сы &mdash; исы</div></div>'));
  L2.push(mk(3, 'Повтори, прочитай слова.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-cols l8-cols--3"><div><b>СА</b><br>оса &middot; коса &middot; лиса<br>гусак &middot; досада<br>колбаса &middot; полоса<br>посадка &middot; касатка<br>роса</div><div><b>СО</b><br>кусок &middot; высок &middot; песок<br>носок &middot; колесо<br>фасоль &middot; подсолнух<br>брусника &middot; бросок<br>рассольник</div><div><b>СУ, СЫ</b><br>плясун &middot; посуда &middot; весы<br>косынка &middot; посылка<br>рисунок &middot; барсук<br>рассудок &middot; рассыпать<br>трусы</div></div><p class="l8-sub"><b>б)</b></p><div class="l8-cols l8-cols--3"><div><b>СА</b><br>касса &middot; <u>пьеса</u><br><u>трасса</u> &middot; крыса</div><div><b>О</b><br>мясо &middot; особняк<br>косолапый &middot; мусор</div><div><b>У, СЫ</b><br>бусы &middot; <u>посылать</u><br><u>выписывать</u> &middot; рельсы</div></div><p class="l8-wordline">Слова под чертой содержат труднопроизносимые сочетания согласных.</p>'));
  L2.push(mk(4, 'Измени слово: один &mdash; много.',
    '<div class="l8-cols l8-cols--3"><div>оса &mdash; <b>осы</b></div><div>ус &mdash; <b>усы</b></div><div>лес &mdash; <b>леса</b></div><div>коса &mdash; ...</div><div>нос &mdash; ...</div><div>колесо &mdash; ...</div><div>лиса &mdash; ...</div><div>волос &mdash; ...</div><div>голос &mdash; ...</div><div>полоса &mdash; ...</div><div>кокос &mdash; ...</div><div>пояс &mdash; ...</div><div>касса &mdash; ...</div><div>ананас &mdash; ...</div><div>парус &mdash; ...</div><div>пьеса &mdash; ...</div><div>фокус &mdash; ...</div><div>адрес &mdash; ...</div></div>'));
  L2.push(mk(5, '&laquo;Назови ласково&raquo;. Измени слово по образцу.',
    '<div class="l8-cols"><div>лес &mdash; <b>лесок</b></div><div>мыс &mdash; <b>мысок</b></div><div>пояс &mdash; ...</div><div>квас &mdash; ...</div><div>колос &mdash; ...</div><div>волос &mdash; ...</div><div>голос &mdash; ...</div><div>адрес &mdash; ...</div></div>'));
  L2.push(mk(6, 'Прочитай, повтори предложения.',
    '<p class="l8-sub"><b>а)</b></p><p>По лесу бегает лиса.</p><p>На полке сухая посуда.</p><p>У сома длинные усы.</p><p>Дети несут песок.</p><p>У самоката два колеса.</p><p>Софья и Саня умеют писать.</p><p>У Сони косынка на волосах.</p><p>Савва любит суп рассольник.</p><p class="l8-sub"><b>б)</b></p><p>Для супа надо фасоль и мясо.</p><p>Алиса посылает посылку.</p><p>У Анфисы длинные волосы.</p><p>Инесса выписывает буквы.</p><p>Самолёт летит высоко над лесом.</p><p>Собака любит мясо и колбасу.</p><p>Лариса рисует касатку.</p><p>У актрисы тоненький голос.</p>'));
  L2.push(mk(7, 'Изменяй предложения.',
    '<p><b>Я куплю колбасу.</b> Он... Она... Мы... Вы... Они...</p><p><b>Я буду высоким.</b> &mdash; Он... Она... Мы... Вы... Они...</p><p>Я сыплю песок. &mdash; ...</p><p>Я посылаю посылку. &mdash; ...</p><p>Я рисую посуду. &mdash; ...</p><p>Я рассыпал фасоль. &mdash; ...</p>'));
  L2.push(mk(8, 'Повтори чистоговорки.',
    '<p class="l8-sub"><b>а)</b></p><p class="l8-poem">Са-са-са, вот летит оса.<br>Су-су-су, я поймал осу.<br>Са-са-са, в банке у меня оса.<br>Сы-сы-сы, а у Сани нет осы.</p><p class="l8-sub"><b>б)</b></p><p class="l8-poem">Са-са-са, ходит хитрая лиса.<br>Сы-сы-сы, будут детки у лисы.<br>Са-са-са, норку будет рыть лиса.<br>Су-су-су, нарисую я лису.</p>'));
  L2.push(mk(9, 'Придумай предложение с данными словами.',
    '<p><b>Пример:</b> Софья, фасоль &mdash; Софья посадила фасоль.</p><div class="l8-cols l8-cols--3"><div>Соня, колбаса</div><div>Саня, носок</div><div>Алиса, посуда</div><div>Лариса, рисунок</div><div>Анфиса, косынка</div><div>Раиса, актриса</div></div>'));
  L2.push(mk(11, 'Доскажи слово в рифму.',
    '<p class="l8-poem">Я видел утку и лису,<br>Что пироги пекли в ...</p><p class="l8-poem">Пришли барсук и буртук,<br>Но не смогли открыть ...</p><p class="l8-poem">Чудак играл на рояле в четыре руки,<br>Растили в огороде одни ...</p><p class="l8-poem">Шла кукушка мимо сада,<br>Поклевала всю ...</p><p class="l8-poem">За тушканчиком целый отряд,<br>Сто пятнадцать мышиных ...</p><p class="l8-poem">Так держи меня сильней,<br>Чтоб не выпасть из ...</p><p class="l8-wordline"><b>Слова:</b> лесу &middot; сундук &middot; сорняки &middot; рассаду &middot; солдат &middot; саней</p>'));
  L2.push(mk(13, 'Помоги Соне найти слова со звуком [с]. Раскрась только те картинки, в названиях которых есть звук [с].',
    '<div class="l8-heropics"><img src="assets/homework/l2/l213-sonya.png" alt="Соня с леечкой и белка на дереве" loading="lazy"></div><div class="l8-pics"><figure data-c="0"><img src="assets/homework/l2/l213-baton.png" alt="батон" loading="lazy"></figure><figure data-c="1"><img src="assets/homework/l2/l213-kolbasa.png" alt="колбаса" loading="lazy"></figure><figure data-c="0"><img src="assets/homework/l2/l213-volk.png" alt="волк" loading="lazy"></figure><figure data-c="1"><img src="assets/homework/l2/l213-lisitsa.png" alt="лисица" loading="lazy"></figure></div><p class="l8-wordline"><b>Ответ:</b> раскрашиваем &mdash; колбаса, лисица (в них есть звук [с]).</p>'));
  window.ZVUKI_C["2"] = L2.join("");
  var L3 = [];
  function mk3(name, inner) { return row(L3.length + 1, name, inner); }
  L3.push(mk3('Повтори, прочитай слоги и цепочки слогов.',
    '<div class="l8-grid" style="grid-template-columns:repeat(2,auto)"><div>ас</div><div>ас &mdash; ос &mdash; ус</div><div>ос</div><div>ис &mdash; ус &mdash; ос</div><div>ус</div><div>ус &mdash; ас &mdash; ис</div><div>ис</div><div>ос &mdash; ис &mdash; ас</div></div>'));
  L3.push(mk3('Повтори, прочитай слова.',
    '<div class="l8-cols l8-cols--4"><div><b>ас, яс</b><br>квас<br>палас<br>класс<br>ананас<br><u>пояс</u><br><u>компас</u><br><u>матрас</u><br>каркас<br>контрабас<br>тарантас</div><div><b>ос, ёс</b><br>нос<br>кокос<br>овёс<br>колос<br>волос<br><u>лотос</u><br><u>трос</u><br>матрос<br>абрикос<br>термос</div><div><b>ус, юс</b><br>вкус<br>кактус<br>минус<br>фокус<br>глобус<br><u>автобус</u><br><u>полюс</u><br>парус<br>ребус<br>троллейбус</div><div><b>ис, ыс, ес</b><br>мыс<br>дефис<br>лес<br>навес<br>деликатес<br><u>теннис</u><br><u>редис</u><br>интерес<br>компресс<br>адрес</div></div>'));
  L3.push(mk3('Прочитай, повтори предложения.',
    '<p>У нас будет палас.</p><p>У вас будет ананас.</p><p>Денис пьёт квас.</p><p>Влас поливает кактус.</p><p>Минус и дефис одинаковые.</p><p><u>Борис крутит глобус.</u></p><p>Барбос катает кокос.</p><p>Тарас кладёт трос в тарантас.</p>'));
  L3.push(mk3('Изменяй предложения.',
    '<p><b>Я надену пояс.</b> Он... Она... Мы... Вы... Они...</p><p><b><u>Я поливаю кактус и фикус.</u></b></p><p><b><u>Я жду автобус или троллейбус.</u></b></p><p><b>Я беру компас в лес.</b></p>'));
  L3.push(mk3('Повтори и выучи чистоговорки.',
    '<p class="l8-poem">Ас-ас-ас, на полу лежит палас.<br>Ёс-ёс-ёс, квас я в комнату понёс.<br>Ос-ос-ос, под ноги попал кокос.<br>Ас-ас-ас, вылил квас я на палас.</p>'));
  L3.push(mk3('Замени последний звук в слове на звук [с]. Какое новое слово получилось? Напиши его.',
    '<div class="l8-cols l8-cols--3"><div>век &mdash; <b>вес</b><br>пёк &mdash; ____<br>лик &mdash; ____<br>бак &mdash; ____<br>лев &mdash; ____</div><div>бег &mdash; <b>бес</b><br>нож &mdash; ____<br>голод &mdash; ____<br>покой &mdash; ____<br>квак &mdash; ____</div><div>рот &mdash; <b>рос</b><br>ответ &mdash; ____<br>таран &mdash; ____<br>Рим &mdash; ____<br>труд &mdash; ____</div></div><p class="l8-wordline"><b>Образцы:</b> век &mdash; вес, бег &mdash; бес, рот &mdash; рос.</p>'));
  L3.push(mk3('Доскажи слово в рифму.',
    '<p class="l8-poem">Ас-ас-ас, пьёт Никита сладкий ...</p><p class="l8-poem">Ас-ас-ас, идёт Володя в первый ...</p><p class="l8-poem">Ос-ос-ос, отморозил Ваня ...</p><p class="l8-poem">Ос-ос-ос, ставим чашки на ...</p><p class="l8-poem">Ус-ус-ус, сладкий у арбуза ...</p><p class="l8-poem">Ес-ес-ес, улетели соввы в ...</p><p class="l8-wordline"><b>Слова:</b> квас &middot; класс &middot; нос &middot; поднос &middot; вкус &middot; лес</p>'));
  L3.push(mk3('Придумай предложения с данными словами.',
    '<p><b>Пример:</b> на пояс &mdash; <i>Денис поставил руки на пояс.</i></p><div class="l8-cols l8-cols--3"><div>на вкус</div><div>в лес</div><div>под палас</div><div>на теннис</div><div>в автобус</div><div>под навес</div><div>на поднос</div><div>в класс</div><div>под кактус</div></div>'));
  L3.push(mk3('Рассмотри картинку и найди предметы со звуком [с]. Скажи, что неправильно нарисовал художник.',
     '<div class="l8-heropics l8-heropics--wide"><img src="assets/homework/l3/l314-hudozhnik.png" alt="Картинка для задания: поляна, мальчик-матрос на полосатом лежаке, ель с шишками и ананасом, кактус, озеро, автобус и трамвай" loading="lazy"></div><p><b>Что со звуком [с]? Найди на картинке и нажми на слово &mdash; правильное загорится зелёным:</b></p><div class="l8-chips"><span class="l8-chip" data-c="1">матрос</span><span class="l8-chip" data-c="0">ромашки</span><span class="l8-chip" data-c="1">автобус</span><span class="l8-chip" data-c="0">бабочки</span><span class="l8-chip" data-c="1">кактус</span><span class="l8-chip" data-c="0">облака</span><span class="l8-chip" data-c="1">кусты</span><span class="l8-chip" data-c="0">ели</span><span class="l8-chip" data-c="0">шишки</span><span class="l8-chip" data-c="0">трамвай</span><span class="l8-chip" data-c="0">ремень</span><span class="l8-chip" data-c="0">озеро</span><span class="l8-chip" data-c="0">дорога</span></div><p><b>А что художник нарисовал неправильно? Нажми на ошибку:</b></p><div class="l8-chips"><span class="l8-chip" data-c="0">шезлонг</span><span class="l8-chip" data-c="1">ананас</span><span class="l8-chip" data-c="0">озеро</span><span class="l8-chip" data-c="1">кактус</span><span class="l8-chip" data-c="0">облака</span></div><p class="l8-wordline"><b>Ответ:</b> художник ошибся &mdash; ананас нарисовал на ёлке, а ананасы растут на пальме; кактус в нашем лесу не растёт, он из пустыни. Предметы со звуком [с]: матрос, автобус, кактус, кусты.</p>'));
  window.ZVUKI_C["3"] = L3.join("");
  var L4 = [];
  function mk4(name, inner) { return row(L4.length + 1, name, inner); }
  L4.push(mk4('Повтори, прочитай цепочки слогов.',
    '<div class="l8-grid" style="grid-template-columns:repeat(2,auto)"><div>са &mdash; сы &mdash; су</div><div>ас &mdash; ус &mdash; ис</div><div>со &mdash; су &mdash; са</div><div>ус &mdash; ос &mdash; ас</div><div>сы &mdash; са &mdash; со</div><div>ос &mdash; ис &mdash; ус</div><div>су &mdash; со &mdash; сы</div><div>ис &mdash; ас &mdash; ос</div></div>'));
  L4.push(mk4('Выполни слоговые упражнения. Выделенный слог &mdash; ударный.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-cols l8-cols--4"><div><b>ка</b>са<br>ка<b>са</b><br>каса<b>са</b></div><div><b>со</b>ко<br>со<b>ко</b><br>сосо<b>ко</b></div><div><b>су</b>су<br>су<b>су</b><br>сусу<b>су</b></div><div><b>сы</b>сы<br>сы<b>сы</b><br>сысы<b>сы</b></div></div><p class="l8-sub"><b>б)</b></p><div class="l8-cols l8-cols--4"><div><b>ка</b>су<br>ка<b>су</b><br>каса<b>су</b></div><div><b>су</b>сы<br>су<b>сы</b><br>сусу<b>сы</b></div><div><b>сы</b>са<br>сы<b>са</b><br>сысы<b>са</b></div><div><b>су</b>со<br>су<b>со</b><br>сусу<b>со</b></div></div>'));
  L4.push(mk4('Посчитай предметы от 1 до 5.',
    '<p><b>Пример:</b> <i>один кокос, два кокоса, три кокоса</i></p><div class="l8-cols"><div><b>а)</b> кокос<br>компас<br><u>колесо</u><br><u>вопрос</u></div><div><b>б)</b> <u>фокус с ананасом</u><br><u>полосатый палас</u><br><u>поднос с посудой</u><br><u>сухой абрикос</u></div></div>'));
  L4.push(mk4('Прочитай, повтори предложения.',
     '<p>Алиса входит в класс.</p><p>Соня посадит кактус.</p><p>Денис кусает кокос.</p><p><u>Деликатес солёный на вкус.</u></p><p>Дети несут поднос в класс.</p><p><u>Надо написать плюс или минус.</u></p><p><u>Анфиса делает компресс Сане.</u></p><p>Тарас не помнит адрес Бориса.</p>'));
  L4.push(mk4('Изменяй предложения.',
     '<p><b>Я посолЮ суп и салат.</b> Он... Она... Мы... Вы... Они...</p><p><b>Я откусываю кусок деликатеса.</b></p><p><u>Я умею сам сойти вниз.</u></p><p>Я солю ананасовый сок в термос.</p>'));
  L4.push(mk4('Продолжи предложение по образцу.',
     '<p><b>Пример:</b> <i>Мама варит суп из риса, будет рисовый суп.</i></p><p>Соня выжимает сок из ананаса, будет ...</p><p>Анфиса варит суп с фасолью, будет ...</p><p>Тарас делает полку для посуды, будет ...</p><p><u>Денис покупает платок для носа, будет ...</u></p><p>Софья готовит салат с сыром, будет ...</p><p>Борис покупает сахар в виде песка, будет ...</p><p>Соня выжимает сок из абрикосов, будет ...</p><p>Мама шьёт сарафан из ткани в полоску, будет ...</p><p>Лариса готовит торт с кокосом, будет ...</p>'));
  L4.push(mk4('Прочитай, повтори слова. Найди общее у этих слов.',
     '<p><b>Пример:</b> <i>мясо, кокос, ананас &mdash; съедобное.</i></p><div class="l8-cols"><div><b>а)</b> пояс, косынка, сапоги<br>минус, плюс, дефис<br>Алиса, Соня, Денис<br>судак, сом, палтус<br>кактус, фикус, подсолнух</div><div><b>б)</b> санки, теннис, тетрис<br>Тарас, Саня, Борис<br>сало, сарделька, колбаса<br>матрос, санитар, десантник<br>самокат, автобус, троллейбус</div></div>'));
  L4.push(mk4('Выучи скороговорки.',
      '<p class="l8-poem">У Саньки новенькие санки.<br>Мы гуляли в лесу и увидели лису.</p><p class="l8-poem"><u>Оса боса и без пояса.</u><br><u>Сухой сук нёс барсук.</u></p>'));
  L4.push(mk4('Что изображено на картинках? Подбери пары картинок из разных столбиков и объясни, почему ты их выбрал.',
      '<p class="l8-pairs__hint"><b>Пример:</b> собака и мясо &mdash; <i>Собака любит есть мясо.</i> Нажми карточку в левом столбике, а затем подходящую в правом. Получившуюся пару проговори, выделяя звук [с].</p>' +
      '<div class="l8-pairs" data-done="Молодец! Все пары собраны. Проговори каждое предложение ещё раз, выделяя звук [с].">' +
      '<div class="l8-pairs__col" data-col="A">' +
      '<button type="button" class="pair" data-pair="dog" data-word="собака"><img src="assets/homework/l4z/z4_sobaka.png" alt="собака" loading="lazy"><span class="pair__cap">собака</span></button>' +
      '<button type="button" class="pair" data-pair="compass" data-word="компас"><img src="assets/homework/l4z/z4_kompas.png" alt="компас" loading="lazy"><span class="pair__cap">компас</span></button>' +
      '<button type="button" class="pair" data-pair="dress" data-word="платье"><img src="assets/homework/l4z/z4_plate.png" alt="платье" loading="lazy"><span class="pair__cap">платье</span></button>' +
      '<button type="button" class="pair" data-pair="tram" data-word="трамвай"><img src="assets/homework/l4z/z4_tramvai.png" alt="трамвай" loading="lazy"><span class="pair__cap">трамвай</span></button>' +
      '</div>' +
      '<div class="l8-pairs__col" data-col="B">' +
      '<button type="button" class="pair" data-pair="compass" data-word="лес" data-say="Компа<span class=&quot;zs&quot;>с</span> помогает найти короткий путь в лесу."><img src="assets/homework/l4z/z4_les.png" alt="лес" loading="lazy"><span class="pair__cap">лес</span></button>' +
      '<button type="button" class="pair" data-pair="tram" data-word="колесо" data-say="У трамвая четыре колё<span class=&quot;zs&quot;>с</span>а."><img src="assets/homework/l4z/z4_koleso.png" alt="колесо" loading="lazy"><span class="pair__cap">колесо</span></button>' +
      '<button type="button" class="pair" data-pair="dog" data-word="мясо" data-say="<span class=&quot;zs&quot;>С</span>обака любит есть мясо."><img src="assets/homework/l4z/z4_myaso.png" alt="мясо" loading="lazy"><span class="pair__cap">мясо</span></button>' +
      '<button type="button" class="pair" data-pair="dress" data-word="ремень" data-say="Платье <span class=&quot;zs&quot;>с</span> поясом."><img src="assets/homework/l4z/z4_remen.png" alt="ремень" loading="lazy"><span class="pair__cap">ремень</span></button>' +
      '</div></div>' +
      '<ol class="l8-pairs__out"></ol>' +
      '<button type="button" class="l8-pairs__reset">Заново</button>'));
  window.ZVUKI_C["4"] = L4.join("");
  var L5 = [];
  function mk5(n, name, inner) { return row(n, name, inner); }
  L5.push(mk5(1, 'Повтори, прочитай слоги по столбикам и строчкам.',
    '<div class="l8-grid" style="grid-template-columns:repeat(5,auto)"><div>ска<br>ско<br>ску<br>ски</div><div>ста<br>сто<br>сту<br>сты</div><div>сма<br>смо<br>сму<br>смы</div><div>сва<br>сво<br>сву<br>свы</div><div>спа<br>спо<br>спу<br>спы</div><div>сна<br>сно<br>сну<br>сны</div><div>сла<br>сло<br>слу<br>слы</div><div>сра<br>сро<br>сру<br>сры</div><div>стра<br>стро<br>стру<br>стры</div><div>спра<br>спро<br>спру<br>спры</div></div>'));
  L5.push(mk5(2, 'Повтори, прочитай цепочки слогов.',
    '<div class="l8-grid l8-grid--chain"><div>ска &mdash; ско &mdash; ску<br>ску &mdash; ски &mdash; ска</div><div>сто &mdash; сту &mdash; сты<br>сты &mdash; сту &mdash; сто</div><div>сму &mdash; сма &mdash; смы<br>смо &mdash; смy &mdash; сма</div><div>свы &mdash; сва &mdash; сво<br>сва &mdash; свы &mdash; свy</div><div>спу &mdash; спы &mdash; спо<br>спа &mdash; спо &mdash; спу</div><div>сно &mdash; сну &mdash; сны<br>сны &mdash; сну &mdash; сна</div><div>сла &mdash; слы &mdash; слу<br>слу &mdash; сло &mdash; сла</div><div>сры &mdash; сру &mdash; сро<br>сра &mdash; сро &mdash; сры</div></div>'));
  L5.push(mk5(3, 'Повтори, прочитай слова.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-cols l8-cols--4"><div>скалка &middot; скандал<br>скамейка &middot; сковородка<br>скорлупа &middot; скорпион</div><div>статуя &middot; стук<br>стакан &middot; студент<br>старик &middot; сторона</div><div>свадьба &middot; свалка<br>сводка &middot; свобода<br>снова &middot; свисток</div><div>спутник &middot; спальня<br>спор &middot; спорт<br>смотр &middot; скафандр</div></div><div class="l8-cols l8-cols--4"><div><b>б)</b><br>слово<br>съёмка<br>сходни<br>словарь</div><div>срок<br>срыв<br>сравнение<br>среда<br>средний</div><div><b>в)</b><br>страх<br>стройка<br>страница<br>справка<br>стрела</div><div>страна<br>струя<br>строка<br>страничка</div></div>'));
  L5.push(mk5(4, 'Повтори, прочитай предложения.',
    '<p class="l8-sub"><b>а)</b></p><p>Слава спит спокойно.</p><p>Вот стоит высокая статуя.</p><p>У Алисы и Дениса будет свадьба.</p><p>Студенты съели по две слойки.</p><p>Снова написали сводки погоды.</p><p>Анфиса сходит с лодки по сходням.</p><p class="l8-sub"><b>б)</b></p><p>На стадионе идут соревнования.</p><p>Соня идёт на свадьбу своей подруги.</p><p>Студенты съели по две слойки.</p><p>Анфиса стирает свитер и скатерть.</p><p>Строители строят стадион.</p><p>В старой усадьбе бывает странный скрип.</p>'));
  L5.push(mk5(5, '&laquo;Один &mdash; много&raquo;.',
    '<p><b>Пример:</b> слабый след &mdash; <b>слабые следы</b></p><p class="l8-sub"><b>а)</b></p><div class="l8-cols l8-cols--2"><div>высокая скала &mdash; ...</div><div>сухой стакан &mdash; ...</div><div>светлая спальня &mdash; ...</div><div>сладкая слойка &mdash; ...</div><div>сломанная скамейка &mdash; ...</div></div><p class="l8-sub"><b>б)</b></p><div class="l8-cols l8-cols--2"><div>свободный студент &mdash; ...</div><div>старый снаряд &mdash; ...</div><div>полосатый свитер &mdash; ...</div><div>усатый старик &mdash; ...</div><div>светлая скатерть &mdash; ...</div></div>'));
  L5.push(mk5(6, '&laquo;Назови ласково&raquo;. Измени слово по образцу.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-cols l8-cols--2"><div>стол &mdash; <b>столик</b></div><div>слон &mdash; ...</div><div>снаряд &mdash; ...</div><div>словарь &mdash; ...</div></div><p class="l8-sub"><b>б)</b></p><div class="l8-cols l8-cols--2"><div>скорлупа &mdash; <b>скорлупка</b></div><div>сторона &mdash; ...</div><div>свеча &mdash; ...</div><div>стрела &mdash; ...</div></div>'));
  L5.push(mk5(7, 'Изменяй предложения.',
    '<p><b>Я ставлю стакан на стол. Он... Она... Мы... Вы... Они...</b></p><p>Я стою слева от Светы. &mdash; ...</p><p>Я стану самым смелым. &mdash; ...</p><p>Я смотрю на светофор. &mdash; ...</p><p>Я спорю с Анфисой. &mdash; ...</p><p>Я толкнул санки в сугроб. &mdash; ...</p>'));
  L5.push(mk5(8, '&laquo;Сказки наоборот&raquo;. Один говорит правду, а другой &mdash; наоборот.',
    '<p><b>Пример:</b> Один солдат трусливый, а другой &mdash; смелый.</p><p>Лук горький, а сахар ...</p><p>Лёв сильный, а котёнок ...</p><p>Куст низкий, а деревце ...</p><p>У Кати волосы тёмные, а у Вали ...</p><p>У Вити сумка новая, а у Тараса ...</p><p>Слава обычно голодный, а после обеда ...</p><p>Бельё после стирки мокрое, а потом ...</p><p class="l8-wordline"><b>Слова:</b> сладкий &middot; слабый &middot; высокое &middot; светлые &middot; старая &middot; сильный &middot; сухое</p>'));
  L5.push(mk5(12, 'Выучи скороговорки.',
    '<p class="l8-poem">Сел Слава сало,<br>да сала было мало.</p><p class="l8-poem">Угощает Соня нас,<br>наливает сладкий квас.</p>'));
  var HALF = [
    { id: 'stol', w: '<span class="zs">С</span>тол' },
    { id: 'svetofor', w: '<span class="zs">С</span>ветофор' },
    { id: 'vedro', w: 'Ведро' },
    { id: 'skameyka', w: '<span class="zs">С</span>камейка' },
    { id: 'skulptura', w: '<span class="zs">С</span>кульптура' }
  ];
  function halvesGame() {
    var s = '<p class="l8-pairs__hint"><b>Что нарисовано на картинках?</b> Картинки из пособия &mdash; у каждой не хватает правой половинки. Нажми на картинку, а затем найди её половинку среди карточек внизу &mdash; они перепутаны. Собери картинку, назови слово, выделяя звук [с], и раскрась предмет.</p>';
    s += '<div class="l8-halves" data-done="Молодец! Все предметы собраны. Проговори каждое слово ещё раз, выделяя звук [с].">';
    s += '<div class="l8-halves__stage">';
    for (var i = 0; i < HALF.length; i++) {
      var h = HALF[i];
      s += '<div class="h-board" data-item="' + h.id + '"><span class="h-pair"><img class="h-left" src="assets/homework/l5c/z5_' + h.id + '_l.png?v=3" alt="половинка картинки"><img class="h-right" src="assets/homework/l5c/z5_' + h.id + '_l.png?v=3" alt=""></span><span class="h-word">' + h.w + '</span></div>';
    }
    s += '</div><div class="l8-halves__bank">';
    var bk = HALF.slice(0);
    for (var j = bk.length - 1; j > 0; j--) { var k = Math.floor(Math.random() * (j + 1)); var t = bk[j]; bk[j] = bk[k]; bk[k] = t; }
    for (var q = 0; q < bk.length; q++) {
      s += '<button type="button" class="h-piece" data-item="' + bk[q].id + '"><img class="h-flip" src="assets/homework/l5c/z5_' + bk[q].id + '_l.png" alt="половинка"></button>';
    }
    s += '</div><ol class="l8-halves__out"></ol><button type="button" class="l8-pairs__reset">Заново</button></div>';
    return s;
  }
  L5.push(mk5(16, '&laquo;Тропинка звука [С]&raquo;. Нажимай на карточки и называй слова, выделяя звук [с].', tropinkaGame([
    ['скалка', 'стакан', 'спутник', 'стрела', 'скамейка'],
    ['сковорода', 'скафандр', 'скорлупа', 'словарь', 'скалка'],
    ['спутник', 'стакан', 'стрела', 'скамейка', 'сковорода'],
    ['скафандр', 'скорлупа', 'скалка', 'спутник', 'стакан'],
    ['стрела', 'скамейка', 'словарь', 'сковорода', 'скафандр']
  ], false, { dir: 'l5', pre: 't5-', map: { 'скалка': 'skalka', 'скамейка': 'skam2', 'сковорода': 'skovoroda', 'стакан': 'stakan', 'спутник': 'sputnik', 'скафандр': 'skafandr', 'стрела': 'strela', 'словарь': 'slovar', 'скорлупа': 'skorlupa' } })));
  window.ZVUKI_C["5"] = L5.join("");
  (function () {
    var cur = null;
    document.addEventListener("click", function (e) {
      if (!e.target || !e.target.closest) return;
      var box = e.target.closest(".l8-halves"); if (!box) return;
      if (e.target.closest(".l8-pairs__reset")) {
        var bs = box.querySelectorAll(".h-board");
        for (var i = 0; i < bs.length; i++) { bs[i].classList.remove("is-done"); bs[i].classList.remove("is-sel"); bs[i].classList.remove("is-bad"); }
        var ps = box.querySelectorAll(".h-piece");
        for (var k = 0; k < ps.length; k++) ps[k].classList.remove("is-used");
        var ro = box.querySelector(".l8-halves__out"); if (ro) ro.innerHTML = "";
        cur = null;
        return;
      }
      var board = e.target.closest(".h-board");
      if (board) {
        if (board.classList.contains("is-done")) return;
        if (cur === board) { board.classList.remove("is-sel"); cur = null; return; }
        if (cur) cur.classList.remove("is-sel");
        board.classList.add("is-sel"); cur = board;
        return;
      }
      var piece = e.target.closest(".h-piece");
      if (!piece || piece.classList.contains("is-used")) return;
      if (!cur) {
        piece.classList.add("is-bad");
        setTimeout(function () { piece.classList.remove("is-bad"); }, 500);
        return;
      }
      if (cur.getAttribute("data-item") === piece.getAttribute("data-item")) {
        cur.classList.remove("is-sel"); cur.classList.add("is-done");
        piece.classList.add("is-used");
        var out = box.querySelector(".l8-halves__out");
        var word = cur.querySelector(".h-word");
        if (out && word) {
          var li = document.createElement("li");
          li.innerHTML = "<b>" + word.innerHTML + "</b> &mdash; собрал!";
          out.appendChild(li);
        }
        cur = null;
        if (out && box.querySelectorAll(".h-board").length === box.querySelectorAll(".h-board.is-done").length) {
          var fin = document.createElement("li");
          fin.className = "l8-halves__done";
          fin.innerHTML = box.getAttribute("data-done") || "Молодец!";
          out.appendChild(fin);
        }
      } else {
        var b = cur, p = piece;
        b.classList.add("is-bad"); p.classList.add("is-bad");
        setTimeout(function () { b.classList.remove("is-bad"); p.classList.remove("is-bad"); }, 550);
      }
    });
  })();
  var L6 = [];
  function mk6(n, name, inner) { return row(n, name, inner); }
  L6.push(mk6(1, 'Повтори, прочитай слоги по столбикам и строчкам.',
    '<div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(4,auto)"><div>аспа<br>оспо<br>услу<br>испы</div><div>аста<br>осто<br>усту<br>исты</div><div>аска<br>оско<br>уску<br>иски</div><div>асма<br>осмо<br>усму<br>исмы</div><div>асна<br>осно<br>усну<br>исны</div><div>асва<br>осво<br>усву<br>исвы</div><div>асла<br>осло<br>услу<br>ислы</div><div>асра<br>осро<br>усру<br>исры</div></div>'));
  L6.push(mk6(2, 'Повтори, прочитай цепочки слогов.',
    '<div class="l8-grid l8-grid--chain"><div>са &mdash; аспа<br>ко &mdash; оспо<br>су &mdash; услу<br>сы &mdash; испы</div><div>са &mdash; асма<br>со &mdash; осмо<br>су &mdash; усму<br>сы &mdash; исмы</div></div>'));
  L6.push(mk6(3, 'Повтори, прочитай слова.',
    '<div class="l8-cols l8-cols--4"><div>паста<br>лакса<br>масло<br>пастух<br>асфальт<br>баскетбол<br>насморк<br>монастырь<br>кастрюля<br>пластырь</div><div>восток<br>восход<br>Москва<br>остановка<br>остаток<br>воспитание<br>росток<br>остров<br>простуда<br>кроссворд</div><div>капуста<br>колосок<br>пустыня<br>испуг<br>пистолет<br>невеста<br>лепесток<br>кресло<br>ястреб<br>эстрада</div><div>пляска<br>коляска<br>весна<br>тесто</div></div>'));
  L6.push(mk6(4, '&laquo;Один &mdash; много&raquo;.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-cols l8-cols--2"><div>кусок &mdash; <b>куски</b></div><div>маска &mdash; ...</div><div>лекало &mdash; ...</div><div>лист &mdash; ...</div><div>куст &mdash; ...</div><div>краска &mdash; ...</div></div><p class="l8-sub"><b>б)</b></p><div class="l8-cols l8-cols--2"><div>пустая миска &mdash; <b>пустые миски</b></div><div>плоская каска &mdash; ...</div><div>вкусная паста &mdash; ...</div><div>спелый колосок &mdash; ...</div><div>интересная выставка &mdash; ...</div><div>красная коляска &mdash; ...</div></div>'));
  L6.push(mk6(5, '&laquo;Назови ласково&raquo;.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-cols l8-cols--2"><div>колбаса &mdash; <b>колбаска</b></div><div>полоса &mdash; ...</div><div>искра &mdash; ...</div><div>капуста &mdash; ...</div><div>кастрюля &mdash; ...</div></div><p class="l8-sub"><b>б)</b></p><div class="l8-cols l8-cols--2"><div>остров &mdash; <b>островок</b></div><div>пистолет &mdash; ...</div><div>бисквит &mdash; ...</div><div>кроссворд &mdash; ...</div><div>пескарь &mdash; ...</div></div>'));
  L6.push(mk6(6, 'Прочитай, повтори предложения.',
    '<p>Пастух гонит стадо.</p><p>В миске кислая капуста.</p><p>У моста автобусная остановка.</p><p>Анфиса достала остатак колбасы.</p><p>Денис хватает своей маской.</p><p>Алиса искала место для выступления.</p><p>Руслан листает словарь.</p><p>В Москве много интересных выставок.</p><p>Прасковья поставила тесто на стол.</p><p>У Раисы быстро выросла редиска.</p>'));
  L6.push(mk6(7, 'Изменяй предложения.',
    '<p><b>Я успел на автобус. Он... Она... Мы... Вы... Они...</b></p><p>Я выступаю с Алисой. &mdash; ...</p><p>Я таскаю с собой маску. &mdash; ...</p><p>Я искал в песке леску. &mdash; ...</p>'));
  L6.push(mk6(8, '&laquo;Сказки наоборот&raquo;. Пример: согласный звук &mdash; гласный звук.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-cols l8-cols--2"><div>полная миска &mdash; ...</div><div>сладкий квас &mdash; ...</div><div>высокое место &mdash; ...</div><div>широкий асфальт &mdash; ...</div><div>далёкая остановка &mdash; ...</div><div>жидкий суп &mdash; ...</div></div><p class="l8-sub"><b>б)</b></p><div class="l8-cols l8-cols--2"><div>медленный автобус &mdash; ...</div><div>тупая сабля &mdash; ...</div><div>весёлая маска &mdash; ...</div><div>сложный вопрос &mdash; ...</div><div>храбрый поступок &mdash; ...</div><div>ясная погода &mdash; ...</div></div><p class="l8-wordline"><b>Слова:</b> а) пустая, кислый, низкое, узкий, близкая, густой. б) быстрый, острая, грустная, простой, трусливый, пасмурная.</p>'));
  L6.push(mk6(9, 'Замени звук в середине слова на звук [с]. Какое новое слово получилось? Напиши его.',
    '<div class="l8-cols l8-cols--2"><div>лапка &mdash; <b>ласка</b><br>марка &mdash; ____<br>качка &mdash; ____<br>парта &mdash; ____</div><div>мишка &mdash; <b>миска</b><br>лепка &mdash; ____<br>дочки &mdash; ____<br>килька &mdash; ____</div></div>'));
  L6.push(mk6(10, 'Выучи скороговорку.',
    '<p class="l8-poem">Сало с рисом в красной миске<br>Принесли усатой киске.</p><p class="l8-wordline">С. Жирарева</p>'));
  L6.push(mk6(12, 'Выучи стихотворение.',
    '<p class="l8-poem"><b>Саня и сани</b><br><br>Маленькому Сане<br>Подарили сани.<br>Посмотрите сами:<br>Вот какие сани!</p><p class="l8-poem">Внёс на гору Саня<br>За собою сани.<br>ехал с горки Саня,<br>А на Сане &mdash; сани.</p><p class="l8-wordline">С. Коган</p>'));
  L6.push(mk6(14, 'Прочитай профессию человека. Что надо ему для работы? Лишние слова зачеркни.',
    '<div class="l8-cols l8-cols--2"><div>Писатель<br>Строитель<br>Фокусник<br>Мясник<br>Лесник<br>Садовник<br>Столяр</div><div>листы бумаги, стол, стул, весло<br>мастеров, краска, киструля, каска<br>тесто, эстрада, стакан, столик<br>мясо, тесак, маска, пистолет<br>асфальт, лес, санки, компас<br>сад, рассада, пластырь, санетки<br>доски, весы, брусник, станок</div></div>'));
  L6.push(mk6(15, 'Прочитай вслух только те слова, в которых есть звук [с].',
    '<div class="l8-cols l8-cols--4"><div>восток<br>диван<br>минус<br>песок</div><div>кухня<br>масло<br>место<br>плита</div><div>бисквит<br>комната<br>баскетбол<br>яблоко</div><div>автомобиль<br>невеста<br>выставка<br>восприятие</div></div>'));
  var X6 = [
    { t: 'Посуда', ids: ['pos-miska', 'pos-stakan', 'pos-sapogi', 'pos-kastrulya'], odd: 'pos-sapogi', why: 'Лишние сапоги — это обувь, а не посуда.' },
    { t: 'Овощи', ids: ['ov-ananas', 'ov-kapusta', 'ov-redis', 'ov-svekla'], odd: 'ov-ananas', why: 'Лишний ананас — это фрукт, а не овощ.' },
    { t: 'Мебель', ids: ['meb-krueslo', 'meb-skovoroda', 'meb-stol', 'meb-stul'], odd: 'meb-skovoroda', why: 'Лишняя сковорода — это посуда, а не мебель.' },
    { t: 'Животные', ids: ['zh-nosorog', 'zh-lisa', 'zh-barsuk', 'zh-som'], odd: 'zh-som', why: 'Лишний сом — это рыба, а остальные — звери.' },
    { t: 'Транспорт', ids: ['tr-kolyaska', 'tr-sanki', 'tr-samokat', 'tr-avtobus'], odd: 'tr-avtobus', why: 'Лишний автобус — это общественный транспорт, а остальной транспорт детский.' },
    { t: 'Растения', ids: ['rl-landysh', 'rl-chertopolokh', 'rl-persik', 'rl-podsolnuh'], odd: 'rl-persik', why: 'Лишний персик — это фрукт, а остальные — дикие растения и цветы.' }
  ];
  function extraGame() {
    var h = '<div class="l6-extra">';
    X6.forEach(function (r, i) {
      h += '<div class="x-row" data-i="' + i + '" data-why="' + r.why + '">';
      r.ids.forEach(function (id) {
        h += '<button type="button" class="x-card' + (id === r.odd ? ' x-card--odd' : '') + '" data-id="' + id + '"><img src="assets/homework/l6/' + id + '.png" alt="" loading="lazy"></button>';
      });
      h += '</div><p class="x-why" hidden></p>';
    });
    h += '<p class="l6-extra__out" hidden>Молодец! Во всех рядах лишняя картинка найдена.</p>';
    h += '<button type="button" class="l8-btn" data-xreset>Заново</button></div>';
    return h;
  }
  L6.push(mk6(16, 'Что изображено в каждом ряду? Скажи, какая картинка лишняя и почему. Нажимай на лишнюю картинку.', extraGame()));
  (function () {
    document.addEventListener('click', function (e) {
      if (!e.target.closest) return;
      var card = e.target.closest('.x-card');
      if (card) {
        var row = card.closest('.x-row');
        if (!row || row.classList.contains('x-row--done')) return;
        if (card.classList.contains('x-card--odd')) {
          row.classList.add('x-row--done');
          var why = row.nextElementSibling;
          if (why && why.classList.contains('x-why')) { why.textContent = row.getAttribute('data-why'); why.hidden = false; }
          var game = card.closest('.l6-extra');
          if (game && game.querySelectorAll('.x-row--done').length === game.querySelectorAll('.x-row').length) {
            var out = game.querySelector('.l6-extra__out');
            if (out) out.hidden = false;
          }
        } else {
          card.classList.add('x-wrong');
          setTimeout(function () { card.classList.remove('x-wrong'); }, 600);
        }
        return;
      }
      var rb = e.target.closest('[data-xreset]');
      if (rb) {
        var g = rb.closest('.l6-extra');
        if (!g) return;
        Array.prototype.forEach.call(g.querySelectorAll('.x-row'), function (row) {
          row.classList.remove('x-row--done');
          var why = row.nextElementSibling;
          if (why && why.classList.contains('x-why')) why.hidden = true;
        });
        var out2 = g.querySelector('.l6-extra__out');
        if (out2) out2.hidden = true;
      }
    });
  })();
  window.ZVUKI_C['6'] = L6.join("");
  var L7 = [];
  function mk7(n, name, inner) { return row(n, name, inner); }
  L7.push(mk7(1, 'Повтори, прочитай слоги и цепочки слогов.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(4,auto)"><div>аст<br>ост<br>уст<br>ист</div><div>аст &mdash; уст &mdash; ист<br>ост &mdash; ист &mdash; уст<br>уст &mdash; ост &mdash; аст<br>ист &mdash; аст &mdash; ост</div><div>аск<br>оск<br>уск<br>иск</div><div>аск &mdash; иск &mdash; оск<br>оск &mdash; уск &mdash; аск<br>уск &mdash; оск &mdash; иск<br>иск &mdash; аск &mdash; уск</div></div><p class="l8-sub"><b>б)</b></p><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(4,auto)"><div>анс<br>онс<br>унс<br>инс</div><div>анс &mdash; онс &mdash; унс<br>онс &mdash; унс &mdash; инс<br>унс &mdash; инс &mdash; анс<br>инс &mdash; анс &mdash; онс</div><div>акс<br>окс<br>укс<br>икс</div><div>акс &mdash; окс &mdash; укс<br>икс &mdash; акс &mdash; окс<br>окс &mdash; укс &mdash; икс<br>укс &mdash; икс &mdash; акс</div></div><p class="l8-wordline">Выполни новые слоговые упражнения, заменив звук <b>н(к)</b> на звуки <b>м, п, л, р</b>.</p>'));
  L7.push(mk7(2, 'Повтори, прочитай слова.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-cols l8-cols--3"><div>куст<br>мост<br>лист<br>аист<br>хвост<br><u>август</u><br><u>крест</u></div><div>пуск<br>писк<br>поиск<br>блеск<br>киоск<br><u>отпуск</u><br><u>треск</u></div><div><b>б)</b><br>кекс<br>аванс<br>импульс<br><u>комплекс</u><br>морс<br>курс<br>романс</div></div>'));
  L7.push(mk7(3, 'Посчитай слова от 1 до 5.',
    '<div class="l8-cols l8-cols--2"><div><b>а)</b> аист<br>мост<br><u>отпуск</u><br>романс</div><div><b>б)</b> вкусный кекс<br>киоск у остановки<br>лист капусты<br><u>спортивный комплекс</u></div></div>'));
  L7.push(mk7(4, 'Прочитай, повтори предложения.',
    '<p class="l8-sub"><b>а)</b></p><p>У папы отпуск весной.</p><p>Вот стоит высокий мост.</p><p>Солдат не оставит пост.</p><p>В субботу выдали аванс.</p><p>Спутник посылает импульс.</p><p>Собака ведёт поиск следов.</p><p class="l8-sub"><b>б)</b></p><p>Скоро наступит август.</p><p>У скорпиона опасный хвост.</p><p>Аист весной прилетает с юга.</p><p>С клёна слетел красный лист.</p><p>Макс идёт в киоск купить словарь.</p><p>В саду установили спортивный комплекс.</p>'));
  L7.push(mk7(5, 'Изменяй предложения.',
    '<p><b>Я командую пуск самолёту.</b> Он... Она... Мы... Вы... Они...</p><p><u>Я тяну сома за хвост.</u> &mdash; ...</p><p>Я пою романс про весну. &mdash; ...</p><p>Я рисую крест красной краской. &mdash; ...</p>'));
  L7.push(mk7(6, 'Выучи скороговорки.',
    '<p class="l8-poem">Ест киска суп из миски.<br>Сыта киска &mdash; пуста миска.</p><p class="l8-poem">Испугал собаку слон &mdash;<br>Наступил на хвост ей он.</p>'));
  L7.push(mk7(7, 'Дай полный ответ на вопрос. Пример: Когда тает снег? &mdash; Снег тает весной.',
    '<p>Какой лимон на вкус?</p><p>Что видит Макс, когда спит?</p><p>Из чего испекли кекс?</p><p>Кто мама и папа у слонёнка?</p><p>Что умеет делать фокусник?</p><p>Кто воспитывает детей в садике?</p><p>Какая последняя буква в слове &laquo;лес&raquo;?</p><p>Где спят дети в садике?</p>'));
  function tropinkaGame(rows, words, img) {
    var total = 0;
    for (var q = 0; q < rows.length; q++) total += rows[q].length;
    var KEY = { 'кекс': 'keks', 'морс': 'mors', 'куст': 'kust', 'мост': 'most', 'крест': 'krest', 'аист': 'aist', 'лист': 'list' };
    var s = '<div class="l8-pairs__hint"><b>&laquo;Тропинка звука [С]&raquo;.</b> Нажми на самую первую карточку &mdash; это шаг 1. Дальше веди дорожку мышкой (влево-вправо) или стрелками на клавиатуре. Проходитесь по всем ' + total + ' карточкам и называйте слова громко, выделяя звук [с].</div>';
    s += '<div class="tp-grid">';
    for (var r = 0; r < rows.length; r++) {
      for (var c = 0; c < rows[r].length; c++) {
        var w = rows[r][c];
        if (words) {
          s += '<button type="button" class="tp-cell tp-word" data-word="' + w + '">' + w + '</button>';
        } else {
          var dir = (img && img.dir) || 'l7', pre = (img && img.pre) || 'tp-', map = (img && img.map) || KEY;
          s += '<button type="button" class="tp-cell" data-word="' + w + '"><img src="assets/homework/' + dir + '/' + pre + map[w] + '.png" alt="' + w + '" loading="lazy"><span class="tp-cap">' + w + '</span></button>';
        }
      }
    }
    s += '</div>';
    s += '<p class="tp-count">Пройдено шагов: <b>0</b> из ' + total + '</p>';
    s += '<p class="tp-out" hidden>Молодец! Вся тропинка звука [С] пройдена! Проговори слова ещё раз, выделяя [с].</p>';
    s += '<button type="button" class="l8-pairs__reset">Заново</button>';
    return s;
  }
  L7.push(mk7(8, '&laquo;Тропинка звука [С]&raquo;. Нажимай на карточки и называй слова, выделяя звук [с].', tropinkaGame([
    ['кекс', 'морс', 'морс', 'кекс', 'кекс'],
    ['куст', 'мост', 'мост', 'куст', 'кекс'],
    ['кекс', 'мост', 'куст', 'крест', 'куст'],
    ['куст', 'морс', 'морс', 'аист', 'аист'],
    ['куст', 'аист', 'куст', 'морс', 'лист']
  ])));
  window.ZVUKI_C['7'] = L7.join("");
  var L8 = [];
  function mk8(n, name, inner) { return row(n, name, inner); }
  L8.push(mk8(1, 'Повтори, прочитай слоги и цепочки слогов.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(2,auto)"><div>сас<br>сос<br>сус<br>сыс</div><div>сас &mdash; сос &mdash; сус<br>сос &mdash; сус &mdash; сыс<br>сус &mdash; сыс &mdash; сас<br>сыс &mdash; сас &mdash; сос</div></div><p class="l8-sub"><b>б)</b></p><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(2,auto)"><div>спа &mdash; пса<br>спо &mdash; псо<br>спу &mdash; псу<br>спы &mdash; псы</div><div>сва &mdash; вса<br>сво &mdash; всо<br>сву &mdash; всу<br>свы &mdash; всы</div></div><p class="l8-wordline">Произнеси новые слоговые упражнения, заменив звук <b>п (б)</b> на звуки <b>к, т, м, н, л, р</b>.</p>'));
  L8.push(mk8(2, 'Повтори, прочитай слова.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-cols l8-cols--3"><div>соус<br>состав<br>сосуд<br>сокка<br>сосна<br>укус<br>насос<br>пылесос<br>сосулька<br>состояние</div><div>скос<br>спуск<br>свист<br>список<br>смысл<br>способ<br>космос<br>самосвал<br>саксофон<br>спасатель</div><div><b>б)</b><br>свойство<br>солист<br>оснастка<br>пластмасса<br>искусство<br>согласование<br>слесарь<br>экспресс<br>расписание<br>экскурсовод</div></div>'));
  L8.push(mk8(3, 'Изменяй предложения.',
    '<p><b>Я спас Свету от собаки. Он... Она... Мы... Вы... Они...</b></p><p>Я составляю слово из слогов. &mdash; ...</p><p><u>Я оставляю сосульку, не толкну её.</u> &mdash; ...</p><p>Я могу сплести стакан из соломы. &mdash; ...</p>'));
  L8.push(mk8(4, 'Прочитай, повтори предложения.',
    '<p>Весной много сосулек.</p><p>Спутник летит в космос.</p><p>Самосвал высыпает песок.</p><p>У нас сломан пылесос.</p><p>Спасатель спасает людей.</p><p>В лесу стоят высокие сосны.</p><p><u>Стас сломал пластмассовый стакан.</u></p><p><u>У нас исправили расписание.</u></p><p>Сусанна упала на спуске с горы.</p><p>Самсон играет на саксофоне.</p>'));
  L8.push(mk8(5, 'Выучи стихотворение.',
    '<p class="l8-poem"><b>История про стаканы</b><br><br>Поставил я их на поднос,<br>Мимо котёнка понёс,<br>Котёнок своим хвостом<br>Стаканы с подноса снёс!</p><p class="l8-wordline">И. Лопухина</p>'));
  L8.push(mk8(6, 'Составь одно слово из двух. Напиши новое слово.',
    '<p><b>Пример:</b> сам летит &mdash; <i>самолёт</i>.</p><div class="l8-cols l8-cols--2"><div>сам катится &mdash; ____<br>сама ходит &mdash; ____<br>сам сваливает &mdash; ____</div><div>пыль сосёт &mdash; ____<br>сам варит &mdash; ____<br>скоро варит &mdash; ____</div></div>'));
  L8.push(mk8(7, 'Отгадай загадки, найди отгадки на рисунке.',
    '<div class="l8-grid" style="grid-template-columns:repeat(2,auto)"><div><b>1)</b> Как за гудит его мотор,<br>Глотает он и пыль и сор.</div><div><b>2)</b> Маленький, удаленький,<br>Громко свистит.</div></div><p>Посмотри внимательно на рисунок. Найди и назови ещё 3 предмета.</p><div class="l8-heropics l8-heropics--wide"><img src="assets/homework/l8/l8-picture.png" alt="Рисунок со спрятанными предметами" loading="lazy"></div>'));
  window.ZVUKI_C['8'] = L8.join("");
  var L10 = [];
  function mk10(n, name, inner) { return row(n, name, inner); }
  L10.push(mk10(1, 'Повтори, прочитай слоги и цепочки слогов.',
    '<div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(3,auto)"><div>ася<br>осё<br>усю<br>иси<br>эсе</div><div>ся &mdash; ася<br>сё &mdash; осё<br>сю &mdash; усю<br>си &mdash; иси<br>се &mdash; эсе</div><div>ася &mdash; иси &mdash; усю<br>осё &mdash; эсе &mdash; ася<br>усю &mdash; осё &mdash; иси<br>иси &mdash; ася &mdash; эсе<br>эсе &mdash; усю &mdash; осё</div></div>'));
  L10.push(mk10(2, 'Выполни слоговые упражнения. Выделенный слог &mdash; ударный.',
    '<div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(5,auto)"><div>с<b>Я</b>си<br>с<b>Я</b>сю<br>сесеся</div><div>сё<b>Се</b><br>сё<b>Си</b><br>с<b>Я</b>сясё</div><div>сю<b>ся</b><br>сю<b>се</b><br>сиси<b>сю</b></div><div>си<b>сё</b><br><b>ся</b>ся<br>сес<b>ю</b>си</div><div>се<b>ю</b><br>сеси<br>сися<b>се</b></div></div>'));
  L10.push(mk10(3, 'Повтори, прочитай слова.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-cols l8-cols--4"><div><b>СИ</b><br>осина<br>косилка<br>носилки<br>подосиновик<br>кассир<br>керосин</div><div><b>СЕ</b><br>кисель<br>беседа<br>веселье<br><u>бассейн</u><br><u>десерт</u><br><u>дровосек</u></div><div><b>СЯ</b><br>десяток<br>косяк<br>лисята<br><u>гуслята</u><br><u>порослята</u><br>присяга</div><div><b>СЁ</b><br>осёл<br>новосёл<br>посёлок<br>тесёмка<br>осётр<br>поросёнок</div></div><p class="l8-sub"><b>б)</b></p><div class="l8-cols l8-cols--4"><div>василёк<br>классики<br>комиссия<br>бусинка</div><div>усилитель<br><u>велосипед</u><br><u>дрессировка</u><br>профессия</div><div>осень<br>пасека<br>ясень<br>плесень</div><div>вымысел<br>лесенка<br><u>насекомое</u><br>бисер</div></div>'));
  L10.push(mk10(4, '&laquo;Назови ласково&raquo;.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-cols l8-cols--2"><div>Тося &mdash; <b>Тосенька</b></div><div>Дуся &mdash; ...</div><div>Ася &mdash; ...</div><div>Люся &mdash; ...</div><div><u>Вася</u> &mdash; ...</div><div>Маруся &mdash; ...</div></div><p class="l8-sub"><b>б)</b></p><div class="l8-cols l8-cols--2"><div>весёлый пёс &mdash; <b>весёленький пёсик</b></div><div>синие бусы &mdash; ...</div><div><u>весёлая кассета</u> &mdash; ...</div><div><u>синее колесо</u> &mdash; ...</div><div>серые усы &mdash; ...</div><div>красивая осина &mdash; ...</div></div>'));
  L10.push(mk10(5, 'Изменяй предложения.',
    '<p><b>Я откусил от апельсина. Он... Она... Мы... Вы... Они...</b></p><p>Я беседую о насекомых.</p><p><u>Я буду сильным и красивым.</u></p><p>Я дрессирую поросёнка.</p>'));
  L10.push(mk10(6, '&laquo;Один &mdash; много&raquo;.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-cols l8-cols--2"><div>осина &mdash; <b>осины</b></div><div>апельсин &mdash; ...</div><div>василёк &mdash; ...</div><div>лисёнок &mdash; ...</div><div><u>новосёл</u> &mdash; ...</div><div><u>поросёнок</u> &mdash; ...</div><div>карусель &mdash; ...</div><div>крейсер &mdash; ...</div></div><p class="l8-sub"><b>б)</b></p><div class="l8-cols l8-cols--2"><div>синяя бусинка &mdash; <b>синие бусинки</b></div><div>весёлая кассета &mdash; ...</div><div><u>синий велосипед</u> &mdash; ...</div><div>сердитый кассир &mdash; ...</div><div>сильный дровосек &mdash; ...</div><div>серый гусёнок &mdash; ...</div><div>красивая тесёмка &mdash; ...</div><div>сиреневая лесенка &mdash; ...</div></div>'));
  L10.push(mk10(7, '&laquo;Тося и Вася&raquo;. Закончи предложение по образцу. Пример: Тоса поднялась, и Вася поднялся.',
    '<div class="l8-cols l8-cols--2"><div>Тося потянулась, и ...<br>Тося умылась, и ...<br>Тося оделась, и ...<br>Тося обулась, и ...<br>Тося купалась, и ...</div><div>Тося боялась гусей, и ...<br>Тося напилась киселя, и ...<br>Тося весело улыбалась, и ...<br>Тося наелась апельсинов, и ...<br>Тося каталась на карусели, и ...</div></div>'));
  L10.push(mk10(8, 'Прочитай, повтори предложения.',
    '<p>Вася косит сено.</p><p>У Люси восемь васильков.</p><p>У Тоси десять апельсинов.</p><p>Сеня едет на велосипеде.</p><p>Ася бегает босиком по селу.</p><p>Вася погасил сильный огонь.</p><p>Вот висят тесёмки от сетки.</p><p>Осенью насекомые не летают.</p><p>В бассейне сегодня весело.</p><p>Сегодня у семьи Семёновых новоселье.</p><p>Ситом просеивают муку.</p><p>Сергей принесёт консервы.</p><p>Осенью будет много персиков.</p><p>Сёма попросил у Люси кассету.</p><p>Дровосек несёт осиновые дрова.</p>'));
  L10.push(mk10(9, 'Выучи скороговорки.',
    '<p class="l8-poem">Под осиной подосиновик сидит,<br>На осину подосиновик сердит.</p><p class="l8-poem">Носит Сеня сено в сени.<br>Спать на сене будет Сеня.</p><p class="l8-wordline">Н. Егоров</p>'));
  L10.push(mk10(10, 'Что изображено на картинках? Кто нарисован в правом верхнем углу рисунка? в левом нижнем углу? в центре? в левом верхнем углу? в правом нижнем углу? Нажимай на картинки, чтобы проверить себя. Пример: пять гусят.',
    '<div class="l10-pics"><figure class="l10-pos-tl" data-ans="лось"><img src="assets/homework/l10/l10-los.png" alt="" loading="lazy"><figcaption class="l10-ans">лось</figcaption></figure><figure class="l10-pos-tr" data-ans="две рыси" data-n="2"><img src="assets/homework/l10/l10-rys.png" alt="" loading="lazy"><figcaption class="l10-ans">две рыси</figcaption></figure><figure class="l10-pos-c" data-ans="три поросёнка" data-n="3"><img src="assets/homework/l10/l10-porosyata.png" alt="" loading="lazy"><figcaption class="l10-ans">три поросёнка</figcaption></figure><figure class="l10-pos-bl" data-ans="две лисицы" data-n="2"><img src="assets/homework/l10/l10-lisitsy.png" alt="" loading="lazy"><figcaption class="l10-ans">две лисицы</figcaption></figure><figure class="l10-pos-br" data-ans="пять гусят" data-n="5"><img src="assets/homework/l10/l10-gusyata.png" alt="" loading="lazy"><figcaption class="l10-ans">пять гусят</figcaption></figure></div>'));
  window.ZVUKI_C['10'] = L10.join("");
  var L11 = [];
  function mk11(n, name, inner) { return row(n, name, inner); }
  L11.push(mk11(1, 'Повтори, прочитай слоги и цепочки слогов.',
    '<div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(4,auto)"><div>ась<br>ось<br>усь<br>ись</div><div>ясь<br>ёсь<br>юсь<br>есь</div><div>ась &mdash; усь &mdash; ись<br>усь &mdash; ось &mdash; ась<br>ись &mdash; ась &mdash; ось<br>ось &mdash; ись &mdash; усь</div><div>есь &mdash; ёсь &mdash; ясь<br>юсь &mdash; ясь &mdash; ёсь<br>ёсь &mdash; усь &mdash; есь<br>ясь &mdash; есь &mdash; усь</div></div>'));
  L11.push(mk11(2, 'Повтори, прочитай по столбикам и строчкам.',
    '<div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(6,auto)"><div>асьпа<br>осьпо<br>усьпу<br>исьпы</div><div>аська<br>осько<br>уську<br>иськи</div><div>асьма<br>осьмо<br>усьму<br>исьмы</div><div>асьна<br>осьно<br>усьну<br>исьны</div><div>асьта<br>осьто<br>усьту<br>исьты</div><div>асьмя<br>осьё<br>усью<br>эсье</div></div>'));
  L11.push(mk11(3, 'Повтори, прочитай слова.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-cols l8-cols--3"><div>гусь<br><u>весь</u><br><u>карась</u><br>Русь</div><div>лось<br>авось<br>вкось<br>небось</div><div>высь<br><u>подпись</u><br>рысь<br>брысь</div></div><p class="l8-sub"><b>б)</b></p><div class="l8-cols l8-cols--2"><div>тесьма<br>поднебесье<br>гуськом<br>письмо</div><div>авоська<br><u>осьминог</u><br>восьмёрка<br>переносье</div></div>'));
  L11.push(mk11(4, 'Изменяй предложения. Пример: Он боится, а я боюсь.',
    '<div class="l8-cols l8-cols--2"><div>Он умывается, и я ...</div><div>Он надеется, и я ...</div><div>Он одевается, и я ...</div><div>Он поднимается, и я ...</div><div>Он обувается, и я ...</div><div>Он катается, и я ...</div><div>Он улыбается, и я ...</div><div>Он моется, и я ...</div><div>Он кувыркается, и я ...</div><div>Он вытирается, и я ...</div></div>'));
  L11.push(mk11(5, 'Изменяй предложения.',
    '<p><b>Я боялась гусей. Он... Она... Мы... Вы... Они...</b></p><p>Я куплю Насте письменный стол.</p><p>Я весь день был в гостях у Кости.</p><p>Я науськиваю Моску на кота Ваську.</p>'));
  L11.push(mk11(6, 'Прочитай, повтори предложения.',
    '<p>Лось идёт по посёлку.</p><p>Люся идёт к Насте в гости.</p><p>Кот Васька сидит на лесенке.</p><p>Тося несёт письмо для Семёна.</p><p>Баська несёт кость себе в будку.</p><p>Анисье надо отвести Асю в ясли.</p><p>В бассейне плавают осьминоги.</p><p>У Кости костюм с синей тесьмой.</p><p>Карась попался в сеть.</p><p>Кристина погасила костёр.</p>'));
  L11.push(mk11(7, 'Прочитай, повтори чистоговорки. Доскажи слово в рифму.',
    '<p class="l8-poem">Ась-ась-ась, плавает в реке ...<br>Ось-ось-ось, по болоту ходит ...<br>Ось-ось-ось, режет Сёма вкось и ...<br>Усь-усь-усь, важно ходит серый ...<br>Ысь-ысь-ысь, ракета улетает ...<br>Ысь-ысь-ысь, на охоту вышла ...<br>Ысь-ысь-ысь, мы кричим на кошку ...!<br>Есь-есь-есь, Сева вымазался ...</p><p class="l8-wordline"><b>Слова:</b> карась, лось, вкось, гусь, ввысь, рысь, брысь, весь.</p>'));
  L11.push(mk11(8, 'Повтори, прочитай слова. Найди и нажми лишнее слово &mdash; оно загорится зелёным, а остальные станут красными. Объясни, почему оно лишнее.',
    '<p><i>Пример: гусь, осёл, лось, рысь. Лишнее слово &mdash; гусь, потому что это птица, а все остальные &mdash; животные.</i></p>' +
    '<div class="l8-chips"><span class="l8-chip" data-c="0">Поросёнок</span><span class="l8-chip" data-c="0">лось</span><span class="l8-chip" data-c="1">гусёнок</span><span class="l8-chip" data-c="0">лисёнок</span></div>' +
    '<div class="l8-chips"><span class="l8-chip" data-c="0">Сёмга</span><span class="l8-chip" data-c="0">селёдка</span><span class="l8-chip" data-c="0">карась</span><span class="l8-chip" data-c="1">осьминог</span></div>' +
    '<div class="l8-chips"><span class="l8-chip" data-c="0">Моска</span><span class="l8-chip" data-c="0">Баська</span><span class="l8-chip" data-c="1">Тося</span><span class="l8-chip" data-c="0">Васька</span></div>' +
    '<div class="l8-chips"><span class="l8-chip" data-c="1">Восьмой</span><span class="l8-chip" data-c="0">серый</span><span class="l8-chip" data-c="0">сиреневый</span><span class="l8-chip" data-c="0">синий</span></div>' +
    '<div class="l8-chips"><span class="l8-chip" data-c="0">Седьмой</span><span class="l8-chip" data-c="1">осенний</span><span class="l8-chip" data-c="0">восьмой</span><span class="l8-chip" data-c="0">десятый</span></div>' +
    '<div class="l8-chips"><span class="l8-chip" data-c="0">Сидеть</span><span class="l8-chip" data-c="0">погасить</span><span class="l8-chip" data-c="0">висеть</span><span class="l8-chip" data-c="1">письмо</span></div>' +
    '<div class="l8-chips"><span class="l8-chip" data-c="0">Седов</span><span class="l8-chip" data-c="1">Люся</span><span class="l8-chip" data-c="0">Семёнов</span><span class="l8-chip" data-c="0">Сидоров</span></div>' +
    '<div class="l8-chips"><span class="l8-chip" data-c="0">Боюсь</span><span class="l8-chip" data-c="0">моюсь</span><span class="l8-chip" data-c="1">сидит</span><span class="l8-chip" data-c="0">одеваюсь</span></div>'));
  L11.push(mk11(9, 'Выучи скороговорки.',
    '<div class="l8-grid" style="grid-template-columns:repeat(2,auto)"><div class="l8-poem">Ты не бойся &mdash; это гусь.<br>Я сама его боюсь.</div><div class="l8-poem">Гусь плывёт на середину,<br>Моет лапки, моет спину.</div></div>'));
  L11.push(mk11(10, 'Закончи слово, добавив один слог. Напиши его. Пример: оси__ &mdash; осина',
    '<div class="l8-cols l8-cols--2"><div>лисё <span class="hw-bl"></span><br>васи <span class="hw-bl"></span><br>пись <span class="hw-bl"></span><br>селёд <span class="hw-bl"></span><br>кассе <span class="hw-bl"></span></div><div>велоси <span class="hw-bl"></span><br>подосино <span class="hw-bl"></span><br>лесен <span class="hw-bl"></span><br>апель <span class="hw-bl"></span><br>осьми <span class="hw-bl"></span>.</div></div>'));
  L11.push(mk11(11, '&laquo;Тропинка звука [С]&raquo;. Нажимай на карточки и называй слова, выделяя звук [с].', tropinkaGame([
    ['гусь', 'лось', 'рысь', 'письмо', 'авоська'],
    ['осьминог', 'восьмёрка', 'гусь', 'лось', 'рысь'],
    ['письмо', 'авоська', 'осьминог', 'восьмёрка', 'гусь'],
    ['лось', 'рысь', 'письмо', 'осьминог', 'авоська']
  ], null, { dir: 'l11', pre: 't11-', map: { 'гусь': 'gus', 'лось': 'los', 'рысь': 'ryis', 'письмо': 'pismo', 'авоська': 'avoska', 'осьминог': 'osminog', 'восьмёрка': 'vosmerka' } })));
  window.ZVUKI_C['11'] = L11.join("");
  var L12 = [];
  function mk12(n, name, inner) { return row(n, name, inner); }
  L12.push(mk12(1, 'Повтори, прочитай слоги и цепочки слогов.',
    '<div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(3,auto)"><div>вся<br>вси<br>все<br>всё<br>всю</div><div>кся<br>кси<br>ксе<br>ксё<br>ксю</div><div>пся<br>пси<br>псе<br>псё<br>псю</div><div>вся &mdash; всю &mdash; все<br>вси &mdash; всё &mdash; вся<br>все &mdash; вся &mdash; всю<br>всю &mdash; все &mdash; всё</div><div>кси &mdash; ксе &mdash; кся<br>ксю &mdash; кся &mdash; ксё<br>ксе &mdash; ксю &mdash; кси<br>ксё &mdash; кси &mdash; ксе</div><div>псю &mdash; пси &mdash; пся<br>псе &mdash; псё &mdash; пси<br>пся &mdash; псе &mdash; псю<br>пси &mdash; псю &mdash; псё</div></div>'));
  L12.push(mk12(2, 'Прочитай слоги по столбикам и строчкам.',
    '<div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(6,auto)"><div>стя<br>сти<br>сте<br>стё<br>стю</div><div>сня<br>сни<br>сне<br>снё<br>сню</div><div>смя<br>сми<br>сме<br>смё<br>смю</div><div>спя<br>спи<br>спе<br>спё<br>спю</div><div>свя<br>сви<br>све<br>свё<br>свю</div><div>сля<br>сли<br>сле<br>слё<br>слю</div></div>'));
  L12.push(mk12(3, 'Повтори, прочитай слова.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-cols l8-cols--2"><div>всегда<br>всюду<br>вселенная<br>овсянка</div><div>ксилофон<br>такси<br>психика<br>психолог</div></div><p class="l8-sub"><b>б)</b></p><div class="l8-cols l8-cols--5"><div>стиль<br>стебель<br>стекло<br>стихи</div><div>снимок<br>снег<br>снеговик<br>снегопад</div><div>смех<br>смена<br>сметана<br>смятый</div><div>след<br>сливки<br>слякоть<br>слива</div><div>свет<br>свёкла<br>свинья<br>свидание</div></div>'));
  L12.push(mk12(4, 'Прочитай, повтори предложения.',
    '<p>Афанасий сидит в седле.</p><p>Дети все вместе слепили снеговика.</p><p>Максим едет на такси в бассейн.</p><p>Осенью повсюду много листьев.</p><p>Во вселенной есть всякие планеты.</p><p>Ксения умеет плавать по &mdash; всякому.</p><p>У Анисьи много повседневных дел.</p><p><u>Снег блестит, как серебро.</u></p><p>Кристина объясняет Стёпе про насекомых.</p><p>Это новость для всех в селе.</p>'));
  L12.push(mk12(5, '&laquo;Назови ласково&raquo;.',
    '<div class="l8-cols l8-cols--3"><div>стена &mdash; <b>стенка</b></div><div>слюна &mdash; ...</div><div>слива &mdash; ...</div><div>свинья &mdash; <b>свинка</b></div><div>свекла &mdash; ...</div><div>сметана &mdash; ...</div><div>спина &mdash; ...</div><div>стебель &mdash; <b>стебелёк</b></div><div>след &mdash; ...</div><div>снегопад &mdash; ...</div></div>'));
  L12.push(mk12(6, 'Изменяй предложения.',
    '<p><b>Я стелю постель. Он... Она... Мы... Вы... Они...</b></p><p>Я леплю снеговика.</p><p>Я спиливаю все осинки.</p><p>Я снимаю с себя костюм.</p><p><u>Я летаю в гости к Стёпе.</u></p><p>Я ластиком стираю надпись.</p>'));
  L12.push(mk12(7, 'Прочитай, повтори слова &mdash; родственники. Придумай предложение с каждым словом.',
    '<div class="l8-cols l8-cols--3"><div><b>СТЕНа</b><br>СТЕНка<br>СТЕНной<br>наСТЕНный<br>проСТЕнок</div><div><b>СТЕКЛо</b><br>СТЕКЛянный<br>СТЕКОЛЬный<br>оСТЕКЛить<br>оСТЕКЛянеть</div><div><b>СЛЕД</b><br>СЛЕДок<br>СЛЕДователь<br>поСЛЕДний<br>наСЛЕДник</div></div>'));
  L12.push(mk12(8, 'Дай полный ответ на вопросы. Пример: Кто рубит дрова? &mdash; Дрова рубит дровосек.',
    '<p>Кто работает в кассе?</p><p>Сколько дней в неделе?</p><p>В какое время года облетают листья?</p><p>Какой гриб вырастет под осиной?</p><p>Из чего делают серебряные серьги?</p><p>Сколько серий в сериале?</p><p>Какого цвета васильки?</p><p>Какого цвета сирень?</p>'));
  L12.push(mk12(9, 'Выучи стихотворения.',
    '<p class="l8-poem">Сенокос, сенокос,<br>Луг остался без волос.</p><p class="l8-wordline">И. Токмакова</p><p class="l8-poem">Все смеялись, веселились,<br>А потом плясать пустились.</p><p class="l8-wordline">Е. Лось</p><p class="l8-poem">Сыпься, сыпься, снег, снег,<br>Посыпай всех, всех.</p><p class="l8-wordline">В. Левин</p>'));
  L12.push('<li class="l8-task" data-l8="10"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">10</span><p class="l8-task__name">Рассмотри картинки и найди в них 7 отличий.</p></div><div class="l8-speech" style="display:block">' +
    '<div class="l12-diff"><img src="assets/homework/l12/diff-a.png" alt="Зимняя картинка, вариант 1" loading="lazy" style="display:block;width:100%;max-width:1060px;height:auto;margin:0 auto 10px"><img src="assets/homework/l12/diff-b.png" alt="Зимняя картинка, вариант 2" loading="lazy" style="display:block;width:100%;max-width:1060px;height:auto;margin:0 auto 10px"></div>' +
    '<button type="button" class="l8-btn" data-hint>Показать подсказку</button><p class="l8-wordline" hidden><b>Подсказки &mdash; 7 отличий:</b> у оленей рога, на голове снеговика ведро вместо шапки, у снеговика нет шарфа, с неба падают снежинки, нет стога сена, на снегу появились следы, на стволе появилась ещё одна птичка.</p></div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>');
  window.ZVUKI_C['12'] = L12.join("");
  var L13 = [];
  function mk13(n, name, inner) { return row(n, name, inner); }
  L13.push(mk13(1, 'Повтори, прочитай слоги и цепочки слогов.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(2,auto)"><div>са &mdash; ся<br>со &mdash; сё<br>су &mdash; сю<br>сы &mdash; си<br>сэ &mdash; се</div><div>са &mdash; са &mdash; ся<br>сё &mdash; сё &mdash; со<br>су &mdash; сю &mdash; сю<br>си &mdash; сы &mdash; си<br>сэ &mdash; се &mdash; сэ</div></div><p class="l8-sub"><b>б)</b></p><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(2,auto)"><div>ас &mdash; ась<br>ос &mdash; ось<br>ус &mdash; усь<br>ис &mdash; ись<br>эс &mdash; есь</div><div>ась &mdash; ас &mdash; ас<br>ос &mdash; ос &mdash; ось<br>усь &mdash; усь &mdash; ус<br>ись &mdash; ис &mdash; ись<br>ес &mdash; есь &mdash; ес</div></div>'));
  L13.push(mk13(2, 'Повтори, прочитай слова. Какой звук в слове: твёрдый [с] или мягкий [с\u0300]? Подчеркни слова с твёрдым звуком [с] синим карандашом, слова с мягким звуком [с\u0300] &mdash; зелёным.',
    '<div class="l8-cols l8-cols--4"><div>санки<br>сила<br>сетка<br>сумка</div><div>лисёнок<br>песок<br>кассета<br>колбаса</div><div>поднос<br>вкус<br>лось<br>подпись</div><div>маска<br>письмо<br>осьминог<br>остановка</div></div>'));
  L13.push(mk13(3, 'Прочитай, повтори предложения.',
    '<p>В саду стоит беседка.</p><p>В кустах свистит сойка.</p><p>Осенью сады пусты.</p><p>Доска висит на стене.</p><p>Сосны и кусты все в снегу.</p><p>Настя стоит на мосту.</p><p>Под осиной стоит скамейка.</p><p>Ася спокойно спит в постели.</p><p>Вася не успел на автобус.</p><p>Соня любит кисель из слив.</p><p>Света сходила на спектакль.</p><p>У Стаса есть свой талисман.</p><p>Кот Васька съел сметану.</p><p>В лесу Денис видел следы лисы.</p><p><u>Все сладости любят сладости.</u></p><p>Люся грустит по пустякам.</p><p>У Бориса много интересных мыслей.</p><p>Ксения мастерит поделки из соломы.</p>'));
  L13.push(mk13(4, 'Изменяй предложения.',
    '<p><b>Я сидел на скамейке. Он... Она... Мы... Вы... Они...</b></p><p><u>Я сею овёс и свёклу.</u></p><p><u>Я расстегну куртку до середины.</u></p><p>Я помаслю салат растительным маслом.</p>'));
  L13.push(mk13(5, 'Выучи скороговорки.',
    '<p class="l8-poem">У осы не усы, а усики.</p><p class="l8-poem">Есть квас, да нет вас.</p><p class="l8-poem">Холода не бойся и по пояс мойся.</p><p class="l8-poem">Сене всё бы спать на сене.</p>'));
  L13.push(mk13(6, 'Выучи стихотворение.',
    '<p class="l8-poem"><b>Сова</b><br><br>В лесу темно,<br>Все спят давно.<br>Одна сова не спит,<br>На суку сидит.</p>'));
  L13.push(mk13(7, 'Прочитай вслух предложения. Исправь их, чтобы стало грамотно. Лишнее слово зачеркни. Пример: Мама посолила суп воню.',
    '<p>В селе много старых стариков.</p><p>Ася видела молодого лосёнка.</p><p>Костя спросил вопрос у воспитателя.</p><p>Соня любит солёные соленья.</p><p>На лугу синели синие васильки.</p><p>Какая красивая красота!</p><p>Мама помаслила маслом блины.</p><p>Настя ест сладкие сладости.</p><p>У Семёна гости весело веселились.</p><p>Дети слепили снеговика из снега.</p>'));
  L13.push(mk13(8, 'Скажи, кто нарисован на картинках. Нажимай на картинку, чтобы проверить себя. Пример: это лисья семья &mdash; папа-лис, мама-лиса, дети-лисята.',
    '<div class="l10-pics l13-fams">' +
    '<figure><img src="assets/homework/l13/l13-fam-fox.png" alt="" loading="lazy"><figcaption class="l10-ans">Это лисья семья: папа-лис, мама-лиса, дети-лисята.</figcaption></figure>' +
    '<figure><img src="assets/homework/l13/l13-fam-oleni.png" alt="" loading="lazy"><figcaption class="l10-ans">Это оленья семья: папа-олень, мама-олениха, дети-оленята.</figcaption></figure>' +
    '<figure><img src="assets/homework/l13/l13-fam-gusi.png" alt="" loading="lazy"><figcaption class="l10-ans">Это гусиная семья: папа-гусь, мама-гусыня, дети-гусята.</figcaption></figure>' +
    '<figure><img src="assets/homework/l13/l13-fam-rysi.png" alt="" loading="lazy"><figcaption class="l10-ans">Это семья рысей: папа-рысь, мама-рысь, дети-рысята.</figcaption></figure>' +
    '</div><p class="l8-wordline"><b>Скажи сам:</b> лисята, оленята, гусята, рысята &mdash; малыши каких животных?</p>'));
  window.ZVUKI_C['13'] = L13.join("");
  var L14 = [];
  function mk14(n, name, inner) { return row(n, name, inner); }
  L14.push(mk14(1, 'Прочитай слоги и цепочки слогов.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(3,auto)"><div>смя &mdash; мся<br>сми &mdash; мси<br>сме &mdash; мсе<br>смё &mdash; мсё<br>смю &mdash; мсю</div><div>связ &mdash; всля<br>сиви &mdash; всии<br>све &mdash; все<br>свё &mdash; всё<br>свью &mdash; всю</div><div>спя &mdash; пся<br>спи &mdash; пси<br>спе &mdash; псе<br>спё &mdash; псё<br>спю &mdash; псю</div></div><p class="l8-wordline">Прочитай новые цепочки слогов, заменив звук <b>м (в, п)</b> на звуки <b>н, к, т, л, р</b>.</p><p class="l8-sub"><b>б)</b></p><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(2,auto)"><div>сась<br>сось<br>сусь<br>сысь<br>сэсь</div><div>сась &mdash; сэсь &mdash; сусь<br>сось &mdash; сусь &mdash; сысь<br>сусь &mdash; сысь &mdash; сось<br>сысь &mdash; сась &mdash; сэсь<br>сэсь &mdash; сось &mdash; сась</div></div><p class="l8-sub"><b>в)</b></p><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(2,auto)"><div>сяс<br>сис<br>сес<br>сёс<br>сюс</div><div>сяс &mdash; сис &mdash; сёс<br>сис &mdash; сес &mdash; сюс<br>сес &mdash; сёс &mdash; сяс<br>сёс &mdash; сяс &mdash; сюс<br>сюс &mdash; сяс &mdash; сес</div></div>'));
  L14.push(mk14(2, 'Повтори, прочитай слова.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-cols l8-cols--3"><div>сосед<br>сеанс<br>смесь<br>лосось<br>система<br>сенокос<br>спасибо<br>сосиска</div><div>совесть<br>усталость<br>согласие<br>собеседник<br>смеситель<br>стоимость<br>опасность<br>способность</div><div><b>б)</b><br>сестра<br>роспись<br>стеклярус<br>сырость<br>скорость<br>старость<br>экскурсия<br>воскресенье</div></div>'));
  L14.push(mk14(3, '&laquo;Назови ласково&raquo;.',
    '<p>маленькая сосна &mdash; <b>малюсенькая сосенка</b></p><p>слабый насос &mdash; ...</p><p><u>сильный пылесос</u> &mdash; ____</p><p>интересная система &mdash; ____</p><p>весёлая сестра &mdash; ____</p>'));
  L14.push(mk14(4, 'Прочитай, повтори предложения.',
    '<p>Стёпа помогает папе на сенокосе.</p><p>Феликс согласился спеть песню.</p><p>Василиса купила сосиски и колбасу.</p><p><u>Алексей успел на последний сеанс в кино.</u></p><p><u>Сестра собиралась поступать в институт.</u></p><p>Руслан смотрит на своего собеседника.</p><p>Стас был на экскурсии в консерватории.</p><p>Кристина всегда говорит &laquo;спасибо&raquo; и &laquo;до свидания&raquo;.</p>'));
  L14.push(mk14(5, 'Изменяй предложения.',
    '<p>Я свистел в свисток. Он... Она... Мы... Вы... Они...</p><p>Я согласна (согласен) всё это съесть.</p><p>Я весело смеюсь вместе с Костей.</p><p>Я скоро собираюсь пойти к соседям в гости.</p>'));
  L14.push(mk14(6, 'Повтори, прочитай чистоговорки.',
    '<p class="l8-poem">Са &mdash; са &mdash; ся, испугались все гуся.<br>Юс &mdash; юс &mdash; юсь, совсем я гуся не боюсь.<br>Сю &mdash; сю &mdash; су, поесть я гусю принесу.<br>Ес &mdash; ес &mdash; есь, готовлю вкусную я смесь.<br>Ус &mdash; ус &mdash; усь, быстро съест всё это гусь.</p>'));
  L14.push(mk14(7, '&laquo;Пара к паре&raquo; &mdash; подбери слово по смыслу. Нажми на подходящее слово &mdash; оно загорится зелёным.',
    '<div class="l8-chips">Пол &mdash; ковёр, стол &mdash; <span class="l8-chip" data-c="0">доска</span><span class="l8-chip" data-c="1">скатерть</span><span class="l8-chip" data-c="0">посуда</span></div>' +
    '<div class="l8-chips">Помидор &mdash; огород, персик &mdash; <span class="l8-chip" data-c="0">абрикос</span><span class="l8-chip" data-c="0">сок</span><span class="l8-chip" data-c="1">сад</span></div>' +
    '<div class="l8-chips">Корова &mdash; телёнок, гусь &mdash; <span class="l8-chip" data-c="1">гусёнок</span><span class="l8-chip" data-c="0">гусыня</span><span class="l8-chip" data-c="0">лиса</span></div>' +
    '<div class="l8-chips">Трамвай &mdash; троллейбус, стол &mdash; <span class="l8-chip" data-c="1">стул</span><span class="l8-chip" data-c="0">книга</span><span class="l8-chip" data-c="0">доска</span></div>' +
    '<div class="l8-chips">Самолёт &mdash; лётчик, танк &mdash; <span class="l8-chip" data-c="0">пилот</span><span class="l8-chip" data-c="0">колесо</span><span class="l8-chip" data-c="1">танкист</span></div>' +
    '<div class="l8-chips">Птица &mdash; яйцо, растение &mdash; <span class="l8-chip" data-c="0">росток</span><span class="l8-chip" data-c="1">семя</span><span class="l8-chip" data-c="0">вода</span></div>' +
    '<div class="l8-chips">Утро &mdash; день, зима &mdash; <span class="l8-chip" data-c="0">осень</span><span class="l8-chip" data-c="0">ночь</span><span class="l8-chip" data-c="1">весна</span></div>' +
    '<div class="l8-chips">Одежда &mdash; гольфы, обувь &mdash; <span class="l8-chip" data-c="0">босик</span><span class="l8-chip" data-c="1">сапог</span><span class="l8-chip" data-c="0">носки</span></div>'));
  L14.push(mk14(8, 'Прочитай вслух предложение. Исправь его, чтобы стало грамотно. Лишнее слово зачеркни.',
    '<p>Саня попробовал кислую лимонную кислоту.</p><p>Вася был сонливым соней.</p><p>Мы послали письменное письмо.</p><p>На ветвистых ветках висят апельсины.</p><p>Автобус едет по средней середине дороги.</p><p>Вдруг просигналил сигналом автобус.</p><p>В лесу всегда была мокрая сырость.</p><p>В кондитерской продавались сладкие сладости.</p>'));
  L14.push(mk14(9, 'Выучи скороговорки.',
    '<p class="l8-poem">Сел сокол на гол ствол.<br>Лесник &mdash; в лесу, а садовник &mdash; в саду.<br>Масло &mdash; в маслёнке, а соль &mdash; в солонке.<br>У Сени и Сани в сетях сом с усами.<br>У сосенки &mdash; сосёнки поспели опёнки.</p>'));
  L14.push(mk14(10, 'Выучи стихотворение.',
    '<p class="l8-poem">Киска &mdash; киска, брысь!<br>На ступеньку не садись!<br>Еле-еле Настенька идёт<br>И на киску упадёт.</p>'));
  L14.push('<li class="l8-task" data-l8="21"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">11</span><p class="l8-task__name">Что изображено на картинах? Дай полный ответ на вопросы. Нажимай на картинку, чтобы проверить себя.</p></div><div class="l8-speech" style="display:block">' +
    '<p><b>На чём едет велосипедист?</b> &nbsp; <b>Во что играет теннисист?</b> &nbsp; <b>Кто водит такси?</b> &nbsp; <b>Кому помогает ассистент?</b></p>' +
    '<p class="l8-wordline"><i>Слова: велосипед, теннис, таксист, профессор.</i></p>' +
    '<div class="l10-pics l14-figs">' +
    '<figure><img src="assets/homework/l14/l14-velo.png" alt="" loading="lazy"><figcaption class="l10-ans">Велосипедист едет на велосипеде.</figcaption></figure>' +
    '<figure><img src="assets/homework/l14/l14-tennis.png" alt="" loading="lazy"><figcaption class="l10-ans">Теннисист играет в теннис.</figcaption></figure>' +
    '<figure><img src="assets/homework/l14/l14-taksi.png" alt="" loading="lazy"><figcaption class="l10-ans">Такси водит таксист.</figcaption></figure>' +
    '<figure><img src="assets/homework/l14/l14-assistent.png" alt="" loading="lazy"><figcaption class="l10-ans">Ассистент помогает профессору.</figcaption></figure>' +
    '</div><p class="l8-wordline"><b>Скажи сам:</b> велосипед&hellip;теннис&hellip;таксист&hellip;ассистент&hellip; в этих словах есть звук [с] или [с\u0300]?</p></div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>');
  window.ZVUKI_C['14'] = L14.join("");
  var L15 = [];
  function mk15(n, name, inner) { return row(n, name, inner); }
  L15.push(mk15(1, 'Повтори, прочитай слоги и цепочки слогов.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(2,auto)"><div>ша &mdash; са<br>со &mdash; шо<br>шу &mdash; су<br>сы &mdash; ши</div><div>са &mdash; са &mdash; ша<br>шо &mdash; со &mdash; со<br>су &mdash; шу &mdash; шу<br>сы &mdash; ши &mdash; сы</div></div><p class="l8-sub"><b>б)</b></p><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(2,auto)"><div>ас &mdash; аш<br>ош &mdash; ос<br>уш &mdash; ус<br>ис &mdash; иш</div><div>ас &mdash; аш &mdash; аш<br>ош &mdash; ос &mdash; ос<br>ус &mdash; уш &mdash; ус<br>ис &mdash; ис &mdash; иш</div></div><p class="l8-sub"><b>в)</b></p><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(2,auto)"><div>саш<br>сош<br>суш<br>сыш</div><div>саш &mdash; сош &mdash; суш<br>сош &mdash; суш &mdash; сыш<br>суш &mdash; сыш &mdash; саш<br>сыш &mdash; саш &mdash; сош</div></div><p><b>г)</b></p><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(2,auto)"><div>шас<br>шос<br>шус<br>шис</div><div>шас &mdash; шис &mdash; шус<br>шус &mdash; шас &mdash; шос<br>шис &mdash; шос &mdash; шас<br>шос &mdash; шус &mdash; шис</div></div>'));
  L15.push(mk15(2, 'Повтори, прочитай слова. Игра «Исправь взрослого»: взрослый говорит, заменяя звук [с] на звук [ш], а ребёнок исправляет.',
    '<div class="l8-cols l8-cols--3"><div>суша<br>сушки<br>спешка<br>насмешка<br>смешинка</div><div>шесть<br>шоссе<br><u>шасси</u><br><u>шелест</u><br><u>шерсть</u></div><div>шалость<br>штепсель<br><u>путешествие</u><br><u>происшествие</u><br>промышленность</div></div>'));
  L15.push(mk15(3, 'Закончи предложение. Пример: Он спешит в сад, и я спешу в сад.',
    '<div class="l8-cols l8-cols--2"><div>Он сушит носки, и я ...<br>Он шепчет стишок, и я ...<br>Он скосит сено, и я ...</div><div>Он слышит голос, и я ...<br>Он смешит детей, и я ...<br>Он смешает соки, и я ...</div></div>'));
  L15.push(mk15(4, '&laquo;Назови ласково&raquo;.',
    '<div class="l8-cols l8-cols--2"><div>стих &mdash; <b>стишок</b><br>пастух &mdash; ...<br>солнце &mdash; ...<br>Саша &mdash; ...<br>стекло &mdash; ...</div><div>старуха &mdash; <b>старушка</b><br>сторона &mdash; ...<br>сын &mdash; ...<br>соловей &mdash; ...<br>трус &mdash; ...</div></div>'));
  L15.push(mk15(5, 'Посчитай предметы от 1 до 10.',
    '<p class="l8-sub"><b>а)</b></p><div>смешной стишок<br>весёлый пастушок<br>синее стёклышко</div><p class="l8-sub"><b>б)</b></p><div>старший машинист<br>сушёный абрикос<br>страшный сон</div>'));
  L15.push(mk15(6, 'Прочитай (повтори) слова, поставь в них ударения.',
    '<div class="l8-cols l8-cols--3"><div>каша &mdash; касса<br>масса &mdash; Маша</div><div>усы &mdash; уши<br>шины &mdash; сыны</div><div>кушать &mdash; кусать<br>пошёл &mdash; посол</div></div>'));
  L15.push(mk15(7, 'Замени в словах звук ш на звук с. Напиши новое слово.',
    '<div class="l8-cols l8-cols--4"><div>шуметь &mdash; <b>суеть</b><br>шутки &mdash; ...<br>шейка &mdash; ...<br>шитый &mdash; ...<br>шок &mdash; ...</div><div>наш &mdash; <b>нас</b><br>ваш &mdash; ...<br>мышь &mdash; ...<br>плюш &mdash; ...<br>марш &mdash; ...</div><div>штуки &mdash; <b>стуки</b><br>шкала &mdash; ...<br>шпоры &mdash; ...<br>штык &mdash; ...<br>шрам &mdash; ...</div><div>башня &mdash; <b>басня</b><br>кашка &mdash; ...<br>Машка &mdash; ...<br>крыша &mdash; ...<br>мишка &mdash; ...</div></div>'));
  L15.push(mk15(8, 'Прочитай, повтори предложения.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-cols l8-cols--2"><div>пушистый снег<br>скошенный овёс<br>ясное солнышко<br>посылаешь письмо<br>несёшь стёклышко<br>пасёшь стадо<br>моешься под душем<br>купаешься с папой<br><u>спускаешься вниз</u><br><u>серая шерсть</u><br>мастеришь санки<br>слишком торопишься</div><div>б) Саше шесть лет.<br>Саня спешит в сад.<br>Пастушок пасёт гусей.<br>Соня сушит шубу.<br>Сосны тихо шумят в лесу.<br>На подносе шесть стаканов.<br>Солнышко восходит на востоке.<br><u>В лесу шелестят сухие листья.</u><br><u>Пиши красиво, не спеши.</u><br>В лесу растёт душистый ландыш.<br>Кусты покрыты пушистым снегом.<br>Лариса сварила вкусную кашу.</div></div>'));
  L15.push(mk15(9, 'Изменяй предложения.',
    '<p><b>Я сушу сено. Ты... Он... Она... Мы... Вы... Они...</b></p><p>Я спешу в садик.</p><p>Я съем сушку.</p><p><u>Я спишу стишок.</u></p><p><u>Я слышу лай собаки.</u></p><p><u>Я насмешу старушку.</u></p>'));
  L15.push('<li class="l8-task" data-l8="10"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">10</span><p class="l8-task__name">Выучи скороговорки.</p></div><div class="l8-speech" style="display:block">' +
    '<p class="l8-poem">Саша &mdash; трусишка, страшно ему.</p><p class="l8-poem">Шла Саша по шоссе и сосала сушку.</p><p class="l8-poem">Не заходит Саша в класс.<br>Саше страшно &mdash; свет погас.</p><p class="l8-poem">Станислав услышал хруст &mdash;<br>Он сломал самшита куст.</p>' +
    '</div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>');
  L15.push('<li class="l8-task" data-l8="11"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">11</span><p class="l8-task__name">Повтори чистоговорки.</p></div><div class="l8-speech" style="display:block">' +
    '<p class="l8-poem">Су &mdash; су &mdash; шу, я носки себе сушу.<br>Шу &mdash; шу &mdash; су, сушки Саше я несу.<br>Ше &mdash; ше &mdash; сэ, Саша вышел на шоссе.<br>Сы &mdash; сы &mdash; ши, я спешу, и ты спеши.<br>Ши &mdash; ши &mdash; си, выпускает самолёт шасси.</p>' +
    '</div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>');
  L15.push(mk15(12, 'Закончи предложение. Пример: У Паши смешной стишок, а у Сани ещё <i>смешнее</i>.',
    '<p>Света очень послушная, а Оля ещё ...</p><p>У Кати пушистый котёнок, а у Анфисы ещё ...</p><p>Ландыши очень душистые, а сирень ещё ...</p><p>Лариса успешно учится, а Настя ещё ...</p><p>Серёжа поспешно собирается, а Денис ещё ...</p><p>Ваня очень шустрый, а Саша ещё ...</p>'));
  L15.push(mk15(13, 'Выучи стихотворение.',
    '<p class="l8-poem">Саша шустро сушит сушки,<br>Саша высушил штук шесть.<br>И смешно спешат старушки<br>Сушек Сашиных поесть.</p>'));
  window.ZVUKI_C['15'] = L15.join("");
  var L16 = [];
  function mk16(n, name, inner) { return row(n, name, inner); }
  L16.push(mk16(1, 'Повтори, прочитай слоги и цепочки слогов.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(2,auto)"><div>ща &mdash; ся<br>сё &mdash; що<br>щу &mdash; сю<br>си &mdash; щи</div><div>ся &mdash; ся &mdash; ща<br>що &mdash; сё &mdash; сё<br>сю &mdash; щу &mdash; щу<br>си &mdash; щи &mdash; си</div></div><p class="l8-sub"><b>б)</b></p><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(2,auto)"><div>ась &mdash; ащ<br>ощ &mdash; ось<br>ущ &mdash; усь<br>ись &mdash; ищ</div><div>ась &mdash; ащ &mdash; ащ<br>ощ &mdash; ось &mdash; ось<br>усь &mdash; ущ &mdash; усь<br>ись &mdash; ись &mdash; ищ</div></div><p class="l8-sub"><b>в)</b></p><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(2,auto)"><div>сящ<br>сёщ<br>сющ<br>сищ<br>сещ</div><div>сящ &mdash; сёщ &mdash; сющ<br>сёщ &mdash; сющ &mdash; сищ<br>сющ &mdash; сищ &mdash; сещ<br>сищ &mdash; сещ &mdash; сящ<br>сещ &mdash; сящ &mdash; сющ</div></div><p><b>г)</b></p><div class="l8-grid l8-grid--chain" style="grid-template-columns:repeat(2,auto)"><div>щась<br>щось<br>щусь<br>щись<br>щесь</div><div>щась &mdash; щись &mdash; щусь<br>щусь &mdash; щась &mdash; щесь<br>щись &mdash; щось &mdash; щась<br>щось &mdash; щесь &mdash; щись<br>щесь &mdash; щусь &mdash; щось</div></div>'));
  L16.push(mk16(2, 'Повтори, прочитай слова.',
    '<div class="l8-cols l8-cols--3"><div>вещество<br>существо<br>мощность<br><u>беспомощность</u><br>щедрость<br>сокровище</div><div>посещение<br>смущение<br>сообщение<br>освещение<br>совещание<br>восхищение</div><div>настоящий<br>сияющий<br>смеющийся<br>блестящий<br>спящий<br>висящий</div></div>'));
  L16.push(mk16(3, '&laquo;У великана&raquo;. Измени слова по образцу.',
    '<div class="l8-cols l8-cols--2"><div>нос &mdash; <b>носище</b><br>усы &mdash; ...<br>голос &mdash; ...<br>волосы &mdash; ...</div><div>хвост &mdash; ...<br>сила &mdash; ...<br>кусок &mdash; ...<br>ступня &mdash; ...</div></div>'));
  L16.push(mk16(4, 'Посчитай слова от 1 до 10.',
    '<p class="l8-sub"><b>а)</b></p><div>сообщение<br>совещание<br>существо</div><p class="l8-sub"><b>б)</b></p><div>ящик для писем<br>поющий соловей<br>купающаяся собака</div>'));
  L16.push(mk16(5, 'Прочитай, повтори предложения.',
    '<p class="l8-sub"><b>а)</b></p><div class="l8-cols l8-cols--2"><div>настоящая осень<br>блестящая мысль<br>смеющиеся соседи<br>висящий апельсин<br>беспомощный гусёнок<br><u>спускающийся самолёт</u><br><u>светящиеся стрелки</u><br>сверкающий снег</div><div>б) На осине сидят щеглы.<br>У свиньи жёсткая щетина.<br>Дети посещают бассейн.<br>У папы сегодня совещание.<br>Настя испугалась спящей собаки.<br><u>Сева съел толстый кусище мяса.</u><br><u>Олеся покраснела от смущения.</u><br>На острове спрятаны сокровища.</div></div>'));
  L16.push(mk16(6, 'Закончи предложение. Образец: Она щипалась, и я <u>щипался</u>, и мы <u>щипались</u>.',
    '<p>Она щекоталась, и я ..., и мы ...</p><p>Она смущалась, и я ..., и мы ...</p><p>Она восхищалась, и я ..., и мы ...</p><p>Она щурилась, и я ..., и мы ...</p>'));
  L16.push(mk16(7, 'Изменяй предложения.',
    '<p><b>Я опускаю письмо в ящик. Ты... Он... Она... Мы... Вы... Они...</b></p><p>Я восхищаюсь силой слона.</p><p><u>Я достану до висящей сливы.</u></p><p><u>Я нарисую странное существо.</u></p>'));
  L16.push('<li class="l8-task" data-l8="8"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">8</span><p class="l8-task__name">Выучи скороговорки.</p></div><div class="l8-speech" style="display:block">' +
    '<p class="l8-poem">Щипал нас мороз в щёки и нос.</p><p class="l8-poem">У гуся уссов не ищи &mdash; не сыщешь.</p>' +
    '</div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>');
  L16.push(mk16(9, 'Выучи стихотворение.',
    '<p><b>Щепки</b></p><p class="l8-poem">На полу валялись щепки.<br>Саня щепки все собрал<br>Да в камин все побросал.<br>Щепки весело трещали<br>И кругом всё освещали.</p>'));
  L16.push('<li class="l8-task" data-l8="10"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">10</span><p class="l8-task__name">Прочитай профессии людей. Скажи, кто чем занимается. Нажми на правильный вариант &mdash; он загорится зелёным.</p></div><div class="l8-speech" style="display:block">' +
    '<div class="l8-chips">Носильщик &mdash; <span class="l8-chip" data-c="1">переносит вещи</span><span class="l8-chip" data-c="0">стеклит окна</span><span class="l8-chip" data-c="0">собирает мусор</span></div>' +
    '<div class="l8-chips">Стекольщик &mdash; <span class="l8-chip" data-c="1">стеклит окна</span><span class="l8-chip" data-c="0">даёт сигналы</span><span class="l8-chip" data-c="0">настраивает инструменты</span></div>' +
    '<div class="l8-chips">Сигнальщик &mdash; <span class="l8-chip" data-c="1">даёт сигналы</span><span class="l8-chip" data-c="0">сваривает детали</span><span class="l8-chip" data-c="0">дрессирует животных</span></div>' +
    '<div class="l8-chips">Сварщик &mdash; <span class="l8-chip" data-c="1">сваривает металлические детали</span><span class="l8-chip" data-c="0">переносит вещи</span><span class="l8-chip" data-c="0">собирает мусор</span></div>' +
    '<div class="l8-chips">Дрессировщик &mdash; <span class="l8-chip" data-c="1">дрессирует животных</span><span class="l8-chip" data-c="0">стеклит окна</span><span class="l8-chip" data-c="0">даёт сигналы</span></div>' +
    '<div class="l8-chips">Мусорщик &mdash; <span class="l8-chip" data-c="1">собирает мусор</span><span class="l8-chip" data-c="0">настраивает инструменты</span><span class="l8-chip" data-c="0">сваривает детали</span></div>' +
    '<div class="l8-chips">Настройщик &mdash; <span class="l8-chip" data-c="1">настраивает инструменты</span><span class="l8-chip" data-c="0">дрессирует животных</span><span class="l8-chip" data-c="0">переносит вещи</span></div>' +
    '</div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>');
  L16.push('<li class="l8-task" data-l8="11"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">11</span><p class="l8-task__name">Закончи предложения по образцу. Образец: Эта сковородка просто сияет, она <i>сияющая</i>.</p></div><div class="l8-speech" style="display:block">' +
    '<p>Этот велосипедист отстаёт, он ...</p><p>Эти листья спадают с куста, они ...</p><p>Эта лиса спит, она ...</p><p>Эта сосулька висит, она ...</p><p>Эта снежинка сверкает, она ...</p>' +
    '</div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>');
  L16.push('<li class="l8-task" data-l8="12"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">12</span><p class="l8-task__name">Что изображено на картинках? Составь пары рифмующихся слов из первого и второго столбиков. Пример: <i>щётка &mdash; селёдка</i>. Нажимай на картинку, чтобы проверить себя.</p></div><div class="l8-speech" style="display:block">' +
    '<div class="l10-pics l16-pics">' +
    '<figure><img src="assets/homework/l16/l16-schetka.png" alt="" loading="lazy"><figcaption class="l16-lbl">щётка</figcaption><figcaption class="l10-ans">щётка &mdash; селёдка</figcaption></figure>' +
    '<figure><img src="assets/homework/l16/l16-shchenok.png" alt="" loading="lazy"><figcaption class="l16-lbl">щенок</figcaption><figcaption class="l10-ans">щенок &mdash; мастерок</figcaption></figure>' +
    '<figure><img src="assets/homework/l16/l16-shchepki.png" alt="" loading="lazy"><figcaption class="l16-lbl">щепки</figcaption><figcaption class="l10-ans">щепки &mdash; скрепки</figcaption></figure>' +
    '<figure><img src="assets/homework/l16/l16-shchegol.png" alt="" loading="lazy"><figcaption class="l16-lbl">щегол</figcaption><figcaption class="l10-ans">щегол &mdash; стол</figcaption></figure>' +
    '<figure><img src="assets/homework/l16/l16-shcheki.png" alt="" loading="lazy"><figcaption class="l16-lbl">щёки</figcaption><figcaption class="l10-ans">щёки &mdash; соки</figcaption></figure>' +
    '<figure><img src="assets/homework/l16/l16-shchel.png" alt="" loading="lazy"><figcaption class="l16-lbl">щель</figcaption><figcaption class="l10-ans">щель &mdash; свиристель</figcaption></figure>' +
    '<figure><img src="assets/homework/l16/l16-skrepki.png" alt="" loading="lazy"><figcaption class="l16-lbl">скрепки</figcaption><figcaption class="l10-ans">скрепки &mdash; щепки</figcaption></figure>' +
    '<figure><img src="assets/homework/l16/l16-seledka.png" alt="" loading="lazy"><figcaption class="l16-lbl">селёдка</figcaption><figcaption class="l10-ans">селёдка &mdash; щётка</figcaption></figure>' +
    '<figure><img src="assets/homework/l16/l16-masterok.png" alt="" loading="lazy"><figcaption class="l16-lbl">мастерок</figcaption><figcaption class="l10-ans">мастерок &mdash; щенок</figcaption></figure>' +
    '<figure><img src="assets/homework/l16/l16-soki.png" alt="" loading="lazy"><figcaption class="l16-lbl">соки</figcaption><figcaption class="l10-ans">соки &mdash; щёки</figcaption></figure>' +
    '<figure><img src="assets/homework/l16/l16-svirstel.png" alt="" loading="lazy"><figcaption class="l16-lbl">свиристель</figcaption><figcaption class="l10-ans">свиристель &mdash; щель</figcaption></figure>' +
    '<figure><img src="assets/homework/l16/l16-stol.png" alt="" loading="lazy"><figcaption class="l16-lbl">стол</figcaption><figcaption class="l10-ans">стол &mdash; щегол</figcaption></figure>' +
    '</div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>');
  window.ZVUKI_C['16'] = L16.join("");
  (function () {
    document.addEventListener('click', function (e) {
      if (!e.target || !e.target.closest) return;
      var b = e.target.closest('[data-hint]');
      if (!b) return;
      var p = b.nextElementSibling;
      if (p) { p.hidden = !p.hidden; b.textContent = p.hidden ? 'Показать подсказку' : 'Скрыть подсказку'; }
    });
  })();
  (function () {
    document.addEventListener('click', function (e) {
      if (!e.target || !e.target.closest) return;
      var f = e.target.closest('.l10-pics figure');
      if (f) f.classList.toggle('is-open');
    });
  })();
  (function () {
    var tpState = null;
    function tpHost(node) {
      var task = node && node.closest ? node.closest('.l8-task') : null;
      return task && task.querySelector('.tp-grid') ? task : null;
    }
    function tpReset(host) {
      Array.prototype.forEach.call(host.querySelectorAll('.tp-cell'), function (c) { c.classList.remove('is-done', 'is-cur'); c.removeAttribute('data-step'); });
      var b = host.querySelector('.tp-count b'); if (b) b.textContent = '0';
      var o = host.querySelector('.tp-out'); if (o) o.hidden = true;
      tpState = null;
    }
    function tpMark(cell, host) {
      if (cell.classList.contains('is-done')) return;
      var cnt = host.querySelectorAll('.tp-cell.is-done').length + 1;
      cell.classList.add('is-done');
      cell.setAttribute('data-step', String(cnt));
      var b = host.querySelector('.tp-count b'); if (b) b.textContent = String(cnt);
      var out = host.querySelector('.tp-out');
      if (out && cnt === host.querySelectorAll('.tp-cell').length) out.hidden = false;
    }
    function tpSetCur(cell, host) {
      Array.prototype.forEach.call(host.querySelectorAll('.tp-cell.is-cur'), function (c) { c.classList.remove('is-cur'); });
      cell.classList.add('is-cur');
      tpState = { host: host, cell: cell };
      tpMark(cell, host);
    }
    function tpCells(host) { return Array.prototype.slice.call(host.querySelectorAll('.tp-cell')); }
    document.addEventListener('pointerdown', function (e) {
      var cell = e.target && e.target.closest ? e.target.closest('.tp-cell') : null;
      var host = cell ? tpHost(cell) : null;
      if (!host) return;
      e.preventDefault();
      var cells = tpCells(host);
      var done = host.querySelector('.tp-cell.is-done');
      if (!done || cell === cells[0]) { tpReset(host); tpSetCur(cells[0], host); return; }
      tpSetCur(cell, host);
    });
    document.addEventListener('pointermove', function (e) {
      if (!tpState) return;
      var el = document.elementFromPoint(e.clientX, e.clientY);
      var cell = el && el.closest ? el.closest('.tp-cell') : null;
      if (!cell || cell.parentNode !== tpState.cell.parentNode) return;
      var cells = tpCells(tpState.host);
      var from = cells.indexOf(tpState.cell), to = cells.indexOf(cell);
      if (to !== from + 1 && to !== from - 1) return;
      tpSetCur(cell, tpState.host);
    });
    document.addEventListener('pointerup', function () {});
    document.addEventListener('keydown', function (e) {
      if (!tpState || !tpState.host.offsetParent) return;
      var map = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -5, ArrowDown: 5 };
      if (!(e.key in map)) return;
      e.preventDefault();
      var cells = tpCells(tpState.host), cols = 5;
      var i = cells.indexOf(tpState.cell);
      var r = Math.floor(i / cols), c = i % cols, d = map[e.key];
      if (d === -1 && c > 0) c--;
      else if (d === 1 && c < cols - 1) c++;
      else if (d === -cols && r > 0) r--;
      else if (d === cols && r < Math.floor((cells.length - 1) / cols)) r++;
      var ni = r * cols + c;
      if (ni !== i) tpSetCur(cells[ni], tpState.host);
    });
    document.addEventListener('click', function (e) {
      if (!e.target || !e.target.closest) return;
      var btn = e.target.closest('.l8-pairs__reset');
      var host = btn ? tpHost(btn) : null;
      if (host) tpReset(host);
    });
  })();
  if (window.__reRenderLessonC) window.__reRenderLessonC();
})();
