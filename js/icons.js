window.ICON = (function () {
  var P = {
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    ear: '<path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0"/><path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4"/>',
    doc: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    star: '<path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3 1.1-6.5L2.6 9.3l6.5-.9z"/>',
    rocket: '<path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>',
    pencil: '<path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/>',
    headphones: '<path d="M3 14v-3a9 9 0 0 1 18 0v3"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 5-5"/>',
    cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    paw: '<circle cx="5.5" cy="10.5" r="2.1"/><circle cx="10" cy="7.2" r="2.1"/><circle cx="14.8" cy="7.4" r="2.1"/><circle cx="18.9" cy="11" r="2.1"/><path d="M12.2 12.4c-2.6 0-5.2 2-5.8 4.6-.4 1.8 1 3.3 2.8 3.3h6c1.8 0 3.2-1.5 2.8-3.3-.6-2.6-3.2-4.6-5.8-4.6z"/>',
    play: '<path d="m7 4 13 8-13 8z"/>',
    volume: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    hourglass: '<path d="M5 3h14M5 29h14M6 3c0 7 4 9 6 13 2-4 6-6 6-13M6 29c0-7 4-9 6-13 2 4 6 6 6 13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    medal: '<circle cx="12" cy="9" r="6" fill="#c89d3c" stroke="#5c634d" stroke-width="1.8"/><path d="M12 5.6l1 2.05 2.25.3-1.63 1.57.4 2.24L12 10.68l-2.02 1.08.4-2.24L8.75 7.95l2.25-.3z" fill="#fdfbf3"/><path d="M8.5 14.2 7 22l5-2.8L17 22l-1.5-7.8" stroke="#5c634d" stroke-width="1.8" fill="none"/>',
    saturn: '<circle cx="12" cy="12" r="6.4" fill="#f2c14e" stroke="#8a6d1f" stroke-width="1.5"/><path d="M8.4 9.2c1-1 2.2-1.5 3.6-1.5s2.7.6 3.7 1.6" stroke="#fdf3d7" stroke-width="1.3" fill="none"/><path d="M7.5 14.4c1.3 1.1 2.8 1.7 4.5 1.7s3.2-.6 4.5-1.8" stroke="#c99a2e" stroke-width="1.2" fill="none"/><ellipse cx="12" cy="12" rx="10.4" ry="3.6" transform="rotate(-22 12 12)" stroke="#8a6d1f" stroke-width="1.8" fill="none"/>'
  };
  function wrap(inner, o) {
    o = o || {};
    var s = o.sw || 1.8;
    var f = o.fill || "none";
    var c = o.color || "currentColor";
    var w = o.w || 18;
    var h = o.h || 18;
    return '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + (o.vw || 24) + " " + (o.vh || 24) + '" aria-hidden="true" fill="' + f + '" stroke="' + c +
      '" stroke-width="' + s + '" stroke-linecap="round" stroke-linejoin="round">' + inner + "</svg>";
  }
  function get(name, o) { return P[name] ? wrap(P[name], o) : ""; }
  function medal() {
    return '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">' + P.medal + "</svg>";
  }
  return {
    get: get,
    raw: P,
    medal: medal,
    starGold: function () { return get("star", { fill: "#c89d3c", color: "#8a6d1f" }); }
  };
})();
