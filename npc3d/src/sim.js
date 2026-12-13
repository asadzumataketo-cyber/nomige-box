// NPC潜伏戦:ゲームの中身(画面なし)。ホストの端末だけで動かし、全員の位置を決める。
// 画面(three.js)にも通信にも依存しないので、node でそのままテストできる。
// ルール(つくった解釈。数字は SCORE にまとめてあるので、ここを変えるだけで調整できる):
//  ・全員が「NPCと同じ見た目」の人物になって居酒屋にまぎれ、ほかのプレイヤーを探してつかまえる
//  ・プレイヤーをつかまえたら +100、NPCをつかまえたら -50(しばらく固まる)
//  ・乾杯タイムに自分も乾杯できたら +50、最後まで一度もつかまらなかったら +30
//  ・つかまった人は3秒後に別の場所から復帰。60秒で終了

export const DT = 1 / 30;
export const SCORE = { catch: 100, wrong: -50, survive: 30, mimic: 50 };
export const RULE = {
  dur: 60, count: 3,                 // 試合時間(秒)、開始前のカウントダウン(秒)
  walk: 1.5, dash: 3.1, radius: 0.33,// 歩く速さ(NPCも同じ)、ダッシュ、体の半径
  reach: 1.55, arc: 1.25,            // つかまえられる距離と、正面からの角度(ラジアン、左右それぞれ)
  cool: 1.1, whiff: 0.7, stun: 1.6, caughtFor: 3.0,
  dashMax: 2.2, dashRegen: 0.55,     // ダッシュできる秒数と、回復の速さ
  toastDur: 4.5, darkDur: 3.6
};

/* ---------- 乱数(同じ種なら同じ結果。テスト用) ---------- */
export const rng = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

/* ---------- ステージ ---------- */
// 座標は x が右、z が手前。obs は壁・家具の四角(中心と半分の幅・奥行き)
export const STAGES = {
  tavern: {
    id: 'tavern', name: '居酒屋', x0: -14, x1: 14, z0: -9, z1: 9,
    obs: [
      { x: 0, z: -7.2, hw: 6.4, hd: 0.62, k: 'bar' },            // カウンター
      { x: 0, z: -8.3, hw: 14, hd: 0.7, k: 'kitchen' },          // 厨房(入れない)
      { x: -9.2, z: -1.6, hw: 0.78, hd: 0.78, k: 'table' }, { x: -9.2, z: 3.9, hw: 0.78, hd: 0.78, k: 'table' },
      { x: -3.6, z: 1.2, hw: 0.78, hd: 0.78, k: 'table' }, { x: 3.4, z: -1.6, hw: 0.78, hd: 0.78, k: 'table' },
      { x: 3.6, z: 4.6, hw: 0.78, hd: 0.78, k: 'table' },
      { x: 11.2, z: -3.4, hw: 1.0, hd: 0.62, k: 'low' }, { x: 11.2, z: 3.2, hw: 1.0, hd: 0.62, k: 'low' },   // 座敷の座卓
      { x: -13.2, z: -6.2, hw: 0.7, hd: 0.7, k: 'barrel' }, { x: -13.2, z: 7.4, hw: 0.7, hd: 0.7, k: 'barrel' },
      { x: -6.2, z: 6.0, hw: 0.32, hd: 0.32, k: 'pillar' }, { x: 6.6, z: 1.8, hw: 0.32, hd: 0.32, k: 'pillar' }
    ],
    // 座れる場所 x,z と向き(ラジアン。0 は奥=-z向き)
    seats: [], door: { x: 0, z: 8.2 },
    spawn: [[-2, 7], [-1, 6.6], [0, 7.2], [1, 6.6], [2, 7], [-3, 6.2], [3, 6.2], [0, 5.6]]
  }
};
(() => { // 椅子・スツール・座布団を自動で並べる
  const t = STAGES.tavern, s = t.seats;
  const around = (o, r, n, off) => { for (let i = 0; i < n; i++) { const a = off + i * Math.PI * 2 / n, x = o.x + Math.sin(a) * r, z = o.z + Math.cos(a) * r; s.push({ x, z, face: Math.atan2(o.x - x, -(o.z - z)), k: 'chair' }); } };
  t.obs.filter(o => o.k === 'table').forEach(o => around(o, 1.35, 4, Math.PI / 4));
  for (let i = 0; i < 7; i++) s.push({ x: -4.8 + i * 1.6, z: -5.55, face: Math.PI, k: 'stool' });
  t.obs.filter(o => o.k === 'low').forEach(o => { s.push({ x: o.x - 1.9, z: o.z, face: Math.PI / 2, k: 'cushion' }); s.push({ x: o.x + 1.9, z: o.z, face: -Math.PI / 2, k: 'cushion' }); s.push({ x: o.x, z: o.z + 1.35, face: Math.PI, k: 'cushion' }); s.push({ x: o.x, z: o.z - 1.35, face: 0, k: 'cushion' }); });
})();

