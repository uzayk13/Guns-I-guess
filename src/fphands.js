// Anatomical first-person hands: WebXR generic-hand meshes (MIT, © Amazon — assets/hands/LICENSE-webxr-input-profiles.md),
// 25-joint skinned meshes posed with our own forward kinematics (the glTF joints are a flat list, built for XR runtimes).
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import rightGLB from '../assets/hands/right.glb';
import leftGLB from '../assets/hands/left.glb';

export const FINGERS = ['thumb', 'index-finger', 'middle-finger', 'ring-finger', 'pinky-finger'];
const SEGS = { thumb: ['thumb-metacarpal', 'thumb-phalanx-proximal', 'thumb-phalanx-distal', 'thumb-tip'] };
for (const f of FINGERS.slice(1)) SEGS[f] = [f + '-metacarpal', f + '-phalanx-proximal', f + '-phalanx-intermediate', f + '-phalanx-distal', f + '-tip'];

const u8buf = (u8) => u8.buffer.slice(u8.byteOffset, u8.byteOffset + u8.byteLength);
function parse(bytes) { return new Promise((res, rej) => new GLTFLoader().parse(u8buf(bytes), '', (g) => res(g.scene), rej)); }

// A posable hand. pose = { wrist: Matrix4 (placement of the wrist joint in the parent group's space),
//   curl: { finger: [a0, a1, a2, a3] } radians per chain joint (flexion), spread: { finger: rad } (abduction at the base) }
export class FPHand {
  constructor(scene, side) {
    this.side = side;
    this.root = new THREE.Group();
    this.bones = {};
    scene.traverse((o) => { if (o.isBone || (o.parent && o.parent.name === 'Armature')) this.bones[o.name] = o; if (o.isSkinnedMesh) this.mesh = o; });
    this.root.add(scene);
    this.scene = scene;
    // rest matrices (armature space) and chain-relative rest transforms
    const M = (n) => new THREE.Matrix4().compose(this.bones[n].position, this.bones[n].quaternion, new THREE.Vector3(1, 1, 1));
    this.rest = {}; for (const n in this.bones) this.rest[n] = M(n);
    this.wristInv = this.rest.wrist.clone().invert();
    this.rel = {};
    for (const f of FINGERS) {
      const s = SEGS[f];
      s.forEach((n, i) => { const parent = i === 0 ? this.rest.wrist : this.rest[s[i - 1]]; this.rel[n] = parent.clone().invert().multiply(this.rest[n]); });
    }
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true; this.mesh.receiveShadow = true;
    this._m = new THREE.Matrix4(); this._r = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._s = new THREE.Vector3();
    this._pool = {};
    this.flexAxis = new THREE.Vector3(-1, 0, 0); this.spreadAxis = new THREE.Vector3(0, 1, 0); // measured in joint space: flex = -X, abduction (toward index side) = +Y
  }
  // wrist: Matrix4 in this.root's space (we place the armature so that its wrist joint lands there)
  setPose(pose) {
    const wrist = pose.wrist || this.rest.wrist;
    const set = (n, m) => { m.decompose(this.bones[n].position, this.bones[n].quaternion, this._s); };
    set('wrist', wrist);
    for (const f of FINGERS) {
      const s = SEGS[f], curl = (pose.curl && pose.curl[f]) || [], spread = (pose.spread && pose.spread[f]) || 0;
      let parent = wrist;
      s.forEach((n, i) => {
        const m = (this._pool[n] || (this._pool[n] = new THREE.Matrix4())).multiplyMatrices(parent, this.rel[n]);
        const a = curl[i] || 0;
        if (i === 1 && spread) m.multiply(this._r.makeRotationAxis(this.spreadAxis, spread));
        if (a) m.multiply(this._r.makeRotationAxis(this.flexAxis, a));
        if (f === 'thumb' && pose.thumbTwist && pose.thumbTwist[i]) m.multiply(this._r.makeRotationAxis(this.spreadAxis, pose.thumbTwist[i]));
        set(n, m); parent = m;
      });
    }
  }
  jointPos(n, out = new THREE.Vector3()) { return this.bones[n].getWorldPosition(out); }
  restPos(n) { return new THREE.Vector3().setFromMatrixPosition(this.rest[n]); }
  // mesh-space hand frame measured from the rest skeleton: finger direction, index->pinky, palm normal
  frame() {
    if (this._frame) return this._frame;
    const fing = this.restPos('middle-finger-tip').sub(this.restPos('middle-finger-phalanx-proximal')).normalize();
    let across = this.restPos('pinky-finger-phalanx-proximal').sub(this.restPos('index-finger-phalanx-proximal'));
    across.addScaledVector(fing, -across.dot(fing)).normalize();
    // palm side = where a flexed fingertip goes
    const t0 = this.restPos('middle-finger-tip');
    this.setPose({ curl: { 'middle-finger': [0, 0.6, 0.6, 0.3] } });
    const t1 = new THREE.Vector3().copy(this.bones['middle-finger-tip'].position);
    this.setPose({});
    let palm = t1.sub(t0); palm.addScaledVector(fing, -palm.dot(fing)).addScaledVector(across, -palm.dot(across)).normalize();
    return (this._frame = { fing, across, palm });
  }
  // orient + place the hand: fingers -> F, index->pinky -> D, palm normal -> N (all in the parent's space);
  // then translate so the middle knuckle sits on `knuckle`
  place(F, D, N, knuckle, extraQ = null) {
    const f = this.frame();
    const Mm = new THREE.Matrix4().makeBasis(f.fing, f.across, f.palm);
    const D2 = D.clone().addScaledVector(F, -D.dot(F)).normalize();
    const N2 = N.clone().addScaledVector(F, -N.dot(F)).addScaledVector(D2, -N.dot(D2)).normalize();
    const Mt = new THREE.Matrix4().makeBasis(F.clone().normalize(), D2, N2);
    const R = Mt.multiply(Mm.transpose());
    this.root.quaternion.setFromRotationMatrix(R);
    if (extraQ) this.root.quaternion.multiply(extraQ);
    const mp = this.restPos('middle-finger-phalanx-proximal').multiplyScalar(this.root.scale.x).applyQuaternion(this.root.quaternion);
    this.root.position.copy(knuckle).sub(mp);
  }
}

