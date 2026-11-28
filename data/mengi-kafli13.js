(function () {
  var NAMES = ['Fó', 'Kö', 'Fi'];

  /* ---------- 1. Vennmynd úr texta ---------- */
  var q1 = {
    n: 1, pts: '6 %', tags: ['Mengi', 'Vennmyndir'],
    q: 'Í íþróttaháskóla í Noregi skráðu sig 123 nemendur. 40 völdu fótbolta sem valfag. 49 völdu körfubolta sem valfag og 57 völdu fimleika sem valfag. Fótbolta og körfubolta völdu 12 nemendur, körfubolta og fimleika völdu 17 nemendur og fimleika og fótbolta völdu 9 nemendur. Öll fögin þrjú völdu 4 nemendur.',
    parts: [
      {
        l: 'a', pts: '4 %', q: 'Teiknaðu vennmynd.',
        ans: r`Fótbolti eingöngu 23, körfubolti eingöngu 24, fimleikar eingöngu 35; fótbolti og körfubolti eingöngu 8, körfubolti og fimleikar eingöngu 13, fimleikar og fótbolti eingöngu 5; öll þrjú 4; ekkert 11`,
        steps: [
          s('Byrjum **í miðjunni**, því þar eru þau sem völdu öll þrjú fögin: 4 nemendur. Alltaf er best að fylla út vennmynd inn frá miðju og út.', r`\text{Fó}\cap\text{Kö}\cap\text{Fi}=4`),
          s('Tölurnar um „tvö fög" ná líka yfir þá sem völdu öll þrjú. Til að finna þá sem völdu **eingöngu** þessi tvö fög drögum við 4 frá hverri.', r`\text{Fó og Kö: } 12-4=8 \qquad \text{Kö og Fi: } 17-4=13 \qquad \text{Fi og Fó: } 9-4=5`),
          s('Nú finnum við þá sem völdu **eingöngu eitt** fag. Drögum frá heildarfjölda í fagi þá sem eru nú þegar komnir í hringinn (þrjú svæði inni í hverjum hring).', r`\text{Fó: } 40-(8+5+4)=23`),
          s('Eins fyrir hin tvö.', r`\text{Kö: } 49-(8+13+4)=24 \qquad \text{Fi: } 57-(13+5+4)=35`),
          s('Loks þeir sem völdu ekkert fag: allir 123 nemendurnir að frádregnum þeim sem eru í hringjunum.', r`123-(23+24+35+8+5+13+4)=123-112=11`)
        ],
        plot: venn3({ names: NAMES, labels: { A: '23', B: '24', C: '35', AB: '8', AC: '5', BC: '13', ABC: '4', out: '11' }, alt: 'Vennmynd með fótbolta, körfubolta og fimleikum' }),
        tip: 'Gott er að athuga í lokin: summa alls í hringjunum og utan þeirra verður að vera heildarfjöldinn (112 + 11 = 123 ✓). Athugaðu líka hring fyrir hring: fótbolti $23+8+5+4=40$ ✓.'
      },
      {
        l: 'b', pts: '1 %', q: 'Hvað völdu margir eingöngu körfubolta sem valfag?',
        ans: r`$24$ nemendur`,
        steps: [s('Lesum af vennmyndinni svæðið sem er bara inni í hring körfubolta (ekki í hinum tveimur).', r`24`)]
      },
      {
        l: 'c', pts: '1 %', q: 'Hvað voru margir sem völdu ekkert af þessum fögum?',
        ans: r`$11$ nemendur`,
        steps: [s('Þeir eru utan allra þriggja hringjanna en inni í ramma grunnmengisins (123 nemendur).', r`123-112=11`)]
      }
    ]
  };

  /* ---------- 2. Mengi með stökum ---------- */
  var G = r`G=\{0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15\}`;
  var q2 = {
    n: 2, pts: '21 %', tags: ['Mengi', 'Vennmyndir'],
    q: r`Gefin eru grunnmengið $G=\{0,1,2,\dots,15\}$ og mengin` + '\n' + r`$A=\{2,4,6,8,10\}$` + '\n' + r`$B=\{7,8,9,10,11,12,13\}$` + '\n' + r`$C=\{0,1,2\}$`,
    parts: [
      {
        l: 'a', pts: '3 %', q: 'Teiknaðu vennmynd.',
        ans: r`Sjá mynd.`,
        steps: [
          s('Finnum fyrst hvar mengin skarast. $A$ og $B$ eiga sameiginlegt 8 og 10; $A$ og $C$ eiga sameiginlegt 2; $B$ og $C$ eiga ekkert sameiginlegt.', r`A\cap B=\{8,10\},\quad A\cap C=\{2\},\quad B\cap C=\{\,\}`),
          s('Setjum þessi stök í skörunarsvæðin og síðan hin stök hvers mengis í sín svæði. Stök sem eru í engu mengi ($3,5,14,15$) fara **utan hringjanna** en inni í rammanum.', r`\text{Utan hringja: } 3,\;5,\;14,\;15`)
        ],
        plot: venn3({ small: true, labels: { A: '4, 6', B: '7, 9, 11\\n12, 13', C: '0, 1', AB: '8, 10', AC: '2', out: '3, 5\\n14, 15' }, alt: 'Vennmynd með mengjunum A, B og C' })
      },
      {
        l: 'b', pts: '2 %', q: r`$A\cap B=$`, ans: r`$\{8,10\}$`,
        steps: [s('Sniðmengi: stökin sem eru **bæði** í $A$ og $B$.', r`A\cap B=\{8,10\}`)]
      },
      {
        l: 'c', pts: '2 %', q: r`$B\cap C=$`, ans: r`$\{\,\}$ (tómt mengi)`,
        steps: [s('Ekkert stak er bæði í $B$ og $C$ ($B$ byrjar á 7 en $C$ endar á 2). Sniðmengið er tómt mengi.', r`B\cap C=\{\,\}=\varnothing`)]
      },
      {
        l: 'd', pts: '2 %', q: r`$(A\cup B)'=$`, ans: r`$\{0,1,3,5,14,15\}$`,
        steps: [
          s('Reiknum fyrst það sem er í sviganum. Sammengi: stök sem eru í $A$ **eða** $B$ (hvert stak talið einu sinni).', r`A\cup B=\{2,4,6,7,8,9,10,11,12,13\}`),
          s('Fyllimengið eru þau stök grunnmengisins $G$ sem eru **ekki** í $A\\cup B$.', r`(A\cup B)'=\{0,1,3,5,14,15\}`)
        ]
      },
      {
        l: 'e', pts: '2 %', q: r`$B'=$`, ans: r`$\{0,1,2,3,4,5,6,14,15\}$`,
        steps: [s('Fyllimengi $B$: allt í $G$ sem er ekki í $B=\\{7,\\dots,13\\}$, þ.e. allt fyrir neðan 7 og allt fyrir ofan 13.'.replace(/\\\\/g, '\\'), r`B'=\{0,1,2,3,4,5,6,14,15\}`)]
      },
      {
        l: 'f', pts: '2 %', q: r`$A\setminus B=$`, ans: r`$\{2,4,6\}$`,
        steps: [
          s('Mismengi $A\\setminus B$: stökin í $A$ sem eru **ekki** í $B$. Tökum 8 og 10 út því þau eru í $B$.'.replace(/\\\\/g, '\\'), r`A\setminus B=\{2,4,6,8,10\}\setminus\{8,10\}=\{2,4,6\}`)
        ]
      },
      {
        l: 'g', pts: '2 %', q: r`$G\setminus(B\cup C)=$`, ans: r`$\{3,4,5,6,14,15\}$`,
        steps: [
          s('Sammengi $B$ og $C$:', r`B\cup C=\{0,1,2,7,8,9,10,11,12,13\}`),
          s('Tökum þessi stök burt úr $G$ (allt sem eftir stendur):', r`G\setminus(B\cup C)=\{3,4,5,6,14,15\}`)
        ]
      },
      {
        l: 'h', pts: '2 %', q: r`$(A\cup C)\cap B=$`, ans: r`$\{8,10\}$`,
        steps: [
          s('Sviginn fyrst:', r`A\cup C=\{0,1,2,4,6,8,10\}`),
          s('Nú tökum við þau stök sem eru líka í $B=\{7,\\dots,13\}$.', r`(A\cup C)\cap B=\{8,10\}`)
        ]
      },
      {
        l: 'i', pts: '2 %', q: r`$(A\cup B)\cap C=$`, ans: r`$\{2\}$`,
        steps: [
          s('Sviginn fyrst:', r`A\cup B=\{2,4,6,7,8,9,10,11,12,13\}`),
          s('Af stökum $C=\{0,1,2\}$ er aðeins 2 í $A\\cup B$.', r`(A\cup B)\cap C=\{2\}`)
        ]
      },
      {
        l: 'j', pts: '2 %', q: r`$(A\cap B)\cup C=$`, ans: r`$\{0,1,2,8,10\}$`,
        steps: [
          s('Sviginn fyrst:', r`A\cap B=\{8,10\}`),
          s('Sameinum við $C=\{0,1,2\}$ og röðum stökunum í stærðarröð.', r`(A\cap B)\cup C=\{0,1,2,8,10\}`)
        ]
      }
    ]
  };

  /* ---------- 3. Mengi af vennmynd ---------- */
  var q3 = {
    n: 3, pts: '4 %', tags: ['Mengi', 'Vennmyndir'],
    q: 'Lýstu á táknmáli mengi skyggða svæðisins á vennmyndinni.',
    fig: venn3({ shade: ['B', 'AB', 'BC', 'ABC', 'AC'], alt: 'Vennmynd þar sem allur hringur B og skörun A og C er skyggð' }),
    parts: [{
      ans: r`$(A\cap C)\cup B$`,
      steps: [
        s('Skoðum hvað er skyggt: **allur hringur $B$** og að auki svæðið þar sem $A$ og $C$ skarast.', r`B \quad\text{og}\quad A\cap C`),
        s('Skyggða svæðið er allt sem er í $B$ **eða** í skörun $A$ og $C$. „Eða" er sammengi $\\cup$.', r`(A\cap C)\cup B`)
      ],
      tip: 'Þetta má líka skrifa $B\\cup(A\\cap C)$. Röð í sammengi skiptir ekki máli.'.replace(/\\\\/g, '\\')
    }]
  };

  /* ---------- 4. Hlutmengi ---------- */
  var q4 = {
    n: 4, pts: '2 %', tags: ['Mengi'],
    q: 'Hvað á mengið með 5 stökum mörg hlutmengi?',
    parts: [{
      ans: r`$2^5=32$`,
      steps: [
        s('Í hverju hlutmengi er hvert stak annaðhvort **með** eða **ekki með**: tveir möguleikar fyrir hvert stak.', r`\underbrace{2\cdot2\cdot2\cdot2\cdot2}_{5\text{ stök}}`),
        s('Margföldum möguleikana saman.', r`2^5=32`)
      ],
      tip: 'Mengi með $n$ stökum hefur $2^n$ hlutmengi (tómt mengið og mengið sjálft eru talin með).'
    }]
  };

  var q5 = {
    n: 5, pts: '2 %', tags: ['Mengi'],
    q: r`Tilgreindu öll hlutmengi mengisins $\{1,2,3\}$.`,
    parts: [{
      ans: r`$\{\,\},\ \{1\},\ \{2\},\ \{3\},\ \{1,2\},\ \{1,3\},\ \{2,3\},\ \{1,2,3\}$`,
      steps: [
        s('Förum eftir fjölda staka í hlutmenginu svo við gleymum engu.', r`0\text{ stök: } \{\,\}`),
        s('Eitt stak:', r`\{1\},\ \{2\},\ \{3\}`),
        s('Tvö stök:', r`\{1,2\},\ \{1,3\},\ \{2,3\}`),
        s('Þrjú stök (mengið sjálft):', r`\{1,2,3\}`),
        s('Alls 8 hlutmengi. Það passar við $2^3=8$ (sjá verkefni 4).', r`1+3+3+1=8`)
      ]
    }]
  };

  /* ---------- 6. Réttar fullyrðingar ---------- */
  function tf(l, stmt, ok, why) {
    return {
      l: l, q: stmt, ans: ok ? 'Rétt' : 'Rangt',
      steps: [s(why, '')]
    };
  }
  var q6 = {
    n: 6, pts: '4 %', tags: ['Mengi', 'Talnamengi'],
    q: 'Merktu við réttar fullyrðingar.',
    parts: [
      tf('a', r`$-2\in\mathbb{N}$`, false, 'Náttúrulegu tölurnar $\\mathbb{N}$ eru $0,1,2,3,\\dots$ (eða $1,2,3,\\dots$). Neikvæðar tölur eru ekki í $\\mathbb{N}$.'),
      tf('b', r`$\mathbb{N}\subset\mathbb{Z}$`, true, 'Allar náttúrulegar tölur eru heilar tölur, svo $\\mathbb{N}$ er hlutmengi $\\mathbb{Z}$.'),
      tf('c', r`$\{2\pi\}\subset\mathbb{R}$`, true, 'Talan $2\\pi$ er rauntala. Mengið $\\{2\\pi\\}$ er því hlutmengi í $\\mathbb{R}$ (táknið $\\subset$ á við um **mengi** sem hlutmengi annars mengis).'),
      tf('d', r`$0{,}45\in\mathbb{N}$`, false, 'Talan $0{,}45$ er ekki heil tala og því ekki náttúruleg tala. Hún er í $\\mathbb{Q}$.'),
      tf('e', r`$\{2\}\in\mathbb{R}$`, false, '$\\in$ er notað um **stak** í mengi. $\\{2\\}$ er mengi, ekki stak í $\\mathbb{R}$. Rétt væri $\\{2\\}\\subset\\mathbb{R}$ eða $2\\in\\mathbb{R}$.'),
      tf('f', r`$2\subset\mathbb{Q}$`, false, '$\\subset$ er notað um **mengi** sem hlutmengi. $2$ er stak, svo rétt væri $2\\in\\mathbb{Q}$.'),
      tf('g', r`$\{\,\}\subset\mathbb{N}$`, true, 'Tómt mengið er hlutmengi í öllum mengjum.'),
      tf('h', r`$\sqrt4\in\mathbb{Z}$`, true, '$\\sqrt4=2$, sem er heil tala.')
    ]
  };

  /* ---------- 7. Skyggja svæði ---------- */
  var q7 = {
    n: 7, pts: '4 %', tags: ['Mengi', 'Vennmyndir'],
    q: r`Sýndu mengið $(A\cup C)\setminus(A\cap B)$ á teikningu með því að skyggja svæði á vennmyndinni.`,
    fig: venn3({ alt: 'Auð vennmynd með mengjunum A, B og C' }),
    parts: [{
      ans: r`Skyggja á $A$ og $C$ en **ekki** skörun $A$ og $B$ (þar með talið miðjuna).`,
      steps: [
        s('$A\\cup C$: allt sem er í $A$ eða $C$. Það eru báðir hringirnir.'.replace(/\\\\/g, '\\'), r`A\cup C`),
        s('$A\\cap B$: skörun hringjanna $A$ og $B$ (líka miðjan þar sem $C$ er með). Þetta svæði er **dregið frá**.'.replace(/\\\\/g, '\\'), r`A\cap B`),
        s('Eftir verða: hluti $A$ sem er ekki í $B$, allur $C$ nema miðjan, þ.e. $C$ eingöngu, skörun $A$ og $C$ (án $B$) og skörun $B$ og $C$ (án $A$).', r`(A\cup C)\setminus(A\cap B)`)
      ],
      plot: venn3({ shade: ['A', 'AC', 'C', 'BC'], alt: 'Skyggt: A án B, allur C nema miðjan' }),
      tip: 'Svæðin átta í vennmynd: $A$ eingöngu, $B$ eingöngu, $C$ eingöngu, $A\\cap B$, $A\\cap C$, $B\\cap C$, miðjan og utan hringja. Merktu fyrst í huganum hvaða svæði tilheyra hverjum hluta og settu síðan saman.'.replace(/\\\\/g, '\\')
    }]
  };

  /* ---------- 8. Ójöfnur ---------- */
  var q8 = {
    n: 8, pts: '9 %', tags: ['Ójöfnur'],
    q: 'Leystu ójöfnurnar.',
    parts: [
      {
        l: 'a', pts: '3 %', q: '$-5x<70$',
        ans: r`$x>-14$`,
        steps: [
          s('Deilum báðum megin með $-5$. Þegar deilt er með **neikvæðri** tölu snýst ójafnan við: $<$ verður $>$.', r`x>\frac{70}{-5}`),
          s('Reiknum.', r`x>-14`)
        ],
        plot: { type: 'numline', min: -18, max: -10, ticks: [-18, -16, -14, -12, -10], segs: [{ a: -14, ac: false, b: null }], alt: 'x > −14' },
        tip: 'Ójafnan snýst við við margföldun eða deilingu með neikvæðri tölu. Tilvalið að prófa: $x=0$: $-5\\cdot0=0<70$ ✓ og $0>-14$ ✓.'.replace(/\\\\/g, '\\')
      },
      {
        l: 'b', pts: '3 %', q: '$2(x+5)<x+5+x$',
        ans: r`Engin lausn`,
        steps: [
          s('Margföldum inn í sviga til vinstri og leggjum saman $x$ til hægri.', r`2x+10<2x+5`),
          s('Drögum $2x$ frá báðum megin. Þá hverfa $x$-in.', r`10<5`),
          s('Þetta er **aldrei** satt, sama hvaða tala er sett inn fyrir $x$. Þess vegna er engin lausn til.', r`\text{Engin lausn}`)
        ]
      },
      {
        l: 'c', pts: '3 %', q: '$3x+7+x<2(2x+7)$',
        ans: r`Allar rauntölur: $x\in\mathbb{R}$`,
        steps: [
          s('Leggjum saman $x$-liðina vinstra megin og margföldum inn í sviga hægra megin.', r`4x+7<4x+14`),
          s('Drögum $4x$ frá báðum megin. Þá hverfa $x$-in.', r`7<14`),
          s('Þetta er **alltaf** satt, sama hvað $x$ er. Ójafnan gildir því fyrir allar rauntölur.', r`x\in\mathbb{R}\ \ (=\ ]-\infty,\infty[)`)
        ]
      }
    ]
  };

  var q9 = {
    n: 9, pts: '6 %', tags: ['Ójöfnur'],
    q: 'Leystu ójöfnuna og svaraðu líka með talnalínu og biltákni.',
    parts: [{
      q: '$13x-7<-3(2-x)$',
      ans: r`$x<\tfrac1{10}$, þ.e. $]-\infty,\tfrac1{10}[$`,
      steps: [
        s('Margföldum inn í sviga hægra megin ($-3\\cdot2=-6$ og $-3\\cdot(-x)=+3x$).'.replace(/\\\\/g, '\\'), r`13x-7<-6+3x`),
        s('Söfnum $x$ vinstra megin og tölunum hægra megin: drögum $3x$ frá og leggjum 7 við báðum megin.', r`13x-3x<-6+7 \;\Rightarrow\; 10x<1`),
        s('Deilum með $10$ (jákvæð tala, ójafnan snýst ekki við).', r`x<\frac1{10}`),
        s('Talan $\\frac{1}{10}$ er ekki með (strangt $<$), svo hringurinn er opinn og biltáknið er opið.'.replace(/\\\\/g, '\\'), r`]-\infty,\tfrac1{10}[`)
      ],
      plot: { type: 'numline', min: -1, max: 1, ticks: [-1, 0, { x: 0.1, l: '1/10' }, 1], segs: [{ a: null, b: 0.1, bc: false }], alt: 'x < 1/10' }
    }]
  };

  /* ---------- 10. Tvöfaldar ójöfnur ---------- */
  var q10 = {
    n: 10, pts: '27 %', tags: ['Ójöfnur'],
    q: 'Leystu ójöfnurnar og svaraðu líka með talnalínu og biltákni ef hægt er.',
    parts: [
      {
        l: 'a', pts: '9 %', q: '$5-3x\\le 2x-10<x+9$'.replace(/\\\\/g, '\\'),
        ans: r`$3\le x<19$, þ.e. $[3,19[$`,
        steps: [
          s('Tvöföld ójafna er í raun **tvær** ójöfnur sem báðar þurfa að gilda: $5-3x\\le 2x-10$ og $2x-10<x+9$. Leysum hvora fyrir sig.'.replace(/\\\\/g, '\\'), ''),
          s('Fyrri ójafnan: færum $x$-liði vinstra megin og tölur hægra megin.', r`5-3x\le2x-10 \;\Rightarrow\; 15\le5x \;\Rightarrow\; x\ge3`),
          s('Seinni ójafnan:', r`2x-10<x+9 \;\Rightarrow\; x<19`),
          s('Bæði þarf að gilda, svo við tökum **sniðmengi** talnalínanna: $x$ er á milli 3 og 19. Talan 3 er með (lokaður endi), talan 19 ekki.', r`3\le x<19 \;=\; [3,19[`)
        ],
        plot: { type: 'numline', min: 0, max: 22, ticks: [0, 3, 10, 19, 22], rows: [{ label: 'x ≥ 3', segs: [{ a: 3, ac: true, b: null }] }, { label: 'x < 19', segs: [{ a: null, b: 19, bc: false }] }, { label: 'Svar', segs: [{ a: 3, ac: true, b: 19, bc: false }] }], alt: 'x á bilinu [3, 19[' }
      },
      {
        l: 'b', pts: '9 %', q: r`$\dfrac{5(1-x)}{2\cdot5}\le\dfrac{x+1}{10}<-\dfrac{2(3+x)}{5\cdot2}$`,
        ans: r`Engin lausn`,
        steps: [
          s('Styttum brotin: $\\frac{5(1-x)}{2\\cdot5}=\\frac{1-x}{2}$ og $\\frac{2(3+x)}{5\\cdot2}=\\frac{3+x}{5}$. Margföldum alla þrjá hluta ójöfnunnar með samnefnaranum **10** (jákvæð tala, svo ójöfnurnar snúast ekki við).'.replace(/\\\\/g, '\\'), r`5(1-x)\le x+1<-2(3+x)`),
          s('Margföldum inn í sviga.', r`5-5x\le x+1<-6-2x`),
          s('Fyrri ójafnan: $5-5x\\le x+1$. Færum $x$ og tölur sitt til hvorrar hliðar og deilum með 6.'.replace(/\\\\/g, '\\'), r`4\le6x \;\Rightarrow\; x\ge\frac23`),
          s('Seinni ójafnan: $x+1<-6-2x$.', r`3x<-7 \;\Rightarrow\; x<-\frac73`),
          s('Við þurfum $x\\ge\\frac23$ **og** $x<-\\frac73$ í einu. Það er ekki hægt: engin tala er bæði stærri en $\\frac23$ og minni en $-\\frac73$. Sniðmengið er tómt.'.replace(/\\\\/g, '\\'), r`\text{Engin lausn}`)
        ],
        plot: { type: 'numline', min: -4, max: 3, ticks: [{ x: -7 / 3, l: '−7/3' }, 0, { x: 2 / 3, l: '2/3' }, 2], rows: [{ label: 'x ≥ 2/3', segs: [{ a: 2 / 3, ac: true, b: null }] }, { label: 'x < −7/3', segs: [{ a: null, b: -7 / 3, bc: false }] }], alt: 'Línurnar skarast ekki' }
      },
      {
        l: 'c', pts: '9 %', q: r`$\dfrac{2(1-x)}{3\cdot2}\le\dfrac{x+4}{6}<\dfrac{3(1+x)}{2\cdot3}$`,
        ans: r`$x>\tfrac12$, þ.e. $]\tfrac12,\infty[$`,
        steps: [
          s('Margföldum alla þrjá hluta með samnefnaranum **6** til að losna við brotin.', r`2(1-x)\le x+4<3(1+x)`),
          s('Margföldum inn í sviga.', r`2-2x\le x+4<3+3x`),
          s('Fyrri ójafnan: $2-2x\\le x+4$.'.replace(/\\\\/g, '\\'), r`-2\le3x \;\Rightarrow\; x\ge-\frac23`),
          s('Seinni ójafnan: $x+4<3+3x$.', r`1<2x \;\Rightarrow\; x>\frac12`),
          s('Bæði þarf að gilda. Talan $\\frac12$ er stærri en $-\\frac23$, svo seinni skilyrðið ræður: ef $x>\\frac12$ þá gildir líka $x\\ge-\\frac23$.'.replace(/\\\\/g, '\\'), r`x>\frac12 \;=\; \left]\tfrac12,\infty\right[`)
        ],
        plot: { type: 'numline', min: -1.5, max: 2, ticks: [-1, { x: -2 / 3, l: '−2/3' }, 0, { x: 0.5, l: '1/2' }, 1, 2], rows: [{ label: 'x ≥ −2/3', segs: [{ a: -2 / 3, ac: true, b: null }] }, { label: 'x > 1/2', segs: [{ a: 0.5, ac: false, b: null }] }, { label: 'Svar', segs: [{ a: 0.5, ac: false, b: null }] }], alt: 'x > 1/2' }
      }
    ]
  };

  /* ---------- 11. Algildisjöfnur ---------- */
  var q11 = {
    n: 11, pts: '10 %', tags: ['Algildi'],
    q: 'Leystu algildisjöfnurnar.',
    parts: [
      {
        l: 'a', pts: '5 %', q: '$|x-8|=-9$',
        ans: r`Engin lausn`,
        steps: [
          s('Algildi er fjarlægð frá núlli og því **aldrei neikvætt**: $|\\text{eitthvað}|\\ge0$.'.replace(/\\\\/g, '\\'), r`|x-8|\ge0`),
          s('Jafnan segir að algildið sé $-9$, sem er ómögulegt. Því er engin lausn.', r`\text{Engin lausn}`)
        ]
      },
      {
        l: 'b', pts: '5 %', q: '$|2x-3|=7$',
        ans: r`$x=5$ eða $x=-2$`,
        steps: [
          s('$|2x-3|=7$ þýðir að $2x-3$ er $7$ **eða** $-7$.', r`2x-3=7 \quad\text{eða}\quad 2x-3=-7`),
          s('Fyrri jafnan: leggjum 3 við og deilum með 2.', r`2x=10 \;\Rightarrow\; x=5`),
          s('Seinni jafnan:', r`2x=-4 \;\Rightarrow\; x=-2`),
          s('Athugum: $|2\\cdot5-3|=7$ ✓ og $|2\\cdot(-2)-3|=|-7|=7$ ✓.'.replace(/\\\\/g, '\\'), r`x\in\{-2,\,5\}`)
        ]
      }
    ]
  };

  /* ---------- 12. Bil á talnalínu ---------- */
  var q12 = {
    n: 12, pts: '5 %', tags: ['Mengi', 'Ójöfnur'],
    q: r`Gefin eru mengin $A=\{x\mid x\ge-2\}$ og $B=\{x\mid x<4\}$ í grunnmenginu $G=\mathbb{R}$. Skrifaðu upp eftirfarandi mengi á talnalínu og með biltákni.`,
    parts: [
      {
        l: 'a', pts: '1 %', q: '$A=$', ans: r`$[-2,\infty[$`,
        steps: [s('$x\\ge-2$: talan $-2$ er með (lokaður endi) og línan nær til hægri.'.replace(/\\\\/g, '\\'), r`A=[-2,\infty[`)],
        plot: { type: 'numline', min: -5, max: 6, segs: [{ a: -2, ac: true, b: null }], alt: 'A' },
        note: 'Í handskrifuðu lausninni er biltáknið skrifað $[2,\\infty[$. Það er ritvilla: talnalínan sýnir rétt $-2$ og biltáknið á að vera $[-2,\\infty[$.'.replace(/\\\\/g, '\\')
      },
      {
        l: 'b', pts: '1 %', q: '$B=$', ans: r`$]-\infty,4[$`,
        steps: [s('$x<4$: talan 4 er ekki með (opinn endi) og línan nær til vinstri.', r`B=]-\infty,4[`)],
        plot: { type: 'numline', min: -5, max: 6, segs: [{ a: null, b: 4, bc: false }], alt: 'B' }
      },
      {
        l: 'c', pts: '1 %', q: r`$A\cap B=$`, ans: r`$[-2,4[$`,
        steps: [s('Sniðmengið er þar sem bæði gildir $x\\ge-2$ og $x<4$.'.replace(/\\\\/g, '\\'), r`A\cap B=[-2,4[`)],
        plot: { type: 'numline', min: -5, max: 6, segs: [{ a: -2, ac: true, b: 4, bc: false }], alt: 'A∩B' }
      },
      {
        l: 'd', pts: '1 %', q: r`$B\setminus A=$`, ans: r`$]-\infty,-2[$`,
        steps: [s('Stökin í $B$ sem eru ekki í $A$: allt fyrir neðan $-2$. Talan $-2$ er í $A$ og er því ekki með.', r`B\setminus A=]-\infty,-2[`)],
        plot: { type: 'numline', min: -5, max: 6, segs: [{ a: null, b: -2, bc: false }], alt: 'B\\A' }
      },
      {
        l: 'e', pts: '1 %', q: r`$B'=$`, ans: r`$[4,\infty[$`,
        steps: [s('Fyllimengi $B$: allt sem er ekki í $B$, þ.e. $x\\ge4$. Nú er 4 með, því 4 er ekki í $B$.'.replace(/\\\\/g, '\\'), r`B'=[4,\infty[`)],
        plot: { type: 'numline', min: -5, max: 6, segs: [{ a: 4, ac: true, b: null }], alt: 'B′' }
      }
    ]
  };

  /* ---------- 13. Æfing af töflu ---------- */
  var SH = {
    a: ['A', 'B', 'C', 'AB', 'AC', 'BC', 'ABC'],
    b: ['ABC'],
    c: ['C', 'AC', 'BC', 'ABC', 'AB'],
    d: ['AB', 'AC', 'ABC'],
    e: ['A'],
    f: ['AC', 'ABC']
  };
  function wb(l, ans, expl, alt) {
    return {
      l: l, q: 'Lýstu skyggða svæðinu á táknmáli.',
      fig: venn3({ shade: SH[l], alt: alt }),
      ans: ans,
      steps: expl
    };
  }
  var q13 = {
    n: 13, tags: ['Mengi', 'Vennmyndir'],
    q: 'Æfing af töflu: lýstu skyggðu svæðunum á táknmáli.',
    flag: 'Þetta verkefni er teiknað eftir ljósmynd af töflu (ekki úr prófinu sjálfu). Skyggðu svæðin eru túlkuð út frá myndinni. Önnur rétt svör eru jafngild séu þau skrifuð á annan hátt (t.d. $B\\cup(A\\cap C)$ og $(A\\cap C)\\cup B$).'.replace(/\\\\/g, '\\'),
    parts: [
      wb('a', r`$A\cup B\cup C$`, [
        s('Allir þrír hringirnir eru skyggðir, þ.e. allt sem er í $A$, $B$ **eða** $C$. „Eða" er sammengi.', r`A\cup B\cup C`)
      ], 'Allir þrír hringirnir skyggðir'),
      wb('b', r`$A\cap B\cap C$`, [
        s('Aðeins miðjan er skyggð, svæðið sem er í $A$ **og** $B$ **og** $C$. „Og" er sniðmengi.', r`A\cap B\cap C`)
      ], 'Aðeins miðjan skyggð'),
      wb('c', r`$(A\cap B)\cup C$`, [
        s('Allur hringur $C$ er skyggður.', r`C`),
        s('Að auki er svæðið þar sem $A$ og $B$ skarast skyggt (efri hluti þess liggur utan $C$).', r`A\cap B`),
        s('Sett saman með sammengi:', r`(A\cap B)\cup C`)
      ], 'C allur skyggður og skörun A og B'),
      wb('d', r`$A\cap(B\cup C)$`, [
        s('Skyggða svæðið er allt sem er í $A$ **og** jafnframt í $B$ **eða** $C$.', r`A\cap(B\cup C)`),
        s('Það eru þrjú svæði: $A\\cap B$ án $C$, $A\\cap C$ án $B$ og miðjan. Sama svæði má skrifa $(A\\cap B)\\cup(A\\cap C)$.', r`(A\cap B)\cup(A\cap C)`)
      ], 'Skörun A við B eða C'),
      wb('e', r`$A\setminus(B\cup C)$`, [
        s('Aðeins sá hluti $A$ sem **ekki** er í $B$ og ekki í $C$ er skyggður.', r`A\setminus(B\cup C)`),
        s('Sama svæði má skrifa $A\\cap(B\\cup C)\'$.'.replace(/\\\\/g, '\\'), r`A\cap(B\cup C)'`)
      ], 'A án B og C'),
      wb('f', r`$A\cap C$`, [
        s('Skyggt er allt svæðið þar sem $A$ og $C$ skarast, þ.e. líka miðjan (hún er í $B$ líka, en það skiptir ekki máli).', r`A\cap C`)
      ], 'Skörun A og C')
    ]
  };

  EXAMS.push({
    id: 'mengi-kafli13',
    title: 'Mengi og ójöfnur (kafli 1–3)',
    group: 'annad',
    school: 'Garðaskóli',
    course: 'Fjölbrautaáfangi',
    kind: 'Kaflapróf',
    teacher: '',
    rules: 'Stærðfræðipróf úr köflum 1–3. Prósentur fyrir hvern lið eru gefnar í sviga. Gangi þér vel!',
    note: 'Handskrifuð lausn kennara er til grundvallar. Ein ritvilla er merkt með gulum reit (verkefni 12a). Verkefni 13 er aukaverkefni teiknað af töflu og er ekki hluti af prófinu sjálfu.',
    questions: [q1, q2, q3, q4, q5, q6, q7, q8, q9, q10, q11, q12, q13]
  });
})();
