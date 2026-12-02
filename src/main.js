// Fun Gun — Desert Range. Entry point: renderer, scenes, systems, menu, game loop.
import * as THREE from 'three';
import { World, BENCH } from './world.js';
import { Post } from './post.js';
import { createRealisticPistol } from './glock.js';
import { makeMaterials } from './pistol.js';
import { AudioSys } from './audio.js';
import { PhysWorld } from './phys.js';
import { Effects } from './effects.js';
import { Targets } from './targets.js';
import { bulletImpact } from './impacts.js';
import { Weapon } from './weapon.js';
import { Player } from './player.js';
import { HUD } from './hud.js';
import { Menu, loadSettings, saveSettings } from './menu.js';
import { radialTexture } from './textures.js';

const q = new URLSearchParams(location.search);
const settings = loadSettings();
const QUALITY = { low: { shadow: 1024, ao: false, pr: 1 }, medium: { shadow: 2048, ao: false, pr: 1.5 }, high: { shadow: 4096, ao: true, pr: 2 } };
const qual = () => QUALITY[settings.shadows] || QUALITY.high;

// ---------------------------------------------------------------- renderer & scenes
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, qual().pr));
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.AgXToneMapping;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(72, innerWidth / innerHeight, 0.05, 12000);
const vmScene = new THREE.Scene();
const vmCamera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.01, 20);
vmScene.add(vmCamera);

const menu = new Menu(settings, { onPlay: () => startPlay(), onChange: applySetting });
const hud = new HUD(); hud.show(false);
menu.onHelp = () => hud.help(!hud.helpOn);

const audio = new AudioSys(); audio.volume = settings.volume;
const world = new World({ renderer, scene, audio, shadowSize: qual().shadow });
const phys = new PhysWorld(world.groundHeight); phys.surfaces = world.surfaces;
const fx = new Effects(scene, phys, audio, makeMaterials());
const targets = new Targets({ scene, world, phys, effects: fx, audio });

// viewmodel lighting (own sun with a tight shadow frustum => crisp contact shadows on the gun/hands)
const vmSun = new THREE.DirectionalLight(0xffffff, 2); vmSun.castShadow = true; vmSun.shadow.mapSize.set(1024, 1024);
Object.assign(vmSun.shadow.camera, { left: -0.4, right: 0.4, top: 0.4, bottom: -0.4, near: 0.05, far: 4 });
vmSun.shadow.bias = -0.0004; vmSun.shadow.normalBias = 0.004;
const vmHemi = new THREE.HemisphereLight(0xffffff, 0x886644, 0.4);
const vmFlood = new THREE.PointLight(0xfff0d6, 0, 3, 1.5); vmFlood.position.set(0.4, 0.5, 0.2);
vmScene.add(vmSun, vmSun.target, vmHemi); vmCamera.add(vmFlood);
const muzzleLight = new THREE.PointLight(0xffa04a, 0, 9, 2); scene.add(muzzleLight);

const pistol = createRealisticPistol();
fx.attachFlash(pistol.anchors.muzzle);
const post = new Post(renderer, scene, camera, vmScene, vmCamera, { ao: qual().ao });

const player = new Player(camera, world);
player.sensitivity = settings.sensitivity;
const weapon = new Weapon({ pistol, vmCamera, camera, audio, fx, settings });

function syncVM() {
  vmScene.environment = scene.environment; vmScene.environmentIntensity = scene.environmentIntensity;
  vmScene.environmentRotation.copy(scene.environmentRotation);
  vmSun.color.copy(world.sun.color); vmSun.intensity = world.sun.intensity;
  vmHemi.color.copy(world.hemi.color); vmHemi.groundColor.copy(world.hemi.groundColor); vmHemi.intensity = world.hemi.intensity;
  vmFlood.intensity = world.tod.flood ? 1.4 : 0;
}
function setTOD(i) {
  const t = world.setTimeOfDay(i); syncVM();
  targets.setStatus({ tod: t.name });
  return t;
}
targets.actions.timeOfDay = () => { const t = setTOD(world.todIndex + 1); settings.tod = world.todIndex; saveSettings(settings); hud.toast('Time of day: ' + t.name); };
targets.actions.malfunctions = () => { settings.malfunctions = !settings.malfunctions; saveSettings(settings); targets.setStatus({ malfunctions: settings.malfunctions }); hud.toast('Malfunctions ' + (settings.malfunctions ? 'ON (≈1 in 40 shots)' : 'OFF')); };
targets.setStatus({ malfunctions: settings.malfunctions });

