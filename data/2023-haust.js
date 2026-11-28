EXAMS.push({
  id: '2023-haust',
  title: 'Haust 2023',
  teacher: 'Anna Sigríður Brynjarsdóttir',
  rules: 'Prófið er 100 stig á 7 blaðsíðum. Athugaðu hvort allar síður eru í prófinu þínu. Ekki fæst fullt fyrir rétt svar ef útreikninga eða rökstuðning vantar þar sem það á við. Skilaðu svari með einum aukastaf þar sem það á við. Leyfileg hjálpargögn eru vasareiknir og formúlublað FG.',
  questions: [
    {
      n: 1, pts: '6 stig', tags: ['Mengi'],
      q: '$G=\\{2,3,4,9,12\\}$ er grunnmengið. $A$ er mengi þeirra talna í $G$ sem 2 gengur upp í, $B$ er mengi þeirra talna sem 3 gengur upp í og $C$ er mengi þeirra talna sem bæði 2 og 3 ganga upp í. Ritaðu mengin:'.replace(/\\\\/g, '\\'),
      idea: 'Byrjaðu á að skrifa upp mengin $A$, $B$ og $C$ sjálf. Notaðu síðan Venn-mynd eða skrifaðu hvert skref niður — innan sviga fyrst.',
      parts: [
        {
          l: 'a', q: '$A\\cap C\'=$'.replace(/\\\\/g, '\\'),
          ans: r`$\{2,4\}$`,
          steps: [
            s('"2 gengur upp í" þýðir að talan sé deilanleg með 2. Skoðum hverja tölu í $G$.', r`A=\{2,4,12\},\quad B=\{3,9,12\},\quad C=\{12\}`),
            s('Fyllimengi $C\'$: allt í $G$ sem er **ekki** í $C$.', r`C'=\{2,3,4,9\}`),
            s('Sniðmengið $A\\cap C\'$: stök sem eru í báðum.'.replace(/\\\\/g, '\\'), r`A\cap C'=\{2,4,12\}\cap\{2,3,4,9\}=\{2,4\}`)
          ]
        },
        {
          l: 'b', q: '$A\\cup(B\\setminus C)=$'.replace(/\\\\/g, '\\'),
          ans: r`$\{2,3,4,9,12\}$`,
          steps: [
            s('Innan sviga: $B\\setminus C$ eru stök í $B$ sem eru ekki í $C$. Taka 12 út úr $B$.'.replace(/\\\\/g, '\\'), r`B\setminus C=\{3,9\}`),
            s('Sammengi: allt sem er í $A$ **eða** $\\{3,9\\}$.'.replace(/\\\\/g, '\\'), r`A\cup\{3,9\}=\{2,4,12\}\cup\{3,9\}=\{2,3,4,9,12\}`)
          ]
        },
        {
          l: 'c', q: '$(A\\cup B)\'=$'.replace(/\\\\/g, '\\'),
          ans: r`$\{\ \}$ (tómamengið)`,
          steps: [
            s('Sammengið $A\\cup B$ fyrst.'.replace(/\\\\/g, '\\'), r`A\cup B=\{2,4,12\}\cup\{3,9,12\}=\{2,3,4,9,12\}`),
            s('Þetta eru **öll** stökin í $G$, svo ekkert er eftir í fyllimenginu.', r`(A\cup B)'=\{\ \}=\varnothing`)
          ]
        }
      ]
    },
    {
      n: 2, pts: '2 stig', tags: ['Mengi'],
      q: 'Gerðu grein fyrir eftirfarandi mengi $A=\\{x\\in\\mathbb{Q}\\mid x^2=\\tfrac94\\}$.'.replace(/\\\\/g, '\\'),
      parts: [{
        ans: r`$A=\left\{-\tfrac32,\ \tfrac32\right\}$`,
        steps: [
          s('Mengið inniheldur þær ræðar tölur $x$ sem uppfylla $x^2=\\frac94$. Tökum kvaðratrót, munum plús og mínus.'.replace(/\\\\/g, '\\'), r`x=\pm\sqrt{\tfrac94}=\pm\tfrac32`),
          s('Báðar tölurnar eru ræðar (brot), svo báðar eru í $\\mathbb{Q}$.'.replace(/\\\\/g, '\\'), r`A=\left\{-\tfrac32,\ \tfrac32\right\}`)
        ]
      }]
    },
    {
      n: 3, pts: '4 stig', tags: ['Algildi'],
      q: 'Leystu jöfnuna $|5-2x|=3$.',
      parts: [{
        ans: r`$x=1$ eða $x=4$`,
        steps: [
          s('Talan inni í algildinu er annaðhvort $3$ eða $-3$ (báðar eru í fjarlægð 3 frá núlli).', r`5-2x=3 \quad\text{eða}\quad 5-2x=-3`),
          s('Fyrri: drögum 5 frá og deilum með $-2$.', r`-2x=-2 \;\Rightarrow\; x=1`),
          s('Seinni:', r`-2x=-8 \;\Rightarrow\; x=4`),
          s('Prófun: $|5-2|=3$ ✓ og $|5-8|=|-3|=3$ ✓.', r`x=1 \;\text{eða}\; x=4`)
        ]
      }]
    },
    {
      n: 4, tags: ['Línur'],
      q: 'Gefnar eru línurnar $l_1\\!: x-2y-3=0$ og $l_2\\!: 2x-y=0$.'.replace(/\\\\/g, '\\'),
      parts: [
        {
          l: 'a', pts: '4 stig', q: 'Eru línurnar hornréttar hvor á aðra? Rökstyddu svar þitt með útreikningi.',
          ans: r`Nei, því $h_1\cdot h_2=1\ne-1$`,
          steps: [
            s('Línur eru hornréttar ef margfeldi hallatalnanna er $-1$. Finnum því hallatölurnar með því að einangra $y$.', r`h_1\cdot h_2=-1`),
            s('$l_1$: $x-2y-3=0 \\Rightarrow 2y=x-3 \\Rightarrow y=\\frac12x-\\frac32$.'.replace(/\\\\/g, '\\'), r`h_1=\tfrac12`),
            s('$l_2$: $2x-y=0\\Rightarrow y=2x$.'.replace(/\\\\/g, '\\'), r`h_2=2`),
            s('Margfeldið er 1, ekki $-1$. Línurnar eru því **ekki** hornréttar.', r`\tfrac12\cdot2=1\ne-1`)
          ]
        },
        {
          l: 'b', pts: '4 stig', q: 'Finndu skurðpunkta $l_1$ við ása hnitakerfisins.',
          ans: r`$y$-ás: $\left(0,-\tfrac32\right)$; $x$-ás: $(3,0)$`,
          steps: [
            s('Skurður við $y$-ás ($x=0$): úr $y=\\frac12x-\\frac32$ fæst $y=-\\frac32$.'.replace(/\\\\/g, '\\'), r`\left(0,\,-\tfrac32\right)`),
            s('Skurður við $x$-ás ($y=0$): setjum $y=0$ í upphaflegu jöfnuna.', r`x-2\cdot0-3=0 \;\Rightarrow\; x=3`),
            s('Skurðpunkturinn við $x$-ás:', r`(3,\,0)`)
          ]
        },
        {
          l: 'c', pts: '4 stig', q: 'Finndu skurðpunkt línanna tveggja.',
          ans: r`$(-1,\,-2)$`,
          steps: [
            s('Úr $l_2$ vitum við að $y=2x$. Setjum það í $l_1$ (innsetningaraðferð).', r`x-2\cdot(2x)-3=0`),
            s('Einföldum: $x-4x=-3x$.', r`-3x-3=0 \;\Rightarrow\; -3x=3 \;\Rightarrow\; x=-1`),
            s('Finnum $y$ með $y=2x$.', r`y=2\cdot(-1)=-2`),
            s('Skurðpunkturinn:', r`(-1,\,-2)`)
          ]
        },
        {
          l: 'd', pts: '2 stig', q: 'Er punkturinn $\\left(-100;\\dfrac{103}{2}\\right)$ á línu $l_1$? Rökstyddu svar þitt með útreikningi.'.replace(/\\\\/g, '\\'),
          ans: r`Nei, punkturinn er ekki á $l_1$`,
          steps: [
            s('Setjum $x=-100$ og $y=\\frac{103}{2}$ í $l_1$. Ef jafnan stenst er punkturinn á línunni.'.replace(/\\\\/g, '\\'), r`x-2y-3=-100-2\cdot\tfrac{103}{2}-3`),
            s('$2\\cdot\\frac{103}{2}=103$.'.replace(/\\\\/g, '\\'), r`-100-103-3=-206`),
            s('Niðurstaðan er $-206$ en á að vera 0. Jafnan stenst ekki, svo punkturinn er ekki á línunni.', r`-206\ne0`)
          ]
        },
        {
          l: 'e', pts: '3 stig', q: 'Finndu jöfnu línu sem er samsíða línunni $l_2$ og fer í gegnum punktinn $(-18,12)$.',
          ans: r`$y=2x+48$`,
          steps: [
            s('Samsíða línur hafa sömu hallatölu. Hallatala $l_2$ er $2$.', r`h=2`),
            s('Punkt-hallaformúla með $(-18,12)$. Athugaðu að $x-(-18)=x+18$.', r`y-12=2(x+18)`),
            s('Margföldum inn í svigann og bætum 12 við.', r`y=2x+36+12=2x+48`)
          ]
        }
      ]
    },
    {
      n: 5, pts: '6 stig', tags: ['Ójöfnur'],
      q: 'Leystu ójöfnuna $\\dfrac{x}{2}-2\\le1-\\dfrac{3x-2}{4}<1+x$. Sýndu lausnina á talnalínu og skilaðu lokasvari með biltáknum.'.replace(/\\\\/g, '\\'),
      parts: [{
        ans: r`$\left]\tfrac27,\ \tfrac{14}{5}\right]$`,
        steps: [
          s('Skiptum í tvær ójöfnur sem báðar þurfa að gilda.', r`\frac{x}{2}-2\le1-\frac{3x-2}{4} \quad\text{og}\quad 1-\frac{3x-2}{4}<1+x`),
          s('**Fyrri:** margföldum alla liði með 4. Fyrir framan brotið er mínus, svo $-(3x-2)=-3x+2$.', r`2x-8\le4-(3x-2)=6-3x`),
          s('Bætum $3x$ og 8 við báðum megin og deilum með 5.', r`5x\le14 \;\Rightarrow\; x\le\tfrac{14}{5}=2{,}8`),
          s('**Seinni:** margföldum með 4.', r`4-(3x-2)<4+4x \;\Rightarrow\; 6-3x<4+4x`),
          s('Bætum $3x$ við og drögum 4 frá. Deilum svo með 7.', r`2<7x \;\Rightarrow\; x>\tfrac27`),
          s('Báðar þurfa að gilda: $x>\\frac27$ og $x\\le\\frac{14}{5}$.'.replace(/\\\\/g, '\\'), r`\tfrac27<x\le\tfrac{14}{5}`)
        ],
        plot: { type: 'numline', min: -1, max: 4, segs: [{ a: 2 / 7, ac: false, b: 2.8, bc: true }], ticks: [-1, 0, 1, { x: 2 / 7, l: '2/7' }, 2, { x: 2.8, l: '14/5' }, 3, 4], alt: '2/7 < x ≤ 14/5' }
      }]
    },
    {
      n: 6, pts: '5 stig', tags: ['Rótarjöfnur', 'Annars stigs jöfnur'],
      q: 'Leystu dulbúna annars stigs jöfnu $2+\\sqrt{x+2}=x$.'.replace(/\\\\/g, '\\'),
      parts: [{
        ans: r`$x=\dfrac{5+\sqrt{17}}{2}\approx4{,}56$`,
        steps: [
          s('Einangrum rótina: drögum 2 frá báðum megin.', r`\sqrt{x+2}=x-2`),
          s('Hefjum báðar hliðar í annað veldi. $(x-2)^2=x^2-4x+4$.', r`x+2=x^2-4x+4`),
          s('Færum allt yfir á eina hlið.', r`0=x^2-5x+2`),
          s('Þetta þáttast ekki, svo við notum lausnarformúluna með $a=1$, $b=-5$, $c=2$.', r`x=\frac{5\pm\sqrt{25-8}}{2}=\frac{5\pm\sqrt{17}}{2}`),
          s('**Prófun.** Fyrir $x=\\frac{5-\\sqrt{17}}{2}\\approx0{,}44$ er hægri hliðin $x-2<0$ en rót er aldrei neikvæð. Þetta er fölsk lausn.'.replace(/\\\\/g, '\\'), r`x=\tfrac{5-\sqrt{17}}{2}\approx0{,}44:\;\sqrt{2{,}44}\approx1{,}56\ne-1{,}56 \;\;\times`),
          s('Fyrir $x=\\frac{5+\\sqrt{17}}{2}\\approx4{,}56$: $\\sqrt{6{,}56}\\approx2{,}56$ og $4{,}56-2=2{,}56$ ✓.'.replace(/\\\\/g, '\\'), r`x=\tfrac{5+\sqrt{17}}{2}`)
        ]
      }]
    },
    {
      n: 7, pts: '4 stig', tags: ['Margliður'],
      q: 'Reiknaðu gildi $a$ og $b$ ef $x=1$, $x=2$ og $x=-1$ eru lausnir á jöfnunni $x^3+ax^2+bx+2=0$.',
      parts: [{
        ans: r`$a=-2$ og $b=-1$`,
        steps: [
          s('Þriðja stigs jafna með fremsta stuðul 1 og rætur $1$, $2$ og $-1$ er þáttuð svona:', r`x^3+ax^2+bx+2=(x-1)(x-2)(x+1)`),
          s('Margföldum fyrst $(x-1)(x+1)=x^2-1$ (summa og mismunur).', r`(x^2-1)(x-2)`),
          s('Margföldum út.', r`=x^3-2x^2-x+2`),
          s('Berum stuðla saman við $x^3+ax^2+bx+2$. Fastaliðurinn 2 passar, sem staðfestir að þetta sé rétt.', r`a=-2,\qquad b=-1`)
        ],
        tip: 'Önnur leið: settu $x=1$ og $x=-1$ inn í jöfnuna og leystu tvær jöfnur með tveimur óþekktum: $1+a+b+2=0$ og $-1+a-b+2=0$.'
      }]
    },
    {
      n: 8, pts: '9 stig', tags: ['Annars stigs jöfnur'],
      q: 'Leystu jöfnurnar:',
      parts: [
        {
          l: 'a', q: '$x^2-2x=0$',
          ans: r`$x=0$ eða $x=2$`,
          steps: [
            s('Tökum $x$ út fyrir sviga. Ekki deila með $x$, því þá tapast lausnin $x=0$.', r`x(x-2)=0`),
            s('Núllregla.', r`x=0 \quad\text{eða}\quad x=2`)
          ]
        },
        {
          l: 'b', q: '$7x-2x^2=6$',
          ans: r`$x=\tfrac32$ eða $x=2$`,
          steps: [
            s('Færum allt yfir á hægri hlið svo $x^2$ stuðullinn verði jákvæður.', r`0=2x^2-7x+6`),
            s('Þáttum: margfeldi $2\\cdot6=12$ og summa $-7$: tölurnar $-3$ og $-4$.'.replace(/\\\\/g, '\\'), r`2x^2-3x-4x+6=x(2x-3)-2(2x-3)=(2x-3)(x-2)`),
            s('Núllregla.', r`x=\tfrac32 \quad\text{eða}\quad x=2`)
          ]
        },
        {
          l: 'c', q: '$\\left(x-\\dfrac52\\right)^2=3$'.replace(/\\\\/g, '\\'),
          ans: r`$x=\dfrac52\pm\sqrt3$`,
          steps: [
            s('Svigi í öðru veldi stendur einn. Tökum kvaðratrót beggja vegna og munum plús/mínus.', r`x-\tfrac52=\pm\sqrt3`),
            s('Bætum $\\frac52$ við.'.replace(/\\\\/g, '\\'), r`x=\tfrac52\pm\sqrt3`),
            s('Tölulega: $x\\approx4{,}23$ eða $x\\approx0{,}77$.'.replace(/\\\\/g, '\\'), r`x\approx4{,}23 \;\text{eða}\; x\approx0{,}77`)
          ],
          tip: 'Ef rótin er sett beggja vegna ($\\sqrt{(x-\\frac52)^2}=\\sqrt3$) fæst $|x-\\frac52|=\\sqrt3$, sem gefur sömu tvær lausnir.'.replace(/\\\\/g, '\\')
        }
      ]
    },
    {
      n: 9, pts: '6 stig', tags: ['Margliður'],
      q: 'Deildu $\\dfrac{x^3+x^2-8}{2x-4}$.'.replace(/\\\\/g, '\\'),
      parts: [{
        ans: r`$\tfrac12x^2+\tfrac32x+3+\dfrac{4}{2x-4}$ (eða $+\dfrac{2}{x-2}$)`,
        steps: [
          s('Skrifum teljarann með öllum veldum: $x^3+x^2+0x-8$.', r`(x^3+x^2+0x-8)\div(2x-4)`),
          s('$x^3\\div2x=\\frac12x^2$. Margföldum $\\frac12x^2(2x-4)=x^3-2x^2$ og drögum frá.'.replace(/\\\\/g, '\\'), r`(x^3+x^2+0x-8)-(x^3-2x^2)=3x^2+0x-8`),
          s('$3x^2\\div2x=\\frac32x$. Margföldum $\\frac32x(2x-4)=3x^2-6x$ og drögum frá.'.replace(/\\\\/g, '\\'), r`(3x^2+0x-8)-(3x^2-6x)=6x-8`),
          s('$6x\\div2x=3$. Margföldum $3(2x-4)=6x-12$ og drögum frá.'.replace(/\\\\/g, '\\'), r`(6x-8)-(6x-12)=4`),
          s('Afgangur 4 er af lægra stigi en $2x-4$, svo við stoppum.', r`\frac{x^3+x^2-8}{2x-4}=\tfrac12x^2+\tfrac32x+3+\frac{4}{2x-4}`),
          s('Brotið má einfalda með því að stytta með 2.', r`\frac{4}{2x-4}=\frac{2}{x-2}`)
        ]
      }]
    },
    {
      n: 10, pts: '3 stig', tags: ['Margliður'],
      q: 'Finndu leifina þegar deilt er í $P(x)=x^{11}+x^9-x^7+x^3+5$ með $D(x)=x+1$.'.replace(/\\\\/g, '\\'),
      parts: [{
        ans: r`Leifin er $3$`,
        steps: [
          s('Leifareglan: leifin þegar deilt er með $x-k$ er $P(k)$. Hér er $x+1=x-(-1)$, svo $k=-1$.', r`k=-1`),
          s('Oddatölu veldi af $-1$ er $-1$. Gættu að mínusnum fyrir framan $x^7$: $-(-1)^7=-(-1)=+1$.', r`P(-1)=(-1)^{11}+(-1)^9-(-1)^7+(-1)^3+5`),
          s('Reiknum.', r`=-1-1+1-1+5=3`)
        ]
      }]
    },
    {
      n: 11, tags: ['Fleygbogar', 'Verkefnadæmi'],
      q: 'Kúlu er skotið lárétt í 12 m hæð og fylgir hún fleygbogabraut sem gefin er með jöfnunni $y=12-\\frac{1}{20}x^2$, þar sem $y$ táknar hæð kúlunnar í m og $x$ táknar lárétta fjarlægð hennar frá skotstað.'.replace(/\\\\/g, '\\'),
      parts: [
        {
          l: 'a', pts: '6 stig', q: 'Teiknaðu brautarferil kúlunnar.',
          ans: r`Fleygbogi sem byrjar í $(0,12)$ og lækkar niður að $x$-ásnum í $x\approx15{,}5$`,
          steps: [
            s('Búum til gildistöflu. Við teiknum aðeins $x\\ge0$ því kúlan fer frá skotstað og áfram.'.replace(/\\\\/g, '\\'), r`\begin{array}{c|ccccccc} x & 0 & 2 & 4 & 6 & 8 & 10 & 12\\ \hline y & 12 & 11{,}8 & 11{,}2 & 10{,}2 & 8{,}8 & 7 & 4{,}8\end{array}`),
            s('Reiknum til dæmis $x=6$: $12-\\frac{1}{20}\\cdot36=12-1{,}8=10{,}2$. Bætum við $x=14$: $12-9{,}8=2{,}2$, og lendingu í $x\\approx15{,}49$ (sjá lið b).'.replace(/\\\\/g, '\\'), r`y(14)=12-\tfrac{196}{20}=2{,}2`),
            s('Merkjum punktana í hnitakerfið og drögum mjúkan feril í gegnum þá. Ferillinn byrjar í $(0,12)$, sem er topppunktur fleygbogans, og lækkar til hægri.', r`(0,12),\;(6;10{,}2),\;(10,7),\;(14;2{,}2),\;(15{,}49;0)`)
          ],
          plot: {
            type: 'graph', xmin: 0, xmax: 17, ymin: 0, ymax: 14, xstep: 2, ystep: 2,
            fns: [{ f: '12-x*x/20' }],
            points: [{ x: 0, y: 12, label: '(0, 12)', dx: 8, dy: -4 }, { x: 10, y: 7 }, { x: Math.sqrt(240), y: 0, label: '(15,49; 0)', dx: -6, dy: -8, anchor: 'end' }],
            alt: 'Braut kúlunnar'
          }
        },
        {
          l: 'b', pts: '3 stig', q: 'Hve langa lárétta vegalengd hefur kúlan farið þegar hún nær jörðu?',
          ans: r`$x=\sqrt{240}\approx15{,}5$ m`,
          steps: [
            s('Kúlan er á jörðu þegar hæðin er $0$.', r`0=12-\frac{x^2}{20}`),
            s('Færum $\\frac{x^2}{20}$ yfir og margföldum með 20.'.replace(/\\\\/g, '\\'), r`\frac{x^2}{20}=12 \;\Rightarrow\; x^2=240`),
            s('Tökum kvaðratrót. Neikvæð lausn á ekki við (vegalengd).', r`x=\sqrt{240}\approx15{,}49\ \text{m}`)
          ]
        },
        {
          l: 'c', pts: '3 stig', q: 'Hver er hæð kúlunnar yfir jörðu þegar hún hefur farið helming hinnar láréttu vegalengdar í b)-lið?',
          ans: r`$9$ m`,
          steps: [
            s('Helmingur vegalengdarinnar: $\\frac{\\sqrt{240}}{2}$. Athugaðu að $\\sqrt{240}=\\sqrt{16\\cdot15}=4\\sqrt{15}$, svo helmingurinn er $2\\sqrt{15}$.'.replace(/\\\\/g, '\\'), r`x=\frac{\sqrt{240}}{2}=2\sqrt{15}`),
            s('Setjum inn í jöfnuna. $(2\\sqrt{15})^2=4\\cdot15=60$.'.replace(/\\\\/g, '\\'), r`y=12-\frac{1}{20}\cdot60=12-3=9`)
          ]
        }
      ]
    },
    {
      n: 12, pts: '4 stig', tags: ['Annars stigs jöfnur', 'Fleygbogar'],
      q: 'Finndu $k$ þannig að jafnan $-x^2-4x+k=0$ hafi **enga** lausn.',
      parts: [{
        ans: r`$k<-4$`,
        steps: [
          s('Annars stigs jafna hefur enga rauntölulausn þegar greinirinn er neikvæður: $d=b^2-4ac<0$.', r`a=-1,\quad b=-4,\quad c=k`),
          s('Setjum inn. Mundu að $-4\\cdot a\\cdot c=-4\\cdot(-1)\\cdot k=+4k$.'.replace(/\\\\/g, '\\'), r`(-4)^2-4\cdot(-1)\cdot k<0 \;\Rightarrow\; 16+4k<0`),
          s('Drögum 16 frá og deilum með 4.', r`4k<-16 \;\Rightarrow\; k<-4`)
        ]
      }]
    },
    {
      n: 13, pts: '8 stig', tags: ['Margliður'],
      q: 'Notaðu heiltölureglu, leifareglu og margliðudeilingu til að þátta og finna **núllstöðvar** margliðunnar $P(x)=x^4-x^3-8x+8$.',
      parts: [{
        ans: r`$x=1$ og $x=2$`,
        steps: [
          s('Heiltölureglan: heil rót deilir fastaliðnum 8. Prófum $\\pm1,\\pm2,\\pm4,\\pm8$. Byrjum á 1.'.replace(/\\\\/g, '\\'), r`P(1)=1-1-8+8=0 \;\checkmark`),
          s('Samkvæmt leifareglu er $(x-1)$ þáttur. Deilum með $(x-1)$. Stuðlar: $1,-1,0,-8,8$.', r`\begin{array}{r|rrrrr} 1 & 1 & -1 & 0 & -8 & 8\\ & & 1 & 0 & 0 & -8\\ \hline & 1 & 0 & 0 & -8 & 0\end{array}`),
          s('Útkoman er $x^3-8$ (afgangur 0).', r`P(x)=(x-1)(x^3-8)`),
          s('Leitum rótar í $x^3-8$: $x=2$ gengur ($8-8=0$). Deilum aftur.', r`\begin{array}{r|rrrr} 2 & 1 & 0 & 0 & -8\\ & & 2 & 4 & 8\\ \hline & 1 & 2 & 4 & 0\end{array}`),
          s('Þá er $x^3-8=(x-2)(x^2+2x+4)$. Annars stigs þátturinn hefur greini $d=4-16=-12<0$, svo hann hefur engar rauntölurætur.', r`P(x)=(x-1)(x-2)(x^2+2x+4)`),
          s('Núllstöðvarnar eru því:', r`x=1 \quad\text{og}\quad x=2`)
        ],
        tip: 'Flýtileið: $x^4-x^3-8x+8=x^3(x-1)-8(x-1)=(x-1)(x^3-8)$ (þáttun með því að flokka liði).'
      }]
    },
    {
      n: 14, pts: '6 stig', tags: ['Ójöfnur', 'Formerkjagreining'],
      q: 'Leystu ójöfnuna $x\\cdot(1-2x)(x+3)\\le0$ með **formerkjagreiningu** og skilaðu svarinu með mengjatáknum.'.replace(/\\\\/g, '\\'),
      parts: [{
        ans: r`$\{x\in\mathbb{R}\mid -3\le x\le0 \ \vee\ x\ge\tfrac12\}$`,
        steps: [
          s('Núllstöðvar hvers þáttar:', r`x=0,\qquad 1-2x=0\Rightarrow x=\tfrac12,\qquad x=-3`),
          s('Lengst til hægri ($x$ stórt): $x>0$, $(1-2x)<0$, $(x+3)>0$. Margfeldið er neikvætt.', r`x>\tfrac12:\;(+)(-)(+)=-`),
          s('Formerkið víxlast við hverja núllstöð eftir því sem við förum til vinstri.', r`0<x<\tfrac12:\;+ \qquad -3<x<0:\;- \qquad x<-3:\;+`),
          s('Við viljum $\\le0$: neikvæðu bilin **og** núllstöðvarnar sjálfar (ójafnan er ekki ströng).'.replace(/\\\\/g, '\\'), r`-3\le x\le0 \quad\text{eða}\quad x\ge\tfrac12`),
          s('Á mengjamáli ($\\vee$ þýðir "eða"):'.replace(/\\\\/g, '\\'), r`\{x\in\mathbb{R}\mid -3\le x\le0 \ \vee\ x\ge\tfrac12\}`)
        ],
        plot: { type: 'sign', roots: ['−3', '0', '1/2'], signs: ['+', '−', '+', '−'], sol: [false, true, false, true], inc: [true, true, true], alt: 'Formerkjalína' }
      }]
    },
    cloneQ('2021-haust', 14, { n: 15, pts: undefined, q: 'Sýndu hvernig lausnarformúlan (d-reglan) fæst þegar þú leysir annars stigs jöfnuna $ax^2+bx+c=0$.' })
  ]
});
