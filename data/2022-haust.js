(function () {
  /* Prófið 2022 er að stórum hluta sömu verkefni og vorprófið 2019.
     Þau eru afrituð þaðan, og aðeins breytt þar sem prófin eru ólík. */
  var q9 = cloneQ('2019-vor', 9, { pts: undefined });
  q9.parts[3].note = 'Í handskrifuðu lausninni í þessu prófi stendur $x=6$ sem þriðja lausn. Það er villa: $x^2+x-6=(x+3)(x-2)$, svo þriðja lausnin er $x=2$ (ekki 6). Athugaðu: $6^3-7\\cdot6+6=180\\ne0$.';

  var q10 = {
    n: 10, tags: ['Ójöfnur', 'Formerkjagreining'],
    q: 'Leystu eftirfarandi ójöfnur og sýndu lausnir bæði á talnalínu og á menjamáli.',
    parts: [
      cloneP('2019-vor', 10, 1, { l: 'a', pts: '5 stig' }),
      cloneP('2019-vor', 10, 0, { l: 'b', pts: '5 stig' }),
      {
        l: 'c', pts: '6 stig', q: '$(x+2)^2(9-x^2)\\le 0$',
        ans: r`$x\le-3$, $x=-2$ eða $x\ge3$`,
        steps: [
          s('Þáttum $9-x^2$ með $a^2-b^2=(a-b)(a+b)$ og finnum núllstöðvarnar.', r`(x+2)^2(3-x)(3+x)\le0 \;\Rightarrow\; x=-2\ (\text{tvöföld}),\; x=3,\; x=-3`),
          s('Hluti $(x+2)^2$ er alltaf $\\ge0$ og breytir því **ekki** formerki við $-2$ (tvöföld núllstöð). Formerkið ræðst því af $9-x^2$: það er jákvætt ef $|x|<3$ og neikvætt ef $|x|>3$.'.replace(/\\\\/g, '\\'), r`x<-3:\;- \qquad -3<x<-2:\;+ \qquad -2<x<3:\;+ \qquad x>3:\;-`),
          s('Við viljum $\\le0$. Því tökum við neikvæðu bilin ásamt núllstöðvunum. Núllstöðin $x=-2$ er stök lausn því þar er margfeldið 0.'.replace(/\\\\/g, '\\'), r`x\le-3 \;\text{ eða }\; x=-2 \;\text{ eða }\; x\ge3`)
        ],
        plot: { type: 'sign', roots: ['−3', '−2', '3'], signs: ['−', '+', '+', '−'], sol: [true, false, false, true], inc: [true, true, true], caption: 'x = −2 er stök lausn (tvöföld núllstöð)', alt: 'Formerkjalína' }
      }
    ]
  };

  var q11 = {
    n: 11, pts: '6 stig', tags: ['Fleygbogar', 'Verkefnadæmi'],
    q: 'Alli, Palli og Erlingur eiga 100 m af girðingarefni og ætla að nota það til að girða í kringum og á milli þriggja jafnstórra rétthyrndra kartöflugarða (sjá mynd). Hvaða hliðarlengdir eiga þeir að velja til að fá hámarksflatarmál?',
    fig: {
      vb: '0 0 340 170', alt: 'Þrír jafnstórir rétthyrndir garðar hlið við hlið. Hver garður er y á breidd og x á hæð',
      svg: '<rect class="geo" x="40" y="40" width="240" height="90"/><line class="geo" x1="120" y1="40" x2="120" y2="130"/><line class="geo" x1="200" y1="40" x2="200" y2="130"/>' +
        '<text class="geo-t i" x="76" y="30">y</text><text class="geo-t i" x="156" y="30">y</text><text class="geo-t i" x="236" y="30">y</text>' +
        '<text class="geo-t i" x="76" y="152">y</text><text class="geo-t i" x="156" y="152">y</text><text class="geo-t i" x="236" y="152">y</text>' +
        '<text class="geo-t i" x="24" y="90">x</text><text class="geo-t i" x="102" y="90">x</text><text class="geo-t i" x="182" y="90">x</text><text class="geo-t i" x="290" y="90">x</text>'
    },
    parts: [{
      ans: r`$x=12{,}5$ m og $y=\tfrac{25}{3}\approx8{,}33$ m, sem gefur hámarksflatarmál $312{,}5$ m²`,
      steps: [
        s('Teljum girðinguna. Lóðrétt stykki eru **4** (tveir endar og tvær milligirðingar), hvert $x$ að lengd. Lárétt stykki eru **6** (þrjú að ofan og þrjú að neðan), hvert $y$ að lengd. Allt efnið er 100 m.', r`4x+6y=100`),
        s('Einangrum $x$ svo við getum haft flatarmálið sem fall af einni breytu.', r`4x=100-6y \;\Rightarrow\; x=25-1{,}5y`),
        s('Heildarflatarmálið er breidd $3y$ sinnum hæð $x$. Setjum $x$ inn.', r`A=3y\cdot x=3y(25-1{,}5y)=75y-4{,}5y^2`),
        s('Þetta er fleygbogi sem opnast niður ($a=-4{,}5<0$) og hámarkið er í topppunktinum. Finnum $y$-gildið þar með $y=-\\frac{b}{2a}$.'.replace(/\\\\/g, '\\'), r`y=-\frac{75}{2\cdot(-4{,}5)}=\frac{75}{9}=\frac{25}{3}\approx 8{,}33`),
        s('Finnum $x$ úr $x=25-1{,}5y$.', r`x=25-1{,}5\cdot\tfrac{25}{3}=25-12{,}5=12{,}5`),
        s('Hámarksflatarmálið er:', r`A=3\cdot\tfrac{25}{3}\cdot12{,}5=25\cdot12{,}5=312{,}5\ \text{m}^2`)
      ],
      plot: {
        type: 'graph', xmin: 0, xmax: 17, ymin: 0, ymax: 360, xstep: 2, ystep: 50,
        fns: [{ f: '75*x-4.5*x*x' }],
        points: [{ x: 25 / 3, y: 312.5, label: 'hámark (8,33; 312,5)', dx: 8, dy: -8 }],
        alt: 'Flatarmál sem fall af y'
      },
      tip: 'Almenn aðferð við hámörkunardæmi: (1) skrifa skilyrðið sem jöfnu, (2) skrifa það sem á að hámarka sem fall af einni breytu, (3) finna topppunkt fleygbogans.'
    }]
  };

  EXAMS.push({
    id: '2022-haust',
    title: 'Haust 2022',
    teacher: 'Anna Sigríður Brynjarsdóttir',
    rules: 'Prófið er á 6 síðum. Vandið útreikninga og frágang en rökstyðja þarf öll svör með útreikningum. Aftast í prófinu er formúlublað sem má rífa frá prófinu sjálfu.',
    note: 'Efri hluti fyrstu blaðsíðu var skorinn af í PDF-skjalinu. Verkefni 1 er því endurgert eftir sama verkefni á vorprófinu 2019 (punktarnir $A(-10,14)$ og $B(3,1)$), sem passar við handskrifuðu lausnina.',
    questions: [
      cloneQ('2019-vor', 1, { pts: undefined }),
      cloneQ('2019-vor', 2),
      cloneQ('2019-vor', 3),
      cloneQ('2019-vor', 4),
      cloneQ('2019-vor', 5),
      cloneQ('2019-vor', 6),
      cloneQ('2019-vor', 7),
      cloneQ('2019-vor', 8),
      q9,
      q10,
      q11,
      cloneQ('2019-vor', 13, { n: 12 })
    ]
  });
})();