// ---------------------------------------------------------------- events -> HUD
targets.onEvent = (type, d) => {
  if (type === 'score') hud.pop(d.label, d.good);
  else if (type === 'hitmarker') hud.hitmarker(d && d.steel);
  else if (type === 'toast') hud.toast(d);
  else if (type === 'drill') hud.drill(d);
};
const PARTS = ['Frame (polymer) + trigger group', 'Slide (+ sights, extractor)', 'Barrel (Browning tilt lock)', 'Recoil spring assembly', 'Magazine (17 rds)'];
weapon.onEvent = (type, d) => {
  if (type === 'toast') hud.toast(d);
  else if (type === 'status') hud.status(d);
  else if (type === 'malfunction') hud.malf(weapon._malfHint());
  else if (type === 'shot') {
    muzzleLight.position.copy(d.pos); muzzleLight.intensity = world.tod.flood ? 60 : 25;
    const fwd = camera.getWorldDirection(new THREE.Vector3());
    fx.smoke(d.pos.clone().addScaledVector(fwd, 0.05), fwd, 3, 0.7);           // muzzle puff
    setTimeout(() => fx.smoke(weapon._vmToWorld(pistol.anchors.ejectPort, new THREE.Vector3()), new THREE.Vector3(0, 0.3, 0), 1, 0.35), 40); // port wisp
  }
  else if (type === 'inspect') hud.inspect(d, pistol.stripSteps[weapon.stripTarget].name, PARTS);
  else if (type === 'strip') hud.inspect(true, d.name, PARTS);
};
const ray = new THREE.Raycaster();
weapon.onShot = (origin, dir) => {
  ray.set(origin, dir); ray.far = 600; ray.near = 0.1;
  const hits = ray.intersectObjects(hitList(), false);
  let h = hits.find((x) => x.object.visible !== false);
  const g = world.raycastGround(origin, dir, h ? h.distance : 600);
  if (g && (!h || g.distance < h.distance)) h = g;
  if (!h) return;
  // the bullet arrives ~d/360 s later: keep the hit point in the target's local space so holes stay on moving targets
  const local = h.object.worldToLocal(h.point.clone());
  setTimeout(() => {
    if (!h.object.parent) return; // target was removed in flight
    h.object.updateMatrixWorld(); h.point.copy(h.object.localToWorld(local));
    bulletImpact(h, dir, { fx, audio, listener: camera.position });
  }, Math.min(120, h.distance / 0.36));
};
function hitList() { return [...world.hittables, ...targets.hittables]; } // rebuilt per shot (props come and go)

// ---------------------------------------------------------------- settings
function applySetting(k, v) {
  if (k === 'sensitivity') player.sensitivity = v;
  if (k === 'volume') audio.setVolume(v);
  if (k === 'malfunctions') targets.setStatus({ malfunctions: v });
  if (k === 'shadows') {
    const Q = qual();
    renderer.setPixelRatio(Math.min(devicePixelRatio, Q.pr)); onResize();
    world.sun.shadow.mapSize.set(Q.shadow, Q.shadow); if (world.sun.shadow.map) { world.sun.shadow.map.dispose(); world.sun.shadow.map = null; }
    post.setQuality({ ao: Q.ao });
  }
}

