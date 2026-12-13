// NPC潜伏戦:操作とHUD(HTML)。スマホは左に浮かぶスティック、右にボタン。PCはキーボードでも動く。
export class UI {
  constructor(h) {
    this.h = h; this.in = { x: 0, z: 0, dash: 0 }; this.cq = 0; this.eq = 0; this.keys = new Set(); this.stick = null;
    const r = this.root = document.createElement('div'); r.className = 'np-root';
    r.innerHTML = `<canvas class="np-cv"></canvas><div class="np-dim"></div>
<div class="np-hud" aria-live="off"><div class="np-top"><div class="np-time"><b>60</b><small>秒</small></div><div class="np-score"><small>あなたの得点</small><b>0</b></div></div><div class="np-banner" hidden></div><div class="np-count" hidden></div><div class="np-status" hidden></div><div class="np-pops"></div><div class="np-tip">まわりのNPCと同じように動こう</div></div>
<div class="np-zone" aria-label="移動スティック(画面の左側をなぞる)"><i class="np-base" hidden><b></b></i></div>
<div class="np-btns"><button class="np-b np-emo" type="button" aria-label="乾杯する・座る"><span>乾杯</span><small>/座る</small></button><button class="np-b np-dash" type="button" aria-label="ダッシュ(長押し)"><span>走る</span><i><u></u></i></button><button class="np-b np-hit" type="button" aria-label="つかまえる"><span>つかまえる</span></button></div>
${h.quit ? '<button class="np-quit" type="button" aria-label="ゲームを中断">×</button>' : ''}<div class="np-wait" hidden>つなぎ中…</div>`;
    this.cv = r.querySelector('.np-cv'); const q = s => r.querySelector(s);
    this.el = { time: q('.np-time b'), score: q('.np-score b'), banner: q('.np-banner'), count: q('.np-count'), status: q('.np-status'), pops: q('.np-pops'), dim: q('.np-dim'), tip: q('.np-tip'), wait: q('.np-wait'), dashbar: q('.np-dash u'), dashb: q('.np-dash'), base: q('.np-base'), knob: q('.np-base b'), zone: q('.np-zone') };
    const press = (b, f) => { b.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); try { b.setPointerCapture(e.pointerId) } catch (x) {} f(true); b.classList.add('on'); }); const up = e => { if (b.classList.contains('on')) { b.classList.remove('on'); f(false); } }; b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('lostpointercapture', up); };
    press(q('.np-hit'), d => { if (d) { this.cq++; h.hit && h.hit(); } });
    press(q('.np-emo'), d => { if (d) { this.eq++; h.emo && h.emo(); } });
    press(q('.np-dash'), d => { this.in.dash = d ? 1 : 0; h.change && h.change(); });
    const z = this.el.zone;
    z.addEventListener('pointerdown', e => { if (this.stick) return; e.preventDefault(); try { z.setPointerCapture(e.pointerId) } catch (x) {} const b = z.getBoundingClientRect(); this.stick = { id: e.pointerId, ox: e.clientX, oy: e.clientY }; this.el.base.hidden = false; this.el.base.style.left = (e.clientX - b.left) + 'px'; this.el.base.style.top = (e.clientY - b.top) + 'px'; this.el.knob.style.transform = 'translate(0,0)'; });
    z.addEventListener('pointermove', e => { const s = this.stick; if (!s || e.pointerId !== s.id) return; let dx = e.clientX - s.ox, dy = e.clientY - s.oy; const R = 56, m = Math.hypot(dx, dy); if (m > R) { s.ox += dx / m * (m - R); s.oy += dy / m * (m - R); dx = dx / m * R; dy = dy / m * R; } this.el.knob.style.transform = `translate(${dx}px,${dy}px)`; const k = Math.hypot(dx, dy) / R; this.setMove(m < 7 ? 0 : dx / R, m < 7 ? 0 : dy / R, k); });
    const end = e => { const s = this.stick; if (!s || (e && e.pointerId !== s.id)) return; this.stick = null; this.el.base.hidden = true; this.setMove(0, 0); };
    z.addEventListener('pointerup', end); z.addEventListener('pointercancel', end);
    const k = e => { const down = e.type === 'keydown', c = e.code; if (!this.active) return; if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'ShiftLeft', 'ShiftRight', 'KeyE', 'KeyJ', 'KeyK'].includes(c)) e.preventDefault();
      if (down) this.keys.add(c); else this.keys.delete(c);
      if (down && !e.repeat) { if (c === 'Space' || c === 'KeyJ') { this.cq++; h.hit && h.hit(); } if (c === 'KeyE' || c === 'KeyK') { this.eq++; h.emo && h.emo(); } }
      this.kmove(); };
    this.kh = k; addEventListener('keydown', k); addEventListener('keyup', k);
    const qb = r.querySelector('.np-quit'); if (qb) qb.addEventListener('click', e => { e.stopPropagation(); if (confirm('ゲームを中断してメニューに戻りますか？')) h.quit(); });
    r.addEventListener('contextmenu', e => e.preventDefault());
  }
  kmove() { const K = this.keys, x = (K.has('KeyD') || K.has('ArrowRight') ? 1 : 0) - (K.has('KeyA') || K.has('ArrowLeft') ? 1 : 0), z = (K.has('KeyS') || K.has('ArrowDown') ? 1 : 0) - (K.has('KeyW') || K.has('ArrowUp') ? 1 : 0), m = Math.hypot(x, z) || 1; if (!this.stick) { this.in.x = x / m; this.in.z = z / m; } this.in.dash = (K.has('ShiftLeft') || K.has('ShiftRight') || this.el.dashb.classList.contains('on')) ? 1 : 0; this.h.change && this.h.change(); }
  setMove(x, z) { this.in.x = x; this.in.z = z; this.h.change && this.h.change(); }
  /* 表示 */
  time(T) { const s = String(Math.max(0, Math.ceil(T))); if (this.el.time.textContent !== s) { this.el.time.textContent = s; this.el.time.parentNode.classList.toggle('low', T <= 10 && T > 0); } }
  score(n) { const s = String(n); if (this.el.score.textContent !== s) this.el.score.textContent = s; }
  dashBar(v) { this.el.dashbar.style.transform = `scaleX(${Math.max(0, Math.min(1, v))})`; this.el.dashb.classList.toggle('empty', v < .08); }
  banner(txt, ms = 2200, cls = '') { const b = this.el.banner, [h, ...r] = String(txt).split('\n'); b.innerHTML = ''; const bb = document.createElement('b'); bb.textContent = h; b.appendChild(bb); if (r.length) { const sm = document.createElement('small'); sm.textContent = r.join(' '); b.appendChild(sm); } b.className = 'np-banner ' + cls; b.hidden = false; clearTimeout(this.bt); this.bt = setTimeout(() => { b.hidden = true; }, ms); }
  count(txt) { const c = this.el.count; if (txt == null) { c.hidden = true; return; } if (c.textContent !== txt || c.hidden) { c.textContent = txt; c.hidden = false; c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop'); } }
  status(txt, cls = '') { const s = this.el.status; if (!txt) { s.hidden = true; return; } s.textContent = txt; s.className = 'np-status ' + cls; s.hidden = false; }
  pop(txt, cls) { const p = document.createElement('div'); p.className = 'np-pop ' + cls; p.textContent = txt; this.el.pops.appendChild(p); setTimeout(() => p.remove(), 1300); }
  dim(v) { this.el.dim.style.opacity = String(v); }
  wait(on) { this.el.wait.hidden = !on; }
  tip(on) { this.el.tip.style.opacity = on ? 1 : 0; }
  dispose() { removeEventListener('keydown', this.kh); removeEventListener('keyup', this.kh); this.root.remove(); }
}
