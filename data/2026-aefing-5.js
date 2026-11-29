(function () {
  /* Æfingapróf 5 í stíl lokaprófanna STÆR2fj05 í FG. Búið til með forskrift (tölur og svör reiknuð), ekki raunverulegt lokapróf.
     Engin sönnunarverkefni og engin hornafræði (sin, cos, tan). */

  var q1 = {
    n: 1, tags: ['Línur'],
    q: r`Gefnir eru punktarnir $A=(-3,-2)$ og $B=(0,-11)$.`,
    parts: [
      {
        l: 'a', pts: '2 stig', q: r`Finndu fjarlægðina á milli punktanna $A$ og $B$. Skilaðu svari með einum aukastaf.`,
        ans: r`$d=3\sqrt{10}\approx 9{,}5$`,
        steps: [
          s(r`Fjarlægðarformúlan (úr Pýþagórasi):`, r`d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}`),
          s(r`Mismunur $x$-gilda: $0-(-3)=3$. Mismunur $y$-gilda: $-11-(-2)=-9$. Mínusinn hverfur í öðru veldi.`, r`d=\sqrt{3^2+(-9)^2}=\sqrt{9+81}=\sqrt{90}`),
          s(r`Reiknum og námundum í einn aukastaf. (Líka má skrifa $\sqrt{90}=3\sqrt{10}$.)`, r`d\approx 9{,}5`)
        ]
      },
      {
        l: 'b', pts: '2 stig', q: r`Finndu hallatölu línu sem liggur í gegnum punktana $A$ og $B$.`,
        ans: r`$h=-3$`,
        steps: [
          s(r`Hallatala er breyting í $y$ deilt með breytingu í $x$.`, r`h=\frac{y_2-y_1}{x_2-x_1}`),
          s(r`Setjum punktana inn í sömu röð í teljara og nefnara.`, r`h=\frac{-11-(-2)}{0-(-3)}=\frac{-9}{3}=-3`)
        ]
      },
      {
        l: 'c', pts: '2 stig', q: r`Finndu jöfnu línunnar og skilaðu henni á skurðhallaformi, þ.e. $y=hx+k$.`,
        ans: r`$y=-3x-11$`,
        steps: [
          s(r`Við þekkjum hallatöluna $h=-3$ og megum nota annan hvorn punktinn. Notum $A=(-3,-2)$ í punkthallajöfnunni.`, r`y-y_1=h(x-x_1)`),
          s(r`Setjum inn. Gættu að $x-(-3)=x+3$.`, r`y+2=-3(x+3)`),
          s(r`Margföldum inn í svigann og leggjum 2 við báðum megin.`, r`y+2=-3x-9 \;\Rightarrow\; y=-3x-11`)
        ],
        tip: r`Prófaðu með hinum punktinum: $B$: $-3\cdot0-11=-11$ ✓.`
      },
      {
        l: 'd', pts: '2 stig', q: r`Teiknaðu línuna sem liggur í gegnum punktana $A$ og $B$.`,
        ans: r`Bein lína í gegnum $A(-3,-2)$, $B(0,-11)$ og $y$-skurðinn $(0,-11)$`,
        steps: [
          s(r`Beina línu þarf aðeins tvo punkta til að teikna og við höfum þá: $A$ og $B$.`, r`A(-3,-2),\quad B(0,-11)`),
          s(r`Til að sannreyna notum við jöfnuna $y=-3x-11$: $y$-skurður er $(0,-11)$. Línan lækkar um 3 fyrir hverja einingu til hægri.`, r`y=-3x-11`)
        ],
        plot: {"type": "graph", "xmin": -5, "xmax": 2, "ymin": -13, "ymax": 0, "xstep": 1, "ystep": 1, "fns": [{"f": "-3*x+-11"}], "points": [{"x": -3, "y": -2, "label": "A(−3, −2)", "dx": 8, "dy": 4}, {"x": 0, "y": -11, "label": "B(0, −11)", "dx": 7, "dy": -8}, {"x": 0, "y": -11, "label": "(0, −11)", "dx": 8, "dy": -8}], "alt": "Línan y = -3x-11 í gegnum A og B"}
      }
    ]
  };

  var q2 = {
    n: 2, tags: ['Línur'],
    q: r`Gefin er línan $2x-2y-2=0$.`,
    parts: [
      {
        l: 'a', pts: '3 stig', q: r`Finndu hallatölu línunnar og skurðpunkta hennar við $y$-ás og $x$-ás.`,
        ans: r`$h=1$; $y$-skurður $(0,-1)$; $x$-skurður $(1,\,0)$`,
        steps: [
          s(r`Leysum jöfnuna fyrir $y$ til að fá skurðhallaformið $y=hx+k$. Færum $2x$ og $-2$ yfir.`, r`-2y=-2x+2`),
          s(r`Deilum **hverjum** lið með $-2$ (neikvæð tala, svo formerkin breytast).`, r`y=x-1`),
          s(r`Hallatalan er stuðullinn fyrir framan $x$ og $y$-skurðurinn er fastinn.`, r`h=1,\qquad (0,-1)`),
          s(r`Á $x$-ásnum er $y=0$.`, r`0=x-1 \;\Rightarrow\; x=1 \;\Rightarrow\; (1,0)`)
        ],
        tip: r`Með almennu jöfnunni $Ax+By+C=0$ er $h=-\dfrac{A}{B}=-\dfrac{2}{-2}=1$.`
      },
      {
        l: 'b', pts: '3 stig', q: r`Finndu jöfnu línu sem er **samsíða** línunni og liggur í gegnum punktinn $(-4,-3)$.`,
        ans: r`$y=x+1$`,
        steps: [
          s(r`Samsíða línur hafa sömu hallatölu, svo $h_2=h_1=1$.`, r`h_2=1`),
          s(r`Notum punkthallajöfnuna með punktinn $(-4,-3)$.`, r`y+3=x+4`),
          s(r`Margföldum inn í svigann og færum fastann yfir.`, r`y+3=x+4 \;\Rightarrow\; y=x+1`)
        ],
        tip: r`Prófaðu: $1\cdot(-4)+1=-3$ ✓.`
      }
    ]
  };

  var q3 = {
    n: 3, tags: ['Mengi'],
    q: r`Gefin eru mengin $A=\{-3,-2,-1,6,8,10\}$, $B=\{-2,-1,4,8,10\}$ og $C=\{0,1,4,5,8,10\}$ í grunnmenginu $G=\{-3,-2,-1,0,1,2,3,4,5,6,7,8,9,10\}$. Ritaðu mengin:`,
    parts: [
      {
        l: 'a', pts: '2 stig', q: r`$B\setminus A$`,
        ans: r`$\{4\}$`,
        steps: [
          s(r`$B\setminus A$ eru þau stök í $B$ sem eru **ekki** í $A$.`, r`B=\{-2,-1,4,8,10\},\quad A=\{-3,-2,-1,6,8,10\}`),
          s(r`Strikum út þau stök í $B$ sem eru líka í $A$.`, r`B\setminus A=\{4\}`)
        ]
      },
      {
        l: 'b', pts: '2 stig', q: r`$A\cup(B\cap C)$`,
        ans: r`$\{-3,-2,-1,4,6,8,10\}$`,
        steps: [
          s(r`Reiknum sviganum fyrst: sniðmengi $B$ og $C$ er það sem er í báðum.`, r`B\cap C=\{4,8,10\}`),
          s(r`Sammengi $A$ og þess er allt sem er í öðru hvoru.`, r`A\cup(B\cap C)=\{-3,-2,-1,4,6,8,10\}`)
        ]
      },
      {
        l: 'c', pts: '2 stig', q: r`$(A\cup C)'$`,
        ans: r`$\{2,3,7,9\}$`,
        steps: [
          s(r`Fyrst sammengið, síðan fyllimengið miðað við grunnmengið $G$.`, r`A\cup C=\{-3,-2,-1,0,1,4,5,6,8,10\}`),
          s(r`Fyllimengið eru öll stök í $G$ sem eru **ekki** í $A\cup C$.`, r`(A\cup C)'=\{2,3,7,9\}`)
        ]
      },
      {
        l: 'd', pts: '2 stig', q: r`$\{x\in G\mid |x|<3\}$`,
        ans: r`$\{-2,-1,0,1,2\}$`,
        steps: [
          s(r`$|x|<3$ þýðir að $x$ er í minna en $3$ eininga fjarlægð frá núlli, þ.e. $-3<x<3$. Við tökum aðeins stök úr $G$.`, r`-3<x<3`),
          s(r`Heilu tölurnar í $G$ sem uppfylla þetta:`, r`\{x\in G\mid |x|<3\}=\{-2,-1,0,1,2\}`)
        ]
      },
      {
        l: 'e', pts: '2 stig', q: r`$(B\cup C)\setminus A$`,
        ans: r`$\{0,1,4,5\}$`,
        steps: [
          s(r`Fyrst sammengi $B$ og $C$.`, r`B\cup C=\{-2,-1,0,1,4,5,8,10\}`),
          s(r`Tökum burt þau stök sem eru í $A$.`, r`(B\cup C)\setminus A=\{0,1,4,5\}`)
        ]
      }
    ]
  };

  var q4 = {
    n: 4, pts: '4 stig', tags: ['Algildi'],
    q: r`Leystu jöfnuna $|4x-6|=14$.`,
    parts: [
      {
        ans: r`$x=5$ eða $x=-2$`,
        steps: [
          s(r`Algildi er fjarlægð frá núlli. $|4x-6|=14$ þýðir að $4x-6$ er $14$ **eða** $-14$.`, r`4x-6=14 \quad\text{eða}\quad 4x-6=-14`),
          s(r`Leysum báðar jöfnurnar.`, r`4x=20\Rightarrow x=5 \qquad 4x=-8\Rightarrow x=-2`),
          s(r`Athugum: $|4\cdot5-6|=14$ ✓ og $|4\cdot(-2)-6|=14$ ✓.`, r`x\in\{-2,\,5\}`)
        ],
        tip: r`Algildisjafna $|f(x)|=c$ með $c>0$ gefur alltaf tvær jöfnur: $f(x)=c$ og $f(x)=-c$.`
      }
    ]
  };

  var q5 = {
    n: 5, tags: ['Ójöfnur'],
    q: r`Leystu ójöfnurnar og skilaðu svari með bilatákni.`,
    parts: [
      {
        l: 'a', pts: '3 stig', q: r`$3(x-4)<-4x-5$`,
        ans: r`$x<1$, þ.e. $]-\infty,1[$`,
        steps: [
          s(r`Margföldum inn í svigann.`, r`3x-12<-4x-5`),
          s(r`Drögum $-4x$ frá báðum megin og leggjum $12$ við báðum megin.`, r`7x<7`),
          s(r`Deilum með $7$ (jákvæð tala, svo merkið snýst ekki).`, r`x<1`)
        ]
      },
      {
        l: 'b', pts: '3 stig', q: r`$7-3x<0$`,
        ans: r`$x>\tfrac{7}{3}$, þ.e. $]\tfrac{7}{3},\infty[$`,
        steps: [
          s(r`Drögum $7$ frá báðum megin.`, r`-3x<-7`),
          s(r`Deilum með $-3$. **Þegar deilt er með neikvæðri tölu snýst ójafnan við.**`, r`x>\tfrac{7}{3}`)
        ],
        tip: r`Prófaðu gildi, t.d. $x=\tfrac{10}{3}$: $7-3\cdot\tfrac{10}{3}=-3$, sem passar við ójöfnuna.`
      }
    ]
  };

  var q6 = {
    n: 6, tags: ['Annars stigs jöfnur'],
    q: r`Leystu jöfnurnar.`,
    parts: [
      {
        l: 'a', pts: '3 stig', q: r`$x^2-3x-4=0$`,
        ans: r`$x=4$ eða $x=-1$`,
        steps: [
          s(r`Leitum að tveimur tölum með margfeldi $-4$ og summu $-3$. Þær eru $1$ og $-4$.`, r`(x+1)(x-4)=0`),
          s(r`Margfeldi er $0$ þegar annar þátturinn er $0$.`, r`x=-1 \quad\text{eða}\quad x=4`)
        ]
      },
      {
        l: 'b', pts: '4 stig', q: r`$2x^2+9x+4=0$`,
        ans: r`$x=-\tfrac{1}{2}$ eða $x=-4$`,
        steps: [
          s(r`Notum lausnarformúluna $x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$ með $a=2$, $b=9$, $c=4$.`, r`x=\frac{-9\pm\sqrt{9^2-4\cdot2\cdot4}}{2\cdot2}`),
          s(r`Reiknum það sem er undir rótinni: $81-32=49$.`, r`x=\frac{-9\pm\sqrt{49}}{4}=\frac{-9\pm 7}{4}`),
          s(r`Tvær lausnir, ein með plús og ein með mínus.`, r`x=\frac{-2}{4}=-\tfrac{1}{2} \quad\text{eða}\quad x=\frac{-16}{4}=-4`)
        ],
        tip: r`Aðgreinirinn $b^2-4ac=49>0$, svo jafnan hefur tvær lausnir.`
      },
      {
        l: 'c', pts: '2 stig', q: r`$6x^2-150=0$`,
        ans: r`$x=5$ eða $x=-5$`,
        steps: [
          s(r`Leggjum $150$ við og deilum með $6$.`, r`6x^2=150 \;\Rightarrow\; x^2=25`),
          s(r`Tökum ferningsrót. **Munum báðar lausnirnar**, jákvæða og neikvæða.`, r`x=\pm 5`)
        ]
      }
    ]
  };

  var q7 = {
    n: 7, pts: '6 stig', tags: ['Rótarjöfnur', 'Annars stigs jöfnur'],
    q: r`Leystu jöfnuna $\sqrt{x+11}=x+5$ og athugaðu hvort lausnirnar passa í upphaflegu jöfnuna.`,
    parts: [
      {
        ans: r`$x=-2$ (talan $x=-7$ er **ekki** lausn)`,
        steps: [
          s(r`Hækkum báðar hliðar í annað veldi til að losna við rótina. Gættu að $(x+5)^2=x^2+10x+25$.`, r`x+11=(x+5)^2=x^2+10x+25`),
          s(r`Færum allt yfir á aðra hliðina.`, r`x^2+9x+14=0`),
          s(r`Þáttum: tölur með margfeldi $14$ og summu $9$ eru $2$ og $7$.`, r`(x+2)(x+7)=0 \;\Rightarrow\; x=-7 \;\text{ eða }\; x=-2`),
          s(r`**Prófun** er nauðsynleg því að hækkun í annað veldi getur búið til falskar lausnir. $x=-7$: vinstri hlið $\sqrt{4}=2$, hægri hlið $-7+5=-2$. Þær eru ekki jafnar.`, r`x=-7:\; 2\ne -2 \;\Rightarrow\; \text{ekki lausn}`),
          s(r`$x=-2$: vinstri hlið $\sqrt{9}=3$, hægri hlið $-2+5=3$.`, r`x=-2:\; 3=3 \;\checkmark`)
        ]
      }
    ]
  };

  var q8 = {
    n: 8, pts: '6 stig', tags: ['Annars stigs jöfnur'],
    q: r`Leystu jöfnuna $x^4-41x^2+400=0$.`,
    parts: [
      {
        ans: r`$x=\pm4$ eða $x=\pm5$`,
        steps: [
          s(r`Jafnan er „dulbúin“ annars stigs jafna í $x^2$. Köllum $u=x^2$, þá er $x^4=u^2$.`, r`u^2-41u+400=0`),
          s(r`Þáttum: tölur með margfeldi $400$ og summu $-41$ eru $-16$ og $-25$.`, r`(u-16)(u-25)=0 \;\Rightarrow\; u=16 \;\text{ eða }\; u=25`),
          s(r`Förum aftur yfir í $x$ með því að setja $x^2=u$ og taka rót (báðar lausnir).`, r`x^2=16 \Rightarrow x=\pm4 \qquad x^2=25\Rightarrow x=\pm5`)
        ],
        tip: r`Fjórar lausnir: $-5,\,-4,\,4,\,5$.`
      }
    ]
  };

  var q9 = {
    n: 9, pts: '12 stig', tags: ['Fleygbogar'],
    q: r`Teiknaðu fleygbogann $y=-x^2-4x-3$ en finndu fyrst skurðpunkta við ása hnitakerfisins, jöfnu samhverfuáss og topppunkt fleygbogans.`,
    parts: [
      {
        ans: r`$y$-skurður $(0,-3)$; núllstöðvar $(-3,0)$ og $(-1,0)$; samhverfuás $x=-2$; topppunktur $(-2,1)$`,
        steps: [
          s(r`**Skurður við $y$-ás:** $x=0$. Fastinn í jöfnunni er $y$-gildið.`, r`y=-3 \;\Rightarrow\; (0,-3)`),
          s(r`**Skurður við $x$-ás:** $y=0$. Margföldum jöfnuna með $-1$ til að fá jákvæðan fremsta lið.`, r`-x^2-4x-3=0 \;\Rightarrow\; x^2+4x+3=0`),
          s(r`Tölur með margfeldi $3$ og summu $4$ eru $3$ og $1$.`, r`(x+3)(x+1)=0 \;\Rightarrow\; x=-3 \;\text{ eða }\; x=-1 \;\Rightarrow\; (-3,0),\;(-1,0)`),
          s(r`**Samhverfuás:** $x=-\frac{b}{2a}$ með $a=-1$, $b=-4$. (Líka má taka meðaltal núllstöðvanna: $\frac{-3-1}{2}=-2$.)`, r`x=-\frac{(-4)}{2\cdot(-1)}=-2`),
          s(r`**Topppunktur:** setjum $x=-2$ í jöfnuna. Hér er $a=-1<0$, svo fleygboginn opnast niður og punkturinn er **hæsti** punktur ferilsins.`, r`y=-(-2)^2-4\cdot(-2)-3=1 \;\Rightarrow\; (-2,1)`),
          s(r`Spegilmynd $(0,-3)$ um ásinn $x=-2$ er $(-4,-3)$. Nú höfum við nóg af punktum til að teikna.`, r`(-4,-3),\;(-3,0),\;(-2,1),\;(-1,0),\;(0,-3)`)
        ],
        plot: {"type": "graph", "xmin": -6, "xmax": 2, "ymin": -5, "ymax": 3, "xstep": 1, "ystep": 1, "fns": [{"f": "-1*x*x+-4*x+-3"}], "points": [{"x": -3, "y": 0, "label": "(−3, 0)", "dx": -6, "dy": -8, "anchor": "end"}, {"x": -1, "y": 0, "label": "(−1, 0)", "dx": 7, "dy": -8}, {"x": 0, "y": -3, "label": "(0, −3)", "dx": 8, "dy": 4}, {"x": -2, "y": 1, "label": "(−2, 1)", "dx": 8, "dy": -4}], "alt": "Fleygboginn y = -x²-4x-3", "vlines": [{"x": -2, "label": "x = −2"}]}
      }
    ]
  };

  var q10 = {
    n: 10, pts: '5 stig', tags: ['Fleygbogar', 'Línur'],
    q: r`Finndu skurðpunkta fleygbogans $y=x^2+5$ og línunnar $y=-2x+8$.`,
    parts: [
      {
        ans: r`$(-3,14)$ og $(1,6)$`,
        steps: [
          s(r`Í skurðpunkti hafa ferillinn og línan sama $y$-gildi. Setjum því jöfnurnar jafnar.`, r`x^2+5=-2x+8`),
          s(r`Færum allt yfir á vinstri hlið.`, r`x^2+2x-3=0`),
          s(r`Tölur með margfeldi $-3$ og summu $2$ eru $3$ og $-1$.`, r`(x+3)(x-1)=0 \;\Rightarrow\; x=-3 \;\text{ eða }\; x=1`),
          s(r`Finnum $y$-gildin með því að setja inn í línuna $y=-2x+8$.`, r`x=-3:\; y=14 \qquad x=1:\; y=6`)
        ],
        plot: {"type": "graph", "xmin": -5, "xmax": 3, "ymin": 3, "ymax": 16, "xstep": 1, "ystep": 1, "fns": [{"f": "x*x+0*x+5"}, {"f": "-2*x+8"}], "points": [{"x": -3, "y": 14, "label": "(−3, 14)", "dx": -8, "dy": 16, "anchor": "end"}, {"x": 1, "y": 6, "label": "(1, 6)", "dx": -8, "dy": -8, "anchor": "end"}], "alt": "Fleygbogi og lína sem skerast í tveimur punktum"}
      }
    ]
  };

  var q11 = {
    n: 11, tags: ['Fleygbogar'],
    q: r`Fleygboginn $y=x^2+bx+c$ hefur botnpunktinn $(-4,-9)$.`,
    parts: [
      {
        l: 'a', pts: '4 stig', q: r`Finndu stuðlana $b$ og $c$.`,
        ans: r`$b=8$ og $c=7$`,
        steps: [
          s(r`Samhverfuásinn gengur í gegnum botnpunktinn, svo $x=-4$. Notum $x=-\frac{b}{2a}$ með $a=1$.`, r`-4=-\frac{b}{2} \;\Rightarrow\; b=8`),
          s(r`Punkturinn $(-4,-9)$ er á ferlinum. Setjum $x=-4$, $y=-9$ og $b=8$ í jöfnuna.`, r`-9=(-4)^2+8\cdot(-4)+c`),
          s(r`Leysum fyrir $c$.`, r`-9=-16+c \;\Rightarrow\; c=7`)
        ],
        tip: r`Fleygboginn er $y=x^2+8x+7$.`
      },
      {
        l: 'b', pts: '2 stig', q: r`Finndu núllstöðvar fleygbogans.`,
        ans: r`$x=-7$ og $x=-1$`,
        steps: [
          s(r`Núllstöðvar eru þar sem $y=0$. Setjum $y=0$ og þáttum.`, r`x^2+8x+7=0`),
          s(r`Tölur með margfeldi $7$ og summu $8$ eru $7$ og $1$.`, r`(x+7)(x+1)=0 \;\Rightarrow\; x=-7 \;\text{ eða }\; x=-1`)
        ]
      }
    ]
  };

  var q12 = {
    n: 12, tags: ['Margliður'],
    q: r`Gefin er margliðan $P(x)=x^3+2x^2-5x-6$.`,
    parts: [
      {
        l: 'a', pts: '2 stig', q: r`Sýndu með leifareglunni að $(x-2)$ sé þáttur í $P(x)$.`,
        ans: r`$P(2)=0$, svo afgangurinn er $0$ og $(x-2)$ er þáttur`,
        steps: [
          s(r`**Leifareglan**: afgangurinn þegar $P(x)$ er deilt með $(x-k)$ er $P(k)$. Hér er $k=2$.`, r`P(2)=2^3+2\cdot2^2-5\cdot2-6`),
          s(r`Reiknum.`, r`P(2)=8+8-10-6=0`),
          s(r`Afgangur $0$ þýðir að deilingin gengur upp, svo $(x-2)$ er þáttur.`, r`(x-2)\mid P(x)`)
        ]
      },
      {
        l: 'b', pts: '4 stig', q: r`Deildu $(x-2)$ upp í $P(x)$ og þáttaðu $P(x)$ í þrjá fyrsta stigs þætti.`,
        ans: r`$P(x)=(x+3)(x+1)(x-2)$`,
        steps: [
          s(r`Stuðladeiling með $k=2$. Skrifum stuðlana $1,\,2,\,-5,\,-6$ í röð.`, r`\begin{array}{r|rrrr} 2 & 1 & 2 & -5 & -6\\ & & 2 & 8 & 6\\ \hline & 1 & 4 & 3 & 0\end{array}`),
          s(r`Neðsta línan eru stuðlar útkomunnar og síðasta talan $0$ er afgangurinn. Útkoman er annars stigs margliða.`, r`P(x)=(x-2)(x^2+4x+3)`),
          s(r`Þáttum $x^2+4x+3$: tölur með margfeldi $3$ og summu $4$ eru $3$ og $1$.`, r`x^2+4x+3=(x+3)(x+1)`),
          s(r`Setjum saman.`, r`P(x)=(x+3)(x+1)(x-2)`)
        ]
      },
      {
        l: 'c', pts: '2 stig', q: r`Leystu jöfnuna $P(x)=0$.`,
        ans: r`$x=-3$, $x=-1$ eða $x=2$`,
        steps: [
          s(r`Notum þáttunina úr lið b. Margfeldi er $0$ þegar einhver þáttur er $0$.`, r`(x+3)(x+1)(x-2)=0`),
          s(r`Lausnirnar eru núllstöðvar hvers þáttar.`, r`x=-3,\quad x=-1,\quad x=2`)
        ]
      }
    ]
  };

  var q13 = {
    n: 13, tags: ['Ójöfnur', 'Formerkjagreining'],
    q: r`Leystu ójöfnurnar með formerkjagreiningu og skilaðu svari með bilatákni.`,
    parts: [
      {
        l: 'a', pts: '3 stig', q: r`$x^2+x-6<0$`,
        ans: r`$-3<x<2$, þ.e. $]-3,2[$`,
        steps: [
          s(r`Þáttum: tölur með margfeldi $-6$ og summu $1$ eru $3$ og $-2$.`, r`(x+3)(x-2)<0`),
          s(r`Núllstöðvarnar $x=-3$ og $x=2$ skipta talnalínunni í þrjú bil. Fremsti stuðullinn er jákvæður, svo formerkin eru $+,\,-,\,+$ frá vinstri til hægri.`, r`+\;|\;-\;|\;+`),
          s(r`Við viljum bilið þar sem margfeldið er **neikvætt**. Endar eru opnir því ójafnan er $<$ eða $>$.`, r`]-3,2[`)
        ],
        tip: r`Prófun: $x=0$ gefur $-6$, sem er neikvæð tala, svo formerkið í bilinu sem inniheldur $0$ er mínus.`,
        plot: {"type": "sign", "roots": ["−3", "2"], "signs": ["+", "−", "+"], "sol": [false, true, false], "inc": [false, false], "alt": "Formerkjalína"}
      },
      {
        l: 'b', pts: '5 stig', q: r`$x^3-x^2-2x\le 0$`,
        ans: r`$x\le -1$ eða $0\le x\le 2$, þ.e. $]-\infty,-1]$ og $[0,2]$`,
        steps: [
          s(r`Þáttum fyrst út sameiginlegan þátt $x$.`, r`x(x^2-x-2)\le 0`),
          s(r`Þáttum svo annars stigs þáttinn: margfeldi $-2$, summa $-1$ gefur $-2$ og $1$.`, r`x(x-2)(x+1)\le 0`),
          s(r`Núllstöðvar eru $-1,\,0$ og $2$. Margliðan er $x^3+\dots$, svo hún er **jákvæð lengst til hægri** og formerkin víxlast í hverri núllstöð.`, r`-\;|\;+\;|\;-\;|\;+`),
          s(r`Við viljum bilin þar sem margliðan er **neikvæð** eða núll. Endar eru lokaðir vegna $\le$/$\ge$.`, r`]-\infty,-1]\;\cup\;[0,2]`)
        ],
        plot: {"type": "sign", "roots": ["−1", "0", "2"], "signs": ["−", "+", "−", "+"], "sol": [true, false, true, false], "inc": [true, true, true], "alt": "Formerkjalína"}
      }
    ]
  };

  var q14 = {
    n: 14, tags: ['Fleygbogar', 'Verkefnadæmi'],
    q: r`Steini er kastað upp í loft. Hæð steinsins yfir jörðu (í metrum) eftir $t$ sekúndur er gefin með fallinu $h(t)=-5t^2+30t+80$.`,
    parts: [
      {
        l: 'a', pts: '1 stig', q: r`Í hvaða hæð er steinninn þegar honum er kastað (þegar $t=0$)?`,
        ans: r`$80$ m`,
        steps: [
          s(r`Setjum $t=0$.`, r`h(0)=-5\cdot0^2+30\cdot0+80=80`)
        ]
      },
      {
        l: 'b', pts: '3 stig', q: r`Hversu hátt fer steinninn og eftir hversu langan tíma nær hann hæstu stöðu?`,
        ans: r`Eftir 3 sekúndur, í $125$ m hæð`,
        steps: [
          s(r`Hæsti punktur fleygbogans er topppunkturinn. Tíminn er $t=-\frac{b}{2a}$ með $a=-5$, $b=30$.`, r`t=-\frac{30}{2\cdot(-5)}=3`),
          s(r`Setjum $t=3$ í fallið til að finna hæðina.`, r`h(3)=-5\cdot3^2+30\cdot3+80=-45+90+80=125`)
        ]
      },
      {
        l: 'c', pts: '2 stig', q: r`Hvenær lendir steinninn á jörðinni?`,
        ans: r`Eftir 8 sekúndur`,
        steps: [
          s(r`Steinninn er á jörðinni þegar hæðin er $0$.`, r`-5t^2+30t+80=0`),
          s(r`Deilum með $-5$.`, r`t^2-6t-16=0`),
          s(r`Tölur með margfeldi $-16$ og summu $-6$ eru $-8$ og $2$.`, r`(t-8)(t+2)=0 \;\Rightarrow\; t=8 \;\text{ eða }\; t=-2`),
          s(r`Tíminn getur ekki verið neikvæður, svo við höfnum $t=-2$.`, r`t=8`)
        ]
      }
    ]
  };

  EXAMS.push({
    id: 'aefing-5',
    title: 'Æfingapróf 5',
    group: 'annad',
    school: 'Æfingapróf í stíl lokaprófa FG',
    kind: 'Æfingapróf',
    teacher: '',
    rules: 'Prófið er 100 stig. Athugaðu hvort allar síður eru í prófinu þínu. Ekki fæst fullt fyrir rétt svar ef útreikninga eða rökstuðning vantar þar sem það á við. Skilaðu svari með einum aukastaf þar sem það á við. Leyfileg hjálpargögn eru vasareiknir og formúlublað FG. Gangi þér vel!',
    printHeader: ['Fjölbrautaskólinn í Garðabæ', 'Æfingapróf 5', 'STÆR2fj05'],
    note: 'Þetta er æfingapróf 5 af 5, samið í stíl lokaprófanna STÆR2fj05 í Fjölbrautaskólanum í Garðabæ (ekki raunverulegt lokapróf). Það inniheldur engin sönnunarverkefni og engin hornafræðiverkefni (sin, cos, tan).',
    questions: [q1, q2, q3, q4, q5, q6, q7, q8, q9, q10, q11, q12, q13, q14]
  });
})();
