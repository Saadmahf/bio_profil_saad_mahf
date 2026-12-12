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
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

/** Callout boxes (x, y, w, h) in a virtual 1170 × 752 frame fitted to the viewport. */
export const LAYOUT = {
  can: { box: [330, 22, 200, 58] }, vcu: { box: [726, 22, 178, 58] }, pim: { box: [934, 96, 206, 58] },
  bms: { box: [40, 196, 210, 96] }, bat: { box: [70, 650, 302, 60] }, mot: { box: [852, 650, 292, 60] }
};
const FRAME = { w: 1170, h: 752 };

export const PAL = {
  bg: 0x0b0e14, line: 0x263244, line2: 0x334155, ink: 0xe6edf3, muted: 0x7d8a99,
  orange: 0xff6a1a, orangeDeep: 0x3a1806, copper: 0xffa45c, cyan: 0x22d3ee, violet: 0xa78bfa, sky: 0x38bdf8, pcb: 0x0a3b3a
};

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const smooth = x => x * x * (3 - 2 * x);
const reduceMotion = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export function createScene(viewEl, canvas) {
  /* ---------- renderer, camera, controls ---------- */
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1.6, 0.05, 80);
  const HOME = { pos: V3(-4.9, 2.05, 4.55), target: V3(0.1, 0.45, 0) };
  camera.position.copy(HOME.pos);
  const controls = new OrbitControls(camera, canvas);
  Object.assign(controls, { enableDamping: true, dampingFactor: 0.06, enableRotate: true, enableZoom: true, enablePan: true, minDistance: 2.2, maxDistance: 26, rotateSpeed: 0.8, autoRotateSpeed: 0.7 });
  controls.minPolarAngle = 0; controls.maxPolarAngle = Math.PI;      // free elevation, including from below
  controls.target.copy(HOME.target); controls.update();

  scene.add(new THREE.HemisphereLight(0xbfd4ff, 0x10131a, 0.35));
  const key = new THREE.DirectionalLight(0xffffff, 0.9); key.position.set(-4, 6, 5); scene.add(key);
  const rim = new THREE.DirectionalLight(0x22d3ee, 0.35); rim.position.set(5, 2, -4); scene.add(rim);

  const disposables = [];
  const track = o => { disposables.push(o); return o; };

  /* ---------- helpers ---------- */
  const lineMat = (color, opacity) => track(new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false }));
  const fatMats = [];
  const fatMat = (color, width, opacity) => { const m = track(new LineMaterial({ color, linewidth: width, transparent: true, opacity, depthWrite: false })); fatMats.push(m); return m; };
  const std = (color, emissive, opacity, extra) => track(new THREE.MeshStandardMaterial(Object.assign({ color, emissive, emissiveIntensity: 0.25, roughness: 0.55, metalness: 0.35, envMapIntensity: .35, transparent: true, opacity, depthWrite: opacity > 0.9 }, extra || {})));
  function boxWithEdges(parent, size, pos, mat, edgeColor, edgeOp) {
    const geo = track(new THREE.BoxGeometry(...size));
    const m = new THREE.Mesh(geo, mat); m.position.set(...pos); parent.add(m);
    const e = new THREE.LineSegments(track(new THREE.EdgesGeometry(geo)), lineMat(edgeColor, edgeOp == null ? 0.95 : edgeOp)); e.position.copy(m.position); parent.add(e);
    return { mesh: m, edges: e };
  }
  const dotTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return track(new THREE.CanvasTexture(c)); })();

  /* ======================================================================
     BODY — real car model (Khronos "Car Concept", CC-BY 4.0, based on a
     public-domain model by Unity Fan), restyled as an X-ray CAD render:
     smoked glass paint + fresnel rim + white/cyan feature edges.
     Front = −x, wheels at x = ±1.42, ground at y = 0.
     ====================================================================== */
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = track(pmrem.fromScene(new RoomEnvironment(), .04).texture); pmrem.dispose();
  scene.environment = envTex;
  const L0 = -2.28, L1 = 2.28, WHEEL_X = [-1.42, 1.42];
  const body = new THREE.Group(); scene.add(body);
  const glow = (color, scale, p, parent) => { const sp = new THREE.Sprite(track(new THREE.SpriteMaterial({ map: dotTex, color, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false }))); sp.scale.set(scale, scale * .5, 1); sp.position.copy(p); (parent || body).add(sp); return sp; };
  // materials
  const PAINT_OP = .26;
  const bodyMat = track(new THREE.MeshPhysicalMaterial({ color: 0x1d2836, metalness: .55, roughness: .16, clearcoat: 1, clearcoatRoughness: .05, envMapIntensity: 1.25, transparent: true, opacity: PAINT_OP, depthWrite: false, side: THREE.DoubleSide }));
  const solidMat = track(new THREE.MeshPhysicalMaterial({ color: 0x18212c, metalness: .8, roughness: .2, clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: 1.4 }));
  const winMat = track(new THREE.MeshPhysicalMaterial({ color: 0x0c1a24, metalness: .2, roughness: .05, envMapIntensity: 1.6, transparent: true, opacity: .16, depthWrite: false, side: THREE.DoubleSide }));
  const trimMat = track(new THREE.MeshStandardMaterial({ color: 0x10151c, metalness: .6, roughness: .35, transparent: true, opacity: .45, depthWrite: false }));
  const mechMat = track(new THREE.MeshStandardMaterial({ color: 0x0c1016, metalness: .4, roughness: .6, transparent: true, opacity: .35, depthWrite: false }));
  const tireMat = track(new THREE.MeshStandardMaterial({ color: 0x0b0d11, roughness: .88, metalness: 0, envMapIntensity: .2 }));
  const rimMat = track(new THREE.MeshStandardMaterial({ color: 0xa7b2bf, roughness: .26, metalness: .95, envMapIntensity: 1.2 }));
  const rimDark = track(new THREE.MeshStandardMaterial({ color: 0x2a3038, roughness: .4, metalness: .9 }));
  const discMat = track(new THREE.MeshStandardMaterial({ color: 0x5a616b, roughness: .45, metalness: .85 }));
  const calMat = track(new THREE.MeshStandardMaterial({ color: 0xffb020, emissive: 0xff8a00, emissiveIntensity: .25, roughness: .4 }));
  const headMat = track(new THREE.MeshBasicMaterial({ color: 0xdff7ff }));
  const tailMat = track(new THREE.MeshBasicMaterial({ color: 0xff2a3a }));
  const edgeMat = track(new THREE.LineBasicMaterial({ color: 0xdff3ff, transparent: true, opacity: .42, depthWrite: false }));
  const edgeCyan = track(new THREE.LineBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: .0, depthWrite: false, blending: THREE.AdditiveBlending }));
  // fresnel rim layer (edge light, scan band)
  const glassMat = track(new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.FrontSide, blending: THREE.AdditiveBlending,
    uniforms: { col: { value: new THREE.Color(0xbff4ff) }, scol: { value: new THREE.Color(0x00e5ff) }, rim: { value: .55 }, scan: { value: 0 }, fade: { value: 1 } },
    vertexShader: 'varying vec3 vN; varying vec3 vV; varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; vN = normalize(mat3(modelMatrix)*normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix*viewMatrix*w; }',
    fragmentShader: 'uniform vec3 col; uniform vec3 scol; uniform float rim; uniform float scan; uniform float fade; varying vec3 vN; varying vec3 vV; varying vec3 vW; void main(){ float f = pow(1.-abs(dot(normalize(vN),normalize(vV))), 3.); float s = exp(-pow((vW.x-scan)/.05,2.)); gl_FragColor = vec4(mix(col, scol, s) * (rim*f + .12*s) * fade, 1.); }'
  }));
  const paints = [], glassLayers = [], edgeLines = [], wheels = [];
  // load the model
  const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
  const MODEL_URL = (document.querySelector('script[src*="inspector.bundle"]') || { src: location.href }).src.replace(/js\/inspector\.bundle\.js.*$/, 'models/ev-car.glb');
  loader.load(MODEL_URL, gltf => {
    const car = gltf.scene; car.updateMatrixWorld(true);
    const wp = n => { const v = new THREE.Vector3(); car.getObjectByName(n).getWorldPosition(v); return v; };
    const fl = wp('WheelFrontL'), fr = wp('WheelFrontR'), rl = wp('WheelRearL');
    const fwd = rl.clone().sub(fl); fwd.y = 0; const wb = fwd.length(); fwd.normalize();
    const holder = new THREE.Group(); holder.add(car);
    // rotate so that front→rear points to +x, then scale the wheelbase to 2.84
    car.rotation.y = Math.atan2(fwd.z, fwd.x); const k = 2.84 / wb; car.scale.setScalar(k);
    car.updateMatrixWorld(true);
    const w0 = new THREE.Box3().setFromObject(car.getObjectByName('WheelFrontL'));
    const c = new THREE.Vector3(); const fl2 = new THREE.Vector3(), rr2 = new THREE.Vector3();
    car.getObjectByName('WheelFrontL').getWorldPosition(fl2); car.getObjectByName('WheelRearR').getWorldPosition(rr2); c.addVectors(fl2, rr2).multiplyScalar(.5);
    car.position.set(-c.x, -w0.min.y, -c.z);
    // keep the near side (camera at +z) consistent: front wheels must sit at −x
    car.updateMatrixWorld(true); car.getObjectByName('WheelFrontL').getWorldPosition(fl2);
    if (fl2.x > 0) { car.rotation.y += Math.PI; car.updateMatrixWorld(true); car.getObjectByName('WheelFrontL').getWorldPosition(fl2); car.getObjectByName('WheelRearR').getWorldPosition(rr2); c.addVectors(fl2, rr2).multiplyScalar(.5); car.position.x -= c.x; car.position.z -= c.z; }
    car.updateMatrixWorld(true);
    // restyle every mesh
    const wheelNodes = ['WheelFrontL', 'WheelFrontR', 'WheelRearL', 'WheelRearR'].map(n => car.getObjectByName(n));
    car.traverse(o => {
      if (!o.isMesh) return;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      const nm = mats.map(m => (m && m.name) || '').join(' ');
      const inWheel = wheelNodes.some(w => { let p = o; while (p) { if (p === w) return true; p = p.parent; } return false; });
      let mat;
      if (/Tire/.test(nm)) mat = tireMat;
      else if (/Rim1/.test(nm)) mat = rimMat; else if (/Rim2/.test(nm)) mat = rimDark;
      else if (/Disc/.test(nm)) mat = discMat; else if (/Brake$|^Brake /.test(nm) || /BrakePad/.test(o.name)) mat = calMat;
      else if (/Headlight/.test(nm)) mat = headMat;
      else if (/Brakelight|Signallight/.test(nm)) mat = tailMat;
      else if (/Glass/.test(nm)) mat = winMat;
      else if (/Paint/.test(nm)) mat = bodyMat;
      else if (/Mechanical/.test(nm)) mat = mechMat;
      else mat = trimMat;
      if (Array.isArray(o.material) && /Rim1/.test(nm) && /Rim2/.test(nm)) o.material = mats.map(m => /Rim1/.test(m.name) ? rimMat : rimDark);
      else if (Array.isArray(o.material) && /Tire/.test(nm)) o.material = mats.map(() => tireMat);
      else o.material = Array.isArray(o.material) ? mats.map(() => mat) : mat;
      if (mat === bodyMat) {
        paints.push(o); o.renderOrder = 3;
        const g = new THREE.Mesh(o.geometry, glassMat); g.renderOrder = 4; o.add(g); glassLayers.push(g);
        const eg = track(new THREE.EdgesGeometry(o.geometry, 28));
        const e1 = new THREE.LineSegments(eg, edgeMat), e2 = new THREE.LineSegments(eg, edgeCyan); o.add(e1, e2); edgeLines.push(e1, e2);
      } else if (mat === winMat && !inWheel) {
        const eg = track(new THREE.EdgesGeometry(o.geometry, 30)); const e1 = new THREE.LineSegments(eg, edgeMat); o.add(e1); edgeLines.push(e1);
      }
      if (mat === headMat) { const bb = new THREE.Box3().setFromObject(o), cc = bb.getCenter(new THREE.Vector3()); [[1], [-1]].forEach(([sd]) => glow(0xd8f6ff, .42, new THREE.Vector3(cc.x, cc.y, sd * Math.abs(bb.max.z) * .82)).material.opacity = .85); }
      if (mat === tailMat) { const bb = new THREE.Box3().setFromObject(o), cc = bb.getCenter(new THREE.Vector3()); glow(0xff2a3a, .38, new THREE.Vector3(bb.max.x, cc.y, .55)).material.opacity = .55; glow(0xff2a3a, .38, new THREE.Vector3(bb.max.x, cc.y, -.55)).material.opacity = .55; }
    });
    // wheels spin around their own axle (world z, expressed in each node's local frame)
    wheelNodes.forEach(n => { const q = new THREE.Quaternion(); n.getWorldQuaternion(q); const axis = new THREE.Vector3(0, 0, 1).applyQuaternion(q.invert()).normalize(); wheels.push({ n, axis }); });
    // blue motor glow on the rear hubs, like the render
    wheelNodes.slice(2).forEach(n => { const p = new THREE.Vector3(); n.getWorldPosition(p); const sd = Math.sign(p.z); const r = new THREE.Mesh(track(new THREE.TorusGeometry(.17, .012, 8, 64)), track(new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: .95, blending: THREE.AdditiveBlending, depthWrite: false }))); r.position.set(p.x, p.y, p.z + sd * .03); scene.add(r); glow(0x38bdf8, .5, new THREE.Vector3(p.x, p.y, p.z + sd * .05), scene).scale.set(.5, .5, 1); });
    body.add(holder); applyBodyMode(); modelReady = true;
  }, undefined, err => console.warn('EV model failed to load', err));
  let modelReady = false;
  function applyBodyMode() {
    paints.forEach(o => { o.material = xray ? bodyMat : solidMat; o.renderOrder = xray ? 3 : 0; });
    glassLayers.forEach(g => g.visible = xray);
  }

  /* ---------- floor: soft reflective disc + faded grid ---------- */
  const fc = document.createElement('canvas'); fc.width = fc.height = 256; const fx = fc.getContext('2d');
  const fg0 = fx.createRadialGradient(128, 128, 0, 128, 128, 128); fg0.addColorStop(0, 'rgba(255,255,255,1)'); fg0.addColorStop(.6, 'rgba(255,255,255,.5)'); fg0.addColorStop(1, 'rgba(255,255,255,0)'); fx.fillStyle = fg0; fx.fillRect(0, 0, 256, 256);
  const floor = new THREE.Mesh(track(new THREE.CircleGeometry(5.5, 64)), track(new THREE.MeshStandardMaterial({ color: 0x0a0e14, metalness: .2, roughness: .9, transparent: true, opacity: .9, alphaMap: track(new THREE.CanvasTexture(fc)), depthWrite: false, envMapIntensity: .05 })));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -.002; scene.add(floor);
  const gp = [], gc = [], ground = new THREE.Color(PAL.line2), bgc = new THREE.Color(PAL.bg);
  for (let i = -20; i <= 20; i++) { const a = i * .3; for (let k = 0; k < 40; k++) { const b0 = -6 + k * .3, b1 = b0 + .3; gp.push(a, 0, b0, a, 0, b1, b0, 0, a, b1, 0, a); } }
  for (let i = 0; i < gp.length; i += 3) { const d = Math.hypot(gp[i], gp[i + 2]); const f = Math.pow(Math.max(0, 1 - d / 5.4), 1.4) * (Math.abs(gp[i] % 1.5) < .01 || Math.abs(gp[i + 2] % 1.5) < .01 ? .8 : .4); const c = bgc.clone().lerp(ground, f); gc.push(c.r, c.g, c.b); }
  const gGeo = track(new THREE.BufferGeometry()); gGeo.setAttribute('position', new THREE.Float32BufferAttribute(gp, 3)); gGeo.setAttribute('color', new THREE.Float32BufferAttribute(gc, 3));
  scene.add(new THREE.LineSegments(gGeo, track(new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .7, depthWrite: false }))));
  const shc = document.createElement('canvas'); shc.width = shc.height = 128; const sx = shc.getContext('2d');
  const sg = sx.createRadialGradient(64, 64, 0, 64, 64, 64); sg.addColorStop(0, 'rgba(0,0,0,.85)'); sg.addColorStop(1, 'rgba(0,0,0,0)'); sx.fillStyle = sg; sx.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(track(new THREE.PlaneGeometry(5.6, 2.5)), track(new THREE.MeshBasicMaterial({ map: track(new THREE.CanvasTexture(shc)), transparent: true, depthWrite: false })));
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

  // ---- HV BATTERY: grey assembly housing + 8 × 4 glowing orange cell blocks + copper busbars
  const bat = comp('bat', V3(-.05, .27, 0), V3(0, .02, .25), V3(-.35, .08, .66));
  { const trayMat = reg(bat, std(0x2a3340, 0x000000, .55, { metalness: .7, roughness: .35 })); const tr = boxWithEdges(bat.g, [1.98, .14, 1.32], [.02, -.01, 0], trayMat, 0xc9d6e3, .6); reg(bat, tr.edges.material, true);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) { const r = part(bat, [.205, .1, .27], [-.8 + i * .235, .03, -.45 + j * .3], 0xd9661c, 0xff6600, .97, 0xffb27a, .7); r.mesh.material.roughness = .6; r.mesh.material.metalness = 0; r.mesh.material.envMapIntensity = .15; r.mesh.material.emissiveIntensity = .3; }
    [-.3, 0, .3].forEach(z => part(bat, [1.78, .012, .035], [.02, .086, z], PAL.copper, PAL.copper, .98, 0xffd2a8, .5));
    part(bat, [.08, .09, .36], [1.03, .03, 0], 0x3a2008, 0xff6600, .98, PAL.copper, 1);
    hitBox(bat, [2.0, .2, 1.36], [.02, 0, 0]); }
  // ---- BMS: green controller board on top of the pack, chips + glowing micro-traces
  const bms = comp('bms', V3(-.62, .46, .3), V3(-.45, .45, 1.35), V3(0, .04, 0));
  { const pcb = part(bms, [.5, .022, .36], [0, 0, 0], 0x0f5a36, 0x1fa36b, .98, 0x3ee08f, .9); pcb.mesh.material.emissiveIntensity = .5;
    [[-.02, 0, .12], [-.17, -.1, .06], [-.17, .1, .06], [.15, -.11, .07], [.15, .1, .05], [.06, .12, .04]].forEach(([x, z, w]) => part(bms, [w, .022, w], [x, .022, z], 0x0b0f14, 0x22d3ee, .98, 0x8a96a4, .7));
    part(bms, [.04, .045, .26], [.24, .02, 0], 0x11161d, PAL.cyan, .98, PAL.muted, .8);
    const tr = [];
    const T = (pts) => { for (let k = 0; k < pts.length - 1; k++) tr.push(V3(pts[k][0], .013, pts[k][1]), V3(pts[k + 1][0], .013, pts[k + 1][1])); };
    T([[-.08, 0], [-.12, 0], [-.12, -.1], [-.14, -.1]]); T([[-.08, .03], [-.13, .03], [-.13, .1], [-.14, .1]]); T([[.04, 0], [.09, 0], [.09, -.11], [.115, -.11]]);
    T([[.04, .04], [.12, .04], [.12, .1], [.125, .1]]); T([[.19, -.11], [.22, -.11], [.22, -.06]]); T([[-.02, .06], [-.02, .1], [.04, .12]]); T([[-.2, -.14], [.2, -.14]]); T([[-.2, .155], [.2, .155]]);
    const half = tr.length / 2 | 0;
    bms.g.add(new THREE.LineSegments(track(new THREE.BufferGeometry().setFromPoints(tr.slice(0, half - half % 2))), reg(bms, lineMat(0x22d3ee, .95), true)));
    bms.g.add(new THREE.LineSegments(track(new THREE.BufferGeometry().setFromPoints(tr.slice(half - half % 2))), reg(bms, lineMat(0xff8a3d, .95), true)));
    glow(0x3ee08f, .5, V3(0, .03, 0), bms.g).material.opacity = .45;
    hitBox(bms, [.54, .14, .4], [0, .03, 0]); }
  // ---- VCU: violet / cyan module at the centre console
  const vcu = comp('vcu', V3(-.22, .76, 0), V3(-.25, .75, 1.45), V3(0, .07, 0));
  { const m = part(vcu, [.36, .1, .26], [0, 0, 0], 0x2a1f4d, PAL.violet, .9, 0x00e5ff, 1); m.mesh.material.emissiveIntensity = .7; m.mesh.material.metalness = .5;
    part(vcu, [.2, .012, .14], [0, .056, 0], 0x0b0f14, 0x00e5ff, .98, 0x00e5ff, .8);
    for (let k = 0; k < 7; k++) part(vcu, [.012, .03, .012], [.19, 0, -.09 + k * .03], 0xcccccc, PAL.violet, .95, 0x00e5ff, .5);
    glow(0xa78bfa, .6, V3(0, 0, 0), vcu.g).scale.set(.6, .35, 1);
    hitBox(vcu, [.42, .18, .32], [0, 0, 0]); }
  // ---- CAN junction (gateway splice)
  const can = comp('can', V3(-.55, .58, .34), V3(.1, .95, 1.2), V3(0, .04, 0));
  { part(can, [.1, .05, .1], [0, 0, 0], 0x0b2a33, 0x00e5ff, .95, 0x00e5ff, 1); hitBox(can, [.2, .14, .2], [0, 0, 0]); }
  // ---- INVERTER / PIM: orange-copper block with HV connectors
  const pim = comp('pim', V3(1.02, .62, 0), V3(.55, .65, 1.45), V3(0, .15, 0));
  { const h = part(pim, [.5, .2, .52], [0, 0, 0], 0xc8692a, 0xff6600, .97, 0xffc08a, .95); h.mesh.material.metalness = .75; h.mesh.material.roughness = .32; h.mesh.material.emissiveIntensity = .28;
    part(pim, [.46, .02, .48], [0, .11, 0], 0xe08a4a, 0xff6600, .98, 0xffd2a8, .6);
    [-.14, 0, .14].forEach(z => { const geo = track(new THREE.CylinderGeometry(.035, .035, .07, 20)); geo.rotateZ(Math.PI / 2); const mt = reg(pim, std(0x2a313b, 0xff6600, .98, { metalness: .8 })); const m = new THREE.Mesh(geo, mt); m.position.set(.28, -.02, z); pim.g.add(m); });
    [-.12, .12].forEach(z => { const geo = track(new THREE.CylinderGeometry(.03, .03, .06, 20)); geo.rotateZ(Math.PI / 2); const m = new THREE.Mesh(geo, reg(pim, std(0x2a313b, 0xff6600, .98, { metalness: .8 }))); m.position.set(-.28, -.03, z); pim.g.add(m); });
    hitBox(pim, [.6, .3, .58], [0, .03, 0]); }
  // ---- IPMSM on the rear axle: housing, copper windings, V-magnet rotor, blue field glow
  const mot = comp('mot', V3(1.42, .34, 0), V3(1.15, .3, 1.3), V3(0, .24, 0));
  let rotor; const fieldArcs = [];
  { const shell = track(new THREE.CylinderGeometry(.21, .21, .4, 48, 1, true, Math.PI * .35, Math.PI * 1.45)); shell.rotateX(Math.PI / 2);   // cut-away
    const sm = reg(mot, std(0x5f6874, 0x000000, .45, { side: THREE.DoubleSide, metalness: .85, roughness: .3 })); mot.g.add(new THREE.Mesh(shell, sm));
    const se = new THREE.LineSegments(track(new THREE.EdgesGeometry(shell, 30)), reg(mot, lineMat(0xc9d6e3, .8), true)); mot.g.add(se);
    for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; const geo = track(new THREE.BoxGeometry(.05, .035, .32)); const m = new THREE.Mesh(geo, reg(mot, std(0xc8692a, PAL.copper, .98, { metalness: .85, roughness: .3, emissiveIntensity: .35 }))); m.position.set(.16 * Math.cos(a), .16 * Math.sin(a), 0); m.rotation.z = a; mot.g.add(m); }
    rotor = new THREE.Group(); mot.g.add(rotor);
    const rg = track(new THREE.CylinderGeometry(.1, .1, .36, 32)); rg.rotateX(Math.PI / 2);
    rotor.add(new THREE.Mesh(rg, reg(mot, std(0x1b222c, 0x000000, .95, { metalness: .8 }))));
    for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; [-.32, .32].forEach(d => { const m = new THREE.Mesh(track(new THREE.BoxGeometry(.012, .045, .34)), reg(mot, std(0x0b2a3a, PAL.sky, .95))); m.position.set(.075 * Math.cos(a + d * .3), .075 * Math.sin(a + d * .3), 0); m.rotation.z = a + d; rotor.add(m); }); }
    const fg = track(new THREE.TorusGeometry(.225, .01, 8, 64, Math.PI * .8));
    const fm = track(new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: .95, blending: THREE.AdditiveBlending, depthWrite: false }));
    [.2, -.2].forEach(z => { const f = new THREE.Mesh(fg, fm); f.position.z = z; mot.g.add(f); fieldArcs.push(f); });
    const ringG = track(new THREE.TorusGeometry(.225, .006, 6, 64));
    [.2, -.2].forEach(z => { const r = new THREE.Mesh(ringG, reg(mot, std(0x38bdf8, 0x38bdf8, .7))); r.material.emissiveIntensity = 1.2; r.position.z = z; mot.g.add(r); });
    glow(0x38bdf8, .8, V3(0, 0, .22), mot.g).scale.set(.8, .8, 1); glow(0x38bdf8, .8, V3(0, 0, -.22), mot.g).scale.set(.8, .8, 1);
    mot.g.add(new THREE.Line(track(new THREE.BufferGeometry().setFromPoints([V3(0, 0, -.86), V3(0, 0, .86)])), reg(mot, lineMat(PAL.muted, .8), true)));
    part(mot, [.12, .06, .14], [0, .24, 0], 0x22140a, PAL.orange, .98, PAL.copper, 1);   // terminal box
    hitBox(mot, [.48, .52, .48], [0, .03, 0]); }
  // refresh base values captured at registration (some were tuned after part())
  Object.values(comps).forEach(c => c.mats.concat(c.edgeMats).forEach(o => { o.op = o.m.opacity; o.ei = o.m.emissiveIntensity || 0; o.col = o.m.color.clone(); }));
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
    const color = { hv: 0xff6600, ph: PAL.copper, can: 0x00e5ff, sense: PAL.cyan, chg: PAL.cyan }[kind];
    const fat = kind !== 'sense';
    const mat = fat ? fatMat(color, kind === 'can' ? 1.8 : 2.6, kind === 'can' ? .9 : .8) : lineMat(color, .35);
    if (kind === 'can') { mat.dashed = true; mat.dashSize = .05; mat.gapSize = .035; mat.dashScale = 1; }
    const geo = fat ? track(new LineGeometry()) : track(new THREE.BufferGeometry());
    const obj = fat ? new Line2(geo, mat) : new THREE.Line(geo, mat);
    scene.add(obj);
    const L = { kind, from, to, lift: opt.lift || .12, obj, geo, mat, fat, op: mat.opacity, comps: opt.comps || [], curve: null, n: opt.n || 0, f: 1 };
    if (L.n) {
      const pg = track(new THREE.BufferGeometry()); pg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(L.n * 3), 3));
      L.pmat = track(new THREE.PointsMaterial({ color: kind === 'can' ? 0x00e5ff : kind === 'ph' ? PAL.copper : kind === 'chg' ? PAL.cyan : 0xff6600, size: opt.size || .075, map: dotTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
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
  [-.1, .1].forEach(z => link('hv', W(bat, V3(1.08, .05, z)), W(pim, V3(-.25, -.04, z)), { lift: .06, n: 7, comps: ['bat', 'pim'] }));
  // three phases: PIM → motor terminal box
  [-.06, 0, .06].forEach(z => link('ph', W(pim, V3(.3, -.04, z * 2)), W(mot, V3(0, .27, z)), { lift: .02, n: 5, size: .06, comps: ['pim', 'mot'] }));
  // charge path: inlet → battery connector
  link('chg', S(inlet, V3(0, -.05, 0)), W(bat, V3(1.08, .06, -.14)), { lift: .05, n: 8, comps: ['bat'] });
  // CAN: VCU ↔ junction ↔ BMS / PIM
  link('can', W(vcu, V3(-.18, 0, .1)), W(can, V3(.05, 0, 0)), { lift: .05, comps: ['vcu', 'can'] });
  link('can', W(can, V3(0, 0, -.05)), W(bms, V3(.22, .02, 0)), { lift: .05, comps: ['can', 'bms'] });
  link('can', W(vcu, V3(.18, 0, .05)), W(pim, V3(-.24, .06, .2)), { lift: .12, comps: ['can', 'pim'] });
  link('can', W(vcu, V3(.18, 0, -.08)), W(mot, V3(.05, .24, -.12)), { lift: .18, comps: ['can', 'mot'] });
  const canLinks = links.filter(l => l.kind === 'can');
  // BMS sensing harness → each module
  for (let i = 0; i < 8; i++) for (let j = 0; j < 2; j++) link('sense', W(bms, V3(-.18 + i * .02, -.01, (j ? .1 : -.1))), W(bat, V3(-.8 + i * .235, .09, j ? .31 : -.31)), { lift: .04, comps: ['bms', 'bat'] });
  links.forEach(route);
  // CAN frames: bursts of 5 dots travelling along a randomly chosen CAN link
  const NF = 4, FR = 5;
  const canPG = track(new THREE.BufferGeometry()); canPG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NF * FR * 3), 3));
  const canPM = track(new THREE.PointsMaterial({ color: 0x00e5ff, size: .065, map: dotTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  scene.add(new THREE.Points(canPG, canPM));
  const frames = Array.from({ length: NF }, (_, i) => ({ l: canLinks[i % canLinks.length], t: i / NF, dir: i % 2 ? -1 : 1 }));

  /* ======================================================================
     STATE: tools, presets, exploded, modes, focus, hover
     ====================================================================== */
  let explodeT = 0, explodeK = 0, xray = true, wire = false, focus = null, flows = null, hovered = null, locked = null, mode = 'DRIVE';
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
  let inset = { t: 0, b: 0 };
  let distK = 1; let vw = 1, vh = 1; const GZ = { x: 12, y: 34, s: 84 };
  function resize() {
    vw = Math.max(10, viewEl.clientWidth); vh = Math.max(10, viewEl.clientHeight);
    renderer.setSize(vw, vh, false); camera.aspect = vw / vh; camera.updateProjectionMatrix();
    if (vw < 620) { GZ.s = 64; GZ.x = vw - GZ.s - 6; GZ.y = 26; } else { GZ.s = 84; GZ.x = 12; GZ.y = vh - 52 - GZ.s; }   // top-left under the toolbar; bottom-right on phones
    const k = Math.max(1, 1.55 / camera.aspect); if (Math.abs(k - distK) > .01) { const d = camera.position.clone().sub(controls.target).multiplyScalar(k / distK); camera.position.copy(controls.target).add(d); distK = k; }
    fatMats.forEach(m => m.resolution.set(vw, vh));
  }
  const ro = new ResizeObserver(resize); ro.observe(viewEl); resize();

  /* ---------- per-frame update ---------- */
  const tmp = new THREE.Vector3(), white = new THREE.Color(0xffffff), tmpQ = new THREE.Quaternion();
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
    body.position.y = 0; glassMat.uniforms.fade.value = 1 - ek * .5;
    bodyMat.opacity = (wire ? .1 : PAINT_OP) * (1 - ek * .7);
    solidMat.transparent = ek > .02; solidMat.opacity = 1 - ek * .75; solidMat.depthWrite = ek < .05;
    edgeMat.opacity = (wire ? .75 : .42) * (1 - ek * .35); edgeCyan.opacity = wire ? .85 * (1 - ek * .5) : 0;
    if (prevK !== explodeK) links.forEach(route);
    // scan sweep on contours
    const scan = L0 - .3 + ((time * .5) % 1.6) / 1.6 * (L1 - L0 + .6);
    glassMat.uniforms.scan.value = scan;
    // motion: wheels, rotor, field, battery pulse
    const wW = state.rpm / 60 * 2 * Math.PI / 9.5 * .25;   // slowed for readability
    wheels.forEach(w => w.n.quaternion.multiply(tmpQ.setFromAxisAngle(w.axis, wW * dt)));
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
      if (L.kind === 'can' && !reduceMotion) L.mat.dashOffset -= dt * .25;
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
    update, project, projectAxis, comps, LAYOUT, layer: canvas,
    layout(top, bottom) { inset = { t: top, b: bottom }; },
    rect() { const ah = Math.max(50, vh - inset.t - inset.b), s2 = Math.min(vw / FRAME.w, ah / FRAME.h); return { s: s2, x: (vw - FRAME.w * s2) / 2, y: inset.t + (ah - FRAME.h * s2) / 2, vw, vh }; },
    setFocus(ids, fl) { focus = ids; flows = fl; },
    setHoverId(id) { setHover(id); },
    setLocked(id) { locked = id; },
    setExploded(b) { explodeT = b ? 1 : 0; },
    setXray(b) { xray = b; applyBodyMode(); },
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
