// Embedded CC0 models (Poly Haven, packed by tools/pack_models.mjs: simplified + WebP + meshopt).
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import m_Barrel_01 from '../assets/ph/models/Barrel_01.glb';
import m_ammo_box from '../assets/ph/models/ammo_box.glb';
import m_can_rusted from '../assets/ph/models/can_rusted.glb';
import m_cardboard_box_01 from '../assets/ph/models/cardboard_box_01.glb';
import m_compost_bags from '../assets/ph/models/compost_bags.glb';
import m_concrete_road_barrier from '../assets/ph/models/concrete_road_barrier.glb';
import m_dead_quiver_trunk from '../assets/ph/models/dead_quiver_trunk.glb';
import m_didelta_spinosa from '../assets/ph/models/didelta_spinosa.glb';
import m_dry_branches_medium_01 from '../assets/ph/models/dry_branches_medium_01.glb';
import m_flood_lights from '../assets/ph/models/flood_lights.glb';
import m_metal_jerrycan from '../assets/ph/models/metal_jerrycan.glb';
import m_namaqualand_boulder_02 from '../assets/ph/models/namaqualand_boulder_02.glb';
import m_namaqualand_boulder_04 from '../assets/ph/models/namaqualand_boulder_04.glb';
import m_namaqualand_boulder_05 from '../assets/ph/models/namaqualand_boulder_05.glb';
import m_namaqualand_rocks_01 from '../assets/ph/models/namaqualand_rocks_01.glb';
import m_namaqualand_stones_01 from '../assets/ph/models/namaqualand_stones_01.glb';
import m_old_tyre from '../assets/ph/models/old_tyre.glb';
import m_portable_generator from '../assets/ph/models/portable_generator.glb';
import m_propane_tank from '../assets/ph/models/propane_tank.glb';
import m_quiver_tree_01 from '../assets/ph/models/quiver_tree_01.glb';
import m_sand_rocks_small_01 from '../assets/ph/models/sand_rocks_small_01.glb';
import m_utility_box_01 from '../assets/ph/models/utility_box_01.glb';
import m_wine_bottles_01 from '../assets/ph/models/wine_bottles_01.glb';
import m_wooden_crate_02 from '../assets/ph/models/wooden_crate_02.glb';
import m_wooden_military_crate from '../assets/ph/models/wooden_military_crate.glb';

const RAW = { Barrel_01: m_Barrel_01, ammo_box: m_ammo_box, can_rusted: m_can_rusted, cardboard_box_01: m_cardboard_box_01, compost_bags: m_compost_bags, concrete_road_barrier: m_concrete_road_barrier, dead_quiver_trunk: m_dead_quiver_trunk, didelta_spinosa: m_didelta_spinosa, dry_branches_medium_01: m_dry_branches_medium_01, flood_lights: m_flood_lights, metal_jerrycan: m_metal_jerrycan, namaqualand_boulder_02: m_namaqualand_boulder_02, namaqualand_boulder_04: m_namaqualand_boulder_04, namaqualand_boulder_05: m_namaqualand_boulder_05, namaqualand_rocks_01: m_namaqualand_rocks_01, namaqualand_stones_01: m_namaqualand_stones_01, old_tyre: m_old_tyre, portable_generator: m_portable_generator, propane_tank: m_propane_tank, quiver_tree_01: m_quiver_tree_01, sand_rocks_small_01: m_sand_rocks_small_01, utility_box_01: m_utility_box_01, wine_bottles_01: m_wine_bottles_01, wooden_crate_02: m_wooden_crate_02, wooden_military_crate: m_wooden_military_crate };
const loader = new GLTFLoader();
loader.setMeshoptDecoder(MeshoptDecoder);
const cache = new Map();

// parsed scene (shared) -> resolve to a clone so callers can transform freely
export function loadModel(name) {
  if (!RAW[name]) return Promise.reject(new Error('unknown model ' + name));
  if (!cache.has(name)) {
    const u8 = RAW[name];
    cache.set(name, new Promise((res, rej) => loader.parse(u8.buffer.slice(u8.byteOffset, u8.byteOffset + u8.byteLength), '', (g) => {
      g.scene.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; if (o.material.map) o.material.map.anisotropy = 8; } });
      g.scene.updateMatrixWorld(true);
      res(g.scene);
    }, rej)));
  }
  return cache.get(name).then((s) => s.clone());
}

// meshes of a model with their transform relative to the model root (for instancing)
export async function modelParts(name) {
  const s = await loadModel(name);
  s.updateMatrixWorld(true);
  const parts = [];
  s.traverse((o) => { if (o.isMesh) parts.push({ geometry: o.geometry, material: o.material, matrix: o.matrixWorld.clone() }); });
  const box = new THREE.Box3().setFromObject(s);
  return { parts, box };
}

// one InstancedMesh per part; `mats` = array of Matrix4 placements
export function instance({ parts }, mats, { shadow = true, surface = 'rock' } = {}) {
  const g = new THREE.Group();
  const tmp = new THREE.Matrix4();
  for (const p of parts) {
    const im = new THREE.InstancedMesh(p.geometry, p.material, mats.length);
    mats.forEach((m, i) => im.setMatrixAt(i, tmp.multiplyMatrices(m, p.matrix)));
    im.instanceMatrix.needsUpdate = true;
    im.computeBoundingSphere(); im.computeBoundingBox();
    im.castShadow = shadow; im.receiveShadow = true; im.userData.surface = surface;
    g.add(im);
  }
  return g;
}
export const MODEL_NAMES = Object.keys(RAW);

// each mesh of a multi-variant set (e.g. small/medium/large shrub) as its own part list, re-centred on x/z with its base at y=0
export async function modelVariants(name) {
  const { parts } = await modelParts(name);
  return parts.map((p) => {
    const g = p.geometry; if (!g.boundingBox) g.computeBoundingBox();
    const b = g.boundingBox.clone().applyMatrix4(p.matrix);
    const c = b.getCenter(new THREE.Vector3());
    const m = new THREE.Matrix4().makeTranslation(-c.x, -b.min.y, -c.z).multiply(p.matrix);
    return { parts: [{ geometry: g, material: p.material, matrix: m }], box: b.clone().translate(new THREE.Vector3(-c.x, -b.min.y, -c.z)) };
  });
}
