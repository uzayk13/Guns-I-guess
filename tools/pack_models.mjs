// Download CC0 Poly Haven models and pack them small enough to embed in game.js:
//   weld -> simplify to a triangle budget (meshoptimizer) -> WebP textures (sharp) -> meshopt-compressed GLB.
// Usage: node tools/pack_models.mjs [id ...]      (no args = everything in MODELS)
// Output: assets/ph/models/<id>.glb  + appends credits to assets/CREDITS.md
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { weld, simplify, dedup, prune, textureCompress, meshopt, resample } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';

// id: [triangle budget, texture size]
export const MODELS = {
  namaqualand_boulder_02: [7000, 1024], namaqualand_boulder_04: [5000, 512], namaqualand_boulder_05: [5000, 512],
  namaqualand_rocks_01: [5000, 512], namaqualand_stones_01: [3000, 512], sand_rocks_small_01: [2500, 512],
  quiver_tree_01: [9000, 512],
  didelta_spinosa: [5000, 512], dry_branches_medium_01: [3000, 512], // leaf-card plants that don't simplify (searsia, othonna, cheiridopsis) were dropped: >1 MB each
  concrete_road_barrier: [1500, 512], old_tyre: [2500, 512], wooden_military_crate: [1500, 512], compost_bags: [3000, 512],
  flood_lights: [4000, 512], portable_generator: [5000, 512], propane_tank: [2000, 512], metal_jerrycan: [2000, 512],
  wooden_crate_02: [1500, 512], cardboard_box_01: [800, 512], utility_box_01: [2000, 512],
  wine_bottles_01: [3000, 512], can_rusted: [800, 512], dead_quiver_trunk: [6000, 1024], Barrel_01: [2500, 512], ammo_box: [1500, 512],
};

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'assets/ph/models');
const DL = fs.mkdtempSync(path.join(os.tmpdir(), 'ph-dl-'));
const UA = { 'User-Agent': 'fun-gun-asset-fetch/1.0' };
const get = async (u) => { const r = await fetch(u, { headers: UA }); if (!r.ok) throw new Error(u + ' ' + r.status); return Buffer.from(await r.arrayBuffer()); };

await MeshoptEncoder.ready; await MeshoptSimplifier.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder });
fs.mkdirSync(OUT, { recursive: true });
const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(MODELS);
const credits = [];
for (const id of ids) {
  const [budget, texSize] = MODELS[id] || [4000, 512];
  try {
    const files = JSON.parse((await get('https://api.polyhaven.com/files/' + id)).toString());
    const res = files.gltf['2k'] || files.gltf['1k'];
    const gl = res.gltf;
    const dir = fs.mkdtempSync(path.join(DL, id + '-'));
    const main = path.join(dir, 'model.gltf');
    fs.writeFileSync(main, await get(gl.url));
    for (const [rel, info] of Object.entries(gl.include || {})) {
      const p = path.join(dir, rel); if (!p.startsWith(dir)) throw new Error('bad path ' + rel);
      fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, await get(info.url));
    }
    const doc = await io.read(main);
    let tris = 0;
    for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) { const i = p.getIndices(); tris += (i ? i.getCount() : p.getAttribute('POSITION').getCount()) / 3; }
    const ratio = Math.min(1, budget / tris);
    await doc.transform(
      dedup(), weld(),
      simplify({ simplifier: MeshoptSimplifier, ratio, error: 0.004, lockBorder: false }),
      resample(), prune(),
      textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [texSize, texSize], quality: 82 }),
      meshopt({ encoder: MeshoptEncoder, level: 'medium' }),
    );
    let after = 0;
    for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) { const i = p.getIndices(); after += (i ? i.getCount() : p.getAttribute('POSITION').getCount()) / 3; }
    const outFile = path.join(OUT, id + '.glb');
    await io.write(outFile, doc);
    console.log(`${id.padEnd(28)} ${String(Math.round(tris)).padStart(7)} -> ${String(Math.round(after)).padStart(6)} tris  ${(fs.statSync(outFile).size / 1024).toFixed(0).padStart(5)} KB`);
    credits.push(`| \`ph/models/${id}.glb\` | Poly Haven model **${id}** (simplified + WebP + meshopt) | https://polyhaven.com/a/${id} | CC0 |`);
  } catch (e) { console.log(id, 'FAILED', e.message); }
}
// merge credits (replace existing lines for these ids)
const cpath = path.join(ROOT, 'assets/CREDITS.md');
let c = fs.readFileSync(cpath, 'utf8').split('\n');
for (const line of credits) { const id = line.match(/\*\*(.+?)\*\*/)[1]; c = c.filter((l) => !l.includes(`ph/models/${id}.glb`)); }
const at = c.findIndex((l) => l.startsWith('Everything else'));
c.splice(at > 0 ? at - 1 : c.length, 0, ...credits);
fs.writeFileSync(cpath, c.join('\n'));
fs.rmSync(DL, { recursive: true, force: true });
