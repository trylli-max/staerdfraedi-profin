# Stærðfræðiprófin

Vefsíða með gömlum stærðfræðiprófum, lausnum og ítarlegum útskýringum á hverju skrefi.
Hún er kyrrstæð (engin uppsetning, enginn netþjónn eða bygging) og virkar án nettengingar.

## Hvernig á að opna síðuna

**Einfaldast:** tvísmelltu á `index.html`. Þetta er ein sjálfstæð skrá með öllu inni í sér
(stíl, forriti, prófum og stærðfræðiletri), svo þú getur sent hana með tölvupósti eða sett á minniskubb og opnað hvar sem er.

**Þróunarútgáfa:** `src.html` notar hinar skrárnar í möppunni (`css/`, `js/`, `data/`), svo hafðu alla möppuna saman. Notaðu hana á meðan þú ert að breyta.

**Með þjóni (valfrjálst):**

```bash
ruby -run -e httpd . -p 8765
```

og opnaðu svo http://localhost:8765.

## Hvað er á síðunni

| Hluti | Lýsing |
|---|---|
| **Forsíða** | Flipar: Lokapróf (STÆR2fj05), Önnur próf, Efni og Svarlyklar. Hnappur fyrir slembiverkefni. |
| **Prófið** | Spurningarnar einar og sér, án lausna. Hægt er að prenta prófið. |
| **Lausnir** | Svör og útreikningar á þéttu formi, ásamt myndum og athugasemdum um villur í handskrifuðu lausnunum. |
| **Ítarleg útskýring** | Hvert skref útskýrt með orðum og stærðfræði. |
| **Útskýring á mannamáli** | Takki undir hverju verkefni í Lausnir og Ítarleg útskýring: hvað er gert, af hverju það virkar og algengar villur. |
| **Prentútgáfa** | Flipinn „Prenta“ á hverju prófi: hreint prófblað með nafni og kennitölu, svarsvæði og auðum hnitakerfum og talnalínum fyrir teikniverkefni í sama stíl og FG-prófin (haus og fótur á hverri síðu, nafn og kennitala, leiðbeiningar og autt pláss fyrir svör). Prentað með „Prenta prófið“ eða vistað sem PDF. |
| **Formúlublað** | Stytt formúlublað byggt á formúlublaði FG (© Fjölbrautaskólinn í Garðabæ, gjört 2017): jafna línu, fjarlægð, hallatala, lausnaformúla og samhverfuás. Sér síða í valmyndinni og aftast í prentútgáfu allra prófa. |
| **Æfa** | Síða í valmyndinni: **prófasmiður** býr til slembið próf úr verkefnum síðunnar eftir völdum efnum og stigafjölda (án sannana og hornafræði), með lausnum og prentútgáfu. Árangurinn þinn er sýndur eftir efni (veikasta efnið efst) og vistaður aðeins í þínum vafra. |
| **Tímapróf** | Flipi á hverju prófi: niðurtalning, lausnir faldar á meðan prófað er, svo yfirferð þar sem þú metur hvern lið (rétt, að hluta, rangt) og færð stigin þín. Hægt að vista niðurstöðuna eða hætta við prófið. Á meðan prófið stendur yfir er flakk á síðunni læst (valmynd, leit og flipar) og vafrinn varar við ef reynt er að loka eða endurhlaða. |
| **Lausnarlykill** | „Prenta lausnarlykil“ á hverju prófi: lausnir og skref í sama FG-stíl og prentað próf, með valkosti „Aðeins svör“. |
| **Glósutenglar** | Verkefni í lausnum og útskýringum vísa í viðeigandi glósukafla, kaflar í glósum vísa í verkefni um efnið, og leitin nær líka yfir glósurnar. |
| **Leit** | Reiturinn efst (flýtilyklar `/` eða Ctrl/Cmd+K) leitar í öllum prófum og lausnum, eins og Ctrl+F. |
| **Efni** | Verkefni flokkuð eftir efni, svo hægt er að æfa t.d. bara fleygboga eða ójöfnur. |
| **Svarlyklar** | Svör við æfingum 2.2 og 2.3 (ójöfnur með biltáknum) úr kennslubók. |
| **Glósur** | Handskrifaðar glósur (bein lína, 2. stigs jöfnur, fleygbogar, margliður, ójöfnur af hærra stigi og sannanir) skrifaðar upp með stærðfræðiletri, með efnisyfirliti efst og „útskýringu á mannamáli“ undir hverjum kafla (hvað er gert, af hverju það virkar og algengar villur). |

Verkefni í prófunum eru brotin saman. Smelltu á verkefni til að opna það, eða notaðu „Opna öll“ efst.

## Próf í safninu

- Lokapróf STÆR2fj05, Fjölbrautaskólanum í Garðabæ: haust 2017, vor 2019, haust 2020, 2021, 2022, 2023, 2024 og 2025.
- Mengi og ójöfnur (kafli 1–3), Garðaskóli.
- Próf úr beinni línu (haust 2021), Garðaskóli.
- Æfingapróf 1 til 5 í stíl STÆR2fj05 (samin frá grunni, 14 verkefni og 100 stig hvert, án sannana og án hornafræði). Prófin 2 til 5 eru búin til með forskrift sem reiknar öll svör og skref, og hvert verkefni er sannprófað með prufutölum.

