import * as THREE from 'three';
import { createRealisticPistol } from '../src/glock.js';
const p = createRealisticPistol();
const src = p.inner.frameG.children.find((c) => c.isMesh);
const m = new THREE.Mesh(src.geometry, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
m.updateMatrixWorld();
const rc = new THREE.Raycaster(); const out = [];
const hit = (o, d) => { rc.set(o, d); const h = rc.intersectObject(m)[0]; return h ? h.point : null; };
for (let y = -0.025; y >= -0.12; y -= 0.0075) {
  const back = hit(new THREE.Vector3(-0.2, y, 0), new THREE.Vector3(1, 0, 0));
  const front = hit(new THREE.Vector3(0.075, y, 0), new THREE.Vector3(-1, 0, 0)); // from inside guard area backwards
  const right = back && hit(new THREE.Vector3((back.x + 0.02), y, 0.1), new THREE.Vector3(0, 0, -1));
  out.push(`y=${y.toFixed(4)} back=${back ? back.x.toFixed(4) : '-'} frontFromGuard=${front ? front.x.toFixed(4) : '-'} rightZ=${right ? right.z.toFixed(4) : '-'}`);
}
// trigger guard front & bottom
for (const y of [-0.03, -0.04, -0.05]) { const f = hit(new THREE.Vector3(0.3, y, 0), new THREE.Vector3(-1, 0, 0)); out.push(`guard/dust y=${y} frontmost=${f ? f.x.toFixed(4) : '-'}`); }
const gb = hit(new THREE.Vector3(0.1, -0.2, 0), new THREE.Vector3(0, 1, 0)); out.push('guard bottom at x=0.1: ' + (gb ? gb.y.toFixed(4) : '-'));
console.log(out.join('\n')); document.title = 'ok';
