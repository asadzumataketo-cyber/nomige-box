// NPC潜伏戦:3Dの見た目(three.js)。居酒屋の店内と、ローポリの人物。
// 背景の家具は色つきの頂点を1つにまとめて描く(スマホで重くならないように)。人物は1人あたり6パーツ。
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Mesh, Group, MeshLambertMaterial, MeshBasicMaterial, BufferGeometry, Float32BufferAttribute,
  BoxGeometry, CylinderGeometry, SphereGeometry, IcosahedronGeometry, PlaneGeometry, RingGeometry, CircleGeometry, ConeGeometry, Matrix4, Euler, Quaternion, Vector3,
  HemisphereLight, DirectionalLight, AmbientLight, CanvasTexture, SRGBColorSpace, RepeatWrapping, Sprite, SpriteMaterial, AdditiveBlending, DoubleSide, ACESFilmicToneMapping, LinearFilter
} from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const SKIN = ['#F3D2B3', '#E8B995', '#C98F68', '#9C6A47', '#6E4630'];
const HAIR = ['#1B1410', '#3A2416', '#6B4423', '#B58B3B', '#8A8F96', '#7A2E2A', '#2B3A55'];
const TOP = ['#C3262B', '#2F6FC4', '#58B36A', '#E2AD48', '#6A4C93', '#E8E2D2', '#2D2D34', '#D9753B', '#2A8F8F'];
const BOT = ['#2D3548', '#4A3B2C', '#202020', '#5C6E91', '#6B5B4A'];
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const col = h => new Color(h);

/* ---------- 色つきの形(頂点の色で塗る) ---------- */
const painted = (geo, color, m) => {
  if (geo.index) geo = geo.toNonIndexed();            // 形ごとに「面の並べ方」が違うので、全部ばらした形にそろえる
  if (m) geo.applyMatrix4(m);
  geo.deleteAttribute('uv'); const c = col(color), n = geo.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  geo.setAttribute('color', new Float32BufferAttribute(a, 3)); return geo;
};
const T = (x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) => new Matrix4().compose(new Vector3(x, y, z), new Quaternion().setFromEuler(new Euler(rx, ry, rz)), new Vector3(1, 1, 1));
const box = (w, h, d, c, x, y, z, ry, rx, rz) => painted(new BoxGeometry(w, h, d), c, T(x, y, z, ry, rx, rz));
const cyl = (r0, r1, h, c, x, y, z, seg = 10) => painted(new CylinderGeometry(r0, r1, h, seg), c, T(x, y, z));
const ball = (r, c, x, y, z, sy = 1) => { const g = new IcosahedronGeometry(r, 1); g.scale(1, sy, 1); return painted(g, c, T(x, y, z)); };
const merge = list => mergeGeometries(list, false);
const MAT = new MeshLambertMaterial({ vertexColors: true, flatShading: true });

