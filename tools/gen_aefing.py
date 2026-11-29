# -*- coding: utf-8 -*-
"""Býr til æfingapróf (gagnaskrár) í sama sniði og data/2026-aefing.js.

Allar tölur, svör og skref eru reiknuð (Fraction) og hvert verkefni er sannprófað með prufutölum
(sjá chk(...)), svo stærðfræðin er rétt af smíði. Sama fræ gefur sömu próf.

Notkun, úr rót verkefnisins:
    python3 tools/gen_aefing.py data data/2026-aefing.js            # býr til próf 2 til 5 (sjálfgefið)
    python3 tools/gen_aefing.py data data/2026-aefing.js 6 7         # býr til ný próf 6 og 7

Fyrsta skráin (próf 1) og öll önnur próf sem eru ekki endurgerð eru lesin inn svo ný verkefni endurtaki ekki
áður notuð verkefni. Eftir á: bættu <script src="data/2026-aefing-N.js"></script> við src.html (á undan js/app.js)
og keyrðu `ruby build.rb`. Skráin þarf Python 3.9 eða nýrra og engar pakka.
"""
import math, json, random, sys
from fractions import Fraction as F

MINUS = '−'

# ---------------------------------------------------------------- hjálparföll
def P(v):
    """Tala með svigum ef hún er neikvæð (til að setja inn í formúlur)."""
    return '(%s)' % v if v < 0 else str(v)

def Pf(x):
    x = F(x)
    return '(%s)' % fr(x) if x < 0 else fr(x)

def fr(x):
    x = F(x)
    if x.denominator == 1:
        return str(x.numerator)
    s = '-' if x < 0 else ''
    return '%s\\tfrac{%d}{%d}' % (s, abs(x.numerator), x.denominator)

def dec_exact(x):
    """Endanlegur tugabrotsstafur með kommu, eða None."""
    x = F(x)
    d = x.denominator
    for p in (2, 5):
        while d % p == 0:
            d //= p
    if d != 1:
        return None
    for nd in range(0, 8):
        if (x * 10 ** nd).denominator == 1:
            v = int(x * 10 ** nd)
            s = '-' if v < 0 else ''
            v = abs(v)
            t = str(v).rjust(nd + 1, '0')
            return s + (t[:-nd] + '{,}' + t[-nd:] if nd else t)
    return None

def dec1(x):
    v = round(float(x) * 10 + 1e-9) / 10.0
    return ('%.1f' % v).replace('.', '{,}')

def poly(terms):
    out = ''
    for coef, var in terms:
        c = F(coef)
        if c == 0:
            continue
        neg = c < 0
        a = abs(c)
        if var and a == 1:
            body = var
        elif a.denominator == 1:
            body = str(a.numerator) + var
        else:
            body = '\\tfrac{%d}{%d}%s' % (a.numerator, a.denominator, var)
        out += ('-' if neg else ('+' if out else '')) + body
    return out or '0'

def xm(v, var='x'):
    return var if v == 0 else (f'{var}-{v}' if v > 0 else f'{var}+{-v}')

def diff(a, b):
    return f'{a}-{P(b)}'

def sq(n):
    for i in range(math.isqrt(n), 1, -1):
        if n % (i * i) == 0:
            return i, n // (i * i)
    return 1, n

def rad(n):
    k, m = sq(n)
    if m == 1:
        return str(k)
    return (str(k) if k > 1 else '') + '\\sqrt{%d}' % m

def mulf(h, inner):
    h = F(h)
    if h == 1:
        return inner
    if h == -1:
        return '-(%s)' % inner
    return fr(h) + '(' + inner + ')'

def plain_alt(t):
    return t.replace('\\le ', '≤').replace('\\ge ', '≥').replace('\\infty', '∞').replace('\\text{allar tölur}', 'allar tölur')

def sek(n):
    return '%d sekúndu' % n if n % 10 == 1 and n % 100 != 11 else '%d sekúndur' % n

def mul(h, inner):
    if h == 1:
        return f'({inner})' if False else inner
    if h == -1:
        return f'-({inner})'
    return f'{h}({inner})'

def lab(x, y):
    f = lambda v: str(v).replace('-', MINUS)
    return f'({f(x)}, {f(y)})'

def js(t):
    assert '`' not in t and '${' not in t, t
    return 'r`' + t + '`'

def chk(cond, msg=''):
    if not cond:
        raise AssertionError(msg)

def in_i(x, I):
    lo, loc, hi, hic = I
    okl = True if lo is None else (x >= lo if loc else x > lo)
    okh = True if hi is None else (x <= hi if hic else x < hi)
    return okl and okh

def holds(op, a, b):
    return {'<': a < b, '>': a > b, '<=': a <= b, '>=': a >= b}[op]

SAMPLES = [F(k, 4) for k in range(-80, 81)]

def S(t, m):
    return ('S', t, m)

def stepstr(st):
    return 's(%s, %s)' % (js(st[1]), js(st[2]))

def stepsize(lo, hi):
    span = hi - lo
    return 1 if span <= 16 else (2 if span <= 32 else 5)

# ---- bil
def ival_tex(lo, loc, hi, hic):
    a = '-\\infty' if lo is None else str(lo)
    b = '\\infty' if hi is None else str(hi)
    l = '[' if (lo is not None and loc) else ']'
    r = ']' if (hi is not None and hic) else '['
    return f'{l}{a},{b}{r}'

LE = '\\le '
GE = '\\ge '

def ineq_tex(lo, loc, hi, hic, var='x'):
    if lo is None and hi is None:
        return '\\text{allar tölur}'
    if lo is None:
        return var + (LE if hic else '<') + str(hi)
    if hi is None:
        return var + (GE if loc else '>') + str(lo)
    return str(lo) + (LE if loc else '<') + var + (LE if hic else '<') + str(hi)

def i_inter(A, B):
    lo = lo_c = None
    cand = []
    for (v, c) in ((A[0], A[1]), (B[0], B[1])):
        cand.append((v, c))
    # neðri mörk: stærri gildir
    v1, c1 = A[0], A[1]
    v2, c2 = B[0], B[1]
    if v1 is None:
        lo, lo_c = v2, c2
    elif v2 is None:
        lo, lo_c = v1, c1
    elif v1 > v2:
        lo, lo_c = v1, c1
    elif v2 > v1:
        lo, lo_c = v2, c2
    else:
        lo, lo_c = v1, c1 and c2
    v1, c1 = A[2], A[3]
    v2, c2 = B[2], B[3]
    if v1 is None:
        hi, hi_c = v2, c2
    elif v2 is None:
        hi, hi_c = v1, c1
    elif v1 < v2:
        hi, hi_c = v1, c1
    elif v2 < v1:
        hi, hi_c = v2, c2
    else:
        hi, hi_c = v1, c1 and c2
    return (lo, lo_c, hi, hi_c)

def i_union(A, B):
    v1, c1 = A[0], A[1]
    v2, c2 = B[0], B[1]
    if v1 is None or v2 is None:
        lo, lo_c = None, False
    elif v1 < v2:
        lo, lo_c = v1, c1
    elif v2 < v1:
        lo, lo_c = v2, c2
    else:
        lo, lo_c = v1, c1 or c2
    v1, c1 = A[2], A[3]
    v2, c2 = B[2], B[3]
    if v1 is None or v2 is None:
        hi, hi_c = None, False
    elif v1 > v2:
        hi, hi_c = v1, c1
    elif v2 > v1:
        hi, hi_c = v2, c2
    else:
        hi, hi_c = v1, c1 or c2
    return (lo, lo_c, hi, hi_c)

def i_comp_half(B):
    """Fyllimengi hálflínu (eitt mark er óendanlegt)."""
    lo, loc, hi, hic = B
    if hi is None:      # x > c  ->  x <= c
        return (None, False, lo, not loc)
    return (hi, not hic, None, False)   # x < c -> x >= c

def seg(I):
    return {'a': I[0], 'ac': bool(I[1]), 'b': I[2], 'bc': bool(I[3])}

def nl(lo, hi):
    return {'type': 'numline', 'min': lo, 'max': hi}

# ---------------------------------------------------------------- spurningar
def graph(points, fns, vlines=None, alt='', pad=2, extra=()):
    xs = [p['x'] for p in points] + [e[0] for e in extra]
    ys = [p['y'] for p in points] + [e[1] for e in extra]
    xmin = math.floor(min(xs)) - pad
    xmax = math.ceil(max(xs)) + pad
    ymin = math.floor(min(ys)) - pad
    ymax = math.ceil(max(ys)) + pad
    d = {'type': 'graph', 'xmin': xmin, 'xmax': xmax, 'ymin': ymin, 'ymax': ymax,
         'xstep': stepsize(xmin, xmax), 'ystep': stepsize(ymin, ymax), 'fns': [{'f': f} for f in fns],
         'points': points, 'alt': alt}
    if vlines:
        d['vlines'] = vlines
    return d

def part(l, pts, q, ans, steps, tip=None, plot=None, note=None):
    return dict(l=l, pts=pts, q=q, ans=ans, steps=steps, tip=tip, plot=plot, note=note)

def question(n, tags, q, parts, pts=None):
    return dict(n=n, tags=tags, q=q, parts=parts, pts=pts)

