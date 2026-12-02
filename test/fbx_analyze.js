import * as THREE from 'three';
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';
import fbx from '../assets/glock/Glock17.fbx';
const obj = new FBXLoader().parse(fbx.buffer.slice(fbx.byteOffset, fbx.byteOffset + fbx.byteLength), '');
const out = [];
obj.updateMatrixWorld(true);
obj.traverse((o) => {
  if (!o.isMesh) return;
  const g = o.geometry, pos = g.attributes.position, n = pos.count;
  out.push(`MESH ${o.name} verts=${n} index=${!!g.index} groups=${g.groups.length} pos=${o.position.toArray().map(v=>v.toFixed(3))} rot=${o.rotation.toArray().slice(0,3).map(v=>(+v).toFixed(3))} scale=${o.scale.toArray()} uv=${!!g.attributes.uv} matname=${[].concat(o.material).map(m=>m.name)}`);
  // union-find on welded positions
  const key = (i) => `${pos.getX(i).toFixed(4)},${pos.getY(i).toFixed(4)},${pos.getZ(i).toFixed(4)}`;
  const parent = new Int32Array(n).map((_, i) => i);
  const find = (i) => { while (parent[i] !== i) { parent[i] = parent[parent[i]]; i = parent[i]; } return i; };
  const uni = (a, b) => { a = find(a); b = find(b); if (a !== b) parent[a] = b; };
  const map = new Map();
  for (let i = 0; i < n; i++) { const k = key(i); if (map.has(k)) uni(i, map.get(k)); else map.set(k, i); }
  const idx = g.index ? g.index.array : null;
  const tri = idx ? idx.length / 3 : n / 3;
  for (let t = 0; t < tri; t++) { const a = idx ? idx[3*t] : 3*t, b = idx ? idx[3*t+1] : 3*t+1, c = idx ? idx[3*t+2] : 3*t+2; uni(a, b); uni(b, c); }
  const comps = new Map();
  const v = new THREE.Vector3();
  for (let i = 0; i < n; i++) { const r = find(i); let c = comps.get(r); if (!c) { c = { n: 0, box: new THREE.Box3() }; comps.set(r, c); } c.n++; v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld); c.box.expandByPoint(v); }
  const list = [...comps.values()].sort((a, b) => b.n - a.n);
  out.push(`  components=${list.length}`);
  for (const c of list) { const s = c.box.getSize(new THREE.Vector3()), m = c.box.getCenter(new THREE.Vector3()); out.push(`  n=${c.n} size=${s.toArray().map(x=>x.toFixed(3))} center=${m.toArray().map(x=>x.toFixed(3))} min=${c.box.min.toArray().map(x=>x.toFixed(3))} max=${c.box.max.toArray().map(x=>x.toFixed(3))}`); }
});
console.log(out.join('\n'));
document.title = 'done';
