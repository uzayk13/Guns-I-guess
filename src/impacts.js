// Bullet impact dispatch: objects (or their ancestors) with userData.hit handle themselves,
// everything else gets a surface effect (dust, splinters, sparks, cactus pulp…).
import * as THREE from 'three';

const _n = new THREE.Vector3(), _m = new THREE.Matrix4(), _mi = new THREE.Matrix4();
let splinterGeo = null, splinterMat = null, pulpMat = null, pulpGeo = null;

export function findHandler(obj) {
  for (let o = obj; o; o = o.parent) if (o.userData && o.userData.hit) return o.userData.hit;
  return null;
}
export function surfaceOf(obj) {
  for (let o = obj; o; o = o.parent) if (o.userData && o.userData.surface) return o.userData.surface;
  return 'sand';
}

export function bulletImpact(hit, dir, { fx, audio, listener }) {
  const fn = findHandler(hit.object);
  if (fn) { fn(hit, dir); return surfaceOf(hit.object); }
  const surf = surfaceOf(hit.object);
  const nm = _m.copy(hit.object.matrixWorld);
  if (hit.object.isInstancedMesh && hit.instanceId != null) { hit.object.getMatrixAt(hit.instanceId, _mi); nm.multiply(_mi); }
  const n = hit.face ? _n.copy(hit.face.normal).transformDirection(nm).normalize() : _n.set(0, 1, 0);
  const d = listener ? hit.point.distanceTo(listener) : 10;
  switch (surf) {
    case 'wood': {
      if (!splinterGeo) { splinterGeo = new THREE.BoxGeometry(0.15, 1, 0.3); splinterMat = new THREE.MeshStandardMaterial({ color: 0xb28c5c, roughness: 0.9 }); }
      fx.hole(hit, 0.011);
      fx.chunks(hit.point, n, 5, { geo: splinterGeo, mat: splinterMat, size: 0.02, speed: 1.6, up: 1.2, life: 8 });
      fx.dust(hit.point, n, 3, 0xbfa27c, 0.4);
      audio.woodHit(d);
      break;
    }
    case 'metal': case 'steel': {
      fx.hole(hit, 0.02, 'mark');
      fx.sparks(hit.point, n, 10);
      audio.clang(d); if (Math.random() < 0.4) audio.ricochet(d);
      break;
    }
    case 'concrete': case 'rock': {
      fx.dust(hit.point, n, 6, 0xb9ad9a, 0.6);
      fx.sparks(hit.point, n, 4);
      audio.sandHit(d); if (Math.random() < 0.3) audio.ricochet(d);
      break;
    }
    case 'cactus': {
      if (!pulpMat) { pulpMat = new THREE.MeshStandardMaterial({ color: 0x7a9a55, roughness: 0.8 }); pulpGeo = new THREE.DodecahedronGeometry(1, 0); }
      fx.hole(hit, 0.02);
      fx.chunks(hit.point, n, 6, { geo: pulpGeo, mat: pulpMat, size: 0.015, speed: 1.5, up: 1, life: 10 });
      audio.splat(d);
      break;
    }
    case 'paper': fx.hole(hit, 0.011); audio.paperHit(d); break;
    case 'brush': break;
    default: { // sand / gravel
      fx.dust(hit.point, n, 9, 0xcaa87a, 1);
      audio.sandHit(d);
    }
  }
  return surf;
}
