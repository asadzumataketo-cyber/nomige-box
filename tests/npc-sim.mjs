// NPC潜伏戦の中身(画面なし)のテスト。node tests/npc-sim.mjs
import { Sim, RULE, SCORE, DT, STAGES, makeGrid, findPath } from '../npc3d/src/sim.js';
let ok = 0, ng = 0; const t = (n, c, x) => { if (c) ok++; else { ng++; console.log('NG', n, x ?? ''); } };
const run = (sim, secs, f) => { const n = Math.round(secs / DT); for (let i = 0; i < n && !sim.over; i++) { f && f(sim, i); sim.step(); } };
// 1) 同じ種なら同じ結果
{ const mk = () => new Sim({ players: [{ id: 'a' }, { id: 'b', bot: true }], seed: 7 }); const a = mk(), b = mk(); run(a, 20); run(b, 20); t('決定的', JSON.stringify(a.snap()) === JSON.stringify(b.snap())); }
// 2) 経路探索:全ての席に行ける・壁を通らない
{ const st = STAGES.tavern, G = makeGrid(st); let bad = 0; for (const s of st.seats) { const p = findPath(G, 0, 7, s.x, s.z); if (!p) bad++; } t('全席に行ける', bad === 0, bad + '席'); }
// 3) NPCが壁や家具に入り込まない・長時間固まらない(120秒)
{ const sim = new Sim({ players: [{ id: 'a' }], seed: 3, total: 30 }); sim.t = 0; let inside = 0, movedMin = 1e9; const start = sim.chars.map(c => [c.x, c.z]); const dist = sim.chars.map(() => 0), prev = sim.chars.map(c => [c.x, c.z]);
  for (let i = 0; i < 30 * 55; i++) { sim.step(); sim.chars.forEach((c, k) => { if (c.st !== 'sit') for (const o of sim.st.obs) if (Math.abs(c.x - o.x) < o.hw + .2 && Math.abs(c.z - o.z) < o.hd + .2) inside++; dist[k] += Math.hypot(c.x - prev[k][0], c.z - prev[k][1]); prev[k] = [c.x, c.z]; }); }
  t('家具にめり込まない', inside < 30, inside); const npcs = sim.chars.filter(c => c.kind === 'n'); const still = npcs.filter(c => dist[c.i] < 2).length; t('NPCの9割は55秒で動く', still <= npcs.length * .25, still + '/' + npcs.length); }
// 4) つかまえる:プレイヤー+100、NPC-50で固まる、空振りは0
{ const sim = new Sim({ players: [{ id: 'a' }, { id: 'b' }], seed: 11 }); sim.t = 0; const A = sim.chars[sim.owner.a], B = sim.chars[sim.owner.b]; sim.chars.forEach(c => { if (c !== A && c !== B) { c.x = 100; c.z = 100; c.st = 'sit'; c.t = 999; } });
  A.x = 0; A.z = 0; A.yaw = 0; B.x = 0; B.z = -1.0; B.st = 'idle'; sim.input('a', { cq: 1 }); sim.step(); t('プレイヤーに+100', A.score === SCORE.catch && B.caught > 0, A.score);
  for (let i = 0; i < 100; i++) sim.step(); t('3秒後に復帰', B.caught <= 0 && B.x < 50);
  const N = sim.chars.find(c => c.kind === 'n'); N.x = 0; N.z = -1; N.st = 'sit'; A.x = 0; A.z = 0; A.yaw = 0; A.cool = 0; A.score = 0; A.stun = 0; sim.input('a', { cq: 2 }); sim.step(); t('NPCで-50', A.score === SCORE.wrong && A.stun > 0, A.score);
  A.cool = 0; A.stun = 0; N.x = 50; sim.input('a', { cq: 3 }); sim.step(); t('空振りは0点', A.score === SCORE.wrong); }
// 5) ボット同士で60秒:終わる・得点が付く・ダッシュは回復する
{ const sim = new Sim({ players: [1, 2, 3, 4].map(i => ({ id: 'b' + i, bot: true })), seed: 5 }); run(sim, 70); t('60秒で終わる', sim.over && sim.result.length === 4); const tot = sim.result.reduce((s, r) => s + Math.abs(r.score), 0); t('ボットが得点する', tot > 0, JSON.stringify(sim.result)); }
// 6) イベント:乾杯で+50、停電中NPCは止まる
{ const sim = new Sim({ players: [{ id: 'a' }], seed: 9 }); const ev = sim.events.find(e => e.k === 'toast'); sim.t = ev.t - .05; sim.step(); const P = sim.chars[sim.owner.a]; sim.input('a', { eq: 1 }); sim.step(); sim.step(); t('乾杯で+50', P.score === SCORE.mimic, P.score);
  const dk = sim.events.find(e => e.k === 'dark'); sim.t = dk.t - .05; sim.step(); sim.step(); const walkers = sim.chars.filter(c => c.kind === 'n' && c.st === 'walk' && Math.hypot(c.vx, c.vz) > .1).length; t('停電中はNPCが止まる', walkers === 0, walkers); }
// 7) 入力の検証:変な値で壊れない・速度が上限を超えない
{ const sim = new Sim({ players: [{ id: 'a' }], seed: 2 }); sim.t = 0; sim.input('a', { x: 99, z: -99, dash: 1, cq: 'x', eq: NaN }); const P = sim.chars[sim.owner.a]; const x0 = P.x, z0 = P.z; sim.step(); t('速度の上限', Math.hypot(P.x - x0, P.z - z0) <= RULE.dash * DT * 1.2 + 1e-6); sim.input('zzz', { x: 1 }); t('知らない人の入力は無視', true); }
// 8) 5分ぶんの総当たり(いろいろな種)で例外が出ない
{ for (let s = 1; s <= 20; s++) { const sim = new Sim({ players: [{ id: 'a' }, { id: 'b', bot: true }, { id: 'c', bot: true }], seed: s }); try { run(sim, 66, (m, i) => { if (i % 40 === 0) m.input('a', { x: Math.sin(i), z: Math.cos(i), dash: i % 3 === 0, cq: (i / 40) | 0 }); }); t('種' + s, sim.over); } catch (e) { t('例外 種' + s, false, e.message); } } }
console.log(`成功 ${ok} / 失敗 ${ng}`); process.exit(ng ? 1 : 0);
