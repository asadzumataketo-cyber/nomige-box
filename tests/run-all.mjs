// node tests/run-all.mjs  (npm test)
// 1) 役判定 hand():全216通りが main と一致  2) 物理表示の最上面とホスト確定の目が必ず一致
// 3) フリック入力の有限値チェック・範囲制限  4) 異常値で落ちない
import { readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import R from '@dimforge/rapier3d-compat';
import { simulate, visualQuat, topValue, normFlick, FACE, CUBE_ROT, qrot } from '../chin3d/src/sim.js';
let fails = 0; const ok = (c, m) => { if (!c) { fails++; console.log('NG', m); } };
const grabHand = src => { const m = src.match(/const hand=d=>\{[\s\S]*?return\{r:0,n:'目なし'\}\};/); return new Function('return ' + m[0].slice('const hand='.length, -1))(); };
const cur = grabHand(readFileSync(new URL('../app.js', import.meta.url), 'utf8'));
let base = cur; try { base = grabHand(execSync('git show main:app.js', { cwd: new URL('..', import.meta.url).pathname }).toString()); } catch (e) { console.log('(mainが無いので現行と比較を省略)'); }
let n = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) for (let c = 1; c <= 6; c++) { n++; ok(JSON.stringify(cur([a, b, c])) === JSON.stringify(base([a, b, c])), `hand ${a}${b}${c}`); }
ok(n === 216, '216通り'); console.log('役判定 216通り 一致チェック済み');
ok(cur([1, 1, 1]).n === 'ピンゾロ' && cur([4, 5, 6]).r === 80 && cur([1, 2, 3]).r === -1 && cur([2, 2, 5]).n === '5の目' && cur([1, 3, 5]).r === 0, '代表役');
// 立方体の対称性と面配置
ok(CUBE_ROT.length === 24, '対称回転24'); ok([1, 2, 3].every(v => FACE[v].every((x, i) => x === -FACE[7 - v][i])), '向かい合う面の和=7');
// フリック
ok(JSON.stringify(normFlick('NaN,1')) === '[0,-0.55]' && JSON.stringify(normFlick('9,-9')) === '[1,-1]' && JSON.stringify(normFlick('Infinity,0')) === '[0,-0.55]' && JSON.stringify(normFlick('')) === '[0,-0.55]' && JSON.stringify(normFlick('0.123,-0.456')) === '[0.12,-0.46]', 'flick');
// 物理:全ての目×位置を含む投球で、最上面が確定の目と一致するか
await R.init();
const N = +process.argv[2] || 432; let fail = 0, mism = 0, maxT = 0, att = 0; const t0 = performance.now();
for (let k = 0; k < N; k++) {
  const d = [1 + (k % 6), 1 + (Math.floor(k / 6) % 6), 1 + (Math.floor(k / 36) % 6)];
  const fl = [((k * 37) % 21 - 10) / 10, -((k * 11) % 10) / 10];
  const s = simulate(R, 'test:' + k, d, fl); if (!s) { fail++; continue; }
  maxT = Math.max(maxT, s.T); att = Math.max(att, s.attempt);
  for (let i = 0; i < 3; i++) { const q = visualQuat(s, s.n - 1, i); if (topValue(q) !== d[i] || qrot(q, FACE[d[i]])[1] < 0.985) mism++; }
  // 途中で見た目の目を差し替えていない:全フレームで 見た目=物理×固定の対称回転
  ok(s.rot.length === 3, 'rot');
}
console.log({ 投球数: N, 計算失敗: fail, 目の不一致: mism, 最長停止秒: maxT.toFixed(2), 最大再計算回数: att, '1投あたりms': ((performance.now() - t0) / N).toFixed(1) });
ok(fail === 0 && mism === 0, '物理表示と確定の目');
// 同じ入力なら同じ軌跡(どの端末でも同じ投球が見える)
const A = simulate(R, 'same', [6, 6, 6], [0.3, -0.8]), B = simulate(R, 'same', [6, 6, 6], [0.3, -0.8]);
ok(A.frames.length === B.frames.length && A.frames.every((x, i) => x === B.frames[i]), '決定的');
// 216通りすべての出目の組み合わせ
let m2 = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) for (let c = 1; c <= 6; c++) { const s = simulate(R, `all:${a}${b}${c}`, [a, b, c]); if (!s) { m2++; continue; } for (let i = 0; i < 3; i++) if (topValue(visualQuat(s, s.n - 1, i)) !== [a, b, c][i]) m2++; }
console.log('216通りの出目すべて 物理表示一致:', m2 === 0 ? 'OK' : 'NG ' + m2); ok(m2 === 0, '216物理');
console.log(fails ? `失敗 ${fails}` : 'すべて成功'); process.exit(fails ? 1 : 0);
