/* ---------------------------------------------------------------------
   Inspector data: the six inspectable EV sub-assemblies, their callouts,
   live metrics and links to the matching portfolio project pages.
   All values are illustrative engineering values for a concept dual-motor
   EV (simulated in sim.js) — no OEM data, no measurements.
   --------------------------------------------------------------------- */

export const STATE_LABEL = { DRIVE: 'DISCHARGE · MOTORING', REGEN: 'REGENERATION', CHARGE: 'AC CHARGING', STANDBY: 'STANDBY · HV OFF', FAULT: 'FAULT · CONTACTORS OPEN' };
const contactors = s => ({ DRIVE: 'MAIN CLOSED', REGEN: 'MAIN CLOSED', CHARGE: 'CHARGE PATH', STANDBY: 'OPEN', FAULT: 'OPENED BY BMS' })[s.mode];
const run = s => s.mode === 'DRIVE' || s.mode === 'REGEN';
const ia = s => Math.hypot(s.id, s.iq);
const P = (href, label) => ({ href: 'projects/' + href + '.html', label });

/** Small line icons (24 × 24, stroke = currentColor). */
export const ICONS = {
  battery: '<rect x="3" y="7" width="16" height="10" rx="1.5"/><path d="M21 10v4M7 10v4M11 10v4M15 10v4"/>',
  chip: '<rect x="7" y="7" width="10" height="10" rx="1"/><path d="M9 3v4M12 3v4M15 3v4M9 17v4M12 17v4M15 17v4M3 9h4M3 12h4M3 15h4M17 9h4M17 12h4M17 15h4"/>',
  bolt: '<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/><circle cx="12" cy="12" r="6.6"/>',
  axle: '<circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="12" r="2.5"/><path d="M7.5 12h3M13.5 12h3"/><rect x="10.5" y="9" width="3" height="6" rx=".6"/><path d="M5 7v2.5M19 7v2.5M5 14.5V17M19 14.5V17"/>',
  spring: '<path d="M12 2v3M12 19v3M7 5h10M7 19h10M8 8l8-1.5M8 11l8-1.5M8 14l8-1.5M8 17l8-1.5"/>'
};

/**
 * Inspectable components. `metrics(s)` → rows [label, value, tone] refreshed live from the sim.
 * Layout boxes live in a virtual 1180 × 720 frame (see main.js): [x, y, w] + grow direction.
 */
