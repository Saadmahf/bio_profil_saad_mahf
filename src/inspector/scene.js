/* =====================================================================
   EV-ARCH / REV 5 · 3D INTERACTIVE INSPECTOR — scene engine (three.js)

   One continuous 3D scene, styled after the "transparent EV" reference:
   - Car body: Khronos "Car Concept" glTF (CC-BY 4.0), interior kept,
     materials replaced (clear glass shell in X-RAY, graphite paint in
     SOLID, cyan lines in WIREFRAME). Split into assemblies (doors, hood,
     rear, roof, shell, interior, wheels, chassis) for the exploded view.
   - EV systems modelled in code, sized from the loaded wheels:
     modular HV battery (blue-lit modules, copper busbars), BMS board,
     front e-drive (motor + reduction gear + inverter + half-shafts),
     rear e-axle with PIM, four suspension corners (red coil springs,
     dampers, wishbones), orange HV cables with animated energy flow.
   - Subsystem filters (all / HV battery & BMS / powertrain & e-axle /
     chassis & suspension), raycast picking, smooth camera presets,
     auto-rotate, orbit / pan / zoom tools, HUD axis gizmo.
   All values shown by the UI are illustrative (see data.js).
   ===================================================================== */
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

export const RENDERS = ['xray', 'solid', 'wire'];
export const FILTERS = ['all', 'hv', 'pt', 'ch'];
/** Which component belongs to which subsystem filter. */
export const SUBSYSTEM = { bat: 'hv', bms: 'hv', pim: 'pt', fpt: 'pt', eax: 'pt', sus: 'ch' };

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const smooth = x => x * x * (3 - 2 * x);
const reduceMotion = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const CYAN = new THREE.Color(0x22d3ee);

/* Component material palette (PBR). Each component gets its own copies so it can be highlighted alone. */
const PALETTE = {
  alu: { color: 0xb9c2cc, metalness: .85, roughness: .3 },
  aluDark: { color: 0x59626d, metalness: .8, roughness: .42 },
  cast: { color: 0x9aa3ad, metalness: .75, roughness: .38 },
  steel: { color: 0x2b3038, metalness: .7, roughness: .45 },
  black: { color: 0x121519, metalness: .25, roughness: .6 },
  rubber: { color: 0x0c0e11, metalness: 0, roughness: .9 },
  chrome: { color: 0xe3e8ee, metalness: 1, roughness: .14 },
  hv: { color: 0xd94a08, metalness: .2, roughness: .5, emissive: 0xa02800, ei: .25 },
  copper: { color: 0xd8874e, metalness: .9, roughness: .28, emissive: 0x7a3000, ei: .2 },
  spring: { color: 0xd3262b, metalness: .35, roughness: .32, emissive: 0x4a0004, ei: .5 },
  module: { color: 0x6f7b89, metalness: .75, roughness: .34 },
  moduleCap: { color: 0x9aa6b3, metalness: .8, roughness: .3 },
  blue: { color: 0x1b6cff, metalness: 0, roughness: .4, emissive: 0x2a9bff, ei: 3 },
  blueSoft: { color: 0x0f3d8a, metalness: 0, roughness: .5, emissive: 0x1a7dff, ei: 1.3, opacity: .75 },
  pcb: { color: 0x0c6a38, metalness: .2, roughness: .5, emissive: 0x13a356, ei: .55 },
  chip: { color: 0x0e1115, metalness: .3, roughness: .35 },
  gold: { color: 0xe2b44a, metalness: 1, roughness: .25 },
  led: { color: 0x7dffb0, metalness: 0, roughness: .3, emissive: 0x39ff88, ei: 3 },
  cyanLed: { color: 0x9ff4ff, metalness: 0, roughness: .3, emissive: 0x22d3ee, ei: 2.5 }
};

