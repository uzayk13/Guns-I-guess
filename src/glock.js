// Realistic pistol: skins the procedural rig (src/pistol.js) with the free CGTrader G17 scan-quality
// model (assets/glock, trademark text removed from the textures). All bytes are embedded in game.js so
// index.html works from file://. If anything fails we keep the procedural pistol (fallback).
//
// FBX space: muzzle -Z, up +Y, right side +X, ~32 units per 1 m.
// Model space (pistol.js): muzzle +X, up +Y, right side +Z, meters; bore axis on y=0, slide rear at x=0.
import * as THREE from 'three';
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';
import { createPistol, makeMaterials, GRIP_ANGLE } from './pistol.js';
import { buildHands } from './hands.js';
import { createFPHands } from './fphands.js';
import fbxBytes from '../assets/glock/Glock17.fbx';
import baseURL from '../assets/glock/web/base.jpg';
import normalURL from '../assets/glock/web/normal.jpg';
import ormURL from '../assets/glock/web/orm.jpg';

const SLIDE_LEN = 0.186; // real G17 slide length (m)

// ---------- geometry helpers ----------
// split a non-indexed/indexed geometry into connected components (vertices welded by position)
function components(geo) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const pos = g.attributes.position, n = pos.count;
  const parent = new Int32Array(n).map((_, i) => i);
  const find = (i) => { while (parent[i] !== i) { parent[i] = parent[parent[i]]; i = parent[i]; } return i; };
  const uni = (a, b) => { a = find(a); b = find(b); if (a !== b) parent[a] = b; };
  const seen = new Map();
  for (let i = 0; i < n; i++) {
    const k = `${pos.getX(i).toFixed(4)},${pos.getY(i).toFixed(4)},${pos.getZ(i).toFixed(4)}`;
    if (seen.has(k)) uni(i, seen.get(k)); else seen.set(k, i);
  }
  for (let t = 0; t < n; t += 3) { uni(t, t + 1); uni(t + 1, t + 2); }
  const comps = new Map();
  for (let t = 0; t < n; t += 3) {
    const r = find(t);
    let c = comps.get(r);
    if (!c) { c = { tris: [], box: new THREE.Box3() }; comps.set(r, c); }
    c.tris.push(t);
    for (let k = 0; k < 3; k++) c.box.expandByPoint(new THREE.Vector3().fromBufferAttribute(pos, t + k));
  }
  const list = [...comps.values()];
  for (const c of list) { c.center = c.box.getCenter(new THREE.Vector3()); c.size = c.box.getSize(new THREE.Vector3()); c.geo = g; }
  return list.sort((a, b) => b.tris.length - a.tris.length);
}

// build a geometry from a set of components
function gather(comps) {
  if (!comps.length) return null;
  const src = comps[0].geo, out = new THREE.BufferGeometry();
  for (const name of Object.keys(src.attributes)) {
    const a = src.attributes[name], isz = a.itemSize;
    const total = comps.reduce((s, c) => s + c.tris.length * 3, 0);
    const arr = new Float32Array(total * isz);
    let o = 0;
    for (const c of comps) for (const t of c.tris) for (let k = 0; k < 3; k++) {
      for (let j = 0; j < isz; j++) arr[o++] = a.array[(t + k) * isz + j];
    }
    out.setAttribute(name, new THREE.BufferAttribute(arr, isz));
  }
  return out;
}

