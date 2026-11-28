EXAMS.push({
  id: '2020-haust',
  title: 'Haust 2020',
  teacher: 'Anna Sigríður Brynjarsdóttir',
  rules: 'Prófið er 100 stig. Ekki fæst fullt fyrir rétt svar ef útreikninga eða rökstuðning vantar þar sem það á við. Leyfileg hjálpargögn eru vasareiknir og formúlublað FG.',
  note: 'Aðeins sex fyrstu blaðsíður prófsins voru í PDF-skjalinu (prófið er á sjö blaðsíðum). Verkefni sem kunna að hafa verið á blaðsíðu 7 vantar því hér.',
  questions: [
    {
      n: 1, pts: '6 stig', tags: ['Línur'],
      q: 'Finndu gildi $k$ ef línan í gegnum punktana $(k,-2)$ og $(5,7)$ hefur hallatöluna $-2$.',
      parts: [{
        ans: r`$k=9{,}5$`,
        steps: [
          s('Hallatalan er $\\frac{y_2-y_1}{x_2-x_1}$. Við setjum inn punktana og látum útkomuna vera $-2$.'.replace(/\\\\/g, '\\'), r`\frac{7-(-2)}{5-k}=-2 \;\Rightarrow\; \frac{9}{5-k}=-2`),
          s('Margföldum báðum megin með nefnaranum $(5-k)$ til að losna við brotið.', r`9=-2(5-k)`),
          s('Margföldum inn í svigann: $-2\\cdot5=-10$ og $-2\\cdot(-k)=+2k$.'.replace(/\\\\/g, '\\'), r`9=-10+2k`),
          s('Bætum 10 við og deilum með 2.', r`19=2k \;\Rightarrow\; k=\tfrac{19}{2}=9{,}5`),
          s('Prófun: $\\frac{9}{5-9{,}5}=\\frac{9}{-4{,}5}=-2$ ✓.'.replace(/\\\\/g, '\\'), r`k=9{,}5`)
        ]
      }]
    },
    {
      n: 2, pts: '4 stig', tags: ['Línur'],
      q: 'Hver eftirtalinna lína er samsíða línunni $2y+3=2x$? Merktu við rétt svar.\n(A) $y=-x+5$   (B) $y=2x-6$   (C) $y=-2x-3$   (D) $y=x-2$   (E) Engin af ofangreindum línum er samsíða gefinni línu.',
      parts: [{
        ans: r`(D) $y=x-2$`,
        steps: [
          s('Samsíða línur hafa sömu hallatölu. Finnum hallatölu gefnu línunnar með því að einangra $y$. Fyrst dregin 3 frá báðum megin.', r`2y=2x-3`),
          s('Deilum með 2.', r`y=x-\tfrac32 \;\Rightarrow\; h=1`),
          s('Skoðum hallatölur valkostanna: A: $-1$, B: $2$, C: $-2$, D: $1$. Aðeins D hefur hallatölu 1. Línan D er ekki sama lína (hún sker $y$-ásinn í $-2$, ekki $-1{,}5$), svo hún er samsíða.', r`y=x-2`)
        ]
      }]
    },
    {
      n: 3, pts: '4 stig', tags: ['Annars stigs jöfnur'],
      q: 'Leystu jöfnuna $5x^6+13x^3-6=0$.',
      parts: [{
        ans: r`$x=\sqrt[3]{\tfrac25}$ eða $x=-\sqrt[3]{3}$`,
        steps: [
          s('Jafnan inniheldur aðeins $x^6=(x^3)^2$ og $x^3$. Setjum $u=x^3$ til að fá venjulega annars stigs jöfnu.', r`u=x^3 \;\Rightarrow\; 5u^2+13u-6=0`),
          s('Þáttum. Við leitum að $(5u+\\ldots)(u+\\ldots)$ sem gefur stuðla $5\\cdot(-6)=-30$ og summu 13: tölurnar eru $15$ og $-2$.'.replace(/\\\\/g, '\\'), r`5u^2+15u-2u-6=5u(u+3)-2(u+3)=(5u-2)(u+3)`),
          s('Núllregla.', r`u=\tfrac25 \quad\text{eða}\quad u=-3`),
          s('Förum aftur í $x$ með því að taka þriðju rót ($x^3=u$). Þriðja rót á við um neikvæðar tölur líka.', r`x=\sqrt[3]{\tfrac25}\approx0{,}74 \quad\text{eða}\quad x=\sqrt[3]{-3}=-\sqrt[3]{3}\approx-1{,}44`)
        ]
      }]
    },
    {
      n: 4, pts: '8 stig', tags: ['Línur'],
      q: 'Gefnar eru línurnar $l\\!: 4x+y-24=0$ og $m\\!: 6x+2y-48=0$.'.replace(/\\\\/g, '\\'),
      parts: [
        cloneP('2017-haust', 3, 0, { pts: undefined }),
        {
          l: 'b', q: 'Finndu jöfnu línu sem er hornrétt á $m$ og liggur í gegnum punktinn $(3,-1)$.',
          ans: r`$y=\tfrac13x-2$`,
          steps: [
            s('Finnum hallatölu $m$ með því að einangra $y$.', r`2y=-6x+48 \;\Rightarrow\; y=-3x+24 \;\Rightarrow\; h_1=-3`),
            s('Hornrétt lína hefur hallatölu með $h_1h_2=-1$.', r`h_2=-\frac{1}{-3}=\frac13`),
            s('Punkt-hallaformúla með $(3,-1)$. Athugaðu að $y-(-1)=y+1$.', r`y+1=\tfrac13(x-3)`),
            s('Margföldum inn í svigann og drögum 1 frá.', r`y=\tfrac13x-1-1=\tfrac13x-2`)
          ]
        }
      ]
    },
    {
      n: 5, pts: '9 stig', tags: ['Mengi', 'Ójöfnur'],
      q: 'Gefin eru mengin $A=\\{x\\mid x\\ge-2\\}$ og $B=\\{x\\mid x<4\\}$ í grunnmenginu $G=\\mathbb{R}$. Skrifaðu upp eftirfarandi mengi (á mengjamáli eða með biltáknum) og teiknaðu þau á talnalínu.'.replace(/\\\\/g, '\\'),
      parts: [
        {
          l: 'a', q: '$A\\cap B=$'.replace(/\\\\/g, '\\'),
          ans: r`$\{x\mid -2\le x<4\}=[-2,4[$`,
          steps: [
            s('Sniðmengi: tölur sem eru **bæði** í $A$ og $B$. Þær þurfa að vera $\\ge-2$ og $<4$.'.replace(/\\\\/g, '\\'), r`A\cap B=\{x\mid -2\le x<4\}=[-2,4[`)
          ],
          plot: { type: 'numline', min: -5, max: 7, segs: [{ a: -2, ac: true, b: 4, bc: false }], alt: '−2 ≤ x < 4' }
        },
        {
          l: 'b', q: '$B\\setminus A=$'.replace(/\\\\/g, '\\'),
          ans: r`$\{x\mid x<-2\}=]-\infty,-2[$`,
          steps: [
            s('Mismunur: tölur í $B$ sem eru **ekki** í $A$. $B$ eru allar tölur undir 4. Af þeim eru tölurnar $\\ge-2$ í $A$ og detta út, eftir standa tölur undir $-2$. Talan $-2$ er í $A$, svo hún er ekki með (opinn endi).'.replace(/\\\\/g, '\\'), r`B\setminus A=]-\infty,-2[`)
          ],
          plot: { type: 'numline', min: -5, max: 7, segs: [{ a: null, b: -2, bc: false }], alt: 'x < −2' }
        },
        {
          l: 'c', q: '$B\'=$',
          ans: r`$\{x\mid x\ge4\}=[4,\infty[$`,
          steps: [
            s('Fyllimengi $B\'$ eru allar tölur í grunnmenginu sem eru **ekki** í $B$. $B$ er $x<4$, svo $B\'$ er $x\\ge4$ (talan 4 er ekki í $B$, því er hún í $B\'$).'.replace(/\\\\/g, '\\'), r`B'=[4,\infty[`)
          ],
          plot: { type: 'numline', min: -5, max: 7, segs: [{ a: 4, ac: true, b: null }], alt: 'x ≥ 4' }
        }
      ]
    },
    {
      n: 6, pts: '12 stig', tags: ['Ójöfnur', 'Formerkjagreining'],
      q: 'Leysið eftirfarandi ójöfnur.',
      parts: [
        {
          l: 'a', q: '$\\dfrac{x}{2}-3\\ge 1-\\dfrac{3x+1}{4}>2+x$'.replace(/\\\\/g, '\\'),
          ans: r`Engin lausn (tómt lausnamengi)`,
          steps: [
            s('Skiptum í tvær ójöfnur sem báðar þurfa að gilda.', r`\frac{x}{2}-3\ge1-\frac{3x+1}{4} \quad\text{og}\quad 1-\frac{3x+1}{4}>2+x`),
            s('**Fyrri:** margföldum alla liði með 4 (jákvæð tala). Gættu að mínusnum fyrir framan brotið: $-(3x+1)$ þýðir að báðir liðir í sviganum skipta um formerki.', r`2x-12\ge4-(3x+1)=3-3x`),
            s('Bætum $3x$ og 12 við báðum megin og deilum með 5.', r`5x\ge15 \;\Rightarrow\; x\ge3`),
            s('**Seinni:** margföldum með 4.', r`4-(3x+1)>8+4x \;\Rightarrow\; 3-3x>8+4x`),
            s('Bætum $3x$ við og drögum 8 frá. Deilum svo með 7 (jákvæð).', r`-5>7x \;\Rightarrow\; x<-\tfrac57`),
            s('Við þurfum $x\\ge3$ **og** $x<-\\frac57$. Engin tala getur verið bæði stærri en 3 og minni en $-\\frac57$, því engin lausn.'.replace(/\\\\/g, '\\'), r`L=\varnothing`)
          ],
          plot: {
            type: 'numline', min: -3, max: 5,
            rows: [
              { label: 'x ≥ 3', segs: [{ a: 3, ac: true, b: null }] },
              { label: 'x < −5/7', segs: [{ a: null, b: -5 / 7, bc: false }] }
            ],
            alt: 'Mengin skarast ekki'
          }
        },
        {
          l: 'b', q: '$(x-1)(2x+3)(3-2x)<0$',
          ans: r`$-\tfrac32<x<1$ eða $x>\tfrac32$`,
          steps: [
            s('Núllstöðvar hvers þáttar:', r`x=1,\qquad x=-\tfrac32,\qquad x=\tfrac32`),
            s('Finnum formerki lengst til hægri. Þegar $x$ er mjög stórt: $(x-1)>0$, $(2x+3)>0$ en $(3-2x)<0$. Margfeldið er þá **neikvætt**.', r`x>\tfrac32:\;(+)(+)(-)=-`),
            s('Förum til vinstri yfir hverja núllstöð. Formerkið víxlast í hvert sinn.', r`1<x<\tfrac32:\;+ \qquad -\tfrac32<x<1:\;- \qquad x<-\tfrac32:\;+`),
            s('Við viljum $<0$, því tökum við neikvæðu bilin. Núllstöðvarnar eru ekki með (ströng ójafna).', r`-\tfrac32<x<1 \quad\text{eða}\quad x>\tfrac32`)
          ],
          plot: { type: 'sign', roots: ['−3/2', '1', '3/2'], signs: ['+', '−', '+', '−'], sol: [false, true, false, true], inc: [false, false, false], alt: 'Formerkjalína' },
          tip: 'Þáttur eins og $3-2x$ hefur neikvæðan $x$-stuðul. Til að spara vesen má taka $-1$ út fyrir svigann og snúa ójöfnunni við í lokin.'
        }
      ]
    },
    {
      n: 7, pts: '5 stig', tags: ['Margliður'],
      q: 'Þegar $(x-k)$ er deilt í $x^2-5x+3$ verður leifin $-3$. Hvert er gildi tölunnar $k$?',
      parts: [{
        ans: r`$k=2$ eða $k=3$`,
        steps: [
          s('Leifareglan: afgangurinn við deilingu með $(x-k)$ er $P(k)$.', r`P(k)=k^2-5k+3`),
          s('Afgangurinn á að vera $-3$.', r`k^2-5k+3=-3`),
          s('Bætum 3 við báðum megin svo hægri hliðin verði 0.', r`k^2-5k+6=0`),
          s('Þáttum: margfeldi 6, summa $-5$: tölurnar $-2$ og $-3$.', r`(k-2)(k-3)=0 \;\Rightarrow\; k=2 \text{ eða } k=3`)
        ]
      }]
    },
    cloneQ('2017-haust', 7, { n: 8, pts: '16 stig', q: 'Leystu jöfnurnar:' }),
    {
      n: 9, pts: '12 stig', tags: ['Fleygbogar', 'Verkefnadæmi'],
      q: 'Gunna stendur á brúnni yfir Kúðafljót og kastar steini í fljótið. Hæð steinsins eftir að hún kastar honum ræðst af ferlinum $y=-5x^2+10x+15$, þar sem $x$ er tími í sekúndum og $y$ er hæð í metrum.',
      parts: [
        {
          l: 'a', pts: '2 stig', q: 'Hver er hæð steinsins þegar Gunna kastar honum?',
          ans: r`$15$ m`,
          steps: [
            s('Á því augnabliki sem steininum er kastað er tíminn $x=0$.', r`y=-5\cdot0^2+10\cdot0+15=15`)
          ]
        },
        {
          l: 'b', pts: '5 stig', q: 'Hver er mesta hæðin sem steinninn nær?',
          ans: r`$20$ m`,
          steps: [
            s('Fleygboginn opnast niður ($a=-5<0$) svo hæsti punkturinn er topppunkturinn. Tíminn þar er $x=-\\frac{b}{2a}$.'.replace(/\\\\/g, '\\'), r`x=-\frac{10}{2\cdot(-5)}=1`),
            s('Hæðin þá:', r`y=-5\cdot1^2+10\cdot1+15=-5+10+15=20`)
          ]
        },
        {
          l: 'c', pts: '5 stig', q: 'Hvað líður langur tími þar til steinninn lendir í vatninu?',
          ans: r`$3$ sekúndur`,
          steps: [
            s('Steinninn lendir í vatninu þegar hæðin er $0$.', r`-5x^2+10x+15=0`),
            s('Tökum $-5$ út fyrir sviga (eða deilum með $-5$).', r`-5(x^2-2x-3)=0`),
            s('Þáttum: margfeldi $-3$ og summa $-2$: tölurnar $-3$ og $1$.', r`-5(x-3)(x+1)=0 \;\Rightarrow\; x=3 \text{ eða } x=-1`),
            s('Tími getur ekki verið neikvæður, svo $x=-1$ er hafnað.', r`x=3\ \text{sekúndur}`)
          ],
          plot: {
            type: 'graph', xmin: -2, xmax: 4, ymin: -5, ymax: 24, xstep: 1, ystep: 5,
            fns: [{ f: '-5*x*x+10*x+15' }],
            points: [{ x: 0, y: 15, label: '(0, 15)', dx: 8, dy: -4 }, { x: 1, y: 20, label: '(1, 20)', dx: 8, dy: -6 }, { x: 3, y: 0, label: '(3, 0)', dx: 6, dy: -8 }],
            alt: 'Hæð steinsins sem fall af tíma'
          }
        }
      ]
    },
    {
      n: 10, pts: '4 stig', tags: ['Margliður', 'Fleygbogar'],
      q: 'Margliðan $f(x)=x^2+bx+c$ hefur núllstöðvar $x=3$ og $x=-2$. Hver er margliðan?',
      parts: [{
        ans: r`$f(x)=x^2-x-6$`,
        steps: [
          s('Ef $3$ og $-2$ eru núllstöðvar eru $(x-3)$ og $(x+2)$ þættir. Þar sem fremsti stuðullinn er 1 er engu við að bæta.', r`f(x)=(x-3)(x+2)`),
          s('Margföldum út: $x\\cdot x=x^2$, $x\\cdot2=2x$, $-3\\cdot x=-3x$, $-3\\cdot2=-6$.'.replace(/\\\\/g, '\\'), r`f(x)=x^2+2x-3x-6=x^2-x-6`),
          s('Því er $b=-1$ og $c=-6$.', r`b=-1,\; c=-6`)
        ]
      }]
    },
    {
      n: 11, pts: '4 stig', tags: ['Margliður'],
      q: 'Gefin er deilingin $\\dfrac{x^8+kx^5-5}{x+1}$. Finndu töluna $k$ þannig að deilingin gangi upp.'.replace(/\\\\/g, '\\'),
      parts: [{
        ans: r`$k=-4$`,
        steps: [
          s('Deiling gengur upp þegar afgangurinn er 0. Samkvæmt leifareglu er afgangurinn $P(-1)$ (því $x+1=x-(-1)$).', r`P(-1)=0`),
          s('Setjum $x=-1$. Munum að $(-1)^8=1$ (jöfn tala) og $(-1)^5=-1$ (oddatala).', r`1+k\cdot(-1)-5=0 \;\Rightarrow\; -k-4=0`),
          s('Leysum fyrir $k$.', r`k=-4`)
        ]
      }]
    },
    {
      n: 12, tags: ['Margliður'],
      q: 'Gefin er margliðan $y=x^3+2x^2-5x-6$.',
      parts: [
        {
          l: 'a', pts: '6 stig', q: 'Notaðu heiltölureglu, leifareglu og margliðudeilingu til að fullþátta margliðuna.',
          ans: r`$y=(x+1)(x+3)(x-2)$`,
          steps: [
            s('Heiltölureglan: heil rót deilir fastaliðnum $-6$. Mögulegar rætur: $\\pm1,\\pm2,\\pm3,\\pm6$.'.replace(/\\\\/g, '\\'), r`\pm1,\;\pm2,\;\pm3,\;\pm6`),
            s('Prófum $x=-1$ (leifareglan: ef $P(-1)=0$ er $(x+1)$ þáttur).', r`(-1)^3+2(-1)^2-5(-1)-6=-1+2+5-6=0 \;\checkmark`),
            s('Deilum margliðunni með $(x+1)$.', r`\frac{x^3+2x^2-5x-6}{x+1}=x^2+x-6`),
            s('Sýnum deilinguna: $x^3\\div x=x^2$; $x^2(x+1)=x^3+x^2$; afgangur $x^2-5x$; næst $x$; $x(x+1)=x^2+x$; afgangur $-6x-6$; næst $-6$; $-6(x+1)=-6x-6$; afgangur 0.'.replace(/\\\\/g, '\\'), r`\begin{array}{r|rrrr} -1 & 1 & 2 & -5 & -6\\ & & -1 & -1 & 6\\ \hline & 1 & 1 & -6 & 0\end{array}`),
            s('Þáttum $x^2+x-6$: margfeldi $-6$ og summa 1: tölurnar $3$ og $-2$.', r`y=(x+1)(x+3)(x-2)`)
          ]
        },
        {
          l: 'b', pts: '3 stig', q: 'Leystu jöfnuna $y=0$.',
          ans: r`$x=-3$, $x=-1$ eða $x=2$`,
          steps: [
            s('Þegar margliðan er á þáttaformi gefur núllregla lausnirnar beint: hver þáttur er núll.', r`(x+1)(x+3)(x-2)=0`),
            s('Lausnirnar:', r`x=-1,\quad x=-3,\quad x=2`)
          ]
        }
      ]
    }
  ]
});
