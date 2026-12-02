# Decisions made without asking (owner can override)

| # | Decision | Why |
|---|---|---|
| 1 | **No Blender / no GLB conversion.** The FBX is parsed at runtime with three's `FBXLoader` from bytes embedded in `game.js`; parts (barrel, guide rod, slide stop, takedown…) are split from the frame mesh by connected-component analysis in code. | Avoids a 1 GB install; keeps `index.html` double-click-able (file:// can't fetch .glb). Owner confirmed Blender not needed. |
| 2 | **Trademark text removed from the textures** (`tools/clean_textures.py` inpaints the embossed "GLOCK / AUSTRIA / Made in…" stamps in every map). | Owner rule: generic pistol, no trademark logos/text. |
| 3 | All runtime assets (FBX, textures, HDRIs) are **embedded in `game.js`** as binary/data-URL imports. | Double-click requirement: browsers block WebGL textures loaded from file://. |
| 4 | Screenshot tests use **node + playwright-core + system Chrome** (`test/shot.mjs`) instead of the Python script. | Python playwright isn't installed; node one is a dev dependency. |
| 5 | **Photo-scanned CC0 models are packed into `game.js`** (simplified + WebP + meshopt, `tools/pack_models.mjs`); bundle ≈ 22 MB. Leaf-card plants that don't simplify (searsia, othonna, cheiridopsis: 1–3.6 MB each) were dropped. | Owner wants AAA-looking scenery but the game must open by double-click (no fetch from file://). 22 MB loads from disk in ~1 s. |
| 6 | **First-person hands = WebXR generic-hand skinned meshes (MIT)** posed around the grip with custom forward kinematics (`src/fphands.js`), gloved material, cuffs + sleeves; old procedural hands kept as fallback. | Best free anatomical hands available without a login. A rigged full-arm model could replace the sleeves later. |
| 7 | Range "sandbags" use the CC0 `compost_bags` scan retinted to burlap. | Poly Haven has no sandbag model. |
| 8 | A warm **bounce light** under the shade roof at all times of day. | Real desert shade structures are lit by sand bounce; without it the bench area crushed to black. |
