EXAMS.push({
  id: '2024-haust',
  title: 'Haust 2024',
  teacher: 'Þórunn Björk Sigurbjörnsdóttir',
  rules: 'Prófið er 100 stig á 7 blaðsíðum. Athugaðu hvort allar síður eru í prófinu þínu. Ekki fæst fullt fyrir rétt svar ef útreikninga eða rökstuðning vantar þar sem það á við. Skilaðu svari með einum aukastaf þar sem það á við. Leyfileg hjálpargögn eru vasareiknir og formúlublað FG.',
  questions: [
    {
      n: 1, pts: '10 stig', tags: ['Mengi'],
      q: 'Gefin eru mengin $A=\\{-1,0,1,3,4,5\\}$, $B=\\{-1,2,4,5,9\\}$ og $C=\\{0,2,4,6,7,9\\}$ í grunnmenginu $G=\\{-2,-1,0,1,2,3,4,5,6,7,8,9,10\\}$. Ritaðu mengin:'.replace(/\\\\/g, '\\'),
      parts: [
        {
          l: 'a', pts: '2 stig', q: '$B\\setminus A=$'.replace(/\\\\/g, '\\'),
          ans: r`$\{2,9\}$`,
          steps: [
            s('$B\\setminus A$ eru þau stök í $B$ sem eru **ekki** í $A$. Skoðum hvert stak í $B$: $-1$, $4$ og $5$ eru í $A$ og detta út.'.replace(/\\\\/g, '\\'), r`B\setminus A=\{2,9\}`)
          ]
        },
        {
          l: 'b', pts: '2 stig', q: '$A\\cup(B\\cap C)=$'.replace(/\\\\/g, '\\'),
          ans: r`$\{-1,0,1,2,3,4,5,9\}$`,
          steps: [
            s('Innan sviga fyrst: sniðmengi $B\\cap C$ eru stök sem eru í báðum.'.replace(/\\\\/g, '\\'), r`B\cap C=\{2,4,9\}`),
            s('Sammengi með $A$: öll stök sem eru í $A$ eða í $\\{2,4,9\\}$.'.replace(/\\\\/g, '\\'), r`A\cup\{2,4,9\}=\{-1,0,1,2,3,4,5,9\}`)
          ]
        },
        {
          l: 'c', pts: '2 stig', q: '$(A\\cup C)\'=$'.replace(/\\\\/g, '\\'),
          ans: r`$\{-2,8,10\}$`,
          steps: [
            s('Fyrst sammengið.', r`A\cup C=\{-1,0,1,2,3,4,5,6,7,9\}`),
            s('Fyllimengi eru þau stök í $G$ sem eru **ekki** í sammenginu. Úr $G$ vantar $-2$, $8$ og $10$.', r`(A\cup C)'=\{-2,8,10\}`)
          ]
        },
        {
          l: 'd', pts: '2 stig', q: '$\\{x\\in G\\mid |x|<2\\}=$'.replace(/\\\\/g, '\\'),
          ans: r`$\{-1,0,1\}$`,
          steps: [
            s('$|x|<2$ þýðir að $x$ er innan við 2 frá núlli, þ.e. $-2<x<2$. Hér notum við aðeins tölur úr $G$. Takið eftir að $-2$ og $2$ eru **ekki** með (ströng ójafna).'.replace(/\\\\/g, '\\'), r`\{-1,0,1\}`)
          ]
        },
        {
          l: 'e', pts: '2 stig', q: '$\\{x\\in\\mathbb{N}\\mid x\\in A\\}=$'.replace(/\\\\/g, '\\'),
          ans: r`$\{1,3,4,5\}$`,
          steps: [
            s('Þetta eru stök sem eru bæði náttúrlegar tölur ($\\mathbb{N}=\\{1,2,3,\\ldots\\}$ í íslenskum kennslubókum) og í $A$. Tölurnar $-1$ og $0$ eru ekki náttúrlegar tölur og detta út.'.replace(/\\\\/g, '\\'), r`\{1,3,4,5\}`)
          ]
        }
      ]
    },
    {
      n: 2, pts: '4 stig', tags: ['Algildi'],
      q: 'Leystu jöfnuna $|3x+11|=4$.',
      parts: [{
        ans: r`$x=-\tfrac73$ eða $x=-5$`,
        steps: [
          s('Talan inni í algildinu er $4$ eða $-4$.', r`3x+11=4 \quad\text{eða}\quad 3x+11=-4`),
          s('Fyrri: drögum 11 frá og deilum með 3.', r`3x=-7 \;\Rightarrow\; x=-\tfrac73`),
          s('Seinni:', r`3x=-15 \;\Rightarrow\; x=-5`),
          s('Prófun: $|3\\cdot(-5)+11|=|-4|=4$ ✓.'.replace(/\\\\/g, '\\'), r`x=-\tfrac73 \;\text{eða}\; x=-5`)
        ]
      }]
    },
    {
      n: 3, pts: '4 stig', tags: ['Ójöfnur'],
      q: 'Leystu ójöfnuna $14-3(2x-1)\\ge5+2(4-3x)$.'.replace(/\\\\/g, '\\'),
      parts: [{
        ans: r`$x\in\mathbb{R}$ (allar rauntölur)`,
        steps: [
          s('Margföldum inn í svigana. Gættu að $-3\\cdot(-1)=+3$.'.replace(/\\\\/g, '\\'), r`14-6x+3\ge5+8-6x`),
          s('Leggjum saman tölurnar á hvorri hlið.', r`17-6x\ge13-6x`),
          s('Bætum $6x$ við báðum megin. $x$ hverfur alveg.', r`17\ge13`),
          s('Þetta er **alltaf satt**, óháð $x$. Því er hver einasta rauntala lausn.', r`L=\mathbb{R}`)
        ],
        tip: 'Ef $x$ hverfur og eftir stendur sönn staðhæfing eru allar tölur lausn. Ef staðhæfingin væri röng (t.d. $17\\le13$) væri engin lausn.'.replace(/\\\\/g, '\\')
      }]
    },
    {
      n: 4, pts: '6 stig', tags: ['Ójöfnur'],
      q: 'Leystu ójöfnuna $x-6\\le3x+2<\\dfrac{2x-7}{2}$. Sýndu lausnina á talnalínu og skilaðu lokasvari með biltáknum.'.replace(/\\\\/g, '\\'),
      parts: [{
        ans: r`$\left[-4,\ -\tfrac{11}{4}\right[$`,
        steps: [
          s('Skiptum í tvær ójöfnur sem báðar þurfa að gilda.', r`x-6\le3x+2 \quad\text{og}\quad 3x+2<\frac{2x-7}{2}`),
          s('**Fyrri:** drögum $x$ og 2 frá báðum megin. Deilum með 2 (jákvæð).', r`-8\le2x \;\Rightarrow\; x\ge-4`),
          s('**Seinni:** margföldum báðar hliðar með 2.', r`6x+4<2x-7`),
          s('Drögum $2x$ og 4 frá. Deilum með 4.', r`4x<-11 \;\Rightarrow\; x<-\tfrac{11}{4}=-2{,}75`),
          s('Báðar þurfa að gilda:', r`-4\le x<-\tfrac{11}{4}`)
        ],
        plot: { type: 'numline', min: -6, max: 0, segs: [{ a: -4, ac: true, b: -2.75, bc: false }], ticks: [-6, -5, -4, -3, { x: -2.75, l: '−11/4' }, -2, -1, 0], alt: '−4 ≤ x < −11/4' }
      }]
    },
    {
      n: 5, tags: ['Línur'],
      q: 'Gefnir eru punktarnir $A=(-1,30)$ og $B=(9,-10)$.',
      parts: [
        {
          l: 'a', pts: '2 stig', q: 'Reiknaðu fjarlægðina á milli punktanna $A$ og $B$.',
          ans: r`$d=\sqrt{1700}\approx41{,}2$`,
          steps: [
            s('Fjarlægðarformúlan:', r`d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}`),
            s('Mismunur $x$: $9-(-1)=10$. Mismunur $y$: $-10-30=-40$.', r`d=\sqrt{10^2+(-40)^2}=\sqrt{100+1600}=\sqrt{1700}`),
            s('Með einum aukastaf (eins og stendur í leiðbeiningum prófsins):', r`d\approx41{,}2`)
          ]
        },
        {
          l: 'b', pts: '5 stig', q: 'Finndu jöfnu línu sem liggur um punktana $A$ og $B$. Skilaðu svari á skurðhallaformi, þ.e. $y=hx+k$.',
          ans: r`$y=-4x+26$`,
          steps: [
            s('Hallatala:', r`h=\frac{-10-30}{9-(-1)}=\frac{-40}{10}=-4`),
            s('Punkt-hallaformúla með $B=(9,-10)$. Athugaðu að $y-(-10)=y+10$.', r`y+10=-4(x-9)`),
            s('Margföldum inn í svigann og drögum 10 frá.', r`y+10=-4x+36 \;\Rightarrow\; y=-4x+26`),
            s('Prófun með $A$: $-4\\cdot(-1)+26=30$ ✓.'.replace(/\\\\/g, '\\'), r`y=-4x+26`)
          ]
        }
      ]
    },
    {
      n: 6, tags: ['Línur'],
      q: 'Gefin er lína $l$ með jöfnu $4x+5y=25$.',
      parts: [
        {
          l: 'a', pts: '6 stig', q: 'Finndu hallatölu línunnar $l$ og skurðpunkta hennar við ása hnitakerfisins.',
          ans: r`$h=-\tfrac45$; $y$-ás: $(0,5)$; $x$-ás: $(6{,}25;\ 0)$`,
          steps: [
            s('Einangrum $y$: drögum $4x$ frá og deilum með 5.', r`5y=25-4x \;\Rightarrow\; y=-\tfrac45x+5`),
            s('Hallatalan er stuðullinn við $x$ og $5$ er $y$-skurðurinn.', r`h=-\tfrac45,\qquad (0,5)`),
            s('Skurður við $x$-ás: setjum $y=0$.', r`0=-\tfrac45x+5 \;\Rightarrow\; \tfrac45x=5`),
            s('Margföldum með $\\frac54$ (eða deilum með $\\frac45$).'.replace(/\\\\/g, '\\'), r`x=5\cdot\tfrac54=6{,}25 \;\Rightarrow\; (6{,}25;\,0)`)
          ]
        },
        {
          l: 'b', pts: '2 stig', q: 'Teiknaðu línuna $l$ í hnitakerfið. Mundu að merkja og kvarða ása hnitakerfisins.',
          ans: r`Bein lína í gegnum $(0,5)$ og $(6{,}25;0)$`,
          steps: [
            s('Tveir punktar nægja til að teikna beina línu og við höfum þegar fundið báða ásskurðina úr lið a.', r`(0,5)\quad\text{og}\quad(6{,}25;\,0)`),
            s('Merkjum punktana, tengjum þá með reglustiku og lengjum línuna í báðar áttir. Hún hallar niður til hægri því $h<0$. Góður þriðji punktur til kontrólls: $x=-5\\Rightarrow y=9$.'.replace(/\\\\/g, '\\'), r`y=-\tfrac45x+5`)
          ],
          plot: {
            type: 'graph', xmin: -8, xmax: 12, ymin: -4, ymax: 11, xstep: 2, ystep: 2,
            fns: [{ f: '(25-4*x)/5' }],
            points: [{ x: 0, y: 5, label: '(0, 5)', dx: 8, dy: -6 }, { x: 6.25, y: 0, label: '(6,25; 0)', dx: 7, dy: -8 }],
            alt: 'Línan 4x + 5y = 25'
          }
        },
        {
          l: 'c', pts: '3 stig', q: 'Er punkturinn $(50,-35)$ á línunni $l$? Rökstyddu svar þitt með útreikningi.',
          ans: r`Já, punkturinn er á línunni`,
          steps: [
            s('Setjum $x=50$ og $y=-35$ í vinstri hlið jöfnunnar $4x+5y=25$.', r`4\cdot50+5\cdot(-35)=200-175=25`),
            s('Vinstri hliðin er 25, sem er sama og hægri hliðin. Jafnan stenst, svo punkturinn er á línunni.', r`25=25 \;\checkmark`)
          ]
        },
        {
          l: 'd', pts: '5 stig', q: 'Finndu jöfnu línu sem er hornrétt á línuna $l$ og liggur um punktinn $(16,-7)$. Skilaðu svari á skurðhallaformi, þ.e. $y=hx+k$.',
          ans: r`$y=\tfrac54x-27$`,
          steps: [
            s('Hallatala $l$ er $-\\frac45$. Hornrétt lína hefur hallatölu sem er brotið snúið við með öfugu formerki.'.replace(/\\\\/g, '\\'), r`h_2=-\frac{1}{-\frac45}=\frac54`),
            s('Punkt-hallaformúla með $(16,-7)$.', r`y+7=\tfrac54(x-16)`),
            s('Margföldum inn í svigann: $\\frac54\\cdot16=20$.'.replace(/\\\\/g, '\\'), r`y+7=\tfrac54x-20`),
            s('Drögum 7 frá.', r`y=\tfrac54x-27`)
          ]
        }
      ]
    },
    {
      n: 7, pts: '6 stig', tags: ['Annars stigs jöfnur'],
      q: 'Leystu jöfnurnar:',
      parts: [
        {
          l: 'a', q: '$x^2+3x-40=0$',
          ans: r`$x=-8$ eða $x=5$`,
          steps: [
            s('Þáttum: tvær tölur með margfeldi $-40$ og summu $3$. Það eru $8$ og $-5$.', r`(x+8)(x-5)=0`),
            s('Núllregla.', r`x=-8 \quad\text{eða}\quad x=5`)
          ]
        },
        {
          l: 'b', q: '$(x+1)^2=5$',
          ans: r`$x=-1\pm\sqrt5$`,
          steps: [
            s('Svigi í öðru veldi stendur einn. Tökum kvaðratrót beggja vegna og munum plús/mínus.', r`x+1=\pm\sqrt5`),
            s('Drögum 1 frá.', r`x=-1\pm\sqrt5`),
            s('Tölulega: $x\\approx1{,}24$ eða $x\\approx-3{,}24$.'.replace(/\\\\/g, '\\'), r`x\approx1{,}2 \;\text{eða}\; x\approx-3{,}2`)
          ],
          tip: 'Ef rótin er sett báðum megin ($\\sqrt{(x+1)^2}=\\sqrt5$) fæst $|x+1|=\\sqrt5$, sem gefur sömu tvær lausnir.'.replace(/\\\\/g, '\\')
        }
      ]
    },
    {
      n: 8, pts: '10 stig', tags: ['Rótarjöfnur', 'Annars stigs jöfnur'],
      q: 'Leystu jöfnurnar:',
      parts: [
        {
          l: 'a', q: '$\\sqrt{2x-3}=x-3$'.replace(/\\\\/g, '\\'),
          ans: r`$x=6$`,
          steps: [
            s('Rótin er einangruð. Hefjum báðar hliðar í annað veldi. $(x-3)^2=x^2-6x+9$.', r`2x-3=x^2-6x+9`),
            s('Færum allt yfir á eina hlið.', r`0=x^2-8x+12`),
            s('Þáttum: margfeldi 12 og summa $-8$: $-6$ og $-2$.', r`0=(x-6)(x-2) \;\Rightarrow\; x=6 \text{ eða } x=2`),
            s('**Prófun.** $x=6$: $\\sqrt{9}=3$ og $6-3=3$ ✓.'.replace(/\\\\/g, '\\'), r`x=6:\;\sqrt{12-3}=3=6-3 \;\checkmark`),
            s('$x=2$: $\\sqrt{1}=1$ en $2-3=-1$. Fölsk lausn.'.replace(/\\\\/g, '\\'), r`x=2:\;\sqrt{4-3}=1\ne-1 \;\;\times`)
          ]
        },
        {
          l: 'b', q: '$x^4-3x^2-10=0$',
          ans: r`$x=\sqrt5$ eða $x=-\sqrt5$`,
          steps: [
            s('Jafnan hefur aðeins $x^4$ og $x^2$. Setjum $u=x^2$, þá er $u^2=x^4$.', r`u^2-3u-10=0`),
            s('Þáttum: margfeldi $-10$ og summa $-3$: $-5$ og $2$.', r`(u-5)(u+2)=0 \;\Rightarrow\; u=5 \text{ eða } u=-2`),
            s('Förum aftur í $x$ með $x^2=u$. $x^2=5$ gefur $x=\\pm\\sqrt5$.'.replace(/\\\\/g, '\\'), r`x^2=5 \;\Rightarrow\; x=\pm\sqrt5`),
            s('$x^2=-2$ hefur enga rauntölulausn, því ferningur rauntölu er aldrei neikvæður.', r`x^2=-2 \;\Rightarrow\; \text{engin lausn}`)
          ]
        }
      ]
    },
    {
      n: 9, tags: ['Fleygbogar'],
      q: 'Gefinn er fleygbogi $y=x^2+6x+4$.',
      parts: [
        {
          l: 'a', pts: '3 stig', q: 'Finndu skurðpunkta fleygbogans við ása hnitakerfisins.',
          ans: r`$y$-ás: $(0,4)$; $x$-ás: $(-3+\sqrt5,\,0)$ og $(-3-\sqrt5,\,0)$`,
          steps: [
            s('Skurður við $y$-ás: $x=0$.', r`y=0^2+6\cdot0+4=4 \;\Rightarrow\; (0,4)`),
            s('Skurður við $x$-ás: $y=0$. Jafnan $x^2+6x+4=0$ þáttast ekki með heilum tölum, svo við notum lausnarformúluna með $a=1$, $b=6$, $c=4$.', r`x=\frac{-6\pm\sqrt{6^2-4\cdot1\cdot4}}{2\cdot1}=\frac{-6\pm\sqrt{20}}{2}`),
            s('Einföldum: $\\sqrt{20}=\\sqrt{4\\cdot5}=2\\sqrt5$. Deilum öllu með 2.'.replace(/\\\\/g, '\\'), r`x=\frac{-6\pm2\sqrt5}{2}=-3\pm\sqrt5`),
            s('Tölulega $x\\approx-0{,}76$ og $x\\approx-5{,}24$.'.replace(/\\\\/g, '\\'), r`(-3+\sqrt5,\,0)\approx(-0{,}76;\,0),\qquad(-3-\sqrt5,\,0)\approx(-5{,}24;\,0)`)
          ]
        },
        {
          l: 'b', pts: '2 stig', q: 'Finndu jöfnu samhverfuássins.',
          ans: r`$x=-3$`,
          steps: [
            s('Samhverfuás er lóðrétt lína $x=-\\frac{b}{2a}$.'.replace(/\\\\/g, '\\'), r`x=-\frac{6}{2\cdot1}=-3`),
            s('Athugaðu að þetta er einmitt mitt á milli núllstöðvanna $-3\\pm\\sqrt5$.'.replace(/\\\\/g, '\\'), r`x=-3`)
          ]
        },
        {
          l: 'c', pts: '2 stig', q: 'Finndu **hnit** hæsta eða lægsta punkts (botn- eða topppunkts) fleygbogans.',
          ans: r`Botnpunktur $(-3,\,-5)$`,
          steps: [
            s('$x$-hnit topp-/botnpunkts er það sama og samhverfuásinn, $x=-3$. Setjum það í jöfnuna.', r`y=(-3)^2+6\cdot(-3)+4=9-18+4=-5`),
            s('Þar sem $a=1>0$ opnast fleygboginn upp, svo þetta er **botnpunktur**.', r`(-3,\,-5)`)
          ]
        },
        {
          l: 'd', pts: '3 stig', q: 'Teiknaðu feril fleygbogans í hnitakerfið. Notaðu a.m.k. 5 góða punkta og merktu þá inn í hnitakerfið.',
          ans: r`Fleygbogi með botnpunkt $(-3,-5)$ sem sker $y$-ás í $(0,4)$`,
          steps: [
            s('Búum til gildistöflu. Veljum $x$-gildi báðum megin við samhverfuásinn $x=-3$, svo við fáum samhverfa punkta.', r`\begin{array}{c|ccccccc} x & -6 & -5 & -4 & -3 & -2 & -1 & 0 & 1\\ \hline y & 4 & -1 & -4 & -5 & -4 & -1 & 4 & 11\end{array}`),
            s('Dæmi um útreikning: $x=-2$ gefur $4-12+4=-4$ og $x=1$ gefur $1+6+4=11$.', r`y(-2)=(-2)^2+6(-2)+4=-4`),
            s('Merkjum punktana og drögum mjúkan feril. Ferillinn er samhverfur um $x=-3$.', r`\text{botnpunktur } (-3,-5)`)
          ],
          plot: {
            type: 'graph', xmin: -8, xmax: 3, ymin: -7, ymax: 13, xstep: 1, ystep: 2,
            fns: [{ f: 'x*x+6*x+4' }], vlines: [{ x: -3, label: 'x = −3' }],
            points: [{ x: -6, y: 4 }, { x: -5, y: -1 }, { x: -4, y: -4 }, { x: -3, y: -5, label: '(−3, −5)', dx: 8, dy: 14 }, { x: -2, y: -4 }, { x: -1, y: -1 }, { x: 0, y: 4, label: '(0, 4)', dx: 8, dy: 4 }, { x: 1, y: 11 }],
            alt: 'Fleygboginn y = x² + 6x + 4'
          }
        }
      ]
    },
    {
      n: 10, pts: '5 stig', tags: ['Fleygbogar', 'Línur'],
      q: 'Reiknaðu skurðpunkta fleygbogans $y=x^2+6x+4$ og línunnar $y=4-10x$.',
      parts: [{
        ans: r`$(0,\,4)$ og $(-16,\,164)$`,
        steps: [
          s('Í skurðpunkti hafa ferlarnir sama $y$. Setjum hægri hliðarnar jafnar.', r`x^2+6x+4=4-10x`),
          s('Bætum $10x$ við og drögum 4 frá báðum megin.', r`x^2+16x=0`),
          s('Tökum $x$ út fyrir sviga. Ekki deila með $x$ (við myndum tapa lausn).', r`x(x+16)=0 \;\Rightarrow\; x=0 \text{ eða } x=-16`),
          s('Finnum $y$ með línunni (einfaldari jafna): $y=4-10x$.', r`y_1=4-10\cdot0=4 \qquad y_2=4-10\cdot(-16)=164`),
          s('Skurðpunktarnir:', r`(0,\,4)\quad\text{og}\quad(-16,\,164)`)
        ]
      }]
    },
    {
      n: 11, pts: '3 stig', tags: ['Margliður'],
      q: 'Deildu $\\dfrac{2x^3-14x+9}{x+3}$.'.replace(/\\\\/g, '\\'),
      parts: [{
        ans: r`$2x^2-6x+4-\dfrac{3}{x+3}$`,
        steps: [
          s('Skrifum teljarann með öllum veldum: $2x^3+0x^2-14x+9$. Þar sem nefnarinn er $x+3=x-(-3)$ getum við notað samþætta deilingu með $-3$.', r`\begin{array}{r|rrrr} -3 & 2 & 0 & -14 & 9\\ & & -6 & 18 & -12\\ \hline & 2 & -6 & 4 & -3\end{array}`),
          s('Neðri línan eru stuðlar kvótans ($2x^2-6x+4$) og síðasta talan, $-3$, er afgangurinn.', r`\frac{2x^3-14x+9}{x+3}=2x^2-6x+4+\frac{-3}{x+3}`),
          s('Staðfesting með venjulegri deilingu: $2x^3\\div x=2x^2$; $2x^2(x+3)=2x^3+6x^2$; afgangur $-6x^2-14x$; næst $-6x$; $-6x(x+3)=-6x^2-18x$; afgangur $4x+9$; næst $4$; $4(x+3)=4x+12$; afgangur $-3$.'.replace(/\\\\/g, '\\'), r`2x^2-6x+4-\frac{3}{x+3}`)
        ]
      }]
    },
    {
      n: 12, pts: '4 stig', tags: ['Margliður'],
      q: 'Þegar $x-k$ er deilt í margliðuna $P(x)=x^2+x+2$ er afgangurinn 4. Hvert er gildi tölunnar $k$?',
      parts: [{
        ans: r`$k=-2$ eða $k=1$`,
        steps: [
          s('Leifareglan: afgangurinn við deilingu með $x-k$ er $P(k)$.', r`P(k)=k^2+k+2`),
          s('Afgangurinn á að vera 4.', r`k^2+k+2=4`),
          s('Drögum 4 frá svo hægri hliðin verði 0.', r`k^2+k-2=0`),
          s('Þáttum: margfeldi $-2$ og summa $1$: tölurnar $2$ og $-1$.', r`(k+2)(k-1)=0 \;\Rightarrow\; k=-2 \text{ eða } k=1`)
        ]
      }]
    },
    {
      n: 13, pts: '6 stig', tags: ['Margliður'],
      q: 'Notaðu heiltölureglu, leifareglu og margliðudeilingu til að þátta og finna **núllstöðvar** margliðunnar $P(x)=x^3-4x^2-11x-6$.',
      parts: [{
        ans: r`$x=-1$ (tvöföld núllstöð) og $x=6$`,
        steps: [
          s('Heiltölureglan: heil núllstöð deilir fastaliðnum $-6$. Mögulegar: $\\pm1,\\pm2,\\pm3,\\pm6$. Prófum $x=-1$.'.replace(/\\\\/g, '\\'), r`P(-1)=-1-4+11-6=0 \;\checkmark`),
          s('Samkvæmt leifareglu er $(x+1)$ þáttur. Deilum með samþættri deilingu með $-1$.', r`\begin{array}{r|rrrr} -1 & 1 & -4 & -11 & -6\\ & & -1 & 5 & 6\\ \hline & 1 & -5 & -6 & 0\end{array}`),
          s('Útkoman er $x^2-5x-6$. Þáttum: margfeldi $-6$ og summa $-5$: $-6$ og $1$.', r`P(x)=(x+1)(x^2-5x-6)=(x+1)(x+1)(x-6)`),
          s('Núllstöðvarnar eru því $-1$ (kemur fyrir tvisvar) og $6$.', r`x=-1,\qquad x=6`)
        ]
      }]
    },
    {
      n: 14, pts: '6 stig', tags: ['Ójöfnur', 'Formerkjagreining'],
      q: 'Leystu ójöfnuna $x(x^2-16)\\le0$ með **formerkjagreiningu** og skilaðu svarinu með mengjatáknum.'.replace(/\\\\/g, '\\'),
      parts: [{
        ans: r`$\{x\in\mathbb{R}\mid x\le-4 \ \vee\ 0\le x\le4\}$`,
        steps: [
          s('Þáttum $x^2-16$ með $a^2-b^2=(a-b)(a+b)$.', r`x(x-4)(x+4)\le0`),
          s('Núllstöðvar:', r`x=0,\qquad x=4,\qquad x=-4`),
          s('Lengst til hægri ($x>4$) eru allir þættir jákvæðir, svo margfeldið er jákvætt. Formerkið víxlast við hverja núllstöð til vinstri.', r`x>4:\;+ \qquad 0<x<4:\;- \qquad -4<x<0:\;+ \qquad x<-4:\;-`),
          s('Við viljum $\\le0$: neikvæðu bilin **og** núllstöðvarnar.'.replace(/\\\\/g, '\\'), r`x\le-4 \quad\text{eða}\quad 0\le x\le4`)
        ],
        plot: { type: 'sign', roots: ['−4', '0', '4'], signs: ['−', '+', '−', '+'], sol: [true, false, true, false], inc: [true, true, true], alt: 'Formerkjalína' }
      }]
    },
    {
      n: 15, pts: '3 stig', tags: ['Fleygbogar', 'Annars stigs jöfnur'],
      q: 'Á myndinni má sjá fleygboga $y=ax^2+bx+c$ með greini $d=b^2-4ac$. Hvaða ályktun má draga af myndinni um **formerki** stuðlanna $a$, $c$ og $d$? Rökstyddu svar þitt.',
      fig: {
        type: 'graph', plain: true, xmin: -5, xmax: 3.5, ymin: -3, ymax: 6.2,
        fns: [{ f: '-(x+3)*(x-1)' }], w: 400, h: 300, alt: 'Fleygbogi sem opnast niður og sker x-ásinn tvisvar'
      },
      parts: [{
        ans: r`$a<0$, $c>0$ og $d>0$`,
        steps: [
          s('**Stuðullinn $a$:** hann ræður í hvaða átt fleygboginn opnast. Hann opnast **niður** (hefur topp), svo $a<0$.', r`a<0`),
          s('**Stuðullinn $c$:** $c$ er $y$-hnit skurðpunktsins við $y$-ásinn, því $y(0)=c$. Ferillinn sker $y$-ásinn **fyrir ofan** $x$-ásinn, svo $c>0$.', r`c=y(0)>0`),
          s('**Greinirinn $d=b^2-4ac$:** hann segir til um fjölda núllstöðva. Ferillinn sker $x$-ásinn í **tveimur** punktum, sem gerist aðeins þegar $d>0$.', r`d>0`)
        ],
        tip: 'Greinirinn: $d>0$ tvær núllstöðvar, $d=0$ ein (ferillinn snertir ásinn), $d<0$ engin (ferillinn sker ekki ásinn).',
        note: 'Í handskrifuðu lausninni stendur einnig $b>0$, en spurt er um $a$, $c$ og $d$. Fyrir þessa mynd er hágildið vinstra megin við $y$-ásinn og $a<0$, svo samhverfuásinn $x=-\\frac{b}{2a}<0$ gefur $b<0$ (ekki $b>0$).'
      }]
    }
  ]
});
