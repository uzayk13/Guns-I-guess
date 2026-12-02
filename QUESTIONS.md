# Decisions made without asking (owner can override)

| # | Decision | Why |
|---|---|---|
| 1 | **No Blender / no GLB conversion.** The FBX is parsed at runtime with three's `FBXLoader` from bytes embedded in `game.js`; parts (barrel, guide rod, slide stop, takedown…) are split from the frame mesh by connected-component analysis in code. | Avoids a 1 GB install; keeps `index.html` double-click-able (file:// can't fetch .glb). Owner confirmed Blender not needed. |
| 2 | **Trademark text removed from the textures** (`tools/clean_textures.py` inpaints the embossed "GLOCK / AUSTRIA / Made in…" stamps in every map). | Owner rule: generic pistol, no trademark logos/text. |
| 3 | All runtime assets (FBX, textures, HDRIs) are **embedded in `game.js`** as binary/data-URL imports. | Double-click requirement: browsers block WebGL textures loaded from file://. |
| 4 | Screenshot tests use **node + playwright-core + system Chrome** (`test/shot.mjs`) instead of the Python script. | Python playwright isn't installed; node one is a dev dependency. |