/* ---------- 歩ける場所の格子と経路探索 ---------- */
const CELL = 0.5;
export const makeGrid = (st, pad = RULE.radius + 0.12) => {
  const cols = Math.round((st.x1 - st.x0) / CELL), rows = Math.round((st.z1 - st.z0) / CELL), g = new Uint8Array(cols * rows);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = st.x0 + (c + .5) * CELL, z = st.z0 + (r + .5) * CELL;
    let b = x < st.x0 + pad || x > st.x1 - pad || z < st.z0 + pad || z > st.z1 - pad;
    if (!b) for (const o of st.obs) if (Math.abs(x - o.x) < o.hw + pad && Math.abs(z - o.z) < o.hd + pad) { b = true; break; }
    g[r * cols + c] = b ? 1 : 0;
  }
  return { cols, rows, g, st };
};
const cellOf = (G, x, z) => [Math.min(G.cols - 1, Math.max(0, Math.floor((x - G.st.x0) / CELL))), Math.min(G.rows - 1, Math.max(0, Math.floor((z - G.st.z0) / CELL)))];
const free = (G, c, r) => c >= 0 && r >= 0 && c < G.cols && r < G.rows && !G.g[r * G.cols + c];
const nearestFree = (G, x, z) => { const [c0, r0] = cellOf(G, x, z); if (free(G, c0, r0)) return [c0, r0]; for (let d = 1; d < 12; d++) for (let dr = -d; dr <= d; dr++) for (let dc = -d; dc <= d; dc++) if (Math.max(Math.abs(dr), Math.abs(dc)) === d && free(G, c0 + dc, r0 + dr)) return [c0 + dc, r0 + dr]; return null; };
const los = (G, ax, az, bx, bz) => { const n = Math.ceil(Math.hypot(bx - ax, bz - az) / (CELL * .5)); for (let i = 0; i <= n; i++) { const t = i / n, [c, r] = cellOf(G, ax + (bx - ax) * t, az + (bz - az) * t); if (!free(G, c, r)) return false; } return true; };
export const findPath = (G, ax, az, bx, bz) => {
  const s = nearestFree(G, ax, az), e = nearestFree(G, bx, bz); if (!s || !e) return null;
  const W = G.cols, idx = (c, r) => r * W + c, S = idx(...s), E = idx(...e);
  const gs = new Float32Array(G.cols * G.rows).fill(1e9), from = new Int32Array(G.cols * G.rows).fill(-1), closed = new Uint8Array(G.cols * G.rows);
  const open = [[0, S]]; gs[S] = 0;
  const h = (c, r) => Math.hypot(c - e[0], r - e[1]);
  while (open.length) {
    let bi = 0; for (let i = 1; i < open.length; i++) if (open[i][0] < open[bi][0]) bi = i;
    const [, cur] = open.splice(bi, 1)[0]; if (closed[cur]) continue; closed[cur] = 1;
    if (cur === E) break;
    const c = cur % W, r = (cur / W) | 0;
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
      if (!dr && !dc) continue; const nc = c + dc, nr = r + dr; if (!free(G, nc, nr)) continue;
      if (dr && dc && (!free(G, c + dc, r) || !free(G, c, r + dr))) continue;     // 角のかすめ抜けを禁止
      const ni = idx(nc, nr), ng = gs[cur] + (dr && dc ? 1.414 : 1);
      if (ng < gs[ni]) { gs[ni] = ng; from[ni] = cur; open.push([ng + h(nc, nr), ni]); }
    }
  }
  if (from[E] < 0 && S !== E) return null;
  const pts = []; for (let i = E; i >= 0; i = from[i]) { pts.push([G.st.x0 + ((i % W) + .5) * CELL, G.st.z0 + (((i / W) | 0) + .5) * CELL]); if (i === S) break; }
  pts.reverse(); pts.push([bx, bz]);
  // まっすぐ行ける所は近道にする(ジグザグを減らす)
  const out = [pts[0]]; let i = 0;
  while (i < pts.length - 1) { let j = pts.length - 1; while (j > i + 1 && !los(G, pts[i][0], pts[i][1], pts[j][0], pts[j][1])) j--; out.push(pts[j]); i = j; }
  out.shift(); return out;
};

