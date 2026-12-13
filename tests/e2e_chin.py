# チンチロ3Dのブラウザ自動テスト(1台モード・2人)。python3 tests/e2e_chin.py [base_url] [出力フォルダ]
import sys, json, time, re
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8765/'
OUT = sys.argv[2] if len(sys.argv) > 2 else '/tmp'
ROUNDS = int(sys.argv[3]) if len(sys.argv) > 3 else 3
DIE = '⚀⚁⚂⚃⚄⚅'
res = {'rolls': [], 'errors': []}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'])
    ctx = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, has_touch=True)
    pg = ctx.new_page()
    pg.on('console', lambda m: m.type in ('error', 'warning') and res['errors'].append(m.text))
    pg.on('pageerror', lambda e: res['errors'].append('PAGEERROR ' + str(e)))
    pg.add_init_script("localStorage.setItem('nm-adult','true');localStorage.setItem('nm-name','\"たけと\"')")
    pg.goto(BASE); pg.wait_for_selector('[data-l=solo]')
    pg.click('[data-l=solo]')
    pg.fill('input[data-f=lname]', 'ゆうき'); pg.click('[data-a=addLocal][data-v="1"]')
    pg.click('[data-a=game][data-v=chin]')
    pg.wait_for_selector('.chin-stage')
    pg.wait_for_function('window.__nomigeC3 && window.__nomigeC3()', timeout=30000)
    pg.wait_for_timeout(800)
    pg.screenshot(path=f'{OUT}/01_idle.png')
    res['c3_on'] = pg.evaluate("!!document.querySelector('.chin-bowl.c3-on canvas')")
    for rnd in range(ROUNDS):
        for seat in range(2):
            # 席(1台モードで遊ぶ人)を切り替え
            names = ['たけと', 'ゆうき']
            btn = pg.locator(f'.seats button', has_text=names[seat])
            if btn.count() and 'on' not in (btn.first.get_attribute('class') or ''):
                btn.first.click(); pg.wait_for_timeout(150)
                if pg.locator('[data-a=seatOk]').count(): pg.click('[data-a=seatOk]')
            while pg.locator('[data-a=cRoll]').count():
                t0 = time.time()
                if seat == 0:
                    # フリックで投げる
                    bb = pg.locator('.chin-bowl').bounding_box()
                    x, y = bb['x'] + bb['width'] / 2, bb['y'] + bb['height'] * 0.8
                    pg.mouse.move(x, y); pg.mouse.down(); pg.mouse.move(x + 40, y - 80, steps=2); pg.mouse.move(x + 70, y - 180, steps=2); pg.mouse.up()
                else:
                    pg.click('[data-a=cRoll]')
                if rnd == 0 and seat == 0:
                    for i, ms in enumerate([250, 550, 900]):
                        pg.wait_for_timeout(ms - (0 if i == 0 else [250, 550, 900][i - 1]))
                        pg.screenshot(path=f'{OUT}/02_roll_{i}.png')
                # 止まって役が出るまで待つ
                pg.wait_for_function("!document.querySelector('.chin-stage.c3-wait') && !document.querySelector('.c3-mount[data-c3st=roll]') && window.__nomigeC3() && !window.__nomigeC3().playing", timeout=15000)
                pg.wait_for_timeout(250)
                info = pg.evaluate('window.__nomigeC3()')
                hist = pg.locator('.chin-history p strong').all_inner_texts()
                lastd = [DIE.index(c) + 1 for c in hist[-1].split()] if hist else None
                role = pg.locator('.chin-role').inner_text()
                res['rolls'].append({'seat': seat, 'host_dice': lastd, 'shown_top': info['top'], 'sim_dice': info['cur']['dice'], 'T': info['cur']['T'], 'attempt': info['cur']['attempt'], 'events': info['cur']['events'], 'fps': info['fps'], 'hits': info['hits'], 'dpr': info['dpr'], 'role': role, 'wall_s': round(time.time() - t0, 2), 'match': lastd == info['top']})
                if rnd == 0 and seat == 0 and len([r for r in res['rolls'] if r['seat'] == 0]) == 1:
                    pg.screenshot(path=f'{OUT}/03_rest.png')
        # 結果画面へ
        pg.wait_for_selector('[data-a=again],[data-a=next]', timeout=15000)
        if rnd == 0: pg.screenshot(path=f'{OUT}/04_result.png', full_page=True)
        if rnd < ROUNDS - 1:
            pg.click('[data-a=again]'); pg.wait_for_selector('.chin-stage')
            pg.wait_for_timeout(300)
    pg.click('[data-a=menu]') if pg.locator('[data-a=menu]').count() else None
    pg.wait_for_timeout(10800)
    res['canvas_count'] = pg.evaluate("document.querySelectorAll('canvas.c3-canvas').length")
    b.close()
print(json.dumps(res, ensure_ascii=False, indent=1))
