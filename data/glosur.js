/* Glósur: handskrifaðar glósur skrifaðar upp sem texti og stærðfræði.
   Hver hluti: { id, title, pages: 'myndablaðsíður', blocks: [...] }
   Blokkir:
     { p: 'texti með $stærðfræði$ og **feitu**' }       málsgrein
     { m: 'LaTeX' }                                         formúla í sérlínu
     { box: 'LaTeX', label: 'valfrjáls texti' }             innrömmuð formúla
     { ex: 'Fyrirsögn', q: 'texti', steps: ['LaTeX', ...], ans: 'LaTeX eða texti', ansText: true }
     { note: 'texti' }                                      athugasemd
   Notað er String.raw svo skástrik í LaTeX þurfi ekki að tvöfalda. */
(function () {
  var r = String.raw;
  window.GLOSUR = window.GLOSUR || [];
  function add(x) { window.GLOSUR.push(x); }

  add({
    id: 'bein-lina', title: 'Bein lína í hnitakerfinu',
    blocks: [
      { p: '**Hvað einkennir hnit á y-ás?** Þau hafa hnitin $(0,\\,y)$, til dæmis $(0,3)$, $(0,1)$ og $(0,-3)$.' },
      { p: '**Hvað einkennir hnit á x-ás?** Þau hafa öll hnitin $(x,\\,0)$.' },
      { p: '**Fjarlægðarformúlan.** Fjarlægðin $d$ milli punktanna $(x_1,y_1)$ og $(x_2,y_2)$ er hliðin á rétthyrndum þríhyrningi með skammhliðarnar $x_2-x_1$ og $y_2-y_1$:' },
      { m: r`d^2=(x_2-x_1)^2+(y_2-y_1)^2` },
      { box: r`d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}` },
      { ex: 'Dæmi 1', q: 'Reiknaðu fjarlægðina milli punktanna $A=(-3,2)$ og $B=(5,8)$.',
        steps: [r`d=\sqrt{(5+3)^2+(8-2)^2}`, r`d=\sqrt{64+36}=\sqrt{100}`], ans: r`d=10` },
      { ex: 'Dæmi 2', q: 'Finndu gildi $k$ ef punkturinn $P=(2{,}5;\\,k)$ er í sömu fjarlægð frá punktunum $A=(1,5)$ og $B=(2,1)$.',
        steps: [
          r`\sqrt{(2{,}5-1)^2+(k-5)^2}=\sqrt{(2{,}5-2)^2+(k-1)^2}`,
          r`2{,}25+k^2-10k+25=0{,}25+k^2-2k+1`,
          r`k^2-10k+27{,}25=k^2-2k+1{,}25`,
          r`26=8k`], ans: r`k=3{,}25` }
    ]
  });

  add({
    id: 'hallatala', title: 'Hallatala beinnar línu',
    blocks: [
      { p: 'Hallatölur línanna á myndinni: $A=\\dfrac{3}{1}=3$, $B=\\dfrac{2}{2}=1$, $C=0$ og $D$ hefur **óskilgreinda** hallatölu.' },
      { p: '**Lárétt** lína er alltaf með hallatöluna $0$. **Lóðrétt** lína er með óskilgreinda hallatölu.' },
      { p: '**Hallatöluformúlan.** Hallatala línu í gegnum punktana $(x_1,y_1)$ og $(x_2,y_2)$, þar sem $x_1\\ne x_2$:' },
      { box: r`h=\frac{y_2-y_1}{x_2-x_1}` },
      { p: 'Ef $x_1=x_2$ (lóðrétt lína) þá er hallatalan óskilgreind.' },
      { ex: 'Dæmi 1', q: 'Reiknaðu hallatölu línu í gegnum punktana:' },
      { ex: 'a)', q: '$(5,3)$ og $(-3,7)$', steps: [r`h=\frac{7-3}{-3-5}=\frac{4}{-8}`], ans: r`h=-\tfrac12` },
      { ex: 'b)', q: '$(-4,5)$ og $(-4,10)$', steps: [r`h=\frac{10-5}{-4+4}=\frac{5}{0}\ \text{(ekki hægt)}`], ans: 'óskilgreind hallatala', ansText: true },
      { ex: 'c)', q: '$(9,3)$ og $(-2,3)$', steps: [r`h=\frac{3-3}{-2-9}=\frac{0}{-11}`], ans: r`h=0\ \text{(línan er lárétt)}` }
    ]
  });

  add({
    id: 'punkthallajafna', title: 'Punkthallajafna línu',
    blocks: [
      { p: 'Jafna línu með hallatölu $h$ sem liggur í gegnum gefinn punkt með hnitin $(x_1,y_1)$ er:' },
      { box: r`y-y_1=h(x-x_1)` },
      { ex: 'Dæmi 1', q: 'Finndu jöfnu línu sem hefur hallatöluna $3$ og liggur í gegnum punktinn $(2,5)$.',
        steps: [r`y-5=3(x-2)`, r`y-5=3x-6`], ans: r`y=3x-1` },
      { ex: 'Dæmi 2', q: 'Finndu jöfnu sem gengur í gegnum punktana $A=(2,4)$ og $B=(5,-2)$.',
        steps: [r`h=\frac{-2-4}{5-2}=\frac{-6}{3}=-2`, r`y-4=-2(x-2)`, r`y-4=-2x+4`], ans: r`y=-2x+8` },
      { ex: 'Dæmi 3', q: 'Hver er jafna línunnar sem gengur í gegnum punktinn $(5,-3)$ og hefur óskilgreinda hallatölu?', ans: r`x=5` },
      { ex: 'Dæmi 4', q: 'Hver er jafna línu sem hefur hallatöluna $0$ og gengur í gegnum punktinn $(3,2)$?', ans: r`y=2` }
    ]
  });

  add({
    id: 'skurdhallajafna', title: 'Skurðhallajafna línu',
    blocks: [
      { box: r`y=hx+k` },
      { p: 'Hér er $h$ hallatalan og $k$ skurðpunktur við $y$-ás, það er punkturinn $(0,k)$.' },
      { ex: 'Dæmi 1', q: 'Hverjar eru jöfnur línanna?' },
      { ex: 'a)', q: 'Línan gengur í gegnum punktinn $(0,2)$ og hallatalan er $3$.',
        steps: [r`2=3\cdot 0+k`, r`2=k`], ans: r`y=3x+2` },
      { ex: 'b)', q: 'Línan gengur í gegnum punktinn $(2,-3)$ og hallatalan er $3$.',
        steps: [r`-3=3\cdot 2+k`, r`-3=6+k`, r`-9=k`], ans: r`y=3x-9` }
    ]
  });

  add({
    id: 'skurdpunktar', title: 'Að finna skurðpunkta línu við ása hnitakerfisins',
    blocks: [
      { p: 'Settu $0$ í stað $y$ til að finna skurðpunkt við $x$-ás, og $0$ í stað $x$ til að finna skurðpunkt við $y$-ás.' },
      { ex: 'Dæmi 1', q: 'Finndu skurðpunkta línunnar $y=-4x+1$ við ása hnitakerfisins.' },
      { ex: 'Skurðpunktur við x-ás', steps: [r`0=-4x+1`, r`4x=1`, r`x=\tfrac14`], ans: r`\left(\tfrac14,\,0\right)` },
      { ex: 'Skurðpunktur við y-ás', steps: [r`y=-4\cdot 0+1`, r`y=1`], ans: r`(0,\,1)` },
      { ex: 'Dæmi 2', q: 'Liggur punkturinn $(10,22)$ á línunni $y=5x-30$?',
        steps: [r`22=5\cdot 10-30`, r`22=50-30`, r`22\ne 20`], ans: 'Nei', ansText: true }
    ]
  });

  add({
    id: 'almenn-jafna', title: 'Almenn jafna línu',
    blocks: [
      { box: r`Ax+By+C=0` },
      { p: 'Til dæmis má skrifa $y=3x-4$ (skurðhallaform) á almennu formi með því að draga $3x$ frá og leggja $4$ við: ' },
      { m: r`y-3x+4=0` },
      { p: 'Þá er $A=-3$, $B=1$ og $C=4$.' },
      { box: r`h=-\frac{A}{B}`, label: 'Hallatalan' },
      { box: r`\left(0,\,-\frac{C}{B}\right)`, label: 'Skurðpunktur við y-ás' },
      { box: r`\left(-\frac{C}{A},\,0\right)`, label: 'Skurðpunktur við x-ás' },
      { ex: 'Dæmi 1', q: 'Jafna línu er $6x-3y+12=0$. Finndu hallatölu línunnar og skurðpunkta við ása hnitakerfisins.',
        steps: [r`A=6,\quad B=-3,\quad C=12`, r`h=-\frac{6}{-3}=2`,
                r`\text{y-ás: }\left(0,\,-\tfrac{12}{-3}\right)=(0,4)`, r`\text{x-ás: }\left(-\tfrac{12}{6},\,0\right)=(-2,0)`],
        ans: r`h=2,\quad (0,4),\quad (-2,0)` }
    ]
  });

  add({
    id: 'hornrettar-linur', title: 'Hornréttar línur',
    blocks: [
      { p: 'Margfeldi hallatalna hornréttra lína er alltaf $-1$:' },
      { box: r`h_1\cdot h_2=-1` },
      { ex: 'Dæmi 1', q: 'Eru línurnar $2x-y+3=0$ og $x+2y-4=0$ hornréttar?',
        steps: [r`2x-y+3=0\ \Rightarrow\ y=2x+3`, r`x+2y-4=0\ \Rightarrow\ 2y=-x+4\ \Rightarrow\ y=-\tfrac{x}{2}+2`, r`2\cdot\left(-\tfrac12\right)=-1`],
        ans: 'Já, línurnar eru hornréttar.', ansText: true },
      { ex: 'Dæmi 2', q: 'Finndu jöfnu línu sem gengur í gegnum punktinn $(2,5)$ og er hornrétt á línuna $y=3x-2$.',
        steps: [r`h\cdot 3=-1\ \Rightarrow\ h=-\tfrac13`, r`y-5=-\tfrac13(x-2)`, r`y-5=-\tfrac{x}{3}+\tfrac23`], ans: r`y=-\tfrac{x}{3}+5\tfrac23` }
    ]
  });

  add({
    id: 'tveggja-stigs', title: '4. kafli: 2. stigs jöfnur',
    blocks: [
      { ex: 'Dæmi 1', q: '$x^2=121$', steps: [r`x=\pm\sqrt{121}`], ans: r`x=\pm 11` },
      { ex: 'Dæmi 2', q: '$x^2=-5$', ans: 'Engin lausn', ansText: true },
      { ex: 'Dæmi 3', q: '$3x^2=21$', steps: [r`x^2=7`], ans: r`x=\pm\sqrt{7}` },
      { ex: 'Dæmi 4', q: '$4x^2-16=0$', steps: [r`4x^2=16`, r`x^2=4`], ans: r`x=\pm 2` },
      { ex: 'Dæmi 5', q: '$(x+1)^2=9$', steps: [r`x+1=\pm 3`], ans: r`x=-4\ \text{eða}\ x=2` }
    ]
  });

  add({
    id: 'thattun-jofnur', title: '2. stigs jöfnur leystar með þáttun',
    blocks: [
      { p: 'Þáttaðu jöfnuna og notaðu að margfeldi er $0$ þegar annar hvor þátturinn er $0$.' },
      { ex: 'Dæmi 1', q: '$x^2-7x+12=0$', steps: [r`(x-3)(x-4)=0`], ans: r`x_1=3,\quad x_2=4` },
      { ex: 'Dæmi 2', q: '$x^2+2x=0$', steps: [r`x(x+2)=0`], ans: r`x_1=0,\quad x_2=-2` },
      { ex: 'Dæmi 3', q: '$2x^2-4x+2=0$', steps: [r`2(x^2-2x+1)=0`, r`2(x-1)(x-1)=0`], ans: r`x=1` },
      { ex: 'Dæmi 4', q: '$4x^2-2x=6$', steps: [r`4x^2-2x-6=0`, r`2(2x^2-x-3)=0`, r`2(2x-3)(x+1)=0`], ans: r`x_1=1{,}5,\quad x_2=-1` },
      { ex: 'Dæmi 5', q: '$-x^2-x+6=0$', steps: [r`-1(x^2+x-6)=0`, r`-1(x+3)(x-2)=0`], ans: r`x_1=-3,\quad x_2=2` },
      { ex: 'Dæmi 6', q: '$\\tfrac12x^2+2x-6=0$',
        steps: [r`x^2+4x-12=0\quad(\cdot 2)`, r`(x+6)(x-2)=0`], ans: r`x_1=-6,\quad x_2=2` }
    ]
  });

  add({
    id: 'fylla-ferninginn', title: 'Að fylla ferninginn',
    blocks: [
      { p: 'Bættu $\\left(\\tfrac{b}{2}\\right)^2$ við báðum megin svo vinstri hliðin verði ferningur.' },
      { ex: 'Dæmi 1', q: '$x^2+8x-10=0$',
        steps: [r`x^2+8x=10`, r`x^2+8x+16=26\quad\left(\tfrac82\right)^2=16`, r`(x+4)^2=26`, r`x+4=\pm\sqrt{26}`], ans: r`x=-4\pm\sqrt{26}` },
      { ex: 'Dæmi 2', q: '$x^2-7x-3=0$',
        steps: [r`x^2-7x=3`, r`x^2-7x+\tfrac{49}{4}=\tfrac{61}{4}\quad\left(-\tfrac72\right)^2=\tfrac{49}{4}`,
                r`\left(x-\tfrac72\right)^2=\tfrac{61}{4}`, r`x-\tfrac72=\pm\tfrac{\sqrt{61}}{2}`], ans: r`x=\frac{7\pm\sqrt{61}}{2}` }
    ]
  });

  add({
    id: 'lausnarformulan', title: 'Lausnarformúlan',
    blocks: [
      { p: 'Með henni er hægt að leysa allar 2. stigs jöfnur. Ef jafnan er $ax^2+bx+c=0$ má leysa hana með þessari formúlu:' },
      { box: r`x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}` },
      { p: 'Það sem er undir rótinni, $b^2-4ac$, er kallað **aðgreinir**.' },
      { p: '1. Ef $b^2-4ac>0$ þá eru **tvær** lausnir.<br>2. Ef $b^2-4ac=0$ þá er **ein** lausn.<br>3. Ef $b^2-4ac<0$ þá er **engin** lausn.' },
      { ex: 'Dæmi 1', q: '$3x^2+7x-6=0$',
        steps: [r`a=3,\quad b=7,\quad c=-6`, r`x=\frac{-7\pm\sqrt{7^2-4\cdot3\cdot(-6)}}{2\cdot3}`, r`x=\frac{-7\pm\sqrt{121}}{6}=\frac{-7\pm 11}{6}`],
        ans: r`x=-3\ \text{eða}\ x=\tfrac23` },
      { ex: 'Dæmi 2', q: '$\\dfrac{x-1}{3}=\\dfrac{x}{x+1}$',
        steps: [r`(x-1)(x+1)=3x`, r`x^2-1=3x`, r`x^2-3x-1=0`, r`a=1,\quad b=-3,\quad c=-1`,
                r`x=\frac{3\pm\sqrt{(-3)^2-4\cdot1\cdot(-1)}}{2\cdot1}`], ans: r`x=\frac{3\pm\sqrt{13}}{2}` },
      { ex: 'Dæmi 3', q: '$x(x+3)=5x-6$',
        steps: [r`x^2+3x=5x-6`, r`x^2-2x+6=0`, r`a=1,\quad b=-2,\quad c=6`,
                r`x=\frac{2\pm\sqrt{(-2)^2-4\cdot1\cdot6}}{2\cdot1}=\frac{2\pm\sqrt{-20}}{2}`],
        ans: 'Engin lausn, því að ekki er hægt að taka rót af neikvæðri tölu.', ansText: true }
    ]
  });

  add({
    id: 'dulbunar', title: 'Dulbúnar annars stigs jöfnur',
    blocks: [
      { p: 'Jöfnur sem líta ekki út eins og 2. stigs jöfnur en verða það með **innsetningu**: kallaðu $x^2$ (eða $x^3$) eitthvað nýtt, til dæmis $u$.' },
      { ex: 'Dæmi 1', q: 'Leystu jöfnuna $x^4+5x^2-14=0$. Kallaðu $u=x^2$.',
        steps: [r`u^2+5u-14=0`, r`(u-2)(u+7)=0`, r`u=2\quad\text{eða}\quad u=-7`,
                r`x^2=2\ \Rightarrow\ x=\pm\sqrt2`, r`x^2=-7\ \Rightarrow\ \text{engin lausn}`], ans: r`x=\pm\sqrt{2}` },
      { ex: 'Dæmi 2', q: 'Leystu jöfnuna $x^6+2x^3-15=0$. Kallaðu $u=x^3$.',
        steps: [r`u^2+2u-15=0`, r`(u+5)(u-3)=0`, r`u=-5\quad\text{eða}\quad u=3`,
                r`x^3=-5\ \Rightarrow\ x=\sqrt[3]{-5}`, r`x^3=3\ \Rightarrow\ x=\sqrt[3]{3}`], ans: r`x=\sqrt[3]{-5}\ \text{eða}\ x=\sqrt[3]{3}` },
      { ex: 'Dæmi 3', q: 'Leystu jöfnuna $x^4-6x^2+7=0$. Kallaðu $u=x^2$.',
        steps: [r`u^2-6u+7=0`, r`u=\frac{6\pm\sqrt{(-6)^2-4\cdot1\cdot7}}{2\cdot1}=\frac{6\pm\sqrt{36-28}}{2}`,
                r`u=\frac{6\pm\sqrt8}{2}=\frac{6\pm2\sqrt2}{2}=3\pm\sqrt2`,
                r`x_1^2=3+\sqrt2\ \Rightarrow\ x_1=\pm\sqrt{3+\sqrt2}`, r`x_2^2=3-\sqrt2\ \Rightarrow\ x_2=\pm\sqrt{3-\sqrt2}`],
        ans: r`x=\pm\sqrt{3+\sqrt2}\ \text{eða}\ x=\pm\sqrt{3-\sqrt2}` }
    ]
  });

  add({
    id: 'ferningsrotarjofnur', title: 'Ferningsrótarjöfnur',
    blocks: [
      { note: 'Það þarf að prófa lausnirnar og setja í upphaflegu jöfnuna, því hækkun í annað veldi getur búið til falskar lausnir.' },
      { ex: 'Dæmi 1', q: 'Leystu jöfnuna $3+\\sqrt{x-1}=x$.',
        steps: [r`\sqrt{x-1}=x-3`, r`x-1=x^2-6x+9`, r`x^2-7x+10=0`, r`(x-5)(x-2)=0`, r`x_1=5\quad x_2=2`] },
      { ex: 'Prófun', q: 'Settu báðar lausnir í upphaflegu jöfnuna.',
        steps: [r`x=2:\ 3+\sqrt{2-1}=3+1\ne 2\ \Rightarrow\ \text{ekki lausn}`, r`x=5:\ 3+\sqrt{5-1}=3+2=5\ \Rightarrow\ 5=5\ \checkmark`],
        ans: r`x=5` }
    ]
  });

  add({
    id: 'fleygbogar', title: '5. kafli: Fleygbogar',
    blocks: [
      { p: '**Helstu eiginleikar fleygboga** $y=ax^2+bx+c$:' },
      { p: '1. Ef $a>0$ þá opnast fleygboginn **upp**. Ef $a<0$ þá opnast hann **niður**.<br>2. **Núllstöðvar** finnast með því að leysa jöfnuna $ax^2+bx+c=0$.<br>3. Skurðpunktur við $y$-ás er $(0,\\,c)$.<br>4. **Samhverfuás** er $x=-\\dfrac{b}{2a}$.<br>5. **Topppunktur** finnst með því að setja $x=-\\dfrac{b}{2a}$ í jöfnu fleygbogans.' },
      { ex: 'Dæmi 1', q: 'Teiknaðu graf $y=-x^2+4x-3$.',
        steps: [
          r`\text{Núllstöðvar: } x^2-4x+3=0\ \Rightarrow\ (x-1)(x-3)=0\ \Rightarrow\ x_1=1,\ x_2=3`,
          r`\text{Skurðpunktar við x-ás: } (1,0)\ \text{og}\ (3,0)`,
          r`\text{Skurðpunktur við y-ás: } (0,-3)`,
          r`\text{Samhverfuás: } x=-\frac{b}{2a}=\frac{-4}{2\cdot(-1)}=\frac{-4}{-2}=2`,
          r`\text{Topppunktur: } y=-2^2+4\cdot2-3=-4+8-3=1\ \Rightarrow\ (2,1)`,
          r`\text{Aukapunktur: } x=5:\ y=-5^2+4\cdot5-3=-8\ \Rightarrow\ (5,-8)`],
        },
      { fig: { type: 'graph', xmin: -1, xmax: 6, ymin: -9, ymax: 3, xstep: 1, ystep: 1, alt: 'Fleygboginn y = -x² + 4x - 3',
               fns: [{ f: '-x*x+4*x-3' }], vlines: [{ x: 2, label: 'x = 2' }],
               points: [{ x: 1, y: 0, label: '(1,0)', dx: -34, dy: 16 }, { x: 3, y: 0, label: '(3,0)', dy: 16 }, { x: 0, y: -3, label: '(0,−3)', dx: 8 },
                        { x: 2, y: 1, label: 'Topppunktur (2,1)', dx: 8, dy: -8 }, { x: 5, y: -8, label: '(5,−8)', dx: -6, anchor: 'end' }] },
        caption: 'Fleygboginn $y=-x^2+4x-3$ með samhverfuás $x=2$.' },
      { ex: 'Að reikna gildi fasta', q: 'Reiknaðu gildi fastanna $b$ og $c$ ef $x=-3$ og $x=-4$ eru núllstöðvar fleygbogans $y=x^2+bx+c$.',
        steps: [r`(x+3)(x+4)=x^2+7x+12`], ans: r`b=7,\quad c=12` },
      { ex: 'Dæmi 2', q: 'Reiknaðu gildi $a$ og $b$ ef fleygboginn $y=ax^2+bx+5$ hefur topppunktinn $(3,-4)$.',
        steps: [
          r`\text{1) Settu } x=3,\ y=-4:\quad -4=9a+3b+5\ \Rightarrow\ -9=9a+3b`,
          r`\text{2) Samhverfuás: } 3=\frac{-b}{2a}\ \Rightarrow\ -6a=b`,
          r`\text{3) Settu } -6a \text{ í stað } b:\quad -9=9a+3\cdot(-6a)=9a-18a=-9a\ \Rightarrow\ a=1`,
          r`b=-6\cdot1=-6`], ans: r`a=1,\quad b=-6` }
    ]
  });

  add({
    id: 'skurdpunktar-grafa', title: 'Skurðpunktar tveggja grafa',
    blocks: [
      { ex: 'Dæmi 1', q: 'Finndu skurðpunkta fleygbogans $y=-0{,}5x^2+3$ og línunnar $y=2x+5$.',
        steps: [r`-0{,}5x^2+3=2x+5`, r`0=0{,}5x^2+2x+2\quad(\cdot 2)`, r`x^2+4x+4=0`, r`(x+2)(x+2)=0\ \Rightarrow\ x=-2`,
                r`y=2\cdot(-2)+5=-4+5=1`], ans: r`(-2,\,1)` },
      { fig: { type: 'graph', xmin: -7, xmax: 5, ymin: -4, ymax: 11, xstep: 1, ystep: 1, alt: 'Fleygbogi og lína sem snertast í punktinum (-2,1)',
               fns: [{ f: '-0.5*x*x+3' }, { f: '2*x+5' }], points: [{ x: -2, y: 1, label: '(−2,1)', dx: 8, dy: 16 }] },
        caption: 'Línan $y=2x+5$ snertir fleygbogann $y=-0{,}5x^2+3$ í punktinum $(-2,1)$ (tvöföld lausn).' }
    ]
  });

  add({
    id: 'margliduddeiling', title: 'Margliðudeiling og stuðladeiling',
    blocks: [
      { ex: 'Margliðudeiling', q: 'Reiknaðu $\\dfrac{2x^3+4x^2-3}{x-2}$.',
        steps: [
          r`2x^3+4x^2+0x-3:(x-2)`,
          r`2x^2\cdot(x-2)=2x^3-4x^2\ \Rightarrow\ \text{afgangur } 8x^2+0x-3`,
          r`8x\cdot(x-2)=8x^2-16x\ \Rightarrow\ \text{afgangur } 16x-3`,
          r`16\cdot(x-2)=16x-32\ \Rightarrow\ \text{afgangur } 29`],
        ans: r`2x^2+8x+16+\frac{29}{x-2}` },
      { p: '**Stuðladeiling.** Í $\\dfrac{2x^3+4x^2-3}{x-2}$ er $2x^3+4x^2-3$ **deilistofn** og $x-2$ **deilir**. Hvernig fæ ég $0$ út úr deilinum? Jú, ef $x=2$. Skrifaðu stuðlana með $0x$ fyrir vantandi lið: $2x^3+4x^2+0x-3$.' },
      { m: r`\begin{array}{r|rrrr} 2 & 2 & 4 & 0 & -3 \\ & & 4 & 16 & 32 \\ \hline & 2 & 8 & 16 & 29 \end{array}` },
      { p: 'Neðsta línan eru stuðlar útkomunnar og síðasta talan er afgangurinn:' },
      { m: r`2x^2+8x+16+\frac{29}{x-2}` }
    ]
  });

  add({
    id: 'leifa', title: 'Að finna leif þegar deilt er í margliðu',
    blocks: [
      { p: 'Deilingin **gengur upp** ef afgangurinn er $0$.' },
      { ex: 'Dæmi 1', q: 'Finndu leifina þegar deilt er í margliðuna $f(x)=x^3+2x^2-3$ með $x+3$.',
        steps: [r`x+3=0\ \Rightarrow\ x=-3`, r`f(-3)=(-3)^3+2(-3)^2-3=-27+18-3`], ans: r`f(-3)=-12\quad\Rightarrow\quad \frac{-12}{x+3}` },
      { ex: 'Dæmi 2', q: 'Deilingin er $\\dfrac{x^2+4x-12}{x-k}$. Finndu gildi tölunnar $k$ ef deilingin gengur upp.',
        steps: [r`k^2+4k-12=0`, r`(k+6)(k-2)=0`], ans: r`k=-6\ \text{eða}\ k=2` }
    ]
  });

  add({
    id: 'heiltolureglan', title: 'Margliðudeiling: heiltöluregla',
    blocks: [
      { p: 'Heiltölulausnir (ef einhverjar eru) eru stuðlar í fastaliðnum, hér $\\pm1,\\pm2,\\pm4$. Prófaðu mögulegar lausnir.' },
      { ex: 'Dæmi 1', q: 'Leystu jöfnuna $3x^3-10x^2-9x+4=0$.',
        steps: [
          r`x=\pm1,\ \pm2,\ \pm4`,
          r`x=1:\ 3\cdot1^3-10\cdot1^2-9\cdot1+4=-12\ne0`,
          r`x=-1:\ 3\cdot(-1)^3-10\cdot(-1)^2-9\cdot(-1)+4=0\ \checkmark`,
          r`\begin{array}{r|rrrr} -1 & 3 & -10 & -9 & 4 \\ & & -3 & 13 & -4 \\ \hline & 3 & -13 & 4 & 0 \end{array}`,
          r`(x+1)(3x^2-13x+4)=0`, r`3x^2-13x+4=(3x-1)(x-4)`, r`(x+1)(3x-1)(x-4)=0`],
        ans: r`x=-1,\quad x=\tfrac13,\quad x=4` }
    ]
  });

  add({
    id: 'reikna-studla', title: 'Að reikna stuðla í margliðu',
    blocks: [
      { ex: 'Dæmi 1', q: 'Reiknaðu gildi $a$ og $b$ ef $x=1$ og $x=-1$ eru lausnir á jöfnunni $x^3+ax^2+bx+2=0$.',
        steps: [r`(x-1)(x+1)(x-2)=x^3+ax^2+bx+2`, r`(x^2-1)(x-2)=x^3-2x^2-x+2`], ans: r`a=-2,\quad b=-1` }
    ]
  });

  add({
    id: 'thattun', title: 'Margliðuþáttun',
    blocks: [
      { ex: 'Dæmi 1', q: 'Þáttaðu margliðuna $x^3-4x^2+x+6$.',
        steps: [
          r`\text{Mögulegar lausnir: } x=\pm1,\ \pm2,\ \pm3,\ \pm6`,
          r`(-1)^3-4\cdot(-1)^2+(-1)+6=0\ \Rightarrow\ (x+1)\ \text{er þáttur}`,
          r`\begin{array}{r|rrrr} -1 & 1 & -4 & 1 & 6 \\ & & -1 & 5 & -6 \\ \hline & 1 & -5 & 6 & 0 \end{array}`,
          r`x^2-5x+6=(x-3)(x-2)`], ans: r`x^3-4x^2+x+6=(x-3)(x-2)(x+1)` }
    ]
  });

  add({
    id: 'ojofnur-haerra-stigs', title: 'Ójöfnur af hærra stigi',
    blocks: [
      { ex: 'Dæmi 1', q: 'Leystu ójöfnuna $-x^3+4x^2+4x-16<0$.',
        steps: [
          r`x=2\ \text{passar}`,
          r`\begin{array}{r|rrrr} 2 & -1 & 4 & 4 & -16 \\ & & -2 & 4 & 16 \\ \hline & -1 & 2 & 8 & 0 \end{array}`,
          r`(x-2)(-x^2+2x+8)<0`, r`-(x-2)(x^2-2x-8)<0`, r`-(x-2)(x-4)(x+2)<0`,
          r`\text{Núllstöðvar: } x=2,\ x=4,\ x=-2\quad\text{(prófaðu gildi í hverju bili á formerkjalínu)}`],
        ans: r`-2<x<2\quad\text{eða}\quad x>4\qquad\bigl(\,]-2,2[\ \ ]4,\infty[\,\bigr)` },
      { ex: 'Dæmi 2', q: 'Leystu ójöfnuna $x^4-13x^2+36\ge 0$. Kallaðu $u=x^2$.',
        steps: [r`u^2-13u+36\ge0`, r`(u-9)(u-4)\ge0`, r`(x^2-9)(x^2-4)\ge0`, r`(x+3)(x-3)(x+2)(x-2)\ge0`,
                r`\text{Núllstöðvar: } x=\pm3,\ x=\pm2\quad\text{(prófaðu gildi í hverju bili á formerkjalínu)}`],
        ans: r`x\le-3\ \text{eða}\ -2\le x\le2\ \text{eða}\ x\ge3\qquad\bigl(\,]-\infty,-3]\ \ [-2,2]\ \ [3,\infty[\,\bigr)` },
      { ex: 'Dæmi 3: tvöföld núllstöð', q: 'Leystu ójöfnuna $4x^3+8x^2-3x-9<0$. Talan $x=1$ er lausn á samsvarandi jöfnu og því er $(x-1)$ þáttur.',
        steps: [
          r`\begin{array}{r|rrrr} 1 & 4 & 8 & -3 & -9 \\ & & 4 & 12 & 9 \\ \hline & 4 & 12 & 9 & 0 \end{array}`,
          r`4x^2+12x+9=(2x+3)(2x+3)=(2x+3)^2`, r`(2x+3)^2(x-1)<0`,
          r`x=-\tfrac32\ \text{(tvöföld núllstöð, formerkið breytist ekki)},\quad x=1`],
        ans: r`x<1\ \text{og}\ x\ne-\tfrac32\qquad\bigl(\,]-\infty,-\tfrac32[\ \ ]-\tfrac32,1[\,\bigr)` }
    ]
  });

  add({
    id: 'sannanir', title: 'Sannanir',
    blocks: [
      { h: 'Sannaðu fjarlægðarformúluna' },
      { p: 'Látum $A=(x_1,y_1)$ og $B=(x_2,y_2)$ vera tvo punkta í hnitakerfi. Drögum beina línu milli $A$ og $B$ (hlið $c$). Drögum láréttu línu frá $A$ og lóðrétta frá $B$, og þær skerast í punktinum $C=(x_2,y_1)$ svo til verður rétthyrndur þríhyrningur.' },
      { p: 'Lengdin milli $A$ og $C$ er $b=x_2-x_1$ og milli $B$ og $C$ er $a=y_2-y_1$. Setjum þetta í reglu Pýþagórasar:' },
      { m: r`c^2=a^2+b^2=(y_2-y_1)^2+(x_2-x_1)^2` },
      { box: r`c=\sqrt{(y_2-y_1)^2+(x_2-x_1)^2}` },
      { h: 'Sannaðu lausnarformúluna (4a-reglan)' },
      { p: 'Sýndu hvernig lausnarformúlan fæst þegar þú leysir 2. stigs jöfnuna $ax^2+bx+c=0$. Aðferðin: **(1)** margfalda báðar hliðar með $4a$ og **(2)** bæta $b^2$ við báðar hliðar.' },
      { m: r`\begin{aligned} ax^2+bx+c&=0 \\ 4a^2x^2+4abx+4ac&=0 \\ 4a^2x^2+4abx&=-4ac \\ 4a^2x^2+4abx+b^2&=b^2-4ac \\ (2ax+b)^2&=b^2-4ac \\ 2ax+b&=\pm\sqrt{b^2-4ac} \\ 2ax&=-b\pm\sqrt{b^2-4ac} \\ x&=\frac{-b\pm\sqrt{b^2-4ac}}{2a} \end{aligned}` },
      { h: 'Sannaðu leifaregluna' },
      { p: 'Þegar $(x-a)$ er deilt í margliðuna $f(x)$ fæst ný margliða $k(x)$ og einhver afgangur $r$:' },
      { m: r`\frac{f(x)}{x-a}=k(x)+\frac{r}{x-a}\ \Rightarrow\ f(x)=k(x)\cdot(x-a)+r` },
      { p: 'Setjum $x=a$:' },
      { m: r`f(a)=k(a)\cdot(a-a)+r=k(a)\cdot 0+r` },
      { box: r`f(a)=r`, label: 'Afgangurinn er gildi margliðunnar í a' }
    ]
  });
})();
