// チンチロ3D 本体(チンチロ画面でだけ遅延読み込みされる)
// app.js から create() → controller.sync(mount, enabled, shownAt) を画面更新ごとに呼ぶ。
// ホストから届くHTMLは innerHTML で丸ごと差し替わるので、Canvas は使い回し、
// 新しい mount 要素へ付け替えるだけにする(同じ投球を再生し直さない・音を重ねない)。
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, Mesh, Group, MeshPhysicalMaterial, MeshStandardMaterial,
  PlaneGeometry, LatheGeometry, Vector2, Vector3, Quaternion, CanvasTexture, SRGBColorSpace, RepeatWrapping,
  SpotLight, HemisphereLight, DirectionalLight, PCFShadowMap, ACESFilmicToneMapping, PMREMGenerator, CircleGeometry
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import RAPIER from '@dimforge/rapier3d-compat';
import { simulate, visualQuat, topValue, normFlick, HZ, DT, HALF, ROUND, BOWL, bowlInner } from './sim.js';
import { hit } from './audio.js';

const BG = 0x1a100b;
let rapierReady = null;
const initRapier = () => rapierReady || (rapierReady = RAPIER.init());

/* ---------- 素材(すべてこの場で描く独自素材) ---------- */
const PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
const faceCanvas = (v, bump) => {
  const S = 256, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d');
  if (bump) { x.fillStyle = '#fff'; x.fillRect(0, 0, S, S); }
  else { const g = x.createRadialGradient(S * .4, S * .35, S * .1, S / 2, S / 2, S * .75); g.addColorStop(0, '#fffdf8'); g.addColorStop(1, '#efe7d6'); x.fillStyle = g; x.fillRect(0, 0, S, S); }
  const one = v === 1, r = one ? S * 0.17 : S * 0.085;
  for (const p of PIPS[v]) {
    const cx = S * (0.24 + (p % 3) * 0.26), cy = S * (0.24 + Math.floor(p / 3) * 0.26);
    if (bump) { const g = x.createRadialGradient(cx, cy, 0, cx, cy, r * 1.15); g.addColorStop(0, '#000'); g.addColorStop(0.75, '#333'); g.addColorStop(1, '#fff'); x.fillStyle = g; }
    else { const g = x.createRadialGradient(cx - r * .25, cy - r * .3, r * .1, cx, cy, r); if (one) { g.addColorStop(0, '#d8343c'); g.addColorStop(1, '#8e121a'); } else { g.addColorStop(0, '#3a3633'); g.addColorStop(1, '#0d0c0b'); } x.fillStyle = g; }
    x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.fill();
  }
  const t = new CanvasTexture(c); if (!bump) t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return t;
};
const woodTexture = () => {
  const W = 512, c = document.createElement('canvas'); c.width = c.height = W; const x = c.getContext('2d');
  x.fillStyle = '#3a2215'; x.fillRect(0, 0, W, W);
  for (let i = 0; i < 4; i++) { x.fillStyle = i % 2 ? '#3f2617' : '#35200f'; x.fillRect(0, i * W / 4, W, W / 4); }
  for (let y = 0; y < W; y += 1) {
    const k = Math.sin(y * 0.09 + Math.sin(y * 0.013) * 4) * 0.5 + 0.5;
    x.fillStyle = `rgba(${20 + k * 30},${10 + k * 14},${4 + k * 6},${0.18 + k * 0.12})`; x.fillRect(0, y, W, 1);
  }
  for (let i = 0; i < 1400; i++) { x.fillStyle = `rgba(0,0,0,${Math.random() * 0.12})`; x.fillRect(Math.random() * W, Math.random() * W, 20 + Math.random() * 60, 1); }
  x.fillStyle = 'rgba(0,0,0,.55)'; for (let i = 1; i < 4; i++) x.fillRect(0, i * W / 4 - 1, W, 2);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(3, 3); t.anisotropy = 4; return t;
};

