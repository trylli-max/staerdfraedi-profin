(function () {
  /* Haustið 2025 er systurpróf vorprófsins 2019 og haustprófsins 2022: verkefni 2, 4, 10, 11 og 12
     eru nær óbreytt. Þau eru afrituð þaðan og aðeins breytt þar sem prófin eru ólík. */

  var q1 = {
    n: 1, pts: '8 stig', tags: ['Línur'],
    q: 'Gefnir eru punktar $A=(-14,18)$ og $B=(2,2)$.',
    parts: [
      {
        l: 'a', q: 'Finndu fjarlægðina á milli punktanna $A$ og $B$. Skilaðu svari með tveimur aukastöfum.',
        ans: r`$d=16\sqrt2\approx 22{,}63$`,
        steps: [
          s('Fjarlægðarformúlan (úr Pýþagórasi):', r`d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}`),
          s('Mismunur $x$-gilda: $2-(-14)=16$. Mismunur $y$-gilda: $2-18=-16$. Mínusinn hverfur þegar hafið er í annað veldi.', r`d=\sqrt{16^2+(-16)^2}=\sqrt{256+256}=\sqrt{512}`),
          s(r`Reiknum og námundum í tvo aukastafi. (Líka má skrifa $\sqrt{512}=16\sqrt2$.)`, r`d\approx 22{,}63`)
        ]
      },
      {
        l: 'b', q: 'Finndu hallatölu línu sem liggur í gegnum punktana $A$ og $B$.',
        ans: r`$h=-1$`,
        steps: [
          s('Hallatala er breyting í $y$ deilt með breytingu í $x$.', r`h=\frac{y_2-y_1}{x_2-x_1}`),
          s('Setjum inn punktana í sömu röð í teljara og nefnara.', r`h=\frac{18-2}{-14-2}=\frac{16}{-16}=-1`)
        ]
      },
      {
        l: 'c', q: 'Finndu jöfnu línu sem liggur í gegnum punktana $A$ og $B$ og skilaðu henni á skurðhallaformi, þ.e. $y=hx+k$.',
        ans: r`$y=-x+4$`,
        steps: [
          s('Við þekkjum hallatöluna $h=-1$ og megum nota annan hvorn punktinn. Notum $B=(2,2)$ í punkt-hallaformúlunni.', r`y-y_1=h(x-x_1)`),
          s('Setjum inn.', r`y-2=-1\,(x-2)`),
          s('Margföldum inn í svigann og leggjum 2 við báðum megin.', r`y-2=-x+2 \;\Rightarrow\; y=-x+4`)
        ],
        tip: 'Prófaðu með hinum punktinum: $A$: $-(-14)+4=18$ ✓.'
      },
      {
        l: 'd', q: 'Teiknaðu línuna sem liggur í gegnum punktana $A$ og $B$.',
        ans: r`Bein lína í gegnum $A(-14,18)$, $B(2,2)$ og $(0,4)$`,
        steps: [
          s('Beina línu þarf aðeins tvo punkta til að teikna og við höfum þá nú þegar: $A$ og $B$.', r`A(-14,18),\quad B(2,2)`),
          s('Auðvelt er að sannreyna með $y$-skurðinum $(0,4)$ og $x$-skurðinum $(4,0)$ úr jöfnunni $y=-x+4$. Línan lækkar um 1 fyrir hverja einingu til hægri.', r`y=-x+4`)
        ],
        plot: {
          type: 'graph', xmin: -16, xmax: 6, ymin: -2, ymax: 20, xstep: 2, ystep: 2,
          fns: [{ f: '-x+4' }],
          points: [{ x: -14, y: 18, label: 'A(−14, 18)', dx: 8, dy: 4 }, { x: 2, y: 2, label: 'B(2, 2)', dx: 7, dy: -8 }, { x: 0, y: 4, label: '(0, 4)', dx: 8, dy: -8 }],
          alt: 'Línan y = −x + 4 í gegnum A og B'
        }
      }
    ]
  };

  var q3 = {
    n: 3, pts: '4 stig', tags: ['Línur'],
    q: 'Gefin er línan $6x-3y=9$.',
    parts: [
      {
        l: 'a', q: 'Finndu hallatölu línunnar.',
        ans: r`$h=2$`,
        steps: [
          s('Hallatöluna lesum við beint af skurðhallaforminu $y=hx+k$. Leysum því jöfnuna fyrir $y$. Byrjum á að færa $6x$ yfir.', r`-3y=-6x+9`),
          s('Deilum öllu með $-3$ (munum að deila **hverjum** lið).', r`y=2x-3`),
          s('Stuðullinn fyrir framan $x$ er hallatalan.', r`h=2`)
        ]
      },
      {
        l: 'b', q: 'Finndu skurðpunkt línunnar við $x$-ás.',
        ans: r`$(1{,}5;\,0)$`,
        steps: [
          s('Á $x$-ásnum er $y=0$. Setjum það í upphaflegu jöfnuna.', r`6x-3\cdot0=9 \;\Rightarrow\; 6x=9`),
          s('Deilum með 6.', r`x=\frac{9}{6}=1{,}5`),
          s('Skurðpunkturinn er því:', r`(1{,}5;\,0)`)
        ]
      }
    ]
  };

  var q5 = {
    n: 5, tags: ['Mengi', 'Ójöfnur'],
    q: r`Gefin eru mengin $A=\{x\mid x\ge -2\}$ og $B=\{x\mid x<1\}$.`,
    parts: [
      {
        l: 'a', pts: '4 stig', q: 'Teiknaðu mengin á talnalínurnar.',
        ans: r`$A$: allt frá $-2$ (með) og upp úr. $B$: allt fyrir neðan $1$ (án 1).`,
        steps: [
          s('$A$ eru allar tölur sem eru stærri **eða jafnar** $-2$. Hringurinn við $-2$ er fylltur (talan er með) og línan nær til hægri.', r`A=[-2,\infty[`),
          s('$B$ eru allar tölur **minni en** 1. Hringurinn við 1 er opinn (talan er ekki með) og línan nær til vinstri.', r`B=]-\infty,1[`)
        ],
        plot: { type: 'numline', min: -4, max: 4, rows: [{ label: 'A', segs: [{ a: -2, ac: true, b: null }] }, { label: 'B', segs: [{ a: null, b: 1, bc: false }] }], alt: 'Mengin A og B á talnalínu' }
      },
      {
        l: 'b.i', pts: '2 stig', q: r`Skrifaðu upp $A\cap B$ (á mengjamáli eða með biltákni) og teiknaðu á talnalínu.`,
        ans: r`$\{x\in\mathbb{R}\mid -2\le x<1\}=[-2,1[$`,
        steps: [
          s('Sniðmengi er allt sem er bæði í $A$ **og** $B$. Þá þarf $x\\ge-2$ og $x<1$ í einu.', r`-2\le x<1`),
          s('Í bilatákni: fylltur endi við $-2$ (hann er í $A$), opinn endi við $1$ (hann er ekki í $B$).', r`A\cap B=[-2,1[`)
        ],
        plot: { type: 'numline', min: -4, max: 4, segs: [{ a: -2, ac: true, b: 1, bc: false }], alt: '−2 ≤ x < 1' }
      },
      {
        l: 'b.ii', pts: '2 stig', q: r`Skrifaðu upp $A\setminus B$ og teiknaðu á talnalínu.`,
        ans: r`$\{x\in\mathbb{R}\mid x\ge 1\}=[1,\infty[$`,
        steps: [
          s('$A\\setminus B$ eru þau stök í $A$ sem eru **ekki** í $B$. Í $A$ eru öll $x\\ge-2$; af þeim eru $x<1$ í $B$ og detta út.', r`x\ge -2 \;\text{ og } \;\text{ekki}\; x<1`),
          s('Eftir standa $x\\ge 1$. Talan 1 er með, því hún er ekki í $B$. Lokaður endi.', r`A\setminus B=[1,\infty[`)
        ],
        plot: { type: 'numline', min: -4, max: 4, segs: [{ a: 1, ac: true, b: null }], alt: 'x ≥ 1' },
        note: 'Í handskrifuðu lausninni er skrifað $x>1$ (opið bil). Rétt er $x\\ge 1$, því $1\\notin B$ og er því í mismenginu.'.replace(/\\\\/g, '\\')
      },
      {
        l: 'b.iii', pts: '2 stig', q: r`Skrifaðu upp $A'$ og teiknaðu á talnalínu.`,
        ans: r`$\{x\in\mathbb{R}\mid x<-2\}=]-\infty,-2[$`,
        steps: [
          s('$A\'$ (fyllimengi) eru öll stök í grunnmenginu sem eru **ekki** í $A$. $A$ er allt frá $-2$, svo fyllimengið er allt fyrir neðan $-2$. Talan $-2$ er í $A$, svo hún er ekki með í $A\'$ (opinn endi).', r`A'=]-\infty,-2[`)
        ],
        plot: { type: 'numline', min: -4, max: 4, segs: [{ a: null, b: -2, bc: false }], alt: 'x < −2' }
      }
    ]
  };

  var q6 = {
    n: 6, pts: '12 stig', tags: ['Fleygbogar'],
    q: 'Teiknaðu fleygbogann $y=x^2-6x+5$ en finndu fyrst skurðpunkta við ása hnitakerfisins, jöfnu samhverfuáss og topppunkt fleygbogans.',
    parts: [{
      ans: r`$y$-skurður $(0,5)$; núllstöðvar $(1,0)$ og $(5,0)$; samhverfuás $x=3$; botnpunktur $(3,-4)$`,
      steps: [
        s('**Skurður við $y$-ás:** $x=0$.', r`y=0^2-6\cdot0+5=5 \;\Rightarrow\; (0,5)`),
        s('**Skurður við $x$-ás:** $y=0$. Við þáttum: leitum að tveimur tölum með margfeldi $5$ og summu $-6$. Þær eru $-1$ og $-5$.', r`x^2-6x+5=(x-1)(x-5)=0`),
        s('Margfeldi er 0 þegar annar þátturinn er 0.', r`x=1 \;\text{ eða }\; x=5 \;\Rightarrow\; (1,0),\;(5,0)`),
        s(r`**Samhverfuás:** $x=-\frac{b}{2a}$ með $a=1$, $b=-6$. (Líka má taka meðaltal núllstöðvanna: $\frac{1+5}{2}=3$.)`, r`x=-\frac{-6}{2\cdot1}=3`),
        s('**Topppunktur:** setjum $x=3$ í jöfnuna. Hér er $a=1>0$, svo fleygboginn opnast upp og punkturinn er **lægsti** punktur ferilsins.', r`y=3^2-6\cdot3+5=9-18+5=-4 \;\Rightarrow\; (3,-4)`),
        s('Spegilmynd $(0,5)$ um ásinn $x=3$ er $(6,5)$. Nú höfum við nóg af punktum til að teikna.', r`(0,5),\;(1,0),\;(3,-4),\;(5,0),\;(6,5)`)
      ],
      plot: {
        type: 'graph', xmin: -2, xmax: 8, ymin: -6, ymax: 8, xstep: 1, ystep: 1,
        fns: [{ f: 'x*x-6*x+5' }], vlines: [{ x: 3, label: 'x = 3' }],
        points: [{ x: 1, y: 0, label: '(1, 0)', dx: -6, dy: -8, anchor: 'end' }, { x: 5, y: 0, label: '(5, 0)', dx: 7, dy: -8 }, { x: 0, y: 5, label: '(0, 5)', dx: 8, dy: 4 }, { x: 3, y: -4, label: '(3, −4)', dx: 8, dy: 14 }],
        alt: 'Fleygboginn y = x² − 6x + 5'
      }
    }]
  };

  var q7 = {
    n: 7, pts: '4 stig', tags: ['Fleygbogar', 'Annars stigs jöfnur'],
    q: 'Finndu skurðpunkta fleygbogans hér að ofan og línunnar $y=x$.',
    parts: [{
      ans: r`$(0{,}81;\,0{,}81)$ og $(6{,}19;\,6{,}19)$`,
      steps: [
        s('Í skurðpunkti hafa ferillinn og línan sama $y$-gildi. Setjum því jöfnurnar jafnar.', r`x^2-6x+5=x`),
        s('Færum $x$ yfir svo önnur hlið verði 0.', r`x^2-7x+5=0`),
        s(r`Þetta þáttast ekki fallega. Notum formúluna $x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$ með $a=1$, $b=-7$, $c=5$.`, r`x=\frac{7\pm\sqrt{(-7)^2-4\cdot1\cdot5}}{2}=\frac{7\pm\sqrt{29}}{2}`),
        s('Reiknum báðar lausnirnar.', r`x\approx 6{,}19 \quad\text{eða}\quad x\approx 0{,}81`),
        s('Á línunni $y=x$ er $y$-gildið það sama og $x$-gildið, svo skurðpunktarnir eru:', r`(6{,}19;\,6{,}19)\quad\text{og}\quad(0{,}81;\,0{,}81)`)
      ],
      plot: {
        type: 'graph', xmin: -1, xmax: 8, ymin: -5, ymax: 9, xstep: 1, ystep: 1,
        fns: [{ f: 'x*x-6*x+5' }, { f: 'x' }],
        points: [{ x: 0.807, y: 0.807, label: '(0,81; 0,81)', dx: 8, dy: -8 }, { x: 6.193, y: 6.193, label: '(6,19; 6,19)', dx: -8, dy: 16, anchor: 'end' }],
        alt: 'Fleygboginn og línan y = x skerast í tveimur punktum'
      }
    }]
  };

  var q8 = {
    n: 8, pts: '4 stig', tags: ['Margliður'],
    q: 'Finndu afganginn þegar $(x-3)$ er deilt í margliðuna $P(x)=x^3+2x^2-x+4$.',
    parts: [{
      ans: r`Afgangur $=46$`,
      steps: [
        s('**Leifareglan**: afgangurinn þegar $P(x)$ er deilt með $(x-k)$ er $P(k)$. Hér er $k=3$.', r`k=3`),
        s('Reiknum $P(3)$. Gættu að því að liðurinn $2x^2$ er með **plús** fyrir framan.', r`P(3)=3^3+2\cdot3^2-3+4=27+18-3+4=46`),
        s('Til samanburðar má sannreyna með samnefndri deilingu (Horner):', r`\begin{array}{r|rrrr} 3 & 1 & 2 & -1 & 4\\ & & 3 & 15 & 42\\ \hline & 1 & 5 & 14 & \mathbf{46}\end{array}`)
      ],
      note: 'Í handskrifuðu lausninni stendur $3^3-2\\cdot3^2-3+4=10$, þ.e. mínus fyrir framan $2\\cdot 3^2$. Margliðan hefur hins vegar $+2x^2$, svo rétt niðurstaða er $46$.'.replace(/\\\\/g, '\\')
    }]
  };

  var q9 = {
    n: 9, tags: ['Annars stigs jöfnur', 'Algildi', 'Margliður'],
    q: 'Leystu eftirfarandi jöfnur.',
    parts: [
      cloneP('2019-vor', 9, 0, { l: 'a', pts: '4 stig' }),
      {
        l: 'b', pts: '4 stig', q: '$|x-5|=4$',
        ans: r`$x=9$ eða $x=1$`,
        steps: [
          s('Algildi er fjarlægð frá núlli. $|x-5|=4$ þýðir að $x-5$ er **4 eða $-4$** (báðar tölurnar eru 4 frá núlli).', r`x-5=4 \quad\text{eða}\quad x-5=-4`),
          s('Leysum báðar jöfnurnar með því að leggja 5 við.', r`x=9 \quad\text{eða}\quad x=1`),
          s('Athugum: $|9-5|=4$ ✓ og $|1-5|=|-4|=4$ ✓.', r`x\in\{1,\,9\}`)
        ],
        tip: 'Algildisjafna $|f(x)|=c$ með $c>0$ gefur alltaf tvær jöfnur: $f(x)=c$ og $f(x)=-c$.'
      },
      cloneP('2019-vor', 9, 2, { l: 'c', pts: '6 stig' }),
      cloneP('2022-haust', 9, 3, {
        l: 'd', pts: '6 stig',
        note: 'Í handskrifuðu lausninni er margliðan sem eftir stendur skrifuð sem $x^2-x-6=(x+2)(x-3)$, sem gefur $x=-2$ og $x=3$. Það er villa: samnefnd deiling gefur $x^2+x-6=(x+3)(x-2)$, svo hinar lausnirnar eru $x=-3$ og $x=2$. Athugaðu: $3^3-7\\cdot3+6=12\\ne0$.'.replace(/\\\\/g, '\\')
      })
    ]
  };

  EXAMS.push({
    id: '2025-haust',
    title: 'Haust 2025',
    year: 2025,
    teacher: 'Atli Guðnason',
    rules: 'Prófið er 100 stig og á 6 síðum. Vandið útreikninga og frágang en rökstyðja þarf öll svör með útreikningum. Aftast í prófinu er formúlublað sem má rífa frá prófinu sjálfu.',
    note: 'Prófið er mjög líkt haustprófinu 2022 og vorprófinu 2019: verkefni 2, 4, 10, 11 og 12 eru sömu verkefni. Handskrifaða lausnin hefur nokkrar villur sem eru merktar með gulum athugasemdareitum (verkefni 5, 8 og 9d).',
    questions: [
      q1,
      cloneQ('2019-vor', 2),
      q3,
      cloneQ('2019-vor', 4),
      q5, q6, q7, q8, q9,
      cloneQ('2022-haust', 10),
      cloneQ('2022-haust', 11),
      cloneQ('2019-vor', 13, { n: 12 })
    ]
  });
})();
