/* ---------------------------------------------------------------------
   Inspector data: components, domains (T.01–T.08), telemetry definitions.
   All values are illustrative engineering values — no OEM data.
   --------------------------------------------------------------------- */

/** Component ids used across the scene, labels, tooltips and domains. */
export const COMPONENTS = {
  bat: {
    name: 'HV BATTERY', code: 'High Voltage Battery Pack · 96S 14P · 400 V class · 72 kWh',
    desc: 'Modular Li-ion cells in a structural, crash-tested housing, joined by high-power busbars.',
    domain: 'T02', callout: { at: [-1.05, .95], lines: () => ['96S 14P · 400 V class · 72 kWh'] },
    params: s => [['Pack voltage', s.vpack.toFixed(1) + ' V'], ['Pack current', s.ipack.toFixed(1) + ' A'], ['SOC', s.soc.toFixed(1) + ' %']]
  },
  bms: {
    name: 'BMS', code: 'Battery Management System · T.03',
    desc: 'Thermal control and active balancing of the 96S cells, CAN-FD monitoring, safety-contactor management.',
    domain: 'T03', accent: true, callout: { at: [-1.1, -.72], lines: s => [`<em>ACTIVE</em> · SOC ${s.soc.toFixed(1)} %`, 'SOH 96.2 %', 'CONTACTORS: ' + (s.mode === 'CHARGE' ? 'CHARGE PATH' : 'CLOSED')] },
    params: s => [['SOC | SOH', s.soc.toFixed(1) + ' % | 96.2 %'], ['Contactors', s.mode === 'CHARGE' ? 'CHARGE PATH CLOSED' : 'MAIN CLOSED'], ['Max cell temp', s.tcell.toFixed(1) + ' °C']]
  },
  vcu: {
    name: 'VCU', code: 'Vehicle Control Unit · 32-bit automotive MCU',
    desc: 'Supervises the whole traction chain: torque management and energy arbitration. Master node of the CAN-FD network.',
    domain: 'T05', callout: { at: [.15, -1.25], lines: () => ['MASTER CONTROLLER'] },
    params: s => [['Vehicle state', s.mode === 'CHARGE' ? 'CHARGING' : 'READY · ' + s.mode], ['Torque request', s.tq.toFixed(0) + ' Nm'], ['Task cycle', '10 ms']]
  },
  can: {
    name: 'CAN / CAN-FD', code: 'VCU · BMS · MCU',
    desc: 'Arbitration at 500 kbit/s, data phase at 5 Mbit/s. Carries torque commands, power limits and diagnostics.',
    domain: 'T06', callout: { at: [-.55, -1.25], lines: s => ['VCU · BMS · MCU · ' + s.busload.toFixed(0) + ' %'] },
    params: s => [['Bus load', s.busload.toFixed(0) + ' %'], ['Frames / s', s.fps.toFixed(0)], ['Error frames', '0']]
  },
  pim: {
    name: 'INVERTER / PIM', code: 'Power Integration Module · SVPWM 12 kHz · 6-step',
    desc: 'Three-phase DC/AC conversion, IGBT / SiC gate drive and phase-current control.',
    domain: 'T04', callout: { at: [1.05, -1.05], lines: s => [(s.strat === '6-STEP' ? '6-STEP' : s.strat + ' 12 kHz') + ' · 6-step'] },
    params: s => [['Modulation', s.strat + ' · M ' + s.m.toFixed(2)], ['Switching freq.', s.strat === '6-STEP' ? '6 × f_e' : '12 kHz'], ['DC-link ripple', s.ripple.toFixed(2) + ' V pk-pk']]
  },
  mot: {
    name: 'IPMSM', code: 'Interior Permanent Magnet Synchronous Motor · FOC · 140 kW',
    desc: 'Permanent-magnet traction motor, 310 Nm peak torque, flux weakening at high speed.',
    domain: 'T04', callout: { at: [1.05, .95], lines: s => ['FOC · 140 kW · FLUX WEAKENING', s.rpm.toFixed(0) + ' rpm · ' + s.tq.toFixed(0) + ' Nm'] },
    params: s => [['Speed', s.rpm.toFixed(0) + ' rpm'], ['Torque', s.tq.toFixed(0) + ' Nm'], ['i_d / i_q', `${s.id.toFixed(0)} / ${s.iq.toFixed(0)} A`]]
  }
};

/** Gauge row: [label, value(s), unit/status(s), fraction(s) 0..1, colour key] */
const g = (label, val, status, frac, col) => ({ label, val, status, frac, col });

