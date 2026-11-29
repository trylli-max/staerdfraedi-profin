(function () {
  /* Æfingapróf í stíl lokaprófanna STÆR2fj05 í Fjölbrautaskólanum í Garðabæ.
     Samið frá grunni (ekki raunverulegt lokapróf). Engin sönnunarverkefni og engin hornafræði (sin, cos, tan).
     Efnisyfirlit: línur, mengi, algildi, ójöfnur, annars stigs jöfnur, rótarjöfnur, fleygbogar, margliður, formerkjagreining. */

  var q1 = {
    n: 1, tags: ['Línur'],
    q: r`Gefnir eru punktarnir $A=(-2,9)$ og $B=(4,-3)$.`,
    parts: [
      {
        l: 'a', pts: '2 stig', q: 'Finndu fjarlægðina á milli punktanna $A$ og $B$. Skilaðu svari með einum aukastaf.',
        ans: r`$d=6\sqrt5\approx 13{,}4$`,
        steps: [
          s('Fjarlægðarformúlan (úr Pýþagórasi):', r`d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}`),
          s('Mismunur $x$-gilda: $4-(-2)=6$. Mismunur $y$-gilda: $-3-9=-12$. Mínusinn hverfur í öðru veldi.', r`d=\sqrt{6^2+(-12)^2}=\sqrt{36+144}=\sqrt{180}`),
          s('Reiknum og námundum í einn aukastaf. (Líka má skrifa $\\sqrt{180}=6\\sqrt5$.)', r`d\approx 13{,}4`)
        ]
      },
      {
        l: 'b', pts: '2 stig', q: 'Finndu hallatölu línu sem liggur í gegnum punktana $A$ og $B$.',
        ans: r`$h=-2$`,
        steps: [
          s('Hallatala er breyting í $y$ deilt með breytingu í $x$.', r`h=\frac{y_2-y_1}{x_2-x_1}`),
          s('Setjum punktana inn í sömu röð í teljara og nefnara.', r`h=\frac{-3-9}{4-(-2)}=\frac{-12}{6}=-2`)
        ]
      },
      {
        l: 'c', pts: '2 stig', q: 'Finndu jöfnu línunnar og skilaðu henni á skurðhallaformi, þ.e. $y=hx+k$.',
        ans: r`$y=-2x+5$`,
        steps: [
          s('Við þekkjum hallatöluna $h=-2$ og megum nota annan hvorn punktinn. Notum $A=(-2,9)$ í punkthallajöfnunni.', r`y-y_1=h(x-x_1)`),
          s('Setjum inn. Gættu að $x-(-2)=x+2$.', r`y-9=-2(x+2)`),
          s('Margföldum inn í svigann og leggjum 9 við báðum megin.', r`y-9=-2x-4 \;\Rightarrow\; y=-2x+5`)
        ],
        tip: 'Prófaðu með hinum punktinum: $B$: $-2\\cdot4+5=-3$ ✓.'
      },
      {
        l: 'd', pts: '2 stig', q: 'Teiknaðu línuna sem liggur í gegnum punktana $A$ og $B$.',
        ans: r`Bein lína í gegnum $A(-2,9)$, $B(4,-3)$ og $y$-skurðinn $(0,5)$`,
        steps: [
          s('Beina línu þarf aðeins tvo punkta til að teikna og við höfum þá: $A$ og $B$.', r`A(-2,9),\quad B(4,-3)`),
          s('Til að sannreyna notum við jöfnuna $y=-2x+5$: $y$-skurður er $(0,5)$ og $x$-skurður er $(2{,}5;\,0)$. Línan lækkar um 2 fyrir hverja einingu til hægri.', r`y=-2x+5`)
        ],
        plot: {
          type: 'graph', xmin: -4, xmax: 8, ymin: -5, ymax: 12, xstep: 1, ystep: 1,
          fns: [{ f: '-2*x+5' }],
          points: [{ x: -2, y: 9, label: 'A(−2, 9)', dx: 8, dy: 4 }, { x: 4, y: -3, label: 'B(4, −3)', dx: 7, dy: -8 }, { x: 0, y: 5, label: '(0, 5)', dx: 8, dy: -8 }],
          alt: 'Línan y = −2x + 5 í gegnum A og B'
        }
      }
    ]
  };

  var q2 = {
    n: 2, tags: ['Línur'],
    q: 'Gefin er línan $4x-2y+6=0$.',
    parts: [
      {
        l: 'a', pts: '3 stig', q: 'Finndu hallatölu línunnar og skurðpunkta hennar við $y$-ás og $x$-ás.',
        ans: r`$h=2$; $y$-skurður $(0,3)$; $x$-skurður $(-1{,}5;\,0)$`,
        steps: [
          s('Leysum jöfnuna fyrir $y$ til að fá skurðhallaformið $y=hx+k$. Færum $4x$ og $6$ yfir.', r`-2y=-4x-6`),
          s('Deilum **hverjum** lið með $-2$.', r`y=2x+3`),
          s('Hallatalan er stuðullinn fyrir framan $x$ og $y$-skurðurinn er fastinn.', r`h=2,\qquad (0,3)`),
          s('Á $x$-ásnum er $y=0$.', r`0=2x+3 \;\Rightarrow\; x=-\tfrac32=-1{,}5 \;\Rightarrow\; (-1{,}5;\,0)`)
        ],
        tip: 'Með almennu jöfnunni $Ax+By+C=0$ er $h=-\\dfrac{A}{B}=-\\dfrac{4}{-2}=2$.'
      },
      {
        l: 'b', pts: '3 stig', q: 'Finndu jöfnu línu sem er **hornrétt** á línuna og liggur í gegnum punktinn $(4,1)$.',
        ans: r`$y=-\tfrac12x+3$`,
        steps: [
          s('Margfeldi hallatalna hornréttra lína er $-1$. Fyrri línan hefur $h_1=2$.', r`2\cdot h_2=-1 \;\Rightarrow\; h_2=-\tfrac12`),
          s('Notum punkthallajöfnuna með punktinn $(4,1)$.', r`y-1=-\tfrac12(x-4)`),
          s('Margföldum inn í svigann og leggjum 1 við.', r`y-1=-\tfrac12x+2 \;\Rightarrow\; y=-\tfrac12x+3`)
        ],
        tip: 'Prófaðu: $-\\tfrac12\\cdot4+3=1$ ✓.'
      }
    ]
  };

  var q3 = {
    n: 3, tags: ['Mengi', 'Ójöfnur'],
    q: r`Gefin eru mengin $A=\{x\in\mathbb{R}\mid -4<x\le 1\}$ og $B=\{x\in\mathbb{R}\mid x>-1\}$.`,
    parts: [
      {
        l: 'a', pts: '2 stig', q: 'Teiknaðu mengin $A$ og $B$ á talnalínur.',
        ans: r`$A$: milli $-4$ (án) og $1$ (með). $B$: allt fyrir ofan $-1$ (án $-1$).`,
        steps: [
          s('$A$ eru tölurnar frá $-4$ upp í $1$. Opinn hringur við $-4$ (talan er ekki með) og fylltur hringur við $1$ (talan er með).', r`A=]-4,1]`),
          s('$B$ eru allar tölur stærri en $-1$. Opinn hringur við $-1$ og línan nær til hægri.', r`B=]-1,\infty[`)
        ],
        plot: { type: 'numline', min: -6, max: 5, rows: [{ label: 'A', segs: [{ a: -4, ac: false, b: 1, bc: true }] }, { label: 'B', segs: [{ a: -1, ac: false, b: null }] }], alt: 'Mengin A og B á talnalínu' }
      },
      {
        l: 'b', pts: '2 stig', q: r`Skrifaðu upp $A\cap B$ með biltákni og teiknaðu á talnalínu.`,
        ans: r`$]-1,1]$`,
        steps: [
          s('Sniðmengi er það sem er bæði í $A$ **og** $B$. Þá þarf $x>-1$ og $x\\le1$ í einu.', r`-1<x\le 1`),
          s('Opinn endi við $-1$ (ekki í $B$) og lokaður endi við $1$ (í $A$).', r`A\cap B=]-1,1]`)
        ],
        plot: { type: 'numline', min: -6, max: 5, segs: [{ a: -1, ac: false, b: 1, bc: true }], alt: '−1 < x ≤ 1' }
      },
      {
        l: 'c', pts: '2 stig', q: r`Skrifaðu upp $A\cup B$ með biltákni og teiknaðu á talnalínu.`,
        ans: r`$]-4,\infty[$`,
        steps: [
          s('Sammengi er allt sem er í $A$ **eða** $B$ (eða báðum). $A$ nær frá $-4$ upp í $1$ og $B$ tekur við og nær upp úr.', r`x>-4`),
          s('Opinn endi við $-4$, enginn endi til hægri.', r`A\cup B=]-4,\infty[`)
        ],
        plot: { type: 'numline', min: -6, max: 5, segs: [{ a: -4, ac: false, b: null }], alt: 'x > −4' }
      },
      {
        l: 'd', pts: '2 stig', q: r`Skrifaðu upp $A\setminus B$ með biltákni og teiknaðu á talnalínu.`,
        ans: r`$]-4,-1]$`,
        steps: [
          s('$A\\setminus B$ eru þau stök í $A$ sem eru **ekki** í $B$. Í $B$ eru allar tölur $x>-1$, svo við viljum $x\\le -1$ innan $A$.', r`-4<x\le -1`),
          s('Talan $-1$ er með, því hún er ekki í $B$. Lokaður endi við $-1$.', r`A\setminus B=]-4,-1]`)
        ],
        plot: { type: 'numline', min: -6, max: 5, segs: [{ a: -4, ac: false, b: -1, bc: true }], alt: '−4 < x ≤ −1' }
      }
    ]
  };

  var q4 = {
    n: 4, tags: ['Algildi', 'Ójöfnur'],
    q: 'Leystu algildisjöfnuna og algildisójöfnuna.',
    parts: [
      {
        l: 'a', pts: '3 stig', q: '$|2x-3|=7$',
        ans: r`$x=5$ eða $x=-2$`,
        steps: [
          s('Algildi er fjarlægð frá núlli. $|2x-3|=7$ þýðir að $2x-3$ er $7$ **eða** $-7$.', r`2x-3=7 \quad\text{eða}\quad 2x-3=-7`),
          s('Leysum báðar jöfnurnar.', r`2x=10\Rightarrow x=5 \qquad 2x=-4\Rightarrow x=-2`),
          s('Athugum: $|2\\cdot5-3|=7$ ✓ og $|2\\cdot(-2)-3|=|-7|=7$ ✓.', r`x\in\{-2,\,5\}`)
        ],
        tip: 'Algildisjafna $|f(x)|=c$ með $c>0$ gefur alltaf tvær jöfnur: $f(x)=c$ og $f(x)=-c$.'
      },
      {
        l: 'b', pts: '3 stig', q: '$|x+1|<3$',
        ans: r`$-4<x<2$, þ.e. $]-4,2[$`,
        steps: [
          s('$|x+1|<3$ þýðir að $x+1$ er í minna en $3$ eininga fjarlægð frá núlli, þ.e. á milli $-3$ og $3$.', r`-3<x+1<3`),
          s('Drögum $1$ frá öllum þremur hliðunum.', r`-4<x<2`)
        ],
        plot: { type: 'numline', min: -6, max: 4, segs: [{ a: -4, ac: false, b: 2, bc: false }], alt: '−4 < x < 2' },
        tip: 'Algildisójafna af gerðinni $|f|<c$ gefur eitt bil. Ójafna $|f|>c$ gefur tvö bil, sitt hvorum megin.'
      }
    ]
  };

  var q5 = {
    n: 5, tags: ['Ójöfnur'],
    q: 'Leystu ójöfnurnar og skilaðu svari með bilatákni.',
    parts: [
      {
        l: 'a', pts: '3 stig', q: '$3(x-2)\\le 5x+4$',
        ans: r`$x\ge -5$, þ.e. $[-5,\infty[$`,
        steps: [
          s('Margföldum inn í svigann.', r`3x-6\le 5x+4`),
          s('Drögum $3x$ frá báðum megin og $4$ frá báðum megin.', r`-10\le 2x`),
          s('Deilum með $2$ (jákvæð tala, svo merkið snýst ekki).', r`-5\le x \;\Leftrightarrow\; x\ge -5`)
        ]
      },
      {
        l: 'b', pts: '3 stig', q: '$5-2x>11$',
        ans: r`$x<-3$, þ.e. $]-\infty,-3[$`,
        steps: [
          s('Drögum $5$ frá báðum megin.', r`-2x>6`),
          s('Deilum með $-2$. **Þegar deilt er með neikvæðri tölu snýst ójafnan við.**', r`x<-3`)
        ],
        tip: 'Prófaðu gildi, t.d. $x=-4$: $5-2\\cdot(-4)=13>11$ ✓.'
      }
    ]
  };

  var q6 = {
    n: 6, tags: ['Annars stigs jöfnur'],
    q: 'Leystu jöfnurnar.',
    parts: [
      {
        l: 'a', pts: '3 stig', q: '$x^2-5x-14=0$',
        ans: r`$x=7$ eða $x=-2$`,
        steps: [
          s('Leitum að tveimur tölum með margfeldi $-14$ og summu $-5$. Þær eru $-7$ og $2$.', r`(x-7)(x+2)=0`),
          s('Margfeldi er $0$ þegar annar þátturinn er $0$.', r`x=7 \quad\text{eða}\quad x=-2`)
        ]
      },
      {
        l: 'b', pts: '4 stig', q: '$2x^2+3x-2=0$',
        ans: r`$x=\tfrac12$ eða $x=-2$`,
        steps: [
          s(r`Notum lausnarformúluna $x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$ með $a=2$, $b=3$, $c=-2$.`, r`x=\frac{-3\pm\sqrt{3^2-4\cdot2\cdot(-2)}}{2\cdot2}`),
          s('Reiknum það sem er undir rótinni: $9+16=25$.', r`x=\frac{-3\pm\sqrt{25}}{4}=\frac{-3\pm5}{4}`),
          s('Tvær lausnir, ein með plús og ein með mínus.', r`x=\frac{2}{4}=\tfrac12 \quad\text{eða}\quad x=\frac{-8}{4}=-2`)
        ],
        tip: 'Aðgreinirinn $b^2-4ac=25>0$, svo jafnan hefur tvær lausnir.'
      },
      {
        l: 'c', pts: '2 stig', q: '$4x^2-36=0$',
        ans: r`$x=3$ eða $x=-3$`,
        steps: [
          s('Leggjum $36$ við og deilum með $4$.', r`4x^2=36 \;\Rightarrow\; x^2=9`),
          s('Tökum ferningsrót. **Munum báðar lausnirnar**, jákvæða og neikvæða.', r`x=\pm 3`)
        ]
      }
    ]
  };

  var q7 = {
    n: 7, pts: '6 stig', tags: ['Rótarjöfnur', 'Annars stigs jöfnur'],
    q: r`Leystu jöfnuna $\sqrt{x+7}=x+1$ og athugaðu hvort lausnirnar passa í upphaflegu jöfnuna.`,
    parts: [{
      ans: r`$x=2$ (talan $x=-3$ er **ekki** lausn)`,
      steps: [
        s('Hækkum báðar hliðar í annað veldi til að losna við rótina. Gættu að $(x+1)^2=x^2+2x+1$.', r`x+7=(x+1)^2=x^2+2x+1`),
        s('Færum allt yfir á aðra hliðina.', r`x^2+x-6=0`),
        s('Þáttum: tölur með margfeldi $-6$ og summu $1$ eru $3$ og $-2$.', r`(x+3)(x-2)=0 \;\Rightarrow\; x=-3 \;\text{ eða }\; x=2`),
        s('**Prófun** er nauðsynleg því að hækkun í annað veldi getur búið til falskar lausnir. $x=-3$: vinstri hlið $\\sqrt{4}=2$, hægri hlið $-3+1=-2$. Þær eru ekki jafnar.', r`x=-3:\; 2\ne -2 \;\Rightarrow\; \text{ekki lausn}`),
        s('$x=2$: vinstri hlið $\\sqrt{9}=3$, hægri hlið $2+1=3$.', r`x=2:\; 3=3 \;\checkmark`)
      ]
    }]
  };

  var q8 = {
    n: 8, pts: '6 stig', tags: ['Annars stigs jöfnur'],
    q: r`Leystu jöfnuna $x^4-10x^2+9=0$.`,
    parts: [{
      ans: r`$x=\pm1$ eða $x=\pm3$`,
      steps: [
        s('Jafnan er „dulbúin“ annars stigs jafna í $x^2$. Köllum $u=x^2$, þá er $x^4=u^2$.', r`u^2-10u+9=0`),
        s('Þáttum: tölur með margfeldi $9$ og summu $-10$ eru $-1$ og $-9$.', r`(u-1)(u-9)=0 \;\Rightarrow\; u=1 \;\text{ eða }\; u=9`),
        s('Förum aftur yfir í $x$ með því að setja $x^2=u$ og taka rót (báðar lausnir).', r`x^2=1 \Rightarrow x=\pm1 \qquad x^2=9\Rightarrow x=\pm3`)
      ],
      tip: 'Fjórar lausnir: $-3,\\,-1,\\,1,\\,3$. Ef $u$ hefði orðið neikvætt væri engin rauntala sem uppfyllir $x^2=u$.'
    }]
  };

  var q9 = {
    n: 9, pts: '12 stig', tags: ['Fleygbogar'],
    q: 'Teiknaðu fleygbogann $y=-x^2+2x+8$ en finndu fyrst skurðpunkta við ása hnitakerfisins, jöfnu samhverfuáss og topppunkt fleygbogans.',
    parts: [{
      ans: r`$y$-skurður $(0,8)$; núllstöðvar $(-2,0)$ og $(4,0)$; samhverfuás $x=1$; topppunktur $(1,9)$`,
      steps: [
        s('**Skurður við $y$-ás:** $x=0$.', r`y=-0^2+2\cdot0+8=8 \;\Rightarrow\; (0,8)`),
        s('**Skurður við $x$-ás:** $y=0$. Margföldum jöfnuna með $-1$ til að fá jákvæðan fremsta lið.', r`-x^2+2x+8=0 \;\Rightarrow\; x^2-2x-8=0`),
        s('Tölur með margfeldi $-8$ og summu $-2$ eru $-4$ og $2$.', r`(x-4)(x+2)=0 \;\Rightarrow\; x=4 \;\text{ eða }\; x=-2 \;\Rightarrow\; (4,0),\;(-2,0)`),
        s(r`**Samhverfuás:** $x=-\frac{b}{2a}$ með $a=-1$, $b=2$. (Líka má taka meðaltal núllstöðvanna: $\frac{-2+4}{2}=1$.)`, r`x=-\frac{2}{2\cdot(-1)}=1`),
        s('**Topppunktur:** setjum $x=1$ í jöfnuna. Hér er $a=-1<0$, svo fleygboginn opnast niður og punkturinn er **hæsti** punktur ferilsins.', r`y=-1^2+2\cdot1+8=-1+2+8=9 \;\Rightarrow\; (1,9)`),
        s('Spegilmynd $(0,8)$ um ásinn $x=1$ er $(2,8)$. Nú höfum við nóg af punktum til að teikna.', r`(-2,0),\;(0,8),\;(1,9),\;(2,8),\;(4,0)`)
      ],
      plot: {
        type: 'graph', xmin: -4, xmax: 6, ymin: -4, ymax: 11, xstep: 1, ystep: 1,
        fns: [{ f: '-x*x+2*x+8' }], vlines: [{ x: 1, label: 'x = 1' }],
        points: [{ x: -2, y: 0, label: '(−2, 0)', dx: -6, dy: -8, anchor: 'end' }, { x: 4, y: 0, label: '(4, 0)', dx: 7, dy: -8 }, { x: 0, y: 8, label: '(0, 8)', dx: -8, dy: 4, anchor: 'end' }, { x: 1, y: 9, label: '(1, 9)', dx: 8, dy: -4 }],
        alt: 'Fleygboginn y = −x² + 2x + 8'
      }
    }]
  };

  var q10 = {
    n: 10, pts: '5 stig', tags: ['Fleygbogar', 'Línur'],
    q: 'Finndu skurðpunkta fleygbogans $y=x^2-4x+3$ og línunnar $y=x-1$.',
    parts: [{
      ans: r`$(1,0)$ og $(4,3)$`,
      steps: [
        s('Í skurðpunkti hafa ferillinn og línan sama $y$-gildi. Setjum því jöfnurnar jafnar.', r`x^2-4x+3=x-1`),
        s('Færum allt yfir á vinstri hlið.', r`x^2-5x+4=0`),
        s('Tölur með margfeldi $4$ og summu $-5$ eru $-1$ og $-4$.', r`(x-1)(x-4)=0 \;\Rightarrow\; x=1 \;\text{ eða }\; x=4`),
        s('Finnum $y$-gildin með því að setja inn í línuna $y=x-1$.', r`x=1:\; y=0 \qquad x=4:\; y=3`)
      ],
      plot: {
        type: 'graph', xmin: -1, xmax: 6, ymin: -2, ymax: 8, xstep: 1, ystep: 1,
        fns: [{ f: 'x*x-4*x+3' }, { f: 'x-1' }],
        points: [{ x: 1, y: 0, label: '(1, 0)', dx: -8, dy: 16, anchor: 'end' }, { x: 4, y: 3, label: '(4, 3)', dx: -8, dy: -8, anchor: 'end' }],
        alt: 'Fleygbogi og lína sem skerast í tveimur punktum'
      }
    }]
  };

  var q11 = {
    n: 11, tags: ['Fleygbogar'],
    q: 'Fleygboginn $y=x^2+bx+c$ hefur núllstöðvarnar $x=-1$ og $x=5$.',
    parts: [
      {
        l: 'a', pts: '4 stig', q: 'Finndu stuðlana $b$ og $c$.',
        ans: r`$b=-4$ og $c=-5$`,
        steps: [
          s('Fleygbogi með núllstöðvar $-1$ og $5$ og fremsta stuðul $1$ er margfeldi þáttanna $(x+1)$ og $(x-5)$.', r`y=(x+1)(x-5)`),
          s('Margföldum út.', r`y=x^2-5x+x-5=x^2-4x-5`),
          s('Lesum stuðlana beint af jöfnunni.', r`b=-4,\qquad c=-5`)
        ]
      },
      {
        l: 'b', pts: '2 stig', q: 'Finndu topppunkt (lágmarkspunkt) fleygbogans.',
        ans: r`$(2,-9)$`,
        steps: [
          s(r`Samhverfuásinn er miðja núllstöðvanna: $\frac{-1+5}{2}=2$. (Líka $x=-\frac{b}{2a}=\frac{4}{2}=2$.)`, r`x=2`),
          s('Setjum $x=2$ í jöfnuna. Fleygboginn opnast upp ($a=1>0$) svo þetta er lægsti punkturinn.', r`y=2^2-4\cdot2-5=4-8-5=-9 \;\Rightarrow\; (2,-9)`)
        ]
      }
    ]
  };

  var q12 = {
    n: 12, tags: ['Margliður'],
    q: r`Gefin er margliðan $P(x)=x^3-2x^2-5x+6$.`,
    parts: [
      {
        l: 'a', pts: '2 stig', q: 'Sýndu með leifareglunni að $(x-1)$ sé þáttur í $P(x)$.',
        ans: r`$P(1)=0$, svo afgangurinn er $0$ og $(x-1)$ er þáttur`,
        steps: [
          s('**Leifareglan**: afgangurinn þegar $P(x)$ er deilt með $(x-k)$ er $P(k)$. Hér er $k=1$.', r`P(1)=1^3-2\cdot1^2-5\cdot1+6`),
          s('Reiknum.', r`P(1)=1-2-5+6=0`),
          s('Afgangur $0$ þýðir að deilingin gengur upp, svo $(x-1)$ er þáttur.', r`(x-1)\mid P(x)`)
        ]
      },
      {
        l: 'b', pts: '4 stig', q: 'Deildu $(x-1)$ upp í $P(x)$ og þáttaðu $P(x)$ í þrjá fyrsta stigs þætti.',
        ans: r`$P(x)=(x-1)(x-3)(x+2)$`,
        steps: [
          s('Stuðladeiling með $k=1$. Skrifum stuðlana $1,\\,-2,\\,-5,\\,6$ í röð.', r`\begin{array}{r|rrrr} 1 & 1 & -2 & -5 & 6\\ & & 1 & -1 & -6\\ \hline & 1 & -1 & -6 & 0\end{array}`),
          s('Neðsta línan eru stuðlar útkomunnar og síðasta talan $0$ er afgangurinn. Útkoman er annars stigs margliða.', r`P(x)=(x-1)(x^2-x-6)`),
          s('Þáttum $x^2-x-6$: tölur með margfeldi $-6$ og summu $-1$ eru $-3$ og $2$.', r`x^2-x-6=(x-3)(x+2)`),
          s('Setjum saman.', r`P(x)=(x-1)(x-3)(x+2)`)
        ]
      },
      {
        l: 'c', pts: '2 stig', q: 'Leystu jöfnuna $P(x)=0$.',
        ans: r`$x=1$, $x=3$ eða $x=-2$`,
        steps: [
          s('Notum þáttunina úr lið b. Margfeldi er $0$ þegar einhver þáttur er $0$.', r`(x-1)(x-3)(x+2)=0`),
          s('Lausnirnar eru núllstöðvar hvers þáttar.', r`x=1,\quad x=3,\quad x=-2`)
        ]
      }
    ]
  };

  var q13 = {
    n: 13, tags: ['Ójöfnur', 'Formerkjagreining'],
    q: 'Leystu ójöfnurnar með formerkjagreiningu og skilaðu svari með bilatákni.',
    parts: [
      {
        l: 'a', pts: '3 stig', q: '$x^2-x-12<0$',
        ans: r`$-3<x<4$, þ.e. $]-3,4[$`,
        steps: [
          s('Þáttum: tölur með margfeldi $-12$ og summu $-1$ eru $-4$ og $3$.', r`(x-4)(x+3)<0`),
          s('Núllstöðvarnar $x=-3$ og $x=4$ skipta talnalínunni í þrjú bil. Fremsti stuðullinn er jákvæður, svo formerkin eru $+,\\,-,\\,+$ frá vinstri til hægri.', r`+\;|\;-\;|\;+`),
          s('Við viljum bilið þar sem margfeldið er **neikvætt**. Endar eru opnir því ójafnan er $<$ (ekki $\\le$).', r`]-3,4[`)
        ],
        plot: { type: 'sign', roots: ['−3', '4'], signs: ['+', '−', '+'], sol: [false, true, false], inc: [false, false], alt: 'Formerkjalína fyrir (x−4)(x+3)' },
        tip: 'Prófun: $x=0$: $0-0-12=-12<0$ ✓.'
      },
      {
        l: 'b', pts: '5 stig', q: '$x^3-x^2-6x\\ge 0$',
        ans: r`$-2\le x\le 0$ eða $x\ge 3$, þ.e. $[-2,0]$ og $[3,\infty[$`,
        steps: [
          s('Þáttum fyrst út sameiginlegan þátt $x$.', r`x(x^2-x-6)\ge 0`),
          s('Þáttum svo annars stigs þáttinn: margfeldi $-6$, summa $-1$ gefur $-3$ og $2$.', r`x(x-3)(x+2)\ge 0`),
          s('Núllstöðvar eru $-2,\\,0$ og $3$. Margliðan er $x^3+\\dots$, svo hún er **jákvæð lengst til hægri** og formerkin víxlast í hverri núllstöð.', r`-\;|\;+\;|\;-\;|\;+`),
          s('Við viljum bilin þar sem margliðan er jákvæð **eða núll**. Endar eru lokaðir vegna $\\ge$.', r`[-2,0]\;\cup\;[3,\infty[`)
        ],
        plot: { type: 'sign', roots: ['−2', '0', '3'], signs: ['−', '+', '−', '+'], sol: [false, true, false, true], inc: [true, true, true], alt: 'Formerkjalína fyrir x(x−3)(x+2)' },
        tip: 'Prófun: $x=1$: $1\\cdot(-2)\\cdot3=-6<0$, svo bilið $]0,3[$ er rétt útilokað.'
      }
    ]
  };

  var q14 = {
    n: 14, tags: ['Fleygbogar', 'Verkefnadæmi'],
    q: 'Bolta er kastað upp í loft. Hæð boltans yfir jörðu (í metrum) eftir $t$ sekúndur er gefin með fallinu $h(t)=-5t^2+20t+25$.',
    parts: [
      {
        l: 'a', pts: '1 stig', q: 'Í hvaða hæð er boltinn þegar honum er kastað (þegar $t=0$)?',
        ans: r`$25$ m`,
        steps: [s('Setjum $t=0$.', r`h(0)=-5\cdot0^2+20\cdot0+25=25`)]
      },
      {
        l: 'b', pts: '3 stig', q: 'Hversu hátt fer boltinn og eftir hversu langan tíma nær hann hæstu stöðu?',
        ans: r`Eftir $2$ sekúndur, í $45$ m hæð`,
        steps: [
          s(r`Hæsti punktur fleygbogans er topppunkturinn. Tíminn er $t=-\frac{b}{2a}$ með $a=-5$, $b=20$.`, r`t=-\frac{20}{2\cdot(-5)}=2`),
          s('Setjum $t=2$ í fallið til að finna hæðina.', r`h(2)=-5\cdot2^2+20\cdot2+25=-20+40+25=45`)
        ]
      },
      {
        l: 'c', pts: '2 stig', q: 'Hvenær lendir boltinn á jörðinni?',
        ans: r`Eftir $5$ sekúndur`,
        steps: [
          s('Boltinn er á jörðinni þegar hæðin er $0$.', r`-5t^2+20t+25=0`),
          s('Deilum með $-5$.', r`t^2-4t-5=0`),
          s('Tölur með margfeldi $-5$ og summu $-4$ eru $-5$ og $1$.', r`(t-5)(t+1)=0 \;\Rightarrow\; t=5 \;\text{ eða }\; t=-1`),
          s('Tíminn getur ekki verið neikvæður, svo við höfnum $t=-1$.', r`t=5`)
        ]
      }
    ]
  };

  EXAMS.push({
    id: 'aefing-1',
    title: 'Æfingapróf í stíl STÆR2fj05',
    group: 'annad',
    school: 'Æfingapróf í stíl lokaprófa FG',
    kind: 'Æfingapróf',
    teacher: '',
    rules: 'Prófið er 100 stig. Athugaðu hvort allar síður eru í prófinu þínu. Ekki fæst fullt fyrir rétt svar ef útreikninga eða rökstuðning vantar þar sem það á við. Skilaðu svari með einum aukastaf þar sem það á við. Leyfileg hjálpargögn eru vasareiknir og formúlublað FG. Gangi þér vel!',
    printHeader: ['Fjölbrautaskólinn í Garðabæ', 'Æfingapróf', 'STÆR2fj05'],
    note: 'Þetta er æfingapróf sem er samið í stíl lokaprófanna STÆR2fj05 í Fjölbrautaskólanum í Garðabæ (ekki raunverulegt lokapróf). Það inniheldur engin sönnunarverkefni og engin hornafræðiverkefni (sin, cos, tan).',
    questions: [q1, q2, q3, q4, q5, q6, q7, q8, q9, q10, q11, q12, q13, q14]
  });
})();
