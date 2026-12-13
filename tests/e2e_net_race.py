# 同じ合言葉を同時に開いた時に、部屋が2つに分かれず1つにまとまるか(3台・5回)
# python3 tests/e2e_net_race.py [base_url] [proxy] [回数]
import sys, json, time, random, string, threading
from playwright.sync_api import sync_playwright
BASE = sys.argv[1]; PROXY = sys.argv[2] if len(sys.argv) > 2 else None; N = int(sys.argv[3]) if len(sys.argv) > 3 else 5
res = []
with sync_playwright() as p:
    bs = [p.chromium.launch(executable_path='/usr/bin/google-chrome', args=(['--proxy-server=' + PROXY] if PROXY else [])) for _ in range(3)]
    for k in range(N):
        code = 'nmrace-' + ''.join(random.choice(string.ascii_lowercase) for _ in range(8))
        pages = []
        for i, b in enumerate(bs):
            ctx = b.new_context(); pg = ctx.new_page()
            pg.add_init_script("localStorage.setItem('nm-adult','true');localStorage.setItem('nm-name','\"P%d\"')" % i)
            pages.append((ctx, pg))
        for ctx, pg in pages: pg.goto(BASE + '?r=' + code, wait_until='commit')
        time.sleep(25)
        counts = [pg.evaluate("(()=>{const m=document.querySelector('#app').innerText.match(/(\\d+)人/);return m?+m[1]:0})()") for _, pg in pages]
        hosts = [pg.evaluate("!!document.querySelector('[data-a=game]')") for _, pg in pages]
        res.append({'人数表示': counts, 'ホスト数': sum(hosts), '1部屋': sum(hosts) == 1 and all(c == 3 for c in counts)})
        for ctx, _ in pages: ctx.close()
    for b in bs: b.close()
print(json.dumps({'ok': sum(r['1部屋'] for r in res), 'N': N, 'runs': res}, ensure_ascii=False))