export function createScene(viewEl, canvas) {
  /* ---------- renderer, camera, controls ---------- */
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1.5, 0.05, 80);
  const controls = new OrbitControls(camera, canvas);
  Object.assign(controls, { enableDamping: true, dampingFactor: 0.07, minDistance: 2.2, maxDistance: 22, rotateSpeed: 0.8, autoRotateSpeed: 0.7, keyPanSpeed: 18, zoomSpeed: .9 });
  controls.minPolarAngle = 0; controls.maxPolarAngle = Math.PI;

  scene.add(new THREE.HemisphereLight(0xcfe0ff, 0x0b0e14, 0.55));
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(-4, 7, 5); scene.add(key);
  const fill = new THREE.DirectionalLight(0x9fd6ff, 0.6); fill.position.set(5, 3, -4); scene.add(fill);
  const under = new THREE.PointLight(0x2b7dff, 1.2, 3.2, 2); under.position.set(0, .55, 0); scene.add(under);

  const disposables = [];
  const track = o => { disposables.push(o); return o; };
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = track(pmrem.fromScene(new RoomEnvironment(), .04).texture); pmrem.dispose();

  const dotTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.3, 'rgba(255,255,255,.7)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return track(new THREE.CanvasTexture(c)); })();
  const glow = (color, s, p, parent, op) => { const sp = new THREE.Sprite(track(new THREE.SpriteMaterial({ map: dotTex, color, transparent: true, opacity: op == null ? .9 : op, blending: THREE.AdditiveBlending, depthWrite: false }))); sp.scale.set(s, s, 1); sp.position.copy(p); parent.add(sp); return sp; };

  /* ======================================================================
     CAR BODY (glTF) + material sets per render mode
     ====================================================================== */
  const body = new THREE.Group(); scene.add(body);
  const M = {
    paintGlass: new THREE.MeshPhysicalMaterial({ color: 0x5f7d99, metalness: .3, roughness: .08, clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: .9, transparent: true, opacity: .1, depthWrite: false, side: THREE.DoubleSide }),
    paintGhost: new THREE.MeshPhysicalMaterial({ color: 0x8fa9c2, metalness: .1, roughness: .1, envMapIntensity: .8, transparent: true, opacity: .045, depthWrite: false, side: THREE.DoubleSide }),
    paintSolid: new THREE.MeshPhysicalMaterial({ color: 0x2a3440, metalness: .8, roughness: .24, clearcoat: 1, clearcoatRoughness: .03, envMapIntensity: 1.4 }),
    winX: new THREE.MeshPhysicalMaterial({ color: 0x6f9fc4, metalness: .1, roughness: .03, envMapIntensity: 1.1, transparent: true, opacity: .07, depthWrite: false, side: THREE.DoubleSide }),
    winN: new THREE.MeshPhysicalMaterial({ color: 0x0a141c, metalness: .3, roughness: .04, envMapIntensity: 1.8, transparent: true, opacity: .6, depthWrite: false, side: THREE.DoubleSide }),
    trim: new THREE.MeshStandardMaterial({ color: 0x14191f, metalness: .6, roughness: .35 }),
    trimX: new THREE.MeshStandardMaterial({ color: 0x3a4654, metalness: .6, roughness: .3, transparent: true, opacity: .22, depthWrite: false }),
    mech: new THREE.MeshStandardMaterial({ color: 0x23282f, metalness: .6, roughness: .5 }),
    underX: new THREE.MeshStandardMaterial({ color: 0x3a4a5c, metalness: .5, roughness: .5, transparent: true, opacity: .1, depthWrite: false, side: THREE.DoubleSide }),
    itrimX: new THREE.MeshStandardMaterial({ color: 0x2a323c, metalness: .3, roughness: .5, transparent: true, opacity: .3, depthWrite: false }),
    seat: new THREE.MeshStandardMaterial({ color: 0x1b1e23, roughness: .62, metalness: .08, envMapIntensity: .6 }),
    seatAcc: new THREE.MeshStandardMaterial({ color: 0x2c3037, roughness: .55, metalness: .1 }),
    seatX: new THREE.MeshStandardMaterial({ color: 0x20252c, roughness: .55, metalness: .15, transparent: true, opacity: .5, depthWrite: false }),
    dash: new THREE.MeshStandardMaterial({ color: 0x15191f, roughness: .45, metalness: .3, emissive: 0x0e3a44, emissiveIntensity: .4 }),
    tire: new THREE.MeshStandardMaterial({ color: 0x0b0c0e, roughness: .86, metalness: 0, envMapIntensity: .25 }),
    rim: new THREE.MeshStandardMaterial({ color: 0x3a4048, roughness: .28, metalness: .95, envMapIntensity: 1.3 }),
    rimDark: new THREE.MeshStandardMaterial({ color: 0x15181c, roughness: .35, metalness: .9 }),
    disc: new THREE.MeshStandardMaterial({ color: 0x6a717b, roughness: .4, metalness: .9 }),
    caliper: new THREE.MeshStandardMaterial({ color: 0x2a2f36, roughness: .4, metalness: .6 }),
    head: new THREE.MeshBasicMaterial({ color: 0xe8f9ff }),
    tail: new THREE.MeshBasicMaterial({ color: 0xff2a3a }),
    wire: new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true, transparent: true, opacity: .28, depthWrite: false }),
    wireDim: new THREE.MeshBasicMaterial({ color: 0x7d8a99, wireframe: true, transparent: true, opacity: .14, depthWrite: false }),
    edge: new THREE.LineBasicMaterial({ color: 0xe6f4ff, transparent: true, opacity: .4, depthWrite: false }),
    gridLine: new THREE.LineBasicMaterial({ color: 0x38d6ff, transparent: true, opacity: .55, depthWrite: false }),
    wireSkin: new THREE.MeshBasicMaterial({ color: 0x0e3550, transparent: true, opacity: .12, depthWrite: false, side: THREE.DoubleSide }),
    ifloor: new THREE.MeshStandardMaterial({ color: 0x1b2028, roughness: .7 }),
    rimLight: new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.FrontSide, blending: THREE.AdditiveBlending,
      uniforms: { col: { value: new THREE.Color(0xcfe9ff) }, rim: { value: .62 }, fade: { value: 1 } },
      vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 w = modelMatrix*vec4(position,1.); vN = normalize(mat3(modelMatrix)*normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix*viewMatrix*w; }',
      fragmentShader: 'uniform vec3 col; uniform float rim; uniform float fade; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.-abs(dot(normalize(vN),normalize(vV))), 2.6); gl_FragColor = vec4(col * rim * f * fade, 1.); }'
    })
  };
  Object.values(M).forEach(track);

  const carMeshes = [], rimLayers = [], edgeLines = [], assemblies = [], wheels = [];
  const carInfo = { ready: false, R: .37, track: 1.62, wb: 2.84, len: 4.62, front: -2.31, rear: 2.31 };
  let status = { state: 'loading', progress: 0 }, onStatus = () => {};
  const setStatus = s => { status = Object.assign(status, s); onStatus(status); };

  /* ---------- wheels: taken from the Khronos "Car Concept" glTF (rims, tyres, discs) ---------- */
  const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
  const MODEL_URL = (document.querySelector('script[src*="inspector.bundle"]') || { src: location.href }).src.replace(/js\/inspector\.bundle\.js.*$/, 'models/ev-car.glb');
  loader.load(MODEL_URL, gltf => {
    try { const ok = takeWheels(gltf.scene); buildAll(); setStatus(ok ? { state: 'ready', progress: 1 } : { state: 'error', message: 'Wheel model incomplete — simplified wheels shown.' }); }
    catch (e) { console.warn('EV wheel setup failed', e); buildAll(); setStatus({ state: 'error', message: 'The wheel model could not be prepared — simplified wheels shown.' }); }
  }, xhr => { if (xhr.total) setStatus({ state: 'loading', progress: xhr.loaded / xhr.total }); }, err => {
    console.warn('EV wheel model failed to load', err); buildAll(); setStatus({ state: 'error', message: 'The wheel model could not be loaded — simplified wheels shown.' });
  });

  const wheelsG = new THREE.Group(); wheelsG.name = 'wheels'; scene.add(wheelsG);
  const wheelSubs = [];
  function takeWheels(car) {
    car.updateMatrixWorld(true);
    const get = n => car.getObjectByName(n);
    const names = ['WheelFrontL', 'WheelFrontR', 'WheelRearL', 'WheelRearR'];
    if (names.some(n => !get(n))) return false;
    const wp = n => { const v = new THREE.Vector3(); get(n).getWorldPosition(v); return v; };
    const fl = wp('WheelFrontL'), rl = wp('WheelRearL');
    const fwd = rl.clone().sub(fl); fwd.y = 0; const wb = fwd.length(); fwd.normalize();
    car.rotation.y = Math.atan2(fwd.z, fwd.x); car.scale.setScalar(2.84 / wb); car.updateMatrixWorld(true);
    if (wp('WheelFrontL').x > wp('WheelRearL').x) { car.rotation.y += Math.PI; car.updateMatrixWorld(true); }
    const b0 = new THREE.Box3().setFromObject(get('WheelFrontL'), true);
    carInfo.R = (b0.max.y - b0.min.y) / 2;
    scene.add(car); car.updateMatrixWorld(true);
    names.forEach(n => {
      const node = get(n), holder = new THREE.Group();
      const bb = new THREE.Box3().setFromObject(node, true), c = bb.getCenter(new THREE.Vector3());
      holder.position.copy(c); wheelsG.add(holder);
      const spin = new THREE.Group(); holder.add(spin); holder.updateMatrixWorld(true);
      spin.attach(node);   // pivot exactly on the hub centre, axle = world z
      const front = /Front/.test(n), side = c.z > 0 ? 1 : -1;
      holder.position.set(front ? -carInfo.wb / 2 : carInfo.wb / 2, carInfo.R, side * (carInfo.track / 2));
      holder.userData.side = side;
      node.traverse(o => {
        if (!o.isMesh) return;
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        const nm = mats.map(m => (m && m.name) || '').join(' ');
        let role = /Tire/.test(nm) ? 'tire' : /Rim1/.test(nm) && /Rim2/.test(nm) ? 'rimPair' : /Rim1/.test(nm) ? 'rim' : /Rim2/.test(nm) ? 'rimDark' : /Disc/.test(nm) ? 'disc' : /BrakePad/.test(o.name) ? 'caliper' : 'rimDark';
        carMeshes.push({ o, role, group: 'wheels', nMat: mats.length });
      });
      wheels.push({ n: spin, axis: V3(0, 0, 1) });
      wheelSubs.push({ g: holder, base: holder.position.clone(), explode: V3(0, 0, side * .8) });
    });
    scene.remove(car);
    return true;
  }
  function simpleWheels() {   // fallback when the glTF is unavailable
    const R = carInfo.R;
    [[-1, 1], [-1, -1], [1, 1], [1, -1]].forEach(([fx, side]) => {
      const holder = new THREE.Group(); holder.position.set(fx * carInfo.wb / 2, R, side * carInfo.track / 2); wheelsG.add(holder);
      const spin = new THREE.Group(); holder.add(spin);
      const tg = track(new THREE.TorusGeometry(R * .8, R * .2, 16, 48)); const t = new THREE.Mesh(tg, M.tire); spin.add(t);
      const rg = track(new THREE.CylinderGeometry(R * .62, R * .62, .2, 32)); rg.rotateX(Math.PI / 2); const r = new THREE.Mesh(rg, M.rim); spin.add(r);
      carMeshes.push({ o: t, role: 'tire', group: 'wheels', nMat: 1 }, { o: r, role: 'rim', group: 'wheels', nMat: 1 });
      wheels.push({ n: spin, axis: V3(0, 0, 1) });
      wheelSubs.push({ g: holder, base: holder.position.clone(), explode: V3(0, 0, side * .8) });
    });
  }

  /* ---------- body shell: lofted sedan from side / top / front profiles ---------- */
  const lerpK = (pts, x) => { if (x <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; const t = (x - x0) / (x1 - x0); return y0 + (y1 - y0) * (t * t * (3 - 2 * t)); } return pts[pts.length - 1][1]; };
  const DECK = [[-2.31, .5], [-2.27, .64], [-2.15, .76], [-1.9, .83], [-1.4, .9], [-.92, .97], [1.6, 1.0], [2.0, 1.03], [2.18, 1.01], [2.27, .93], [2.31, .76]];
  const ROOF = [[-2.31, 0], [-.95, .97], [-.3, 1.39], [.1, 1.45], [.55, 1.43], [1.05, 1.3], [1.6, 1.11], [2.0, 1.03], [2.31, 0]];
  const HALFW = [[-2.31, .4], [-2.27, .64], [-2.18, .79], [-2.0, .88], [-1.6, .93], [1.5, .93], [2.0, .9], [2.2, .8], [2.28, .66], [2.31, .45]];
  const FLOOR = [[-2.31, .42], [-2.0, .3], [-1.75, .26], [1.75, .26], [2.05, .32], [2.31, .44]];
  function section(x) {
    const R = carInfo.R, A = R + .07, deck = lerpK(DECK, x), w = lerpK(HALFW, x), floorY = lerpK(FLOOR, x);
    let roof = Math.max(deck, x > -.95 && x < 2.0 ? lerpK(ROOF, x) : deck);
    let side = .36;
    [-carInfo.wb / 2, carInfo.wb / 2].forEach(xw => { const d = Math.abs(x - xw); if (d < A) side = Math.max(side, R + Math.sqrt(A * A - d * d)); });
    side = Math.min(side, deck - .06);
    const gh = Math.max(0, Math.min(1, (roof - deck) / .38)), rw = (w - .07) * (1 - gh) + .62 * gh;
    const bulge = Math.max(side + .05, .62);
    const lower = [[0, floorY], [w - .16, floorY], [w - .03, side], [w + .005, Math.min(bulge, deck - .03)], [w - .035, deck]];
    const upper = [[w - .035, deck], [(w - .035) * .45 + rw * .55, deck + (roof - deck) * .62], [rw, roof - .035 * gh], [rw * .5, roof - .004], [0, roof]];
    return { lower, upper, deck, roof, w };
  }
  const sampleCurve = (pts, n) => new THREE.CatmullRomCurve3(pts.map(p => V3(p[0], p[1], 0)), false, 'centripetal').getPoints(n - 1);
  const NS = 76, NL = 16, NU = 12;
  const stationX = Array.from({ length: NS }, (_, i) => { const t = i / (NS - 1); return -2.31 + 4.62 * (t - Math.sin(t * Math.PI * 2) * .045); });
  function loft(part, n) {
    const rows = stationX.map(x => { const s = section(x); return { x, p: sampleCurve(s[part], n) }; });
    const pos = [], idx = [];
    [1, -1].forEach(sd => {
      const base = pos.length / 3;
      rows.forEach(r => r.p.forEach(p => pos.push(r.x, p.y, sd * p.x)));
      for (let i = 0; i < NS - 1; i++) for (let j = 0; j < n - 1; j++) {
        const a = base + i * n + j, b = a + n, c = a + 1, d = b + 1;
        if (sd > 0) idx.push(a, b, c, c, b, d); else idx.push(a, c, b, c, d, b);
      }
    });
    // end caps (fan)
    [0, NS - 1].forEach(i => {
      const r = rows[i], cy = r.p.reduce((s, p) => s + p.y, 0) / n, ci = pos.length / 3; pos.push(r.x, cy, 0);
      const ring = []; r.p.forEach((p, j) => ring.push(i * n + j)); for (let j = n - 1; j >= 0; j--) ring.push(NS * n + i * n + j);
      for (let k = 0; k < ring.length - 1; k++) idx.push(ci, ring[k], ring[k + 1]);
    });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    return { geo: track(g), rows };
  }
  function polyline(pts) { const a = []; for (let i = 0; i < pts.length - 1; i++) a.push(pts[i], pts[i + 1]); return a; }

  const shellLow = new THREE.Group(); shellLow.name = 'bodyShell'; scene.add(shellLow);
  const shellTop = new THREE.Group(); shellTop.name = 'bodyShell.greenhouse'; scene.add(shellTop);
  const interior = new THREE.Group(); interior.name = 'interior'; scene.add(interior);
  const gridLines = [];
  function buildBody() {
    const lo = loft('lower', NL), up = loft('upper', NU);
    const lowM = new THREE.Mesh(lo.geo, M.paintGlass); shellLow.add(lowM); carMeshes.push({ o: lowM, role: 'paint', group: 'body', nMat: 1 });
    const upM = new THREE.Mesh(up.geo, M.winX); shellTop.add(upM); carMeshes.push({ o: upM, role: 'glass', group: 'body', nMat: 1 });
    [lowM, upM].forEach((m, k) => { const g = new THREE.Mesh(m.geometry, M.rimLight); g.renderOrder = 4; m.add(g); rimLayers.push(g); m.renderOrder = 3 - k; });
    // feature lines: sill / wheel arches, body bulge, shoulder, roof edge, pillars, door seams
    const feat = [], featTop = [];
    const along = (rows, j, sd) => rows.map(r => V3(r.x, r.p[j].y, sd * r.p[j].x));
    [1, -1].forEach(sd => {
      [2, Math.round(NL * .55), NL - 1].forEach(j => feat.push(...polyline(along(lo.rows, Math.min(j, NL - 1), sd))));
      featTop.push(...polyline(along(up.rows, Math.round(NU * .62), sd).filter((p, i) => up.rows[i].x > -.95 && up.rows[i].x < 2.0)));
    });
    const loopAt = (x, part, n, from, to) => { const s = section(x), p = sampleCurve(s[part], n).slice(from, to); return [...p.map(q => V3(x, q.y, q.x)), ...p.slice().reverse().map(q => V3(x, q.y, -q.x))]; };
    [-.93, .28, 1.32].forEach(x => { [1, -1].forEach(sd => { const s = section(x); const p = sampleCurve(s.lower, NL).slice(3); feat.push(...polyline(p.map(q => V3(x, q.y, sd * q.x)))); }); });
    [-.9, .3, 1.62].forEach(x => featTop.push(...polyline(loopAt(x, 'upper', NU, 0, NU))));
    feat.push(...polyline(loopAt(-2.29, 'lower', NL, 0, NL)), ...polyline(loopAt(2.29, 'lower', NL, 0, NL)));
    const e1 = new THREE.LineSegments(track(new THREE.BufferGeometry().setFromPoints(feat)), M.edge); shellLow.add(e1); edgeLines.push(e1);
    const e2 = new THREE.LineSegments(track(new THREE.BufferGeometry().setFromPoints(featTop)), M.edge); shellTop.add(e2); edgeLines.push(e2);
    // wireframe grid (WIREFRAME mode): every station + profile line
    [[lo, NL, shellLow], [up, NU, shellTop]].forEach(([L, n, parent]) => {
      const pts = [];
      [1, -1].forEach(sd => {
        L.rows.forEach((r, i) => { if (i % 2 === 0) pts.push(...polyline(r.p.map(p => V3(r.x, p.y, sd * p.x)))); });
        for (let j = 0; j < n; j += 2) pts.push(...polyline(along(L.rows, j, sd)));
      });
      const gl = new THREE.LineSegments(track(new THREE.BufferGeometry().setFromPoints(pts)), M.gridLine); gl.visible = false; parent.add(gl); gridLines.push(gl);
    });
    // lights: LED headlight strips, full-width tail-light bar
    const tube = (pts, r, mat, parent) => { const m = new THREE.Mesh(track(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, r, 6)), mat); parent.add(m); return m; };
    [1, -1].forEach(sd => {
      const hp = [-2.27, -2.2, -2.1, -2.0].map((x, i) => { const s = section(x); return V3(x + .005, s.deck - .07 + i * .012, sd * (s.w - .09 - (3 - i) * .03)); });
      const h = tube(hp, .013, M.head, shellLow); carMeshes.push({ o: h, role: 'head', group: 'body', nMat: 1 });
      glow(0xd8f6ff, .32, hp[1], shellLow, .5);
      const lp = V3(-2.29, .45, sd * .52); const lpm = new THREE.Mesh(track(new THREE.BoxGeometry(.02, .03, .22)), M.head); lpm.position.copy(lp); shellLow.add(lpm);
    });
    const tp = []; for (let k = 0; k <= 16; k++) { const z = -.82 + k * 1.64 / 16; tp.push(V3(2.245 + Math.pow(Math.abs(z) / .82, 2) * -.1, .975, z)); }
    const tl = tube(tp, .014, M.tail, shellLow); carMeshes.push({ o: tl, role: 'tail', group: 'body', nMat: 1 });
    [-.7, 0, .7].forEach(z => glow(0xff2a3a, .22, V3(2.24, .975, z), shellLow, .5));
    // grille / lower intake + mirrors
    const intake = new THREE.Mesh(track(new THREE.BoxGeometry(.03, .14, 1.0)), M.trim); intake.position.set(-2.27, .43, 0); shellLow.add(intake); carMeshes.push({ o: intake, role: 'trim', group: 'body', nMat: 1 });
    [1, -1].forEach(sd => { const mm = new THREE.Mesh(track(new THREE.BoxGeometry(.18, .07, .12)), M.trim); mm.position.set(-.8, 1.03, sd * .98); mm.rotation.y = sd * .2; shellLow.add(mm); carMeshes.push({ o: mm, role: 'trim', group: 'body', nMat: 1 }); });
    // interior: floor plate, seats, dashboard, steering wheel
    const seatPart = (size, pos, rotZ) => { const m = new THREE.Mesh(track(new RoundedBox(...size)), M.seat); m.position.set(...pos); if (rotZ) m.rotation.z = rotZ; interior.add(m); carMeshes.push({ o: m, role: 'seat', group: 'interior', nMat: 1 }); return m; };
    const fl = new THREE.Mesh(track(new THREE.BoxGeometry(2.3, .015, 1.5)), M.ifloor); fl.position.set(.1, .3, 0); interior.add(fl); carMeshes.push({ o: fl, role: 'ifloor', group: 'interior', nMat: 1 });
    [.4, -.4].forEach(z => { seatPart([.5, .11, .5], [-.12, .44, z]); seatPart([.12, .62, .5], [.18, .78, z], -.2); seatPart([.08, .16, .28], [.26, 1.15, z], -.2); });
    seatPart([.5, .11, 1.3], [.95, .44, 0]); seatPart([.12, .56, 1.3], [1.24, .76, 0], -.28);
    seatPart([.26, .2, 1.62], [-.86, .86, 0]);
    const sw = new THREE.Mesh(track(new THREE.TorusGeometry(.16, .018, 8, 32)), M.seat); sw.position.set(-.55, .93, .4); sw.rotation.y = Math.PI / 2; sw.rotation.x = -.35; interior.add(sw); carMeshes.push({ o: sw, role: 'seat', group: 'interior', nMat: 1 });
    const scr = new THREE.Mesh(track(new THREE.BoxGeometry(.02, .16, .26)), M.dash); scr.position.set(-.7, 1.03, 0); scr.rotation.z = .25; interior.add(scr); carMeshes.push({ o: scr, role: 'dash', group: 'interior', nMat: 1 });
    // exploded offsets (group level)
    assemblies.push({ node: shellLow, base: V3(0, 0, 0), dirLocal: V3(0, 1.35, 0) }, { node: shellTop, base: V3(0, 0, 0), dirLocal: V3(0, 1.75, 0) }, { node: interior, base: V3(0, 0, 0), dirLocal: V3(0, .85, 0) });
  }
  class RoundedBox extends THREE.BufferGeometry {
    constructor(w, h, d) {
      super(); const r = Math.min(w, h, d) * .35, s = new THREE.Shape();
      s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r); s.lineTo(w / 2, h / 2 - r); s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
      s.lineTo(-w / 2 + r, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
      const g = new THREE.ExtrudeGeometry(s, { depth: d - .04, bevelEnabled: true, bevelThickness: .02, bevelSize: .02, bevelSegments: 2, curveSegments: 5 }); g.translate(0, 0, -(d - .04) / 2);
      this.copy(g); g.dispose();
    }
  }
  function buildAll() {
    if (carInfo.ready) return;
    if (!wheels.length) simpleWheels();
    buildBody(); buildSystems();
    carInfo.ready = true; applyMode();
  }

  function setCarMaterial(e) {
    const { o, role } = e;
    const ghost = filter !== 'all';
    let m;
    if (render === 'wire') m = role === 'head' || role === 'tail' ? M[role] : (e.group === 'interior' || ghost ? M.wireDim : role === 'paint' || role === 'glass' ? M.wireSkin : M.wire);
    else switch (role) {
      case 'paint': m = ghost ? M.paintGhost : render === 'solid' ? M.paintSolid : M.paintGlass; break;
      case 'glass': m = ghost ? M.paintGhost : render === 'solid' ? M.winN : M.winX; break;
      case 'trim': m = render === 'solid' && !ghost ? M.trim : M.trimX; break;
      case 'seat': case 'seatAcc': m = render === 'solid' && !ghost ? M.seat : M.seatX; break;
      case 'ifloor': m = render === 'solid' ? M.seat : M.itrimX; break;
      case 'rimPair': o.material = [M.rim, M.rimDark]; return;
      default: m = M[role] || M.trim;
    }
    if (role === 'rimPair') { o.material = [m, m]; return; }
    o.material = e.nMat > 1 ? Array(e.nMat).fill(m) : m;
  }

  /* ---------- floor: soft disc + faded grid + contact shadow ---------- */
  const fc = document.createElement('canvas'); fc.width = fc.height = 256; const fx = fc.getContext('2d');
  const fg0 = fx.createRadialGradient(128, 128, 0, 128, 128, 128); fg0.addColorStop(0, 'rgba(255,255,255,1)'); fg0.addColorStop(.6, 'rgba(255,255,255,.45)'); fg0.addColorStop(1, 'rgba(255,255,255,0)'); fx.fillStyle = fg0; fx.fillRect(0, 0, 256, 256);
  const floor = new THREE.Mesh(track(new THREE.CircleGeometry(5.5, 64)), track(new THREE.MeshStandardMaterial({ color: 0x0a0e14, metalness: .3, roughness: .8, transparent: true, opacity: .85, alphaMap: track(new THREE.CanvasTexture(fc)), depthWrite: false, envMapIntensity: .08 })));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -.002; scene.add(floor);
  const gp = [], gc = [], ground = new THREE.Color(0x334155), bgc = new THREE.Color(0x0b0e14);
  for (let i = -20; i <= 20; i++) { const a = i * .3; for (let k = 0; k < 40; k++) { const b0 = -6 + k * .3, b1 = b0 + .3; gp.push(a, 0, b0, a, 0, b1, b0, 0, a, b1, 0, a); } }
  for (let i = 0; i < gp.length; i += 3) { const d = Math.hypot(gp[i], gp[i + 2]); const f = Math.pow(Math.max(0, 1 - d / 5.4), 1.4) * (Math.abs(gp[i] % 1.5) < .01 || Math.abs(gp[i + 2] % 1.5) < .01 ? .8 : .4); const cc = bgc.clone().lerp(ground, f); gc.push(cc.r, cc.g, cc.b); }
  const gGeo = track(new THREE.BufferGeometry()); gGeo.setAttribute('position', new THREE.Float32BufferAttribute(gp, 3)); gGeo.setAttribute('color', new THREE.Float32BufferAttribute(gc, 3));
  scene.add(new THREE.LineSegments(gGeo, track(new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .6, depthWrite: false }))));
  const shc = document.createElement('canvas'); shc.width = shc.height = 128; const sx = shc.getContext('2d');
  const sg = sx.createRadialGradient(64, 64, 0, 64, 64, 64); sg.addColorStop(0, 'rgba(0,0,0,.9)'); sg.addColorStop(1, 'rgba(0,0,0,0)'); sx.fillStyle = sg; sx.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(track(new THREE.PlaneGeometry(5.4, 2.6)), track(new THREE.MeshBasicMaterial({ map: track(new THREE.CanvasTexture(shc)), transparent: true, depthWrite: false })));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = .003; scene.add(shadow);
  // HUD axis gizmo (own scene, drawn in a corner viewport)
  const axScene = new THREE.Scene(), axCam = new THREE.OrthographicCamera(-1, 1, 1, -1, .1, 10); axCam.position.set(0, 0, 3);
  const axes = new THREE.Group(); axScene.add(axes);
  [[V3(1, 0, 0), 0xff6a1a], [V3(0, 1, 0), 0x22d3ee], [V3(0, 0, 1), 0xa78bfa]].forEach(([d, c]) => { const a = new THREE.ArrowHelper(d, V3(0, 0, 0), .72, c, .2, .1); axes.add(a); track(a.line.geometry); track(a.cone.geometry); track(a.line.material); track(a.cone.material); });
  const AXIS_TIPS = { X: V3(.9, 0, 0), Y: V3(0, .9, 0), Z: V3(0, 0, .9) };

  /* ======================================================================
     EV SYSTEMS (built once the wheels are measured)
     ====================================================================== */
  const comps = {};
  const cables = [];
  let systemsBuilt = false;
  const hitMat = track(new THREE.MeshBasicMaterial({ visible: false }));

  function comp(id, base, explode, anchor) {
    const g = new THREE.Group(); g.position.copy(base); scene.add(g);
    const c = { id, g, base: base.clone(), explode, anchor, mats: [], cache: {}, hits: [], hl: 0, vis: true, subs: [] };
    comps[id] = c; return c;
  }
  function mat(c, key) {
    if (c.cache[key]) return c.cache[key];
    const p = PALETTE[key];
    const m = track(new THREE.MeshStandardMaterial({ color: p.color, metalness: p.metalness, roughness: p.roughness, emissive: p.emissive || 0, emissiveIntensity: p.ei || 0, envMapIntensity: .55, transparent: p.opacity != null, opacity: p.opacity == null ? 1 : p.opacity, depthWrite: p.opacity == null }));
    c.mats.push({ m, emis: m.emissive.clone(), ei: m.emissiveIntensity });
    return (c.cache[key] = m);
  }
  const G = geo => track(geo);
  function box(c, parent, size, pos, key, rot) { const m = new THREE.Mesh(G(new THREE.BoxGeometry(...size)), mat(c, key)); m.position.set(...pos); if (rot) m.rotation.set(...rot); parent.add(m); return m; }
  function rbox(c, parent, size, pos, key, r) {   // rounded box via extruded rounded rect (x-y) depth z
    const [w, h, d] = size, s = new THREE.Shape(), rr = Math.min(r, w / 2, h / 2);
    s.moveTo(-w / 2 + rr, -h / 2); s.lineTo(w / 2 - rr, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + rr); s.lineTo(w / 2, h / 2 - rr); s.quadraticCurveTo(w / 2, h / 2, w / 2 - rr, h / 2);
    s.lineTo(-w / 2 + rr, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - rr); s.lineTo(-w / 2, -h / 2 + rr); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + rr, -h / 2);
    const geo = new THREE.ExtrudeGeometry(s, { depth: d - .02, bevelEnabled: true, bevelThickness: .01, bevelSize: .01, bevelSegments: 2, curveSegments: 6 }); geo.translate(0, 0, -(d - .02) / 2);
    const m = new THREE.Mesh(G(geo), mat(c, key)); m.position.set(...pos); parent.add(m); return m;
  }
  function cylZ(c, parent, r, len, pos, key, seg) { const geo = new THREE.CylinderGeometry(r, r, len, seg || 32); geo.rotateX(Math.PI / 2); const m = new THREE.Mesh(G(geo), mat(c, key)); m.position.set(...pos); parent.add(m); return m; }
  function cylY(c, parent, r, len, pos, key, seg) { const m = new THREE.Mesh(G(new THREE.CylinderGeometry(r, r, len, seg || 24)), mat(c, key)); m.position.set(...pos); parent.add(m); return m; }
  function rod(c, parent, a, b, r, key) { const d = b.clone().sub(a), L = d.length(); const m = new THREE.Mesh(G(new THREE.CylinderGeometry(r, r, L, 12)), mat(c, key)); m.position.copy(a).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); parent.add(m); return m; }
  function hit(c, parent, size, pos) { const m = new THREE.Mesh(G(new THREE.BoxGeometry(...size)), hitMat); m.position.set(...pos); m.userData.comp = c.id; parent.add(m); c.hits.push(m); }
  class Helix extends THREE.Curve { constructor(r, h, turns) { super(); this.r = r; this.h = h; this.n = turns; } getPoint(t, o = new THREE.Vector3()) { const a = t * this.n * Math.PI * 2; return o.set(this.r * Math.cos(a), t * this.h, this.r * Math.sin(a)); } }

  /** Electric machine + reduction gear + half-shafts, axis along z. */
  function eDrive(c, big) {
    const g = c.g, r = big ? .175 : .155, L = big ? .4 : .36, R = carInfo.R, T = carInfo.track;
    const mz = -.1;
    cylZ(c, g, r, L, [0, 0, mz], 'cast', 40);
    for (let k = 0; k < 9; k++) { const t = new THREE.Mesh(G(new THREE.TorusGeometry(r + .004, .008, 6, 40)), mat(c, 'alu')); t.position.set(0, 0, mz - L / 2 + .04 + k * (L - .08) / 8); g.add(t); }
    cylZ(c, g, r * .82, .03, [0, 0, mz - L / 2 - .01], 'alu', 40);
    cylZ(c, g, r * .35, .05, [0, 0, mz - L / 2 - .035], 'steel', 24);
    // reduction gear housing
    rbox(c, g, [.34, .36, .2], [.03, .03, mz + L / 2 + .1], 'aluDark', .08);
    cylZ(c, g, .11, .12, [.08, -.06, mz + L / 2 + .24], 'aluDark', 32);
    for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; cylZ(c, g, .012, .03, [.03 + .14 * Math.cos(a), .03 + .14 * Math.sin(a), mz + L / 2 + .21], 'steel', 8); }
    // terminal box with orange HV connectors on top of the motor
    box(c, g, [.14, .06, .14], [0, r + .03, mz], 'black');
    [-.04, 0, .04].forEach(z => cylY(c, g, .016, .05, [.04, r + .07, mz + z], 'hv', 12));
    // half-shafts with CV boots to each wheel hub
    const zi = T / 2 - .2;
    [[mz - L / 2 - .06, -zi], [mz + L / 2 + .3, zi]].forEach(([z0, z1]) => {
      const y0 = .0, a = V3(.08, -.06 + y0, z0), b = V3(0, 0, z1);
      rod(c, g, a, b, .022, 'steel');
      [a.clone().lerp(b, .08), a.clone().lerp(b, .92)].forEach(p => { const geo = new THREE.CylinderGeometry(.035, .045, .09, 16); geo.rotateX(Math.PI / 2); const m = new THREE.Mesh(G(geo), mat(c, 'rubber')); m.position.copy(p); g.add(m); });
    });
    void R;
  }

  function buildSystems() {
    if (systemsBuilt) return; systemsBuilt = true;
    const R = carInfo.R, T = carInfo.track, FX = -carInfo.wb / 2, RX = carInfo.wb / 2;
    /* ---- HV BATTERY: tray, 3 × 6 modules lit in blue, copper busbars, HV connectors ---- */
    const PY = .1;                                   // pack bottom (ground clearance)
    const bat = comp('bat', V3(-.04, PY, 0), V3(0, -.42, 0), V3(.35, .2, .55));
    { const g = bat.g, PL = 1.96, PW = 1.42;
      box(bat, g, [PL, .035, PW], [0, .0175, 0], 'aluDark');
      [[PL, .15, .03, 0, .075, PW / 2], [PL, .15, .03, 0, .075, -PW / 2], [.03, .15, PW, PL / 2, .075, 0], [.03, .15, PW, -PL / 2, .075, 0]].forEach(([w, h, d, x, y, z]) => box(bat, g, [w, h, d], [x, y, z], 'alu'));
      box(bat, g, [PL - .06, .004, PW - .06], [0, .04, 0], 'blueSoft');                    // glowing floor under the modules
      [PW / 2 + .017, -PW / 2 - .017].forEach(z => box(bat, g, [PL - .1, .03, .008], [0, .07, z], 'blue'));   // side light bars
      const nx = 6, nz = 3, mw = (PL - .1) / nx - .035, md = (PW - .08) / nz - .04;
      for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
        const x = -PL / 2 + .05 + (i + .5) * (PL - .1) / nx, z = -PW / 2 + .04 + (j + .5) * (PW - .08) / nz;
        box(bat, g, [mw, .1, md], [x, .095, z], 'module');
        box(bat, g, [mw + .006, .012, md + .006], [x, .15, z], 'moduleCap');
        box(bat, g, [mw + .004, .014, md + .004], [x, .05, z], 'blue');                  // blue cell band
        for (let k = 1; k < 4; k++) box(bat, g, [.004, .004, md - .02], [x - mw / 2 + k * mw / 4, .157, z], 'aluDark');
        if (i < nx - 1) box(bat, g, [.06, .01, .05], [x + mw / 2 + .0175, .16, z - md / 2 + .05], 'copper');
      }
      // HV main busbars along the pack (orange) + connectors front / rear
      [-.18, .18].forEach(z => box(bat, g, [PL - .16, .018, .035], [0, .172, z], 'hv'));
      [[-PL / 2 - .03, 1], [PL / 2 + .03, -1]].forEach(([x]) => { box(bat, g, [.06, .1, .32], [x, .09, 0], 'black'); [-.08, .08].forEach(z => cylZ(bat, g, .022, .02, [x, .1, z], 'hv', 12)); });
      for (let k = 0; k < 4; k++) [1, -1].forEach(sd => glow(0x1f8bff, .75, V3(-PL / 2 + .25 + k * (PL - .5) / 3, .08, sd * (PW / 2 + .02)), g, .32));
      hit(bat, g, [PL + .1, .24, PW + .06], [0, .1, 0]);
      bat.top = PY + .18; bat.PL = PL; }

    /* ---- BMS board on top of the pack ---- */
    const bms = comp('bms', V3(-.12, bat.top + .028, 0), V3(0, .62, 0), V3(0, .03, 0));
    { const g = bms.g;
      [[-.2, -.14], [.2, -.14], [-.2, .14], [.2, .14]].forEach(([x, z]) => cylY(bms, g, .008, .03, [x, -.016, z], 'steel', 8));
      box(bms, g, [.48, .016, .34], [0, 0, 0], 'pcb');
      box(bms, g, [.11, .018, .11], [-.02, .017, 0], 'chip');
      cylY(bms, g, .006, .004, [-.02, .027, 0], 'cyanLed', 10);
      [[-.16, -.1, .06], [-.16, .1, .05], [.13, -.1, .06], [.13, .1, .055], [.07, .02, .04], [-.1, 0, .035]].forEach(([x, z, w]) => box(bms, g, [w, .012, w], [x, .014, z], 'chip'));
      for (let k = 0; k < 10; k++) box(bms, g, [.012, .03, .028], [.215, .022, -.13 + k * .029], 'black');      // cell-sense connector
      for (let k = 0; k < 10; k++) box(bms, g, [.006, .006, .01], [.215, .04, -.13 + k * .029], 'gold');
      box(bms, g, [.1, .035, .05], [-.2, .025, -.12], 'black');                                                // CAN-FD connector
      for (let k = 0; k < 6; k++) cylY(bms, g, .006, .004, [-.05 + k * .03, .01, .145], 'led', 8);
      bms.led = glow(0x39ff88, .55, V3(-.02, .06, 0), g, .7);
      hit(bms, g, [.52, .1, .38], [0, .02, 0]); }

    /* ---- FRONT POWERTRAIN: motor + reduction gear + inverter + radiator ---- */
    const fpt = comp('fpt', V3(FX, R, 0), V3(-.75, .25, 0), V3(0, .05, -.1));
    { eDrive(fpt, false);
      const g = fpt.g;
      rbox(fpt, g, [.3, .1, .32], [.05, .27, .05], 'alu', .03);                       // front inverter
      for (let k = 0; k < 7; k++) box(fpt, g, [.26, .012, .006], [.05, .325, -.08 + k * .028], 'aluDark');
      [-.08, .08].forEach(z => cylZ(fpt, g, .02, .05, [.2, .27, z], 'hv', 12));
      const rx = (carInfo.front || -2.2) - FX + .16;                                    // radiator behind the bumper
      box(fpt, g, [.05, .3, .86], [rx, .02, 0], 'steel');
      for (let k = 0; k < 14; k++) box(fpt, g, [.052, .28, .006], [rx, .02, -.4 + k * .062], 'aluDark');
      hit(fpt, g, [.5, .55, .95], [.03, .05, .08]); }

    /* ---- REAR E-AXLE (electric drive unit) ---- */
    const eax = comp('eax', V3(RX, R, 0), V3(.75, .2, 0), V3(0, 0, .2));
    { eDrive(eax, true); hit(eax, eax.g, [.5, .5, .95], [.03, .02, .08]); }

    /* ---- INVERTER / PIM on top of the rear drive unit ---- */
    const pim = comp('pim', V3(RX - .34, R + .2, 0), V3(.4, .72, 0), V3(.05, .08, 0));
    { const g = pim.g;
      rbox(pim, g, [.38, .12, .44], [0, 0, 0], 'alu', .03);
      for (let k = 0; k < 9; k++) box(pim, g, [.34, .018, .008], [0, .07, -.18 + k * .045], 'aluDark');
      box(pim, g, [.12, .03, .18], [.12, .085, 0], 'black');
      [-.12, 0, .12].forEach(z => cylZ(pim, g, .022, .05, [.215, -.01, z], 'hv', 12));
      [-.08, .08].forEach(z => cylZ(pim, g, .024, .05, [-.215, -.01, z], 'hv', 12));
      cylY(pim, g, .008, .004, [.12, .102, -.06], 'cyanLed', 10);
      hit(pim, g, [.44, .2, .5], [0, .02, 0]); }

    /* ---- SUSPENSION: 4 corners (coil spring, damper, wishbone, hub carrier) ---- */
    const zc = T / 2 - .34;
    const sus = comp('sus', V3(0, 0, 0), V3(0, 0, 0), V3(FX, R + .12, zc));
    [[FX, 1], [FX, -1], [RX, 1], [RX, -1]].forEach(([x, s]) => {
      const sg2 = new THREE.Group(); sg2.position.set(x, 0, s * zc); sus.g.add(sg2);
      const h = .36, y0 = R - .1;
      const sp = new THREE.Mesh(G(new THREE.TubeGeometry(new Helix(.062, h, 6.5), 220, .012, 8)), mat(sus, 'spring')); sp.position.set(0, y0, 0); sg2.add(sp);
      cylY(sus, sg2, .022, h + .16, [0, y0 + h / 2 + .04, 0], 'chrome', 16);
      cylY(sus, sg2, .034, .16, [0, y0 + .02, 0], 'steel', 16);
      cylY(sus, sg2, .08, .018, [0, y0 + h + .01, 0], 'black', 24);
      cylY(sus, sg2, .075, .012, [0, y0 - .005, 0], 'steel', 24);
      // lower wishbone (two arms) to the hub carrier
      const hub = V3(0, R - .13, s * .2), in1 = V3(-.2, R - .15, -s * .12), in2 = V3(.2, R - .15, -s * .12);
      rod(sus, sg2, in1, hub, .016, 'steel'); rod(sus, sg2, in2, hub, .016, 'steel'); rod(sus, sg2, V3(0, y0 - .02, 0), hub.clone().setY(R - .12), .014, 'steel');
      const kn = new THREE.Mesh(G(new THREE.TorusGeometry(.085, .02, 8, 24)), mat(sus, 'steel')); kn.position.set(0, R, s * .24); sg2.add(kn);
      hit(sus, sg2, [.26, .55, .34], [0, R + .05, 0]);
      sus.subs.push({ g: sg2, base: sg2.position.clone(), explode: V3(0, .1, s * .5) });
    });

    /* ---- HV cables (orange) — routed between moving parts ---- */
    const at = (c, x, y, z) => () => V3(x, y, z).add(c.g.position);
    const midUp = (dy) => (a, b) => a.clone().lerp(b, .5).add(V3(0, dy, 0));
    const B = bat.PL / 2 + .03;
    [-.08, .08].forEach(z => {
      cable(['bat', 'fpt'], [at(bat, -B, .1, z), at(bat, -B - .18, .12, z * 1.4), at(fpt, .45, .2, z * 2), at(fpt, .2, .27, z)], .019, true);
      cable(['bat', 'pim'], [at(bat, B, .1, z), at(bat, B + .16, .14, z * 1.6), at(pim, -.4, -.04, z * 1.5), at(pim, -.215, -.01, z)], .019, true);
    });
    [-.12, 0, .12].forEach((z, i) => cable(['pim', 'eax'], [at(pim, .215, -.01, z), at(pim, .3, -.06, z), at(eax, .1, .28, -.1 + (i - 1) * .04), at(eax, .04, .22, -.1 + (i - 1) * .04)], .014, true));
    [-.04, 0, .04].forEach(z => cable(['fpt'], [at(fpt, .05, .22, z * 2), at(fpt, .06, .2, -.1 + z), at(fpt, .04, .2, -.1 + z)], .012, false));
    // BMS cell-sense harness (thin, light) and CAN-FD lead
    for (let k = 0; k < 6; k++) { const zz = -.12 + k * .048; cable(['bms', 'bat'], [at(bms, .22, .03, zz), at(bms, .3, .04, zz), at(bat, -.12 + .4 + k * .09, .175, -.5 + (k % 3) * .5)], .005, false, 'sense'); }
    cables.forEach(routeCable);
    // energy-flow particles on the main HV feeds
    cables.filter(l => l.flow).forEach(l => {
      const n = 4, pg = G(new THREE.BufferGeometry()); pg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
      l.pm = track(new THREE.PointsMaterial({ color: 0xffd2a0, size: .07, map: dotTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      l.points = new THREE.Points(pg, l.pm); l.pg = pg; l.n = n; l.ph = Math.random(); scene.add(l.points);
    });
    // anchor beacons (cyan, pulse)
    Object.values(comps).forEach(c => { c.beacon = c.id === 'sus' ? glow(0x22d3ee, .16, V3(0, R + .12, 0), c.subs[0].g, .9) : glow(0x22d3ee, .16, c.anchor.clone(), c.g, .9); });
    applyMode();
  }

  function cable(ids, pts, r, flow, kind) {
    const matC = kind === 'sense' ? track(new THREE.MeshStandardMaterial({ color: 0xcfd8e3, emissive: 0x22d3ee, emissiveIntensity: .25, roughness: .5 })) : mat(comps[ids[ids.length - 1]], 'hv');
    const mesh = new THREE.Mesh(new THREE.BufferGeometry(), matC); scene.add(mesh);
    cables.push({ ids, pts, r, flow, mesh, kind: kind || 'hv', curve: null });
  }
  function routeCable(l) {
    const p = l.pts.map(f => f());
    l.curve = new THREE.CatmullRomCurve3(p, false, 'centripetal', .5);
    const geo = new THREE.TubeGeometry(l.curve, 36, l.r, 7, false);
    l.mesh.geometry.dispose(); l.mesh.geometry = geo;
  }

  /* ======================================================================
     STATE
     ====================================================================== */
  let explodeAmt = 0, explodeK = 0, render = 'xray', filter = 'all', hovered = null, locked = null;

  function applyMode() {
    carMeshes.forEach(setCarMaterial);
    rimLayers.forEach(g => g.visible = render === 'xray' && filter === 'all');
    edgeLines.forEach(l => l.visible = render !== 'wire');
    gridLines.forEach(l => l.visible = render === 'wire');
    Object.values(comps).forEach(c => c.mats.forEach(o => { o.m.wireframe = render === 'wire'; }));
    cables.forEach(l => { l.mesh.material.wireframe = render === 'wire'; });
    applyVisibility();
  }
  function applyVisibility() {
    const show = { body: true, interior: filter === 'all', wheels: filter !== 'hv', chassis: filter === 'all' || filter === 'ch' };
    carMeshes.forEach(e => { e.o.visible = show[e.group]; });
    interior.visible = show.interior; wheelsG.visible = show.wheels;
    Object.values(comps).forEach(c => { c.vis = filter === 'all' || SUBSYSTEM[c.id] === filter; c.g.visible = c.vis; if (c.id === 'sus' && c.beacon) c.beacon.visible = c.vis; });
    cables.forEach(l => { l.vis = l.ids.every(id => comps[id].vis); l.mesh.visible = l.vis; if (l.points) l.points.visible = l.vis; });
  }

  /* ---------- camera presets (smooth fly) ---------- */
  let camAnim = null;
  function fly(pos, target, dur) { camAnim = { p0: camera.position.clone(), t0: controls.target.clone(), p1: pos, t1: target, k: 0, d: dur || 1.1 }; }
  let distK = 1;
  const D = v => v.multiplyScalar(distK);
  const HOME = { p: V3(-5.3, 3.2, 6.2), t: V3(.1, .5, 0) };
  const presets = {
    iso: () => fly(D(HOME.p.clone()), HOME.t.clone()),
    exploded: () => fly(D(HOME.p.clone().multiplyScalar(1.3)), V3(.1, 1.0, 0)),
    top: () => fly(D(V3(0.001, 8.6, 0.02)), V3(0, .3, 0)),
    front: () => fly(D(V3(-6.8, 1.1, 0)), V3(0, .5, 0)),
    rear: () => fly(D(V3(6.8, 1.1, 0)), V3(0, .5, 0)),
    left: () => fly(D(V3(0, 1.1, 7)), V3(0, .5, 0)),
    right: () => fly(D(V3(0, 1.1, -7)), V3(0, .5, 0)),
    bottom: () => fly(D(V3(0.001, -6, 0.02)), V3(0, .3, 0))
  };
  camera.position.copy(HOME.p); controls.target.copy(HOME.t); controls.update();

  /* ---------- picking ---------- */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const hitList = () => Object.values(comps).filter(c => c.vis).flatMap(c => c.hits);
  let onHover = () => {}, onPick = () => {};
  let downAt = null;
  function pick(ev) {
    const r = canvas.getBoundingClientRect(); ndc.set((ev.clientX - r.left) / r.width * 2 - 1, -(ev.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(ndc, camera); const h = ray.intersectObjects(hitList(), false)[0];
    return h ? h.object.userData.comp : null;
  }
  const onMove = ev => { if (ev.buttons || ev.pointerType === 'touch') return; const id = pick(ev); setHover(id); onHover(id, ev.clientX, ev.clientY); };
  const onLeave = () => { setHover(null); onHover(null); };
  const onDown = ev => { downAt = [ev.clientX, ev.clientY]; };
  const onUp = ev => { if (!downAt) return; const moved = Math.hypot(ev.clientX - downAt[0], ev.clientY - downAt[1]); downAt = null; if (moved < 6) onPick(pick(ev)); };
  canvas.addEventListener('pointermove', onMove); canvas.addEventListener('pointerleave', onLeave);
  canvas.addEventListener('pointerdown', onDown); canvas.addEventListener('pointerup', onUp);
  function setHover(id) { hovered = id; canvas.style.cursor = id ? 'pointer' : ''; }

  /* ---------- resize ---------- */
  let vw = 1, vh = 1; const GZ = { right: 24, bottom: 170, s: 76 };
  function resize() {
    vw = Math.max(10, viewEl.clientWidth); vh = Math.max(10, viewEl.clientHeight);
    renderer.setSize(vw, vh, false); camera.aspect = vw / vh; camera.updateProjectionMatrix();
    const k = Math.max(1, Math.pow(1.5 / camera.aspect, .72)); if (Math.abs(k - distK) > .01) { const d = camera.position.clone().sub(controls.target).multiplyScalar(k / distK); camera.position.copy(controls.target).add(d); distK = k; }
  }
  const ro = new ResizeObserver(resize); ro.observe(viewEl); resize();
  const gzX = () => vw - GZ.right - GZ.s;

  /* ---------- per-frame update ---------- */
  const tmp = new THREE.Vector3(), tmpQ = new THREE.Quaternion();
  let time = 0;
  function update(state, dt) {
    time += dt;
    if (camAnim) { camAnim.k = Math.min(1, camAnim.k + dt / camAnim.d); const e = smooth(camAnim.k); camera.position.lerpVectors(camAnim.p0, camAnim.p1, e); controls.target.lerpVectors(camAnim.t0, camAnim.t1, e); if (camAnim.k >= 1) camAnim = null; }
    controls.update();
    const prevK = explodeK; explodeK += (explodeAmt - explodeK) * Math.min(1, dt * 4.5); if (Math.abs(explodeAmt - explodeK) < 1e-3) explodeK = explodeAmt;
    const ek = smooth(Math.max(0, Math.min(1, explodeK)));
    Object.values(comps).forEach(c => { c.g.position.copy(c.base).addScaledVector(c.explode, ek); c.subs.forEach(s => s.g.position.copy(s.base).addScaledVector(s.explode, ek)); });
    wheelSubs.forEach(s => s.g.position.copy(s.base).addScaledVector(s.explode, ek));
    assemblies.forEach(a => a.node.position.copy(a.base).addScaledVector(a.dirLocal, ek));
    if (prevK !== explodeK) cables.forEach(routeCable);
    M.paintGlass.opacity = .1 * (1 - ek * .35); M.rimLight.uniforms.fade.value = 1 - ek * .3;
    M.edge.opacity = (render === 'solid' ? .14 : .4) * (filter === 'all' ? 1 : .25) * (1 - ek * .3);
    // motion
    const run = state.mode === 'DRIVE' || state.mode === 'REGEN';
    const wW = run ? state.kmh / 3.6 / Math.max(.2, carInfo.R) : 0;
    wheels.forEach(w => w.n.quaternion.multiply(tmpQ.setFromAxisAngle(w.axis, wW * dt * .35)));
    // highlight (hover / lock) + beacons
    const pulse = .5 + .5 * Math.sin(time * 3);
    Object.values(comps).forEach(c => {
      const h = (hovered === c.id || locked === c.id) ? 1 : 0; c.hl += (h - c.hl) * Math.min(1, dt * 10);
      c.mats.forEach(o => { o.m.emissive.copy(o.emis).lerp(CYAN, c.hl * .55); o.m.emissiveIntensity = o.ei + c.hl * .45; });
      if (c.beacon) { const s = (.13 + .05 * pulse) * (1 + c.hl * .6); c.beacon.scale.set(s, s, 1); }
    });
    if (comps.bms && comps.bms.led) comps.bms.led.material.opacity = state.mode === 'FAULT' ? .35 + .6 * (Math.sin(time * 9) > 0) : .55 + .25 * pulse;
    // energy flow on the HV feeds
    const charge = state.mode === 'CHARGE', fault = state.mode === 'FAULT';
    const dir = state.mode === 'REGEN' || charge ? -1 : 1;
    const level = Math.min(1.4, .4 + Math.abs(state.power) / 150e3);
    cables.forEach(l => {
      if (!l.points || !l.vis) return;
      const active = !fault && (run || (charge && l.ids.includes('bat')));
      l.pm.opacity = active ? .95 : 0;
      l.pm.color.set(state.mode === 'REGEN' ? 0x7dffb0 : charge ? 0x9fe8ff : 0xffd2a0);
      if (!active) return;
      if (!reduceMotion) l.ph = (l.ph + dt * .5 * level * dir + 10) % 1;
      const a = l.pg.attributes.position.array;
      for (let i = 0; i < l.n; i++) { l.curve.getPoint((l.ph + i / l.n) % 1, tmp); a[i * 3] = tmp.x; a[i * 3 + 1] = tmp.y; a[i * 3 + 2] = tmp.z; }
      l.pg.attributes.position.needsUpdate = true;
    });
    renderer.render(scene, camera);
    axes.quaternion.copy(camera.quaternion).invert();
    renderer.autoClear = false; renderer.clearDepth();
    renderer.setScissorTest(true); renderer.setScissor(gzX(), GZ.bottom, GZ.s, GZ.s); renderer.setViewport(gzX(), GZ.bottom, GZ.s, GZ.s);
    renderer.render(axScene, axCam);
    renderer.setScissorTest(false); renderer.setViewport(0, 0, vw, vh); renderer.autoClear = true;
  }

  /* ---------- projections for HTML overlays ---------- */
  const proj = v => { tmp.copy(v).project(camera); return { x: (tmp.x * .5 + .5) * vw, y: (-tmp.y * .5 + .5) * vh, behind: tmp.z > 1 || tmp.z < -1 }; };
  function anchorWorld(c) { return c.id === 'sus' ? c.anchor.clone().add(c.subs[0] ? c.subs[0].g.position.clone().sub(c.subs[0].base) : V3(0, 0, 0)) : c.anchor.clone().add(c.g.position); }
  function project(id) { const c = comps[id]; if (!c) return { x: -99, y: -99, behind: true, hidden: true }; const p = proj(anchorWorld(c)); p.hidden = !c.vis; return p; }
  function projectAxis(k) { tmp.copy(AXIS_TIPS[k]).applyQuaternion(axes.quaternion).project(axCam); return { x: gzX() + (tmp.x * .5 + .5) * GZ.s, y: vh - GZ.bottom - GZ.s + (-tmp.y * .5 + .5) * GZ.s }; }
  function focusOn(id) { const c = comps[id]; if (!c) return; const t = anchorWorld(c); const dir = camera.position.clone().sub(controls.target).normalize(); fly(t.clone().addScaledVector(dir, 3.4 * distK), t, 1); }

  return {
    update, project, projectAxis, comps, layer: canvas,
    status: () => status, onStatus(fn) { onStatus = fn; fn(status); },
    setGizmo(right, bottom, size) { GZ.right = right; GZ.bottom = bottom; GZ.s = size; },
    setHoverId(id) { setHover(id); }, setLocked(id) { locked = id; },
    setRender(m) { if (RENDERS.includes(m)) { render = m; applyMode(); } }, getRender: () => render,
    setFilter(f) { if (FILTERS.includes(f)) { filter = f; applyMode(); } }, getFilter: () => filter,
    setExplode(v) { explodeAmt = Math.max(0, Math.min(1, v)); }, getExplode: () => explodeAmt,
    setAuto(b) { controls.autoRotate = b; }, getAuto: () => controls.autoRotate,
    setTool(t) { const MS = THREE.MOUSE; controls.mouseButtons.LEFT = t === 'pan' ? MS.PAN : t === 'zoom' ? MS.DOLLY : MS.ROTATE; controls.touches.ONE = t === 'pan' ? THREE.TOUCH.PAN : THREE.TOUCH.ROTATE; },
    view(name) { (presets[name] || presets.iso)(); },
    focusOn,
    reset() { render = 'xray'; filter = 'all'; explodeAmt = 0; controls.autoRotate = false; applyMode(); presets.iso(); },
    debug: carInfo, wheelCenters: () => wheels.map(w => { const b = new THREE.Box3().setFromObject(w.n, true); return b.getCenter(new THREE.Vector3()).toArray().map(v => +v.toFixed(3)); }), meshes: () => carMeshes.map(e => { const b = new THREE.Box3().setFromObject(e.o); return [e.o.name, e.role, e.group, +b.min.y.toFixed(2), +b.max.y.toFixed(2), +b.min.x.toFixed(2), +b.max.x.toFixed(2)]; }),
    onHover(fn) { onHover = fn; }, onPick(fn) { onPick = fn; },
    dispose() {
      ro.disconnect(); controls.dispose();
      canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('pointerdown', onDown); canvas.removeEventListener('pointerup', onUp);
      cables.forEach(l => l.mesh.geometry.dispose());
      disposables.forEach(o => o.dispose && o.dispose()); renderer.dispose();
    }
  };
}
