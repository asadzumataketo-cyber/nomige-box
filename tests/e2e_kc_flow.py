# KING'S CUP:人数とモードを指定して最後(4枚目のキング)まで自動で進める。python3 tests/e2e_kc_flow.py 人数 モード(house/classic/chaos/custom)
# KING'S CUP の進行テスト(1台モード・2D)。52枚を最後まで引く
import sys, json, re
from playwright.sync_api import sync_playwright
N=int(sys.argv[1]) if len(sys.argv)>1 else 3
MODE=sys.argv[2] if len(sys.argv)>2 else 'classic'
names=['たけと','ゆうき','さくら','けん','まい','りく','ひな','そら','ゆい','はる'][:N]
R={'errors':[],'effects':{},'draws':0}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    pg=b.new_context(viewport={'width':360,'height':740}).new_page()
    pg.on('pageerror',lambda e:R['errors'].append(str(e)))
    pg.add_init_script("localStorage.setItem('nm-adult','true');localStorage.setItem('nm-name','\"たけと\"');localStorage.setItem('nm-motion','\"off\"')")
    pg.goto('http://localhost:8765/');pg.click('[data-l=solo]')
    for n in names[1:]:
        pg.fill('input[data-f=lname]',n);pg.click('[data-a=addLocal][data-v="1"]')
    pg.click('[data-a=game][data-v=kc]');pg.wait_for_timeout(300)
    pg.click(f'[data-a=kcMode][data-v={MODE}]');pg.wait_for_timeout(100)
    pg.click('[data-a=kcStart]');pg.wait_for_timeout(300)
    def clk(sel):
        l=pg.locator(sel)
        if l.count(): l.first.click(); pg.wait_for_timeout(60); return True
        return False
    guard=0
    while guard<900:
        guard+=1
        if pg.locator('.kc-res').count() or pg.locator('[data-a=again]').count(): break
        if pg.locator('[data-a=kcDo][data-v=fdone]').count(): clk('[data-a=kcDo][data-v=fdone]'); continue
        if pg.locator('.kc-fx').count():
            k=re.search(r'kc-k-(\w+)',pg.locator('.kc-fx').first.get_attribute('class')).group(1); R['effects'][k]=R['effects'].get(k,0)+1
            for sel in ['[data-a=kcDo][data-v=mdone]','[data-a=kcDo][data-v=go]','[data-a=kcDo][data-v=start]','[data-a=kcDo][data-v^="fail|"]','[data-a=kcDo][data-v=fail]','[data-a=kcDo][data-v^="last|"]','[data-a=kcDo][data-v^="target|"]','[data-a=kcDo][data-v=win0]','[data-a=kcDo][data-v="rule|0"]','[data-a=kcDo][data-v^="game|"]','[data-a=kcNext]:not([data-v=skip])']:
                if clk(sel): break
            else:
                R.setdefault('stuck',[]).append(k); clk('[data-a=kcNext][data-v=skip]'); clk('[data-l=cyes]')
            continue
        if clk('.kc-ring2d button:not([disabled])'): R['draws']+=1; continue
        if clk('[data-a=kcPower]'): continue
        break
    R['guard']=guard
    R['title']=pg.locator('h2').first.inner_text() if pg.locator('h2').count() else ''
    R['res']=pg.locator('.kc-res').inner_text()[:300] if pg.locator('.kc-res').count() else ''
    pg.screenshot(path='/tmp/kc_end.png',full_page=True)
    b.close()
print(json.dumps(R,ensure_ascii=False,indent=1))
