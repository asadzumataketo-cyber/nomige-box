# NPC潜伏戦の通信テスト(本物のSupabase中継):ホスト1+ゲストN台で1ラウンド。
# python3 tests/e2e_npc_net.py <ベースURL> <プロキシ> [ゲスト数] [ボット数]
import sys, json, time, random, string
from playwright.sync_api import sync_playwright
BASE, PROXY = sys.argv[1], sys.argv[2]; NG = int(sys.argv[3]) if len(sys.argv) > 3 else 2; NB = int(sys.argv[4]) if len(sys.argv) > 4 else 0
code = 'nmnpc-' + ''.join(random.choice(string.ascii_lowercase) for _ in range(8))
R = {'errors': {}, 'code': code}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--proxy-server=' + PROXY, '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    pages = []
    for i in range(NG + 1):
        ctx = b.new_context(viewport={'width': 390, 'height': 780}, has_touch=True); pg = ctx.new_page(); R['errors'][i] = []
        pg.on('pageerror', lambda e, i=i: R['errors'][i].append(str(e)))
        pg.add_init_script("localStorage.setItem('nm-adult','true');localStorage.setItem('nm-name','\"P%d\"')" % i)
        pages.append(pg)
    pages[0].goto(BASE + '?r=' + code, wait_until='commit'); pages[0].wait_for_selector('[data-a=game][data-v=npc]', timeout=60000)
    for pg in pages[1:]: pg.goto(BASE + '?r=' + code, wait_until='commit'); time.sleep(1.5)
    pages[0].wait_for_function('(n)=>{const m=document.querySelector("#app").innerText.match(/(\\d+)人/);return m&&+m[1]>=n}', arg=NG + 1, timeout=90000)
    R['joined'] = True
    pages[0].click('[data-a=game][data-v=npc]'); pages[0].wait_for_selector(f'[data-a=npcBots][data-v="{NB}"]'); pages[0].click(f'[data-a=npcBots][data-v="{NB}"]'); pages[0].click('[data-a=npcStart]')
    t0 = time.time()
    for k, pg in enumerate(pages):
        pg.wait_for_function('(()=>{const i=window.__nomigeNP&&window.__nomigeNP();return !!i&&i.snaps>3})()', timeout=60000)
    R['ready_s'] = round(time.time() - t0, 1)
    pages[0].wait_for_function('(()=>{const i=window.__nomigeNP&&window.__nomigeNP();return !!i&&i.T>0.5})()', timeout=30000)
    pos0 = [pg.evaluate('(()=>{const i=window.__nomigeNP();return {x:i.x,z:i.z,mode:i.mode,me:i.me}})()') for pg in pages]
    # ゲストは別々の向きにスティックを動かす
    for k, pg in enumerate(pages[1:], 1):
        pg.mouse.move(80, 560); pg.mouse.down(); pg.mouse.move(80 + (45 if k % 2 else -45), 560 + (-30 if k % 2 else 30), steps=3)
    time.sleep(3.0)
    pos1 = [pg.evaluate('(()=>{const i=window.__nomigeNP();return {x:i.x,z:i.z,snaps:i.snaps,ins:i.ins,fps:i.fps}})()') for pg in pages]
    for pg in pages[1:]: pg.mouse.up()
    R['moved'] = [round(((a['x'] - b_['x']) ** 2 + (a['z'] - b_['z']) ** 2) ** .5, 2) for a, b_ in zip(pos1, pos0)]
    R['stats'] = pos1
    pages[1].screenshot(path='/tmp/npc_guest.png')
    pages[1].click('.np-emo')
    # 終わりまで待つ。全員に結果画面が届くか
    for pg in pages: pg.wait_for_selector('.card.body', timeout=120000)
    R['result_all'] = [pg.locator('.card.body').inner_text().replace('\n', ' ')[:140] for pg in pages]
    # ホストの端末で何本の位置メッセージを受けたか(ゲスト側)
    R['final_snaps'] = [pg.evaluate('(()=>{const i=window.__nomigeNP&&window.__nomigeNP();return i?i.snaps:null})()') for pg in pages]
    print(json.dumps(R, ensure_ascii=False, default=str)); b.close()
