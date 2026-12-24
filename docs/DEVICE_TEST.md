# Device compatibility / سازگاری دستگاه

Target devices: HP Intel HD 630 (Edge/Chrome), Galaxy A16 (Android 16), Redmi 10 2022 (Android 11). No physical device results yet.

## Run locally

Node 22 recommended. Run npm install, npm test, npm run build, npm run budget, then npm run preview -- --host 0.0.0.0. On a trusted LAN open the printed network URL on each phone; Windows firewall may require permission. Do not expose the preview to the public internet. Append ?debug=1 for local metrics.

## Test matrix

- Cold and warm load, with debug off first; record navigation load and approximate FPS separately with debug on.
- Both languages and RTL/LTR; widths 320, 360, 390, 768 and desktop; check overflow and readable controls.
- Open/close all 12 demos, exercise primary interactions, switch desktop/mobile preview, test Escape/back behavior.
- Scroll away from entrance, open demo, switch tabs; verify engine pause and resume. Test reduced motion.
- PULSE: start timer, background for longer than deadline, return and verify zero; close/reopen.
- Record browser/version, device, connection, observed FPS/load, defects and pass/fail. Target 60 FPS on 60 Hz devices, investigate sustained below 45; no guarantee.

## Results

| Device | Browser | Cold load | Warm load | FPS | Result |
|---|---|---|---|---|---|
| HP | Pending | — | — | — | Pending |
| Galaxy A16 | Pending | — | — | — | Pending |
| Redmi 10 | Pending | — | — | — | Pending |
