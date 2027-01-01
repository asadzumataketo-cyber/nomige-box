# ストア版の仮の絵を作る:お酒の絵がないロゴとアイコンと起動画面、名前の帯を描きかえたゲームの絵。
# 名前(store/names.json)を変えたら、もう一度これを動かす。本番の絵が届いたら store/img と iOS のアイコンを差し替える。
# 使い方(mobile/ の中で): npm run www のあと python3 tools/make-art.py   要る物: playwright(python)と pillow
import base64, io, json, math, pathlib
from PIL import Image
from playwright.sync_api import sync_playwright
MOB = pathlib.Path(__file__).resolve().parent.parent; WEB = MOB.parent; OUT = MOB / 'store/img'; (OUT / 'games').mkdir(parents=True, exist_ok=True)
N = json.loads((MOB / 'store/names.json').read_text('utf8'))

def uri(p): return 'data:image/png;base64,' + base64.b64encode(p.read_bytes()).decode()
# 帯の真ん中:(左x, 右x, 上y, 下y, 中央の持ち上がり)。元の絵の座標
BAND = {'san': (47, 210, 208, 250, 9), 'ito': (47, 219, 219, 262, 9), 'ins': (38, 226, 247, 303, 9), 'wave': (34, 232, 272, 326, 9), 'kc': (40, 226, 209, 259, 5)}

def fit(t, w, hmax): return min(hmax, w / max(1, sum(.56 if ord(c) < 128 else 1 for c in t)))
def game(g):
    src = WEB / f'img/games/{g}.png'; w, h = Image.open(src).size; x0, x1, y0, y1, up = BAND[g]; cx = (x0 + x1) / 2; kc = g == 'kc'
    band = f'M{x0},{y0+up} Q{cx},{y0-up} {x1},{y0+up} L{x1-1},{y1} Q{cx},{y1-2*up} {x0+1},{y1} Z'; fs = fit(N[g], (x1 - x0) * .9, (y1 - y0) * .72); my = (y0 + y1) / 2 + fs * .36
    fill, edge = ('#9c1420', '#f0c868') if kc else ('#54100f', '#f2a545')
    # カップの中は、飲み物に見えないように青い光にする(3Dのカップと同じ色)
    pill = f'<ellipse cx="132" cy="94.5" rx="35" ry="5.6" fill="#3ab4ff"/><ellipse cx="132" cy="94" rx="22" ry="2.8" fill="#d6f3ff"/><rect x="98" y="194" width="68" height="17" rx="8.5" fill="#123a2c" stroke="#d9b25a"/><text x="132" y="206.5" font-size="11" fill="#fff3cf" text-anchor="middle" style="font-family:Zen Kaku Gothic New;font-weight:900">引いたら負け</text>' if kc else ''
    return w, h, 2, f'''<image href="{uri(src)}" width="{w}" height="{h}"/><path d="{band}" fill="{fill}" stroke="{edge}" stroke-width="2.4" stroke-linejoin="round"/>
      <path id="a" d="M{x0},{my+up*.5} Q{cx},{my-up*1.5} {x1},{my+up*.5}" fill="none"/><text font-size="{fs}" text-anchor="middle" fill="#ffe9b0" stroke="#2a0606" stroke-width="{fs*.16}" stroke-linejoin="round" paint-order="stroke"><textPath href="#a" startOffset="50%">{N[g]}</textPath></text>{pill}'''

def bulbs(n, rx, ry, cx, cy, r): return ''.join(f'<circle cx="{cx+rx*math.cos(a):.1f}" cy="{cy+ry*math.sin(a):.1f}" r="{r}" fill="url(#b)"/>' for a in (2 * math.pi * k / n for k in range(n)))
def card(x, y, rot, s, col): return f'<g transform="translate({x},{y}) rotate({rot})"><rect x="-88" y="-122" width="176" height="244" rx="20" fill="#fff6e0" stroke="#3a0b0b" stroke-width="7"/><text x="-56" y="-58" font-size="62" fill="{col}" text-anchor="middle">A</text><text y="52" font-size="140" fill="{col}" text-anchor="middle">{s}</text></g>'
def die(x, y, rot, pips): return f'<g transform="translate({x},{y}) rotate({rot})"><rect x="-74" y="-74" width="148" height="148" rx="30" fill="#fff6e0" stroke="#3a0b0b" stroke-width="7"/>' + ''.join(f'<circle cx="{a*40}" cy="{b*40}" r="{r}" fill="{c}"/>' for a, b, r, c in pips) + '</g>'
DEFS = '''<defs><radialGradient id="bg" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#a3241f"/><stop offset=".55" stop-color="#5d1013"/><stop offset="1" stop-color="#25060a"/></radialGradient>
  <radialGradient id="b"><stop offset="0" stop-color="#fffbe2"/><stop offset=".45" stop-color="#ffd873"/><stop offset="1" stop-color="#e08a2a"/></radialGradient>
  <linearGradient id="g" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a6"/><stop offset=".5" stop-color="#f0b94a"/><stop offset="1" stop-color="#b86f1e"/></linearGradient></defs>'''
