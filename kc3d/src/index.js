// KING'S CUP 3D(KING'S CUP の画面でだけ遅延読み込み)
// 黒と深緑のカジノテーブル、金の縁、中央に黄金のカップ、まわりに52枚のトランプ。
// 操作:左右スワイプでカードの輪を回す/カードをタップで選ぶ/選んだカードをもう一度タップで引く。
// 画面の中身(HTML)はホストから丸ごと差し替わるので、Canvas は使い回して取り付け先だけ移す。
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, Mesh, Group, MeshPhysicalMaterial, MeshStandardMaterial, MeshBasicMaterial,
  CircleGeometry, LatheGeometry, BoxGeometry, TorusGeometry, SphereGeometry, PlaneGeometry, Vector2, Vector3, Quaternion, Euler, CanvasTexture, SRGBColorSpace,
  SpotLight, HemisphereLight, PointLight, PCFShadowMap, ACESFilmicToneMapping, PMREMGenerator, Raycaster, BufferGeometry, Float32BufferAttribute,
  Points, PointsMaterial, AdditiveBlending, RepeatWrapping, Sprite, SpriteMaterial
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const RANK = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'], SUIT = ['♠', '♥', '♦', '♣'];
const CW = 0.92, CH = 1.3, CT = 0.016, R = 5.55;          // カードの大きさと輪の半径
const ease = t => t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2, clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;

