/* 3D viewer for the KiCad board exports.
   <div class="board3d" data-board="module-tester"> ... poster <img> ... </div>
   Buttons with [data-hl="group"] inside the closest [data-board-scope] isolate one block of the board. */
import * as THREE from 'three-board';
import { GLTFLoader } from 'three-board/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three-board/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three-board/examples/jsm/environments/RoomEnvironment.js';
import { MeshoptDecoder } from 'three-board/examples/jsm/libs/meshopt_decoder.module.js';

const base = new URL('../models/', document.currentScript.src).href;
const ver = new URL(document.currentScript.src).search; // same version on every model file, so a browser never mixes old and new
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
async function unpack(b64) {
  const bin = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
  return new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}

async function start(host) {
  const name = host.dataset.board, scope = host.closest('[data-board-scope]') || host;
  if (!(window.BOARDS && BOARDS[name])) await script(base + name + '.js' + ver);
  const D = BOARDS[name];
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(innerWidth < 800 ? 3 : 2, Math.max(1.5, devicePixelRatio)));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
  const key = new THREE.DirectionalLight(0xffffff, 1.7); key.position.set(-120, 220, 120); scene.add(key);
  const cam = new THREE.PerspectiveCamera(28, 1, 5, 3000);
  const ctl = new OrbitControls(cam, renderer.domElement);
  Object.assign(ctl, { enableDamping: true, dampingFactor: .08, enablePan: false, enableZoom: false, autoRotate: !still, autoRotateSpeed: .55, minPolarAngle: .05, maxPolarAngle: Math.PI - .05 });
  renderer.domElement.style.touchAction = 'pan-y';

  const root = new THREE.Group(); root.position.set(-D.w / 2, 0, -D.h / 2); scene.add(root);
  /* parts from the KiCad export */
  const gltf = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(await unpack(D.glb), '');
  const parts = gltf.scene; parts.scale.setScalar(1000);
  if (D.up === 'z') parts.rotation.x = -Math.PI / 2;
  root.add(parts);
  const refs = new Map(), meshes = [];
  const holder = parts.children.length === 1 ? parts.children[0] : parts;
  holder.children.forEach(n => {
    const ref = n.name.split(' ')[0]; let isPcb = /PCB|board/i.test(n.name);
    n.traverse(m => { if (m.isMesh) { if (/PCB/i.test(m.name)) isPcb = true; } });
    if (isPcb) { n.visible = false; return; }
    if (!refs.has(ref)) refs.set(ref, []);
    n.traverse(m => { if (m.isMesh) { m.userData.ref = ref; m.userData.mat = m.material; refs.get(ref).push(m); meshes.push(m); } });
  });
  /* bare board: outline, isolation slots and drilled holes */
  const o = new THREE.Shape(), { w, h, r } = D;
  if (r) { o.moveTo(r, 0); o.lineTo(w - r, 0); o.absarc(w - r, r, r, -Math.PI / 2, 0); o.lineTo(w, h - r); o.absarc(w - r, h - r, r, 0, Math.PI / 2); o.lineTo(r, h); o.absarc(r, h - r, r, Math.PI / 2, Math.PI); o.lineTo(0, r); o.absarc(r, r, r, Math.PI, 1.5 * Math.PI); }
  else { o.moveTo(0, 0); o.lineTo(w, 0); o.lineTo(w, h); o.lineTo(0, h); }
  D.holes.forEach(([x, y, q]) => { const p = new THREE.Path(); p.absarc(x, y, q, 0, Math.PI * 2, true); o.holes.push(p); });
  D.slots.forEach(([a, b, c, d]) => { const p = new THREE.Path(), q = 1.5; if (c - a < d - b) { const m = (a + c) / 2; p.absarc(m, b + q, q, Math.PI, 0, false); p.absarc(m, d - q, q, 0, Math.PI, false); } else { const m = (b + d) / 2; p.absarc(a + q, m, q, Math.PI / 2, 1.5 * Math.PI, false); p.absarc(c - q, m, q, 1.5 * Math.PI, 2.5 * Math.PI, false); } p.closePath(); o.holes.push(p); });
  const sub = new THREE.Mesh(new THREE.ExtrudeGeometry(o, { depth: 1.5, bevelEnabled: false, curveSegments: 10 }), new THREE.MeshStandardMaterial({ color: 0x1d4a35, roughness: .7, transparent: true }));
  sub.rotation.x = Math.PI / 2; sub.position.y = 1.5; root.add(sub);
  const tl = new THREE.TextureLoader();
  const face = async (side, y, flip) => {
    const t = await tl.loadAsync(base + name + '-' + side + '.webp' + ver); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, alphaTest: .5, transparent: true, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2 }));
    m.rotation.x = flip * Math.PI / 2; m.position.set(w / 2, y, h / 2); root.add(m); return m;
  };
  const top = await face('top', 1.52, -1), bot = await face('bottom', -.03, 1);

  /* framing */
  let dist = 300, tw = null;
  const home = new THREE.Vector3(.42, .78, .72).normalize(), aim = new THREE.Vector3(0, 0, 0);
  function size() {
    const W = host.clientWidth, H = host.clientHeight; if (!W || !H) return;
    renderer.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix();
    const half = 84, v = Math.tan(cam.fov * Math.PI / 360), old = dist; dist = Math.max(half / v * .92, half / (v * cam.aspect));
    if (!tw) cam.position.sub(ctl.target).multiplyScalar(dist / old).add(ctl.target);
  }
  cam.position.copy(home).multiplyScalar(dist); size(); new ResizeObserver(size).observe(host);
  function fly(target, k, dir) {
    const a = cam.position.clone(), b = ctl.target.clone(), t0 = performance.now(), d = (dir || cam.position.clone().sub(ctl.target).normalize()).clone();
    const to = target.clone().add(d.multiplyScalar(dist * k)), ms = still ? 1 : 900;
    tw = now => { let t = Math.min(1, (now - t0) / ms); t = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; cam.position.lerpVectors(a, to, t); ctl.target.lerpVectors(b, target, t); if (t >= 1) tw = null; };
  }

  /* isolate a block */
  const ghost = new THREE.MeshStandardMaterial({ color: 0xb9c8be, transparent: true, opacity: .16, roughness: 1, depthWrite: false });
  function isolate(g) {
    const set = g && new Set(D.groups[g]);
    meshes.forEach(m => { m.material = !set || set.has(m.userData.ref) ? m.userData.mat : ghost; });
    [top, bot].forEach(m => { m.material.color.setScalar(set ? .62 : 1); m.material.opacity = set ? .55 : 1; }); sub.material.opacity = set ? .5 : 1;
    ctl.autoRotate = !set && !still && !touched;
    if (!set) return fly(aim, 1, home);
    const box = new THREE.Box3(); refs.forEach((ms, r) => { if (set.has(r)) ms.forEach(m => box.expandByObject(m)); });
    if (box.isEmpty()) return;
    const c = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3()); c.multiplyScalar(.75);
    fly(c, Math.min(1, Math.max(.76, Math.hypot(s.x, s.z) / 115)), new THREE.Vector3(.12, .95, .5).normalize());
  }
  let touched = false;
  scope.querySelectorAll('[data-hl]').forEach(b => b.addEventListener('click', () => isolate(b.getAttribute('aria-pressed') === 'true' ? b.dataset.hl : '')));
  scope.querySelectorAll('[data-side]').forEach(b => b.addEventListener('click', () => { touched = true; ctl.autoRotate = false; fly(aim, 1, b.dataset.side === 'bottom' ? new THREE.Vector3(.2, -.9, .45).normalize() : home); }));

  /* part names on hover or tap */
  const tip = document.createElement('div'); tip.className = 'parttip'; host.append(tip);
  const ray = new THREE.Raycaster(), pt = new THREE.Vector2();
  const el = renderer.domElement; el.setAttribute('role', 'img'); el.setAttribute('aria-label', host.dataset.label || '3D board');
  let pend = null;
  el.addEventListener('pointerdown', () => { touched = true; ctl.autoRotate = false; tip.classList.remove('on'); });
  el.addEventListener('pointermove', e => { if (!e.buttons) pend = e; });
  el.addEventListener('pointerup', e => { pend = e; });
  el.addEventListener('pointerleave', () => { pend = null; tip.classList.remove('on'); });
  function probe(e) {
    const q = el.getBoundingClientRect(); pt.set((e.clientX - q.left) / q.width * 2 - 1, 1 - (e.clientY - q.top) / q.height * 2); ray.setFromCamera(pt, cam);
    const hit = ray.intersectObjects([...meshes, top], false)[0], ref = hit && hit.object.userData.ref, val = ref && D.parts[ref];
    if (!val) { tip.classList.remove('on'); return; }
    tip.textContent = ref + ', ' + val; tip.style.left = Math.min(q.width - 150, e.clientX - q.left + 14) + 'px'; tip.style.top = e.clientY - q.top + 14 + 'px'; tip.classList.add('on');
  }

  host.prepend(el); host.classList.add('live');
  let vis = true; new IntersectionObserver(x => { vis = x[0].isIntersecting; }).observe(host);
  host.__board = { cam, ctl, renderer, scene, isolate };
  (function loop(now) { requestAnimationFrame(loop); if (!vis || document.hidden) return; if (tw) tw(now); ctl.update(); if (pend) { probe(pend); pend = null; } renderer.render(scene, cam); })(performance.now());
  const on = scope.querySelector('[data-hl][aria-pressed="true"]'); if (on && on.dataset.hl) isolate(on.dataset.hl);
}

function gl() { try { return !!document.createElement('canvas').getContext('webgl2') && typeof DecompressionStream !== 'undefined'; } catch { return false; } }
document.querySelectorAll('.board3d').forEach(host => {
  if (!gl()) { host.classList.add('nogl'); return; }
  const go = () => { host.classList.add('loading'); start(host).catch(e => { console.error(e); host.classList.add('nogl'); }).finally(() => host.classList.remove('loading')); };
  const io = new IntersectionObserver(x => { if (x[0].isIntersecting) { io.disconnect(); (window.requestIdleCallback || setTimeout)(go); } }, { rootMargin: '200px' });
  io.observe(host);
});
