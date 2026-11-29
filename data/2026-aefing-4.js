(function () {
  /* Æfingapróf 4 í stíl lokaprófanna STÆR2fj05 í FG. Búið til með forskrift (tölur og svör reiknuð), ekki raunverulegt lokapróf.
     Engin sönnunarverkefni og engin hornafræði (sin, cos, tan). */

  var q1 = {
    n: 1, tags: ['Línur'],
    q: r`Gefnir eru punktarnir $A=(1,3)$ og $B=(-5,-3)$.`,
    parts: [
      {
        l: 'a', pts: '2 stig', q: r`Finndu fjarlægðina á milli punktanna $A$ og $B$. Skilaðu svari með einum aukastaf.`,
        ans: r`$d=6\sqrt{2}\approx 8{,}5$`,
        steps: [
          s(r`Fjarlægðarformúlan (úr Pýþagórasi):`, r`d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}`),
          s(r`Mismunur $x$-gilda: $-5-1=-6$. Mismunur $y$-gilda: $-3-3=-6$. Mínusinn hverfur í öðru veldi.`, r`d=\sqrt{(-6)^2+(-6)^2}=\sqrt{36+36}=\sqrt{72}`),
          s(r`Reiknum og námundum í einn aukastaf. (Líka má skrifa $\sqrt{72}=6\sqrt{2}$.)`, r`d\approx 8{,}5`)
        ]
      },
      {
        l: 'b', pts: '2 stig', q: r`Finndu hallatölu línu sem liggur í gegnum punktana $A$ og $B$.`,
        ans: r`$h=1$`,
        steps: [
          s(r`Hallatala er breyting í $y$ deilt með breytingu í $x$.`, r`h=\frac{y_2-y_1}{x_2-x_1}`),
          s(r`Setjum punktana inn í sömu röð í teljara og nefnara.`, r`h=\frac{-3-3}{-5-1}=\frac{-6}{-6}=1`)
        ]
      },
      {
        l: 'c', pts: '2 stig', q: r`Finndu jöfnu línunnar og skilaðu henni á skurðhallaformi, þ.e. $y=hx+k$.`,
        ans: r`$y=x+2$`,
        steps: [
          s(r`Við þekkjum hallatöluna $h=1$ og megum nota annan hvorn punktinn. Notum $A=(1,3)$ í punkthallajöfnunni.`, r`y-y_1=h(x-x_1)`),
          s(r`Setjum inn.`, r`y-3=x-1`),
          s(r`Margföldum inn í svigann og leggjum 3 við báðum megin.`, r`y-3=x-1 \;\Rightarrow\; y=x+2`)
        ],
        tip: r`Prófaðu með hinum punktinum: $B$: $1\cdot(-5)+2=-3$ ✓.`
      },
      {
        l: 'd', pts: '2 stig', q: r`Teiknaðu línuna sem liggur í gegnum punktana $A$ og $B$.`,
        ans: r`Bein lína í gegnum $A(1,3)$, $B(-5,-3)$ og $y$-skurðinn $(0,2)$`,
        steps: [
          s(r`Beina línu þarf aðeins tvo punkta til að teikna og við höfum þá: $A$ og $B$.`, r`A(1,3),\quad B(-5,-3)`),
          s(r`Til að sannreyna notum við jöfnuna $y=x+2$: $y$-skurður er $(0,2)$. Línan hækkar um 1 fyrir hverja einingu til hægri.`, r`y=x+2`)
        ],
        plot: {"type": "graph", "xmin": -7, "xmax": 3, "ymin": -5, "ymax": 5, "xstep": 1, "ystep": 1, "fns": [{"f": "1*x+2"}], "points": [{"x": 1, "y": 3, "label": "A(1, 3)", "dx": 8, "dy": 4}, {"x": -5, "y": -3, "label": "B(−5, −3)", "dx": 7, "dy": -8}, {"x": 0, "y": 2, "label": "(0, 2)", "dx": 8, "dy": -8}], "alt": "Línan y = x+2 í gegnum A og B"}
      }
    ]
  };

  var q2 = {
    n: 2, tags: ['Línur'],
    q: r`Gefin er línan $2x-2y-12=0$.`,
    parts: [
      {
        l: 'a', pts: '3 stig', q: r`Finndu hallatölu línunnar og skurðpunkta hennar við $y$-ás og $x$-ás.`,
        ans: r`$h=1$; $y$-skurður $(0,-6)$; $x$-skurður $(6,\,0)$`,
        steps: [
          s(r`Leysum jöfnuna fyrir $y$ til að fá skurðhallaformið $y=hx+k$. Færum $2x$ og $-12$ yfir.`, r`-2y=-2x+12`),
          s(r`Deilum **hverjum** lið með $-2$ (neikvæð tala, svo formerkin breytast).`, r`y=x-6`),
          s(r`Hallatalan er stuðullinn fyrir framan $x$ og $y$-skurðurinn er fastinn.`, r`h=1,\qquad (0,-6)`),
          s(r`Á $x$-ásnum er $y=0$.`, r`0=x-6 \;\Rightarrow\; x=6 \;\Rightarrow\; (6,0)`)
        ],
        tip: r`Með almennu jöfnunni $Ax+By+C=0$ er $h=-\dfrac{A}{B}=-\dfrac{2}{-2}=1$.`
      },
      {
        l: 'b', pts: '3 stig', q: r`Finndu jöfnu línu sem er **hornrétt** á línuna og liggur í gegnum punktinn $(1,5)$.`,
        ans: r`$y=-x+6$`,
        steps: [
          s(r`Margfeldi hallatalna hornréttra lína er $-1$. Fyrri línan hefur $h_1=1$.`, r`1\cdot h_2=-1 \;\Rightarrow\; h_2=-1`),
          s(r`Notum punkthallajöfnuna með punktinn $(1,5)$.`, r`y-5=-(x-1)`),
          s(r`Margföldum inn í svigann og færum fastann yfir.`, r`y-5=-x+1 \;\Rightarrow\; y=-x+6`)
        ],
        tip: r`Prófaðu: $-1\cdot1+6=5$ ✓.`
      }
    ]
  };

  var q3 = {
    n: 3, tags: ['Mengi', 'Ójöfnur'],
    q: r`Gefin eru mengin $A=\{x\in\mathbb{R}\mid -3<x<2\}$ og $B=\{x\in\mathbb{R}\mid x\le 1\}$.`,
    parts: [
      {
        l: 'a', pts: '2 stig', q: r`Teiknaðu mengin $A$ og $B$ á talnalínur.`,
        ans: r`$A$: milli $-3$ (án) og $2$ (án). $B$: allt fyrir neðan $1$ (með $1$).`,
        steps: [
          s(r`$A$ eru tölurnar frá $-3$ upp í $2$. Opinn hringur við $-3$ og opinn hringur við $2$.`, r`A=]-3,2[`),
          s(r`$B$ eru allar tölur minni eða jafnar $1$. Fylltur hringur við $1$ og línan nær til vinstri.`, r`B=]-\infty,1]`)
        ],
        plot: {"type": "numline", "min": -5, "max": 4, "rows": [{"label": "A", "segs": [{"a": -3, "ac": false, "b": 2, "bc": false}]}, {"label": "B", "segs": [{"a": null, "ac": false, "b": 1, "bc": true}]}], "alt": "Mengin A og B á talnalínu"}
      },
      {
        l: 'b', pts: '2 stig', q: r`Skrifaðu upp $A\cap B$ með biltákni og teiknaðu á talnalínu.`,
        ans: r`$]-3,1]$`,
        steps: [
          s(r`Sniðmengi er það sem er bæði í $A$ **og** $B$. Þá þarf $-3<x<2$ og $x\le 1$ í einu.`, r`-3<x\le 1`),
          s(r`Við hvern enda gildir sá endinn sem er „strangari“. Endi er lokaður aðeins ef hann er lokaður í báðum mengjum.`, r`A\cap B=]-3,1]`)
        ],
        plot: {"type": "numline", "min": -5, "max": 4, "segs": [{"a": -3, "ac": false, "b": 1, "bc": true}], "alt": "-3<x≤1"}
      },
      {
        l: 'c', pts: '2 stig', q: r`Skrifaðu upp $A\cup B$ með biltákni og teiknaðu á talnalínu.`,
        ans: r`$]-\infty,2[$`,
        steps: [
          s(r`Sammengi er allt sem er í $A$ **eða** $B$ (eða báðum). Mengin skarast, svo þau mynda eitt samfellt bil.`, r`x<2`),
          s(r`Endi er lokaður ef hann er lokaður í öðru hvoru mengjanna.`, r`A\cup B=]-\infty,2[`)
        ],
        plot: {"type": "numline", "min": -5, "max": 4, "segs": [{"a": null, "ac": false, "b": 2, "bc": false}], "alt": "x<2"}
      },
      {
        l: 'd', pts: '2 stig', q: r`Skrifaðu upp $A\setminus B$ með biltákni og teiknaðu á talnalínu.`,
        ans: r`$]1,2[$`,
        steps: [
          s(r`$A\setminus B$ eru þau stök í $A$ sem eru **ekki** í $B$. Við tökum því það sem er í $A$ en ekki í $x\le 1$.`, r`1<x<2`),
          s(r`Talan $1$ er ekki með í mismenginu, því hún er í $B$ (endinn er lokaður í $B$).`, r`A\setminus B=]1,2[`)
        ],
        plot: {"type": "numline", "min": -5, "max": 4, "segs": [{"a": 1, "ac": false, "b": 2, "bc": false}], "alt": "1<x<2"}
      }
    ]
  };

  var q4 = {
    n: 4, tags: ['Algildi', 'Ójöfnur'],
    q: r`Leystu algildisjöfnuna og algildisójöfnuna.`,
    parts: [
      {
        l: 'a', pts: '3 stig', q: r`$|2x-8|=2$`,
        ans: r`$x=5$ eða $x=3$`,
        steps: [
          s(r`Algildi er fjarlægð frá núlli. $|2x-8|=2$ þýðir að $2x-8$ er $2$ **eða** $-2$.`, r`2x-8=2 \quad\text{eða}\quad 2x-8=-2`),
          s(r`Leysum báðar jöfnurnar.`, r`2x=10\Rightarrow x=5 \qquad 2x=6\Rightarrow x=3`),
          s(r`Athugum: $|2\cdot5-8|=2$ ✓ og $|2\cdot3-8|=2$ ✓.`, r`x\in\{3,\,5\}`)
        ],
        tip: r`Algildisjafna $|f(x)|=c$ með $c>0$ gefur alltaf tvær jöfnur: $f(x)=c$ og $f(x)=-c$.`
      },
      {
        l: 'b', pts: '3 stig', q: r`$|x+3|>3$`,
        ans: r`$x<-6$ eða $x>0$, þ.e. $]-\infty,-6[$ og $]0,\infty[$`,
        steps: [
          s(r`$|x+3|>3$ þýðir að $x+3$ er meira en $3$ eininga frá núlli, svo hún er stærri en $3$ **eða** minni en $-3$.`, r`x+3>3 \quad\text{eða}\quad x+3<-3`),
          s(r`Leysum báðar ójöfnurnar.`, r`x>0 \quad\text{eða}\quad x<-6`)
        ],
        tip: r`Ójafna $|f|>c$ gefur tvö bil, sitt hvorum megin við miðjuna. Þau eru ekki skeytt saman í eitt bil.`,
        plot: {"type": "numline", "min": -8, "max": 2, "segs": [{"a": null, "ac": false, "b": -6, "bc": false}, {"a": 0, "ac": false, "b": null, "bc": false}], "alt": "x < -6 eða x > 0"}
      }
    ]
  };

  var q5 = {
    n: 5, tags: ['Ójöfnur'],
    q: r`Leystu ójöfnurnar og skilaðu svari með bilatákni.`,
    parts: [
      {
        l: 'a', pts: '3 stig', q: r`$-3(x-4)>2x+7$`,
        ans: r`$x<1$, þ.e. $]-\infty,1[$`,
        steps: [
          s(r`Margföldum inn í svigann.`, r`-3x+12>2x+7`),
          s(r`Drögum $2x$ frá báðum megin og $12$ frá báðum megin.`, r`-5x>-5`),
          s(r`Deilum með $-5$. **Þegar deilt er með neikvæðri tölu snýst ójafnan við.**`, r`x<1`)
        ]
      },
      {
        l: 'b', pts: '3 stig', q: r`$5-5x\le 9$`,
        ans: r`$x\ge -\tfrac{4}{5}$, þ.e. $[-\tfrac{4}{5},\infty[$`,
        steps: [
          s(r`Drögum $5$ frá báðum megin.`, r`-5x\le 4`),
          s(r`Deilum með $-5$. **Þegar deilt er með neikvæðri tölu snýst ójafnan við.**`, r`x\ge -\tfrac{4}{5}`)
        ],
        tip: r`Prófaðu gildi, t.d. $x=\tfrac{1}{5}$: $5-5\cdot\tfrac{1}{5}=4$, sem passar við ójöfnuna.`
      }
    ]
  };

  var q6 = {
    n: 6, tags: ['Annars stigs jöfnur'],
    q: r`Leystu jöfnurnar.`,
    parts: [
      {
        l: 'a', pts: '3 stig', q: r`$x^2+10x+24=0$`,
        ans: r`$x=-4$ eða $x=-6$`,
        steps: [
          s(r`Leitum að tveimur tölum með margfeldi $24$ og summu $10$. Þær eru $4$ og $6$.`, r`(x+4)(x+6)=0`),
          s(r`Margfeldi er $0$ þegar annar þátturinn er $0$.`, r`x=-4 \quad\text{eða}\quad x=-6`)
        ]
      },
      {
        l: 'b', pts: '4 stig', q: r`$3x^2+8x+4=0$`,
        ans: r`$x=-\tfrac{2}{3}$ eða $x=-2$`,
        steps: [
          s(r`Notum lausnarformúluna $x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$ með $a=3$, $b=8$, $c=4$.`, r`x=\frac{-8\pm\sqrt{8^2-4\cdot3\cdot4}}{2\cdot3}`),
          s(r`Reiknum það sem er undir rótinni: $64-48=16$.`, r`x=\frac{-8\pm\sqrt{16}}{6}=\frac{-8\pm 4}{6}`),
          s(r`Tvær lausnir, ein með plús og ein með mínus.`, r`x=\frac{-4}{6}=-\tfrac{2}{3} \quad\text{eða}\quad x=\frac{-12}{6}=-2`)
        ],
        tip: r`Aðgreinirinn $b^2-4ac=16>0$, svo jafnan hefur tvær lausnir.`
      },
      {
        l: 'c', pts: '2 stig', q: r`$3x^2-75=0$`,
        ans: r`$x=5$ eða $x=-5$`,
        steps: [
          s(r`Leggjum $75$ við og deilum með $3$.`, r`3x^2=75 \;\Rightarrow\; x^2=25`),
          s(r`Tökum ferningsrót. **Munum báðar lausnirnar**, jákvæða og neikvæða.`, r`x=\pm 5`)
        ]
      }
    ]
  };

  var q7 = {
    n: 7, pts: '6 stig', tags: ['Rótarjöfnur', 'Annars stigs jöfnur'],
    q: r`Leystu jöfnuna $\sqrt{x+5}=x+3$ og athugaðu hvort lausnirnar passa í upphaflegu jöfnuna.`,
    parts: [
      {
        ans: r`$x=-1$ (talan $x=-4$ er **ekki** lausn)`,
        steps: [
          s(r`Hækkum báðar hliðar í annað veldi til að losna við rótina. Gættu að $(x+3)^2=x^2+6x+9$.`, r`x+5=(x+3)^2=x^2+6x+9`),
          s(r`Færum allt yfir á aðra hliðina.`, r`x^2+5x+4=0`),
          s(r`Þáttum: tölur með margfeldi $4$ og summu $5$ eru $1$ og $4$.`, r`(x+1)(x+4)=0 \;\Rightarrow\; x=-4 \;\text{ eða }\; x=-1`),
          s(r`**Prófun** er nauðsynleg því að hækkun í annað veldi getur búið til falskar lausnir. $x=-4$: vinstri hlið $\sqrt{1}=1$, hægri hlið $-4+3=-1$. Þær eru ekki jafnar.`, r`x=-4:\; 1\ne -1 \;\Rightarrow\; \text{ekki lausn}`),
          s(r`$x=-1$: vinstri hlið $\sqrt{4}=2$, hægri hlið $-1+3=2$.`, r`x=-1:\; 2=2 \;\checkmark`)
        ]
      }
    ]
  };

  var q8 = {
    n: 8, pts: '6 stig', tags: ['Annars stigs jöfnur'],
    q: r`Leystu jöfnuna $x^4-5x^2-14=0$.`,
    parts: [
      {
        ans: r`$x=\pm\sqrt{7}$`,
        steps: [
          s(r`Jafnan er „dulbúin“ annars stigs jafna í $x^2$. Köllum $u=x^2$, þá er $x^4=u^2$.`, r`u^2-5u-14=0`),
          s(r`Þáttum: tölur með margfeldi $-14$ og summu $-5$ eru $-7$ og $2$.`, r`(u-7)(u+2)=0 \;\Rightarrow\; u=7 \;\text{ eða }\; u=-2`),
          s(r`Förum aftur yfir í $x$ með því að setja $x^2=u$. Neikvætt $u$ gefur enga lausn því ferningur er aldrei neikvæður.`, r`x^2=7\Rightarrow x=\pm\sqrt{7} \qquad x^2=-2\Rightarrow \text{engin lausn}`)
        ],
        tip: r`Ef $u$ hefði orðið neikvætt væri engin rauntala sem uppfyllir $x^2=u$.`
      }
    ]
  };

  var q9 = {
    n: 9, pts: '12 stig', tags: ['Fleygbogar'],
    q: r`Teiknaðu fleygbogann $y=x^2-8x+7$ en finndu fyrst skurðpunkta við ása hnitakerfisins, jöfnu samhverfuáss og topppunkt fleygbogans.`,
    parts: [
      {
        ans: r`$y$-skurður $(0,7)$; núllstöðvar $(1,0)$ og $(7,0)$; samhverfuás $x=4$; botnpunktur $(4,-9)$`,
        steps: [
          s(r`**Skurður við $y$-ás:** $x=0$. Fastinn í jöfnunni er $y$-gildið.`, r`y=7 \;\Rightarrow\; (0,7)`),
          s(r`**Skurður við $x$-ás:** $y=0$.`, r`x^2-8x+7=0`),
          s(r`Tölur með margfeldi $7$ og summu $-8$ eru $-1$ og $-7$.`, r`(x-1)(x-7)=0 \;\Rightarrow\; x=1 \;\text{ eða }\; x=7 \;\Rightarrow\; (1,0),\;(7,0)`),
          s(r`**Samhverfuás:** $x=-\frac{b}{2a}$ með $a=1$, $b=-8$. (Líka má taka meðaltal núllstöðvanna: $\frac{1+7}{2}=4$.)`, r`x=-\frac{(-8)}{2\cdot1}=4`),
          s(r`**Topppunktur:** setjum $x=4$ í jöfnuna. Hér er $a=1>0$, svo fleygboginn opnast upp og punkturinn er **lægsti** punktur ferilsins.`, r`y=4^2-8\cdot4+7=-9 \;\Rightarrow\; (4,-9)`),
          s(r`Spegilmynd $(0,7)$ um ásinn $x=4$ er $(8,7)$. Nú höfum við nóg af punktum til að teikna.`, r`(0,7),\;(1,0),\;(4,-9),\;(7,0),\;(8,7)`)
        ],
        plot: {"type": "graph", "xmin": -2, "xmax": 10, "ymin": -11, "ymax": 9, "xstep": 1, "ystep": 2, "fns": [{"f": "1*x*x+-8*x+7"}], "points": [{"x": 1, "y": 0, "label": "(1, 0)", "dx": -6, "dy": -8, "anchor": "end"}, {"x": 7, "y": 0, "label": "(7, 0)", "dx": 7, "dy": -8}, {"x": 0, "y": 7, "label": "(0, 7)", "dx": -8, "dy": 4, "anchor": "end"}, {"x": 4, "y": -9, "label": "(4, −9)", "dx": 8, "dy": 14}], "alt": "Fleygboginn y = x²-8x+7", "vlines": [{"x": 4, "label": "x = 4"}]}
      }
    ]
  };

  var q10 = {
    n: 10, pts: '5 stig', tags: ['Fleygbogar', 'Línur'],
    q: r`Finndu skurðpunkta fleygbogans $y=x^2-x+1$ og línunnar $y=-x+5$.`,
    parts: [
      {
        ans: r`$(-2,7)$ og $(2,3)$`,
        steps: [
          s(r`Í skurðpunkti hafa ferillinn og línan sama $y$-gildi. Setjum því jöfnurnar jafnar.`, r`x^2-x+1=-x+5`),
          s(r`Færum allt yfir á vinstri hlið.`, r`x^2-4=0`),
          s(r`Tölur með margfeldi $-4$ og summu $0$ eru $2$ og $-2$.`, r`(x+2)(x-2)=0 \;\Rightarrow\; x=-2 \;\text{ eða }\; x=2`),
          s(r`Finnum $y$-gildin með því að setja inn í línuna $y=-x+5$.`, r`x=-2:\; y=7 \qquad x=2:\; y=3`)
        ],
        plot: {"type": "graph", "xmin": -4, "xmax": 4, "ymin": -2, "ymax": 9, "xstep": 1, "ystep": 1, "fns": [{"f": "x*x+-1*x+1"}, {"f": "-1*x+5"}], "points": [{"x": -2, "y": 7, "label": "(−2, 7)", "dx": -8, "dy": 16, "anchor": "end"}, {"x": 2, "y": 3, "label": "(2, 3)", "dx": -8, "dy": -8, "anchor": "end"}], "alt": "Fleygbogi og lína sem skerast í tveimur punktum"}
      }
    ]
  };

  var q11 = {
    n: 11, tags: ['Fleygbogar'],
    q: r`Fleygboginn $y=x^2+bx+c$ hefur núllstöðvarnar $x=1$ og $x=7$.`,
    parts: [
      {
        l: 'a', pts: '4 stig', q: r`Finndu stuðlana $b$ og $c$.`,
        ans: r`$b=-8$ og $c=7$`,
        steps: [
          s(r`Fleygbogi með núllstöðvar $1$ og $7$ og fremsta stuðul $1$ er margfeldi þáttanna $(x-1)$ og $(x-7)$.`, r`y=(x-1)(x-7)`),
          s(r`Margföldum út.`, r`y=x^2-8x+7`),
          s(r`Lesum stuðlana beint af jöfnunni.`, r`b=-8,\qquad c=7`)
        ]
      },
      {
        l: 'b', pts: '2 stig', q: r`Finndu topppunkt (lágmarkspunkt) fleygbogans.`,
        ans: r`$(4,-9)$`,
        steps: [
          s(r`Samhverfuásinn er miðja núllstöðvanna: $\frac{1+7}{2}=4$. (Líka $x=-\frac{b}{2a}=\frac{8}{2}=4$.)`, r`x=4`),
          s(r`Setjum $x=4$ í jöfnuna. Fleygboginn opnast upp ($a=1>0$) svo þetta er lægsti punkturinn.`, r`y=4^2-8\cdot4+7=-9 \;\Rightarrow\; (4,-9)`)
        ]
      }
    ]
  };

  var q12 = {
    n: 12, tags: ['Margliður'],
    q: r`Gefin er margliðan $P(x)=x^3-8x^2+19x-12$.`,
    parts: [
      {
        l: 'a', pts: '2 stig', q: r`Sýndu með leifareglunni að $(x-1)$ sé þáttur í $P(x)$.`,
        ans: r`$P(1)=0$, svo afgangurinn er $0$ og $(x-1)$ er þáttur`,
        steps: [
          s(r`**Leifareglan**: afgangurinn þegar $P(x)$ er deilt með $(x-k)$ er $P(k)$. Hér er $k=1$.`, r`P(1)=1^3-8\cdot1^2+19\cdot1-12`),
          s(r`Reiknum.`, r`P(1)=1-8+19-12=0`),
          s(r`Afgangur $0$ þýðir að deilingin gengur upp, svo $(x-1)$ er þáttur.`, r`(x-1)\mid P(x)`)
        ]
      },
      {
        l: 'b', pts: '4 stig', q: r`Deildu $(x-1)$ upp í $P(x)$ og þáttaðu $P(x)$ í þrjá fyrsta stigs þætti.`,
        ans: r`$P(x)=(x-1)(x-3)(x-4)$`,
        steps: [
          s(r`Stuðladeiling með $k=1$. Skrifum stuðlana $1,\,-8,\,19,\,-12$ í röð.`, r`\begin{array}{r|rrrr} 1 & 1 & -8 & 19 & -12\\ & & 1 & -7 & 12\\ \hline & 1 & -7 & 12 & 0\end{array}`),
          s(r`Neðsta línan eru stuðlar útkomunnar og síðasta talan $0$ er afgangurinn. Útkoman er annars stigs margliða.`, r`P(x)=(x-1)(x^2-7x+12)`),
          s(r`Þáttum $x^2-7x+12$: tölur með margfeldi $12$ og summu $-7$ eru $-3$ og $-4$.`, r`x^2-7x+12=(x-3)(x-4)`),
          s(r`Setjum saman.`, r`P(x)=(x-1)(x-3)(x-4)`)
        ]
      },
      {
        l: 'c', pts: '2 stig', q: r`Leystu jöfnuna $P(x)=0$.`,
        ans: r`$x=1$, $x=3$ eða $x=4$`,
        steps: [
          s(r`Notum þáttunina úr lið b. Margfeldi er $0$ þegar einhver þáttur er $0$.`, r`(x-1)(x-3)(x-4)=0`),
          s(r`Lausnirnar eru núllstöðvar hvers þáttar.`, r`x=1,\quad x=3,\quad x=4`)
        ]
      }
    ]
  };

  var q13 = {
    n: 13, tags: ['Ójöfnur', 'Formerkjagreining'],
    q: r`Leystu ójöfnurnar með formerkjagreiningu og skilaðu svari með bilatákni.`,
    parts: [
      {
        l: 'a', pts: '3 stig', q: r`$x^2-8x+15<0$`,
        ans: r`$3<x<5$, þ.e. $]3,5[$`,
        steps: [
          s(r`Þáttum: tölur með margfeldi $15$ og summu $-8$ eru $-3$ og $-5$.`, r`(x-3)(x-5)<0`),
          s(r`Núllstöðvarnar $x=3$ og $x=5$ skipta talnalínunni í þrjú bil. Fremsti stuðullinn er jákvæður, svo formerkin eru $+,\,-,\,+$ frá vinstri til hægri.`, r`+\;|\;-\;|\;+`),
          s(r`Við viljum bilið þar sem margfeldið er **neikvætt**. Endar eru opnir því ójafnan er $<$ eða $>$.`, r`]3,5[`)
        ],
        plot: {"type": "sign", "roots": ["3", "5"], "signs": ["+", "−", "+"], "sol": [false, true, false], "inc": [false, false], "alt": "Formerkjalína"}
      },
      {
        l: 'b', pts: '5 stig', q: r`$x^3-x^2-20x\le 0$`,
        ans: r`$x\le -4$ eða $0\le x\le 5$, þ.e. $]-\infty,-4]$ og $[0,5]$`,
        steps: [
          s(r`Þáttum fyrst út sameiginlegan þátt $x$.`, r`x(x^2-x-20)\le 0`),
          s(r`Þáttum svo annars stigs þáttinn: margfeldi $-20$, summa $-1$ gefur $-5$ og $4$.`, r`x(x-5)(x+4)\le 0`),
          s(r`Núllstöðvar eru $-4,\,0$ og $5$. Margliðan er $x^3+\dots$, svo hún er **jákvæð lengst til hægri** og formerkin víxlast í hverri núllstöð.`, r`-\;|\;+\;|\;-\;|\;+`),
          s(r`Við viljum bilin þar sem margliðan er **neikvæð** eða núll. Endar eru lokaðir vegna $\le$/$\ge$.`, r`]-\infty,-4]\;\cup\;[0,5]`)
        ],
        plot: {"type": "sign", "roots": ["−4", "0", "5"], "signs": ["−", "+", "−", "+"], "sol": [true, false, true, false], "inc": [true, true, true], "alt": "Formerkjalína"}
      }
    ]
  };

  var q14 = {
    n: 14, tags: ['Fleygbogar', 'Verkefnadæmi'],
    q: r`Flugeldi er skotið upp í loft. Hæð flugeldsins yfir jörðu (í metrum) eftir $t$ sekúndur er gefin með fallinu $h(t)=-5t^2+10t+40$.`,
    parts: [
      {
        l: 'a', pts: '1 stig', q: r`Í hvaða hæð er flugeldurinn þegar honum er skotið (þegar $t=0$)?`,
        ans: r`$40$ m`,
        steps: [
          s(r`Setjum $t=0$.`, r`h(0)=-5\cdot0^2+10\cdot0+40=40`)
        ]
      },
      {
        l: 'b', pts: '3 stig', q: r`Hversu hátt fer flugeldurinn og eftir hversu langan tíma nær hann hæstu stöðu?`,
        ans: r`Eftir 1 sekúndu, í $45$ m hæð`,
        steps: [
          s(r`Hæsti punktur fleygbogans er topppunkturinn. Tíminn er $t=-\frac{b}{2a}$ með $a=-5$, $b=10$.`, r`t=-\frac{10}{2\cdot(-5)}=1`),
          s(r`Setjum $t=1$ í fallið til að finna hæðina.`, r`h(1)=-5\cdot1^2+10\cdot1+40=-5+10+40=45`)
        ]
      },
      {
        l: 'c', pts: '2 stig', q: r`Hvenær lendir flugeldurinn á jörðinni?`,
        ans: r`Eftir 4 sekúndur`,
        steps: [
          s(r`Flugeldurinn er á jörðinni þegar hæðin er $0$.`, r`-5t^2+10t+40=0`),
          s(r`Deilum með $-5$.`, r`t^2-2t-8=0`),
          s(r`Tölur með margfeldi $-8$ og summu $-2$ eru $-4$ og $2$.`, r`(t-4)(t+2)=0 \;\Rightarrow\; t=4 \;\text{ eða }\; t=-2`),
          s(r`Tíminn getur ekki verið neikvæður, svo við höfnum $t=-2$.`, r`t=4`)
        ]
      }
    ]
  };

  EXAMS.push({
    id: 'aefing-4',
    title: 'Æfingapróf 4',
    group: 'annad',
    school: 'Æfingapróf í stíl lokaprófa FG',
    kind: 'Æfingapróf',
    teacher: '',
    rules: 'Prófið er 100 stig. Athugaðu hvort allar síður eru í prófinu þínu. Ekki fæst fullt fyrir rétt svar ef útreikninga eða rökstuðning vantar þar sem það á við. Skilaðu svari með einum aukastaf þar sem það á við. Leyfileg hjálpargögn eru vasareiknir og formúlublað FG. Gangi þér vel!',
    printHeader: ['Fjölbrautaskólinn í Garðabæ', 'Æfingapróf 4', 'STÆR2fj05'],
    note: 'Þetta er æfingapróf 4 af 5, samið í stíl lokaprófanna STÆR2fj05 í Fjölbrautaskólanum í Garðabæ (ekki raunverulegt lokapróf). Það inniheldur engin sönnunarverkefni og engin hornafræðiverkefni (sin, cos, tan).',
    questions: [q1, q2, q3, q4, q5, q6, q7, q8, q9, q10, q11, q12, q13, q14]
  });
})();
