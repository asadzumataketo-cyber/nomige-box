// npm test(mobile/ の中で)。Web版を写して作るアプリの中身が、決めた形になっているか
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { build, fileList, relayHost, csp } from '../tools/build-www.mjs';
const WEB = new URL('../../', import.meta.url), read = (f, b) => readFileSync(new URL(f, b), 'utf8');
const OUT = new URL('../www/', import.meta.url);
build();
const html = read('index.html', OUT);

test('ゲーム本体と3Dは、Web版と1文字も違わない', () => {
  for (const f of ['app.js', 'data.js', 'kcdata.js', 'vendor/sbpeer.js', 'vendor/supabase.js', 'chin3d/chin3d.js', 'kc3d/kc3d.js']) assert.equal(read(f, OUT), read(f, WEB), f);
});
test('Web版のオフライン一覧にある物は、全部アプリに入る', () => { for (const f of fileList()) assert.ok(existsSync(new URL(f, OUT)), f); });
test('index.html が読む物は、全部アプリの中にある', () => {
  for (const m of html.matchAll(/(?:src|href)="([^"#]+)"/g)) { assert.ok(!/^https?:/.test(m[1]), '外から読む物がある: ' + m[1]); assert.ok(existsSync(new URL(m[1], OUT)), m[1]); }
});
test('文字はネットから取らない', () => {
  assert.ok(!/@import|googleapis|gstatic/.test(read('style.css', OUT)));
  // 読み込みの1行だけが消えて、色や形の決まりは1文字も変わらない
  assert.equal(read('style.css', OUT), read('style.css', WEB).split('\n').filter(l => !l.startsWith('@import')).join('\n'));
  const css = read('fonts/fonts.css', OUT); for (const m of css.matchAll(/url\(\.\/([^)]+)\)/g)) assert.ok(existsSync(new URL('fonts/' + m[1], OUT)), m[1]);
  assert.ok(readdirSync(new URL('fonts/', OUT)).filter(f => f.endsWith('LICENSE.txt')).length === 2, '文字のライセンスを入れる');
});
test('つながる先は中継サーバーだけ。画面の中から外の命令は動かせない', () => {
  assert.ok(html.includes(csp(relayHost()))); const c = csp('x.example');
  assert.match(c, /script-src 'self' 'wasm-unsafe-eval';/); assert.ok(!/script-src[^;]*'unsafe-inline'/.test(c)); assert.ok(!/<script>/.test(html), '直書きの命令は動かなくなるので入れない');
});
test('自動確認の部品は、普通に作った時は入らない', () => { assert.ok(!html.includes('selftest')); assert.ok(!existsSync(new URL('selftest.js', OUT))); });
test('直す前の目印が変わったら、黙って進まず止まる', async () => { const { buildHtml } = await import('../tools/build-www.mjs'); assert.throws(() => buildHtml('<html></html>', { host: 'x' }), /見つからない/); });
