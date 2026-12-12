/* ---------------------------------------------------------------------
   Oscilloscope (CH1 i_a, CH2 v_an, CAN-FD bus) and FFT of v_an.
   Waveforms are synthesised from the sim state: a sine-triangle / SVPWM
   comparison (carrier ratio 21 for readability) or six-step switching,
   so the spectrum shows the right families (carrier sidebands vs 6k±1).
   --------------------------------------------------------------------- */

const COL = { grid: '#1e293b', grid2: '#263244', text: '#7d8a99', ink: '#e6edf3', cyan: '#22d3ee', orange: '#ff6a1a', violet: '#a78bfa' };
const MF = 21;                        // carrier / fundamental ratio used for display

/** Phase-to-neutral voltage v_an (per unit of V_dc) at electrical angle th. */
function van(th, m, strat) {
  const ph = [th, th - 2 * Math.PI / 3, th + 2 * Math.PI / 3];
  let pole;
  if (strat === '6-STEP') pole = ph.map(a => (Math.sin(a) >= 0 ? .5 : -.5));
  else {
    const amp = strat === 'OVM' ? Math.min(1.25, m * 1.2) : m * 1.1547;   // SVPWM reach is 2/√3 of SPWM
    let ref = ph.map(a => amp * Math.sin(a) * .5);
    const off = -(Math.max(...ref) + Math.min(...ref)) / 2;               // min-max zero sequence (SVPWM)
    ref = ref.map(r => Math.max(-.5, Math.min(.5, r + off)));
    const c = ((th * MF / (2 * Math.PI)) % 1 + 1) % 1, tri = c < .5 ? -.5 + 2 * c : 1.5 - 2 * c;
    pole = ref.map(r => (r >= tri ? .5 : -.5));
  }
  return pole[0] - (pole[0] + pole[1] + pole[2]) / 3;
}

