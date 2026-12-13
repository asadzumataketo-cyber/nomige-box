# 位置同期の負荷テスト(本物のSupabase中継を使う)
# python3 tests/e2e_rt_probe.py <ベースURL> <プロキシ> <人数N> <Hz> <秒> <状態の追加バイト>
import sys, json
from playwright.sync_api import sync_playwright
BASE, PROXY = sys.argv[1], sys.argv[2]
N, HZ, SECS, BYTES = [int(x) for x in sys.argv[3:7]]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--proxy-server=' + PROXY])
    pg = b.new_page(); pg.goto(BASE + 'tests/rt_probe.html')
    print(json.dumps(pg.evaluate('run(%d,%d,%d,%d)' % (N, HZ, SECS, BYTES)), ensure_ascii=False))
    b.close()
