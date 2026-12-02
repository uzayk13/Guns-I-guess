import * as THREE from 'three';
import { Body } from './phys.js';
import { flashTexture, radialTexture, holeTexture } from './textures.js';
import { makeCartridge, makeLooseMagazine } from './pistol.js';

const _m4 = new THREE.Matrix4(), _mi = new THREE.Matrix4();
export const FX_LAYER = 2; // excluded from the AO pass
const _v = new THREE.Vector3(), _q = new THREE.Quaternion(), _n = new THREE.Vector3();

export class Effects {
  constructor(scene, phys, audio, mats) {
    this.scene = scene; this.phys = phys; this.audio = audio; this.mats = mats;
    this.particles = [];
    this.smokeTex = radialTexture([[0, 'rgba(255,255,255,0.55)'], [0.5, 'rgba(255,255,255,0.2)'], [1, 'rgba(255,255,255,0)']]);
    this.sparkTex = radialTexture([[0, 'rgba(255,255,230,1)'], [0.3, 'rgba(255,200,80,0.9)'], [1, 'rgba(255,120,0,0)']]);
    this.holeMat = new THREE.MeshBasicMaterial({ map: holeTexture(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
    this.markMat = new THREE.MeshBasicMaterial({ color: 0x9a9a9a, transparent: true, opacity: 0.9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
    this.holeGeo = new THREE.PlaneGeometry(1, 1);
    this.decals = [];
    this.shells = [];
    this.mags = [];
    this.debris = [];
    // muzzle flash
    const ft = flashTexture();
    const fm = new THREE.MeshBasicMaterial({ map: ft, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    this.flash = new THREE.Group();
    const front = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.09), fm);
    front.rotation.y = Math.PI / 2; this.flash.add(front);
    for (let i = 0; i < 2; i++) {
      const side = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.05), fm);
      side.position.x = 0.05; side.rotation.x = i * Math.PI / 2; this.flash.add(side);
    }
    this.flashLight = new THREE.PointLight(0xffaa55, 0, 6, 2);
    this.flash.add(this.flashLight);
    this.flash.visible = false;
    this.flashTime = 0;
    // keep-alive sprites so the particle shader programs are never released and recompiled mid-game
    for (const m of [new THREE.SpriteMaterial({ map: this.smokeTex, transparent: true, depthWrite: false, opacity: 0 }), new THREE.SpriteMaterial({ map: this.sparkTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 })]) {
      const k = new THREE.Sprite(m); k.scale.setScalar(0.001); k.layers.set(FX_LAYER); k.frustumCulled = false; scene.add(k);
    }
  }

  attachFlash(muzzleAnchor) { muzzleAnchor.add(this.flash); }

  muzzleFlash() {
    this.flash.visible = true;
    this.flash.rotation.x = Math.random() * Math.PI;
    const s = 0.8 + Math.random() * 0.6;
    this.flash.scale.set(s, s, s);
    this.flashLight.intensity = 6;
    this.flashTime = 0.045;
  }

  smoke(pos, dir, n = 4, scale = 1, color = 0xdddddd) {
    for (let i = 0; i < n; i++) {
      const m = new THREE.SpriteMaterial({ map: this.smokeTex, color, transparent: true, depthWrite: false, opacity: 0.35 });
      const s = new THREE.Sprite(m); s.layers.set(FX_LAYER);
      s.position.copy(pos);
      const sc = (0.04 + Math.random() * 0.04) * scale; s.scale.set(sc, sc, sc);
      this.scene.add(s);
      const vel = _v.copy(dir).multiplyScalar(0.3 + Math.random() * 0.6).add(new THREE.Vector3((Math.random() - 0.5) * 0.15, 0.15 + Math.random() * 0.2, (Math.random() - 0.5) * 0.15)).clone();
      this.particles.push({ obj: s, vel, life: 1.2 + Math.random() * 0.8, age: 0, grow: 0.25 * scale, fade: 0.35, drag: 2.2 });
    }
  }

  dust(pos, normal, n = 8, color = 0xcaa87a, scale = 1) {
    for (let i = 0; i < n; i++) {
      const m = new THREE.SpriteMaterial({ map: this.smokeTex, color, transparent: true, depthWrite: false, opacity: 0.7 });
      const s = new THREE.Sprite(m); s.layers.set(FX_LAYER);
      s.position.copy(pos);
      const sc = (0.08 + Math.random() * 0.1) * scale; s.scale.set(sc, sc, sc);
      this.scene.add(s);
      const vel = new THREE.Vector3((Math.random() - 0.5), Math.random(), (Math.random() - 0.5)).multiplyScalar(1.2).addScaledVector(normal, 1.5 + Math.random() * 1.5);
      this.particles.push({ obj: s, vel, life: 0.8 + Math.random() * 0.8, age: 0, grow: 0.6 * scale, fade: 0.7, drag: 3, grav: 1.5 });
    }
  }

  sparks(pos, normal, n = 10) {
    for (let i = 0; i < n; i++) {
      const m = new THREE.SpriteMaterial({ map: this.sparkTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
      const s = new THREE.Sprite(m); s.layers.set(FX_LAYER);
      s.position.copy(pos);
      s.scale.setScalar(0.03 + Math.random() * 0.03);
      this.scene.add(s);
      const vel = new THREE.Vector3((Math.random() - 0.5), (Math.random() - 0.2), (Math.random() - 0.5)).multiplyScalar(5).addScaledVector(normal, 3 + Math.random() * 4);
      this.particles.push({ obj: s, vel, life: 0.15 + Math.random() * 0.3, age: 0, grow: -0.05, fade: 1, drag: 1, grav: 6 });
    }
  }

  // small physical chunks (wood splinters, glass shards, fruit chunks)
  chunks(pos, dir, n, { geo, mat, size = 0.02, speed = 3, life = 6, up = 2, sound = null } = {}) {
    for (let i = 0; i < n; i++) {
      const m = new THREE.Mesh(geo, mat);
      m.castShadow = true;
      const s = size * (0.5 + Math.random());
      m.scale.set(s, s * (0.5 + Math.random()), s);
      m.position.copy(pos).add(new THREE.Vector3((Math.random() - 0.5) * 0.06, (Math.random() - 0.5) * 0.06, (Math.random() - 0.5) * 0.06));
      m.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      this.scene.add(m);
      const b = new Body(m, { radius: s * 0.35, restitution: 0.25, friction: 0.8, life });
      const d = new THREE.Vector3(dir.x + (Math.random() - 0.5) * 1.4, dir.y + Math.random() * 0.8, dir.z + (Math.random() - 0.5) * 1.4).normalize();
      b.impulse(d, speed * (0.4 + Math.random()), up * Math.random(), 30);
      b.onExpire = () => { this.scene.remove(m); };
      if (sound && i === 0) b.onImpact = () => sound();
      this.phys.add(b);
    }
  }

  // bullet hole decal, parented to the hit object so it moves with it
  hole(hit, size = 0.012, kind = 'hole') {
    const obj = hit.object;
    const m = new THREE.Mesh(this.holeGeo, kind === 'mark' ? this.markMat : this.holeMat);
    m.renderOrder = 2;
    const nm = _m4.copy(obj.matrixWorld);
    if (obj.isInstancedMesh && hit.instanceId != null) { obj.getMatrixAt(hit.instanceId, _mi); nm.multiply(_mi); }
    const n = _n.copy(hit.face ? hit.face.normal : new THREE.Vector3(0, 0, 1)).transformDirection(nm).normalize();
    const p = _v.copy(hit.point).addScaledVector(n, 0.0015);
    m.position.copy(p);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n);
    m.rotateZ(Math.random() * Math.PI * 2);
    m.scale.setScalar(size * (0.85 + Math.random() * 0.3));
    obj.attach(m);
    this.decals.push(m);
    if (this.decals.length > 160) { const old = this.decals.shift(); old.parent && old.parent.remove(old); }
    return m;
  }

  clearDecals(filterParent) {
    this.decals = this.decals.filter((d) => {
      let p = d.parent, match = !filterParent;
      while (p && !match) { if (p === filterParent) match = true; p = p.parent; }
      if (match) { d.parent && d.parent.remove(d); return false; }
      return true;
    });
  }

  // eject a spent case (or live round) from the ejection port in world space
  ejectCase(portWorld, camRight, camUp, camFwd, spent = true, inheritVel = null) {
    const c = makeCartridge(this.mats, !spent);
    c.position.copy(portWorld);
    c.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), camFwd.clone().negate());
    this.scene.add(c);
    const b = new Body(c, { radius: 0.005, restitution: 0.45, friction: 0.5, layFlat: new THREE.Vector3(1, 0, 0), life: 40, drag: 0.3 });
    const dir = camRight.clone().multiplyScalar(2.2 + Math.random() * 0.8).addScaledVector(camUp, 1.6 + Math.random() * 0.8).addScaledVector(camFwd, -0.6 + Math.random() * 0.4);
    b.vel.copy(dir);
    if (!spent) b.vel.multiplyScalar(0.6);
    if (inheritVel) b.vel.add(inheritVel);
    b.angVel.set((Math.random() - 0.5) * 30, (Math.random() - 0.5) * 30, 25 + Math.random() * 20);
    let bounces = 0;
    b.onImpact = (sp) => { if (bounces++ < 3) this.audio.casing(1.5); };
    b.onExpire = () => this.scene.remove(c);
    this.phys.add(b);
    this.shells.push(b);
    if (this.shells.length > 80) { const old = this.shells.shift(); this.scene.remove(old.obj); this.phys.remove(old); }
  }

  dropMag(worldMatrix, rounds, inheritVel, factory = null) {
    const mag = factory ? factory(rounds) : makeLooseMagazine(this.mats, rounds);
    worldMatrix.decompose(mag.position, mag.quaternion, _v);
    this.scene.add(mag);
    const b = new Body(mag, { radius: 0.016, restitution: 0.2, friction: 0.8, layFlat: new THREE.Vector3(0, 1, 0), life: 90 });
    b.vel.set(0, -1.2, 0); if (inheritVel) b.vel.add(inheritVel);
    b.angVel.set((Math.random() - 0.5) * 4, (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 4);
    let n = 0;
    b.onImpact = () => { if (n++ < 2) this.audio.magDrop(1.6); };
    b.onExpire = () => this.scene.remove(mag);
    this.phys.add(b);
    this.mags.push(b);
    if (this.mags.length > 8) { const old = this.mags.shift(); this.scene.remove(old.obj); this.phys.remove(old); }
  }

  update(dt) {
    if (this.flashTime > 0) {
      this.flashTime -= dt;
      this.flashLight.intensity *= 0.6;
      if (this.flashTime <= 0) { this.flash.visible = false; this.flashLight.intensity = 0; }
    }
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.age += dt;
      if (p.age >= p.life) { this.scene.remove(p.obj); p.obj.material.dispose(); this.particles.splice(i, 1); continue; }
      p.vel.multiplyScalar(Math.max(0, 1 - p.drag * dt));
      if (p.grav) p.vel.y -= p.grav * dt;
      p.obj.position.addScaledVector(p.vel, dt);
      const s = Math.max(0.001, p.obj.scale.x + p.grow * dt);
      p.obj.scale.set(s, s, s);
      const t = p.age / p.life;
      p.obj.material.opacity = (p.fade < 1 ? p.fade : 1) * (1 - t);
    }
  }
}
