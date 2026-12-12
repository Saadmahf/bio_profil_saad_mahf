/* ---------------------------------------------------------------------
   RENDER engine — the X-ray illustration is the only vehicle view.
   Every inspector tool works on it:
     ORBIT      drag → 3D tilt of the whole scene (CSS perspective), the
                cut-out parts float above the body for real parallax
     PAN/ZOOM   right-drag / wheel / tool buttons, zoom around the cursor
     ISOMETRIC  preset tilt · TOP preset looking down · RESET home view
     EXPLODED   parts (BMS, VCU, PIM, IPMSM, pack) lift out of the body,
                their place is ghosted, leaders follow them
     X-RAY off  internals blacked out → solid body
     WIREFRAME  edge-detected cyan blueprint over a dimmed render
     AUTO       slow automatic sway
   Exposes the same API the old WebGL scene had, so main.js barely changes.
   All coordinates are image pixels (IMG.w × IMG.h).
   --------------------------------------------------------------------- */

export const IMG = { src: 'assets/img/ev-xray-render.jpg', w: 1170, h: 752 };
const A = 'assets/img/';

/** Callout boxes (x, y, w, h) in image pixels. */
export const LAYOUT = {
  can: { box: [330, 22, 200, 58] },
  vcu: { box: [726, 22, 178, 58] },
  pim: { box: [934, 96, 206, 58] },
  bms: { box: [40, 196, 210, 96] },
  bat: { box: [70, 650, 302, 60] },
  mot: { box: [852, 650, 292, 60] }
};

/** Cut-out parts: bitmap box [x, y, w, h], outline polygon, anchor, exploded offset [dx, dy], lift (px). */
const PARTS = {
  bms: { box: [282, 385, 189, 94], poly: [[290, 432], [330, 398], [408, 393], [462, 418], [460, 447], [410, 470], [330, 467], [293, 447]], a: [372, 428], ex: [-80, -105], z: 46 },
  vcu: { box: [594, 155, 117, 54], poly: [[602, 172], [640, 163], [697, 168], [702, 190], [660, 200], [604, 193]], a: [652, 176], ex: [0, -95], z: 60 },
  pim: { box: [710, 232, 133, 76], poly: [[718, 262], [745, 243], [802, 240], [834, 256], [832, 284], [795, 299], [742, 295], [718, 281]], a: [776, 262], ex: [70, -110], z: 56 },
  mot: { box: [748, 301, 159, 105], poly: [[756, 332], [790, 309], [852, 316], [898, 343], [898, 382], [860, 397], [800, 394], [758, 377]], a: [828, 352], ex: [140, -30], z: 42 },
  bat: { box: [454, 350, 441, 183], poly: [[462, 425], [650, 360], [692, 358], [872, 403], [886, 440], [640, 524], [600, 520], [560, 495], [462, 450]], a: [690, 440], ex: [0, 95], z: 22 }
};
/** CAN-FD harness (no cut-out): hit polygon + anchor. */
const CAN = { poly: [[420, 392], [545, 362], [590, 290], [640, 230], [650, 196], [690, 196], [672, 244], [744, 268], [736, 288], [660, 262], [612, 310], [566, 384], [426, 416]], a: [592, 300] };

/** Animated flows (hidden in exploded view). */
const FLOWS = [
  { k: 'can', pts: [[418, 404], [480, 396], [545, 376], [562, 332], [592, 296], [626, 262], [642, 228], [652, 192]], n: 3, speed: .32 },
  { k: 'can', pts: [[668, 192], [672, 230], [700, 256], [738, 268]], n: 2, speed: .45 },
  { k: 'hv', pts: [[640, 430], [720, 420], [800, 404], [845, 388], [846, 368]], n: 5, speed: .5 },
  { k: 'ph', pts: [[800, 290], [812, 312], [822, 334]], n: 3, speed: .9 }
];