export function createScope(scopeCanvas, fftCanvas, readout) {
  const sctx = scopeCanvas.getContext('2d'), fctx = fftCanvas.getContext('2d');
  let phase = 0, canBits = [], canPos = 0, fftT = 0, spec = new Float32Array(64), specS = new Float32Array(64);

  function fit(c, ctx) {
    const d = Math.min(2, window.devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight;
    if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); }
    ctx.setTransform(d, 0, 0, d, 0, 0); return { w, h };
  }
  function grid(ctx, x0, y0, w, h, nx, ny) {
    ctx.strokeStyle = COL.grid; ctx.lineWidth = 1; ctx.beginPath();
    for (let i = 0; i <= nx; i++) { const x = Math.round(x0 + w * i / nx) + .5; ctx.moveTo(x, y0); ctx.lineTo(x, y0 + h); }
    for (let j = 0; j <= ny; j++) { const y = Math.round(y0 + h * j / ny) + .5; ctx.moveTo(x0, y); ctx.lineTo(x0 + w, y); }
    ctx.stroke();
  }
  // random CAN-FD style bit stream: frames separated by recessive idle
  function refillCan() { while (canBits.length < 600) { const n = 30 + (Math.random() * 50 | 0); for (let i = 0; i < 12; i++) canBits.push(1); canBits.push(0); for (let i = 0; i < n; i++) canBits.push(Math.random() < .5 ? 0 : 1); } }

  function draw(s, dt) {
    /* ----- scope ----- */
    const { w, h } = fit(scopeCanvas, sctx); sctx.clearRect(0, 0, w, h);
    const padL = 34, padR = 8, lanes = [[6, .42], [.42, .80], [.80, .98]];
    const X0 = padL, Wd = w - padL - padR;
    grid(sctx, X0, 6, Wd, h - 12, 10, 8);
    sctx.font = '600 10px JetBrains Mono, monospace'; sctx.textAlign = 'right';
    const cycles = 2.5;                                    // fundamental periods across the screen
    const run = s.mode === 'DRIVE' || s.mode === 'REGEN';
    phase += dt * Math.min(6, .6 + s.fe / 120) * (run ? 1 : 0);
    const iAmp = run ? Math.min(1, Math.hypot(s.id, s.iq) / 450) : 0, sign = s.mode === 'REGEN' ? -1 : 1;
    // CH1 i_a
    const y1 = 6 + (h - 12) * .21, a1 = (h - 12) * .17;
    sctx.fillStyle = COL.cyan; sctx.fillText('CH1', padL - 6, y1 + 3);
    sctx.strokeStyle = COL.cyan; sctx.lineWidth = 1.6; sctx.beginPath();
    for (let x = 0; x <= Wd; x++) { const th = x / Wd * cycles * 2 * Math.PI + phase; const rip = s.strat === '6-STEP' ? .06 * Math.sin(6 * th) : .025 * Math.sin(MF * th); const y = y1 - a1 * (iAmp * Math.sin(th - (sign < 0 ? Math.PI : .35)) + rip * iAmp); x ? sctx.lineTo(X0 + x, y) : sctx.moveTo(X0, y); }
    sctx.stroke();
    // CH2 v_an
    const y2 = 6 + (h - 12) * .61, a2 = (h - 12) * .25;
    sctx.fillStyle = COL.orange; sctx.fillText('CH2', padL - 6, y2 + 3);
    sctx.strokeStyle = COL.orange; sctx.lineWidth = 1.1; sctx.globalAlpha = .9; sctx.beginPath();
    let last = null;
    for (let x = 0; x <= Wd; x += .5) { const th = x / Wd * cycles * 2 * Math.PI + phase; const v = run ? van(th, s.m, s.strat) : 0; const y = y2 - a2 * v * 1.4; if (last === null) sctx.moveTo(X0 + x, y); else { if (y !== last) sctx.lineTo(X0 + x, last); sctx.lineTo(X0 + x, y); } last = y; }
    sctx.stroke(); sctx.globalAlpha = 1;
    // fundamental of v_an (dashed)
    sctx.setLineDash([3, 4]); sctx.strokeStyle = 'rgba(255,106,26,.55)'; sctx.beginPath();
    for (let x = 0; x <= Wd; x += 2) { const th = x / Wd * cycles * 2 * Math.PI + phase; const amp = s.strat === '6-STEP' ? 2 / Math.PI : s.m * 1.1547 * .5; const y = y2 - a2 * 1.4 * (run ? amp * Math.sin(th) : 0); x ? sctx.lineTo(X0 + x, y) : sctx.moveTo(X0, y); }
    sctx.stroke(); sctx.setLineDash([]);
    // BUS: CAN-FD
    const y3hi = 6 + (h - 12) * .86, y3lo = 6 + (h - 12) * .96;
    refillCan(); canPos += dt * 90; while (canPos >= 1) { canBits.shift(); canPos -= 1; }
    sctx.fillStyle = COL.violet; sctx.fillText('BUS', padL - 6, (y3hi + y3lo) / 2 + 3);
    sctx.strokeStyle = COL.violet; sctx.lineWidth = 1.2; sctx.beginPath();
    const bw = Wd / 220;
    for (let i = 0; i < 220; i++) { const y = canBits[i] ? y3hi : y3lo, x = X0 + (i - canPos) * bw; if (!i) sctx.moveTo(Math.max(X0, x), y); else sctx.lineTo(Math.max(X0, x), y); sctx.lineTo(Math.max(X0, x + bw), y); }
    sctx.stroke();

    /* ----- FFT of v_an (one fundamental period, 1024 samples) ----- */
    fftT += dt;
    if (fftT > .15) {
      fftT = 0; const N = 1024, x = new Float32Array(N);
      for (let n = 0; n < N; n++) x[n] = run ? van(n / N * 2 * Math.PI, s.m, s.strat) : 0;
      for (let k = 1; k <= 64; k++) { let re = 0, im = 0; for (let n = 0; n < N; n++) { const a = 2 * Math.PI * k * n / N; re += x[n] * Math.cos(a); im -= x[n] * Math.sin(a); } spec[k - 1] = 2 * Math.hypot(re, im) / N; }
      let thd = 0; for (let k = 2; k <= 64; k++) thd += spec[k - 1] * spec[k - 1];
      if (readout) readout(spec[0] > 1e-4 ? Math.sqrt(thd) / spec[0] * 100 : 0);
    }
    for (let k = 0; k < 64; k++) specS[k] += (spec[k] - specS[k]) * Math.min(1, dt * 8);
    const f = fit(fftCanvas, fctx); fctx.clearRect(0, 0, f.w, f.h);
    const fx0 = 30, fy0 = 8, fw = f.w - fx0 - 8, fh = f.h - 30;
    grid(fctx, fx0, fy0, fw, fh, 8, 4);
    const db = v => Math.max(0, (20 * Math.log10(Math.max(1e-5, v / .64)) + 60) / 60);   // 0..1 over −60…0 dB
    const bwf = fw / 64;
    for (let k = 0; k < 64; k++) {
      const v = db(specS[k]); if (v <= 0) continue; const bh = v * fh;
      fctx.fillStyle = k === 0 ? COL.cyan : COL.orange; fctx.globalAlpha = k === 0 ? 1 : .85;
      fctx.fillRect(fx0 + k * bwf + 1, fy0 + fh - bh, Math.max(1, bwf - 2), bh);
    }
    fctx.globalAlpha = 1; fctx.fillStyle = COL.text; fctx.font = '500 9px JetBrains Mono, monospace'; fctx.textAlign = 'center';
    [1, 8, 16, 24, 32, 40, 48, 56, 64].forEach(k => fctx.fillText(k === 1 ? 'f₁' : String(k), fx0 + (k - .5) * bwf, f.h - 14));
    fctx.textAlign = 'left'; fctx.fillText('harmonic order · ' + (run ? (s.fe).toFixed(0) + ' Hz fundamental' : 'inverter idle · ' + s.mode.toLowerCase()), fx0, f.h - 2);
    fctx.textAlign = 'right'; fctx.fillText('0 dB', fx0 - 4, fy0 + 7); fctx.fillText('-60', fx0 - 4, fy0 + fh);
  }
  return { draw };
}
