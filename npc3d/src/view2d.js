// 3Dが使えない・「演出なし」のときの2D表示(真上から見た店内)。ルールも操作も3Dと同じ。
const TOP = ['#C3262B', '#2F6FC4', '#58B36A', '#E2AD48', '#6A4C93', '#E8E2D2', '#2D2D34', '#D9753B', '#2A8F8F'];
const SKIN = ['#F3D2B3', '#E8B995', '#C98F68', '#9C6A47', '#6E4630'];
const HAIR = ['#1B1410', '#3A2416', '#6B4423', '#B58B3B', '#8A8F96', '#7A2E2A', '#2B3A55'];
export class View2D {
  constructor(canvas, st, looks) { this.cv = canvas; this.st = st; this.looks = looks; this.x = canvas.getContext('2d'); this.dark = 0; this.fx = []; this.t = 0; this.w = 0; this.h = 0; }
  resize(w, h) { const r = Math.min(devicePixelRatio || 1, 2); this.w = w; this.h = h; this.cv.width = w * r; this.cv.height = h * r; this.r = r; }
  event(e) { this.fx.push({ x: e.x, z: e.z, k: e.k, life: .6 }); }
  frame(dt, S) {
    const x = this.x, { x0, x1, z0, z1 } = this.st, W = x1 - x0, D = z1 - z0; this.t += dt; this.dark += ((S.dk ? 1 : 0) - this.dark) * Math.min(1, dt * 4);
    const sc = Math.min(this.w / (W + 1), this.h / (D + 1)) * this.r, ox = (this.cv.width - W * sc) / 2 - x0 * sc, oz = (this.cv.height - D * sc) / 2 - z0 * sc;
    x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = '#1A0F0B'; x.fillRect(0, 0, this.cv.width, this.cv.height);
    x.fillStyle = '#7A4B2A'; x.fillRect(ox + x0 * sc, oz + z0 * sc, W * sc, D * sc); x.fillStyle = '#8F9A5C'; x.fillRect(ox + 8.2 * sc, oz + (z0 + .7) * sc, (x1 - 8.2) * sc, (D - 1.4) * sc);
    for (const o of this.st.obs) { x.fillStyle = o.k === 'kitchen' ? '#2E211C' : o.k === 'bar' ? '#A8703A' : o.k === 'barrel' ? '#6A4126' : '#B17B46'; x.fillRect(ox + (o.x - o.hw) * sc, oz + (o.z - o.hd) * sc, o.hw * 2 * sc, o.hd * 2 * sc); }
    for (const s of this.st.seats) { x.fillStyle = s.k === 'cushion' ? '#8E1B20' : '#8A5530'; x.beginPath(); x.arc(ox + s.x * sc, oz + s.z * sc, .24 * sc, 0, 7); x.fill(); }
    S.chars.forEach((c, i) => { if (c.f & 16) return; const l = this.looks[i], px = ox + c.x * sc, pz = oz + c.z * sc, r = .33 * sc;
      x.fillStyle = 'rgba(0,0,0,.3)'; x.beginPath(); x.arc(px, pz, r * 1.1, 0, 7); x.fill(); x.fillStyle = TOP[l.top % 9]; x.beginPath(); x.arc(px, pz, r, 0, 7); x.fill();
      const hx = px + Math.sin(c.yaw) * r * .35, hz = pz - Math.cos(c.yaw) * r * .35; x.fillStyle = SKIN[l.skin % 5]; x.beginPath(); x.arc(hx, hz, r * .62, 0, 7); x.fill(); x.fillStyle = HAIR[l.hair % 7]; x.beginPath(); x.arc(hx - Math.sin(c.yaw) * r * .12, hz + Math.cos(c.yaw) * r * .12, r * .55, 0, 7); x.fill();
      if (c.f & 4) { x.fillStyle = '#FFE9A0'; x.fillRect(px + r * .5, pz - r * 1.4, r * .5, r * .6); }
      if (c.f & 8) { x.fillStyle = '#D9363E'; x.font = `900 ${r * 1.8}px sans-serif`; x.textAlign = 'center'; x.fillText('!', px, pz - r * 1.2); } });
    const me = S.chars[S.me]; if (me && !(me.f & 16)) { x.strokeStyle = '#7FE3FF'; x.lineWidth = 3; x.beginPath(); x.arc(ox + me.x * sc, oz + me.z * sc, .6 * sc, 0, 7); x.stroke(); }
    this.fx = this.fx.filter(f => (f.life -= dt) > 0); for (const f of this.fx) { x.strokeStyle = f.k === 'catch' ? '#FFD27A' : '#7FB8FF'; x.lineWidth = 4; x.beginPath(); x.arc(ox + f.x * sc, oz + f.z * sc, (1 - f.life / .6) * 1.6 * sc, 0, 7); x.stroke(); }
    if (this.dark > .02) { x.fillStyle = `rgba(4,2,10,${.78 * this.dark})`; x.fillRect(0, 0, this.cv.width, this.cv.height); S.chars.forEach(c => { if ((c.f & 1) && !(c.f & 16)) { x.strokeStyle = 'rgba(255,226,160,.8)'; x.lineWidth = 2; x.beginPath(); x.arc(ox + c.x * sc, oz + c.z * sc, .5 * sc, 0, 7); x.stroke(); } }); }
  }
  dispose() {}
}
