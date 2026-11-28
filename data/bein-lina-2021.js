(function () {
  var q1 = {
    n: 1, pts: '5 stig', tags: ['Línur'],
    q: 'Gefnir eru punktarnir $(2,-3)$ og $(9,-2)$. Hver er fjarlægðin á milli þeirra?',
    parts: [{
      ans: r`$d=\sqrt{50}=5\sqrt2\approx 7{,}07$`,
      steps: [
        s('Fjarlægðarformúlan (Pýþagóras):', r`d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}`),
        s('Mismunur $x$-gilda: $9-2=7$. Mismunur $y$-gilda: $-2-(-3)=1$.', r`d=\sqrt{7^2+1^2}=\sqrt{49+1}=\sqrt{50}`),
        s('Einföldum rótina: $50=25\\cdot2$ og $\\sqrt{25}=5$.'.replace(/\\\\/g, '\\'), r`\sqrt{50}=\sqrt{25\cdot2}=5\sqrt2`)
      ]
    }]
  };

  var q2 = {
    n: 2, pts: '8 stig', tags: ['Línur'],
    q: 'Finndu gildi $k$ ef punkturinn $P=(1,k)$ er í sömu fjarlægð frá punktunum $A=(-2,2)$ og $B=(2,0)$.',
    parts: [{
      ans: r`$k=3$`,
      steps: [
        s('„Sama fjarlægð" þýðir að $PA=PB$. Skrifum báðar fjarlægðirnar með fjarlægðarformúlunni.', r`\sqrt{(1+2)^2+(k-2)^2}=\sqrt{(1-2)^2+(k-0)^2}`),
        s('Setjum báðar hliðar í annað veldi svo rótin hverfi.', r`9+(k-2)^2=1+k^2`),
        s('Margföldum út sviga: $(k-2)^2=k^2-4k+4$.', r`9+k^2-4k+4=1+k^2`),
        s('Drögum $k^2$ frá báðum megin. Þá hverfur annars stigs liðurinn og eftir verður línuleg jafna.', r`13-4k=1`),
        s('Leysum fyrir $k$.', r`-4k=-12 \;\Rightarrow\; k=3`),
        s('Prófun: $PA=\\sqrt{9+1}=\\sqrt{10}$ og $PB=\\sqrt{1+9}=\\sqrt{10}$ ✓.'.replace(/\\\\/g, '\\'), r`P=(1,3)`)
      ]
    }]
  };

  var q3 = {
    n: 3, pts: '6 stig', tags: ['Línur'],
    q: 'Finndu gildi $k$ ef línan í gegnum punktana $(4,-6)$ og $(10,k)$ hefur hallatöluna $2$.',
    parts: [{
      ans: r`$k=6$`,
      steps: [
        s('Hallatala er breyting í $y$ deilt með breytingu í $x$. Setjum hana jafna 2.', r`\frac{k-(-6)}{10-4}=2 \;\Rightarrow\; \frac{k+6}{6}=2`),
        s('Margföldum báðar hliðar með 6.', r`k+6=12`),
        s('Drögum 6 frá.', r`k=6`)
      ]
    }]
  };

  var q4 = {
    n: 4, pts: '8 stig', tags: ['Línur', 'Jöfnuhneppi'],
    q: 'Finndu skurðpunkt línanna $6x+3y-12=0$ og $-4x-4y+8=0$.',
    parts: [{
      ans: r`$(2,\,0)$`,
      steps: [
        s('Notum **samlagningaraðferð**: við viljum fá sömu stuðla fyrir $y$ með andstæðu formerki. Margföldum fyrri jöfnuna með 4 og seinni með 3, þá verða $y$-stuðlarnir $12$ og $-12$.', r`24x+12y-48=0 \qquad -12x-12y+24=0`),
        s('Leggjum jöfnurnar saman. $y$-liðirnir hverfa.', r`12x-24=0`),
        s('Leysum fyrir $x$.', r`x=2`),
        s('Setjum $x=2$ í fyrri frumjöfnuna og finnum $y$.', r`6\cdot2+3y-12=0 \;\Rightarrow\; 3y=0 \;\Rightarrow\; y=0`),
        s('Prófun í seinni jöfnu: $-4\\cdot2-4\\cdot0+8=0$ ✓.'.replace(/\\\\/g, '\\'), r`(2,0)`)
      ],
      plot: {
        type: 'graph', xmin: -3, xmax: 6, ymin: -4, ymax: 8, xstep: 1, ystep: 1,
        fns: [{ f: '-2*x+4', label: '6x+3y−12=0', lx: -2.9, ly: 7.2 }, { f: '-x+2', label: '−4x−4y+8=0', lx: 2.6, ly: -1.4 }],
        points: [{ x: 2, y: 0, label: '(2, 0)', dx: 8, dy: -8 }],
        alt: 'Línurnar skerast í (2, 0)'
      }
    }]
  };

  var q5 = {
    n: 5, tags: ['Línur'],
    q: 'Gefnir eru punktarnir $(-2,0)$ og $(1,9)$.',
    parts: [
      {
        l: 'a', pts: '5 stig', q: 'Hver er hallatala línunnar í gegnum punktana?',
        ans: r`$h=3$`,
        steps: [
          s('Hallatala = breyting í $y$ deilt með breytingu í $x$.', r`h=\frac{y_2-y_1}{x_2-x_1}`),
          s('Setjum inn.', r`h=\frac{9-0}{1-(-2)}=\frac{9}{3}=3`)
        ]
      },
      {
        l: 'b', pts: '5 stig', q: 'Hver er jafna línunnar í gegnum punktana?',
        ans: r`$y=3x+6$`,
        steps: [
          s('Notum punkt-hallaformúluna með punktinum $(-2,0)$ og $h=3$.', r`y-y_1=h(x-x_1)`),
          s('Setjum inn. Gætum að því að $x-(-2)=x+2$.', r`y-0=3(x+2)`),
          s('Margföldum inn í svigann.', r`y=3x+6`)
        ],
        tip: 'Prófaðu hinn punktinn: $x=1$ gefur $y=3\\cdot1+6=9$ ✓.'.replace(/\\\\/g, '\\')
      },
      {
        l: 'c', pts: '6 stig', q: 'Hver er skurðpunktur línunnar við $x$-ásinn?',
        ans: r`$(-2,\,0)$`,
        steps: [
          s('Á $x$-ásnum er $y=0$. Setjum það í jöfnuna.', r`0=3x+6`),
          s('Drögum 6 frá og deilum með 3.', r`-6=3x \;\Rightarrow\; x=-2`),
          s('Þetta er einmitt annar punkturinn sem var gefinn í upphafi.', r`(-2,0)`)
        ]
      },
      {
        l: 'd', pts: '3 stig', q: 'Hver er skurðpunktur línunnar við $y$-ásinn?',
        ans: r`$(0,\,6)$`,
        steps: [
          s('Á $y$-ásnum er $x=0$. Í jöfnu á formi $y=hx+k$ er $k$ einmitt $y$-skurðurinn.', r`y=3\cdot0+6=6`),
          s('Skurðpunkturinn er:', r`(0,6)`)
        ]
      },
      {
        l: 'e', pts: '3 stig', q: 'Teiknaðu línuna í hnitakerfið.',
        ans: r`Bein lína í gegnum $(-2,0)$, $(0,6)$ og $(1,9)$`,
        steps: [
          s('Merkjum punktana $(-2,0)$, $(0,6)$ og $(1,9)$ í hnitakerfið og drögum beina línu í gegnum þá.', r`y=3x+6`),
          s('Hallatalan 3 þýðir að línan hækkar um 3 fyrir hverja einingu til hægri.', r`h=3`)
        ],
        plot: {
          type: 'graph', xmin: -5, xmax: 3, ymin: -4, ymax: 10, xstep: 1, ystep: 1,
          fns: [{ f: '3*x+6' }],
          points: [{ x: -2, y: 0, label: '(−2, 0)', dx: -7, dy: 16, anchor: 'end' }, { x: 0, y: 6, label: '(0, 6)', dx: 8, dy: 4 }, { x: 1, y: 9, label: '(1, 9)', dx: 8, dy: 4 }],
          alt: 'Línan y = 3x + 6'
        }
      }
    ]
  };

  var q6 = {
    n: 6, tags: ['Línur', 'Hornréttar línur'],
    q: 'Línan $y=-2x+3$ er gefin.',
    parts: [
      {
        l: 'a', pts: '8 stig', q: 'Finndu jöfnu línu sem gengur í gegnum punktinn $(3,3)$ og er **hornrétt** á línuna sem er gefin.',
        ans: r`$y=\tfrac12x+\tfrac32$`,
        steps: [
          s('Hallatala gefnu línunnar er $-2$. Hallatölur hornréttra lína hafa margfeldið $-1$, þ.e. önnur er **neikvæð andhverfa** hinnar (snúum brotinu við og skiptum um formerki).', r`h_1\cdot h_2=-1 \;\Rightarrow\; h_2=-\frac{1}{-2}=\frac12`),
          s('Notum punkt-hallaformúluna með $(3,3)$ og $h=\\tfrac12$.', r`y-3=\tfrac12(x-3)`),
          s('Margföldum inn í svigann og leggjum 3 við báðum megin ($3=\\tfrac62$).', r`y=\tfrac12x-\tfrac32+3=\tfrac12x+\tfrac32`)
        ],
        plot: {
          type: 'graph', xmin: -3, xmax: 7, ymin: -3, ymax: 9, xstep: 1, ystep: 1,
          fns: [{ f: '-2*x+3', label: 'y = −2x + 3', lx: -2.8, ly: 8.1 }, { f: '0.5*x+1.5', label: 'y = ½x + 3/2', lx: 3.9, ly: 2.4 }],
          points: [{ x: 3, y: 3, label: '(3, 3)', dx: 7, dy: -9 }],
          alt: 'Tvær hornréttar línur í gegnum (3, 3)'
        }
      },
      {
        l: 'b', pts: '6 stig', q: 'Finndu jöfnu línu sem gengur í gegnum punktinn $(3,3)$ og er **samsíða** línunni sem er gefin.',
        ans: r`$y=-2x+9$`,
        steps: [
          s('Samsíða línur hafa **sömu hallatölu**: $h=-2$.', r`h=-2`),
          s('Punkt-hallaformúlan með $(3,3)$.', r`y-3=-2(x-3)`),
          s('Margföldum inn í svigann og leggjum 3 við.', r`y=-2x+6+3=-2x+9`)
        ]
      }
    ]
  };

  var q7 = {
    n: 7, pts: '6 stig', tags: ['Línur'],
    q: 'Teiknaðu þessar línur í hnitakerfi.',
    parts: [
      {
        l: 'a', q: '$y=\\frac23x-3$'.replace(/\\\\/g, '\\'),
        ans: r`Lína í gegnum $(0,-3)$ með hallatölu $\tfrac23$`,
        steps: [
          s('$y$-skurðurinn er $k=-3$, svo línan fer í gegnum $(0,-3)$.', r`(0,-3)`),
          s('Hallatalan $\\frac23$ þýðir: **3 til hægri, 2 upp**. Frá $(0,-3)$ komum við í $(3,-1)$ og síðan $(6,1)$.'.replace(/\\\\/g, '\\'), r`(0,-3),\;(3,-1),\;(6,1)`)
        ],
        plot: {
          type: 'graph', xmin: -6, xmax: 8, ymin: -6, ymax: 6, xstep: 1, ystep: 1,
          fns: [{ f: '2/3*x-3' }],
          points: [{ x: 0, y: -3, label: '(0, −3)', dx: 8, dy: 14 }, { x: 3, y: -1 }, { x: 6, y: 1 }],
          alt: 'Línan y = 2/3 x − 3'
        }
      },
      {
        l: 'b', q: '$y=-3x+4$',
        ans: r`Lína í gegnum $(0,4)$ með hallatölu $-3$`,
        steps: [
          s('$y$-skurðurinn er $k=4$, svo línan fer í gegnum $(0,4)$.', r`(0,4)`),
          s('Hallatalan $-3$ þýðir: **1 til hægri, 3 niður**. Frá $(0,4)$ komum við í $(1,1)$ og síðan $(2,-2)$.', r`(0,4),\;(1,1),\;(2,-2)`)
        ],
        plot: {
          type: 'graph', xmin: -3, xmax: 5, ymin: -5, ymax: 7, xstep: 1, ystep: 1,
          fns: [{ f: '-3*x+4' }],
          points: [{ x: 0, y: 4, label: '(0, 4)', dx: 8, dy: -4 }, { x: 1, y: 1 }, { x: 2, y: -2 }],
          alt: 'Línan y = −3x + 4'
        }
      }
    ]
  };

  var q8 = {
    n: 8, pts: '8 stig', tags: ['Línur', 'Hornréttar línur'],
    q: 'Lína $m$ fer gegnum punktana $(3,5)$ og $(5,1)$ og er **hornrétt** á línuna $n$ sem fer í gegnum punktinn $(6,4)$. Hver er jafna línunnar $n$?',
    parts: [{
      ans: r`$y=\tfrac12x+1$`,
      steps: [
        s('Finnum fyrst hallatölu línunnar $m$ úr punktunum tveimur.', r`h_m=\frac{1-5}{5-3}=\frac{-4}{2}=-2`),
        s('Lína $n$ er hornrétt á $m$, svo hallatölurnar hafa margfeldið $-1$.', r`h_n=-\frac{1}{-2}=\frac12`),
        s('Lína $n$ fer í gegnum $(6,4)$. Notum punkt-hallaformúluna.', r`y-4=\tfrac12(x-6)`),
        s('Margföldum inn í svigann og leggjum 4 við.', r`y=\tfrac12x-3+4=\tfrac12x+1`)
      ]
    }]
  };

  var q9 = {
    n: 9, pts: '10 stig', tags: ['Línur', 'Hornréttar línur'],
    q: 'Finndu gildi $a$ ef línurnar $ax+2y+8=0$ og $x+3y-12=0$ eru',
    parts: [
      {
        l: 'a', q: '**hornréttar**',
        ans: r`$a=-6$`,
        steps: [
          s('Skrifum báðar línurnar á formi $y=hx+k$ til að lesa hallatölurnar. Fyrri línan: $2y=-ax-8$.', r`y=-\frac a2x-4 \quad\Rightarrow\quad h_1=-\frac a2`),
          s('Seinni línan: $3y=-x+12$.', r`y=-\frac13x+4 \quad\Rightarrow\quad h_2=-\frac13`),
          s('Hornréttar línur: $h_1\\cdot h_2=-1$.'.replace(/\\\\/g, '\\'), r`\left(-\frac a2\right)\left(-\frac13\right)=-1 \;\Rightarrow\; \frac a6=-1`),
          s('Margföldum með 6.', r`a=-6`)
        ]
      },
      {
        l: 'b', q: '**samsíða**',
        ans: r`$a=\tfrac23$`,
        steps: [
          s('Samsíða línur hafa **sömu hallatölu**: $h_1=h_2$ (með $h_1=-\\frac a2$ og $h_2=-\\frac13$ frá lið a).'.replace(/\\\\/g, '\\'), r`-\frac a2=-\frac13`),
          s('Margföldum með $-2$.', r`a=\frac23`)
        ]
      }
    ]
  };

  var q10 = {
    n: 10, pts: '5 stig', tags: ['Línur'],
    q: 'Liggur punkturinn $(12,99)$ á línunni $y=7x+15$? Mundu að sýna útreikninga.',
    parts: [{
      ans: r`Já`,
      steps: [
        s('Punktur liggur á línu ef hnit hans uppfylla jöfnuna. Setjum $x=12$ inn og athugum hvort $y$ verður 99.', r`7\cdot12+15=84+15=99`),
        s('Hægri hliðin er 99, alveg eins og $y$-hnit punktsins. Punkturinn liggur því á línunni.', r`99=99\ \checkmark`)
      ]
    }]
  };

  var q11 = {
    n: 11, pts: '4 stig', tags: ['Línur'],
    q: 'Finndu jöfnu línu með hallatöluna $0$ sem liggur í gegnum punktinn $(1,2)$.',
    parts: [{
      ans: r`$y=2$`,
      steps: [
        s('Hallatala 0 þýðir að línan er **lárétt**: $y$ breytist ekki.', r`y=0\cdot x+k=k`),
        s('Línan fer í gegnum $(1,2)$, svo $y$ er alltaf 2.', r`y=2`)
      ]
    }]
  };

  var q12 = {
    n: 12, pts: '4 stig', tags: ['Línur'],
    q: 'Finndu jöfnu línu með óskilgreinda hallatölu sem liggur í gegnum punktinn $(1,2)$.',
    parts: [{
      ans: r`$x=1$`,
      steps: [
        s('Óskilgreind hallatala (deiling með núlli) þýðir að línan er **lóðrétt**.', r`\frac{\Delta y}{\Delta x}\ \text{með}\ \Delta x=0`),
        s('Á lóðréttri línu er $x$ alltaf eins. Línan fer í gegnum $(1,2)$, svo $x=1$.', r`x=1`)
      ],
      tip: 'Lárétt lína: $y=\\text{tala}$ (hallatala 0). Lóðrétt lína: $x=\\text{tala}$ (hallatala óskilgreind).'.replace(/\\\\/g, '\\')
    }]
  };

  EXAMS.push({
    id: 'bein-lina-2021',
    title: 'Próf úr beinni línu (haust 2021)',
    group: 'annad',
    school: 'Garðaskóli Garðabæ',
    course: 'Fjölbraut 10.b',
    kind: 'Kaflapróf',
    year: 2021,
    teacher: '',
    rules: 'Prófið er 100 stig. Notkun vasareiknis heimil. Próftími er 55 mínútur.',
    note: 'Á prófblaðinu eru tvö verkefni númeruð 8. Hér er síðara verkefnið númerað 9 og hin verkefnin færast til samræmis (alls 12 verkefni).',
    questions: [q1, q2, q3, q4, q5, q6, q7, q8, q9, q10, q11, q12]
  });
})();
