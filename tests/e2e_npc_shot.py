# NPC潜伏戦:1台モード(ボット練習)で起動して画面を撮る。python3 tests/e2e_npc_shot.py [幅] [高さ] [出力フォルダ]
import sys, json
from playwright.sync_api import sync_playwright
W = int(sys.argv[1]) if len(sys.argv) > 1 else 390; H = int(sys.argv[2]) if len(sys.argv) > 2 else 780
OUT = sys.argv[3] if len(sys.argv) > 3 else '/tmp/npc'
import os; os.makedirs(OUT, exist_ok=True)
R = {'errors': [], 'console': []}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    ctx = b.new_context(viewport={'width': W, 'height': H}, has_touch=True, is_mobile=W < 700, device_scale_factor=2)
    pg = ctx.new_page()
    pg.on('pageerror', lambda e: R['errors'].append(str(e)))
    pg.on('console', lambda m: R['console'].append(m.text) if m.type in ('error', 'warning') else None)
    pg.add_init_script("localStorage.setItem('nm-adult','true');localStorage.setItem('nm-name','\"たけと\"')")
    pg.goto('http://localhost:8765/'); pg.click('[data-l=solo]'); pg.wait_for_timeout(300)
    pg.screenshot(path=OUT + '/0_hub.png')
    pg.click('[data-a=game][data-v=npc]'); pg.wait_for_timeout(400); pg.screenshot(path=OUT + '/1_setup.png')
    pg.click('[data-a=npcStart]'); pg.wait_for_selector('.np-root', timeout=20000); pg.wait_for_timeout(1500)
    R['info0'] = pg.evaluate('window.__nomigeNP()'); pg.screenshot(path=OUT + '/2_count.png')
    pg.wait_for_timeout(5500); pg.screenshot(path=OUT + '/3_play.png'); R['info1'] = pg.evaluate('window.__nomigeNP()')
    print(json.dumps(R, ensure_ascii=False, default=str)[:2500])
    b.close()
