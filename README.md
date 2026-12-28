# Saad Mahfoudi: EV engineering lab and portfolio

A static site for GitHub Pages: no backend. Only the 3D inspector has a build step; its built bundle is committed, so Pages serves it as is. Every simulation runs in the browser.

```
index.html                     home: mini twin, career architectures, labs hub, vehicle map, skills, contact
projects/ev-twin.html          EV digital twin: PMSM + BMS integration, CAN, DC-bus FFT
projects/motor-lab.html        IPMSM lab: SPWM / SVPWM / six-step, DC-bus utilisation control, FOC speed loop
projects/hv-validation.html    HV validation method: acquisition, ripple/FFT, strategy comparison, C_link sizing, Bode
projects/can-lab.html          NGE: CAN / CAN FD encoder (ISO 11898-1), PIO TX/RX path, bit timing, PCB
projects/thermal.html          Heat exchanger: nonlinear model, state feedback, observer, Takagi–Sugeno
projects/power-lab.html        buck, rectifier, VSI, BMS PCB, IPMSM FOC (Simulink), ADAS
projects/bms.html              BMS supervisor (Stateflow chart + logged run replay)
projects/six-step.html         Six-step PMSM Simulink results (Kwon, Kim & Sul)
projects/bms-hil.html          L.06 BMS hardware-in-the-loop bench: PIC firmware, PC plant, fault injection, automated tests
projects/rnd.html              R&D 2026: DC-link estimator, SSCC, RL tuning, sensorless IPMSM, validation platform, OBC
projects/module-tester.html     48 V / 50 A battery module tester board, interactive KiCad 3D
projects/cell-tester.html       20 A lithium cell tester board, interactive KiCad 3D
projects/dc-link.html           DC-Link Capacitor Estimator, screenshots
projects/obc-lab.html           7.4 kW on-board charger lab (French)
assets/js/board.js              3D board viewer (three.js), source in src/board/main.js
assets/models/                  KiCad 3D exports and board textures
src/inspector/*.js             hero: EV-ARCH / REV 4 · 3D inspector (three.js scene, sim, scope/FFT, UI)
assets/img/ev-xray-hero.jpg     hero render of the transparent EV (wheels, flows, cards animated over it)
assets/js/inspector.bundle.js  built bundle of src/inspector (npm i && npm run build:inspector)
assets/css/inspector.css       inspector styles (always-dark instrument panel)
assets/js/lab/core.js          physics: IPMSM, MTPA/flux weakening, modulators, waveform synthesis, DC link, FFT
assets/js/lab/sim.js           powertrain + battery + BMS + VCU + drive cycles
assets/js/lab/ui.js            Scope, Spectrum, Arch (interactive diagrams), Car, Motor, Roll
assets/js/lab/mod.js           SPWM / SVPWM / six-step visualisers
assets/js/lab/can.js           CAN / CAN FD frame encoder
assets/js/lab/rig.js           shared manual/automatic control panel
assets/js/lab/page-*.js        page scripts
assets/js/page-bms-hil.js      HIL bench simulation (plant + 10 ms firmware state machine)
assets/data/                   data exported from the MATLAB projects and the thermal gains
```

All numbers in the simulations are illustrative engineering values. No OEM data or limits are used.

Live site: https://saadmahf.github.io/bio_profil_saad_mahf/

## Credits

Hero vehicle: concept EV X-ray render supplied by the author; all overlays, animations and values are generated in code (simulated, illustrative).
