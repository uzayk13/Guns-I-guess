// Procedural gloved hands in a thumbs-forward two-hand grip, fitted to the realistic frame
// (grip profile measured by raycasting the model: front strap x≈0.061+0.445(y+0.0625), back strap x≈0.0024+0.47(y+0.0625),
// width ±0.0144, 24° grip angle). Model space: +X muzzle, +Y up, +Z right side.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const front = (y) => 0.061 + 0.445 * (y + 0.0625);
const back = (y) => 0.0024 + 0.47 * (y + 0.0625);
const GRIP_ROT = -Math.atan(0.455); // tilt of the grip axis
const prep = (g) => { const n = g.index ? g.toNonIndexed() : g; if (n.attributes.uv) n.deleteAttribute('uv'); return n; };

// finger = tube along a curve + spherical caps; radii taper toward the tip
function fingerGeo(points, r0, r1, seg = 18) {
  const curve = new THREE.CatmullRomCurve3(points, false, 'centripetal');
  const tube = new THREE.TubeGeometry(curve, seg, 1, 10, false);
  // taper radius along the length
  const pos = tube.attributes.position, nrm = tube.attributes.normal;
  const frames = curve.computeFrenetFrames(seg, false);
  for (let i = 0; i <= seg; i++) {
    const t = i / seg, r = r0 + (r1 - r0) * t, c = curve.getPointAt(t);
    for (let j = 0; j <= 10; j++) {
      const k = i * 11 + j;
      const n = V(nrm.getX(k), nrm.getY(k), nrm.getZ(k));
      pos.setXYZ(k, c.x + n.x * r, c.y + n.y * r, c.z + n.z * r);
    }
  }
  void frames;
  const a = new THREE.SphereGeometry(r0, 10, 8); a.translate(...curve.getPointAt(0).toArray());
  const b = new THREE.SphereGeometry(r1, 10, 8); b.translate(...curve.getPointAt(1).toArray());
  return mergeGeometries([tube.toNonIndexed(), a.toNonIndexed(), b.toNonIndexed()].map((g) => { g.deleteAttribute('uv'); return g; }));
}
function limb(a, b, r0, r1, seg = 14) { // tapered cylinder between two points
  const len = a.distanceTo(b);
  const g = new THREE.CylinderGeometry(r1, r0, len, seg, 1, false);
  g.translate(0, len / 2, 0);
  const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize());
  g.applyQuaternion(q); g.translate(a.x, a.y, a.z);
  return prep(g);
}
function pad(center, size, rotZ, rotY = 0) { // smooth rounded box (superellipsoid)
  const g = new THREE.SphereGeometry(1, 20, 14);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const f = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.55);
    p.setXYZ(i, f(p.getX(i)) * size[0] / 2, f(p.getY(i)) * size[1] / 2, f(p.getZ(i)) * size[2] / 2);
  }
  g.computeVertexNormals();
  g.rotateY(rotY); g.rotateZ(rotZ); g.translate(center.x, center.y, center.z);
  return prep(g);
}

