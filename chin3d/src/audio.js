// 衝突音(Web Audio で合成。音源ファイルは使わない)
// 強さ(速度変化)と左右の位置で音量・定位・音色が変わる。近い当たりは物理側で30〜50msごとにまとめ済み。
// 鳴らしすぎ防止:100msあたりの同時発音数を制限し、最後にコンプレッサーで音割れを防ぐ。
let master = null, masterAC = null, recent = [];
const getMaster = ac => {
  if (master && masterAC === ac) return master;
  const comp = ac.createDynamicsCompressor();
  comp.threshold.value = -18; comp.knee.value = 12; comp.ratio.value = 6; comp.attack.value = 0.002; comp.release.value = 0.12;
  const g = ac.createGain(); g.gain.value = 0.9;
  comp.connect(g).connect(ac.destination);
  master = comp; masterAC = ac; return master;
};
let noiseBuf = null, noiseAC = null;
const noise = ac => {
  if (noiseBuf && noiseAC === ac) return noiseBuf;
  const b = ac.createBuffer(1, Math.floor(ac.sampleRate * 0.25), ac.sampleRate), c = b.getChannelData(0);
  for (let i = 0; i < c.length; i++) c[i] = Math.random() * 2 - 1;
  noiseBuf = b; noiseAC = ac; return b;
};
const partial = (ac, out, f, v, d, t) => {
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = 'sine'; o.frequency.setValueAtTime(f, t);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.002); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g).connect(out); o.start(t); o.stop(t + d + 0.02);
};
const burst = (ac, out, type, f, q, v, d, t) => {
  const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = noise(ac); fl.type = type; fl.frequency.value = f; fl.Q.value = q;
  g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  s.connect(fl).connect(g).connect(out); s.start(t, Math.random() * 0.2); s.stop(t + d + 0.02);
};

// kind: 'bowl'(サイコロ→陶器の器) / 'die'(サイコロ同士)。imp: 速度変化の大きさ。x: 左右位置
export const hit = (ac, { kind, imp, x }) => {
  if (!ac || ac.state !== 'running') return;
  const now = ac.currentTime;
  recent = recent.filter(t => now - t < 0.1);
  if (recent.length >= 8) return;
  recent.push(now);
  const amp = Math.min(0.32, 0.025 + Math.sqrt(Math.max(0, imp - 1)) * 0.06);
  const pan = ac.createStereoPanner ? ac.createStereoPanner() : null, out = pan || ac.createGain();
  if (pan) pan.pan.value = Math.max(-0.8, Math.min(0.8, x / 4.5));
  out.connect(getMaster(ac));
  const t = now + 0.005, j = () => 1 + (Math.random() - 0.5) * 0.06;
  if (kind === 'die') {
    // 硬い樹脂どうしの短い「カチッ」
    burst(ac, out, 'highpass', 3800 * j(), 0.7, amp * 0.9, 0.018, t);
    partial(ac, out, 2650 * j(), amp * 0.35, 0.035, t);
    partial(ac, out, 4100 * j(), amp * 0.18, 0.025, t);
  } else {
    // 陶器に当たる「チン」:非整数倍の高い倍音+小さな胴鳴り
    burst(ac, out, 'bandpass', 2400 * j(), 1.2, amp * 0.55, 0.022, t);
    const b = 2150 * j();
    [[1, 1, 0.16], [1.58, 0.55, 0.11], [2.31, 0.32, 0.075], [3.07, 0.16, 0.05]].forEach(([m, g, d]) => partial(ac, out, b * m, amp * g * 0.55, d * (0.7 + Math.min(1, imp / 8) * 0.6), t));
    partial(ac, out, 980 * j(), amp * 0.12, 0.32, t);
    burst(ac, out, 'lowpass', 520, 0.8, amp * 0.35, 0.03, t);
  }
};
