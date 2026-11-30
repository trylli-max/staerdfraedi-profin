/* Forrit: sýnir próf, lausnir og ítarlegar útskýringar */
(function () {
  var app = document.getElementById('app');
  var exams = window.EXAMS;
  var MODES = {
    prof: 'Prófið',
    lausnir: 'Lausnir',
    utskyring: 'Ítarleg útskýring',
    timi: 'Tímapróf',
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
    if (/^gen-/.test(id)) return genExam(id);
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
    if (mode !== 'prof') h += noteLinks(q.tags);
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

    var h = '<header class="homehead"><h1>Stærðfræðiprófin</h1>' +
      '<p class="lead">Gömul próf í STÆR2fj05 með lausnum og skýringum á hverju skrefi.</p>' +
      '<p class="homelinks"><a class="btn primary" href="#" data-act="rand">Slembiverkefni</a> ' +
      '<a class="btn" href="#/aefa">Búa til próf</a>' +
      '<span class="hstat">' + exams.length + ' próf, ' + nq + ' verkefni, ' + np + ' liðir</span></p></header>';

    var allQ = [];
    main.forEach(function (e) { e.questions.forEach(function (q) { if (q.q && q.q.length > 25) allQ.push([e, q]); }); });
    var day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
    var dq = allQ[(day * 7919) % allQ.length];
    if (dq) {
      var txt = String(dq[1].q); if (txt.length > 170) txt = txt.slice(0, 170).replace(/\s+\S*$/, '') + '…';
      h += '<a class="dagsins" href="#" data-act="daily"><span class="dl">Dæmi dagsins</span><span class="dt">' + inline(txt) + '</span>' +
        '<span class="dm">' + esc(dq[0].title) + ', verkefni ' + dq[1].n + ' →</span></a>';
    }
    h += '<nav class="htabs" role="tablist" aria-label="Flokkar">' +
      '<button type="button" role="tab" data-tab="lok">Lokapróf <i>' + main.length + '</i></button>' +
      '<button type="button" role="tab" data-tab="ann">Önnur próf <i>' + other.length + '</i></button>' +
      '<button type="button" role="tab" data-tab="efni">Efni <i>' + tagNames.length + '</i></button>' +
      '<button type="button" role="tab" data-tab="svor">Svarlyklar</button></nav>';
    h += '<div id="hpanel"></div>';
    h += '<p class="footnote">Lausnirnar byggja á handskrifuðum lausnum kennara og eru allar reiknaðar upp á nýtt. Villur í handskrifuðu lausnunum eru merktar með gulum reit. <span class="how">Prófið = spurningar án lausna · Lausnir = svör · Útskýring = hvert skref skýrt.</span></p>';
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

    var dl = app.querySelector('[data-act="daily"]');
    if (dl) dl.addEventListener('click', function (ev) {
      ev.preventDefault();
      pendingJump = String(dq[1].n);
      location.hash = '#/' + dq[0].id + '/prof';
    });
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
  /* „Vista sem PDF“: vafrar bjóða PDF-vistun í prentglugganum. Titill síðunnar verður sjálfgefið skráarnafn. */
  function savePdf(name) {
    var old = document.title;
    document.title = name;
    var restore = function () { document.title = old; window.removeEventListener('afterprint', restore); };
    window.addEventListener('afterprint', restore);
    window.print();
    setTimeout(function () { if (document.title === name) restore(); }, 60000);
  }
  window.savePdf = savePdf;

  function renderFormulaPage() {
    app.innerHTML = '<div class="examhead noprint"><a class="back" href="#/">← Forsíða</a><h1>Formúlublað</h1>' +
      '<p class="meta">Formúlublað FG, sem má hafa með í lokaprófum. Smelltu á „Vista sem PDF“ eða „Prenta“.</p></div>' +
      '<div class="ptools noprint"><button type="button" class="btn primary" onclick="window.print()">Prenta formúlublaðið</button>' +
        '<button type="button" class="btn" onclick="savePdf(\'Formúlublað STÆR2fj05\')">Vista sem PDF</button></div>' +
      '<div class="sheet fpage' + ((window.FORMULAS || []).filter(function (c) { return c.length; }).length > 1 ? '' : ' fsmall') + '">' + formulaSheetHTML() + '</div>';
    document.title = 'Formúlublað – Stærðfræðiprófin';
  }

  /* Prentútgáfa í sama stíl og lokapróf FG: haus og fótur á hverri síðu, nafn og kennitala, punktaleiðbeiningar,
     verkefni með stigum í sviga og autt pláss fyrir svör. */
  function keyHTML(pt) {
    var h = '<div class="pkey"><div class="pkeyans"><b>Svar:</b> ' + inline(pt.ans || '') + '</div>';
    if (pt.steps && pt.steps.length) {
      h += '<ol class="pkeysteps">';
      pt.steps.forEach(function (st) { h += '<li>' + inline(st.t) + block(st.m) + '</li>'; });
      h += '</ol>';
    }
    if (pt.plot) h += fig(pt.plot);
    if (pt.note) h += '<p class="pkeynote">' + inline(pt.note) + '</p>';
    return h + '</div>';
  }
  function renderPrint(exam, key) {
    var total = examTotal(exam);
    var ph = exam.printHeader || [
      exam.school || 'Fjölbrautaskólinn í Garðabæ',
      exam.title,
      exam.school ? (exam.kind || 'Próf') : ((exam.kind || 'Lokapróf') + ' í STÆR2fj05')
    ];
    if (key) ph = [ph[0], 'Lausnir', ph[2]];
    var foot = exam.teacher || '';
    var useBoxes = chromiumVersion() >= 131;  // Chrome/Edge geta sett síðutal í spássíu

    var h = '<div class="examhead noprint"><a class="back" href="#/">← Öll próf</a><h1>' + esc(exam.title) + '</h1>' +
      '<p class="meta">' + (key ? 'Prentaður lausnarlykill' : 'Prentútgáfa í sama stíl og FG-prófin') + '. Smelltu á „Vista sem PDF“ (eða „Prenta“ og veldu PDF sem prentara) til að fá PDF-skjal.</p></div>';
    h += tabs(exam, 'prenta');
    if (key) {
      h += '<div class="ptools noprint"><button type="button" class="btn primary" onclick="window.print()">Prenta lausnarlykilinn</button>' +
        '<button type="button" class="btn" data-pdf="1">Vista sem PDF</button>' +
        '<label><input type="checkbox" id="opt-nosteps"> Aðeins svör (án skrefa)</label>' +
        '<a href="#/' + exam.id + '/prenta">Prenta prófið sjálft</a></div>';
    } else {
      h += '<div class="ptools noprint"><button type="button" class="btn primary" onclick="window.print()">Prenta prófið</button>' +
        '<button type="button" class="btn" data-pdf="1">Vista sem PDF</button>' +
        '<label><input type="checkbox" id="opt-space" checked> Svarsvæði</label>' +
        '<label><input type="checkbox" id="opt-name" checked> Nafn og kennitala</label>' +
        '<label><input type="checkbox" id="opt-formula" checked> Formúlublað FG aftast</label>' +
        '<a href="#/' + exam.id + '/prenta/lausnir">Prenta lausnarlykil</a> <a href="#/formulublad">Opna formúlublaðið</a></div>';
    }

    h += '<div class="sheet' + (useBoxes ? ' pm' : '') + (key ? ' key' : '') + '" id="sheet">';
    h += '<div class="pheader"><span>' + esc(ph[0]) + '</span><span>' + esc(ph[1]) + '</span><span>' + esc(ph[2]) + '</span></div>';
    if (key) h += '<div class="pkeytitle">Lausnarlykill</div>';
    else h += '<div class="pname"><span>Nafn:<i></i></span><span>kt:<i class="kt"></i></span></div>';
    var rules = (!key && exam.rules) ? String(exam.rules).match(/[^.!?]+[.!?]+/g) : null;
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
        if (key) h += keyHTML(pt);
        else {
          if (draw) h += '<figure class="fig blank">' + blankPlot(pt.plot) + '</figure>';
          h += printSpace(pt, draw);
        }
        h += '</div></div>';
      });
      h += '</div></section>';
    });
    if (!key) h += '<section class="pformulas' + ((window.FORMULAS || []).filter(function (c) { return c.length; }).length > 1 ? '' : ' fsmall') + '">' + formulaSheetHTML() + '</section>';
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
    var pdfBtn = app.querySelector('[data-pdf]');
    if (pdfBtn) pdfBtn.addEventListener('click', function () { savePdf(exam.title + (key ? ' – Lausnir' : '') + ' STÆR2fj05'); });
    [['opt-space', 'nospace'], ['opt-name', 'noname'], ['opt-formula', 'noformula']].concat(key ? [['opt-nosteps', 'nosteps', true]] : []).forEach(function (o) {
      var cb = document.getElementById(o[0]);
      if (cb) cb.addEventListener('change', function () { sheet.classList.toggle(o[1], o[2] ? cb.checked : !cb.checked); });
    });
  }

  function renderExam(exam, mode, variant) {
    if (mode === 'prenta') { renderPrint(exam, variant === 'lausnir'); return; }
    if (mode === 'timi') { renderTimed(exam); return; }
    var h = '<div class="examhead"><a class="back" href="#/">← Öll próf</a>' +
      '<h1>' + esc(exam.title) + '</h1>' +
      '<p class="meta">' + (exam.school ? esc((exam.course ? exam.course + ' · ' : '') + exam.school) : 'STÆR2fj05 · Fjölbrautaskólinn í Garðabæ') + (exam.teacher ? ' · ' + esc(exam.teacher) : '') + '</p></div>';
    h += tabs(exam, mode);
    if (exam.gen) h += genBar(exam);
    if (mode === 'lausnir') h += '<a class="btn print" href="#/' + exam.id + '/prenta/lausnir">Prenta lausnarlykil</a>';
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
    (window.GLOSUR || []).forEach(function (sec) {
      var txt = noteText(sec);
      searchIndex.push({ note: sec, fields: [['glósur', txt, fold(txt)]], all: fold(sec.title) + ' ' + fold(txt) });
    });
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
      (hits.length ? hits.length + ' niðurstöður fundust fyrir „' + esc(query) + '“' : 'Ekkert fannst fyrir „' + esc(query) + '“') + '</p></div>';
    if (!hits.length) {
      h += '<p class="muted">Prófaðu færri eða styttri orð, til dæmis „hallatala“, „fleygbogi“, „algildi“ eða tölu eins og „x^2“.</p>';
    }
    hits.slice(0, 60).forEach(function (it) {
      if (it.note) {
        h += '<article class="card topic"><div class="tmeta">Glósur · ' + esc(it.note.title) + '</div><div class="sres sfield">' + hl(snippet(it.fields[0][1], words), words) + '</div>' +
          '<div class="cbtns"><a class="btn sm primary" href="#/glosur/' + it.note.id + '">Opna glósur</a></div></article>';
        return;
      }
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
  function renderNotes(openId) {
    var G = window.GLOSUR || [];
    var h = '<div class="examhead"><a class="back" href="#/">← Forsíða</a><h1>Glósur</h1>' +
      '<p class="meta">Handskrifaðar glósur um beina línu, 2. stigs jöfnur, fleygboga og margliður, skrifaðar upp með stærðfræðiletri.</p></div>' +
      '<p class="gtools"><button type="button" class="btn sm" id="gplain-all" data-on="1">Mannamál: sýna allt</button></p><nav class="gtoc" aria-label="Efnisyfirlit">';
    G.forEach(function (sec) { h += '<button type="button" class="chip" data-g="' + esc(sec.id) + '">' + esc(sec.title) + '</button>'; });
    h += '</nav>';
    G.forEach(function (sec) {
      h += '<section class="card gsec" id="g-' + esc(sec.id) + '"><h2 class="sec">' + esc(sec.title) + '</h2>';
      var nt = noteTags(sec.id);
      h += plainBlock('glosur:' + sec.id);
      if (nt.length) h += '<p class="gnotesrc">Æfðu þetta efni: ' + nt.map(function (t) { return '<a class="tag" style="--h:' + tagHue(t) + '" href="#/efni/' + encodeURIComponent(t) + '">' + esc(t) + '</a>'; }).join(' ') + '</p>';
      sec.blocks.forEach(function (b) { h += noteBlock(b); });
      h += '</section>';
    });
    app.innerHTML = h;
    document.title = 'Glósur – Stærðfræðiprófin';
    function setPlainBtn(b, on) { b.setAttribute('aria-expanded', on ? 'true' : 'false'); b.classList.toggle('on', on); b.nextElementSibling.hidden = !on; }
    Array.prototype.forEach.call(app.querySelectorAll('.plainbtn'), function (b) {
      b.addEventListener('click', function () { setPlainBtn(b, b.getAttribute('aria-expanded') !== 'true'); });
    });
    var pall = document.getElementById('gplain-all');
    if (pall) pall.addEventListener('click', function () {
      var on = pall.getAttribute('data-on') === '1';
      Array.prototype.forEach.call(app.querySelectorAll('.plainbtn'), function (b) { setPlainBtn(b, on); });
      pall.setAttribute('data-on', on ? '0' : '1');
      pall.textContent = on ? 'Mannamál: fela allt' : 'Mannamál: sýna allt';
    });
    if (openId) setTimeout(function () { var t = document.getElementById('g-' + openId); if (t) { t.scrollIntoView({ block: 'start' }); t.classList.add('flash'); } }, 40);
    Array.prototype.forEach.call(app.querySelectorAll('.gtoc [data-g]'), function (b) {
      b.addEventListener('click', function () {
        var t = document.getElementById('g-' + b.getAttribute('data-g'));
        if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* Staðfestingarrammi á síðunni sjálfri. confirm() getur verið lokað á í sumum vöfrum og þá virðast hnappar gera ekkert. */
  function askConfirm(msg, okText, onOk, noText) {
    var ov = document.createElement('div');
    ov.className = 'modal';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.innerHTML = '<div class="mbox"><p>' + esc(msg) + '</p><div class="mbtns">' +
      (noText === null ? '' : '<button type="button" class="btn" data-m="no">' + esc(noText || 'Nei, til baka') + '</button>') +
      '<button type="button" class="btn primary" data-m="yes">' + esc(okText) + '</button></div></div>';
    document.body.appendChild(ov);
    function close() { document.removeEventListener('keydown', key, true); if (ov.parentNode) ov.parentNode.removeChild(ov); }
    function key(ev) { if (ev.key === 'Escape') { ev.stopPropagation(); close(); } }
    document.addEventListener('keydown', key, true);
    ov.addEventListener('click', function (ev) {
      var b = ev.target.closest('button');
      if (b && b.getAttribute('data-m') === 'yes') { close(); if (onOk) onOk(); }
      else if (b || ev.target === ov) close();
    });
    var first = ov.querySelector('[data-m="no"]') || ov.querySelector('[data-m="yes"]');
    if (first) first.focus();
  }

  /* ================= Æfa: prófasmiður, tímapróf og árangur ================= */
  function partCount(q) { return Math.max(1, partsOf(q).length); }
  function qPoints(q) {
    var n = ptsNum(q.pts);
    if (!n) partsOf(q).forEach(function (p) { n += ptsNum(p.pts); });
    return n;
  }
  function examTotal(exam) {
    var t = 0;
    exam.questions.forEach(function (q) { t += qPoints(q); });
    return t;
  }
  // Stig fyrir lið: stig liðarins, annars stig verkefnisins (ef einn liður) eða jöfn skipting
  function markPts(q, p) {
    var n = ptsNum(p.pts);
    if (!n) { var qp = qPoints(q); n = qp ? qp / partCount(q) : 0; }
    return n;
  }
  function fmtNum(x) { return (Math.round(x * 10) / 10).toString().replace('.', ','); }

  /* --- Geymsla í vafranum (aðeins fyrir þig, fer aldrei af tölvunni) --- */
  var STORE_KEY = 'stae.v1';
  function storeGet() { try { var s = localStorage.getItem(STORE_KEY); return s ? JSON.parse(s) : {}; } catch (e) { return {}; } }
  function storeSet(o) { try { localStorage.setItem(STORE_KEY, JSON.stringify(o)); return true; } catch (e) { return false; } }

  /* --- Prófasmiður: slembið próf úr verkefnum sem eru á síðunni --- */
  var TOPICS = ['Línur', 'Mengi', 'Algildi', 'Ójöfnur', 'Annars stigs jöfnur', 'Rótarjöfnur', 'Fleygbogar', 'Margliður', 'Formerkjagreining', 'Verkefnadæmi'];
  var SKIP_TAGS = ['Sannanir', 'Hornafræði'];
  var qpool = null;
  function getPool() {
    if (qpool) return qpool;
    var seen = {};
    qpool = [];
    exams.forEach(function (e) {
      e.questions.forEach(function (q) {
        var key = q._k || (e.id + ':' + q.n);
        if (seen[key]) return;
        seen[key] = 1;
        var tags = q.tags || [];
        if (tags.some(function (t) { return SKIP_TAGS.indexOf(t) >= 0; })) return;
        if (!tags.some(function (t) { return TOPICS.indexOf(t) >= 0; })) return;
        var ps = partsOf(q);
        if (!ps.length || !ps.every(function (p) { return p.steps && p.steps.length; })) return;
        var pts = qPoints(q);
        if (!pts) return;
        qpool.push({ q: q, key: key, pts: pts });
      });
    });
    return qpool;
  }
  function seedRng(seed) {
    var h = 1779033703 ^ seed.length;
    for (var i = 0; i < seed.length; i++) { h = Math.imul(h ^ seed.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
    return function () {
      h = Math.imul(h ^ (h >>> 16), 2246822507);
      h = Math.imul(h ^ (h >>> 13), 3266489909);
      h ^= h >>> 16;
      return (h >>> 0) / 4294967296;
    };
  }
  function shuffled(a, r) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function topicIdx(q) {
    var m = 99;
    (q.tags || []).forEach(function (t) { var i = TOPICS.indexOf(t); if (i >= 0 && i < m) m = i; });
    return m;
  }
  function topicsMask(list) {
    var m = 0;
    list.forEach(function (t) { var i = TOPICS.indexOf(t); if (i >= 0) m |= (1 << i); });
    return m;
  }
  function newGenId(maskNum, pts) {
    return 'gen-' + Math.random().toString(36).slice(2, 8) + '-' + maskNum.toString(36) + '-' + pts;
  }
  var genCache = {};
  function genExam(id) {
    if (genCache[id]) return genCache[id];
    var m = /^gen-([0-9a-z]+)-([0-9a-z]+)-(\d+)$/.exec(id);
    if (!m) return null;
    var seed = m[1], maskNum = parseInt(m[2], 36), target = +m[3];
    var sel = TOPICS.filter(function (t, i) { return maskNum & (1 << i); });
    if (!sel.length || !target) return null;
    var cand = getPool().filter(function (it) { return it.q.tags.some(function (t) { return sel.indexOf(t) >= 0; }); });
    if (!cand.length) return null;
    var r = seedRng(seed), best = null;
    for (var tries = 0; tries < 80; tries++) {
      var order = shuffled(cand, r), chosen = [], total = 0;
      shuffled(sel, r).forEach(function (t) {
        for (var i = 0; i < order.length; i++) {
          var it = order[i];
          if (chosen.indexOf(it) >= 0 || it.q.tags.indexOf(t) < 0 || total + it.pts > target) continue;
          chosen.push(it); total += it.pts; break;
        }
      });
      order.forEach(function (it) { if (chosen.indexOf(it) < 0 && total + it.pts <= target) { chosen.push(it); total += it.pts; } });
      var cov = sel.filter(function (t) { return chosen.some(function (it) { return it.q.tags.indexOf(t) >= 0; }); }).length;
      var score = Math.abs(target - total) * 3 - cov;
      if (!best || score < best.score) best = { score: score, chosen: chosen, total: total };
      if (total === target && cov === sel.length) break;
    }
    if (!best || !best.chosen.length) return null;
    var picked = best.chosen.map(function (it, i) { return { it: it, i: i }; });
    picked.sort(function (a, b) { return topicIdx(a.it.q) - topicIdx(b.it.q) || a.i - b.i; });
    var qs = picked.map(function (x, k) {
      var c = JSON.parse(JSON.stringify(x.it.q));
      c._k = x.it.key; c.n = k + 1;
      var norm = function (v) { var m = v && /^\s*(\d+)\s*(%|stig)?\s*$/.exec(v); return m ? m[1] + ' stig' : v; };
      if (c.pts) c.pts = norm(c.pts);
      (c.parts || []).forEach(function (pp) { if (pp.pts) pp.pts = norm(pp.pts); });
      return c;
    });
    var total = 0;
    qs.forEach(function (q) { total += qPoints(q); });
    var exam = {
      id: id, gen: true, genInfo: { mask: maskNum, pts: target, topics: sel },
      title: 'Æfingapróf eftir efni', group: 'annad', kind: 'Æfingapróf', school: 'Slembið próf af síðunni',
      printHeader: ['Fjölbrautaskólinn í Garðabæ', 'Æfingapróf', 'STÆR2fj05'],
      rules: 'Prófið er ' + total + ' stig. Athugaðu hvort allar síður eru í prófinu þínu. Ekki fæst fullt fyrir rétt svar ef útreikninga eða rökstuðning vantar þar sem það á við. Skilaðu svari með einum aukastaf þar sem það á við. Leyfileg hjálpargögn eru vasareiknir og formúlublað FG. Gangi þér vel!',
      note: 'Slembið próf úr verkefnum síðunnar (gömul lokapróf FG). Efni: ' + sel.join(', ') + '. Verkefni um sannanir og hornafræði eru ekki með.',
      questions: qs
    };
    genCache[id] = exam;
    return exam;
  }
  function genBar(exam) {
    var gi = exam.genInfo;
    return '<p class="gennew"><span class="muted">' + examTotal(exam) + ' stig · ' + exam.questions.length + ' verkefni</span> ' +
      '<a class="btn sm" href="#/' + newGenId(gi.mask, gi.pts) + '/' + (/^#\/[^/]+\/([a-z]+)/.exec(location.hash) || [0, 'prof'])[1] + '">Nýtt próf úr sama efni</a> ' +
      '<a class="btn sm" href="#/aefa">Breyta vali</a></p>';
  }

  /* --- Einkunnarsíða: yfirlit, prófasmiður og árangur --- */
  function renderPractice() {
    var pool = getPool();
    var st = storeGet(), results = st.results || [];
    var h = '<div class="examhead"><a class="back" href="#/">← Forsíða</a><h1>Æfa</h1>' +
      '<p class="meta">Búðu til próf í FG-stíl úr verkefnum síðunnar, taktu það tímasett og fylgstu með árangrinum.</p></div>';
    h += '<section class="card pract"><h2 class="sec">Búa til æfingapróf</h2>' +
      '<p class="muted">Veldu efnin sem þú vilt æfa. Prófið er sett saman úr gömlum lokaprófum og kemur með lausnum, tímaprófi og prentútgáfu.</p><div class="tgrid">';
    TOPICS.forEach(function (t, i) {
      var n = pool.filter(function (it) { return it.q.tags.indexOf(t) >= 0; }).length;
      h += '<label class="topt' + (n ? '' : ' off') + '"><input type="checkbox" class="pg-t" data-t="' + esc(t) + '" ' + (n ? 'checked' : 'disabled') + '> ' +
        '<span>' + esc(t) + '</span> <i>' + n + '</i></label>';
    });
    h += '</div><div class="prow"><label>Stig: <select id="pg-pts"><option>20</option><option>40</option><option>60</option><option>80</option><option selected>100</option></select></label>' +
      '<button type="button" class="btn sm" id="pg-all">Velja allt</button><button type="button" class="btn sm" id="pg-none">Hreinsa</button>' +
      '<button type="button" class="btn primary" id="pg-go">Búa til próf</button></div></section>';

    h += '<section class="card pract"><h2 class="sec">Árangurinn þinn</h2>';
    if (!results.length) {
      h += '<p class="muted">Engar niðurstöður vistaðar ennþá. Opnaðu próf, veldu „Tímapróf“, skilaðu og metu liðina. Niðurstöðurnar eru vistaðar í þessum vafra og fara aldrei af tölvunni.</p>';
    } else {
      var agg = {};
      results.forEach(function (r) {
        Object.keys(r.tags || {}).forEach(function (t) {
          agg[t] = agg[t] || { got: 0, max: 0 };
          agg[t].got += r.tags[t].got; agg[t].max += r.tags[t].max;
        });
      });
      var rows = Object.keys(agg).filter(function (t) { return agg[t].max > 0; }).sort(function (a, b) { return agg[a].got / agg[a].max - agg[b].got / agg[b].max; });
      h += '<h3 class="gh3">Eftir efni (veikasta efnið efst)</h3><div class="tstats">';
      rows.forEach(function (t) {
        var pc = Math.round(100 * agg[t].got / agg[t].max);
        h += '<div class="trow"><span class="tn">' + esc(t) + '</span><span class="tbar"><b style="width:' + pc + '%"></b></span><span class="tpc">' + pc + '%</span>' +
          '<button type="button" class="btn sm pg-one" data-t="' + esc(t) + '">Æfa</button></div>';
      });
      h += '</div><h3 class="gh3">Síðustu próf</h3><div class="rlist">';
      results.slice().reverse().slice(0, 10).forEach(function (r) {
        var d = new Date(r.ts);
        h += '<div class="rrow"><span>' + d.getDate() + '.' + (d.getMonth() + 1) + '.' + d.getFullYear() + '</span>' +
          '<a href="#/' + esc(r.id) + '/timi">' + esc(r.title) + '</a><b>' + fmtNum(r.score) + ' / ' + fmtNum(r.max) + '</b><span class="muted">' + Math.round(r.secs / 60) + ' mín</span></div>';
      });
      h += '</div><p><button type="button" class="btn sm" id="pg-clear">Eyða öllum niðurstöðum</button></p>';
    }
    h += '</section>';
    app.innerHTML = h;
    document.title = 'Æfa – Stærðfræðiprófin';

    function checked() { return Array.prototype.filter.call(app.querySelectorAll('.pg-t'), function (c) { return c.checked; }).map(function (c) { return c.getAttribute('data-t'); }); }
    document.getElementById('pg-all').addEventListener('click', function () { Array.prototype.forEach.call(app.querySelectorAll('.pg-t:not(:disabled)'), function (c) { c.checked = true; }); });
    document.getElementById('pg-none').addEventListener('click', function () { Array.prototype.forEach.call(app.querySelectorAll('.pg-t'), function (c) { c.checked = false; }); });
    document.getElementById('pg-go').addEventListener('click', function () {
      var sel = checked();
      if (!sel.length) { askConfirm('Veldu að minnsta kosti eitt efni.', 'Í lagi', null, null); return; }
      location.hash = '#/' + newGenId(topicsMask(sel), document.getElementById('pg-pts').value) + '/prof';
    });
    Array.prototype.forEach.call(app.querySelectorAll('.pg-one'), function (b) {
      b.addEventListener('click', function () { location.hash = '#/' + newGenId(topicsMask([b.getAttribute('data-t')]), 40) + '/prof'; });
    });
    var clr = document.getElementById('pg-clear');
    if (clr) clr.addEventListener('click', function () {
      askConfirm('Eyða öllum vistuðum niðurstöðum? Þetta er ekki hægt að taka til baka.', 'Já, eyða', function () { var s = storeGet(); delete s.results; storeSet(s); renderPractice(); });
    });
  }

  /* --- Tímapróf með niðurtalningu og sjálfsmati --- */
  /* Læsing á meðan tímapróf stendur yfir: ekki hægt að fara í aðra flipa eða leita */
  var examLock = null;
  function lockExam(on) {
    var gs = document.getElementById('gsearch');
    if (on) {
      examLock = location.hash;
      document.body.classList.add('exam-lock');
      if (gs) gs.disabled = true;
      window.onbeforeunload = function (e) { e.preventDefault(); e.returnValue = ''; return ''; };
    } else {
      examLock = null;
      document.body.classList.remove('exam-lock');
      if (gs) gs.disabled = false;
      window.onbeforeunload = null;
    }
  }
  var timedTick = null;
  function clearTimed() { if (timedTick) { clearInterval(timedTick); timedTick = null; } }
  function fmtClock(sec) { sec = Math.max(0, Math.round(sec)); var m = Math.floor(sec / 60), s = sec % 60; return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s; }
  function timedGet(exam) { return (storeGet().timed || {})[exam.id] || null; }
  function timedPut(exam, ts) { var s = storeGet(); s.timed = s.timed || {}; if (ts) s.timed[exam.id] = ts; else delete s.timed[exam.id]; storeSet(s); }
  function partSolutionHTML(p) {
    var h = '<ol class="steps">';
    (p.steps || []).forEach(function (st, i) {
      h += '<li class="step"><div class="stepno">' + (i + 1) + '</div><div class="stepbody"><div class="stept">' + inline(st.t) + '</div>' + block(st.m) + '</div></li>';
    });
    h += '</ol>';
    if (p.plot) h += fig(p.plot);
    h += '<div class="answer"><span class="albl">Svar</span><div>' + inline(p.ans) + '</div></div>';
    if (p.tip) h += '<p class="callout tip"><strong>Til að muna.</strong> ' + inline(p.tip) + '</p>';
    if (p.note) h += '<p class="callout warn">' + inline(p.note) + '</p>';
    return h;
  }
  function bindQuestionToggles() {
    Array.prototype.forEach.call(app.querySelectorAll('.qh'), function (hd) {
      function tog(ev) { if (ev.target.closest('a')) return; hd.parentNode.classList.toggle('open'); }
      hd.addEventListener('click', tog);
      hd.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); tog(ev); } });
    });
    Array.prototype.forEach.call(app.querySelectorAll('[data-all]'), function (b) {
      b.addEventListener('click', function () {
        var on = b.getAttribute('data-all') === '1';
        Array.prototype.forEach.call(app.querySelectorAll('article.q'), function (a) { a.classList.toggle('open', on); });
      });
    });
  }
  var QTOOLS = '<div class="qtools"><button type="button" class="btn sm" data-all="1">Opna öll</button><button type="button" class="btn sm" data-all="0">Loka öllum</button></div>';
  function renderTimed(exam) {
    clearTimed();
    lockExam(false);
    var total = examTotal(exam), ts = timedGet(exam);
    var head = '<div class="examhead"><a class="back" href="#/">← Öll próf</a><h1>' + esc(exam.title) + '</h1>' +
      '<p class="meta">Tímapróf · ' + total + ' stig · ' + exam.questions.length + ' verkefni</p></div>' + tabs(exam, 'timi') + (exam.gen ? genBar(exam) : '');
    var h = head;
    var now = Date.now();
    var phase = !ts ? 'intro' : (!ts.done && now < ts.end ? 'run' : 'review');

    if (phase === 'intro') {
      var mins = Math.max(10, Math.round(total * 1.2 / 5) * 5);
      h += '<section class="card timedintro"><h2 class="sec">Tímapróf</h2>' +
        '<p>Prófið er <b>' + total + ' stig</b> í ' + exam.questions.length + ' verkefnum. Veldu tímann og smelltu á „Byrja“. Niðurtalning hefst strax. Lausnir sjást ekki fyrr en þú skilar eða tíminn rennur út, og þá metur þú sjálf(ur) hvern lið og færð stigin þín.</p>' +
        '<div class="prow"><label>Tími (mínútur): <input type="number" id="tm-mins" min="5" max="300" step="5" value="' + mins + '"></label>' +
        '<button type="button" class="btn primary" id="tm-start">Byrja tímaprófið</button></div></section>';
      app.innerHTML = h;
      document.title = exam.title + ' – Tímapróf – Stærðfræðiprófin';
      document.getElementById('tm-start').addEventListener('click', function () {
        var m = Math.max(1, Math.min(300, parseInt(document.getElementById('tm-mins').value, 10) || mins));
        var t0 = Date.now();
        timedPut(exam, { start: t0, end: t0 + m * 60000, mins: m, marks: {} });
        renderTimed(exam);
      });
      return;
    }

    if (phase === 'run') {
      h += '<div class="timerbar" id="timerbar"><span class="tclock" id="tclock">' + fmtClock((ts.end - now) / 1000) + '</span><span class="tlbl">eftir af ' + ts.mins + ' mín</span>' +
        '<span class="tbtns"><button type="button" class="btn sm" id="tm-cancel">Hætta við</button><button type="button" class="btn sm primary" id="tm-submit">Skila prófi</button></span></div>' +
        '<p class="muted lockmsg">Flakk á síðunni er læst á meðan prófið stendur yfir. Skilaðu prófinu eða hættu við til að opna síðuna aftur.</p>';
      h += QTOOLS;
      exam.questions.forEach(function (q) { h += renderQuestion(exam, q, 'prof'); });
      app.innerHTML = h;
      bindQuestionToggles();
      document.title = '⏱ ' + exam.title + ' – Stærðfræðiprófin';
      lockExam(true);
      function finish(auto) {
        clearTimed();
        lockExam(false);
        var s = timedGet(exam) || ts;
        s.done = true; s.used = Math.min(s.mins * 60, Math.round((Date.now() - s.start) / 1000));
        timedPut(exam, s);
        renderTimed(exam);
      }
      document.getElementById('tm-submit').addEventListener('click', function () { askConfirm('Skila prófinu núna?', 'Já, skila prófi', function () { finish(false); }); });
      document.getElementById('tm-cancel').addEventListener('click', function () {
        askConfirm('Hætta við prófið? Tilraunin verður ekki vistuð og tíminn er núllstilltur.', 'Já, hætta við', function () {
          clearTimed();
          lockExam(false);
          timedPut(exam, null);
          renderTimed(exam);
        });
      });
      timedTick = setInterval(function () {
        var left = (ts.end - Date.now()) / 1000;
        var el = document.getElementById('tclock');
        if (el) { el.textContent = fmtClock(left); el.classList.toggle('low', left < 300); }
        if (left <= 0) finish(true);
      }, 1000);
      return;
    }

    // yfirferð
    ts.marks = ts.marks || {};
    var used = ts.used !== undefined ? ts.used : ts.mins * 60;
    h += '<div class="scorebox" id="scorebox"></div>' + QTOOLS;
    exam.questions.forEach(function (q) {
      h += '<article class="q open rq" id="q' + q.n + '"><header class="qh" role="button" tabindex="0"><span class="qn">' + q.n + '</span>';
      if (q.pts) h += '<span class="pts">' + esc(q.pts) + '</span>';
      (q.tags || []).forEach(function (t) { h += '<span class="tag" style="--h:' + tagHue(t) + '">' + esc(t) + '</span>'; });
      h += '<span class="chev" aria-hidden="true">›</span><div class="qprev">' + inline(q.q || (partsOf(q)[0] && partsOf(q)[0].q) || '') + '</div></header><div class="qbody">';
      if (q.q) h += '<div class="qtext">' + inline(q.q) + '</div>';
      h += fig(q.fig);
      h += noteLinks(q.tags);
      partsOf(q).forEach(function (p, pi) {
        var key = q.n + ':' + pi, mp = markPts(q, p);
        h += '<section class="part"><div class="phead">' + partLabel(p) + (p.q ? '<span class="ptext">' + inline(p.q) + '</span>' : '') +
          (p.pts ? '<span class="pts small">' + esc(p.pts) + '</span>' : '') + '</div>';
        if (p.fig) h += fig(p.fig);
        h += '<details class="rsol"><summary>Sýna lausn</summary>' + partSolutionHTML(p) + '</details>';
        h += '<div class="markbtns" data-key="' + key + '" data-pts="' + mp + '"><span class="mlbl">Hvernig gekk? (' + fmtNum(mp) + ' stig)</span>' +
          '<button type="button" data-f="1">✓ Rétt</button><button type="button" data-f="0.5">◐ Að hluta</button><button type="button" data-f="0">✗ Rangt</button></div></section>';
      });
      h += '</div></article>';
    });
    h += '<p class="saverow"><button type="button" class="btn primary" id="tm-save">Vista niðurstöðu</button> ' +
      '<button type="button" class="btn" id="tm-again">Reyna aftur</button> <span id="tm-saved" class="muted"></span></p>';
    app.innerHTML = h;
    bindQuestionToggles();
    document.title = exam.title + ' – Yfirferð – Stærðfræðiprófin';

    function recompute() {
      var got = 0, max = 0, unmarked = 0;
      Array.prototype.forEach.call(app.querySelectorAll('.markbtns'), function (mb) {
        var k = mb.getAttribute('data-key'), pts = parseFloat(mb.getAttribute('data-pts')) || 0, f = ts.marks[k];
        max += pts;
        if (f === undefined) unmarked++; else got += pts * f;
        Array.prototype.forEach.call(mb.querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', f !== undefined && parseFloat(b.getAttribute('data-f')) === f ? 'true' : 'false'); });
      });
      var pc = max ? Math.round(100 * got / max) : 0;
      document.getElementById('scorebox').innerHTML = '<b class="sc">' + fmtNum(got) + ' / ' + fmtNum(max) + ' stig</b> <span>(' + pc + '%)</span>' +
        '<span class="muted"> · tími: ' + Math.floor(used / 60) + ' af ' + ts.mins + ' mín' + (unmarked ? ' · ómetnir liðir: ' + unmarked : '') + '</span>';
      return { got: got, max: max };
    }
    Array.prototype.forEach.call(app.querySelectorAll('.markbtns button'), function (b) {
      b.addEventListener('click', function () {
        var k = b.parentNode.getAttribute('data-key'), f = parseFloat(b.getAttribute('data-f'));
        ts.marks[k] = f; timedPut(exam, ts); recompute();
      });
    });
    recompute();
    document.getElementById('tm-again').addEventListener('click', function () {
      askConfirm('Byrja upp á nýtt? Merkingar þessarar tilraunar glatast.', 'Já, byrja aftur', function () { timedPut(exam, null); renderTimed(exam); });
    });
    document.getElementById('tm-save').addEventListener('click', function () {
      var sc = recompute(), tags = {};
      exam.questions.forEach(function (q) {
        var tg = (q.tags || [])[0];
        if (!tg) return;
        partsOf(q).forEach(function (p, pi) {
          var mp = markPts(q, p), f = ts.marks[q.n + ':' + pi];
          tags[tg] = tags[tg] || { got: 0, max: 0 };
          tags[tg].max += mp; tags[tg].got += f === undefined ? 0 : mp * f;
        });
      });
      var s = storeGet();
      s.results = (s.results || []).filter(function (r) { return r.start !== ts.start; });
      s.results.push({ id: exam.id, title: exam.title + (exam.gen ? ' (' + fmtNum(sc.max) + ' stig)' : ''), ts: Date.now(), start: ts.start, score: sc.got, max: sc.max, secs: used, mins: ts.mins, tags: tags });
      if (s.results.length > 200) s.results = s.results.slice(-200);
      var ok = storeSet(s);
      document.getElementById('tm-saved').innerHTML = ok ? 'Vistað ✓ · <a href="#/aefa">Sjá árangur</a>' : 'Tókst ekki að vista (vafrinn leyfir ekki geymslu).';
    });
  }

  /* ================= Tenging við glósur ================= */
  var TAG_NOTES = {
    'Línur': ['bein-lina', 'hallatala', 'punkthallajafna', 'skurdhallajafna', 'skurdpunktar', 'almenn-jafna', 'hornrettar-linur'],
    'Annars stigs jöfnur': ['tveggja-stigs', 'thattun-jofnur', 'fylla-ferninginn', 'lausnarformulan', 'dulbunar'],
    'Rótarjöfnur': ['ferningsrotarjofnur'],
    'Fleygbogar': ['fleygbogar', 'skurdpunktar-grafa'],
    'Margliður': ['margliduddeiling', 'leifa', 'heiltolureglan', 'reikna-studla', 'thattun'],
    'Ójöfnur': ['ojofnur-haerra-stigs'],
    'Formerkjagreining': ['ojofnur-haerra-stigs'],
    'Sannanir': ['sannanir']
  };
  function noteTitle(id) {
    var G = window.GLOSUR || [];
    for (var i = 0; i < G.length; i++) if (G[i].id === id) return G[i].title;
    return null;
  }
  function noteLinks(tags) {
    var ids = [], seen = {};
    (tags || []).forEach(function (t) {
      (TAG_NOTES[t] || []).forEach(function (id) { if (!seen[id] && noteTitle(id)) { seen[id] = 1; ids.push(id); } });
    });
    if (!ids.length) return '';
    return '<div class="notelinks"><span>Sjá glósur:</span>' + ids.map(function (id) { return '<a href="#/glosur/' + id + '">' + esc(noteTitle(id)) + '</a>'; }).join('') + '</div>';
  }
  function noteTags(secId) {
    return Object.keys(TAG_NOTES).filter(function (t) { return TAG_NOTES[t].indexOf(secId) >= 0; });
  }
  function noteText(sec) {
    var out = [];
    sec.blocks.forEach(function (b) {
      ['h', 'p', 'note', 'q', 'ans', 'label', 'caption'].forEach(function (k) { if (b[k]) out.push(plainText(String(b[k]).replace(/<br>/g, ' '))); });
      if (b.box) out.push(plainText(b.box));
      if (b.m) out.push(plainText(b.m));
      if (b.steps) b.steps.forEach(function (s2) { out.push(plainText(s2)); });
    });
    var pl = window.PLAIN && window.PLAIN['glosur:' + sec.id];
    if (pl) {
      out.push(plainText(pl.intro));
      pl.blocks.forEach(function (b) { [].concat(b.h, b.p || [], b.why || [], b.err || []).forEach(function (x) { out.push(plainText(x)); }); });
    }
    return out.join(' ');
  }

  function route() {
    if (examLock) { if (location.hash !== examLock) history.replaceState(null, '', examLock); return; }
    var hash = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    var parts = hash.split('/');
    window.scrollTo(0, 0);
    removePrintStyle();
    clearTimed();
    if (!hash) { renderHome(); return; }
    var gs = document.getElementById('gsearch');
    if (gs && parts[0] !== 'leit') gs.value = '';
    if (parts[0] === 'leit') { var qq = parts.slice(1).join('/'); if (gs) gs.value = qq; renderSearch(qq); return; }
    if (parts[0] === 'svor') { renderKeys(); return; }
    if (parts[0] === 'glosur') { renderNotes(parts[1]); return; }
    if (parts[0] === 'aefa') { renderPractice(); return; }
    if (parts[0] === 'formulublad') { renderFormulaPage(); return; }
    if (parts[0] === 'efni') { renderTopic(parts.slice(1).join('/')); return; }
    var exam = findExam(parts[0]);
    var mode = parts[1] || 'prof';
    if (!exam || !MODES[mode]) { renderHome(); return; }
    renderExam(exam, mode, parts[2]);
    if (pendingJump) {
      var t = document.getElementById('q' + pendingJump);
      pendingJump = null;
      if (t) { t.classList.add('open'); setTimeout(function () { t.scrollIntoView({ block: 'start' }); }, 30); }
    }
  }

  function markNav() {
    var cur = /^#\/(aefa|gen-)/.test(location.hash) ? 'aefa' : /^#\/svor/.test(location.hash) ? 'svor' : /^#\/glosur/.test(location.hash) ? 'glosur' : /^#\/formulublad/.test(location.hash) ? 'formulublad' : 'home';
    Array.prototype.forEach.call(document.querySelectorAll('.topnav a'), function (a) {
      var on = a.getAttribute('data-nav') === cur;
      a.classList.toggle('on', on);
    });
  }
  window.addEventListener('hashchange', function () { route(); markNav(); });
  route();
  markNav();
})();