export function buildHands() {
  const glove = new THREE.MeshPhysicalMaterial({ color: 0x4a3f32, roughness: 0.8, sheen: 0.35, sheenRoughness: 0.7, sheenColor: new THREE.Color(0x8a7a62) });
  const knuckle = new THREE.MeshStandardMaterial({ color: 0x2a2622, roughness: 0.55 });
  const sleeve = new THREE.MeshStandardMaterial({ color: 0x7c6d52, roughness: 0.95 });
  const group = new THREE.Group();
  const mk = (geo, mat) => { const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true; m.userData.cast = true; return m; };

  // ---------------- right (strong) hand
  const right = new THREE.Group(); group.add(right);
  const rParts = [];
  // palm on the right panel + heel wrapping the backstrap
  rParts.push(pad(V((front(-0.075) + back(-0.075)) / 2 - 0.006, -0.073, 0.0215), [0.058, 0.07, 0.016], GRIP_ROT));
  rParts.push(pad(V(back(-0.07) - 0.008, -0.068, 0.006), [0.022, 0.078, 0.03], GRIP_ROT));
  // web of the hand high on the beavertail
  rParts.push(pad(V(back(-0.035) - 0.003, -0.036, 0.003), [0.022, 0.02, 0.034], GRIP_ROT));
  // middle, ring, pinky wrap around the front strap
  [[-0.0665, 0.0088], [-0.0835, 0.0084], [-0.0995, 0.0076]].forEach(([y, r]) => {
    const f = front(y);
    rParts.push(fingerGeo([V(f - 0.016, y, 0.024), V(f + 0.001, y, 0.021), V(f + 0.012, y - 0.001, 0.008), V(f + 0.011, y - 0.002, -0.008), V(f + 0.001, y - 0.002, -0.018)], r * 0.88, r * 0.75));
  });
  // thumb along the left side, pointing forward (rides on top of the support thumb)
  rParts.push(fingerGeo([V(back(-0.04) - 0.006, -0.042, -0.004), V(back(-0.04) + 0.008, -0.04, -0.019), V(0.038, -0.035, -0.0215), V(0.062, -0.032, -0.0205)], 0.0098, 0.0085));
  right.add(mk(mergeGeometries(rParts), glove));
  // trigger finger: blends "indexed along the frame" <-> "on the trigger face"
  const idxA = fingerGeo([V(front(-0.06) - 0.012, -0.058, 0.023), V(0.072, -0.05, 0.0225), V(0.098, -0.043, 0.0205), V(0.116, -0.039, 0.0185)], 0.0086, 0.0078, 20);
  const idxB = fingerGeo([V(front(-0.06) - 0.012, -0.058, 0.023), V(0.066, -0.052, 0.021), V(0.081, -0.047, 0.011), V(0.0835, -0.045, -0.001)], 0.0086, 0.0078, 20);
  const idx = mk(idxA.clone(), glove); right.add(idx);
  const ia = idxA.attributes.position.array, ib = idxB.attributes.position.array;
  const na = idxA.attributes.normal.array, nb = idxB.attributes.normal.array;
  // knuckle guard on the back of the strong hand
  right.add(mk(pad(V(front(-0.08) + 0.004, -0.083, 0.03), [0.016, 0.05, 0.008], GRIP_ROT), knuckle));
  // wrist + forearm + sleeve back toward the shooter
  const rw = V(back(-0.09) - 0.012, -0.096, 0.016);
  right.add(mk(limb(rw, V(-0.06, -0.12, 0.04), 0.027, 0.03), glove));
  right.add(mk(limb(V(-0.06, -0.12, 0.04), V(-0.45, -0.6, 0.2), 0.035, 0.048), sleeve));

  // ---------------- left (support) hand
  const support = new THREE.Group(); group.add(support);
  const sParts = [];
  sParts.push(pad(V((front(-0.085) + back(-0.085)) / 2 + 0.002, -0.086, -0.026), [0.062, 0.07, 0.017], GRIP_ROT));
  sParts.push(pad(V(back(-0.09) + 0.006, -0.093, -0.018), [0.024, 0.06, 0.022], GRIP_ROT)); // heel over the right fingertips
  // fingers wrap the front over the strong hand's fingers
  [[-0.0675, 0.0086], [-0.0835, 0.0086], [-0.0985, 0.0082], [-0.1115, 0.0072]].forEach(([y, r]) => {
    const f = front(y);
    sParts.push(fingerGeo([V(f - 0.012, y, -0.031), V(f + 0.012, y, -0.025), V(f + 0.024, y - 0.001, -0.01), V(f + 0.024, y - 0.002, 0.008), V(f + 0.014, y - 0.002, 0.024)], r * 0.88, r * 0.75));
  });
  // support thumb forward along the frame under the slide
  sParts.push(fingerGeo([V((front(-0.06) + back(-0.06)) / 2, -0.058, -0.031), V(0.058, -0.048, -0.0245), V(0.088, -0.0445, -0.0215), V(0.109, -0.043, -0.0205)], 0.0098, 0.0086));
  support.add(mk(mergeGeometries(sParts), glove));
  const lw = V(back(-0.1) + 0.004, -0.106, -0.03);
  support.add(mk(limb(lw, V(-0.05, -0.13, -0.06), 0.027, 0.03), glove));
  support.add(mk(limb(V(-0.05, -0.13, -0.06), V(-0.43, -0.6, -0.24), 0.035, 0.048), sleeve));

  const state = { trigger: 0, supportOff: 0 };
  const posAttr = idx.geometry.attributes.position;
  let lastT = -1;
  function update() {
    const t = state.trigger;
    if (Math.abs(t - lastT) > 0.002) {
      lastT = t;
      const nAttr = idx.geometry.attributes.normal;
      for (let i = 0; i < ia.length; i++) { posAttr.array[i] = ia[i] + (ib[i] - ia[i]) * t; nAttr.array[i] = na[i] + (nb[i] - na[i]) * t; }
      posAttr.needsUpdate = true; nAttr.needsUpdate = true;
    }
    const o = state.supportOff;
    support.position.set(-0.05 * o, -0.07 * o, -0.05 * o);
    support.rotation.set(0.5 * o, 0, -0.3 * o);
  }
  return { group, state, update };
}
