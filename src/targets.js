// Targets & props: paper carrier, steel gongs, popper rack, pop-up silhouettes (+ timed drill),
// lateral mover, bottles/cans/melons with physics, control panel with display.
// Every shootable mesh gets userData.hit(hit, dir) ; every button gets userData.interact().
import * as THREE from 'three';
import { Body } from './phys.js';
import { bullseyeTarget, silhouetteTexture, canLabelTexture, makeCanvas, rng } from './textures.js';
import { BENCH, groundHeight } from './world.js';
import { modelVariants } from './assets.js';

const PAPER_DISTS = [5, 7, 10, 15, 25];
const v3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const worldNormal = (hit) => (hit.face ? hit.face.normal.clone().transformDirection(hit.object.matrixWorld).normalize() : v3(0, 0, 1));

export class Targets {
  constructor({ scene, world, phys, effects, audio }) {
    this.scene = scene; this.world = world; this.phys = phys; this.fx = effects; this.audio = audio;
    this.root = new THREE.Group(); scene.add(this.root);
    this.hittables = [];
    this.interactables = [];
    this.updaters = [];
    this.onEvent = () => {};     // (type, data) -> HUD
    this.actions = {};           // timeOfDay(), malfunctions() -> provided by main
    this.status = { malfunctions: false, tod: 'Noon' };
    this.listenerPos = v3(0, 1.6, 0.6);
    this.m = {
      steel: new THREE.MeshStandardMaterial({ color: 0x3d4247, metalness: 0.75, roughness: 0.45 }),
      paintedSteel: new THREE.MeshStandardMaterial({ color: 0xd9d3c4, metalness: 0.2, roughness: 0.55 }),
      orange: new THREE.MeshStandardMaterial({ color: 0xd8691d, metalness: 0.2, roughness: 0.5 }),
      frame: new THREE.MeshStandardMaterial({ color: 0x2a2d30, metalness: 0.6, roughness: 0.5 }),
      wood: world.mats.planks2,
      post: world.mats.post,
      cardboard: new THREE.MeshStandardMaterial({ color: 0xa88458, roughness: 0.95 }),
      chain: new THREE.MeshStandardMaterial({ color: 0x8a8d90, metalness: 0.9, roughness: 0.4 }),
    };
    this._paper();
    this._gongs();
    this._poppers();
    this._popups();
    this._mover();
    this._propTable();
    this._panel();
    this.resetProps(true);
    this._loadScans();
    // player blockers for the downrange furniture
    const T = this.propTable;
    world.colliders.push(
      { x0: 1.1, x1: 1.3, z0: -0.1, z1: 0.1 },                                    // panel post
      { x0: T.x - T.w / 2, x1: T.x + T.w / 2, z0: T.z - T.d / 2, z1: T.z + T.d / 2 }, // prop table
      { x0: 4.3, x1: 6.7, z0: -10.2, z1: -9.8 },                                  // popper rack
      { x0: -10.6, x1: -7.4, z0: -15.3, z1: -14.7 }, { x0: 8.7, x1: 11.3, z0: -25.3, z1: -24.7 }); // gong frames
  }

  _reg(mesh, hitFn, surface) {
    mesh.userData.hit = hitFn; mesh.userData.surface = surface;
    mesh.castShadow = true; mesh.receiveShadow = true;
    this.hittables.push(mesh);
  }
  dist(p) { return p.distanceTo(this.listenerPos); }
  _event(type, data) { this.onEvent(type, data); }

