// チンチロ3D:物理の事前計算と「出目合わせ」
// 仕組み:
//  1) 角が丸い"対称な立方体"の当たり判定でサイコロ3個を器へ投げ入れ、止まるまで固定60Hzで計算して軌跡を記録する。
//  2) 止まった姿勢で「真上を向いている面の軸」を調べ、ホストが決めた目がその軸に来るように、
//     立方体の対称回転(24通り)から1つ選ぶ。見た目のサイコロは最初からその回転をかけた面配置で描くので、
//     途中で目を差し替えたり、止まった後に回したりしない。当たり判定は対称なので、物理の結果は変わらない。
//  3) 器から飛び出した・斜めに立てかかった・止まらない等の異常は、別の初期値で計算し直す(描画前に捨てる)。
// 出目の決定(ホスト)と表示(この計算)は分離している。フリックの強さは軌跡だけを変え、出目の確率には関係しない。

export const HZ = 60, DT = 1 / HZ;
export const HALF = 0.5;               // サイコロの半辺(1辺=1)
export const ROUND = 0.09;             // 角の丸み
export const GRAVITY = -36;
export const MAX_T = 2.3;              // これより長く転がる軌跡は使わない(秒)
export const MIN_T = 1.35;
export const HOLD = 0.25;              // 止まってから記録しておく時間

// 器の形(半径 r, 高さ y)。描画とも共有する。内側の床は平ら、壁はなだらかに立ち上がる
export const BOWL = { floorR: 2.35, rimR: 4.25, rimY: 2.15, lip: 0.28, baseR: 2.6, baseY: -0.55, footY: -0.85 };
export const bowlInner = (n = 18) => {            // 床の端→縁までの内側の断面
  const p = [], { floorR, rimR, rimY } = BOWL;
  for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI / 2; p.push([floorR + (rimR - floorR) * (1 - Math.cos(a)) ** 0.85, rimY * Math.sin(a) ** 1.35]); }
  return p;
};

// 目 → サイコロ自身の座標での面の向き(向かい合う面の和は7)
export const FACE = { 1: [0, 1, 0], 6: [0, -1, 0], 2: [1, 0, 0], 5: [-1, 0, 0], 3: [0, 0, 1], 4: [0, 0, -1] };
const AXES = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];

/* ---------- 小さな数学 ---------- */
export const qmul = (a, b) => [
  a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1],
  a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
  a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3],
  a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
export const qrot = (q, v) => {           // q * v * q^-1
  const [x, y, z, w] = q, [vx, vy, vz] = v;
  const ix = w * vx + y * vz - z * vy, iy = w * vy + z * vx - x * vz, iz = w * vz + x * vy - y * vx, iw = -x * vx - y * vy - z * vz;
  return [ix * w + iw * -x + iy * -z - iz * -y, iy * w + iw * -y + iz * -x - ix * -z, iz * w + iw * -z + ix * -y - iy * -x];
};
const qnorm = q => { const l = Math.hypot(...q) || 1; return q.map(c => c / l); };
// 回転行列(3x3, 行優先)→ クォータニオン
const m2q = m => {
  const [a, b, c, d, e, f, g, h, i] = m, tr = a + e + i; let q;
  if (tr > 0) { const s = Math.sqrt(tr + 1) * 2; q = [(h - f) / s, (c - g) / s, (d - b) / s, s / 4]; }
  else if (a > e && a > i) { const s = Math.sqrt(1 + a - e - i) * 2; q = [s / 4, (b + d) / s, (c + g) / s, (h - f) / s]; }
  else if (e > i) { const s = Math.sqrt(1 + e - a - i) * 2; q = [(b + d) / s, s / 4, (f + h) / s, (c - g) / s]; }
  else { const s = Math.sqrt(1 + i - a - e) * 2; q = [(c + g) / s, (f + h) / s, s / 4, (d - b) / s]; }
  return qnorm(q);
};
// 立方体の対称回転24通り(符号付き置換行列のうち行列式+1)
export const CUBE_ROT = (() => {
  const out = [], perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
  for (const p of perms) for (let s = 0; s < 8; s++) {
    const m = Array(9).fill(0), sg = [s & 1 ? -1 : 1, s & 2 ? -1 : 1, s & 4 ? -1 : 1];
    for (let r = 0; r < 3; r++) m[r * 3 + p[r]] = sg[r];
    const det = m[0] * (m[4] * m[8] - m[5] * m[7]) - m[1] * (m[3] * m[8] - m[5] * m[6]) + m[2] * (m[3] * m[7] - m[4] * m[6]);
    if (det > 0) out.push({ m, q: m2q(m) });
  }
  return out;
})();
const mv = (m, v) => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];
const veq = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) < 1e-6;

