/* Sameiginleg hjálparföll fyrir gagnaskrárnar.
   r`...`  = hrár strengur (engin tvöföld skástrik þarf í LaTeX)
   s(skýring, stærðfræði) = eitt skref í lausn
*/
window.r = String.raw;
window.s = function (t, m) { return { t: t, m: m }; };
window.EXAMS = [];

/* Sum verkefni koma fyrir í fleiri en einu prófi. Þessi föll afrita verkefni
   (eða lið) úr prófi sem er þegar búið að hlaða og leyfa að breyta einstökum reitum. */
function findQ(examId, n) {
  var e = EXAMS.filter(function (x) { return x.id === examId; })[0];
  return e.questions.filter(function (x) { return x.n === n; })[0];
}
window.cloneQ = function (examId, n, over) {
  var src = findQ(examId, n);
  var c = JSON.parse(JSON.stringify(src));
  c._k = src._k || examId + ':' + n;
  Object.keys(over || {}).forEach(function (k) { c[k] = over[k]; });
  return c;
};
window.cloneP = function (examId, n, idx, over) {
  var sq = findQ(examId, n), sp = sq.parts[idx];
  var c = JSON.parse(JSON.stringify(sp));
  c._pk = (sq._k || examId + ':' + n) + ':' + (sp.l || idx);
  Object.keys(over || {}).forEach(function (k) { c[k] = over[k]; });
  return c;
};

/* Vennmynd með þremur mengjum.
   o.labels: texti í hverju svæði; lyklar A, B, C, AB, AC, BC, ABC, out (nýjast: "\n" gefur nýja línu)
   o.shade:  listi af svæðum sem eru skyggð
   o.names:  heiti mengjanna (sjálfgefið ['A','B','C'])
   o.small:  minna letur í svæðum (fyrir upptalningu stak)                                       */
window.venn3 = (function () {
  var uid = 0;
  var CS = { A: [140, 100], B: [220, 100], C: [180, 162] }, R = 72;
  var POS = { A: [100, 88], B: [260, 88], C: [180, 208], AB: [180, 68], AC: [128, 150], BC: [232, 150], ABC: [180, 124], out: [40, 214] };
  var LET = { A: [60, 36], B: [300, 36], C: [268, 232] };
  return function (o) {
    o = o || {};
    var id = 'vn' + (++uid) + '_';
    var names = o.names || ['A', 'B', 'C'];
    var out = '<defs>';
    ['A', 'B', 'C'].forEach(function (l) {
      out += '<clipPath id="' + id + l + '"><circle cx="' + CS[l][0] + '" cy="' + CS[l][1] + '" r="' + R + '"/></clipPath>';
    });
    out += '</defs>';
    out += '<rect class="geo" x="6" y="6" width="348" height="238" rx="4"/>';
    (o.shade || []).forEach(function (key, i) {
      var ins = key === 'out' ? [] : key.split('');
      var outs = ['A', 'B', 'C'].filter(function (l) { return ins.indexOf(l) < 0; });
      var mid = id + 'm' + i;
      out += '<mask id="' + mid + '"><rect x="0" y="0" width="360" height="250" fill="#fff"/>' +
        outs.map(function (l) { return '<circle cx="' + CS[l][0] + '" cy="' + CS[l][1] + '" r="' + R + '" fill="#000"/>'; }).join('') + '</mask>';
      var inner = '<rect x="6" y="6" width="348" height="238" class="vshade" mask="url(#' + mid + ')"/>';
      ins.forEach(function (l) { inner = '<g clip-path="url(#' + id + l + ')">' + inner + '</g>'; });
      out += inner;
    });
    ['A', 'B', 'C'].forEach(function (l) {
      out += '<circle class="geo" cx="' + CS[l][0] + '" cy="' + CS[l][1] + '" r="' + R + '"/>';
    });
    ['A', 'B', 'C'].forEach(function (l, i) {
      out += '<text class="geo-t i" x="' + LET[l][0] + '" y="' + LET[l][1] + '" text-anchor="middle">' + names[i] + '</text>';
    });
    var fs = o.small ? 12.5 : 16;
    Object.keys(o.labels || {}).forEach(function (k) {
      var lines = String(o.labels[k]).split('\n'), p = POS[k], lh = fs + 2;
      var y0 = p[1] - (lines.length - 1) * lh / 2 + fs * 0.35;
      lines.forEach(function (ln, i) {
        out += '<text class="geo-t" style="font-size:' + fs + 'px" x="' + p[0] + '" y="' + (y0 + i * lh) + '" text-anchor="middle">' + ln + '</text>';
      });
    });
    return { vb: '0 0 360 250', svg: out, alt: o.alt || 'Vennmynd með þremur mengjum' };
  };
})();

/* Bilmerki: iv(']-1/2,3/2[') skilar LaTeX fyrir ]−1/2, 3/2[ */
window.iv = function (str) {
  var a = str.charAt(0), b = str.charAt(str.length - 1);
  var inner = str.slice(1, -1).replace(/(-?)(\d+)\/(\d+)/g, function (m, sg, n, d) { return (sg ? '-' : '') + '\\frac{' + n + '}{' + d + '}'; }).replace(/∞/g, '\\infty').replace(/,/g, ',\\,');
  return '\\left' + a + inner + '\\right' + b;
};