/* ---------- 見た目(NPCもプレイヤーも同じ集合から選ぶ) ---------- */
export const LOOKS = { skin: 5, hair: 7, top: 9, bottom: 5, style: 4, acc: 4 };
const randLook = r => ({ skin: (r() * LOOKS.skin) | 0, hair: (r() * LOOKS.hair) | 0, top: (r() * LOOKS.top) | 0, bottom: (r() * LOOKS.bottom) | 0, style: (r() * LOOKS.style) | 0, acc: (r() * LOOKS.acc) | 0 });

/* ---------- 当たり判定 ---------- */
export const pushOut = (st, ch, rad) => {
  ch.x = Math.min(st.x1 - rad, Math.max(st.x0 + rad, ch.x)); ch.z = Math.min(st.z1 - rad, Math.max(st.z0 + rad, ch.z));
  for (const o of st.obs) {
    const dx = ch.x - o.x, dz = ch.z - o.z, ox = o.hw + rad - Math.abs(dx), oz = o.hd + rad - Math.abs(dz);
    if (ox > 0 && oz > 0) { // 角の丸みは見ない(四角で押し返す)
      if (ox < oz) ch.x += Math.sign(dx || 1) * ox; else ch.z += Math.sign(dz || 1) * oz; ch.bump = 1;
    }
  }
};

