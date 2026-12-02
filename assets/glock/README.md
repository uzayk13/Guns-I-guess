# Glock 17 model (free, CGTrader "military-free-glock-pistol")
Source: https://www.cgtrader.com/free-3d-models/military/gun/military-free-glock-pistol — check license on the page and record it in assets/CREDITS.md.

Inspected with three.js FBXLoader (test/fbx_test.js, preview.png):
- Meshes: `Glock17` (frame, root) · `Slide` · `Magazine` · `Trigger` — 4 parts, all children of Glock17, pivots at origin.
- Units: total size ≈ 0.91 × 4.40 × 6.53 (x,y,z); length along Z. Real G17 length = 0.202 m → scale ≈ 0.031. Height along Y, width X.
- Materials are Maya aiStandardSurface → FBXLoader skips the maps. Apply manually as MeshStandardMaterial:
  map=Textures/Glock17_BaseColor.png (sRGB), normalMap=Glock17_Normal.png, roughnessMap=Glock17_Roughness.png, metalnessMap=Glock17_Metalness.png (metalness=1, roughness=1). 4K — downscale to 2K for the web build.
- No separate barrel / recoil spring / slide stop: keep the procedural ones from src/pistol.js for slide-back reveal and field strip (hidden inside when assembled).
- Verified in viewer.html: muzzle points −Z; slide racks toward +Z (~1.3 model units of travel) and reveals the barrel, which is part of the `Glock17` frame mesh. Trigger pivot is at the model origin, so move it (+Z ≈ 0.14) or re-pivot it before rotating. Magazine drops along −Y (slightly +Z with the grip angle).
