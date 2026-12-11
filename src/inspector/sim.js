/* ---------------------------------------------------------------------
   Tiny powertrain state model driving the 3D flows, telemetry and scope.
   Illustrative 140 kW-class EV, 96S pack (~400 V), 4 pole-pair IPMSM.
   --------------------------------------------------------------------- */

const POLE_PAIRS = 4, P_MAX = 140e3, T_MAX = 320, R_PACK = 0.08, OCV = 409.8;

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
    } else { rpmT = 0; tqT = 0; }
    s.rpm = Math.max(0, lerp(s.rpm, rpmT, k));
    const w = s.rpm * 2 * Math.PI / 60;
    const tqLim = Math.min(T_MAX, w > 1 ? P_MAX / w : T_MAX);           // constant-power region
    s.tq = lerp(s.tq, Math.sign(tqT) * Math.min(Math.abs(tqT), tqLim), k);
    s.fe = s.rpm / 60 * POLE_PAIRS;
    s.kmh = s.rpm * 0.0131;
    s.iq = s.tq * 1.35;
    s.id = s.rpm > 4500 ? -40 - (s.rpm - 4500) / 28 : -0.25 * Math.abs(s.iq);
    s.m = s.mode === 'CHARGE' ? 0 : Math.min(1, 0.25 + s.rpm / 7400 * 0.78);
    s.strat = s.mode === 'CHARGE' ? 'IDLE' : s.m < 0.907 ? 'SVPWM' : s.m < 0.985 ? 'OVM' : '6-STEP';
    // DC side: motoring draws current (negative = discharge), regen / charge push it back
    const pMech = s.tq * w, eta = 0.93;
    s.power = s.mode === 'CHARGE' ? 38e3 : (pMech > 0 ? pMech / eta : pMech * eta);
    const iT = s.mode === 'CHARGE' ? 95 : -s.power / 398.4;
    s.ipack = lerp(s.ipack, iT, k);
    s.vpack = OCV + R_PACK * s.ipack;
    s.soc += s.ipack * s.vpack * dt / (72e3 * 3600) * 100 * 40;     // ×40 so it visibly moves
    s.soc = Math.max(10, Math.min(98, s.soc));
    s.tcell = lerp(s.tcell, 30 + Math.abs(s.ipack) / 34 + 0.3 * Math.sin(t * 0.2), dt * 0.3);
    s.dv = 10 + 3 * Math.sin(t * 0.13) + Math.abs(s.ipack) / 80;
    s.ripple = s.mode === 'CHARGE' ? 0.6 : 2.1 + Math.abs(s.ipack) / 55 + (s.strat === '6-STEP' ? 2.4 : s.strat === 'OVM' ? 1 : 0);
    s.busload = 60 + 3 * Math.sin(t * 0.7) + Math.random() * 1.2;
    s.fps = 2550 + 180 * Math.sin(t * 0.9) + Math.random() * 40;
    s.jit = 40 + 18 * Math.abs(Math.sin(t * 1.7)) + Math.random() * 6;
    s.cpu = 52 + 6 * Math.sin(t * 0.6) + Math.random() * 2;
    s.err = 6 * Math.sin(t * 1.3) + (Math.random() - 0.5) * 2;
  };
  return s;
}