# ---- T1: línur
def t1(rng):
    while True:
        x1 = rng.randint(-6, 5); y1 = rng.randint(-8, 9)
        h = rng.choice([-3, -2, -1, 1, 2, 3])
        dx = rng.choice([2, 3, 4, 5, 6]) * rng.choice([-1, 1])
        x2 = x1 + dx; y2 = y1 + h * dx
        k = y1 - h * x1
        if abs(x2) <= 10 and abs(y2) <= 13 and k != 0 and abs(k) <= 12:
            break
    dy = y2 - y1
    d2 = dx * dx + dy * dy
    kk, m = sq(d2)
    exact = rad(d2)
    approx = math.sqrt(d2)
    s_a = [S('Fjarlægðarformúlan (úr Pýþagórasi):', r'd=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}'),
           S(f'Mismunur $x$-gilda: ${diff(x2, x1)}={dx}$. Mismunur $y$-gilda: ${diff(y2, y1)}={dy}$. Mínusinn hverfur í öðru veldi.',
             f'd=\\sqrt{{{P(dx)}^2+{P(dy)}^2}}=\\sqrt{{{dx*dx}+{dy*dy}}}=\\sqrt{{{d2}}}')]
    if m == 1:
        ans_a = f'$d={kk}$'
        s_a.append(S('Rótin er heil tala.', f'd={kk}'))
    else:
        ans_a = f'$d={exact}\\approx {dec1(approx)}$'
        s_a.append(S(f'Reiknum og námundum í einn aukastaf. (Líka má skrifa $\\sqrt{{{d2}}}={exact}$.)', f'd\\approx {dec1(approx)}'))
    pa = part('a', '2 stig', 'Finndu fjarlægðina á milli punktanna $A$ og $B$. Skilaðu svari með einum aukastaf.', ans_a, s_a)
    pb = part('b', '2 stig', 'Finndu hallatölu línu sem liggur í gegnum punktana $A$ og $B$.', f'$h={h}$',
              [S('Hallatala er breyting í $y$ deilt með breytingu í $x$.', r'h=\frac{y_2-y_1}{x_2-x_1}'),
               S('Setjum punktana inn í sömu röð í teljara og nefnara.',
                 f'h=\\frac{{{diff(y2, y1)}}}{{{diff(x2, x1)}}}=\\frac{{{dy}}}{{{dx}}}={h}')])
    expand = poly([(h, 'x'), (-h * x1, '')])
    inner = xm(x1)
    pc = part('c', '2 stig', r'Finndu jöfnu línunnar og skilaðu henni á skurðhallaformi, þ.e. $y=hx+k$.',
              f'$y={poly([(h, "x"), (k, "")])}$',
              [S(f'Við þekkjum hallatöluna $h={h}$ og megum nota annan hvorn punktinn. Notum $A=({x1},{y1})$ í punkthallajöfnunni.', r'y-y_1=h(x-x_1)'),
               S('Setjum inn' + (f'. Gættu að $x-({x1})={xm(x1)}$.' if x1 < 0 else '.'), f'{xm(y1, "y")}={mul(h, inner)}'),
               S(f'Margföldum inn í svigann og leggjum {abs(y1)} við báðum megin.' if y1 != 0 else 'Margföldum inn í svigann.',
                 f'{xm(y1, "y")}={expand} \\;\\Rightarrow\\; y={poly([(h, "x"), (k, "")])}')],
              tip=f'Prófaðu með hinum punktinum: $B$: ${h}\\cdot{P(x2)}{"+" if k >= 0 else ""}{k}={y2}$ ✓.')
    xi = F(-k, h)
    pts = [dict(x=x1, y=y1, label='A' + lab(x1, y1), dx=8, dy=4), dict(x=x2, y=y2, label='B' + lab(x2, y2), dx=7, dy=-8),
           dict(x=0, y=k, label=lab(0, k), dx=8, dy=-8)]
    fplot = graph(pts, [f'{h}*x+{k}'], alt=f'Línan y = {poly([(h, "x"), (k, "")])} í gegnum A og B')
    pd = part('d', '2 stig', 'Teiknaðu línuna sem liggur í gegnum punktana $A$ og $B$.',
              f'Bein lína í gegnum $A({x1},{y1})$, $B({x2},{y2})$ og $y$-skurðinn $(0,{k})$',
              [S('Beina línu þarf aðeins tvo punkta til að teikna og við höfum þá: $A$ og $B$.', f'A({x1},{y1}),\\quad B({x2},{y2})'),
               S(f'Til að sannreyna notum við jöfnuna $y={poly([(h, "x"), (k, "")])}$: $y$-skurður er $(0,{k})$. Línan ' + ('hækkar' if h > 0 else 'lækkar') + f' um {abs(h)} fyrir hverja einingu til hægri.',
                 f'y={poly([(h, "x"), (k, "")])}')], plot=fplot)
    return question(1, ['Línur'], f'Gefnir eru punktarnir $A=({x1},{y1})$ og $B=({x2},{y2})$.', [pa, pb, pc, pd])

# ---- T2: línur (almenn jafna + hornrétt/samsíða)
def t2(rng, kind):
    while True:
        m = rng.choice([-3, -2, -1, 1, 2, 3]); kk = rng.choice([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6])
        t = rng.choice([1, 2, 3]); flip = rng.choice([1, -1])
        B = -t * flip; A = m * t * flip; C = kk * t * flip
        px = rng.randint(-5, 5); py = rng.randint(-5, 6)
        if A != 0:
            break
    eq = poly([(A, 'x'), (B, 'y'), (C, '')]) + '=0'
    # leyst fyrir y
    rhs1 = poly([(-A, 'x'), (-C, '')])
    sa = [S('Leysum jöfnuna fyrir $y$ til að fá skurðhallaformið $y=hx+k$. Færum $%sx$ og $%s$ yfir.' % (A, C) if C != 0 else 'Leysum jöfnuna fyrir $y$.', f'{B}y={rhs1}'),
          S(f'Deilum **hverjum** lið með ${B}$' + (' (neikvæð tala, svo formerkin breytast).' if B < 0 else '.'), f'y={poly([(m, "x"), (kk, "")])}'),
          S('Hallatalan er stuðullinn fyrir framan $x$ og $y$-skurðurinn er fastinn.', f'h={m},\\qquad (0,{kk})'),
          ]
    xi = F(-kk, m)
    xd = dec_exact(xi)
    xs = xd if xd is not None else fr(xi)
    xsep = ';\\,' if xd is not None and '{,}' in xd else ','
    sa.append(S('Á $x$-ásnum er $y=0$.', f'0={poly([(m, "x"), (kk, "")])} \\;\\Rightarrow\\; x={xs} \\;\\Rightarrow\\; ({xs}{xsep}0)'))
    ans_a = f'$h={m}$; $y$-skurður $(0,{kk})$; $x$-skurður $({xs}{xsep}\\,0)$'
    pa = part('a', '3 stig', 'Finndu hallatölu línunnar og skurðpunkta hennar við $y$-ás og $x$-ás.', ans_a, sa,
              tip=f'Með almennu jöfnunni $Ax+By+C=0$ er $h=-\\dfrac{{A}}{{B}}=-\\dfrac{{{A}}}{{{B}}}={m}$.')
    if kind == 'perp':
        h2 = F(-1, m)
        qtxt = f'Finndu jöfnu línu sem er **hornrétt** á línuna og liggur í gegnum punktinn $({px},{py})$.'
        first = S(f'Margfeldi hallatalna hornréttra lína er $-1$. Fyrri línan hefur $h_1={m}$.', f'{m}\\cdot h_2=-1 \\;\\Rightarrow\\; h_2={fr(h2)}')
    else:
        h2 = F(m)
        qtxt = f'Finndu jöfnu línu sem er **samsíða** línunni og liggur í gegnum punktinn $({px},{py})$.'
        first = S(f'Samsíða línur hafa sömu hallatölu, svo $h_2=h_1={m}$.', f'h_2={m}')
    kb = F(py) - h2 * px
    inner = xm(px)
    expanded = poly([(h2, 'x'), (-h2 * px, '')])
    final = poly([(h2, 'x'), (kb, '')])
    steps_b = [first, S(f'Notum punkthallajöfnuna með punktinn $({px},{py})$.', f'{xm(py, "y")}={mulf(h2, inner)}')]
    if py == 0:
        steps_b.append(S('Margföldum inn í svigann.', f'y={final}'))
    else:
        steps_b.append(S('Margföldum inn í svigann og færum fastann yfir.', f'{xm(py, "y")}={expanded} \\;\\Rightarrow\\; y={final}'))
    ans_b = f'$y={final}$'
    tip_b = f'Prófaðu: ${fr(h2)}\\cdot{P(px)}{"+" if kb >= 0 else ""}{fr(kb)}={py}$ ✓.'
    pb = part('b', '3 stig', qtxt, ans_b, steps_b, tip=tip_b)
    return question(2, ['Línur'], f'Gefin er línan ${eq}$.', [pa, pb])

