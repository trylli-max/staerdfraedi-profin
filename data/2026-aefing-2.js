(function () {
  /* Æfingapróf 2 í stíl lokaprófanna STÆR2fj05 í FG. Búið til með forskrift (tölur og svör reiknuð), ekki raunverulegt lokapróf.
     Engin sönnunarverkefni og engin hornafræði (sin, cos, tan). */

  var q1 = {
    n: 1, tags: ['Línur'],
    q: r`Gefnir eru punktarnir $A=(-2,1)$ og $B=(-4,-3)$.`,
    parts: [
      {
        l: 'a', pts: '2 stig', q: r`Finndu fjarlægðina á milli punktanna $A$ og $B$. Skilaðu svari með einum aukastaf.`,
        ans: r`$d=2\sqrt{5}\approx 4{,}5$`,
        steps: [
          s(r`Fjarlægðarformúlan (úr Pýþagórasi):`, r`d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}`),
          s(r`Mismunur $x$-gilda: $-4-(-2)=-2$. Mismunur $y$-gilda: $-3-1=-4$. Mínusinn hverfur í öðru veldi.`, r`d=\sqrt{(-2)^2+(-4)^2}=\sqrt{4+16}=\sqrt{20}`),
          s(r`Reiknum og námundum í einn aukastaf. (Líka má skrifa $\sqrt{20}=2\sqrt{5}$.)`, r`d\approx 4{,}5`)
        ]
      },
      {
        l: 'b', pts: '2 stig', q: r`Finndu hallatölu línu sem liggur í gegnum punktana $A$ og $B$.`,
        ans: r`$h=2$`,
        steps: [
          s(r`Hallatala er breyting í $y$ deilt með breytingu í $x$.`, r`h=\frac{y_2-y_1}{x_2-x_1}`),
          s(r`Setjum punktana inn í sömu röð í teljara og nefnara.`, r`h=\frac{-3-1}{-4-(-2)}=\frac{-4}{-2}=2`)
        ]
      },
      {
        l: 'c', pts: '2 stig', q: r`Finndu jöfnu línunnar og skilaðu henni á skurðhallaformi, þ.e. $y=hx+k$.`,
        ans: r`$y=2x+5$`,
        steps: [
          s(r`Við þekkjum hallatöluna $h=2$ og megum nota annan hvorn punktinn. Notum $A=(-2,1)$ í punkthallajöfnunni.`, r`y-y_1=h(x-x_1)`),
          s(r`Setjum inn. Gættu að $x-(-2)=x+2$.`, r`y-1=2(x+2)`),
          s(r`Margföldum inn í svigann og leggjum 1 við báðum megin.`, r`y-1=2x+4 \;\Rightarrow\; y=2x+5`)
        ],
        tip: r`Prófaðu með hinum punktinum: $B$: $2\cdot(-4)+5=-3$ ✓.`
      },
      {
        l: 'd', pts: '2 stig', q: r`Teiknaðu línuna sem liggur í gegnum punktana $A$ og $B$.`,
        ans: r`Bein lína í gegnum $A(-2,1)$, $B(-4,-3)$ og $y$-skurðinn $(0,5)$`,
        steps: [
          s(r`Beina línu þarf aðeins tvo punkta til að teikna og við höfum þá: $A$ og $B$.`, r`A(-2,1),\quad B(-4,-3)`),
          s(r`Til að sannreyna notum við jöfnuna $y=2x+5$: $y$-skurður er $(0,5)$. Línan hækkar um 2 fyrir hverja einingu til hægri.`, r`y=2x+5`)
        ],
        plot: {"type": "graph", "xmin": -6, "xmax": 2, "ymin": -5, "ymax": 7, "xstep": 1, "ystep": 1, "fns": [{"f": "2*x+5"}], "points": [{"x": -2, "y": 1, "label": "A(−2, 1)", "dx": 8, "dy": 4}, {"x": -4, "y": -3, "label": "B(−4, −3)", "dx": 7, "dy": -8}, {"x": 0, "y": 5, "label": "(0, 5)", "dx": 8, "dy": -8}], "alt": "Línan y = 2x+5 í gegnum A og B"}
      }
    ]
  };

  var q2 = {
    n: 2, tags: ['Línur'],
    q: r`Gefin er línan $-2x-2y+6=0$.`,
    parts: [
      {
        l: 'a', pts: '3 stig', q: r`Finndu hallatölu línunnar og skurðpunkta hennar við $y$-ás og $x$-ás.`,
        ans: r`$h=-1$; $y$-skurður $(0,3)$; $x$-skurður $(3,\,0)$`,
        steps: [
          s(r`Leysum jöfnuna fyrir $y$ til að fá skurðhallaformið $y=hx+k$. Færum $-2x$ og $6$ yfir.`, r`-2y=2x-6`),
          s(r`Deilum **hverjum** lið með $-2$ (neikvæð tala, svo formerkin breytast).`, r`y=-x+3`),
          s(r`Hallatalan er stuðullinn fyrir framan $x$ og $y$-skurðurinn er fastinn.`, r`h=-1,\qquad (0,3)`),
          s(r`Á $x$-ásnum er $y=0$.`, r`0=-x+3 \;\Rightarrow\; x=3 \;\Rightarrow\; (3,0)`)
        ],
        tip: r`Með almennu jöfnunni $Ax+By+C=0$ er $h=-\dfrac{A}{B}=-\dfrac{-2}{-2}=-1$.`
      },
      {
        l: 'b', pts: '3 stig', q: r`Finndu jöfnu línu sem er **hornrétt** á línuna og liggur í gegnum punktinn $(-5,0)$.`,
        ans: r`$y=x+5$`,
        steps: [
          s(r`Margfeldi hallatalna hornréttra lína er $-1$. Fyrri línan hefur $h_1=-1$.`, r`-1\cdot h_2=-1 \;\Rightarrow\; h_2=1`),
          s(r`Notum punkthallajöfnuna með punktinn $(-5,0)$.`, r`y=x+5`),
          s(r`Margföldum inn í svigann.`, r`y=x+5`)
        ],
        tip: r`Prófaðu: $1\cdot(-5)+5=0$ ✓.`
      }
    ]
  };

  var q3 = {
    n: 3, tags: ['Mengi', 'Ójöfnur'],
    q: r`Gefin eru mengin $A=\{x\in\mathbb{R}\mid -1\le x<5\}$ og $B=\{x\in\mathbb{R}\mid x<0\}$.`,
    parts: [
      {
        l: 'a', pts: '2 stig', q: r`Teiknaðu mengin $A$ og $B$ á talnalínur.`,
        ans: r`$A$: milli $-1$ (með) og $5$ (án). $B$: allt fyrir neðan $0$ (án $0$).`,
        steps: [
          s(r`$A$ eru tölurnar frá $-1$ upp í $5$. Fylltur hringur við $-1$ og opinn hringur við $5$.`, r`A=[-1,5[`),
          s(r`$B$ eru allar tölur minni en $0$. Opinn hringur við $0$ og línan nær til vinstri.`, r`B=]-\infty,0[`)
        ],
        plot: {"type": "numline", "min": -3, "max": 7, "rows": [{"label": "A", "segs": [{"a": -1, "ac": true, "b": 5, "bc": false}]}, {"label": "B", "segs": [{"a": null, "ac": false, "b": 0, "bc": false}]}], "alt": "Mengin A og B á talnalínu"}
      },
      {
        l: 'b', pts: '2 stig', q: r`Skrifaðu upp $A\cap B$ með biltákni og teiknaðu á talnalínu.`,
        ans: r`$[-1,0[$`,
        steps: [
          s(r`Sniðmengi er það sem er bæði í $A$ **og** $B$. Þá þarf $-1\le x<5$ og $x<0$ í einu.`, r`-1\le x<0`),
          s(r`Við hvern enda gildir sá endinn sem er „strangari“. Endi er lokaður aðeins ef hann er lokaður í báðum mengjum.`, r`A\cap B=[-1,0[`)
        ],
        plot: {"type": "numline", "min": -3, "max": 7, "segs": [{"a": -1, "ac": true, "b": 0, "bc": false}], "alt": "-1≤x<0"}
      },
      {
        l: 'c', pts: '2 stig', q: r`Skrifaðu upp $A\cup B$ með biltákni og teiknaðu á talnalínu.`,
        ans: r`$]-\infty,5[$`,
        steps: [
          s(r`Sammengi er allt sem er í $A$ **eða** $B$ (eða báðum). Mengin skarast, svo þau mynda eitt samfellt bil.`, r`x<5`),
          s(r`Endi er lokaður ef hann er lokaður í öðru hvoru mengjanna.`, r`A\cup B=]-\infty,5[`)
        ],
        plot: {"type": "numline", "min": -3, "max": 7, "segs": [{"a": null, "ac": false, "b": 5, "bc": false}], "alt": "x<5"}
      },
      {
        l: 'd', pts: '2 stig', q: r`Skrifaðu upp $A\setminus B$ með biltákni og teiknaðu á talnalínu.`,
        ans: r`$[0,5[$`,
        steps: [
          s(r`$A\setminus B$ eru þau stök í $A$ sem eru **ekki** í $B$. Við tökum því það sem er í $A$ en ekki í $x<0$.`, r`0\le x<5`),
          s(r`Talan $0$ er með í mismenginu, því hún er ekki í $B$ (endinn er opinn í $B$).`, r`A\setminus B=[0,5[`)
        ],
        plot: {"type": "numline", "min": -3, "max": 7, "segs": [{"a": 0, "ac": true, "b": 5, "bc": false}], "alt": "0≤x<5"}
      }
    ]
  };

  var q4 = {
    n: 4, tags: ['Algildi', 'Ójöfnur'],
    q: r`Leystu algildisjöfnuna og algildisójöfnuna.`,
    parts: [
      {
        l: 'a', pts: '3 stig', q: r`$|4x-4|=12$`,
        ans: r`$x=4$ eða $x=-2$`,
        steps: [
          s(r`Algildi er fjarlægð frá núlli. $|4x-4|=12$ þýðir að $4x-4$ er $12$ **eða** $-12$.`, r`4x-4=12 \quad\text{eða}\quad 4x-4=-12`),
          s(r`Leysum báðar jöfnurnar.`, r`4x=16\Rightarrow x=4 \qquad 4x=-8\Rightarrow x=-2`),
          s(r`Athugum: $|4\cdot4-4|=12$ ✓ og $|4\cdot(-2)-4|=12$ ✓.`, r`x\in\{-2,\,4\}`)
        ],
        tip: r`Algildisjafna $|f(x)|=c$ með $c>0$ gefur alltaf tvær jöfnur: $f(x)=c$ og $f(x)=-c$.`
      },
      {
        l: 'b', pts: '3 stig', q: r`$|x+3|<5$`,
        ans: r`$-8<x<2$, þ.e. $]-8,2[$`,
        steps: [
          s(r`$|x+3|<5$ þýðir að $x+3$ er í minna en $5$ eininga fjarlægð frá núlli, þ.e. á milli $-5$ og $5$.`, r`-5<x+3<5`),
          s(r`Drögum $3$ frá öllum þremur hliðunum.`, r`-8<x<2`)
        ],
        tip: r`Algildisójafna af gerðinni $|f|<c$ gefur eitt bil. Ójafna $|f|>c$ gefur tvö bil, sitt hvorum megin.`,
        plot: {"type": "numline", "min": -10, "max": 4, "segs": [{"a": -8, "ac": false, "b": 2, "bc": false}], "alt": "-8 < x < 2"}
      }
    ]
  };

  var q5 = {
    n: 5, tags: ['Ójöfnur'],
    q: r`Leystu ójöfnurnar og skilaðu svari með bilatákni.`,
    parts: [
      {
        l: 'a', pts: '3 stig', q: r`$-3(x-5)\le -x+1$`,
        ans: r`$x\ge 7$, þ.e. $[7,\infty[$`,
        steps: [
          s(r`Margföldum inn í svigann.`, r`-3x+15\le -x+1`),
          s(r`Drögum $-x$ frá báðum megin og $15$ frá báðum megin.`, r`-2x\le -14`),
          s(r`Deilum með $-2$. **Þegar deilt er með neikvæðri tölu snýst ójafnan við.**`, r`x\ge 7`)
        ]
      },
      {
        l: 'b', pts: '3 stig', q: r`$7-4x<5$`,
        ans: r`$x>\tfrac{1}{2}$, þ.e. $]\tfrac{1}{2},\infty[$`,
        steps: [
          s(r`Drögum $7$ frá báðum megin.`, r`-4x<-2`),
          s(r`Deilum með $-4$. **Þegar deilt er með neikvæðri tölu snýst ójafnan við.**`, r`x>\tfrac{1}{2}`)
        ],
        tip: r`Prófaðu gildi, t.d. $x=\tfrac{3}{2}$: $7-4\cdot\tfrac{3}{2}=1$, sem passar við ójöfnuna.`
      }
    ]
  };

  var q6 = {
    n: 6, tags: ['Annars stigs jöfnur'],
    q: r`Leystu jöfnurnar.`,
    parts: [
      {
        l: 'a', pts: '3 stig', q: r`$x^2+4x-5=0$`,
        ans: r`$x=1$ eða $x=-5$`,
        steps: [
          s(r`Leitum að tveimur tölum með margfeldi $-5$ og summu $4$. Þær eru $5$ og $-1$.`, r`(x+5)(x-1)=0`),
          s(r`Margfeldi er $0$ þegar annar þátturinn er $0$.`, r`x=-5 \quad\text{eða}\quad x=1`)
        ]
      },
      {
        l: 'b', pts: '4 stig', q: r`$2x^2-9x+9=0$`,
        ans: r`$x=3$ eða $x=\tfrac{3}{2}$`,
        steps: [
          s(r`Notum lausnarformúluna $x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$ með $a=2$, $b=-9$, $c=9$.`, r`x=\frac{9\pm\sqrt{(-9)^2-4\cdot2\cdot9}}{2\cdot2}`),
          s(r`Reiknum það sem er undir rótinni: $81-72=9$.`, r`x=\frac{9\pm\sqrt{9}}{4}=\frac{9\pm 3}{4}`),
          s(r`Tvær lausnir, ein með plús og ein með mínus.`, r`x=\frac{12}{4}=3 \quad\text{eða}\quad x=\frac{6}{4}=\tfrac{3}{2}`)
        ],
        tip: r`Aðgreinirinn $b^2-4ac=9>0$, svo jafnan hefur tvær lausnir.`
      },
      {
        l: 'c', pts: '2 stig', q: r`$3x^2-27=0$`,
        ans: r`$x=3$ eða $x=-3$`,
        steps: [
          s(r`Leggjum $27$ við og deilum með $3$.`, r`3x^2=27 \;\Rightarrow\; x^2=9`),
          s(r`Tökum ferningsrót. **Munum báðar lausnirnar**, jákvæða og neikvæða.`, r`x=\pm 3`)
        ]
      }
    ]
  };

  var q7 = {
    n: 7, pts: '6 stig', tags: ['Rótarjöfnur', 'Annars stigs jöfnur'],
    q: r`Leystu jöfnuna $\sqrt{x+3}=x-3$ og athugaðu hvort lausnirnar passa í upphaflegu jöfnuna.`,
    parts: [
      {
        ans: r`$x=6$ (talan $x=1$ er **ekki** lausn)`,
        steps: [
          s(r`Hækkum báðar hliðar í annað veldi til að losna við rótina. Gættu að $(x-3)^2=x^2-6x+9$.`, r`x+3=(x-3)^2=x^2-6x+9`),
          s(r`Færum allt yfir á aðra hliðina.`, r`x^2-7x+6=0`),
          s(r`Þáttum: tölur með margfeldi $6$ og summu $-7$ eru $-6$ og $-1$.`, r`(x-6)(x-1)=0 \;\Rightarrow\; x=1 \;\text{ eða }\; x=6`),
          s(r`**Prófun** er nauðsynleg því að hækkun í annað veldi getur búið til falskar lausnir. $x=1$: vinstri hlið $\sqrt{4}=2$, hægri hlið $1-3=-2$. Þær eru ekki jafnar.`, r`x=1:\; 2\ne -2 \;\Rightarrow\; \text{ekki lausn}`),
          s(r`$x=6$: vinstri hlið $\sqrt{9}=3$, hægri hlið $6-3=3$.`, r`x=6:\; 3=3 \;\checkmark`)
        ]
      }
    ]
  };

  var q8 = {
    n: 8, pts: '6 stig', tags: ['Annars stigs jöfnur'],
    q: r`Leystu jöfnuna $x^4-29x^2+100=0$.`,
    parts: [
      {
        ans: r`$x=\pm2$ eða $x=\pm5$`,
        steps: [
          s(r`Jafnan er „dulbúin“ annars stigs jafna í $x^2$. Köllum $u=x^2$, þá er $x^4=u^2$.`, r`u^2-29u+100=0`),
          s(r`Þáttum: tölur með margfeldi $100$ og summu $-29$ eru $-4$ og $-25$.`, r`(u-4)(u-25)=0 \;\Rightarrow\; u=4 \;\text{ eða }\; u=25`),
          s(r`Förum aftur yfir í $x$ með því að setja $x^2=u$ og taka rót (báðar lausnir).`, r`x^2=4 \Rightarrow x=\pm2 \qquad x^2=25\Rightarrow x=\pm5`)
        ],
        tip: r`Fjórar lausnir: $-5,\,-2,\,2,\,5$.`
      }
    ]
  };

  var q9 = {
    n: 9, pts: '12 stig', tags: ['Fleygbogar'],
    q: r`Teiknaðu fleygbogann $y=-x^2+4x+21$ en finndu fyrst skurðpunkta við ása hnitakerfisins, jöfnu samhverfuáss og topppunkt fleygbogans.`,
    parts: [
      {
        ans: r`$y$-skurður $(0,21)$; núllstöðvar $(-3,0)$ og $(7,0)$; samhverfuás $x=2$; topppunktur $(2,25)$`,
        steps: [
          s(r`**Skurður við $y$-ás:** $x=0$. Fastinn í jöfnunni er $y$-gildið.`, r`y=21 \;\Rightarrow\; (0,21)`),
          s(r`**Skurður við $x$-ás:** $y=0$. Margföldum jöfnuna með $-1$ til að fá jákvæðan fremsta lið.`, r`-x^2+4x+21=0 \;\Rightarrow\; x^2-4x-21=0`),
          s(r`Tölur með margfeldi $-21$ og summu $-4$ eru $3$ og $-7$.`, r`(x+3)(x-7)=0 \;\Rightarrow\; x=-3 \;\text{ eða }\; x=7 \;\Rightarrow\; (-3,0),\;(7,0)`),
          s(r`**Samhverfuás:** $x=-\frac{b}{2a}$ með $a=-1$, $b=4$. (Líka má taka meðaltal núllstöðvanna: $\frac{-3+7}{2}=2$.)`, r`x=-\frac{4}{2\cdot(-1)}=2`),
          s(r`**Topppunktur:** setjum $x=2$ í jöfnuna. Hér er $a=-1<0$, svo fleygboginn opnast niður og punkturinn er **hæsti** punktur ferilsins.`, r`y=-2^2+4\cdot2+21=25 \;\Rightarrow\; (2,25)`),
          s(r`Spegilmynd $(0,21)$ um ásinn $x=2$ er $(4,21)$. Nú höfum við nóg af punktum til að teikna.`, r`(-3,0),\;(0,21),\;(2,25),\;(4,21),\;(7,0)`)
        ],
        plot: {"type": "graph", "xmin": -5, "xmax": 9, "ymin": -2, "ymax": 27, "xstep": 1, "ystep": 2, "fns": [{"f": "-1*x*x+4*x+21"}], "points": [{"x": -3, "y": 0, "label": "(−3, 0)", "dx": -6, "dy": -8, "anchor": "end"}, {"x": 7, "y": 0, "label": "(7, 0)", "dx": 7, "dy": -8}, {"x": 0, "y": 21, "label": "(0, 21)", "dx": -8, "dy": 4, "anchor": "end"}, {"x": 2, "y": 25, "label": "(2, 25)", "dx": 8, "dy": -4}], "alt": "Fleygboginn y = -x²+4x+21", "vlines": [{"x": 2, "label": "x = 2"}]}
      }
    ]
  };

  var q10 = {
    n: 10, pts: '5 stig', tags: ['Fleygbogar', 'Línur'],
    q: r`Finndu skurðpunkta fleygbogans $y=x^2-x+3$ og línunnar $y=6x-7$.`,
    parts: [
      {
        ans: r`$(2,5)$ og $(5,23)$`,
        steps: [
          s(r`Í skurðpunkti hafa ferillinn og línan sama $y$-gildi. Setjum því jöfnurnar jafnar.`, r`x^2-x+3=6x-7`),
          s(r`Færum allt yfir á vinstri hlið.`, r`x^2-7x+10=0`),
          s(r`Tölur með margfeldi $10$ og summu $-7$ eru $-2$ og $-5$.`, r`(x-2)(x-5)=0 \;\Rightarrow\; x=2 \;\text{ eða }\; x=5`),
          s(r`Finnum $y$-gildin með því að setja inn í línuna $y=6x-7$.`, r`x=2:\; y=5 \qquad x=5:\; y=23`)
        ],
        plot: {"type": "graph", "xmin": -2, "xmax": 7, "ymin": 0, "ymax": 25, "xstep": 1, "ystep": 2, "fns": [{"f": "x*x+-1*x+3"}, {"f": "6*x+-7"}], "points": [{"x": 2, "y": 5, "label": "(2, 5)", "dx": -8, "dy": 16, "anchor": "end"}, {"x": 5, "y": 23, "label": "(5, 23)", "dx": -8, "dy": -8, "anchor": "end"}], "alt": "Fleygbogi og lína sem skerast í tveimur punktum"}
      }
    ]
  };

  var q11 = {
    n: 11, tags: ['Fleygbogar'],
    q: r`Fleygboginn $y=x^2+bx+c$ hefur núllstöðvarnar $x=3$ og $x=7$.`,
    parts: [
      {
        l: 'a', pts: '4 stig', q: r`Finndu stuðlana $b$ og $c$.`,
        ans: r`$b=-10$ og $c=21$`,
        steps: [
          s(r`Fleygbogi með núllstöðvar $3$ og $7$ og fremsta stuðul $1$ er margfeldi þáttanna $(x-3)$ og $(x-7)$.`, r`y=(x-3)(x-7)`),
          s(r`Margföldum út.`, r`y=x^2-10x+21`),
          s(r`Lesum stuðlana beint af jöfnunni.`, r`b=-10,\qquad c=21`)
        ]
      },
      {
        l: 'b', pts: '2 stig', q: r`Finndu topppunkt (lágmarkspunkt) fleygbogans.`,
        ans: r`$(5,-4)$`,
        steps: [
          s(r`Samhverfuásinn er miðja núllstöðvanna: $\frac{3+7}{2}=5$. (Líka $x=-\frac{b}{2a}=\frac{10}{2}=5$.)`, r`x=5`),
          s(r`Setjum $x=5$ í jöfnuna. Fleygboginn opnast upp ($a=1>0$) svo þetta er lægsti punkturinn.`, r`y=5^2-10\cdot5+21=-4 \;\Rightarrow\; (5,-4)`)
        ]
      }
    ]
  };

  var q12 = {
    n: 12, tags: ['Margliður'],
    q: r`Gefin er margliðan $P(x)=x^3+9x^2+26x+24$.`,
    parts: [
      {
        l: 'a', pts: '2 stig', q: r`Sýndu með leifareglunni að $(x+4)$ sé þáttur í $P(x)$.`,
        ans: r`$P(-4)=0$, svo afgangurinn er $0$ og $(x+4)$ er þáttur`,
        steps: [
          s(r`**Leifareglan**: afgangurinn þegar $P(x)$ er deilt með $(x-k)$ er $P(k)$. Hér er $k=-4$.`, r`P(-4)=(-4)^3+9\cdot(-4)^2+26\cdot(-4)+24`),
          s(r`Reiknum.`, r`P(-4)=-64+144-104+24=0`),
          s(r`Afgangur $0$ þýðir að deilingin gengur upp, svo $(x+4)$ er þáttur.`, r`(x+4)\mid P(x)`)
        ]
      },
      {
        l: 'b', pts: '4 stig', q: r`Deildu $(x+4)$ upp í $P(x)$ og þáttaðu $P(x)$ í þrjá fyrsta stigs þætti.`,
        ans: r`$P(x)=(x+4)(x+3)(x+2)$`,
        steps: [
          s(r`Stuðladeiling með $k=-4$. Skrifum stuðlana $1,\,9,\,26,\,24$ í röð.`, r`\begin{array}{r|rrrr} -4 & 1 & 9 & 26 & 24\\ & & -4 & -20 & -24\\ \hline & 1 & 5 & 6 & 0\end{array}`),
          s(r`Neðsta línan eru stuðlar útkomunnar og síðasta talan $0$ er afgangurinn. Útkoman er annars stigs margliða.`, r`P(x)=(x+4)(x^2+5x+6)`),
          s(r`Þáttum $x^2+5x+6$: tölur með margfeldi $6$ og summu $5$ eru $3$ og $2$.`, r`x^2+5x+6=(x+3)(x+2)`),
          s(r`Setjum saman.`, r`P(x)=(x+4)(x+3)(x+2)`)
        ]
      },
      {
        l: 'c', pts: '2 stig', q: r`Leystu jöfnuna $P(x)=0$.`,
        ans: r`$x=-4$, $x=-3$ eða $x=-2$`,
        steps: [
          s(r`Notum þáttunina úr lið b. Margfeldi er $0$ þegar einhver þáttur er $0$.`, r`(x+4)(x+3)(x+2)=0`),
          s(r`Lausnirnar eru núllstöðvar hvers þáttar.`, r`x=-4,\quad x=-3,\quad x=-2`)
        ]
      }
    ]
  };

  var q13 = {
    n: 13, tags: ['Ójöfnur', 'Formerkjagreining'],
    q: r`Leystu ójöfnurnar með formerkjagreiningu og skilaðu svari með bilatákni.`,
    parts: [
      {
        l: 'a', pts: '3 stig', q: r`$x^2+4x+3\ge 0$`,
        ans: r`$x\le -3$ eða $x\ge -1$, þ.e. $]-\infty,-3]$ og $[-1,\infty[$`,
        steps: [
          s(r`Þáttum: tölur með margfeldi $3$ og summu $4$ eru $3$ og $1$.`, r`(x+3)(x+1)\ge 0`),
          s(r`Núllstöðvarnar $x=-3$ og $x=-1$ skipta talnalínunni í þrjú bil. Fremsti stuðullinn er jákvæður, svo formerkin eru $+,\,-,\,+$ frá vinstri til hægri.`, r`+\;|\;-\;|\;+`),
          s(r`Við viljum bilið þar sem margfeldið er **jákvætt**. Endar eru lokaðir því ójafnan er $\le$ eða $\ge$.`, r`]-\infty,-3]\;\cup\;[-1,\infty[`)
        ],
        plot: {"type": "sign", "roots": ["−3", "−1"], "signs": ["+", "−", "+"], "sol": [true, false, true], "inc": [true, true], "alt": "Formerkjalína"}
      },
      {
        l: 'b', pts: '5 stig', q: r`$x^3+x^2-20x\ge 0$`,
        ans: r`$-5\le x\le 0$ eða $x\ge 4$, þ.e. $[-5,0]$ og $[4,\infty[$`,
        steps: [
          s(r`Þáttum fyrst út sameiginlegan þátt $x$.`, r`x(x^2+x-20)\ge 0`),
          s(r`Þáttum svo annars stigs þáttinn: margfeldi $-20$, summa $1$ gefur $-4$ og $5$.`, r`x(x-4)(x+5)\ge 0`),
          s(r`Núllstöðvar eru $-5,\,0$ og $4$. Margliðan er $x^3+\dots$, svo hún er **jákvæð lengst til hægri** og formerkin víxlast í hverri núllstöð.`, r`-\;|\;+\;|\;-\;|\;+`),
          s(r`Við viljum bilin þar sem margliðan er **jákvæð** eða núll. Endar eru lokaðir vegna $\le$/$\ge$.`, r`[-5,0]\;\cup\;[4,\infty[`)
        ],
        plot: {"type": "sign", "roots": ["−5", "0", "4"], "signs": ["−", "+", "−", "+"], "sol": [false, true, false, true], "inc": [true, true, true], "alt": "Formerkjalína"}
      }
    ]
  };

  var q14 = {
    n: 14, tags: ['Fleygbogar', 'Verkefnadæmi'],
    q: r`Flugeldi er skotið upp í loft. Hæð flugeldsins yfir jörðu (í metrum) eftir $t$ sekúndur er gefin með fallinu $h(t)=-5t^2+20t+105$.`,
    parts: [
      {
        l: 'a', pts: '1 stig', q: r`Í hvaða hæð er flugeldurinn þegar honum er skotið (þegar $t=0$)?`,
        ans: r`$105$ m`,
        steps: [
          s(r`Setjum $t=0$.`, r`h(0)=-5\cdot0^2+20\cdot0+105=105`)
        ]
      },
      {
        l: 'b', pts: '3 stig', q: r`Hversu hátt fer flugeldurinn og eftir hversu langan tíma nær hann hæstu stöðu?`,
        ans: r`Eftir 2 sekúndur, í $125$ m hæð`,
        steps: [
          s(r`Hæsti punktur fleygbogans er topppunkturinn. Tíminn er $t=-\frac{b}{2a}$ með $a=-5$, $b=20$.`, r`t=-\frac{20}{2\cdot(-5)}=2`),
          s(r`Setjum $t=2$ í fallið til að finna hæðina.`, r`h(2)=-5\cdot2^2+20\cdot2+105=-20+40+105=125`)
        ]
      },
      {
        l: 'c', pts: '2 stig', q: r`Hvenær lendir flugeldurinn á jörðinni?`,
        ans: r`Eftir 7 sekúndur`,
        steps: [
          s(r`Flugeldurinn er á jörðinni þegar hæðin er $0$.`, r`-5t^2+20t+105=0`),
          s(r`Deilum með $-5$.`, r`t^2-4t-21=0`),
          s(r`Tölur með margfeldi $-21$ og summu $-4$ eru $-7$ og $3$.`, r`(t-7)(t+3)=0 \;\Rightarrow\; t=7 \;\text{ eða }\; t=-3`),
          s(r`Tíminn getur ekki verið neikvæður, svo við höfnum $t=-3$.`, r`t=7`)
        ]
      }
    ]
  };

  EXAMS.push({
    id: 'aefing-2',
    title: 'Æfingapróf 2',
    group: 'annad',
    school: 'Æfingapróf í stíl lokaprófa FG',
    kind: 'Æfingapróf',
    teacher: '',
    rules: 'Prófið er 100 stig. Athugaðu hvort allar síður eru í prófinu þínu. Ekki fæst fullt fyrir rétt svar ef útreikninga eða rökstuðning vantar þar sem það á við. Skilaðu svari með einum aukastaf þar sem það á við. Leyfileg hjálpargögn eru vasareiknir og formúlublað FG. Gangi þér vel!',
    printHeader: ['Fjölbrautaskólinn í Garðabæ', 'Æfingapróf 2', 'STÆR2fj05'],
    note: 'Þetta er æfingapróf 2 af 5, samið í stíl lokaprófanna STÆR2fj05 í Fjölbrautaskólanum í Garðabæ (ekki raunverulegt lokapróf). Það inniheldur engin sönnunarverkefni og engin hornafræðiverkefni (sin, cos, tan).',
    questions: [q1, q2, q3, q4, q5, q6, q7, q8, q9, q10, q11, q12, q13, q14]
  });
})();
