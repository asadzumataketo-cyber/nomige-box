// シミュレータで、本物のiPhoneの画面部品(WKWebView)の上でゲームが動くかを自動で確かめる。SELFTEST=1 で作った時だけ入る
(async function () {
  'use strict';
  const R = { ok: true, checks: {} }, sleep = ms => new Promise(r => setTimeout(r, ms));
  const note = (k, v, ok) => { R.checks[k] = v; if (!ok) { R.ok = false; (R.ng = R.ng || []).push(k); } console.log('SELFTEST-STEP ' + k + ' ' + (ok ? 'OK' : 'NG') + ' ' + JSON.stringify(v)); };
  const until = async (f, ms = 8000) => { const t = Date.now(); while (Date.now() - t < ms) { try { const v = f(); if (v) return v; } catch (e) {} await sleep(80); } return null; };
  const $ = s => document.querySelector(s), tap = async (s, ms) => { const b = await until(() => { const e = $(s); return e && !e.disabled ? e : null; }, ms); if (!b) throw new Error('ボタンがない ' + s); b.click(); await sleep(250); };
  // 外側の撮影役が「SELFTEST-SHOT 名前」を見て画面を撮る
  const shot = async n => { console.log('SELFTEST-SHOT ' + n); await sleep(15000); };  // GitHubのMacは撮影に10秒ほどかかる事がある
  const errs = []; addEventListener('error', e => errs.push(String(e.message))); addEventListener('unhandledrejection', e => errs.push('promise: ' + String(e.reason)));
  document.addEventListener('securitypolicyviolation', e => errs.push('CSP: ' + e.violatedDirective + ' ' + e.blockedURI));
  try {
    await sleep(1200);
    const C = window.Capacitor; note('アプリの中', { url: location.href, platform: C && C.getPlatform() }, !!(C && C.isNativePlatform()));
    note('安全な場所の扱い', { isSecureContext, subtle: !!(window.crypto && crypto.subtle) }, isSecureContext && !!(window.crypto && crypto.subtle));
    const gl = document.createElement('canvas').getContext('webgl2'); note('3D', { webgl2: !!gl }, !!gl);
    await document.fonts.ready; await Promise.all([document.fonts.load('400 20px "Yusei Magic"', 'のみ'), document.fonts.load('700 20px "Zen Kaku Gothic New"', 'のみ')]);
    const f = ['400 20px "Yusei Magic"', '700 20px "Zen Kaku Gothic New"'].map(x => document.fonts.check(x, 'のみ')); note('文字', f, f.every(Boolean));
    const bg = getComputedStyle(document.documentElement).backgroundColor; note('色', bg, bg === 'rgb(43, 10, 14)');
    note('部品', { 共有: !!navigator.share, 振動: !!navigator.vibrate }, !!navigator.share && !!navigator.vibrate);
    // ロビーまで
    const nm = await until(() => $('#nmIn')); note('年齢は聞かない', !$('[data-l=adult]'), !$('[data-l=adult]')); nm.value = 'たけと'; await shot('00_ならし'); await shot('01_ロビー');  // 1枚目の撮影は特に遅いので、捨てる1枚を先に撮る
    const seen = []; const see = () => seen.push($('#app').innerText);  // 出た画面の言葉をためて、最後にお酒の言葉が無いかを調べる
    see(); note('プライバシーの入口', !!$('a[href="privacy.html"]'), !!$('a[href="privacy.html"]'));
    // 1台モードで全部のゲームを開く
    await tap('[data-l=solo]');
    for (const n of ['ゆうき', 'さくら', 'けん']) { const i = await until(() => $('input[data-f=lname]')); i.value = n; await tap('[data-a=addLocal][data-v="1"]'); }
    see(); await shot('02_ゲームを選ぶ');
    const G = [...document.querySelectorAll('[data-a=game]')].map(b => b.dataset.v), opened = {};
    for (const g of G) {
      await tap(`[data-a=game][data-v=${g}]`); await sleep(500); see(); opened[g] = window.__nomige.H.g && window.__nomige.H.g.type === g && $('#app').innerText.length > 50;
      if (g === 'chin') {
        await until(() => window.__nomigeC3 && window.__nomigeC3(), 15000); await tap('[data-a=cRoll]'); await sleep(1200); await shot('04_サイコロ');
        const c3 = window.__nomigeC3(), d = window.__nomige.H.g.d[window.__nomige.pid];
        note('チンチロの3D', { 出目: d, 見えている目: c3 && c3.top }, !!c3 && JSON.stringify(c3.top) === JSON.stringify(d));
      }
      if (g === 'kc') { await tap('[data-a=kcStart]'); const k = await until(() => $('.k3-on'), 15000); await sleep(1500); see(); await shot('05_カード'); note('カードの3D', !!k, !!k); }
      await tap('[data-a=menu]'); if ($('[data-l=cyes]')) await tap('[data-l=cyes]');
    }
    note('全ゲームが開く', opened, G.length > 0 && G.every(g => opened[g]));
    // 結果の画面まで1本通す(ハイ&ロー:全員を「待たずに進める」)
    await tap('[data-a=game][data-v=hl]'); for (let i = 0; i < 60 && !$('[data-a=again]'); i++) { if ($('[data-a=force]')) $('[data-a=force]').click(); await sleep(150); }
    const res = await until(() => $('[data-a=again]')); await sleep(1500); see(); await shot('06_結果'); note('結果まで進む', !!res, !!res);
    const bad = [...new Set(seen.join('\n').match(/[飲酒酔]|グイ|乾杯|ビール|ショット|20歳|のみゲー/g) || [])]; note('お酒の言葉が出ない', { 見た画面: seen.length, 残り: bad }, !bad.length);
    // お題パック:本物の支払いの部品が返事をするか(ここでは商品が未登録なので、数は0でよい)
    const PS = C.registerPlugin('PackStore'), pr = await PS.products({ ids: ['pack.koi'] }).then(r => r.products.length, e => 'err ' + e.message), ow = await PS.owned().then(r => r.products.length, e => 'err ' + e.message);
    note('支払いの部品', { 商品: pr, 持ち物: ow }, typeof pr === 'number' && ow === 0);
    await tap('[data-a=menu]'); await tap('[data-l=tp]'); await sleep(1500); note('値段が読めない時は買えない', $('[data-l=tpBuy]').disabled, $('[data-l=tpBuy]').disabled); await tap('[data-l=mclose]');
    window.YG_TEST_STORE = { products: async o => ({ products: o.ids.map(id => ({ id, price: id === 'pack.all3' ? '¥700' : '¥300' })) }) };  // ここからは画面の見本用の、にせのお店
    await tap('[data-l=tp]'); await sleep(800); seen.length = 0; seen.push($('#modal').innerText); await shot('07_お題パック');
    await tap('[data-l=tpPack]'); await sleep(500); seen.push($('#modal').innerText); await shot('08_パックの中身'); await tap('[data-l=tp]');
    await tap('[data-l=tpMine]'); await tap('[data-l=tpTab][data-v=ito]'); [['部活あるある'], ['ふつう'], ['ありすぎる']].forEach((v, i) => { document.querySelectorAll('[data-tp]')[i].value = v[0]; }); await shot('09_自分たちのお題');
    await tap('[data-l=tpAdd]'); note('自分たちのお題を保存', localStorage.getItem('yg-mine'), /部活あるある/.test(localStorage.getItem('yg-mine') || '')); await tap('[data-l=tp]'); await tap('[data-l=mclose]');
    // 通信:同じ画面の中にホストとゲストを1人ずつ作り、本物の中継サーバーでやり取りする
    const id = 'selftest-' + crypto.randomUUID(), t0 = Date.now(), host = new Peer(id), relay = {}; let guest;
    host.on('connection', c => c.on('data', d => c.send({ echo: d })));
    await new Promise(r => { host.on('open', r); host.on('error', e => { relay.hostErr = e.type; r(); }); setTimeout(r, 20000); }); relay.部屋ができるまでms = Date.now() - t0;
    if (!relay.hostErr) { guest = new Peer(); const t1 = Date.now(); relay.返事 = await new Promise(r => { guest.on('error', e => r('err ' + e.type)); guest.on('open', () => { const c = guest.connect(id); c.on('open', () => c.send('こんにちは')); c.on('data', d => r(d.echo)); c.on('error', e => r('err ' + e.message)); }); setTimeout(() => r('時間切れ'), 20000); }); relay.入って返事までms = Date.now() - t1; }
    note('通信', relay, relay.返事 === 'こんにちは'); try { guest && guest.destroy(); host.destroy(); } catch (e) {}
    note('画面のエラー', errs, errs.length === 0);
  } catch (e) { note('途中で止まった', String(e && e.stack || e), false); note('画面のエラー', errs, errs.length === 0); }
  console.log('SELFTEST-RESULT ' + JSON.stringify(R)); console.log('SELFTEST-END ' + (R.ok ? 'PASS' : 'FAIL'));
})();