# ---- T3a: bil
def t3a(rng):
    while True:
        a = rng.randint(-6, 1); b = a + rng.randint(4, 8)
        c = rng.randint(a + 1, b - 1)
        aclosed = rng.random() < 0.5; bclosed = rng.random() < 0.5
        right = rng.random() < 0.5; cclosed = rng.random() < 0.5
        break
    A = (a, aclosed, b, bclosed)
    B = (c, cclosed, None, False) if right else (None, False, c, cclosed)
    A_t = ineq_tex(*A); B_t = ineq_tex(*B)
    inter = i_inter(A, B); uni = i_union(A, B); dif = i_inter(A, i_comp_half(B))
    lo = min(a, c) - 2; hi = max(b, c) + 2
    A_it = ival_tex(*A); B_it = ival_tex(*B)
    for xx in SAMPLES:
        chk(in_i(xx, inter) == (in_i(xx, A) and in_i(xx, B)), 't3a inter')
        chk(in_i(xx, uni) == (in_i(xx, A) or in_i(xx, B)), 't3a union')
        chk(in_i(xx, dif) == (in_i(xx, A) and not in_i(xx, B)), 't3a diff')
    def pl(I, alt):
        d = nl(lo, hi); d['segs'] = [seg(I)]; d['alt'] = plain_alt(alt)
        return d
    pa = part('a', '2 stig', 'Teiknaðu mengin $A$ og $B$ á talnalínur.',
              f'$A$: milli ${a}$ ({"með" if aclosed else "án"}) og ${b}$ ({"með" if bclosed else "án"}). $B$: ' + (f'allt fyrir ofan ${c}$' if right else f'allt fyrir neðan ${c}$') + f' ({"með" if cclosed else "án"} ${c}$).',
              [S(f'$A$ eru tölurnar frá ${a}$ upp í ${b}$. ' + ('Fylltur' if aclosed else 'Opinn') + f' hringur við ${a}$ og ' + ('fylltur' if bclosed else 'opinn') + f' hringur við ${b}$.', f'A={A_it}'),
               S(f'$B$ eru allar tölur ' + ('stærri' if right else 'minni') + (' eða jafnar ' if cclosed else ' en ') + f'${c}$. ' + ('Fylltur' if cclosed else 'Opinn') + f' hringur við ${c}$ og línan nær til ' + ('hægri' if right else 'vinstri') + '.', f'B={B_it}')],
              plot={'type': 'numline', 'min': lo, 'max': hi, 'rows': [{'label': 'A', 'segs': [seg(A)]}, {'label': 'B', 'segs': [seg(B)]}], 'alt': 'Mengin A og B á talnalínu'})
    pb = part('b', '2 stig', r'Skrifaðu upp $A\cap B$ með biltákni og teiknaðu á talnalínu.', f'${ival_tex(*inter)}$',
              [S('Sniðmengi er það sem er bæði í $A$ **og** $B$. Þá þarf ' + f'${ineq_tex(*A)}$ og ${B_t}$ í einu.', ineq_tex(*inter)),
               S('Við hvern enda gildir sá endinn sem er „strangari“. Endi er lokaður aðeins ef hann er lokaður í báðum mengjum.', f'A\\cap B={ival_tex(*inter)}')],
              plot=pl(inter, ineq_tex(*inter)))
    pc = part('c', '2 stig', r'Skrifaðu upp $A\cup B$ með biltákni og teiknaðu á talnalínu.', f'${ival_tex(*uni)}$',
              [S('Sammengi er allt sem er í $A$ **eða** $B$ (eða báðum). Mengin skarast, svo þau mynda eitt samfellt bil.', ineq_tex(*uni)),
               S('Endi er lokaður ef hann er lokaður í öðru hvoru mengjanna.', f'A\\cup B={ival_tex(*uni)}')],
              plot=pl(uni, ineq_tex(*uni)))
    pd = part('d', '2 stig', r'Skrifaðu upp $A\setminus B$ með biltákni og teiknaðu á talnalínu.', f'${ival_tex(*dif)}$',
              [S('$A\\setminus B$ eru þau stök í $A$ sem eru **ekki** í $B$. Við tökum því það sem er í $A$ en ekki í ' + f'${B_t}$.', ineq_tex(*dif)),
               S((f'Talan ${c}$ er með í mismenginu, því hún er ekki í $B$ (endinn er opinn í $B$).' if not cclosed else f'Talan ${c}$ er ekki með í mismenginu, því hún er í $B$ (endinn er lokaður í $B$).'), f'A\\setminus B={ival_tex(*dif)}')],
              plot=pl(dif, ineq_tex(*dif)))
    q = question(3, ['Mengi', 'Ójöfnur'], f'Gefin eru mengin $A=\\{{x\\in\\mathbb{{R}}\\mid {A_t}\\}}$ og $B=\\{{x\\in\\mathbb{{R}}\\mid {B_t}\\}}$.', [pa, pb, pc, pd])
    return q

def dif_c(dif, c):
    """Er talan c ekki lokaður endi í mismenginu? (skýringartexti)"""
    lo, loc, hi, hic = dif
    if lo == c:
        return not loc
    if hi == c:
        return not hic
    return True

# ---- T3b: endanleg mengi
def sset(s):
    s = sorted(s)
    return '\\varnothing' if not s else '\\{' + ','.join(str(v) for v in s) + '\\}'

def t3b(rng):
    lo = rng.choice([-3, -2, -1, 0]); hi = lo + rng.choice([11, 12, 13])
    G = list(range(lo, hi + 1))
    A = set(rng.sample(G, 6)); B = set(rng.sample(G, 5)); C = set(rng.sample(G, 6))
    Gs = set(G)
    kk = rng.choice([2, 3])
    r1 = B - A
    r2 = A | (B & C)
    r3 = Gs - (A | C)
    r4 = {x for x in G if abs(x) < kk}
    r5 = (B | C) - A
    chk(all((x in r1) == (x in B and x not in A) for x in G) and r2 == {x for x in G if x in A or (x in B and x in C)}, 't3b')
    chk(r3 == {x for x in G if x not in A and x not in C} and r5 == {x for x in G if (x in B or x in C) and x not in A}, 't3b2')
    pa = part('a', '2 stig', r'$B\setminus A$', f'${sset(r1)}$',
              [S('$B\\setminus A$ eru þau stök í $B$ sem eru **ekki** í $A$.', f'B={sset(B)},\\quad A={sset(A)}'),
               S('Strikum út þau stök í $B$ sem eru líka í $A$.', f'B\\setminus A={sset(r1)}')])
    pb = part('b', '2 stig', r'$A\cup(B\cap C)$', f'${sset(r2)}$',
              [S('Reiknum sviganum fyrst: sniðmengi $B$ og $C$ er það sem er í báðum.', f'B\\cap C={sset(B & C)}'),
               S('Sammengi $A$ og þess er allt sem er í öðru hvoru.', f'A\\cup(B\\cap C)={sset(r2)}')])
    pc = part('c', '2 stig', r"$(A\cup C)'$", f'${sset(r3)}$',
              [S('Fyrst sammengið, síðan fyllimengið miðað við grunnmengið $G$.', f'A\\cup C={sset(A | C)}'),
               S('Fyllimengið eru öll stök í $G$ sem eru **ekki** í $A\\cup C$.', f"(A\\cup C)'={sset(r3)}")])
    pd = part('d', '2 stig', r'$\{x\in G\mid |x|<%d\}$' % kk, f'${sset(r4)}$',
              [S(f'$|x|<{kk}$ þýðir að $x$ er í minna en ${kk}$ eininga fjarlægð frá núlli, þ.e. $-{kk}<x<{kk}$. Við tökum aðeins stök úr $G$.', f'-{kk}<x<{kk}'),
               S('Heilu tölurnar í $G$ sem uppfylla þetta:', f'\\{{x\\in G\\mid |x|<{kk}\\}}={sset(r4)}')])
    pe = part('e', '2 stig', r'$(B\cup C)\setminus A$', f'${sset(r5)}$',
              [S('Fyrst sammengi $B$ og $C$.', f'B\\cup C={sset(B | C)}'),
               S('Tökum burt þau stök sem eru í $A$.', f'(B\\cup C)\\setminus A={sset(r5)}')])
    q = question(3, ['Mengi'], f'Gefin eru mengin $A={sset(A)}$, $B={sset(B)}$ og $C={sset(C)}$ í grunnmenginu $G={sset(G)}$. Ritaðu mengin:', [pa, pb, pc, pd, pe])
    return q

# ---- T4: algildi
def t4(rng, kind):
    # a) |px+q| = r
    while True:
        p = rng.choice([2, 3, 4, 5]); x1 = rng.randint(-7, 7); x2 = rng.randint(-7, 7)
        if x1 == x2:
            continue
        if (p * (x1 - x2)) % 2 or (p * (x1 + x2)) % 2:
            continue
        r = p * abs(x1 - x2) // 2
        q = -(p * (x1 + x2)) // 2
        if r > 0 and abs(q) <= 12 and r <= 14:
            break
    expr = poly([(p, 'x'), (q, '')])
    chk(abs(p * x1 + q) == r and abs(p * x2 + q) == r, 't4a')
    for xx in SAMPLES:
        if abs(p * xx + q) == r:
            chk(xx in (x1, x2), 't4a samples')
    xs = sorted([x1, x2], reverse=True)
    pa = part('a', '3 stig', f'$|{expr}|={r}$', f'$x={xs[0]}$ eða $x={xs[1]}$',
              [S(f'Algildi er fjarlægð frá núlli. $|{expr}|={r}$ þýðir að ${expr}$ er ${r}$ **eða** $-{r}$.', f'{expr}={r} \\quad\\text{{eða}}\\quad {expr}=-{r}'),
               S('Leysum báðar jöfnurnar.', f'{poly([(p, "x")])}={r - q}\\Rightarrow x={(r - q) // p} \\qquad {poly([(p, "x")])}={-r - q}\\Rightarrow x={(-r - q) // p}'),
               S(f'Athugum: $|{p}\\cdot{P(xs[0])}{"+" if q >= 0 else ""}{q}|={r}$ ✓ og $|{p}\\cdot{P(xs[1])}{"+" if q >= 0 else ""}{q}|={r}$ ✓.', f'x\\in\\{{{min(x1, x2)},\\,{max(x1, x2)}\\}}')],
              tip='Algildisjafna $|f(x)|=c$ með $c>0$ gefur alltaf tvær jöfnur: $f(x)=c$ og $f(x)=-c$.')
    if not kind:
        pa['l'] = None; pa['pts'] = None; pa['q'] = None
        return question(4, ['Algildi'], f'Leystu jöfnuna $|{expr}|={r}$.', [pa], pts='4 stig')
    s = rng.randint(-5, 5); t = rng.randint(2, 6)
    inner = xm(s) if s != 0 else 'x'
    lo_v, hi_v = -t - s, t - s
    for xx in SAMPLES:
        v = abs(xx + s)
        if kind == 'lt':
            chk((v < t) == (lo_v < xx < hi_v), 't4 lt')
        elif kind == 'le':
            chk((v <= t) == (lo_v <= xx <= hi_v), 't4 le')
        else:
            chk((v > t) == (xx < lo_v or xx > hi_v), 't4 gt')
    rngmin = lo_v - 2; rngmax = hi_v + 2
    def plot(segs, alt):
        d = nl(rngmin, rngmax); d['segs'] = segs; d['alt'] = alt
        return d
    if kind == 'lt':
        qb = f'$|{_abs_in(s)}|<{t}$'
        ans = f'${lo_v}<x<{hi_v}$, þ.e. $]{lo_v},{hi_v}[$'
        steps = [S(f'$|{_abs_in(s)}|<{t}$ þýðir að ${_abs_in(s)}$ er í minna en ${t}$ eininga fjarlægð frá núlli, þ.e. á milli $-{t}$ og ${t}$.', f'-{t}<{_abs_in(s)}<{t}'),
                 S(f'Drögum ${s}$ frá öllum þremur hliðunum.' if s > 0 else (f'Leggjum ${-s}$ við allar þrjár hliðarnar.' if s < 0 else 'Ekkert þarf að draga frá.'), f'{lo_v}<x<{hi_v}')]
        pl = plot([{'a': lo_v, 'ac': False, 'b': hi_v, 'bc': False}], f'{lo_v} < x < {hi_v}')
        tip = 'Algildisójafna af gerðinni $|f|<c$ gefur eitt bil. Ójafna $|f|>c$ gefur tvö bil, sitt hvorum megin.'
    elif kind == 'le':
        qb = f'$|{_abs_in(s)}|\\le {t}$'
        ans = f'${lo_v}\\le x\\le {hi_v}$, þ.e. $[{lo_v},{hi_v}]$'
        steps = [S(f'$|{_abs_in(s)}|\\le {t}$ þýðir að ${_abs_in(s)}$ er í mesta lagi ${t}$ eininga frá núlli.', f'-{t}\\le {_abs_in(s)}\\le {t}'),
                 S(f'Drögum ${s}$ frá öllum þremur hliðunum.' if s > 0 else (f'Leggjum ${-s}$ við allar þrjár hliðarnar.' if s < 0 else 'Ekkert þarf að draga frá.'), f'{lo_v}\\le x\\le {hi_v}')]
        pl = plot([{'a': lo_v, 'ac': True, 'b': hi_v, 'bc': True}], f'{lo_v} ≤ x ≤ {hi_v}')
        tip = 'Með $\\le$ eru endarnir með (lokað bil).'
    else:  # gt
        qb = f'$|{_abs_in(s)}|>{t}$'
        ans = f'$x<{lo_v}$ eða $x>{hi_v}$, þ.e. $]-\\infty,{lo_v}[$ og $]{hi_v},\\infty[$'
        steps = [S(f'$|{_abs_in(s)}|>{t}$ þýðir að ${_abs_in(s)}$ er meira en ${t}$ eininga frá núlli, svo hún er stærri en ${t}$ **eða** minni en $-{t}$.', f'{_abs_in(s)}>{t} \\quad\\text{{eða}}\\quad {_abs_in(s)}<-{t}'),
                 S('Leysum báðar ójöfnurnar.', f'x>{hi_v} \\quad\\text{{eða}}\\quad x<{lo_v}')]
        pl = plot([{'a': None, 'ac': False, 'b': lo_v, 'bc': False}, {'a': hi_v, 'ac': False, 'b': None, 'bc': False}], f'x < {lo_v} eða x > {hi_v}')
        tip = 'Ójafna $|f|>c$ gefur tvö bil, sitt hvorum megin við miðjuna. Þau eru ekki skeytt saman í eitt bil.'
    pb = part('b', '3 stig', qb, ans, steps, plot=pl, tip=tip)
    return question(4, ['Algildi', 'Ójöfnur'], 'Leystu algildisjöfnuna og algildisójöfnuna.', [pa, pb])

