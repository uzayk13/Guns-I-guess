# Progress

## Latest — Realistic Glock (before Phase 2)
- **New: realistic pistol** (`src/glock.js`): free CGTrader G17 model skinned onto the existing animated rig.
  Barrel, takedown lever, slide stop split out of the frame mesh so the slide racks, the barrel tilts (Browning),
  the mag drops, the trigger pivots and the 6-step field strip all work with the real model. Procedural pistol is the fallback.
- Trademark text removed from all textures (`tools/clean_textures.py`).
- `viewer.html` now uses the realistic model and **opens by double-click** (sliders: slide, trigger, mag, field strip, malfunctions).
- Free CC0 assets downloaded for the range (`tools/fetch_assets.py`, credits in `assets/CREDITS.md`).

## Phase 1 — done
Procedural pistol, synthesized audio, light physics, effects, canvas textures.
