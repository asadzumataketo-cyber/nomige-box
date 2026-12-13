# KING'S CUP:連打で2枚引けない・320px幅で横にはみ出さない・リロードで再開
import json
from playwright.sync_api import sync_playwright
R={}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    ctx=b.new_context(viewport={'width':320,'height':640});pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.add_init_script("localStorage.setItem('nm-adult','true');localStorage.setItem('nm-name','\"A\"');localStorage.setItem('nm-motion','\"off\"')")
    pg.goto('http://localhost:8765/');pg.click('[data-l=solo]');pg.fill('input[data-f=lname]','B');pg.click('[data-a=addLocal][data-v="1"]')
    pg.click('[data-a=game][data-v=kc]');pg.wait_for_timeout(200);pg.click('[data-a=kcStart]');pg.wait_for_timeout(200)
    # 連打:同じ番で2枚を素早く押す → 1枚だけ
    pg.evaluate("(()=>{const bs=document.querySelectorAll('.kc-ring2d button');bs[0].click();bs[1].click();bs[2].click()})()");pg.wait_for_timeout(300)
    R['rapid_left']=pg.locator('.kc-hud div').nth(1).locator('b').inner_text()
    R['hist']=pg.locator('.kc-hist').inner_text().replace('\n',' ')
    # 横はみ出し(320px)
    R['overflow_px']=pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
    # リロードで再開
    pg.reload();pg.wait_for_timeout(800)
    R['after_reload_has_kc']=pg.locator('.kc-hud').count()>0 or pg.locator('[data-l=resume]').count()>0
    R['after_reload_text']=pg.inner_text('#app')[:200].replace('\n',' ')
    if pg.locator('.kc-hud').count(): R['after_reload_left']=pg.locator('.kc-hud div').nth(1).locator('b').inner_text()
    pg.screenshot(path='/tmp/kc_m320.png',full_page=True)
    R['errors']=errs
    b.close()
print(json.dumps(R,ensure_ascii=False,indent=1))
