# GitHub Pages と同じ「/nomige-box/」配下で、SWのキャッシュ→オフラインでも3Dチンチロが動くか
# python3 tests/e2e_offline.py http://localhost:8767/nomige-box/
import sys, json
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8767/nomige-box/'
R = {}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    ctx = b.new_context(viewport={'width': 390, 'height': 844}); pg = ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.add_init_script("localStorage.setItem('nm-adult','true');localStorage.setItem('nm-name','\"たけと\"')")
    pg.goto(BASE)
    pg.evaluate("navigator.serviceWorker.register('sw.js')")
    pg.wait_for_function("navigator.serviceWorker.ready.then(()=>true)", timeout=30000)
    pg.wait_for_timeout(4000)
    R['cache'] = pg.evaluate("caches.keys().then(async ks=>{const c=await caches.open(ks[0]);const k=(await c.keys()).map(r=>new URL(r.url).pathname);return {name:ks[0],chin3d:k.filter(x=>x.includes('chin3d'))}})")
    ctx.set_offline(True)
    pg.reload(); pg.wait_for_selector('[data-l=solo]', timeout=15000)
    pg.click('[data-l=solo]'); pg.fill('input[data-f=lname]', 'ゆうき'); pg.click('[data-a=addLocal][data-v="1"]')
    pg.click('[data-a=game][data-v=chin]')
    try:
        pg.wait_for_function('window.__nomigeC3 && window.__nomigeC3()', timeout=30000); R['offline_3d'] = True
        pg.click('[data-a=cRoll]'); pg.wait_for_timeout(3500)
        DIE = '⚀⚁⚂⚃⚄⚅'; h = pg.locator('.chin-history p strong').all_inner_texts()
        R['offline_match'] = [DIE.index(c) + 1 for c in h[-1].split()] == pg.evaluate('window.__nomigeC3()')['top']
    except Exception as e:
        R['offline_3d'] = False; R['why'] = str(e)[:200]
    R['errors'] = errs
    b.close()
print(json.dumps(R, ensure_ascii=False, indent=1))