export async function loadHands() {
  const [r, l] = await Promise.all([parse(rightGLB), parse(leftGLB)]);
  return { right: new FPHand(r, 'right'), left: new FPHand(l, 'left') };
}

// ------------------------------------------------------------------ gloved two-hand grip rig for the realistic pistol
import { fabricNormalTexture, vnoise } from './textures.js';

const G = 24.5 * Math.PI / 180;
const F = new THREE.Vector3(Math.cos(G), -Math.sin(G), 0), D = new THREE.Vector3(-Math.sin(G), -Math.cos(G), 0);
const POSE = {
  right: { knuckle: [0.046, -0.072, 0.024], curl: { 'middle-finger': [0, 1.45, 1.6, 0.75], 'ring-finger': [0, 1.45, 1.6, 0.75], 'pinky-finger': [0, 1.45, 1.6, 0.75], thumb: [0.45, 0.2, 0.05] }, thumbTwist: [0.3, 0, 0],
    indexOff: [0, 0.05, 0.08, 0.05], indexOn: [0, 0.5, 0.8, 0.3], spreadOff: 0.45, spreadOn: 0.2, elbow: [-0.14, -0.34, 0.22] },
  left: { knuckle: [0.062, -0.084, -0.036], curl: { 'index-finger': [0, 1.15, 1.2, 0.4], 'middle-finger': [0, 1.15, 1.2, 0.4], 'ring-finger': [0, 1.15, 1.2, 0.4], 'pinky-finger': [0, 1.15, 1.2, 0.4], thumb: [0.35, -0.1, 0.0] }, thumbTwist: [-0.25, 0, 0], elbow: [-0.12, -0.35, -0.24] },
};

function sleeveGeo(a, b, r0, r1) { // cloth tube with wrinkles bunched near the cuff
  const len = a.distanceTo(b);
  const g = new THREE.CylinderGeometry(r1, r0, len, 22, 18, true);
  const p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const u = v.y / len + 0.5, ang = Math.atan2(v.z, v.x);
    const wr = 1 + 0.15 * Math.sin(u * 40 + Math.sin(ang * 3) * 2) * Math.exp(-u * 3) + 0.06 * Math.sin(ang * 4 + u * 3) + 0.05 * (vnoise(ang * 2 + 3, u * 9) - 0.5);
    p.setX(i, v.x * wr); p.setZ(i, v.z * wr);
  }
  g.computeVertexNormals(); g.translate(0, len / 2, 0);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize())); g.translate(a.x, a.y, a.z);
  return g;
}