const NS = 'http://www.w3.org/2000/svg';
const mk = (t, a, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
const el = (tag, cls, p) => { const n = document.createElement(tag); if (cls) n.className = cls; if (p) p.appendChild(n); return n; };
const lerp = (a, b, k) => a + (b - a) * k;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smooth = x => x * x * (3 - 2 * x);

export function createRender(view) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* ---------- DOM ---------- */
  const layer = el('div', 'insp-render'); view.insertBefore(layer, view.firstChild);
  const stage = el('div', 'rv-stage', layer);
  const world = el('div', 'rv-world', stage);
  const base = el('img', 'rv-base', world); base.src = IMG.src; base.alt = 'X-ray illustration of the electric vehicle: battery pack, BMS board, VCU, inverter and IPMSM motor'; base.draggable = false;
  const holes = el('img', 'rv-holes', world); holes.src = A + 'render-holes.png'; holes.alt = ''; holes.draggable = false;
  const edges = el('img', 'rv-edges', world); edges.src = A + 'render-edges.png'; edges.alt = ''; edges.draggable = false;
  const ov = mk('svg', { class: 'rv-ov', viewBox: `0 0 ${IMG.w} ${IMG.h}` }, world);
  // CAN harness hotspot + ring
  const canG = mk('g', { class: 'rr', 'data-id': 'can' }, ov);
  mk('polygon', { points: CAN.poly.map(p => p.join(',')).join(' '), class: 'rr-i hit', 'data-hit': 'can' }, canG);
  const canAnchor = el('i', 'rv-anchor', world); canAnchor.style.left = CAN.a[0] + 'px'; canAnchor.style.top = CAN.a[1] + 'px';
  // cut-out parts
  const parts = {};
  Object.entries(PARTS).forEach(([id, P]) => {
    const [x, y, w, h] = P.box;
    const c = el('div', 'rv-cut', world); c.dataset.id = id; c.style.left = x + 'px'; c.style.top = y + 'px'; c.style.width = w + 'px'; c.style.height = h + 'px';
    const im = el('img', '', c); im.src = A + `render-cut-${id}.png`; im.alt = ''; im.draggable = false;
    const s = mk('svg', { class: 'rv-cut-ov', viewBox: `0 0 ${w} ${h}`, width: w, height: h }, c);
    const g = mk('g', { class: 'rr', 'data-id': id }, s);
    const pts = P.poly.map(([px, py]) => `${px - x},${py - y}`).join(' ');
    mk('polygon', { points: pts, class: 'rr-o' }, g);
    mk('polygon', { points: pts, class: 'rr-i hit', 'data-hit': id }, g);
    const an = el('i', 'rv-anchor', c); an.style.left = (P.a[0] - x) + 'px'; an.style.top = (P.a[1] - y) + 'px';
    parts[id] = { el: c, ring: g, anchor: an, P };
  });
  // flows
  const flows = FLOWS.map(f => {
    const path = mk('path', { d: 'M' + f.pts.map(p => p.join(' ')).join(' L'), class: 'rf-p' }, ov);
    const balls = Array.from({ length: f.n }, () => mk('circle', { r: f.k === 'can' ? 4 : 5, class: 'rf-b ' + f.k }, ov));
    return { ...f, path, balls, len: 0, ph: Math.random() };
  });
  // HUD axis gizmo (screen space)
  const giz = mk('svg', { class: 'rv-giz', viewBox: '-40 -40 80 80', width: 80, height: 80 }, layer);
  const gx = mk('line', { class: 'gx' }, giz), gy = mk('line', { class: 'gy' }, giz), gz = mk('line', { class: 'gz' }, giz);
  const tx = mk('text', { class: 'gx' }, giz), ty = mk('text', { class: 'gy' }, giz), tz = mk('text', { class: 'gz' }, giz);
  tx.textContent = 'X'; ty.textContent = 'Y'; tz.textContent = 'Z';

  /* ---------- view state ---------- */
  const HOME = { yaw: 0, pitch: 0, zoom: 1, px: 0, py: 0 };
  const cur = { ...HOME }, tgt = { ...HOME };
  let ex = 0, exT = 0, xr = 1, xrT = 1, wf = 0, wfT = 0, auto = !reduce, tool = 'orbit', t = 0;
  let focus = null, flowsOn = null, hovered = null, locked = null, mode = 'DRIVE';
  let onHover = () => {}, onPick = () => {};

  /* ---------- layout ---------- */
  let inset = { t: 0, b: 0 }, R = { s: 1, x: 0, y: 0, vw: 1, vh: 1 };
  function rect() {
    const vw = view.clientWidth, vh = view.clientHeight, ah = Math.max(50, vh - inset.t - inset.b), s = Math.min(vw / IMG.w, ah / IMG.h);
    return { s, x: (vw - IMG.w * s) / 2, y: inset.t + (ah - IMG.h * s) / 2, vw, vh };
  }
  function layout(top, bottom) { inset = { t: top, b: bottom }; R = rect(); stage.style.left = R.x + 'px'; stage.style.top = R.y + 'px'; stage.style.width = IMG.w * R.s + 'px'; stage.style.height = IMG.h * R.s + 'px'; }

  /* ---------- interaction ---------- */
  let drag = null;
  const hitId = e => { const n = e.target.closest && e.target.closest('[data-hit]'); return n ? n.getAttribute('data-hit') : null; };
  function onMove(e) {
    if (drag) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.moved = Math.max(drag.moved, Math.hypot(dx, dy));
      const m = drag.btn === 2 || drag.tool === 'pan' ? 'pan' : drag.tool;
      if (m === 'pan') { tgt.px = drag.px + dx; tgt.py = drag.py + dy; }
      else if (m === 'zoom') tgt.zoom = clamp(drag.zoom * Math.exp(-dy * .006), .6, 2.8);
      else { tgt.yaw = clamp(drag.yaw + dx * .22, -40, 40); tgt.pitch = clamp(drag.pitch - dy * .18, -12, 55); }
      if (drag.moved > 4) { hovered = null; onHover(null); }
      return;
    }
    const id = hitId(e); hovered = id; layer.style.cursor = id ? 'pointer' : tool === 'pan' ? 'move' : tool === 'zoom' ? 'zoom-in' : 'grab'; onHover(id, e.clientX, e.clientY);
  }
  function onDown(e) {
    if (e.button === 1) return; layer.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, y: e.clientY, btn: e.button, tool, moved: 0, ...tgt, downId: hitId(e) };
    layer.style.cursor = 'grabbing';
  }
  function onUp() {
    if (!drag) return; const d = drag; drag = null; layer.style.cursor = '';
    if (d.moved < 5 && d.btn === 0) onPick(d.downId);
  }
  function onWheel(e) {
    e.preventDefault();
    const r = view.getBoundingClientRect(), cx = e.clientX - r.left - (R.x + IMG.w * R.s / 2), cy = e.clientY - r.top - (R.y + IMG.h * R.s / 2);
    const z0 = tgt.zoom, z1 = clamp(z0 * Math.exp(-e.deltaY * .0015), .6, 2.8), k = z1 / z0;
    tgt.px = cx - (cx - tgt.px) * k; tgt.py = cy - (cy - tgt.py) * k; tgt.zoom = z1;
  }
  const noMenu = e => e.preventDefault();
  layer.addEventListener('pointermove', onMove); layer.addEventListener('pointerdown', onDown);
  layer.addEventListener('pointerup', onUp); layer.addEventListener('pointercancel', onUp);
  layer.addEventListener('pointerleave', () => { if (!drag) { hovered = null; onHover(null); } });
  layer.addEventListener('wheel', onWheel, { passive: false }); layer.addEventListener('contextmenu', noMenu);

  /* ---------- per frame ---------- */
  function update(sim, dt) {
    t += dt; mode = sim.mode; const k = Math.min(1, dt * 6);
    const sway = auto && !drag && !reduce;
    cur.yaw = lerp(cur.yaw, tgt.yaw + (sway ? 7 * Math.sin(t * .35) : 0), k);
    cur.pitch = lerp(cur.pitch, tgt.pitch + (sway ? 3 * Math.sin(t * .27) : 0), k);
    cur.zoom = lerp(cur.zoom, tgt.zoom, k); cur.px = lerp(cur.px, tgt.px, k); cur.py = lerp(cur.py, tgt.py, k);
    ex = lerp(ex, exT, Math.min(1, dt * 4)); xr = lerp(xr, xrT, Math.min(1, dt * 5)); wf = lerp(wf, wfT, Math.min(1, dt * 5));
    const e = smooth(clamp(ex, 0, 1));
    world.style.transform = `translate(${cur.px.toFixed(1)}px, ${cur.py.toFixed(1)}px) scale(${(cur.zoom * R.s).toFixed(4)}) rotateX(${cur.pitch.toFixed(2)}deg) rotateY(${cur.yaw.toFixed(2)}deg)`;
    // layers
    base.style.filter = wf > .01 ? `grayscale(${(wf * .8).toFixed(2)}) brightness(${(1 - wf * .55).toFixed(2)})` : '';
    edges.style.opacity = (wf * .95).toFixed(3);
    holes.style.opacity = Math.max(e * .85, (1 - xr) * .93).toFixed(3);
    Object.entries(parts).forEach(([id, p]) => {
      const on = !focus || focus.includes(id);
      p.el.style.transform = `translate3d(${(p.P.ex[0] * e).toFixed(1)}px, ${(p.P.ex[1] * e).toFixed(1)}px, ${(p.P.z * (.35 + e)).toFixed(1)}px)`;
      p.el.style.opacity = (Math.max(xr, e) * (e > .02 && !on ? .45 : 1)).toFixed(3);
      p.el.style.filter = wf > .01 ? `grayscale(${(wf * .8).toFixed(2)}) brightness(${(1 - wf * .45).toFixed(2)})` : '';
      p.ring.classList.toggle('on', !!focus && on);
      p.ring.classList.toggle('hl', hovered === id || locked === id);
      p.el.classList.toggle('lift', e > .02);
    });
    canG.classList.toggle('on', !!focus && focus.includes('can')); canG.classList.toggle('hl', hovered === 'can' || locked === 'can');
    // flows
    const dir = mode === 'REGEN' ? -1 : 1, fAlpha = (1 - e) * Math.max(.15, xr);
    flows.forEach(f => {
      if (!f.len) f.len = f.path.getTotalLength();
      const active = f.k === 'can' ? true : mode !== 'CHARGE';
      const on = active && (!flowsOn || flowsOn.includes(f.k));
      if (!reduce) f.ph = (f.ph + (f.k === 'can' ? 1 : dir) * f.speed * dt + 10) % 1;
      f.balls.forEach((b, i) => {
        const u = (f.ph + i / f.n) % 1, p = f.path.getPointAtLength(u * f.len);
        b.setAttribute('cx', p.x.toFixed(1)); b.setAttribute('cy', p.y.toFixed(1));
        b.style.opacity = on ? (Math.sin(u * Math.PI) * .95 * fAlpha).toFixed(2) : 0;
      });
    });
    // axis gizmo: same rotation as the world (rotateX(p) · rotateY(y))
    const yr = cur.yaw * Math.PI / 180, pr = cur.pitch * Math.PI / 180;
    const proj = v => { const [x, y, z] = v; const x1 = x * Math.cos(yr) + z * Math.sin(yr), z1 = -x * Math.sin(yr) + z * Math.cos(yr); const y2 = y * Math.cos(pr) - z1 * Math.sin(pr); return [x1 * 26, y2 * 26]; };
    [[gx, tx, [1, 0, 0]], [gy, ty, [0, -1, 0]], [gz, tz, [0, 0, 1]]].forEach(([ln, lb, v]) => { const [x, y] = proj(v); ln.setAttribute('x1', 0); ln.setAttribute('y1', 0); ln.setAttribute('x2', x.toFixed(1)); ln.setAttribute('y2', y.toFixed(1)); lb.setAttribute('x', (x * 1.32).toFixed(1)); lb.setAttribute('y', (y * 1.32 + 3).toFixed(1)); });
  }

  /* ---------- projection for leaders ---------- */
  function project(id) {
    const n = id === 'can' ? canAnchor : parts[id] && parts[id].anchor; if (!n) return { x: -99, y: -99, behind: true };
    const r = n.getBoundingClientRect(), v = view.getBoundingClientRect();
    return { x: r.left + r.width / 2 - v.left, y: r.top + r.height / 2 - v.top, behind: false };
  }

  const views = {
    home: () => Object.assign(tgt, HOME),
    iso: () => Object.assign(tgt, { yaw: -22, pitch: 26, zoom: .94, px: 0, py: 10 }),
    top: () => Object.assign(tgt, { yaw: 0, pitch: 52, zoom: .9, px: 0, py: 30 })
  };

  return {
    layer, rect, layout, update, project, LAYOUT,
    projectAxis: () => ({ x: -99, y: -99 }),
    setFocus(ids, fl) { focus = ids; flowsOn = fl; },
    setHoverId(id) { hovered = id; },
    setLocked(id) { locked = id; },
    setExploded(b) { exT = b ? 1 : 0; },
    setXray(b) { xrT = b ? 1 : 0; },
    setWire(b) { wfT = b ? 1 : 0; },
    setAuto(b) { auto = b; },
    setTool(tl) { tool = tl; },
    view(name) { (views[name] || views.home)(); },
    zoomBy(f) { tgt.zoom = clamp(tgt.zoom / f, .6, 2.8); },
    onHover(fn) { onHover = fn; }, onPick(fn) { onPick = fn; },
    dispose() {
      layer.removeEventListener('pointermove', onMove); layer.removeEventListener('pointerdown', onDown);
      layer.removeEventListener('pointerup', onUp); layer.removeEventListener('pointercancel', onUp);
      layer.removeEventListener('wheel', onWheel); layer.removeEventListener('contextmenu', noMenu); layer.remove();
    }
  };
}
