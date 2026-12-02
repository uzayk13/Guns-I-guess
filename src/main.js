// Phase 2 entry: walkable desert range with time of day + viewmodel pistol.
import * as THREE from 'three';
import { World } from './world.js';
import { Post } from './post.js';
import { createRealisticPistol } from './glock.js';
import { makeMaterials } from './pistol.js';
import { AudioSys } from './audio.js';
import { PhysWorld } from './phys.js';
import { Effects } from './effects.js';
import { Targets } from './targets.js';
import { bulletImpact } from './impacts.js';

const q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(72, innerWidth / innerHeight, 0.05, 12000);
const vmScene = new THREE.Scene();
const vmCamera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.01, 10);
vmScene.add(vmCamera);
const audio = new AudioSys();
const world = new World({ renderer, scene, audio });
const phys = new PhysWorld(world.groundHeight); phys.surfaces = world.surfaces;
const fx = new Effects(scene, phys, audio, makeMaterials());
const targets = new Targets({ scene, world, phys, effects: fx, audio });
targets.actions.timeOfDay = () => { const t = world.setTimeOfDay(world.todIndex + 1); syncVM(); targets.setStatus({ tod: t.name }); };
targets.onEvent = (type, data) => { if (type !== 'hitmarker') console.log('EVENT', type, JSON.stringify(data)); };
const ray = new THREE.Raycaster();
function shoot(dir) {
  ray.set(camera.position, dir.clone().normalize()); ray.far = 400;
  const hits = ray.intersectObjects([...world.hittables, ...targets.hittables], false);
  if (hits.length) bulletImpact(hits[0], dir.clone().normalize(), { fx, audio, listener: camera.position });
  audio.gunshot();
  return hits[0] && hits[0].object.userData.surface;
}
function interact() {
  ray.set(camera.position, camera.getWorldDirection(new THREE.Vector3())); ray.far = 2.6;
  const h = ray.intersectObjects(targets.interactables, false)[0];
  if (h) { h.object.userData.interact(); return h.object.userData.label; }
  return null;
}
const vmSun = new THREE.DirectionalLight(0xffffff, 2); vmSun.castShadow = true; vmSun.shadow.mapSize.set(1024, 1024);
Object.assign(vmSun.shadow.camera, { left: -0.35, right: 0.35, top: 0.35, bottom: -0.35, near: 0.05, far: 3 });
vmSun.shadow.bias = -0.0005;
const vmHemi = new THREE.HemisphereLight(0xffffff, 0x886644, 0.4);
vmScene.add(vmSun, vmSun.target, vmHemi);
const pistol = createRealisticPistol(); pistol.state.handsVisible = false; pistol.update();
vmCamera.add(pistol.root);
pistol.root.position.set(0.16, -0.16, -0.38);
const post = new Post(renderer, scene, camera, vmScene, vmCamera);

function syncVM() {
  vmScene.environment = scene.environment; vmScene.environmentIntensity = scene.environmentIntensity; vmScene.environmentRotation.copy(scene.environmentRotation);
  vmSun.color.copy(world.sun.color); vmSun.intensity = world.sun.intensity;
  vmHemi.color.copy(world.hemi.color); vmHemi.groundColor.copy(world.hemi.groundColor); vmHemi.intensity = world.hemi.intensity;
}
world.setTimeOfDay(+(q.get('tod') || 0)); syncVM();

// simple walker
const player = { pos: new THREE.Vector3(0, 0, 0.6), yaw: 0, pitch: 0 };
if (q.get('cam')) { const c = q.get('cam').split(',').map(Number); player.pos.set(c[0], c[1], c[2]); player.yaw = (c[3] || 0) * Math.PI / 180; player.pitch = (c[4] || 0) * Math.PI / 180; player.fly = true; }
if (q.get('nogun')) pistol.root.visible = false;
const keys = {};
addEventListener('keydown', (e) => { keys[e.code] = true; if (e.code === 'KeyT') { world.setTimeOfDay(world.todIndex + 1); syncVM(); } });
addEventListener('keyup', (e) => { keys[e.code] = false; });
renderer.domElement.addEventListener('mousedown', () => { audio.init(); if (!document.pointerLockElement) renderer.domElement.requestPointerLock && renderer.domElement.requestPointerLock(); else shoot(camera.getWorldDirection(new THREE.Vector3())); });
addEventListener('keydown', (e) => { if (e.code === 'KeyE') interact(); });
addEventListener('mousemove', (e) => { if (document.pointerLockElement) { player.yaw -= e.movementX * 0.0022; player.pitch = THREE.MathUtils.clamp(player.pitch - e.movementY * 0.0022, -1.5, 1.5); } });
addEventListener('resize', () => {
  camera.aspect = vmCamera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); vmCamera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight); post.setSize(innerWidth, innerHeight);
});
const clock = new THREE.Timer();
let t = 0;
function frame() {
  clock.update(); const dt = Math.min(clock.getDelta(), 0.05); t += dt;
  const f = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw)), r = new THREE.Vector3(-f.z, 0, f.x);
  const sp = (keys.ShiftLeft ? 6 : 3) * dt;
  if (keys.KeyW) player.pos.addScaledVector(f, sp); if (keys.KeyS) player.pos.addScaledVector(f, -sp);
  if (keys.KeyD) player.pos.addScaledVector(r, sp); if (keys.KeyA) player.pos.addScaledVector(r, -sp);
  const eyeY = player.fly ? player.pos.y : world.groundHeight(player.pos.x, player.pos.z) + 1.65;
  camera.position.set(player.pos.x, eyeY, player.pos.z);
  camera.rotation.set(player.pitch, player.yaw, 0, 'YXZ');
  vmCamera.position.copy(camera.position); vmCamera.quaternion.copy(camera.quaternion);
  world.update(dt, t, camera.position);
  targets.update(dt, t, camera.position);
  phys.step(dt);
  fx.update(dt);
  vmSun.target.position.copy(camera.position); vmSun.position.copy(camera.position).addScaledVector(world.sunDir.y > 0.05 ? world.sunDir : new THREE.Vector3(0.3, 0.8, 0.4).normalize(), 1.5);
  post.render(dt);
  requestAnimationFrame(frame);
}
frame();
window.__game = { world, camera, pistol, post, targets, fx, phys, audio,
  shootAt: (x, y, z) => shoot(new THREE.Vector3(x, y, z).sub(camera.position)),
  look: (x, y, z) => { const d = new THREE.Vector3(x, y, z).sub(camera.position); player.yaw = Math.atan2(-d.x, -d.z); player.pitch = Math.atan2(d.y, Math.hypot(d.x, d.z)); },
  interact, fov: (f) => { camera.fov = f; camera.updateProjectionMatrix(); } };
