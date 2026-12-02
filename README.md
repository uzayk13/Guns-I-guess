# Fun Gun — Desert Range

A realistic pistol playground in the browser (Three.js). Outdoor desert shooting range, full-sim handling
of a generic 9 mm striker pistol, steel, paper, pop-ups and things that break.

## Play
**Double-click `index.html`.** That's it — no server, no internet (everything is bundled into `game.js`).
Click **START SHOOTING**, then the mouse aims. (Also works via `python3 -m http.server 8000` → http://localhost:8000/.)

`viewer.html` (also double-click) is a model viewer with sliders for slide / trigger / magazine / field strip.

## Controls
| Key | Action |
|---|---|
| **LMB** | Fire |
| **RMB** (hold) | Aim down the sights |
| **R** | Reload (drops the current mag, inserts a full one) |
| **X** | Drop magazine |
| **V** | Rack the slide · release a locked slide · clear a malfunction |
| **V** (hold) | Lock the slide open |
| **C** | Chamber check (press-check) |
| **Z** | Magazine check |
| **F** | Inspect mode — drag to orbit, wheel to zoom, **E / Q** field-strip steps (unload first) |
| **E** | Press the control-panel button you're looking at |
| **WASD / Shift / Space** | Move / sprint / jump |
| **T** | Cycle time of day (Noon · Golden hour · Dusk) |
| **H** | Controls overlay |
| **Esc** | Pause / settings |

### It behaves like the real thing
- 17 + 1. The slide **locks back on the last round**; after a reload it stays locked until you **release it (V)**.
- After a dry fire the trigger is dead until you cycle the slide. Racking a loaded gun ejects a live round.
- **Malfunctions** (turn on in Settings or with the panel's MALFUNCTIONS button, ≈1 in 40 shots):
  - *Stovepipe* / *failure to feed* → tap-rack: **V**
  - *Double feed* → racking won't fix it: lock the slide (**hold V**), strip the mag (**X**), reload (**R**), rack (**V**)

### The range
Control panel next to your bench: `DIST− / DIST+` (paper carrier 5–25 m), `NEW PAPER`, `POPUP DRILL`
(timed, random order, A/C/D scoring), `RESET STEEL`, `MOVER`, `RESET PROPS`, `TIME OF DAY`, `MALFUNCTIONS`.
Downrange: paper bullseye (rings + X), hanging steel gongs (15 m / 25 m), 6-plate popper rack, five pop-up
silhouettes, a lateral steel mover at 30 m, and a table of bottles, cans and melons. Tumbleweeds are shootable too.

## Build
```bash
npm install
npm run build      # -> game.js   (npm run all also rebuilds viewer.js + pistol-preview.js)
```
Tests: `node test/play.mjs` (end-to-end with real input over file://), `node test/shot.mjs <page> <out.png>` (screenshots).

## Credits
Free assets only — see [`assets/CREDITS.md`](assets/CREDITS.md) (CGTrader free pistol model, Poly Haven CC0 HDRIs,
textures and models). Sounds are synthesized in code.
