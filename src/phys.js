// Tiny rigid-ish body simulation: gravity, ground + table-top support, bounce, spin, sleep.
import * as THREE from 'three';

const _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _a = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0);

export class Body {
  constructor(obj, o = {}) {
    this.obj = obj;
    this.vel = new THREE.Vector3();
    this.angVel = new THREE.Vector3();
    this.radius = o.radius ?? 0.02;
    this.restitution = o.restitution ?? 0.3;
    this.friction = o.friction ?? 0.6;
    this.layFlat = o.layFlat || null;   // local axis that should end up horizontal
    this.onImpact = o.onImpact || null;
    this.life = o.life ?? Infinity;
    this.age = 0;
    this.sleeping = o.sleeping ?? false;
    this.rest = 0;
    this.drag = o.drag ?? 0.02;
    this.gravity = o.gravity ?? 1;
  }
  wake() { this.sleeping = false; this.rest = 0; }
  impulse(dir, speed, up = 0, spin = 6) {
    this.wake();
    this.vel.addScaledVector(dir, speed);
    this.vel.y += up;
    this.angVel.add(_a.set((Math.random() - 0.5) * spin, (Math.random() - 0.5) * spin, (Math.random() - 0.5) * spin));
  }
}

export class PhysWorld {
  constructor(groundFn) {
    this.ground = groundFn;
    this.bodies = [];
    this.surfaces = []; // {x0,x1,z0,z1,y}
  }
  add(b) { this.bodies.push(b); return b; }
  remove(b) { const i = this.bodies.indexOf(b); if (i >= 0) this.bodies.splice(i, 1); }
  supportY(x, z, y) {
    let g = this.ground(x, z);
    for (const s of this.surfaces) {
      if (x >= s.x0 && x <= s.x1 && z >= s.z0 && z <= s.z1 && y >= s.y - 0.06 && s.y > g) g = s.y;
    }
    return g;
  }
  step(dt) {
    const sub = 2, h = dt / sub;
    for (let i = this.bodies.length - 1; i >= 0; i--) {
      const b = this.bodies[i];
      b.age += dt;
      if (b.age > b.life) { if (b.onExpire) b.onExpire(b); this.bodies.splice(i, 1); continue; }
      if (b.sleeping) continue;
      for (let s = 0; s < sub; s++) this._integrate(b, h);
    }
  }
  _integrate(b, h) {
    const p = b.obj.position;
    b.vel.y -= 9.81 * h * b.gravity;
    b.vel.multiplyScalar(1 - b.drag * h);
    p.addScaledVector(b.vel, h);
    const w = b.angVel.length();
    if (w > 1e-4) { _q.setFromAxisAngle(_a.copy(b.angVel).divideScalar(w), w * h); b.obj.quaternion.premultiply(_q); }
    const sy = this.supportY(p.x, p.z, p.y);
    if (p.y - b.radius < sy) {
      p.y = sy + b.radius;
      if (b.vel.y < 0) {
        const imp = -b.vel.y;
        if (imp > 0.6 && b.onImpact) b.onImpact(imp, b);
        b.vel.y = imp * b.restitution;
        if (b.vel.y < 0.25) b.vel.y = 0;
      }
      const fr = Math.max(0, 1 - b.friction * h * 10);
      b.vel.x *= fr; b.vel.z *= fr;
      b.angVel.multiplyScalar(Math.max(0, 1 - h * 8));
      if (b.layFlat) {
        _v.copy(b.layFlat).applyQuaternion(b.obj.quaternion);
        const flat = _a.set(_v.x, 0, _v.z);
        if (flat.lengthSq() < 1e-6) flat.set(1, 0, 0);
        flat.normalize();
        _q.setFromUnitVectors(_v.normalize(), flat);
        const id = new THREE.Quaternion();
        id.slerp(_q, Math.min(1, h * 10));
        b.obj.quaternion.premultiply(id);
      }
      if (b.vel.lengthSq() < 0.01 && w < 0.5) { b.rest += h; if (b.rest > 0.4) { b.sleeping = true; b.vel.set(0, 0, 0); b.angVel.set(0, 0, 0); } }
    }
  }
}
