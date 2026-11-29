/* „Útskýring á mannamáli“ fyrir glósurnar. Sama snið og data/mannamal.js:
   lykillinn er 'glosur:<auðkenni kafla>', og hver kafli hefur inngang og hluta með
   p = hvað er gert, why = af hverju það virkar, err = algengar villur.
   Þarf að hlaðast á eftir data/mannamal.js (sem býr til window.PLAIN). */
(function () {
  var r = String.raw;
  window.PLAIN = window.PLAIN || {};
  function G(id, intro, blocks) { window.PLAIN['glosur:' + id] = { intro: intro, blocks: blocks }; }

  G('bein-lina', 'Hnitakerfi er kort þar sem hver punktur fær tvær tölur: hversu langt til hægri ($x$) og hversu hátt upp ($y$).', [
    { h: 'Ásarnir',
      p: [r`Punktur á $y$-ásnum hefur $x=0$ og punktur á $x$-ásnum hefur $y=0$.`],
      why: [r`Ásarnir eru tvær tölulínur sem mætast í $(0,0)$. Á $y$-ásnum ferðu hvorki til hægri né vinstri, svo $x$ er núll. Á $x$-ásnum ferðu hvorki upp né niður, svo $y$ er núll.`],
      err: [r`Að skrifa hnitin í öfugri röð. Fyrst kemur $x$ (lárétt), svo $y$ (lóðrétt).`] },
    { h: 'Fjarlægðarformúlan',
      p: [r`Finndu hve langt punktarnir eru í sundur lárétt ($x_2-x_1$) og lóðrétt ($y_2-y_1$), hefðu hvort tveggja í annað veldi, leggðu saman og taktu kvaðratrót.`],
      why: [r`Lárétta og lóðrétta bilið eru tvær skammhliðar í rétthyrndum þríhyrningi og beina leiðin milli punktanna er **langhliðin**. Pýþagóras segir að $d^2=a^2+b^2$, og formúlan er bara það skrifað með hnitum.`],
      err: [r`Að reikna $2-(-3)$ sem $-1$ í stað $5$ (tveir mínusar verða plús).`, r`Að gleyma að hefja í annað veldi áður en lagt er saman.`] },
    { h: 'Jafn langt frá tveimur punktum',
      p: [r`Skrifaðu fjarlægðina frá $P$ til hvors punkts, settu þær jafnar og hafðu báðar hliðar í annað veldi til að losna við rótina.`],
      why: [r`Ef tvær fjarlægðir eru jafnar eru ferningar þeirra líka jafnir. Liðurinn $k^2$ er báðum megin og strikast út, svo eftir stendur einföld jafna.`],
      err: [r`Að hefja sviga rangt í annað veldi: $(k-5)^2=k^2-10k+25$, ekki $k^2+25$.`] }
  ]);

  G('hallatala', 'Hallatala segir hversu brött lína er.', [
    { h: 'Hallatala',
      p: [r`$h=\dfrac{y_2-y_1}{x_2-x_1}$: breytingin í $y$ deilt með breytingunni í $x$.`],
      why: [r`Hallatalan segir hversu mikið línan **hækkar (eða lækkar) fyrir hverja eina einingu til hægri**. Af því að lína er bein er hallinn alls staðar sá sami, svo þú mátt velja hvaða tvo punkta sem er. Lárétt lína hækkar ekkert ($h=0$). Lóðrétt lína er „óendanlega brött“: nefnarinn er $0$ og hallatalan er óskilgreind.`],
      err: [r`Að nota punktana í mismunandi röð í teljara og nefnara.`, r`Að reyna að deila með $0$ og skrifa tölu. Svarið er „óskilgreind hallatala“.`] }
  ]);

  G('punkthallajafna', 'Með punkti og hallatölu er lína alveg ákveðin.', [
    { h: 'Punkthallajafna',
      p: [r`Notaðu $y-y_1=h(x-x_1)$ með punktinum sem þú þekkir, margfaldaðu inn í svigann og einangraðu $y$. Ef þú færð tvo punkta reiknarðu hallatöluna fyrst.`],
      why: [r`Hver annar punktur $(x,y)$ á línunni þarf að hafa sömu hallatölu miðað við $(x_1,y_1)$, svo $\frac{y-y_1}{x-x_1}=h$. Þegar báðar hliðar eru margfaldaðar með $x-x_1$ fæst formúlan. Hún er bara hallatölureglan skrifuð á annan hátt.`],
      err: [r`Að skrifa $x-(-2)$ sem $x-2$. Rétt er $x+2$.`, r`Að margfalda $h$ aðeins með fyrri lið sviga.`, r`Að nota formúluna fyrir lóðrétta línu. Hún er einfaldlega $x=$ tala, og lárétt lína er $y=$ tala.`] }
  ]);

  G('skurdhallajafna', 'Skurðhallaformið $y=hx+k$ sýnir allt um línuna strax.', [
    { h: 'Skurðhallaform',
      p: [r`$h$ er hallatalan og $k$ er þar sem línan sker $y$-ásinn. Ef þú veist $h$ og einn punkt seturðu punktinn inn og leysir fyrir $k$.`],
      why: [r`Þegar $x=0$ er $y=k$, svo $k$ er hæðin þar sem línan sker ásinn. Fyrir hvert skref til hægri bætist $h$ við hæðina. Þess vegna lýsir formið línunni fullkomlega með tveimur tölum.`],
      err: [r`Að rugla $h$ og $k$ saman.`, r`Að setja $x$ og $y$ í öfugri röð þegar punktur er settur inn.`] }
  ]);

  G('skurdpunktar', 'Skurðpunktur við ás er staðurinn þar sem ferill fer yfir ásinn.', [
    { h: 'Skurðpunktar við ása',
      p: [r`Fyrir $x$-ás seturðu $y=0$ og leysir fyrir $x$. Fyrir $y$-ás seturðu $x=0$ og reiknar $y$.`],
      why: [r`Á $x$-ásnum er hæðin núll, svo allir punktar þar hafa $y=0$. Á $y$-ásnum er lárétta staðan núll, svo þar er $x=0$.`],
      err: [r`Að setja $x=0$ til að finna $x$-skurð (rangur ás).`, r`Að gefa bara tölu í stað punkts. Skrifaðu $(2,0)$, ekki bara $2$.`] },
    { h: 'Liggur punktur á línu?',
      p: [r`Settu $x$ og $y$ punktsins inn í jöfnu línunnar og athugaðu hvort báðar hliðar verði jafnar.`],
      why: [r`Punktur er á línunni nákvæmlega þegar hnit hans uppfylla jöfnuna. Ef hliðarnar verða ólíkar ($22\ne20$) er punkturinn ekki á línunni.`],
      err: [r`Að setja bara annað hnitið inn og gleyma hinu.`] }
  ]);

  G('almenn-jafna', 'Almenn jafna er sama lína skrifuð á öðru formi.', [
    { h: 'Almenna formið $Ax+By+C=0$',
      p: [r`Hallatalan er $h=-\frac{A}{B}$, $y$-skurðurinn er $\left(0,-\frac{C}{B}\right)$ og $x$-skurðurinn er $\left(-\frac{C}{A},0\right)$.`],
      why: [r`Leystu jöfnuna fyrir $y$: $By=-Ax-C$, svo $y=-\frac{A}{B}x-\frac{C}{B}$. Þar sést að hallatalan er $-\frac{A}{B}$ og $k=-\frac{C}{B}$. Fyrir $x$-skurð seturðu $y=0$ og færð $Ax=-C$.`],
      err: [r`Að gleyma mínusnum í $-\frac{A}{B}$.`, r`Að rugla formerkjum þegar $B$ er neikvæð. Í $6x-3y+12=0$ er $B=-3$.`] }
  ]);

  G('hornrettar-linur', 'Hornréttar línur skerast í réttu horni (90°).', [
    { h: 'Hallatölur hornréttra lína',
      p: [r`Margfeldi hallatalnanna er $-1$, það er $h_2=-\dfrac{1}{h_1}$.`],
      why: [r`Þegar lína er snúin um 90° víxlast „upp“ og „til hægri“. Hallinn $\frac{a}{b}$ verður þá $-\frac{b}{a}$. Þess vegna snýrðu brotinu við **og** skiptir um formerki. Prófaðu: $2\cdot\left(-\frac12\right)=-1$.`],
      err: [r`Að snúa bara brotinu við en gleyma formerkinu (eða öfugt).`, r`Að nota sömu hallatölu. Það er samsíða, ekki hornrétt.`, r`Að leita að hallatölunni beint þegar jafnan er ekki á skurðhallaformi. Skrifaðu hana fyrst á formið $y=hx+k$.`] }
  ]);

  G('tveggja-stigs', 'Hér er $x$ í öðru veldi, svo jafnan getur haft tvær lausnir.', [
    { h: 'Ferningsrótaraðferð',
      p: [r`Einangraðu $x^2$ (eða svigann sem er í öðru veldi) og taktu kvaðratrót beggja vegna. Mundu $\pm$.`],
      why: [r`Bæði $3^2$ og $(-3)^2$ eru $9$, svo $x^2=9$ hefur tvær lausnir, $x=3$ og $x=-3$. Ef hægri hliðin er neikvæð ($x^2=-5$) er engin lausn, því enginn ferningur rauntölu er neikvæður.`],
      err: [r`Að gleyma neikvæðu lausninni.`, r`Að taka kvaðratrót af neikvæðri tölu og skrifa lausn. Rétt svar er „engin lausn“.`, r`Að gleyma að lausn á $(x+1)^2=9$ er $x+1=\pm3$, og draga svo $1$ frá hvorri lausn fyrir sig.`] }
  ]);

  G('thattun-jofnur', 'Þáttun er leið til að brjóta jöfnu niður í tvær einfaldari.', [
    { h: 'Núllreglan',
      p: [r`Færðu allt á vinstri hlið svo hægri hlið verði $0$, þáttaðu og láttu hvern þátt vera $0$. Fyrir $x^2+bx+c$ leitarðu að tveimur tölum með margfeldi $c$ og summu $b$.`],
      why: [r`Margfeldi er aðeins $0$ ef annar þátturinn er $0$. Þess vegna gefur hver þáttur eina lausn. Ef allir liðir hafa sameiginlegan þátt (eins og $x$ í $x^2+2x$) dregurðu hann út fyrst. Þá er $x=0$ ein af lausnunum.`],
      err: [r`Að deila með $x$ báðum megin og missa lausnina $x=0$.`, r`Að þátta áður en jafnan hefur verið færð yfir í $=0$.`, r`Að gleyma að þáttur $(x-7)$ gefur lausnina $x=7$, ekki $-7$.`] }
  ]);

  G('fylla-ferninginn', 'Að „fylla ferninginn“ breytir jöfnu í form sem má leysa með kvaðratrót.', [
    { h: 'Aðferðin',
      p: [r`Færðu fastaliðinn yfir, bættu $\left(\frac{b}{2}\right)^2$ við báðum megin svo vinstri hliðin verði $\left(x+\frac{b}{2}\right)^2$, og taktu kvaðratrót.`],
      why: [r`Reglan er $(x+p)^2=x^2+2px+p^2$. Ef þú ert með $x^2+bx$ vantar aðeins $p^2$ með $p=\frac{b}{2}$ til að fá fullkominn ferning. Við bætum því sama við báðum megin svo jafnan haldist sönn. Lausnarformúlan er einmitt fengin með þessari aðferð.`],
      err: [r`Að bæta við tölunni aðeins öðrum megin.`, r`Að reikna $\left(\frac{b}{2}\right)^2$ rangt með neikvæðu $b$. Til dæmis $\left(-\frac72\right)^2=\frac{49}{4}$.`, r`Að gleyma $\pm$ þegar rótin er tekin.`] }
  ]);

  G('lausnarformulan', 'Lausnarformúlan leysir allar annars stigs jöfnur á sama hátt.', [
    { h: 'Notkun formúlunnar',
      p: [r`Skrifaðu niður $a$, $b$ og $c$ (með formerkjum) og settu inn í $x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$. Reiknaðu aðgreininn $b^2-4ac$ fyrst, því hann segir hve margar lausnir eru.`],
      why: [r`Formúlan er niðurstaðan úr því að fylla ferninginn á jöfnunni $ax^2+bx+c=0$ (sjá sönnunina). Aðgreinirinn er það sem stendur undir rótinni. Sé hann jákvæður gefur $\pm$ tvær lausnir. Sé hann núll skiptir $\pm$ ekki máli og lausnin er ein. Sé hann neikvæður er engin rauntala sem er rót af honum, svo engin lausn.`],
      err: [r`Að gleyma mínusnum í $-b$.`, r`Að reikna $b^2$ rangt með neikvæðu $b$. $(-7)^2=49$.`, r`Að deila aðeins hluta teljarans með $2a$.`, r`Að reyna að nota formúluna áður en jafnan er skrifuð á forminu $=0$.`] }
  ]);

  G('dulbunar', 'Sumar jöfnur líta út fyrir að vera erfiðar en eru í raun venjuleg annars stigs jafna í dulargervi.', [
    { h: 'Innsetning $u=x^2$',
      p: [r`Kallaðu $x^2$ (eða $x^3$) nýju nafni, $u$. Þá færðu venjulega annars stigs jöfnu í $u$. Leystu hana og farðu svo aftur yfir í $x$.`],
      why: [r`Til dæmis er $x^4=(x^2)^2$, svo $x^4+5x^2-14=0$ verður $u^2+5u-14=0$. Þegar $u$ er fundið þarftu að leysa $x^2=u$. Þá færðu tvær lausnir ($\pm$) ef $u>0$ en enga ef $u<0$. Fyrir $x^3=u$ er aðeins ein lausn, þriðja rótin af $u$.`],
      err: [r`Að hætta þegar $u$ er fundið og gleyma að finna $x$.`, r`Að taka kvaðratrót af neikvæðu $u$.`, r`Að nota $\pm$ við þriðju rót (hún á bara eina lausn).`] }
  ]);

  G('ferningsrotarjofnur', 'Í rótarjöfnu er $x$ undir kvaðratrót.', [
    { h: 'Aðferðin og prófunin',
      p: [r`Einangraðu rótina, hækkaðu báðar hliðar í annað veldi, leystu jöfnuna sem kemur út og **prófaðu** lausnirnar í upprunalegu jöfnunni.`],
      why: [r`Þegar við hækkum í annað veldi getur fölsk lausn slæðst með, því $-2$ og $2$ hafa sama ferning. Þess vegna uppfylla ekki allar lausnir upprunalegu jöfnuna. Kvaðratrót er líka aldrei neikvæð, sem getur gert lausn ógilda.`],
      err: [r`Að gleyma prófuninni.`, r`Að hækka í annað veldi áður en rótin er einangruð.`, r`Að reikna $(x-3)^2$ sem $x^2+9$. Rétt er $x^2-6x+9$.`] }
  ]);

  G('fleygbogar', 'Fleygbogi er ferillinn sem $y=ax^2+bx+c$ gefur. Hann er samhverfur og hefur einn topp- eða botnpunkt.', [
    { h: 'Að teikna fleygboga',
      p: [r`Finndu $y$-skurð $(0,c)$, núllstöðvar (leystu $ax^2+bx+c=0$), samhverfuás $x=-\frac{b}{2a}$ og topppunkt (settu $x$ ássins í jöfnuna). Ef $a>0$ opnast boginn upp, ef $a<0$ niður.`],
      why: [r`Fleygbogi er samhverfur um lóðrétta línu í gegnum topppunktinn, sem er einmitt í miðjunni milli núllstöðvanna. Þess vegna er ásinn $x=-\frac{b}{2a}$ og toppurinn er á honum. Speglaðu punkta um ásinn til að fá fleiri punkta fyrir teikninguna.`],
      err: [r`Að gleyma að $a<0$ þýðir að boginn opnast niður og toppurinn er hæsti punkturinn.`, r`Að reikna $-\frac{b}{2a}$ með röngu formerki þegar $a$ er neikvætt.`, r`Að setja $x$ ássins inn í ranga jöfnu. Notaðu upprunalegu jöfnu fleygbogans.`] },
    { h: 'Að reikna föstu í jöfnu',
      p: [r`Settu það sem þú veist (núllstöðvar eða punkt) inn í jöfnuna og leystu fyrir fastana. Núllstöðvar $r_1$ og $r_2$ gefa $y=a(x-r_1)(x-r_2)$.`],
      why: [r`Núllstöð er $x$ þar sem $y=0$, svo $(x-r)$ er þáttur. Topppunktur gefur tvö skilyrði: punkturinn er á ferlinum og $x$-hnit hans er $-\frac{b}{2a}$. Tvö skilyrði og tvær óþekktar stærðir gera dæmið leysanlegt.`],
      err: [r`Að skrifa þátt fyrir núllstöð $-3$ sem $(x-3)$. Rétt er $(x+3)$.`] }
  ]);

  G('skurdpunktar-grafa', 'Þar sem tveir ferlar skerast hafa þeir sama $x$ og sama $y$.', [
    { h: 'Skurðpunktur fleygboga og línu',
      p: [r`Settu jöfnurnar jafnar ($y=y$), leystu fyrir $x$ og finndu $y$ með því að setja $x$ inn í aðra jöfnuna.`],
      why: [r`Skurðpunkturinn er eini staðurinn þar sem bæði grafin gefa sömu hæð fyrir sama $x$. Ef jafnan gefur tvöfalda lausn, eins og $(x+2)^2=0$, snertast grafin í einum punkti í stað þess að skerast í tveimur.`],
      err: [r`Að gleyma að finna $y$ eftir að $x$ er fundið.`, r`Að gefa aðeins eina lausn þegar tvær eru til.`] }
  ]);

  G('margliduddeiling', 'Margliðudeiling er „löng deiling“ fyrir margliður.', [
    { h: 'Margliðudeiling og stuðladeiling',
      p: [r`Deildu fremsta lið deilistofnsins með fremsta lið deilisins, margfaldaðu deilinn til baka, dragðu frá og endurtaktu. Svarið er útkoma plús afgangur yfir deili. Skrifaðu $0x$ fyrir liði sem vantar. Stuðladeiling er styttri leið þegar deilirinn er $x-a$.`],
      why: [r`Þetta er eins og $17\div5=3$ með afgang $2$, sem þýðir $17=3\cdot5+2$. Fyrir margliður er $f(x)=k(x)\cdot(x-a)+r$. Í stuðladeilingu notarðu bara stuðlana og töluna $a$ (fyrir $x-2$ er $a=2$), sem sparar mikla skriftarvinnu.`],
      err: [r`Að draga ekki frá allan liðinn. Þegar þú dregur $2x^3-4x^2$ frá breytast formerkin.`, r`Að gleyma $0x$ fyrir vantandi lið, sem raskar töflunni.`, r`Að nota rangt $a$. Fyrir deili $x+3$ er $a=-3$.`] }
  ]);

  G('leifa', 'Leifareglan sparar þér deilinguna þegar þú þarft aðeins afganginn.', [
    { h: 'Leifareglan',
      p: [r`Afgangurinn þegar $f(x)$ er deilt með $(x-a)$ er $f(a)$. Reiknaðu bara $f(a)$.`],
      why: [r`Af $f(x)=k(x)(x-a)+r$ fæst með $x=a$ að $f(a)=k(a)\cdot0+r=r$. Af því leiðir að afgangur $0$ þýðir að $(x-a)$ er þáttur, og að $a$ er núllstöð.`],
      err: [r`Að nota $x=3$ fyrir deilinn $(x+3)$. Rétt er $a=-3$.`, r`Að reikna veldi rangt með neikvæðum tölum. $(-3)^3=-27$ en $(-3)^2=9$.`] }
  ]);

  G('heiltolureglan', 'Þú þarft ekki að giska í blindni á núllstöð margliðu.', [
    { h: 'Heiltölureglan',
      p: [r`Heiltölunúllstöð margliðu hlýtur að vera þáttur í fastaliðnum. Prófaðu þær tölur (bæði jákvæðar og neikvæðar). Þegar ein passar notarðu stuðladeilingu til að lækka stigið og leysir restina.`],
      why: [r`Ef $r$ er núllstöð er margliðan $(x-r)\cdot(\ldots)$, og fastaliðurinn er þá $-r$ margfaldað með fastalið seinni þáttarins. Þess vegna gengur $r$ upp í fastaliðinn. Þetta þrengir leitina að fáum tölum.`],
      err: [r`Að gleyma neikvæðu tölunum í leitinni.`, r`Að hætta eftir fyrstu lausn. Eftir deilinguna getur verið eftir annars stigs jafna með fleiri lausnir.`] }
  ]);

  G('reikna-studla', 'Hér er margliða gefin með óþekktum stuðlum og þú þekkir núllstöðvar.', [
    { h: 'Stuðlar út frá núllstöðvum',
      p: [r`Skrifaðu margliðuna sem margfeldi þáttanna sem núllstöðvarnar gefa, margfaldaðu út og berðu saman stuðla við gefnu margliðuna.`],
      why: [r`Tvær margliður eru jafnar nákvæmlega þegar stuðlar sama veldis eru jafnir. Núllstöð $r$ gefur þátt $(x-r)$, svo margliða með þekktum núllstöðvum er margfeldi slíkra þátta.`],
      err: [r`Að skrifa þátt fyrir núllstöð $-1$ sem $(x-1)$. Rétt er $(x+1)$.`, r`Að gleyma að þriðja núllstöðin finnst oft af fastaliðnum, ef hún er ekki gefin.`] }
  ]);

  G('thattun', 'Að þátta margliðu er að skrifa hana sem margfeldi einfaldari margliða.', [
    { h: 'Margliðuþáttun',
      p: [r`Finndu núllstöð með því að prófa tölur úr fastaliðnum, deildu með stuðladeilingu og þáttaðu margliðuna sem verður eftir. Endurtaktu ef þarf.`],
      why: [r`Hver núllstöð $r$ gefur þátt $(x-r)$. Þegar $(x+1)$ er dreginn út verður eftir annars stigs margliða sem þú þáttar á venjulegan hátt. Margfeldi allra þáttanna gefur upprunalegu margliðuna aftur, og því er hægt að sannreyna svarið.`],
      err: [r`Að gleyma að skrifa þáttinn $(x-r)$ sjálfan með í lokasvarinu.`, r`Að snúa formerki núllstöðvarinnar við í þættinum.`] }
  ]);

  G('ojofnur-haerra-stigs', 'Ójafna af hærra stigi er leyst með því að skoða formerki margliðunnar á milli núllstöðvanna.', [
    { h: 'Formerkjagreining',
      p: [r`Finndu núllstöðvarnar (þáttaðu), settu þær á talnalínu, finndu formerkið í einu bili (til dæmis með því að prófa gildi) og veldu þau bil sem passa við ójöfnuna. Fyrir $<$ og $>$ eru endar opnir, fyrir $\le$ og $\ge$ eru þeir lokaðir.`],
      why: [r`Margliða er samfelld, svo hún getur ekki skipt um formerki nema með því að fara í gegnum $0$. Því dugar að skoða eitt gildi í hverju bili á milli núllstöðvanna. Tvöföld núllstöð (þáttur í öðru veldi eins og $(2x+3)^2$) snertir ásinn án þess að fara yfir hann, svo formerkið breytist ekki þar.`],
      err: [r`Að gleyma að tvöföld núllstöð breytir ekki formerki.`, r`Að nota lokaðan enda þar sem hann á að vera opinn (eða öfugt).`, r`Að deila báðum megin með $x$ og missa lausnir. Þáttaðu frekar.`] }
  ]);

  G('sannanir', 'Sönnun sýnir að formúla gildir alltaf, ekki aðeins í einu dæmi.', [
    { h: 'Fjarlægðarformúlan',
      p: [r`Teiknaðu rétthyrndan þríhyrning með punktana $A$ og $B$ sem endapunkta langhliðarinnar. Skammhliðarnar eru $x_2-x_1$ og $y_2-y_1$. Notaðu Pýþagóras.`],
      why: [r`Pýþagóras gildir um öll rétthyrnd þríhyrninga. Þar sem fjarlægðin milli $A$ og $B$ er langhliðin í þessum þríhyrningi fæst formúlan beint.`],
      err: [r`Að gleyma að skammhliðarnar eru mismunur hnita, ekki hnitin sjálf.`] },
    { h: 'Lausnarformúlan (4a-reglan)',
      p: [r`Margfaldaðu jöfnuna með $4a$, bættu $b^2$ við báðum megin, skrifaðu vinstri hliðina sem $(2ax+b)^2$ og taktu kvaðratrót.`],
      why: [r`Margföldunin með $4a$ gerir fyrsta liðinn að $(2ax)^2$. Með því að bæta $b^2$ við færðu $(2ax+b)^2=4a^2x^2+4abx+b^2$, fullkominn ferning. Þegar ferningur er kominn er jafnan leyst með kvaðratrót, og út kemur formúlan.`],
      err: [r`Að gleyma að bæta $b^2$ við báðum megin.`, r`Að gleyma $\pm$ þegar rótin er tekin.`] },
    { h: 'Leifareglan',
      p: [r`Skrifaðu $f(x)=k(x)(x-a)+r$ og settu $x=a$.`],
      why: [r`Með $x=a$ verður $(x-a)=0$ og fyrsti liðurinn hverfur, svo eftir stendur $f(a)=r$. Afgangurinn er því gildi margliðunnar í $a$.`],
      err: [r`Að gleyma að $r$ er fasti (ekki háður $x$), og því hverfur $x$ úr afgangnum.`] }
  ]);
})();