def _abs_in(s):
    return 'x' if s == 0 else (f'x+{s}' if s > 0 else f'x-{-s}')

# ---- T5: ójöfnur
OPS = {'<': ('<', '>'), '>': ('>', '<'), '<=': ('\\le ', '\\ge '), '>=': ('\\ge ', '\\le ')}
FLIP = {'<': '>', '>': '<', '<=': '>=', '>=': '<='}

def sol_text(op, v):
    """Lausn sem ans-strengur."""
    sym = {'<': '<', '>': '>', '<=': '\\le ', '>=': '\\ge '}[op]
    val = fr(v)
    if op in ('<', '<='):
        iv = ival_tex(None, False, v, op == '<=').replace(str(v), val)
        iv = f']-\\infty,{val}{"]" if op == "<=" else "["}'
    else:
        iv = f'{"[" if op == ">=" else "]"}{val},\\infty['
    return f'$x{sym}{val}$, þ.e. ${iv}$'

def t5(rng):
    while True:
        m1 = rng.choice([2, 3, 4, -2, -3]); c1 = rng.randint(-5, 5); m2 = rng.choice([1, 2, 5, 6, -1, -4]); c2 = rng.randint(-9, 9)
        op = rng.choice(['<', '>', '<=', '>='])
        if m1 != m2 and c1 != 0:
            break
    inner = xm(-c1)  # x + c1
    lhs = f'{m1}({inner})' if m1 != 1 else f'({inner})'
    lhs = lhs.replace('--', '+')
    rhs = poly([(m2, 'x'), (c2, '')])
    sym = OPS[op][0]
    # leyst
    d = m1 - m2
    rhsv = c2 - m1 * c1
    vf = F(rhsv, d)
    op2 = op if d > 0 else FLIP[op]
    steps_a = [S('Margföldum inn í svigann.', f'{poly([(m1, "x"), (m1 * c1, "")])}{sym}{rhs}'),
               S(f'Drögum ${poly([(m2, "x")])}$ frá báðum megin' + (f' og ${m1 * c1}$ frá báðum megin.' if m1 * c1 > 0 else (f' og leggjum ${-m1 * c1}$ við báðum megin.' if m1 * c1 < 0 else '.')),
                 f'{poly([(d, "x")])}{sym}{rhsv}'),
               S(f'Deilum með ${d}$' + (' (jákvæð tala, svo merkið snýst ekki).' if d > 0 else '. **Þegar deilt er með neikvæðri tölu snýst ójafnan við.**'),
                 f'x{OPS[op2][0]}{fr(vf)}')]
    for xx in SAMPLES:
        chk(holds(op, m1 * (xx + c1), m2 * xx + c2) == holds(op2, xx, vf), 't5a')
    pa = part('a', '3 stig', f'${lhs}{sym}{rhs}$', sol_text(op2, vf), steps_a)
    # b) n - m x op t
    while True:
        n = rng.randint(1, 9); mm = rng.choice([2, 3, 4, 5]); t = rng.randint(-9, 12); opb = rng.choice(['<', '>', '<=', '>='])
        if n != t:
            break
    vb = F(t - n, -mm)
    opb2 = FLIP[opb]
    symb = OPS[opb][0]
    steps_b = [S(f'Drögum ${n}$ frá báðum megin.', f'-{mm}x{symb}{t - n}'),
               S(f'Deilum með $-{mm}$. **Þegar deilt er með neikvæðri tölu snýst ójafnan við.**', f'x{OPS[opb2][0]}{fr(vb)}')]
    for xx in SAMPLES:
        chk(holds(opb, n - mm * xx, t) == holds(opb2, xx, vb), 't5b')
    xt = F(vb)
    test = xt + (1 if opb2 in ('>', '>=') else -1)
    pb = part('b', '3 stig', f'${n}-{mm}x{symb}{t}$', sol_text(opb2, vb), steps_b,
              tip=f'Prófaðu gildi, t.d. $x={fr(test)}$: ${n}-{mm}\\cdot{Pf(test)}={fr(n - mm * test)}$, sem passar við ójöfnuna.')
    return question(5, ['Ójöfnur'], 'Leystu ójöfnurnar og skilaðu svari með bilatákni.', [pa, pb])

# ---- T6: annars stigs jöfnur
def t6(rng):
    # a) þáttun
    while True:
        r1 = rng.randint(-8, 8); r2 = rng.randint(-8, 8)
        if r1 != r2 and r1 != 0 and r2 != 0:
            break
    b = -(r1 + r2); c = r1 * r2
    eq = poly([(1, 'x^2'), (b, 'x'), (c, '')])
    lo_, hi_ = sorted([r1, r2])
    pa = part('a', '3 stig', f'${eq}=0$', f'$x={hi_}$ eða $x={lo_}$',
              [S(f'Leitum að tveimur tölum með margfeldi ${c}$ og summu ${b}$. Þær eru ${-r1}$ og ${-r2}$.', f'(x{"+" if -r1 >= 0 else "-"}{abs(r1)})(x{"+" if -r2 >= 0 else "-"}{abs(r2)})=0'),
               S('Margfeldi er $0$ þegar annar þátturinn er $0$.', f'x={r1} \\quad\\text{{eða}}\\quad x={r2}')])
    # b) lausnarformúla með rótum p/q
    while True:
        p = rng.choice([1, 2, 3]); r = rng.choice([1, 2, 3])
        if p * r < 2:
            continue
        q = rng.randint(-5, 5); s = rng.randint(-5, 5)
        if q == 0 or s == 0 or math.gcd(abs(q), p) != 1 and False:
            continue
        a_ = p * r; b_ = p * s - q * r; c_ = -q * s
        D = b_ * b_ - 4 * a_ * c_
        if b_ != 0 and c_ != 0 and D > 0 and math.isqrt(D) ** 2 == D and a_ <= 6 and abs(b_) <= 15 and abs(c_) <= 20 and math.gcd(math.gcd(a_, abs(b_)), abs(c_)) == 1:
            break
    sd = math.isqrt(D)
    x1 = F(-b_ + sd, 2 * a_); x2 = F(-b_ - sd, 2 * a_)
    chk(a_ * x1 * x1 + b_ * x1 + c_ == 0 and a_ * x2 * x2 + b_ * x2 + c_ == 0, 't6b')
    chk(r1 * r1 + b * r1 + c == 0 and r2 * r2 + b * r2 + c == 0, 't6a')
    eqb = poly([(a_, 'x^2'), (b_, 'x'), (c_, '')])
    big, small = max(x1, x2), min(x1, x2)
    pb = part('b', '4 stig', f'${eqb}=0$', f'$x={fr(big)}$ eða $x={fr(small)}$',
              [S(f'Notum lausnarformúluna $x=\\frac{{-b\\pm\\sqrt{{b^2-4ac}}}}{{2a}}$ með $a={a_}$, $b={b_}$, $c={c_}$.', f'x=\\frac{{{-b_}\\pm\\sqrt{{{P(b_)}^2-4\\cdot{a_}\\cdot{P(c_)}}}}}{{2\\cdot{a_}}}'),
               S(f'Reiknum það sem er undir rótinni: ${b_ * b_}{"+" if -4 * a_ * c_ >= 0 else "-"}{abs(4 * a_ * c_)}={D}$.', f'x=\\frac{{{-b_}\\pm\\sqrt{{{D}}}}}{{{2 * a_}}}=\\frac{{{-b_}\\pm {sd}}}{{{2 * a_}}}'),
               S('Tvær lausnir, ein með plús og ein með mínus.', f'x=\\frac{{{-b_ + sd}}}{{{2 * a_}}}={fr(x1)} \\quad\\text{{eða}}\\quad x=\\frac{{{-b_ - sd}}}{{{2 * a_}}}={fr(x2)}')],
              tip=f'Aðgreinirinn $b^2-4ac={D}>0$, svo jafnan hefur tvær lausnir.')
    # c) ax^2 - d = 0
    a3 = rng.choice([2, 3, 4, 5, 6]); s3 = rng.randint(2, 7); d3 = a3 * s3 * s3
    pc = part('c', '2 stig', f'${a3}x^2-{d3}=0$', f'$x={s3}$ eða $x=-{s3}$',
              [S(f'Leggjum ${d3}$ við og deilum með ${a3}$.', f'{a3}x^2={d3} \\;\\Rightarrow\\; x^2={s3 * s3}'),
               S('Tökum ferningsrót. **Munum báðar lausnirnar**, jákvæða og neikvæða.', f'x=\\pm {s3}')])
    return question(6, ['Annars stigs jöfnur'], 'Leystu jöfnurnar.', [pa, pb, pc])