// ---------------------------------------------------------------- modes
let mode = 'menu';
const canvas = renderer.domElement;
function startPlay() {
  audio.init(); audio.setVolume(settings.volume);
  if (mode === 'menu') {
    setTOD(settings.tod || 0);
    player.spawn();
    vmCamera.add(pistol.root); pistol.root.position.set(0.16, -0.18, -0.4); pistol.root.rotation.set(0, 0, 0);
    vmCamera.fov = 55; vmCamera.updateProjectionMatrix();
  }
  mode = 'play';
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  menuShadow.visible = false;
  menu.hide(); hud.show(true); hud.help(false);
  if (canvas.requestPointerLock) { try { const p = canvas.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch { /* ignore */ } }
}
function pause() {
  if (mode !== 'play') return;
  mode = 'pause';
  menu.show('pause'); hud.show(false);
  weapon.setAim(false); weapon.setTrigger(false); weapon.vHeld = 0; weapon.vLocked = false; weapon._pendingFire = null;
  if (audio.ctx) audio.ctx.suspend();
  for (const k in player.keys) player.keys[k] = false;
}
function releaseInputs() { for (const k in player.keys) player.keys[k] = false; weapon.setAim(false); weapon.setTrigger(false); weapon.vHeld = 0; }
addEventListener('blur', releaseInputs);
document.addEventListener('pointerlockerror', () => { if (mode === 'play' && !q.get('nolock')) pause(); });
document.addEventListener('pointerlockchange', () => { if (!document.pointerLockElement && mode === 'play' && !q.get('nolock')) pause(); });

// ---------------------------------------------------------------- input
addEventListener('keydown', (e) => {
  if (mode !== 'play') return;
  if (e.repeat && e.code !== 'KeyW' && e.code !== 'KeyA' && e.code !== 'KeyS' && e.code !== 'KeyD') return;
  player.keys[e.code] = true;
  switch (e.code) {
    case 'KeyR': weapon.reload(); break;
    case 'KeyX': weapon.dropMag(); break;
    case 'KeyV': weapon.rackDown(); break;
    case 'KeyC': weapon.chamberCheck(); break;
    case 'KeyZ': weapon.magCheck(); break;
    case 'KeyF': weapon.toggleInspect(); break;
    case 'KeyE': if (weapon.inspect) weapon.stripStep(1); else interact(); break;
    case 'KeyQ': if (weapon.inspect) weapon.stripStep(-1); break;
    case 'KeyH': hud.help(!hud.helpOn); break;
    case 'KeyT': targets.actions.timeOfDay(); break;
    case 'Escape': pause(); break;
  }
});
addEventListener('keyup', (e) => { player.keys[e.code] = false; if (e.code === 'KeyV' && mode === 'play') weapon.rackUp(); });
canvas.addEventListener('mousedown', (e) => {
  if (mode !== 'play') return;
  if (!document.pointerLockElement && !q.get('nolock')) { startPlay(); return; }
  if (e.button === 0) { weapon.setTrigger(true); weapon.fire(new THREE.Vector3(player.vel.x, 0, player.vel.z)); }
  if (e.button === 2) weapon.setAim(true);
});
addEventListener('mouseup', (e) => { if (e.button === 0) weapon.setTrigger(false); if (e.button === 2) weapon.setAim(false); });
addEventListener('contextmenu', (e) => e.preventDefault());
addEventListener('mousemove', (e) => {
  if (mode === 'menu') { menuMouse.set(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5); return; }
  if (mode !== 'play' || !document.pointerLockElement) return;
  if (weapon.inspect) weapon.inspectDrag(e.movementX, e.movementY);
  else player.onMouse(e.movementX, e.movementY);
});
addEventListener('wheel', (e) => { if (mode === 'play' && weapon.inspect) weapon.inspectWheel(e.deltaY); }, { passive: true });

function interact() {
  const h = lookAtButton();
  if (h) h.object.userData.interact();
}
const _fwd = new THREE.Vector3();
function lookAtButton() {
  ray.set(camera.position, camera.getWorldDirection(_fwd)); ray.near = 0; ray.far = 2.6;
  return ray.intersectObjects(targets.interactables, false)[0] || null;
}

// footsteps / landing
player.onStep = (sp) => { if (audio.ctx) audio._noise({ dur: 0.07, type: 'lowpass', freq: 500 + sp * 80, gain: 0.05 + sp * 0.01 }); };
player.onLand = () => { if (audio.ctx) audio._noise({ dur: 0.12, type: 'lowpass', freq: 380, gain: 0.18 }); };

// ---------------------------------------------------------------- menu scene (pistol floating over the bench, golden hour)
const menuMouse = new THREE.Vector2();
// soft contact shadow on the bench under the floating menu pistol
const menuShadow = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.2), new THREE.MeshBasicMaterial({ map: radialTexture([[0, 'rgba(0,0,0,0.55)'], [0.6, 'rgba(0,0,0,0.2)'], [1, 'rgba(0,0,0,0)']]), transparent: true, depthWrite: false }));
menuShadow.rotation.x = -Math.PI / 2; menuShadow.position.set(0, BENCH.h + 0.004, BENCH.z); menuShadow.layers.set(2); scene.add(menuShadow);
function enterMenu() {
  mode = 'menu';
  setTOD(1);
  vmScene.add(pistol.root);
  weapon.inspect = false; weapon.inspectAmt = 0; weapon.stripTarget = 0;
  pistol.state.handsVisible = false; pistol.spin.rotation.set(0, 0, 0);
  menu.show('main'); hud.show(false);
}
function updateMenu(t) {
  const target = new THREE.Vector3(0, BENCH.h + 0.25, BENCH.z);
  const ang = -0.78 + menuMouse.x * 0.22;
  camera.position.set(target.x + Math.sin(ang) * 0.72, target.y + 0.1 - menuMouse.y * 0.08, target.z + Math.cos(ang) * 0.72);
  // look left of the gun so it sits in the right third (menu on the left)
  const side = new THREE.Vector3(Math.cos(ang), 0, -Math.sin(ang));
  camera.lookAt(target.x - side.x * 0.2, target.y - 0.01, target.z - side.z * 0.2);
  if (camera.fov !== 50) { camera.fov = 50; camera.updateProjectionMatrix(); }
  const r = pistol.root;
  r.position.set(target.x, target.y + Math.sin(t * 1.3) * 0.015, target.z);
  r.rotation.set(Math.sin(t * 0.7) * 0.06, t * 0.35, Math.sin(t * 0.5) * 0.05);
  menuShadow.visible = true; menuShadow.rotation.z = -t * 0.35; menuShadow.material.opacity = 0.8 - Math.sin(t * 1.3) * 0.15;
  pistol.state.slide = Math.max(0, Math.sin(t * 0.9) - 0.94) * 0.7;  // occasional slide pull
  pistol.update();
  vmCamera.position.copy(camera.position); vmCamera.quaternion.copy(camera.quaternion);
  if (vmCamera.fov !== camera.fov) { vmCamera.fov = camera.fov; vmCamera.updateProjectionMatrix(); }
}

