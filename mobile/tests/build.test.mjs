// npm test(mobile/ の中で)。Web版を写して作るアプリの中身が、決めた形になっているか
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { build, fileList, relayHost, csp } from '../tools/build-www.mjs';
import { STORE, N, BAN, check } from '../store/text.mjs';
import { createHash } from 'node:crypto';
const WEB = new URL('../../', import.meta.url), read = (f, b) => readFileSync(new URL(f, b), 'utf8');
const OUT = new URL('../www/', import.meta.url);
build();
const html = read('index.html', OUT);

const md5 = (f, b) => createHash('md5').update(readFileSync(new URL(f, b))).digest('hex');
test('通信の部品は、Web版と1文字も違わない', () => { for (const f of ['vendor/sbpeer.js', 'vendor/supabase.js']) assert.equal(read(f, OUT), read(f, WEB), f); });
test('お酒の言葉と、他社の商品の名前が、アプリのどこにも無い', () => {
  for (const f of readdirSync(OUT, { recursive: true }).filter(f => /\.(js|css|html|txt|json)$/.test(f))) check(f, read(f, OUT));
  for (const w of ['飲む', 'グイ', 'ビール', '乾杯', 'インサイダー', 'ito', '20歳未満']) assert.match(`x ${w} x`, BAN, '検査そのものが効いているか: ' + w);
  for (const f of ['capacitor.config.json', 'ios/App/App/Info.plist']) { const s = read('../' + f, OUT); assert.ok(s.includes(N.app), f + ' の名前'); assert.doesNotMatch(s, /のみゲー/); }
});
test('お酒や他社の名前が入った絵は、Web版の物が1枚も残っていない', () => {
  for (const f of ['img/logo.jpg', ...['san', 'ito', 'ins', 'wave', 'kc'].map(g => `img/games/${g}.png`), 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png']) assert.notEqual(md5(f, OUT), md5(f, WEB), f);
});
test('お酒ありのWeb版とは別の部屋になり、Web版への道もない', () => {
  const a = read('app.js', OUT); assert.ok(a.includes("const PFX='party-v1-'")); assert.ok(!a.includes('nomige-v3-')); assert.ok(!/github\.io/.test(a)); assert.ok(!/data-l="adult"|nm-adult/.test(a), '年齢の質問');
});
test('言い換えたあとも、お題は数が同じで重なりがない', () => {
  const load = (f, b) => { const window = {}; new Function('window', read(f, b))(window); return window; }, flat = o => Array.isArray(o) ? [o] : o && typeof o === 'object' ? Object.values(o).flatMap(flat) : [];
  for (const f of ['data.js', 'kcdata.js']) {
    const [a, b] = [load(f, OUT), load(f, WEB)].map(w => flat(w)); assert.equal(a.length, b.length, f);
    a.forEach((x, i) => { assert.equal(x.length, b[i].length); const u = l => new Set(l.map(y => JSON.stringify(y))).size; assert.equal(u(x), u(b[i]), '言い換えで同じお題ができた'); });
  }
});
test('Web版のオフライン一覧にある物は、全部アプリに入る', () => { for (const f of fileList()) assert.ok(existsSync(new URL(f, OUT)), f); });
test('index.html が読む物は、全部アプリの中にある', () => {
  for (const m of html.matchAll(/(?:src|href)="([^"#]+)"/g)) { assert.ok(!/^https?:/.test(m[1]), '外から読む物がある: ' + m[1]); assert.ok(existsSync(new URL(m[1], OUT)), m[1]); }
});
test('文字はネットから取らない', () => {
  assert.ok(!/@import|googleapis|gstatic/.test(read('style.css', OUT)));
  // 読み込みの1行と説明のコメントだけが消えて、色や形の決まりは1文字も変わらない
  assert.equal(read('style.css', OUT), STORE['style.css'](read('style.css', WEB)).split('\n').filter(l => !l.startsWith('@import')).join('\n'));
  const css = read('fonts/fonts.css', OUT); for (const m of css.matchAll(/url\(\.\/([^)]+)\)/g)) assert.ok(existsSync(new URL('fonts/' + m[1], OUT)), m[1]);
  assert.ok(readdirSync(new URL('fonts/', OUT)).filter(f => f.endsWith('LICENSE.txt')).length === 2, '文字のライセンスを入れる');
});
test('つながる先は中継サーバーだけ。画面の中から外の命令は動かせない', () => {
  assert.ok(html.includes(csp(relayHost()))); const c = csp('x.example');
  assert.match(c, /script-src 'self' 'wasm-unsafe-eval';/); assert.ok(!/script-src[^;]*'unsafe-inline'/.test(c)); assert.ok(!/<script>/.test(html), '直書きの命令は動かなくなるので入れない');
});
test('自動確認の部品は、普通に作った時は入らない', () => { assert.ok(!html.includes('selftest')); assert.ok(!existsSync(new URL('selftest.js', OUT))); });
test('直す前の目印が変わったら、黙って進まず止まる', async () => { const { buildHtml } = await import('../tools/build-www.mjs'); assert.throws(() => buildHtml('<html></html>', { host: 'x' }), /見つからない/); });

// ---- お題パック
const win = () => { const window = {}; for (const f of ['data.js', 'packs.js']) new Function('window', read(f, OUT))(window); return window; };
test('お題パック:数と形がそろい、今のお題とも、ほかのパックとも重ならない', () => {
  const w = win(), D = w.NOMIGE_DATA, seen = { san: new Set(D.SAN.map(x => x.q)), ito: new Set(D.ITO.map(x => x.t)), words: new Set(D.WORDS), wave: new Set(D.WAVE.map(x => x.join())) };
  const key = { san: x => x[0], ito: x => x[0], words: x => x, wave: x => x.join() }, len = { san: 8, ito: 3, wave: 2 };
  assert.equal(w.YG_PACKS.length, 3); assert.equal(new Set(w.YG_PACKS.flatMap(p => [p.id, p.product])).size, 6);
  for (const p of w.YG_PACKS) for (const [k, n] of [['san', 15], ['ito', 15], ['words', 30], ['wave', 15]]) {
    assert.equal(p[k].length, n, p.name + k);
    for (const x of p[k]) { assert.ok(!seen[k].has(key[k](x)), '重なり: ' + key[k](x)); seen[k].add(key[k](x)); if (len[k]) { assert.equal(x.length, len[k], x[0]); assert.equal(new Set(x).size, x.length, x[0]); } }
  }
});
test('商品の番号は、画面と、Apple用の試験のお店とで同じ。値段は画面の側に書かない', () => {
  const w = win(), ids = [...w.YG_PACKS.map(p => p.product), w.YG_SHOP.bundle.product].sort();
  assert.deepEqual(JSON.parse(read('../ios/App/AppTests/Packs.storekit', OUT)).products.map(p => p.productID).sort(), ids);
  assert.ok(!/[0-9]円|[¥￥][0-9]/.test(read('topics.js', OUT) + JSON.stringify(w.YG_SHOP)));
});
test('Web版には、お題パックの入口が無い', () => { for (const f of ['app.js', 'index.html']) assert.ok(!/YG\b|topics\.js/.test(read(f, WEB)), f); });