# ---- T7: rótarjafna
def t7(rng):
    cands = []
    for r in range(-9, 10):
        for s_ in range(-9, 10):
            if r == s_ or (r + s_) % 2 == 0:
                continue
            b = (1 - (r + s_)) // 2
            a = b * b - r * s_
            if abs(a) > 12 or abs(b) > 9 or b == 0:
                continue
            if r + b >= 0 and s_ + b < 0 and r + a >= 0 and s_ + a >= 0 and r != 0 and s_ != 0:
                cands.append((r, s_, a, b))
    r, s_, a, b = rng.choice(cands)
    chk(math.isqrt(r + a) ** 2 == r + a and math.isqrt(r + a) == r + b, 't7 gild rót')
    chk(math.isqrt(s_ + a) ** 2 == s_ + a and math.isqrt(s_ + a) != s_ + b, 't7 fölsk rót')
    chk(r * r + (2 * b - 1) * r + (b * b - a) == 0 and s_ * s_ + (2 * b - 1) * s_ + (b * b - a) == 0, 't7 annars stigs')
    Lx = poly([(1, 'x'), (a, '')]); Rx = poly([(1, 'x'), (b, '')])
    eq = f'\\sqrt{{{Lx}}}={Rx}'
    Lc = 2 * b - 1; Kc = b * b - a
    sq_r = r + b
    sq_s = s_ + b
    steps = [S(f'Hækkum báðar hliðar í annað veldi til að losna við rótina. Gættu að $({Rx})^2=x^2{"+" if 2 * b >= 0 else "-"}{abs(2 * b) if abs(2 * b) != 1 else ""}x+{b * b}$.', f'{Lx}=({Rx})^2={poly([(1, "x^2"), (2 * b, "x"), (b * b, "")])}'),
             S('Færum allt yfir á aðra hliðina.', f'{poly([(1, "x^2"), (Lc, "x"), (Kc, "")])}=0'),
             S(f'Þáttum: tölur með margfeldi ${Kc}$ og summu ${Lc}$ eru ${-r}$ og ${-s_}$.', f'(x{"+" if -r >= 0 else "-"}{abs(r)})(x{"+" if -s_ >= 0 else "-"}{abs(s_)})=0 \\;\\Rightarrow\\; x={min(r, s_)} \\;\\text{{ eða }}\\; x={max(r, s_)}'),
             S('**Prófun** er nauðsynleg því að hækkun í annað veldi getur búið til falskar lausnir. ' + f'$x={s_}$: vinstri hlið $\\sqrt{{{s_ + a}}}={abs(sq_s)}$, hægri hlið ${s_}{"+" if b >= 0 else ""}{b}={sq_s}$. Þær eru ekki jafnar.', f'x={s_}:\\; {abs(sq_s)}\\ne {sq_s} \\;\\Rightarrow\\; \\text{{ekki lausn}}'),
             S(f'$x={r}$: vinstri hlið $\\sqrt{{{r + a}}}={sq_r}$, hægri hlið ${r}{"+" if b >= 0 else ""}{b}={sq_r}$.', f'x={r}:\\; {sq_r}={sq_r} \\;\\checkmark')]
    steps = [st if st[2] else st for st in steps]
    # ath: sumir skýringartextar mega ekki innihalda auka formerki - sjá gæðaskoðun
    return question(7, ['Rótarjöfnur', 'Annars stigs jöfnur'], f'Leystu jöfnuna ${eq}$ og athugaðu hvort lausnirnar passa í upphaflegu jöfnuna.',
                    [part(None, None, None, f'$x={r}$ (talan $x={s_}$ er **ekki** lausn)', steps)], pts='6 stig')

# ---- T8: dulbúnar
def t8(rng, variant):
    if variant == 1:
        u1, u2 = sorted(rng.sample([1, 4, 9, 16, 25], 2))
        b = -(u1 + u2); c = u1 * u2
        eq = poly([(1, 'x^4'), (b, 'x^2'), (c, '')])
        s1, s2 = math.isqrt(u1), math.isqrt(u2)
        chk(all(x ** 4 + b * x * x + c == 0 for x in (s1, -s1, s2, -s2)), 't8a')
        steps = [S('Jafnan er „dulbúin“ annars stigs jafna í $x^2$. Köllum $u=x^2$, þá er $x^4=u^2$.', f'{poly([(1, "u^2"), (b, "u"), (c, "")])}=0'),
                 S(f'Þáttum: tölur með margfeldi ${c}$ og summu ${b}$ eru $-{u1}$ og $-{u2}$.', f'(u-{u1})(u-{u2})=0 \\;\\Rightarrow\\; u={u1} \\;\\text{{ eða }}\\; u={u2}'),
                 S('Förum aftur yfir í $x$ með því að setja $x^2=u$ og taka rót (báðar lausnir).', f'x^2={u1} \\Rightarrow x=\\pm{s1} \\qquad x^2={u2}\\Rightarrow x=\\pm{s2}')]
        ans = f'$x=\\pm{s1}$ eða $x=\\pm{s2}$'
        tip = f'Fjórar lausnir: ${-s2},\\,{-s1},\\,{s1},\\,{s2}$.'
    else:
        while True:
            u1 = rng.choice([2, 3, 5, 6, 7]); m = rng.randint(2, 7)
            if u1 != m:
                break
        b = m - u1; c = -u1 * m
        eq = poly([(1, 'x^4'), (b, 'x^2'), (c, '')])
        chk(u1 * u1 + b * u1 + c == 0 and m * m - b * m + c == 0, 't8b')
        steps = [S('Jafnan er „dulbúin“ annars stigs jafna í $x^2$. Köllum $u=x^2$, þá er $x^4=u^2$.', f'{poly([(1, "u^2"), (b, "u"), (c, "")])}=0'),
                 S(f'Þáttum: tölur með margfeldi ${c}$ og summu ${b}$ eru $-{u1}$ og ${m}$.', f'(u-{u1})(u+{m})=0 \\;\\Rightarrow\\; u={u1} \\;\\text{{ eða }}\\; u=-{m}'),
                 S('Förum aftur yfir í $x$ með því að setja $x^2=u$. Neikvætt $u$ gefur enga lausn því ferningur er aldrei neikvæður.', f'x^2={u1}\\Rightarrow x=\\pm\\sqrt{{{u1}}} \\qquad x^2=-{m}\\Rightarrow \\text{{engin lausn}}')]
        ans = f'$x=\\pm\\sqrt{{{u1}}}$'
        tip = 'Ef $u$ hefði orðið neikvætt væri engin rauntala sem uppfyllir $x^2=u$.'
    return question(8, ['Annars stigs jöfnur'], f'Leystu jöfnuna ${eq}=0$.', [part(None, None, None, ans, steps, tip=tip)], pts='6 stig')

# ---- T9: fleygbogi
def t9(rng):
    while True:
        r1 = rng.randint(-6, 4); r2 = rng.randint(r1 + 2, 7)
        if (r1 + r2) % 2 == 0 and r1 != 0 and r2 != 0:
            break
    a = rng.choice([1, -1])
    b = -a * (r1 + r2); c = a * r1 * r2
    h = (r1 + r2) // 2
    k = a * (h - r1) * (h - r2)
    eq = poly([(a, 'x^2'), (b, 'x'), (c, '')])
    ycalc = lambda x: a * x * x + b * x + c
    chk(ycalc(r1) == 0 and ycalc(r2) == 0 and ycalc(0) == c and ycalc(h) == k and ycalc(h - 1) == ycalc(h + 1), 't9')
    chk(all(ycalc(h) >= ycalc(x) for x in range(-12, 13)) if a < 0 else all(ycalc(h) <= ycalc(x) for x in range(-12, 13)), 't9 topp')
    top = 'Topppunktur' if a < 0 else 'Botnpunktur'
    # skýrara skref 1
    steps = [S('**Skurður við $y$-ás:** $x=0$. Fastinn í jöfnunni er $y$-gildið.', f'y={c} \\;\\Rightarrow\\; (0,{c})')]
    if a == -1:
        steps.append(S('**Skurður við $x$-ás:** $y=0$. Margföldum jöfnuna með $-1$ til að fá jákvæðan fremsta lið.', f'{eq}=0 \\;\\Rightarrow\\; {poly([(1, "x^2"), (-b, "x"), (-c, "")])}=0'))
    else:
        steps.append(S('**Skurður við $x$-ás:** $y=0$.', f'{eq}=0'))
    cc = c if a == 1 else -c
    bb = b if a == 1 else -b
    steps.append(S(f'Tölur með margfeldi ${cc}$ og summu ${bb}$ eru ${-r1}$ og ${-r2}$.', f'(x{"+" if -r1 >= 0 else "-"}{abs(r1)})(x{"+" if -r2 >= 0 else "-"}{abs(r2)})=0 \\;\\Rightarrow\\; x={r1} \\;\\text{{ eða }}\\; x={r2} \\;\\Rightarrow\\; ({r1},0),\\;({r2},0)'))
    steps.append(S(f'**Samhverfuás:** $x=-\\frac{{b}}{{2a}}$ með $a={a}$, $b={b}$. (Líka má taka meðaltal núllstöðvanna: $\\frac{{{r1}{"+" if r2 >= 0 else ""}{r2}}}{{2}}={h}$.)', f'x=-\\frac{{{P(b)}}}{{2\\cdot{P(a)}}}={h}'))
    calc = f'{"-" if a < 0 else ""}{P(h)}^2{"+" if b >= 0 else "-"}{abs(b) if abs(b) != 1 else ""}\\cdot{P(h)}{"+" if c >= 0 else "-"}{abs(c)}'
    steps.append(S(f'**Topppunktur:** setjum $x={h}$ í jöfnuna. Hér er $a={a}{"<0" if a < 0 else ">0"}$, svo fleygboginn opnast {"niður" if a < 0 else "upp"} og punkturinn er **{"hæsti" if a < 0 else "lægsti"}** punktur ferilsins.', f'y={calc}={k} \\;\\Rightarrow\\; ({h},{k})'))
    steps.append(S(f'Spegilmynd $(0,{c})$ um ásinn $x={h}$ er $({2 * h},{c})$. Nú höfum við nóg af punktum til að teikna.',
                   ',\\;'.join(f'({x},{y})' for x, y in sorted({(r1, 0), (0, c), (h, k), (2 * h, c), (r2, 0)}))))
    pts = [dict(x=r1, y=0, label=lab(r1, 0), dx=-6, dy=-8, anchor='end'), dict(x=r2, y=0, label=lab(r2, 0), dx=7, dy=-8),
           dict(x=0, y=c, label=lab(0, c), dx=(-8 if h > 0 else 8), dy=4, **({'anchor': 'end'} if h > 0 else {})),
           dict(x=h, y=k, label=lab(h, k), dx=8, dy=(14 if a > 0 else -4))]
    plot = graph(pts, [f'{a}*x*x+{b}*x+{c}'], vlines=[{'x': h, 'label': f'x = {h}'.replace('-', MINUS)}], alt=f'Fleygboginn y = {eq}'.replace('^2', '²'), extra=[(0, c), (2 * h, c)])
    ans = f'$y$-skurður $(0,{c})$; núllstöðvar $({r1},0)$ og $({r2},0)$; samhverfuás $x={h}$; {top.lower()} $({h},{k})$'
    return question(9, ['Fleygbogar'], f'Teiknaðu fleygbogann $y={eq}$ en finndu fyrst skurðpunkta við ása hnitakerfisins, jöfnu samhverfuáss og topppunkt fleygbogans.',
                    [part(None, None, None, ans, steps, plot=plot)], pts='12 stig')