// ---------------------------------------------------------------- loop
function onResize() {
  camera.aspect = vmCamera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); vmCamera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight); post.setSize(innerWidth, innerHeight);
}
addEventListener('resize', onResize);
const timer = new THREE.Timer();
let t = 0;
function frame() {
  requestAnimationFrame(frame);
  timer.update();
  const dt = Math.min(timer.getDelta(), 0.05); t += dt;
  if (mode === 'menu') updateMenu(t);
  else if (mode === 'play') {
    if (camera.fov === 50) { camera.fov = player.fov; camera.updateProjectionMatrix(); }
    const pin = player.update(dt, weapon);
    vmCamera.position.copy(camera.position); vmCamera.quaternion.copy(camera.quaternion);
    weapon.update(dt, pin);
    hud.ammo(weapon.mag ? weapon.mag.count : null, weapon.chamber === 'live');
    hud.crosshair(weapon.ads < 0.3 && weapon.inspectAmt < 0.3, Math.min(14, player.speed * 3));
    hud.malf(weapon.malf ? weapon._malfHint() : '');
    const b = weapon.inspect ? null : lookAtButton();
    hud.prompt(b ? b.object.userData.label : null);
  } else {
    vmCamera.position.copy(camera.position); vmCamera.quaternion.copy(camera.quaternion);
  }
  // background blur behind the gun in the menu and while inspecting
  const dofWant = mode === 'menu' ? 1 : mode === 'play' ? weapon.inspectAmt : 0;
  post._dofCur = (post._dofCur || 0) + (dofWant - (post._dofCur || 0)) * Math.min(1, dt * 6);
  post.setDof(post._dofCur, mode === 'menu' ? 0.8 : 1.0);
  muzzleLight.intensity *= Math.pow(0.0005, dt);
  world.update(dt, t, camera.position);
  const simDt = mode === 'pause' ? 0 : dt; // freeze drills, physics and particles while paused
  targets.update(simDt, t, camera.position);
  phys.step(simDt);
  fx.update(simDt);
  const sd = world.sunDir.y > 0.05 ? world.sunDir : new THREE.Vector3(0.3, 0.8, 0.4).normalize();
  vmSun.target.position.copy(camera.position); vmSun.position.copy(camera.position).addScaledVector(sd, 2);
  post.render(dt);
}

enterMenu();
syncVM();
requestAnimationFrame(() => { menu.ready(); });
frame();

// debug / test hooks
window.__game = {
  world, targets, weapon, player, pistol, fx, audio, hud, camera,
  start: () => startPlay(),
  look: (x, y, z) => { const d = new THREE.Vector3(x, y, z).sub(camera.position); player.yaw = Math.atan2(-d.x, -d.z); player.pitch = Math.atan2(d.y, Math.hypot(d.x, d.z)); },
  setTOD, renderInfo: () => ({ calls: renderer.info.render.calls, tris: renderer.info.render.triangles, geos: renderer.info.memory.geometries, tex: renderer.info.memory.textures }),
};
if (q.get('autostart')) setTimeout(() => { startPlay(); if (q.get('tod')) setTOD(+q.get('tod')); }, 200);
