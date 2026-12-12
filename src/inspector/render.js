/* ---------------------------------------------------------------------
   RENDER view: the high-detail X-ray illustration of the vehicle, made
   interactive with hotspots, live callouts, highlight rings and animated
   HV / CAN-FD flows drawn over it. The 3D model takes over as soon as the
   user orbits, zooms or picks a 3D tool.
   All coordinates below are in image pixels (IMG.w × IMG.h).
   --------------------------------------------------------------------- */

export const IMG = { src: 'assets/img/ev-xray-render.jpg', w: 1170, h: 752 };

/** Where each callout sits (x, y, w, h) and where its leader meets the part (ax, ay). */
export const LAYOUT = {
  can: { box: [346, 24, 196, 60], a: [600, 246] },
  vcu: { box: [712, 24, 178, 60], a: [660, 176] },
  pim: { box: [934, 84, 206, 60], a: [805, 243] },
  bms: { box: [42, 174, 204, 102], a: [370, 422] },
  bat: { box: [72, 656, 302, 62], a: [495, 606] },
  mot: { box: [852, 656, 292, 62], a: [768, 452] }
};

/** Hit areas (ellipses) — smallest match wins. */
const HOT = {
  vcu: [655, 182, 58, 26], pim: [775, 266, 62, 36], mot: [830, 356, 72, 48],
  bms: [372, 428, 84, 42], can: [588, 300, 34, 70], bat: [690, 448, 200, 72]
};

/** Flow paths over the picture. */
const FLOWS = [
  { k: 'can', pts: [[418, 404], [480, 396], [545, 376], [562, 332], [592, 296], [626, 262], [642, 228], [652, 192]], n: 3, speed: .32 },
  { k: 'can', pts: [[668, 192], [672, 230], [700, 256], [738, 268]], n: 2, speed: .45 },
  { k: 'hv', pts: [[640, 430], [720, 420], [800, 404], [845, 388], [846, 368]], n: 5, speed: .5 },
  { k: 'ph', pts: [[800, 290], [812, 312], [822, 334]], n: 3, speed: .9 }
];

const NS = 'http://www.w3.org/2000/svg';
const mk = (t, a, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };

export function createRender(view) {
  const layer = document.createElement('div'); layer.className = 'insp-render';
  const img = new Image(); img.src = IMG.src; img.alt = 'X-ray illustration of the electric vehicle: battery pack, BMS board, VCU, inverter and motor'; img.draggable = false;
  layer.appendChild(img);
  const svg = mk('svg', { class: 'insp-render-ov', viewBox: `0 0 ${IMG.w} ${IMG.h}`, preserveAspectRatio: 'xMidYMid meet' }); layer.appendChild(svg);
  view.insertBefore(layer, view.querySelector('canvas'));

  // highlight rings
  const rings = {};
  Object.entries(HOT).forEach(([id, [cx, cy, rx, ry]]) => {
    const g = mk('g', { class: 'rr', 'data-id': id }, svg);
    mk('ellipse', { cx, cy, rx: rx + 6, ry: ry + 6, class: 'rr-o' }, g);
    mk('ellipse', { cx, cy, rx, ry, class: 'rr-i' }, g);
    rings[id] = g;
  });
  // anchor dots (where the baked leaders touch the parts)
  const dots = {};
  Object.entries(LAYOUT).forEach(([id, L]) => { const g = mk('g', { class: 'ra', 'data-id': id }, svg); mk('circle', { cx: L.a[0], cy: L.a[1], r: 4.5, class: 'ra-d' }, g); dots[id] = { g, halo: mk('circle', { cx: L.a[0], cy: L.a[1], r: 6, class: 'ra-h' }, g) }; });
  // flows
  const flows = FLOWS.map(f => {
    const d = 'M' + f.pts.map(p => p.join(' ')).join(' L');
    const path = mk('path', { d, class: 'rf-p ' + f.k }, svg);
    const balls = Array.from({ length: f.n }, () => mk('circle', { r: f.k === 'can' ? 4 : 5, class: 'rf-b ' + f.k }, svg));
    return { ...f, path, balls, len: 0, ph: Math.random() };
  });

  /** Displayed image rectangle inside the view (object-fit: contain). */
  let inset = { t: 0, b: 0 };
  function rect() {
    const vw = view.clientWidth, vh = view.clientHeight, ah = Math.max(50, vh - inset.t - inset.b), s = Math.min(vw / IMG.w, ah / IMG.h);
    return { s, x: (vw - IMG.w * s) / 2, y: inset.t + (ah - IMG.h * s) / 2, vw, vh };
  }
  function layout(top, bottom) {
    inset = { t: top, b: bottom }; const r = rect();
    [img, svg].forEach(n => { n.style.left = r.x + 'px'; n.style.top = r.y + 'px'; n.style.width = IMG.w * r.s + 'px'; n.style.height = IMG.h * r.s + 'px'; });
  }
  function toImg(clientX, clientY) {
    const r = view.getBoundingClientRect(), R = rect();
    return [(clientX - r.left - R.x) / R.s, (clientY - r.top - R.y) / R.s];
  }
  function pick(clientX, clientY) {
    const [x, y] = toImg(clientX, clientY); let best = null, bd = Infinity;
    Object.entries(HOT).forEach(([id, [cx, cy, rx, ry]]) => { const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2; if (d <= 1 && rx * ry < bd) { bd = rx * ry; best = id; } });
    return best;
  }
  function draw(t, st) {
    const { focus, hovered, locked, mode, flowsOn, reduce, dt } = st;
    Object.entries(rings).forEach(([id, g]) => {
      g.classList.toggle('on', !!focus && focus.includes(id));
      g.classList.toggle('hl', hovered === id || locked === id);
    });
    Object.entries(dots).forEach(([id, o], i) => {
      const dim = focus && !focus.includes(id); o.g.style.opacity = dim ? .3 : 1;
      const k = reduce ? 0 : ((t * .9 + i * .17) % 1); o.halo.setAttribute('r', (5 + k * 12).toFixed(1)); o.halo.style.opacity = reduce ? 0 : ((1 - k) * .8).toFixed(2);
    });
    const dir = mode === 'REGEN' ? -1 : 1;
    flows.forEach(f => {
      if (!f.len) f.len = f.path.getTotalLength();
      const active = f.k === 'can' ? true : mode !== 'CHARGE';
      const on = active && (!flowsOn || flowsOn.includes(f.k === 'ph' ? 'ph' : f.k));
      f.ph = reduce ? f.ph : (f.ph + (f.k === 'can' ? 1 : dir) * f.speed * dt + 10) % 1;
      f.balls.forEach((b, i) => {
        const u = (f.ph + i / f.n) % 1, p = f.path.getPointAtLength(u * f.len);
        b.setAttribute('cx', p.x.toFixed(1)); b.setAttribute('cy', p.y.toFixed(1));
        b.style.opacity = on ? (Math.sin(u * Math.PI) * .95).toFixed(2) : 0;
      });
    });
  }
  return { layer, rect, layout, pick, draw, LAYOUT };
}