# ---- T10: fleygbogi og lína
def t10(rng):
    while True:
        x1 = rng.randint(-3, 3); x2 = rng.randint(x1 + 1, 6)
        b = rng.randint(-6, 2); c = rng.randint(-2, 6)
        m = b + x1 + x2; n = c - x1 * x2
        if abs(m) <= 6 and abs(n) <= 10 and (m != 0):
            break
    y1 = m * x1 + n; y2 = m * x2 + n
    chk(x1 * x1 + b * x1 + c == y1 and x2 * x2 + b * x2 + c == y2, 't10')
    chk(all((x * x + b * x + c == m * x + n) == (x in (x1, x2)) for x in range(-12, 13)), 't10 allt')
    par = poly([(1, 'x^2'), (b, 'x'), (c, '')]); line = poly([(m, 'x'), (n, '')])
    steps = [S('Í skurðpunkti hafa ferillinn og línan sama $y$-gildi. Setjum því jöfnurnar jafnar.', f'{par}={line}'),
             S('Færum allt yfir á vinstri hlið.', f'{poly([(1, "x^2"), (b - m, "x"), (c - n, "")])}=0'),
             S(f'Tölur með margfeldi ${x1 * x2}$ og summu ${-(x1 + x2)}$ eru ${-x1}$ og ${-x2}$.', f'(x{"+" if -x1 >= 0 else "-"}{abs(x1)})(x{"+" if -x2 >= 0 else "-"}{abs(x2)})=0 \\;\\Rightarrow\\; x={x1} \\;\\text{{ eða }}\\; x={x2}'),
             S(f'Finnum $y$-gildin með því að setja inn í línuna $y={line}$.', f'x={x1}:\\; y={y1} \\qquad x={x2}:\\; y={y2}')]
    pts = [dict(x=x1, y=y1, label=lab(x1, y1), dx=-8, dy=16, anchor='end'), dict(x=x2, y=y2, label=lab(x2, y2), dx=-8, dy=-8, anchor='end')]
    vx = F(-b, 2); vy = F(c) - F(b * b, 4)
    plot = graph(pts, [f'x*x+{b}*x+{c}', f'{m}*x+{n}'], alt='Fleygbogi og lína sem skerast í tveimur punktum', extra=[(float(vx), float(vy))])
    return question(10, ['Fleygbogar', 'Línur'], f'Finndu skurðpunkta fleygbogans $y={par}$ og línunnar $y={line}$.',
                    [part(None, None, None, f'$({x1},{y1})$ og $({x2},{y2})$', steps, plot=plot)], pts='5 stig')

# ---- T11: fleygbogi, stuðlar
def t11(rng, variant):
    if variant == 1:
        while True:
            r1 = rng.randint(-6, 3); r2 = rng.randint(r1 + 2, 7)
            if (r1 + r2) % 2 == 0 and r1 != 0 and r2 != 0:
                break
        b = -(r1 + r2); c = r1 * r2; h = (r1 + r2) // 2; k = h * h + b * h + c
        chk(r1 * r1 + b * r1 + c == 0 and r2 * r2 + b * r2 + c == 0 and all(h * h + b * h + c <= x * x + b * x + c for x in range(-12, 13)), 't11a')
        pa = part('a', '4 stig', 'Finndu stuðlana $b$ og $c$.', f'$b={b}$ og $c={c}$',
                  [S(f'Fleygbogi með núllstöðvar ${r1}$ og ${r2}$ og fremsta stuðul $1$ er margfeldi þáttanna $(x{"+" if -r1 >= 0 else "-"}{abs(r1)})$ og $(x{"+" if -r2 >= 0 else "-"}{abs(r2)})$.', f'y=(x{"+" if -r1 >= 0 else "-"}{abs(r1)})(x{"+" if -r2 >= 0 else "-"}{abs(r2)})'),
                   S('Margföldum út.', f'y={poly([(1, "x^2"), (b, "x"), (c, "")])}'),
                   S('Lesum stuðlana beint af jöfnunni.', f'b={b},\\qquad c={c}')])
        pb = part('b', '2 stig', 'Finndu topppunkt (lágmarkspunkt) fleygbogans.', f'$({h},{k})$',
                  [S(f'Samhverfuásinn er miðja núllstöðvanna: $\\frac{{{r1}{"+" if r2 >= 0 else ""}{r2}}}{{2}}={h}$. (Líka $x=-\\frac{{b}}{{2a}}=\\frac{{{-b}}}{{2}}={h}$.)', f'x={h}'),
                   S(f'Setjum $x={h}$ í jöfnuna. Fleygboginn opnast upp ($a=1>0$) svo þetta er lægsti punkturinn.', f'y={P(h)}^2{"+" if b >= 0 else "-"}{abs(b)}\\cdot{P(h)}{"+" if c >= 0 else "-"}{abs(c)}={k} \\;\\Rightarrow\\; ({h},{k})')])
        q = question(11, ['Fleygbogar'], f'Fleygboginn $y=x^2+bx+c$ hefur núllstöðvarnar $x={r1}$ og $x={r2}$.', [pa, pb])
        return q
    while True:
        h = rng.randint(-5, 5); mm = rng.randint(1, 5)
        k = -mm * mm
        b = -2 * h; c = h * h + k
        if h != 0:
            break
    x1, x2 = h - mm, h + mm
    chk(h * h + b * h + c == k and x1 * x1 + b * x1 + c == 0 and x2 * x2 + b * x2 + c == 0, 't11b')
    pa = part('a', '4 stig', 'Finndu stuðlana $b$ og $c$.', f'$b={b}$ og $c={c}$',
              [S(f'Samhverfuásinn gengur í gegnum botnpunktinn, svo $x={h}$. Notum $x=-\\frac{{b}}{{2a}}$ með $a=1$.', f'{h}=-\\frac{{b}}{{2}} \\;\\Rightarrow\\; b={b}'),
               S(f'Punkturinn $({h},{k})$ er á ferlinum. Setjum $x={h}$, $y={k}$ og $b={b}$ í jöfnuna.', f'{k}={P(h)}^2{"+" if b >= 0 else "-"}{abs(b)}\\cdot{P(h)}+c'),
               S('Leysum fyrir $c$.', f'{k}={h * h + b * h}+c \\;\\Rightarrow\\; c={c}')],
              tip=f'Fleygboginn er $y=x^2{"+" if b >= 0 else "-"}{abs(b)}x{"+" if c >= 0 else "-"}{abs(c)}$.')
    pb = part('b', '2 stig', 'Finndu núllstöðvar fleygbogans.', f'$x={x1}$ og $x={x2}$',
              [S('Núllstöðvar eru þar sem $y=0$. Setjum $y=0$ og þáttum.', f'x^2{"+" if b >= 0 else "-"}{abs(b)}x{"+" if c >= 0 else "-"}{abs(c)}=0'),
               S(f'Tölur með margfeldi ${c}$ og summu ${b}$ eru ${-x1}$ og ${-x2}$.', f'(x{"+" if -x1 >= 0 else "-"}{abs(x1)})(x{"+" if -x2 >= 0 else "-"}{abs(x2)})=0 \\;\\Rightarrow\\; x={x1} \\;\\text{{ eða }}\\; x={x2}')])
    return question(11, ['Fleygbogar'], f'Fleygboginn $y=x^2+bx+c$ hefur botnpunktinn $({h},{k})$.', [pa, pb])