/* ---------- 器(陶器)の形 ---------- */
const bowlProfile = () => {
  const { rimR, rimY, lip, baseR, baseY, footY } = BOWL, pts = [], tag = [];
  const add = (r, y, k) => { pts.push(new Vector2(Math.max(0.001, r), y)); tag.push(k); };
  add(0, footY + 0.06, 'clay'); add(baseR * 0.62, footY + 0.06, 'clay'); add(baseR * 0.66, footY, 'clay'); add(baseR * 0.8, footY, 'clay'); add(baseR * 0.84, baseY - 0.05, 'clay');
  const n = 14;
  for (let i = 0; i <= n; i++) { const a = i / n; add(baseR * 0.84 + (rimR + lip - baseR * 0.84) * Math.sin(a * Math.PI / 2) ** 0.9, baseY + (rimY - 0.08 - baseY) * a ** 1.25, a > 0.86 ? 'band' : a > 0.78 ? 'line' : 'outer'); }
  add(rimR + lip * 0.75, rimY + 0.03, 'rim'); add(rimR + lip * 0.25, rimY + 0.05, 'rim');
  const inner = bowlInner(18).reverse();
  inner.forEach(([r, y], i) => add(r, y, i < 2 ? 'band' : i === 3 ? 'line' : 'inner'));
  add(BOWL.floorR * 0.55, 0, 'floor'); add(0, 0, 'floor');
  return { pts, tag };
};
const bowlTexture = tags => {
  const H = 512, c = document.createElement('canvas'); c.width = 8; c.height = H; const x = c.getContext('2d');
  const col = { clay: '#9c7b58', outer: '#e9e1d2', line: '#2f4a8a', band: '#22386f', rim: '#ddd3c2', inner: '#ebe3d4', floor: '#e7dece' };
  const n = tags.length;
  for (let i = 0; i < n - 1; i++) { const y0 = Math.floor(i / (n - 1) * H), y1 = Math.ceil((i + 1) / (n - 1) * H); x.fillStyle = col[tags[i + 1]] || '#fff'; x.fillRect(0, H - y1, 8, y1 - y0); }
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
};

const easeInOut = t => t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;

