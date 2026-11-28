/* „Útskýring á mannamáli“: stutt skýring á hvers vegna aðferðin virkar, án þess að fara í formúlur.
   B = kaflar sem eru endurnýttir, P(lykill, inngangur, [kaflar]) tengir þá við verkefni.
   Lykillinn er prófið:verkefnisnúmer (eða prófið sem verkefnið var upphaflega í). */
window.PLAIN = {};
(function () {
  var B = {
    dist: { h: 'Fjarlægð milli tveggja punkta',
      p: [r`Finndu mismun á $x$-hnitum og mismun á $y$-hnitum, hefðu báða í annað veldi, leggðu saman og taktu kvaðratrót: $d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$.`],
      why: [r`Ef þú gengur frá $A$ til $B$ fyrst lárétt og svo lóðrétt myndast rétthyrndur þríhyrningur þar sem beina leiðin milli punktanna er **langhliðin**. Pýþagóras segir að $d^2=(\text{lárétt})^2+(\text{lóðrétt})^2$. Það er allt sem formúlan er. Mínusinn hverfur af því að ferningur er aldrei neikvæður, svo röð punktanna skiptir ekki máli.`],
      err: [r`Að reikna $2-(-14)$ sem $-12$ í stað $16$ (tveir mínusar verða plús).`, r`Að gleyma að hefja í annað veldi áður en lagt er saman, eða að taka rót af hvorum lið fyrir sig.`, r`Að nota ekki sama hnitaröð í báðum mismununum (blanda $x$ og $y$ saman).`] },
    slope: { h: 'Hallatala',
      p: [r`$h=\dfrac{y_2-y_1}{x_2-x_1}$, breyting í $y$ deilt með breytingu í $x$.`],
      why: [r`Hallatala segir hversu mikið línan **hækkar (eða lækkar) fyrir hverja einingu til hægri**. Brot er einmitt „hversu mikið á móti einni einingu“. Af því að lína er bein er hallinn alls staðar eins, svo við getum valið hvaða tvo punkta sem er.`],
      err: [r`Að snúa röðinni við í öðrum liðnum: $\frac{y_2-y_1}{x_1-x_2}$ gefur öfugt formerki.`, r`Að snúa broti við: $x$ yfir $y$ í stað $y$ yfir $x$.`, r`Að gleyma að neikvæð hallatala þýðir að línan lækkar til hægri, og að nefnarinn 0 gefur lóðrétta línu (óskilgreind hallatala).`] },
    linept: { h: 'Jafna línu út frá punkti og hallatölu',
      p: [r`Notaðu $y-y_1=h(x-x_1)$ með punktinum $(x_1,y_1)$, margfaldaðu inn í svigann og einangraðu $y$.`],
      why: [r`Hver annar punktur $(x,y)$ á línunni þarf að hafa sömu hallatölu miðað við $(x_1,y_1)$, svo $\frac{y-y_1}{x-x_1}=h$. Með því að margfalda báðar hliðar með $x-x_1$ fæst formúlan. Hún er bara hallatölureglan skrifuð á annan hátt.`],
      err: [r`Að skrifa $x-(-2)$ sem $x-2$ í stað $x+2$.`, r`Að gleyma að margfalda $h$ með **báðum** liðum sviga: $-1(x-3)=-x+3$, ekki $-x-3$.`, r`Að gleyma að færa $y_1$ yfir á hina hliðina í lokin.`] },
    axes: { h: 'Skurðpunktar við ása',
      p: [r`Fyrir $x$-ás: settu $y=0$ og leystu fyrir $x$. Fyrir $y$-ás: settu $x=0$ og finndu $y$.`],
      why: [r`Á $x$-ásnum er hæðin núll, svo allir punktar þar hafa $y=0$. Á $y$-ásnum er lárétt staða núll, svo þar er $x=0$. Skurðpunkturinn er sá punktur á ferlinum sem er líka á ásnum, svo hnit hans þurfa að uppfylla bæði jöfnu ferilsins og skilyrði ássins.`],
      err: [r`Að setja $x=0$ til að finna $x$-skurð (rangur ás).`, r`Að gefa bara eitt hnit í stað punkts: skrifaðu $(2,0)$, ekki bara $2$.`, r`Að gleyma að á forminu $y=hx+k$ er $y$-skurðurinn strax $k$.`] },
    standard: { h: 'Að skrifa línu á skurðhallaformi',
      p: [r`Færðu liðina þannig að $y$ standi einn vinstra megin og deildu **öllum** liðum með stuðli $y$. Þá er jafnan orðin $y=hx+k$.`],
      why: [r`Línan breytist ekki þótt við gerum það sama við báðar hliðar jöfnunnar, svo við megum færa liði og deila. Á forminu $y=hx+k$ sést hallatalan ($h$) og $y$-skurðurinn ($k$) beint, þess vegna er það hentugast.`],
      err: [r`Að deila bara hluta jöfnunnar með stuðlinum. Dæmi: $-3y=-6x+9$ gefur $y=2x-3$, ekki $y=2x+9$.`, r`Að gleyma að formerkið snýst þegar deilt er með neikvæðri tölu.`, r`Að rugla $h$ og $k$ saman.`] },
    perp: { h: 'Hornréttar línur',
      p: [r`Hallatölur hornréttra lína eru **neikvæð andhverfa** hvor annarrar: $h_2=-\dfrac{1}{h_1}$, eða $h_1\cdot h_2=-1$.`],
      why: [r`Þegar lína er snúin um 90° víxlast „upp“ og „til hægri“: hallinn $\frac{a}{b}$ verður $-\frac{b}{a}$. Þess vegna snýr þú brotinu við **og** skiptir um formerki. Prófaðu með $h_1=2$ og $h_2=-\frac12$: margfeldið er $-1$.`],
      err: [r`Að snúa bara brotinu við en gleyma formerkinu (eða öfugt).`, r`Að nota sömu hallatölu (það er samsíða, ekki hornrétt).`, r`Að finna ekki hallatöluna fyrst þegar jafnan er ekki á skurðhallaformi.`] },
    para: { h: 'Samsíða línur',
      p: [r`Notaðu **sömu hallatölu** og hin línan og punkt-hallaformúluna með nýja punktinum.`],
      why: [r`Samsíða línur eru jafn brattar, annars myndu þær skerast. Þær hafa því sömu hallatölu en mismunandi $y$-skurð.`],
      err: [r`Að bera saman $y$-skurðinn í stað hallatölunnar.`, r`Að sleppa að skrifa jöfnurnar á skurðhallaform áður en hallatölurnar eru bornar saman.`] },
    sys: { h: 'Skurðpunktur tveggja lína',
      p: [r`Samlagningaraðferð: margfaldaðu jöfnurnar þannig að önnur breytan hafi andstæða stuðla, leggðu jöfnurnar saman, leystu fyrir hina breytuna og settu hana inn til að finna fyrri.`],
      why: [r`Skurðpunkturinn er eini punkturinn sem er á **báðum** línunum, svo hnit hans uppfylla báðar jöfnurnar. Þegar við leggjum tvær sannar jöfnur saman fæst enn sönn jafna, og sú nýja inniheldur aðeins eina breytu. Þannig breytum við vandanum í einfalda jöfnu.`],
      err: [r`Að margfalda aðeins annan lið jöfnunnar og gleyma hinum (þar á meðal fastanum).`, r`Að leggja saman í stað þess að draga frá (eða öfugt) þegar stuðlarnir hafa sama formerki.`, r`Að prófa ekki svarið í **báðum** jöfnum.`] },
    ontheline: { h: 'Liggur punktur á línu?',
      p: [r`Settu $x$ og $y$ punktsins inn í jöfnuna og athugaðu hvort báðar hliðar verði jafnar.`],
      why: [r`Jafna línu lýsir einmitt þeim punktum sem gera hana sanna. Ef hnitin passa er punkturinn á línunni, ef ekki er hann það ekki.`],
      err: [r`Að setja hnitin í öfuga röð ($x$ og $y$ víxluð).`, r`Að gleyma mínusmerkjum í tölum eins og $(-148,100)$.`, r`Að stoppa án þess að skrifa niðurstöðuna: „já“ eða „nei“ með rökstuðningi.`] },
    graphline: { h: 'Að teikna línu',
      p: [r`Byrjaðu á $y$-skurðinum $(0,k)$. Hallatalan $\frac{a}{b}$ þýðir $b$ til hægri og $a$ upp. Merktu tvo punkta og dragðu línu með reglustiku.`],
      why: [r`Tveir punktar ákvarða beina línu, og hallatalan gefur okkur næsta punkt frá þeim fyrsta án útreiknings.`],
      err: [r`Að fara niður þegar hallatalan er jákvæð (eða öfugt).`, r`Að kvarða ásana ójafnt eða sleppa að merkja þá.`, r`Að teikna línuna ekki nógu langa til að sjá hvert hún stefnir.`] },
    horvert: { h: 'Lárétt og lóðrétt lína',
      p: [r`Lárétt lína í gegnum $(a,b)$ er $y=b$. Lóðrétt lína í gegnum $(a,b)$ er $x=a$.`],
      why: [r`Lárétt lína hækkar ekki, svo $y$ er alltaf sama talan (hallatala 0). Lóðrétt lína fer beint upp, svo $x$ er alltaf sama talan (hallatala óskilgreind, því $\Delta x=0$).`],
      err: [r`Að blanda saman $x=a$ og $y=b$.`, r`Að reyna að skrifa lóðrétta línu á forminu $y=hx+k$, sem er ekki hægt.`] },
    sets: { h: 'Mengjatákn',
      p: [r`$A\cup B$ er allt sem er í $A$ **eða** $B$. $A\cap B$ er það sem er í **báðum**. $A\setminus B$ er það sem er í $A$ en **ekki** í $B$. $A'$ er allt í grunnmenginu utan $A$.`],
      why: [r`Táknin eru styttingar á orðunum „eða“, „og“, „en ekki“ og „ekki“. Með því að skrifa hvert mengi upp og fara innan úr sviga og út kemstu alltaf að réttu svari.`],
      err: [r`Að blanda saman $\cup$ og $\cap$.`, r`Að telja stak tvisvar í sammengi (hvert stak er aðeins einu sinni í menginu).`, r`Að reikna fyllimengi miðað við rangt grunnmengi.`, r`Að reikna ekki innsta sviga fyrst.`] },
    subsets: { h: 'Fjöldi hlutmengja',
      p: [r`Mengi með $n$ stökum hefur $2^n$ hlutmengi.`],
      why: [r`Fyrir hvert stak ákveðum við hvort það sé með í hlutmenginu eða ekki: tveir möguleikar. Með $n$ stökum eru $2\cdot2\cdots2=2^n$ leiðir. Tómt mengið (ekkert valið) og mengið sjálft (allt valið) eru bæði talin með.`],
      err: [r`Að gleyma tómu menginu eða menginu sjálfu.`, r`Að reikna $2n$ í stað $2^n$.`, r`Að telja fjölda stakanna rangt (athugaðu hvort stak komi tvisvar fyrir).`] },
    numbers: { h: 'Talnamengi og táknin ∈ og ⊂',
      p: [r`$\mathbb{N}\subset\mathbb{Z}\subset\mathbb{Q}\subset\mathbb{R}$: náttúrulegar, heilar, ræðar og rauntölur. Notaðu $\in$ um **stak** og $\subset$ um **mengi**.`],
      why: [r`Hvert mengi er inni í því næsta. Táknin eru ólík af því að stak (tala) og mengi eru ólíkir hlutir: $2\in\mathbb{Z}$ en $\{2\}\subset\mathbb{Z}$.`],
      err: [r`Að skrifa $2\subset\mathbb{Q}$ eða $\{2\}\in\mathbb{R}$.`, r`Að telja neikvæða tölu í $\mathbb{N}$.`, r`Að telja $\sqrt{4}$ ekki heila tölu (hún er $2$).`] },
    numline: { h: 'Talnalína og biltákn',
      p: [r`Fylltur hringur ($\le$, $\ge$) þýðir að talan er með, opinn hringur ($<$, $>$) að hún er ekki með. Í biltákni snýr hornklofi að tölunni ef hún er með, annars frá henni. Óendanleikinn er alltaf opinn.`],
      why: [r`Talnalínan er mynd af öllum rauntölum. Við lituðum aðeins þær tölur sem uppfylla ójöfnuna. Hornklofarnir segja það sama í texta.`],
      err: [r`Að merkja hring fylltan þar sem hann á að vera opinn.`, r`Að skrifa $\infty$ með lokuðum hornklofa.`, r`Að snúa bilinu við á línunni (til vinstri þegar það á að vera til hægri).`] },
    ineq: { h: 'Ójöfnur',
      p: [r`Leystu eins og jöfnu, en þegar þú margfaldar eða deilir með **neikvæðri** tölu snýst ójafnan við.`],
      why: [r`Neikvæð tala snýr röðinni við á talnalínunni: $2<5$ en $-2>-5$. Því verður að snúa ójöfnunni við. Ef $x$ hverfur gildir ójafnan annaðhvort alltaf (sönn staðhæfing, t.d. $7<14$) eða aldrei (ósönn, t.d. $10<5$).`],
      err: [r`Að gleyma að snúa ójöfnunni við þegar deilt er með neikvæðri tölu.`, r`Að snúa henni við þegar deilt er með jákvæðri tölu.`, r`Að túlka „$7<14$“ sem „engin lausn“ (það þýðir allar rauntölur).`] },
    dbl: { h: 'Tvöfaldar ójöfnur',
      p: [r`$a<b<c$ þýðir $a<b$ **og** $b<c$. Leystu hvora fyrir sig og taktu skurð lausnanna á talnalínu.`],
      why: [r`Báðar ójöfnurnar þurfa að gilda samtímis, því $b$ er bæði stærra en $a$ og minna en $c$. Tölur sem uppfylla báðar eru einmitt þar sem lausnirnar skarast.`],
      err: [r`Að taka sammengi (eða) í stað sniðmengis (og).`, r`Að margfalda bara einn hluta með samnefnaranum, ekki alla þrjá.`, r`Að gleyma að snúa við þegar deilt er með neikvæðri tölu.`, r`Að skrifa „engin lausn“ ekki þegar lausnirnar skarast ekki.`] },
    sign: { h: 'Formerkjagreining',
      p: [r`Finndu núllstöðvar hvers þáttar, teiknaðu þær á talnalínu, ákvarðaðu formerki á einu bili og víxlaðu við hverja núllstöð. Veldu bilin sem passa við ójöfnuna.`],
      why: [r`Margfeldi skiptir aðeins um formerki þegar einn þáttanna fer yfir núll. Því er formerkið fast á hverju bili milli núllstöðva. **Tvöföld núllstöð** (þáttur í öðru veldi) breytir ekki formerki því ferningur er aldrei neikvæður.`],
      err: [r`Að víxla formerki við tvöfalda núllstöð.`, r`Að gleyma að taka núllstöðvar með þegar ójafnan er $\le$ eða $\ge$.`, r`Að þátta ekki til fulls (t.d. $x^2-16=(x-4)(x+4)$).`, r`Að skrifa bara eitt bil þegar lausnin er tvö eða fleiri.`] },
    abs: { h: 'Algildi',
      p: [r`$|\text{eitthvað}|=c$ þýðir „eitthvað $=c$ **eða** eitthvað $=-c$“. Leystu báðar jöfnurnar.`],
      why: [r`Algildi er fjarlægð frá núlli, og til eru tvær tölur með fjarlægð $c$ frá núlli: $c$ og $-c$. Fjarlægð er aldrei neikvæð, svo $|\ldots|=-9$ hefur enga lausn.`],
      err: [r`Að leysa bara jöfnuna með $+c$.`, r`Að muna ekki að ef $c<0$ er engin lausn.`, r`Að gleyma að prófa svörin í upphaflegu jöfnunni.`] },
    qfac: { h: 'Annars stigs jafna: þáttun og núllregla',
      p: [r`Færðu allt yfir á vinstri hlið svo hægri sé 0, þáttaðu með tveimur tölum sem hafa margfeldi $c$ og summu $b$, og láttu hvorn þátt vera 0.`],
      why: [r`Margfeldi er aðeins 0 ef annar þátturinn er 0 (núllreglan). Við kjósum því að fá margfeldi sem er jafnt 0.`],
      err: [r`Að deila með $x$ og tapa lausninni $x=0$ (taktu $x$ frekar út fyrir sviga).`, r`Að þátta jöfnu sem er ekki jöfn 0 (t.d. $(x-1)(x+2)=4$ gefur ekki $x=1$ eða $x=-2$).`, r`Að velja tölur með rétt margfeldi en rangt formerki á summunni.`] },
    qform: { h: 'Lausnarformúlan og greinirinn',
      p: [r`$x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$. Talan $d=b^2-4ac$ kallast greinir.`],
      why: [r`Formúlan kemur frá því að fullkomna ferninginn í $ax^2+bx+c=0$ og virkar alltaf. Greinirinn ræður því hvort kvaðratrótin sé rauntala: $d>0$ gefur tvær lausnir, $d=0$ eina og $d<0$ enga.`],
      err: [r`Að gleyma að $-b$ er jákvætt þegar $b$ er neikvætt.`, r`Að gleyma $-4ac$ þegar $a$ eða $c$ er neikvætt (þrír mínusar saman).`, r`Að deila bara hluta teljarans með $2a$.`, r`Að gleyma $\pm$ og fá aðeins eina lausn.`] },
    sqrt: { h: 'Kvaðratrót beggja vegna',
      p: [r`Einangraðu svigann í öðru veldi, taktu kvaðratrót beggja vegna og skrifaðu $\pm$.`],
      why: [r`Bæði $5^2$ og $(-5)^2$ eru 25, svo ferningur getur komið frá tveimur tölum. Þess vegna eru alltaf tvær lausnir.`],
      err: [r`Að gleyma $\pm$.`, r`Að taka rót af hverjum lið fyrir sig: $\sqrt{(x-1)^2+4}\ne(x-1)+2$.`, r`Að einangra ekki svigann (deila með stuðlinum) áður en rótin er tekin.`] },
    rooteq: { h: 'Rótarjöfnur og prófun',
      p: [r`Einangraðu rótina, hefðu báðar hliðar í annað veldi, leystu jöfnuna sem fæst og **prófaðu hverja lausn** í upphaflegu jöfnunni.`],
      why: [r`Að hefja í annað veldi er ekki afturkræf aðgerð: $-2$ og $2$ gefa sama ferning. Þess vegna geta komið fram **falskar lausnir** sem uppfylla nýju jöfnuna en ekki þá upphaflegu. Kvaðratrót er aldrei neikvæð, svo ef hægri hliðin verður neikvæð er lausnin fölsk.`],
      err: [r`Að sleppa prófuninni og skila falskri lausn.`, r`Að hefja í annað veldi áður en rótin er einangruð.`, r`Að margfalda $(x-4)^2$ rangt út (það er $x^2-8x+16$, ekki $x^2+16$).`] },
    subst: { h: 'Breytuskipti',
      p: [r`Settu $u=x^2$ (eða $u=x^3$) svo jafnan verði annars stigs í $u$. Leystu hana og farðu aftur í $x$.`],
      why: [r`Jafnan hefur aðeins $x^4$ og $x^2$, og $x^4=(x^2)^2$. Með $u$ fáum við venjulega annars stigs jöfnu sem við kunnum að leysa. Neikvætt $u$ gefur enga rauntölulausn fyrir $x^2=u$.`],
      err: [r`Að gleyma að fara til baka í $x$ og skila gildum fyrir $u$.`, r`Að taka bara jákvæða kvaðratrót ($x^2=4$ gefur $x=\pm2$).`, r`Að telja neikvætt $u$ gefa lausn.`] },
    disc: { h: 'Fjöldi lausna og greinirinn',
      p: [r`Settu greininn $d=b^2-4ac$ jafnan 0, stærri en 0 eða minni en 0 eftir því hvaða fjölda lausna er óskað, og leystu fyrir óþekkta stuðulinn.`],
      why: [r`Greinirinn er það sem er undir rótinni í lausnarformúlunni. Neikvæð tala undir rót er ekki til í rauntölum (engin lausn), núll gefur $\pm0$ (ein lausn) og jákvæð tala gefur tvær lausnir. Á mynd er þetta fjöldi skurðpunkta við $x$-ás.`],
      err: [r`Að blanda saman $d>0$ (tvær) og $d<0$ (engin).`, r`Að gleyma mínusnum í $-4ac$ þegar $a$ eða $c$ er neikvætt.`, r`Að gleyma að $b^2$ er alltaf jákvætt, líka þegar $b$ er neikvætt.`] },
    para2: { h: 'Fleygbogar: ás, topppunktur og núllstöðvar',
      p: [r`$y$-skurður: $c$. Núllstöðvar: leystu $y=0$. Samhverfuás: $x=-\frac{b}{2a}$. Topp-/botnpunktur: settu það $x$ inn í jöfnuna.`],
      why: [r`Fleygbogi er samhverfur um lóðrétta línu í gegnum topp- eða botnpunkt, og sá ás er mitt á milli núllstöðvanna. Ef $a>0$ opnast hann upp (botnpunktur), ef $a<0$ niður (topppunktur).`],
      err: [r`Að blanda saman topppunkti og botnpunkti (þetta fer eftir formerki $a$).`, r`Að gleyma mínusnum í $x=-\frac{b}{2a}$.`, r`Að setja $x$-gildi ássins ekki inn í jöfnuna til að fá $y$-hnitið.`, r`Að nota færri en fimm punkta og teikna skakkt.`] },
    papps: { h: 'Hæsta og lægsta gildi (orðadæmi með fleygboga)',
      p: [r`Upphafsgildi: $x=0$. Núll (lending): $y=0$. Mesta gildi: topppunktur fleygbogans.`],
      why: [r`Þegar fleygbogi lýsir stærð í dæmi er hæsta gildið í topppunkti ($a<0$). Jafnan $y=0$ þýðir „hæðin er núll“, þ.e. hluturinn er á jörðu.`],
      err: [r`Að skila neikvæðum tíma eða lengd sem svari.`, r`Að nota $x$-hnit topppunkts sem hámarkið (hámarkið er $y$-hnitið).`, r`Að gleyma einingum.`] },
    cross: { h: 'Skurðpunktar tveggja ferla',
      p: [r`Settu hægri hliðarnar jafnar, leystu fyrir $x$ og finndu $y$ með einfaldari jöfnunni.`],
      why: [r`Í skurðpunkti er sama $x$ og sama $y$ á báðum ferlum, svo $y$-gildin eru jöfn fyrir þetta $x$.`],
      err: [r`Að gleyma að finna $y$-hnitin og gefa aðeins $x$.`, r`Að gleyma annarri lausninni.`, r`Að deila með $x$ og tapa lausninni $x=0$.`] },
    rem: { h: 'Leifareglan',
      p: [r`Afgangurinn við deilingu $P(x)$ með $(x-k)$ er $P(k)$.`],
      why: [r`Deiling gefur $P(x)=(x-k)Q(x)+R$. Ef $x=k$ verður $(x-k)=0$ og aðeins $R$ stendur eftir, svo $P(k)=R$. Ef afgangurinn er 0 er $(x-k)$ þáttur.`],
      err: [r`Að nota $k=3$ fyrir $x+3$ (rétt er $k=-3$).`, r`Að gleyma sviga um neikvæðar tölur: $(-3)^3=-27$.`, r`Að rugla saman jöfnum og ójöfnum veldum af $-1$.`] },
    div: { h: 'Margliðudeiling',
      p: [r`Deildu fyrsta lið teljara með fyrsta lið nefnara, margfaldaðu útkomuna með öllum nefnaranum, dragðu frá og endurtaktu þar til afgangurinn er af lægra stigi.`],
      why: [r`Þetta er sama aðferð og löng deiling með tölum: við minnkum teljarann skref fyrir skref með því að taka burt hluta sem nefnarinn gengur upp í. Kvótinn er summan af þessum hlutum.`],
      err: [r`Að skrifa ekki $0x$ eða $0x^2$ þegar veldi vantar.`, r`Að draga frá einn lið í stað allra liða margfeldisins (formerkin snúast).`, r`Að gleyma að skrifa afganginn sem brot yfir nefnarann.`] },
    cubic: { h: 'Að þátta þriðja stigs margliðu',
      p: [r`Finndu heila rót $k$ með því að prófa þá sem ganga upp í fastaliðnum. Deildu margliðunni með $(x-k)$ og þáttaðu það sem eftir stendur.`],
      why: [r`Heiltölureglan segir að heil rót deili fastaliðnum, svo við prófum aðeins fáar tölur. Samkvæmt leifareglunni er $(x-k)$ þáttur þegar $P(k)=0$. Þá er afgangurinn annars stigs margliða sem við kunnum að þátta.`],
      err: [r`Að prófa ekki bæði $+$ og $-$ útgáfu tölunnar.`, r`Að gleyma $0x^2$ þegar deilt er.`, r`Að skila ekki öllum núllstöðvum (þar á meðal tvöfaldri).`] },
    fromroots: { h: 'Margliða út frá núllstöðvum',
      p: [r`Skrifaðu $a(x-r_1)(x-r_2)(x-r_3)$, notaðu gefið gildi til að finna $a$ og margfaldaðu út.`],
      why: [r`Ef $x=r$ er núllstöð þá er $(x-r)$ þáttur. Fastinn $a$ stýrir hversu brött margliðan er og er ákveðinn með aukaupplýsingu.`],
      err: [r`Að skrifa $(x+r)$ í stað $(x-r)$ fyrir núllstöðina $r$.`, r`Að gleyma fastastuðlinum $a$.`, r`Að margfalda út rangt (taktu tvo þætti í einu).`] },
    trig: { h: 'Hornaföll í rétthyrndum þríhyrningi',
      p: [r`$\sin=\frac{\text{mótlæg}}{\text{langhlið}}$, $\cos=\frac{\text{aðlæg}}{\text{langhlið}}$, $\tan=\frac{\text{mótlæg}}{\text{aðlæg}}$. Veldu fallið sem tengir hliðarnar sem þú þekkir við þá sem þú leitar að.`],
      why: [r`Allir þríhyrningar með sömu horn eru einslaga, svo hlutföll hliðanna eru föst fyrir hvert horn. Hornaföllin eru þessi föstu hlutföll.`],
      err: [r`Að reikna í radíönum í stað gráða.`, r`Að rugla mótlægri og aðlægri hlið (þær fara eftir hvaða horn er skoðað).`, r`Að nota $\sin$ í stað $\sin^{-1}$ þegar leitað er að horni.`] },
    proof: { h: 'Sannanir',
      p: [r`Byrjaðu á því sem er gefið og notaðu þekktar reglur skref fyrir skref þar til þú nærð niðurstöðunni.`],
      why: [r`Sönnun sýnir að niðurstaðan gildir alltaf, ekki bara fyrir ákveðin tölugildi. Til að sanna lausnarformúluna **fullkomnum við ferninginn**: bætum við tölu svo vinstri hliðin verði $(x+\ldots)^2$ og tökum svo kvaðratrót.`],
      err: [r`Að setja inn tölur (þá er það dæmi, ekki sönnun).`, r`Að gleyma að bæta tölunni við báðum megin.`, r`Að sleppa $\pm$ þegar kvaðratrót er tekin.`] },
    word: { h: 'Orðadæmi',
      p: [r`Gefðu óþekktu stærðinni heiti, skrifaðu skilyrðin sem jöfnur, leystu og athugaðu hvort lausnin passi.`],
      why: [r`Jöfnur eru bara orð skrifuð með táknum. Þegar textinn er orðinn jafna er afgangurinn venjuleg stærðfræði. Athugunin í lokin tryggir að lausnin passi við aðstæður (t.d. lengd er ekki neikvæð).`],
      err: [r`Að sleppa að skilgreina breytuna.`, r`Að skila lausn sem getur ekki átt við (neikvæð lengd).`, r`Að gleyma að svara spurningunni sjálfri (bæði $x$ og hin stærðin).`] },
    venn: { h: 'Vennmyndir',
      p: [r`Byrjaðu í miðjunni (öll þrjú mengin) og vinndu þig út: dragðu miðjuna frá tvöföldu skörðunum, og þær frá heildartölu hvers mengis. Utan hringja er það sem eftir er af heildinni.`],
      why: [r`Tölur um „tvö mengi“ innihalda líka þá sem eru í þriðja menginu, svo við þurfum að draga miðjuna frá til að fá þá sem eru **eingöngu** í þessum tveimur. Svæðin átta þekja allt grunnmengið án skörunar.`],
      err: [r`Að setja heildartöluna beint í svæðið án þess að draga skörðun frá.`, r`Að gleyma svæðinu utan hringjanna.`, r`Að skyggja svæði fyrir $\cup$ og $\cap$ öfugt.`] }
  };

  function P(k, intro, ids) {
    PLAIN[k] = { intro: intro, blocks: ids.map(function (i) { return B[i]; }) };
  }

  /* ---- 2017 ---- */
  P('2017-haust:1', r`Þríhyrningur með rétt horn þar sem við þekkjum tvær hliðar og leitum að horni.`, ['trig']);
  P('2017-haust:2', r`Fjórir klassískir hlutir við línu út frá tveimur punktum: fjarlægð, hallatala, jafna og skurðpunktur við $x$-ás.`, ['dist', 'slope', 'linept', 'axes']);
  P('2017-haust:3', r`Tvær línur, skurðpunktur þeirra, samsíða lína og hornrétt lína.`, ['sys', 'para', 'perp', 'linept']);
  P('2017-haust:4', r`Þrjú lítil mengi: mismunur, sniðmengi og sammengi, og fjöldi hlutmengja.`, ['sets', 'subsets']);
  P('2017-haust:5', r`Tvöföld ójafna sem þarf að brjóta í tvær og finna hvar lausnirnar skarast.`, ['dbl', 'numline']);
  P('2017-haust:6', r`Orðadæmi um rétthyrndan þríhyrning. Pýþagóras gefur annars stigs jöfnu sem gefur lengdirnar.`, ['word', 'qfac']);
  P('2017-haust:7', r`Fjórar ólíkar jöfnur: þáttun, lausnarformúla, kvaðratrót beggja vegna og rótarjafna.`, ['qfac', 'qform', 'sqrt', 'rooteq']);
  P('2017-haust:8', r`Hér er talan $b$ óþekkt. Við viljum að jafnan hafi aðeins eina lausn, og það gerist þegar greinirinn er 0.`, ['disc']);
  P('2017-haust:9', r`Allt sem skiptir máli við fleygboga: skurðpunktar, samhverfuás, botnpunktur og teikning.`, ['para2']);
  P('2017-haust:10', r`Tveir fleygbogar: við leitum hvar þeir hafa sama $y$ fyrir sama $x$.`, ['cross', 'para2']);
  P('2017-haust:11', r`Við sönnum formúlu sem við notum alltaf. Lykilatriðið er réttur þríhyrningur.`, ['proof']);
  P('2017-haust:12', r`Þriðja stigs jafna: finnum eina heila rót, deilum henni út og endum í annars stigs jöfnu.`, ['cubic', 'qfac']);
  P('2017-haust:13', r`Venjuleg margliðudeiling þar sem nefnarinn er annars stigs.`, ['div']);
  P('2017-haust:14', r`Þrír þættir margfaldaðir saman, og við viljum vita hvenær margfeldið er neikvætt.`, ['sign']);
  P('2017-haust:15', r`Bónusdæmi: við vitum núllstöðvarnar og eitt gildi, og þurfum að endurbyggja margliðuna.`, ['fromroots']);
  /* ---- 2019 (sömu verkefni koma aftur 2022 og 2025) ---- */
  P('2019-vor:1', r`Fjögur skref sem koma saman í einni línu: fjarlægð, hallatala, jafna og teikning.`, ['dist', 'slope', 'linept', 'graphline']);
  P('2019-vor:2', r`Við viljum línu sem er hornrétt á gefna línu og fer í gegnum tiltekinn punkt.`, ['perp', 'linept']);
  P('2019-vor:3', r`Jafnan er ekki á skurðhallaformi, svo fyrsta skrefið er að einangra $y$.`, ['standard', 'axes']);
  P('2019-vor:4', r`Tvær línur og við leitum að punktinum sem er á þeim báðum.`, ['sys']);
  P('2019-vor:5', r`Tvö mengi af rauntölum (bil) og þrjár aðgerðir á þeim. Teiknaðu alltaf bilin á talnalínu fyrst.`, ['numline', 'sets']);
  P('2019-vor:6', r`Fleygbogi sem opnast niður ($a<0$) og því með topppunkt.`, ['para2']);
  P('2019-vor:7', r`Spurningin um afgang er best leyst með leifareglunni, án þess að deila.`, ['rem']);
  P('2019-vor:8', r`Hefðbundin margliðudeiling (löng deiling) með annars stigs nefnara.`, ['div']);
  P('2019-vor:9', r`Fjórar jöfnur af mismunandi gerð: lausnarformúla, rótarjafna, breytuskipti og þriðja stigs jafna.`, ['qform', 'rooteq', 'subst', 'cubic']);
  P('2019-vor:10', r`Þrjár ójöfnur: ein með brotum, ein tvöföld og ein þar sem formerkjagreining þarf til.`, ['ineq', 'dbl', 'sign']);
  P('2019-vor:11', r`Rétthyrndur þríhyrningur þar sem hornið og langhliðin eru þekkt og við leitum að mótlægri hlið. Það kallar á sínus.`, ['trig']);
  P('2019-vor:12', r`Við þekkjum tvær skammhliðar og leitum að horni. Skammhliðarnar eru mótlæg og aðlæg, svo við notum tangens.`, ['trig']);
  P('2019-vor:13', r`Sönnun lausnarformúlunnar með því að fullkomna ferninginn.`, ['proof', 'qform']);
  /* ---- 2020 ---- */
  P('2020-haust:1', r`Hallatalan er gefin og annar punkturinn inniheldur óþekkta stærð $k$. Setjum hallatöluformúluna jafna gefnu gildi og leysum fyrir $k$.`, ['slope']);
  P('2020-haust:2', r`Samsíða línur hafa sömu hallatölu. Skrifaðu gefnu línuna á skurðhallaformi og berðu saman hallatölu hvers valkosts.`, ['para', 'standard']);
  P('2020-haust:3', r`Veldið er $x^6$ og $x^3$, svo breytuskipti $u=x^3$ gefa annars stigs jöfnu.`, ['subst', 'qfac']);
  P('2020-haust:4', r`Skurðpunktur tveggja lína og hornrétt lína í gegnum tiltekinn punkt.`, ['sys', 'perp', 'linept']);
  P('2020-haust:5', r`Aðgerðir á tveimur bilum rauntalna. Teiknaðu bilin og lestu af.`, ['numline', 'sets']);
  P('2020-haust:6', r`Fyrri ójafnan er tvöföld með brotum. Seinni notar formerkjagreiningu.`, ['dbl', 'sign']);
  P('2020-haust:7', r`Leifareglan gefur annars stigs jöfnu í $k$ þegar afgangurinn er gefinn.`, ['rem', 'qfac']);
  P('2020-haust:9', r`Kast steins lýst með fleygboga: upphafshæð, mesta hæð og lendingartími.`, ['papps']);
  P('2020-haust:10', r`Núllstöðvarnar eru gefnar. Margfaldaðu þættina og lestu af stuðlana.`, ['fromroots']);
  P('2020-haust:11', r`Deiling gengur upp þegar afgangurinn er 0, svo við notum leifaregluna með $x=-1$.`, ['rem']);
  P('2020-haust:12', r`Heiltölureglan finnur rótina, leifareglan staðfestir hana og deiling skilar afganginum af þáttuninni.`, ['cubic', 'div']);
  /* ---- 2021 ---- */
  P('2021-haust:1', r`Til að sýna að þríhyrningur sé jafnarma reiknum við allar þrjár hliðarlengdirnar og sýnum að tvær séu jafnar.`, ['dist']);
  P('2021-haust:2', r`Fleygbogi og lína: sama $y$ á báðum stöðum þar sem þau skerast.`, ['cross', 'qfac']);
  P('2021-haust:3', r`Fjögur atriði um eina línu: hallatala, skurðpunktar við ása, hvort punktur sé á línunni og hornrétt lína.`, ['standard', 'axes', 'ontheline', 'perp']);
  P('2021-haust:4', r`Algildisjafna sem gefur tvær jöfnur, ein fyrir hvort formerki.`, ['abs']);
  P('2021-haust:5', r`Mengjareikningur með tölum og fjöldi hlutmengja.`, ['sets', 'subsets']);
  P('2021-haust:6', r`Tvöföld ójafna með brotum og ójafna sem krefst formerkjagreiningar.`, ['dbl', 'sign']);
  P('2021-haust:7', r`Fjórar annars stigs eða rótarjöfnur: $x$ út fyrir sviga, þáttun með skiptingu miðliðar, kvaðratrót og rótarjafna.`, ['qfac', 'sqrt', 'rooteq']);
  P('2021-haust:8', r`Margliðudeiling þar sem vantar liði í teljarann. Skrifaðu $0x^3$ og $0x^2$ inn.`, ['div']);
  P('2021-haust:9', r`Út frá mynd af fleygboga ályktum við um formerki $a$, $b$ og $c$. Opnun og skurður við $y$-ás ráða miklu.`, ['para2', 'disc']);
  P('2021-haust:10', r`Fjöldi skurðpunkta við $x$-ás er ákveðinn af greininum.`, ['disc']);
  P('2021-haust:11', r`Þrefalt skref: heiltöluregla finnur rót, leifaregla staðfestir, deiling gefur afganginn sem þáttast.`, ['cubic']);
  P('2021-haust:12', r`Þrír óþekktir stuðlar og þrjú gefin atriði: punktur á ferlinum, punktur á ás og $y$-skurður.`, ['para2']);
  P('2021-haust:13', r`Skot á leirdúfu: mesta hæð og hvort ferillinn kemst yfir vegg.`, ['papps']);
  P('2021-haust:14', r`Sönnun lausnarformúlunnar með því að fullkomna ferninginn.`, ['proof', 'qform']);
  /* ---- 2022 ---- */
  P('2022-haust:10', r`Þrjár ójöfnur: tvöföld, ein með brotum og ein með formerkjagreiningu og tvöfaldri núllstöð.`, ['dbl', 'ineq', 'sign']);
  P('2022-haust:11', r`Hámörkunardæmi: skrifum flatarmálið sem fall af einni breytu og finnum topppunkt fleygbogans.`, ['papps', 'word']);
  /* ---- 2023 ---- */
  P('2023-haust:1', r`Mengin eru skilgreind með orðum („2 gengur upp í“). Skrifaðu fyrst hvert mengi upp og reiknaðu svo.`, ['sets']);
  P('2023-haust:2', r`Mengi skilgreint með skilyrði. Finndu allar ræðar tölur sem uppfylla það.`, ['numbers', 'sqrt']);
  P('2023-haust:3', r`Algildisjafna með tveimur lausnum.`, ['abs']);
  P('2023-haust:4', r`Fimm atriði um tvær línur: hornréttar? skurðpunktar við ása, skurðpunktur þeirra, punktur á línu og samsíða lína.`, ['perp', 'axes', 'sys', 'ontheline', 'para']);
  P('2023-haust:5', r`Tvöföld ójafna með brotum. Gættu að mínusnum fyrir framan brotið þegar margfaldað er.`, ['dbl', 'numline']);
  P('2023-haust:6', r`Rótarjafna sem þarf lausnarformúlu og vandlega prófun á falskri lausn.`, ['rooteq', 'qform']);
  P('2023-haust:7', r`Þrjár þekktar lausnir gera okkur kleift að skrifa jöfnuna á þáttaformi og lesa stuðlana.`, ['fromroots']);
  P('2023-haust:8', r`Þrjár annars stigs jöfnur: $x$ út fyrir sviga, þáttun og kvaðratrót.`, ['qfac', 'sqrt']);
  P('2023-haust:9', r`Margliðudeiling þar sem nefnarinn er $2x-4$, svo kvótinn fær brot sem stuðla.`, ['div']);
  P('2023-haust:10', r`Veldið er stórt en leifareglan sparar okkur alla deilinguna. Oddatölu veldi af $-1$ er $-1$, jöfn tala gefur $1$.`, ['rem']);
  P('2023-haust:11', r`Hreyfing kúlu sem fleygbogi: teikning, lending og hæð á miðri leið.`, ['papps']);
  P('2023-haust:12', r`Við viljum enga lausn, svo greinirinn þarf að vera neikvæður.`, ['disc']);
  P('2023-haust:13', r`Fjórða stigs margliða: finnum rót, deilum, finnum aðra rót og endum í annars stigs þætti án rauntölurótar.`, ['cubic', 'div']);
  P('2023-haust:14', r`Þrír þættir (einn hnitaður með $x$ sjálfum). Formerkjagreining og lausnin er nokkur bil.`, ['sign']);
  /* ---- 2024 ---- */
  P('2024-haust:1', r`Fimm mengi með tölum, þar á meðal eitt með algildisskilyrði og eitt með $\mathbb{N}$.`, ['sets', 'numbers']);
  P('2024-haust:2', r`Algildisjafna með tveimur lausnum.`, ['abs']);
  P('2024-haust:3', r`Eftir að sviga hefur verið margfaldað inn hverfur $x$ og eftir stendur sönn staðhæfing, svo allar rauntölur eru lausnir.`, ['ineq']);
  P('2024-haust:4', r`Tvöföld ójafna með broti. Margfaldaðu alla hluta með 2.`, ['dbl', 'numline']);
  P('2024-haust:5', r`Fjarlægð og jafna línu út frá tveimur punktum.`, ['dist', 'slope', 'linept']);
  P('2024-haust:6', r`Jafnan er á forminu $4x+5y=25$. Einangraðu $y$, finndu ása, athugaðu punkt og finndu hornrétta línu.`, ['standard', 'axes', 'ontheline', 'perp', 'graphline']);
  P('2024-haust:7', r`Tvær annars stigs jöfnur: þáttun og kvaðratrót beggja vegna.`, ['qfac', 'sqrt']);
  P('2024-haust:8', r`Rótarjafna þar sem falsk lausn kemur fram og fjórða stigs jafna með breytuskiptum.`, ['rooteq', 'subst']);
  P('2024-haust:9', r`Fullkomin rannsókn á fleygboga sem er ekki auðþáttaður.`, ['para2', 'qform']);
  P('2024-haust:10', r`Fleygbogi og lína: setjum jöfn og leysum fyrir $x$ með því að taka $x$ út fyrir sviga.`, ['cross']);
  P('2024-haust:11', r`Deiling með $x+3$ má leysa með samþættri deilingu.`, ['div', 'rem']);
  P('2024-haust:12', r`Leifareglan gefur annars stigs jöfnu í $k$ þegar afgangurinn er gefinn.`, ['rem', 'qfac']);
  P('2024-haust:13', r`Þriðja stigs margliða með tvöfalda núllstöð.`, ['cubic']);
  P('2024-haust:14', r`Þáttum $x^2-16$ svo allir þættir sjáist, og beitum formerkjagreiningu.`, ['sign']);
  P('2024-haust:15', r`Ályktum um formerki $a$, $c$ og greininn út frá mynd af fleygboga.`, ['disc', 'para2']);
  /* ---- 2025 ---- */
  P('2025-haust:1', r`Fjarlægð, hallatala, jafna og teikning á línu út frá tveimur punktum.`, ['dist', 'slope', 'linept', 'graphline']);
  P('2025-haust:3', r`Jafnan $6x-3y=9$ er ekki á skurðhallaformi.`, ['standard', 'axes']);
  P('2025-haust:5', r`Tvö bil rauntalna og þrjár aðgerðir á þeim.`, ['numline', 'sets']);
  P('2025-haust:6', r`Fleygbogi sem opnast upp og hefur botnpunkt.`, ['para2']);
  P('2025-haust:7', r`Skurðpunktar fleygbogans við línuna $y=x$ krefjast lausnarformúlu.`, ['cross', 'qform']);
  P('2025-haust:8', r`Leifareglan gefur afganginn með einni útreikningi: $P(3)$.`, ['rem']);
  P('2025-haust:9', r`Fjórar jöfnur: þáttun, algildi, breytuskipti og þriðja stigs jafna.`, ['qfac', 'abs', 'subst', 'cubic']);
  /* ---- Mengi, kafli 1–3 ---- */
  P('mengi-kafli13:1', r`Orðadæmi sem er breytt í vennmynd. Byrjum í miðjunni og vinnum okkur út.`, ['venn']);
  P('mengi-kafli13:2', r`Mengi með tölum, vennmynd og átta mengjaaðgerðir.`, ['sets', 'venn']);
  P('mengi-kafli13:3', r`Við lesum skyggt svæði og skrifum það sem mengjaaðgerð.`, ['venn']);
  P('mengi-kafli13:4', r`Fjöldi hlutmengja fimm staka mengis.`, ['subsets']);
  P('mengi-kafli13:5', r`Upptalning allra hlutmengja þriggja staka mengis.`, ['subsets']);
  P('mengi-kafli13:6', r`Átta fullyrðingar um talnamengi og $\in$/$\subset$.`, ['numbers']);
  P('mengi-kafli13:7', r`Við skyggjum svæði sem lýst er með mengjaaðgerð.`, ['venn', 'sets']);
  P('mengi-kafli13:8', r`Þrjár ójöfnur: ein með deilingu með neikvæðri tölu, ein án lausnar og ein sem gildir alltaf.`, ['ineq']);
  P('mengi-kafli13:9', r`Ójafna með sviga og svar bæði á talnalínu og biltákni.`, ['ineq', 'numline']);
  P('mengi-kafli13:10', r`Þrjár tvöfaldar ójöfnur, þar af ein án lausnar.`, ['dbl', 'numline']);
  P('mengi-kafli13:11', r`Algildisjöfnur: önnur án lausnar og hin með tveimur.`, ['abs']);
  P('mengi-kafli13:12', r`Bil á talnalínu og mengjaaðgerðir á þeim.`, ['numline', 'sets']);
  P('mengi-kafli13:13', r`Lýsum skyggðum svæðum á vennmynd á táknmáli.`, ['venn', 'sets']);
  /* ---- Bein lína 2021 ---- */
  P('bein-lina-2021:1', r`Fjarlægð milli tveggja punkta með Pýþagórasi.`, ['dist']);
  P('bein-lina-2021:2', r`Punkturinn $P$ er jafn langt frá $A$ og $B$, svo setjum tvær fjarlægðir jafnar. Annars stigs liðurinn $k^2$ hverfur.`, ['dist']);
  P('bein-lina-2021:3', r`Hallatalan er gefin en $k$ er óþekkt. Settu hallatöluformúluna jafna gildinu.`, ['slope']);
  P('bein-lina-2021:4', r`Skurðpunktur tveggja lína með samlagningaraðferð.`, ['sys']);
  P('bein-lina-2021:5', r`Allt sem gert er við línu út frá tveimur punktum: hallatala, jafna, ásar og teikning.`, ['slope', 'linept', 'axes', 'graphline']);
  P('bein-lina-2021:6', r`Hornrétt og samsíða lína í gegnum sama punkt.`, ['perp', 'para', 'linept']);
  P('bein-lina-2021:7', r`Teikning tveggja lína á formi $y=hx+k$.`, ['graphline']);
  P('bein-lina-2021:8', r`Við þekkjum línu $m$ og þurfum að finna hornrétta línu $n$ í gegnum punkt.`, ['slope', 'perp', 'linept']);
  P('bein-lina-2021:9', r`Skrifum báðar línur á skurðhallaformi, lesum hallatölurnar og setjum skilyrði um samsíða eða hornrétt.`, ['standard', 'perp', 'para']);
  P('bein-lina-2021:10', r`Settu $x=12$ inn og athugaðu hvort $y$ verði 99.`, ['ontheline']);
  P('bein-lina-2021:11', r`Hallatala 0 þýðir lárétt lína.`, ['horvert']);
  P('bein-lina-2021:12', r`Óskilgreind hallatala þýðir lóðrétt lína.`, ['horvert']);
})();
