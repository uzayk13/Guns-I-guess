// Procedural Glock-style polymer striker pistol (generic, unbranded).
// Model space ("side" frame): +X = muzzle direction, +Y = up, +Z = right side of the gun.
// The `model` group is rotated so +X points to -Z (camera forward).
import * as THREE from 'three';
import { Brush, Evaluator, SUBTRACTION } from 'three-bvh-csg';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { stippleTexture, brushedMetalTexture } from './textures.js';

export const GRIP_ANGLE = 21 * Math.PI / 180;
export const MAG_CAPACITY = 17;
export const SIGHT_Y = 0.0197; // height of the sight line in model space
const MAG_TOP = new THREE.Vector2(0.0305, -0.0165);
const MAG_DIR = new THREE.Vector2(-Math.sin(GRIP_ANGLE), -Math.cos(GRIP_ANGLE));

const evaluator = new Evaluator();
evaluator.useGroups = false;

function subtract(geom, cutters) {
  let a = new Brush(geom);
  a.updateMatrixWorld();
  for (const c of cutters) {
    const b = new Brush(c.geom);
    if (c.pos) b.position.set(...c.pos);
    if (c.rot) b.rotation.set(...c.rot);
    b.updateMatrixWorld();
    a = evaluator.evaluate(a, b, SUBTRACTION);
  }
  return a.geometry;
}

const box = (x, y, z) => new THREE.BoxGeometry(x, y, z);
function placed(geo, pos, rot) {
  const g = geo.clone();
  const m = new THREE.Matrix4().compose(new THREE.Vector3(...pos),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(...(rot || [0, 0, 0]))), new THREE.Vector3(1, 1, 1));
  g.applyMatrix4(m);
  return g;
}
function mesh(geo, mat, cast = true) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = true;
  return m;
}

// ---------- materials ----------
export function makeMaterials() {
  const stip = stippleTexture(); stip.repeat.set(220, 220);
  const brushed = brushedMetalTexture(); brushed.repeat.set(30, 30);
  return {
    slide: new THREE.MeshStandardMaterial({ color: 0x1f2023, metalness: 0.82, roughness: 0.36, roughnessMap: brushed, envMapIntensity: 1.1 }),
    frame: new THREE.MeshStandardMaterial({ color: 0x18181a, metalness: 0.0, roughness: 0.78, bumpMap: stip, bumpScale: 1.2 }),
    polymer: new THREE.MeshStandardMaterial({ color: 0x1b1b1d, metalness: 0.05, roughness: 0.6 }),
    barrel: new THREE.MeshStandardMaterial({ color: 0x55575b, metalness: 0.9, roughness: 0.28, envMapIntensity: 1.2 }),
    steel: new THREE.MeshStandardMaterial({ color: 0x8c9096, metalness: 1.0, roughness: 0.3 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.9 }),
    white: new THREE.MeshStandardMaterial({ color: 0xf4f4f0, roughness: 0.5, emissive: 0x333333 }),
    brass: new THREE.MeshStandardMaterial({ color: 0xd2a74e, metalness: 1.0, roughness: 0.28 }),
    copper: new THREE.MeshStandardMaterial({ color: 0xb8683e, metalness: 1.0, roughness: 0.32 }),
    follower: new THREE.MeshStandardMaterial({ color: 0xd8691d, roughness: 0.55 }),
    glove: new THREE.MeshStandardMaterial({ color: 0x2b2a27, roughness: 0.85 }),
    sleeve: new THREE.MeshStandardMaterial({ color: 0x8a7a5c, roughness: 0.95 }),
  };
}