  // ---------------------------------------------------------------- paper on motorized carrier
  _paper() {
    const x = 0;
    const rail = new THREE.Group();
    for (const dx of [-0.12, 0.12]) {
      const r = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.05, 24), this.m.steel); r.position.set(x + dx, 0.025, -15); rail.add(r);
    }
    for (let z = -4; z >= -27; z -= 2) { const t = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.03, 0.12), this.m.post); t.position.set(x, 0.015, z); rail.add(t); }
    rail.traverse((o) => { if (o.isMesh) { o.receiveShadow = true; o.castShadow = true; o.userData.surface = 'metal'; this.hittables.push(o); } });
    this.root.add(rail);
    const car = this.carrier = new THREE.Group();
    const cart = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.14, 0.35), this.m.frame); cart.position.y = 0.11; car.add(cart);
    const mast = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.0, 0.05), this.m.frame); mast.position.y = 0.65; car.add(mast);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.04, 0.04), this.m.frame); bar.position.y = 1.08; car.add(bar);
    const backer = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.72, 0.01), this.m.cardboard); backer.position.set(0, 1.42, 0); car.add(backer);
    const bt = bullseyeTarget();
    this.paperScore = bt.score;
    const paper = this.paper = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.625), new THREE.MeshStandardMaterial({ map: bt.texture, roughness: 0.92 }));
    paper.position.set(0, 1.42, 0.0062); car.add(paper);
    for (const c of [cart, mast, bar]) { c.castShadow = true; c.userData.surface = 'metal'; this.hittables.push(c); }
    this._reg(backer, (hit) => { this.fx.hole(hit, 0.012); this.audio.paperHit(this.dist(hit.point)); }, 'paper');
    this._reg(paper, (hit) => {
      this.fx.hole(hit, 0.011);
      this.audio.paperHit(this.dist(hit.point));
      const s = this.paperScore(hit.uv);
      const pts = Math.floor(s);
      this.paperStats.shots++; this.paperStats.total += pts; if (s > 10) this.paperStats.x++;
      this.paperStats.last = s > 10 ? 'X' : String(pts);
      this._event('score', { label: s > 10 ? 'X  10' : pts ? '+' + pts : 'MISS', good: pts >= 9 });
      this._event('hitmarker', {});
      this._refreshDisplay();
    }, 'paper');
    this.paperStats = { shots: 0, total: 0, x: 0, last: '-' };
    car.position.set(x, 0, -PAPER_DISTS[2]);
    this.paperIndex = 2; this.paperZ = -PAPER_DISTS[2];
    this.root.add(car);
    this.updaters.push((dt) => {
      const target = -PAPER_DISTS[this.paperIndex];
      const d = target - car.position.z;
      const step = Math.sign(d) * Math.min(Math.abs(d), 2.6 * dt);
      car.position.z += step;
      const moving = Math.abs(d) > 0.01;
      if (moving && !this._motor) { this._motor = true; this.audio.motor && this.audio.motor(true); }
      if (!moving && this._motor) { this._motor = false; this.audio.motor && this.audio.motor(false); this.audio.click(); }
      car.rotation.x = moving ? Math.sin(performance.now() * 0.03) * 0.004 : 0;
    });
  }
  paperDist(delta) {
    this.paperIndex = THREE.MathUtils.clamp(this.paperIndex + delta, 0, PAPER_DISTS.length - 1);
    this._refreshDisplay();
    this._event('toast', 'Paper → ' + PAPER_DISTS[this.paperIndex] + ' m');
  }
  newPaper() {
    this.fx.clearDecals(this.carrier);
    this.paperStats = { shots: 0, total: 0, x: 0, last: '-' };
    this._refreshDisplay();
    this._event('toast', 'New paper hung');
  }

  // ---------------------------------------------------------------- hanging steel gongs (pendulums)
  _gongs() {
    this.gongs = [];
    const frames = [{ x: -9, z: -15, sizes: [0.3, 0.24, 0.18] }, { x: 10, z: -25, sizes: [0.38, 0.28] }];
    for (const f of frames) {
      const g = new THREE.Group(); g.position.set(f.x, 0, f.z);
      const W = f.sizes.length * 0.9 + 0.4, H = 2.1;
      const beam = new THREE.Mesh(new THREE.BoxGeometry(W, 0.1, 0.1), this.m.frame); beam.position.y = H; g.add(beam);
      for (const s of [-1, 1]) for (const dz of [-0.35, 0.35]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, H + 0.1, 0.08), this.m.frame);
        leg.position.set(s * W / 2, H / 2, dz * 0.5); leg.rotation.x = dz > 0 ? -0.16 : 0.16; g.add(leg);
      }
      g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.userData.surface = 'metal'; this.hittables.push(o); } });
      f.sizes.forEach((r, i) => {
        const piv = new THREE.Group(); piv.position.set((i - (f.sizes.length - 1) / 2) * 0.9, H - 0.05, 0); g.add(piv);
        const L = 0.55;
        for (const s of [-1, 1]) {
          const ch = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, L, 5), this.m.chain);
          ch.position.set(s * r * 0.55, -L / 2, 0); ch.castShadow = true; piv.add(ch);
        }
        const disc = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.012, 40), this.m.paintedSteel.clone());
        disc.rotation.x = Math.PI / 2; disc.position.y = -L - r * 0.9; piv.add(disc);
        const gong = { piv, disc, r, th: 0, w: 0, len: L + r * 0.9 };
        this._reg(disc, (hit, dir) => {
          this.fx.hole(hit, 0.03 + Math.random() * 0.01, 'mark');
          this.fx.sparks(hit.point, worldNormal(hit), 8);
          gong.w += (-dir.z) * (1.6 / (r * 3 + 0.3));
          this.audio.steelPing(this.dist(hit.point), r / 0.25);
          this._event('hitmarker', { steel: true });
          this._event('score', { label: 'DING', good: true, quiet: true });
        }, 'steel');
        this.gongs.push(gong);
      });
      this.root.add(g);
    }
    this.updaters.push((dt) => {
      for (const g of this.gongs) {
        const a = -(9.81 / g.len) * Math.sin(g.th) - g.w * 0.35;
        g.w += a * dt; g.th += g.w * dt;
        g.piv.rotation.x = g.th;
      }
    });
  }

  // ---------------------------------------------------------------- 6-plate popper rack
  _poppers() {
    const rack = new THREE.Group(); rack.position.set(5.5, 0, -10);
    const base = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.12, 0.3), this.m.frame); base.position.y = 0.85; rack.add(base);
    for (const s of [-1, 1]) for (const dz of [-1, 1]) {
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.92, 0.06), this.m.frame); l.position.set(s * 1.05, 0.42, dz * 0.14); l.rotation.x = dz * 0.3; rack.add(l);
    }
    const foot = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.05, 0.05), this.m.frame); foot.position.set(0, 0.3, 0); rack.add(foot);
    rack.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; o.userData.surface = 'metal'; this.hittables.push(o); } });
    this.plates = [];
    for (let i = 0; i < 6; i++) {
      const hinge = new THREE.Group(); hinge.position.set(-0.95 + i * 0.38, 0.91, 0); rack.add(hinge);
      const stem = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.16, 0.012), this.m.orange); stem.position.y = 0.08; hinge.add(stem);
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.012, 32), this.m.orange.clone());
      plate.rotation.x = Math.PI / 2; plate.position.y = 0.26; hinge.add(plate);
      const P = { hinge, plate, down: false, th: 0, w: 0 };
      const hitFn = (hit) => {
        this.fx.hole(hit, 0.025, 'mark'); this.fx.sparks(hit.point, worldNormal(hit), 6);
        this.audio.steelPing(this.dist(hit.point), 0.55);
        if (!P.down) { P.down = true; P.w = -3; this._event('score', { label: 'PLATE ' + (this.plates.filter((p) => p.down).length) + '/6', good: true }); }
        this._event('hitmarker', { steel: true });
        if (this.plates.every((p) => p.down)) this._event('toast', 'Plate rack cleared!');
      };
      this._reg(plate, hitFn, 'steel'); this._reg(stem, hitFn, 'steel');
      this.plates.push(P);
    }
    this.root.add(rack);
    this.updaters.push((dt) => {
      for (const P of this.plates) {
        if (P.down) {
          if (P.th > -Math.PI / 2) { P.w -= 9 * dt; P.th += P.w * dt; }
          if (P.th <= -Math.PI / 2 + 0.02) { if (P.w < -2) this.audio.clang(this.dist(P.hinge.getWorldPosition(v3()))); P.th = -Math.PI / 2 + 0.02; P.w = -P.w * 0.15; if (Math.abs(P.w) < 0.3) P.w = 0; }
        } else {
          P.th += (0 - P.th) * Math.min(1, dt * 8);
        }
        P.hinge.rotation.x = P.th;
      }
    });
  }
  resetSteel() {
    for (const P of this.plates) { P.down = false; P.w = 0; }
    for (const g of this.gongs) g.w += 0.05;
    this.fx.clearDecals(this.plates[0].hinge.parent);
    for (const g of this.gongs) this.fx.clearDecals(g.disc);
    this.fx.clearDecals(this.sled);
    this.audio.clang(9);
    this._event('toast', 'Steel reset');
  }

  // ---------------------------------------------------------------- pop-up silhouettes + drill
  _silhouetteGeo() {
    const s = new THREE.Shape();
    const W = 0.46, H = 0.76;
    s.moveTo(-W / 2, 0); s.lineTo(W / 2, 0); s.lineTo(W / 2, H * 0.58);
    s.lineTo(W * 0.17, H * 0.74); s.lineTo(W * 0.12, H * 0.76);
    s.lineTo(W * 0.12, H * 0.94); s.lineTo(W * 0.08, H); s.lineTo(-W * 0.08, H); s.lineTo(-W * 0.12, H * 0.94);
    s.lineTo(-W * 0.12, H * 0.76); s.lineTo(-W * 0.17, H * 0.74); s.lineTo(-W / 2, H * 0.58); s.closePath();
    const g = new THREE.ShapeGeometry(s);
    const uv = g.attributes.uv, p = g.attributes.position;
    for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + W / 2) / W, p.getY(i) / H);
    return { geo: g, W, H };
  }
  _popups() {
    const { geo } = this._silhouetteGeo();
    const tex = silhouetteTexture();
    const back = new THREE.MeshStandardMaterial({ color: 0x7d5e3a, roughness: 1 });
    this.popups = [];
    const spots = [[-13, -8], [-7, -20], [3.5, -14], [12.5, -20], [15, -9]];
    for (const [x, z] of spots) {
      const g = new THREE.Group(); g.position.set(x, 0, z);
      g.lookAt(0, 0, 2); // face the firing line
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.3, 0.35), this.m.frame); box.position.y = 0.15; g.add(box);
      const berm = new THREE.Group(); berm.position.set(0, 0, 0.32); g.add(berm);
      for (const [bx, by] of [[-0.24, 0.09], [0.24, 0.09], [0, 0.26]]) {
        const bag = new THREE.Mesh(this._bagGeo || (this._bagGeo = new THREE.CapsuleGeometry(0.09, 0.3, 4, 10).rotateZ(Math.PI / 2).scale(1, 0.85, 1.25)), this._bagMat || (this._bagMat = new THREE.MeshStandardMaterial({ color: 0xa78e66, roughness: 1 })));
        bag.position.set(bx, by, 0); bag.rotation.y = (bx * 7) % 0.3; berm.add(bag);
      }
      box.castShadow = true; box.userData.surface = 'metal'; this.hittables.push(box);
      for (const o of berm.children) { o.castShadow = true; o.receiveShadow = true; o.userData.surface = 'sand'; this.hittables.push(o); }
      const hinge = new THREE.Group(); hinge.position.set(0, 0.3, 0); g.add(hinge);
      const stick = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.35, 0.02), this.m.post); stick.position.y = 0.17; hinge.add(stick);
      const face = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95, side: THREE.FrontSide }));
      face.position.y = 0.33; hinge.add(face);
      const rear = new THREE.Mesh(geo, back); rear.rotation.y = Math.PI; rear.position.set(0, 0.33, -0.003); rear.scale.x = -1; hinge.add(rear);
      const T = { g, hinge, face, up: false, ang: -Math.PI / 2, timer: 0 };
      const hitFn = (hit) => {
        this.fx.hole(hit, 0.012);
        this.audio.paperHit(this.dist(hit.point));
        this._event('hitmarker', {});
        if (!T.up) return;
        let zone = 'D';
        if (hit.object === face && hit.uv) {
          const u = hit.uv.x, vv = 1 - hit.uv.y;
          if ((u > 0.33 && u < 0.67 && vv > 0.36 && vv < 0.72) || (u > 0.39 && u < 0.61 && vv > 0.07 && vv < 0.19)) zone = 'A';
          else if (u > 0.2 && u < 0.8 && vv > 0.3 && vv < 0.85) zone = 'C';
        }
        T.up = false;
        this.audio.motorBlip && this.audio.motorBlip();
        this._drillHit(T, zone);
      };
      this._reg(face, hitFn, 'paper'); this._reg(rear, hitFn, 'paper');
      stick.userData.surface = 'wood'; this.hittables.push(stick);
      this.root.add(g);
      this.popups.push(T);
    }
    this.drill = null;
    this.updaters.push((dt) => {
      for (const T of this.popups) {
        const target = T.up ? 0 : -Math.PI / 2;
        T.ang += (target - T.ang) * Math.min(1, dt * (T.up ? 14 : 9));
        T.hinge.rotation.x = T.ang;
      }
      this._drillUpdate(dt);
    });
  }
  startDrill() {
    if (this.drill && this.drill.phase !== 'done') { this.drill = null; for (const T of this.popups) T.up = false; this._event('drill', null); this._event('toast', 'Drill cancelled'); return; }
    for (const T of this.popups) { T.up = false; this.fx.clearDecals(T.g); }
    const order = [0, 1, 2, 3, 4].sort(() => Math.random() - 0.5);
    this.drill = { phase: 'standby', nextIn: 0, t: 0, wait: 1.8 + Math.random() * 1.8, order, idx: 0, up: null, upT: 0, hits: [], start: 0, points: 0 };
    this._event('toast', 'STANDBY…');
    this._event('drill', { text: 'STANDBY', time: 0 });
  }
  _drillUpdate(dt) {
    const d = this.drill; if (!d) return;
    d.t += dt;
    if (d.phase === 'standby' && d.t >= d.wait) { d.phase = 'run'; d.t = 0; this.audio.startBeep(); this._nextPopup(); }
    if (d.phase === 'run') {
      d.upT += dt;
      if (d.nextIn > 0) { d.nextIn -= dt; if (d.nextIn <= 0) this._nextPopup(); }
      if (d.up && d.upT > 2.6) { d.up.up = false; d.hits.push({ zone: 'MISS', t: d.t }); this._event('score', { label: 'MISS', good: false }); this._nextPopup(); }
      this._event('drill', { text: `TARGET ${Math.min(d.idx, 5)}/5`, time: d.t });
    }
  }
  _nextPopup() {
    const d = this.drill;
    if (d.idx >= d.order.length) return this._endDrill();
    d.up = this.popups[d.order[d.idx++]]; d.up.up = true; d.upT = 0;
    this.audio.motorBlip && this.audio.motorBlip();
  }
  _drillHit(T, zone) {
    const d = this.drill;
    const pts = { A: 5, C: 3, D: 1 }[zone];
    if (d && d.phase === 'run' && d.up === T) {
      d.hits.push({ zone, t: d.t }); d.points += pts;
      this._event('score', { label: zone + '  +' + pts, good: zone === 'A' });
      d.up = null;
      if (d.idx >= d.order.length) this._endDrill(); else d.nextIn = 0.35 + Math.random() * 0.5;
    } else this._event('score', { label: zone, good: zone === 'A' });
  }
  _endDrill() {
    const d = this.drill; d.phase = 'done';
    this.audio.buzzer();
    const hits = d.hits.filter((h) => h.zone !== 'MISS').length;
    const summary = `${hits}/5 hits · ${d.points} pts · ${d.t.toFixed(2)} s`;
    this.lastDrill = summary;
    this._event('drill', { text: 'DONE', time: d.t, done: true, summary });
    this._event('toast', 'Drill complete — ' + summary);
    this._refreshDisplay();
  }
  raiseAllPopups(up = true) { for (const T of this.popups) T.up = up; }

  // ---------------------------------------------------------------- lateral mover (steel)
  _mover() {
    const z = -30, half = 13;
    const galv = new THREE.MeshStandardMaterial({ color: 0x8e8a82, metalness: 0.6, roughness: 0.6 });
    const track = new THREE.Mesh(new THREE.BoxGeometry(half * 2 + 1, 0.08, 0.3), galv); track.position.set(0, 0.04, z);
    // low timber baffle in front of the track (hides the rail, protects the sled)
    const bg = new THREE.BoxGeometry(half * 2 + 2, 0.35, 0.08); // tile the planks via UVs (map is RepeatWrapping)
    { const uv = bg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 18, uv.getY(i) * 0.4); }
    const baffle = new THREE.Mesh(bg, this.world.mats.planks); baffle.position.set(0, 0.175, z + 0.4);
    baffle.castShadow = baffle.receiveShadow = true; baffle.userData.surface = 'wood'; this.hittables.push(baffle); this.root.add(baffle);
    track.userData.surface = 'metal'; track.receiveShadow = true; this.hittables.push(track); this.root.add(track);
    const sled = this.sled = new THREE.Group(); sled.position.set(-half, 0, z);
    const cart = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.18, 0.4), this.m.frame); cart.position.y = 0.17; sled.add(cart);
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.9, 0.06), this.m.frame); post.position.y = 0.7; sled.add(post);
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.46, 0.012), this.m.paintedSteel.clone()); plate.position.y = 1.35; sled.add(plate);
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.012, 24), this.m.paintedSteel); head.rotation.x = Math.PI / 2; head.position.y = 1.72; sled.add(head);
    for (const o of [cart, post]) { o.castShadow = true; o.userData.surface = 'metal'; this.hittables.push(o); }
    const hitFn = (hit) => {
      this.fx.hole(hit, 0.03, 'mark'); this.fx.sparks(hit.point, worldNormal(hit), 8);
      this.audio.steelPing(this.dist(hit.point), 0.8);
      this._event('hitmarker', { steel: true });
      this._event('score', { label: 'MOVER HIT', good: true });
      this.moverHits++;
    };
    this._reg(plate, hitFn, 'steel'); this._reg(head, hitFn, 'steel');
    this.root.add(sled);
    this.moverOn = false; this.moverHits = 0; this.moverDir = 1;
    this.updaters.push((dt) => {
      if (!this.moverOn) return;
      sled.position.x += this.moverDir * 2.2 * dt;
      if (sled.position.x > half) { sled.position.x = half; this.moverDir = -1; }
      if (sled.position.x < -half) { sled.position.x = -half; this.moverDir = 1; }
    });
  }
  toggleMover() {
    this.moverOn = !this.moverOn;
    this._event('toast', 'Mover ' + (this.moverOn ? 'ON' : 'OFF'));
    this._refreshDisplay();
  }

  // ---------------------------------------------------------------- bottles, cans, melons
  _propTable() {
    const T = this.propTable = { x: -4.5, z: -8, w: 2.6, d: 0.7, h: 0.9 };
    const g = new THREE.Group(); g.position.set(T.x, 0, T.z);
    const top = new THREE.Mesh(new THREE.BoxGeometry(T.w, 0.05, T.d), this.m.wood); top.position.y = T.h - 0.025; g.add(top);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.07, T.h - 0.05, 0.07), this.m.post); l.position.set(sx * (T.w / 2 - 0.08), (T.h - 0.05) / 2, sz * (T.d / 2 - 0.08)); g.add(l); }
    g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; o.userData.surface = 'wood'; this.hittables.push(o); } });
    this.root.add(g);
    this.phys.surfaces.push({ x0: T.x - T.w / 2, x1: T.x + T.w / 2, z0: T.z - T.d / 2, z1: T.z + T.d / 2, y: T.h });
    // shared geometry/materials
    const bp = [[0, 0], [0.034, 0], [0.036, 0.004], [0.036, 0.16], [0.03, 0.2], [0.014, 0.24], [0.013, 0.29], [0.015, 0.295], [0.012, 0.3], [0, 0.3]].map(([a, b]) => new THREE.Vector2(a, b));
    this.geo = {
      bottle: new THREE.LatheGeometry(bp, 20),
      can: new THREE.CylinderGeometry(0.033, 0.033, 0.122, 24),
      melon: new THREE.SphereGeometry(0.13, 24, 16),
      shard: new THREE.TetrahedronGeometry(1, 0),
      chunk: new THREE.DodecahedronGeometry(1, 0),
    };
    this.geo.melon.scale(1, 0.9, 1.15);
    const glass = (c) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.08, metalness: 0, transmission: 0.0, transparent: true, opacity: 0.78, clearcoat: 1, envMapIntensity: 1.6 });
    this.mats = {
      bottles: [glass(0x2f6b2a), glass(0x6b3c12), glass(0x3a7d74)],
      cans: [0, 1, 2, 3].map((i) => [new THREE.MeshStandardMaterial({ map: canLabelTexture(i), metalness: 0.6, roughness: 0.35 }), new THREE.MeshStandardMaterial({ color: 0xc9ccd0, metalness: 1, roughness: 0.3 }), new THREE.MeshStandardMaterial({ color: 0xc9ccd0, metalness: 1, roughness: 0.3 })]),
      melon: (() => {
        const [c, x] = makeCanvas(256, 128); x.fillStyle = '#2f5d1f'; x.fillRect(0, 0, 256, 128);
        const r = rng(3); for (let i = 0; i < 16; i++) { x.fillStyle = '#9cc46a'; const xx = i * 16 + r() * 4; x.beginPath(); x.moveTo(xx, 0); for (let y = 0; y <= 128; y += 8) x.lineTo(xx + Math.sin(y * 0.2 + i) * 3 + r() * 2, y); x.lineTo(xx + 5, 128); x.lineTo(xx + 5, 0); x.fill(); }
        const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshStandardMaterial({ map: t, roughness: 0.55 });
      })(),
      glassShard: new THREE.MeshStandardMaterial({ color: 0x4f8a48, roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.8 }),
      melonFlesh: new THREE.MeshStandardMaterial({ color: 0xd8333a, roughness: 0.7 }),
      melonRind: new THREE.MeshStandardMaterial({ color: 0x2f5d1f, roughness: 0.6 }),
    };
    this.props = [];
  }
  resetProps(silent = false) {
    for (const p of this.props) { if (p.body) this.phys.remove(p.body); this.root.remove(p.mesh); const i = this.hittables.indexOf(p.mesh); if (i >= 0) this.hittables.splice(i, 1); }
    this.props = [];
    const T = this.propTable;
    const layout = ['bottle', 'can', 'melon', 'bottle', 'can', 'can', 'bottle', 'melon', 'can', 'bottle'];
    layout.forEach((kind, i) => {
      const x = T.x - T.w / 2 + 0.16 + i * ((T.w - 0.32) / (layout.length - 1));
      const z = T.z + (i % 2 ? 0.12 : -0.1);
      this._spawnProp(kind, x, z, i);
    });
    if (!silent) this._event('toast', 'Props reset');
  }
  // CC0 scans for bottles (4 wine bottle types), tin cans, and sandbag stacks; swapped in once decoded
  _loadScans() {
    const bake = (v, centerY) => { const p = v.parts[0]; const g = p.geometry.clone(); g.applyMatrix4(p.matrix); g.computeBoundingBox(); const h = g.boundingBox.max.y; if (centerY) g.translate(0, -h / 2, 0); return { geo: g, mat: p.material, h }; };
    Promise.all([modelVariants('wine_bottles_01'), modelVariants('can_rusted'), modelVariants('compost_bags')]).then(([bottles, cans, bags]) => {
      this.scan = { bottles: bottles.map((v) => bake(v, false)), can: bake(cans[0], true) };
      this.resetProps(true);
      const stack = bags.reduce((a, b) => ((b.box.max.x - b.box.min.x) > (a.box.max.x - a.box.min.x) ? b : a));
      const sb = bake(stack, false);
      for (const T of this.popups) {
        const berm = T.g.children.find((c) => c.isGroup && c.children.length && c.children[0].geometry === this._bagGeo);
        if (!berm) continue;
        for (const c of [...berm.children]) { berm.remove(c); const i = this.hittables.indexOf(c); if (i >= 0) this.hittables.splice(i, 1); }
        const bagMat = this._bagScanMat || (this._bagScanMat = sb.mat.clone()); bagMat.color.set(0xb79f78);
        const m = new THREE.Mesh(sb.geo, bagMat); m.scale.setScalar(0.55); m.castShadow = m.receiveShadow = true; m.userData.surface = 'sand';
        berm.add(m); this.hittables.push(m);
      }
    }).catch((e) => console.error('model failed (targets)', e));
  }
  _spawnProp(kind, x, z, i) {
    const T = this.propTable;
    let mesh, radius, y;
    if (kind === 'bottle' && this.scan) { const b = this.scan.bottles[i % this.scan.bottles.length]; mesh = new THREE.Mesh(b.geo, b.mat); mesh.scale.setScalar(0.85); radius = 0.036; y = T.h; }
    else if (kind === 'can' && this.scan) { mesh = new THREE.Mesh(this.scan.can.geo, this.scan.can.mat); mesh.scale.setScalar(0.85); radius = 0.05; y = T.h + this.scan.can.h * 0.85 / 2; }
    else if (kind === 'bottle') { mesh = new THREE.Mesh(this.geo.bottle, this.mats.bottles[i % 3]); radius = 0.036; y = T.h; }
    else if (kind === 'can') { mesh = new THREE.Mesh(this.geo.can, this.mats.cans[i % 4]); radius = 0.035; y = T.h + 0.061; }
    else { mesh = new THREE.Mesh(this.geo.melon, this.mats.melon); radius = 0.12; y = T.h + 0.116; }
    mesh.position.set(x, y, z); mesh.rotation.y = Math.random() * 6;
    mesh.castShadow = true; mesh.receiveShadow = true;
    this.root.add(mesh);
    const P = { kind, mesh, body: null, alive: true };
    mesh.userData.surface = kind === 'can' ? 'metal' : kind;
    mesh.userData.hit = (hit, dir) => this._hitProp(P, hit, dir);
    this.hittables.push(mesh);
    this.props.push(P);
  }
  _removeProp(P) {
    P.alive = false; this.root.remove(P.mesh);
    const i = this.hittables.indexOf(P.mesh); if (i >= 0) this.hittables.splice(i, 1);
    if (P.body) this.phys.remove(P.body);
  }
  _hitProp(P, hit, dir) {
    if (!P.alive) return;
    const d = this.dist(hit.point);
    this._event('hitmarker', {});
    if (P.kind === 'bottle') {
      this.audio.glass(d);
      this.fx.chunks(P.mesh.position.clone().add(v3(0, 0.12, 0)), dir, 26, { geo: this.geo.shard, mat: this.mats.glassShard, size: 0.014, speed: 3.5, up: 2.5, life: 25 });
      this._removeProp(P);
      this._event('score', { label: 'BOTTLE', good: true });
    } else if (P.kind === 'melon') {
      this.audio.splat(d);
      const c = P.mesh.position.clone();
      this.fx.chunks(c, dir, 18, { geo: this.geo.chunk, mat: this.mats.melonFlesh, size: 0.035, speed: 3, up: 3, life: 30 });
      this.fx.chunks(c, dir, 10, { geo: this.geo.chunk, mat: this.mats.melonRind, size: 0.04, speed: 2.5, up: 2, life: 30 });
      this.fx.smoke(c, dir, 6, 2.2, 0xd8333a);
      this._removeProp(P);
      this._event('score', { label: 'MELON', good: true });
    } else {
      // can: hole + physics hop
      this.fx.hole(hit, 0.008);
      this.audio.can(d);
      if (!P.body) {
        P.body = new Body(P.mesh, { radius: this.scan ? 0.05 : 0.035, restitution: 0.35, friction: 0.5, layFlat: v3(0, 1, 0), drag: 0.1 });
        P.body.onImpact = (sp) => this.audio.can(this.dist(P.mesh.position) + 3);
        this.phys.add(P.body);
      }
      const push = dir.clone(); push.y = 0; push.normalize();
      P.body.impulse(push, 2.2 + Math.random() * 1.8, 2.5 + Math.random() * 2, 40);
      this._event('score', { label: 'CAN', good: true });
    }
  }

  // ---------------------------------------------------------------- control panel + display
  _panel() {
    const g = this.panel = new THREE.Group();
    g.position.set(1.2, 0, 0.0);
    g.lookAt(0, 0, 0.9);
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.0, 0.1), this.m.frame); post.position.y = 0.5; g.add(post);
    const head = new THREE.Group(); head.position.y = 1.08; head.rotation.x = -0.75; g.add(head);
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.48, 0.07), new THREE.MeshStandardMaterial({ color: 0x3a3f36, roughness: 0.6, metalness: 0.4 })); head.add(box);
    for (const o of [post, box]) { o.castShadow = true; o.userData.surface = 'metal'; this.hittables.push(o); }
    // display
    const [c, ctx] = makeCanvas(512, 224);
    this.displayCtx = ctx;
    this.displayTex = new THREE.CanvasTexture(c); this.displayTex.colorSpace = THREE.SRGBColorSpace;
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.19), new THREE.MeshStandardMaterial({ map: this.displayTex, emissive: 0xffffff, emissiveMap: this.displayTex, emissiveIntensity: 0.9, roughness: 0.3 }));
    screen.position.set(0, 0.12, 0.036); head.add(screen);
    // buttons
    const labels = [['DIST −', () => this.paperDist(-1)], ['DIST +', () => this.paperDist(1)], ['NEW PAPER', () => this.newPaper()],
      ['POPUP DRILL', () => this.startDrill()], ['RESET STEEL', () => this.resetSteel()], ['MOVER', () => this.toggleMover()],
      ['RESET PROPS', () => this.resetProps()], ['TIME OF DAY', () => this.actions.timeOfDay && this.actions.timeOfDay()], ['MALFUNCTIONS', () => this.actions.malfunctions && this.actions.malfunctions()]];
    const colors = [0x4a8f3c, 0x4a8f3c, 0xd9d4c8, 0xd8691d, 0x3d78c2, 0x3d78c2, 0xb33a2f, 0xe2b33a, 0x8a3fb0];
    this.buttons = [];
    labels.forEach(([label, fn], i) => {
      const col = i % 3, row = (i / 3) | 0;
      const bx = -0.15 + col * 0.15, by = -0.04 - row * 0.068;
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.016, 20), new THREE.MeshStandardMaterial({ color: colors[i], roughness: 0.4, emissive: colors[i], emissiveIntensity: 0.06 }));
      cap.rotation.x = Math.PI / 2; cap.position.set(bx - 0.04, by, 0.04); head.add(cap);
      const lt = (() => { const [lc, l] = makeCanvas(512, 128); l.fillStyle = '#efece2'; l.font = 'bold 66px "DIN Condensed", Bahnschrift, "Arial Narrow", Arial'; l.textAlign = 'left'; l.textBaseline = 'middle'; l.fillText(label, 6, 70); const t = new THREE.CanvasTexture(lc); t.colorSpace = THREE.SRGBColorSpace; return t; })();
      const lab = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.0225), new THREE.MeshBasicMaterial({ map: lt, transparent: true }));
      lab.position.set(bx + 0.025, by, 0.0365); head.add(lab);
      // generous invisible hit box for interaction
      const hb = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 0.04), new THREE.MeshBasicMaterial({ visible: false }));
      hb.position.set(bx, by, 0.05); head.add(hb);
      const B = { cap, t: 0 };
      hb.userData.label = label;
      hb.userData.interact = () => { B.t = 0.18; this.audio.beep(true); fn(); };
      this.interactables.push(hb);
      this.buttons.push(B);
    });
    this.root.add(g);
    this.updaters.push((dt) => {
      for (const B of this.buttons) { B.t = Math.max(0, B.t - dt); B.cap.position.z = 0.04 - (B.t > 0 ? 0.006 : 0); B.cap.material.emissiveIntensity = B.t > 0 ? 1.2 : 0.06; }
    });
    this._refreshDisplay();
  }
  _refreshDisplay() {
    const c = this.displayCtx; if (!c) return;
    c.fillStyle = '#07130c'; c.fillRect(0, 0, 512, 224);
    c.fillStyle = '#58f08a'; c.font = 'bold 30px monospace'; c.textBaseline = 'top';
    const s = this.paperStats || { shots: 0, total: 0, x: 0, last: '-' };
    c.fillText(`PAPER ${String(PAPER_DISTS[this.paperIndex ?? 2]).padStart(2)} m   LAST ${s.last}`, 14, 12);
    c.fillText(`SCORE ${s.total}/${s.shots * 10}  X:${s.x}`, 14, 50);
    c.font = 'bold 24px monospace'; c.fillStyle = '#9ff5bb';
    c.fillText(`MOVER ${this.moverOn ? 'ON ' : 'OFF'}  MALF ${this.status.malfunctions ? 'ON' : 'OFF'}`, 14, 96);
    c.fillText(`TIME  ${this.status.tod}`, 14, 128);
    c.fillStyle = '#e8f05a';
    c.fillText(this.lastDrill ? 'DRILL ' + this.lastDrill : 'DRILL —', 14, 170);
    this.displayTex.needsUpdate = true;
  }
  setStatus(o) { Object.assign(this.status, o); this._refreshDisplay(); }

  update(dt, t, listenerPos) {
    if (listenerPos) this.listenerPos.copy(listenerPos);
    for (const f of this.updaters) f(dt, t);
  }
}
