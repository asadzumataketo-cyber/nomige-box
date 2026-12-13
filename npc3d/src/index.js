// NPC潜伏戦:画面・操作・通信をまとめる本体。NPC潜伏戦の画面になったときだけ読み込まれる。
// ホスト:ゲームの中身(Sim)をこの端末で動かし、全員の状態を毎秒12回ほど配る。ゲスト:自分の操作を送り、届いた状態を滑らかに描く。
// 自分の動きはゲスト側でも先に計算して(予測)、遅れを感じさせない。
import { Sim, RULE, STAGES, DT, SCORE, pushOut } from './sim.js';
import { UI } from './ui.js';
import { World } from './scene.js';
import { View2D } from './view2d.js';

const SNAP_MS = 80;            // 配る間隔(ホスト→ゲスト)。人数が多いときは広げる
const IN_MS = 66;              // 操作を送る間隔(ゲスト→ホスト)

export function create(o) {
  let ui = null, view = null, is3d = false, mount = null, raf = 0, last = 0, ro = null, hostTimer = 0;
  let mode = null, sim = null, st = STAGES.tavern, looks = null, me = -1, myPid = null, guests = [], buf = [], frozen = 0;
  let pred = { x: 0, z: 0, yaw: 0, ok: false }, lastEv = 0, sc = 0, ds = 1, cg = 0, sn = 0, T = -3, lastAt = 0, fps = 0, ema = .016, lowN = 0, scaleF = 1;
  let acc = 0, hlast = 0, stepN = 0, snapAt = 0, sentIn = '', sentInAt = 0, needAt = 0, ended = false, endAt = 0, cdShown = null, toasted = false, lunge = 0, amb = null, showAim = 0;
  const now = () => performance.now();
  const snapEvery = () => Math.max(SNAP_MS, guests.length > 6 ? 100 : 0);

  /* ---------- 見た目の用意 ---------- */
  const mkUI = () => { if (ui) return; ui = new UI({ quit: (o.canQuit ? o.canQuit() : true) ? o.quit : null, hit() { lunge = .3; o.sfx && o.sfx('npHit'); sendIn(true); }, emo() { sendIn(true); }, change() { sendIn(); } }); };
  const freshCanvas = () => { const old = ui.root.querySelector('.np-cv'), c = document.createElement('canvas'); c.className = 'np-cv'; old.replaceWith(c); ui.cv = c; return c; };
  const mkView = () => {
    if (!ui || !looks) return; const want3 = o.motion && o.motion() !== 'off';
    if (view && is3d === want3) return; if (view) { try { view.dispose() } catch (e) {} view = null; }
    const c = freshCanvas();
    if (want3) { try { view = new World(c, st, looks, { low: (navigator.hardwareConcurrency || 4) <= 4 }); is3d = true; } catch (e) { console.warn('npc3d: WebGL', e); view = null; } }
    if (!view) { const c2 = freshCanvas(); view = new View2D(c2, st, looks); is3d = false; }
    view.me = me; fit();
  };
  const fit = () => { if (!view || !mount) return; const w = Math.max(2, mount.clientWidth), h = Math.max(2, mount.clientHeight); view.resize(w, h); };
  const sync = (m, ok) => {
    if (!m) { mount = null; stopRaf(); if (ro) { ro.disconnect(); ro = null; } if (ui) ui.active = false; return true; }
    mkUI(); mount = m; if (ui.root.parentNode !== m) m.appendChild(ui.root); ui.active = true;
    if (ro) ro.disconnect(); try { ro = new ResizeObserver(fit); ro.observe(m); } catch (e) {}
    mkView(); startRaf(); return true;
  };
  const startRaf = () => { if (raf) return; last = now(); const f = t => { raf = requestAnimationFrame(f); tick(); }; raf = requestAnimationFrame(f); };
  const stopRaf = () => { if (raf) cancelAnimationFrame(raf); raf = 0; };

  /* ---------- 通信 ---------- */
  const sendIn = force => {
    if (!ui || mode !== 'guest') return; const i = ui.in, q = v => Math.round(v * 20) / 20, m = { t: 'np', k: 'in', x: q(i.x), z: q(i.z), dash: i.dash, cq: ui.cq, eq: ui.eq }, key = JSON.stringify(m), t = now();
    if (!force && key === sentIn && t - sentInAt < 250) return; if (!force && t - sentInAt < IN_MS) return;
    sentIn = key; sentInAt = t; nIn++; o.sendHost(m);
  };
  const initMsg = pid => ({ t: 'np', k: 'i', stage: st.id, looks, me: sim.owner[pid], v: 1 });
  const sendInit = pid => { try { o.send(pid, initMsg(pid)); } catch (e) {} };
  const broadcast = () => {
    const s = sim.snap(); for (const pid of guests) { const c = sim.chars[sim.owner[pid]]; if (!c) continue; o.send(pid, { t: 'np', k: 's', ...forChar(s, sim.owner[pid]), sc: c.score, ds: +(c.dashLeft / RULE.dashMax).toFixed(2), cg: +Math.max(0, c.caught).toFixed(1), sn: +Math.max(0, c.stun).toFixed(1) }); }
  };
  // 「空振り」「乾杯成功」の通知は、した本人にだけ見せる(全員に配ると、その人物がプレイヤーだとバレるため)
  const forChar = (s, ci) => ({ ...s, ev: (s.ev || []).filter(e => (e.k !== 'whiff' && e.k !== 'mimic') || e.c === ci) });
  const decode = s => s.c.map(a => ({ x: a[0] / 100, z: a[1] / 100, yaw: a[2] / 100, f: a[3] }));
  let nSnap = 0, nIn = 0; const push = (snap, extra) => { nSnap++; buf.push({ at: now(), snap, c: decode(snap), ...extra }); if (buf.length > 14) buf.shift(); };

  /* ---------- ホスト ---------- */
  const hostStart = cfg => {
    stop(); mode = 'host'; myPid = cfg.myPid; guests = cfg.guests || []; ended = false; lastEv = 0; toasted = false; cdShown = null; buf = [];
    sim = new Sim({ stage: 'tavern', players: cfg.players, seed: cfg.seed }); st = sim.st; looks = sim.chars.map(c => c.look); me = sim.owner[myPid]; pred.ok = false;
    guests.forEach(sendInit); mkUI(); mkView(); if (view) view.me = me; acc = 0; hlast = now(); stepN = 0; snapAt = 0;
    hostTimer = setInterval(hostLoop, 16); startAmb();
  };
  const hostLoop = () => {
    if (!sim) return; const t = now(); acc = Math.min(.3, acc + (t - hlast) / 1000); hlast = t;
    while (acc >= DT && !sim.over) {
      if (ui && me >= 0) sim.input(myPid, { x: ui.in.x, z: ui.in.z, dash: ui.in.dash, cq: ui.cq, eq: ui.eq });
      sim.step(); acc -= DT; const c = sim.chars[me]; push(forChar(sim.snap(), me), { sc: c ? c.score : 0, ds: c ? c.dashLeft / RULE.dashMax : 1, cg: c ? Math.max(0, c.caught) : 0, sn: c ? Math.max(0, c.stun) : 0 });
    }
    if (acc >= DT && sim.over) acc = 0;
    if (t - snapAt >= snapEvery()) { snapAt = t; broadcast(); }
    if (sim.over && !ended) { ended = true; endAt = t; broadcast(); }
    if (ended && t - endAt > 2600 && !ended.done) { ended = { done: 1 }; clearInterval(hostTimer); hostTimer = 0; o.onEnd && o.onEnd(sim.result); }
  };
  const hostInput = (pid, m) => { if (mode === 'host' && sim && m) { if (m.k === 'need') sendInit(pid); else if (m.k === 'in') sim.input(pid, m); } };
  const hostAddGuest = pid => { if (!guests.includes(pid)) guests.push(pid); };

  /* ---------- ゲスト ---------- */
  const guestMsg = m => {
    if (!m || mode === 'host') return;
    if (m.k === 'i') { if (mode !== 'guest' || !looks) { mode = 'guest'; ended = false; lastEv = 0; toasted = false; cdShown = null; buf = []; } looks = m.looks; me = m.me; st = STAGES[m.stage] || st; pred.ok = false; if (ui) { mkView(); if (view) view.me = me; fit(); } return; }
    if (m.k === 's') { if (mode !== 'guest') mode = 'guest'; push(m, { sc: m.sc, ds: m.ds, cg: m.cg, sn: m.sn }); }
  };
  const guestBegin = () => { if (mode !== 'guest') { mode = 'guest'; looks = null; buf = []; sim = null; } mkUI(); needAt = 0; };

  /* ---------- 毎フレーム ---------- */
  const lerpA = (a, b, t) => { let d = ((b - a + 9.4248) % 6.2832) - 3.1416; return a + d * t; };
  const sample = (delay) => {
    if (!buf.length) return null; const rt = now() - delay;
    let a = buf[0], b = buf[0]; for (let k = buf.length - 1; k >= 0; k--) if (buf[k].at <= rt) { a = buf[k]; b = buf[Math.min(buf.length - 1, k + 1)]; break; }
    if (rt < buf[0].at) { a = b = buf[0]; }
    const span = b.at - a.at, t = span > 1 ? Math.min(1, Math.max(0, (rt - a.at) / span)) : 1;
    return { chars: a.c.map((p, k) => { const q = b.c[k] || p; return { x: p.x + (q.x - p.x) * t, z: p.z + (q.z - p.z) * t, yaw: lerpA(p.yaw, q.yaw, t), f: t > .5 ? q.f : p.f }; }), latest: buf[buf.length - 1] };
  };
  const tick = () => {
    const t = now(); let dt = Math.min(.1, (t - last) / 1000); last = t; if (frozen > t) return; if (!ui) return;
    ema += (dt - ema) * .05; fps = 1 / ema;
    if (mode === 'guest' && !looks && t - needAt > 1000) { needAt = t; o.sendHost({ t: 'np', k: 'need' }); }
    ui.wait(mode === 'guest' && (!looks || !buf.length));
    if (!view || !buf.length || me < 0) { if (view && looks) view.frame(dt, { chars: looks.map(() => ({ x: 0, z: 0, yaw: 0, f: 0 })), me, dk: 0 }); return; }
    if (mode === 'guest') sendIn();
    const sm = sample(mode === 'host' ? 40 : 110); if (!sm) return; const L = sm.latest, S = { chars: sm.chars, me, dk: L.snap.dk, ts: L.snap.ts, aim: 0 };
    T = L.snap.T + (mode === 'host' ? Math.min(.05, (t - L.at) / 1000) : Math.min(.15, (t - L.at) / 1000)); sc = L.sc; ds = L.ds; cg = L.cg; sn = L.sn;
    // 自分の動き:ゲストは先に計算して見せる(サーバーの位置とのずれが大きければ引き戻す)
    const mine = S.chars[me], sv = L.c[me];
    if (mine && sv) {
      if (lunge > 0) { lunge -= dt; mine.f |= 64; }
      if (mode === 'guest') {
        const i = ui.in, busy = sv.f & (8 | 16 | 32 | 4) || T < 0;
        if (!pred.ok || busy) { pred.x = sv.x; pred.z = sv.z; pred.yaw = sv.yaw; pred.ok = true; }
        else { const m = Math.hypot(i.x, i.z); if (m > .05) { const dash = i.dash && ds > .02 && m > .3, sp = (dash ? RULE.dash : RULE.walk) * Math.min(1, m * 1.15), ang = Math.atan2(i.x, -i.z); pred.yaw = lerpA(pred.yaw, ang, Math.min(1, 13 * dt / Math.max(.01, Math.abs(((ang - pred.yaw + 9.4248) % 6.2832) - 3.1416)))); pred.x += i.x / m * sp * dt; pred.z += i.z / m * sp * dt; pushOut(st, pred, RULE.radius); }
          const ex = sv.x - pred.x, ez = sv.z - pred.z, d = Math.hypot(ex, ez); if (d > 1.1) { pred.x = sv.x; pred.z = sv.z; } else if (d > .3) { const k = Math.min(1, dt * 3); pred.x += ex * k; pred.z += ez * k; } }
        mine.x = pred.x; mine.z = pred.z; mine.yaw = pred.yaw; if (!busy && Math.hypot(i.x, i.z) > .05 && i.dash && ds > .02) mine.f |= 2;
      }
      S.aim = T >= 0 && Math.abs(T) < 999 && ui.root.querySelector('.np-hit.on') ? 1 : 0;
    }
    // 出来事
    for (const e of L.snap.ev || []) { if (e.id <= lastEv) continue; lastEv = e.id; onEvent(e, S); }
    // HUD
    ui.time(Math.min(RULE.dur, Math.max(0, RULE.dur - T))); ui.score(sc); ui.dashBar(ds);
    if (T < 0) { const n = Math.ceil(-T); if (cdShown !== n) { cdShown = n; ui.count(String(n)); o.sfx && o.sfx('npTick'); } ui.tip(true); }
    else if (T < .9) { if (cdShown !== 'go') { cdShown = 'go'; ui.count('スタート！'); o.sfx && o.sfx('npGo'); } } else { if (cdShown !== 'x') { cdShown = 'x'; ui.count(null); } ui.tip(T < 9); }
    if (T >= RULE.dur - .05) { if (cdShown !== 'end') { cdShown = 'end'; ui.banner('終了！', 3000, 'end'); ui.status(''); o.sfx && o.sfx('npEnd'); } }
    else if (cg > 0) ui.status(`つかまった… ${Math.ceil(cg)}秒で復帰`, 'caught'); else if (sn > 0) ui.status('固まった！', 'stun'); else ui.status('');
    ui.dim(view && S.dk ? 1 : 0); if (amb) amb.dark(S.dk);
    if (is3d) { view.frame(dt, S); const sf = adapt(dt); if (sf) fit(); } else view.frame(dt, S);
  };
  const adapt = dt => { // 重い端末では解像度を段階的に下げる
    if (!is3d || !view.r) return false; if (ema > .036) lowN++; else lowN = Math.max(0, lowN - 1);
    if (lowN > 100 && scaleF > .6) { scaleF -= .2; lowN = 0; view.r.setPixelRatio(Math.max(.5, (window.devicePixelRatio || 1) * scaleF * .7)); return true; } return false; };
  const onEvent = (e, S) => {
    if (view) view.event(e, e.c === me);
    const mineHit = e.c === me, victim = e.v === me, sfx = k => o.sfx && o.sfx(k);
    if (e.k === 'catch') { if (mineHit) { ui.pop(`+${SCORE.catch}`, 'good'); sfx('npCatch'); o.buzz && o.buzz('heavy'); } else if (victim) { ui.pop('つかまった！', 'bad'); sfx('npCaught'); o.buzz && o.buzz('heavy'); } else if (nearMe(e, S)) sfx('npCatchFar'); }
    else if (e.k === 'wrong') { if (mineHit) { ui.pop(`${SCORE.wrong}`, 'bad'); sfx('npWrong'); o.buzz && o.buzz('heavy'); } else if (nearMe(e, S)) sfx('npWrongFar'); }
    else if (e.k === 'whiff') { if (mineHit) sfx('npMiss'); }
    else if (e.k === 'mimic') { if (mineHit) { ui.pop(`+${SCORE.mimic} 乾杯！`, 'good'); sfx('npMimic'); } }
    else if (e.k === 'toast') { ui.banner('乾杯タイム！\n乾杯ボタンで みんなに合わせよう', 3600, 'toast'); sfx('npToast'); }
    else if (e.k === 'dark') { ui.banner('停電！\n動くとバレる、じっとしよう', 3200, 'dark'); sfx('npDark'); }
  };
  const nearMe = (e, S) => { const m = S.chars[me]; return m && Math.hypot((e.x || 0) - m.x, (e.z || 0) - m.z) < 6; };

  /* ---------- 酒場のざわめき ---------- */
  const startAmb = () => {
    if (amb) return; const ac = o.audio && o.audio(); if (!ac) return;
    try {
      const len = ac.sampleRate * 2, b = ac.createBuffer(1, len, ac.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < len; i++) { l = l * .96 + (Math.random() * 2 - 1) * .04; d[i] = l * 4; }
      const src = ac.createBufferSource(); src.buffer = b; src.loop = true; const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900; const g = ac.createGain(); g.gain.value = .0001; src.connect(f); f.connect(g); g.connect(ac.destination); src.start(); g.gain.linearRampToValueAtTime(.09, ac.currentTime + 1.5);
      const lfo = setInterval(() => { try { g.gain.linearRampToValueAtTime(.06 + Math.random() * .05, ac.currentTime + .8); } catch (e) {} }, 900);
      amb = { dark(d) { try { f.frequency.linearRampToValueAtTime(d ? 260 : 900, ac.currentTime + .3); } catch (e) {} }, stop() { clearInterval(lfo); try { g.gain.linearRampToValueAtTime(.0001, ac.currentTime + .4); setTimeout(() => { try { src.stop(); } catch (e) {} }, 500); } catch (e) {} } };
    } catch (e) { amb = null; }
  };

  const stop = () => { if (hostTimer) clearInterval(hostTimer); hostTimer = 0; sim = null; mode = null; buf = []; looks = null; me = -1; guests = []; ended = false; if (amb) { amb.stop(); amb = null; } if (ui) { ui.count(null); ui.status(''); ui.el.banner.hidden = true; ui.dim(0); } cdShown = null; lastEv = 0; };
  const dispose = () => { stop(); stopRaf(); try { view && view.dispose(); } catch (e) {} view = null; if (ui) ui.dispose(); ui = null; if (ro) ro.disconnect(); };
  return {
    sync, hostStart, hostInput, hostAddGuest, guestMsg, guestBegin, stop, dispose,
    get running() { return !!mode; }, get mode() { return mode; },
    freeze(ms) { frozen = now() + ms; },
    info() { const L = buf.length ? buf[buf.length - 1] : null, m = L && L.c[me]; return { x: m ? m.x : null, z: m ? m.z : null, yaw: m ? m.yaw : null, f: m ? m.f : null, events: sim ? sim.events.map(e => ({ k: e.k, t: e.t })) : null, snaps: nSnap, ins: nIn, mode, is3d, T, me, sc, fps: Math.round(fps), chars: buf.length ? buf[buf.length - 1].c.length : 0, hasUI: !!ui, over: !!(sim && sim.over), result: sim && sim.result, scaleF }; },
    _sim: () => sim
  };
}
