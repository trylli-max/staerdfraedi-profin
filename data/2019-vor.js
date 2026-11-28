EXAMS.push({
  id: '2019-vor',
  title: 'Vor 2019',
  teacher: 'Þórunn Björk Sigurbjörnsdóttir',
  rules: 'Prófið er 100 stig. Vandið útreikninga og frágang en rökstyðja þarf öll svör með útreikningum. Aftast í prófinu er formúlublað.',
  note: 'Í handskrifuðu lausnunum var strikað yfir verkefni 11 og 12 (hornaföll). Þau eru samt höfð með hér til æfingar.',
  questions: [
    {
      n: 1, pts: '8 stig', tags: ['Línur'],
      q: 'Gefnir eru punktar $A(-10,14)$ og $B(3,1)$.',
      parts: [
        {
          l: 'a', q: 'Finnið fjarlægðina á milli punktanna $A$ og $B$. Skilið svari með tveimur aukastöfum.',
          ans: r`$d=13\sqrt2\approx 18{,}38$`,
          steps: [
            s('Fjarlægðarformúlan (úr Pýþagórasi):', r`d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}`),
            s('Mismunur $x$-gilda: $3-(-10)=13$. Mismunur $y$-gilda: $1-14=-13$ (mínusinn hverfur þegar hefjað er í veldi).', r`d=\sqrt{13^2+(-13)^2}=\sqrt{169+169}=\sqrt{338}`),
            s('Reiknum og námundum í tvo aukastafi. (Einnig má skrifa $\\sqrt{338}=13\\sqrt2$.)'.replace(/\\\\/g, '\\'), r`d\approx 18{,}38`)
          ]
        },
        {
          l: 'b', q: 'Finnið hallatölu línu sem liggur um punktana $A$ og $B$.',
          ans: r`$h=-1$`,
          steps: [
            s('Hallatala = breyting í $y$ deilt með breytingu í $x$.', r`h=\frac{y_2-y_1}{x_2-x_1}`),
            s('Setjum inn punktana í sömu röð í teljara og nefnara.', r`h=\frac{1-14}{3-(-10)}=\frac{-13}{13}=-1`)
          ]
        },
        {
          l: 'c', q: 'Finnið jöfnu línu sem liggur um punktana $A$ og $B$ og skilið henni á skurðhallaformi, þ.e. $y=hx+k$.',
          ans: r`$y=-x+4$`,
          steps: [
            s('Við þekkjum hallatöluna $h=-1$ og getum notað annan hvorn punktinn. Notum $B=(3,1)$ í punkt-hallaformúlunni.', r`y-y_1=h(x-x_1)`),
            s('Setjum inn.', r`y-1=-1\,(x-3)`),
            s('Margföldum inn í svigann og leggjum 1 við báðum megin.', r`y-1=-x+3 \;\Rightarrow\; y=-x+4`)
          ],
          tip: 'Prófaðu með hinum punktinum: $A$: $-(-10)+4=14$ ✓.'
        },
        {
          l: 'd', q: 'Teiknið línuna sem liggur um punktana $A$ og $B$.',
          ans: r`Bein lína í gegnum $(0,4)$ og $(4,0)$ (og $A$, $B$)`,
          steps: [
            s('Beina línu þarf aðeins tvo punkta til að teikna. Við getum notað $A$ og $B$ beint, en þeir eru langt frá miðju. Hentugra er að finna $y$-skurðinn $(0,4)$ og $x$-skurðinn: $0=-x+4\\Rightarrow x=4$.'.replace(/\\\\/g, '\\'), r`(0,4)\quad\text{og}\quad(4,0)`),
            s('Merkjum punktana í hnitakerfið og drögum línu í gegnum þá. Hún lækkar um 1 fyrir hverja einingu til hægri (hallatala $-1$).', r`y=-x+4`)
          ],
          plot: {
            type: 'graph', xmin: -12, xmax: 6, ymin: -2, ymax: 16, xstep: 2, ystep: 2,
            fns: [{ f: '-x+4' }],
            points: [{ x: -10, y: 14, label: 'A(−10, 14)', dx: 8, dy: 4 }, { x: 3, y: 1, label: 'B(3, 1)', dx: 6, dy: -8 }, { x: 0, y: 4, label: '(0, 4)', dx: 6, dy: -8 }],
            alt: 'Línan y = −x + 4'
          }
        }
      ]
    },
    {
      n: 2, pts: '4 stig', tags: ['Línur'],
      q: 'Finnið jöfnu línu sem liggur um punkt $P(-1,4)$ og er hornrétt á línuna $y=-3x+5$. Skilið svari á skurðhallaformi, þ.e. $y=hx+k$.',
      parts: [{
        ans: r`$y=\tfrac13 x+\tfrac{13}{3}$`,
        steps: [
          s('Hallatala gefnu línunnar er $-3$ (stuðullinn fyrir framan $x$).', r`h_1=-3`),
          s('Hornréttar línur uppfylla $h_1\\cdot h_2=-1$.'.replace(/\\\\/g, '\\'), r`-3\cdot h_2=-1 \;\Rightarrow\; h_2=\frac{-1}{-3}=\frac13`),
          s('Notum punkt-hallaformúluna með $P(-1,4)$. Athugaðu að $x-(-1)=x+1$.', r`y-4=\tfrac13\,(x+1)`),
          s('Margföldum inn í svigann og leggjum 4 við: $4=\\frac{12}{3}$.'.replace(/\\\\/g, '\\'), r`y=\tfrac13x+\tfrac13+4=\tfrac13x+\tfrac{13}{3}`)
        ]
      }]
    },
    {
      n: 3, pts: '4 stig', tags: ['Línur'],
      q: 'Gefin er lína $3x-2y=6$.',
      parts: [
        {
          l: 'a', q: 'Finnið hallatölu línunnar.',
          ans: r`$h=1{,}5$`,
          steps: [
            s('Til að lesa hallatölu þurfum við $y$ einangrað ($y=hx+k$). Drögum $3x$ frá báðum megin.', r`-2y=-3x+6`),
            s('Deilum öllu með $-2$ (munum að deila **öllum** liðum).', r`y=1{,}5x-3`),
            s('Hallatalan er stuðullinn við $x$.', r`h=1{,}5`)
          ]
        },
        {
          l: 'b', q: 'Finnið skurðpunkt línunnar við $x$-ás.',
          ans: r`$(2,\,0)$`,
          steps: [
            s('Á $x$-ás er $y=0$.', r`0=1{,}5x-3`),
            s('Leggjum 3 við og deilum með 1,5.', r`3=1{,}5x \;\Rightarrow\; x=2`),
            s('Skurðpunkturinn er', r`(2,0)`)
          ]
        }
      ]
    },
    {
      n: 4, pts: '6 stig', tags: ['Línur'],
      q: 'Finnið skurðpunkt línanna $3x-2y=-11$ og $2x+3y=10$.',
      parts: [{
        ans: r`$(-1,\,4)$`,
        steps: [
          s('Notum **samlagningaraðferð**: við margföldum jöfnurnar þannig að $y$-stuðlarnir verði andstæðir ($-6y$ og $+6y$). Fyrri jafna ×3, seinni jafna ×2.', r`\begin{aligned}9x-6y&=-33\\4x+6y&=20\end{aligned}`),
          s('Leggjum jöfnurnar saman. $y$ hverfur.', r`13x=-13 \;\Rightarrow\; x=-1`),
          s('Setjum $x=-1$ í seinni upphaflegu jöfnuna til að finna $y$.', r`2(-1)+3y=10 \;\Rightarrow\; 3y=12 \;\Rightarrow\; y=4`),
          s('Prófun í hinni jöfnunni: $3(-1)-2\\cdot4=-3-8=-11$ ✓.'.replace(/\\\\/g, '\\'), r`(x,y)=(-1,\,4)`)
        ],
        tip: 'Önnur leið er að leysa báðar jöfnurnar fyrir $y$ og setja jafnar, sem gefur sama svar.'
      }]
    },
    {
      n: 5, tags: ['Mengi', 'Ójöfnur'],
      q: 'Gefin eru mengi $A=\\{x\\mid x\\ge -1\\}$ og $B=\\{x\\mid x<3\\}$ í grunnmenginu $G=\\mathbb{R}$.'.replace(/\\\\/g, '\\'),
      parts: [
        {
          l: 'a', pts: '2 stig', q: 'Teiknið mengin á talnalínurnar.',
          ans: r`$A$: allt frá $-1$ (með) og upp úr. $B$: allt fyrir neðan $3$ (án 3).`,
          steps: [
            s('$A$ eru allar tölur sem eru stærri **eða jafnar** $-1$. Þá er hringurinn við $-1$ fylltur (talan er með) og línan nær til hægri.', r`A=[-1,\infty[`),
            s('$B$ eru allar tölur **minni en** 3. Hringurinn við 3 er opinn (talan er ekki með) og línan nær til vinstri.', r`B=]-\infty,3[`)
          ],
          plot: { type: 'numline', min: -4, max: 6, rows: [{ label: 'A', segs: [{ a: -1, ac: true, b: null }] }, { label: 'B', segs: [{ a: null, b: 3, bc: false }] }], alt: 'Mengin A og B á talnalínu' }
        },
        {
          l: 'b.i', pts: '2 stig', q: '$A\\cup B=$'.replace(/\\\\/g, '\\'),
          ans: r`$\mathbb{R}$, þ.e. $]-\infty,\infty[$`,
          steps: [
            s('Sammengi er allt sem er í $A$ **eða** $B$. $B$ nær yfir allt undir 3 og $A$ allt yfir $-1$, svo þau skarast og þekja saman alla talnalínuna.', r`A\cup B=\mathbb{R}=]-\infty,\infty[`)
          ],
          plot: { type: 'numline', min: -4, max: 6, segs: [{ a: null, b: null }], alt: 'Öll talnalínan' }
        },
        {
          l: 'b.ii', pts: '2 stig', q: '$A\\setminus B=$'.replace(/\\\\/g, '\\'),
          ans: r`$\{x\mid x\ge 3\}=[3,\infty[$`,
          steps: [
            s('$A\\setminus B$ eru þau stök í $A$ sem eru **ekki** í $B$. Í $A$ eru öll $x\\ge-1$; af þeim eru $x<3$ í $B$ og detta út.'.replace(/\\\\/g, '\\'), r`x\ge -1 \;\text{ og } \; \text{ekki}\; x<3`),
            s('Eftir standa $x\\ge 3$. Nú er 3 með (því 3 er ekki í $B$), svo lokaður endi.'.replace(/\\\\/g, '\\'), r`A\setminus B=[3,\infty[`)
          ],
          plot: { type: 'numline', min: -4, max: 6, segs: [{ a: 3, ac: true, b: null }], alt: 'x ≥ 3' }
        },
        {
          l: 'b.iii', pts: '2 stig', q: '$A\'=$',
          ans: r`$\{x\mid x<-1\}=]-\infty,-1[$`,
          steps: [
            s('$A\'$ (fyllimengi) eru öll stök í grunnmenginu sem eru **ekki** í $A$. $A$ er allt frá $-1$, svo fyllimengið er allt fyrir neðan $-1$. Talan $-1$ er í $A$, svo hún er ekki með í $A\'$ (opinn endi).', r`A'=]-\infty,-1[`)
          ],
          plot: { type: 'numline', min: -4, max: 6, segs: [{ a: null, b: -1, bc: false }], alt: 'x < −1' }
        }
      ]
    },
    {
      n: 6, pts: '12 stig', tags: ['Fleygbogar'],
      q: 'Teiknið fleygbogann $y=-x^2+6x-5$ en finnið fyrst skurðpunkta við ása hnitakerfisins, jöfnu samhverfuáss og topppunkt fleygbogans.',
      parts: [{
        ans: r`Núllstöðvar $(1,0)$ og $(5,0)$; $y$-skurður $(0,-5)$; samhverfuás $x=3$; topppunktur $(3,4)$`,
        steps: [
          s('**Skurður við $y$-ás:** $x=0$.', r`y=-0^2+6\cdot0-5=-5 \;\Rightarrow\; (0,-5)`),
          s('**Skurður við $x$-ás:** $y=0$. Byrjum á að taka $-1$ út fyrir sviga svo fremsti stuðullinn verði 1.', r`-x^2+6x-5=0 \;\Rightarrow\; -(x^2-6x+5)=0`),
          s('Þáttum: tölur með margfeldi 5 og summu $-6$ eru $-1$ og $-5$.', r`-(x-1)(x-5)=0 \;\Rightarrow\; x=1 \;\text{eða}\; x=5`),
          s('**Samhverfuás:** $x=-\\frac{b}{2a}$ með $a=-1$, $b=6$.'.replace(/\\\\/g, '\\'), r`x=-\frac{6}{2\cdot(-1)}=3`),
          s('**Topppunktur:** setjum $x=3$ í jöfnuna. Þetta er topppunktur því $a=-1<0$ (fleygboginn opnast niður).', r`y=-3^2+6\cdot3-5=-9+18-5=4 \;\Rightarrow\; (3,4)`),
          s('Spegilmynd $(0,-5)$ um ásinn $x=3$ er $(6,-5)$. Nú höfum við nóg af punktum til að teikna.', r`(0,-5),\;(1,0),\;(3,4),\;(5,0),\;(6,-5)`)
        ],
        plot: {
          type: 'graph', xmin: -2, xmax: 8, ymin: -8, ymax: 6, xstep: 1, ystep: 1,
          fns: [{ f: '-x*x+6*x-5' }], vlines: [{ x: 3, label: 'x = 3' }],
          points: [{ x: 1, y: 0, label: '(1, 0)', dx: -6, dy: -8, anchor: 'end' }, { x: 5, y: 0, label: '(5, 0)', dx: 7, dy: -8 }, { x: 0, y: -5, label: '(0, −5)', dx: 8, dy: 4 }, { x: 3, y: 4, label: '(3, 4)', dx: 8, dy: -6 }],
          alt: 'Fleygboginn y = −x² + 6x − 5'
        }
      }]
    },
    {
      n: 7, pts: '3 stig', tags: ['Margliður'],
      q: 'Finnið afganginn þegar $x+3$ er deilt í margliðuna $P(x)=x^3+2x^2-x+4$.',
      parts: [{
        ans: r`Afgangur $=-2$`,
        steps: [
          s('**Leifareglan**: afgangurinn þegar $P(x)$ er deilt með $(x-k)$ er $P(k)$. Hér er $x+3=x-(-3)$, svo $k=-3$.', r`k=-3`),
          s('Reiknum $P(-3)$. Gættu að svigunum: $(-3)^3=-27$ og $(-3)^2=9$.', r`P(-3)=(-3)^3+2(-3)^2-(-3)+4=-27+18+3+4=-2`)
        ]
      }]
    },
    {
      n: 8, pts: '5 stig', tags: ['Margliður'],
      q: 'Deilið $\\dfrac{x^3+3x^2-x+1}{x^2-2}$.'.replace(/\\\\/g, '\\'),
      parts: [{
        ans: r`$x+3+\dfrac{x+7}{x^2-2}$`,
        steps: [
          s('Deilum fyrsta lið teljara með fyrsta lið nefnara: $x^3\\div x^2=x$. Margföldum $x(x^2-2)=x^3-2x$ og drögum frá.'.replace(/\\\\/g, '\\'), r`(x^3+3x^2-x+1)-(x^3-2x)=3x^2+x+1`),
          s('Næst: $3x^2\\div x^2=3$. Margföldum $3(x^2-2)=3x^2-6$ og drögum frá.'.replace(/\\\\/g, '\\'), r`(3x^2+x+1)-(3x^2-6)=x+7`),
          s('Afgangurinn $x+7$ er af lægra stigi en $x^2-2$, svo við stoppum. Kvótinn er $x+3$.', r`\frac{x^3+3x^2-x+1}{x^2-2}=x+3+\frac{x+7}{x^2-2}`)
        ]
      }]
    },
    {
      n: 9, tags: ['Annars stigs jöfnur', 'Rótarjöfnur', 'Margliður'],
      q: 'Leysið eftirfarandi jöfnur.',
      parts: [
        {
          l: 'a', pts: '4 stig', q: '$4x^2+17x-15=0$',
          ans: r`$x=-5$ eða $x=\tfrac34$`,
          steps: [
            s('Notum lausnarformúluna með $a=4$, $b=17$, $c=-15$. Reiknum fyrst greininn.', r`b^2-4ac=17^2-4\cdot4\cdot(-15)=289+240=529=23^2`),
            s('Setjum inn í formúluna. Þar sem greinirinn er ferningstala koma tvær hreinar lausnir.', r`x=\frac{-17\pm 23}{8}`),
            s('Tvær lausnir:', r`x=\frac{-17+23}{8}=\frac68=\frac34 \qquad x=\frac{-17-23}{8}=\frac{-40}{8}=-5`)
          ]
        },
        {
          l: 'b', pts: '6 stig', q: '$\\sqrt{x-2}=x-4$'.replace(/\\\\/g, '\\'),
          ans: r`$x=6$`,
          steps: [
            s('Rótin er þegar einangruð. Hefjum báðar hliðar í annað veldi. Munum að $(x-4)^2=x^2-8x+16$.', r`x-2=x^2-8x+16`),
            s('Færum allt yfir á eina hlið.', r`0=x^2-9x+18`),
            s('Þáttum: tölur með margfeldi 18 og summu $-9$ eru $-3$ og $-6$.', r`0=(x-3)(x-6) \;\Rightarrow\; x=3 \text{ eða } x=6`),
            s('**Prófum báðar lausnir** í upphaflegu jöfnunni. $x=3$: $\\sqrt1=1$ en $3-4=-1$. Þetta stenst ekki ($1\\ne-1$).'.replace(/\\\\/g, '\\'), r`x=3:\;\sqrt{3-2}=1\ne 3-4=-1 \;\;\times`),
            s('$x=6$: $\\sqrt4=2$ og $6-4=2$ ✓.'.replace(/\\\\/g, '\\'), r`x=6:\;\sqrt{6-2}=2=6-4 \;\;\checkmark`)
          ],
          tip: 'Þegar hafið er í veldi geta komið fram **falskar lausnir**. Prófaðu alltaf í upphaflegu jöfnunni.'
        },
        {
          l: 'c', pts: '6 stig', q: '$x^4-3x^2-4=0$',
          ans: r`$x=-2$ eða $x=2$`,
          steps: [
            s('Þetta er fjórða stigs jafna en hefur aðeins $x^4$ og $x^2$. Setjum $u=x^2$, þá er $u^2=x^4$.', r`u=x^2 \;\Rightarrow\; u^2-3u-4=0`),
            s('Þáttum: tölur með margfeldi $-4$ og summu $-3$ eru $-4$ og $1$.', r`(u-4)(u+1)=0 \;\Rightarrow\; u=4 \text{ eða } u=-1`),
            s('Förum aftur í $x$: $x^2=u$.', r`x^2=4 \;\Rightarrow\; x=\pm2 \qquad x^2=-1 \;\Rightarrow\; \text{engin rauntala}`),
            s('Ferningur rauntölu er aldrei neikvæður, svo $u=-1$ gefur enga lausn.', r`x=-2 \;\text{eða}\; x=2`)
          ]
        },
        {
          l: 'd', pts: '6 stig', q: '$x^3-7x+6=0$',
          ans: r`$x=-3$, $x=1$ eða $x=2$`,
          steps: [
            s('Leitum að heilli rót. Hún deilir fastaliðnum 6, svo prófum $\\pm1,\\pm2,\\pm3,\\pm6$. Byrjum á 1.'.replace(/\\\\/g, '\\'), r`f(1)=1-7+6=0 \;\checkmark`),
            s('$(x-1)$ er þáttur. Deilum með samþættri deilingu. Stuðlar: $1,\\,0,\\,-7,\\,6$ (munum $0x^2$).'.replace(/\\\\/g, '\\'), r`\begin{array}{r|rrrr} 1 & 1 & 0 & -7 & 6\\ & & 1 & 1 & -6\\ \hline & 1 & 1 & -6 & 0\end{array}`),
            s('Útkoman er $x^2+x-6$. Þáttum hana: tölur með margfeldi $-6$ og summu 1 eru $3$ og $-2$.', r`x^3-7x+6=(x-1)(x^2+x-6)=(x-1)(x+3)(x-2)`),
            s('Núllregla gefur lausnirnar.', r`x=1,\quad x=-3,\quad x=2`)
          ]
        }
      ]
    },
    {
      n: 10, tags: ['Ójöfnur', 'Formerkjagreining'],
      q: 'Leysið eftirfarandi ójöfnur og sýnið lausnir á talnalínunni.',
      parts: [
        {
          l: 'a', pts: '5 stig', q: '$3-\\dfrac{x}{2}\\le\\dfrac{x+1}{3}$'.replace(/\\\\/g, '\\'),
          ans: r`$x\ge 3{,}2$, þ.e. $[3{,}2;\infty[$`,
          steps: [
            s('Losum okkur við brotin: margföldum alla liði með minnsta samnefnara, $6$ (jákvæð tala, því ójafnan snýst ekki).', r`6\cdot3-6\cdot\frac{x}{2}\le 6\cdot\frac{x+1}{3}`),
            s('Einföldum.', r`18-3x\le 2(x+1)=2x+2`),
            s('Söfnum $x$ til hægri og tölum til vinstri: bætum $3x$ við og drögum 2 frá.', r`16\le 5x`),
            s('Deilum með 5 (jákvæð tala).', r`x\ge \tfrac{16}{5}=3{,}2`)
          ],
          plot: { type: 'numline', min: 0, max: 6, segs: [{ a: 3.2, ac: true, b: null }], ticks: [0, 1, 2, { x: 3.2, l: '3,2' }, 4, 5, 6], alt: 'x ≥ 3,2' }
        },
        {
          l: 'b', pts: '5 stig', q: '$x+3\\le 4-2x<7+x$'.replace(/\\\\/g, '\\'),
          ans: r`$-1<x\le\tfrac13$, þ.e. $\left]-1,\tfrac13\right]$`,
          steps: [
            s('Skiptum tvöföldu ójöfnunni í tvær og leysum hvora fyrir sig.', r`x+3\le 4-2x \quad\text{og}\quad 4-2x<7+x`),
            s('Fyrri: bætum $2x$ við og drögum 3 frá.', r`3x\le 1 \;\Rightarrow\; x\le\tfrac13`),
            s('Seinni: drögum $x$ og 4 frá báðum megin. Deilum svo með $-3$ — **neikvæð tala snýr ójöfnunni við**!', r`-3x<3 \;\Rightarrow\; x>-1`),
            s('Báðar þurfa að gilda:', r`-1<x\le\tfrac13`)
          ],
          plot: { type: 'numline', min: -3, max: 3, segs: [{ a: -1, ac: false, b: 1 / 3, bc: true }], ticks: [-3, -2, { x: -1, l: '−1' }, 0, { x: 1 / 3, l: '1/3' }, 1, 2, 3], alt: '−1 < x ≤ 1/3' }
        },
        {
          l: 'c', pts: '6 stig', q: '$(x+2)^2(x^2-9)\\ge 0$'.replace(/\\\\/g, '\\'),
          ans: r`$x\le-3$, $x=-2$ eða $x\ge3$`,
          steps: [
            s('Þáttum $x^2-9$ með reglunni $a^2-b^2=(a-b)(a+b)$ og finnum núllstöðvar.', r`(x+2)^2(x-3)(x+3)\ge0 \;\Rightarrow\; x=-2\ (\text{tvöföld}),\; x=3,\; x=-3`),
            s('Formerkjagreining. $(x+2)^2$ er alltaf $\\ge0$, svo það breytir **ekki** formerki við $-2$ (tvöföld núllstöð). Hægra megin við 3 eru allir þættir jákvæðir.'.replace(/\\\\/g, '\\'), r`x>3:\;+,\quad -2<x<3:\;-,\quad -3<x<-2:\;-,\quad x<-3:\;+`),
            s('Við viljum $\\ge0$, svo við tökum jákvæðu bilin og núllstöðvarnar. Núllstöðin $x=-2$ er stök lausn því margfeldið er þar 0.'.replace(/\\\\/g, '\\'), r`x\le-3 \;\text{ eða }\; x=-2 \;\text{ eða }\; x\ge3`)
          ],
          plot: { type: 'sign', roots: ['−3', '−2', '3'], signs: ['+', '−', '−', '+'], sol: [true, false, false, true], inc: [true, true, true], caption: 'x = −2 er stök lausn (tvöföld núllstöð)', alt: 'Formerkjalína' }
        }
      ]
    },
    {
      n: 11, pts: '3 stig', tags: ['Hornafræði'],
      q: 'Finnið hliðina $x$ á myndinni. Skilið svari með tveimur aukastöfum. (Rétthyrndur þríhyrningur með langhlið 8 og horn $37^\\circ$ á móti hliðinni $x$.)'.replace(/\\\\/g, '\\'),
      fig: {
        vb: '0 0 300 170', alt: 'Rétthyrndur þríhyrningur: langhlið 8, horn 37°, mótlæg hlið x',
        svg: '<polygon class="geo" points="30,130 200,130 200,30"/><path class="geo" d="M188 130 v-12 h12"/>' +
          '<text class="geo-t" x="100" y="68">8</text><text class="geo-t i" x="212" y="86">x</text><text class="geo-t" x="58" y="124">37°</text>'
      },
      flag: 'Strikað var yfir þetta verkefni í handskrifuðu lausnunum.',
      parts: [{
        ans: r`$x\approx 4{,}81$`,
        steps: [
          s('Hliðin $x$ er **mótlæg** horninu $37^\\circ$ og við þekkjum **langhliðina** 8. Þá notum við sínus.'.replace(/\\\\/g, '\\'), r`\sin 37^\circ=\frac{x}{8}`),
          s('Margföldum báðum megin með 8. (Reiknirinn stilltur á gráður!)', r`x=8\sin37^\circ\approx 8\cdot0{,}6018=4{,}81`)
        ]
      }]
    },
    {
      n: 12, pts: '3 stig', tags: ['Hornafræði'],
      q: 'Finnið hornið $v$ á myndinni. Skilið svari með tveimur aukastöfum. (Rétthyrndur þríhyrningur með mótlæga skammhlið 4 og aðlæga skammhlið 6.)',
      fig: {
        vb: '0 0 300 170', alt: 'Rétthyrndur þríhyrningur: mótlæg hlið 4, aðlæg hlið 6, horn v',
        svg: '<polygon class="geo" points="30,130 250,130 250,50"/><path class="geo" d="M238 130 v-12 h12"/>' +
          '<text class="geo-t" x="136" y="152">6</text><text class="geo-t" x="262" y="94">4</text><text class="geo-t i" x="62" y="124">v</text>'
      },
      flag: 'Strikað var yfir þetta verkefni í handskrifuðu lausnunum.',
      parts: [{
        ans: r`$v\approx 33{,}69^\circ$`,
        steps: [
          s('Við þekkjum mótlægu hliðina (4) og aðlægu hliðina (6) út frá horninu $v$. Hornafallið sem notar þær er **tangens**.', r`\tan v=\frac{\text{mótlæg}}{\text{aðlæg}}=\frac46`),
          s('Notum $\\tan^{-1}$ á reikninum (gráður).'.replace(/\\\\/g, '\\'), r`v=\tan^{-1}\!\left(\tfrac46\right)\approx 33{,}69^\circ`)
        ]
      }]
    },
    {
      n: 13, pts: '6 stig', tags: ['Sannanir', 'Annars stigs jöfnur'],
      q: 'Sannið að annars stigs jafnan $ax^2+bx+c=0$ hafi tvær lausnir, $x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}$, ef $d=b^2-4ac>0$.'.replace(/\\\\/g, '\\'),
      parts: [{
        ans: r`$x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$, og tvær ólíkar lausnir þegar $d>0$`,
        steps: [
          s('Við byrjum á jöfnunni ($a\\ne0$) og deilum með $a$ svo $x^2$ hafi stuðul 1.'.replace(/\\\\/g, '\\'), r`x^2+\frac{b}{a}x+\frac{c}{a}=0`),
          s('Færum fastann yfir á hægri hlið.', r`x^2+\frac{b}{a}x=-\frac{c}{a}`),
          s('**Fullkomnum ferninginn**: bætum $\\left(\\frac{b}{2a}\\right)^2$ við báðum megin. Þá verður vinstri hliðin ferningur tvíliðu.'.replace(/\\\\/g, '\\'), r`x^2+\frac{b}{a}x+\frac{b^2}{4a^2}=\frac{b^2}{4a^2}-\frac{c}{a}`),
          s('Vinstra megin er $\\left(x+\\frac{b}{2a}\\right)^2$. Hægra megin setjum við á samnefnara $4a^2$.'.replace(/\\\\/g, '\\'), r`\left(x+\frac{b}{2a}\right)^2=\frac{b^2-4ac}{4a^2}`),
          s('Tökum kvaðratrót beggja vegna (munum $\\pm$). Þar sem $\\sqrt{4a^2}=2|a|$ og $\\pm$ nær yfir bæði formerki má skrifa $2a$.'.replace(/\\\\/g, '\\'), r`x+\frac{b}{2a}=\pm\frac{\sqrt{b^2-4ac}}{2a}`),
          s('Einangrum $x$.', r`x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}`),
          s('Ef $d=b^2-4ac>0$ er $\\sqrt d$ jákvæð rauntala, svo $+\\sqrt d$ og $-\\sqrt d$ gefa tvö **ólík** gildi á $x$. Þar með eru lausnirnar tvær. $\\blacksquare$'.replace(/\\\\/g, '\\'), r`x_1=\frac{-b+\sqrt d}{2a}\ne x_2=\frac{-b-\sqrt d}{2a}`)
        ],
        tip: 'Ef $d=0$ er aðeins ein lausn ($x=-\\frac{b}{2a}$) og ef $d<0$ eru engar rauntölulausnir.'.replace(/\\\\/g, '\\')
      }]
    }
  ]
});