# ---- T12: margliður
def t12(rng):
    while True:
        rs = rng.sample(range(-4, 5), 3)
        if 0 not in rs:
            break
    k = rng.choice(rs)
    others = [r for r in rs if r != k]
    r1, r2 = sorted(others)
    e1 = sum(rs); e2 = rs[0] * rs[1] + rs[0] * rs[2] + rs[1] * rs[2]; e3 = rs[0] * rs[1] * rs[2]
    b, c, d = -e1, e2, -e3
    Px = poly([(1, 'x^3'), (b, 'x^2'), (c, 'x'), (d, '')])
    fac = lambda r: f'(x{"+" if -r >= 0 else "-"}{abs(r)})'
    # Horner
    row1 = [1, b, c, d]
    r2_ = [k * 1]
    t1_ = k * 1
    col2 = b + t1_
    t2_ = k * col2
    col3 = c + t2_
    t3_ = k * col3
    rem = d + t3_
    assert rem == 0
    pf = lambda x: x ** 3 + b * x * x + c * x + d
    chk(all(pf(r) == 0 for r in rs) and all(pf(x) != 0 for x in range(-12, 13) if x not in rs) and pf(k) == 0, 't12')
    chk(col2 * 0 + (rs[0] + rs[1] + rs[2]) == -b, 't12 b')
    pa = part('a', '2 stig', f'Sýndu með leifareglunni að $(x{"+" if -k >= 0 else "-"}{abs(k)})$ sé þáttur í $P(x)$.',
              f'$P({k})=0$, svo afgangurinn er $0$ og $(x{"+" if -k >= 0 else "-"}{abs(k)})$ er þáttur',
              [S(f'**Leifareglan**: afgangurinn þegar $P(x)$ er deilt með $(x-k)$ er $P(k)$. Hér er $k={k}$.', f'P({k})={P(k)}^3{"+" if b >= 0 else "-"}{abs(b) if abs(b) != 1 else ""}\\cdot{P(k)}^2{"+" if c >= 0 else "-"}{abs(c) if abs(c) != 1 else ""}\\cdot{P(k)}{"+" if d >= 0 else "-"}{abs(d)}'),
               S('Reiknum.', f'P({k})={k ** 3}{"+" if b * k * k >= 0 else "-"}{abs(b * k * k)}{"+" if c * k >= 0 else "-"}{abs(c * k)}{"+" if d >= 0 else "-"}{abs(d)}=0'),
               S('Afgangur $0$ þýðir að deilingin gengur upp, svo $(x%s%d)$ er þáttur.' % ('+' if -k >= 0 else '-', abs(k)), f'{fac(k)}\\mid P(x)')])
    arr = (f'\\begin{{array}}{{r|rrrr}} {k} & 1 & {b} & {c} & {d}\\\\ & & {t1_} & {t2_} & {t3_}\\\\ \\hline & 1 & {col2} & {col3} & 0\\end{{array}}')
    q2 = poly([(1, 'x^2'), (col2, 'x'), (col3, '')])
    pb = part('b', '4 stig', f'Deildu $(x{"+" if -k >= 0 else "-"}{abs(k)})$ upp í $P(x)$ og þáttaðu $P(x)$ í þrjá fyrsta stigs þætti.',
              f'$P(x)={"".join(fac(r) for r in sorted(rs))}$',
              [S(f'Stuðladeiling með $k={k}$. Skrifum stuðlana $1,\\,{b},\\,{c},\\,{d}$ í röð.', arr),
               S('Neðsta línan eru stuðlar útkomunnar og síðasta talan $0$ er afgangurinn. Útkoman er annars stigs margliða.', f'P(x)={fac(k)}({q2})'),
               S(f'Þáttum ${q2}$: tölur með margfeldi ${col3}$ og summu ${col2}$ eru ${-r1}$ og ${-r2}$.', f'{q2}={fac(r1)}{fac(r2)}'),
               S('Setjum saman.', f'P(x)={"".join(fac(r) for r in sorted(rs))}')])
    pc = part('c', '2 stig', 'Leystu jöfnuna $P(x)=0$.', f'$x={sorted(rs)[0]}$, $x={sorted(rs)[1]}$ eða $x={sorted(rs)[2]}$',
              [S('Notum þáttunina úr lið b. Margfeldi er $0$ þegar einhver þáttur er $0$.', f'{"".join(fac(r) for r in sorted(rs))}=0'),
               S('Lausnirnar eru núllstöðvar hvers þáttar.', f'x={sorted(rs)[0]},\\quad x={sorted(rs)[1]},\\quad x={sorted(rs)[2]}')])
    return question(12, ['Margliður'], f'Gefin er margliðan $P(x)={Px}$.', [pa, pb, pc])

# ---- T13: formerkjagreining
def t13(rng):
    # a) annars stigs
    while True:
        r1 = rng.randint(-6, 3); r2 = rng.randint(r1 + 2, 7)
        if r1 != 0 and r2 != 0:
            break
    op = rng.choice(['<', '>', '<=', '>='])
    b = -(r1 + r2); c = r1 * r2
    f2 = lambda x: (x - r1) * (x - r2)
    sg = lambda f, rts: [1 if f(p) > 0 else -1 for p in [rts[0] - 1] + [(rts[i] + rts[i + 1]) / 2 for i in range(len(rts) - 1)] + [rts[-1] + 1]]
    signs = sg(f2, [r1, r2])
    chk(f2(r1) == 0 and f2(r2) == 0 and f2(0) == c, 't13a')
    want = 1 if op in ('>', '>=') else -1
    closed = op in ('<=', '>=')
    ivs = []
    rts = [r1, r2]
    for i, s_ in enumerate(signs):
        if s_ == want:
            lo = rts[i - 1] if i > 0 else None
            hi = rts[i] if i < len(rts) else None
            ivs.append((lo, closed and lo is not None, hi, closed and hi is not None))
    sym = OPS[op][0]
    def ans_txt(ivs):
        parts_ = [f'${ineq_tex(*I)}$' for I in ivs]
        iv_ = [f'${ival_tex(*I)}$' for I in ivs]
        return ' eða '.join(parts_) + ', þ.e. ' + ' og '.join(iv_)
    fac = lambda r: f'(x{"+" if -r >= 0 else "-"}{abs(r)})'
    eq2 = poly([(1, 'x^2'), (b, 'x'), (c, '')])
    pa = part('a', '3 stig', f'${eq2}{sym}0$', ans_txt(ivs),
              [S(f'Þáttum: tölur með margfeldi ${c}$ og summu ${b}$ eru ${-r1}$ og ${-r2}$.', f'{fac(r1)}{fac(r2)}{sym}0'),
               S(f'Núllstöðvarnar $x={r1}$ og $x={r2}$ skipta talnalínunni í þrjú bil. Fremsti stuðullinn er jákvæður, svo formerkin eru $+,\\,-,\\,+$ frá vinstri til hægri.', r'+\;|\;-\;|\;+'),
               S('Við viljum bilið þar sem margfeldið er ' + ('**neikvætt**' if want < 0 else '**jákvætt**') + ('. Endar eru lokaðir því ójafnan er $\\le$ eða $\\ge$.' if closed else '. Endar eru opnir því ójafnan er $<$ eða $>$.'), '\\;\\cup\\;'.join(ival_tex(*I) for I in ivs))],
              plot={'type': 'sign', 'roots': [str(r).replace('-', MINUS) for r in rts], 'signs': [('+' if s_ > 0 else MINUS) for s_ in signs],
                    'sol': [s_ == want for s_ in signs], 'inc': [closed] * 2, 'alt': 'Formerkjalína'},
              tip=(f'Prófun: $x=0$ gefur ${c}$, sem er ' + ('neikvæð' if c < 0 else 'jákvæð') + ' tala, svo formerkið í bilinu sem inniheldur $0$ er ' + ('mínus' if c < 0 else 'plús') + '.') if r1 < 0 < r2 else None)
    # b) þriðja stigs með x sem þátt
    while True:
        p_ = rng.randint(2, 6); q_ = rng.randint(1, 5)
        if p_ != q_:
            break
    rts3 = sorted([-q_, 0, p_])
    f3 = lambda x: x * (x - p_) * (x + q_)
    opb = rng.choice(['<', '>', '<=', '>='])
    signs3 = sg(f3, rts3)
    want3 = 1 if opb in ('>', '>=') else -1
    closed3 = opb in ('<=', '>=')
    ivs3 = []
    for i, s_ in enumerate(signs3):
        if s_ == want3:
            lo = rts3[i - 1] if i > 0 else None
            hi = rts3[i] if i < len(rts3) else None
            ivs3.append((lo, closed3 and lo is not None, hi, closed3 and hi is not None))
    chk(all(f3(x) == x ** 3 + (q_ - p_) * x * x - p_ * q_ * x for x in range(-10, 11)), 't13b poly')
    for xx in SAMPLES:
        tr = holds(opb, f3(xx), 0)
        inn = any(in_i(xx, I) for I in ivs3)
        chk(tr == inn, 't13b samples %s' % xx)
    for xx in SAMPLES:
        tr = holds(op, f2(xx), 0)
        inn = any(in_i(xx, I) for I in ivs)
        chk(tr == inn, 't13a samples %s' % xx)
    cub = poly([(1, 'x^3'), (q_ - p_, 'x^2'), (-p_ * q_, 'x')])
    quad = poly([(1, 'x^2'), (q_ - p_, 'x'), (-p_ * q_, '')])
    symb = OPS[opb][0]
    pb = part('b', '5 stig', f'${cub}{symb}0$', ans_txt(ivs3),
              [S('Þáttum fyrst út sameiginlegan þátt $x$.', f'x({quad}){symb}0'),
               S(f'Þáttum svo annars stigs þáttinn: margfeldi ${-p_ * q_}$, summa ${q_ - p_}$ gefur ${-p_}$ og ${q_}$.', f'x(x-{p_})(x+{q_}){symb}0'),
               S(f'Núllstöðvar eru ${-q_},\\,0$ og ${p_}$. Margliðan er $x^3+\\dots$, svo hún er **jákvæð lengst til hægri** og formerkin víxlast í hverri núllstöð.', f'{MINUS}\\;|\\;+\\;|\\;{MINUS}\\;|\\;+'.replace(MINUS, '-')),
               S('Við viljum bilin þar sem margliðan er ' + ('**jákvæð**' if want3 > 0 else '**neikvæð**') + (' eða núll. Endar eru lokaðir vegna $\\le$/$\\ge$.' if closed3 else '. Endar eru opnir vegna $<$/$>$.'), '\\;\\cup\\;'.join(ival_tex(*I) for I in ivs3))],
              plot={'type': 'sign', 'roots': [str(r).replace('-', MINUS) for r in rts3], 'signs': [('+' if s_ > 0 else MINUS) for s_ in signs3],
                    'sol': [s_ == want3 for s_ in signs3], 'inc': [closed3] * 3, 'alt': 'Formerkjalína'})
    return question(13, ['Ójöfnur', 'Formerkjagreining'], 'Leystu ójöfnurnar með formerkjagreiningu og skilaðu svari með bilatákni.', [pa, pb])

