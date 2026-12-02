import * as THREE from 'three';
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const r = new THREE.WebGLRenderer({ antialias: true });
r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.setSize(innerWidth, innerHeight);
r.toneMapping = THREE.ACESFilmicToneMapping; r.shadowMap.enabled = true;
document.body.appendChild(r.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x30343a);
scene.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture;
const sun = new THREE.DirectionalLight(0xfff2dd, 2.2); sun.position.set(2, 4, 3); sun.castShadow = true; scene.add(sun);
const cam = new THREE.PerspectiveCamera(35, innerWidth / innerHeight, 0.005, 50);
cam.position.set(0.35, 0.15, 0.35);
const controls = new OrbitControls(cam, r.domElement); controls.enableDamping = true;
const floor = new THREE.Mesh(new THREE.CircleGeometry(1, 48), new THREE.MeshStandardMaterial({ color: 0x55504a, roughness: 0.9 }));
floor.rotation.x = -Math.PI / 2; floor.position.y = -0.075; floor.receiveShadow = true; scene.add(floor);
addEventListener('resize', () => { cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); r.setSize(innerWidth, innerHeight); });

const status = document.getElementById('status');
const tl = new THREE.TextureLoader();
const T = (n, srgb) => { const t = tl.load('assets/glock/Textures/Glock17_' + n + '.png'); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const mat = new THREE.MeshStandardMaterial({ map: T('BaseColor', 1), normalMap: T('Normal'), roughnessMap: T('Roughness'), metalnessMap: T('Metalness'), metalness: 1, roughness: 1 });

const parts = {};
new FBXLoader().load('assets/glock/Glock17.fbx', (obj) => {
  obj.traverse((o) => { if (o.isMesh) { o.material = mat; o.castShadow = o.receiveShadow = true; parts[o.name] = o; o.userData.rest = o.position.clone(); } });
  const box = new THREE.Box3().setFromObject(obj), size = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
  const s = 0.202 / Math.max(size.x, size.y, size.z);   // real Glock 17 length
  const holder = new THREE.Group(); holder.scale.setScalar(s); obj.position.sub(c); holder.add(obj); scene.add(holder);
  status.textContent = 'Parts: ' + Object.keys(parts).join(', ');
}, (e) => { if (e.total) status.textContent = 'Loading… ' + Math.round(e.loaded / e.total * 100) + '%'; },
  (e) => { status.innerHTML = '⚠️ Could not load the model. Start it with the local server command (see the yellow box).'; });

const ui = (id) => document.getElementById(id);
function apply() {
  const sl = +ui('slide').value, tr = +ui('trigger').value, mg = +ui('mag').value;
  // model units: length along Z, muzzle toward -Z (rearward = +Z)
  if (parts.Slide) parts.Slide.position.z = parts.Slide.userData.rest.z + sl * 1.3;
  if (parts.Trigger) parts.Trigger.position.z = parts.Trigger.userData.rest.z + tr * 0.14;
  if (parts.Magazine) { parts.Magazine.position.y = parts.Magazine.userData.rest.y - mg * 3.5; parts.Magazine.position.z = parts.Magazine.userData.rest.z + mg * 1.3; }
}
['slide', 'trigger', 'mag'].forEach((id) => ui(id).addEventListener('input', apply));
ui('flip').addEventListener('click', () => { ui('slide').dataset.flip = ui('slide').dataset.flip === '1' ? '' : '1'; });

(function loop() { requestAnimationFrame(loop); controls.update(); r.render(scene, cam); })();
