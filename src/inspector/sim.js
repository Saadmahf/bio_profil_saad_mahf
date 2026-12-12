/* ---------------------------------------------------------------------
   Tiny powertrain state model driving the 3D flows, telemetry and scope.
   Illustrative dual-motor EV (front PMSM + rear IPMSM e-axle, 2 × 150 kW),
   96S 14P pack (~400 V, 100 kWh). The motor state is the rear e-axle.
   --------------------------------------------------------------------- */

const POLE_PAIRS = 4, P_MAX = 150e3, T_MAX = 310, R_PACK = 0.08, OCV = 409.8;

export function createSim() {
  const s = {
    t: 0, mode: 'DRIVE', rpm: 3200, kmh: 0, tq: 0, id: 0, iq: 0, fe: 0, m: 0, strat: 'SVPWM',
    vpack: 398.4, ipack: -142.5, soc: 78.4, tcell: 34.2, dv: 11, busload: 62, fps: 2600,
    ripple: 4.6, jit: 42, cpu: 54, err: 0, power: 0
  };
  const lerp = (a, b, k) => a + (b - a) * k;

  s.step = function (dt) {
    s.t += dt; const t = s.t, k = Math.min(1, dt * 1.5);
    let rpmT, tqT;
    if (s.mode === 'DRIVE') {
      rpmT = 4200 + 3000 * Math.sin(t * 0.11) + 600 * Math.sin(t * 0.37);
      tqT = 150 + 45 * Math.sin(t * 0.5);
    } else if (s.mode === 'REGEN') {
      rpmT = 3800 + 2400 * Math.sin(t * 0.09);
      tqT = -95 - 25 * Math.sin(t * 0.6);
    } else { rpmT = 0; tqT = 0; }   // CHARGE, STANDBY, FAULT: vehicle at rest
    s.rpm = Math.max(0, lerp(s.rpm, rpmT, k));
    const w = s.rpm * 2 * Math.PI / 60;
    const tqLim = Math.min(T_MAX, w > 1 ? P_MAX / w : T_MAX);           // constant-power region
    s.tq = lerp(s.tq, Math.sign(tqT) * Math.min(Math.abs(tqT), tqLim), k);
    s.fe = s.rpm / 60 * POLE_PAIRS;
    s.kmh = s.rpm * 0.0131;
    s.iq = s.tq * 1.35;
    s.id = s.rpm > 4500 ? -40 - (s.rpm - 4500) / 28 : -0.25 * Math.abs(s.iq);
    const run = s.mode === 'DRIVE' || s.mode === 'REGEN';
    s.m = run ? Math.min(1, 0.25 + s.rpm / 7400 * 0.78) : 0;
    s.strat = !run ? 'IDLE' : s.m < 0.907 ? 'SVPWM' : s.m < 0.985 ? 'OVM' : '6-STEP';
    // DC side: motoring draws current (negative = discharge), regen / charge push it back
    const pMech = s.tq * w * 1.8, eta = 0.93;   // front axle adds ≈ 80 % of the rear torque
    s.power = s.mode === 'CHARGE' ? 11e3 : s.mode === 'STANDBY' ? 300 : s.mode === 'FAULT' ? 0 : (pMech > 0 ? pMech / eta : pMech * eta);
    const iT = s.mode === 'CHARGE' ? 27.5 : s.mode === 'FAULT' ? 0 : -s.power / 398.4;   // CHARGE: 11 kW OBC; STANDBY: DC/DC keep-alive; FAULT: contactors open
    s.ipack = lerp(s.ipack, iT, k);
    s.vpack = OCV + R_PACK * s.ipack;
    s.soc += s.ipack * s.vpack * dt / (100e3 * 3600) * 100 * 40;     // ×40 so it visibly moves
    s.soc = Math.max(10, Math.min(98, s.soc));
    s.tcell = lerp(s.tcell, 30 + Math.abs(s.ipack) / 34 + 0.3 * Math.sin(t * 0.2), dt * 0.3);
    s.dv = 10 + 3 * Math.sin(t * 0.13) + Math.abs(s.ipack) / 80;
    s.ripple = !run ? (s.mode === 'CHARGE' ? 0.6 : 0.1) : 2.1 + Math.abs(s.ipack) / 55 + (s.strat === '6-STEP' ? 2.4 : s.strat === 'OVM' ? 1 : 0);
    s.busload = 60 + 3 * Math.sin(t * 0.7) + Math.random() * 1.2;
    s.fps = 2550 + 180 * Math.sin(t * 0.9) + Math.random() * 40;
    s.jit = 40 + 18 * Math.abs(Math.sin(t * 1.7)) + Math.random() * 6;
    s.cpu = 52 + 6 * Math.sin(t * 0.6) + Math.random() * 2;
    s.err = 6 * Math.sin(t * 1.3) + (Math.random() - 0.5) * 2;
  };
  return s;
}