// ---------- ammunition ----------
let _cartGeo = null;
function cartridgeGeos() {
  if (_cartGeo) return _cartGeo;
  // case: lathe around Y, base at y=0, mouth at y=0.0192
  const casePts = [
    [0, 0], [0.0048, 0], [0.00495, 0.0006], [0.0041, 0.0012], [0.0041, 0.0018], [0.00488, 0.0024],
    [0.00482, 0.0192], [0.0045, 0.0192], [0.0045, 0.003], [0, 0.003],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const bulletPts = [
    [0, 0.0135], [0.00451, 0.0135], [0.00451, 0.0215], [0.0042, 0.0245], [0.0032, 0.0272], [0.0016, 0.029], [0, 0.0294],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const c = new THREE.LatheGeometry(casePts, 16); c.rotateZ(-Math.PI / 2);
  const b = new THREE.LatheGeometry(bulletPts, 16); b.rotateZ(-Math.PI / 2);
  _cartGeo = { case: c, bullet: b };
  return _cartGeo;
}
// along +X, base at x=0
export function makeCartridge(mats, spent = false) {
  const g = new THREE.Group();
  const geos = cartridgeGeos();
  g.add(mesh(geos.case, mats.brass));
  if (!spent) g.add(mesh(geos.bullet, mats.copper));
  return g;
}

// ---------- the pistol ----------
export function createPistol(mats = makeMaterials()) {
  const root = new THREE.Group();       // placed by owner (viewmodel / world)
  const spin = new THREE.Group();       // inspect rotation
  const model = new THREE.Group();      // side-frame space
  model.rotation.y = Math.PI / 2;
  root.add(spin); spin.add(model);

  const parts = {};

  // ---------------- FRAME ----------------
  const frameG = new THREE.Group(); model.add(frameG); parts.frame = frameG;
  {
    const f = new THREE.Shape();
    f.moveTo(0.000, -0.0175);
    f.lineTo(0.175, -0.0175);
    f.lineTo(0.1775, -0.0195);
    f.lineTo(0.1775, -0.0300);
    f.lineTo(0.098, -0.0310);
    f.quadraticCurveTo(0.0915, -0.0315, 0.0905, -0.038);
    f.lineTo(0.0895, -0.0585);
    f.lineTo(0.0925, -0.0605);
    f.lineTo(0.0905, -0.0645);
    f.quadraticCurveTo(0.088, -0.0665, 0.083, -0.0665);
    f.lineTo(0.054, -0.0665);
    f.quadraticCurveTo(0.0475, -0.066, 0.0445, -0.0605);
    f.quadraticCurveTo(0.0425, -0.0700, 0.0395, -0.0780);
    f.lineTo(0.0235, -0.1160);
    f.quadraticCurveTo(0.0215, -0.1195, 0.0175, -0.1195);
    f.lineTo(-0.0295, -0.1160);
    f.quadraticCurveTo(-0.0335, -0.1150, -0.0320, -0.1110);
    f.lineTo(-0.0040, -0.0420);
    f.quadraticCurveTo(-0.0020, -0.0335, -0.0105, -0.0285);
    f.quadraticCurveTo(-0.0150, -0.0255, -0.0125, -0.0215);
    f.lineTo(-0.0030, -0.0180);
    f.closePath();
    const h = new THREE.Path();
    h.moveTo(0.0835, -0.0345);
    h.lineTo(0.0835, -0.0575);
    h.quadraticCurveTo(0.0835, -0.0615, 0.0795, -0.0615);
    h.lineTo(0.0560, -0.0615);
    h.quadraticCurveTo(0.0505, -0.0610, 0.0500, -0.0560);
    h.lineTo(0.0505, -0.0420);
    h.quadraticCurveTo(0.0515, -0.0345, 0.0580, -0.0345);
    h.closePath();
    f.holes.push(h);
    const D = 0.0235;
    let geo = new THREE.ExtrudeGeometry(f, { depth: D, bevelEnabled: true, bevelThickness: 0.0015, bevelSize: 0.0012, bevelSegments: 2, curveSegments: 8 });
    geo.translate(0, 0, -D / 2);
    const magCenter = MAG_TOP.clone().addScaledVector(MAG_DIR, 0.058);
    const cutters = [
      { geom: box(0.0325, 0.12, 0.0215), pos: [magCenter.x, magCenter.y, 0], rot: [0, 0, -GRIP_ANGLE] },
    ];
    for (const x of [0.118, 0.131, 0.144, 0.157]) cutters.push({ geom: box(0.0035, 0.004, 0.04), pos: [x, -0.0312, 0] });
    // trigger slot through the top of the guard opening
    cutters.push({ geom: box(0.012, 0.006, 0.008), pos: [0.066, -0.032, 0] });
    geo = subtract(geo, cutters);
    frameG.add(mesh(geo, mats.frame));

    // slide rails (steel inserts visible when slide is removed)
    const rail = mesh(box(0.022, 0.0025, 0.022), mats.steel); rail.position.set(0.012, -0.0165, 0); frameG.add(rail);
    const rail2 = mesh(box(0.02, 0.0025, 0.022), mats.steel); rail2.position.set(0.112, -0.0165, 0); frameG.add(rail2);
  }

  // trigger
  const trigger = new THREE.Group(); trigger.position.set(0.067, -0.033, 0); frameG.add(trigger); parts.trigger = trigger;
  {
    const s = new THREE.Shape();
    s.moveTo(0.0015, 0.002);
    s.quadraticCurveTo(0.0045, -0.012, -0.0005, -0.0225);
    s.lineTo(-0.0045, -0.0215);
    s.quadraticCurveTo(-0.0005, -0.011, -0.0035, 0.002);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.0045, bevelEnabled: true, bevelThickness: 0.0006, bevelSize: 0.0005, bevelSegments: 1, curveSegments: 8 });
    g.translate(0, 0, -0.00225);
    trigger.add(mesh(g, mats.polymer));
    const tab = mesh(box(0.0025, 0.012, 0.0018), mats.dark); tab.position.set(0.0012, -0.012, 0); trigger.add(tab);
  }

  // slide stop lever (left side, -Z)
  const slideStop = new THREE.Group(); slideStop.position.set(0.060, -0.0185, -0.0138); frameG.add(slideStop); parts.slideStop = slideStop;
  { const l = mesh(new RoundedBoxGeometry(0.016, 0.0032, 0.0022, 1, 0.0007), mats.steel); l.position.x = -0.006; slideStop.add(l); }
  // takedown lever
  const takedown = new THREE.Group(); takedown.position.set(0.1015, -0.0205, 0); frameG.add(takedown); parts.takedown = takedown;
  takedown.add(mesh(box(0.0045, 0.0065, 0.0292), mats.steel));
  // magazine release button (left)
  const magRel = mesh(new RoundedBoxGeometry(0.007, 0.0095, 0.003, 1, 0.001), mats.polymer); magRel.position.set(0.0455, -0.0415, -0.0136); frameG.add(magRel);

  // ---------------- RECOIL SPRING ASSEMBLY ----------------
  const springG = new THREE.Group(); model.add(springG); parts.spring = springG;
  const SPRING_REAR = 0.052, SPRING_FRONT = 0.1795, SPRING_LEN = SPRING_FRONT - SPRING_REAR;
  const springCoil = new THREE.Group(); springCoil.position.set(SPRING_REAR, -0.0108, 0); springG.add(springCoil);
  {
    const rod = mesh(new THREE.CylinderGeometry(0.0016, 0.0016, 0.131, 10), mats.steel);
    rod.rotation.z = Math.PI / 2; rod.position.set(SPRING_REAR + 0.0655, -0.0108, 0); springG.add(rod);
    const flange = mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.002, 16), mats.polymer);
    flange.rotation.z = Math.PI / 2; flange.position.set(SPRING_REAR - 0.001, -0.0108, 0); springG.add(flange);
    class Helix extends THREE.Curve {
      getPoint(t, out = new THREE.Vector3()) { const a = t * Math.PI * 2 * 22; return out.set(t * SPRING_LEN, Math.cos(a) * 0.0032, Math.sin(a) * 0.0032); }
    }
    const coil = mesh(new THREE.TubeGeometry(new Helix(), 440, 0.00065, 5, false), mats.steel, false);
    springCoil.add(coil);
  }

  // ---------------- BARREL ----------------
  const barrelG = new THREE.Group(); model.add(barrelG); parts.barrel = barrelG;
  const barrelPivot = new THREE.Group(); barrelPivot.position.set(0.17, 0, 0); barrelG.add(barrelPivot);
  const barrelBody = new THREE.Group(); barrelBody.position.set(-0.17, 0, 0); barrelPivot.add(barrelBody);
  {
    const tube = mesh(new THREE.CylinderGeometry(0.0064, 0.0064, 0.112, 20), mats.barrel);
    tube.rotation.z = Math.PI / 2; tube.position.set(0.1295, 0, 0); barrelBody.add(tube);
    const hood = mesh(new RoundedBoxGeometry(0.046, 0.0142, 0.0172, 2, 0.0015), mats.barrel);
    hood.position.set(0.0525, 0.0003, 0); barrelBody.add(hood);
    const lug = mesh(box(0.022, 0.009, 0.010), mats.barrel); lug.position.set(0.048, -0.0105, 0); barrelBody.add(lug);
    const bore = mesh(new THREE.CircleGeometry(0.0047, 20), mats.dark, false);
    bore.rotation.y = Math.PI / 2; bore.position.set(0.18565, 0, 0); barrelBody.add(bore);
    const chamberMouth = mesh(new THREE.CircleGeometry(0.0052, 20), mats.dark, false);
    chamberMouth.rotation.y = -Math.PI / 2; chamberMouth.position.set(0.0293, 0, 0); barrelBody.add(chamberMouth);
  }
  const chambered = makeCartridge(mats); chambered.position.set(0.0302, 0, 0); barrelBody.add(chambered);
  const muzzle = new THREE.Object3D(); muzzle.position.set(0.19, 0, 0); barrelBody.add(muzzle);

  // ---------------- SLIDE ----------------
  const slideG = new THREE.Group(); model.add(slideG); parts.slide = slideG;
  {
    const b = 0.0012, W = 0.0255;
    const s = new THREE.Shape();
    s.moveTo(b, -0.015 + b);
    s.lineTo(0.186 - b, -0.015 + b);
    s.lineTo(0.186 - b, 0.0085);
    s.lineTo(0.1785, 0.016 - b);
    s.lineTo(0.0045, 0.016 - b);
    s.lineTo(b, 0.0125);
    s.closePath();
    let geo = new THREE.ExtrudeGeometry(s, { depth: W - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 2, curveSegments: 4 });
    geo.translate(0, 0, -(W - 2 * b) / 2);
    const serr = [];
    for (let i = 0; i < 8; i++) for (const z of [-0.0136, 0.0136]) serr.push(placed(box(0.0013, 0.017, 0.0036), [0.009 + i * 0.0042, -0.0035, z]));
    for (let i = 0; i < 7; i++) for (const z of [-0.0136, 0.0136]) serr.push(placed(box(0.0013, 0.017, 0.0036), [0.137 + i * 0.0042, -0.0035, z]));
    const serrGeo = mergeGeometries(serr.map((g) => g.toNonIndexed()));
    geo = subtract(geo, [
      { geom: box(0.166, 0.0245, 0.0186), pos: [0.0945, -0.0048, 0] },          // internal channel
      { geom: new THREE.CylinderGeometry(0.0068, 0.0068, 0.03, 20), pos: [0.185, 0, 0], rot: [0, 0, Math.PI / 2] }, // muzzle opening
      { geom: new THREE.CylinderGeometry(0.0034, 0.0034, 0.03, 12), pos: [0.185, -0.0108, 0], rot: [0, 0, Math.PI / 2] },
      { geom: box(0.052, 0.014, 0.0175), pos: [0.0725, 0.0138, 0.0062] },       // ejection port (top/right)
      { geom: box(0.0045, 0.006, 0.006), pos: [0.002, 0.004, 0] },               // striker channel cap
      { geom: serrGeo.toNonIndexed ? serrGeo : serrGeo },
    ]);
    slideG.add(mesh(geo, mats.slide));
    // breech face plate (closes channel at rear, visible through port)
    const breech = mesh(box(0.004, 0.0215, 0.0186), mats.slide); breech.position.set(0.0135, -0.004, 0); slideG.add(breech);
    // rear plate
    const plate = mesh(new RoundedBoxGeometry(0.0016, 0.0150, 0.0170, 1, 0.0006), mats.dark); plate.position.set(0.0004, 0.0, 0); slideG.add(plate);
    // extractor (right side)
    const ext = mesh(box(0.024, 0.0035, 0.0012), mats.steel); ext.position.set(0.052, 0.0055, 0.0131); slideG.add(ext);

    // sights
    const rear = mesh(subtract(box(0.0095, 0.0058, 0.0165), [{ geom: box(0.012, 0.004, 0.0034), pos: [0, 0.0021, 0] }]), mats.polymer);
    rear.position.set(0.0115, 0.0165 + 0.0029 - 0.0011, 0); slideG.add(rear);
    // U outline on rear face of rear sight
    const uMat = mats.white;
    const ul = mesh(box(0.0004, 0.003, 0.0007), uMat, false); ul.position.set(0.0067, 0.0192, -0.0022); slideG.add(ul);
    const ur = ul.clone(); ur.position.z = 0.0022; slideG.add(ur);
    const ub = mesh(box(0.0004, 0.0007, 0.0051), uMat, false); ub.position.set(0.0067, 0.0178, 0); slideG.add(ub);
    const front = mesh(new RoundedBoxGeometry(0.0055, 0.0042, 0.0034, 1, 0.0006), mats.polymer);
    front.position.set(0.1755, SIGHT_Y - 0.0021, 0); slideG.add(front);
    const dot = mesh(new THREE.CircleGeometry(0.00085, 14), mats.white, false);
    dot.rotation.y = -Math.PI / 2; dot.position.set(0.17265, SIGHT_Y - 0.0012, 0); slideG.add(dot);
  }
  const ejectPort = new THREE.Object3D(); ejectPort.position.set(0.07, 0.012, 0.009); slideG.add(ejectPort);
  // stovepipe malfunction case (stuck in the port)
  const stovepipe = makeCartridge(mats, true);
  stovepipe.position.set(0.062, 0.006, 0.006); stovepipe.rotation.set(0.5, 0, 1.15); slideG.add(stovepipe);
  // double feed: a second round under the chambered one
  const doubleFeed = makeCartridge(mats); doubleFeed.position.set(0.036, -0.008, 0); doubleFeed.rotation.z = 0.25; model.add(doubleFeed);

  // ---------------- MAGAZINE ----------------
  const magG = new THREE.Group(); model.add(magG); parts.mag = magG;
  magG.position.set(MAG_TOP.x, MAG_TOP.y, 0); magG.rotation.z = -GRIP_ANGLE;
  const magRounds = [];
  {
    const bodyGeo = new RoundedBoxGeometry(0.031, 0.1035, 0.0215, 2, 0.0025);
    const body = mesh(bodyGeo, mats.polymer); body.position.set(0, -0.0535, 0); magG.add(body);
    const base = mesh(new RoundedBoxGeometry(0.036, 0.0085, 0.0265, 2, 0.002), mats.polymer); base.position.set(0.0012, -0.1075, 0); magG.add(base);
    // witness holes on the back
    for (let i = 0; i < 6; i++) {
      const wh = mesh(new THREE.CircleGeometry(0.0011, 10), mats.dark, false);
      wh.rotation.y = -Math.PI / 2; wh.position.set(-0.0156, -0.03 - i * 0.012, 0); magG.add(wh);
    }
    const follower = mesh(box(0.027, 0.004, 0.017), mats.follower); follower.position.set(0, -0.0025, 0); magG.add(follower);
    parts.follower = follower;
    // two visible rounds in the feed lips (staggered)
    for (let i = 0; i < 2; i++) {
      const c = makeCartridge(mats); c.position.set(-0.0125, -0.0045 - i * 0.0085, i ? -0.0035 : 0.0035); magG.add(c); magRounds.push(c);
    }
  }
  const magRest = magG.position.clone();
  const rest = { slideStop: slideStop.position.clone(), takedown: takedown.position.clone(), spring: new THREE.Vector3() };
  const hooks = [];

  // ---------------- HANDS (viewmodel only) ----------------
  const hands = new THREE.Group(); model.add(hands); parts.hands = hands;
  {
    const gripC = MAG_TOP.clone().addScaledVector(MAG_DIR, 0.06);
    // right hand wraps the grip
    const palm = mesh(new RoundedBoxGeometry(0.058, 0.082, 0.04, 3, 0.012), mats.glove, false);
    palm.position.set(gripC.x - 0.004, gripC.y - 0.004, 0.003); palm.rotation.z = -GRIP_ANGLE; hands.add(palm);
    const fingers = mesh(new RoundedBoxGeometry(0.03, 0.06, 0.05, 3, 0.012), mats.glove, false);
    fingers.position.set(gripC.x + 0.03, gripC.y - 0.012, -0.002); fingers.rotation.z = -GRIP_ANGLE; hands.add(fingers);
    const thumb = mesh(new RoundedBoxGeometry(0.05, 0.016, 0.016, 2, 0.006), mats.glove, false);
    thumb.position.set(0.028, -0.032, -0.019); thumb.rotation.z = -0.15; hands.add(thumb);
    // support hand (left) cupping
    const sup = mesh(new RoundedBoxGeometry(0.07, 0.07, 0.03, 3, 0.012), mats.glove, false);
    sup.position.set(gripC.x + 0.002, gripC.y - 0.006, -0.032); sup.rotation.z = -GRIP_ANGLE - 0.1; hands.add(sup);
    const supThumb = mesh(new RoundedBoxGeometry(0.055, 0.016, 0.016, 2, 0.006), mats.glove, false);
    supThumb.position.set(0.04, -0.026, -0.0205); supThumb.rotation.z = -0.1; hands.add(supThumb);
    // forearms toward the camera (behind = -X)
    const armGeo = new THREE.CylinderGeometry(0.033, 0.04, 0.38, 12);
    const armR = mesh(armGeo, mats.sleeve, false);
    armR.position.set(-0.16, -0.16, 0.06); armR.rotation.set(0.35, 0, 1.0); hands.add(armR);
    const armL = mesh(armGeo, mats.sleeve, false);
    armL.position.set(-0.15, -0.16, -0.13); armL.rotation.set(-0.55, 0, 1.0); hands.add(armL);
    const wristR = mesh(new THREE.CylinderGeometry(0.03, 0.033, 0.06, 12), mats.glove, false);
    wristR.position.set(-0.04, -0.095, 0.02); wristR.rotation.set(0.35, 0, 1.0); hands.add(wristR);
    const wristL = mesh(new THREE.CylinderGeometry(0.03, 0.033, 0.06, 12), mats.glove, false);
    wristL.position.set(-0.035, -0.095, -0.06); wristL.rotation.set(-0.55, 0, 1.0); hands.add(wristL);
  }

  // inspect-mode light (follows the gun)
  const inspectLight = new THREE.PointLight(0xfff1dd, 0, 0.8, 1.5);
  inspectLight.position.set(0.0, 0.12, 0.15); spin.add(inspectLight);

  // ---------------- STATE / ANIMATION ----------------
  const state = {
    slide: 0,          // meters back
    trigger: 0,        // 0..1
    slideStop: 0,      // 0..1 (engaged)
    magOut: 0,         // meters pulled out along mag axis
    magInserted: true, // whether the mag group is shown attached
    magCount: MAG_CAPACITY,
    chamber: true,
    stovepipe: false,
    doubleFeed: false,
    strip: 0,          // field-strip step progress (float)
    handsVisible: true,
  };

  // field strip key-frames (cumulative offsets in model space)
  const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
  const magOutVec = new THREE.Vector3(MAG_DIR.x, MAG_DIR.y, 0).multiplyScalar(0.12);
  const STRIP = [
    { name: 'Assembled', mag: V(0, 0), slide: V(0, 0), barrel: V(0, 0), spring: V(0, 0), take: 0, trig: 0 },
    { name: 'Magazine removed', mag: magOutVec.clone(), slide: V(0, 0), barrel: V(0, 0), spring: V(0, 0), take: 0, trig: 0 },
    { name: 'Trigger pulled · slide back · takedown lever down', mag: magOutVec.clone(), slide: V(-0.004, 0), barrel: V(-0.004, 0), spring: V(-0.004, 0), take: 1, trig: 1 },
    { name: 'Slide removed from frame', mag: magOutVec.clone(), slide: V(0.15, 0.03), barrel: V(0.15, 0.03), spring: V(0.15, 0.03), take: 1, trig: 1 },
    { name: 'Recoil spring assembly removed', mag: magOutVec.clone(), slide: V(0.15, 0.03), barrel: V(0.15, 0.03), spring: V(0.15, -0.025, 0.0), take: 1, trig: 1 },
    { name: 'Barrel removed — fully field stripped', mag: magOutVec.clone().add(V(0, 0, 0)), slide: V(0.15, 0.075), barrel: V(0.15, 0.03, 0), spring: V(0.15, -0.025), take: 1, trig: 1 },
  ];
  const ss = (x) => x * x * (3 - 2 * x);
  const tmp = new THREE.Vector3();

  function lerpStrip(key) {
    const s = THREE.MathUtils.clamp(state.strip, 0, STRIP.length - 1);
    const i = Math.min(Math.floor(s), STRIP.length - 2), f = ss(s - i);
    const a = STRIP[i][key], b = STRIP[i + 1][key];
    if (typeof a === 'number') return a + (b - a) * f;
    return tmp.copy(a).lerp(b, f);
  }

  function update() {
    const stripping = state.strip > 0.001;
    const slideBack = stripping ? 0 : state.slide;
    // slide
    const so = lerpStrip('slide');
    slideG.position.set(-slideBack + so.x, so.y, so.z);
    // barrel: travels with slide for ~3mm then tilts (Browning tilt) and stops
    const bo = lerpStrip('barrel');
    const bTravel = Math.min(slideBack, 0.0035);
    barrelG.position.set(-bTravel + bo.x, bo.y, bo.z);
    const tilt = THREE.MathUtils.clamp((slideBack - 0.002) / 0.008, 0, 1);
    barrelPivot.rotation.z = tilt * 0.035;
    // spring
    const sp = lerpStrip('spring');
    springG.position.set(sp.x + rest.spring.x, sp.y + rest.spring.y, sp.z + rest.spring.z);
    const springLen = SPRING_LEN - slideBack;
    springCoil.scale.x = springLen / SPRING_LEN;
    // trigger
    trigger.rotation.z = -0.32 * Math.max(state.trigger, lerpStrip('trig'));
    // slide stop
    slideStop.rotation.z = rest.slideStopAngle !== undefined ? rest.slideStopAngle * state.slideStop : 0.14 * state.slideStop;
    slideStop.position.y = rest.slideStop.y + 0.0012 * state.slideStop;
    takedown.position.y = rest.takedown.y - 0.0028 * lerpStrip('take');
    // mag
    const mo = lerpStrip('mag');
    magG.visible = state.magInserted;
    magG.position.set(magRest.x + MAG_DIR.x * state.magOut + mo.x, magRest.y + MAG_DIR.y * state.magOut + mo.y, mo.z);
    magRounds[0].visible = state.magCount >= 1;
    magRounds[1].visible = state.magCount >= 2;
    parts.follower.position.y = state.magCount > 0 ? -0.0125 : -0.0025;
    // chamber / malfunctions
    chambered.visible = state.chamber;
    stovepipe.visible = state.stovepipe && !stripping;
    doubleFeed.visible = state.doubleFeed && !stripping;
    hands.visible = state.handsVisible && !stripping;
    for (const h of hooks) h(state, stripping);
  }
  update();

  // gun visual center (for inspect orbit pivot)
  const center = new THREE.Vector3(0.075, -0.045, 0);

  return {
    root, spin, model, parts, state, update, mats,
    anchors: { muzzle, ejectPort, mag: magG },
    stripSteps: STRIP, center, inspectLight, sightY: SIGHT_Y, rest, hooks, realistic: false,
    inner: { frameG, slideG, barrelG, barrelBody, springG, springCoil, trigger, slideStop, takedown, magG, magRounds, chambered, stovepipe, doubleFeed, hands, muzzle, ejectPort, magRest },
    makeLooseMag: (rounds) => makeLooseMagazine(mats, rounds),
    magTop: MAG_TOP, magDir: MAG_DIR,
    setShadows(on) { root.traverse((o) => { if (o.isMesh) o.castShadow = on && o.userData.cast !== false; }); },
  };
}

// standalone dropped magazine mesh (for physics drops)
export function makeLooseMagazine(mats, rounds) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new RoundedBoxGeometry(0.031, 0.1035, 0.0215, 2, 0.0025), mats.polymer); body.position.y = -0.0535;
  const base = new THREE.Mesh(new RoundedBoxGeometry(0.036, 0.0085, 0.0265, 2, 0.002), mats.polymer); base.position.set(0.0012, -0.1075, 0);
  g.add(body, base);
  if (rounds > 0) { const c = makeCartridge(mats); c.position.set(-0.0125, -0.0045, 0.0035); g.add(c); }
  else { const f = new THREE.Mesh(new THREE.BoxGeometry(0.027, 0.004, 0.017), mats.follower); f.position.y = -0.0025; g.add(f); }
  // recenter
  const holder = new THREE.Group(); g.position.y = 0.055; holder.add(g);
  holder.traverse((o) => { if (o.isMesh) { o.castShadow = true; } });
  return holder;
}
