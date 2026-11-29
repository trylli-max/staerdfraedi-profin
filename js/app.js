/* Forrit: sýnir próf, lausnir og ítarlegar útskýringar */
(function () {
  var app = document.getElementById('app');
  var exams = window.EXAMS;
  var MODES = {
    prof: 'Prófið',
    lausnir: 'Lausnir',
    utskyring: 'Ítarleg útskýring',
    prenta: 'Prenta'
  };

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function inline(s) {
    if (!s) return '';
    var bold = false, out = [];
    String(s).split(/(\$[^$]+\$)/g).forEach(function (p) {
      if (p.length > 1 && p.charAt(0) === '$' && p.charAt(p.length - 1) === '$') {
        var k = katex.renderToString(p.slice(1, -1), { throwOnError: false });
        out.push(bold ? '<strong>' + k + '</strong>' : k);
      } else {
        esc(p).split('**').forEach(function (sg, i) {
          if (i > 0) bold = !bold;
          if (sg) out.push(bold ? '<strong>' + sg + '</strong>' : sg);
        });
      }
    });
    return out.join('');
  }
  function block(m) {
    if (!m) return '';
    var arr = Array.isArray(m) ? m : [m];
    return arr.map(function (x) {
      return '<div class="mb">' + katex.renderToString(x, { displayMode: true, throwOnError: false }) + '</div>';
    }).join('');
  }
  function fig(spec) {
    return spec ? '<figure class="fig">' + Plots.render(spec) + '</figure>' : '';
  }
  function findExam(id) {
    for (var i = 0; i < exams.length; i++) if (exams[i].id === id) return exams[i];
    return null;
  }

  /* ---------- Hlutar ---------- */
  function partsOf(q) {
    return q.parts || [];
  }
  function partLabel(p) {
    return p.l ? '<span class="pl">' + esc(p.l) + ')</span>' : '';
  }

  function plainBlock(key) {
    var pl = window.PLAIN && PLAIN[key];
    if (!pl) return '';
    var h = '<div class="plain"><button type="button" class="plainbtn" aria-expanded="false"><span class="bub" aria-hidden="true">?</span>Útskýring á mannamáli<span class="pchev" aria-hidden="true">›</span></button>' +
      '<div class="plainbox" hidden><p class="pintro">' + inline(pl.intro) + '</p>';
    pl.blocks.forEach(function (b) {
      h += '<h4>' + esc(b.h) + '</h4><div class="psec"><span class="plbl">Hvað er gert</span>';
      b.p.forEach(function (x) { h += '<p>' + inline(x) + '</p>'; });
      h += '</div><div class="psec why"><span class="plbl">Af hverju virkar þetta?</span>';
      (b.why || []).forEach(function (x) { h += '<p>' + inline(x) + '</p>'; });
      h += '</div>';
      if (b.err && b.err.length) {
        h += '<div class="psec err"><span class="plbl">Algengar villur</span><ul>';
        b.err.forEach(function (x) { h += '<li>' + inline(x) + '</li>'; });
        h += '</ul></div>';
      }
    });
    return h + '</div></div>';
  }

  function renderQuestion(exam, q, mode) {
    var stem = q.q || (partsOf(q)[0] && partsOf(q)[0].q) || '';
    var h = '<article class="q' + (mode === 'prof' ? ' open' : '') + '" id="q' + q.n + '">';
    h += '<header class="qh" role="button" tabindex="0"><span class="qn">' + q.n + '</span>';
    if (q.pts) h += '<span class="pts">' + esc(q.pts) + '</span>';
    (q.tags || []).forEach(function (t) {
      h += '<a class="tag" style="--h:' + tagHue(t) + '" href="#/efni/' + encodeURIComponent(t) + '">' + esc(t) + '</a>';
    });
    h += '<span class="chev" aria-hidden="true">›</span><div class="qprev">' + inline(stem) + '</div></header><div class="qbody">';
    if (q.q) h += '<div class="qtext">' + inline(q.q) + '</div>';
    h += fig(q.fig);
    if (q.flag && mode !== 'prof') h += '<p class="callout warn">' + inline(q.flag) + '</p>';

    if (mode !== 'prof') h += plainBlock(q._k || (exam.id + ':' + q.n));
    if (mode === 'utskyring' && q.idea) {
      h += '<div class="callout idea"><strong>Hugmyndin á bak við verkefnið.</strong> ' + inline(q.idea) + '</div>';
    }

    partsOf(q).forEach(function (p) {
      h += '<section class="part">';
      var head = '<div class="phead">' + partLabel(p) + (p.q ? '<span class="ptext">' + inline(p.q) + '</span>' : '') +
        (p.pts ? '<span class="pts small">' + esc(p.pts) + '</span>' : '') + '</div>';
      h += head;
      if (p.fig) h += fig(p.fig);
      if (mode === 'lausnir') {
        h += '<div class="answer"><span class="albl">Svar</span><div>' + inline(p.ans) + '</div></div>';
        var lines = (p.steps || []).map(function (st) { return st.m; }).filter(Boolean);
        if (lines.length) {
          h += '<div class="calc"><div class="clbl">Útreikningur</div>';
          lines.forEach(function (m) { h += block(m); });
          h += '</div>';
        }
        if (p.plot) h += fig(p.plot);
        if (p.note) h += '<p class="callout warn">' + inline(p.note) + '</p>';
      } else if (mode === 'utskyring') {
        h += '<ol class="steps">';
        (p.steps || []).forEach(function (st, i) {
          h += '<li class="step"><div class="stepno">' + (i + 1) + '</div><div class="stepbody">' +
            '<div class="stept">' + inline(st.t) + '</div>' + block(st.m) + '</div></li>';
        });
        h += '</ol>';
        if (p.plot) h += fig(p.plot);
        h += '<div class="answer"><span class="albl">Svar</span><div>' + inline(p.ans) + '</div></div>';
        if (p.tip) h += '<p class="callout tip"><strong>Til að muna.</strong> ' + inline(p.tip) + '</p>';
        if (p.note) h += '<p class="callout warn">' + inline(p.note) + '</p>';
      }
      h += '</section>';
    });
    h += '</div></article>';
    return h;
  }

  function chips(exam) {
    return '<nav class="chips" aria-label="Verkefni">' + exam.questions.map(function (q) {
      return '<button type="button" class="chip" data-q="' + q.n + '">' + q.n + '</button>';
    }).join('') + '</nav>';
  }

  function tabs(exam, mode) {
    var h = '<nav class="tabs" aria-label="Skoðun">';
    Object.keys(MODES).forEach(function (k) {
      h += '<a class="tab' + (k === mode ? ' on' : '') + '" href="#/' + exam.id + '/' + k + '">' + MODES[k] + '</a>';
    });
    h += '</nav>';
    return h;
  }

  /* ---------- Síður ---------- */
  function examYear(e) {
    if (e.year) return e.year;
    var m = /^(\d{4})/.exec(e.id);
    return m ? +m[1] : 0;
  }
  function examSeason(e) {
    return /haust/.test(e.id) ? 'Haust' : (/vor/.test(e.id) ? 'Vor' : '');
  }
  function examSort(e) {
    return examYear(e) * 10 + (examSeason(e) === 'Haust' ? 2 : 1);
  }
  function countParts(e) {
    var n = 0;
    e.questions.forEach(function (q) { n += Math.max(1, partsOf(q).length); });
    return n;
  }
  function topTags(e, k) {
    var c = {};
    e.questions.forEach(function (q) { (q.tags || []).forEach(function (t) { c[t] = (c[t] || 0) + 1; }); });
    return Object.keys(c).sort(function (a, b) { return c[b] - c[a] || a.localeCompare(b, 'is'); }).slice(0, k);
  }
  function tagHue(t) {
    var h = 0;
    for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) % 360;
    return h;
  }
  var ICON = {
    prof: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M14 3v5h5M9 12h7M9 16h5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    lausnir: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m8 12.3 2.8 2.8L16.5 9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    utskyring: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h3v3H5zM5 10.5h3v3H5zM5 16h3v3H5z" fill="currentColor"/><path d="M11 6.5h8M11 12h8M11 17.5h6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    dice: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="9" cy="9" r="1.4" fill="currentColor"/><circle cx="15" cy="15" r="1.4" fill="currentColor"/><circle cx="15" cy="9" r="1.4" fill="currentColor"/><circle cx="9" cy="15" r="1.4" fill="currentColor"/></svg>',
    list: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };

  function examCard(e) {
    var y = examYear(e), se = examSeason(e);
    var badge = y ? '<div class="yr"><b>' + y + '</b>' + (se ? '<span>' + se + '</span>' : '') + '</div>' :
      '<div class="yr txt"><b>' + esc(e.kind || 'Próf') + '</b></div>';
    var where = e.school ? esc(e.school) + (e.course ? ' · ' + esc(e.course) : '') : esc(e.teacher || '');
    var h = '<article class="card ecard">' +
      '<div class="ehead">' + badge + '<div class="etitle"><h3>' + esc(e.title) + '</h3>' +
      (where ? '<p class="meta">' + where + '</p>' : '') +
      (e.teacher && e.school ? '<p class="meta">' + esc(e.teacher) + '</p>' : '') + '</div></div>' +
      '<p class="counts"><span><b>' + e.questions.length + '</b> verkefni</span><span><b>' + countParts(e) + '</b> liðir</span></p>' +
      '<div class="mini">';
    topTags(e, 3).forEach(function (t) {
      h += '<span class="tag" style="--h:' + tagHue(t) + '">' + esc(t) + '</span>';
    });
    h += '</div><div class="cbtns">' +
      '<a class="btn" href="#/' + e.id + '/prof">Prófið</a>' +
      '<a class="btn" href="#/' + e.id + '/lausnir">Lausnir</a>' +
      '<a class="btn primary" href="#/' + e.id + '/utskyring">Ítarleg útskýring</a>' +
      '</div></article>';
    return h;
  }

  var homeTab = 'lok';

  function examRow(e) {
    var y = examYear(e), se = examSeason(e);
    var badge = y ? '<div class="yr"><b>' + y + '</b>' + (se ? '<span>' + se + '</span>' : '') + '</div>' :
      '<div class="yr txt"><b>' + esc(e.kind || 'Próf') + '</b></div>';
    var sub = [e.questions.length + ' verkefni', countParts(e) + ' liðir'];
    if (e.school) sub.push(esc(e.school));
    else if (e.teacher) sub.push(esc(e.teacher));
    return '<article class="erow">' + badge +
      '<div class="einfo"><h3>' + esc(e.title) + '</h3><p class="meta">' + sub.join(' · ') + '</p></div>' +
      '<div class="ebtns">' +
      '<a class="btn sm" href="#/' + e.id + '/prof" title="Spurningarnar einar og sér">Prófið</a>' +
      '<a class="btn sm" href="#/' + e.id + '/lausnir" title="Svör og stuttir útreikningar">Lausnir</a>' +
      '<a class="btn sm primary" href="#/' + e.id + '/utskyring" title="Hvert skref útskýrt">Útskýring</a>' +
      '</div></article>';
  }

  function renderHome() {
    var tags = {}, nq = 0, np = 0;
    exams.forEach(function (e) {
      nq += e.questions.length;
      np += countParts(e);
      e.questions.forEach(function (q) {
        (q.tags || []).forEach(function (t) { tags[t] = (tags[t] || 0) + 1; });
      });
    });
    var main = exams.filter(function (e) { return e.group !== 'annad'; }).sort(function (a, b) { return examSort(b) - examSort(a); });
    var other = exams.filter(function (e) { return e.group === 'annad'; });
    var tagNames = Object.keys(tags).sort(function (a, b) { return a.localeCompare(b, 'is'); });

    var h = '<section class="hero"><div class="mathbits" aria-hidden="true">' +
      '<span style="left:4%;top:14%">π</span><span style="left:20%;top:70%">∑</span><span style="left:46%;top:10%">√</span>' +
      '<span style="left:63%;top:66%">∞</span><span style="left:80%;top:12%">x²</span><span style="left:92%;top:60%">∫</span>' +
      '<span style="left:34%;top:78%">≈</span><span style="left:72%;top:36%">%</span></div>' +
      '<div class="heroin"><h1>Stærðfræði<em>prófin</em></h1>' +
      '<p class="lead">Gömul próf með lausnum og útskýringu á hverju skrefi.</p>' +
      '<div class="herobtns"><a class="btn primary lg" href="#" data-act="rand">' + ICON.dice + 'Slembiverkefni</a>' +
      '<span class="hstat"><b>' + exams.length + '</b> próf</span><span class="hstat"><b>' + nq + '</b> verkefni</span><span class="hstat"><b>' + np + '</b> liðir</span></div>' +
      '</div></section>';

    h += '<nav class="htabs" role="tablist" aria-label="Flokkar">' +
      '<button type="button" role="tab" data-tab="lok">Lokapróf <i>' + main.length + '</i></button>' +
      '<button type="button" role="tab" data-tab="ann">Önnur próf <i>' + other.length + '</i></button>' +
      '<button type="button" role="tab" data-tab="efni">Efni <i>' + tagNames.length + '</i></button>' +
      '<button type="button" role="tab" data-tab="svor">Svarlyklar</button></nav>';
    h += '<div id="hpanel"></div>';
    h += '<p class="footnote">Lausnirnar eru byggðar á handskrifuðum lausnum kennara og voru allar reiknaðar upp á nýtt. Villur í handskrifuðu lausnunum eru merktar með gulum reit. <span class="how">Prófið = spurningar án lausna · Lausnir = svör · Útskýring = hvert skref skýrt.</span></p>';
    app.innerHTML = h;
    document.title = 'Stærðfræðiprófin – gömul próf með ítarlegum lausnum';

    function panel() {
      var p = document.getElementById('hpanel'), x = '';
      Array.prototype.forEach.call(app.querySelectorAll('.htabs button'), function (b) {
        b.classList.toggle('on', b.getAttribute('data-tab') === homeTab);
        b.setAttribute('aria-selected', b.getAttribute('data-tab') === homeTab);
      });
      if (homeTab === 'lok') {
        x = '<p class="muted">STÆR2fj05 í Fjölbrautaskólanum í Garðabæ, nýjustu prófin fyrst.</p><div class="erows">' + main.map(examRow).join('') + '</div>';
      } else if (homeTab === 'ann') {
        x = '<p class="muted">Kaflapróf, æfingar og æfingapróf.</p><div class="erows">' + other.map(examRow).join('') + '</div>';
      } else if (homeTab === 'efni') {
        x = '<p class="muted">Veldu efni til að sjá öll verkefni um það úr öllum prófunum.</p>' +
          '<input class="tagsearch" type="search" placeholder="Leita að efni…" aria-label="Leita að efni" id="tagsearch"><div class="taglist" id="taglist">';
        tagNames.forEach(function (t) {
          x += '<a class="tag big" style="--h:' + tagHue(t) + '" data-t="' + esc(t.toLowerCase()) + '" href="#/efni/' + encodeURIComponent(t) + '">' + esc(t) + ' <span>' + tags[t] + '</span></a>';
        });
        x += '</div>';
      } else {
        x = '<p class="muted">Svör við æfingum úr kennslubók (aðeins svör, án spurninga).</p><div class="erows">' +
          '<article class="erow"><div class="yr txt keyb"><b>Svör</b></div><div class="einfo"><h3>Æfingar 2.2 og 2.3</h3><p class="meta">Ójöfnur með biltáknum</p></div>' +
          '<div class="ebtns"><a class="btn sm primary" href="#/svor">Opna</a></div></article></div>';
      }
      p.innerHTML = x;
      var box = document.getElementById('tagsearch');
      if (box) box.addEventListener('input', function () {
        var v = box.value.trim().toLowerCase();
        Array.prototype.forEach.call(document.querySelectorAll('#taglist .tag'), function (a) {
          a.style.display = !v || a.getAttribute('data-t').indexOf(v) >= 0 ? '' : 'none';
        });
      });
    }
    Array.prototype.forEach.call(app.querySelectorAll('.htabs button'), function (b) {
      b.addEventListener('click', function () { homeTab = b.getAttribute('data-tab'); panel(); });
    });
    panel();

    app.querySelector('[data-act="rand"]').addEventListener('click', function (ev) {
      ev.preventDefault();
      var all = [];
      exams.forEach(function (e) { e.questions.forEach(function (q) { all.push([e, q]); }); });
      var pick = all[Math.floor(Math.random() * all.length)];
      pendingJump = String(pick[1].n);
      location.hash = '#/' + pick[0].id + '/prof';
    });
  }

  function ivTex(s) { return s ? iv(s) : null; }
  function renderKeys() {
    var h = '<div class="examhead"><a class="back" href="#/">← Forsíða</a><h1>Svarlyklar</h1>' +
      '<p class="meta">Svör við æfingum úr kennslubók. Spurningarnar sjálfar fylgja ekki með, aðeins svörin.</p></div>' +
      '<div class="callout idea">' + inline('**Svo þú lesir biltákn rétt.** Hornklofi sem snýr að tölunni þýðir að talan er **með** (lokaður endi), en hornklofi sem snýr frá henni þýðir að talan er **ekki með** (opinn endi). Dæmi: $' + iv('[3,19[') + '$ er $3\\le x<19$ og $' + iv(']1/2,∞[') + '$ er $x>\\tfrac12$.') + '</div>';
    KEYS.forEach(function (k) {
      h += '<section class="keyset"><h2 class="sec">' + esc(k.title) + '</h2><div class="keygrid">';
      k.items.forEach(function (it) {
        h += '<article class="card keyitem"><h3>Dæmi ' + esc(it.n) + '</h3><ul>';
        it.rows.forEach(function (r) {
          h += '<li><span class="pl">' + esc(r[0]) + ')</span>' +
            (r[1] ? katex.renderToString(iv(r[1]), { throwOnError: false }) : '<em class="none">Engin lausn</em>') + '</li>';
        });
        h += '</ul></article>';
      });
      h += '</div></section>';
    });
    app.innerHTML = h;
    document.title = 'Svarlyklar – Stærðfræðiprófin';
  }

  /* ---------- Prentútgáfa prófs ---------- */
  function ptsNum(x) { var m = x ? /^\s*(\d+)/.exec(String(x)) : null; return m ? +m[1] : 0; }
  function blankPlot(pl) {
    if (!pl) return '';
    if (pl.type === 'graph') {
      return Plots.render({ type: 'graph', xmin: pl.xmin, xmax: pl.xmax, ymin: pl.ymin, ymax: pl.ymax, xstep: pl.xstep, ystep: pl.ystep, w: pl.w, h: pl.h, alt: 'Autt hnitakerfi' });
    }
    if (pl.type === 'numline') {
      var rows = pl.rows ? pl.rows.map(function (r) { return { label: r.label }; }) : undefined;
      return Plots.render({ type: 'numline', min: pl.min, max: pl.max, rows: rows, ticks: pl.ticks, alt: 'Auð talnalína' });
    }
    return '';
  }
  function printSpace(p, small) {
    var n = (p.steps || []).length;
    var cm = small ? 0.6 : Math.max(2.4, Math.min(7, 0.95 * n + 1.3));
    return '<div class="pspace" style="height:' + cm.toFixed(1) + 'cm"></div>';
  }
  function chromiumVersion() {
    var m = /(?:Chrome|CriOS|Edg)\/(\d+)/.exec(navigator.userAgent);
    return m ? +m[1] : 0;
  }
  function ptsLabel(x) { return x ? '<span class="ppts">(' + esc(x) + ')</span> ' : ''; }
  function removePrintStyle() {
    var old = document.getElementById('pm-style');
    if (old) old.parentNode.removeChild(old);
  }
  /* ---------- Formúlublað FG ---------- */
  function formulaSheetHTML() {
    var cols = (window.FORMULAS || []).filter(function (c) { return c.length; });
    var h = '<div class="fsheet fn' + cols.length + '"><h2 class="ftitle">Formúlublað</h2><div class="fcols">';
    cols.forEach(function (col) {
      h += '<div class="fcol">';
      col.forEach(function (sec) {
        h += '<section class="fsec"><h3>' + esc(sec.h) + '</h3>';
        sec.rows.forEach(function (row) {
          var one = function (t) { return katex.renderToString(t, { displayMode: true, throwOnError: false }); };
          h += Array.isArray(row) ?
            '<div class="frow multi">' + row.map(function (t) { return '<span>' + one(t) + '</span>'; }).join('') + '</div>' :
            '<div class="frow">' + one(row) + '</div>';
        });
        h += '</section>';
      });
      h += '</div>';
    });
    return h + '</div><p class="fcredit">Byggt á formúlublaði FG (© Fjölbrautaskólinn í Garðabæ, gjört 2017), stytt og uppskrifað á rafrænt form.</p></div>';
  }
  function renderFormulaPage() {
    app.innerHTML = '<div class="examhead noprint"><a class="back" href="#/">← Forsíða</a><h1>Formúlublað</h1>' +
      '<p class="meta">Formúlublað FG, sem má hafa með í lokaprófum. Smelltu á „Prenta“ til að prenta það eða vista sem PDF.</p></div>' +
      '<div class="ptools noprint"><button type="button" class="btn primary" onclick="window.print()">Prenta formúlublaðið</button></div>' +
      '<div class="sheet fpage' + ((window.FORMULAS || []).filter(function (c) { return c.length; }).length > 1 ? '' : ' fsmall') + '">' + formulaSheetHTML() + '</div>';
    document.title = 'Formúlublað – Stærðfræðiprófin';
  }

  /* Prentútgáfa í sama stíl og lokapróf FG: haus og fótur á hverri síðu, nafn og kennitala, punktaleiðbeiningar,
     verkefni með stigum í sviga og autt pláss fyrir svör. */
  function renderPrint(exam) {
    var total = 0;
    exam.questions.forEach(function (q) {
      if (q.pts) total += ptsNum(q.pts);
      partsOf(q).forEach(function (p) { total += ptsNum(p.pts); });
    });
    var ph = exam.printHeader || [
      exam.school || 'Fjölbrautaskólinn í Garðabæ',
      exam.title,
      exam.school ? (exam.kind || 'Próf') : ((exam.kind || 'Lokapróf') + ' í STÆR2fj05')
    ];
    var foot = exam.teacher || '';
    var useBoxes = chromiumVersion() >= 131;  // Chrome/Edge geta sett síðutal í spássíu

    var h = '<div class="examhead noprint"><a class="back" href="#/">← Öll próf</a><h1>' + esc(exam.title) + '</h1>' +
      '<p class="meta">Prentútgáfa í sama stíl og FG-prófin. Smelltu á „Prenta prófið“ og veldu „Vista sem PDF“ ef þú vilt PDF-skjal.</p></div>';
    h += tabs(exam, 'prenta');
    h += '<div class="ptools noprint"><button type="button" class="btn primary" onclick="window.print()">Prenta prófið</button>' +
      '<label><input type="checkbox" id="opt-space" checked> Svarsvæði</label>' +
      '<label><input type="checkbox" id="opt-name" checked> Nafn og kennitala</label>' +
      '<label><input type="checkbox" id="opt-formula" checked> Formúlublað FG aftast</label>' +
      '<a href="#/formulublad">Opna formúlublaðið</a></div>';

    h += '<div class="sheet' + (useBoxes ? ' pm' : '') + '" id="sheet">';
    h += '<div class="pheader"><span>' + esc(ph[0]) + '</span><span>' + esc(ph[1]) + '</span><span>' + esc(ph[2]) + '</span></div>';
    h += '<div class="pname"><span>Nafn:<i></i></span><span>kt:<i class="kt"></i></span></div>';
    var rules = exam.rules ? String(exam.rules).match(/[^.!?]+[.!?]+/g) : null;
    if (rules) {
      if (!/Gangi/.test(exam.rules)) rules.push('Gangi þér vel!');
      h += '<ul class="prules">' + rules.map(function (x) { return '<li>' + inline(x.trim()) + '</li>'; }).join('') + '</ul>';
    }
    exam.questions.forEach(function (q) {
      var parts = partsOf(q);
      var drawQ = /eikna/i.test(q.q || '');
      var single = parts.length === 1 && !parts[0].l;
      h += '<section class="pq"><div class="pqn">' + q.n + '.</div><div class="pqc">';
      h += '<div class="pqs ptext">' + ptsLabel(q.pts) + inline(q.q || '') + '</div>';
      if (q.fig) h += fig(q.fig);
      parts.forEach(function (pt) {
        var draw = (drawQ || /eikna/i.test(pt.q || '')) && pt.plot && (pt.plot.type === 'graph' || pt.plot.type === 'numline');
        h += '<div class="pp' + (single ? ' single' : '') + '">';
        if (pt.l) h += '<div class="ppl">' + esc(pt.l) + '.</div>';
        h += '<div class="ppc">';
        if (pt.q || pt.pts) h += '<div class="ppq ptext">' + ptsLabel(pt.pts) + inline(pt.q || '') + '</div>';
        if (pt.fig) h += fig(pt.fig);
        if (draw) h += '<figure class="fig blank">' + blankPlot(pt.plot) + '</figure>';
        h += printSpace(pt, draw) + '</div></div>';
      });
      h += '</div></section>';
    });
    h += '<section class="pformulas' + ((window.FORMULAS || []).filter(function (c) { return c.length; }).length > 1 ? '' : ' fsmall') + '">' + formulaSheetHTML() + '</section>';
    h += '<div class="pfooter"><span>' + esc(foot) + '</span><span class="pgno"></span></div></div>';
    app.innerHTML = h;
    document.title = exam.title + ' – Prentútgáfa – Stærðfræðiprófin';

    removePrintStyle();
    var st = document.createElement('style');
    st.id = 'pm-style';
    var cs = function (t) { return JSON.stringify(t); };
    var base = 'font: 10pt Arial, Helvetica, sans-serif; color: #666; ';
    var topLine = 'background: linear-gradient(#999, #999) no-repeat left calc(100% - 6mm) / 100% .5pt; vertical-align: bottom; padding-bottom: 8.5mm; ';
    var botLine = 'background: linear-gradient(#999, #999) no-repeat left 6mm / 100% .5pt; vertical-align: top; padding-top: 8.5mm; ';
    var noBox = ['top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-right'].map(function (b) { return '@' + b + ' { content: none; background: none; } '; }).join('');
    st.textContent = '@page formulas { size: A4 landscape; margin: 12mm 14mm; ' + (useBoxes ? noBox : '') + '} @page { size: A4; margin: 28mm 18mm 26mm; ' + (useBoxes ?
      '@top-left { content: ' + cs(ph[0]) + '; ' + base + topLine + '} ' +
      '@top-center { content: ' + cs(ph[1]) + '; ' + base + topLine + '} ' +
      '@top-right { content: ' + cs(ph[2]) + '; ' + base + topLine + 'text-align: right; } ' +
      '@bottom-left { content: ' + cs(foot) + '; ' + base + botLine + '} ' +
      '@bottom-right { content: "Blaðsíða " counter(page) " af " counter(pages); ' + base + botLine + 'text-align: right; } ' : '') + '}';
    document.head.appendChild(st);

    var sheet = document.getElementById('sheet');
    [['opt-space', 'nospace'], ['opt-name', 'noname'], ['opt-formula', 'noformula']].forEach(function (o) {
      var cb = document.getElementById(o[0]);
      cb.addEventListener('change', function () { sheet.classList.toggle(o[1], !cb.checked); });
    });
  }

  function renderExam(exam, mode) {
    if (mode === 'prenta') { renderPrint(exam); return; }
    var h = '<div class="examhead"><a class="back" href="#/">← Öll próf</a>' +
      '<h1>' + esc(exam.title) + '</h1>' +
      '<p class="meta">' + (exam.school ? esc((exam.course ? exam.course + ' · ' : '') + exam.school) : 'STÆR2fj05 · Fjölbrautaskólinn í Garðabæ') + (exam.teacher ? ' · ' + esc(exam.teacher) : '') + '</p></div>';
    h += tabs(exam, mode);
    if (mode === 'prof') {
      if (exam.rules) h += '<div class="callout rules"><strong>Leiðbeiningar.</strong> ' + inline(exam.rules) + '</div>';
      h += '<a class="btn print" href="#/' + exam.id + '/prenta">Prentútgáfa</a>';
    }
    if (exam.note) h += '<p class="callout warn">' + inline(exam.note) + '</p>';
    h += chips(exam);
    h += '<div class="qtools"><button type="button" class="btn sm" data-all="1">Opna öll</button><button type="button" class="btn sm" data-all="0">Loka öllum</button>' + (mode !== 'prof' ? '<button type="button" class="btn sm" data-plainall="1">Mannamál: sýna allt</button>' : '') + '</div>';
    exam.questions.forEach(function (q) { h += renderQuestion(exam, q, mode); });
    h += '<div class="bottomnav">' + tabs(exam, mode) + '</div>';
    app.innerHTML = h;
    document.title = exam.title + ' – ' + MODES[mode] + ' – Stærðfræðiprófin';
    function setAll(on) { Array.prototype.forEach.call(app.querySelectorAll('article.q'), function (a) { a.classList.toggle('open', on); }); }
    Array.prototype.forEach.call(app.querySelectorAll('[data-all]'), function (b) {
      b.addEventListener('click', function () { setAll(b.getAttribute('data-all') === '1'); });
    });
    Array.prototype.forEach.call(app.querySelectorAll('.qh'), function (hd) {
      function tog(ev) { if (ev.target.closest('a')) return; hd.parentNode.classList.toggle('open'); }
      hd.addEventListener('click', tog);
      hd.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); tog(ev); } });
    });
    function setPlain(btn, on) {
      btn.setAttribute('aria-expanded', on ? 'true' : 'false');
      btn.classList.toggle('on', on);
      btn.nextElementSibling.hidden = !on;
    }
    Array.prototype.forEach.call(app.querySelectorAll('.plainbtn'), function (b) {
      b.addEventListener('click', function () { setPlain(b, b.getAttribute('aria-expanded') !== 'true'); });
    });
    var pall = app.querySelector('[data-plainall]');
    if (pall) pall.addEventListener('click', function () {
      var on = pall.getAttribute('data-plainall') === '1';
      if (on) setAll(true);
      Array.prototype.forEach.call(app.querySelectorAll('.plainbtn'), function (b) { setPlain(b, on); });
      pall.setAttribute('data-plainall', on ? '0' : '1');
      pall.textContent = on ? 'Mannamál: fela allt' : 'Mannamál: sýna allt';
    });
    var chipEls = app.querySelectorAll('.chip');
    Array.prototype.forEach.call(chipEls, function (c) {
      c.addEventListener('click', function () {
        var t = document.getElementById('q' + c.getAttribute('data-q'));
        if (t) { t.classList.add('open'); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      });
    });
  }

  function renderTopic(tag) {
    var h = '<div class="examhead"><a class="back" href="#/">← Öll próf</a><h1>' + esc(tag) + '</h1>' +
      '<p class="meta">Öll verkefni um þetta efni</p></div><div class="topiclist">';
    exams.forEach(function (e) {
      e.questions.forEach(function (q) {
        if ((q.tags || []).indexOf(tag) < 0) return;
        var stem = q.q || (partsOf(q)[0] && partsOf(q)[0].q) || '';
        h += '<article class="card topic"><div class="tmeta">' + esc(e.title) + ' · verkefni ' + q.n + '</div>' +
          '<div class="qtext">' + inline(stem) + '</div><div class="cbtns">' +
          '<a class="btn" href="#/' + e.id + '/prof" data-jump="' + q.n + '">Prófið</a>' +
          '<a class="btn" href="#/' + e.id + '/lausnir" data-jump="' + q.n + '">Lausn</a>' +
          '<a class="btn primary" href="#/' + e.id + '/utskyring" data-jump="' + q.n + '">Ítarlega</a>' +
          '</div></article>';
      });
    });
    h += '</div>';
    app.innerHTML = h;
    document.title = tag + ' – Stærðfræðiprófin';
    Array.prototype.forEach.call(app.querySelectorAll('[data-jump]'), function (a) {
      a.addEventListener('click', function () { pendingJump = a.getAttribute('data-jump'); });
    });
  }

  var pendingJump = null;

  /* ---------- Leit (eins og Ctrl+F yfir öll próf) ---------- */
  var LATEX = [[/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2'], [/\\cdot/g, '·'], [/\\le(q)?\b/g, '≤'], [/\\ge(q)?\b/g, '≥'], [/\\neq?\b/g, '≠'],
    [/\\sqrt/g, '√'], [/\\pm/g, '±'], [/\\infty/g, '∞'], [/\\cup/g, '∪'], [/\\cap/g, '∩'], [/\\setminus/g, '\\'], [/\\in\b/g, '∈'],
    [/\\subset/g, '⊂'], [/\\approx/g, '≈'], [/\\(Rightarrow|Leftrightarrow)/g, '⇒'], [/\\circ/g, '°'], [/\\(mathbb|text|mid|left|right|quad|qquad|,|;|!)/g, ' ']];
  function plainText(s) {
    s = String(s == null ? '' : s);
    LATEX.forEach(function (r) { s = s.replace(r[0], r[1]); });
    return s.replace(/[$\\{}*]/g, '').replace(/−/g, '-').replace(/\s+/g, ' ').trim();
  }
  function fold(s) {
    return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/,/g, '.');
  }
  var searchIndex = null;
  function buildIndex() {
    searchIndex = [];
    exams.forEach(function (e) {
      e.questions.forEach(function (q) {
        var fields = [];
        fields.push(['spurning', plainText(q.q)]);
        partsOf(q).forEach(function (p) {
          var lab = p.l ? 'lið ' + p.l : 'spurning';
          fields.push([lab, plainText(p.q)]);
          fields.push(['svar', plainText(p.ans)]);
          (p.steps || []).forEach(function (st) { fields.push(['útskýring', plainText(st.t) + ' ' + plainText(st.m)]); });
        });
        var head = [e.title, e.teacher || '', e.school || '', (q.tags || []).join(' '), 'verkefni ' + q.n].join(' ');
        fields.push(['efni', plainText(head)]);
        fields = fields.filter(function (f) { return f[1]; });
        searchIndex.push({ e: e, q: q, fields: fields.map(function (f) { return [f[0], f[1], fold(f[1])]; }), all: fold(head) + ' ' + fields.map(function (f) { return fold(f[1]); }).join(' ') });
      });
    });
  }
  function hl(txt, words) {
    var f = fold(txt), marks = [];
    words.forEach(function (w) {
      var i = 0;
      while ((i = f.indexOf(w, i)) >= 0) { marks.push([i, i + w.length]); i += w.length; }
    });
    marks.sort(function (a, b) { return a[0] - b[0]; });
    var out = '', pos = 0;
    marks.forEach(function (m) {
      if (m[0] < pos) return;
      out += esc(txt.slice(pos, m[0])) + '<mark>' + esc(txt.slice(m[0], m[1])) + '</mark>';
      pos = m[1];
    });
    return out + esc(txt.slice(pos));
  }
  function snippet(txt, words) {
    var f = fold(txt), at = -1;
    words.forEach(function (w) { var i = f.indexOf(w); if (i >= 0 && (at < 0 || i < at)) at = i; });
    var a = Math.max(0, at - 50), b = Math.min(txt.length, a + 170);
    return (a > 0 ? '… ' : '') + txt.slice(a, b) + (b < txt.length ? ' …' : '');
  }
  function renderSearch(query) {
    if (!searchIndex) buildIndex();
    var words = fold(query).split(/\s+/).filter(Boolean).map(function (w) { return w.length >= 6 ? w.slice(0, -1) : w; });
    var hits = searchIndex.filter(function (it) {
      return words.every(function (w) { return it.all.indexOf(w) >= 0; });
    });
    var h = '<div class="examhead"><a class="back" href="#/">← Forsíða</a><h1>Leit</h1><p class="meta">' +
      (hits.length ? hits.length + ' verkefni fundust fyrir „' + esc(query) + '“' : 'Ekkert fannst fyrir „' + esc(query) + '“') + '</p></div>';
    if (!hits.length) {
      h += '<p class="muted">Prófaðu færri eða styttri orð, til dæmis „hallatala“, „fleygbogi“, „algildi“ eða tölu eins og „x^2“.</p>';
    }
    hits.slice(0, 60).forEach(function (it) {
      var best = null;
      it.fields.forEach(function (f) {
        if (!best && words.some(function (w) { return f[2].indexOf(w) >= 0; })) best = f;
      });
      var stem = it.fields[0] ? it.fields[0][1] : '';
      var link = '#/' + it.e.id;
      h += '<article class="card topic"><div class="tmeta">' + esc(it.e.title) + ' · verkefni ' + it.q.n + '</div>';
      if (stem) h += '<div class="qtext sres">' + hl(snippet(stem, words), words) + '</div>';
      if (best && best[1] !== stem) h += '<div class="sres sfield"><span class="sf">' + esc(best[0]) + '</span> ' + hl(snippet(best[1], words), words) + '</div>';
      h += '<div class="cbtns"><a class="btn sm" href="' + link + '/prof" data-jump="' + it.q.n + '">Prófið</a>' +
        '<a class="btn sm" href="' + link + '/lausnir" data-jump="' + it.q.n + '">Lausn</a>' +
        '<a class="btn sm primary" href="' + link + '/utskyring" data-jump="' + it.q.n + '">Ítarlega</a></div></article>';
    });
    if (hits.length > 60) h += '<p class="muted">Sýni 60 fyrstu niðurstöður. Þrengdu leitina til að sjá fleiri.</p>';
    app.innerHTML = h;
    document.title = 'Leit: ' + query + ' – Stærðfræðiprófin';
    Array.prototype.forEach.call(app.querySelectorAll('[data-jump]'), function (a) {
      a.addEventListener('click', function () { pendingJump = a.getAttribute('data-jump'); });
    });
  }
  (function () {
    var box = document.getElementById('gsearch');
    if (!box) return;
    var timer = null;
    box.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        var v = box.value.trim();
        if (!v) { if (/^#\/leit\//.test(location.hash)) location.hash = '#/'; return; }
        var url = '#/leit/' + encodeURIComponent(v);
        if (/^#\/leit\//.test(location.hash)) history.replaceState(null, '', url); else history.pushState(null, '', url);
        window.scrollTo(0, 0);
        renderSearch(v);
      }, 120);
    });
    box.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') { box.value = ''; box.blur(); if (/^#\/leit\//.test(location.hash)) location.hash = '#/'; }
    });
    document.addEventListener('keydown', function (ev) {
      var tag = (ev.target.tagName || '').toLowerCase();
      var typing = tag === 'input' || tag === 'textarea';
      if ((ev.key === '/' && !typing && !ev.ctrlKey && !ev.metaKey) || ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k')) {
        ev.preventDefault(); box.focus(); box.select();
      }
    });
  })();

  // Glósur: handskrifaðar glósur skrifaðar upp (data/glosur.js)
  function noteBlock(b) {
    if (b.h) return '<h3 class="gh3">' + inline(b.h) + '</h3>';
    if (b.p) return '<p>' + String(b.p).split('<br>').map(inline).join('<br>') + '</p>';
    if (b.m) return block(b.m);
    if (b.box) {
      return '<div class="gbox">' + (b.label ? '<span class="glbl">' + esc(b.label) + '</span>' : '') +
        '<div class="gformula">' + katex.renderToString(b.box, { displayMode: true, throwOnError: false }) + '</div></div>';
    }
    if (b.note) return '<div class="callout tip">' + inline(b.note) + '</div>';
    if (b.fig) return fig(b.fig) + (b.caption ? '<p class="figcap">' + inline(b.caption) + '</p>' : '');
    if (b.ex) {
      var h = '<div class="gex"><p class="gq"><b class="gn">' + esc(b.ex) + '</b>' + (b.q ? ' ' + inline(b.q) : '') + '</p>';
      if (b.steps && b.steps.length) {
        h += '<div class="gsteps">';
        b.steps.forEach(function (st) {
          var m = /^\\text\{([^{}]*)\}\s*(.*)$/.exec(st);
          // Skref sem byrja á texta birtast sem textalína með innfelldri formúlu (brotnar á mjóum skjá)
          h += m ? '<p class="gline"><b>' + esc(m[1].trim()) + '</b> ' + katex.renderToString(m[2], { throwOnError: false }) + '</p>' : block(st);
        });
        h += '</div>';
      }
      if (b.ans) {
        h += '<div class="answer"><span class="albl">Svar</span><span>' +
          (b.ansText ? inline(b.ans) : katex.renderToString(b.ans, { throwOnError: false })) + '</span></div>';
      }
      return h + '</div>';
    }
    return '';
  }
  function renderNotes() {
    var G = window.GLOSUR || [];
    var h = '<div class="examhead"><a class="back" href="#/">← Forsíða</a><h1>Glósur</h1>' +
      '<p class="meta">Handskrifaðar glósur um beina línu, 2. stigs jöfnur, fleygboga og margliður, skrifaðar upp með stærðfræðiletri.</p></div>' +
      '<nav class="gtoc" aria-label="Efnisyfirlit">';
    G.forEach(function (sec) { h += '<button type="button" class="chip" data-g="' + esc(sec.id) + '">' + esc(sec.title) + '</button>'; });
    h += '</nav>';
    G.forEach(function (sec) {
      h += '<section class="card gsec" id="g-' + esc(sec.id) + '"><h2 class="sec">' + esc(sec.title) + '</h2>';
      sec.blocks.forEach(function (b) { h += noteBlock(b); });
      h += '</section>';
    });
    app.innerHTML = h;
    document.title = 'Glósur – Stærðfræðiprófin';
    Array.prototype.forEach.call(app.querySelectorAll('.gtoc [data-g]'), function (b) {
      b.addEventListener('click', function () {
        var t = document.getElementById('g-' + b.getAttribute('data-g'));
        if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  function route() {
    var hash = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    var parts = hash.split('/');
    window.scrollTo(0, 0);
    removePrintStyle();
    if (!hash) { renderHome(); return; }
    var gs = document.getElementById('gsearch');
    if (gs && parts[0] !== 'leit') gs.value = '';
    if (parts[0] === 'leit') { var qq = parts.slice(1).join('/'); if (gs) gs.value = qq; renderSearch(qq); return; }
    if (parts[0] === 'svor') { renderKeys(); return; }
    if (parts[0] === 'glosur') { renderNotes(); return; }
    if (parts[0] === 'formulublad') { renderFormulaPage(); return; }
    if (parts[0] === 'efni') { renderTopic(parts.slice(1).join('/')); return; }
    var exam = findExam(parts[0]);
    var mode = parts[1] || 'prof';
    if (!exam || !MODES[mode]) { renderHome(); return; }
    renderExam(exam, mode);
    if (pendingJump) {
      var t = document.getElementById('q' + pendingJump);
      pendingJump = null;
      if (t) { t.classList.add('open'); setTimeout(function () { t.scrollIntoView({ block: 'start' }); }, 30); }
    }
  }

  function markNav() {
    var cur = /^#\/svor/.test(location.hash) ? 'svor' : /^#\/glosur/.test(location.hash) ? 'glosur' : /^#\/formulublad/.test(location.hash) ? 'formulublad' : 'home';
    Array.prototype.forEach.call(document.querySelectorAll('.topnav a'), function (a) {
      var on = a.getAttribute('data-nav') === cur;
      a.classList.toggle('on', on);
    });
  }
  window.addEventListener('hashchange', function () { route(); markNav(); });
  route();
  markNav();
})();