function loadTex(url, srgb) {
  const t = new THREE.TextureLoader().load(url);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

let _tex = null;
function textures() {
  if (!_tex) _tex = { map: loadTex(baseURL, true), normalMap: loadTex(normalURL, false), orm: loadTex(ormURL, false) };
  return _tex;
}

export function makeGunMaterials() {
  const t = textures();
  const common = { map: t.map, normalMap: t.normalMap, roughnessMap: t.orm, metalnessMap: t.orm, metalness: 1, roughness: 1 };
  return {
    // nitrided steel slide: a thin clearcoat gives the oily sheen of a real slide
    slide: (() => { const m = new THREE.MeshPhysicalMaterial({ ...common, color: 0xb8b8b8, clearcoat: 0, envMapIntensity: 0.45 });
      m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = max(roughnessFactor, 0.42);'); }; return m; })(), // matte nitride
    frame: new THREE.MeshPhysicalMaterial({ ...common, roughness: 1.05, sheen: 0.15, sheenRoughness: 0.8, sheenColor: new THREE.Color(0x303030) }),
    metal: new THREE.MeshPhysicalMaterial({ ...common, clearcoat: 0.2, clearcoatRoughness: 0.3, envMapIntensity: 1.25 }),
    mag: new THREE.MeshPhysicalMaterial({ ...common }),
  };
}

let _parsed = null;
function parseFBX() {
  if (_parsed) return _parsed;
  const buf = fbxBytes.buffer.slice(fbxBytes.byteOffset, fbxBytes.byteOffset + fbxBytes.byteLength);
  const prevWarn = console.warn; console.warn = () => {};          // FBXLoader complains about Maya shader maps
  let obj;
  // FBX references external Maya texture files: redirect them to a 1px image (we apply our own maps)
  const mgr = new THREE.LoadingManager();
  mgr.setURLModifier(() => 'data:image/gif;base64,R0lGODlhAQABAAAAACw=');
  try { obj = new FBXLoader(mgr).parse(buf, ''); } finally { console.warn = prevWarn; }
  obj.updateMatrixWorld(true);
  const meshes = {};
  obj.traverse((o) => { if (o.isMesh) { const g = o.geometry.clone(); g.applyMatrix4(o.matrixWorld); meshes[o.name] = g; } });
  const slide = components(meshes.Slide), frame = components(meshes.Glock17), mag = components(meshes.Magazine), trig = components(meshes.Trigger);
  // --- frame-space -> model-space transform (from the slide's bounding box and the barrel bore)
  const sb = slide[0].box;
  const s = SLIDE_LEN / (sb.max.z - sb.min.z);
  const barrelTube = frame.find((c) => c.size.z > 2 && c.center.y > 1.6);
  const boreY = barrelTube.center.y, boreX = barrelTube.center.x;
  const F = new THREE.Matrix4();
  // rows: model.x = -s*z + s*zRear ; model.y = s*(y - boreY) ; model.z = s*(x - boreX)
  F.set(
    0, 0, -s, sb.max.z * s,
    0, s, 0, -boreY * s,
    s, 0, 0, -boreX * s,
    0, 0, 0, 1);
  // classify frame components
  const cls = { frame: [], barrel: [], rod: [], takedown: [], slideStop: [] };
  for (const c of frame) {
    const { center: m, size: z } = c;
    if (c === frame[0]) cls.frame.push(c);
    else if (m.y > 1.6) cls.barrel.push(c);                                          // tube + hood/chamber block
    else if (z.z > 1.5 && m.y > 1.2 && m.y < 1.5) cls.rod.push(c);                   // front of recoil spring (replaced by animated one)
    else if (Math.abs(m.x) > 0.35 && m.z < -2 && m.y > 1.0) cls.takedown.push(c);
    else if (m.x < -0.28 && m.z > -1.1 && m.y > 1.0) cls.slideStop.push(c);
    else cls.frame.push(c);
  }
  const rounds = mag.filter((c) => c.size.z > 0.85 && c.size.z < 1.05 && c.size.x < 0.35).sort((a, b) => b.center.y - a.center.y);
  const magBody = mag.filter((c) => !rounds.includes(c));
  // keep the authored normals (recomputing would smooth the hard edges)
  const bakeKeep = (comps) => { const g = gather(comps); if (g) { g.applyMatrix4(F); g.computeBoundingBox(); } return g; };
  const sightComps = slide.slice(1).filter((c) => c.center.y > 2.0);
  const front = sightComps.reduce((a, c) => (c.center.z < a.center.z ? c : a));
  const rear = sightComps.reduce((a, c) => (c.center.z > a.center.z ? c : a));
  const toModelY = (y) => (y - boreY) * s;
  _parsed = {
    scale: s,
    frame: bakeKeep(cls.frame), barrel: bakeKeep(cls.barrel), takedown: bakeKeep(cls.takedown), slideStop: bakeKeep(cls.slideStop),
    slide: bakeKeep(slide), trigger: bakeKeep(trig), magBody: bakeKeep(magBody), rounds: rounds.map((r) => bakeKeep([r])),
    sightFrontY: toModelY(front.box.max.y), sightRearY: toModelY(rear.box.max.y),
    sightFrontX: (sb.max.z - front.center.z) * s, sightRearX: (sb.max.z - rear.center.z) * s,
  };
  return _parsed;
}

function m(geo, mat) { const o = new THREE.Mesh(geo, mat); o.castShadow = true; o.receiveShadow = true; return o; }

// Creates the pistol. Returns the same interface as createPistol() plus { realistic: true }.
export function createRealisticPistol(mats = makeMaterials()) {
  try { return skinRealistic(createPistol(mats), mats); } catch (e) {
    console.warn('Realistic pistol failed, using procedural model:', e);
    return createPistol(mats);
  }
}

function skinRealistic(p, mats) {
  const d = parseFBX();
  const gm = makeGunMaterials();
  const I = p.inner;

  // ---- frame
  for (const c of [...I.frameG.children]) if (c.isMesh) I.frameG.remove(c);
  I.frameG.add(m(d.frame, gm.frame));

  // ---- slide (+ sights, extractor) ; keep anchors (ejectPort is Object3D, stovepipe group)
  for (const c of [...I.slideG.children]) if (c.isMesh) I.slideG.remove(c);
  I.slideG.add(m(d.slide, gm.slide));

  // ---- barrel (tilts with the procedural Browning-tilt pivot; barrelBody is identity at rest)
  for (const c of [...I.barrelBody.children]) if (c.isMesh) I.barrelBody.remove(c);
  I.barrelBody.add(m(d.barrel, gm.metal));
  d.barrel.computeBoundingBox();
  const hoodRear = d.barrel.boundingBox.min.x;
  I.chambered.position.set(hoodRear + 0.0004, 0, 0);
  I.doubleFeed.position.set(hoodRear + 0.004, -0.0085, 0);
  I.ejectPort.position.set(hoodRear + 0.02, 0.012, 0.008);
  I.stovepipe.position.set(hoodRear + 0.012, 0.007, 0.006);

  // ---- recoil spring: procedural animated assembly, matched to the model's guide rod
  I.springG.scale.set(1, 1.3, 1.3);
  p.rest.spring.set(0, -0.0133 + 0.0108 * 1.3, 0);
  I.springG.traverse((o) => { if (o.isMesh && o.material === mats.polymer) o.material = gm.frame; });

  // ---- trigger: pivot at the top of the trigger (trigger pin)
  for (const c of [...I.trigger.children]) I.trigger.remove(c);
  d.trigger.computeBoundingBox();
  const tb = d.trigger.boundingBox;
  const tPivot = new THREE.Vector3((tb.min.x + tb.max.x) / 2, tb.max.y - 0.002, 0);
  const tg = d.trigger.clone(); tg.translate(-tPivot.x, -tPivot.y, -tPivot.z);
  I.trigger.position.copy(tPivot); I.trigger.add(m(tg, gm.frame));

  // ---- slide stop lever: pivots at its front end, rear tab lifts when engaged
  for (const c of [...I.slideStop.children]) I.slideStop.remove(c);
  d.slideStop.computeBoundingBox();
  const sb = d.slideStop.boundingBox;
  const sPivot = new THREE.Vector3(sb.max.x - 0.002, (sb.min.y + sb.max.y) / 2, (sb.min.z + sb.max.z) / 2);
  const sg = d.slideStop.clone(); sg.translate(-sPivot.x, -sPivot.y, -sPivot.z);
  I.slideStop.position.copy(sPivot); I.slideStop.add(m(sg, gm.metal));
  p.rest.slideStop.copy(sPivot); p.rest.slideStopAngle = -0.09;

  // ---- takedown lever tabs
  for (const c of [...I.takedown.children]) I.takedown.remove(c);
  d.takedown.computeBoundingBox();
  const kc = d.takedown.boundingBox.getCenter(new THREE.Vector3());
  const kg = d.takedown.clone(); kg.translate(-kc.x, -kc.y, -kc.z);
  I.takedown.position.copy(kc); I.takedown.add(m(kg, gm.metal));
  p.rest.takedown.copy(kc);

  // ---- magazine: geometry baked into the mag group's rest frame so it slides along the mag axis
  const magInv = new THREE.Matrix4().compose(I.magRest, new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), -GRIP_ANGLE), new THREE.Vector3(1, 1, 1)).invert();
  for (const c of [...I.magG.children]) I.magG.remove(c);
  const mb = d.magBody.clone(); mb.applyMatrix4(magInv);
  I.magG.add(m(mb, gm.mag));
  const roundMeshes = d.rounds.map((g) => { const r = g.clone(); r.applyMatrix4(magInv); const o = m(r, gm.metal); I.magG.add(o); return o; });
  I.magRounds.length = 0; I.magRounds.push(...roundMeshes);
  while (I.magRounds.length < 2) I.magRounds.push(new THREE.Object3D());

  // ---- gloved hands fitted to this frame
  // anatomical gloved hands (async); the procedural hands stay as the fallback until/unless they load
  for (const c of [...I.hands.children]) I.hands.remove(c);
  const fallback = buildHands();
  I.hands.add(fallback.group);
  p.handRig = fallback;
  p.hooks.push(() => p.handRig.update());
  createFPHands(I.model || p.model).then((rig) => {
    I.hands.remove(fallback.group);
    I.hands.add(rig.group);
    rig.state.trigger = fallback.state.trigger; rig.state.supportOff = fallback.state.supportOff;
    p.handRig = rig;
  }).catch((e) => console.warn('anatomical hands failed, keeping procedural ones', e));

  // ---- sights / ADS
  // eye on the line through the rear notch top and front sight top; use the front sight top as the sight line
  p.sightY = (d.sightFrontY + d.sightRearY) / 2;
  p.sightLine = { frontY: d.sightFrontY, rearY: d.sightRearY, frontX: d.sightFrontX, rearX: d.sightRearX };
  p.muzzleX = 0.188;
  p.realistic = true;
  p.gunMaterials = gm;
  // loose magazine for drops: clone of the realistic mag
  p.makeLooseMag = (rounds) => {
    const g = new THREE.Group();
    const body = m(mb, gm.mag); g.add(body);
    if (rounds > 0) g.add(m(roundMeshes[0].geometry, gm.metal));
    const box = new THREE.Box3().setFromObject(g), c = box.getCenter(new THREE.Vector3());
    const holder = new THREE.Group(); g.position.copy(c).negate(); holder.add(g);
    return holder;
  };
  p.update();
  return p;
}
