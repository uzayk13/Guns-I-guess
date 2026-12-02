# Fun Gun — Desert Range Gun Playground

Project brief and handoff notes for Claude Code. Read this first, then continue the roadmap.

## Owner's decisions (from the interview — do not re-ask)
| Topic | Decision |
|---|---|
| Tech | Three.js web app, bundled with esbuild into one `game.js`; opening `index.html` by double-click must work (no server, no CDN at runtime) |
| Models | Hybrid: pistol is procedural (separate moving parts). Range props procedural; free CC0 models allowed if they look better |
| Camera | First-person walk around the range + **inspect mode** (orbit the gun up close) |
| Features v1 | ADS + recoil + sounds · shell ejection + bullet holes · targets, scoring + timer · field strip / exploded view |
| Setting | **Outdoor desert range** |
| "3D interactive background" | ALL of: destructible props (bottles, cans, melons) · animated 3D main menu · interactive range objects (control panel buttons) · living environment (dust, flag, tumbleweeds, birds, ambient wind) |
| Realism | **Full sim**: real 17+1, slide lock on empty, manual slide release, chamber checks, malfunctions (stovepipe, failure to feed, double feed) and clearing drills |
| Scope | **Working Glock only for now.** Architect for more weapons + attachments later (owner will give a heads-up) |
| Branding | Generic Glock-style pistol, no trademark logos/text on the model |

## Status
**Phases 1–6 done** (see `PROGRESS.md` for the feature list, `QUESTIONS.md` for calls made without asking).
Module map (`src/`):
- `glock.js` — realistic pistol: embedded FBX parsed at runtime, parts split by connected components, skinned onto the
  `pistol.js` rig (same `state`/`update()`/`STRIP`). `pistol.js` = procedural rig + fallback model. `hands.js` = gloved hands.
- `weapon.js` — full-sim state machine + viewmodel animation (timeline queue). `player.js` — FPS controller.
- `world.js` — terrain/berms/dunes, sky + 3 times of day (HDRI env), structures, living environment.
- `targets.js` — paper carrier, gongs, poppers, pop-ups + drill, mover, props, control panel. `impacts.js` — surface hits.
- `post.js` — world pass → GTAO → viewmodel pass (own depth) → bloom → SMAA → output. Particles live on layer 2 (excluded from AO).
- `hud.js`, `menu.js`, `main.js` (modes menu/play/pause, input, loop). `effects.js`, `phys.js`, `audio.js`, `textures.js` from phase 1.
Assets: `assets/glock/web/*` (cleaned textures, `tools/clean_textures.py`), `assets/ph/*` (Poly Haven CC0, `tools/fetch_assets.py`).
Everything is imported into the bundle (esbuild binary/dataurl loaders) so `index.html` works from file://.

## Realism upgrade — ALL FREE (owner's top priority: the gun must look realistic)
Budget is $0. Use only free assets; check each license (prefer CC0) and record source + license in `assets/CREDITS.md`.
1. **Pistol model** — free CGTrader Glock 17 with separated animatable parts + 4K PBR textures:
   https://www.cgtrader.com/free-3d-models/military/gun/military-free-glock-pistol
   ✅ Downloaded and inspected: see `assets/glock/README.md` (parts, scale, texture hookup) and `assets/glock/preview.png`. Do this FIRST, before the range.
   - Convert FBX → GLB with Blender CLI (`brew install --cask blender`; script in `tools/fbx2glb.py`), Draco/KTX2 compress, keep textures ≤2K for the web build (4K for inspect mode optional).
   - Map its objects (slide, frame, barrel, mag, trigger, slide stop, spring…) onto the existing `pistol.js` part groups / `state` / `STRIP` system, fix pivots, scale to meters, align sights to `SIGHT_Y` for ADS. Keep the procedural pistol as a fallback if the GLB fails to load.
2. **Lighting** — Poly Haven CC0 desert HDRIs (Namaqualand collection, polyhaven.com, free API: https://api.polyhaven.com) as `scene.environment` + background blend with the Sky; 1K–2K `.hdr` for runtime, one per time of day.
3. **Ground/props** — Poly Haven CC0 sand/rock/wood PBR textures and Namaqualand desert scans (rocks, plants). Megascans on Fab are also free (owner must claim them with an Epic login) — optional.
4. **Post-processing** (free, built into three/addons): EffectComposer with GTAO (ambient occlusion), UnrealBloom (muzzle flash, sun glints), SMAA, OutputPass; ACES tone mapping; a separate viewmodel render pass so the gun gets crisp contact shadows and never clips into walls.
5. Gun material polish: clearcoat on slide, edge wear, fingerprint-smudge roughness, brass with proper normal maps.

## Roadmap (do in order, commit + push after each phase)
2. **World** (`src/world.js`): terrain (flat range rect x±28, z −60..15, dunes outside), Sky addon + time of day (Noon / Golden hour / Dusk with floodlights), PMREM env map, fog, distant mountains, shade roof + 3 benches at the firing line (z≈0), berms, distance signs, range-rules board, flag, cacti/rocks, container/water tank, dust particles, tumbleweeds, vultures.
3. **Targets & props** (`src/targets.js`): paper bullseye on a motorized carrier (5/7/10/15/25 m), hanging steel gongs (pendulum swing + ping), 6-plate popper rack, 5 pop-up silhouettes + timed pop-up drill, lateral mover, bottles/cans/melons with physics, control panel (9 buttons: DIST−, DIST+, NEW PAPER, POPUP DRILL, RESET STEEL, MOVER, RESET PROPS, TIME OF DAY, MALFUNCTIONS) + display screen.
4. **Weapon logic + player** (`weapon.js`, `player.js`): full-sim state machine; keys — LMB fire, RMB aim, R reload, X drop mag, V rack/release/clear, C chamber check, Z mag check, F inspect (E/Q strip steps, wheel zoom), E interact, WASD/Shift/Space, H help, Esc pause. Recoil spring-damper, sway, bob, camera kick w/ partial recovery, raycast hits dispatching to `userData.hit`.
5. **HUD + menu + main** (`hud.js`, `main.js`, `index.html`): ammo `17 + 1`, status line, crosshair/hitmarker, scores, drill timer, toasts, inspect part list; animated 3D menu (pistol floating over the bench at golden hour, mouse parallax) with settings (sensitivity, volume, malfunctions, shadows quality, hands).
6. **Test + polish**: headless screenshots via `test/shot.py` (Playwright + Chrome, `--use-angle=swiftshader`), fix errors, tune feel/perf, README with controls.
7. Later (wait for owner): more weapons via a weapon registry, attachments (red dot, light, comp, extended mag).

## Testing pages for the owner
- `viewer.html` — realistic Glock viewer with slide/trigger/mag sliders (source `tools/viewer.js`).
- The owner tests via `python3 -m http.server 8000` in this folder → http://localhost:8000/. Keep `index.html` (the game) working that way at the end of every phase so he can check progress, and list what's new at the top of `PROGRESS.md`.

## Build
```bash
npm install
npm run build    # esbuild src/main.js with loaders for .fbx/.glb/.hdr (binary) and .jpg/.png (dataurl) -> game.js
npm run all      # also viewer.js and pistol-preview.js
node test/play.mjs   # end-to-end test (real input, file://)
```
Deliverable: `index.html` + `game.js` work by double-click.

## Git
Remote: https://github.com/uzayk13/Guns-I-guess.git (branch `main`). Commit at the end of every phase with a clear message.
