/* Litlar SVG-teikningar: línurit, talnalínur, formerkjalínur */
(function () {
  var uid = 0;
  function fmt(v) {
    var s = (Math.round(v * 1000) / 1000).toString().replace('.', ',');
    return s.replace('-', '−');
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  }
  function niceStep(range, target) {
    var raw = range / target;
    var p = Math.pow(10, Math.floor(Math.log10(raw)));
    var f = raw / p;
    var n = f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10;
    return n * p;
  }

  /* ---------- Línurit ---------- */
  function graph(spec) {
    var W = spec.w || 440, H = spec.h || 340;
    var m = { l: 34, r: 16, t: 14, b: 26 };
    var xmin = spec.xmin, xmax = spec.xmax, ymin = spec.ymin, ymax = spec.ymax;
    var sx = (W - m.l - m.r) / (xmax - xmin);
    var sy = (H - m.t - m.b) / (ymax - ymin);
    var X = function (x) { return m.l + (x - xmin) * sx; };
    var Y = function (y) { return H - m.b - (y - ymin) * sy; };
    var xs = spec.xstep || niceStep(xmax - xmin, 10);
    var ys = spec.ystep || niceStep(ymax - ymin, 8);
    var id = 'clip' + (++uid);
    var g = '';
    var x, y;
    var plain = !!spec.plain;
    for (x = Math.ceil(xmin / xs) * xs; !plain && x <= xmax + 1e-9; x += xs) {
      g += '<line class="pl-grid" x1="' + X(x) + '" y1="' + m.t + '" x2="' + X(x) + '" y2="' + (H - m.b) + '"/>';
    }
    for (y = Math.ceil(ymin / ys) * ys; !plain && y <= ymax + 1e-9; y += ys) {
      g += '<line class="pl-grid" x1="' + m.l + '" y1="' + Y(y) + '" x2="' + (W - m.r) + '" y2="' + Y(y) + '"/>';
    }
    var ax0 = (ymin <= 0 && ymax >= 0) ? Y(0) : H - m.b;
    var ay0 = (xmin <= 0 && xmax >= 0) ? X(0) : m.l;
    g += '<line class="pl-axis" x1="' + m.l + '" y1="' + ax0 + '" x2="' + (W - m.r) + '" y2="' + ax0 + '"/>';
    g += '<line class="pl-axis" x1="' + ay0 + '" y1="' + m.t + '" x2="' + ay0 + '" y2="' + (H - m.b) + '"/>';
    g += '<text class="pl-t" x="' + (W - m.r - 2) + '" y="' + (ax0 - 5) + '" text-anchor="end">x</text>';
    g += '<text class="pl-t" x="' + (ay0 + 6) + '" y="' + (m.t + 9) + '">y</text>';
    for (x = Math.ceil(xmin / xs) * xs; !plain && x <= xmax + 1e-9; x += xs) {
      if (Math.abs(x) < 1e-9) continue;
      g += '<text class="pl-t" x="' + X(x) + '" y="' + (ax0 + 13) + '" text-anchor="middle">' + fmt(x) + '</text>';
    }
    for (y = Math.ceil(ymin / ys) * ys; !plain && y <= ymax + 1e-9; y += ys) {
      if (Math.abs(y) < 1e-9) continue;
      g += '<text class="pl-t" x="' + (ay0 - 5) + '" y="' + (Y(y) + 4) + '" text-anchor="end">' + fmt(y) + '</text>';
    }
    var body = '';
    (spec.vlines || []).forEach(function (v) {
      body += '<line class="pl-dash" x1="' + X(v.x) + '" y1="' + m.t + '" x2="' + X(v.x) + '" y2="' + (H - m.b) + '"/>';
      if (v.label) body += '<text class="pl-lab" x="' + (X(v.x) + 5) + '" y="' + (m.t + 26) + '">' + esc(v.label) + '</text>';
    });
    (spec.hlines || []).forEach(function (v) {
      body += '<line class="pl-dash" x1="' + m.l + '" y1="' + Y(v.y) + '" x2="' + (W - m.r) + '" y2="' + Y(v.y) + '"/>';
      if (v.label) body += '<text class="pl-lab" x="' + (W - m.r - 4) + '" y="' + (Y(v.y) - 5) + '" text-anchor="end">' + esc(v.label) + '</text>';
    });
    (spec.fns || []).forEach(function (fn, i) {
      var f = new Function('x', 'with(Math){return ' + fn.f + ';}');
      var d = '', pen = false, N = 500;
      for (var k = 0; k <= N; k++) {
        var xv = xmin + (xmax - xmin) * k / N;
        var yv = f(xv);
        if (!isFinite(yv) || yv < ymin - (ymax - ymin) || yv > ymax + (ymax - ymin)) { pen = false; continue; }
        d += (pen ? 'L' : 'M') + X(xv).toFixed(1) + ' ' + Y(yv).toFixed(1);
        pen = true;
      }
      body += '<path class="pl-curve c' + (i % 3) + '" d="' + d + '"/>';
      if (fn.label) {
        body += '<text class="pl-lab" x="' + X(fn.lx) + '" y="' + Y(fn.ly) + '">' + esc(fn.label) + '</text>';
      }
    });
    (spec.points || []).forEach(function (p) {
      body += '<circle class="pl-pt' + (p.hollow ? ' hollow' : '') + '" cx="' + X(p.x) + '" cy="' + Y(p.y) + '" r="4.2"/>';
      if (p.label) {
        body += '<text class="pl-lab" x="' + (X(p.x) + (p.dx === undefined ? 7 : p.dx)) + '" y="' + (Y(p.y) + (p.dy === undefined ? -7 : p.dy)) +
          '" text-anchor="' + (p.anchor || 'start') + '">' + esc(p.label) + '</text>';
      }
    });
    return '<svg class="plot" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(spec.alt || 'Línurit') + '">' +
      '<defs><clipPath id="' + id + '"><rect x="' + m.l + '" y="' + m.t + '" width="' + (W - m.l - m.r) + '" height="' + (H - m.t - m.b) + '"/></clipPath></defs>' +
      g + '<g clip-path="url(#' + id + ')">' + body + '</g></svg>';
  }

  /* ---------- Talnalína (eina eða fleiri raðir) ---------- */
  function numline(spec) {
    var W = spec.w || 580;
    var rows = spec.rows || [{ segs: spec.segs, points: spec.points, label: spec.label }];
    var hasLabel = rows.some(function (r) { return r.label; });
    var m = { l: hasLabel ? 70 : 24, r: 26 };
    var rowH = 58;
    var H = rows.length * rowH + 10;
    var min = spec.min, max = spec.max;
    var X = function (x) { return m.l + (x - min) / (max - min) * (W - m.l - m.r); };
    var ticks = spec.ticks;
    if (!ticks) {
      ticks = [];
      for (var t = Math.ceil(min); t <= max; t++) ticks.push(t);
    }
    var out = '';
    rows.forEach(function (row, i) {
      var y = 30 + i * rowH;
      out += '<line class="pl-axis" x1="' + (m.l - 8) + '" y1="' + y + '" x2="' + (W - m.r + 8) + '" y2="' + y + '"/>';
      out += '<path class="pl-arrow" d="M' + (W - m.r + 8) + ' ' + y + ' l-7 -4 l0 8z"/>';
      if (row.label) out += '<text class="pl-lab" x="4" y="' + (y + 5) + '">' + esc(row.label) + '</text>';
      ticks.forEach(function (tk) {
        var tx = typeof tk === 'number' ? tk : tk.x;
        var tl = typeof tk === 'number' ? fmt(tk) : tk.l;
        out += '<line class="pl-axis" x1="' + X(tx) + '" y1="' + (y - 4) + '" x2="' + X(tx) + '" y2="' + (y + 4) + '"/>';
        out += '<text class="pl-t" x="' + X(tx) + '" y="' + (y + 20) + '" text-anchor="middle">' + tl + '</text>';
      });
      (row.segs || []).forEach(function (s) {
        var a = (s.a === null || s.a === undefined) ? m.l - 8 : X(s.a);
        var b = (s.b === null || s.b === undefined) ? W - m.r + 8 : X(s.b);
        out += '<line class="pl-sol" x1="' + a + '" y1="' + y + '" x2="' + b + '" y2="' + y + '"/>';
        if (s.a !== null && s.a !== undefined) out += '<circle class="pl-pt' + (s.ac ? '' : ' hollow') + '" cx="' + a + '" cy="' + y + '" r="5"/>';
        if (s.b !== null && s.b !== undefined) out += '<circle class="pl-pt' + (s.bc ? '' : ' hollow') + '" cx="' + b + '" cy="' + y + '" r="5"/>';
      });
      (row.points || []).forEach(function (p) {
        out += '<circle class="pl-pt" cx="' + X(p) + '" cy="' + y + '" r="5"/>';
      });
    });
    return '<svg class="plot numline" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(spec.alt || 'Talnalína') + '">' + out + '</svg>';
  }

  /* ---------- Formerkjalína ---------- */
  function sign(spec) {
    var W = spec.w || 580, H = 128;
    var m = { l: 30, r: 30 };
    var n = spec.roots.length;
    var step = (W - m.l - m.r) / (n + 1);
    var pos = function (i) { return m.l + (i + 1) * step; };
    var y = 66;
    var out = '';
    out += '<line class="pl-axis" x1="' + (m.l - 10) + '" y1="' + y + '" x2="' + (W - m.r + 10) + '" y2="' + y + '"/>';
    out += '<path class="pl-arrow" d="M' + (W - m.r + 10) + ' ' + y + ' l-7 -4 l0 8z"/>';
    for (var i = 0; i <= n; i++) {
      var a = i === 0 ? m.l - 10 : pos(i - 1);
      var b = i === n ? W - m.r + 10 : pos(i);
      var c = (a + b) / 2;
      var sg = spec.signs[i];
      out += '<text class="pl-sign ' + (sg === '+' ? 'pos' : 'neg') + '" x="' + c + '" y="' + (y - 16) + '" text-anchor="middle">' + (sg === '+' ? '+' : '−') + '</text>';
      if (spec.sol && spec.sol[i]) {
        out += '<line class="pl-sol" x1="' + a + '" y1="' + (y + 0) + '" x2="' + b + '" y2="' + y + '"/>';
      }
    }
    spec.roots.forEach(function (r, i) {
      var inc = spec.inc ? !!spec.inc[i] : false;
      out += '<line class="pl-axis" x1="' + pos(i) + '" y1="' + (y - 6) + '" x2="' + pos(i) + '" y2="' + (y + 6) + '"/>';
      out += '<circle class="pl-pt' + (inc ? '' : ' hollow') + '" cx="' + pos(i) + '" cy="' + y + '" r="5"/>';
      out += '<text class="pl-t" x="' + pos(i) + '" y="' + (y + 24) + '" text-anchor="middle">' + r + '</text>';
    });
    if (spec.caption) out += '<text class="pl-lab" x="' + (W / 2) + '" y="' + (H - 6) + '" text-anchor="middle">' + esc(spec.caption) + '</text>';
    return '<svg class="plot signchart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(spec.alt || 'Formerkjalína') + '">' + out + '</svg>';
  }

  window.Plots = {
    render: function (spec) {
      if (!spec) return '';
      if (spec.svg) return '<svg class="plot" viewBox="' + (spec.vb || '0 0 300 160') + '" role="img" aria-label="' + esc(spec.alt || 'Mynd') + '">' + spec.svg + '</svg>';
      if (spec.type === 'graph') return graph(spec);
      if (spec.type === 'numline') return numline(spec);
      if (spec.type === 'sign') return sign(spec);
      return '';
    }
  };
})();
