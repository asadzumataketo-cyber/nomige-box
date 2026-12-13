# KING'S CUP いつものルール:5の左右・10の3枚引き・ジョーカー2枚目・8の相棒は1組・4の男子・4枚目のキングでショット
import json
from playwright.sync_api import sync_playwright
R={}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    pg=b.new_context(viewport={'width':360,'height':740}).new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.add_init_script("localStorage.setItem('nm-adult','true');localStorage.setItem('nm-name','\"A\"');localStorage.setItem('nm-motion','\"off\"')")
    pg.goto('http://localhost:8765/');pg.click('[data-l=solo]')
    for n in ['B','C','D']:
        pg.fill('input[data-f=lname]',n);pg.click('[data-a=addLocal][data-v="1"]')
    pg.click('[data-a=game][data-v=kc]');pg.wait_for_timeout(300)
    R['default_mode_house']=pg.locator('[data-a=kcMode][data-v=house].on').count()==1
    pg.click('[data-a=kcStart]');pg.wait_for_timeout(300)
    cur=lambda: pg.locator('.kc-hud div').first.locator('b').inner_text()
    def draw(id):
        pg.click(f'.kc-ring2d button[data-v="{id}"]');pg.wait_for_timeout(150)
    def txt(): return pg.locator('.kc-fx').inner_text() if pg.locator('.kc-fx').count() else ''
    def finish_fx():
        for _ in range(10):
            for sel in ['[data-a=kcDo][data-v=mdone]','[data-a=kcDo][data-v^="target|"]','[data-a=kcNext]:not([data-v=skip])']:
                l=pg.locator(sel)
                if l.count(): l.first.click();pg.wait_for_timeout(120);break
            if not pg.locator('.kc-fx').count(): return
    R['total']=pg.locator('.kc-hud div').nth(1).inner_text().replace('\n',' ')
    # 5:左右
    p0=cur();draw(4);R['five']=txt().replace('\n',' ')[:120];finish_fx()
    # 10:次の人は3枚
    p1=cur();draw(9);R['ten']=txt().replace('\n',' ')[:80];finish_fx()
    seq=[]
    for id in [0,13,26,39]:
        seq.append(cur());draw(id);finish_fx()
    R['three_draw_players']=seq
    # ジョーカー2枚
    draw(52);R['joker1']=txt().replace('\n',' ')[:80];finish_fx()
    draw(53);R['joker2']=txt().replace('\n',' ')[:120];finish_fx()
    # 8:連帯責任 2回 → 相棒は1組だけ
    draw(7);finish_fx();draw(20);finish_fx()
    R['pairs']=pg.locator('.kc-powers').inner_text().replace('\n',' ')
    # 4:男子
    draw(3);R['four']=txt().replace('\n',' ')[:100];finish_fx()
    # キング4枚
    for id in [12,25,38]:
        draw(id);finish_fx()
    draw(51);R['final']=pg.locator('.kc-k-final').inner_text().replace('\n',' ')[:100]
    pg.click('[data-a=kcDo][data-v=fdone]');pg.wait_for_timeout(300);R['end']=pg.locator('h2').first.inner_text()
    R['errors']=errs
    b.close()
print(json.dumps(R,ensure_ascii=False,indent=1))