export const COMPONENTS = {
  bms: {
    name: 'BMS', sub: 'Battery Management System', code: 'T.03', icon: 'chip', group: 'HV battery & BMS',
    desc: 'Thermal control and active balancing of the 96S cells, CAN-FD monitoring, safety-contactor management.',
    metrics: s => [['SOC | SOH', s.soc.toFixed(1) + ' % | 98.5 %', 'cy'], ['Contactors', contactors(s), s.mode === 'FAULT' ? 'bad' : 'ok'], ['Max cell temp', s.tcell.toFixed(1) + ' °C', 'cy'], ['Cell ΔV', s.dv.toFixed(0) + ' mV', ''], ['Bus', 'CAN-FD 500 k / 5 M', '']],
    links: [P('bms', 'BMS supervisor'), P('bms-hil', 'BMS HIL bench'), P('can-lab', 'CAN-FD lab')],
    box: [400, 140, 214], grow: 'd', align: 'l'
  },
  pim: {
    name: 'INVERTER / PIM', sub: 'SVPWM 12 kHz · 6-step', code: 'T.04', icon: 'bolt', group: 'Powertrain & e-Axle',
    desc: 'Power Integration Module: three-phase DC/AC conversion, SiC gate drive, phase-current control; switches to six-step at the voltage limit.',
    sub2: s => (s.strat === 'IDLE' ? 'gates off' : s.strat === '6-STEP' ? '6-step · 6·f_e' : s.strat + ' 12 kHz') + ' · 6-step',
    metrics: s => [['Modulation', run(s) ? s.strat + ' · M ' + s.m.toFixed(2) : 'IDLE', 'cy'], ['DC input', s.vpack.toFixed(1) + ' V', ''], ['AC output', run(s) ? `${s.fe.toFixed(0)} Hz · ${ia(s).toFixed(0)} A pk` : '—', ''], ['DC-link ripple', s.ripple.toFixed(2) + ' V pk-pk', 'cy'], ['Rating', '150 kW peak (rear)', '']],
    links: [P('six-step', 'Six-step PMSM drive'), P('power-lab', 'Power electronics'), P('hv-validation', 'HV validation')],
    box: [1002, 128, 166], grow: 'd', align: 'r'
  },
  fpt: {
    name: 'Powertrain', sub: 'Electric Motor & Reduction Gear', code: 'T.01', icon: 'gear', group: 'Powertrain & e-Axle',
    desc: 'Front electric drive: PMSM with single-speed reduction gear and differential, own inverter, half-shafts to the front wheels.',
    metrics: s => [['Motor', 'PMSM · FOC · 150 kW', ''], ['Speed', (run(s) ? s.rpm * .98 : 0).toFixed(0) + ' rpm', 'cy'], ['Torque', (run(s) ? s.tq * .8 : 0).toFixed(0) + ' Nm', 'cy'], ['Gear ratio', '9.5 : 1', ''], ['Torque split', run(s) ? (s.mode === 'REGEN' ? '45 / 55 regen' : '45 / 55 F/R') : '—', '']],
    links: [P('motor-lab', 'IPMSM control lab'), P('ev-twin', 'EV digital twin')],
    box: [64, 282, 158], grow: 'd', align: 'l'
  },
  eax: {
    name: 'e-Axle', sub: 'Electric Drive Unit', code: 'T.04', icon: 'axle', group: 'Powertrain & e-Axle',
    desc: 'Rear electric drive unit: IPMSM, reduction gear and differential in one housing, fed by the PIM. Flux weakening above base speed.',
    metrics: s => [['Machine', 'IPMSM · 4 pole pairs', ''], ['Speed', s.rpm.toFixed(0) + ' rpm', 'cy'], ['Torque', s.tq.toFixed(0) + ' Nm', 'cy'], ['i_d / i_q', `${s.id.toFixed(0)} / ${s.iq.toFixed(0)} A`, ''], ['Region', !run(s) ? 'idle' : s.rpm > 4500 ? 'FLUX WEAKENING' : 'MTPA', 'cy']],
    links: [P('motor-lab', 'IPMSM control lab'), P('six-step', 'Six-step drive'), P('rnd', 'R&D 2026')],
    box: [1008, 388, 150], grow: 'd', align: 'r'
  },
  bat: {
    name: 'HV BATTERY', sub: '96S 14P · 400 V · T.03', code: 'T.02', icon: 'battery', group: 'HV battery & BMS',
    desc: 'Structural pack: 18 modules on a liquid-cooled tray, copper busbars, front and rear HV outlets with contactors and pyro fuse.',
    metrics: s => [['Pack voltage', s.vpack.toFixed(1) + ' V', 'cy'], ['Pack current', s.ipack.toFixed(1) + ' A', ''], ['Power', (s.vpack * s.ipack / 1000).toFixed(1) + ' kW', 'cy'], ['Energy', '100 kWh · 280 Ah', ''], ['Insulation', s.mode === 'FAULT' ? '< 100 kΩ · FAULT' : '> 500 kΩ', s.mode === 'FAULT' ? 'bad' : 'ok']],
    links: [P('hv-validation', 'HV validation lab'), P('ev-twin', 'EV digital twin'), P('thermal', 'Thermal exchanger')],
    box: [800, 502, 160], grow: 'u', align: 'r'
  },
  sus: {
    name: 'Suspension', sub: 'Adaptive Control', code: 'T.07', icon: 'spring', group: 'Chassis & suspension',
    desc: 'Four corners with coil springs over adaptive dampers and lower wishbones; damping set by the chassis controller from ride-height and speed.',
    metrics: s => [['Layout', 'MacPherson F · multi-link R', ''], ['Damping', run(s) ? (s.kmh > 90 ? 'SPORT · firm' : 'COMFORT') : 'PARK', 'cy'], ['Vehicle speed', s.kmh.toFixed(0) + ' km/h', 'cy'], ['Ride height', run(s) && s.kmh > 110 ? '−15 mm (aero)' : 'nominal', '']],
    links: [P('ev-twin', 'EV digital twin'), P('rnd', 'R&D 2026')],
    box: [232, 566, 150], grow: 'u', align: 'l'
  }
};

export const ORDER = ['bms', 'pim', 'fpt', 'eax', 'bat', 'sus'];

/** Vehicle overview (concept targets, illustrative). */
export const OVERVIEW = [['Range', '600 km'], ['Power', '300 kW'], ['0 – 100 km/h', '4.5 s'], ['Battery', '100 kWh']];

export const FILTER_LABEL = { all: 'ALL SYSTEMS', hv: 'HV BATTERY & BMS', pt: 'POWERTRAIN & e-AXLE', ch: 'CHASSIS & SUSPENSION' };