class Controller {
  constructor(opts) {
    this.o = opts; this.cache = new Map(); this.cur = null; this.raf = 0; this.dead = false; this.ever = false;
    const canvas = document.createElement('canvas'); canvas.className = 'c3-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    const r = new WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
    r.setPixelRatio(Math.min(1.5, window.devicePixelRatio || 1));
    r.shadowMap.enabled = true; r.shadowMap.type = PCFShadowMap;
    r.toneMapping = ACESFilmicToneMapping; r.toneMappingExposure = 0.92; r.outputColorSpace = SRGBColorSpace;
    r.setClearColor(BG, 1);
    this.r = r; this.canvas = canvas;
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); this.dead = true; this.o.onFail && this.o.onFail('context-lost'); });
    this.build();
    this.fps = { frames: 0, t0: 0, last: 0 };
  }
  build() {
    const s = this.scene = new Scene(); s.background = new Color(BG); s.fog = new Fog(BG, 19, 34);
    const pm = new PMREMGenerator(this.r); this.env = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose();
    s.environment = this.env; s.environmentIntensity = 0.32;
    this.cam = new PerspectiveCamera(33, 1, 0.5, 80);
    // 光:暖色のスポット(影)+弱い環境光
    const spot = new SpotLight(0xffcf94, 2.3, 0, 0.5, 0.75, 0); spot.position.set(-4, 17, 7.5); spot.target.position.set(0, 0, 0);
    spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024); spot.shadow.camera.near = 10; spot.shadow.camera.far = 30; spot.shadow.bias = -0.0004; spot.shadow.normalBias = 0.025; spot.shadow.radius = 4;
    s.add(spot, spot.target);
    s.add(new HemisphereLight(0xffe9cc, 0x2a170c, 0.42));
    const fill = new DirectionalLight(0xc8d4ff, 0.25); fill.position.set(6, 5, -4); s.add(fill);
    // 卓
    const table = new Mesh(new PlaneGeometry(60, 60), new MeshStandardMaterial({ map: woodTexture(), roughness: 0.62, metalness: 0 }));
    table.rotation.x = -Math.PI / 2; table.position.y = BOWL.footY; table.receiveShadow = true; s.add(table);
    // 器
    const { pts, tag } = bowlProfile();
    const bowl = new Mesh(new LatheGeometry(pts, 72), new MeshPhysicalMaterial({ map: bowlTexture(tag), roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.12, envMapIntensity: 1 }));
    bowl.castShadow = true; bowl.receiveShadow = true; s.add(bowl);
    // 床の中央にうっすら焼きムラ(陰影を読みやすくする)
    const spotTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); const g = x.createRadialGradient(64, 64, 4, 64, 64, 64); g.addColorStop(0, 'rgba(150,110,70,.22)'); g.addColorStop(1, 'rgba(160,120,80,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); const t = new CanvasTexture(c); return t; })();
    const floorTint = new Mesh(new CircleGeometry(BOWL.floorR * 1.05, 48), new MeshStandardMaterial({ map: spotTex, transparent: true, depthWrite: false, roughness: 0.4 }));
    floorTint.rotation.x = -Math.PI / 2; floorTint.position.y = 0.004; floorTint.receiveShadow = true; s.add(floorTint);
    // サイコロ(BoxGeometry の面の順番 +X,-X,+Y,-Y,+Z,-Z → 目 2,5,1,6,3,4。向かい合う面の和は7)
    const geo = new RoundedBoxGeometry(HALF * 2, HALF * 2, HALF * 2, 4, ROUND);
    const mats = [2, 5, 1, 6, 3, 4].map(v => new MeshPhysicalMaterial({ map: faceCanvas(v, false), bumpMap: faceCanvas(v, true), bumpScale: 2.2, roughness: 0.32, clearcoat: 0.55, clearcoatRoughness: 0.25 }));
    this.dice = [0, 1, 2].map(() => { const m = new Mesh(geo, mats); m.castShadow = true; m.receiveShadow = true; s.add(m); return m; });
    this.camPos = new Vector3(); this.camLook = new Vector3(); this.tmpQ = new Quaternion(); this.tmpV = new Vector3();
  }
  // 視点:投げる時の斜め視点(A)と、目が読める視点(B)
  views(aspect) {
    const k = Math.max(1, 0.92 / aspect);
    return {
      A: { pos: new Vector3(0, 10.2 * k, 12.6 * k), look: new Vector3(0, 0.2, 0.2) },
      B: { pos: new Vector3(0, 16.1 * k, 6.9 * k), look: new Vector3(0, 0, 0.3) }
    };
  }
  getSim(key, dice, fl) {
    const k = key + '|' + dice.join(''); if (this.cache.has(k)) return this.cache.get(k);
    const sim = simulate(RAPIER, key, dice, fl);
    this.cache.set(k, sim); if (this.cache.size > 10) this.cache.delete(this.cache.keys().next().value);
    return sim;
  }
  resize(w, h) {
    if (!w || !h || (w === this.w && h === this.h)) return;
    this.w = w; this.h = h; this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
    this.v = this.views(w / h); if (this.cur) this.cur.B = null;
  }
  // 画面更新ごとに呼ばれる。true なら3D表示中(CSS版のサイコロを隠す)
  sync(mount, enabled, shownAt) {
    if (this.dead || !enabled || !mount) { this.detach(); return false; }
    clearTimeout(this.disposeT); this.disposeT = 0;
    const key = mount.dataset.c3key, st = mount.dataset.c3st, dice = String(mount.dataset.c3d || '1,3,5').split(',').map(Number);
    if (dice.length !== 3 || !dice.every(v => v >= 1 && v <= 6)) return false;
    const el = Math.max(0, (+mount.dataset.c3el || 0) + (performance.now() - (shownAt || performance.now())));
    const fl = normFlick(mount.dataset.c3fl);
    // 初めて有効になった時に投球の途中なら、その投球はCSS版のまま(途中で見た目を差し替えない)
    if (!this.ever && st === 'roll' && !(this.cur && this.cur.key === key) && el > 220) return false;
    if (!this.cur || this.cur.key !== key) {
      const sim = this.getSim(key, dice, fl);
      if (!sim) { return false; }
      const now = performance.now();
      if (st === 'roll' && el < sim.settled * DT * 1000 + 300) {
        this.cur = { key, sim, start: now - el, play: true, revealed: false, evI: 0 };
        while (this.cur.evI < sim.events.length && sim.events[this.cur.evI].t * 1000 < el - 60) this.cur.evI++;
        this.cur.from = this.lastLook ? { pos: this.cam.position.clone(), look: this.lastLook.clone() } : null;
      } else {
        this.cur = { key, sim, start: now - sim.n * DT * 1000, play: false, revealed: true, evI: sim.events.length };
        this.camSnap = true;
      }
    }
    this.ever = true;
    const stage = mount.closest('.chin-stage'), bowl = mount.closest('.chin-bowl');
    if (this.canvas.parentNode !== mount) mount.appendChild(this.canvas);
    stage && stage.classList.add('c3-on'); bowl && bowl.classList.add('c3-on');
    // 古い効果音(擬似ガラガラ)は鳴らさない。結果音は止まってから鳴らす
    stage && stage.querySelectorAll('i[data-sfx="dice"]').forEach(e => e.remove());
    if (!this.cur.revealed) {
      stage && stage.classList.add('c3-wait');
      stage && stage.querySelectorAll('i[data-sfx="chinHit"],i[data-sfx="chinStop"]').forEach(e => { this.cur.cue = { k: e.dataset.sfx, sid: e.dataset.sid }; this.o.markPlayed && this.o.markPlayed(e.dataset.sid); e.remove(); });
    }
    this.resize(mount.clientWidth, mount.clientHeight);
    this.kick();
    return true;
  }
  detach() {
    if (this.canvas.parentNode) this.canvas.parentNode.removeChild(this.canvas);
    cancelAnimationFrame(this.raf); this.raf = 0;
    if (!this.disposeT && !this.dead) this.disposeT = setTimeout(() => this.o.onIdle && this.o.onIdle(), 10000);  // 1台モードの受け渡し中は作り直さない
  }
  kick() { if (!this.raf) { this.raf = requestAnimationFrame(t => this.frame(t)); } }
  frame(now) {
    this.raf = 0; if (this.dead || !this.cur || !this.canvas.parentNode) return;
    const c = this.cur, sim = c.sim, motion = this.o.motion ? this.o.motion() : 'full';
    const t = this.frozen != null ? this.frozen : Math.max(0, (performance.now() - c.start) / 1000), s = t * HZ, s0 = Math.min(Math.floor(s), sim.n - 1), s1 = Math.min(s0 + 1, sim.n - 1), a = Math.min(1, s - s0);
    for (let i = 0; i < 3; i++) {
      const f = sim.frames, o0 = (s0 * 3 + i) * 7, o1 = (s1 * 3 + i) * 7, m = this.dice[i];
      m.position.set(f[o0] + (f[o1] - f[o0]) * a, f[o0 + 1] + (f[o1 + 1] - f[o0 + 1]) * a, f[o0 + 2] + (f[o1 + 2] - f[o0 + 2]) * a);
      const q0 = visualQuat(sim, s0, i), q1 = visualQuat(sim, s1, i);
      m.quaternion.set(...q0); this.tmpQ.set(...q1); m.quaternion.slerp(this.tmpQ, a);
    }
    // 衝突音(実際の当たりの時刻・強さ・位置)
    const ac = this.o.audio ? this.o.audio() : null;
    while (c.evI < sim.events.length && sim.events[c.evI].t <= t) { const e = sim.events[c.evI++]; if (c.play && t - e.t < 0.12) try { if (ac && ac.state === 'running') this.hits = (this.hits || 0) + 1; hit(ac, e); } catch (_) { } }
    // カメラ:投球中は軽く追従、止まったら目が読める角度へ
    const settleT = sim.settled * DT, v = this.v || this.views(1);
    if (!c.B) { // 止まった3個の中心に寄って、目が読める視点
      const f = sim.frames, L = (sim.n - 1) * 21; let cx = 0, cz = 0; for (let i = 0; i < 3; i++) { cx += f[L + i * 7] / 3; cz += f[L + i * 7 + 2] / 3; }
      const k = Math.max(1, 0.92 / (this.cam.aspect || 1)), look = new Vector3(cx * 0.8, 0.3, cz * 0.8);
      c.B = { look, pos: look.clone().add(new Vector3(0, 11.4 * k, 4.9 * k)) };
    }
    const B = c.B;
    let pos, look;
    // 演出カット:①投げる →(頂点の手前で)②卓の高さから見上げる →(頂点を過ぎたら)③上から見下ろす:落ちる・器に当たる・はねる・転がる → ④止まったら目を読む視点へ
    if (!c.shots) {
      const f = sim.frames; let best = -1, ta = 0;
      for (let st = 0; st < sim.n; st++) { const y = (f[st * 21 + 1] + f[st * 21 + 8] + f[st * 21 + 15]) / 3; if (y > best) { best = y; ta = st * DT; } }
      const land = sim.events.find(e => e.kind === 'bowl' && e.t > ta);
      const side = (c.key.length + Math.round(best * 10)) % 2 ? 1 : -1;
      c.shots = { t1: Math.max(0.18, ta - 0.24), t2: ta + 0.22, tl: land ? land.t : ta + 0.5, imp: land ? land.imp : 0, peak: best, side };
    }
    const sh = c.shots, cine = motion === 'full' && sh.peak > 4.5;
    if (this.camSnap || !c.play) { pos = B.pos; look = B.look; this.camSnap = false; }
    else if (cine && t >= sh.t1 && t < sh.t2) {
      // ② 見上げる:卓すれすれの低い位置から、宙を舞うサイコロを追う
      const m = this.dice.reduce((a, d) => a.add(d.position), new Vector3()).multiplyScalar(1 / 3);
      pos = this.tmpV.set(sh.side * 4.4, BOWL.footY + 0.85, 7.0); look = m;
    } else {
      const k = t < settleT ? 0 : easeInOut(Math.min(1, (t - settleT) / (motion === 'lite' ? 0.35 : 0.6)));
      const cx = (this.dice[0].position.x + this.dice[1].position.x + this.dice[2].position.x) / 3, cz = (this.dice[0].position.z + this.dice[1].position.z + this.dice[2].position.z) / 3;
      let aPos = v.A.pos, aLook = v.A.look, follow = motion === 'lite' ? 0 : 0.18 * (1 - k), useLift = true;
      if (cine && t >= sh.t2) {
        // ③ 上から:落ちてくるサイコロを器ごと見下ろし、転がる間にゆっくり寄る
        const u = easeInOut(Math.min(1, (t - sh.t2) / Math.max(0.3, settleT - sh.t2)));
        aPos = new Vector3(-sh.side * 1.6, 15.8, 6.6).lerp(new Vector3(-sh.side * 0.9, 13.2, 5.6), u); aLook = new Vector3(0, 0.3, 0.35);
        follow = 0.1 * (1 - k); useLift = false;
      }
      pos = this.tmpV.copy(aPos).lerp(B.pos, k); pos.x += cx * follow; pos.z += cz * follow * 0.5;
      look = aLook.clone().lerp(B.look, k); look.x += cx * follow; look.z += cz * follow * 0.6;
      if (useLift) { // 高く放り上げた時は、視線を上げてサイコロを画面から外さない
        const top = Math.max(this.dice[0].position.y, this.dice[1].position.y, this.dice[2].position.y), lift = Math.max(0, top - 2.6) * (1 - k);
        look.y += lift * 0.55; pos.y += lift * 0.35; pos.z += lift * 0.25;
      }
      // 器に当たった瞬間の小さな揺れ
      if (cine && t >= sh.tl && t < sh.tl + 0.2) { const a = Math.min(0.16, sh.imp * 0.012) * (1 - (t - sh.tl) / 0.2); pos.x += Math.sin(t * 90) * a; pos.y += Math.cos(t * 77) * a * 0.6; }
    }
    if (c.play && c.from && t < 0.3 && !(cine && t >= sh.t1)) { const e = easeInOut(t / 0.3); pos = c.from.pos.clone().lerp(pos, e); look = c.from.look.clone().lerp(look, e); }
    this.cam.position.copy(pos); this.cam.lookAt(look); this.lastLook = (this.lastLook || new Vector3()).copy(look);
    this.r.render(this.scene, this.cam);
    // FPS 計測(テスト・報告用)
    const F = this.fps; if (c.play && t < settleT) { if (!F.t0) F.t0 = now; F.frames++; F.last = now; }
    // 止まって 約350ms 後に役を見せる
    if (!c.revealed && t >= settleT + 0.35) {
      c.revealed = true; c.play = t < settleT + 0.8 ? c.play : false;
      document.querySelectorAll('.chin-stage.c3-wait').forEach(e => e.classList.remove('c3-wait'));
      if (c.cue) { if (t < settleT + 1.2) this.o.sfx && this.o.sfx(c.cue.k); c.cue = null; }
      if (F.t0 && F.last > F.t0) { this.lastFps = Math.round((F.frames - 1) / ((F.last - F.t0) / 1000)); window.__c3fps = this.lastFps;
        // 遅い端末では解像度を下げる(見た目より手触りを優先)
        if (this.lastFps < 34 && this.r.getPixelRatio() > 1) { this.r.setPixelRatio(1); this.w = 0; }
      } F.t0 = 0; F.frames = 0;
    }
    const camDone = !c.play || t >= settleT + 0.7;
    if (c.play && t < 0.35) { this.kick(); return; }
    if (!(c.revealed && camDone && t >= sim.n * DT)) this.kick();
  }
  freeze(t) { this.frozen = t; this.kick(); }  // テスト用:任意の時刻の静止画
  dispose() {
    this.dead = true; cancelAnimationFrame(this.raf); clearTimeout(this.disposeT);
    this.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); const m = o.material; (Array.isArray(m) ? m : m ? [m] : []).forEach(x => { for (const k of ['map', 'bumpMap']) x[k] && x[k].dispose(); x.dispose(); }); });
    this.env && this.env.dispose();
    this.r.dispose(); try { this.r.forceContextLoss(); } catch (_) { }
    if (this.canvas.parentNode) this.canvas.parentNode.removeChild(this.canvas);
    this.cache.clear();
  }
  info() { return { fps: this.lastFps || null, hits: this.hits || 0, dpr: this.r.getPixelRatio(), top: this.dice.map(m => topValue([m.quaternion.x, m.quaternion.y, m.quaternion.z, m.quaternion.w])), playing: !!(this.cur && this.cur.play && !this.cur.revealed), cur: this.cur && { key: this.cur.key, T: this.cur.sim.T, attempt: this.cur.sim.attempt, dice: this.cur.sim.dice, events: this.cur.sim.events.length } }; }
}

export async function create(opts = {}) {
  const probe = document.createElement('canvas');
  const gl = probe.getContext('webgl2') || probe.getContext('webgl');
  if (!gl) throw new Error('no-webgl');
  try { gl.getExtension('WEBGL_lose_context')?.loseContext(); } catch (_) { }
  await initRapier();
  return new Controller(opts);
}
export { simulate, visualQuat };
