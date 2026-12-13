/* =====================================================================
   EV-ARCH / REV 6 · X-RAY HERO — fixed 2D render + live overlays
   The vehicle is the reference render (assets/img/ev-xray-hero.jpg).
   On top of it, in image coordinates (1189 × 736):
   - both wheels spin in their own perspective plane (canvas, affine map
     ellipse → circle → rotate → ellipse), speed from the simulation;
   - HV energy flow along the orange cables, pulsing BMS / motor / pack
     glows, hotspot rings, X-ray scan line (SVG, driven per frame);
   - live spec cards drawn over the cards of the render (BMS, PIM,
     powertrain, e-axle, HV battery, suspension) + vehicle overview;
   - hover / CLICK TO LOCK detail panel with links to project pages;
   - toolbar: orbit (tilt) · pan · zoom · isometric · top (pack close-up)
     · exploded (all spec cards) · x-ray · wireframe (edge render) · auto
     (guided tour) · reset; operating state drives everything + scope/FFT.
   All values are simulated / illustrative.
   ===================================================================== */
import { createScope } from './scope.js';
import { createSim } from './sim.js';
import { COMPONENTS, ORDER, ICONS, OVERVIEW, STATE_LABEL } from './data.js';

const IW = 1189, IH = 736;
const IMG_URL = (document.querySelector('script[src*="inspector.bundle"]') || { src: location.href }).src.replace(/js\/inspector\.bundle\.js.*$/, 'img/ev-xray-hero.jpg');

/* Geometry measured on the render (image pixels). */
const WHEELS = [
  // front: whole sidewall + rim turn; the tread band seen on the left scrolls along the circumference
  { cx: 555, cy: 511, a: 73, b: 99, phi: .08, tread: { off: [-42, -4], a0: 100, a1: 262 }, clean: [[420, 563, 497, 522]] },
  // rear: below cutY the render shows a label → rebuilt from the upper half turned 180°
  { cx: 1046, cy: 392, a: 44, b: 68, phi: .1, cutY: 395 }
];
const COVER = {   // boxes of the cards printed in the render, covered by live cards
  bms: [385, 109, 205, 152], pim: [1008, 137, 155, 49], fpt: [72, 291, 136, 46],
  eax: [1010, 396, 130, 46], bat: [802, 511, 156, 50], sus: [236, 574, 132, 46]
};
const GROW = { bms: 'd', pim: 'd', fpt: 'd', eax: 'd', bat: 'd', sus: 'u' };
/* EXPLODED VIEW: every card opens with live values — wider boxes that still cover the printed ones */
const EXPL = { pim: [963, 'd', 200], eax: [940, 'd', 200], fpt: [72, 'd', 190], bat: [752, 'u', 206], sus: [236, 'u', 210] };
const HOT = { bms: [600, 357], bat: [755, 436], fpt: [340, 441], eax: [950, 366], pim: [907, 289], sus: [497, 522] };
const FLOWS = [   // HV cables: path from the battery outwards
  { d: 'M540 384 C500 390 470 396 445 404 S400 419 365 409 S335 429 330 442', to: 'fpt' },
  { d: 'M535 374 C495 380 460 386 440 394 S395 404 370 399', to: 'fpt' },
  { d: 'M675 376 C720 372 770 366 800 351 S812 314 830 304 S870 292 900 290', to: 'pim' },
  { d: 'M690 382 C760 376 800 374 840 366 S860 349 868 344', to: 'eax' }
];
const PACK = '620,434 910,394 912,446 620,481';

