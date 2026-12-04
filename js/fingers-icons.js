/* ?????? ??????????? ??????????: ???? ??? + SVG-??????? ??? «???????».
   ????? ???? ?? poseImgs; ?????? ???? ????? emoji-glyph, ? ???? img ??
   ?????????? (onerror), ???????? glyph ??? SVG-?????. */
window.FINGER_ICONS = (function () {
  var S = 'stroke="#2d2e32" stroke-width="3" stroke-linecap="round" fill="none"';
  var P = 'fill="#ffffff" stroke="#2d2e32" stroke-width="3" stroke-linejoin="round"';
  var A = 'stroke="#b8860b" stroke-width="2.6" stroke-linecap="round" fill="none"';
  var R = 'fill="none" stroke="#c8992f" stroke-width="3"';
  var m = {};
  m.tones = ["#d8d2f8", "#d8d2f8", "#d6e6d3", "#fce2c4"];
  m.poseImgs = {
    fist: "assets/homework/hands/fist.png?v=17",
    edge: "assets/homework/hands/edge.png?v=17",
    open: "assets/homework/hands/open.png?v=18",
    ring1: "assets/homework/hands/ring1.png?v=17",
    ring2: "assets/homework/hands/ring2.png?v=17",
    ring3: "assets/homework/hands/ring3.png?v=17",
    ring4: "assets/homework/hands/ring4.png?v=17",
    rabbit: "assets/homework/hands/rabbit.png?v=17",
    goat: "assets/homework/hands/goat.png?v=17",
    blinUp: "assets/homework/hands/blinUp.png?v=18",
    blinDown: "assets/homework/hands/blinDown.png?v=18"
  };
  m.ring = function (i) {
    var xs = [27, 32.5, 38, 43.5, 49];
    var tips = [24, 19, 17, 19, 24];
    var tx = 15, ty = 40;
    var q = [];
    var fx = xs[i], fy = tips[i];
    var cx1 = tx, cy1 = ty - (fx - tx) * 0.62;
    var cx2 = fx, cy2 = fy - (fx - tx) * 0.28;
    q.push('<path d="M' + tx + " " + ty + " C" + cx1 + " " + cy1 + " " + cx2 + " " + cy2 + " " + fx + " " + fy + '" ' + A + "/>");
    var j;
    for (j = 0; j < 5; j++) q.push('<line x1="' + xs[j] + '" y1="50" x2="' + xs[j] + '" y2="' + tips[j] + '" ' + S + "/>");
    q.push('<line x1="25" y1="52" x2="' + tx + '" y2="' + ty + '" ' + S + "/>");
    q.push('<rect x="24" y="46" width="28" height="13" rx="6" ' + P + "/>");
    q.push('<circle cx="' + tx + '" cy="' + ty + '" r="4.6" ' + R + "/>");
    q.push('<circle cx="' + fx + '" cy="' + fy + '" r="4.6" ' + R + "/>");
    return q.join("");
  };
  return m;
})();