# ---- T14: verkefnadæmi
def t14(rng):
    while True:
        L = rng.randint(4, 9); m = rng.randint(1, L - 2)
        if (L - m) % 2 == 0 and L - m >= 2:
            break
    v = 5 * (L - m); h0 = 5 * L * m
    T = (L - m) // 2
    hmax = -5 * T * T + v * T + h0
    hh = lambda t: -5 * t * t + v * t + h0
    chk(hh(L) == 0 and hh(-m) == 0 and hh(T) == hmax and all(hh(T) >= hh(x) for x in range(0, 15)), 't14')
    objs = rng.choice([('Bolta er kastað upp í loft', 'boltinn', 'boltans', 'boltinn'), ('Steini er kastað upp í loft', 'steinninn', 'steinsins', 'steinninn'),
                       ('Flugeldi er skotið upp í loft', 'flugeldurinn', 'flugeldsins', 'flugeldurinn')])
    intro, nom, gen_, nom2 = objs
    hfun = poly([(-5, 't^2'), (v, 't'), (h0, '')])
    qtext = f'{intro}. Hæð {gen_} yfir jörðu (í metrum) eftir $t$ sekúndur er gefin með fallinu $h(t)={hfun}$.'
    pa = part('a', '1 stig', f'Í hvaða hæð er {nom} þegar honum er kastað (þegar $t=0$)?'.replace('honum', 'honum') if nom != 'flugeldurinn' else 'Í hvaða hæð er flugeldurinn þegar honum er skotið (þegar $t=0$)?', f'${h0}$ m',
              [S('Setjum $t=0$.', f'h(0)=-5\\cdot0^2+{v}\\cdot0+{h0}={h0}')])
    pb = part('b', '3 stig', f'Hversu hátt fer {nom} og eftir hversu langan tíma nær hann hæstu stöðu?'.replace('hann', 'hann'), f'Eftir ${sek(T)}$'.replace('$' + sek(T) + '$', sek(T)) + f', í ${hmax}$ m hæð',
              [S(f'Hæsti punktur fleygbogans er topppunkturinn. Tíminn er $t=-\\frac{{b}}{{2a}}$ með $a=-5$, $b={v}$.', f't=-\\frac{{{v}}}{{2\\cdot(-5)}}={T}'),
               S(f'Setjum $t={T}$ í fallið til að finna hæðina.', f'h({T})=-5\\cdot{T}^2+{v}\\cdot{T}+{h0}={-5 * T * T}+{v * T}+{h0}={hmax}')])
    pc = part('c', '2 stig', f'Hvenær lendir {nom} á jörðinni?', 'Eftir ' + sek(L),
              [S(f'{nom.capitalize()} er á jörðinni þegar hæðin er $0$.', f'{hfun}=0'),
               S('Deilum með $-5$.', f't^2{"-" if v // 5 >= 0 else "+"}{abs(v // 5)}t{"-" if h0 // 5 >= 0 else "+"}{abs(h0 // 5)}=0'),
               S(f'Tölur með margfeldi ${-h0 // 5}$ og summu ${-(v // 5)}$ eru ${-L}$ og ${m}$.', f'(t-{L})(t+{m})=0 \\;\\Rightarrow\\; t={L} \\;\\text{{ eða }}\\; t=-{m}'),
               S(f'Tíminn getur ekki verið neikvæður, svo við höfnum $t=-{m}$.', f't={L}')])
    return question(14, ['Fleygbogar', 'Verkefnadæmi'], qtext, [pa, pb, pc])

# ---------------------------------------------------------------- uppbygging prófs
def render_question(q):
    out = []
    out.append('  var q%d = {' % q['n'])
    head = '    n: %d,' % q['n']
    if q['pts']:
        head += ' pts: %s,' % json.dumps(q['pts'], ensure_ascii=False).replace('"', "'")
    head += ' tags: %s,' % json.dumps(q['tags'], ensure_ascii=False).replace('"', "'")
    out.append(head)
    out.append('    q: %s,' % js(q['q']))
    out.append('    parts: [')
    ps = []
    for p in q['parts']:
        lines = ['      {']
        if p['l']:
            lines.append("        l: '%s', pts: '%s', q: %s," % (p['l'], p['pts'], js(p['q'])))
        lines.append('        ans: %s,' % js(p['ans']))
        lines.append('        steps: [\n          ' + ',\n          '.join(stepstr(s) for s in p['steps']) + '\n        ]' + (',' if (p['tip'] or p['plot']) else ''))
        if p['tip']:
            lines.append('        tip: %s%s' % (js(p['tip']), ',' if p['plot'] else ''))
        if p['plot']:
            lines.append('        plot: %s' % json.dumps(p['plot'], ensure_ascii=False))
        lines.append('      }')
        ps.append('\n'.join(lines))
    out.append(',\n'.join(ps))
    out.append('    ]')
    out.append('  };')
    return '\n'.join(out)

def total_pts(q):
    n = 0
    import re
    def num(s):
        m = re.match(r'\s*(\d+)', s or '')
        return int(m.group(1)) if m else 0
    if q['pts']:
        return num(q['pts'])
    return sum(num(p['pts']) for p in q['parts'])

CONFIGS = {
    2: dict(seed=2002, t2='perp', t3='a', t4='lt', t8=1, t11=1),
    3: dict(seed=3003, t2='par', t3='b', t4=None, t8=2, t11=2),
    4: dict(seed=4004, t2='perp', t3='a', t4='gt', t8=2, t11=1),
    5: dict(seed=5005, t2='par', t3='b', t4=None, t8=1, t11=2),
}

import re
USED = set()

def texts_of(q):
    ts = [q['q']] + [p['q'] for p in q['parts'] if p['q']]
    return [t for t in ts if t and len(re.findall(r'\d', t)) >= 2]

def load_exam1(path):
    src = open(path, encoding='utf-8').read()
    for m in re.finditer(r"\bq: (?:r`(.*?)`|'(.*?)')", src, re.S):
        t = m.group(1) or (m.group(2) or '').replace('\\\\', '\\')
        if t and len(re.findall(r'\d', t)) >= 2:
            USED.add(t)

def uniq(fn):
    for _ in range(400):
        q = fn()
        ts = texts_of(q)
        if not any(t in USED for t in ts):
            USED.update(ts)
            return q
    raise RuntimeError('fann ekki einstakt verkefni')

def default_cfg(num):
    return dict(seed=num * 1001, t2='perp' if num % 2 == 0 else 'par', t3='a' if num % 2 == 0 else 'b',
                t4=['lt', 'gt', 'le'][num % 3] if num % 2 == 0 else None, t8=1 + num % 2, t11=1 + (num // 2) % 2)

def build_exam(num):
    cfg = CONFIGS.get(num) or default_cfg(num)
    rng = random.Random(cfg['seed'])
    qs = []
    qs.append(uniq(lambda: t1(rng)))
    qs.append(uniq(lambda: t2(rng, cfg['t2'])))
    qs.append(uniq(lambda: t3a(rng) if cfg['t3'] == 'a' else t3b(rng)))
    qs.append(uniq(lambda: t4(rng, cfg['t4'])))
    qs.append(uniq(lambda: t5(rng)))
    qs.append(uniq(lambda: t6(rng)))
    qs.append(uniq(lambda: t7(rng)))
    qs.append(uniq(lambda: t8(rng, cfg['t8'])))
    qs.append(uniq(lambda: t9(rng)))
    qs.append(uniq(lambda: t10(rng)))
    qs.append(uniq(lambda: t11(rng, cfg['t11'])))
    qs.append(uniq(lambda: t12(rng)))
    qs.append(uniq(lambda: t13(rng)))
    qs.append(uniq(lambda: t14(rng)))
    for i, q in enumerate(qs, 1):
        q['n'] = i
    total = sum(total_pts(q) for q in qs)
    assert total == 100, (num, total, [total_pts(q) for q in qs])
    return qs

def write_exam(num, path):
    qs = build_exam(num)
    body = ['(function () {',
            '  /* Æfingapróf %d í stíl lokaprófanna STÆR2fj05 í FG. Búið til með forskrift (tölur og svör reiknuð), ekki raunverulegt lokapróf.' % num,
            '     Engin sönnunarverkefni og engin hornafræði (sin, cos, tan). */', '']
    for q in qs:
        body.append(render_question(q))
        body.append('')
    rules = ('Prófið er 100 stig. Athugaðu hvort allar síður eru í prófinu þínu. Ekki fæst fullt fyrir rétt svar ef útreikninga eða rökstuðning vantar þar sem það á við. '
             'Skilaðu svari með einum aukastaf þar sem það á við. Leyfileg hjálpargögn eru vasareiknir og formúlublað FG. Gangi þér vel!')
    note = (f'Þetta er æfingapróf {num}' + (' af 5' if num <= 5 else '') + ', samið í stíl lokaprófanna STÆR2fj05 í Fjölbrautaskólanum í Garðabæ (ekki raunverulegt lokapróf). '
            'Það inniheldur engin sönnunarverkefni og engin hornafræðiverkefni (sin, cos, tan).')
    body.append('  EXAMS.push({')
    body.append("    id: 'aefing-%d'," % num)
    body.append("    title: 'Æfingapróf %d'," % num)
    body.append("    group: 'annad',")
    body.append("    school: 'Æfingapróf í stíl lokaprófa FG',")
    body.append("    kind: 'Æfingapróf',")
    body.append("    teacher: '',")
    body.append("    rules: '%s'," % rules)
    body.append("    printHeader: ['Fjölbrautaskólinn í Garðabæ', 'Æfingapróf %d', 'STÆR2fj05']," % num)
    body.append("    note: '%s'," % note)
    body.append('    questions: [' + ', '.join('q%d' % i for i in range(1, 15)) + ']')
    body.append('  });')
    body.append('})();')
    with open(path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(body) + '\n')
    return qs

if __name__ == '__main__':
    import glob, os
    if len(sys.argv) < 3:
        print(__doc__)
        sys.exit(1)
    outdir, exam1 = sys.argv[1], sys.argv[2]
    nums = [int(a) for a in sys.argv[3:]] or [2, 3, 4, 5]
    load_exam1(exam1)
    for f in glob.glob(os.path.join(outdir, '2026-aefing-*.js')):
        n = int(re.search(r'-(\d+)\.js$', f).group(1))
        if n not in nums:
            load_exam1(f)
    for n in nums:
        qs = write_exam(n, '%s/2026-aefing-%d.js' % (outdir, n))
        print('próf', n, 'ok', [total_pts(q) for q in qs])
