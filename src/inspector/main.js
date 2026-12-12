/* =====================================================================
   EV-ARCH / REV 5 · 3D INTERACTIVE INSPECTOR — UI wiring
   Toolbar (orbit/pan/zoom · isometric/top · exploded/x-ray/wireframe ·
   auto/reset), subsystem filters, 3D-anchored callouts with live
   inspection cards (hover, CLICK TO LOCK, links to project pages),
   vehicle overview, axis gizmo labels, operating state + scope / FFT.
   ===================================================================== */
import { createScene, SUBSYSTEM } from './scene.js';
import { createScope } from './scope.js';
import { createSim } from './sim.js';
import { COMPONENTS, ORDER, ICONS, OVERVIEW, STATE_LABEL } from './data.js';

const FW = 1180, FH = 720;          // virtual frame the callout boxes are laid out in
const NARROW = 900;

function webglOK() { try { const c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); } catch (e) { return false; } }

function init() {
  const root = document.getElementById('inspector'); if (!root) return;
  const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
  const view = $('#ivView'), canvas = $('#ivCanvas'), leads = $('#ivLeads'), layer = $('#ivCallouts'), sheet = $('#ivSheet');
  const loadEl = $('#ivLoad'), loadPct = $('#ivLoadPct');
  if (!webglOK()) { loadEl.classList.add('err'); loadEl.querySelector('span').textContent = 'WebGL is not available in this browser — the 3D inspector cannot start.'; return; }

  const sim = createSim();
  const S = createScene(view, canvas);
  const thd = $('#inspThd');
  const scope = createScope($('#inspScope'), $('#inspFft'), v => { thd.textContent = 'THD ' + v.toFixed(1) + ' %'; });

  /* ---------- loading / error ---------- */
  S.onStatus(st => {
    if (st.state === 'loading') loadPct.textContent = Math.round(st.progress * 100) + ' %';
    else if (st.state === 'ready') loadEl.classList.add('done');
    else if (st.state === 'error') { loadEl.classList.add('err'); loadEl.querySelector('span').textContent = st.message; setTimeout(() => loadEl.classList.add('done'), 6000); }
  });

  /* ---------- vehicle overview ---------- */
  $('#ivOverList').innerHTML = OVERVIEW.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
  const socBar = $('#ivSocBar');

  /* ---------- callouts + pins ---------- */
  const svgNS = 'http://www.w3.org/2000/svg';
  const icon = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>`;
  const cards = {}, pins = {}, lines = {};
  let hover3d = null, hoverCard = null, locked = null;
  ORDER.forEach(id => {
    const d = COMPONENTS[id];
    const el = document.createElement('div');
    el.className = 'co'; el.tabIndex = 0; el.setAttribute('role', 'button'); el.dataset.id = id;
    el.setAttribute('aria-label', `${d.name} — ${d.sub}. Press Enter to lock the inspection card.`);
    el.innerHTML = `<div class="co-h"><span class="co-i">${icon(d.icon)}</span><span><b>${d.name}</b><small class="co-sub">${d.sub}</small></span></div><div class="co-x"></div>`;
    el.style.width = d.box[2] + 'px';
    layer.appendChild(el); cards[id] = el;
    el.addEventListener('mouseenter', () => { hoverCard = id; });
    el.addEventListener('mouseleave', () => { hoverCard = null; });
    el.addEventListener('click', e => { if (e.target.closest('a,button')) return; lock(locked === id ? null : id); });
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); lock(locked === id ? null : id); } });
    const pin = document.createElement('button');
    pin.type = 'button'; pin.className = 'pin'; pin.innerHTML = `<i></i><span>${d.name}</span>`; pin.setAttribute('aria-label', 'Inspect ' + d.name);
    pin.addEventListener('click', () => lock(locked === id ? null : id));
    layer.appendChild(pin); pins[id] = pin;
    const g = document.createElementNS(svgNS, 'g');
    g.innerHTML = '<line/><circle class="halo" r="8"/><circle class="dot" r="3.6"/>';
    leads.appendChild(g); lines[id] = { g, l: g.querySelector('line'), h: g.querySelector('.halo'), d: g.querySelector('.dot') };
  });

  function detailHTML(id) {
    const d = COMPONENTS[id], isL = locked === id;
    return `<dl></dl><p>${d.desc}</p>
      <div class="co-l">${d.links.map(l => `<a href="${l.href}">${l.label} →</a>`).join('')}</div>
      <div class="co-f"><span class="${isL ? 'lk' : ''}">${isL ? 'LOCKED · ESC TO RELEASE' : 'CLICK TO LOCK'}</span><span><button type="button" data-focus>Focus</button>${isL ? ' · <button type="button" data-release>Release</button>' : ''}</span></div>
      <div class="co-sim">${d.code} · ${d.group} · simulated values</div><div class="co-c">${d.code}</div>`;
  }
  function wireDetail(box, id) {
    const f = box.querySelector('[data-focus]'); if (f) f.addEventListener('click', () => S.focusOn(id));
    const r = box.querySelector('[data-release]'); if (r) r.addEventListener('click', () => lock(null));
  }
  function fillMetrics(box, id) {
    const dl = box.querySelector('dl'); if (!dl) return;
    const peek = box.classList.contains('peek') || !!box.closest('.peek');
    dl.innerHTML = COMPONENTS[id].metrics(sim).slice(0, peek ? 3 : 9).map(([k, v, t]) => `<dt>${k}</dt><dd class="${t || ''}">${v}</dd>`).join('');
  }

  let expanded = null, expandedKey = '';
  function setExpanded(id, narrow, peek) {
    const key = (id || '') + '|' + (locked === id) + '|' + narrow + '|' + !!peek;
    if (key === expandedKey) return; expandedKey = key;
    Object.entries(cards).forEach(([k, el]) => { el.classList.remove('x', 'on', 'peek'); el.querySelector('.co-x').innerHTML = ''; });
    sheet.innerHTML = ''; sheet.hidden = true;
    expanded = id;
    if (!id) return;
    if (narrow) {
      if (!locked) return;
      const d = COMPONENTS[id];
      sheet.innerHTML = `<div class="co x on" style="--xw:auto"><div class="co-h"><span class="co-i">${icon(d.icon)}</span><span><b>${d.name}</b><small>${d.sub}</small></span></div><div class="co-x">${detailHTML(id)}</div></div>`;
      sheet.hidden = false; fillMetrics(sheet, id); wireDetail(sheet, id);
      return;
    }
    const el = cards[id]; el.classList.add('x'); el.classList.toggle('on', !peek); el.classList.toggle('peek', !!peek);
    el.style.setProperty('--xw', (peek ? COMPONENTS[id].box[2] : Math.max(236, COMPONENTS[id].box[2])) + 'px');
    const x = el.querySelector('.co-x'); x.innerHTML = detailHTML(id); fillMetrics(x, id); wireDetail(x, id);
  }

  function lock(id) {
    locked = id || null; S.setLocked(locked);
    Object.entries(pins).forEach(([k, p]) => p.classList.toggle('on', k === locked));
    expandedKey = '';
  }
  S.onHover(id => { hover3d = id; });
  S.onPick(id => lock(id && id === locked ? null : id));

  /* ---------- toolbar ---------- */
  const press = (sel, on) => $$(sel).forEach(b => b.setAttribute('aria-pressed', String(on(b))));
  $$('[data-tool]').forEach(b => b.addEventListener('click', () => setTool(b.dataset.tool)));
  function setTool(t) { S.setTool(t); press('[data-tool]', b => b.dataset.tool === t); }
  $$('[data-view]').forEach(b => b.addEventListener('click', () => setView(b.dataset.view)));
  function keyView(v) { S.view(v); press('[data-view]', () => false); }
  function setView(v) { S.view(v); press('[data-view]', b => b.dataset.view === v); }
  const exWrap = $('#ivExplodeWrap'), exRange = $('#ivExplode'), exVal = $('#ivExplodeVal');
  let exploded = false;
  function setExploded(on, keepCam) { exploded = on; S.setExplode(on ? exRange.value / 100 : 0); exWrap.hidden = !on; press('[data-act="explode"]', () => on); if (!keepCam) { S.view(on ? 'exploded' : 'iso'); press('[data-view]', b => !on && b.dataset.view === 'iso'); } }
  exRange.addEventListener('input', () => { exVal.textContent = exRange.value + ' %'; if (exploded) S.setExplode(exRange.value / 100); });
  function syncRender() { const r = S.getRender(); press('[data-act="xray"]', () => r === 'xray'); press('[data-act="wire"]', () => r === 'wire'); }
  function toggleX() { S.setRender(S.getRender() === 'xray' ? 'solid' : 'xray'); syncRender(); }
  function toggleW() { S.setRender(S.getRender() === 'wire' ? 'xray' : 'wire'); syncRender(); }
  function toggleAuto() { S.setAuto(!S.getAuto()); press('[data-act="auto"]', () => S.getAuto()); }
  function setFilter(f) { S.setFilter(f); press('[data-filter]', b => b.dataset.filter === f); if (locked && f !== 'all' && SUBSYSTEM[locked] !== f) lock(null); }
  function reset() { S.reset(); setExploded(false, true); exRange.value = 100; exVal.textContent = '100 %'; syncRender(); press('[data-act="auto"]', () => false); setFilter('all'); setTool('orbit'); press('[data-view]', b => b.dataset.view === 'iso'); lock(null); }
  const ACT = { explode: () => setExploded(!exploded), xray: toggleX, wire: toggleW, auto: toggleAuto, reset };
  $$('[data-act]').forEach(b => b.addEventListener('click', () => ACT[b.dataset.act]()));
  $$('[data-filter]').forEach(b => b.addEventListener('click', () => setFilter(b.dataset.filter)));

  /* ---------- operating state ---------- */
  const stLbl = $('#ivStateLbl');
  $$('[data-mode]').forEach(b => b.addEventListener('click', () => {
    sim.mode = b.dataset.mode; press('[data-mode]', x => x === b);
    stLbl.textContent = STATE_LABEL[sim.mode]; stLbl.classList.toggle('bad', sim.mode === 'FAULT');
  }));

  /* ---------- keyboard (only while focus is inside the inspector) ---------- */
  const KEYS = { o: () => setTool('orbit'), p: () => setTool('pan'), z: () => setTool('zoom'), 1: () => setView('iso'), 2: () => setView('top'),
    3: () => keyView('front'), 4: () => keyView('rear'), 5: () => keyView('left'), 6: () => keyView('right'), e: () => setExploded(!exploded), x: toggleX, w: toggleW, a: toggleAuto, r: reset };
  root.addEventListener('keydown', e => {
    if (e.target.matches('input')) return;
    if (e.key === 'Escape') { lock(null); return; }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const f = KEYS[e.key.toLowerCase()]; if (f) { f(); e.preventDefault(); }
  });

  /* ---------- layout + per-frame overlay update ---------- */
  const axEls = { X: $('#axX'), Y: $('#axY'), Z: $('#axZ') };
  const over = $('#ivOver'), bottomBar = root.querySelector('.iv-bottom'), tools = root.querySelector('.iv-tools');
  let metricT = 0;
  function overlay(dt) {
    const vw = view.clientWidth, vh = view.clientHeight, narrow = vw < NARROW;
    // gizmo: above the overview card (desktop) or above the filters (narrow)
    if (narrow) S.setGizmo(8, bottomBar.offsetHeight + 22, 64);
    else S.setGizmo(18 + (over.offsetWidth - 76) / 2, over.offsetHeight + 30, 76);
    ['X', 'Y', 'Z'].forEach(k => { const p = S.projectAxis(k); axEls[k].style.left = p.x + 'px'; axEls[k].style.top = p.y + 'px'; });

    const active = locked || hoverCard || hover3d, want = active || (narrow ? null : 'bms');
    setExpanded(want, narrow, !active);
    S.setHoverId(hoverCard || hover3d);
    const s = Math.min(vw / FW, vh / FH), ox = (vw - FW * s) / 2, oy = (vh - FH * s) / 2;
    const topMin = tools.offsetTop + tools.offsetHeight + 10;
    ORDER.forEach(id => {
      const d = COMPONENTS[id], el = cards[id], pin = pins[id], L = lines[id];
      const p = S.project(id), hidden = p.hidden || p.behind;
      el.classList.toggle('hid', narrow || p.hidden);
      pin.classList.toggle('hid', !narrow || hidden);
      if (narrow) {
        pin.style.left = p.x + 'px'; pin.style.top = p.y + 'px';
        L.g.style.display = 'none';
        return;
      }
      if (p.hidden) { L.g.style.display = 'none'; return; }
      // card position from the frame box, grown up/down and aligned left/right when expanded
      const w = el.offsetWidth, h = el.offsetHeight, cw = d.box[2];
      let x = ox + d.box[0] * s, y = oy + d.box[1] * s;
      if (el.classList.contains('x')) { if (d.align === 'r') x = x + cw - w; if (d.grow === 'u') y = y + 50 - h; }
      x = Math.max(8, Math.min(vw - w - 8, x)); y = Math.max(topMin, Math.min(vh - h - 8, y));
      el.style.left = x + 'px'; el.style.top = y + 'px';
      // leader: anchor → nearest point of the card
      L.g.style.display = p.behind ? 'none' : '';
      const ex = Math.max(x, Math.min(x + w, p.x)), ey = Math.max(y, Math.min(y + h, p.y));
      L.l.setAttribute('x1', ex); L.l.setAttribute('y1', ey); L.l.setAttribute('x2', p.x); L.l.setAttribute('y2', p.y);
      L.h.setAttribute('cx', p.x); L.h.setAttribute('cy', p.y); L.d.setAttribute('cx', p.x); L.d.setAttribute('cy', p.y);
      L.l.classList.toggle('on', expanded === id);
    });
    // live values
    metricT += dt;
    if (metricT > .25) {
      metricT = 0;
      if (expanded) fillMetrics(narrow ? sheet : cards[expanded], expanded);
      cards.pim.querySelector('.co-sub').textContent = COMPONENTS.pim.sub2(sim);
      socBar.style.height = sim.soc.toFixed(0) + '%';
    }
  }

  /* ---------- render loop (paused off-screen / hidden tab) ---------- */
  let visible = true, last = performance.now();
  new IntersectionObserver(es => es.forEach(e => visible = e.isIntersecting), { rootMargin: '100px' }).observe(root);
  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (visible && !document.hidden) { sim.step(dt); S.update(sim, dt); overlay(dt); scope.draw(sim, dt); }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  window.__ivx = { S, sim, lock, setFilter, setExploded };
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