/* ---------- 素材(その場で描く) ---------- */
const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return t; };
const backTex = () => cv(256, 362, (x, w, h) => {
  const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#174A35'); g.addColorStop(1, '#07170F'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  x.strokeStyle = 'rgba(226,173,72,.38)'; x.lineWidth = 1.5;
  for (let i = -h; i < w + h; i += 14) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + h, h); x.stroke(); x.beginPath(); x.moveTo(i, h); x.lineTo(i + h, 0); x.stroke(); }
  x.strokeStyle = '#E2AD48'; x.lineWidth = 5; x.strokeRect(12, 12, w - 24, h - 24); x.lineWidth = 1.5; x.strokeRect(20, 20, w - 40, h - 40);
  x.fillStyle = '#0A1E16'; x.beginPath(); x.arc(w / 2, h / 2, 44, 0, 7); x.fill(); x.strokeStyle = '#E2AD48'; x.lineWidth = 4; x.stroke();
  x.fillStyle = '#F2C14A'; x.font = '900 52px serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('♛', w / 2, h / 2 + 3);
});
const jokerTex = id => cv(256, 362, (x, w, h) => {
  const g = x.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, h * .7); g.addColorStop(0, '#FFFDF6'); g.addColorStop(1, '#EADDC2'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  x.strokeStyle = '#C9932B'; x.lineWidth = 5; x.strokeRect(12, 12, w - 24, h - 24);
  x.fillStyle = id === 53 ? '#B4141C' : '#1B110D'; x.textAlign = 'center'; x.font = '900 34px Georgia,serif'; x.fillText('JOKER', w / 2, 70); x.fillText('JOKER', w / 2, h - 44);
  x.fillStyle = '#E2AD48'; x.font = '900 150px serif'; x.fillText('★', w / 2, h / 2 + 50);
});
const faceTex = id => id >= 52 ? jokerTex(id) : cv(256, 362, (x, w, h) => {
  const r = id % 13, s = Math.floor(id / 13) % 4, red = s === 1 || s === 2, col = red ? '#B4141C' : '#1B110D';
  const g = x.createRadialGradient(w * .4, h * .35, 20, w / 2, h / 2, h * .7); g.addColorStop(0, '#FFFDF6'); g.addColorStop(1, '#F1E6CF'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  x.strokeStyle = '#D9B66A'; x.lineWidth = 3; x.strokeRect(10, 10, w - 20, h - 20);
  x.fillStyle = col; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
  const corner = () => { x.font = '700 40px Georgia,serif'; x.fillText(RANK[r], 32, 52); x.font = '34px serif'; x.fillText(SUIT[s], 32, 88); };
  corner(); x.save(); x.translate(w, h); x.rotate(Math.PI); corner(); x.restore();
  if (r >= 10) { // 絵札:金の額と大きな文字
    x.strokeStyle = '#C9932B'; x.lineWidth = 4; x.strokeRect(58, 64, w - 116, h - 128);
    const gg = x.createLinearGradient(0, 70, 0, h - 70); gg.addColorStop(0, 'rgba(242,193,74,.18)'); gg.addColorStop(1, 'rgba(242,193,74,.04)'); x.fillStyle = gg; x.fillRect(60, 66, w - 120, h - 132);
    x.fillStyle = '#E2AD48'; x.font = '900 70px serif'; x.fillText(r === 12 ? '♛' : r === 11 ? '♕' : '⚜', w / 2, h / 2 - 8);
    x.fillStyle = col; x.font = '900 64px Georgia,serif'; x.fillText(RANK[r], w / 2, h / 2 + 70);
  } else { x.font = '900 120px Georgia,serif'; x.fillText(RANK[r], w / 2, h / 2 + 30); x.font = '70px serif'; x.fillText(SUIT[s], w / 2, h / 2 + 100); }
});
const feltTex = () => { const t = cv(1024, 1024, (x, w, h) => {
  const g = x.createRadialGradient(w / 2, h / 2, 40, w / 2, h / 2, w * .5); g.addColorStop(0, '#1E6A4C'); g.addColorStop(.55, '#11402E'); g.addColorStop(.9, '#0A2219'); g.addColorStop(1, '#061510'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  const im = x.getImageData(0, 0, w, h), d = im.data; for (let i = 0; i < d.length; i += 4) { const n = (Math.random() - .5) * 14; d[i] += n; d[i + 1] += n; d[i + 2] += n; } x.putImageData(im, 0, 0);
  x.strokeStyle = 'rgba(226,173,72,.45)'; x.lineWidth = 3; x.beginPath(); x.arc(w / 2, h / 2, w * .42, 0, 7); x.stroke(); x.lineWidth = 1.2; x.beginPath(); x.arc(w / 2, h / 2, w * .405, 0, 7); x.stroke();
  x.beginPath(); x.arc(w / 2, h / 2, w * .2, 0, 7); x.stroke();
  x.fillStyle = 'rgba(226,173,72,.5)'; x.font = '24px serif'; x.textAlign = 'center';
  for (let i = 0; i < 4; i++) { x.save(); x.translate(w / 2, h / 2); x.rotate(i * Math.PI / 2); x.fillText(SUIT[i], 0, -w * .45 + 8); x.restore(); }
}); return t; };
const glowTex = () => cv(128, 128, (x, w) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,240,190,1)'); g.addColorStop(.3, 'rgba(255,200,90,.6)'); g.addColorStop(1, 'rgba(255,160,40,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); });

