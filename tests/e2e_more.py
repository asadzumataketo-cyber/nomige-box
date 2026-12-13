# フォールバック・他ゲーム回帰・途中切替のブラウザテスト。python3 tests/e2e_more.py [base_url] [出力フォルダ]
import sys, json
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8765/'
OUT = sys.argv[2] if len(sys.argv) > 2 else '/tmp'
DIE = '⚀⚁⚂⚃⚄⚅'
R = {}
GL = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
def page(b, init='', w=390):
    ctx = b.new_context(viewport={'width': w, 'height': 844}, device_scale_factor=1)
    pg = ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.add_init_script("localStorage.setItem('nm-adult','true');localStorage.setItem('nm-name','\"たけと\"');" + init)
    pg.goto(BASE); pg.click('[data-l=solo]'); pg.fill('input[data-f=lname]', 'ゆうき'); pg.click('[data-a=addLocal][data-v="1"]')
    return pg, errs
def play_chin_css(pg):
    # CSS版で最後まで遊べるか(両者が確定→結果画面)
    pg.click('[data-a=game][data-v=chin]')
    for name in ['たけと', 'ゆうき']:
        btn = pg.locator('.seats button', has_text=name)
        if 'on' not in (btn.first.get_attribute('class') or ''):
            btn.first.click(); pg.click('[data-a=seatOk]')
        for _ in range(3):
            if not pg.locator('[data-a=cRoll]').count(): break
            pg.click('[data-a=cRoll]'); pg.wait_for_function("!document.querySelector('.chin-die.tumbling')", timeout=8000); pg.wait_for_timeout(200)
    pg.wait_for_selector('[data-a=again]', timeout=8000)
    return True
with sync_playwright() as p:
    # 1) 演出オフ → CSS版
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=GL)
    pg, errs = page(b, "localStorage.setItem('nm-motion','\"off\"');")
    ok = play_chin_css(pg); R['motion_off'] = {'完走': ok, '3D読込': pg.evaluate("!!(window.__nomigeC3&&window.__nomigeC3())"), 'canvas': pg.evaluate("document.querySelectorAll('canvas.c3-canvas').length"), 'errors': errs}
    b.close()
    # 2) WebGLが使えない端末 → CSS版
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--disable-3d-apis', '--disable-webgl'])
    pg, errs = page(b)
    ok = play_chin_css(pg); R['no_webgl'] = {'完走': ok, '3D有効': pg.evaluate("!!document.querySelector('.c3-on')"), 'errors': errs}
    b.close()
    # 3) 3Dファイルが取れない(オフライン未キャッシュ等) → CSS版
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=GL)
    ctx = b.new_context(viewport={'width': 390, 'height': 844}); ctx.route('**/chin3d/**', lambda r: r.abort())
    pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.add_init_script("localStorage.setItem('nm-adult','true');localStorage.setItem('nm-name','\"たけと\"')")
    pg.goto(BASE); pg.click('[data-l=solo]'); pg.fill('input[data-f=lname]', 'ゆうき'); pg.click('[data-a=addLocal][data-v="1"]')
    ok = play_chin_css(pg); R['asset_fail'] = {'完走': ok, '3D有効': pg.evaluate("!!document.querySelector('.c3-on')"), 'errors': errs}
    b.close()
    # 4) 投球中に席を切り替える(画面が丸ごと差し替わる)→ 再生し直さず、両者の表示が確定と一致
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=GL)
    pg, errs = page(b)
    pg.fill('input[data-f=lname]', 'さくら'); pg.click('[data-a=addLocal][data-v="1"]')  # 3人目(2人とも確定してゲームが終わらないように)
    pg.click('[data-a=game][data-v=chin]'); pg.wait_for_function('window.__nomigeC3 && window.__nomigeC3()', timeout=30000)
    pg.click('[data-a=cRoll]'); pg.wait_for_timeout(250)
    pg.locator('.seats button', has_text='ゆうき').first.click(); pg.click('[data-a=seatOk]')
    pg.click('[data-a=cRoll]'); pg.wait_for_timeout(300)
    pg.locator('.seats button', has_text='たけと').first.click(); pg.click('[data-a=seatOk]')
    pg.wait_for_timeout(4500)
    i1 = pg.evaluate('window.__nomigeC3()'); h1 = pg.locator('.chin-history p strong').all_inner_texts()
    pg.locator('.seats button', has_text='ゆうき').first.click(); pg.click('[data-a=seatOk]'); pg.wait_for_timeout(1500)
    i2 = pg.evaluate('window.__nomigeC3()'); h2 = pg.locator('.chin-history p strong').all_inner_texts()
    tod = lambda h: [DIE.index(c) + 1 for c in h[-1].split()]
    R['seat_switch'] = {'たけと': [tod(h1), i1['top']], 'ゆうき': [tod(h2), i2['top']], '一致': tod(h1) == i1['top'] and tod(h2) == i2['top'], 'canvas数': pg.evaluate("document.querySelectorAll('canvas.c3-canvas').length"), 'errors': errs}
    pg.screenshot(path=f'{OUT}/05_seat_switch.png')
    # 5) 中断→メニュー → 3Dを解放
    pg.click('[data-a=menu]'); pg.click('[data-l=cyes]'); pg.wait_for_timeout(10800)
    R['release'] = {'canvas数': pg.evaluate("document.querySelectorAll('canvas.c3-canvas').length"), 'controller': pg.evaluate("!!(window.__nomigeC3&&window.__nomigeC3())")}
    # 6) 他のゲームが始まる・描画できる(回帰)
    games = {}
    for gid in ['san', 'ito', 'wave', 'hl', 'mem', 'rr']:
        pg.click(f'[data-a=game][data-v={gid}]'); pg.wait_for_timeout(500)
        games[gid] = pg.evaluate("document.querySelector('#app').innerText.length>50")
        pg.click('[data-a=menu]'); 
        if pg.locator('[data-l=cyes]').count(): pg.click('[data-l=cyes]')
        pg.wait_for_timeout(300)
    R['other_games'] = games; R['other_games_errors'] = errs
    b.close()
print(json.dumps(R, ensure_ascii=False, indent=1))