Lausnirnar eru byggðar á handskrifuðum lausnum kennara og voru allar reiknaðar upp á nýtt.
Þar sem handskrifuð lausn stangaðist á við rétta niðurstöðu er það merkt með gulum athugasemdareit.
Þar sem prófin voru ólæsileg eða vantaði síður er það tekið fram á viðkomandi prófi.

## Skipulag skráa

```
index.html                 sjálfstæð útgáfa (búin til úr src.html og skránum hér að neðan)
src.html                   þróunarútgáfa sem notar skrárnar hér að neðan
build.rb                   býr til sjálfstæðu HTML-skrána
css/style.css              útlit
js/app.js                  forritið (forsíða, próf, leit, útskýringar)
js/plots.js                línurit, talnalínur og formerkjalínur (SVG)
data/                      próf og lausnir, ein skrá fyrir hvert próf
  helpers.js               hjálparföll (vennmyndir, bilmerki, afritun verkefna)
  mannamal.js              „útskýring á mannamáli“ (aðferðakaflar)
  svor.js                  svarlyklar
  2026-aefing.js           æfingapróf 1 í stíl lokaprófa (ekki raunverulegt próf)
  2026-aefing-2.js ... -5.js  æfingapróf 2 til 5 (búin til með tools/gen_aefing.py)
tools/gen_aefing.py        forskrift sem býr til æfingapróf með reiknuðum og sannprófuðum svörum
  formulublad.js           formúlublað (listi af dálkum, nú einn)
  glosur.js                uppskrifaðar glósur
  glosur-mannamal.js       útskýring á mannamáli fyrir hvern kafla í glósunum (hlutar með málsgreinum, formúlum, dæmum og myndum)
vendor/katex/              KaTeX (stærðfræðiletur), sett upp staðbundið
.claude/launch.json        stilling til að ræsa þjóninn úr Claude Code
```

## Hvernig á að bæta við prófi

1. Búðu til nýja skrá í `data/`, t.d. `data/2026-haust.js`, og byrjaðu á `EXAMS.push({ ... })`.
   Líttu á `data/2025-haust.js` sem fyrirmynd.
2. Bættu `<script src="data/2026-haust.js"></script>` við í `src.html`, á undan `js/app.js`.
3. Skrifaðu hvert verkefni sem `{ n, pts, tags, q, parts: [{ l, q, ans, steps: [s('útskýring', r`LaTeX`)] }] }`.
   - `r` ... ` er hrár strengur, svo þú þarft ekki tvöföld skástrik í LaTeX.
   - `s(texti, formúla)` er eitt skref í lausn.
   - Í venjulegum strengjum í einföldum gæsalöppum þarf að tvöfalda skástrik (`\\frac`). Annars geta `\f`, `\t` og `\n` breyst í stjórnstafi.
   - Verkefni sem koma fyrir í mörgum prófum má afrita með `cloneQ('2019-vor', 2)`.
4. Til að bæta við útskýringu á mannamáli: `P('2026-haust:1', 'inngangur', ['dist', 'slope'])` í `data/mannamal.js`.
   Lykillinn er `prófsauðkenni:verkefnisnúmer`. Nýir aðferðakaflar (`B`) hafa reitina `p`, `why` og `err`.

## Hvernig á að búa til sjálfstæðu HTML-skrána aftur

Þegar þú breytir einhverju í `src.html`, `css/`, `js/` eða `data/` þarf að endurbúa `index.html`. Keyrðu í þessari möppu:

```bash
ruby build.rb
```

Forskriftið setur `css/`, `js/`, `data/` og KaTeX (með leturgerðum) inn í eina skrá.
Þú getur notað `src.html` beint á meðan þú ert að breyta.

## Tæknilegt

- Hreinn HTML, CSS og JavaScript (engar pakkaþarfir). Leiðsögn byggir á `#` í slóð (t.d. `#/2025-haust/lausnir`).
- Stærðfræði er sett með [KaTeX](https://katex.org) 0.16.11.
- Myndir (línurit, vennmyndir, talnalínur) eru teiknaðar í SVG úr gögnum í JavaScript.
- Ljós og dökk stilling fylgir stillingum kerfisins.

## Setja á GitHub Pages

1. Búðu til nýtt safn (repository) á GitHub og settu allar skrárnar í þessari möppu inn í það.
2. Á GitHub: **Settings → Pages → Build and deployment → Deploy from a branch**, veldu `main` og möppuna `/ (root)`.
3. Eftir um mínútu er síðan aðgengileg á `https://NOTANDANAFN.github.io/SAFNSHEITI/`. Þá opnast `index.html` sjálfkrafa. Skrána má líka bara hlaða niður og opna beint.

## Búa til fleiri æfingapróf

Prófin 2 til 5 eru búin til með `tools/gen_aefing.py` (Python 3, engar pakkar). Hún reiknar tölur, svör og skref og sannprófar
hvert verkefni með prufutölum. Sama fræ gefur sömu próf. Úr rót verkefnisins:

```bash
python3 tools/gen_aefing.py data data/2026-aefing.js 6 7
```

býr til `data/2026-aefing-6.js` og `data/2026-aefing-7.js` án þess að endurtaka verkefni úr prófum sem fyrir eru. Bættu síðan
`<script src="data/2026-aefing-6.js"></script>` við í `src.html` (á undan `js/app.js`) og keyrðu `ruby build.rb`.