/* ---------- 本体 ---------- */
class KC3 {
  constructor(o) {
    this.o = o; this.dead = false; this.raf = 0; this.key = null; this.lastN = null; this.sel = -1; this.rot = 0; this.rotV = 0; this.rotTo = null;
    const canvas = this.canvas = document.createElement('canvas'); canvas.className = 'k3-canvas';
    const r = this.r = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    r.setPixelRatio(Math.min(1.5, devicePixelRatio || 1)); r.shadowMap.enabled = true; r.shadowMap.type = PCFShadowMap;
    r.toneMapping = ACESFilmicToneMapping; r.toneMappingExposure = 1; r.outputColorSpace = SRGBColorSpace; r.setClearColor(0x050907, 1);
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); this.dead = true; o.onFail && o.onFail(); });
    this.build(); this.input();
  }
  build() {
    const s = this.scene = new Scene(); s.background = new Color(0x050907); s.fog = new Fog(0x050907, 16, 30);
    const pm = new PMREMGenerator(this.r); this.env = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose(); s.environment = this.env; s.environmentIntensity = 0.55;
    this.cam = new PerspectiveCamera(38, 1, 0.3, 60);
    const spot = this.spot = new SpotLight(0xffe2b0, 2.4, 0, 0.62, 0.6, 0); spot.position.set(-2.5, 15, 5); spot.target.position.set(0, 0, 0.5);
    spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024); spot.shadow.camera.near = 8; spot.shadow.camera.far = 25; spot.shadow.bias = -0.0005; spot.shadow.normalBias = 0.02; s.add(spot, spot.target);
    this.hemi = new HemisphereLight(0xfff0d8, 0x0a1a12, 0.35); s.add(this.hemi);
    // テーブル
    const felt = this.felt = new Mesh(new CircleGeometry(8.2, 96), new MeshStandardMaterial({ map: feltTex(), roughness: 0.92, color: 0xffffff }));
    felt.rotation.x = -Math.PI / 2; felt.receiveShadow = true; s.add(felt);
    const gold = this.goldMat = new MeshPhysicalMaterial({ color: 0xE8B64C, metalness: 1, roughness: 0.24, clearcoat: 0.6, clearcoatRoughness: 0.2 });
    const rim = new Mesh(new TorusGeometry(8.2, 0.16, 16, 128), gold); rim.rotation.x = Math.PI / 2; rim.position.y = 0.05; s.add(rim);
    const wood = new Mesh(new TorusGeometry(8.75, 0.55, 16, 128), new MeshStandardMaterial({ color: 0x1a0d08, roughness: 0.45, metalness: 0.1 })); wood.rotation.x = Math.PI / 2; wood.position.y = -0.1; wood.scale.z = 0.4; s.add(wood);
    // 黄金のカップ(独自の形:脚・ふくらんだ胴・縁)
    const P = [[0, 0], [0.95, 0], [1.0, 0.06], [0.9, 0.14], [0.38, 0.26], [0.2, 0.5], [0.16, 0.9], [0.22, 1.05], [0.5, 1.2], [0.95, 1.55], [1.22, 2.05], [1.32, 2.55], [1.36, 2.62], [1.3, 2.64], [1.2, 2.5], [1.08, 1.98], [0.8, 1.55], [0.4, 1.35], [0.01, 1.32]].map(([x, y]) => new Vector2(x, y));
    const cup = this.cup = new Mesh(new LatheGeometry(P, 96), gold); cup.castShadow = true; cup.receiveShadow = true;
    const cupG = this.cupG = new Group(); cupG.add(cup); s.add(cupG);
    const band = new Mesh(new TorusGeometry(1.08, 0.05, 10, 96), gold); band.rotation.x = Math.PI / 2; band.position.y = 1.62; cupG.add(band);
    for (let i = 0; i < 4; i++) { const gem = new Mesh(new SphereGeometry(0.11, 20, 14), new MeshPhysicalMaterial({ color: 0xC3262B, roughness: 0.05, transmission: 0.3, thickness: 0.3, emissive: 0x400006 })); const a = i * Math.PI / 2 + Math.PI / 4; gem.position.set(Math.cos(a) * 1.13, 1.82, Math.sin(a) * 1.13); cupG.add(gem); }
    // カップの中のエネルギー
    this.liq = new Mesh(new CircleGeometry(1.12, 48), new MeshStandardMaterial({ color: 0x3a2306, emissive: 0xffaa33, emissiveIntensity: 0.05, roughness: 0.3 }));
    this.liq.rotation.x = -Math.PI / 2; this.liq.position.y = 2.25; cupG.add(this.liq);
    this.glow = new Sprite(new SpriteMaterial({ map: glowTex(), color: 0xffcc66, transparent: true, opacity: 0, depthWrite: false, blending: AdditiveBlending })); this.glow.scale.set(5, 5, 1); this.glow.position.y = 2.4; cupG.add(this.glow);
    this.inner = new PointLight(0xffb347, 0, 9, 1.6); this.inner.position.y = 2.9; cupG.add(this.inner);
    // カード
    this.backT = backTex(); const edge = new MeshStandardMaterial({ color: 0xE9DDBE, roughness: 0.6 });
    this.backM = new MeshStandardMaterial({ map: this.backT, roughness: 0.55, metalness: 0.05 });
    this.selM = new MeshStandardMaterial({ map: this.backT, roughness: 0.4, emissive: 0xffb84a, emissiveIntensity: 0.28 });
    this.geo = new BoxGeometry(CW, CT, CH);
    this.cards = []; this.faces = {};
    for (let id = 0; id < 54; id++) {
      const faceM = new MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 });
      const m = new Mesh(this.geo, [edge, edge, this.backM, faceM, edge, edge]); m.castShadow = true; m.receiveShadow = true; m.userData = { id, faceM, state: 'ring' };
      this.cards.push(m); s.add(m);
    }
    // 金の粒(ふだんは少し、キングのたびに増える)
    const N = 420, pos = new Float32Array(N * 3); this.pv = [];
    for (let i = 0; i < N; i++) { this.pv.push({ a: Math.random() * 7, r: 1.5 + Math.random() * 6, y: Math.random() * 5, sp: .1 + Math.random() * .3, mode: 'float' }); }
    const pg = new BufferGeometry(); pg.setAttribute('position', new Float32BufferAttribute(pos, 3));
    this.dust = new Points(pg, new PointsMaterial({ color: 0xffd27a, size: 0.09, transparent: true, opacity: 0.55, depthWrite: false, blending: AdditiveBlending, map: glowTex() }));
    s.add(this.dust);
    this.energy = 0; this.energyTo = 0; this.dangerK = 0; this.fx = null; this.t0 = performance.now();
  }
  // 輪の上の位置(slot番目)。手前(カメラ側)が角度0
  slotPose(slot, lift) {
    const a = slot / this.N * Math.PI * 2 + this.rot, x = Math.sin(a) * R, z = Math.cos(a) * R;
    return { p: new Vector3(x, 0.02 + (slot % 2) * 0.004 + (lift || 0), z), q: new Quaternion().setFromEuler(new Euler(0, a, 0)) };
  }
  pilePose(k) { return { p: new Vector3(2.85 + (k % 3) * 0.02, 0.03 + k * 0.012, 2.55 - (k % 2) * 0.03), q: new Quaternion().setFromEuler(new Euler(Math.PI, 0.5 + ((k * 37) % 11 - 5) * 0.04, 0)) }; }
  layout(now) {
    const st = this.st; if (!st) return;
    let k = 0;
    st.ring.forEach((id, slot) => {
      const m = this.cards[id], u = m.userData;
      if (u.state === 'anim') return;
      if (st.drawn[id] === '1') { if (u.state !== 'pile') { u.state = 'pile'; u.pk = this.pileN++; this.face(id); } const pp = this.pilePose(u.pk); m.position.copy(pp.p); m.quaternion.copy(pp.q); m.material[2] = this.backM; return; }
      u.state = 'ring'; const sel = slot === this.sel && this.canPick();
      const pp = this.slotPose(slot, sel ? 0.32 + Math.sin(now / 220) * 0.04 : 0);
      if (sel) pp.p.multiplyScalar(1.04);
      m.position.copy(pp.p); m.quaternion.copy(pp.q); if (sel) { m.quaternion.multiply(new Quaternion().setFromEuler(new Euler(-0.35, 0, 0))); }
      m.material[2] = sel ? this.selM : this.backM; k++;
    });
  }
  face(id) { const u = this.cards[id].userData; if (!u.faceSet) { u.faceM.map = faceTex(id); u.faceM.needsUpdate = true; u.faceSet = true; } }
  canPick() { return this.st && this.st.can && this.st.ph === 'pick' && !this.anim; }
  // 選ぶ:そのカードが手前に来るように輪を回す
  select(slot) { if (slot < 0) return; this.sel = slot; this.rotTo = -slot / this.N * Math.PI * 2; this.syncBtn(); this.kick(); }
  nearestFront() {
    const st = this.st; let best = -1, bd = 9;
    st.ring.forEach((id, slot) => { if (st.drawn[id] === '1') return; let a = (slot / this.N * Math.PI * 2 + this.rot) % (Math.PI * 2); if (a > Math.PI) a -= Math.PI * 2; if (a < -Math.PI) a += Math.PI * 2; if (Math.abs(a) < bd) { bd = Math.abs(a); best = slot; } });
    return best;
  }
  syncBtn() { const b = this.mount && this.mount.parentNode && this.mount.parentNode.querySelector('.kc-draw'); if (b) { const id = this.sel >= 0 && this.st ? this.st.ring[this.sel] : ''; b.dataset.v = id === '' ? '' : String(id); } }
  input() {
    const c = this.canvas; let d = null;
    const hit = (ev) => {
      const r = c.getBoundingClientRect(), v = new Vector2(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
      const rc = new Raycaster(); rc.setFromCamera(v, this.cam); const hs = rc.intersectObjects(this.cards.filter(m => m.userData.state === 'ring'));
      return hs.length ? hs[0].object.userData.id : -1;
    };
    c.addEventListener('pointerdown', e => { if (!this.canPick()) return; d = { x: e.clientX, y: e.clientY, t: performance.now(), rot: this.rot, moved: false, lx: e.clientX, lt: performance.now() }; this.rotTo = null; this.rotV = 0; try { c.setPointerCapture(e.pointerId); } catch (_) { } this.o.unlock && this.o.unlock(); });
    c.addEventListener('pointermove', e => {
      if (!d) return; const dx = e.clientX - d.x; if (Math.abs(dx) > 8 || Math.abs(e.clientY - d.y) > 8) d.moved = true;
      if (d.moved) { const w = c.clientWidth || 360; this.rot = d.rot + dx / w * 3.2; const now = performance.now(); this.rotV = (e.clientX - d.lx) / w * 3.2 / Math.max(8, now - d.lt) * 16; d.lx = e.clientX; d.lt = now; this.kick(); }
    });
    const up = e => {
      if (!d) return; const was = d; d = null;
      if (!was.moved) { const id = hit(e); if (id < 0) return; const slot = this.st.ring.indexOf(id);
        if (slot === this.sel) this.o.pick && this.o.pick(id); else { this.select(slot); this.o.tick && this.o.tick(); } return; }
      this.coast = true; this.kick();
    };
    c.addEventListener('pointerup', up); c.addEventListener('pointercancel', () => { d = null; });
  }
  resize(w, h) { if (!w || !h || (w === this.w && h === this.h)) return; this.w = w; this.h = h; this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  sync(mount, enabled) {
    if (this.dead || !enabled || !mount) { this.detach(); return false; }
    clearTimeout(this.disposeT); this.disposeT = 0; let st;
    try { st = JSON.parse(mount.dataset.kc); } catch (_) { return false; }
    if (!st || !Array.isArray(st.ring) || ![52, 54].includes(st.ring.length) || typeof st.drawn !== 'string') return false;
    this.N = st.ring.length; this.cards.forEach((m, id) => { m.visible = st.ring.includes(id); });
    this.mount = mount; const stage = mount.closest('.kc-stage');
    if (this.canvas.parentNode !== mount) mount.appendChild(this.canvas);
    stage && stage.classList.add('k3-on'); document.body.classList.add('kc3');
    const fresh = st.key !== this.key;
    if (fresh) { this.key = st.key; this.lastN = undefined; this.pileN = 0; this.sel = -1; this.rot = 0; this.anim = null; this.finalDone = false; this.cards.forEach(m => { m.userData.state = 'ring'; m.userData.faceSet = false; if (m.userData.faceM.map) { m.userData.faceM.map.dispose(); m.userData.faceM.map = null; } }); this.energy = 0; }
    const prevK = this.st ? this.st.kings : 0; this.st = st; this.energyTo = st.kings / 4;
    // 新しく引かれたカード → 引く演出
    if (st.cur && st.cur[1] !== this.lastN) {
      const [id, n] = st.cur; const first = this.lastN === undefined; this.lastN = n;
      if (!first && this.cards[id].userData.state === 'ring' && this.o.motion() !== 'off') this.startDraw(id, st.kings > prevK);
      else if (st.kings > prevK && !first) this.kingFx(st.kings);
    }
    if (!st.cur && this.lastN === undefined) this.lastN = null;  // まだ1枚も引かれていない
    if (this.sel >= 0 && (st.drawn[st.ring[this.sel]] === '1')) this.sel = -1;
    if (this.canPick() && this.sel < 0) { this.sel = this.nearestFront(); this.syncBtn(); } else this.syncBtn();
    if (st.ph === 'final' && !this.finalDone) { this.finalDone = true; if (!this.anim) this.finalFx(); else this.pendingFinal = true; }
    this.resize(mount.clientWidth, mount.clientHeight); this.kick(); return true;
  }
  startDraw(id, king) {
    const m = this.cards[id], u = m.userData, slot = this.st.ring.indexOf(id); this.face(id); u.state = 'anim';
    const from = this.slotPose(slot, 0); const t0 = performance.now(); const lite = this.o.motion() === 'lite';
    this.anim = { id, t0, dur: lite ? 1.1 : (king ? 2.6 : 2.0), king, from };
  }
  kingFx(k) { this.burst = { t0: performance.now(), k }; this.o.buzz && this.o.buzz(k >= 3 ? 'heavy' : 'light'); }
  finalFx() { this.final = { t0: performance.now() }; this.o.buzz && this.o.buzz('final'); }
  detach() { if (this.canvas.parentNode) this.canvas.parentNode.removeChild(this.canvas); document.body.classList.remove('kc3'); cancelAnimationFrame(this.raf); this.raf = 0; if (!this.disposeT && !this.dead) this.disposeT = setTimeout(() => this.o.onIdle && this.o.onIdle(), 10000); }
  kick() { if (!this.raf && !this.dead) this.raf = requestAnimationFrame(t => this.frame(t)); }
  frame(now) {
    this.raf = 0; if (this.dead || !this.st || !this.canvas.parentNode) return;
    if (this.fz != null) { const base = this.anim ? this.anim.t0 : this.final ? this.final.t0 : null; if (base != null) now = base + this.fz; }
    const dt = Math.min(0.05, (now - (this.lastT || now)) / 1000); this.lastT = now; let busy = false;
    // 輪の回転(スワイプの惰性 → 一番手前のカードに吸い付く)
    if (this.coast) { this.rot += this.rotV; this.rotV *= 0.9; busy = true; if (Math.abs(this.rotV) < 0.002) { this.coast = false; this.select(this.nearestFront()); } }
    if (this.rotTo != null) { let d = this.rotTo - this.rot; d = ((d + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI; this.rot += d * Math.min(1, dt * 9); busy = true; if (Math.abs(d) < 0.002) { this.rot += d; this.rotTo = null; } }
    this.energy = lerp(this.energy, this.energyTo, Math.min(1, dt * 2)); if (Math.abs(this.energy - this.energyTo) > 0.002) busy = true;
    this.layout(now);
    // カメラ
    const asp = this.cam.aspect || 1, k = Math.max(1, 0.95 / asp);
    let cp = new Vector3(0, 15.2 * k, 11.2 * k), cl = new Vector3(0, 0, 1.25);
    // 引く演出:持ち上げる → カメラの手前へ → 裏から表へ回す → 捨て札へ
    const A = this.anim; if (A && this.fz == null) { /* 実時間 */ }
    if (A) {
      busy = true; const m = this.cards[A.id], t = (now - A.t0) / 1000, D = A.dur;
      const front = cp.clone().lerp(cl, 0.24); /* カメラから1/4ほどの距離(画面に大きく出る) */ const look = new Quaternion().setFromRotationMatrix(this.cam.matrixWorld);
      const faceUp = look.clone().multiply(new Quaternion().setFromEuler(new Euler(-Math.PI / 2, 0, 0))); // 表面(-Y)をカメラへ
      const pile = this.pilePose(this.pileN);
      const t1 = 0.22, t2 = 0.62, t3 = D - 0.45;
      if (t < t1) { const e = ease(t / t1); m.position.copy(A.from.p).add(new Vector3(0, e * 0.9, 0)); m.quaternion.copy(A.from.q); }
      else if (t < t2) { const e = ease((t - t1) / (t2 - t1)); m.position.copy(A.from.p).add(new Vector3(0, 0.9, 0)).lerp(front, e);
        const back = look.clone().multiply(new Quaternion().setFromEuler(new Euler(Math.PI / 2, 0, 0))); m.quaternion.copy(A.from.q).slerp(back, Math.min(1, e * 1.4)); if (e > 0.5) m.quaternion.slerp(faceUp, (e - 0.5) * 2); }
      else if (t < t3) { m.position.copy(front); m.quaternion.copy(faceUp); const w = Math.sin((t - t2) * 5) * 0.03; m.position.y += w; if (A.king && !A.kfx) { A.kfx = true; this.kingFx(this.st.kings); } }
      else if (t < D) { const e = ease((t - t3) / (D - t3)); m.position.copy(front).lerp(pile.p, e); m.quaternion.copy(faceUp).slerp(pile.q, e); }
      else { m.userData.state = 'pile'; m.userData.pk = this.pileN++; this.anim = null; if (this.pendingFinal) { this.pendingFinal = false; this.finalFx(); } }
      if (A.king) { const e = clamp((t - t1) / 0.6, 0, 1) * (1 - clamp((t - t3) / 0.4, 0, 1)); cp.lerp(cl.clone().add(new Vector3(0, 6, 5)), e * 0.18); }
    }
    // キング:1枚目 金の光が集まる/2枚目 中のエネルギーが増す/3枚目 赤い照明と心拍/4枚目 最終演出
    const E = this.energy, danger = this.st.kings >= 3 && this.st.ph !== 'final';
    const beat = danger ? Math.pow(Math.max(0, Math.sin((now / 1050) * Math.PI * 2)), 8) : 0;
    this.liq.material.emissiveIntensity = 0.05 + E * 2.2 + beat * 1.5; this.liq.material.emissive.setHex(danger ? 0xff3b1a : 0xffaa33);
    this.glow.material.opacity = Math.min(1, E * 0.85 + beat * 0.4); this.glow.material.color.setHex(danger ? 0xff6a4a : 0xffcc66);
    this.inner.intensity = E * 18 + beat * 14; this.inner.color.setHex(danger ? 0xff3020 : 0xffb347);
    this.dangerK = lerp(this.dangerK, danger ? 1 : 0, Math.min(1, dt * 1.5));
    this.spot.color.setRGB(1, lerp(0.89, 0.35, this.dangerK), lerp(0.69, 0.3, this.dangerK)); this.spot.intensity = lerp(2.4, 1.6, this.dangerK) + beat * 0.8;
    this.hemi.intensity = lerp(0.35, 0.12, this.dangerK); this.felt.material.color.setRGB(1, lerp(1, 0.45, this.dangerK), lerp(1, 0.45, this.dangerK));
    if (danger) busy = true;
    // 4枚目:暗転 → カップへズーム → 強い発光 → 金の粒が吹き上がる
    let exp = 1, F = this.final;
    if (F) { const t = (now - F.t0) / 1000; busy = t < 6;
      exp = t < 0.15 ? 1 - t / 0.15 : t < 0.55 ? 0.03 : Math.min(1.02, 0.03 + (t - 0.55) * 1.2);
      const z = ease(clamp((t - 0.5) / 1.6, 0, 1)); cp.lerp(new Vector3(0, 8.2, 7.2), z * 0.7); cl.lerp(new Vector3(0, 2.2, 0), z);
      this.glow.material.opacity = Math.min(0.85, 0.35 + z * 0.6); this.glow.scale.setScalar(5 + z * 3 + Math.sin(t * 6) * 0.3); this.inner.intensity = 14 + z * 22; this.liq.material.emissiveIntensity = 2.4 + z * 1.6;
      this.cupG.rotation.y = z * Math.PI * 0.6; }
    this.r.toneMappingExposure = exp;
    // 粒
    const pa = this.dust.geometry.attributes.position, B = this.burst, bt = B ? (now - B.t0) / 1000 : 9, Ft = F ? (now - F.t0) / 1000 : -1;
    for (let i = 0; i < this.pv.length; i++) {
      const v = this.pv[i]; let x, y, z;
      if (Ft > 0.6) { const tt = Ft - 0.6 - (i % 40) * 0.01, sp = 2 + (i % 13) * 0.35; const a = v.a + i; x = Math.cos(a) * sp * tt * 0.9; z = Math.sin(a) * sp * tt * 0.9; y = 2.6 + sp * tt * 1.4 - 2.2 * tt * tt; if (y < 0) y = 0.02; }
      else if (bt < 2.4) { const e = ease(clamp(bt / 2.2 - (i % 30) * 0.008, 0, 1)); v.a += dt * (0.6 + v.sp); x = Math.cos(v.a) * v.r * (1 - e); z = Math.sin(v.a) * v.r * (1 - e); y = lerp(v.y, 2.4, e); }
      else { v.a += dt * v.sp * 0.25; v.y += dt * v.sp * 0.3; if (v.y > 5) v.y = 0.2; x = Math.cos(v.a) * v.r; z = Math.sin(v.a) * v.r; y = v.y; }
      pa.setXYZ(i, x, y, z);
    }
    pa.needsUpdate = true; this.dust.material.opacity = 0.25 + E * 0.5 + (bt < 2.4 ? 0.4 : 0) + (Ft > 0 ? 0.6 : 0); this.dust.material.size = Ft > 0.6 ? 0.16 : 0.09;
    if (bt < 2.4) busy = true; if (B && bt >= 2.4) this.burst = null;
    this.cam.position.copy(cp); this.cam.lookAt(cl); this.cam.updateMatrixWorld();
    this.r.render(this.scene, this.cam);
    // 選んだカードは少し揺れる・粒は漂う → ふだんは毎秒20コマに抑える
    if (busy) this.kick(); else { clearTimeout(this.idleT); this.idleT = setTimeout(() => this.kick(), 50); }
  }
  freeze(ms) { this.fz = ms; this.kick(); }  // テスト用:演出の途中の静止画
  info() { const A = this.anim, m = A && this.cards[A.id]; return { cam: this.cam.position.toArray().map(v => +v.toFixed(2)), card: m ? m.position.toArray().map(v => +v.toFixed(2)) : null, sel: this.sel, selId: this.sel >= 0 && this.st ? this.st.ring[this.sel] : null, anim: !!this.anim, final: !!this.final, kings: this.st && this.st.kings }; }
  dispose() {
    this.dead = true; cancelAnimationFrame(this.raf); clearTimeout(this.idleT); clearTimeout(this.disposeT); document.body.classList.remove('kc3');
    this.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); const mm = o.material; (Array.isArray(mm) ? mm : mm ? [mm] : []).forEach(x => { x.map && x.map.dispose(); x.dispose(); }); });
    this.env && this.env.dispose(); this.r.dispose(); try { this.r.forceContextLoss(); } catch (_) { }
    if (this.canvas.parentNode) this.canvas.parentNode.removeChild(this.canvas);
  }
}
export async function create(o = {}) {
  const probe = document.createElement('canvas'), gl = probe.getContext('webgl2') || probe.getContext('webgl');
  if (!gl) throw new Error('no-webgl'); try { gl.getExtension('WEBGL_lose_context')?.loseContext(); } catch (_) { }
  return new KC3(o);
}