def logo_body():
    t = N['app']; a, b = (t[:-3], 'BOX') if t.endswith('BOX') else (t, ''); K = '#1a0a0a'; R = '#c62828'
    f1 = fit(a, 620, 235); rays = ''.join(f'<path d="M512,470 L{512+900*math.cos(x-.05):.0f},{470+900*math.sin(x-.05):.0f} L{512+900*math.cos(x+.05):.0f},{470+900*math.sin(x+.05):.0f}Z" fill="#ffb347" opacity=".10"/>' for x in (2 * math.pi * k / 18 for k in range(18)))
    def tx(s, y, f): return f'<text x="512" y="{y}" font-size="{f}" text-anchor="middle" fill="url(#g)" stroke="#2a0606" stroke-width="{f*.15}" stroke-linejoin="round" paint-order="stroke">{s}</text>'
    title = tx(a, 505, f1) + tx(b, 715, 225) if b else tx(a, 600, f1)
    return f'''{rays}<ellipse cx="512" cy="530" rx="428" ry="350" fill="#3d090c" stroke="url(#g)" stroke-width="16"/><ellipse cx="512" cy="530" rx="360" ry="284" fill="#5a1012" stroke="#f0b94a" stroke-width="5"/>{bulbs(30, 394, 317, 512, 530, 17)}
      {card(232, 236, -20, "♠", K)}{card(372, 196, -4, "♥", R)}<path d="M540,236 L516,92 L606,160 L668,52 L730,160 L820,92 L796,236 Z" fill="url(#g)" stroke="#3a0b0b" stroke-width="9" stroke-linejoin="round"/><circle cx="668" cy="50" r="20" fill="url(#b)"/><circle cx="516" cy="90" r="16" fill="url(#b)"/><circle cx="820" cy="90" r="16" fill="url(#b)"/><circle cx="668" cy="190" r="17" fill="{R}"/>
      {title}{die(300, 838, -14, [(0, 0, 21, R)])}{die(724, 838, 12, [(x, y, 13, K) for x in (-1, 1) for y in (-1, 0, 1)])}
      <path d="M512,758 l26,56 61,7 -45,42 12,61 -54,-30 -54,30 12,-61 -45,-42 61,-7z" fill="url(#g)" stroke="#3a0b0b" stroke-width="8" stroke-linejoin="round"/>'''

with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome' if pathlib.Path('/usr/bin/google-chrome').exists() else None, args=['--no-sandbox']); tmp = MOB / 'www/_art.html'
    def shot(w, h, scale, body):
        tmp.write_text(f'<!DOCTYPE html><meta charset="utf-8"><link rel="stylesheet" href="fonts/fonts.css"><style>body{{margin:0}}svg{{display:block;font-family:"Yusei Magic","Zen Kaku Gothic New"}}</style><svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{DEFS}{body}</svg>', 'utf8')
        pg = b.new_page(viewport={'width': w, 'height': h}, device_scale_factor=scale); pg.goto(tmp.as_uri()); n = pg.evaluate("""async()=>(await document.fonts.load('40px "Yusei Magic"',document.querySelector('svg').textContent)).filter(f=>f.status==='loaded').length"""); assert n, '文字が読めない'; pg.wait_for_timeout(200)
        im = Image.open(io.BytesIO(pg.screenshot(omit_background=True))).convert('RGBA'); pg.close(); return im
    try:
        for g in BAND: shot(*game(g)).quantize(256, method=Image.Quantize.FASTOCTREE).save(OUT / f'games/{g}.png', optimize=True)
        L = shot(1024, 1024, 1, '<rect width="1024" height="1024" fill="url(#bg)"/>' + logo_body()).convert('RGB')
        L.resize((480, 480), Image.LANCZOS).save(OUT / 'logo.jpg', quality=88)
        for n, s in (('icon-192', 192), ('icon-512', 512), ('apple-touch-icon', 180)): L.resize((s, s), Image.LANCZOS).save(OUT / f'{n}.png', optimize=True)
        A = MOB / 'ios/App/App/Assets.xcassets'; L.save(A / 'AppIcon.appiconset/AppIcon-512@2x.png', optimize=True)
        S = Image.new('RGB', (2732, 2732), '#2B0A0E'); M = shot(1024, 1024, 1, logo_body()); M = M.resize((620, 620), Image.LANCZOS); S.paste(M, (1056, 1056), M)
        for n in ('splash-2732x2732', 'splash-2732x2732-1', 'splash-2732x2732-2'): S.save(A / f'Splash.imageset/{n}.png', optimize=True)
    finally: tmp.unlink(missing_ok=True); b.close()
