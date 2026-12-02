# Progress

## Hands upgrade
- Review round 4: ADS eye relief 0.48 m with forearms entering from the lower corners; hands visible at the hip;
  tighter finger wrap, thumbs-forward on both hands, oval open glove cuffs with a lip, finer glove weave, olive wrinkled
  sleeves; support hand pivots at the wrist during mag work. Detailed timber benches + real corrugated roof geometry.
- **Anatomical gloved hands**: WebXR generic-hand skinned meshes (MIT), 25 joints each, posed with our own forward
  kinematics into a real thumbs-forward two-hand grip (high grip, index indexed along the frame, support fingers over the
  strong hand). Trigger finger blends onto the trigger when aiming/firing; support hand comes off during mag work.
  Glove cuffs + wrinkled sleeves angle down to the shoulders. Procedural hands remain as fallback.

## Graphics & QA round 3
- Mountains: procedural rock strata + gullies, slope colouring, lower near ridges, gentler haze.
- Range floor: 1.3 m gravel tile de-tiled with a rotated second sample, stronger normals, 600 scanned pebbles.
- Matte nitride slide (no more blue sky mirror); thinner fabric bench mat; 9 mm ammo boxes on the benches.
- Gloves: stronger weave, matte cuff straps, thinner sleeve hem. Grass lit naturally (no paper-white blades).
- Control panel moved out from behind the HUD; timber baffle hides the mover track; calmer roof; container castings fixed.
- Depth of field behind the gun in menu + inspect (world only, gun stays sharp).
- Trigger buffer respects the fire-rate cap and is cleared on pause / inspect / slide lock.

## Graphics & QA round 2
- Reviewer loop round 2 → 15 fixes: darker woven tactical gloves with knuckle pads + cuff straps, wrinkled sleeves; natural hip
  pose; slide no longer reads navy; mountains recoloured + smoother, dimmed at dusk/golden; desaturated ground; grass with
  correct lighting off the range floor; softer noon shadows; textured concrete pad; lighter lane partitions; container
  with locking bars + corner castings; soft-edged floodlight pools + lamp glare; bounce light under the shade roof;
  bullet holes oriented correctly on scanned rocks; readable panel labels; consistent double-feed instructions.
- A second trigger press during the slide cycle is buffered (fires as soon as the trigger resets) — caught by the e2e test.

## Graphics & QA round 1 (after owner asked for "GTA / CS level")
- **Automatic QA workflow**: `npm run qa` = build → `test/play.mjs` (20 real-input checks) → `test/qa.mjs` (12 fixed views,
  auto-flags console errors, blank / over- / under-exposed frames, fps < 50; writes `test/out/qa/report.md` + `sheet.png`).
  Project agent `.claude/agents/qa-reviewer.md` runs it and returns ranked visual + code defects; the main session fixes and loops.
- **25 CC0 photo-scanned models** (Poly Haven) via a new pipeline `tools/pack_models.mjs` (simplify + WebP + meshopt, ~6 MB total):
  Namaqualand boulders, rock clusters, stone scatter, sand rocks, Didelta shrubs, dry branches, quiver trees, dead trunks;
  props: concrete road barriers, crates, tyres, jerrycans, propane, generators, floor floodlights, utility box, cardboard;
  target props: scanned wine bottles and rusted tins on the prop table, scanned bag stacks at the pop-ups.
  Procedural blob rocks and saguaros removed (they clashed with the Namaqualand setting).
- 3200 wind-swayed dry grass tufts; aerial-perspective haze on the mountains (+ a nearer ridge layer, softer peaks).
- AgX tone mapping + a display grade pass (contrast, saturation, split-tone, vignette, grain); less double-counted ambient at noon.
- Bench mat no longer a black hole, roof metal toned down, floor-standing lane partitions, chalk lane ticks, coyote gloves.
- **Full code review from scratch → 20 fixes**: no per-shot terrain raycast hitch (height-field ray march), racking with an
  empty mag locks the slide (like a real Glock), double feed binds the mag until the slide is locked, inspect/strip fully
  blocks gun actions, trigger finger stays smooth, no shader recompiles after particle lulls, decal cap, alt-tab/pointer-lock
  error releases keys, audio suspends on pause, malfunction hint has its own line, colliders for downrange furniture,
  paper scoring counts line-touching holes, safer fallback if the pistol model fails.