/** Domains T.01 – T.08: what lights up in 3D and what the telemetry panel shows. */
export const DOMAINS = [
  { id: 'T01', name: 'EV POWERTRAIN', status: 'POWERTRAIN ACTIVE', comps: ['bat', 'pim', 'mot'], flows: ['hv', 'ph'],
    tele: [
      g('Battery power', s => (s.vpack * s.ipack / 1000).toFixed(1) + ' kW', s => s.ipack < 0 ? 'DISCHARGE' : 'CHARGE / REGEN', s => Math.abs(s.vpack * s.ipack) / 140000, 'hv'),
      g('Motor speed', s => s.rpm.toFixed(0) + ' rpm', s => s.rpm > 4500 ? 'FLUX WEAKENING' : 'MTPA', s => s.rpm / 12000, 'sig'),
      g('Motor torque', s => s.tq.toFixed(0) + ' Nm', () => 'FOC', s => Math.abs(s.tq) / 320, 'sig'),
      g('Vehicle speed', s => s.kmh.toFixed(0) + ' km/h', () => 'DRIVE CYCLE', s => s.kmh / 180, 'vio')] },
  { id: 'T02', name: 'HV VALIDATION', status: 'HV CHECK ACTIVE', comps: ['bat', 'pim'], flows: ['hv'],
    tele: [
      g('DC-link voltage', s => s.vpack.toFixed(1) + ' V', () => 'WITHIN WINDOW', s => (s.vpack - 300) / 150, 'hv'),
      g('DC-link ripple', s => s.ripple.toFixed(2) + ' V pk-pk', s => s.ripple < 6 ? 'PASS' : 'CHECK', s => s.ripple / 12, 'sig'),
      g('Dominant harmonic', s => (s.fe * 6 / 1000).toFixed(2) + ' kHz', () => '6 · f_e', s => s.fe * 6 / 4000, 'sig'),
      g('Insulation', () => '> 500 kΩ', () => 'NOMINAL', () => .9, 'vio')] },
  { id: 'T03', name: 'BMS', status: 'BMS ACTIVE', comps: ['bat', 'bms'], flows: ['hv', 'can'],
    tele: [
      g('Pack voltage', s => s.vpack.toFixed(1) + ' V', () => '96S', s => (s.vpack - 300) / 150, 'hv'),
      g('Max cell temp', s => s.tcell.toFixed(1) + ' °C', s => s.tcell < 45 ? 'NOMINAL' : 'DERATE', s => s.tcell / 60, 'sig'),
      g('Current', s => s.ipack.toFixed(1) + ' A', s => s.ipack < 0 ? 'DISCHARGE' : 'CHARGE', s => Math.abs(s.ipack) / 400, 'hv'),
      g('CAN bus load', s => s.busload.toFixed(0) + ' %', () => 'CAN-FD 5 Mbps', s => s.busload / 100, 'vio')] },
  { id: 'T04', name: 'IPMSM CONTROL', status: 'FOC ACTIVE', comps: ['pim', 'mot'], flows: ['ph'],
    tele: [
      g('Speed', s => s.rpm.toFixed(0) + ' rpm', s => s.rpm > 4500 ? 'FLUX WEAKENING' : 'MTPA', s => s.rpm / 12000, 'sig'),
      g('i_d / i_q', s => `${s.id.toFixed(0)} / ${s.iq.toFixed(0)} A`, () => 'CURRENT LOOP', s => Math.abs(s.iq) / 450, 'sig'),
      g('Modulation', s => s.strat, s => 'M = ' + s.m.toFixed(2), s => s.m / 1.1, 'hv'),
      g('Electrical freq.', s => s.fe.toFixed(0) + ' Hz', () => '4 POLE PAIRS', s => s.fe / 800, 'vio')] },
  { id: 'T05', name: 'EMBEDDED C', status: 'FIRMWARE ACTIVE', comps: ['bms', 'vcu'], flows: ['can'],
    tele: [
      g('Main task', () => '10 ms', s => 'jitter ' + s.jit.toFixed(0) + ' µs', s => s.jit / 200, 'sig'),
      g('CPU load', s => s.cpu.toFixed(0) + ' %', () => 'NOMINAL', s => s.cpu / 100, 'hv'),
      g('Flash / RAM', () => '61 % / 48 %', () => 'BUILD OK', () => .61, 'vio'),
      g('Watchdog', () => 'SERVICED', () => 'NO RESET', () => 1, 'sig')] },
  { id: 'T06', name: 'CAN / CAN-FD', status: 'BUS ACTIVE', comps: ['vcu', 'bms', 'pim', 'can'], flows: ['can'],
    tele: [
      g('Bus load', s => s.busload.toFixed(0) + ' %', () => 'CAN-FD', s => s.busload / 100, 'vio'),
      g('Bit rate', () => '500 k / 5 M', () => 'ARB / DATA', () => .5, 'sig'),
      g('Frames / s', s => s.fps.toFixed(0), () => '3 NODES', s => s.fps / 4000, 'sig'),
      g('Error frames', () => '0', () => 'ERROR ACTIVE', () => 0, 'hv')] },
  { id: 'T07', name: 'CONTROL SYSTEMS', status: 'LOOPS ACTIVE', comps: ['vcu', 'pim', 'mot'], flows: ['ph', 'can'],
    tele: [
      g('Speed error', s => s.err.toFixed(1) + ' rpm', () => 'PI SPEED LOOP', s => Math.abs(s.err) / 50, 'sig'),
      g('Current loop BW', () => '1.2 kHz', () => 'PI d/q', () => .6, 'sig'),
      g('Torque tracking', s => s.tq.toFixed(0) + ' Nm', () => 'TRACKING', s => Math.abs(s.tq) / 320, 'hv'),
      g('Voltage limit', s => (s.m * 100 / 1.1).toFixed(0) + ' %', () => 'POLAR LIMITER', s => s.m / 1.1, 'vio')] },
  { id: 'T08', name: 'MATLAB / SIMULINK', status: 'MODEL SYNC', comps: ['bat', 'bms', 'vcu', 'can', 'pim', 'mot'], flows: ['hv', 'ph', 'can'],
    tele: [
      g('Solver step', () => '50 µs', () => 'FIXED STEP', () => .5, 'sig'),
      g('Sim time', s => s.t.toFixed(1) + ' s', () => 'RUNNING', s => (s.t % 60) / 60, 'hv'),
      g('Logged signals', () => '741', () => 'TO DASHBOARD', () => .74, 'vio'),
      g('Model', () => 'EV powertrain', () => 'MIL', () => 1, 'sig')] }
];

export const DOMAIN_BY_ID = Object.fromEntries(DOMAINS.map(d => [d.id, d]));
