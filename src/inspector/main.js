/* ---------------------------------------------------------------------
   EV-ARCH / REV 4 · 3D // INTERACTIVE INSPECTOR — UI wiring.
   Grid T.01–T.08 ↔ 3D focus ↔ telemetry ↔ scope, toolbar, labels, tooltip.
   --------------------------------------------------------------------- */
import { createScene } from './scene.js';
import { createScope } from './scope.js';
import { createSim } from './sim.js';
import { COMPONENTS, DOMAINS, DOMAIN_BY_ID } from './data.js';

function webglOK() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } }

function boot() {
  const root = document.getElementById('inspector'); if (!root) return;
  const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
  const view = $('#inspView'), canvas = $('#inspCanvas');
  if (!webglOK()) { root.classList.add('no-webgl'); return; }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const sim = createSim();
  const S = createScene(view, canvas);
  const thdEl = $('#inspThd');
  const scope = createScope($('#inspScope'), $('#inspFft'), thd => { thdEl.textContent = 'THD ' + thd.toFixed(1) + ' %'; });

  /* ---------- domain selection ---------- */
  let domain = 'T03', locked = null;
  const cards = $$('.insp-card');
  function selectDomain(id) {
    domain = id; const d = DOMAIN_BY_ID[id];
    cards.forEach(c => { const on = c.dataset.t === id; c.setAttribute('aria-pressed', on); c.querySelector('.st').textContent = on ? d.status : ''; });
    S.setFocus(id === 'T08' ? null : d.comps, d.flows);
    $('#teleHead').innerHTML = `LIVE TELEMETRY <span>// T.${id.slice(1)} ${d.name}</span>`;
    $('#teleRows').innerHTML = d.tele.map((r, i) => `<div class="tm-row" data-c="${r.col}"><div class="tm-k">${r.label}<em data-s="${i}"></em></div><div class="tm-v" data-v="${i}">—</div><div class="tm-bar"><i data-b="${i}"></i></div></div>`).join('');
    $$('#teleSchem [data-n]').forEach(n => n.classList.toggle('on', id === 'T08' || d.comps.includes(n.dataset.n)));
    $$('.insp-lbl').forEach(l => l.classList.toggle('dim', id !== 'T08' && !d.comps.includes(l.dataset.id)));
    paintTele(true);
  }
  cards.forEach(c => c.addEventListener('click', () => { locked = null; S.setLocked(null); selectDomain(c.dataset.t); }));
  let teleT = 0;
  function paintTele(force) {
    const d = DOMAIN_BY_ID[domain];
    d.tele.forEach((r, i) => {
      const v = root.querySelector(`[data-v="${i}"]`), st = root.querySelector(`[data-s="${i}"]`), b = root.querySelector(`[data-b="${i}"]`);
      if (!v) return; v.textContent = r.val(sim); st.textContent = r.status(sim); b.style.width = Math.max(2, Math.min(100, r.frac(sim) * 100)) + '%';
    });
    $('#inspModeOut').textContent = sim.mode === 'DRIVE' ? 'DISCHARGE · MOTORING' : sim.mode === 'REGEN' ? 'REGENERATION' : 'AC CHARGING';
  }

  /* ---------- toolbar ---------- */
  const toggles = { explode: false, xray: true, wire: true, auto: !reduce };
  function paintTools() { $$('[data-tog]').forEach(b => b.setAttribute('aria-pressed', toggles[b.dataset.tog])); }
  $$('[data-tool]').forEach(b => b.addEventListener('click', () => { $$('[data-tool]').forEach(x => x.setAttribute('aria-pressed', x === b)); S.setTool(b.dataset.tool); }));
  $$('[data-view]').forEach(b => b.addEventListener('click', () => S.view(b.dataset.view)));
  $$('[data-tog]').forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.tog; toggles[k] = !toggles[k];
    if (k === 'explode') S.setExploded(toggles[k]); if (k === 'xray') S.setXray(toggles[k]); if (k === 'wire') S.setWire(toggles[k]); if (k === 'auto') S.setAuto(toggles[k]);
    paintTools();
  }));
  $$('[data-zoom]').forEach(b => b.addEventListener('click', () => S.zoomBy(+b.dataset.zoom)));
  $('[data-act="reset"]').addEventListener('click', () => {
    Object.assign(toggles, { explode: false, xray: true, wire: true }); S.setExploded(false); S.setXray(true); S.setWire(true);
    $$('[data-tool]').forEach(x => x.setAttribute('aria-pressed', x.dataset.tool === 'orbit')); S.setTool('orbit'); S.view('home'); paintTools();
  });
  canvas.addEventListener('pointerdown', () => { if (toggles.auto) { toggles.auto = false; S.setAuto(false); paintTools(); } });
  S.setAuto(toggles.auto); paintTools();

  /* ---------- energy mode ---------- */
  $$('[data-mode]').forEach(b => b.addEventListener('click', () => { sim.mode = b.dataset.mode; $$('[data-mode]').forEach(x => x.setAttribute('aria-pressed', x === b)); paintTele(true); }));

  /* ---------- labels ---------- */
  const lblLayer = $('#inspLabels');
  const labels = Object.entries(COMPONENTS).map(([id, c]) => {
    const el = document.createElement('button'); el.type = 'button'; el.className = 'insp-lbl'; el.dataset.id = id;
    el.innerHTML = `<i></i><b>${c.name}</b><small>${c.code}</small>`;
    el.addEventListener('pointerenter', () => { S.setHoverId(id); showTip(id, el); });
    el.addEventListener('pointerleave', () => { S.setHoverId(null); hideTip(); });
    el.addEventListener('focus', () => { S.setHoverId(id); showTip(id, el); });
    el.addEventListener('blur', () => { S.setHoverId(null); hideTip(); });
    el.addEventListener('click', () => lock(id));
    lblLayer.appendChild(el); return { id, el };
  });
  const axes = ['X', 'Y', 'Z'].map(k => ({ k, el: $('#ax' + k) }));

  /* ---------- tooltip ---------- */
  const tip = $('#inspTip'); let tipId = null, tipAt = null, tipT = 0;
  function fillTip() {
    if (!tipId) return; const c = COMPONENTS[tipId];
    tip.innerHTML = `<div class="tt-h"><b>${c.name}</b><span>${c.code}</span></div><p>${c.desc}</p><dl>${c.params(sim).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl><div class="tt-f">${locked === tipId ? '● LOCKED · click empty space to release' : 'click to lock · ' + c.domain.replace('T', 'T.')}</div>`;
  }
  function placeTip() {
    if (!tipId || !tipAt) return; const vr = view.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight;
    let x = tipAt.x - vr.left + 16, y = tipAt.y - vr.top + 16;
    if (x + tw > vr.width - 8) x = tipAt.x - vr.left - tw - 16;
    if (y + th > vr.height - 8) y = vr.height - th - 8;
    tip.style.transform = `translate(${Math.max(8, x)}px, ${Math.max(44, y)}px)`;
  }
  function showTip(id, anchorEl, cx, cy) {
    if (tipId !== id) { tipId = id; fillTip(); }
    if (anchorEl) { const r = anchorEl.getBoundingClientRect(); tipAt = { x: r.right, y: r.top }; } else tipAt = { x: cx, y: cy };
    tip.hidden = false; placeTip();
  }
  function hideTip() { if (locked) { tipId = locked; fillTip(); return; } tipId = null; tip.hidden = true; }
  S.onHover((id, x, y) => { if (id) showTip(id, null, x, y); else hideTip(); });
  function lock(id) {
    locked = id; S.setLocked(id);
    if (id) { selectDomain(COMPONENTS[id].domain); fillTip(); }
    else { tip.hidden = true; tipId = null; }
  }
  S.onPick(id => lock(id));

  /* ---------- main loop (visible-only) ---------- */
  let visible = true, last = performance.now();
  new IntersectionObserver(es => es.forEach(e => visible = e.isIntersecting), { rootMargin: '100px' }).observe(root);
  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (visible && !document.hidden) {
      sim.step(dt); S.update(sim, dt); scope.draw(sim, dt);
      labels.forEach(l => { const p = S.project(l.id); l.el.style.transform = `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px)`; l.el.style.visibility = p.behind ? 'hidden' : ''; });
      axes.forEach(a => { const p = S.projectAxis(a.k); a.el.style.transform = `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px)`; });
      teleT += dt; if (teleT > .15) { teleT = 0; paintTele(); if (tipId) { fillTip(); } }
      if (tipId && locked === tipId && !tipAt) { /* keep last position */ }
      placeTip();
    }
    requestAnimationFrame(frame);
  }
  selectDomain(domain);
  requestAnimationFrame(frame);
  window.addEventListener('pagehide', () => S.dispose(), { once: true });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