## Phase 6 — Test + polish ✅
- **Code-review pass** (13 fixes): props shootable again after RESET PROPS, drill timer no longer driven by stray
  timeouts (cancel/restart safe, last hit ends the drill instantly), drills/physics freeze while paused, actions wait
  for the slide cycle, bullet holes stick to moving targets, held V can't lock the slide after a pause, FTF can't
  create an extra round, slide release refuses to feed into a double feed, recoil can't flip the camera, CONTROLS
  works from the menu, graphics-quality change resizes post-processing, small leaks, time of day is remembered.
- UI type switched to DIN-style faces (DIN on macOS, Bahnschrift on Windows) — range-signage look, no download.
- Mountains: 5× radial resolution (no more vertical smearing).
- `test/play.mjs`: end-to-end test that **double-clicks** the game (file://) and plays it with real mouse/keyboard input —
  20 checks (fire, ADS, mag drop, reload, checks, slide lock/release, hold-V lock, stovepipe drill, panel button,
  field strip, time of day, walking/collision, no page errors). All pass.
- Muzzle smoke puff + ejection-port wisp, recoil recovery tuned (82 %), favicon noise removed.
- 60 fps (vsync) at 1600×900 on Apple M-series with GTAO + bloom + SMAA while firing.
- `README.md` with controls; `CLAUDE.md` handoff notes updated.

## Phase 5 — HUD + menu ✅
- **Animated 3D main menu**: the pistol floats and turns over the bench at golden hour (occasional slide pull),
  camera parallax follows the mouse; START / SETTINGS / CONTROLS. Esc pauses (RESUME + settings).
- **Settings** (saved in the browser): mouse sensitivity, volume, malfunctions, show hands, graphics Low/Medium/High
  (shadow resolution, ambient occlusion, render scale).
- **HUD**: ammo `17 + 1` with round pips, status line (malfunction warnings stay up until cleared), crosshair that
  opens up while moving and hides in ADS, hitmarker (gold for steel), floating score pops (+10, X, A +5, BOTTLE…),
  drill timer, toasts, "E" prompt when looking at a panel button, inspect panel with strip step + parts list, H help.

## Phase 4 — Weapon logic + player ✅
- **Full-sim pistol** (`src/weapon.js`): real 17+1, slide locks back on the last round, reload keeps it locked,
  **manual slide release (V)**, dead trigger after a dry fire until the slide is racked, racking ejects a live round,
  **hold V** locks the slide open. Chamber check (C, press-check shows brass), mag check (Z, shows count).
- **Malfunctions** (toggle on the panel / settings, ≈1 in 40 shots): **stovepipe** & **failure to feed** → tap-rack (V);
  **double feed** → racking with the mag in doesn't help: lock slide (hold V), strip mag (X), reload (R), rack (V).
- Recoil: spring-damper on the gun + camera kick with ~70 % recovery; weapon sway lags the mouse, breathing, walk bob.
- ADS (RMB) lines the real sights up (front post level in the rear notch, POA = top of the front post), slight zoom.
- Casings eject from the port with physics and bounce/ring on the ground; dropped mags fall and stay.
- **Inspect (F)**: orbit the gun (drag), zoom (wheel), **field strip** step by step (E/Q), only when unloaded.
- **Gloved hands** fitted to the grip (thumbs-forward grip); trigger finger indexes along the frame and moves onto
  the trigger when aiming/firing; support hand comes off during mag work.
- Player: WASD, Shift sprint (gun lowers), Space jump, collisions with benches/posts/props, footsteps.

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
