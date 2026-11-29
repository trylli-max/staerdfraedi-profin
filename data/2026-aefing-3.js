(function () {
  /* Æfingapróf 3 í stíl lokaprófanna STÆR2fj05 í FG. Búið til með forskrift (tölur og svör reiknuð), ekki raunverulegt lokapróf.
     Engin sönnunarverkefni og engin hornafræði (sin, cos, tan). */

  var q1 = {
    n: 1, tags: ['Línur'],
    q: r`Gefnir eru punktarnir $A=(-1,-7)$ og $B=(-4,2)$.`,
    parts: [
      {
        l: 'a', pts: '2 stig', q: r`Finndu fjarlægðina á milli punktanna $A$ og $B$. Skilaðu svari með einum aukastaf.`,
        ans: r`$d=3\sqrt{10}\approx 9{,}5$`,
        steps: [
          s(r`Fjarlægðarformúlan (úr Pýþagórasi):`, r`d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}`),
          s(r`Mismunur $x$-gilda: $-4-(-1)=-3$. Mismunur $y$-gilda: $2-(-7)=9$. Mínusinn hverfur í öðru veldi.`, r`d=\sqrt{(-3)^2+9^2}=\sqrt{9+81}=\sqrt{90}`),
          s(r`Reiknum og námundum í einn aukastaf. (Líka má skrifa $\sqrt{90}=3\sqrt{10}$.)`, r`d\approx 9{,}5`)
        ]
      },
      {
        l: 'b', pts: '2 stig', q: r`Finndu hallatölu línu sem liggur í gegnum punktana $A$ og $B$.`,
        ans: r`$h=-3$`,
        steps: [
          s(r`Hallatala er breyting í $y$ deilt með breytingu í $x$.`, r`h=\frac{y_2-y_1}{x_2-x_1}`),
          s(r`Setjum punktana inn í sömu röð í teljara og nefnara.`, r`h=\frac{2-(-7)}{-4-(-1)}=\frac{9}{-3}=-3`)
        ]
      },
      {
        l: 'c', pts: '2 stig', q: r`Finndu jöfnu línunnar og skilaðu henni á skurðhallaformi, þ.e. $y=hx+k$.`,
        ans: r`$y=-3x-10$`,
        steps: [
          s(r`Við þekkjum hallatöluna $h=-3$ og megum nota annan hvorn punktinn. Notum $A=(-1,-7)$ í punkthallajöfnunni.`, r`y-y_1=h(x-x_1)`),
          s(r`Setjum inn. Gættu að $x-(-1)=x+1$.`, r`y+7=-3(x+1)`),
          s(r`Margföldum inn í svigann og leggjum 7 við báðum megin.`, r`y+7=-3x-3 \;\Rightarrow\; y=-3x-10`)
        ],
        tip: r`Prófaðu með hinum punktinum: $B$: $-3\cdot(-4)-10=2$ ✓.`
      },
      {
        l: 'd', pts: '2 stig', q: r`Teiknaðu línuna sem liggur í gegnum punktana $A$ og $B$.`,
        ans: r`Bein lína í gegnum $A(-1,-7)$, $B(-4,2)$ og $y$-skurðinn $(0,-10)$`,
        steps: [
          s(r`Beina línu þarf aðeins tvo punkta til að teikna og við höfum þá: $A$ og $B$.`, r`A(-1,-7),\quad B(-4,2)`),
          s(r`Til að sannreyna notum við jöfnuna $y=-3x-10$: $y$-skurður er $(0,-10)$. Línan lækkar um 3 fyrir hverja einingu til hægri.`, r`y=-3x-10`)
        ],
        plot: {"type": "graph", "xmin": -6, "xmax": 2, "ymin": -12, "ymax": 4, "xstep": 1, "ystep": 1, "fns": [{"f": "-3*x+-10"}], "points": [{"x": -1, "y": -7, "label": "A(−1, −7)", "dx": 8, "dy": 4}, {"x": -4, "y": 2, "label": "B(−4, 2)", "dx": 7, "dy": -8}, {"x": 0, "y": -10, "label": "(0, −10)", "dx": 8, "dy": -8}], "alt": "Línan y = -3x-10 í gegnum A og B"}
      }
    ]
  };

  var q2 = {
    n: 2, tags: ['Línur'],
    q: r`Gefin er línan $-9x-3y-15=0$.`,
    parts: [
      {
        l: 'a', pts: '3 stig', q: r`Finndu hallatölu línunnar og skurðpunkta hennar við $y$-ás og $x$-ás.`,
        ans: r`$h=-3$; $y$-skurður $(0,-5)$; $x$-skurður $(-\tfrac{5}{3},\,0)$`,
        steps: [
          s(r`Leysum jöfnuna fyrir $y$ til að fá skurðhallaformið $y=hx+k$. Færum $-9x$ og $-15$ yfir.`, r`-3y=9x+15`),
          s(r`Deilum **hverjum** lið með $-3$ (neikvæð tala, svo formerkin breytast).`, r`y=-3x-5`),
          s(r`Hallatalan er stuðullinn fyrir framan $x$ og $y$-skurðurinn er fastinn.`, r`h=-3,\qquad (0,-5)`),
          s(r`Á $x$-ásnum er $y=0$.`, r`0=-3x-5 \;\Rightarrow\; x=-\tfrac{5}{3} \;\Rightarrow\; (-\tfrac{5}{3},0)`)
        ],
        tip: r`Með almennu jöfnunni $Ax+By+C=0$ er $h=-\dfrac{A}{B}=-\dfrac{-9}{-3}=-3$.`
      },
      {
        l: 'b', pts: '3 stig', q: r`Finndu jöfnu línu sem er **samsíða** línunni og liggur í gegnum punktinn $(-5,-5)$.`,
        ans: r`$y=-3x-20$`,
        steps: [
          s(r`Samsíða línur hafa sömu hallatölu, svo $h_2=h_1=-3$.`, r`h_2=-3`),
          s(r`Notum punkthallajöfnuna með punktinn $(-5,-5)$.`, r`y+5=-3(x+5)`),
          s(r`Margföldum inn í svigann og færum fastann yfir.`, r`y+5=-3x-15 \;\Rightarrow\; y=-3x-20`)
        ],
        tip: r`Prófaðu: $-3\cdot(-5)-20=-5$ ✓.`
      }
    ]
  };

  var q3 = {
    n: 3, tags: ['Mengi'],
    q: r`Gefin eru mengin $A=\{-3,3,4,6,7,8\}$, $B=\{-3,-2,0,4,7\}$ og $C=\{-1,0,1,5,6,9\}$ í grunnmenginu $G=\{-3,-2,-1,0,1,2,3,4,5,6,7,8,9\}$. Ritaðu mengin:`,
    parts: [
      {
        l: 'a', pts: '2 stig', q: r`$B\setminus A$`,
        ans: r`$\{-2,0\}$`,
        steps: [
          s(r`$B\setminus A$ eru þau stök í $B$ sem eru **ekki** í $A$.`, r`B=\{-3,-2,0,4,7\},\quad A=\{-3,3,4,6,7,8\}`),
          s(r`Strikum út þau stök í $B$ sem eru líka í $A$.`, r`B\setminus A=\{-2,0\}`)
        ]
      },
      {
        l: 'b', pts: '2 stig', q: r`$A\cup(B\cap C)$`,
        ans: r`$\{-3,0,3,4,6,7,8\}$`,
        steps: [
          s(r`Reiknum sviganum fyrst: sniðmengi $B$ og $C$ er það sem er í báðum.`, r`B\cap C=\{0\}`),
          s(r`Sammengi $A$ og þess er allt sem er í öðru hvoru.`, r`A\cup(B\cap C)=\{-3,0,3,4,6,7,8\}`)
        ]
      },
      {
        l: 'c', pts: '2 stig', q: r`$(A\cup C)'$`,
        ans: r`$\{-2,2\}$`,
        steps: [
          s(r`Fyrst sammengið, síðan fyllimengið miðað við grunnmengið $G$.`, r`A\cup C=\{-3,-1,0,1,3,4,5,6,7,8,9\}`),
          s(r`Fyllimengið eru öll stök í $G$ sem eru **ekki** í $A\cup C$.`, r`(A\cup C)'=\{-2,2\}`)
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
        ans: r`$\{-2,-1,0,1,5,9\}$`,
        steps: [
          s(r`Fyrst sammengi $B$ og $C$.`, r`B\cup C=\{-3,-2,-1,0,1,4,5,6,7,9\}`),
          s(r`Tökum burt þau stök sem eru í $A$.`, r`(B\cup C)\setminus A=\{-2,-1,0,1,5,9\}`)
        ]
      }
    ]
  };

  var q4 = {
    n: 4, pts: '4 stig', tags: ['Algildi'],
    q: r`Leystu jöfnuna $|4x+8|=12$.`,
    parts: [
      {
        ans: r`$x=1$ eða $x=-5$`,
        steps: [
          s(r`Algildi er fjarlægð frá núlli. $|4x+8|=12$ þýðir að $4x+8$ er $12$ **eða** $-12$.`, r`4x+8=12 \quad\text{eða}\quad 4x+8=-12`),
          s(r`Leysum báðar jöfnurnar.`, r`4x=4\Rightarrow x=1 \qquad 4x=-20\Rightarrow x=-5`),
          s(r`Athugum: $|4\cdot1+8|=12$ ✓ og $|4\cdot(-5)+8|=12$ ✓.`, r`x\in\{-5,\,1\}`)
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
        l: 'a', pts: '3 stig', q: r`$2(x-4)<-4x-6$`,
        ans: r`$x<\tfrac{1}{3}$, þ.e. $]-\infty,\tfrac{1}{3}[$`,
        steps: [
          s(r`Margföldum inn í svigann.`, r`2x-8<-4x-6`),
          s(r`Drögum $-4x$ frá báðum megin og leggjum $8$ við báðum megin.`, r`6x<2`),
          s(r`Deilum með $6$ (jákvæð tala, svo merkið snýst ekki).`, r`x<\tfrac{1}{3}`)
        ]
      },
      {
        l: 'b', pts: '3 stig', q: r`$8-5x<1$`,
        ans: r`$x>\tfrac{7}{5}$, þ.e. $]\tfrac{7}{5},\infty[$`,
        steps: [
          s(r`Drögum $8$ frá báðum megin.`, r`-5x<-7`),
          s(r`Deilum með $-5$. **Þegar deilt er með neikvæðri tölu snýst ójafnan við.**`, r`x>\tfrac{7}{5}`)
        ],
        tip: r`Prófaðu gildi, t.d. $x=\tfrac{12}{5}$: $8-5\cdot\tfrac{12}{5}=-4$, sem passar við ójöfnuna.`
      }
    ]
  };

  var q6 = {
    n: 6, tags: ['Annars stigs jöfnur'],
    q: r`Leystu jöfnurnar.`,
    parts: [
      {
        l: 'a', pts: '3 stig', q: r`$x^2+5x-14=0$`,
        ans: r`$x=2$ eða $x=-7$`,
        steps: [
          s(r`Leitum að tveimur tölum með margfeldi $-14$ og summu $5$. Þær eru $-2$ og $7$.`, r`(x-2)(x+7)=0`),
          s(r`Margfeldi er $0$ þegar annar þátturinn er $0$.`, r`x=2 \quad\text{eða}\quad x=-7`)
        ]
      },
      {
        l: 'b', pts: '4 stig', q: r`$3x^2+4x-15=0$`,
        ans: r`$x=\tfrac{5}{3}$ eða $x=-3$`,
        steps: [
          s(r`Notum lausnarformúluna $x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$ með $a=3$, $b=4$, $c=-15$.`, r`x=\frac{-4\pm\sqrt{4^2-4\cdot3\cdot(-15)}}{2\cdot3}`),
          s(r`Reiknum það sem er undir rótinni: $16+180=196$.`, r`x=\frac{-4\pm\sqrt{196}}{6}=\frac{-4\pm 14}{6}`),
          s(r`Tvær lausnir, ein með plús og ein með mínus.`, r`x=\frac{10}{6}=\tfrac{5}{3} \quad\text{eða}\quad x=\frac{-18}{6}=-3`)
        ],
        tip: r`Aðgreinirinn $b^2-4ac=196>0$, svo jafnan hefur tvær lausnir.`
      },
      {
        l: 'c', pts: '2 stig', q: r`$6x^2-294=0$`,
        ans: r`$x=7$ eða $x=-7$`,
        steps: [
          s(r`Leggjum $294$ við og deilum með $6$.`, r`6x^2=294 \;\Rightarrow\; x^2=49`),
          s(r`Tökum ferningsrót. **Munum báðar lausnirnar**, jákvæða og neikvæða.`, r`x=\pm 7`)
        ]
      }
    ]
  };

  var q7 = {
    n: 7, pts: '6 stig', tags: ['Rótarjöfnur', 'Annars stigs jöfnur'],
    q: r`Leystu jöfnuna $\sqrt{x}=x-6$ og athugaðu hvort lausnirnar passa í upphaflegu jöfnuna.`,
    parts: [
      {
        ans: r`$x=9$ (talan $x=4$ er **ekki** lausn)`,
        steps: [
          s(r`Hækkum báðar hliðar í annað veldi til að losna við rótina. Gættu að $(x-6)^2=x^2-12x+36$.`, r`x=(x-6)^2=x^2-12x+36`),
          s(r`Færum allt yfir á aðra hliðina.`, r`x^2-13x+36=0`),
          s(r`Þáttum: tölur með margfeldi $36$ og summu $-13$ eru $-9$ og $-4$.`, r`(x-9)(x-4)=0 \;\Rightarrow\; x=4 \;\text{ eða }\; x=9`),
          s(r`**Prófun** er nauðsynleg því að hækkun í annað veldi getur búið til falskar lausnir. $x=4$: vinstri hlið $\sqrt{4}=2$, hægri hlið $4-6=-2$. Þær eru ekki jafnar.`, r`x=4:\; 2\ne -2 \;\Rightarrow\; \text{ekki lausn}`),
          s(r`$x=9$: vinstri hlið $\sqrt{9}=3$, hægri hlið $9-6=3$.`, r`x=9:\; 3=3 \;\checkmark`)
        ]
      }
    ]
  };

  var q8 = {
    n: 8, pts: '6 stig', tags: ['Annars stigs jöfnur'],
    q: r`Leystu jöfnuna $x^4+3x^2-18=0$.`,
    parts: [
      {
        ans: r`$x=\pm\sqrt{3}$`,
        steps: [
          s(r`Jafnan er „dulbúin“ annars stigs jafna í $x^2$. Köllum $u=x^2$, þá er $x^4=u^2$.`, r`u^2+3u-18=0`),
          s(r`Þáttum: tölur með margfeldi $-18$ og summu $3$ eru $-3$ og $6$.`, r`(u-3)(u+6)=0 \;\Rightarrow\; u=3 \;\text{ eða }\; u=-6`),
          s(r`Förum aftur yfir í $x$ með því að setja $x^2=u$. Neikvætt $u$ gefur enga lausn því ferningur er aldrei neikvæður.`, r`x^2=3\Rightarrow x=\pm\sqrt{3} \qquad x^2=-6\Rightarrow \text{engin lausn}`)
        ],
        tip: r`Ef $u$ hefði orðið neikvætt væri engin rauntala sem uppfyllir $x^2=u$.`
      }
    ]
  };

  var q9 = {
    n: 9, pts: '12 stig', tags: ['Fleygbogar'],
    q: r`Teiknaðu fleygbogann $y=-x^2+10x-24$ en finndu fyrst skurðpunkta við ása hnitakerfisins, jöfnu samhverfuáss og topppunkt fleygbogans.`,
    parts: [
      {
        ans: r`$y$-skurður $(0,-24)$; núllstöðvar $(4,0)$ og $(6,0)$; samhverfuás $x=5$; topppunktur $(5,1)$`,
        steps: [
          s(r`**Skurður við $y$-ás:** $x=0$. Fastinn í jöfnunni er $y$-gildið.`, r`y=-24 \;\Rightarrow\; (0,-24)`),
          s(r`**Skurður við $x$-ás:** $y=0$. Margföldum jöfnuna með $-1$ til að fá jákvæðan fremsta lið.`, r`-x^2+10x-24=0 \;\Rightarrow\; x^2-10x+24=0`),
          s(r`Tölur með margfeldi $24$ og summu $-10$ eru $-4$ og $-6$.`, r`(x-4)(x-6)=0 \;\Rightarrow\; x=4 \;\text{ eða }\; x=6 \;\Rightarrow\; (4,0),\;(6,0)`),
          s(r`**Samhverfuás:** $x=-\frac{b}{2a}$ með $a=-1$, $b=10$. (Líka má taka meðaltal núllstöðvanna: $\frac{4+6}{2}=5$.)`, r`x=-\frac{10}{2\cdot(-1)}=5`),
          s(r`**Topppunktur:** setjum $x=5$ í jöfnuna. Hér er $a=-1<0$, svo fleygboginn opnast niður og punkturinn er **hæsti** punktur ferilsins.`, r`y=-5^2+10\cdot5-24=1 \;\Rightarrow\; (5,1)`),
          s(r`Spegilmynd $(0,-24)$ um ásinn $x=5$ er $(10,-24)$. Nú höfum við nóg af punktum til að teikna.`, r`(0,-24),\;(4,0),\;(5,1),\;(6,0),\;(10,-24)`)
        ],
        plot: {"type": "graph", "xmin": -2, "xmax": 12, "ymin": -26, "ymax": 3, "xstep": 1, "ystep": 2, "fns": [{"f": "-1*x*x+10*x+-24"}], "points": [{"x": 4, "y": 0, "label": "(4, 0)", "dx": -6, "dy": -8, "anchor": "end"}, {"x": 6, "y": 0, "label": "(6, 0)", "dx": 7, "dy": -8}, {"x": 0, "y": -24, "label": "(0, −24)", "dx": -8, "dy": 4, "anchor": "end"}, {"x": 5, "y": 1, "label": "(5, 1)", "dx": 8, "dy": -4}], "alt": "Fleygboginn y = -x²+10x-24", "vlines": [{"x": 5, "label": "x = 5"}]}
      }
    ]
  };

  var q10 = {
    n: 10, pts: '5 stig', tags: ['Fleygbogar', 'Línur'],
    q: r`Finndu skurðpunkta fleygbogans $y=x^2-5x+2$ og línunnar $y=-x+7$.`,
    parts: [
      {
        ans: r`$(-1,8)$ og $(5,2)$`,
        steps: [
          s(r`Í skurðpunkti hafa ferillinn og línan sama $y$-gildi. Setjum því jöfnurnar jafnar.`, r`x^2-5x+2=-x+7`),
          s(r`Færum allt yfir á vinstri hlið.`, r`x^2-4x-5=0`),
          s(r`Tölur með margfeldi $-5$ og summu $-4$ eru $1$ og $-5$.`, r`(x+1)(x-5)=0 \;\Rightarrow\; x=-1 \;\text{ eða }\; x=5`),
          s(r`Finnum $y$-gildin með því að setja inn í línuna $y=-x+7$.`, r`x=-1:\; y=8 \qquad x=5:\; y=2`)
        ],
        plot: {"type": "graph", "xmin": -3, "xmax": 7, "ymin": -7, "ymax": 10, "xstep": 1, "ystep": 2, "fns": [{"f": "x*x+-5*x+2"}, {"f": "-1*x+7"}], "points": [{"x": -1, "y": 8, "label": "(−1, 8)", "dx": -8, "dy": 16, "anchor": "end"}, {"x": 5, "y": 2, "label": "(5, 2)", "dx": -8, "dy": -8, "anchor": "end"}], "alt": "Fleygbogi og lína sem skerast í tveimur punktum"}
      }
    ]
  };

  var q11 = {
    n: 11, tags: ['Fleygbogar'],
    q: r`Fleygboginn $y=x^2+bx+c$ hefur botnpunktinn $(4,-25)$.`,
    parts: [
      {
        l: 'a', pts: '4 stig', q: r`Finndu stuðlana $b$ og $c$.`,
        ans: r`$b=-8$ og $c=-9$`,
        steps: [
          s(r`Samhverfuásinn gengur í gegnum botnpunktinn, svo $x=4$. Notum $x=-\frac{b}{2a}$ með $a=1$.`, r`4=-\frac{b}{2} \;\Rightarrow\; b=-8`),
          s(r`Punkturinn $(4,-25)$ er á ferlinum. Setjum $x=4$, $y=-25$ og $b=-8$ í jöfnuna.`, r`-25=4^2-8\cdot4+c`),
          s(r`Leysum fyrir $c$.`, r`-25=-16+c \;\Rightarrow\; c=-9`)
        ],
        tip: r`Fleygboginn er $y=x^2-8x-9$.`
      },
      {
        l: 'b', pts: '2 stig', q: r`Finndu núllstöðvar fleygbogans.`,
        ans: r`$x=-1$ og $x=9$`,
        steps: [
          s(r`Núllstöðvar eru þar sem $y=0$. Setjum $y=0$ og þáttum.`, r`x^2-8x-9=0`),
          s(r`Tölur með margfeldi $-9$ og summu $-8$ eru $1$ og $-9$.`, r`(x+1)(x-9)=0 \;\Rightarrow\; x=-1 \;\text{ eða }\; x=9`)
        ]
      }
    ]
  };

  var q12 = {
    n: 12, tags: ['Margliður'],
    q: r`Gefin er margliðan $P(x)=x^3+3x^2-x-3$.`,
    parts: [
      {
        l: 'a', pts: '2 stig', q: r`Sýndu með leifareglunni að $(x-1)$ sé þáttur í $P(x)$.`,
        ans: r`$P(1)=0$, svo afgangurinn er $0$ og $(x-1)$ er þáttur`,
        steps: [
          s(r`**Leifareglan**: afgangurinn þegar $P(x)$ er deilt með $(x-k)$ er $P(k)$. Hér er $k=1$.`, r`P(1)=1^3+3\cdot1^2-\cdot1-3`),
          s(r`Reiknum.`, r`P(1)=1+3-1-3=0`),
          s(r`Afgangur $0$ þýðir að deilingin gengur upp, svo $(x-1)$ er þáttur.`, r`(x-1)\mid P(x)`)
        ]
      },
      {
        l: 'b', pts: '4 stig', q: r`Deildu $(x-1)$ upp í $P(x)$ og þáttaðu $P(x)$ í þrjá fyrsta stigs þætti.`,
        ans: r`$P(x)=(x+3)(x+1)(x-1)$`,
        steps: [
          s(r`Stuðladeiling með $k=1$. Skrifum stuðlana $1,\,3,\,-1,\,-3$ í röð.`, r`\begin{array}{r|rrrr} 1 & 1 & 3 & -1 & -3\\ & & 1 & 4 & 3\\ \hline & 1 & 4 & 3 & 0\end{array}`),
          s(r`Neðsta línan eru stuðlar útkomunnar og síðasta talan $0$ er afgangurinn. Útkoman er annars stigs margliða.`, r`P(x)=(x-1)(x^2+4x+3)`),
          s(r`Þáttum $x^2+4x+3$: tölur með margfeldi $3$ og summu $4$ eru $3$ og $1$.`, r`x^2+4x+3=(x+3)(x+1)`),
          s(r`Setjum saman.`, r`P(x)=(x+3)(x+1)(x-1)`)
        ]
      },
      {
        l: 'c', pts: '2 stig', q: r`Leystu jöfnuna $P(x)=0$.`,
        ans: r`$x=-3$, $x=-1$ eða $x=1$`,
        steps: [
          s(r`Notum þáttunina úr lið b. Margfeldi er $0$ þegar einhver þáttur er $0$.`, r`(x+3)(x+1)(x-1)=0`),
          s(r`Lausnirnar eru núllstöðvar hvers þáttar.`, r`x=-3,\quad x=-1,\quad x=1`)
        ]
      }
    ]
  };

  var q13 = {
    n: 13, tags: ['Ójöfnur', 'Formerkjagreining'],
    q: r`Leystu ójöfnurnar með formerkjagreiningu og skilaðu svari með bilatákni.`,
    parts: [
      {
        l: 'a', pts: '3 stig', q: r`$x^2-3x-18>0$`,
        ans: r`$x<-3$ eða $x>6$, þ.e. $]-\infty,-3[$ og $]6,\infty[$`,
        steps: [
          s(r`Þáttum: tölur með margfeldi $-18$ og summu $-3$ eru $3$ og $-6$.`, r`(x+3)(x-6)>0`),
          s(r`Núllstöðvarnar $x=-3$ og $x=6$ skipta talnalínunni í þrjú bil. Fremsti stuðullinn er jákvæður, svo formerkin eru $+,\,-,\,+$ frá vinstri til hægri.`, r`+\;|\;-\;|\;+`),
          s(r`Við viljum bilið þar sem margfeldið er **jákvætt**. Endar eru opnir því ójafnan er $<$ eða $>$.`, r`]-\infty,-3[\;\cup\;]6,\infty[`)
        ],
        tip: r`Prófun: $x=0$ gefur $-18$, sem er neikvæð tala, svo formerkið í bilinu sem inniheldur $0$ er mínus.`,
        plot: {"type": "sign", "roots": ["−3", "6"], "signs": ["+", "−", "+"], "sol": [true, false, true], "inc": [false, false], "alt": "Formerkjalína"}
      },
      {
        l: 'b', pts: '5 stig', q: r`$x^3-3x^2-4x\ge 0$`,
        ans: r`$-1\le x\le 0$ eða $x\ge 4$, þ.e. $[-1,0]$ og $[4,\infty[$`,
        steps: [
          s(r`Þáttum fyrst út sameiginlegan þátt $x$.`, r`x(x^2-3x-4)\ge 0`),
          s(r`Þáttum svo annars stigs þáttinn: margfeldi $-4$, summa $-3$ gefur $-4$ og $1$.`, r`x(x-4)(x+1)\ge 0`),
          s(r`Núllstöðvar eru $-1,\,0$ og $4$. Margliðan er $x^3+\dots$, svo hún er **jákvæð lengst til hægri** og formerkin víxlast í hverri núllstöð.`, r`-\;|\;+\;|\;-\;|\;+`),
          s(r`Við viljum bilin þar sem margliðan er **jákvæð** eða núll. Endar eru lokaðir vegna $\le$/$\ge$.`, r`[-1,0]\;\cup\;[4,\infty[`)
        ],
        plot: {"type": "sign", "roots": ["−1", "0", "4"], "signs": ["−", "+", "−", "+"], "sol": [false, true, false, true], "inc": [true, true, true], "alt": "Formerkjalína"}
      }
    ]
  };

  var q14 = {
    n: 14, tags: ['Fleygbogar', 'Verkefnadæmi'],
    q: r`Steini er kastað upp í loft. Hæð steinsins yfir jörðu (í metrum) eftir $t$ sekúndur er gefin með fallinu $h(t)=-5t^2+20t+160$.`,
    parts: [
      {
        l: 'a', pts: '1 stig', q: r`Í hvaða hæð er steinninn þegar honum er kastað (þegar $t=0$)?`,
        ans: r`$160$ m`,
        steps: [
          s(r`Setjum $t=0$.`, r`h(0)=-5\cdot0^2+20\cdot0+160=160`)
        ]
      },
      {
        l: 'b', pts: '3 stig', q: r`Hversu hátt fer steinninn og eftir hversu langan tíma nær hann hæstu stöðu?`,
        ans: r`Eftir 2 sekúndur, í $180$ m hæð`,
        steps: [
          s(r`Hæsti punktur fleygbogans er topppunkturinn. Tíminn er $t=-\frac{b}{2a}$ með $a=-5$, $b=20$.`, r`t=-\frac{20}{2\cdot(-5)}=2`),
          s(r`Setjum $t=2$ í fallið til að finna hæðina.`, r`h(2)=-5\cdot2^2+20\cdot2+160=-20+40+160=180`)
        ]
      },
      {
        l: 'c', pts: '2 stig', q: r`Hvenær lendir steinninn á jörðinni?`,
        ans: r`Eftir 8 sekúndur`,
        steps: [
          s(r`Steinninn er á jörðinni þegar hæðin er $0$.`, r`-5t^2+20t+160=0`),
          s(r`Deilum með $-5$.`, r`t^2-4t-32=0`),
          s(r`Tölur með margfeldi $-32$ og summu $-4$ eru $-8$ og $4$.`, r`(t-8)(t+4)=0 \;\Rightarrow\; t=8 \;\text{ eða }\; t=-4`),
          s(r`Tíminn getur ekki verið neikvæður, svo við höfnum $t=-4$.`, r`t=8`)
        ]
      }
    ]
  };

  EXAMS.push({
    id: 'aefing-3',
    title: 'Æfingapróf 3',
    group: 'annad',
    school: 'Æfingapróf í stíl lokaprófa FG',
    kind: 'Æfingapróf',
    teacher: '',
    rules: 'Prófið er 100 stig. Athugaðu hvort allar síður eru í prófinu þínu. Ekki fæst fullt fyrir rétt svar ef útreikninga eða rökstuðning vantar þar sem það á við. Skilaðu svari með einum aukastaf þar sem það á við. Leyfileg hjálpargögn eru vasareiknir og formúlublað FG. Gangi þér vel!',
    printHeader: ['Fjölbrautaskólinn í Garðabæ', 'Æfingapróf 3', 'STÆR2fj05'],
    note: 'Þetta er æfingapróf 3 af 5, samið í stíl lokaprófanna STÆR2fj05 í Fjölbrautaskólanum í Garðabæ (ekki raunverulegt lokapróf). Það inniheldur engin sönnunarverkefni og engin hornafræðiverkefni (sin, cos, tan).',
    questions: [q1, q2, q3, q4, q5, q6, q7, q8, q9, q10, q11, q12, q13, q14]
  });
})();
