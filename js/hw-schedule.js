/* Расписание занятий → дедлайн недельного задания + метки «отправлено» + три-состояние штампа.
   Грузится ДО js/pupil-semen.js. window.HW_SCHEDULE доступен сразу. */
(function () {
  var DAYS = { "понедельник": 1, "вторник": 2, "среда": 3, "четверг": 4, "пятница": 5, "суббота": 6, "воскресенье": 0 };
  var ABBR = ["вс", "пн", "вт", "ср", "чт", "пт", "сб"];

  function pad(n) { return ("0" + n).slice(-2); }

  // Единый формат метки дедлайна: «вт 17:00».
  function fmtDl(dl) { return dl ? ABBR[dl.getDay()] + " " + pad(dl.getHours()) + ":" + pad(dl.getMinutes()) : ""; }

  function parseDate(s) {
    var m = String(s || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }

  // «вторник, четверг в 17:00» / «понедельник, пятница 15:00» → {days:[2,4], hh:17, mm:0}
  function parseSchedule(str) {
    var m = String(str || "").match(/(\d{1,2}):(\d{2})/);
    if (!m) return null;
    var days = [];
    String(str).toLowerCase().split(/[^а-яё]+/).forEach(function (w) {
      if (DAYS.hasOwnProperty(w) && days.indexOf(DAYS[w]) === -1) days.push(DAYS[w]);
    });
    if (!days.length) return null;
    return { days: days, hh: +m[1], mm: +m[2] };
  }

  // Ближайшее занятие строго ПОСЛЕ дня выдачи (задание выдаётся на занятии — закрывается к следующему).
  function deadline(pupil) {
    if (!pupil) return null;
    var sc = parseSchedule(pupil.schedule) || parseSchedule(pupil.studyDays);
    var issued = parseDate(pupil.hwId || pupil.hwDate);
    if (!sc || !issued) return null;
    var from = new Date(issued.getFullYear(), issued.getMonth(), issued.getDate(), 0, 1, 0, 0);
    for (var i = 1; i <= 7; i++) {
      var d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i, sc.hh, sc.mm, 0, 0);
      if (sc.days.indexOf(d.getDay()) !== -1 && d > from) return d;
    }
    return null;
  }

  function codeKey(code, hwId) { return "florko_sent_v1_" + String(code || "").toUpperCase() + "_" + hwId; }

  function markSent(code, hwId) {
    try { localStorage.setItem(codeKey(code, hwId), new Date().toISOString()); } catch (e) {}
  }
  function clearSent(code, hwId) {
    try { localStorage.removeItem(codeKey(code, hwId)); } catch (e) {}
  }
  function isSent(code, hwId) {
    try { return !!localStorage.getItem(codeKey(code, hwId)); } catch (e) { return false; }
  }
  function sentDate(code, hwId) {
    try {
      var v = localStorage.getItem(codeKey(code, hwId));
      return v ? new Date(v) : null;
    } catch (e) { return null; }
  }

  // manual (ручной hwDoneStamp) > sent (ученик нажал «отправил») > closed (дедлайн занятия прошёл).
  function stampState(pupil, code) {
    if (!pupil) return null;
    if (pupil.hwDoneStamp) return "manual";
    var hwId = pupil.hwId || pupil.hwDate;
    if (!hwId) return null;
    if (isSent(code, hwId)) return "sent";
    var dl = deadline(pupil);
    if (dl && Date.now() >= dl.getTime()) return "closed";
    return null;
  }

  function stampMeta(state, pupil, code) {
    if (!pupil) return "";
    var hwId = pupil.hwId || pupil.hwDate;
    if (state === "sent") {
      var d = sentDate(code, hwId);
      return "отправлено " + (d ? pad(d.getDate()) + "." + pad(d.getMonth() + 1) : "—") + " · " + hwId;
    }
    if (state === "closed") {
      var dl = deadline(pupil);
      if (dl) return "не сдано к занятию · " + fmtDl(dl);
    }
    return "";
  }

  window.HW_SCHEDULE = {
    parseSchedule: parseSchedule,
    parseDate: parseDate,
    deadline: deadline,
    markSent: markSent,
    clearSent: clearSent,
    isSent: isSent,
    stampState: stampState,
    stampMeta: stampMeta,
    fmtDl: fmtDl
  };
})();
