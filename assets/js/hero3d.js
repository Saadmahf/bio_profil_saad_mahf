/* =====================================================================
   HERO 3D — transparent "x-ray" EV: glass body with blueprint contours,
   scan sweep, HV components, energy-flow particles, CAN pulses,
   projected leader labels and an oscilloscope strip.
   window.Hero3D(host) → { focus(keys|null) } or null if WebGL is missing.
   ===================================================================== */
window.Hero3D = function (host) {
  if (!window.THREE) return null;
  const T = THREE;
  const cv = document.createElement('canvas');
  let R;
  try { R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); } catch (e) { return null; }
  if (!R || !R.getContext()) return null;

  const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg';
  const el = (t, a, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };

  host.innerHTML = '';
  host.classList.add('ev3d');
  const wrap = document.createElement('div'); wrap.className = 'ev3d-wrap'; host.appendChild(wrap);
  wrap.appendChild(cv); cv.className = 'ev3d-cv';
  cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Transparent 3D electric vehicle: battery, BMS, inverter, motor and CAN network');
  const ov = el('svg', { class: 'evcomp ev3d-ov', 'aria-hidden': 'true' }); wrap.appendChild(ov);

  R.setPixelRatio(Math.min(2, devicePixelRatio || 1));
  R.setClearColor(0x000000, 0);
  const scene = new T.Scene();
  const cam = new T.PerspectiveCamera(27, 1.5, 0.1, 100);
  const target = new T.Vector3(0.05, 0.5, 0);

  /* ---------------- colours ---------------- */
  const C = {};
  const mats = []; // [material, colourKey, baseOpacity, group]
  const M = (mat, key, op, grp) => { mats.push([mat, key, op, grp || null]); mat.transparent = true; mat.depthWrite = false; mat.opacity = op; return mat; };
  function readColors() { ['--hv', '--sig', '--violet', '--ink', '--muted', '--line2', '--line', '--bg'].forEach(k => C[k] = new T.Color(css(k) || '#888')); }
  readColors();
  const light = () => document.documentElement.getAttribute('data-theme') === 'light';

  /* ---------------- body profile ---------------- */
  const L0 = -2.28, L1 = 2.28; // front (−x) → rear (+x)
  const spline = pts => { const c = new T.SplineCurve(pts.map(p => new T.Vector2(p[0], p[1]))); const s = c.getPoints(400); return u => { let i = 1; while (i < s.length - 1 && s[i].x < u) i++; const a = s[i - 1], b = s[i]; const k = (u - a.x) / ((b.x - a.x) || 1); return a.y + (b.y - a.y) * Math.max(0, Math.min(1, k)); }; };
  const TOP = spline([[0, .6], [.05, .76], [.18, .86], [.31, .95], [.44, 1.36], [.55, 1.43], [.7, 1.4], [.84, 1.22], [.94, 1.02], [1, .82]]);
  const BOT = spline([[0, .36], [.05, .24], [.12, .19], [.5, .17], [.88, .19], [.96, .25], [1, .4]]);
  const HW = spline([[0, .66], [.05, .84], [.15, .91], [.5, .93], [.85, .91], [.95, .85], [1, .7]]);
  const NX = 72, NR = 64;
  function ring(u) {
    const top = TOP(u), bot = BOT(u), w = HW(u), yc = (top + bot) / 2, hh = (top - bot) / 2, belt = Math.min(.98, top - .03);
    const out = [];
    for (let j = 0; j < NR; j++) {
      const th = j / NR * Math.PI * 2, c = Math.cos(th), s = Math.sin(th), n = 4.2;
      const y = yc + hh * Math.sign(s) * Math.pow(Math.abs(s), 2 / n);
      let z = w * Math.sign(c) * Math.pow(Math.abs(c), 2 / n);
      if (y > belt) z *= 1 - .3 * (y - belt) / Math.max(.01, top - belt);
      out.push([L0 + u * (L1 - L0), y, z]);
    }
    return out;
  }
  const G = []; for (let i = 0; i <= NX; i++) G.push(ring(i / NX));

  // glass shell (fresnel)
  const pos = [], idx = [];
  G.forEach(r => r.forEach(p => pos.push(p[0], p[1], p[2])));
  for (let i = 0; i < NX; i++) for (let j = 0; j < NR; j++) { const a = i * NR + j, b = i * NR + (j + 1) % NR, c = (i + 1) * NR + j, d = (i + 1) * NR + (j + 1) % NR; idx.push(a, c, b, b, c, d); }
  const shellG = new T.BufferGeometry(); shellG.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); shellG.setIndex(idx); shellG.computeVertexNormals();
  const glassMat = new T.ShaderMaterial({
    transparent: true, depthWrite: false, side: T.DoubleSide,
    uniforms: { col: { value: new T.Color() }, base: { value: .025 }, rim: { value: .3 }, scan: { value: 0 }, scol: { value: new T.Color() } },
    vertexShader: 'varying vec3 vN; varying vec3 vV; varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; vN = normalize(mat3(modelMatrix)*normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix*viewMatrix*w; }',
    fragmentShader: 'uniform vec3 col; uniform vec3 scol; uniform float base; uniform float rim; uniform float scan; varying vec3 vN; varying vec3 vV; varying vec3 vW; void main(){ float f = pow(1.-abs(dot(normalize(vN),normalize(vV))), 2.4); float s = exp(-pow((vW.x-scan)/.07,2.)); gl_FragColor = vec4(mix(col, scol, s), base + rim*f + .16*s); }'
  });
  const shell = new T.Mesh(shellG, glassMat); scene.add(shell);

  // blueprint contours: cross-sections + longitudinal lines (vertex colours for the scan)
  const lp = [], lx = [];
  const seg = (a, b) => { lp.push(a[0], a[1], a[2], b[0], b[1], b[2]); lx.push(a[0], b[0]); };
  for (let i = 3; i < NX; i += 5) for (let j = 0; j < NR; j++) seg(G[i][j], G[i][(j + 1) % NR]);
  [0, 4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60].forEach(j => { for (let i = 0; i < NX; i++) seg(G[i][j], G[i + 1][j]); });
  // nose and tail caps
  [0, NX].forEach(i => { for (let j = 0; j < NR; j++) seg(G[i][j], G[i][(j + 1) % NR]); });
  const contG = new T.BufferGeometry(); contG.setAttribute('position', new T.Float32BufferAttribute(lp, 3));
  const contCol = new Float32Array(lp.length); contG.setAttribute('color', new T.BufferAttribute(contCol, 3));
  const contMat = M(new T.LineBasicMaterial({ vertexColors: true }), null, .55);
  scene.add(new T.LineSegments(contG, contMat));

  // window outlines (greenhouse) — side glass and windscreen as brighter loops
  function polyAt(us, j) { return us.map(u => { const r = ring(u); return r[j]; }); }
  const winMat = M(new T.LineBasicMaterial({}), '--ink', .35);
  [[14, 18], [46, 50]].forEach(([ja, jb]) => {
    const us = []; for (let u = .34; u <= .86; u += .01) us.push(u);
    const a = polyAt(us, jb === 18 ? 13 : 51), b = polyAt(us, jb === 18 ? 9 : 55);
    const pts = a.concat(b.reverse(), [a[0]]).map(p => new T.Vector3(...p));
    scene.add(new T.Line(new T.BufferGeometry().setFromPoints(pts), winMat));
  });

  /* ---------------- wheels ---------------- */
  const wheels = [];
  const wheelMat = M(new T.LineBasicMaterial({}), '--muted', .75);
  const hubMat = M(new T.LineBasicMaterial({}), '--line2', .9);
  [[-1.42, .86], [-1.42, -.86], [1.42, .86], [1.42, -.86]].forEach(([x, z]) => {
    const g = new T.Group(); g.position.set(x, .34, z); scene.add(g);
    const spin = new T.Group(); g.add(spin);
    const circ = (r, dz, m) => { const p = []; for (let k = 0; k <= 64; k++) { const a = k / 64 * Math.PI * 2; p.push(new T.Vector3(r * Math.cos(a), r * Math.sin(a), dz)); } spin.add(new T.Line(new T.BufferGeometry().setFromPoints(p), m)); };
    circ(.34, .11, wheelMat); circ(.34, -.11, wheelMat); circ(.31, .13, hubMat); circ(.21, .12, hubMat); circ(.06, .12, hubMat);
    const sp = []; for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; sp.push(new T.Vector3(.06 * Math.cos(a), .06 * Math.sin(a), .12), new T.Vector3(.21 * Math.cos(a), .21 * Math.sin(a), .12)); }
    for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; sp.push(new T.Vector3(.34 * Math.cos(a), .34 * Math.sin(a), .11), new T.Vector3(.34 * Math.cos(a), .34 * Math.sin(a), -.11)); }
    spin.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(sp), hubMat));
    wheels.push(spin);
  });

  /* ---------------- components ---------------- */
  const comps = {};
  const grp = k => { const g = new T.Group(); g.userData.k = k; g.userData.f = 1; scene.add(g); comps[k] = g; return g; };
  function box(g, key, cx, cy, cz, sx, sy, sz, fillOp, edgeOp) {
    const geo = new T.BoxGeometry(sx, sy, sz);
    const m = new T.Mesh(geo, M(new T.MeshBasicMaterial({}), key, fillOp, g)); m.position.set(cx, cy, cz); g.add(m);
    const e = new T.LineSegments(new T.EdgesGeometry(geo), M(new T.LineBasicMaterial({}), key, edgeOp, g)); e.position.copy(m.position); g.add(e);
    return m;
  }
  // HV battery with module grid
  const bat = grp('bat');
  box(bat, '--hv', -.08, .27, 0, 2.1, .14, 1.42, .16, .95);
  const mg = [];
  for (let i = 1; i < 10; i++) { const x = -1.13 + i * .21; mg.push(new T.Vector3(x, .341, -.71), new T.Vector3(x, .341, .71)); }
  mg.push(new T.Vector3(-1.13, .341, 0), new T.Vector3(.97, .341, 0));
  bat.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(mg), M(new T.LineBasicMaterial({}), '--hv', .45, bat)));
  const bms = grp('bms'); box(bms, '--sig', -.92, .42, -.38, .34, .1, .3, .22, 1);
  const dcdc = grp('dcdc'); box(dcdc, '--muted', -1.62, .54, .3, .3, .16, .32, .14, .9);
  const inv = grp('inv'); box(inv, '--hv', 1.05, .62, 0, .44, .2, .52, .2, 1);
  const vcu = grp('vcu'); box(vcu, '--violet', -.62, .86, -.12, .26, .09, .22, .22, 1);
  // IPMSM on the rear axle
  const mot = grp('mot');
  const cyl = new T.CylinderGeometry(.2, .2, .44, 40, 1, true); cyl.rotateX(Math.PI / 2);
  const mm = new T.Mesh(cyl, M(new T.MeshBasicMaterial({ side: T.DoubleSide }), '--hv', .14, mot)); mm.position.set(1.42, .34, 0); mot.add(mm);
  const me = new T.LineSegments(new T.EdgesGeometry(cyl, 30), M(new T.LineBasicMaterial({}), '--hv', 1, mot)); me.position.copy(mm.position); mot.add(me);
  const rotor = new T.Group(); rotor.position.set(1.42, .34, 0); mot.add(rotor);
  const rp = []; for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; for (const z of [-.2, .2]) rp.push(new T.Vector3(.04 * Math.cos(a), .04 * Math.sin(a), z), new T.Vector3(.15 * Math.cos(a), .15 * Math.sin(a), z)); rp.push(new T.Vector3(.15 * Math.cos(a), .15 * Math.sin(a), -.2), new T.Vector3(.15 * Math.cos(a), .15 * Math.sin(a), .2)); }
  rotor.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(rp), M(new T.LineBasicMaterial({}), '--hv', .6, mot)));
  const shaft = [new T.Vector3(1.42, .34, -.86), new T.Vector3(1.42, .34, .86)];
  mot.add(new T.Line(new T.BufferGeometry().setFromPoints(shaft), M(new T.LineBasicMaterial({}), '--muted', .7, mot)));

  /* ---------------- cables, energy flow, CAN ---------------- */
  const V = (x, y, z) => new T.Vector3(x, y, z);
  const curves = [];
  grp('can');
  function cable(k, key, pts, n, speed, size, op) {
    const g = comps[k];
    const cur = new T.CatmullRomCurve3(pts, false, 'centripetal');
    g.add(new T.Line(new T.BufferGeometry().setFromPoints(cur.getPoints(80)), M(new T.LineBasicMaterial({}), key, op || .5, g)));
    const pg = new T.BufferGeometry(); pg.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3));
    const pm = M(new T.PointsMaterial({ size, sizeAttenuation: true }), key, 1, g);
    g.add(new T.Points(pg, pm)); curves.push({ cur, pg, n, speed, ph: Math.random() });
  }
  cable('inv', '--hv', [V(.95, .3, .22), V(1.0, .42, .22), V(1.0, .55, .2)], 6, .7, .055);
  cable('inv', '--hv', [V(.95, .3, -.22), V(1.0, .42, -.22), V(1.0, .55, -.2)], 6, .7, .055);
  cable('mot', '--hv', [V(1.2, .58, .1), V(1.36, .5, .1), V(1.42, .52, .05)], 5, 1.1, .05);
  cable('mot', '--hv', [V(1.2, .58, -.1), V(1.36, .5, -.1), V(1.42, .52, -.05)], 5, 1.1, .05);
  cable('dcdc', '--hv', [V(-1.12, .3, .3), V(-1.35, .38, .32), V(-1.5, .5, .3)], 6, .6, .045);
  cable('can', '--violet', [V(-.62, .82, -.12), V(-.75, .62, -.3), V(-.92, .47, -.38)], 4, .5, .045, .7);
  cable('can', '--violet', [V(-.5, .86, -.12), V(.1, .8, -.25), V(.8, .72, -.15), V(.95, .66, -.05)], 7, .35, .045, .7);
  cable('can', '--violet', [V(-.72, .86, -.05), V(-1.2, .7, .2), V(-1.55, .6, .3)], 5, .45, .045, .7);

  /* ---------------- ground ---------------- */
  const gridMat = M(new T.LineBasicMaterial({ vertexColors: true }), null, .9);
  const gp = [], gc = [];
  for (let i = -16; i <= 16; i++) { const a = i * .3; for (let k = 0; k < 32; k++) { const b0 = -4.8 + k * .3, b1 = b0 + .3; gp.push(a, 0, b0, a, 0, b1, b0, 0, a, b1, 0, a); } }
  const gGeo = new T.BufferGeometry(); gGeo.setAttribute('position', new T.Float32BufferAttribute(gp, 3));
  const gCol = new Float32Array(gp.length); gGeo.setAttribute('color', new T.BufferAttribute(gCol, 3));
  scene.add(new T.LineSegments(gGeo, gridMat));
  const shc = document.createElement('canvas'); shc.width = shc.height = 128; const sx = shc.getContext('2d');
  const gr = sx.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(0,0,0,.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); sx.fillStyle = gr; sx.fillRect(0, 0, 128, 128);
  const shadow = new T.Mesh(new T.PlaneGeometry(5.6, 2.6), M(new T.MeshBasicMaterial({ map: new T.CanvasTexture(shc) }), null, .7));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = .002; scene.add(shadow);

  function paint() {
    readColors();
    const lt = light();
    glassMat.uniforms.col.value.copy(C['--ink']); glassMat.uniforms.scol.value.copy(C['--sig']);
    glassMat.uniforms.base.value = lt ? .015 : .02; glassMat.uniforms.rim.value = lt ? .14 : .28;
    mats.forEach(([m, k]) => { if (k) m.color.copy(C[k]); });
    shadow.material.opacity = lt ? .25 : .7;
    // grid fades with distance
    for (let i = 0; i < gp.length; i += 3) { const d = Math.hypot(gp[i], gp[i + 2]); const f = Math.pow(Math.max(0, 1 - d / 4.2), 1.6) * (lt ? .5 : .75); const c = C['--line2'].clone().lerp(C['--bg'], 1 - f); gCol[i] = c.r; gCol[i + 1] = c.g; gCol[i + 2] = c.b; }
    gGeo.attributes.color.needsUpdate = true;
  }
  paint();

  /* ---------------- overlay: frame, labels, oscilloscope ---------------- */
  const LBL = [
    { k: 'bms', p: V(-.92, .47, -.38), at: [.05, .2], t: 'BMS', s: 'SOC · SOH · contactors' },
    { k: 'can', p: V(-.62, .9, -.12), at: [.40, .15], t: 'CAN / CAN-FD', s: 'VCU · BMS · MCU' },
    { k: 'inv', p: V(1.05, .72, 0), at: [.71, .22], t: 'INVERTER / PIM', s: 'SPWM · SVPWM · 6-step' },
    { k: 'bat', p: V(-.3, .2, .71), at: [.2, .76], t: 'HV BATTERY', s: '96S · 400 V class' },
    { k: 'mot', p: V(1.42, .34, .22), at: [.71, .76], t: 'IPMSM', s: 'FOC · flux weakening' }];
  let W = 700, H = 470, OSC;
  function overlay() {
    ov.innerHTML = ''; ov.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const L = css('--line2'), Mu = css('--muted'), INK = css('--ink'), mono = css('--f-mono');
    [[10, 10], [W - 10, 10], [10, H - 10], [W - 10, H - 10]].forEach(([x, y]) => el('path', { d: `M${x} ${y + (y < 100 ? 14 : -14)} V${y} H${x + (x < 100 ? 14 : -14)}`, fill: 'none', stroke: L }, ov));
    const t = (x, y, s, st, a, p) => { const n = el('text', { x, y, 'text-anchor': a || 'start', style: st }, p || ov); n.textContent = s; return n; };
    t(28, 30, 'EV-ARCH · REV 4 · 3D', `font:600 10px ${mono};letter-spacing:.14em;fill:${Mu}`);
    if (W >= 520) t(W - 28, 30, reduce ? 'X-RAY VIEW' : 'X-RAY · DRAG TO ROTATE', `font:600 10px ${mono};letter-spacing:.14em;fill:${Mu}`, 'end');
    LBL.forEach(l => {
      const g = el('g', { class: 'lbl3', 'data-k': l.k }, ov);
      l.x = l.at[0] * W; l.y = l.at[1] * H;
      l.path = el('path', { fill: 'none', stroke: L, 'stroke-width': 1 }, g);
      l.dot = el('circle', { r: 2.6, fill: INK }, g);
      l.ring = el('circle', { r: 6, fill: 'none', stroke: css('--hv'), 'stroke-width': 1, opacity: .6 }, g);
      t(l.x, l.y - 7, l.t, `font:600 10.5px ${mono};letter-spacing:.12em;fill:${INK}`, 'start', g).setAttribute('class', 'lbl');
      t(l.x, l.y + 13, l.s, `font:500 10px ${mono};fill:${Mu}`, 'start', g).setAttribute('class', 'lbl');
    });
    // oscilloscope
    const oy = H - 50, ow = W - 60;
    el('rect', { x: 30, y: oy, width: ow, height: 36, fill: 'none', stroke: L }, ov);
    const clip = el('clipPath', { id: 'osc3' }, el('defs', {}, ov)); el('rect', { x: 30, y: oy, width: ow, height: 36 }, clip);
    OSC = el('g', {}, el('g', { 'clip-path': 'url(#osc3)' }, ov));
    let d1 = '', d2 = ''; const mid = oy + 18;
    for (let x = 0; x <= ow * 2; x += 2) { const th = x / 160 * Math.PI * 2; d1 += (x ? 'L' : 'M') + (30 + x) + ' ' + (mid - 12 * Math.sin(th)).toFixed(1); }
    for (let x = 0; x <= ow * 2; x += 4) { const th = x / 160 * Math.PI * 2; const on = .5 + .45 * Math.sin(th) > Math.abs(((x / 16) % 1) * 2 - 1); d2 += (x ? 'L' : 'M') + (30 + x) + ' ' + (on ? oy + 6 : oy + 30); }
    el('path', { d: d2, fill: 'none', stroke: css('--hv'), 'stroke-width': 1, opacity: .35 }, OSC); el('path', { d: d1, fill: 'none', stroke: css('--sig'), 'stroke-width': 1.6 }, OSC);
    t(36, oy + 13, 'CH1 i_a · CH2 v_an', `font:500 9px ${mono};fill:${Mu}`).setAttribute('class', 'lbl');
    OSC.ow = ow;
  }

  /* ---------------- sizing ---------------- */
  function size() {
    W = Math.max(280, wrap.clientWidth); H = Math.round(W * 470 / 700);
    wrap.style.height = H + 'px'; R.setSize(W, H, false); cv.style.width = W + 'px'; cv.style.height = H + 'px';
    cam.aspect = W / H; cam.fov = W < 520 ? 33 : 27; cam.updateProjectionMatrix(); overlay();
  }
  size();
  if ('ResizeObserver' in window) new ResizeObserver(() => { if (Math.abs(wrap.clientWidth - W) > 2) size(); }).observe(wrap); else addEventListener('resize', size);
  document.addEventListener('themechange', () => { paint(); overlay(); });

  /* ---------------- interaction ---------------- */
  let az = 0, el0 = 0, drag = null, idle = 0, focusKeys = null;
  cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, az, el: el0 }; cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing'; });
  cv.addEventListener('pointermove', e => { if (!drag) return; az = drag.az + (e.clientX - drag.x) * .008; el0 = Math.max(-.25, Math.min(.35, drag.el + (e.clientY - drag.y) * .004)); idle = 0; });
  const up = () => { drag = null; cv.style.cursor = ''; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);

  /* ---------------- animation ---------------- */
  let t = 0, oscX = 0;
  const pv = new T.Vector3();
  function frame(dt) {
    t += dt; idle += dt;
    if (!drag && idle > 2.5) { az *= Math.pow(.2, dt); el0 *= Math.pow(.2, dt); }
    const auto = reduce ? 0 : Math.sin(t * .16) * .42;
    const yaw = -.72 + auto + az, pitch = .26 + el0, rad = 8.8;
    cam.position.set(target.x + rad * Math.cos(pitch) * Math.sin(yaw), target.y + rad * Math.sin(pitch), target.z + rad * Math.cos(pitch) * Math.cos(yaw));
    cam.lookAt(target);
    // scan sweep along the body
    const scan = reduce ? 99 : L0 - .3 + ((t * .55) % 1.6) / 1.6 * (L1 - L0 + .6) * 1.0;
    glassMat.uniforms.scan.value = scan;
    const base = C['--line2'], hi = C['--sig'], lt = light();
    for (let i = 0; i < lx.length; i++) { const s = Math.exp(-Math.pow((lx[i] - scan) / .16, 2)); const c = base.clone().lerp(C['--muted'], lt ? .2 : .35).lerp(hi, s); contCol[i * 3] = c.r; contCol[i * 3 + 1] = c.g; contCol[i * 3 + 2] = c.b; }
    contG.attributes.color.needsUpdate = true;
    // wheels + rotor
    const w = reduce ? 0 : t * 2.4; wheels.forEach(s => s.rotation.z = -w); rotor.rotation.z = -w * 3;
    // particles
    curves.forEach(c => { const a = c.pg.attributes.position.array; for (let i = 0; i < c.n; i++) { c.cur.getPoint(((reduce ? 0 : t * c.speed) + c.ph + i / c.n) % 1, pv); a[i * 3] = pv.x; a[i * 3 + 1] = pv.y; a[i * 3 + 2] = pv.z; } c.pg.attributes.position.needsUpdate = true; });
    // focus fade
    Object.values(comps).forEach(g => { const on = !focusKeys || focusKeys.includes(g.userData.k); g.userData.f += ((on ? 1 : .12) - g.userData.f) * Math.min(1, dt * 8); });
    mats.forEach(([m, k, op, g]) => { if (g) m.opacity = op * g.userData.f; });
    const dim = focusKeys ? .45 : 1; glassMat.uniforms.rim.value = (lt ? .14 : .28) * dim;
    R.render(scene, cam);
    // labels follow projected anchors
    LBL.forEach(l => {
      pv.copy(l.p).project(cam); const ax = (pv.x * .5 + .5) * W, ay = (-pv.y * .5 + .5) * H;
      const ex = l.x - 8, ey = l.y; const tw = 128;
      l.path.setAttribute('d', `M${ax.toFixed(1)} ${ay.toFixed(1)} L${ex} ${ey} H${l.x + tw}`);
      l.dot.setAttribute('cx', ax.toFixed(1)); l.dot.setAttribute('cy', ay.toFixed(1));
      l.ring.setAttribute('cx', ax.toFixed(1)); l.ring.setAttribute('cy', ay.toFixed(1));
      const pulse = (t * 1.2 + l.at[0]) % 1; l.ring.setAttribute('r', (3 + pulse * 9).toFixed(1)); l.ring.setAttribute('opacity', reduce ? 0 : ((1 - pulse) * .7).toFixed(2));
      const on = !focusKeys || focusKeys.includes(l.k); l.path.parentNode.style.opacity = on ? 1 : .25;
    });
    if (OSC && !reduce) { oscX = (oscX + dt * 70) % 160; OSC.setAttribute('transform', `translate(${-oscX} 0)`); }
  }
  frame(0);
  return {
    frame,
    focus(keys) { focusKeys = keys; idle = 0; }
  };
};