/* ---------- 試合 ---------- */
// players: [{id, bot}] ホスト端末が見ている実プレイヤーとボット。NPC は自動で足される
export class Sim {
  constructor(o) {
    this.st = STAGES[o.stage || 'tavern']; this.r = rng(o.seed == null ? (Math.random() * 4294967296) >>> 0 : o.seed);
    this.G = makeGrid(this.st); this.t = -RULE.count; this.over = false; this.tick = 0; this.evId = 0; this.ev = [];
    this.seatBusy = new Set(); this.chars = []; this.owner = {};     // owner: プレイヤー番号→キャラ番号
    const np = o.players.length, total = o.total || Math.max(26, np + 20);
    // 見た目はシャッフルして重ならないように配る。NPCとプレイヤーの区別がつかないよう、同じ作り方
    for (let i = 0; i < total; i++) this.chars.push(this.mk(i, randLook(this.r)));
    const order = this.chars.map((_, i) => i).sort(() => this.r() - .5);
    this.pl = o.players.map((p, i) => { const ci = order[i]; const c = this.chars[ci]; c.kind = 'p'; c.pid = p.id; c.bot = !!p.bot; c.score = 0; c.caught = 0; c.hits = 0; c.wrongs = 0; c.survive = true; c.inp = { x: 0, z: 0, dash: 0, cq: 0, eq: 0 }; c.seen = { cq: 0, eq: 0 }; c.dashLeft = RULE.dashMax; c.mimic = false; this.owner[p.id] = ci; if (c.bot) c.ai = { next: 1 + this.r() * 2, skill: p.skill == null ? .55 : p.skill }; return c; });
    // 位置:プレイヤーは入口の近く、NPCは店じゅう。座っているNPCも混ぜる
    this.chars.forEach((c, i) => {
      if (c.kind === 'p') { const s = this.st.spawn[this.pl.indexOf(c) % this.st.spawn.length]; c.x = s[0]; c.z = s[1]; }
      else this.place(c);
      c.yaw = this.r() * 6.28; c.ryaw = c.yaw;
    });
    this.events = this.makeEvents();
    this.toast = null; this.dark = null;
  }
  mk(i, look) { return { i, kind: 'n', look, x: 0, z: 0, yaw: 0, vx: 0, vz: 0, st: 'idle', t: 0, path: null, seat: -1, sp: RULE.walk * (.94 + this.r() * .12), flag: 0, stun: 0, caught: 0, cool: 0, bump: 0, lunge: 0, lastMove: 0 }; }
  place(c) {
    if (this.r() < .35) { const s = this.takeSeat(c); if (s) { c.x = s.x; c.z = s.z; c.yaw = s.face; c.st = 'sit'; c.t = 4 + this.r() * 12; return; } }
    for (let n = 0; n < 40; n++) { const x = this.st.x0 + 1 + this.r() * (this.st.x1 - this.st.x0 - 2), z = this.st.z0 + 1.5 + this.r() * (this.st.z1 - this.st.z0 - 3), [cc, rr] = cellOf(this.G, x, z); if (free(this.G, cc, rr) && !this.chars.some(o => o !== c && o.x !== 0 && Math.hypot(o.x - x, o.z - z) < 1)) { c.x = x; c.z = z; c.st = 'idle'; c.t = this.r() * 3; return; } }
    c.x = 0; c.z = 3; c.t = 1;
  }
  makeEvents() {
    const r = this.r, a = 17 + r() * 6, b = 40 + r() * 6, ev = [{ t: a, k: 'toast', dur: RULE.toastDur }, { t: b, k: 'dark', dur: RULE.darkDur }];
    if (r() < .5) { ev[0].k = 'dark'; ev[0].dur = RULE.darkDur; ev[1].k = 'toast'; ev[1].dur = RULE.toastDur; }
    return ev;
  }
  emit(e) { e.id = ++this.evId; e.t = +this.t.toFixed(2); this.ev.push(e); if (this.ev.length > 14) this.ev.shift(); }
  takeSeat(c) {
    const list = this.st.seats.map((s, i) => i).filter(i => !this.seatBusy.has(i)); if (!list.length) return null;
    const i = list[(this.r() * list.length) | 0]; this.seatBusy.add(i); c.seat = i; return this.st.seats[i];
  }
  freeSeat(c) { if (c.seat >= 0) { this.seatBusy.delete(c.seat); c.seat = -1; } }
  input(pid, v) { const ci = this.owner[pid]; if (ci == null) return; const c = this.chars[ci]; const i = c.inp, n = x => (typeof x === 'number' && isFinite(x) ? x : 0);
    let x = Math.max(-1, Math.min(1, n(v.x))), z = Math.max(-1, Math.min(1, n(v.z))); const m = Math.hypot(x, z); if (m > 1) { x /= m; z /= m; }
    i.x = x; i.z = z; i.dash = v.dash ? 1 : 0; if (n(v.cq) > i.cq) i.cq = n(v.cq) | 0; if (n(v.eq) > i.eq) i.eq = n(v.eq) | 0; }
  /* --- NPCの行動 --- */
  npcThink(c) {
    this.freeSeat(c); c.path = null; const r = this.r(), st = this.st;
    if (r < .26) { const s = this.takeSeat(c); if (s) { c.goal = { x: s.x, z: s.z, seat: c.seat }; c.path = findPath(this.G, c.x, c.z, s.x, s.z); c.st = 'walk'; if (c.path) return; this.freeSeat(c); } }
    if (r < .72) { for (let n = 0; n < 12; n++) { const x = st.x0 + 1.2 + this.r() * (st.x1 - st.x0 - 2.4), z = st.z0 + 2.2 + this.r() * (st.z1 - st.z0 - 3.6), [cc, rr] = cellOf(this.G, x, z); if (!free(this.G, cc, rr)) continue; const p = findPath(this.G, c.x, c.z, x, z); if (p) { c.goal = { x, z }; c.path = p; c.st = 'walk'; return; } } }
    if (r < .9) { c.st = 'idle'; c.t = 1.5 + this.r() * 4; c.yaw += (this.r() - .5) * 2; return; }
    c.st = 'toast'; c.t = 2 + this.r() * 2; c.tk = 0;
  }
  stepNpc(c, dt) {
    if (this.dark && this.dark.on) { if (c.st === 'walk') { c.vx = c.vz = 0; } c.freeze = true; return; }
    c.freeze = false;
    if (c.st === 'sit') { c.t -= dt; if (c.t <= 0) { this.freeSeat(c); c.st = 'idle'; c.t = .3; c.vx = c.vz = 0; } return; }
    if (c.st === 'idle') { c.t -= dt; c.vx = c.vz = 0; if (c.t <= 0) this.npcThink(c); return; }
    if (c.st === 'toast') { c.t -= dt; c.vx = c.vz = 0; if (c.t <= 0) { c.st = 'idle'; c.t = .6; } return; }
    if (c.st === 'walk') {
      if (!c.path || !c.path.length) { // 到着。席なら座る
        if (c.goal && c.goal.seat != null && c.seat === c.goal.seat) { const s = this.st.seats[c.seat]; c.x = s.x; c.z = s.z; c.yaw = s.face; c.st = 'sit'; c.t = 6 + this.r() * 12; c.vx = c.vz = 0; c.goal = null; return; }
        c.st = 'idle'; c.t = 1 + this.r() * 3.5; c.vx = c.vz = 0; return; }
      const p = c.path[0], dx = p[0] - c.x, dz = p[1] - c.z, d = Math.hypot(dx, dz);
      if (d < .18) { c.path.shift(); return; }
      let want = Math.atan2(dx, -dz), df = ((want - c.yaw + 9.42) % 6.2832) - 3.1416;      // ゆっくり向きを変える
      c.yaw += Math.max(-4.5 * dt, Math.min(4.5 * dt, df));
      const k = Math.max(0, 1 - Math.abs(df) / 1.6) * c.sp;                                   // 向きがずれている間は進まない
      c.vx = Math.sin(c.yaw) * k; c.vz = -Math.cos(c.yaw) * k; c.x += c.vx * dt; c.z += c.vz * dt;
      c.stuck = (c.stuck || 0) + (k < .2 ? dt : 0);
      if (c.bump || c.stuck > 2.5) { c.bump = 0; c.stuck = 0; this.freeSeat(c); c.st = 'idle'; c.t = .4 + this.r(); c.path = null; }
    }
  }
  /* --- ボット(プレイヤーと同じ入力を作る。NPCの動きをまねる) --- */
  botInput(c, dt) {
    const a = c.ai; a.next -= dt; const out = c.inp;
    if (c.stun > 0 || c.caught > 0) { out.x = out.z = 0; return; }
    // 歩き:NPCと同じ流れで、たまに止まったり座ったりする
    if (!a.path || !a.path.length) { if (a.pause > 0) { a.pause -= dt; out.x = out.z = 0; } else { for (let n = 0; n < 8; n++) { const x = this.st.x0 + 1.4 + this.r() * (this.st.x1 - this.st.x0 - 2.8), z = this.st.z0 + 2.2 + this.r() * (this.st.z1 - this.st.z0 - 3.6), p = findPath(this.G, c.x, c.z, x, z); if (p) { a.path = p; break; } } a.pause = .8 + this.r() * 3; } }
    if (a.path && a.path.length) { const p = a.path[0], dx = p[0] - c.x, dz = p[1] - c.z, d = Math.hypot(dx, dz); if (d < .22) a.path.shift(); else { out.x = dx / d; out.z = dz / d; } } else { out.x = out.z = 0; }
    out.dash = 0;
    // つかまえる:近くの人物を見て、あやしい人(走っている、突っ立っている、ぶつかっている)ほど狙う
    if (a.next <= 0) {
      a.next = 1.6 + this.r() * 2.2 - a.skill; let best = null, bs = 0;
      for (const o of this.chars) { if (o === c || o.caught > 0) continue; const d = Math.hypot(o.x - c.x, o.z - c.z); if (d > RULE.reach * .95) continue;
        let s = .12 + this.r() * .1; if (o.kind === 'p') { s += a.skill * (o.inp && (o.inp.dash || o.lunge > 0) ? .5 : .12); if ((o.st === 'idle' && o.lastMove > 3) || o.bump) s += .12; }
        if (s > bs) { bs = s; best = o; } }
      if (best && bs > .26 + this.r() * .25) { c.inp.cq++; c.aim = Math.atan2(best.x - c.x, -(best.z - c.z)); }
    }
  }
  /* --- 1歩進める --- */
  step(dt = DT) {
    if (this.over) return; this.tick++; this.ev = this.ev.filter(e => this.t - e.t < 2.5); this.t += dt;
    if (this.t < 0) { // カウントダウン中は動かない(見た目だけ)
      this.chars.forEach(c => { c.vx = c.vz = 0; }); return; }
    // イベント
    for (const e of this.events) if (!e.done && this.t >= e.t) { e.done = true;
      if (e.k === 'toast') { this.toast = { on: true, until: this.t + e.dur, got: new Set() }; this.emit({ k: 'toast', dur: e.dur }); this.chars.forEach(c => { if (c.kind === 'n' && c.st !== 'sit') { c.st = 'toast'; c.t = e.dur - .4 + this.r() * .6; this.freeSeat(c); c.path = null; } }); }
      else { this.dark = { on: true, until: this.t + e.dur }; this.emit({ k: 'dark', dur: e.dur }); } }
    if (this.toast && this.toast.on && this.t > this.toast.until) { this.toast.on = false; this.emit({ k: 'toastEnd' }); }
    if (this.dark && this.dark.on && this.t > this.dark.until) { this.dark.on = false; this.emit({ k: 'darkEnd' }); }
    for (const c of this.chars) {
      c.flag = 0; if (c.lunge > 0) c.lunge -= dt; if (c.surprise > 0) c.surprise = Math.max(0, c.surprise - dt * 1.2); c.cool = Math.max(0, c.cool - dt);
      if (c.kind === 'n') { this.stepNpc(c, dt); continue; }
      this.stepPlayer(c, dt);
    }
    // 重ならないように押し合う
    const R2 = RULE.radius * 2 * .92;
    for (let i = 0; i < this.chars.length; i++) { const a = this.chars[i]; if (a.caught > 0) continue;
      for (let j = i + 1; j < this.chars.length; j++) { const b = this.chars[j]; if (b.caught > 0 || a.st === 'sit' && b.st === 'sit') continue; const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz); if (d < R2 && d > 1e-4) { const p = (R2 - d) / 2, nx = dx / d, nz = dz / d, wa = a.st === 'sit' ? 0 : 1, wb = b.st === 'sit' ? 0 : 1, w = (wa + wb) || 1; a.x -= nx * p * 2 * wa / w; a.z -= nz * p * 2 * wa / w; b.x += nx * p * 2 * wb / w; b.z += nz * p * 2 * wb / w; } } }
    for (const c of this.chars) if (c.st !== 'sit' && c.caught <= 0) pushOut(this.st, c, RULE.radius);
    if (this.t >= RULE.dur) this.end();
  }
  stepPlayer(c, dt) {
    if (c.ai) this.botInput(c, dt);
    const i = c.inp;
    if (c.caught > 0) { c.caught -= dt; c.flag |= 16; if (c.caught <= 0) this.respawn(c); return; }
    if (c.stun > 0) { c.stun -= dt; c.flag |= 8; c.vx = c.vz = 0; }
    else {
      // 乾杯 / 座る
      if (i.eq > c.seen.eq) { c.seen.eq = i.eq; this.emote(c); this.mimicCheck(c); }
      if (c.st === 'sit' || c.st === 'toast') {
        c.t -= dt;
        if (c.st === 'toast' && c.t <= 0) c.st = 'idle';
        if (Math.hypot(i.x, i.z) > .25 && c.st === 'sit' && c.t < 99.5) { this.freeSeat(c); c.st = 'idle'; }   // 動かせば立つ
        else if (c.st === 'sit') { c.vx = c.vz = 0; this.catchCheck(c); return; }
        if (c.st === 'toast') { c.vx = c.vz = 0; if (Math.hypot(i.x, i.z) > .5) c.st = 'idle'; this.catchCheck(c); return; }
      }
      const m = Math.hypot(i.x, i.z), wantDash = i.dash && m > .3 && c.dashLeft > 0;
      if (wantDash) c.dashLeft = Math.max(0, c.dashLeft - dt); else c.dashLeft = Math.min(RULE.dashMax, c.dashLeft + RULE.dashRegen * dt);
      if (m > .05) {
        const sp = (wantDash ? RULE.dash : RULE.walk) * Math.min(1, m * 1.15), ang = Math.atan2(i.x, -i.z);
        let df = ((ang - c.yaw + 9.42) % 6.2832) - 3.1416; c.yaw += Math.max(-13 * dt, Math.min(13 * dt, df));
        c.vx = i.x / m * sp; c.vz = i.z / m * sp; c.x += c.vx * dt; c.z += c.vz * dt; c.lastMove = 0; if (wantDash) c.flag |= 2;
      } else { c.vx = c.vz = 0; c.lastMove += dt; }
      if (c.lunge > 0) c.flag |= 64;
    }
    this.catchCheck(c);
  }
  mimicCheck(c) { if (this.toast && this.toast.on && c.st === 'toast' && !this.toast.got.has(c.pid)) { this.toast.got.add(c.pid); c.score += SCORE.mimic; c.mimic = true; this.emit({ k: 'mimic', c: c.i }); } }
  emote(c) {
    if (c.st === 'sit') { this.freeSeat(c); c.st = 'idle'; return; }
    let bi = -1, bd = 1.3; this.st.seats.forEach((s, i) => { if (this.seatBusy.has(i)) return; const d = Math.hypot(s.x - c.x, s.z - c.z); if (d < bd) { bd = d; bi = i; } });
    if (bi >= 0) { const s = this.st.seats[bi]; this.seatBusy.add(bi); c.seat = bi; c.x = s.x; c.z = s.z; c.yaw = s.face; c.st = 'sit'; c.t = 99.9; c.vx = c.vz = 0; return; }
    c.st = 'toast'; c.t = 2.4;
  }
  catchCheck(c) {
    const i = c.inp; if (i.cq <= c.seen.cq) return; c.seen.cq = i.cq; if (c.cool > 0 || c.stun > 0) return;
    c.cool = RULE.cool; c.lunge = .35; if (c.aim != null) { c.yaw = c.aim; c.aim = null; }
    let best = null, bd = 1e9;
    for (const o of this.chars) { if (o === c || o.caught > 0) continue; const dx = o.x - c.x, dz = o.z - c.z, d = Math.hypot(dx, dz); if (d > RULE.reach) continue;
      let df = Math.abs(((Math.atan2(dx, -dz) - c.yaw + 9.42) % 6.2832) - 3.1416); if (d > .55 && df > RULE.arc) continue; if (d < bd) { bd = d; best = o; } }
    if (!best) { c.cool = RULE.whiff; this.emit({ k: 'whiff', c: c.i }); return; }
    if (best.kind === 'p') { this.freeSeat(best); best.caught = RULE.caughtFor; best.st = 'idle'; best.survive = false; best.hitBy = c.i; best.vx = best.vz = 0; best.stun = 0; best.path = null; best.ai && (best.ai.path = null);
      c.score += SCORE.catch; c.hits++; this.emit({ k: 'catch', c: c.i, v: best.i, x: best.x, z: best.z }); }
    else { c.score += SCORE.wrong; c.wrongs++; c.stun = RULE.stun; best.surprise = 1; this.emit({ k: 'wrong', c: c.i, v: best.i, x: best.x, z: best.z }); }
  }
  respawn(c) { const s = this.st.spawn[(this.r() * this.st.spawn.length) | 0]; for (let n = 0; n < 20; n++) { const x = this.st.x0 + 1.5 + this.r() * 25, z = this.st.z0 + 2.5 + this.r() * 13, [cc, rr] = cellOf(this.G, x, z); if (free(this.G, cc, rr) && !this.chars.some(o => o !== c && Math.hypot(o.x - x, o.z - z) < 1.4)) { c.x = x; c.z = z; c.st = 'idle'; return; } } c.x = s[0]; c.z = s[1]; c.st = 'idle'; }
  end() {
    if (this.over) return; this.over = true; this.t = RULE.dur;
    for (const c of this.pl) if (c.survive) { c.score += SCORE.survive; c.survived = true; }
    this.result = this.pl.map(c => ({ id: c.pid, bot: c.bot, score: c.score, hits: c.hits, wrongs: c.wrongs, survived: !!c.survived, mimic: !!c.mimic })).sort((a, b) => b.score - a.score);
  }
  /* --- 通信用(NPCもプレイヤーも同じ形。誰がプレイヤーかは入っていない) --- */
  snap() {
    const q = v => Math.round(v * 100), chars = this.chars.map(c => {
      let f = c.flag; const sp = Math.hypot(c.vx, c.vz); if (sp > .15) f |= 1; if (c.st === 'toast') f |= 4; if (c.st === 'sit') f |= 32; if (c.surprise) f |= 128;
      return [q(c.x), q(c.z), q(c.yaw), f]; });
    return { T: +this.t.toFixed(2), c: chars, ev: this.ev, dk: this.dark && this.dark.on ? 1 : 0, ts: this.toast && this.toast.on ? 1 : 0 };
  }
}
