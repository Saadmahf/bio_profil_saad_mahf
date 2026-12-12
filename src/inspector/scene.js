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
  const HOME = { pos: V3(-4.25, 1.75, 3.95), target: V3(0.15, 0.5, 0) };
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
     BODY — fastback sedan lofted from superellipse sections (front = −x)
     Glossy tinted paint (physical material + env reflections), wheel
     arches cut in the shader, lighter glass above the belt line.
     ====================================================================== */
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = track(pmrem.fromScene(new RoomEnvironment(), .04).texture); pmrem.dispose();
  scene.environment = envTex;
  const L0 = -2.28, L1 = 2.28;
  const spline = pts => { const c = new THREE.SplineCurve(pts.map(p => new THREE.Vector2(p[0], p[1]))); const s = c.getPoints(400); return u => { let i = 1; while (i < s.length - 1 && s[i].x < u) i++; const a = s[i - 1], b = s[i]; const k = (u - a.x) / ((b.x - a.x) || 1); return a.y + (b.y - a.y) * Math.max(0, Math.min(1, k)); }; };
  const TOP = spline([[0, .5], [.03, .62], [.1, .74], [.22, .82], [.32, .88], [.45, 1.3], [.55, 1.35], [.66, 1.32], [.8, 1.15], [.92, .99], [.97, .93], [1, .78]]);
  const BOT = spline([[0, .3], [.03, .2], [.09, .17], [.5, .16], [.91, .18], [.97, .23], [1, .34]]);
  const HW = spline([[0, .62], [.03, .82], [.1, .92], [.5, .95], [.88, .94], [.96, .86], [1, .72]]);
  const NX = 96, NR = 72;
  function ring(u) {
    const top = TOP(u), bot = BOT(u), w = HW(u), yc = (top + bot) / 2, hh = (top - bot) / 2, belt = Math.min(.95, top - .03), out = [];
    for (let j = 0; j < NR; j++) {
      const th = j / NR * Math.PI * 2, c = Math.cos(th), s = Math.sin(th), n = s < 0 ? 5 : 3.4;
      const y = yc + hh * Math.sign(s) * Math.pow(Math.abs(s), 2 / n);
      let z = w * Math.sign(c) * Math.pow(Math.abs(c), 2 / n);
      if (y > belt) z *= 1 - .34 * Math.pow((y - belt) / Math.max(.01, top - belt), 1.2);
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
  const WHEEL_X = [-1.42, 1.42], WHEEL_Y = .34, ARCH_R = .43;
  // shader patch shared by paint + solid: arch cut-outs, tinted glass above the belt
  const patch = (mat, glassy) => {
    mat.onBeforeCompile = sh => {
      sh.uniforms.uBodyY = { value: 0 }; mat.userData.sh = sh;
      sh.vertexShader = 'varying vec3 vWP;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = 'varying vec3 vWP;\nuniform float uBodyY;\n' + sh.fragmentShader
        .replace('void main() {', `void main() {
  vec3 lp = vWP - vec3(0.0, uBodyY, 0.0);
  for (int i = 0; i < 2; i++) { float wx = i == 0 ? ${WHEEL_X[0].toFixed(2)} : ${WHEEL_X[1].toFixed(2)}; if (length(vec2(lp.x - wx, lp.y - ${WHEEL_Y.toFixed(2)})) < ${ARCH_R.toFixed(2)} && abs(lp.z) > 0.5 && lp.y < 0.78) discard; }`)
        .replace('#include <color_fragment>', glassy ? `#include <color_fragment>
  float win = step(0.93, lp.y) * step(-0.95, lp.x) * step(lp.x, 1.95);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.03, 0.06, 0.09), win);
  diffuseColor.a *= mix(1.0, 0.55, win);` : '#include <color_fragment>');
    };
    return mat;
  };
  const PAINT_OP = .3;
  const bodyMat = track(patch(new THREE.MeshPhysicalMaterial({ color: 0x1b2532, metalness: .6, roughness: .14, clearcoat: 1, clearcoatRoughness: .05, envMapIntensity: 1.2, transparent: true, opacity: PAINT_OP, depthWrite: false, side: THREE.FrontSide }), true));
  const paint = new THREE.Mesh(shellGeo, bodyMat); paint.renderOrder = 3; body.add(paint);
  // fresnel rim layer (edge light, scan band)
  const glassMat = track(new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.FrontSide, blending: THREE.AdditiveBlending,
    uniforms: { col: { value: new THREE.Color(0xbff4ff) }, scol: { value: new THREE.Color(0x00e5ff) }, base: { value: 0 }, rim: { value: .5 }, scan: { value: 0 }, fade: { value: 1 }, uBodyY: { value: 0 } },
    vertexShader: 'varying vec3 vN; varying vec3 vV; varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; vN = normalize(mat3(modelMatrix)*normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix*viewMatrix*w; }',
    fragmentShader: `uniform vec3 col; uniform vec3 scol; uniform float base; uniform float rim; uniform float scan; uniform float fade; uniform float uBodyY; varying vec3 vN; varying vec3 vV; varying vec3 vW;
      void main(){ vec3 lp = vW - vec3(0., uBodyY, 0.);
        for (int i = 0; i < 2; i++) { float wx = i == 0 ? ${WHEEL_X[0].toFixed(2)} : ${WHEEL_X[1].toFixed(2)}; if (length(vec2(lp.x - wx, lp.y - ${WHEEL_Y.toFixed(2)})) < ${ARCH_R.toFixed(2)} && abs(lp.z) > 0.5 && lp.y < 0.78) discard; }
        float f = pow(1.-abs(dot(normalize(vN),normalize(vV))), 3.2); float s = exp(-pow((vW.x-scan)/.05,2.));
        gl_FragColor = vec4(mix(col, scol, s) * (base + rim*f + .1*s) * fade, 1.); }`
  }));
  const glass = new THREE.Mesh(shellGeo, glassMat); glass.renderOrder = 4; body.add(glass);
  // Shaded CAD body (shown when X-RAY is off)
  const solidMat = track(patch(new THREE.MeshPhysicalMaterial({ color: 0x131a23, metalness: .8, roughness: .22, clearcoat: 1, clearcoatRoughness: .05, envMapIntensity: 1.4, transparent: true, opacity: .97, side: THREE.DoubleSide }), true));
  const solid = new THREE.Mesh(shellGeo, solidMat); solid.visible = false; body.add(solid);
  // Contours (WIREFRAME mode) with vertex colours for the scan sweep
  const lp = [], lx = [];
  const seg = (a, b) => { lp.push(...a, ...b); lx.push(a[0], b[0]); };
  for (let i = 4; i < NX; i += 6) for (let j = 0; j < NR; j++) seg(G[i][j], G[i][(j + 1) % NR]);
  for (let j = 0; j < NR; j += 4) for (let i = 0; i < NX; i++) seg(G[i][j], G[i + 1][j]);
  const contGeo = track(new THREE.BufferGeometry()); contGeo.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3));
  const contCol = new Float32Array(lp.length); contGeo.setAttribute('color', new THREE.BufferAttribute(contCol, 3));
  const contMat = track(new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .4, depthWrite: false }));
  const contours = new THREE.LineSegments(contGeo, contMat); body.add(contours);
  // Design lines: windows, belt / character line, door cuts, arch trims
  const trim = lineMat(0xeaf8ff, .72), trimSoft = lineMat(0x00e5ff, .45), trimFaint = lineMat(0xeaf8ff, .22);
  const sidePt = (u, y, side) => { const r = ring(u); let best = r[0], bd = 9; r.forEach(p => { if (Math.sign(p[2]) === side && Math.abs(p[1] - y) < bd) { bd = Math.abs(p[1] - y); best = p; } }); return V3(best[0], best[1], best[2] * 1.002); };
  [1, -1].forEach(side => {
    const win = [], belt = [], ch = [];
    for (let u = .3; u <= .93; u += .01) win.push(sidePt(u, Math.min(TOP(u) - .04, Math.max(.97, TOP(u) - .04)), side));
    for (let u = .93; u >= .3; u -= .01) win.push(sidePt(u, .96, side));
    body.add(new THREE.Line(track(new THREE.BufferGeometry().setFromPoints(win)), trim));
    for (let u = .03; u <= .98; u += .01) belt.push(sidePt(u, Math.min(TOP(u) - .02, .92), side));
    body.add(new THREE.Line(track(new THREE.BufferGeometry().setFromPoints(belt)), trimSoft));
    for (let u = .14; u <= .88; u += .01) ch.push(sidePt(u, .62, side));
    body.add(new THREE.Line(track(new THREE.BufferGeometry().setFromPoints(ch)), trimSoft));
    [.42, .62, .79].forEach(u => { const d = []; for (let y = .24; y <= .95; y += .03) d.push(sidePt(u, y, side)); body.add(new THREE.Line(track(new THREE.BufferGeometry().setFromPoints(d)), trimFaint)); });
    const sill = []; for (let u = .16; u <= .84; u += .01) sill.push(sidePt(u, .25, side)); body.add(new THREE.Line(track(new THREE.BufferGeometry().setFromPoints(sill)), trimSoft));
    WHEEL_X.forEach(wx => { const a = []; for (let k = 0; k <= 40; k++) { const t = Math.PI * (k / 40); const x = wx + ARCH_R * Math.cos(t), y = WHEEL_Y + ARCH_R * Math.sin(t); const u = (x - L0) / (L1 - L0); a.push(V3(x, y, side * HW(u) * .985)); } body.add(new THREE.Line(track(new THREE.BufferGeometry().setFromPoints(a)), trim)); });
  });
  // roof / hood / boot centre line
  body.add(new THREE.Line(track(new THREE.BufferGeometry().setFromPoints(G.map(r => V3(r[NR / 4][0], r[NR / 4][1] + .002, 0)))), trim));
  // Wheel-well liners: dark half-tubes behind each arch cut-out
  const linerGeo = track(new THREE.CylinderGeometry(ARCH_R - .005, ARCH_R - .005, .36, 48, 1, true)); linerGeo.rotateX(-Math.PI / 2);
  const linerMat = track(new THREE.MeshStandardMaterial({ color: 0x07090c, roughness: .95, metalness: 0, side: THREE.DoubleSide, transparent: true, opacity: .97, envMapIntensity: .05 }));
  const capGeo = track(new THREE.CircleGeometry(ARCH_R - .005, 48));
  WHEEL_X.forEach(wx => [1, -1].forEach(side => { const m = new THREE.Mesh(linerGeo, linerMat); m.position.set(wx, WHEEL_Y, side * .7); body.add(m); const cap = new THREE.Mesh(capGeo, linerMat); cap.position.set(wx, WHEEL_Y, side * .52); body.add(cap); }));
  // Lights: LED headlights + light bar, full-width tail light
  const glow = (color, scale, p, parent) => { const sp = new THREE.Sprite(track(new THREE.SpriteMaterial({ map: dotTex, color, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false }))); sp.scale.set(scale, scale * .5, 1); sp.position.copy(p); (parent || body).add(sp); return sp; };
  const ledMat = track(new THREE.LineBasicMaterial({ color: 0xe6f7ff, transparent: true, opacity: 1 }));
  [1, -1].forEach(side => {
    const hl = []; for (let k = 0; k <= 12; k++) { const u = .012 + k * .0055; const p = sidePt(u, .6 - k * .003, side); p.z *= .98; hl.push(p); }
    body.add(new THREE.Line(track(new THREE.BufferGeometry().setFromPoints(hl)), ledMat));
    glow(0xd8f6ff, .36, hl[6]).material.opacity = .85;
  });
  const fb = []; for (let k = 0; k <= 30; k++) { const z = -.62 + k * .0413; fb.push(V3(L0 + .07 + Math.pow(Math.abs(z), 2) * .25, .44, z)); }
  body.add(new THREE.Line(track(new THREE.BufferGeometry().setFromPoints(fb)), ledMat));
  const tl = []; for (let k = 0; k <= 30; k++) { const z = -.78 + k * .052; tl.push(V3(L1 - .045 + Math.abs(z) * .04, .86, z)); }
  body.add(new THREE.Line(track(new THREE.BufferGeometry().setFromPoints(tl)), track(new THREE.LineBasicMaterial({ color: 0xff3344 }))));
  glow(0xff2a3a, .3, V3(L1, .86, .5)).material.opacity = .6; glow(0xff2a3a, .3, V3(L1, .86, -.5)).material.opacity = .6;

  /* ---------- chassis + wheels ---------- */
  const chassis = new THREE.Group(); scene.add(chassis);
  const chMat = lineMat(PAL.line2, .6);
  const rails = [];
  [-.62, .62].forEach(z => rails.push(V3(-1.95, .2, z), V3(1.95, .2, z)));
  chassis.add(new THREE.LineSegments(track(new THREE.BufferGeometry().setFromPoints(rails)), chMat));
  const wheels = [];
  const tireMat = track(new THREE.MeshStandardMaterial({ color: 0x08090c, roughness: .9, metalness: 0, envMapIntensity: .15 }));
  const rimMat = track(new THREE.MeshStandardMaterial({ color: 0x8a96a4, roughness: .3, metalness: .9, envMapIntensity: .8 }));
  const discMat = track(new THREE.MeshStandardMaterial({ color: 0x3a4048, roughness: .5, metalness: .8 }));
  const calMat = track(new THREE.MeshStandardMaterial({ color: 0xff6a1a, emissive: 0xff6a1a, emissiveIntensity: .25, roughness: .4 }));
  const ringMat = track(new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: .95, blending: THREE.AdditiveBlending, depthWrite: false }));
  const tireGeo = track(new THREE.TorusGeometry(.27, .082, 18, 64)), rimGeo = track(new THREE.CylinderGeometry(.205, .205, .025, 48)); rimGeo.rotateX(Math.PI / 2);
  const barrel = track(new THREE.CylinderGeometry(.205, .205, .2, 48, 1, true)); barrel.rotateX(Math.PI / 2);
  const discGeo = track(new THREE.CylinderGeometry(.16, .16, .02, 40)); discGeo.rotateX(Math.PI / 2);
  const spokeGeo = track(new THREE.BoxGeometry(.03, .16, .02)), hubGeo = track(new THREE.CylinderGeometry(.045, .045, .04, 24)); hubGeo.rotateX(Math.PI / 2);
  const glowRing = track(new THREE.TorusGeometry(.19, .012, 8, 64));
  [[-1.42, .86], [-1.42, -.86], [1.42, .86], [1.42, -.86]].forEach(([x, z]) => {
    const side = Math.sign(z), g = new THREE.Group(); g.position.set(x, WHEEL_Y, z); chassis.add(g);
    g.add(new THREE.Mesh(tireGeo, tireMat));
    const brk = new THREE.Mesh(discGeo, discMat); brk.position.z = -side * .03; g.add(brk);
    const cal = new THREE.Mesh(track(new THREE.BoxGeometry(.07, .1, .05)), calMat); cal.position.set(.11 * (x < 0 ? -1 : 1), .09, side * .01); g.add(cal);
    const spin = new THREE.Group(); g.add(spin);
    spin.add(new THREE.Mesh(barrel, discMat));
    for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2, sp = new THREE.Mesh(spokeGeo, rimMat); sp.position.set(.11 * Math.sin(a), .11 * Math.cos(a), side * .075); sp.rotation.z = -a; spin.add(sp); }
    const lip = new THREE.Mesh(track(new THREE.TorusGeometry(.2, .012, 8, 64)), rimMat); lip.position.z = side * .075; spin.add(lip);
    const hub = new THREE.Mesh(hubGeo, rimMat); hub.position.z = side * .08; spin.add(hub);
    if (x > 0) { const r = new THREE.Mesh(glowRing, ringMat); r.position.z = side * .02; g.add(r); glow(0x38bdf8, .55, V3(0, 0, side * .04), g).scale.set(.55, .55, 1); }
    wheels.push(spin);
  });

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
  const bat = comp('bat', V3(-.05, .27, 0), V3(0, .05, 0), V3(-.35, .08, .66));
  { const trayMat = reg(bat, std(0x2a3340, 0x000000, .55, { metalness: .7, roughness: .35 })); const tr = boxWithEdges(bat.g, [1.98, .14, 1.32], [.02, -.01, 0], trayMat, 0xc9d6e3, .6); reg(bat, tr.edges.material, true);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) { const r = part(bat, [.205, .1, .27], [-.8 + i * .235, .03, -.45 + j * .3], 0xd9661c, 0xff6600, .97, 0xffb27a, .7); r.mesh.material.roughness = .6; r.mesh.material.metalness = 0; r.mesh.material.envMapIntensity = .15; r.mesh.material.emissiveIntensity = .3; }
    [-.3, 0, .3].forEach(z => part(bat, [1.78, .012, .035], [.02, .086, z], PAL.copper, PAL.copper, .98, 0xffd2a8, .5));
    part(bat, [.08, .09, .36], [1.03, .03, 0], 0x3a2008, 0xff6600, .98, PAL.copper, 1);
    hitBox(bat, [2.0, .2, 1.36], [.02, 0, 0]); }
  // ---- BMS: green controller board on top of the pack, chips + glowing micro-traces
  const bms = comp('bms', V3(-.62, .46, .3), V3(-.25, .8, -.45), V3(0, .04, 0));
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
  const vcu = comp('vcu', V3(-.22, .76, 0), V3(-.35, .9, .35), V3(0, .07, 0));
  { const m = part(vcu, [.36, .1, .26], [0, 0, 0], 0x2a1f4d, PAL.violet, .9, 0x00e5ff, 1); m.mesh.material.emissiveIntensity = .7; m.mesh.material.metalness = .5;
    part(vcu, [.2, .012, .14], [0, .056, 0], 0x0b0f14, 0x00e5ff, .98, 0x00e5ff, .8);
    for (let k = 0; k < 7; k++) part(vcu, [.012, .03, .012], [.19, 0, -.09 + k * .03], 0xcccccc, PAL.violet, .95, 0x00e5ff, .5);
    glow(0xa78bfa, .6, V3(0, 0, 0), vcu.g).scale.set(.6, .35, 1);
    hitBox(vcu, [.42, .18, .32], [0, 0, 0]); }
  // ---- CAN junction (gateway splice)
  const can = comp('can', V3(-.55, .58, .34), V3(.05, 1.15, 0), V3(0, .04, 0));
  { part(can, [.1, .05, .1], [0, 0, 0], 0x0b2a33, 0x00e5ff, .95, 0x00e5ff, 1); hitBox(can, [.2, .14, .2], [0, 0, 0]); }
  // ---- INVERTER / PIM: orange-copper block with HV connectors
  const pim = comp('pim', V3(1.02, .62, 0), V3(.35, .95, 0), V3(0, .15, 0));
  { const h = part(pim, [.5, .2, .52], [0, 0, 0], 0xc8692a, 0xff6600, .97, 0xffc08a, .95); h.mesh.material.metalness = .75; h.mesh.material.roughness = .32; h.mesh.material.emissiveIntensity = .28;
    part(pim, [.46, .02, .48], [0, .11, 0], 0xe08a4a, 0xff6600, .98, 0xffd2a8, .6);
    [-.14, 0, .14].forEach(z => { const geo = track(new THREE.CylinderGeometry(.035, .035, .07, 20)); geo.rotateZ(Math.PI / 2); const mt = reg(pim, std(0x2a313b, 0xff6600, .98, { metalness: .8 })); const m = new THREE.Mesh(geo, mt); m.position.set(.28, -.02, z); pim.g.add(m); });
    [-.12, .12].forEach(z => { const geo = track(new THREE.CylinderGeometry(.03, .03, .06, 20)); geo.rotateZ(Math.PI / 2); const m = new THREE.Mesh(geo, reg(pim, std(0x2a313b, 0xff6600, .98, { metalness: .8 }))); m.position.set(-.28, -.03, z); pim.g.add(m); });
    hitBox(pim, [.6, .3, .58], [0, .03, 0]); }
  // ---- IPMSM on the rear axle: housing, copper windings, V-magnet rotor, blue field glow
  const mot = comp('mot', V3(1.42, .34, 0), V3(.85, .5, 0), V3(0, .24, 0));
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
    body.position.y = ek * 1.9; glassMat.uniforms.fade.value = 1 - ek * .55; contMat.opacity = (wire ? .4 : 0) * (1 - ek * .6);
    const by = body.position.y; glassMat.uniforms.uBodyY.value = by; [bodyMat, solidMat].forEach(m => { if (m.userData.sh) m.userData.sh.uniforms.uBodyY.value = by; }); bodyMat.opacity = PAINT_OP * (1 - ek * .5);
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
    update, project, projectAxis, comps,
    setFocus(ids, fl) { focus = ids; flows = fl; },
    setHoverId(id) { setHover(id); },
    setLocked(id) { locked = id; },
    setExploded(b) { explodeT = b ? 1 : 0; },
    setXray(b) { xray = b; glass.visible = b; paint.visible = b; solid.visible = !b; },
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
