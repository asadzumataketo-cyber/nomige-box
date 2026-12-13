# NPC潜伏戦:1台モードで実際に操作する(スティック・つかまえる・乾杯)。イベントと結果画面まで撮る。
# python3 tests/e2e_npc_play.py [幅] [高さ] [出力フォルダ]
import sys, json, os, time
from playwright.sync_api import sync_playwright
W = int(sys.argv[1]) if len(sys.argv) > 1 else 390; H = int(sys.argv[2]) if len(sys.argv) > 2 else 780
OUT = sys.argv[3] if len(sys.argv) > 3 else '/tmp/npcp'; os.makedirs(OUT, exist_ok=True)
R = {'errors': []}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    pg = b.new_context(viewport={'width': W, 'height': H}, has_touch=True, device_scale_factor=2).new_page()
    pg.on('pageerror', lambda e: R['errors'].append(str(e)))
    pg.add_init_script("localStorage.setItem('nm-adult','true');localStorage.setItem('nm-name','\"たけと\"')")
    pg.goto('http://localhost:8765/'); pg.click('[data-l=solo]'); pg.click('[data-a=game][data-v=npc]'); pg.wait_for_timeout(300)
    pg.click('[data-a=npcStart]'); pg.wait_for_selector('.np-root'); pg.wait_for_function('window.__nomigeNP&&window.__nomigeNP().T>0.5', timeout=30000)
    i0 = pg.evaluate('window.__nomigeNP()'); R['start'] = {k: i0[k] for k in ('x', 'z', 'T', 'is3d')}
    # スティックを右上へ2秒
    zx, zy = 90, H - 220
    pg.mouse.move(zx, zy); pg.mouse.down(); pg.mouse.move(zx + 40, zy - 40, steps=4); pg.wait_for_timeout(2200)
    pg.screenshot(path=OUT + '/a_move.png'); i1 = pg.evaluate('window.__nomigeNP()'); pg.mouse.up()
    R['moved'] = {'dx': round(i1['x'] - i0['x'], 2), 'dz': round(i1['z'] - i0['z'], 2)}
    # つかまえる(空振りか誤爆)
    pg.click('.np-hit'); pg.wait_for_timeout(300); pg.click('.np-emo'); pg.wait_for_timeout(500)
    R['flags_after_emo'] = pg.evaluate('window.__nomigeNP().f')
    # イベントまで待って撮る(乾杯・停電)
    evs = pg.evaluate('window.__nomigeNP().events'); R['events'] = evs
    for e in evs:
        pg.wait_for_function('(k)=>{const i=window.__nomigeNP();return i&&i.T>=k}', arg=e['t'] + .8, timeout=70000, polling=200)
        pg.screenshot(path=OUT + f"/ev_{e['k']}.png")
    pg.wait_for_function('window.__nomigeNP().over||!document.querySelector(".np-root")', timeout=90000, polling=300)
    pg.wait_for_timeout(500); pg.screenshot(path=OUT + '/z_end.png')
    pg.wait_for_selector('.stamp, .card.body', timeout=15000); pg.wait_for_timeout(2500); pg.screenshot(path=OUT + '/z_result.png')
    R['result'] = pg.locator('.card.body').inner_text()[:300] if pg.locator('.card.body').count() else None
    print(json.dumps(R, ensure_ascii=False, default=str))
    b.close()
