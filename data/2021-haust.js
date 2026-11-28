EXAMS.push({
  id: '2021-haust',
  title: 'Haust 2021',
  teacher: 'ASB og ÞBJ',
  rules: 'Prófið er 100 stig á 7 blaðsíðum. Ekki fæst fullt fyrir rétt svar ef útreikninga eða rökstuðning vantar þar sem það á við. Leyfileg hjálpargögn eru vasareiknir og formúlublað FG.',
  questions: [
    {
      n: 1, pts: '6 stig', tags: ['Línur', 'Sannanir'],
      q: 'Punktarnir $A=(2,-4)$, $B=(4,10)$ og $C=(14,0)$ mynda þríhyrning. Sýndu að þríhyrningurinn $ABC$ sé jafnarma.',
      parts: [{
        ans: r`$|AB|=|BC|=10\sqrt2$, svo þríhyrningurinn er jafnarma`,
        steps: [
          s('Þríhyrningur er jafnarma ef **tvær hliðar eru jafn langar**. Við reiknum því allar þrjár hliðarlengdirnar með fjarlægðarformúlunni.', r`d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}`),
          s('Hlið $AB$: mismunur $x$ er $4-2=2$ og mismunur $y$ er $10-(-4)=14$.', r`|AB|=\sqrt{2^2+14^2}=\sqrt{4+196}=\sqrt{200}=10\sqrt2`),
          s('Hlið $BC$: mismunur $x$ er $14-4=10$ og $y$: $0-10=-10$.', r`|BC|=\sqrt{10^2+(-10)^2}=\sqrt{200}=10\sqrt2`),
          s('Hlið $AC$: mismunur $x$ er $12$ og $y$: $0-(-4)=4$.', r`|AC|=\sqrt{12^2+4^2}=\sqrt{160}=4\sqrt{10}`),
          s('Tvær hliðar eru jafn langar ($|AB|=|BC|$), en sú þriðja er önnur lengd. Þar með er $ABC$ jafnarma með topphorn í $B$. $\\blacksquare$'.replace(/\\\\/g, '\\'), r`|AB|=|BC|=\sqrt{200}\ne|AC|=\sqrt{160}`)
        ]
      }]
    },
    {
      n: 2, pts: '6 stig', tags: ['Fleygbogar', 'Línur'],
      q: 'Finndu skurðpunkta ferlanna $y=6x^2-3x+2$ og $y=-2x+3$.',
      parts: [{
        ans: r`$\left(-\tfrac13,\ \tfrac{11}{3}\right)$ og $\left(\tfrac12,\ 2\right)$`,
        steps: [
          s('Í skurðpunkti hafa ferlarnir sama $x$ og sama $y$. Við setjum hægri hliðarnar jafnar.', r`6x^2-3x+2=-2x+3`),
          s('Færum allt yfir á vinstri hlið: bætum $2x$ við og drögum 3 frá.', r`6x^2-x-1=0`),
          s('Þáttum. Við leitum að tveimur tölum með margfeldi $6\\cdot(-1)=-6$ og summu $-1$: $-3$ og $2$. Skiptum miðliðnum.'.replace(/\\\\/g, '\\'), r`6x^2-3x+2x-1=3x(2x-1)+(2x-1)=(3x+1)(2x-1)`),
          s('Núllregla gefur $x$-hnitin.', r`x=-\tfrac13 \quad\text{eða}\quad x=\tfrac12`),
          s('Finnum $y$-hnitin með því að setja $x$ í línuna $y=-2x+3$ (einfaldari jafnan).', r`y=-2\cdot\left(-\tfrac13\right)+3=\tfrac{11}{3} \qquad y=-2\cdot\tfrac12+3=2`)
        ]
      }]
    },
    {
      n: 3, pts: '8 stig', tags: ['Línur'],
      q: 'Gefin er jafna línu $2x+3y-4=0$.',
      parts: [
        {
          l: 'a', q: 'Hver er hallatala línunnar?',
          ans: r`$h=-\tfrac23$`,
          steps: [
            s('Einangrum $y$: færum $2x$ og $-4$ yfir á hægri hlið.', r`3y=-2x+4`),
            s('Deilum **öllum** liðum með 3.', r`y=-\tfrac23x+\tfrac43`),
            s('Hallatalan er stuðullinn við $x$.', r`h=-\tfrac23`)
          ]
        },
        {
          l: 'b', q: 'Finndu skurðpunkta línunnar við ása hnitakerfisins.',
          ans: r`$y$-ás: $\left(0,\tfrac43\right)$; $x$-ás: $(2,0)$`,
          steps: [
            s('Skurður við $y$-ás: $x=0$. Úr jöfnunni á skurðhallaformi sést strax að $y=\\frac43$.'.replace(/\\\\/g, '\\'), r`\left(0,\tfrac43\right)`),
            s('Skurður við $x$-ás: $y=0$ í upphaflegu jöfnunni.', r`2x+3\cdot0-4=0 \;\Rightarrow\; 2x=4 \;\Rightarrow\; x=2`),
            s('Skurðpunkturinn við $x$-ás:', r`(2,0)`)
          ]
        },
        {
          l: 'c', q: 'Liggur punkturinn $(-148,100)$ á línunni? Rökstyddu með útreikningi.',
          ans: r`Já, punkturinn liggur á línunni`,
          steps: [
            s('Punktur liggur á línu ef hnit hans uppfylla jöfnu línunnar. Setjum $x=-148$ og $y=100$ inn.', r`2\cdot(-148)+3\cdot100-4`),
            s('Reiknum.', r`-296+300-4=0`),
            s('Vinstri hliðin er 0, eins og hægri hliðin í jöfnunni $2x+3y-4=0$. Jafnan stenst, svo punkturinn **er** á línunni.', r`0=0 \;\checkmark`)
          ]
        },
        {
          l: 'd', q: 'Skrifaðu jöfnu línu sem er hornrétt á gefnu línuna og liggur í gegnum punktinn $(-2,3)$.',
          ans: r`$y=1{,}5x+6$`,
          steps: [
            s('Hallatala gefnu línunnar er $-\\frac23$ (úr lið a). Hornrétt lína hefur hallatölu sem er brotið snúið við með öfugu formerki.'.replace(/\\\\/g, '\\'), r`h_2=-\frac{1}{-\frac23}=\frac32`),
            s('Punkt-hallaformúla með $(-2,3)$: $x-(-2)=x+2$.', r`y-3=\tfrac32(x+2)`),
            s('Margföldum inn í svigann: $\\frac32\\cdot2=3$.'.replace(/\\\\/g, '\\'), r`y-3=\tfrac32x+3`),
            s('Leggjum 3 við.', r`y=\tfrac32x+6=1{,}5x+6`)
          ]
        }
      ]
    },
    {
      n: 4, pts: '4 stig', tags: ['Algildi'],
      q: 'Leystu jöfnuna $|12-2x|=8$.',
      parts: [{
        ans: r`$x=2$ eða $x=10$`,
        steps: [
          s('Algildi er fjarlægð frá núlli. Talan inni í algildinu getur því verið $8$ **eða** $-8$. Við fáum tvær jöfnur.', r`12-2x=8 \quad\text{eða}\quad 12-2x=-8`),
          s('Fyrri: drögum 12 frá og deilum með $-2$.', r`-2x=-4 \;\Rightarrow\; x=2`),
          s('Seinni:', r`-2x=-20 \;\Rightarrow\; x=10`),
          s('Prófun: $|12-2\\cdot2|=|8|=8$ ✓ og $|12-2\\cdot10|=|-8|=8$ ✓.'.replace(/\\\\/g, '\\'), r`x=2 \;\text{eða}\; x=10`)
        ]
      }]
    },
    {
      n: 5, pts: '6 stig', tags: ['Mengi'],
      q: 'Gefið er grunnmengið $G=\\{1,2,3,\\ldots,12\\}$ og hlutmengin $A=\\{3,5,10,12\\}$, $B=\\{1,3,5,7,9,11\\}$ og $C=\\{5,6,7,8\\}$. Finndu eftirfarandi mengi.'.replace(/\\\\/g, '\\'),
      parts: [
        {
          l: 'a', q: '$C\\setminus(A\\cap B)=$'.replace(/\\\\/g, '\\'),
          ans: r`$\{6,7,8\}$`,
          steps: [
            s('Byrjum innan sviga: sniðmengið $A\\cap B$ eru stök sem eru í báðum.'.replace(/\\\\/g, '\\'), r`A\cap B=\{3,5\}`),
            s('Nú tökum við $C$ og fjarlægjum 3 og 5. Aðeins 5 er í $C$.', r`C\setminus\{3,5\}=\{6,7,8\}`)
          ]
        },
        {
          l: 'b', q: '$B\'=$',
          ans: r`$\{2,4,6,8,10,12\}$`,
          steps: [
            s('Fyllimengi $B\'$ eru öll stök í $G$ sem eru **ekki** í $B$. $B$ eru oddatölurnar 1 til 11, svo $B\'$ eru sléttu tölurnar.', r`B'=\{2,4,6,8,10,12\}`)
          ]
        },
        {
          l: 'c', q: 'Hversu mörg hlutmengi eru í menginu $B$?',
          ans: r`$64$`,
          steps: [
            s('$B$ hefur 6 stök. Hvert stak er annaðhvort í hlutmenginu eða ekki: 2 möguleikar á hvert stak.', r`2\cdot2\cdot2\cdot2\cdot2\cdot2=2^6`),
            s('Reiknum.', r`2^6=64`)
          ]
        }
      ]
    },
    {
      n: 6, pts: '12 stig', tags: ['Ójöfnur', 'Formerkjagreining'],
      q: 'Leysið eftirfarandi ójöfnur.',
      parts: [
        {
          l: 'a', q: '$x-5\\le 3x+5<\\dfrac{2x-5}{2}$'.replace(/\\\\/g, '\\'),
          ans: r`$-5\le x<-\tfrac{15}{4}$, þ.e. $\left[-5,-\tfrac{15}4\right[$`,
          steps: [
            s('Skiptum í tvær ójöfnur sem báðar þurfa að gilda.', r`x-5\le3x+5 \quad\text{og}\quad 3x+5<\frac{2x-5}{2}`),
            s('**Fyrri:** drögum $x$ og 5 frá báðum megin. Deilum svo með 2 (jákvæð).', r`-10\le2x \;\Rightarrow\; x\ge-5`),
            s('**Seinni:** margföldum báðar hliðar með 2 til að losna við brotið.', r`6x+10<2x-5`),
            s('Drögum $2x$ og 10 frá. Deilum með 4.', r`4x<-15 \;\Rightarrow\; x<-\tfrac{15}{4}=-3{,}75`),
            s('Báðar þurfa að gilda: $x\\ge-5$ og $x<-3{,}75$.'.replace(/\\\\/g, '\\'), r`-5\le x<-\tfrac{15}{4}`)
          ],
          plot: { type: 'numline', min: -7, max: -1, segs: [{ a: -5, ac: true, b: -3.75, bc: false }], ticks: [-7, -6, -5, -4, { x: -3.75, l: '−15/4' }, -3, -2, -1], alt: '−5 ≤ x < −15/4' }
        },
        {
          l: 'b', q: '$(x+3)(16-x^2)<0$',
          ans: r`$-4<x<-3$ eða $x>4$`,
          steps: [
            s('Þáttum $16-x^2$ með reglunni $a^2-b^2=(a-b)(a+b)$.', r`16-x^2=(4-x)(4+x)`),
            s('Núllstöðvar: $x=-3$, $x=4$, $x=-4$. Þær skipta talnalínunni í fjögur bil.', r`(x+3)(4-x)(4+x)<0`),
            s('Lengst til hægri ($x>4$): $(x+3)>0$, $(4-x)<0$, $(4+x)>0$, margfeldið er **neikvætt**. Formerkið víxlast við hverja núllstöð.', r`x>4:\;- \qquad -3<x<4:\;+ \qquad -4<x<-3:\;- \qquad x<-4:\;+`),
            s('Við viljum $<0$, svo við tökum neikvæðu bilin (núllstöðvar ekki með).', r`-4<x<-3 \quad\text{eða}\quad x>4`)
          ],
          plot: { type: 'sign', roots: ['−4', '−3', '4'], signs: ['+', '−', '+', '−'], sol: [false, true, false, true], inc: [false, false, false], alt: 'Formerkjalína' },
          note: 'Í handskrifuðu lausninni er $16-x^2$ skrifað sem $(x-4)(x+4)$ (vantar mínusinn fyrir framan), en lokasvarið er samt rétt.'
        }
      ]
    },
    {
      n: 7, pts: '16 stig', tags: ['Annars stigs jöfnur', 'Rótarjöfnur'],
      q: 'Leystu jöfnurnar:',
      parts: [
        {
          l: 'a', q: '$x^2=144x$',
          ans: r`$x=0$ eða $x=144$`,
          steps: [
            s('Færum allt yfir á vinstri hlið. **Deildu ekki með $x$**, því þá týnum við lausninni $x=0$.', r`x^2-144x=0`),
            s('Tökum $x$ út fyrir sviga.', r`x(x-144)=0`),
            s('Núllregla.', r`x=0 \quad\text{eða}\quad x=144`)
          ]
        },
        {
          l: 'b', q: '$2x^2-3x-14=0$',
          ans: r`$x=\tfrac72$ eða $x=-2$`,
          steps: [
            s('Þáttum með skiptingu miðliðar. Margfeldi $a\\cdot c=2\\cdot(-14)=-28$ og summa $-3$: tölurnar eru $-7$ og $4$.'.replace(/\\\\/g, '\\'), r`2x^2-7x+4x-14`),
            s('Setjum fyrst $x$ út úr fyrstu tveimur liðum og $2$ úr síðustu tveimur.', r`x(2x-7)+2(2x-7)=(2x-7)(x+2)`),
            s('Núllregla.', r`2x-7=0 \Rightarrow x=\tfrac72 \qquad x+2=0 \Rightarrow x=-2`)
          ],
          tip: 'Ef þáttun er erfið má nota lausnarformúluna: $d=9+112=121$, $x=\\frac{3\\pm11}{4}$ gefur sömu lausnir.'.replace(/\\\\/g, '\\')
        },
        {
          l: 'c', q: '$2(x-2)^2+12=62$',
          ans: r`$x=7$ eða $x=-3$`,
          steps: [
            s('Einangrum svigann: drögum 12 frá og deilum svo með 2.', r`2(x-2)^2=50 \;\Rightarrow\; (x-2)^2=25`),
            s('Tökum kvaðratrót beggja vegna og munum plús/mínus.', r`x-2=\pm5`),
            s('Bætum 2 við.', r`x=2+5=7 \quad\text{eða}\quad x=2-5=-3`)
          ]
        },
        {
          l: 'd', q: '$\\sqrt{2x+11}=x-2$'.replace(/\\\\/g, '\\'),
          ans: r`$x=7$`,
          steps: [
            s('Rótin er einangruð. Hefjum báðar hliðar í annað veldi. $(x-2)^2=x^2-4x+4$.', r`2x+11=x^2-4x+4`),
            s('Færum allt yfir á eina hlið.', r`0=x^2-6x-7`),
            s('Þáttum: margfeldi $-7$ og summa $-6$: $-7$ og $1$.', r`0=(x-7)(x+1) \;\Rightarrow\; x=7 \text{ eða } x=-1`),
            s('**Prófun.** $x=7$: $\\sqrt{25}=5$ og $7-2=5$ ✓.'.replace(/\\\\/g, '\\'), r`x=7:\;\sqrt{2\cdot7+11}=5=7-2 \;\checkmark`),
            s('$x=-1$: $\\sqrt{9}=3$ en $-1-2=-3$. Rót er aldrei neikvæð, svo þetta er **fölsk lausn**.'.replace(/\\\\/g, '\\'), r`x=-1:\;\sqrt{9}=3\ne-3 \;\;\times`)
          ]
        }
      ]
    },
    {
      n: 8, pts: '5 stig', tags: ['Margliður'],
      q: 'Deildu $\\dfrac{x^4+3x-1}{x^2+1}$.'.replace(/\\\\/g, '\\'),
      parts: [{
        ans: r`$x^2-1+\dfrac{3x}{x^2+1}$`,
        steps: [
          s('Skrifum teljarann með öllum veldum, þar á meðal $0x^3$ og $0x^2$.', r`x^4+0x^3+0x^2+3x-1 \;\div\; (x^2+0x+1)`),
          s('$x^4\\div x^2=x^2$. Margföldum $x^2(x^2+1)=x^4+x^2$ og drögum frá.'.replace(/\\\\/g, '\\'), r`(x^4+0x^2+3x-1)-(x^4+x^2)=-x^2+3x-1`),
          s('$-x^2\\div x^2=-1$. Margföldum $-1(x^2+1)=-x^2-1$ og drögum frá.'.replace(/\\\\/g, '\\'), r`(-x^2+3x-1)-(-x^2-1)=3x`),
          s('Afgangurinn $3x$ er af lægra stigi en nefnarinn, svo við stoppum.', r`\frac{x^4+3x-1}{x^2+1}=x^2-1+\frac{3x}{x^2+1}`)
        ]
      }]
    },
    {
      n: 9, pts: '8 stig', tags: ['Fleygbogar'],
      q: 'Myndin sýnir feril annars stigs fallsins $y=ax^2+bx+c$. Notaðu myndina til að svara eftirfarandi atriðum. Aðeins einn valmöguleiki er réttur í hverjum lið.',
      fig: {
        type: 'graph', xmin: -4, xmax: 3, ymin: -2, ymax: 7, xstep: 1, ystep: 1,
        fns: [{ f: '-(x+3)*(x-2)' }], alt: 'Fleygbogi sem sker x-ás í −3 og 2 og y-ás í 6'
      },
      parts: [
        {
          l: 'a', q: 'Hvert er gildið á $a$?\n$a<0$ · $a>0$ · $a=6$ · $a=6{,}25$',
          ans: r`$a<0$`,
          steps: [
            s('Stuðullinn $a$ ræður í hvaða átt fleygboginn opnast: $a>0$ opnast upp, $a<0$ opnast niður. Ferillinn hefur topp og opnast niður.', r`a<0`)
          ]
        },
        {
          l: 'b', q: 'Hvert er gildið á $b$?\n$b<0$ · $b>0$ · $b=6$ · $b=6{,}25$',
          ans: r`$b<0$`,
          steps: [
            s('Samhverfuásinn er $x=-\\frac{b}{2a}$. Núllstöðvarnar eru $-3$ og $2$, svo samhverfuásinn er í miðjunni: $\\frac{-3+2}{2}=-0{,}5$. Hann er vinstra megin við $y$-ásinn.'.replace(/\\\\/g, '\\'), r`-\frac{b}{2a}=-0{,}5<0`),
            s('Af $-\\frac{b}{2a}=-0{,}5$ fæst $\\frac{b}{2a}=0{,}5>0$. Brot er jákvætt þegar teljari og nefnari hafa sama formerki. Þar sem nefnarinn $2a$ er neikvæður ($a<0$) þarf $b$ líka að vera **neikvætt**.'.replace(/\\\\/g, '\\'), r`\frac{b}{2a}>0,\; a<0 \;\Rightarrow\; b<0`)
          ],
          tip: 'Nákvæmt: $y=-(x+3)(x-2)=-x^2-x+6$, svo $a=-1$, $b=-1$, $c=6$.'
        },
        {
          l: 'c', q: 'Hvert er gildið á $c$?\n$c=-3$ · $c=2$ · $c=6$ · $c=6{,}25$',
          ans: r`$c=6$`,
          steps: [
            s('$c$ er $y$-hnit skurðpunktsins við $y$-ásinn, því $y=a\\cdot0^2+b\\cdot0+c=c$. Á myndinni sker ferillinn $y$-ásinn í $6$. (6,25 er hæsti punkturinn, ekki $y$-skurðurinn.)'.replace(/\\\\/g, '\\'), r`c=6`)
          ]
        },
        {
          l: 'd', q: 'Hver er rétt þáttun á ferlinum?\n$y=-(x-3)(x-2)$ · $y=-(x+3)(x+2)$ · $y=-(x-3)(x+2)$ · $y=-(x-6)^2$ · Enginn svarmöguleiki er réttur.',
          ans: r`Enginn svarmöguleiki er réttur`,
          steps: [
            s('Þáttun á formi $y=a(x-x_1)(x-x_2)$ þar sem $x_1,x_2$ eru núllstöðvarnar. Af myndinni eru núllstöðvarnar $-3$ og $2$ og $a<0$.', r`y=-(x+3)(x-2)`),
            s('Berum saman við valmöguleikana. Þeir hafa núllstöðvar $3$ og $2$; $-3$ og $-2$; $3$ og $-2$; og $6$ (tvöföld). Enginn er $-3$ og $2$.', r`\text{enginn valmöguleiki passar}`)
          ]
        }
      ]
    },
    {
      n: 10, pts: '4 stig', tags: ['Fleygbogar', 'Annars stigs jöfnur'],
      q: 'Hversu oft sker ferillinn $y=x^2-7x+13$ $x$-ás?\\nTvisvar sinnum · Einu sinni · Aldrei · Ekki hægt að fullyrða.',
      parts: [{
        ans: r`Aldrei`,
        steps: [
          s('Ferillinn sker $x$-ás þar sem $y=0$, þ.e. þar sem $x^2-7x+13=0$ hefur lausn. Fjöldi lausna fer eftir **greininum** $d=b^2-4ac$.', r`a=1,\; b=-7,\; c=13`),
          s('Reiknum greininn.', r`d=(-7)^2-4\cdot1\cdot13=49-52=-3`),
          s('$d<0$ þýðir að kvaðratrótin er ekki rauntala, svo jafnan hefur enga rauntölulausn. Ferillinn sker því aldrei $x$-ásinn.', r`d<0 \;\Rightarrow\; \text{engin skurðpunktar við } x\text{-ás}`)
        ],
        tip: '$d>0$: tveir skurðpunktar. $d=0$: ferillinn snertir ásinn í einum punkti. $d<0$: engir skurðpunktar.'
      }]
    },
    {
      n: 11, tags: ['Margliður'],
      q: 'Gefin er margliðan $y=3x^3-10x^2-9x+4$. Notaðu heiltöluregluna.',
      parts: [
        {
          l: 'a', pts: '6 stig', q: 'Notaðu heiltölureglu, leifareglu og margliðudeilingu til að fullþátta margliðuna.',
          ans: r`$y=(x+1)(3x-1)(x-4)$`,
          steps: [
            s('Heiltölureglan segir að heil rót deili fastaliðnum $4$. Prófum $\\pm1,\\pm2,\\pm4$.'.replace(/\\\\/g, '\\'), r`\pm1,\;\pm2,\;\pm4`),
            s('$x=1$ gengur ekki:', r`3-10-9+4=-12\ne0`),
            s('$x=-1$ gengur:', r`3(-1)^3-10(-1)^2-9(-1)+4=-3-10+9+4=0 \;\checkmark`),
            s('Samkvæmt leifareglu er $(x+1)$ þáttur. Deilum með samþættri deilingu með $-1$:', r`\begin{array}{r|rrrr} -1 & 3 & -10 & -9 & 4\\ & & -3 & 13 & -4\\ \hline & 3 & -13 & 4 & 0\end{array}`),
            s('Útkoman er $3x^2-13x+4$. Þáttum: margfeldi $3\\cdot4=12$ og summa $-13$: $-12$ og $-1$.'.replace(/\\\\/g, '\\'), r`3x^2-12x-x+4=3x(x-4)-(x-4)=(3x-1)(x-4)`),
            s('Allir þættir saman:', r`y=(x+1)(3x-1)(x-4)`)
          ]
        },
        {
          l: 'b', pts: '3 stig', q: 'Leystu jöfnuna $y=0$.',
          ans: r`$x=-1$, $x=\tfrac13$ eða $x=4$`,
          steps: [
            s('Núllregla á þáttunina:', r`(x+1)(3x-1)(x-4)=0`),
            s('Hver þáttur núll:', r`x=-1,\qquad 3x-1=0\Rightarrow x=\tfrac13,\qquad x=4`)
          ]
        }
      ]
    },
    {
      n: 12, pts: '6 stig', tags: ['Fleygbogar'],
      q: 'Fleygboginn $y=ax^2+bx+c$ hefur hágildi í punktinum $(1,3)$ og liggur í gegnum punktinn $(0,4)$. Reiknaðu gildi $a$, $b$ og $c$.',
      parts: [{
        ans: r`$a=1$, $b=-2$, $c=4$`,
        steps: [
          s('Ferillinn fer í gegnum $(0,4)$. Þar er $x=0$, svo $y=c$.', r`c=4`),
          s('Punkturinn $(1,3)$ er á ferlinum. Setjum hann í jöfnuna.', r`3=a\cdot1^2+b\cdot1+4 \;\Rightarrow\; a+b=-1 \quad(1)`),
          s('$(1,3)$ er topp/botnpunktur, svo samhverfuásinn er $x=1$. Þá er $-\\frac{b}{2a}=1$.'.replace(/\\\\/g, '\\'), r`-\frac{b}{2a}=1 \;\Rightarrow\; b=-2a \quad(2)`),
          s('Setjum (2) inn í (1).', r`a+(-2a)=-1 \;\Rightarrow\; -a=-1 \;\Rightarrow\; a=1`),
          s('Þá er $b=-2\\cdot1=-2$. Fleygboginn er $y=x^2-2x+4$.'.replace(/\\\\/g, '\\'), r`a=1,\quad b=-2,\quad c=4`)
        ],
        note: 'Athugasemd: orðið „hágildi“ passar ekki við gögnin. Ferillinn fer í gegnum $(0,4)$ sem er hærra en $(1,3)$, svo $(1,3)$ er í raun **lággildi** (botnpunktur) og $a>0$. Lausnin nýtir aðeins að $(1,3)$ sé topp- eða botnpunktur, og gefur $a=1$ eins og handskrifaða lausnin.'
      }]
    },
    {
      n: 13, pts: '6 stig', tags: ['Fleygbogar', 'Verkefnadæmi'],
      q: 'Leirdúfu er skotið af tveggja metra palli. Leirdúfan flýgur eftir ferlinum $y=-0{,}5x^2+7x+2$ þar sem $y$ er hæð leirdúfunnar yfir jörðu og $x$ er fjarlægð frá skotstað.',
      parts: [
        {
          l: 'a', q: 'Hversu hátt fer leirdúfan?',
          ans: r`$26{,}5$ m`,
          steps: [
            s('Fleygboginn opnast niður ($a=-0{,}5<0$) svo mesta hæðin er í topppunktinum. Finnum $x$-hnit hans.', r`x=-\frac{b}{2a}=-\frac{7}{2\cdot(-0{,}5)}=7`),
            s('Reiknum hæðina við $x=7$.', r`y=-0{,}5\cdot7^2+7\cdot7+2=-24{,}5+49+2=26{,}5`)
          ]
        },
        {
          l: 'b', q: 'Tólf metrum frá skotpallinum er fimmtán metra hár lóðréttur veggur. Nær leirdúfan að fljúga yfir þennan vegg? Rökstyddu með útreikningi.',
          ans: r`Nei, leirdúfan er í $14$ m hæð við vegginn og rekst á hann`,
          steps: [
            s('Veggurinn er við $x=12$. Reiknum hæð leirdúfunnar þar.', r`y=-0{,}5\cdot12^2+7\cdot12+2=-72+84+2=14`),
            s('Hæð leirdúfunnar er 14 m en veggurinn er 15 m hár. Þar sem $14<15$ kemst hún ekki yfir.', r`14\ \text{m} < 15\ \text{m}`)
          ],
          plot: {
            type: 'graph', xmin: -1, xmax: 16, ymin: -2, ymax: 30, xstep: 2, ystep: 5,
            fns: [{ f: '-0.5*x*x+7*x+2' }], vlines: [{ x: 12, label: 'veggur' }],
            points: [{ x: 7, y: 26.5, label: '(7; 26,5)', dx: 8, dy: -6 }, { x: 12, y: 14, label: '(12; 14)', dx: -8, dy: 16, anchor: 'end' }, { x: 12, y: 15, hollow: true, label: 'topp veggjar: 15 m', dx: 8, dy: -6 }],
            alt: 'Ferill leirdúfunnar og veggur við x = 12'
          }
        }
      ]
    },
    {
      n: 14, pts: '8 stig', tags: ['Sannanir', 'Annars stigs jöfnur'],
      q: 'Sannaðu lausnarformúluna.',
      parts: [{
        ans: r`Ef $ax^2+bx+c=0$ ($a\ne0$) þá er $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$`,
        steps: [
          s('Deilum jöfnunni $ax^2+bx+c=0$ með $a$ svo $x^2$ hafi stuðul 1.', r`x^2+\frac{b}{a}x+\frac{c}{a}=0`),
          s('Færum $\\frac ca$ yfir á hægri hlið.'.replace(/\\\\/g, '\\'), r`x^2+\frac{b}{a}x=-\frac{c}{a}`),
          s('**Fullkomnum ferninginn:** bætum $\\left(\\frac{b}{2a}\\right)^2=\\frac{b^2}{4a^2}$ við báðum megin. Nú er vinstri hliðin ferningur tvíliðu $(x+\\frac{b}{2a})^2$.'.replace(/\\\\/g, '\\'), r`x^2+\frac{b}{a}x+\frac{b^2}{4a^2}=\frac{b^2}{4a^2}-\frac{c}{a}`),
          s('Skrifum vinstri hliðina sem ferning og setjum hægri hliðina á samnefnara $4a^2$: $\\frac{c}{a}=\\frac{4ac}{4a^2}$.'.replace(/\\\\/g, '\\'), r`\left(x+\frac{b}{2a}\right)^2=\frac{b^2-4ac}{4a^2}`),
          s('Tökum kvaðratrót beggja vegna (munum plús/mínus).', r`x+\frac{b}{2a}=\pm\frac{\sqrt{b^2-4ac}}{2a}`),
          s('Drögum $\\frac{b}{2a}$ frá báðum megin og leggjum brotin saman. $\\blacksquare$'.replace(/\\\\/g, '\\'), r`x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}`)
        ]
      }]
    }
  ]
});
