EXAMS.push({
  id: '2017-haust',
  title: 'Haust 2017',
  teacher: 'Kristín Helga Ólafsdóttir og Ögmundur Gunnarsson',
  rules: 'Hjálpargögn: vasareiknir. Ekki fæst fullt fyrir svar ef útreikningi/rökstuðningi er ábótavant þar sem það á við. Öll vafaatriði reiknast nemanda í óhag. Notaðu tvo aukastafi nema annað sé tekið fram. Aftast í prófinu er formúlublað.',
  note: 'Í handskrifuðu lausnunum var strikað yfir verkefni 1 og 6. Þau eru samt höfð með hér til æfingar, því lausnir þeirra eru réttar.',
  questions: [
    {
      n: 1, pts: '6%', tags: ['Hornafræði'],
      q: 'Hvað er hornið $x$ stórt?',
      fig: {
        vb: '0 0 300 170', alt: 'Rétthyrndur þríhyrningur með skammhliðar 5 og 12 og langhlið 13',
        svg: '<polygon class="geo" points="30,30 30,130 270,130"/><path class="geo" d="M30 118 h12 v12"/>' +
          '<text class="geo-t" x="10" y="85">5</text><text class="geo-t" x="146" y="152">12</text>' +
          '<text class="geo-t" x="160" y="66">13</text><text class="geo-t i" x="222" y="124">x</text>'
      },
      idea: 'Þegar við þekkjum tvær hliðar í rétthyrndum þríhyrningi og leitum að horni notum við **hornaföllin** (sin, cos, tan) og síðan andhverfu þeirra á vasareikninum.',
      parts: [{
        ans: r`$x \approx 22{,}62^\circ$`,
        steps: [
          s('Merktu hliðarnar miðað við hornið $x$. **Mótlæg** hlið er sú sem liggur beint á móti horninu (hún er 5). **Langhliðin** er sú lengsta, á móti rétta horninu (hún er 13). Hin skammhliðin (12) liggur upp að horninu og kallast aðlæg.', r`\text{mótlæg}=5,\quad \text{aðlæg}=12,\quad \text{langhlið}=13`),
          s('Við þekkjum mótlægu hliðina og langhliðina. Hornafallið sem notar þessar tvær er **sínus**: $\\sin = \\frac{\\text{mótlæg}}{\\text{langhlið}}$.', r`\sin x = \frac{5}{13}`),
          s('Til að fá hornið sjálft notum við andhverfu sínus ($\\sin^{-1}$ á vasareikninum). Gættu þess að reiknirinn sé stilltur á **gráður** (DEG) en ekki radíana.', r`x = \sin^{-1}\!\left(\frac{5}{13}\right) \approx 22{,}62^\circ`)
        ],
        tip: 'Þú getur líka notað tangens: $\\tan x = \\frac{5}{12}$ gefur sama horn. Veldu það fall sem notar hliðarnar sem þú þekkir.'
      }]
    },
    {
      n: 2, pts: '8%', tags: ['Línur'],
      q: 'Lína liggur í gegnum punktana $A = (10, 32)$ og $B = (-15, -18)$.',
      parts: [
        {
          l: 'a', q: 'Finndu fjarlægðina á milli $A$ og $B$.',
          ans: r`$d=\sqrt{3125}\approx 55{,}90$`,
          steps: [
            s('Fjarlægðarformúlan kemur úr Pýþagórasarreglu: við finnum hversu langt er á milli punktanna lárétt og lóðrétt og reiknum langhliðina.', r`d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}`),
            s('Setjum inn hnit punktanna. Gættu að mínusmerkjunum: $10-(-15)=25$ og $32-(-18)=50$. Röðin skiptir ekki máli því við hefjum í annað veldi.', r`d=\sqrt{(10-(-15))^2+(32-(-18))^2}=\sqrt{25^2+50^2}`),
            s('Reiknum veldin og leggjum saman, tökum svo kvaðratrótina.', r`d=\sqrt{625+2500}=\sqrt{3125}\approx 55{,}90`)
          ]
        },
        {
          l: 'b', q: 'Finndu hallatölu línunnar.',
          ans: r`$h = 2$`,
          steps: [
            s('Hallatala er breyting í $y$ deilt með breytingu í $x$ ("upp á við / til hliðar").', r`h=\frac{y_2-y_1}{x_2-x_1}`),
            s('Setjum inn. Passaðu að taka báða punkta í sömu röð, bæði í teljara og nefnara.', r`h=\frac{32-(-18)}{10-(-15)}=\frac{50}{25}=2`)
          ]
        },
        {
          l: 'c', q: 'Skrifaðu jöfnu línunnar.',
          ans: r`$y = 2x + 12$`,
          steps: [
            s('Þegar við þekkjum hallatölu og einn punkt notum við punkt-hallaformúluna.', r`y-y_1=h\,(x-x_1)`),
            s('Notum punktinn $A=(10,32)$ og $h=2$.', r`y-32=2\,(x-10)`),
            s('Margföldum inn í svigann.', r`y-32=2x-20`),
            s('Leggjum 32 við báðum megin til að einangra $y$.', r`y=2x-20+32=2x+12`)
          ],
          tip: 'Prófaðu með hinum punktinum: $B$: $2\\cdot(-15)+12=-18$ ✓.'
        },
        {
          l: 'd', q: 'Finndu skurðpunkt línunnar við $x$-ásinn.',
          ans: r`$(-6,\,0)$`,
          steps: [
            s('Á $x$-ásnum er $y=0$. Setjum $y=0$ í jöfnu línunnar.', r`0=2x+12`),
            s('Drögum 12 frá báðum megin.', r`-12=2x`),
            s('Deilum með 2.', r`x=-6`),
            s('Skurðpunkturinn er því:', r`(-6,\,0)`)
          ]
        }
      ]
    },
    {
      n: 3, pts: '9%', tags: ['Línur'],
      q: 'Gefnar eru línurnar $l\!: 4x + y - 24 = 0$ og $m\!: 6x + 2y - 48 = 0$.',
      parts: [
        {
          l: 'a', q: 'Finndu skurðpunkt línanna.',
          ans: r`$(0,\,24)$`,
          steps: [
            s('Auðveldast er að koma báðum jöfnunum á forminu $y = hx + k$. Byrjum á $l$: færum $4x$ og $-24$ yfir.', r`l:\; y=-4x+24`),
            s('Nú $m$: færum $6x$ og $-48$ yfir og deilum allri jöfnunni með 2.', r`2y=-6x+48 \;\Rightarrow\; m:\; y=-3x+24`),
            s('Í skurðpunkti hafa línurnar sama $y$-gildi, svo við setjum hægri hliðar jafnar.', r`-4x+24=-3x+24`),
            s('Drögum 24 frá báðum megin og færum $x$-liðina saman: $-4x=-3x$, sem gefur $x=0$.', r`x=0`),
            s('Setjum $x=0$ í aðra hvora jöfnuna til að finna $y$.', r`y=-4\cdot 0+24=24`)
          ]
        },
        {
          l: 'b', q: 'Finndu jöfnu línu sem er samsíða $m$ og liggur í gegnum punktinn $(1, 3)$.',
          ans: r`$y=-3x+6$`,
          steps: [
            s('Samsíða línur hafa **sömu hallatölu**. Hallatala $m$ er $-3$ (sjá lið a).', r`h=-3`),
            s('Notum punkt-hallaformúluna með punktinum $(1,3)$.', r`y-3=-3\,(x-1)`),
            s('Margföldum inn í svigann og einangrum $y$.', r`y-3=-3x+3 \;\Rightarrow\; y=-3x+6`)
          ]
        },
        {
          l: 'c', q: 'Finndu jöfnu línu sem er hornrétt á $l$ og liggur í gegnum upphafspunkt hnitakerfisins $(0,0)$.',
          ans: r`$y=\tfrac14 x$`,
          steps: [
            s('Hallatala $l$ er $-4$. Hornréttar línur uppfylla $h_1\\cdot h_2=-1$, þ.e. hallatalan er brotið snúið við með öfugu formerki.', r`h_2=-\frac{1}{h_1}=-\frac{1}{-4}=\frac14`),
            s('Línan fer í gegnum $(0,0)$, svo $y$-skurðurinn er 0.', r`y-0=\tfrac14\,(x-0)`),
            s('Einföldum.', r`y=\tfrac14 x`)
          ]
        }
      ]
    },
    {
      n: 4, pts: '6%', tags: ['Mengi'],
      q: 'Gefin eru mengin $A=\\{1,2,3,4,5\\}$, $B=\\{3,4,8\\}$, $C=\\{2,4,7,9\\}$ í grunnmenginu $G=\\{1,2,3,4,5,6,7,8,9,10\\}$.'.replace(/\\\\/g, '\\'),
      parts: [
        {
          l: 'a', q: 'Finndu mengið $B \\setminus A$.'.replace(/\\\\/g, '\\'),
          ans: r`$\{8\}$`,
          steps: [
            s('$B\\setminus A$ ("B mínus A") eru þau stak í $B$ sem eru **ekki** í $A$.'.replace(/\\\\/g, '\\'), r`B=\{3,4,8\}`),
            s('3 og 4 eru í $A$, svo þau detta út. 8 er ekki í $A$.', r`B\setminus A=\{8\}`)
          ]
        },
        {
          l: 'b', q: 'Finndu mengið $A \\cap (B \\cup C)$.'.replace(/\\\\/g, '\\'),
          ans: r`$\{2,3,4\}$`,
          steps: [
            s('Byrjum innan sviga. $B\\cup C$ (sammengi) inniheldur öll stök sem eru í $B$ **eða** $C$.'.replace(/\\\\/g, '\\'), r`B\cup C=\{2,3,4,7,8,9\}`),
            s('Nú skerum við með $A$: $\\cap$ (sniðmengi) inniheldur þau stök sem eru í **báðum** mengjunum.'.replace(/\\\\/g, '\\'), r`A\cap\{2,3,4,7,8,9\}=\{2,3,4\}`)
          ]
        },
        {
          l: 'c', q: 'Hvað eru mörg hlutmengi í menginu $C$?',
          ans: r`$16$`,
          steps: [
            s('Mengi með $n$ stökum hefur $2^n$ hlutmengi (hvert stak er annaðhvort með eða ekki með). $C$ hefur 4 stök.', r`C=\{2,4,7,9\}\;\Rightarrow\; n=4`),
            s('Reiknum.', r`2^4=16`)
          ],
          tip: 'Tómamengið og mengið sjálft teljast bæði sem hlutmengi.'
        }
      ]
    },
    {
      n: 5, pts: '6%', tags: ['Ójöfnur'],
      q: 'Gefin er ójafnan $2x-1 \\le 3x+2 \\le 5x-8$.'.replace(/\\\\/g, '\\'),
      parts: [
        {
          l: 'a', pts: '4%', q: 'Leystu ójöfnuna og sýndu lausn hennar á talnalínu.',
          ans: r`$x\ge 5$`,
          steps: [
            s('Tvöföld ójafna þýðir að **báðar** ójöfnurnar þurfa að gilda. Við leysum þær hvora í sínu lagi.', r`2x-1\le 3x+2 \quad\text{og}\quad 3x+2\le 5x-8`),
            s('Fyrri: drögum $2x$ og $2$ frá báðum megin.', r`-1-2\le 3x-2x \;\Rightarrow\; -3\le x`),
            s('Seinni: drögum $3x$ og bætum 8 við báðum megin, deilum síðan með 2 (jákvæð tala, svo ójafnan snýst ekki).', r`3x+2\le 5x-8 \;\Rightarrow\; 10\le 2x \;\Rightarrow\; 5\le x`),
            s('Bæði $x\\ge -3$ og $x\\ge 5$ þurfa að gilda. Þá er það seinna sterkara: öll gildi frá 5 og upp úr uppfylla bæði skilyrðin.', r`x\ge 5`)
          ],
          plot: { type: 'numline', min: -4, max: 8, segs: [{ a: 5, ac: true, b: null }], alt: 'Talnalína: x stærra eða jafnt og 5' }
        },
        {
          l: 'b', pts: '2%', q: 'Skrifaðu lausnamengi ójöfnunnar.',
          ans: r`$L=\{x\in\mathbb{R}\mid x\ge 5\}$ eða $[5,\infty[$`,
          steps: [
            s('Lausnin er öll rauntölur sem eru stærri eða jafnar 5. Lokaður endi (hornklofi) við 5 því 5 er sjálf með.', r`L=\{x\in\mathbb{R}\mid x\ge 5\}=[5,\infty[`)
          ]
        }
      ]
    },
    {
      n: 6, pts: '6%', tags: ['Annars stigs jöfnur', 'Verkefnadæmi'],
      q: 'Í rétthyrndum þríhyrningi er langhliðin 10 cm. Reiknaðu lengdir skammhliðanna ef gefið er að önnur skammhliðin er 2 cm lengri en hin skammhliðin. Ábending: í rétthyrndum þríhyrningi er hægt að nota reglu Pýþagórasar, $a^2+b^2=c^2$.',
      parts: [{
        ans: r`Skammhliðarnar eru $6$ cm og $8$ cm`,
        steps: [
          s('Köllum styttri skammhliðina $x$. Þá er hin $x+2$. Langhliðin er 10.', r`a=x,\quad b=x+2,\quad c=10`),
          s('Setjum í reglu Pýþagórasar. Mundu að $(x+2)^2=x^2+4x+4$, ekki $x^2+4$.', r`x^2+(x+2)^2=10^2`),
          s('Margföldum út og drögum 100 frá.', r`x^2+x^2+4x+4=100 \;\Rightarrow\; 2x^2+4x-96=0`),
          s('Deilum með 2 til að einfalda.', r`x^2+2x-48=0`),
          s('Þáttum: við þurfum tvær tölur með margfeldi $-48$ og summu 2, það eru $8$ og $-6$.', r`(x+8)(x-6)=0`),
          s('Lausnirnar eru $x=-8$ eða $x=6$. Lengd getur ekki verið neikvæð, svo $x=-8$ er hafnað.', r`x=6`),
          s('Hin skammhliðin er $6+2=8$. Prófun: $6^2+8^2=36+64=100=10^2$ ✓.', r`\text{Skammhliðar: } 6\text{ cm og } 8\text{ cm}`)
        ],
        tip: 'Í verkefnadæmum með lengdir skaltu alltaf hafna neikvæðum lausnum.'
      }]
    },
    {
      n: 7, pts: '12%', tags: ['Annars stigs jöfnur', 'Rótarjöfnur'],
      q: 'Leystu jöfnur.',
      parts: [
        {
          l: 'a', q: '$x^2-3x+2=0$',
          ans: r`$x=1$ eða $x=2$`,
          steps: [
            s('Þáttum: leitum að tveimur tölum með margfeldi $2$ og summu $-3$. Það eru $-1$ og $-2$.', r`(x-1)(x-2)=0`),
            s('Margfeldi er núll þegar annar þátturinn er núll (núllreglan).', r`x-1=0 \;\text{eða}\; x-2=0`),
            s('Því:', r`x=1 \quad\text{eða}\quad x=2`)
          ]
        },
        {
          l: 'b', q: '$x^2-3x=-1$',
          ans: r`$x=\dfrac{3\pm\sqrt5}{2}$`,
          steps: [
            s('Færum allt yfir á vinstri hlið svo hægri hliðin sé 0.', r`x^2-3x+1=0`),
            s('Þetta er ekki hægt að þátta með heilum tölum, svo við notum lausnarformúluna með $a=1,\;b=-3,\;c=1$.', r`x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}`),
            s('Setjum inn gildin. Mundu að $-b=-(-3)=3$.', r`x=\frac{3\pm\sqrt{(-3)^2-4\cdot1\cdot1}}{2}=\frac{3\pm\sqrt{9-4}}{2}`),
            s('Einföldum rótina.', r`x=\frac{3\pm\sqrt5}{2}`)
          ],
          tip: 'Ef gildið undir rótinni ($b^2-4ac$) er ekki ferningstala, þá færðu rót sem er ekki hrein tala. Það er í lagi og svarið er skilað svona.'
        },
        {
          l: 'c', q: '$2(x-1)^2=50$',
          ans: r`$x=6$ eða $x=-4$`,
          steps: [
            s('Einangrum svigann með því að deila með 2 báðum megin.', r`(x-1)^2=25`),
            s('Tökum kvaðratrót beggja vegna. Munum **plús og mínus**, því bæði $5^2$ og $(-5)^2$ gefa 25.', r`x-1=\pm 5`),
            s('Leggjum 1 við.', r`x=1+5=6 \quad\text{eða}\quad x=1-5=-4`)
          ]
        },
        {
          l: 'd', q: '$\\sqrt{x+5}+x=1$'.replace(/\\\\/g, '\\'),
          ans: r`$x=-1$`,
          steps: [
            s('Einangrum rótina á vinstri hlið.', r`\sqrt{x+5}=1-x`),
            s('Hefjum báðar hliðar í annað veldi til að losna við rótina. Hægri hliðin er tvíliða: $(1-x)^2=1-2x+x^2$.', r`x+5=1-2x+x^2`),
            s('Færum allt yfir á eina hlið.', r`0=x^2-3x-4`),
            s('Þáttum: tölur með margfeldi $-4$ og summu $-3$ eru $-4$ og $1$.', r`0=(x-4)(x+1)\;\Rightarrow\; x=4 \text{ eða } x=-1`),
            s('**Prófun er nauðsynleg** þegar við höfum hafið í veldi, því það getur búið til falskar lausnir. $x=4$: $\\sqrt{9}+4=7\\ne 1$ ✗.'.replace(/\\\\/g, '\\'), r`x=4:\;\sqrt{4+5}+4=3+4=7\ne 1`),
            s('$x=-1$ gengur: $\\sqrt{4}-1=2-1=1$ ✓.'.replace(/\\\\/g, '\\'), r`x=-1:\;\sqrt{-1+5}+(-1)=2-1=1 \;\checkmark`)
          ]
        }
      ]
    },
    {
      n: 8, pts: '6%', tags: ['Annars stigs jöfnur'],
      q: 'Finndu gildi $b$ ef jafnan $4x^2+bx+25=0$ hefur aðeins **eina lausn**.',
      parts: [{
        ans: r`$b=20$ eða $b=-20$`,
        steps: [
          s('Annars stigs jafna hefur nákvæmlega eina lausn þegar **greinirinn** $d=b^2-4ac$ er núll (rótin í lausnarformúlunni verður þá 0).', r`b^2-4ac=0`),
          s('Hér er $a=4$ og $c=25$.', r`b^2-4\cdot4\cdot25=0 \;\Rightarrow\; b^2-400=0`),
          s('Leysum fyrir $b$. Rót gefur bæði jákvæða og neikvæða lausn.', r`b^2=400 \;\Rightarrow\; b=\pm 20`),
          s('Prófun: $b=20$ gefur $4x^2+20x+25=(2x+5)^2$, sem hefur tvöfalda rót $x=-\\tfrac52$.'.replace(/\\\\/g, '\\'), r`(2x+5)^2=0`)
        ]
      }]
    },
    {
      n: 9, pts: '12%', tags: ['Fleygbogar'],
      q: 'Tilgreindu **skurðpunkta við ása hnitakerfisins**, **samhverfuás** og **topppunkt eða botnpunkt** fleygbogans $y=x^2-4x-5$. Teiknaðu síðan fleygbogann og vandaðu teikninguna.',
      parts: [{
        ans: r`Núllstöðvar $(-1,0)$ og $(5,0)$; skurður við $y$-ás $(0,-5)$; samhverfuás $x=2$; botnpunktur $(2,-9)$`,
        steps: [
          s('**Skurðpunktur við $y$-ás:** setjum $x=0$.', r`y=0^2-4\cdot0-5=-5 \;\Rightarrow\; (0,-5)`),
          s('**Skurðpunktar við $x$-ás:** setjum $y=0$ og leysum jöfnuna. Tölur með margfeldi $-5$ og summu $-4$ eru $-5$ og $1$.', r`x^2-4x-5=0 \;\Rightarrow\; (x-5)(x+1)=0`),
          s('Núllstöðvarnar eru því:', r`x=5 \;\text{og}\; x=-1 \;\Rightarrow\; (5,0),\;(-1,0)`),
          s('**Samhverfuás:** er lóðrétta línan í gegnum topp-/botnpunktinn, $x=-\\frac{b}{2a}$. Hún er líka rétt mitt á milli núllstöðvanna: $\\frac{5+(-1)}{2}=2$.'.replace(/\\\\/g, '\\'), r`x=-\frac{-4}{2\cdot1}=2`),
          s('**Botnpunktur:** setjum $x=2$ í jöfnuna. Hann er botnpunktur (ekki toppur) því $a=1>0$, svo fleygboginn opnast upp.', r`y=2^2-4\cdot2-5=4-8-5=-9 \;\Rightarrow\; (2,-9)`),
          s('**Aukapunktar til að teikna fallega:** vegna samhverfu er $(4,-5)$ spegilmynd af $(0,-5)$. Einnig $x=6$ gefur $y=36-24-5=7$.', r`(4,-5),\quad (6,7),\quad (-2,7)`)
        ],
        plot: {
          type: 'graph', xmin: -3, xmax: 7, ymin: -11, ymax: 9, xstep: 1, ystep: 2,
          fns: [{ f: 'x*x-4*x-5' }],
          vlines: [{ x: 2, label: 'x = 2' }],
          points: [
            { x: -1, y: 0, label: '(−1, 0)', dx: -4, dy: -9, anchor: 'end' }, { x: 5, y: 0, label: '(5, 0)', dx: 7, dy: -9 },
            { x: 0, y: -5, label: '(0, −5)', dx: 8, dy: 4 }, { x: 2, y: -9, label: '(2, −9)', dx: 8, dy: 15 }
          ],
          alt: 'Fleygboginn y = x² − 4x − 5'
        }
      }]
    },
    {
      n: 10, pts: '6%', tags: ['Fleygbogar'],
      q: 'Sker fleygboginn $y=x^2$ fleygbogann í dæminu á undan? Ef já, í hvaða punktum? Ef nei, rökstyddu þá af hverju ekki.',
      parts: [{
        ans: r`Já, í punktinum $\left(-\tfrac54,\ \tfrac{25}{16}\right)$ (einum punkti)`,
        steps: [
          s('Skurðpunktar finnast með því að setja $y$-gildin jöfn.', r`x^2=x^2-4x-5`),
          s('$x^2$ er báðum megin og dregst frá. Þá stendur eftir línuleg jafna (því skera ferlarnir aðeins einn punkt).', r`0=-4x-5 \;\Rightarrow\; 4x=-5`),
          s('Deilum með 4.', r`x=-\frac54`),
          s('Finnum $y$ með því að setja $x$ í einfaldari jöfnuna $y=x^2$.', r`y=\left(-\frac54\right)^2=\frac{25}{16}`)
        ]
      }]
    },
    {
      n: 11, pts: '7%', tags: ['Sannanir', 'Línur'],
      q: 'Sannaðu fjarlægðarformúluna.',
      parts: [{
        ans: r`$d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$`,
        steps: [
          s('Tökum tvo punkta $A=(x_1,y_1)$ og $B=(x_2,y_2)$. Við viljum finna lengd striksins $AB$.', r`d=|AB|`),
          s('Búum til rétthyrndan þríhyrning með því að bæta við punktinum $C=(x_2,y_1)$ (beint til hliðar við $A$ og beint undir/yfir $B$). Rétt horn er við $C$.', r`A=(x_1,y_1),\; B=(x_2,y_2),\; C=(x_2,y_1)`),
          s('Skammhliðarnar eru auðfundnar: lárétta hliðin $AC$ er mismunur $x$-gildanna og lóðrétta hliðin $CB$ mismunur $y$-gildanna.', r`|AC|=|x_2-x_1|,\qquad |CB|=|y_2-y_1|`),
          s('Strikið $AB$ er langhliðin. Pýþagóras: $d^2=|AC|^2+|CB|^2$. Algildin skipta ekki máli þegar hefjað er í annað veldi.', r`d^2=(x_2-x_1)^2+(y_2-y_1)^2`),
          s('Tökum kvaðratrót (jákvæða, því lengd er ekki neikvæð).', r`d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}\qquad\blacksquare`)
        ],
        plot: {
          vb: '0 0 320 190', alt: 'Rétthyrndur þríhyrningur sem sýnir fjarlægðarformúlu',
          svg: '<polygon class="geo-fill" points="40,150 270,150 270,40"/><path class="geo" d="M258 150 v-12 h12"/>' +
            '<circle cx="40" cy="150" r="4" fill="currentColor"/><circle cx="270" cy="40" r="4" fill="currentColor"/>' +
            '<text class="geo-t" x="14" y="168">A(x₁, y₁)</text><text class="geo-t" x="232" y="28">B(x₂, y₂)</text>' +
            '<text class="geo-t" x="226" y="170">C(x₂, y₁)</text>' +
            '<text class="geo-t" x="104" y="144">|x₂ − x₁|</text><text class="geo-t" x="276" y="100">|y₂ − y₁|</text>' +
            '<text class="geo-t i" x="130" y="86">d</text>'
        }
      }]
    },
    {
      n: 12, pts: '6%', tags: ['Margliður'],
      q: 'Leystu jöfnuna $x^3-2x^2-x+2=0$.',
      parts: [{
        ans: r`$x=-1,\ x=1$ eða $x=2$`,
        steps: [
          s('Þriðja stigs jöfnu þáttum við með því að finna eina heiltölurót. Mögulegar heilar rætur deila **fastaliðnum** 2: $\\pm1,\\pm2$. Prófum $x=1$.'.replace(/\\\\/g, '\\'), r`1^3-2\cdot1^2-1+2=1-2-1+2=0 \;\checkmark`),
          s('Þar sem $x=1$ er rót er $(x-1)$ þáttur. Deilum með $(x-1)$ með **leifareglu** (samþætt deiling). Skrifum stuðlana $1,-2,-1,2$ og notum 1.', r`\begin{array}{r|rrrr} 1 & 1 & -2 & -1 & 2\\ & & 1 & -1 & -2\\ \hline & 1 & -1 & -2 & 0\end{array}`),
          s('Neðsta línan eru stuðlar útkomunnar: $x^2-x-2$ og afgangur 0 (staðfestir að 1 er rót).', r`x^3-2x^2-x+2=(x-1)(x^2-x-2)`),
          s('Þáttum annars stigs þáttinn: tölur með margfeldi $-2$ og summu $-1$ eru $-2$ og $1$.', r`x^2-x-2=(x-2)(x+1)`),
          s('Allir þættirnir saman og núllregla:', r`(x-1)(x-2)(x+1)=0 \;\Rightarrow\; x=1,\; x=2,\; x=-1`)
        ]
      }]
    },
    {
      n: 13, pts: '4%', tags: ['Margliður'],
      q: 'Deildu $\\dfrac{x^3-7x^2+30}{x^2+2}$.'.replace(/\\\\/g, '\\'),
      parts: [{
        ans: r`$x-7+\dfrac{-2x+44}{x^2+2}$`,
        steps: [
          s('Skrifum teljarann með öllum veldum (líka $0x$) svo ekkert glatist.', r`x^3-7x^2+0x+30 \;\div\; (x^2+0x+2)`),
          s('Fyrsti liður: $x^3\\div x^2=x$. Margföldum $x\\cdot(x^2+2)=x^3+2x$ og drögum frá.'.replace(/\\\\/g, '\\'), r`(x^3-7x^2+0x+30)-(x^3+2x)=-7x^2-2x+30`),
          s('Næsti liður: $-7x^2\\div x^2=-7$. Margföldum $-7(x^2+2)=-7x^2-14$ og drögum frá.'.replace(/\\\\/g, '\\'), r`(-7x^2-2x+30)-(-7x^2-14)=-2x+44`),
          s('Afgangurinn $-2x+44$ er af lægra stigi en $x^2+2$, svo deilingunni er lokið.', r`\frac{x^3-7x^2+30}{x^2+2}=x-7+\frac{-2x+44}{x^2+2}`)
        ]
      }]
    },
    {
      n: 14, pts: '6%', tags: ['Ójöfnur', 'Formerkjagreining'],
      q: 'Leystu ójöfnuna $(x-1)(2x+3)(2x-3)<0$ og skrifaðu upp lausnamengið.',
      parts: [{
        ans: r`$x<-\tfrac32$ eða $1<x<\tfrac32$`,
        steps: [
          s('Finnum núllstöðvar hvers þáttar. Þær skipta talnalínunni í bil þar sem formerkið er fast.', r`x=1,\quad x=-\tfrac32,\quad x=\tfrac32`),
          s('Teiknum formerkjalínu. Lengst til hægri eru allir þættir jákvæðir, svo margfeldið er **+**. Í hvert sinn sem við förum yfir núllstöð skiptir einn þáttur um formerki, svo margfeldið víxlast.', r`\text{frá hægri: } + ,\; - ,\; + ,\; -`),
          s('Við viljum margfeldi **minna en núll** (neikvæð bil). Núllstöðvarnar sjálfar eru ekki með því ójafnan er ströng ($<$).', r`x<-\tfrac32 \quad\text{eða}\quad 1<x<\tfrac32`)
        ],
        plot: { type: 'sign', roots: ['−3/2', '1', '3/2'], signs: ['−', '+', '−', '+'], sol: [true, false, true, false], inc: [false, false, false], alt: 'Formerkjalína fyrir (x−1)(2x+3)(2x−3)' }
      }]
    },
    {
      n: 15, pts: 'Bónus', tags: ['Margliður'],
      q: '**Bónusdæmi** – hækkar einkunnina um 0,5 ef rétt er svarað. Gefið er að $f(x)$ er þriðja stigs margliða með núllstöðvar $x=-1$, $x=-2$ og $x=3$. Einnig er gefið að $f(0)=18$. Hver er margliðan?',
      parts: [{
        ans: r`$f(x)=-3x^3+21x+18$`,
        steps: [
          s('Margliða með núllstöðvar $-1,-2,3$ er á þáttaformi, þar sem $a$ er óþekktur stuðull.', r`f(x)=a(x+1)(x+2)(x-3)`),
          s('Notum $f(0)=18$ til að finna $a$.', r`f(0)=a\cdot1\cdot2\cdot(-3)=-6a=18 \;\Rightarrow\; a=-3`),
          s('Margföldum út. Fyrst $(x+1)(x+2)=x^2+3x+2$.', r`(x^2+3x+2)(x-3)=x^3-3x^2+3x^2-9x+2x-6=x^3-7x-6`),
          s('Margföldum með $-3$.', r`f(x)=-3(x^3-7x-6)=-3x^3+21x+18`)
        ],
        note: 'Í handskrifuðu lausninni stendur $3x^3+21x+18$ (vantar mínus fyrir framan $3x^3$). Rétt er $-3x^3+21x+18$.'
      }]
    }
  ]
});