function init() {
  const root = document.getElementById('inspector'); if (!root || !root.classList.contains('h2')) return;
  const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
  const wrap = $('#h2Wrap'), stage = $('#h2Stage'), tilt = $('#h2Tilt'), cv = $('#h2Canvas'), wcv = $('#h2Wire'), fx = $('#h2Fx'), covers = $('#h2Covers'), det = $('#h2Det'), sheet = $('#h2Sheet');
  const ctx = cv.getContext('2d');
  const sim = createSim();
  const thd = $('#inspThd');
  const scope = createScope($('#inspScope'), $('#inspFft'), v => { thd.textContent = 'THD ' + v.toFixed(1) + ' %'; });
  const icon = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>`;
  const NS = 'http://www.w3.org/2000/svg';

  /* ---------- image ---------- */
  const img = new Image(); let ready = false;
  const tex = [];
  img.onload = () => { WHEELS.forEach((w, i) => { tex[i] = wheelTexture(w); if (w.tread) w.strip = treadStrip(w, tex[i]); }); ready = true; buildWire(); };
  img.onerror = () => { ctx.fillStyle = '#7d8a99'; ctx.font = '600 16px JetBrains Mono, monospace'; ctx.fillText('The vehicle render could not be loaded.', 420, 360); };
  img.src = IMG_URL;
  function rimMatrix(w, th) {   // M = T(c)·R(φ)·S(a,b)·R(θ)·S(1/a,1/b)·R(−φ)·T(−c): rotation inside the wheel's perspective plane
    const c = Math.cos(w.phi), s = Math.sin(w.phi), ct = Math.cos(th), st = Math.sin(th);
    const A = [[c * w.a, -s * w.b], [s * w.a, c * w.b]], Ai = [[c / w.a, s / w.a], [-s / w.b, c / w.b]];
    const RA = [[ct * Ai[0][0] - st * Ai[1][0], ct * Ai[0][1] - st * Ai[1][1]], [st * Ai[0][0] + ct * Ai[1][0], st * Ai[0][1] + ct * Ai[1][1]]];
    const m00 = A[0][0] * RA[0][0] + A[0][1] * RA[1][0], m01 = A[0][0] * RA[0][1] + A[0][1] * RA[1][1];
    const m10 = A[1][0] * RA[0][0] + A[1][1] * RA[1][0], m11 = A[1][0] * RA[0][1] + A[1][1] * RA[1][1];
    return [m00, m10, m01, m11, w.cx - (m00 * w.cx + m01 * w.cy), w.cy - (m10 * w.cx + m11 * w.cy)];
  }
  /* point on the near sidewall edge at angle α (wheel plane), and on the far tread edge */
  const rimPt = (w, al) => { const c = Math.cos(w.phi), s = Math.sin(w.phi), x = w.a * Math.cos(al), y = w.b * Math.sin(al); return [w.cx + c * x - s * y, w.cy + s * x + c * y]; };
  function wheelTexture(w) {
    const c = document.createElement('canvas'); c.width = IW; c.height = IH; const x = c.getContext('2d'); x.drawImage(img, 0, 0);
    if (w.clean) {   // remove the cyan leader line / dot printed on the tyre so it does not spin (redrawn static in the FX layer)
      const X0 = w.cx - w.a - 60, Y0 = w.cy - w.b - 10, Wd = 2 * w.a + 80, Hd = 2 * w.b + 20, d = x.getImageData(X0, Y0, Wd, Hd), p = d.data;
      const mask = new Uint8Array(Wd * Hd);
      const near = (px, py) => w.clean.some(([ax, ay, bx, by]) => { const vx = bx - ax, vy = by - ay, t = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / (vx * vx + vy * vy))); return Math.hypot(px - ax - t * vx, py - ay - t * vy) < 15 || Math.hypot(px - bx, py - by) < 19; });
      for (let j = 0; j < Hd; j++) for (let i = 0; i < Wd; i++) {
        const k = (j * Wd + i) * 4, r = p[k], g = p[k + 1], b = p[k + 2];
        if (b - r > 16 && b > 45 && near(X0 + i, Y0 + j)) mask[j * Wd + i] = 1;
      }
      // fill each masked pixel with the wheel's own texture 36° further round (same radius, wheel plane)
      const orig = new Uint8ClampedArray(p), cph = Math.cos(w.phi), sph = Math.sin(w.phi);
      for (let j = 0; j < Hd; j++) for (let i = 0; i < Wd; i++) {
        if (!mask[j * Wd + i]) continue;
        const dx = X0 + i - w.cx, dy = Y0 + j - w.cy, nx = (cph * dx + sph * dy) / w.a, ny = (-sph * dx + cph * dy) / w.b;
        for (const ang of [.63, -.63, 1.26, -1.26]) {
          const rx = nx * Math.cos(ang) - ny * Math.sin(ang), ry = nx * Math.sin(ang) + ny * Math.cos(ang);
          const qx = Math.round(w.cx + cph * rx * w.a - sph * ry * w.b) - X0, qy = Math.round(w.cy + sph * rx * w.a + cph * ry * w.b) - Y0;
          if (qx < 0 || qy < 0 || qx >= Wd || qy >= Hd || mask[qy * Wd + qx]) continue;
          const k = (j * Wd + i) * 4, q = (qy * Wd + qx) * 4; p[k] = orig[q]; p[k + 1] = orig[q + 1]; p[k + 2] = orig[q + 2]; break;
        }
      }
      x.putImageData(d, X0, Y0);
    }
    if (w.cutY) {   // rebuild the hidden lower part of the wheel from its upper part turned 180° in the wheel plane
      x.save(); x.beginPath(); x.ellipse(w.cx, w.cy, w.a, w.b, w.phi, 0, Math.PI * 2); x.clip(); x.beginPath(); x.rect(0, w.cutY, IW, IH); x.clip();
      x.setTransform(...rimMatrix(w, Math.PI)); x.drawImage(c, 0, 0); x.restore();
    }
    return c;
  }
  /* unwrap the visible tread band into a strip (u: along the circumference, v: across the tread) */
  function treadStrip(w, src) {
    const T = w.tread, A = (T.a1 - T.a0) * Math.PI / 180, L = Math.round(A * (w.a + w.b) / 2), Wb = 40;
    const sd = src.getContext('2d').getImageData(0, 0, IW, IH).data;
    const c = document.createElement('canvas'); c.width = L; c.height = Wb; const x = c.getContext('2d'), o = x.createImageData(L, Wb);
    for (let u = 0; u < L; u++) {
      const [nx, ny] = rimPt(w, T.a0 * Math.PI / 180 + A * u / L);
      for (let v = 0; v < Wb; v++) {
        const f = .06 + .86 * v / (Wb - 1), px = Math.round(nx + T.off[0] * f), py = Math.round(ny + T.off[1] * f), si = (py * IW + px) * 4, di = (v * L + u) * 4;
        o.data[di] = sd[si]; o.data[di + 1] = sd[si + 1]; o.data[di + 2] = sd[si + 2]; o.data[di + 3] = 255;
      }
    }
    x.putImageData(o, 0, 0);
    return { c, L, Wb, A };
  }
  /* draw source triangle (s) of image `im` onto destination triangle (d) */
  function tri(im, s, d) {
    const [[x0, y0], [x1, y1], [x2, y2]] = s, [[u0, v0], [u1, v1], [u2, v2]] = d;
    const det = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0); if (Math.abs(det) < 1e-6) return;
    const a = ((u1 - u0) * (y2 - y0) - (u2 - u0) * (y1 - y0)) / det, b = ((u2 - u0) * (x1 - x0) - (u1 - u0) * (x2 - x0)) / det;
    const c = ((v1 - v0) * (y2 - y0) - (v2 - v0) * (y1 - y0)) / det, e = ((v2 - v0) * (x1 - x0) - (v1 - v0) * (x2 - x0)) / det;
    const cx = (u0 + u1 + u2) / 3, cy = (v0 + v1 + v2) / 3, g = 1.06;   // slight overdraw hides the seams
    ctx.save(); ctx.beginPath();
    ctx.moveTo(cx + (u0 - cx) * g, cy + (v0 - cy) * g); ctx.lineTo(cx + (u1 - cx) * g, cy + (v1 - cy) * g); ctx.lineTo(cx + (u2 - cx) * g, cy + (v2 - cy) * g); ctx.closePath(); ctx.clip();
    ctx.setTransform(a, c, b, e, u0 - a * x0 - b * y0, v0 - c * x0 - e * y0);
    ctx.drawImage(im, 0, 0); ctx.restore();
  }
  function drawTread(w, th) {
    const T = w.tread, S = w.strip, N = 56, a0 = T.a0 * Math.PI / 180, dA = S.A / N;
    for (let i = 0; i < N; i++) {
      const al = a0 + i * dA;
      // destination quad on screen
      const n0 = rimPt(w, al), n1 = rimPt(w, al + dA), f0 = [n0[0] + T.off[0], n0[1] + T.off[1]], f1 = [n1[0] + T.off[0], n1[1] + T.off[1]];
      // source slice in the strip: content travels with the wheel (α − θ), wrapped on the strip length
      let u = ((i * dA - th) % S.A + S.A) % S.A / S.A * S.L; if (u > S.L - S.L / N - 1) u -= S.L - S.L / N - 1;
      const u1 = u + S.L / N;
      tri(S.c, [[u, 0], [u1, 0], [u1, S.Wb]], [n0, n1, f1]);
      tri(S.c, [[u, 0], [u1, S.Wb], [u, S.Wb]], [n0, f1, f0]);
    }
  }
  function buildWire() {   // Sobel edges tinted cyan → "wireframe" rendering of the render
    const c = document.createElement('canvas'); c.width = IW; c.height = IH; const x = c.getContext('2d'); x.drawImage(img, 0, 0);
    let src; try { src = x.getImageData(0, 0, IW, IH); } catch (e) { return; }
    const g = new Float32Array(IW * IH), d = src.data;
    for (let i = 0; i < IW * IH; i++) g[i] = d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11;
    const out = x.createImageData(IW, IH), o = out.data;
    for (let y = 1; y < IH - 1; y++) for (let xx = 1; xx < IW - 1; xx++) {
      const i = y * IW + xx;
      const gx = -g[i - IW - 1] - 2 * g[i - 1] - g[i + IW - 1] + g[i - IW + 1] + 2 * g[i + 1] + g[i + IW + 1];
      const gy = -g[i - IW - 1] - 2 * g[i - IW] - g[i - IW + 1] + g[i + IW - 1] + 2 * g[i + IW] + g[i + IW + 1];
      const m = Math.min(255, Math.hypot(gx, gy) * .9), k = i * 4, v = m > 38 ? m : 0;
      o[k] = 34 * v / 255; o[k + 1] = 211 * v / 255 + 20 * (v > 0); o[k + 2] = 238 * v / 255 + 17 * (v > 0); o[k + 3] = v ? Math.min(255, v * 1.6) : 0;
    }
    wcv.getContext('2d').putImageData(out, 0, 0);
  }

  /* ---------- FX layer (SVG) ---------- */
  fx.innerHTML = `
    <defs>
      <linearGradient id="h2scan" x1="0" x2="1"><stop offset="0" stop-color="#22d3ee" stop-opacity="0"/><stop offset=".5" stop-color="#7de9ff" stop-opacity=".22"/><stop offset="1" stop-color="#22d3ee" stop-opacity="0"/></linearGradient>
      <filter id="h2blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
      <filter id="h2soft" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="12"/></filter>
    </defs>
    <polygon id="h2pack" points="${PACK}" fill="#2a8bff" opacity="0" filter="url(#h2blur)"/>
    <rect id="h2scanR" x="0" y="130" width="120" height="600" fill="url(#h2scan)"/>
    <line x1="420" y1="563" x2="497" y2="522" stroke="#22d3ee" stroke-width="5" opacity=".35" filter="url(#h2blur)"/><line x1="420" y1="563" x2="497" y2="522" stroke="#8eeeff" stroke-width="1.6"/>
    <g id="h2flows"></g><g id="h2glows"></g><g id="h2hots"></g>`;
  const packEl = fx.querySelector('#h2pack'), scanEl = fx.querySelector('#h2scanR');
  const flowEls = FLOWS.map(f => {
    const g = document.createElementNS(NS, 'g');
    g.innerHTML = `<path d="${f.d}" fill="none" stroke="#ff9a3d" stroke-width="7" stroke-linecap="round" opacity=".22" filter="url(#h2blur)"/><path d="${f.d}" fill="none" stroke="#ffd9a8" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="5 16"/>`;
    fx.querySelector('#h2flows').appendChild(g);
    return { g, halo: g.children[0], p: g.children[1], off: 0, to: f.to };
  });
  const GLOW = [['bms', 600, 351, 34, '#39ff88'], ['fpt', 340, 441, 30, '#22d3ee'], ['eax', 950, 366, 26, '#22d3ee'], ['pim', 907, 289, 20, '#22d3ee']];
  const glowEls = GLOW.map(([id, x, y, r, c]) => { const e = document.createElementNS(NS, 'circle'); e.setAttribute('cx', x); e.setAttribute('cy', y); e.setAttribute('r', r); e.setAttribute('fill', c); e.setAttribute('filter', 'url(#h2soft)'); fx.querySelector('#h2glows').appendChild(e); return { id, e }; });
  const hotEls = {};
  ORDER.forEach(id => {
    const [x, y] = HOT[id], g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'hot'); g.dataset.id = id;
    g.innerHTML = `<circle cx="${x}" cy="${y}" r="16" class="hr"/><circle cx="${x}" cy="${y}" r="5" class="hd"/><circle cx="${x}" cy="${y}" r="22" fill="transparent" class="hh"/>`;
    fx.querySelector('#h2hots').appendChild(g); hotEls[id] = g;
    g.addEventListener('mouseenter', () => { hoverId = id; }); g.addEventListener('mouseleave', () => { if (hoverId === id) hoverId = null; });
    g.addEventListener('click', e => { e.stopPropagation(); lock(locked === id ? null : id); });
  });

  /* ---------- live cards over the printed ones ---------- */
  const cards = {};
  ORDER.forEach(id => {
    const d = COMPONENTS[id], [x, y, w, h] = COVER[id];
    const el = document.createElement('div'); el.className = 'h2c' + (id === 'bms' ? ' big' : ''); el.dataset.id = id; el.tabIndex = 0; el.setAttribute('role', 'button');
    el.setAttribute('aria-label', `${d.name} — ${d.sub}. Enter to lock the details.`);
    el.style.minHeight = h + 'px';
    const head = id === 'bms' ? `<b>${d.name}</b><small>${d.sub}</small>` : `<span class="ci">${icon(d.icon)}</span><span><b>${d.name}</b><small class="sub">${d.sub}</small></span>`;
    el.innerHTML = `<div class="hd">${head}</div><dl class="mx"></dl>${id === 'bms' ? `<p>${d.desc}</p><em>${d.code}</em>` : ''}`;
    covers.appendChild(el); cards[id] = el;
    el.addEventListener('mouseenter', () => { hoverId = id; }); el.addEventListener('mouseleave', () => { if (hoverId === id) hoverId = null; });
    el.addEventListener('click', e => { e.stopPropagation(); lock(locked === id ? null : id); });
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); lock(locked === id ? null : id); } });
  });
  function layoutCards() {
    ORDER.forEach(id => {
      const el = cards[id], [x, y, w, h] = COVER[id], ex = exploded && EXPL[id];
      const left = ex ? ex[0] : x, width = ex ? ex[2] : w, grow = ex ? ex[1] : GROW[id];
      el.style.left = left + 'px'; el.style.width = width + 'px';
      if (grow === 'u') { el.style.top = ''; el.style.bottom = (IH - y - h) + 'px'; } else { el.style.bottom = ''; el.style.top = y + 'px'; }
    });
  }
  $('#h2OverList').innerHTML = OVERVIEW.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
  const socEl = $('#h2Soc');

  /* ---------- detail panel (hover / lock) ---------- */
  let hoverId = null, locked = null, shown = null, shownKey = '';
  const narrow = () => wrap.clientWidth < 760;
  function detailHTML(id) {
    const d = COMPONENTS[id], isL = locked === id;
    return `<div class="dh"><span class="ci">${icon(d.icon)}</span><span><b>${d.name}</b><small>${d.sub}</small></span><em>${d.code}</em></div>
      <dl class="mx"></dl><p>${d.desc}</p>
      <div class="dl">${d.links.map(l => `<a href="${l.href}">${l.label} →</a>`).join('')}</div>
      <div class="df"><span class="${isL ? 'lk' : ''}">${isL ? 'LOCKED · ESC TO RELEASE' : 'CLICK TO LOCK'}</span><span><button type="button" data-focus>Zoom</button>${isL ? ' · <button type="button" data-release>Release</button>' : ''}</span></div>
      <div class="ds">${d.group} · simulated values</div>`;
  }
  function fill(box, id, n) { const dl = box.querySelector('.mx'); if (dl) dl.innerHTML = COMPONENTS[id].metrics(sim).slice(0, n).map(([k, v, tn]) => `<dt>${k}</dt><dd class="${tn || ''}">${v}</dd>`).join(''); }
  function placeDetail(id) {
    const [x, y, w, h] = COVER[id], dw = 270, dh = det.offsetHeight || 300;
    let left = x + w / 2 - dw / 2, top = GROW[id] === 'u' ? y - dh - 12 : y + h + 12;
    if (id === 'bms') { left = x + w + 14; top = y; }
    if (id === 'pim') left = x + w - dw;
    if (id === 'eax') { left = x + w - dw; top = y - dh - 12; }
    if (id === 'bat') top = y - dh - 12;
    left = Math.max(8, Math.min(IW - dw - 8, left)); top = Math.max(70, Math.min(IH - dh - 8, top));
    det.style.left = left + 'px'; det.style.top = top + 'px';
  }
  function showDetail(id) {
    const key = (id || '') + '|' + (locked === id) + '|' + narrow();
    if (key === shownKey) return; shownKey = key; shown = id;
    Object.entries(cards).forEach(([k, c]) => c.classList.toggle('on', k === id));
    Object.entries(hotEls).forEach(([k, g]) => g.classList.toggle('on', k === id));
    if (!id) { det.hidden = true; sheet.hidden = true; return; }
    const target = narrow() ? sheet : det;
    (narrow() ? det : sheet).hidden = true;
    target.innerHTML = detailHTML(id); target.hidden = false; fill(target, id, 9);
    const f = target.querySelector('[data-focus]'); if (f) f.addEventListener('click', e => { e.stopPropagation(); zoomTo(HOT[id][0], HOT[id][1], 2); });
    const r = target.querySelector('[data-release]'); if (r) r.addEventListener('click', e => { e.stopPropagation(); lock(null); });
    if (!narrow()) placeDetail(id);
  }
  function lock(id) { locked = id || null; shownKey = ''; if (id) stopAuto(); }
  det.addEventListener('mouseenter', () => { hoverId = shown; }); det.addEventListener('mouseleave', () => { hoverId = null; });
  det.addEventListener('pointerdown', e => e.stopPropagation()); det.addEventListener('click', e => e.stopPropagation());

  /* ---------- view: tilt (orbit), pan, zoom ---------- */
  const V = { z: 1, tx: 0, ty: 0, rx: 0, ry: 0 }, T = { z: 1, tx: 0, ty: 0, rx: 0, ry: 0 };
  let tool = 'orbit', drag = null, scale = 1;
  const clampT = () => { T.z = Math.max(1, Math.min(3, T.z)); const m = (T.z - 1) * .5; T.tx = Math.max(-IW * m, Math.min(IW * m, T.tx)); T.ty = Math.max(-IH * m, Math.min(IH * m, T.ty)); T.rx = Math.max(-14, Math.min(14, T.rx)); T.ry = Math.max(-22, Math.min(22, T.ry)); };
  function zoomTo(x, y, z) { T.z = z; T.tx = (IW / 2 - x) * z; T.ty = (IH / 2 - y) * z; T.rx = T.ry = 0; clampT(); }
  function resetView() { Object.assign(T, { z: 1, tx: 0, ty: 0, rx: 0, ry: 0 }); }
  const onUI = e => e.target.closest('.h2c,.h2-det,.hot');
  tilt.addEventListener('pointerdown', e => { if (onUI(e)) return; drag = { x: e.clientX, y: e.clientY, t: { ...T }, moved: 0 }; try { tilt.setPointerCapture(e.pointerId); } catch (_) {} stopAuto(); });
  tilt.addEventListener('pointermove', e => {
    if (!drag) return; const dx = (e.clientX - drag.x) / scale, dy = (e.clientY - drag.y) / scale; drag.moved = Math.max(drag.moved, Math.hypot(dx, dy));
    if (tool === 'orbit') { T.ry = drag.t.ry + dx * .06; T.rx = drag.t.rx - dy * .05; }
    else if (tool === 'pan') { T.tx = drag.t.tx + dx; T.ty = drag.t.ty + dy; }
    else T.z = drag.t.z * Math.exp(-dy * .004);
    clampT();
  });
  tilt.addEventListener('pointerup', e => { if (drag && drag.moved < 4 && !onUI(e)) lock(null); drag = null; });
  tilt.addEventListener('pointercancel', () => { drag = null; });
  tilt.addEventListener('wheel', e => { if (tool !== 'zoom' && !e.ctrlKey) return; e.preventDefault(); T.z *= Math.exp(-e.deltaY * .0015); clampT(); }, { passive: false });
  tilt.addEventListener('dblclick', e => { if (onUI(e)) return; if (T.z > 1.05) resetView(); else { T.z = 1.8; clampT(); } });

  function fit() { scale = wrap.clientWidth / IW; stage.style.transform = `scale(${scale})`; wrap.style.height = IH * scale + 'px'; shownKey = ''; }
  new ResizeObserver(fit).observe(wrap); fit();

  /* ---------- toolbar ---------- */
  const press = (sel, on) => $$(sel).forEach(b => b.setAttribute('aria-pressed', String(on(b))));
  let xray = true, wire = false, exploded = false, auto = false, autoT = 0, autoI = -1;
  layoutCards();
  function setTool(tt) { tool = tt; press('[data-tool]', b => b.dataset.tool === tt); tilt.dataset.tool = tt; }
  function setView(v) { press('[data-view]', b => b.dataset.view === v); if (v === 'top') zoomTo(735, 410, 1.75); else resetView(); }
  function setW(on) { wire = on; root.classList.toggle('wire', on); press('[data-act="wire"]', () => on); }
  function setX(on) { xray = on; root.classList.toggle('noxray', !on); press('[data-act="xray"]', () => on); if (on && wire) setW(false); }
  function setE(on) { exploded = on; root.classList.toggle('exploded', on); press('[data-act="explode"]', () => on); liveT = 1; layoutCards(); }
  function startAuto() { auto = true; autoT = 0; autoI = -1; press('[data-act="auto"]', () => true); }
  function stopAuto() { if (!auto) return; auto = false; press('[data-act="auto"]', () => false); hoverId = null; T.rx = T.ry = 0; }
  function reset() { stopAuto(); setTool('orbit'); setView('iso'); setX(true); setW(false); setE(false); lock(null); }
  const ACT = { explode: () => setE(!exploded), xray: () => setX(!xray), wire: () => setW(!wire), auto: () => (auto ? stopAuto() : startAuto()), reset };
  $$('[data-tool]').forEach(b => b.addEventListener('click', () => setTool(b.dataset.tool)));
  $$('[data-view]').forEach(b => b.addEventListener('click', () => setView(b.dataset.view)));
  $$('[data-act]').forEach(b => b.addEventListener('click', () => ACT[b.dataset.act]()));
  setTool('orbit');
  const stLbl = $('#ivStateLbl');
  $$('[data-mode]').forEach(b => b.addEventListener('click', () => {
    sim.mode = b.dataset.mode; press('[data-mode]', x => x === b);
    stLbl.textContent = STATE_LABEL[sim.mode]; stLbl.classList.toggle('bad', sim.mode === 'FAULT'); root.dataset.mode = sim.mode; liveT = 1;
  }));
  root.dataset.mode = sim.mode;
  const KEYS = { o: () => setTool('orbit'), p: () => setTool('pan'), z: () => setTool('zoom'), 1: () => setView('iso'), 2: () => setView('top'), e: ACT.explode, x: ACT.xray, w: ACT.wire, a: ACT.auto, r: reset };
  root.addEventListener('keydown', e => {
    if (e.key === 'Escape') { lock(null); return; }
    if (e.ctrlKey || e.metaKey || e.altKey || e.target.matches('input')) return;
    const f = KEYS[e.key.toLowerCase()]; if (f) { f(); e.preventDefault(); }
  });

  /* ---------- per frame ---------- */
  const wheelAng = WHEELS.map(() => 0);
  let t = 0, liveT = 1;
  function drawCanvas() {
    if (!ready) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(img, 0, 0);
    WHEELS.forEach((w, i) => {
      if (w.strip) drawTread(w, wheelAng[i]);
      ctx.save();
      ctx.beginPath(); ctx.ellipse(w.cx, w.cy, w.a, w.b, w.phi, 0, Math.PI * 2); ctx.clip();
      ctx.setTransform(...rimMatrix(w, wheelAng[i]));
      ctx.drawImage(tex[i] || img, 0, 0);
      ctx.restore();
    });
  }
  function frame(dt) {
    t += dt;
    sim.step(dt); scope.draw(sim, dt);
    const run = sim.mode === 'DRIVE' || sim.mode === 'REGEN', fault = sim.mode === 'FAULT', charge = sim.mode === 'CHARGE';
    // wheels: rolling direction = car moving to the left (front), speed capped so the spokes stay readable
    const omega = run ? Math.min(7, sim.kmh / 3.6 / .37 * .22) : 0;
    WHEELS.forEach((w, i) => { wheelAng[i] = (wheelAng[i] - omega * dt) % (Math.PI * 2); });
    drawCanvas();
    // energy flow along the HV cables
    const level = Math.min(1.5, .35 + Math.abs(sim.power) / 200e3);
    const dir = sim.mode === 'REGEN' || charge ? 1 : -1;
    const col = sim.mode === 'REGEN' ? '#9dffc8' : charge ? '#9fe8ff' : '#ffd9a8';
    flowEls.forEach(f => {
      const on = xray && !fault && (run || (charge && f.to !== 'eax'));
      f.g.style.opacity = on ? 1 : 0;
      f.off += dir * dt * 60 * level; f.p.setAttribute('stroke-dashoffset', f.off.toFixed(1)); f.p.setAttribute('stroke', col);
      f.halo.setAttribute('stroke', sim.mode === 'REGEN' ? '#34d399' : charge ? '#22d3ee' : '#ff9a3d');
    });
    // glows + pack light
    const pulse = .5 + .5 * Math.sin(t * 3);
    glowEls.forEach(g => {
      let o = .2 + .25 * pulse;
      if (g.id === 'bms') { g.e.setAttribute('fill', fault ? (Math.sin(t * 10) > 0 ? '#ff3b4a' : '#4a0010') : '#39ff88'); if (fault) o = .75; }
      else if (!run) o *= .35;
      if (shown === g.id) o += .25;
      g.e.setAttribute('opacity', xray ? o.toFixed(2) : 0);
    });
    packEl.setAttribute('opacity', xray ? (charge ? .22 + .2 * pulse : .08 + .1 * pulse + Math.min(.15, Math.abs(sim.ipack) / 2500)).toFixed(2) : 0);
    packEl.setAttribute('fill', fault ? '#ff3b4a' : charge ? '#22d3ee' : '#2a8bff');
    scanEl.setAttribute('x', (120 + ((t * 170) % 1100)).toFixed(0)); scanEl.style.opacity = xray ? 1 : 0;
    // auto tour
    if (auto) { autoT -= dt; if (autoT <= 0) { autoI = (autoI + 1) % ORDER.length; hoverId = ORDER[autoI]; autoT = 3.2; } T.ry = 7 * Math.sin(t * .35); T.rx = 2.5 * Math.sin(t * .23); }
    // view damping
    const k = Math.min(1, dt * 7); for (const key in V) V[key] += (T[key] - V[key]) * k;
    tilt.style.transform = `translate(${V.tx.toFixed(2)}px,${V.ty.toFixed(2)}px) scale(${V.z.toFixed(4)}) rotateX(${V.rx.toFixed(2)}deg) rotateY(${V.ry.toFixed(2)}deg)`;
    // details + live values
    showDetail(locked || hoverId);
    liveT += dt;
    if (liveT > .25) {
      liveT = 0;
      ORDER.forEach(id => fill(cards[id], id, id === 'bms' || exploded ? 3 : 0));
      cards.pim.querySelector('.sub').textContent = COMPONENTS.pim.sub2(sim);
      if (shown) fill(narrow() ? sheet : det, shown, 9);
      socEl.style.height = sim.soc.toFixed(0) + '%';
    }
  }

  let visible = true, last = performance.now();
  new IntersectionObserver(es => es.forEach(e => { visible = e.isIntersecting; }), { rootMargin: '100px' }).observe(root);
  function loop(now) { const dt = Math.min(.05, (now - last) / 1000); last = now; if (visible && !document.hidden) frame(dt); requestAnimationFrame(loop); }
  requestAnimationFrame(loop);
  window.__ivx = { sim, lock, setE, setW, setX, setView, zoomTo, wheels: () => wheelAng.slice() };
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
