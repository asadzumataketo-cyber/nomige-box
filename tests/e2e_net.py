# 本物の通信サーバー(Supabase Realtime)を使った2台の接続テスト。
# python3 tests/e2e_net.py [base_url] [proxy]
# 1) ホストとゲストがつながる 2) ゲストの操作がホストに届く
# 3) ホストの回線が10秒切れて戻る → ゲストが自動で戻り、操作が届く
# 4) ゲストの回線が10秒切れて戻る → 自動で戻り、操作が届く
import sys, json, time, random, string
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8765/'
PROXY = sys.argv[2] if len(sys.argv) > 2 else None
OUT = int(sys.argv[3]) if len(sys.argv) > 3 else 25  # 回線が切れている秒数
GBASE = sys.argv[4] if len(sys.argv) > 4 else BASE  # ゲストだけ別の版で開く(版が混ざった時の確認)
CODE = 'nmtest-' + ''.join(random.choice(string.ascii_lowercase) for _ in range(8))
R = {'code': CODE}
# 回線断の再現:ページ内の WebSocket を覚えておき、まとめて切る(どの版のアプリにも効く)
WSHOOK = "(()=>{const W=window.WebSocket;window.__ws=[];window.WebSocket=function(u,p){const w=p?new W(u,p):new W(u);window.__ws.push(w);return w};window.WebSocket.prototype=W.prototype;Object.assign(window.WebSocket,{CONNECTING:0,OPEN:1,CLOSING:2,CLOSED:3})})();"
KILL = "(window.__ws||[]).forEach(w=>{try{w.close(4000,\"test\")}catch(e){}})"
def mk(p, name):
    args = ['--proxy-server=' + PROXY] if PROXY else []
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=args)
    ctx = b.new_context(viewport={'width': 390, 'height': 844}); pg = ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.add_init_script("localStorage.setItem('nm-adult','true');localStorage.setItem('nm-name','\"%s\"');" % name + WSHOOK)
    return b, ctx, pg, errs
def wait_text(pg, txt, ms):
    try: pg.wait_for_function("t=>document.querySelector('#app').innerText.includes(t)", arg=txt, timeout=ms); return True
    except Exception: return False
def banner(pg): return pg.evaluate("(document.querySelector('#net')||{}).textContent||''")
def recover(pg, sel, ms):
    t0 = time.time()
    try: pg.wait_for_selector(sel, timeout=ms); return round(time.time() - t0, 1)
    except Exception: return None
with sync_playwright() as p:
    hb, hctx, host, herr = mk(p, 'ホスト')
    gb, gctx, guest, gerr = mk(p, 'ゲスト')
    host.goto(BASE + '?r=' + CODE);
    if host.locator('[data-l=enter]').count(): host.fill('#pwIn', CODE); host.click('[data-l=enter]')
    R['host_ready'] = wait_text(host, 'この合言葉で入ってもらう', 40000)
    host.wait_for_function("!(document.querySelector('#net')||{}).textContent", timeout=40000)
    time.sleep(1)
    t0 = time.time()
    guest.goto(GBASE + '?r=' + CODE)
    if guest.locator('[data-l=enter]').count(): guest.fill('#pwIn', CODE); guest.click('[data-l=enter]')
    R['join'] = wait_text(host, 'ゲスト', 40000) and wait_text(guest, 'ホスト', 40000)
    R['join_s'] = round(time.time() - t0, 1)
    # ハイ&ローを始めて、ゲストが「ハイ」を選ぶ
    host.click('[data-a=game][data-v=hl]')
    R['guest_sees_game'] = recover(guest, '[data-a=hlCh][data-v=h]', 15000) is not None
    guest.click('[data-a=hlCh][data-v=h]')
    R['act_delivered'] = wait_text(guest, 'みんなを待っています', 10000)
    guest.click('[data-a=undo]'); guest.wait_for_selector('[data-a=hlCh][data-v=l]', timeout=15000); time.sleep(1)
    # ホストの回線断
    hctx.set_offline(True); host.evaluate(KILL); time.sleep(OUT); R['guest_banner_during_host_down'] = banner(guest); R['host_banner_during_host_down'] = banner(host)
    hctx.set_offline(False); t0 = time.time()
    ok = recover(guest, '[data-a=hlCh][data-v=l]:not([disabled])', 60000)
    if ok is not None:
        guest.click('[data-a=hlCh][data-v=l]')
        R['host_blip_recovered_s'] = round(time.time() - t0, 1) if wait_text(host, 'ゲスト選択済み', 1) or wait_text(guest, 'みんなを待っています', 30000) else None
    else: R['host_blip_recovered_s'] = None
    R['host_blip_banner_after'] = banner(guest)
    if guest.locator('[data-a=undo]').count(): guest.click('[data-a=undo]'); guest.wait_for_selector('[data-a=hlCh][data-v=h]', timeout=15000); time.sleep(1)
    # ゲストの回線断
    gctx.set_offline(True); guest.evaluate(KILL); time.sleep(OUT); gctx.set_offline(False); t0 = time.time()
    try:
        guest.wait_for_function("!(document.querySelector('#net')||{}).textContent", timeout=60000)
        guest.wait_for_selector('[data-a=hlCh][data-v=h]:not([disabled])', timeout=5000)
        guest.click('[data-a=hlCh][data-v=h]')
        R['guest_blip_recovered_s'] = round(time.time() - t0, 1) if wait_text(guest, 'みんなを待っています', 30000) else None
    except Exception as e: R['guest_blip_recovered_s'] = None
    # 5) 回線が切れている間に押した操作は、戻ったら自動で届く(押し直し不要)
    try:
        if guest.locator('[data-a=undo]').count(): guest.click('[data-a=undo]'); guest.wait_for_selector('[data-a=hlCh][data-v=l]', timeout=15000); time.sleep(1)
        gctx.set_offline(True); guest.evaluate(KILL); time.sleep(2)
        guest.click('[data-a=hlCh][data-v=l]'); R['toast_offline'] = guest.evaluate("(document.querySelector('#toast')||{}).textContent||''")
        time.sleep(4); gctx.set_offline(False); t0 = time.time()
        R['queued_act_delivered_s'] = round(time.time() - t0, 1) if wait_text(guest, 'みんなを待っています', 30000) else None
    except Exception as e: R['queued_act_delivered_s'] = None; R['queued_err'] = str(e)[:120]
    R['errors'] = herr + gerr
    hb.close(); gb.close()
print(json.dumps(R, ensure_ascii=False, indent=1))
