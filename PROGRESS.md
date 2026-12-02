# Progress

## Phase 3 — Targets & props ✅  (temporary controls: click = shoot from screen center, **E** = press a panel button)
- **Paper bullseye** on a motorized rail carrier (5/7/10/15/25 m, motor sound), bullet holes, ring scoring incl. X.
- **Steel gongs** (3 at 15 m, 2 at 25 m) swinging on chains as real pendulums, distance-delayed ping, paint marks.
- **6-plate popper rack** at 10 m: plates fall back on hit, clang, "rack cleared".
- **5 pop-up silhouettes** behind sandbags + **timed pop-up drill** (random start delay, random order, 2.6 s exposure,
  A/C/D zone scoring, buzzer + summary).
- **Lateral steel mover** at 30 m.
- **Prop table** at 8 m: glass bottles shatter, cans take holes and hop with physics, melons burst.
- **Control panel** next to the bench: 9 buttons (DIST−, DIST+, NEW PAPER, POPUP DRILL, RESET STEEL, MOVER,
  RESET PROPS, TIME OF DAY, MALFUNCTIONS) + green LCD display with score, distance, drill result.
- Surface impacts everywhere else: sand dust, wood splinters, metal sparks + ricochets, cactus pulp.

## Phase 2 — World ✅  (open `index.html`, click to look around, WASD to walk, **T** cycles time of day)
- Desert range terrain: flat gravel range (x ±28, z −60..15), berms on 3 sides, wind-shaped dunes beyond, distant mountain ring.
- Sky with clouds + **3 times of day** (Noon / Golden hour / Dusk with 4 floodlights), each lit by a CC0 Poly Haven
  Namaqualand HDRI (rotated so the HDRI sun matches the real sun), fog/haze per time of day.
- Firing line: corrugated shade roof, concrete pad, 3 benches with mats + ammo cans, lane partitions,
  distance signs (5–50 m) + ground lines, red firing line, range-rules board, wind flag (cloth sim follows the wind).
- Props: shipping container, water tank, barrels (CC0), dead quiver trees (CC0 scan), saguaro cacti, 190 rocks.
- Living environment: drifting dust motes, rolling tumbleweeds (shootable), circling vultures, wind + bird ambience.
- Post-processing: GTAO ambient occlusion, bloom, SMAA, ACES; the gun renders in its **own viewmodel pass**
  (own depth + own shadow light) so it never clips into walls. 60 fps on Apple M-series at 1600×900.

## Latest — Realistic Glock (before Phase 2)
- **New: realistic pistol** (`src/glock.js`): free CGTrader G17 model skinned onto the existing animated rig.
  Barrel, takedown lever, slide stop split out of the frame mesh so the slide racks, the barrel tilts (Browning),
  the mag drops, the trigger pivots and the 6-step field strip all work with the real model. Procedural pistol is the fallback.
- Trademark text removed from all textures (`tools/clean_textures.py`).
- `viewer.html` now uses the realistic model and **opens by double-click** (sliders: slide, trigger, mag, field strip, malfunctions).
- Free CC0 assets downloaded for the range (`tools/fetch_assets.py`, credits in `assets/CREDITS.md`).

## Phase 1 — done
Procedural pistol, synthesized audio, light physics, effects, canvas textures.
