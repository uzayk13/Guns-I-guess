// First-person player: pointer-lock look, WASD walk / Shift sprint / Space jump, AABB collisions, head bob.
import * as THREE from 'three';

const EYE = 1.65, RADIUS = 0.3;

export class Player {
  constructor(camera, world) {
    this.camera = camera; this.world = world;
    this.pos = new THREE.Vector3(0, 0, 0.55);
    this.vel = new THREE.Vector3();
    this.vy = 0; this.y = 0; this.grounded = true;
    this.yaw = 0; this.pitch = 0;
    this.lookDelta = { x: 0, y: 0 };
    this.keys = {};
    this.sensitivity = 1;
    this.fovBase = 72; this.fov = 72;
    this.bob = 0; this.bobPhase = 0;
    this.enabled = true;
    this.bounds = { x0: -31, x1: 31, z0: -62, z1: 32 };
  }
  spawn() { this.pos.set(0, 0, 0.55); this.yaw = 0; this.pitch = 0; this.vel.set(0, 0, 0); this.y = this.world.groundHeight(0, 0.55); }

  onMouse(dx, dy) {
    const k = 0.0021 * this.sensitivity * (this.aimSlow || 1);
    this.yaw -= dx * k; this.pitch = THREE.MathUtils.clamp(this.pitch - dy * k, -1.45, 1.45);
    this.lookDelta.x += dx; this.lookDelta.y += dy;
  }
  get speed() { return Math.hypot(this.vel.x, this.vel.z); }
  get sprinting() { return !!this.keys.ShiftLeft && this.keys.KeyW && this.speed > 2; }

  update(dt, weapon) {
    const k = this.keys;
    const fwd = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    const right = new THREE.Vector3(-fwd.z, 0, fwd.x);
    const wish = new THREE.Vector3();
    if (this.enabled) {
      if (k.KeyW) wish.add(fwd); if (k.KeyS) wish.sub(fwd);
      if (k.KeyD) wish.add(right); if (k.KeyA) wish.sub(right);
    }
    const aiming = weapon && weapon.ads > 0.5;
    const max = wish.lengthSq() ? (k.ShiftLeft && k.KeyW && !aiming ? 5.2 : aiming ? 1.6 : 2.7) : 0;
    if (wish.lengthSq()) wish.normalize().multiplyScalar(max);
    const accel = this.grounded ? 12 : 3;
    this.vel.x += (wish.x - this.vel.x) * Math.min(1, accel * dt);
    this.vel.z += (wish.z - this.vel.z) * Math.min(1, accel * dt);
    // integrate + collide
    this.pos.x += this.vel.x * dt; this.pos.z += this.vel.z * dt;
    for (const c of this.world.colliders) {
      const cx = THREE.MathUtils.clamp(this.pos.x, c.x0, c.x1), cz = THREE.MathUtils.clamp(this.pos.z, c.z0, c.z1);
      const dx = this.pos.x - cx, dz = this.pos.z - cz, d2 = dx * dx + dz * dz;
      if (d2 < RADIUS * RADIUS) {
        if (d2 > 1e-8) { const d = Math.sqrt(d2), push = (RADIUS - d) / d; this.pos.x += dx * push; this.pos.z += dz * push; }
        else this.pos.z += RADIUS; // inside: shove toward the shooter side
      }
    }
    const B = this.bounds;
    this.pos.x = THREE.MathUtils.clamp(this.pos.x, B.x0, B.x1);
    this.pos.z = THREE.MathUtils.clamp(this.pos.z, B.z0, B.z1);
    const g = this.world.groundHeight(this.pos.x, this.pos.z);
    if (this.enabled && k.Space && this.grounded) { this.vy = 4.2; this.grounded = false; }
    this.vy -= 13 * dt; this.y += this.vy * dt;
    if (this.y <= g) { if (!this.grounded && this.vy < -3 && this.onLand) this.onLand(-this.vy); this.y = g; this.vy = 0; this.grounded = true; }
    else if (this.y - g > 0.05) this.grounded = false;
    // camera kick from the weapon (partial recovery handled by weapon)
    if (weapon) {
      this.pitch += weapon.camKick.pitch; this.yaw += weapon.camKick.yaw; weapon.camKick.pitch = 0; weapon.camKick.yaw = 0;
      this.pitch -= weapon._camRecover || 0;
      this.pitch = THREE.MathUtils.clamp(this.pitch, -1.45, 1.45);
    }
    // head bob
    const sp = this.speed;
    if (this.grounded && sp > 0.3) {
      const prev = Math.sin(this.bobPhase);
      this.bobPhase += dt * sp * 2.1;
      if (prev > 0 && Math.sin(this.bobPhase) <= 0 && this.onStep) this.onStep(sp);
      if (prev < 0 && Math.sin(this.bobPhase) >= 0 && this.onStep) this.onStep(sp);
    }
    const bobAmt = this.grounded ? Math.min(1, sp / 3) * (aiming ? 0.3 : 1) : 0;
    this.bob += (bobAmt - this.bob) * Math.min(1, dt * 8);
    const cam = this.camera;
    cam.position.set(
      this.pos.x + right.x * Math.cos(this.bobPhase) * 0.02 * this.bob,
      this.y + EYE + Math.abs(Math.sin(this.bobPhase)) * 0.035 * this.bob,
      this.pos.z + right.z * Math.cos(this.bobPhase) * 0.02 * this.bob);
    cam.rotation.set(this.pitch, this.yaw, Math.cos(this.bobPhase) * 0.004 * this.bob, 'YXZ');
    // FOV: aim zoom
    const targetFov = this.fovBase * (weapon ? THREE.MathUtils.lerp(1, 0.78, weapon.ads) : 1);
    this.fov += (targetFov - this.fov) * Math.min(1, dt * 10);
    if (Math.abs(cam.fov - this.fov) > 0.01) { cam.fov = this.fov; cam.updateProjectionMatrix(); }
    this.aimSlow = weapon ? THREE.MathUtils.lerp(1, 0.75, weapon.ads) : 1;
    const ld = { ...this.lookDelta }; this.lookDelta.x = 0; this.lookDelta.y = 0;
    return { lookDelta: ld, speed: sp, moving: sp > 0.3 && this.grounded, sprint: this.sprinting, playerVel: new THREE.Vector3(this.vel.x, this.vy, this.vel.z) };
  }
}
