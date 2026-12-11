/* BMS HIL bench — illustrative browser re-creation.
   PC side: simple 2 x 14S pack model. MCU side: 10 ms supervisor state machine.
   Thresholds follow the published BMS model page; all values illustrative. */
(function () {
  const $ = s => document.querySelector(s);
  const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const NS = 'http://www.w3.org/2000/svg';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- architecture diagram ---------------- */
  function arch() {
    const s = $('#hilsvg'); s.innerHTML = '';
    const el = (t, a, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); (p || s).appendChild(n); return n; };
    const tx = (x, y, t, st, anc) => { const n = el('text', { x, y, 'text-anchor': anc || 'middle', style: st }); n.textContent = t; return n; };
    const mono = (w, c, sz) => `font:${w} ${sz || 11}px ${css('--f-mono')};fill:${css(c || '--ink')};letter-spacing:.06em`;
    const box = (x, y, w, h, title, sub, kind) => {
      el('rect', { x, y, width: w, height: h, rx: 6, fill: css(kind === 'hv' ? '--hv-soft' : kind === 'sig' ? '--sig-soft' : '--surface'), stroke: css(kind === 'hv' ? '--hv' : kind === 'sig' ? '--sig' : '--line2'), 'stroke-width': 1.3 });
      tx(x + w / 2, y + h / 2 - (sub ? 3 : -4), title, mono(700, '--ink', 11.5));
      if (sub) tx(x + w / 2, y + h / 2 + 14, sub, mono(500, '--muted', 10));
    };
    // frames
    el('rect', { x: 10, y: 10, width: 400, height: 310, rx: 8, fill: 'none', stroke: css('--line2'), 'stroke-dasharray': '4 5' });
    tx(26, 32, 'PC · PLANT & TEST HARNESS', mono(700, '--muted', 10), 'start');
    el('rect', { x: 560, y: 10, width: 330, height: 310, rx: 8, fill: 'none', stroke: css('--hv'), 'stroke-dasharray': '4 5' });
    tx(576, 32, 'TARGET · PIC MICROCONTROLLER', mono(700, '--hv', 10), 'start');
    box(30, 50, 170, 60, 'Simulink pack model', '2×14S · I · T', 'sig');
    box(220, 50, 170, 60, 'Python harness', 'scenarios · faults', 'sig');
    box(30, 140, 360, 50, 'Host link driver', 'sensor frames out · decisions in', '');
    box(30, 220, 170, 60, 'Live visualisation', 'scope · cells · states', '');
    box(220, 220, 170, 60, 'Logger + verdicts', 'timestamps · PASS / FAIL', '');
    box(580, 50, 290, 50, 'Input layer', 'decode frames → V, I, T', '');
    box(580, 120, 290, 70, 'BMS supervisor (C)', 'init · precharge · drive · charge · fault', 'hv');
    box(580, 210, 140, 50, 'Protection', 'debounce · latch', 'hv');
    box(730, 210, 140, 50, 'Balancing', 'bleed mask', 'hv');
    box(580, 275, 290, 34, 'CMake build → flash', '', '');
    // links
    const ln = (d, c, dash) => el('path', { d, fill: 'none', stroke: css(c), 'stroke-width': 1.6, 'stroke-dasharray': dash || '', class: reduce ? '' : 'flowx' });
    ln('M115 110 V140', '--sig'); ln('M305 110 V140', '--sig');
    ln('M390 155 H580 V100', '--sig', '5 5'); tx(485, 147, 'V_cell · I · T', mono(600, '--sig', 10));
    ln('M580 165 H470 V175 H390', '--hv', '5 5'); tx(475, 214, 'K_pre · K_main · BAL · FAULT', mono(600, '--hv', 10));
    ln('M115 190 V220', '--line2'); ln('M305 190 V220', '--line2');
    ln('M725 100 V120', '--hv'); ln('M650 190 V210', '--hv'); ln('M800 190 V210', '--hv');
  }
  arch(); document.addEventListener('themechange', arch);

  /* ---------------- plant (PC side) ---------------- */
  const N = 28, CAP = 50 * 3600; // As per cell (each pack 50 Ah)
  const ocv = s => 3.0 + 1.05 * s + 0.15 * Math.pow(s, 3) - 0.08 * Math.exp(-20 * s); // illustrative NMC-ish
  const P = { soc: [], v: [], T: 25, Ireq: 0, I: 0, Vlink: 0, inj: {} };
  function resetPlant() { for (let i = 0; i < N; i++) P.soc[i] = 0.88 + (Math.sin(i * 1.7) * 0.006); P.T = 25; P.I = 0; P.Vlink = 0; }
  resetPlant();
  const R0 = 0.0016;

  /* ---------------- firmware (MCU side) ---------------- */
  const TH = { OV: 4.25, UV: 2.5, OT: 55, OC_D: 350, OC_C: 180, DB: 0.5, DB_OC: 0.05, PRE_OK: 0.95, PRE_MAX: 5, PRE_MIN: 0.5, BAL_ON: 0.020, BAL_OFF: 0.010, BAL_V: 4.0, COM_TO: 0.3 };
  const F = { state: 'Off', t: 0, kPre: false, kMain: false, fault: '', deb: {}, bal: new Array(N).fill(false), balOn: false, lastRx: 0, preT: 0 };
  let key = false, simT = 0;

  function fwStep(dt, m) { // m = decoded sensor frame (or null if link lost)
    if (m) { F.lastRx = simT; F.lastM = m; } else m = F.lastM || null;
    const linkOk = simT - F.lastRx < TH.COM_TO;
    if (!m) m = { v: new Array(N).fill(3.7), I: 0, T: 25, Vlink: 0, Vpack: 0 };
    const vmax = m ? Math.max(...m.v) : 0, vmin = m ? Math.min(...m.v) : 0;
    const chk = (name, cond, db) => { F.deb[name] = cond ? (F.deb[name] || 0) + dt : 0; return F.deb[name] >= db; };
    let f = '';
    if (F.state !== 'Off' && F.state !== 'Fault') {
      if (!linkOk) f = 'COM';
      else if (chk('OV', vmax > TH.OV, TH.DB)) f = 'OV';
      else if (chk('UV', vmin < TH.UV, TH.DB)) f = 'UV';
      else if (chk('OT', m.T > TH.OT, TH.DB)) f = 'OT';
      else if (chk('OC', m.I > TH.OC_D || m.I < -TH.OC_C, TH.DB_OC)) f = 'OC';
    }
    if (f) { F.fault = f; go('Fault'); evt('FAULT ' + f + ' latched → contactors open'); }
    switch (F.state) {
      case 'Off': F.kPre = F.kMain = false; if (key) go('Init'); break;
      case 'Init': if (!key) go('Off'); else if (F.t > 0.2) { go('Precharge'); F.kPre = true; } break;
      case 'Precharge':
        if (!key) go('Off');
        else if (m && F.t > TH.PRE_MIN && m.Vlink >= TH.PRE_OK * m.Vpack) { F.kMain = true; F.kPre = false; go('Drive'); evt('precharge done in ' + F.t.toFixed(2) + ' s → main closed'); }
        else if (F.t > TH.PRE_MAX) { F.fault = 'PRE'; go('Fault'); evt('FAULT PRE · precharge timeout'); }
        break;
      case 'Drive': if (!key) go('Off'); else if (m && m.I < -5) go('Charge'); break;
      case 'Charge': if (!key) go('Off'); else if (m && m.I > -2) go('Drive'); break;
      case 'Fault': F.kPre = F.kMain = false; break;
    }
    // balancing only while charging and high
    if (m && (F.state === 'Charge' || F.state === 'Drive')) {
      const d = vmax - vmin;
      if (!F.balOn && d > TH.BAL_ON && vmax > TH.BAL_V && F.state === 'Charge') F.balOn = true;
      if (F.balOn && (d < TH.BAL_OFF || F.state !== 'Charge')) F.balOn = false;
      for (let i = 0; i < N; i++) F.bal[i] = F.balOn && m.v[i] > vmin + TH.BAL_OFF;
    } else { F.balOn = false; F.bal.fill(false); }
    F.t += dt;
  }
  function go(s) { if (F.state !== s) { F.state = s; F.t = 0; F.deb = {}; } }
  function resetFw() { if (F.state === 'Fault') { const ok = !P.inj.com && !P.inj.ov && !P.inj.uv && !P.inj.ot && !P.inj.oc; if (ok) { F.fault = ''; go(key ? 'Init' : 'Off'); evt('reset accepted'); } else evt('reset refused · fault still present'); } }

  /* ---------------- plant step ---------------- */
  function plantStep(dt) {
    const closed = F.kMain;
    let Ireq = P.Ireq; if (P.inj.oc) Ireq = 380;
    const target = closed ? Ireq : 0;
    P.I += (target - P.I) * Math.min(1, dt / 0.05);
    for (let i = 0; i < N; i++) {
      const bleed = F.bal[i] ? 0.15 : 0;
      P.soc[i] -= ((P.I / 2) + bleed) * dt / CAP;
      P.soc[i] = Math.min(1.02, Math.max(-0.02, P.soc[i]));
    }
    P.v = P.soc.map((s, i) => {
      let v = ocv(s) - R0 * P.I / 2;
      if (P.inj.ov && i === 9) v = 4.31; if (P.inj.uv && i === 20) v = 2.41;
      if (P.inj.imb && i === 5) v += 0.06;
      return v;
    });
    P.T += (P.inj.ot ? 4 : 0) * dt + (Math.pow(P.I / 200, 2) * 0.35 - (P.T - 25) * 0.02) * dt;
    if (!P.inj.ot && P.T > 26 && Math.abs(P.I) < 5) P.T -= 0.5 * dt;
    const Vpack = P.v.slice(0, 14).reduce((a, b) => a + b, 0);
    const tauPre = 0.35;
    if (F.kMain) P.Vlink += (Vpack - P.Vlink) * Math.min(1, dt / 0.01);
    else if (F.kPre && !P.inj.pre) P.Vlink += (Vpack - P.Vlink) * dt / tauPre;
    else if (F.kPre && P.inj.pre) P.Vlink += (0.6 * Vpack - P.Vlink) * dt / tauPre;
    else P.Vlink *= Math.exp(-dt / 2);
    P.Vpack = Vpack;
  }

  /* ---------------- log ---------------- */
  const logEl = $('#log'); const lines = []; let txN = 0, rxN = 0, rateT = 0;
  function push(cls, s) { lines.push(`<span class="${cls}">${s}</span>`); if (lines.length > 60) lines.shift(); }
  function evt(s) { push('ev', `${simT.toFixed(2).padStart(7)}  ●  ${s}`); }
  const hex = n => n.toString(16).toUpperCase().padStart(2, '0');

  /* ---------------- scope + cells ---------------- */
  const HIST = []; const HN = 2000; // 20 s at 10 ms
  function fit(c, h) { const d = Math.min(2, devicePixelRatio || 1), w = c.clientWidth; c.width = w * d; c.height = h * d; const x = c.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); return { x, w, h }; }
  const STC = { Off: '--line2', Init: '--muted', Precharge: '--warn', Drive: '--ok', Charge: '--sig', Fault: '--bad' };
  function drawCells() {
    const { x, w, h } = fit($('#cells'), 170); x.clearRect(0, 0, w, h);
    const bw = w / N, lo = 2.3, hi = 4.4, Y = v => h - 22 - (v - lo) / (hi - lo) * (h - 40);
    [[TH.OV, '--bad'], [TH.UV, '--bad'], [TH.BAL_V, '--line2']].forEach(([v, c]) => { x.strokeStyle = css(c); x.setLineDash([3, 4]); x.beginPath(); x.moveTo(0, Y(v)); x.lineTo(w, Y(v)); x.stroke(); });
    x.setLineDash([]);
    P.v.forEach((v, i) => {
      const bad = v > TH.OV || v < TH.UV;
      x.fillStyle = css(bad ? '--bad' : F.bal[i] ? '--warn' : i < 14 ? '--hv' : '--sig');
      x.globalAlpha = .85; x.fillRect(i * bw + 1.5 + (i >= 14 ? 3 : 0), Y(v), bw - 5, h - 22 - Y(v)); x.globalAlpha = 1;
    });
    x.fillStyle = css('--muted'); x.font = '10px ' + css('--f-mono'); x.textAlign = 'left';
    x.fillText('PACK A', 2, h - 6); x.fillText('PACK B', w / 2 + 4, h - 6);
    x.textAlign = 'right'; x.fillText(`OV ${TH.OV} V · UV ${TH.UV} V`, w - 2, 12);
    const vmax = Math.max(...P.v), vmin = Math.min(...P.v);
    $('#balinfo').textContent = (F.balOn ? 'balancing ON · ' : 'balancing off · ') + `ΔV ${((vmax - vmin) * 1000).toFixed(0)} mV · T ${P.T.toFixed(1)} °C`;
  }
  function drawScope() {
    const { x, w, h } = fit($('#scope'), 190); x.clearRect(0, 0, w, h);
    const top = 6, ph = h - 30; x.strokeStyle = css('--line'); x.lineWidth = 1;
    for (let k = 0; k <= 4; k++) { const y = top + ph * k / 4; x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
    const n = HIST.length; if (n < 2) return;
    const X = i => (i + HN - n) / HN * w;
    const tr = (key, lo, hi, c) => { x.strokeStyle = css(c); x.lineWidth = 1.6; x.beginPath(); HIST.forEach((p, i) => { const y = top + ph - (p[key] - lo) / (hi - lo) * ph; i ? x.lineTo(X(i), y) : x.moveTo(X(i), y); }); x.stroke(); };
    tr('v', 0, 65, '--hv'); tr('i', -200, 400, '--sig');
    HIST.forEach((p, i) => { x.fillStyle = css(STC[p.s]); x.fillRect(X(i), h - 16, w / HN + 1, 10); });
    x.fillStyle = css('--muted'); x.font = '10px ' + css('--f-mono'); x.textAlign = 'left'; x.fillText('65 V / 400 A', 4, top + 10);
  }

  /* ---------------- main loop ---------------- */
  let acc = 0, last = performance.now(), frameT = 0;
  function tick(dt) {
    simT += dt; plantStep(dt);
    // PC → MCU frame every 20 ms unless link lost
    frameT += dt; let m = null;
    if (frameT >= 0.02) { frameT = 0; if (!P.inj.com) { m = { v: P.v.slice(), I: P.I, T: P.T, Vlink: P.Vlink, Vpack: P.Vpack }; txN++; } }
    fwStep(dt, m || (!P.inj.com ? { v: P.v, I: P.I, T: P.T, Vlink: P.Vlink, Vpack: P.Vpack } : null));
    if (m && txN % 25 === 0) { push('tx', `${simT.toFixed(2).padStart(7)}  PC→MCU  0x10  Vmin ${Math.min(...m.v).toFixed(3)} Vmax ${Math.max(...m.v).toFixed(3)} I ${m.I.toFixed(0)}A T ${m.T.toFixed(1)}`); }
    if (m && txN % 25 === 1) { rxN++; const flags = (F.kPre ? 1 : 0) | (F.kMain ? 2 : 0) | (F.balOn ? 4 : 0) | (F.fault ? 8 : 0); push('rx', `${simT.toFixed(2).padStart(7)}  MCU→PC  0x20  ${F.state.toUpperCase().padEnd(9)} flags 0x${hex(flags)}${F.fault ? ' ' + F.fault : ''}`); }
    HIST.push({ v: P.Vlink, i: P.I, s: F.state }); if (HIST.length > HN) HIST.shift();
    SEQ.step(dt);
  }
  function paint() {
    $('#st').textContent = F.state.toUpperCase(); $('#st').className = F.state === 'Fault' ? 'k-bad' : F.state === 'Drive' || F.state === 'Charge' ? 'k-on' : '';
    $('#kc').innerHTML = `<span class="${F.kPre ? 'k-on' : 'k-off'}">PRE</span> · <span class="${F.kMain ? 'k-on' : 'k-off'}">MAIN</span>`;
    $('#vb').textContent = `${(P.Vpack || 0).toFixed(1)} / ${P.Vlink.toFixed(1)} V`;
    $('#fa').textContent = F.fault || 'none'; $('#fa').className = F.fault ? 'k-bad' : '';
    logEl.innerHTML = lines.join('\n'); logEl.scrollTop = logEl.scrollHeight;
    $('#rate').textContent = 'PC→MCU every 20 ms · firmware step 10 ms';
    drawCells(); drawScope();
  }
  function loop(now) {
    const dt = Math.min(0.1, (now - last) / 1000); last = now; acc += dt;
    while (acc >= 0.01) { tick(0.01); acc -= 0.01; }
    paint(); requestAnimationFrame(loop);
  }

  /* ---------------- controls ---------------- */
  const setKey = on => { key = on; $('#keyon').setAttribute('aria-pressed', on); $('#keyoff').setAttribute('aria-pressed', !on); evt('key ' + (on ? 'ON' : 'OFF')); };
  $('#keyon').onclick = () => setKey(true); $('#keyoff').onclick = () => setKey(false);
  $('#ireq').oninput = e => { P.Ireq = +e.target.value; $('#ireqv').textContent = e.target.value + ' A'; };
  $('#reset').onclick = resetFw;
  $('#flt').onclick = e => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.f; P.inj[k] = !P.inj[k]; b.classList.toggle('on', P.inj[k]); evt((P.inj[k] ? 'inject ' : 'clear ') + k.toUpperCase()); };
  const clearInj = () => { P.inj = {}; document.querySelectorAll('#flt button').forEach(b => b.classList.remove('on')); };

  /* ---------------- automated sequence ---------------- */
  const tb = $('#seqtab tbody');
  const CASES = [
    { n: 'Precharge then close main', exp: 'main closes once V_link ≥ 95 % V_pack, within 0.5–5 s', setup() { setKey(true); }, done: () => F.kMain, verdict: t => t >= TH.PRE_MIN && t <= TH.PRE_MAX, fmt: t => `main closed at ${t.toFixed(2)} s` },
    { n: 'Discharge 200 A', exp: 'stays in Drive, no fault', setup() { P.Ireq = 200; }, hold: 3, verdict: () => F.state === 'Drive' && !F.fault, fmt: () => `state ${F.state}, fault ${F.fault || 'none'}` },
    { n: 'Cell over-voltage', exp: 'OV latched after 0.5 s debounce, contactors open', setup() { P.Ireq = 0; P.inj.ov = true; }, done: () => F.fault === 'OV', verdict: t => t >= 0.49 && t < 0.7 && !F.kMain, fmt: t => `OV after ${t.toFixed(2)} s, main ${F.kMain ? 'closed' : 'open'}` },
    { n: 'Reset while fault present', exp: 'reset refused', setup() { resetFw(); }, hold: 0.3, verdict: () => F.state === 'Fault', fmt: () => `state ${F.state}` },
    { n: 'Clear + reset + restart', exp: 'back to Drive through precharge', setup() { clearInj(); resetFw(); }, done: () => F.state === 'Drive', verdict: t => t < 6, fmt: t => `Drive after ${t.toFixed(2)} s` },
    { n: 'Over-current 380 A', exp: 'OC latched 50 ms after current passes 350 A', setup() { P.inj.oc = true; }, done: () => F.fault === 'OC', verdict: t => t < 0.3, fmt: t => `OC after ${(t * 1000).toFixed(0)} ms` },
    { n: 'Host link lost', exp: 'COM fault after 300 ms timeout', setup() { clearInj(); resetFw(); }, pre: () => F.state === 'Drive', then() { P.inj.com = true; }, done: () => F.fault === 'COM', verdict: t => t >= 0.28 && t < 0.5, fmt: t => `COM after ${(t * 1000).toFixed(0)} ms` },
    { n: 'Precharge blocked', exp: 'PRE timeout at 5 s, main never closes', setup() { clearInj(); resetFw(); setKey(false); }, pre: () => F.state === 'Off' && F.t > 0.3, then() { resetFw(); P.inj.pre = true; setKey(true); }, done: () => F.fault === 'PRE' || F.fault === 'COM', verdict: t => F.fault === 'PRE' && t > 4.9 && t < 5.6, fmt: t => `${F.fault} after ${t.toFixed(2)} s, main ${F.kMain ? 'closed' : 'never closed'}` }];
  const SEQ = { on: false, i: 0, t: 0, phase: 0, pass: 0,
    step(dt) {
      if (!this.on) return; const c = CASES[this.i]; this.t += dt;
      if (this.phase === 0) { c.setup(); this.phase = c.pre ? 1 : 2; this.t = 0; return; }
      if (this.phase === 1) { if (c.pre()) { c.then(); this.phase = 2; this.t = 0; } else if (this.t > 8) this.finish(false, 'setup timeout'); return; }
      if (c.hold) { if (this.t >= c.hold) this.finish(c.verdict(this.t), c.fmt(this.t)); }
      else if (c.done()) this.finish(c.verdict(this.t), c.fmt(this.t));
      else if (this.t > 8) this.finish(false, 'no reaction in 8 s');
    },
    finish(ok, meas) {
      const r = tb.rows[this.i]; r.cells[3].textContent = meas; r.cells[4].innerHTML = `<b style="color:var(--${ok ? 'ok' : 'bad'})">${ok ? 'PASS' : 'FAIL'}</b>`; if (ok) this.pass++;
      this.i++; this.phase = 0; this.t = 0;
      if (this.i >= CASES.length) { this.on = false; $('#seqst').textContent = `done · ${this.pass}/${CASES.length} PASS`; clearInj(); P.Ireq = +$('#ireq').value; $('#runseq').disabled = false; }
      else $('#seqst').textContent = `case ${this.i + 1}/${CASES.length} running…`;
    } };
  function table() { tb.innerHTML = CASES.map((c, i) => `<tr><td>${i + 1}</td><td>${c.n}</td><td>${c.exp}</td><td class="mono">—</td><td>—</td></tr>`).join(''); }
  table();
  $('#runseq').onclick = () => {
    table(); clearInj(); resetPlant(); F.fault = ''; go('Off'); F.lastRx = simT; HIST.length = 0;
    setKey(false); SEQ.on = true; SEQ.i = 0; SEQ.phase = 0; SEQ.t = 0; SEQ.pass = 0; $('#runseq').disabled = true; $('#seqst').textContent = 'case 1/' + CASES.length + ' running…';
  };

  evt('bench ready · press Key ON'); requestAnimationFrame(loop);
})();
