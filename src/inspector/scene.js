/* ---------------------------------------------------------------------
   3D scene for the EV inspector.
   - Lofted transparent body (fresnel glass) + CAD contour lines + scan sweep
   - Internal subsystems as groups: bat, bms, vcu, can, pim, mot
   - Live links (HV busbars, phases, CAN, sensing, charge) re-routed in
     exploded view, with particle flows whose direction follows the mode
   - OrbitControls (damped, full rotation), presets, exploded view,
     X-ray / wireframe modes, hover + click picking
   --------------------------------------------------------------------- */
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Line2 } from 'three/examples/jsm/lines/Line2.js';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry.js';

export const PAL = {
  bg: 0x0b0e14, line: 0x263244, line2: 0x334155, ink: 0xe6edf3, muted: 0x7d8a99,
  orange: 0xff6a1a, orangeDeep: 0x3a1806, copper: 0xffa45c, cyan: 0x22d3ee, violet: 0xa78bfa, sky: 0x38bdf8, pcb: 0x0a3b3a
};

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const smooth = x => x * x * (3 - 2 * x);

export function createScene(viewEl, canvas) {
  /* ---------- renderer, camera, controls ---------- */
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1.6, 0.05, 80);
  const HOME = { pos: V3(-4.7, 2.0, 4.45), target: V3(0.1, 0.5, 0) };
  camera.position.copy(HOME.pos);
  const controls = new OrbitControls(camera, canvas);
  Object.assign(controls, { enableDamping: true, dampingFactor: 0.06, enableRotate: true, enableZoom: true, enablePan: true, minDistance: 2.2, maxDistance: 26, rotateSpeed: 0.8, autoRotateSpeed: 0.7 });
  controls.minPolarAngle = 0; controls.maxPolarAngle = Math.PI;      // free elevation, including from below
  controls.target.copy(HOME.target); controls.update();

  scene.add(new THREE.HemisphereLight(0xbfd4ff, 0x10131a, 0.9));
  const key = new THREE.DirectionalLight(0xffffff, 0.9); key.position.set(-4, 6, 5); scene.add(key);
  const rim = new THREE.DirectionalLight(0x22d3ee, 0.35); rim.position.set(5, 2, -4); scene.add(rim);

  const disposables = [];
  const track = o => { disposables.push(o); return o; };

  /* ---------- helpers ---------- */
  const lineMat = (color, opacity) => track(new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false }));
  const fatMats = [];
  const fatMat = (color, width, opacity) => { const m = track(new LineMaterial({ color, linewidth: width, transparent: true, opacity, depthWrite: false })); fatMats.push(m); return m; };
  const std = (color, emissive, opacity, extra) => track(new THREE.MeshStandardMaterial(Object.assign({ color, emissive, emissiveIntensity: 0.25, roughness: 0.55, metalness: 0.35, transparent: true, opacity, depthWrite: opacity > 0.9 }, extra || {})));
  function boxWithEdges(parent, size, pos, mat, edgeColor, edgeOp) {
    const geo = track(new THREE.BoxGeometry(...size));
    const m = new THREE.Mesh(geo, mat); m.position.set(...pos); parent.add(m);
    const e = new THREE.LineSegments(track(new THREE.EdgesGeometry(geo)), lineMat(edgeColor, edgeOp == null ? 0.95 : edgeOp)); e.position.copy(m.position); parent.add(e);
    return { mesh: m, edges: e };
  }
  const dotTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return track(new THREE.CanvasTexture(c)); })();

  /* ======================================================================
     BODY — lofted superellipse sections (front = −x)
     ====================================================================== */
  const L0 = -2.28, L1 = 2.28;
  const spline = pts => { const c = new THREE.SplineCurve(pts.map(p => new THREE.Vector2(p[0], p[1]))); const s = c.getPoints(400); return u => { let i = 1; while (i < s.length - 1 && s[i].x < u) i++; const a = s[i - 1], b = s[i]; const k = (u - a.x) / ((b.x - a.x) || 1); return a.y + (b.y - a.y) * Math.max(0, Math.min(1, k)); }; };
  const TOP = spline([[0, .6], [.05, .76], [.18, .86], [.31, .95], [.44, 1.36], [.55, 1.43], [.7, 1.4], [.84, 1.22], [.94, 1.02], [1, .82]]);
  const BOT = spline([[0, .36], [.05, .24], [.12, .19], [.5, .17], [.88, .19], [.96, .25], [1, .4]]);
  const HW = spline([[0, .66], [.05, .84], [.15, .91], [.5, .93], [.85, .91], [.95, .85], [1, .7]]);
  const NX = 72, NR = 64;
  function ring(u) {
    const top = TOP(u), bot = BOT(u), w = HW(u), yc = (top + bot) / 2, hh = (top - bot) / 2, belt = Math.min(.98, top - .03), out = [];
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
  const body = new THREE.Group(); scene.add(body);
  const pos = [], idx = [];
  G.forEach(r => r.forEach(p => pos.push(...p)));
  for (let i = 0; i < NX; i++) for (let j = 0; j < NR; j++) { const a = i * NR + j, b = i * NR + (j + 1) % NR, c = (i + 1) * NR + j, d = (i + 1) * NR + (j + 1) % NR; idx.push(a, c, b, b, c, d); }
  const shellGeo = track(new THREE.BufferGeometry()); shellGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); shellGeo.setIndex(idx); shellGeo.computeVertexNormals();
  // X-ray glass: fresnel rim + scan band
  const glassMat = track(new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { col: { value: new THREE.Color(PAL.sky) }, scol: { value: new THREE.Color(PAL.cyan) }, base: { value: .018 }, rim: { value: .32 }, scan: { value: 0 }, fade: { value: 1 } },
    vertexShader: 'varying vec3 vN; varying vec3 vV; varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; vN = normalize(mat3(modelMatrix)*normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix*viewMatrix*w; }',
    fragmentShader: 'uniform vec3 col; uniform vec3 scol; uniform float base; uniform float rim; uniform float scan; uniform float fade; varying vec3 vN; varying vec3 vV; varying vec3 vW; void main(){ float f = pow(1.-abs(dot(normalize(vN),normalize(vV))), 2.6); float s = exp(-pow((vW.x-scan)/.06,2.)); gl_FragColor = vec4(mix(col, scol, s), (base + rim*f + .14*s)*fade); }'
  }));
  const glass = new THREE.Mesh(shellGeo, glassMat); glass.renderOrder = 2; body.add(glass);
  // Shaded CAD body (shown when X-RAY is off)
  const solidMat = std(0x161d28, 0x000000, 0.96, { side: THREE.DoubleSide, roughness: .35, metalness: .55 });
  const solid = new THREE.Mesh(shellGeo, solidMat); solid.visible = false; body.add(solid);
  // Contours (wireframe mode) with vertex colours for the scan sweep
  const lp = [], lx = [];
  const seg = (a, b) => { lp.push(...a, ...b); lx.push(a[0], b[0]); };
  for (let i = 3; i < NX; i += 5) for (let j = 0; j < NR; j++) seg(G[i][j], G[i][(j + 1) % NR]);
  for (let j = 0; j < NR; j += 4) for (let i = 0; i < NX; i++) seg(G[i][j], G[i + 1][j]);
  [0, NX].forEach(i => { for (let j = 0; j < NR; j++) seg(G[i][j], G[i][(j + 1) % NR]); });
  const contGeo = track(new THREE.BufferGeometry()); contGeo.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3));
  const contCol = new Float32Array(lp.length); contGeo.setAttribute('color', new THREE.BufferAttribute(contCol, 3));
  const contMat = track(new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .7, depthWrite: false }));
  const contours = new THREE.LineSegments(contGeo, contMat); body.add(contours);
  // Window outlines
  const winMat = lineMat(PAL.sky, .45);
  [[13, 9], [51, 55]].forEach(([ja, jb]) => {
    const us = []; for (let u = .34; u <= .86; u += .01) us.push(u);
    const a = us.map(u => ring(u)[ja]), b = us.map(u => ring(u)[jb]).reverse();
    body.add(new THREE.Line(track(new THREE.BufferGeometry().setFromPoints(a.concat(b, [a[0]]).map(p => V3(...p)))), winMat));
  });

  /* ---------- chassis + wheels ---------- */
  const chassis = new THREE.Group(); scene.add(chassis);
  const chMat = lineMat(PAL.line2, .9);
  const rails = [];
  [-.62, .62].forEach(z => rails.push(V3(-1.95, .2, z), V3(1.95, .2, z)));
  [-1.7, -1.1, 1.1, 1.7].forEach(x => rails.push(V3(x, .2, -.62), V3(x, .2, .62)));
  chassis.add(new THREE.LineSegments(track(new THREE.BufferGeometry().setFromPoints(rails)), chMat));
  const wheels = [];
  const tireMat = std(0x0e1219, 0x000000, .55, { roughness: .9, metalness: 0 });
  const rimLine = lineMat(PAL.muted, .85), hubLine = lineMat(PAL.line2, 1);
  [[-1.42, .86], [-1.42, -.86], [1.42, .86], [1.42, -.86]].forEach(([x, z]) => {
    const g = new THREE.Group(); g.position.set(x, .34, z); chassis.add(g);
    const tire = new THREE.Mesh(track(new THREE.TorusGeometry(.27, .075, 14, 48)), tireMat); g.add(tire);
    const spin = new THREE.Group(); g.add(spin);
    const circ = (r, dz, m) => { const p = []; for (let k = 0; k <= 64; k++) { const a = k / 64 * Math.PI * 2; p.push(V3(r * Math.cos(a), r * Math.sin(a), dz)); } spin.add(new THREE.Line(track(new THREE.BufferGeometry().setFromPoints(p)), m)); };
    circ(.345, .07, rimLine); circ(.345, -.07, rimLine); circ(.2, .06, hubLine); circ(.05, .06, hubLine);
    const sp = []; for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; sp.push(V3(.05 * Math.cos(a), .05 * Math.sin(a), .06), V3(.2 * Math.cos(a + .25), .2 * Math.sin(a + .25), .06)); }
    spin.add(new THREE.LineSegments(track(new THREE.BufferGeometry().setFromPoints(sp)), hubLine));
    wheels.push(spin);
  });

  /* ---------- ground grid (faded), axes ---------- */
  const gp = [], gc = [], ground = new THREE.Color(PAL.line2), bgc = new THREE.Color(PAL.bg);
  for (let i = -20; i <= 20; i++) { const a = i * .3; for (let k = 0; k < 40; k++) { const b0 = -6 + k * .3, b1 = b0 + .3; gp.push(a, 0, b0, a, 0, b1, b0, 0, a, b1, 0, a); } }
  for (let i = 0; i < gp.length; i += 3) { const d = Math.hypot(gp[i], gp[i + 2]); const f = Math.pow(Math.max(0, 1 - d / 5.4), 1.4) * (Math.abs(gp[i] % 1.5) < .01 || Math.abs(gp[i + 2] % 1.5) < .01 ? 1 : .55); const c = bgc.clone().lerp(ground, f); gc.push(c.r, c.g, c.b); }
  const gGeo = track(new THREE.BufferGeometry()); gGeo.setAttribute('position', new THREE.Float32BufferAttribute(gp, 3)); gGeo.setAttribute('color', new THREE.Float32BufferAttribute(gc, 3));
  scene.add(new THREE.LineSegments(gGeo, track(new THREE.LineBasicMaterial({ vertexColors: true }))));
  const shc = document.createElement('canvas'); shc.width = shc.height = 128; const sx = shc.getContext('2d');
  const sg = sx.createRadialGradient(64, 64, 0, 64, 64, 64); sg.addColorStop(0, 'rgba(0,0,0,.75)'); sg.addColorStop(1, 'rgba(0,0,0,0)'); sx.fillStyle = sg; sx.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(track(new THREE.PlaneGeometry(5.8, 2.7)), track(new THREE.MeshBasicMaterial({ map: track(new THREE.CanvasTexture(shc)), transparent: true, depthWrite: false })));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = .003; scene.add(shadow);
  // Axis gizmo rendered as a HUD in the bottom-left corner (own scene + ortho camera)
  const axScene = new THREE.Scene(), axCam = new THREE.OrthographicCamera(-1, 1, 1, -1, .1, 10); axCam.position.set(0, 0, 3);
  const AX0 = V3(0, 0, 0), axes = new THREE.Group(); axScene.add(axes);
  [[V3(1, 0, 0), PAL.orange], [V3(0, 1, 0), PAL.cyan], [V3(0, 0, 1), PAL.violet]].forEach(([d, c]) => { const a = new THREE.ArrowHelper(d, V3(0, 0, 0), .72, c, .2, .1); a.line.material.transparent = true; a.line.material.opacity = .9; axes.add(a); track(a.line.geometry); track(a.cone.geometry); track(a.line.material); track(a.cone.material); });
  const AXIS_TIPS = { X: V3(.9, 0, 0), Y: V3(0, .9, 0), Z: V3(0, 0, .9) };

  /* ======================================================================
     COMPONENTS
     ====================================================================== */
  const comps = {};
  function comp(id, base, explode, anchor) {
    const g = new THREE.Group(); g.position.copy(base); scene.add(g);
    const c = { id, g, base: base.clone(), explode, anchor, mats: [], edgeMats: [], hit: null, f: 1, hl: 0 };
    comps[id] = c; return c;
  }
  const reg = (c, mat, isEdge) => { (isEdge ? c.edgeMats : c.mats).push({ m: mat, op: mat.opacity, ei: mat.emissiveIntensity || 0, col: mat.color.clone() }); return mat; };
  function hitBox(c, size, pos) { const m = new THREE.Mesh(track(new THREE.BoxGeometry(...size)), track(new THREE.MeshBasicMaterial({ visible: false }))); m.position.set(...pos); m.userData.comp = c.id; c.g.add(m); c.hit = m; }
  function part(c, size, p, color, emissive, op, edge, edgeOp) {
    const mat = reg(c, std(color, emissive, op)); const r = boxWithEdges(c.g, size, p, mat, edge, edgeOp); reg(c, r.edges.material, true); return r;
  }

  // ---- HV BATTERY: tray + 12 modules + busbars + HV connector
  const bat = comp('bat', V3(-.08, .27, 0), V3(0, .05, 0), V3(-.25, .08, .7));
  { const trayMat = reg(bat, std(0x1a0c04, 0x000000, .35)); const tr = boxWithEdges(bat.g, [2.12, .14, 1.4], [0, 0, 0], trayMat, PAL.orange, .75); reg(bat, tr.edges.material, true);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) { const r = part(bat, [.3, .1, .6], [-.86 + i * .344, .01, j ? .33 : -.33], PAL.orangeDeep, PAL.orange, .88, PAL.orange, .9); r.mesh.userData.mod = true; }
    [-.33, .33].forEach(z => part(bat, [1.86, .012, .05], [0, .066, z], PAL.copper, PAL.copper, .95, PAL.copper, .6));
    part(bat, [.12, .08, .34], [1.0, .03, 0], 0x22140a, PAL.orange, .95, PAL.copper, 1);
    hitBox(bat, [2.2, .2, 1.46], [0, 0, 0]); }
  // ---- BMS: PCB + chips + connector
  const bms = comp('bms', V3(-.88, .41, -.36), V3(-.25, .8, -.45), V3(0, .03, 0));
  { part(bms, [.4, .018, .26], [0, 0, 0], PAL.pcb, PAL.cyan, .95, PAL.cyan, 1);
    [[-.1, -.05], [.06, -.05], [-.1, .06], [.1, .06]].forEach(([x, z], i) => part(bms, i ? [.07, .02, .07] : [.11, .025, .11], [x, .02, z], 0x0b1016, PAL.cyan, .95, PAL.cyan, .7));
    part(bms, [.05, .04, .2], [.19, .02, 0], 0x11161d, PAL.cyan, .95, PAL.muted, .8);
    hitBox(bms, [.46, .14, .32], [0, .03, 0]); }
  // ---- VCU
  const vcu = comp('vcu', V3(-1.05, .84, .26), V3(-.35, .9, .35), V3(0, .06, 0));
  { part(vcu, [.28, .08, .22], [0, 0, 0], 0x1a1530, PAL.violet, .95, PAL.violet, 1);
    for (let k = 0; k < 6; k++) part(vcu, [.012, .03, .012], [.145, 0, -.07 + k * .028], 0xcccccc, PAL.violet, .95, PAL.violet, .5);
    hitBox(vcu, [.34, .16, .28], [0, 0, 0]); }
  // ---- CAN junction (gateway splice)
  const can = comp('can', V3(-.55, .66, .02), V3(.05, 1.15, 0), V3(0, .04, 0));
  { part(can, [.1, .05, .1], [0, 0, 0], 0x1a1530, PAL.violet, .95, PAL.sky, 1); hitBox(can, [.2, .14, .2], [0, 0, 0]); }
  // ---- INVERTER / PIM: housing + fins + DC-link caps
  const pim = comp('pim', V3(1.08, .64, 0), V3(.35, .95, 0), V3(0, .14, 0));
  { part(pim, [.46, .16, .5], [0, 0, 0], 0x14100d, PAL.orange, .92, PAL.orange, 1);
    for (let k = 0; k < 8; k++) part(pim, [.42, .05, .012], [0, .105, -.21 + k * .06], 0x2a313b, 0x000000, .9, PAL.muted, .45);
    [-.1, .02].forEach(z => { const geo = track(new THREE.CylinderGeometry(.045, .045, .12, 20)); const mat = reg(pim, std(0x0e2a33, PAL.cyan, .9)); const m = new THREE.Mesh(geo, mat); m.position.set(-.12, 0, z); pim.g.add(m); });
    hitBox(pim, [.52, .3, .56], [0, .03, 0]); }
  // ---- IPMSM: stator shell, 12 coils, rotor with V-magnets, rotating field arc
  const mot = comp('mot', V3(1.42, .34, 0), V3(.85, .5, 0), V3(0, .22, 0));
  let rotor; const fieldArcs = [];
  { const shell = track(new THREE.CylinderGeometry(.2, .2, .38, 48, 1, true)); shell.rotateX(Math.PI / 2);
    const sm = reg(mot, std(0x1a0d05, PAL.orange, .35, { side: THREE.DoubleSide })); mot.g.add(new THREE.Mesh(shell, sm));
    const se = new THREE.LineSegments(track(new THREE.EdgesGeometry(shell, 30)), reg(mot, lineMat(PAL.orange, 1), true)); mot.g.add(se);
    for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; const geo = track(new THREE.BoxGeometry(.05, .035, .3)); const m = new THREE.Mesh(geo, reg(mot, std(0x5a2a0c, PAL.copper, .95))); m.position.set(.155 * Math.cos(a), .155 * Math.sin(a), 0); m.rotation.z = a; mot.g.add(m); }
    rotor = new THREE.Group(); mot.g.add(rotor);
    const rg = track(new THREE.CylinderGeometry(.1, .1, .34, 32)); rg.rotateX(Math.PI / 2);
    rotor.add(new THREE.Mesh(rg, reg(mot, std(0x1b222c, 0x000000, .9))));
    for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; [-.32, .32].forEach(d => { const m = new THREE.Mesh(track(new THREE.BoxGeometry(.012, .045, .32)), reg(mot, std(0x0b2a3a, PAL.sky, .95))); m.position.set(.075 * Math.cos(a + d * .3), .075 * Math.sin(a + d * .3), 0); m.rotation.z = a + d; rotor.add(m); }); }
    const fg = track(new THREE.TorusGeometry(.21, .006, 6, 48, Math.PI * .7));
    const fm = track(new THREE.MeshBasicMaterial({ color: PAL.cyan, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false }));
    [.19, -.19].forEach(z => { const f = new THREE.Mesh(fg, fm); f.position.z = z; mot.g.add(f); fieldArcs.push(f); });
    mot.g.add(new THREE.Line(track(new THREE.BufferGeometry().setFromPoints([V3(0, 0, -.86), V3(0, 0, .86)])), reg(mot, lineMat(PAL.muted, .8), true)));
    part(mot, [.12, .06, .14], [0, .22, 0], 0x22140a, PAL.orange, .95, PAL.copper, 1);   // terminal box
    hitBox(mot, [.46, .5, .46], [0, .03, 0]); }
  // Charge inlet (static, not a component)
  const inlet = new THREE.Group(); inlet.position.set(1.95, .78, -.78); scene.add(inlet);
  boxWithEdges(inlet, [.08, .1, .04], [0, 0, 0], std(0x0e2a33, PAL.cyan, .9), PAL.cyan, 1);

  /* ======================================================================
     LINKS + FLOWS
     ====================================================================== */
  const W = (c, p) => () => p.clone().add(c.g.position);           // world point following a component
  const S = (g, p) => () => p.clone().add(g.position);
  const links = [];
  function link(kind, from, to, opt) {
    opt = opt || {};
    const color = { hv: PAL.orange, ph: PAL.copper, can: PAL.violet, sense: PAL.cyan, chg: PAL.cyan }[kind];
    const fat = kind !== 'sense';
    const mat = fat ? fatMat(color, kind === 'can' ? 1.6 : 2.4, .75) : lineMat(color, .35);
    const geo = fat ? track(new LineGeometry()) : track(new THREE.BufferGeometry());
    const obj = fat ? new Line2(geo, mat) : new THREE.Line(geo, mat);
    scene.add(obj);
    const L = { kind, from, to, lift: opt.lift || .12, obj, geo, mat, fat, op: mat.opacity, comps: opt.comps || [], curve: null, n: opt.n || 0, f: 1 };
    if (L.n) {
      const pg = track(new THREE.BufferGeometry()); pg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(L.n * 3), 3));
      L.pmat = track(new THREE.PointsMaterial({ color: kind === 'can' ? PAL.sky : kind === 'ph' ? PAL.copper : kind === 'chg' ? PAL.cyan : PAL.orange, size: opt.size || .075, map: dotTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      L.pts = new THREE.Points(pg, L.pmat); L.pg = pg; scene.add(L.pts); L.ph = Math.random();
    }
    links.push(L); return L;
  }
  function route(L) {
    const a = L.from(), b = L.to(), m = a.clone().lerp(b, .5); m.y = Math.max(a.y, b.y) + L.lift;
    L.curve = new THREE.CatmullRomCurve3([a, a.clone().lerp(m, .5).setY(m.y * .8 + a.y * .2), m, b.clone().lerp(m, .5).setY(m.y * .8 + b.y * .2), b], false, 'centripetal');
    const pts = L.curve.getPoints(40);
    if (L.fat) { const arr = []; pts.forEach(p => arr.push(p.x, p.y, p.z)); L.geo.setPositions(arr); L.obj.computeLineDistances(); }
    else L.geo.setFromPoints(pts);
  }
  // HV DC busbars: battery connector → PIM DC input
  [-.1, .1].forEach(z => link('hv', W(bat, V3(1.06, .05, z)), W(pim, V3(-.23, -.04, z)), { lift: .06, n: 7, comps: ['bat', 'pim'] }));
  // three phases: PIM → motor terminal box
  [-.06, 0, .06].forEach(z => link('ph', W(pim, V3(.16, -.08, z * 2)), W(mot, V3(0, .25, z)), { lift: .02, n: 5, size: .06, comps: ['pim', 'mot'] }));
  // charge path: inlet → battery connector
  link('chg', S(inlet, V3(0, -.05, 0)), W(bat, V3(1.06, .06, -.14)), { lift: .05, n: 8, comps: ['bat'] });
  // CAN: VCU ↔ junction ↔ BMS / PIM
  link('can', W(vcu, V3(.14, 0, -.06)), W(can, V3(-.05, 0, 0)), { lift: .05, comps: ['vcu', 'can'] });
  link('can', W(can, V3(0, 0, -.05)), W(bms, V3(.19, .02, 0)), { lift: .05, comps: ['can', 'bms'] });
  link('can', W(can, V3(.05, 0, 0)), W(pim, V3(-.2, .06, .2)), { lift: .12, comps: ['can', 'pim'] });
  const canLinks = links.filter(l => l.kind === 'can');
  // BMS sensing harness → each module
  for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) link('sense', W(bms, V3(-.18 + i * .02, -.01, (j ? .1 : -.1))), W(bat, V3(-.86 + i * .344, .06, j ? .33 : -.33)), { lift: .04, comps: ['bms', 'bat'] });
  links.forEach(route);
  // CAN frames: bursts of 5 dots travelling along a randomly chosen CAN link
  const NF = 4, FR = 5;
  const canPG = track(new THREE.BufferGeometry()); canPG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NF * FR * 3), 3));
  const canPM = track(new THREE.PointsMaterial({ color: PAL.sky, size: .06, map: dotTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  scene.add(new THREE.Points(canPG, canPM));
  const frames = Array.from({ length: NF }, (_, i) => ({ l: canLinks[i % canLinks.length], t: i / NF, dir: i % 2 ? -1 : 1 }));

  /* ======================================================================
     STATE: tools, presets, exploded, modes, focus, hover
     ====================================================================== */
  let explodeT = 0, explodeK = 0, xray = true, wire = true, focus = null, flows = null, hovered = null, locked = null, mode = 'DRIVE';
  let camAnim = null;
  function fly(pos, target, dur) { camAnim = { p0: camera.position.clone(), t0: controls.target.clone(), p1: pos, t1: target, k: 0, d: dur || .9 }; }
  const presets = {
    iso: () => fly(V3(-4.6, 4.6, 4.6).multiplyScalar(distK), V3(0, .45, 0)),
    top: () => fly(V3(0.001, 8.2 * distK, 0.02), V3(0, .3, 0)),
    home: () => fly(HOME.pos.clone().sub(HOME.target).multiplyScalar(distK).add(HOME.target), HOME.target.clone())
  };

  /* ---------- picking ---------- */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const hits = () => Object.values(comps).map(c => c.hit).filter(Boolean);
  let onHover = () => {}, onPick = () => {};
  let downAt = null;
  function pick(ev) {
    const r = canvas.getBoundingClientRect(); ndc.set((ev.clientX - r.left) / r.width * 2 - 1, -(ev.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(ndc, camera); const h = ray.intersectObjects(hits(), false)[0];
    return h ? h.object.userData.comp : null;
  }
  const onMove = ev => { if (ev.buttons) return; const id = pick(ev); setHover(id); onHover(id, ev.clientX, ev.clientY); };
  const onLeave = () => { setHover(null); onHover(null); };
  const onDown = ev => { downAt = [ev.clientX, ev.clientY]; };
  const onUp = ev => { if (!downAt) return; const moved = Math.hypot(ev.clientX - downAt[0], ev.clientY - downAt[1]); downAt = null; if (moved < 5) { const id = pick(ev); onPick(id); } };
  canvas.addEventListener('pointermove', onMove); canvas.addEventListener('pointerleave', onLeave);
  canvas.addEventListener('pointerdown', onDown); canvas.addEventListener('pointerup', onUp);
  function setHover(id) { hovered = id; canvas.style.cursor = id ? 'pointer' : ''; }

  /* ---------- resize ---------- */
  let distK = 1; let vw = 1, vh = 1; const GZ = { x: 12, y: 34, s: 92 };
  function resize() {
    vw = Math.max(10, viewEl.clientWidth); vh = Math.max(10, viewEl.clientHeight);
    renderer.setSize(vw, vh, false); camera.aspect = vw / vh; camera.updateProjectionMatrix();
    const k = Math.max(1, 1.55 / camera.aspect); if (Math.abs(k - distK) > .01) { const d = camera.position.clone().sub(controls.target).multiplyScalar(k / distK); camera.position.copy(controls.target).add(d); distK = k; }
    fatMats.forEach(m => m.resolution.set(vw, vh));
  }
  const ro = new ResizeObserver(resize); ro.observe(viewEl); resize();

  /* ---------- per-frame update ---------- */
  const tmp = new THREE.Vector3(), white = new THREE.Color(0xffffff);
  const CB = new THREE.Color(PAL.line2).lerp(new THREE.Color(PAL.muted), .3), CH = new THREE.Color(PAL.cyan);
  let time = 0;
  function update(state, dt) {
    time += dt;
    // camera fly-to
    if (camAnim) { camAnim.k = Math.min(1, camAnim.k + dt / camAnim.d); const e = smooth(camAnim.k); camera.position.lerpVectors(camAnim.p0, camAnim.p1, e); controls.target.lerpVectors(camAnim.t0, camAnim.t1, e); if (camAnim.k >= 1) camAnim = null; }
    controls.update();
    // exploded view
    const prevK = explodeK; explodeK += (explodeT - explodeK) * Math.min(1, dt * 4); if (Math.abs(explodeT - explodeK) < 1e-3) explodeK = explodeT;
    const ek = smooth(explodeK);
    Object.values(comps).forEach(c => c.g.position.copy(c.base).addScaledVector(c.explode, ek));
    body.position.y = ek * 1.9; glassMat.uniforms.fade.value = 1 - ek * .55; contMat.opacity = (wire ? .7 : 0) * (1 - ek * .6);
    solidMat.opacity = .96 * (1 - ek * .8); solidMat.depthWrite = ek < .05;
    if (prevK !== explodeK) links.forEach(route);
    // scan sweep on contours
    const scan = L0 - .3 + ((time * .5) % 1.6) / 1.6 * (L1 - L0 + .6);
    glassMat.uniforms.scan.value = scan + body.position.x;
    for (let i = 0; i < lx.length; i++) { const s = Math.exp(-Math.pow((lx[i] - scan) / .16, 2)); contCol[i * 3] = CB.r + (CH.r - CB.r) * s; contCol[i * 3 + 1] = CB.g + (CH.g - CB.g) * s; contCol[i * 3 + 2] = CB.b + (CH.b - CB.b) * s; }
    contGeo.attributes.color.needsUpdate = true;
    // motion: wheels, rotor, field, battery pulse
    const wW = state.rpm / 60 * 2 * Math.PI / 9.5 * .25;   // slowed for readability
    wheels.forEach(w => w.rotation.z -= wW * dt);
    rotor.rotation.z -= state.rpm / 60 * 2 * Math.PI * dt * .05;
    fieldArcs.forEach(f => { f.rotation.z = rotor.rotation.z + .4; f.material.opacity = state.mode === 'CHARGE' ? .1 : .9; });
    const pulse = .25 + .2 * (.5 + .5 * Math.sin(time * 2.2)) * Math.min(1, Math.abs(state.ipack) / 120);
    // focus / hover / lock highlighting
    Object.values(comps).forEach(c => {
      const on = !focus || focus.includes(c.id);
      c.f += ((on ? 1 : .14) - c.f) * Math.min(1, dt * 7);
      const h = (hovered === c.id || locked === c.id) ? 1 : 0; c.hl += (h - c.hl) * Math.min(1, dt * 10);
      c.mats.forEach(o => { o.m.opacity = o.op * c.f; if (o.m.emissive) o.m.emissiveIntensity = (c.id === 'bat' ? pulse : o.ei) + c.hl * .9; });
      c.edgeMats.forEach(o => { o.m.opacity = Math.min(1, o.op * c.f + c.hl * .3); o.m.color.copy(o.col).lerp(white, c.hl * .55); });
    });
    // links + flows
    const flowOn = k => !flows || flows.includes(k);
    const dir = state.mode === 'REGEN' ? -1 : 1;
    const level = Math.min(1.4, .35 + Math.abs(state.power) / 90e3);
    links.forEach(L => {
      const compOn = !focus || L.comps.some(id => focus.includes(id));
      const kindKey = L.kind === 'sense' ? 'can' : L.kind === 'chg' ? 'hv' : L.kind;
      let vis = compOn && flowOn(kindKey) ? 1 : .12;
      if (L.kind === 'chg') vis *= state.mode === 'CHARGE' ? 1 : 0;
      L.f += (vis - L.f) * Math.min(1, dt * 6);
      L.mat.opacity = L.op * Math.max(L.kind === 'chg' ? 0 : .12, L.f);
      if (!L.n) return;
      const active = L.kind === 'chg' ? state.mode === 'CHARGE' : (L.kind === 'hv' || L.kind === 'ph') ? state.mode !== 'CHARGE' : true;
      L.pmat.opacity = active ? L.f : 0;
      L.ph = (L.ph + dt * .45 * level * (L.kind === 'ph' ? 1.6 : 1) * dir + 10) % 1;
      const a = L.pg.attributes.position.array;
      for (let i = 0; i < L.n; i++) { L.curve.getPoint((L.ph + i / L.n) % 1, tmp); a[i * 3] = tmp.x; a[i * 3 + 1] = tmp.y; a[i * 3 + 2] = tmp.z; }
      L.pg.attributes.position.needsUpdate = true;
    });
    // CAN frames
    const ca = canPG.attributes.position.array;
    frames.forEach((f, i) => {
      f.t += dt * .7; if (f.t > 1.25) { f.t = 0; f.l = canLinks[(Math.random() * canLinks.length) | 0]; f.dir = Math.random() < .5 ? 1 : -1; }
      for (let k = 0; k < FR; k++) { const u = Math.min(1, Math.max(0, f.t - k * .025)); f.l.curve.getPoint(f.dir > 0 ? u : 1 - u, tmp); const o = (i * FR + k) * 3; ca[o] = tmp.x; ca[o + 1] = tmp.y; ca[o + 2] = tmp.z; }
    });
    canPG.attributes.position.needsUpdate = true;
    canPM.opacity = !flows || flows.includes('can') ? .95 : .15;
    renderer.render(scene, camera);
    // HUD axes: rotate opposite to the camera, draw into a 96 px corner viewport
    axes.quaternion.copy(camera.quaternion).invert();
    renderer.autoClear = false; renderer.clearDepth();
    renderer.setScissorTest(true); renderer.setScissor(GZ.x, GZ.y, GZ.s, GZ.s); renderer.setViewport(GZ.x, GZ.y, GZ.s, GZ.s);
    renderer.render(axScene, axCam);
    renderer.setScissorTest(false); renderer.setViewport(0, 0, vw, vh); renderer.autoClear = true;
  }

  /* ---------- projection for HTML labels ---------- */
  function project(id) {
    const c = comps[id]; tmp.copy(c.anchor).add(c.g.position).project(camera);
    return { x: (tmp.x * .5 + .5) * vw, y: (-tmp.y * .5 + .5) * vh, behind: tmp.z > 1 };
  }
  function projectAxis(k) { tmp.copy(AXIS_TIPS[k]).applyQuaternion(axes.quaternion).project(axCam); return { x: GZ.x + (tmp.x * .5 + .5) * GZ.s, y: vh - GZ.y - GZ.s + (-tmp.y * .5 + .5) * GZ.s, behind: false }; }

  return {
    update, project, projectAxis, comps,
    setFocus(ids, fl) { focus = ids; flows = fl; },
    setHoverId(id) { setHover(id); },
    setLocked(id) { locked = id; },
    setExploded(b) { explodeT = b ? 1 : 0; },
    setXray(b) { xray = b; glass.visible = b; solid.visible = !b; },
    setWire(b) { wire = b; },
    setAuto(b) { controls.autoRotate = b; },
    setTool(t) { const M = THREE.MOUSE; controls.mouseButtons.LEFT = t === 'pan' ? M.PAN : t === 'zoom' ? M.DOLLY : M.ROTATE; controls.touches.ONE = t === 'pan' ? THREE.TOUCH.PAN : THREE.TOUCH.ROTATE; },
    view(name) { (presets[name] || presets.home)(); },
    zoomBy(f) { const d = camera.position.clone().sub(controls.target).multiplyScalar(f); fly(controls.target.clone().add(d), controls.target.clone(), .4); },
    onHover(fn) { onHover = fn; }, onPick(fn) { onPick = fn; },
    dispose() {
      ro.disconnect(); controls.dispose();
      canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('pointerdown', onDown); canvas.removeEventListener('pointerup', onUp);
      disposables.forEach(o => o.dispose && o.dispose()); renderer.dispose();
    }
  };
}