// 姿勢 q のとき真上を向いているサイコロ自身の軸と、その傾き(1=真上)
export const upAxis = q => { let best = null, bd = -2; for (const a of AXES) { const d = qrot(q, a)[1]; if (d > bd) { bd = d; best = a; } } return { axis: best, dot: bd }; };
// 見た目に表示される最上面の目(見た目の姿勢 vq から)
export const topValue = vq => { let best = 0, bd = -2; for (const k of [1, 2, 3, 4, 5, 6]) { const d = qrot(vq, FACE[k])[1]; if (d > bd) { bd = d; best = k; } } return best; };
// 目 v を「いま上を向いている軸 up」へ持っていく対称回転の候補(4通り)
export const rotFor = (v, up) => CUBE_ROT.filter(r => veq(mv(r.m, FACE[v]), up));

/* ---------- 乱数(結果ではなく見た目の軌跡だけに使う) ---------- */
export const hashStr = s => { let h = 2166136261 >>> 0; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
export const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

// フリック入力の正規化(ホスト・端末の両方で使う。有限値・範囲チェック)
export const normFlick = v => {
  const a = String(v || '').split(',').map(Number);
  if (a.length !== 2 || !a.every(Number.isFinite)) return [0, -0.55];
  return a.map(x => Math.round(Math.max(-1, Math.min(1, x)) * 100) / 100);
};

/* ---------- 世界を作る ---------- */
const buildBowl = (R, world) => {
  const inner = bowlInner(18), seg = 40, verts = [], idx = [];
  const prof = [[0, 0], ...inner, [BOWL.rimR + BOWL.lip, BOWL.rimY + 0.04], [BOWL.rimR + BOWL.lip + 0.2, BOWL.rimY - 0.6]];
  for (let s = 0; s < seg; s++) { const a = s / seg * Math.PI * 2, c = Math.cos(a), si = Math.sin(a); for (const [r, y] of prof) verts.push(r * c, y, r * si); }
  const n = prof.length;
  for (let s = 0; s < seg; s++) { const s2 = (s + 1) % seg; for (let k = 0; k < n - 1; k++) { const a = s * n + k, b = s2 * n + k, c = s2 * n + k + 1, d = s * n + k + 1; idx.push(a, d, b, b, d, c); } }
  const body = world.createRigidBody(R.RigidBodyDesc.fixed());
  const cd = R.ColliderDesc.trimesh(new Float32Array(verts), new Uint32Array(idx)).setFriction(0.42).setRestitution(0.34);
  world.createCollider(cd, body);
  // 平らな床(三角形メッシュより安定)と、万一の落下用のテーブル
  world.createCollider(R.ColliderDesc.cuboid(BOWL.floorR + 0.4, 0.3, BOWL.floorR + 0.4).setTranslation(0, -0.3, 0).setFriction(0.45).setRestitution(0.3), body);
  world.createCollider(R.ColliderDesc.cuboid(40, 0.5, 40).setTranslation(0, BOWL.footY - 0.5, 0).setFriction(0.6).setRestitution(0.2), body);
};

// 1回分の試行。結果の妥当性も判定する
const trial = (R, seed, flick) => {
  const rand = mulberry(seed), world = new R.World({ x: 0, y: GRAVITY, z: 0 });
  world.timestep = DT;
  try {
    buildBowl(R, world);
    const bodies = [], cols = [];
    const [fx, fy] = flick, power = 0.85 + Math.min(1, Math.abs(fy) + Math.abs(fx) * 0.5) * 0.35;
    const side = (rand() - 0.5) * 1.6 + fx * 1.2;
    for (let i = 0; i < 3; i++) {
      // 手前の縁の上から、高く放り上げて器へ落とす
      const x = side * 0.7 + (i - 1) * 1.35 + (rand() - 0.5) * 0.2, y = 3.2 + i * 0.75 + rand() * 0.15, z = 3.9 + (rand() - 0.5) * 0.4;
      const q = qnorm([rand() - 0.5, rand() - 0.5, rand() - 0.5, rand() - 0.5]);
      const bd = R.RigidBodyDesc.dynamic().setTranslation(x, y, z).setRotation({ x: q[0], y: q[1], z: q[2], w: q[3] })
        .setLinvel((-x * 0.45 + fx * 1.1 + (rand() - 0.5) * 0.9), (13.2 + rand() * 1.6) * (0.92 + power * 0.1), (-3.6 - rand() * 1.0) * power)
        .setAngvel({ x: (rand() - 0.5) * 26, y: (rand() - 0.5) * 18, z: (rand() - 0.5) * 26 })
        .setLinearDamping(0.14).setAngularDamping(0.75).setCcdEnabled(true).setCanSleep(true);
      const b = world.createRigidBody(bd);
      const c = world.createCollider(R.ColliderDesc.roundCuboid(HALF - ROUND, HALF - ROUND, HALF - ROUND, ROUND).setDensity(1).setFriction(0.5).setRestitution(0.32), b);
      bodies.push(b); cols.push(c);
    }
    const colIdx = new Map(cols.map((c, i) => [c.handle, i]));
    const maxSteps = Math.round((MAX_T + HOLD) * HZ);
    const frames = new Float32Array(maxSteps * 21), events = [];
    const prevV = bodies.map(b => b.linvel()), prevW = bodies.map(b => b.angvel());
    let calm = 0, settled = -1, n = 0;
    for (let s = 0; s < maxSteps; s++) {
      world.step();
      let moving = false;
      for (let i = 0; i < 3; i++) {
        const b = bodies[i], t = b.translation(), r = b.rotation(), v = b.linvel(), w = b.angvel(), o = (s * 3 + i) * 7;
        frames[o] = t.x; frames[o + 1] = t.y; frames[o + 2] = t.z; frames[o + 3] = r.x; frames[o + 4] = r.y; frames[o + 5] = r.z; frames[o + 6] = r.w;
        if (!Number.isFinite(t.x + t.y + t.z + r.w)) return null;
        // 速度の急な変化 = 何かにぶつかった(重力分は除く)
        const dv = Math.hypot(v.x - prevV[i].x, v.y - prevV[i].y - GRAVITY * DT, v.z - prevV[i].z), dw = Math.hypot(w.x - prevW[i].x, w.y - prevW[i].y, w.z - prevW[i].z) * HALF;
        const imp = dv + dw * 0.35;
        if (imp > 1.1 && s > 2) {
          let other = 'bowl';
          world.contactPairsWith(cols[i], c2 => { if (colIdx.has(c2.handle)) other = 'die:' + colIdx.get(c2.handle); });
          events.push({ s, die: i, other, imp, x: t.x, y: t.y });
        }
        prevV[i] = v; prevW[i] = w;
        if (Math.hypot(v.x, v.y, v.z) > 0.08 || Math.hypot(w.x, w.y, w.z) > 0.15) moving = true;
      }
      n = s + 1;
      if (!moving && s > 10) { calm++; if (calm >= 8 && settled < 0) settled = s - 7; } else calm = 0;
      if (settled >= 0 && s - settled >= HOLD * HZ) break;
    }
    if (settled < 0) return { ok: false, why: 'not-settled' };
    const T = settled / HZ;
    if (T < MIN_T || T > MAX_T) return { ok: false, why: 'time' };
    // 最終姿勢の検査
    const last = n - 1, finals = [];
    for (let i = 0; i < 3; i++) {
      const o = (last * 3 + i) * 7, p = [frames[o], frames[o + 1], frames[o + 2]], q = [frames[o + 3], frames[o + 4], frames[o + 5], frames[o + 6]];
      const u = upAxis(q);
      if (Math.hypot(p[0], p[2]) > BOWL.floorR + 0.35) return { ok: false, why: 'off-floor' };
      if (Math.abs(p[1] - HALF) > 0.06) return { ok: false, why: 'stacked' };
      if (u.dot < 0.985) return { ok: false, why: 'cocked' };
      // 動いている途中で器の外へ出ていないか
      for (let s = 0; s < n; s++) { const k = (s * 3 + i) * 7, r = Math.hypot(frames[k], frames[k + 2]); if (frames[k + 1] < -0.2 || (r > BOWL.rimR + 0.6 && frames[k + 1] < BOWL.rimY + 0.3 && s > 6)) return { ok: false, why: 'escaped' }; }
      finals.push({ p, q, up: u.axis });
    }
    return { ok: true, frames: frames.slice(0, n * 21), n, settled, T, events, finals };
  } finally { world.free(); }
};

// 近い時刻の当たりをまとめる(30〜50msの同じ組み合わせは1回に)
const groupEvents = ev => {
  const out = [], win = Math.round(0.045 * HZ), lastAt = new Map();
  for (const e of ev) {
    const key = e.other.startsWith('die:') ? 'd' + Math.min(e.die, +e.other.slice(4)) + Math.max(e.die, +e.other.slice(4)) : 'b' + e.die;
    const prev = lastAt.get(key);
    if (prev && e.s - prev.s <= win) { if (e.imp > prev.imp) { prev.imp = e.imp; } continue; }
    const o = { s: e.s, t: e.s * DT, kind: key[0] === 'd' ? 'die' : 'bowl', imp: e.imp, x: e.x, y: e.y };
    lastAt.set(key, o); out.push(o);
  }
  return out;
};

// 公開:ロールの軌跡を作る。dice=[a,b,c] はホストが決めた目。失敗時は null(呼び出し側がCSS版に切り替える)
export const simulate = (R, key, dice, flick = [0, -0.55], tries = 40) => {
  const base = hashStr(String(key)), fl = normFlick(flick.join ? flick.join(',') : flick);
  for (let a = 0; a < tries; a++) {
    const r = trial(R, (base + Math.imul(a, 0x9E3779B1)) >>> 0, fl);
    if (!r || !r.ok) continue;
    const pick = mulberry(base ^ 0xA5A5);
    const rot = r.finals.map((f, i) => { const c = rotFor(dice[i], f.up); return c[Math.floor(pick() * c.length)].q; });
    return { n: r.n, settled: r.settled, T: r.T, frames: r.frames, rot, events: groupEvents(r.events), attempt: a, dice: [...dice] };
  }
  return null;
};

// i 番目のサイコロの s 歩目の見た目の姿勢(物理の姿勢 × 対称回転)
export const visualQuat = (sim, s, i) => { const o = (Math.min(s, sim.n - 1) * 3 + i) * 7, f = sim.frames; return qmul([f[o + 3], f[o + 4], f[o + 5], f[o + 6]], sim.rot[i]); };