const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return t; };
const plankTex = () => { const t = cv(512, 512, (x, w, h) => { x.fillStyle = '#7A4B2A'; x.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { const y = i * h / 8, s = 100 + ((i * 37) % 40); x.fillStyle = `rgb(${s + 40},${s - 8},${s - 50})`; x.fillRect(0, y, w, h / 8 - 3); for (let k = 0; k < 40; k++) { x.fillStyle = 'rgba(40,20,10,.10)'; x.fillRect(Math.random() * w, y + Math.random() * h / 8, 20 + Math.random() * 70, 1.2); } x.fillStyle = 'rgba(0,0,0,.45)'; x.fillRect(((i * 211) % w), y, 3, h / 8); } }); t.wrapS = t.wrapT = RepeatWrapping; return t; };
const tatamiTex = () => { const t = cv(256, 256, (x, w, h) => { x.fillStyle = '#9AA763'; x.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { x.fillStyle = `rgba(${60 + Math.random() * 40},${90 + Math.random() * 40},40,.16)`; x.fillRect(Math.random() * w, Math.random() * h, 2, 14); } x.strokeStyle = '#3A3F20'; x.lineWidth = 6; x.strokeRect(0, 0, w, h / 2); x.strokeRect(0, h / 2, w, h / 2); }); t.wrapS = t.wrapT = RepeatWrapping; return t; };
const glowTex = () => cv(128, 128, x => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,230,170,1)'); g.addColorStop(.35, 'rgba(255,170,70,.55)'); g.addColorStop(1, 'rgba(255,120,30,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
const signTex = (txt, bg, fg, w = 256, h = 96) => cv(w, h, (x, W, H) => { x.fillStyle = bg; x.fillRect(0, 0, W, H); x.strokeStyle = fg; x.lineWidth = 5; x.strokeRect(6, 6, W - 12, H - 12); x.fillStyle = fg; x.font = `900 ${Math.floor(H * .56)}px "Hiragino Mincho ProN","Yu Mincho",serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, W / 2, H / 2 + 3); });
const markTex = (txt, fg, bg) => cv(128, 128, x => { x.fillStyle = bg; x.beginPath(); x.arc(64, 64, 52, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 6; x.stroke(); x.fillStyle = fg; x.font = '900 78px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 64, 70); });

/* ---------- 人物 ---------- */
// 1人ぶんの部品。見た目(look)で色と髪型・小物が変わる。NPCもプレイヤーも同じ作り方
const buildChar = look => {
  const skin = SKIN[look.skin % 5], hair = HAIR[look.hair % 7], top = TOP[look.top % 9], bot = BOT[look.bottom % 5];
  const g = new Group(), pivot = (x, y, z) => { const p = new Group(); p.position.set(x, y, z); g.add(p); return p; };
  const body = [box(.5, .52, .3, top, 0, .8, 0), box(.52, .1, .32, bot, 0, .56, 0), ball(.22, skin, 0, 1.2, 0, 1.0)];
  const s = look.style % 4;
  if (s === 0) body.push(ball(.235, hair, 0, 1.27, .0, .75));                                                      // 短髪
  if (s === 1) { body.push(ball(.24, hair, 0, 1.25, .02, .85), box(.4, .5, .12, hair, 0, 1.1, .16)); }              // 長い髪
  if (s === 2) { body.push(ball(.23, hair, 0, 1.26, 0, .8), ball(.1, hair, 0, 1.48, .0)); }                          // おだんご
  if (s === 3) { body.push(box(.46, .1, .46, '#F2EFE6', 0, 1.32, 0)); body.push(ball(.2, hair, 0, 1.27, .02, .6)); }  // はちまき
  body.push(box(.05, .05, .05, '#1B1410', -.08, 1.22, -.2), box(.05, .05, .05, '#1B1410', .08, 1.22, -.2));        // 目
  const a = look.acc % 4;
  if (a === 1) body.push(box(.34, .07, .03, '#1B1410', 0, 1.22, -.21));                                            // めがね
  if (a === 2) body.push(box(.54, .1, .34, '#F2EFE6', 0, 1.02, 0));                                                // えりまき
  if (a === 3) body.push(box(.5, .34, .06, '#F2EFE6', 0, .74, -.17));                                             // エプロン
  const torso = new Mesh(merge(body), MAT); g.add(torso);
  const leg = x => { const p = pivot(x, .54, 0); p.add(new Mesh(merge([box(.2, .5, .22, bot, 0, -.25, 0), box(.22, .08, .3, '#2A1A12', 0, -.5, -.04)]), MAT)); return p; };
  const arm = x => { const p = pivot(x, 1.02, 0); p.add(new Mesh(merge([box(.15, .26, .17, top, 0, -.12, 0), box(.13, .26, .15, skin, 0, -.38, 0)]), MAT)); return p; };
  const L = leg(-.13), R = leg(.13), AL = arm(-.34), AR = arm(.34);
  const mug = new Mesh(merge([cyl(.09, .09, .16, '#E9D9A2', 0, 0, 0, 8), cyl(.095, .095, .06, '#FFFFFF', 0, .1, 0, 8)]), MAT); mug.position.set(0, -.5, -.1); mug.visible = false; AR.add(mug);
  return { g, torso, L, R, AL, AR, mug, ph: Math.random() * 6, px: null, pz: null, sp: 0, vis: 1, look };
};

/* ---------- 世界 ---------- */
export class World {
  constructor(canvas, st, looks, o = {}) {
    this.st = st; this.o = o; this.cv = canvas;
    this.r = new WebGLRenderer({ canvas, antialias: !o.low, powerPreference: 'high-performance', alpha: false });
    this.r.setPixelRatio(Math.min(window.devicePixelRatio || 1, o.low ? 1.25 : 2)); this.r.toneMapping = ACESFilmicToneMapping; this.r.toneMappingExposure = 1.15; this.r.outputColorSpace = SRGBColorSpace;
    this.scene = new Scene(); this.scene.background = col('#1A0F0B'); this.bgDay = '#1A0F0B';
    this.cam = new PerspectiveCamera(38, 1, 1, 90);
    this.hemi = new HemisphereLight('#FFE9C9', '#5A3A28', 1.25); this.sun = new DirectionalLight('#FFD7A0', 1.5); this.sun.position.set(-7, 14, 9); this.amb = new AmbientLight('#7B5A48', .6);
    this.scene.add(this.hemi, this.sun, this.amb);
    this.dark = 0; this.cx = 0; this.cz = 3; this.shake = 0; this.puffs = []; this.rings = []; this.t = 0;
    this.buildRoom(); this.buildChars(looks); this.buildFx();
  }
  /* --- 店内 --- */
  buildRoom() {
    const { x0, x1, z0, z1 } = this.st, W = x1 - x0, D = z1 - z0, sc = this.scene, G = [], wood = '#6A4126', dark = '#3B2418', paper = '#EAD9B2';
    // 店の外(夜の通り):入口の先と、横の壁の外側が真っ黒にならないように
    const road = new Mesh(new PlaneGeometry(90, 70), new MeshLambertMaterial({ color: '#2B1D17' })); road.rotation.x = -Math.PI / 2; road.position.set(0, -.02, z1 + 34); sc.add(road);
    const side = new Mesh(new PlaneGeometry(40, D + 4), new MeshLambertMaterial({ color: '#1C120E' })); side.rotation.x = -Math.PI / 2; side.position.set(x0 - 20.5, -.02, 0); sc.add(side); const side2 = side.clone(); side2.position.x = x1 + 20.5; sc.add(side2);
    // 床
    const ft = plankTex(); ft.repeat.set(W / 5, D / 5); const floor = new Mesh(new PlaneGeometry(W, D), new MeshLambertMaterial({ map: ft })); floor.rotation.x = -Math.PI / 2; floor.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2); sc.add(floor);
    const tt = tatamiTex(); tt.repeat.set(2.5, 5); const tat = new Mesh(new PlaneGeometry(5.8, D - 1.5), new MeshLambertMaterial({ map: tt })); tat.rotation.x = -Math.PI / 2; tat.position.set(11.1, .16, .25); sc.add(tat);
    G.push(box(5.9, .16, D - 1.4, dark, 11.1, .08, .25), box(.12, .22, D - 1.4, wood, 8.15, .12, .25));
    // 壁:奥(厨房側)は高く、手前と横は低く(上から見やすいように)
    G.push(box(W, 3.4, .5, '#3A2A24', 0, 1.7, z0 - .25), box(.5, 2.0, D, '#44302A', x0 - .25, 1.0, 0), box(.5, 2.0, D, '#44302A', x1 + .25, 1.0, 0));
    G.push(box(W, .7, .3, '#4A3328', 0, .35, z1 + .15));   // 手前は低い壁
    G.push(box(W, .16, .6, wood, 0, 2.05, z0 + .05), box(.2, .16, D, wood, x0 + .05, 2.05, 0), box(.2, .16, D, wood, x1 - .05, 2.05, 0));
    // 入口の枠とのれん
    G.push(box(.22, 2.6, .3, dark, -1.9, 1.3, z1), box(.22, 2.6, .3, dark, 1.9, 1.3, z1), box(4.0, .24, .3, dark, 0, 2.6, z1));
    for (let i = 0; i < 5; i++) G.push(box(.58, .9, .05, i % 2 ? '#C3262B' : '#8E1B20', -1.5 + i * .75, 2.05, z1 - .1));
    // カウンター・厨房
    for (const o of this.st.obs) {
      if (o.k === 'bar') G.push(box(o.hw * 2, .12, o.hd * 2 + .25, '#A8703A', o.x, 1.08, o.z), box(o.hw * 2, 1.0, o.hd * 2, '#4E2E1B', o.x, .5, o.z + .05), box(o.hw * 2 + .1, .08, .12, '#C79A52', o.x, 1.06, o.z + o.hd + .12));
      if (o.k === 'kitchen') { G.push(box(o.hw * 2, 2.6, .4, '#2E211C', o.x, 1.3, o.z - .2));
        for (let i = 0; i < 9; i++) G.push(box(.55, .95, .4, '#2A1B14', -12 + i * 3, .48, o.z + .15)); }
      if (o.k === 'table') { G.push(cyl(.78, .78, .1, '#B17B46', o.x, .78, o.z, 14), cyl(.12, .16, .74, '#4E2E1B', o.x, .4, o.z, 8), cyl(.4, .4, .06, '#4E2E1B', o.x, .03, o.z, 10)); G.push(cyl(.09, .09, .16, '#E9D9A2', o.x + .25, .91, o.z - .1, 8), cyl(.1, .1, .05, '#FFFFFF', o.x + .25, 1.0, o.z - .1, 8), cyl(.2, .2, .03, '#F2EFE6', o.x - .22, .86, o.z + .18, 10)); }
      if (o.k === 'low') { G.push(box(o.hw * 2, .1, o.hd * 2, '#8A5530', o.x, .55, o.z), box(.12, .4, .12, '#3B2418', o.x - o.hw + .1, .35, o.z - o.hd + .1), box(.12, .4, .12, '#3B2418', o.x + o.hw - .1, .35, o.z + o.hd - .1), cyl(.09, .09, .16, '#E9D9A2', o.x + .3, .68, o.z, 8)); }
      if (o.k === 'barrel') { G.push(cyl(.66, .7, 1.1, '#6A4126', o.x, .55, o.z, 12), cyl(.68, .68, .06, '#2E1D12', o.x, .3, o.z, 12), cyl(.68, .68, .06, '#2E1D12', o.x, .8, o.z, 12), box(1.0, .12, .12, '#C3262B', o.x, 1.16, o.z + .5)); }
      if (o.k === 'pillar') G.push(box(.7, 2.6, .7, '#4A2E1C', o.x, 1.3, o.z), box(.86, .12, .86, '#2E1D12', o.x, .06, o.z), box(.86, .12, .86, '#2E1D12', o.x, 2.55, o.z));
    }
    for (const s of this.st.seats) { if (s.k === 'chair') G.push(box(.46, .08, .46, '#8A5530', s.x, .46, s.z, -s.face), box(.46, .5, .07, '#8A5530', s.x - Math.sin(s.face) * .22, .72, s.z + Math.cos(s.face) * .22, -s.face), box(.05, .44, .05, '#3B2418', s.x, .22, s.z));
      if (s.k === 'stool') G.push(cyl(.24, .24, .08, '#2E1D12', s.x, .56, s.z, 10), cyl(.06, .08, .54, '#2E1D12', s.x, .28, s.z, 6));
      if (s.k === 'cushion') G.push(box(.55, .1, .55, '#8E1B20', s.x, .24, s.z, -s.face), box(.3, .04, .3, '#E2AD48', s.x, .3, s.z, -s.face)); }
    // 棚と瓶(奥の壁)
    G.push(box(W - 2, .1, .5, '#5A3A22', 0, 1.7, z0 + .3), box(W - 2, .1, .5, '#5A3A22', 0, 2.5, z0 + .3));
    const bc = ['#2E7D4F', '#7A4B2A', '#C79A52', '#2F6FC4', '#E9D9A2', '#8E1B20'];
    for (let i = 0; i < 24; i++) { const x = -11.5 + i * .96; G.push(cyl(.1, .1, .5, bc[i % 6], x, 1.99 + (i % 3) * .02, z0 + .32, 7), cyl(.04, .04, .18, bc[i % 6], x, 2.33, z0 + .32, 6)); }
    for (let i = 0; i < 24; i++) { const x = -11.0 + i * .96; G.push(cyl(.1, .1, .5, bc[(i + 2) % 6], x, 2.79, z0 + .32, 7)); }
    // ちょうちん(ぶら下がり)
    this.lamps = []; const gt = glowTex(), lamp = [[-10, 1], [-5, 4.5], [0, 0], [5, 4], [10, -1], [-4.2, -3.6], [4.4, -4.2], [-10, 6.5], [9.5, 6]];
    lamp.forEach(([x, z]) => { G.push(cyl(.3, .3, .5, '#C3262B', x, 3.05, z, 10), cyl(.18, .18, .06, '#1A0F0B', x, 3.33, z, 8), cyl(.18, .18, .06, '#1A0F0B', x, 2.77, z, 8), box(.02, .9, .02, '#1A0F0B', x, 3.8, z));
      const sp = new Sprite(new SpriteMaterial({ map: gt, blending: AdditiveBlending, depthWrite: false, transparent: true, opacity: .75 })); sp.scale.set(3.2, 3.2, 1); sp.position.set(x, 3.05, z); sc.add(sp);
      const pool = new Mesh(new CircleGeometry(2.6, 20), new MeshBasicMaterial({ map: gt, blending: AdditiveBlending, depthWrite: false, transparent: true, opacity: .32 })); pool.rotation.x = -Math.PI / 2; pool.position.set(x, .03, z); sc.add(pool); this.lamps.push(sp, pool); });
    // 看板
    const sign = (txt, bg, fg, x, y, z, w, h, ry = 0) => { const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ map: signTex(txt, bg, fg, 256, Math.round(256 * h / w)) })); m.position.set(x, y, z); m.rotation.y = ry; sc.add(m); };
    sign('居酒屋', '#8E1B20', '#F2EFE6', -5.6, 3.05, z0 + .54, 3.4, 1.0); sign('生ビール', '#F2EFE6', '#8E1B20', 3.2, 3.05, z0 + .54, 3.0, .86); sign('焼き鳥', '#2E211C', '#E2AD48', 8.6, 3.05, z0 + .54, 2.6, .86);
    sign('本日のおすすめ', '#EAD9B2', '#2E211C', x0 + .03, 1.3, -3, 3.2, .9, Math.PI / 2); sign('お会計', '#EAD9B2', '#8E1B20', x1 - .03, 1.2, 6, 2.0, .7, -Math.PI / 2);
    this.room = new Mesh(merge(G), MAT); sc.add(this.room);
  }
  /* --- 人物 --- */
  buildChars(looks) {
    this.ch = looks.map(l => { const c = buildChar(l); this.scene.add(c.g);
      const sh = new Mesh(new CircleGeometry(.36, 12), new MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .32, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.y = .025; c.g.add(sh); c.sh = sh; return c; });
    this.me = -1; this.meRing = new Mesh(new RingGeometry(.52, .66, 28), new MeshBasicMaterial({ color: 0x7FE3FF, transparent: true, opacity: .95, depthWrite: false, side: DoubleSide })); this.meRing.rotation.x = -Math.PI / 2; this.meRing.position.y = .05; this.scene.add(this.meRing);
    this.reach = new Mesh(new RingGeometry(1.46, 1.55, 40, 1, -1.25 + Math.PI / 2, 2.5), new MeshBasicMaterial({ color: 0xFF6A4D, transparent: true, opacity: 0, depthWrite: false, side: DoubleSide })); this.reach.rotation.x = -Math.PI / 2; this.reach.position.y = .06; this.scene.add(this.reach);
    this.marks = {}; ['!', '?', '✓'].forEach(k => { this.marks[k] = new SpriteMaterial({ map: markTex(k, '#fff', k === '!' ? '#D9363E' : k === '?' ? '#2F6FC4' : '#3FA35A'), depthTest: false, transparent: true }); });
    this.mk = looks.map(() => { const s = new Sprite(this.marks['!']); s.scale.set(.6, .6, 1); s.visible = false; s.renderOrder = 9; this.scene.add(s); return s; });
  }
  buildFx() {
    const gt = glowTex();
    for (let i = 0; i < 40; i++) { const s = new Sprite(new SpriteMaterial({ map: gt, blending: AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); s.visible = false; s.userData = { life: 0, v: new Vector3(), max: 1 }; this.scene.add(s); this.puffs.push(s); }
    for (let i = 0; i < 14; i++) { const m = new Mesh(new RingGeometry(.2, .26, 20), new MeshBasicMaterial({ color: 0xFFE2A0, transparent: true, opacity: 0, depthWrite: false, side: DoubleSide })); m.rotation.x = -Math.PI / 2; m.visible = false; m.userData = { life: 0 }; this.scene.add(m); this.rings.push(m); }
  }
  puff(x, y, z, n, color, spd = 2.2, size = .5) {
    for (let k = 0; k < n; k++) { const s = this.puffs.find(p => p.userData.life <= 0); if (!s) return; const u = s.userData, a = Math.random() * 6.28, v = spd * (.4 + Math.random() * .8); u.life = u.max = .55 + Math.random() * .35; u.v.set(Math.cos(a) * v, 1.2 + Math.random() * 2, Math.sin(a) * v); s.position.set(x, y, z); s.material.color.set(color); s.scale.setScalar(size * (.7 + Math.random() * .7)); s.visible = true; }
  }
  ripple(x, z) { const m = this.rings.find(p => p.userData.life <= 0); if (!m) return; m.userData.life = .9; m.position.set(x, .06, z); m.visible = true; m.scale.setScalar(1); }
  /* --- 出来事の演出 --- */
  event(e, mine) {
    const c = this.ch[e.c], v = this.ch[e.v];
    if (e.k === 'catch' && v) { this.puff(v.g.position.x, .9, v.g.position.z, 22, '#FFD27A', 3.4, .7); this.puff(v.g.position.x, .9, v.g.position.z, 10, '#FFFFFF', 2, .5); this.shake = Math.max(this.shake, .5); }
    if (e.k === 'wrong' && v) { this.puff(v.g.position.x, 1.6, v.g.position.z, 8, '#7FB8FF', 1.4, .45); v.hop = 1; v.mk = ['?', .9]; if (c) c.mk = ['!', 1.4]; }
    if (e.k === 'whiff' && c) { this.puff(c.g.position.x, .5, c.g.position.z, 3, '#FFFFFF', .8, .3); }
    if (e.k === 'mimic' && c) this.puff(c.g.position.x, 1.5, c.g.position.z, 12, '#FFE08A', 2.2, .5);
  }
  /* --- 毎フレーム --- */
  resize(w, h) {
    this.w = w; this.h = h; this.r.setSize(w, h, false); this.cam.aspect = w / h;
    const A = w / h, th = Math.tan(this.cam.fov * Math.PI / 360), dW = (A < 1 ? 9.2 : 15) / (2 * th * A), dH = (A < 1 ? 12 : 10.5) / (2 * th); this.dist = Math.max(dW, dH); this.cam.updateProjectionMatrix();
  }
  frame(dt, S) {
    this.t += dt; const { x0, x1, z0, z1 } = this.st;
    this.dark += ((S.dk ? 1 : 0) - this.dark) * Math.min(1, dt * 4);
    const d = this.dark; this.hemi.intensity = lerp(1.25, .2, d); this.sun.intensity = lerp(1.5, .18, d); this.amb.intensity = lerp(.6, .12, d); this.scene.background.set(d > .5 ? '#06030A' : '#1A0F0B');
    this.lamps.forEach((l, i) => { l.material.opacity = (i % 2 ? .32 : .75) * (.55 + .45 * (1 - d * .6)) * (1 + Math.sin(this.t * 7 + i) * .04); });
    // 人物
    S.chars.forEach((s, i) => {
      const c = this.ch[i]; if (!c) return; const f = s.f;
      const caught = !!(f & 16);
      const k = c.vis; c.vis += ((caught ? 0 : 1) - k) * Math.min(1, dt * 10); c.g.visible = c.vis > .04; c.g.scale.setScalar(Math.max(.01, c.vis));
      if (!c.g.visible) { c.mk2 = null; this.mk[i].visible = false; return; }
      const dx = c.px == null ? 0 : s.x - c.px, dz = c.pz == null ? 0 : s.z - c.pz, sp = clamp(Math.hypot(dx, dz) / Math.max(dt, .001), 0, 8); c.px = s.x; c.pz = s.z; c.sp += (sp - c.sp) * Math.min(1, dt * 12);
      const sit = !!(f & 32), toast = !!(f & 4), lunge = !!(f & 64), stun = !!(f & 8), dash = !!(f & 2);
      c.g.position.set(s.x, 0, s.z); c.g.rotation.y = -s.yaw + (stun ? Math.sin(this.t * 40) * .12 : 0);
      const mv = c.sp > .25 && !sit; c.ph += dt * (2.6 + c.sp * 2.1) * (mv ? 1 : 0);
      const sw = mv ? Math.sin(c.ph * 2.2) * clamp(.35 + c.sp * .2, .35, .95) : 0, tg = (a, b) => a + (b - a) * Math.min(1, dt * 16);
      c.L.rotation.x = tg(c.L.rotation.x, sit ? 1.45 : sw); c.R.rotation.x = tg(c.R.rotation.x, sit ? 1.45 : -sw);
      c.AL.rotation.x = tg(c.AL.rotation.x, lunge ? 1.5 : sit ? .5 : -sw * .9); c.AR.rotation.x = tg(c.AR.rotation.x, lunge ? 1.5 : toast ? 2.6 + Math.sin(this.t * 8) * .08 : sit ? .5 : sw * .9);
      c.mug.visible = toast; c.g.position.y = (sit ? -.12 : 0) + (mv ? Math.abs(Math.sin(c.ph * 2.2)) * .06 : 0) + (c.hop > 0 ? Math.sin((1 - c.hop) * Math.PI) * .5 : 0);
      c.torsoLean = tg(c.torsoLean || 0, dash ? .35 : lunge ? .3 : 0); c.torso.rotation.x = -c.torsoLean;
      if (c.hop > 0) c.hop = Math.max(0, c.hop - dt * 2.2);
      if (c.mk) { c.mk[1] -= dt; if (c.mk[1] <= 0) c.mk = null; }
      const m = this.mk[i], kind = stun ? '!' : c.mk ? c.mk[0] : null; m.visible = !!kind; if (kind) { m.material = this.marks[kind]; m.position.set(s.x, 2.15 + Math.sin(this.t * 9) * .05, s.z); }
      c.sh.material.opacity = .32 * (1 - d * .5);
      // 停電中に動いている人には足元の波紋(見分けるヒント)
      if (d > .5 && c.sp > .6 && Math.random() < dt * 5) this.ripple(s.x, s.z);
    });
    // 自分の目印
    const me = S.chars[S.me]; this.meRing.visible = !!me && !(me.f & 16);
    if (me) { this.meRing.position.set(me.x, .05, me.z); this.meRing.scale.setScalar(1 + Math.sin(this.t * 4) * .05); this.reach.position.set(me.x, .06, me.z); this.reach.rotation.z = -me.yaw; this.reach.material.opacity += ((S.aim ? .5 : 0) - this.reach.material.opacity) * Math.min(1, dt * 12); }
    // 粒・波紋
    for (const p of this.puffs) { const u = p.userData; if (u.life <= 0) continue; u.life -= dt; if (u.life <= 0) { p.visible = false; continue; } p.position.addScaledVector(u.v, dt); u.v.y -= 5 * dt; u.v.multiplyScalar(1 - dt * 1.5); p.material.opacity = clamp(u.life / u.max * 1.4, 0, 1); }
    for (const m of this.rings) { const u = m.userData; if (u.life <= 0) continue; u.life -= dt; if (u.life <= 0) { m.visible = false; continue; } m.scale.setScalar(1 + (1 - u.life / .9) * 5); m.material.opacity = u.life / .9 * .7; }
    // カメラ:自分を追う。部屋の外が見えすぎないように範囲を絞る
    const tx = me ? me.x : 0, tz = me ? me.z : 3, kk = Math.min(1, dt * 5);
    this.cx += (clamp(tx, x0 + 5, x1 - 5) - this.cx) * kk; this.cz += (clamp(tz, z0 + 4, z1 - 3) - this.cz) * kk;
    this.shake = Math.max(0, this.shake - dt * 2.4); const sx = (Math.random() - .5) * this.shake * .35, sz = (Math.random() - .5) * this.shake * .35;
    this.cam.position.set(this.cx + sx, this.dist * .82, this.cz + this.dist * .58 + sz);
    this.cam.lookAt(this.cx, 0, this.cz);
    this.r.render(this.scene, this.cam);
  }
  dispose() { try { this.scene.traverse(o => { o.geometry && o.geometry.dispose(); const m = o.material; if (m) (Array.isArray(m) ? m : [m]).forEach(x => { x.map && x.map.dispose(); x.dispose(); }); }); this.r.dispose(); this.r.forceContextLoss && this.r.forceContextLoss(); } catch (e) {} }
}