export async function createFPHands(model) {
  const { right, left } = await loadHands();
  const weave = fabricNormalTexture(); weave.repeat.set(36, 36);
  const glove = new THREE.MeshPhysicalMaterial({ color: 0x2e2a25, roughness: 0.85, normalMap: weave, normalScale: new THREE.Vector2(0.3, 0.3), sheen: 0.15, sheenColor: new THREE.Color(0x3a342c), sheenRoughness: 0.7 });
  const cuffMat = new THREE.MeshStandardMaterial({ color: 0x1b1916, roughness: 0.85, normalMap: weave });
  const sleeveMat = new THREE.MeshStandardMaterial({ color: 0x4f4838, roughness: 0.95, normalMap: weave, normalScale: new THREE.Vector2(0.25, 0.25), side: THREE.FrontSide });
  const group = new THREE.Group();
  const sides = {};
  for (const [name, hand] of [['right', right], ['left', left]]) {
    const P = POSE[name];
    const g = new THREE.Group(); group.add(g); g.add(hand.root);
    hand.mesh.material = glove;
    hand.root.scale.setScalar(0.97);
    hand.place(F, D, new THREE.Vector3(0, 0, name === 'right' ? -1 : 1), new THREE.Vector3(...P.knuckle));
    hand.mesh.userData.cast = true;
    hand.setPose({ curl: P.curl, thumbTwist: P.thumbTwist || [0, 0, 0] });
    // forearm: glove cuff over the open wrist, then the sleeve to the elbow
    model.add(group); model.updateMatrixWorld(true);
    const w = model.worldToLocal(hand.jointPos('wrist'));
    const elbow = w.clone().add(new THREE.Vector3(...P.elbow));
    const dir = elbow.clone().sub(w).normalize();
    const cuffA = w.clone().addScaledVector(dir, 0.006), cuffB = w.clone().addScaledVector(dir, 0.075);
    const mk = (geo, mat) => { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; m.userData.cast = true; g.add(m); return m; };
    const qd = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    mk(new THREE.CylinderGeometry(0.027, 0.025, cuffA.distanceTo(cuffB), 22, 1, true).scale(1, 1, 0.78).translate(0, cuffA.distanceTo(cuffB) / 2, 0)
      .applyQuaternion(qd).translate(cuffA.x, cuffA.y, cuffA.z), cuffMat);
    mk(new THREE.TorusGeometry(0.026, 0.0022, 6, 22).rotateX(Math.PI / 2).scale(1, 1, 0.78).applyQuaternion(qd).translate(cuffA.x, cuffA.y, cuffA.z), cuffMat); // glove edge lip
    mk(sleeveGeo(w.clone().addScaledVector(dir, 0.055), elbow.clone().addScaledVector(dir, 0.12), 0.036, 0.05), sleeveMat);
    sides[name] = { hand, g, P, wrist: w.clone() };
  }
  const state = { trigger: 0, supportOff: 0 };
  let lastT = -1;
  function update() {
    const t = state.trigger;
    if (Math.abs(t - lastT) > 0.003) {
      lastT = t;
      const P = POSE.right, idx = P.indexOff.map((v, i) => v + (P.indexOn[i] - v) * t);
      right.setPose({ curl: { ...P.curl, 'index-finger': idx }, spread: { 'index-finger': P.spreadOff + (P.spreadOn - P.spreadOff) * t }, thumbTwist: P.thumbTwist });
    }
    const o = state.supportOff, L = sides.left.g;
    const wq = sides.left.wrist; L.rotation.set(0.4 * o, 0, -0.25 * o);
    const rw = wq.clone().applyEuler(L.rotation); // rotate about the wrist, then drop the hand away
    L.position.set(wq.x - rw.x - 0.04 * o, wq.y - rw.y - 0.07 * o, wq.z - rw.z - 0.05 * o);
  }
  update();
  return { group, state, update };
}
