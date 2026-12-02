// Realistic pistol viewer (double-click viewer.html). Sliders drive the same rig the game uses.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createRealisticPistol } from '../src/glock.js';

const r = new THREE.WebGLRenderer({ antialias: true });
r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.setSize(innerWidth, innerHeight);
r.toneMapping = THREE.ACESFilmicToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
document.body.appendChild(r.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x30343a);
scene.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture;
const sun = new THREE.DirectionalLight(0xfff2dd, 2.2); sun.position.set(0.6, 1.2, 0.8); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -0.3, right: 0.3, top: 0.3, bottom: -0.3, near: 0.1, far: 4 }); sun.shadow.bias = -0.0002;
scene.add(sun);
const cam = new THREE.PerspectiveCamera(35, innerWidth / innerHeight, 0.005, 50);
cam.position.set(0.32, 0.12, 0.3);
const controls = new OrbitControls(cam, r.domElement); controls.enableDamping = true; controls.target.set(0, -0.04, -0.09);
const floor = new THREE.Mesh(new THREE.CircleGeometry(1, 48), new THREE.MeshStandardMaterial({ color: 0x55504a, roughness: 0.9 }));
floor.rotation.x = -Math.PI / 2; floor.position.y = -0.13; floor.receiveShadow = true; scene.add(floor);
addEventListener('resize', () => { cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); r.setSize(innerWidth, innerHeight); });

const p = createRealisticPistol();
p.state.handsVisible = false;
scene.add(p.root);
const ui = (id) => document.getElementById(id);
ui('status').textContent = p.realistic ? 'Realistic model loaded' : 'Fallback procedural model';
function apply() {
  p.state.slide = +ui('slide').value * 0.045;
  p.state.trigger = +ui('trigger').value;
  p.state.magOut = +ui('mag').value * 0.13;
  p.state.strip = +ui('strip').value;
  p.state.slideStop = ui('stop').checked ? 1 : 0;
  p.state.stovepipe = ui('sp').checked; p.state.doubleFeed = ui('df').checked;
  p.update();
  ui('stepname').textContent = p.stripSteps[Math.round(p.state.strip)].name;
}
document.querySelectorAll('input').forEach((i) => i.addEventListener('input', apply));
apply();
(function loop() { requestAnimationFrame(loop); controls.update(); r.render(scene, cam); })();
