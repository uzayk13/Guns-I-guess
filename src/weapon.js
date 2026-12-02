// Full-sim striker pistol logic + viewmodel animation.
//   LMB fire · RMB aim · R reload · X drop mag · V rack / release / clear (hold V = lock slide back)
//   C chamber check · Z mag check · F inspect (Q/E strip steps, wheel zoom, drag to orbit)
import * as THREE from 'three';
import { MAG_CAPACITY } from './pistol.js';

const ease = (t) => t * t * (3 - 2 * t);
const easeOut = (t) => 1 - (1 - t) * (1 - t);
const lerp = THREE.MathUtils.lerp;
const clamp = THREE.MathUtils.clamp;
const SLIDE_TRAVEL = 0.045, SLIDE_LOCK = 0.041;

// spring-damper scalar
class Spring {
  constructor(k, c) { this.k = k; this.c = c; this.x = 0; this.v = 0; }
  step(dt, target = 0) { const a = -this.k * (this.x - target) - this.c * this.v; this.v += a * dt; this.x += this.v * dt; return this.x; }
}

export class Weapon {
  constructor({ pistol, vmCamera, camera, audio, fx, settings }) {
    this.p = pistol; this.vmCamera = vmCamera; this.camera = camera; this.audio = audio; this.fx = fx;
    this.settings = settings;
    this.onEvent = () => {};     // (type, data)
    this.onShot = null;          // (origin, dir) -> raycast in main
    // ---- sim state
    this.mag = { count: MAG_CAPACITY };   // inserted magazine (null if none)
    this.chamber = 'live';                // 'empty' | 'live'
    this.slideLocked = false;
    this.malf = null;                     // null | 'stovepipe' | 'ftf' | 'doubleFeed'
    this.striker = true;                  // false after a dry fire until the slide is cycled
    this.shots = 0;
    // ---- animation
    this.queue = []; this.cur = null;     // timeline steps {dur, fn(k), start(), end()}
    this.slideCycle = -1;                 // seconds since last shot (slide recoil cycle)
    this.ads = 0; this.adsTarget = 0;
    this.inspect = false; this.inspectAmt = 0; this.inspectZoom = 0.34;
    this.inspectRot = new THREE.Euler(0.22, 1.15, 0, 'YXZ'); // right side 3/4 (ejection port), muzzle left
    this.stripTarget = 0;
    this.pose = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0 };  // action pose offsets (animated)
    this.poseTarget = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0 };
    this.kickZ = new Spring(520, 30); this.kickRx = new Spring(380, 22); this.kickRy = new Spring(300, 20);
    this.camKick = { pitch: 0, yaw: 0, recover: 0 };
    this.sway = new THREE.Vector2(); this.swayVel = new THREE.Vector2();
    this.bobPhase = 0; this.lastFire = -1; this.time = 0; this.vHeld = 0; this.vLocked = false;
    this.trigger = 0;
    // inspect orbit pivot = gun centre
    const c = pistol.center.clone().applyEuler(pistol.model.rotation);
    pistol.spin.position.copy(c); pistol.model.position.copy(c).negate();
    // conversion viewmodel space -> world space (different FOVs)
    this._tmp = new THREE.Vector3();
    this.syncVisual();
  }

  get blocked() { return this.inspectAmt > 0.05 || this.p.state.strip > 0.001; } // inspecting / (dis)assembled
  get busy() { return !!this.cur || this.queue.length > 0 || this.slideCycle >= 0; }
  get roundsTotal() { return (this.mag ? this.mag.count : 0) + (this.chamber === 'live' ? 1 : 0); }
  _event(t, d) { this.onEvent(t, d); }
  toast(msg) { this._event('toast', msg); }

  // ------------------------------------------------------------ timeline
  _seq(steps) { for (const s of steps) this.queue.push(s); }
  _step(dur, fn, start, end) { return { dur, fn, start, end }; }
  _pose(dur, to, extra) { // animate action pose toward `to`
    let from;
    return this._step(dur, (k) => { for (const key in this.pose) this.pose[key] = lerp(from[key], to[key] ?? 0, ease(k)); extra && extra(k); },
      () => { from = { ...this.pose }; });
  }
  _wait(dur, start) { return this._step(dur, null, start); }
  _do(fn) { return this._step(0, null, fn); }

  _runQueue(dt) {
    let budget = dt;
    while (budget > 0 || (this.cur && this.cur.dur === 0)) {
      if (!this.cur) { this.cur = this.queue.shift(); if (!this.cur) break; this.cur.t = 0; this.cur.start && this.cur.start(); }
      const c = this.cur;
      const left = c.dur - c.t, use = Math.min(left, budget);
      c.t += use; budget -= use;
      c.fn && c.fn(c.dur > 0 ? c.t / c.dur : 1);
      if (c.t >= c.dur - 1e-6) { c.end && c.end(); this.cur = null; } else break;
    }
  }

  // ------------------------------------------------------------ helpers on the visual rig
  syncVisual() {
    const s = this.p.state;
    s.chamber = this.chamber === 'live' || this.malf === 'doubleFeed';
    s.magInserted = !!this.mag;
    s.magCount = this.mag ? this.mag.count : 0;
    s.stovepipe = this.malf === 'stovepipe';
    s.doubleFeed = this.malf === 'doubleFeed' || this.malf === 'ftf';
    s.handsVisible = this.settings.hands && this.inspectAmt < 0.5;
  }
  _vmToWorld(obj, out) {
    obj.getWorldPosition(out);
    // express in camera space, rescale x/y for the FOV difference, back to world
    const inv = this._invCam || (this._invCam = new THREE.Matrix4());
    inv.copy(this.vmCamera.matrixWorld).invert();
    out.applyMatrix4(inv);
    const k = Math.tan(THREE.MathUtils.degToRad(this.camera.fov) / 2) / Math.tan(THREE.MathUtils.degToRad(this.vmCamera.fov) / 2);
    out.x *= k; out.y *= k;
    return out.applyMatrix4(this.camera.matrixWorld);
  }
  _camBasis() {
    const m = this.camera.matrixWorld;
    return { right: new THREE.Vector3().setFromMatrixColumn(m, 0), up: new THREE.Vector3().setFromMatrixColumn(m, 1), fwd: new THREE.Vector3().setFromMatrixColumn(m, 2).negate() };
  }
  _eject(spent, vel) {
    const b = this._camBasis();
    const port = this._vmToWorld(this.p.anchors.ejectPort, new THREE.Vector3());
    this.fx.ejectCase(port, b.right, b.up, b.fwd, spent, vel || null);
  }
  _feed() { // slide going forward: strip a round from the magazine into the chamber
    if (this.mag && this.mag.count > 0) { this.mag.count--; this.chamber = 'live'; }
  }

  // ------------------------------------------------------------ input actions
  fire(playerVel) {
    if (this.blocked) return;
    if (this.slideCycle >= 0 && !this.cur && !this.queue.length) { this._pendingFire = playerVel ? playerVel.clone() : true; return; } // fired again mid-cycle: shoot when the trigger resets
    if (this.time - this.lastFire < 0.085 || this.busy) return;
    this.lastFire = this.time;
    this.trigger = 1;
    if (!this.striker || this.slideLocked) { this.audio.click(); this.toast(this.slideLocked ? 'Slide locked back — V to release' : 'Dead trigger — rack the slide (V)'); return; }
    if (this.malf) { this.audio.click(); this.striker = false; this.toast(this._malfHint()); return; }
    if (this.chamber !== 'live') {
      this.audio.dryFire(); this.striker = false;
      this.toast(this.mag ? (this.mag.count ? 'Click — chamber empty. Rack (V)' : 'Click — empty. Reload (R)') : 'Click — no magazine');
      return;
    }
    // ---- BANG
    this.shots++;
    this.chamber = 'empty';
    this.audio.gunshot();
    this.fx.muzzleFlash();
    this._event('shot', { pos: this._vmToWorld(this.p.anchors.muzzle, new THREE.Vector3()) });
    // recoil (spring-damper on the viewmodel + camera kick with partial recovery)
    const adsK = lerp(1, 0.7, this.ads);
    this.kickZ.v += 1.9 * adsK; this.kickRx.v += 14 * adsK; this.kickRy.v += (Math.random() - 0.5) * 4;
    const kp = THREE.MathUtils.degToRad(1.6 + Math.random() * 0.6) * adsK, ky = THREE.MathUtils.degToRad((Math.random() - 0.45) * 0.7);
    this.camKick.pitch += kp; this.camKick.yaw += ky; this.camKick.recover += kp * 0.82;
    // bullet
    if (this.onShot) {
      const spreadDeg = lerp(0.55, 0.1, this.ads) + (playerVel ? Math.min(playerVel.length() * 0.25, 1.2) : 0) * lerp(1, 0.4, this.ads);
      const dir = new THREE.Vector3(0, 0, -1);
      const sx = (this.sway.x * 0.35 + this.kickRy.x * 0.01), sy = (this.sway.y * 0.35);
      dir.x += Math.tan(THREE.MathUtils.degToRad(spreadDeg)) * gauss() * 0.5 + sx * 0.05;
      dir.y += Math.tan(THREE.MathUtils.degToRad(spreadDeg)) * gauss() * 0.5 + sy * 0.05;
      dir.normalize().transformDirection(this.camera.matrixWorld);
      this.onShot(this.camera.position.clone(), dir);
    }
    // slide cycle — decide outcome now, animate in update()
    let roll = this.settings.malfunctions ? Math.random() : 1;
    let outcome;
    if (this.forceMalf) { roll = 1; outcome = this.forceMalf; this.forceMalf = null; } // test hook
    else if (roll < 0.012) outcome = 'stovepipe';
    else if (roll < 0.02 && this.mag && this.mag.count > 0) outcome = 'ftf';
    else if (roll < 0.026 && this.mag && this.mag.count > 1) outcome = 'doubleFeed';
    else outcome = 'normal';
    this.slideCycle = 0;
    this._cycleOutcome = outcome;
    this._cycleEjected = false; this._cycleFed = false;
    this._playerVel = playerVel ? playerVel.clone() : null;
  }

  _malfHint() {
    return { stovepipe: 'STOVEPIPE — tap-rack: V', ftf: 'FAILURE TO FEED — tap-rack: V', doubleFeed: 'DOUBLE FEED — hold V (lock slide) → X (strip mag) → R (reload) → V (release)' }[this.malf];
  }

  // V pressed (tap) — decided on release so "hold V" can lock the slide
  rackDown() { if (this.blocked) return; this.vHeld = 0.0001; this.vLocked = false; }
  rackUp() {
    const held = this.vHeld; this.vHeld = 0;
    if (this.vLocked || held <= 0) return;
    this.rack();
  }
  rack() {
    if (this.busy || this.blocked) return;
    const st = this.p.state;
    if (this.slideLocked && this.malf === 'doubleFeed') { this.toast('Still jammed — strip the magazine first (X)'); return; }
    if (this.slideLocked) { // slide release (thumb the slide stop)
      this._seq([
        this._pose(0.14, { rz: -0.35, rx: 0.12, x: -0.01 }),
        this._step(0.05, (k) => { st.slideStop = 1 - k; }),
        this._step(0.05, (k) => { st.slide = lerp(SLIDE_LOCK, 0, easeOut(k)); }, () => { this.slideLocked = false; this.audio.slideForward(); }, () => { this._feed(); this.striker = true; this.syncVisual(); }),
        this._pose(0.16, {}),
      ]);
      return;
    }
    if (this.malf === 'doubleFeed' && this.mag) {
      // racking with the mag still in just jams it harder
      this._seq([this._pose(0.12, { rz: -0.5, rx: 0.15 }), this._step(0.1, (k) => { st.slide = lerp(0.012, 0.02, Math.sin(k * Math.PI)); }, () => this.audio.click()), this._pose(0.15, {})]);
      this.toast('Still jammed — strip the magazine first (X)');
      return;
    }
    // full rack: pull back, eject whatever is in the chamber, release, feed
    const start = st.slide;
    this._seq([
      this._pose(0.13, { rz: -0.55, rx: 0.18, ry: 0.15, x: -0.02, y: 0.01 }),
      this._step(0.11, (k) => { st.slide = lerp(start, SLIDE_TRAVEL, ease(k)); }, () => this.audio.slideBack(), () => {
        // at full travel: extract/eject
        if (this.malf === 'stovepipe') { this._eject(true); }
        if (this.malf === 'ftf') { /* the nosed-over round gets fed properly on the way forward */ if (this.mag) this.mag.count++; }
        if (this.malf === 'doubleFeed') { this._eject(false); this._eject(false); this.chamber = 'empty'; }
        else if (this.chamber === 'live') { this._eject(false); this.chamber = 'empty'; }
        this.malf = null; this.syncVisual();
        this._lockOnRack = !!(this.mag && this.mag.count === 0); // empty mag: follower lifts the slide stop
      }),
      this._wait(0.04),
      this._step(0.055, (k) => { st.slide = lerp(SLIDE_TRAVEL, this._lockOnRack ? SLIDE_LOCK : 0, easeOut(k)); if (this._lockOnRack) st.slideStop = k; },
        () => (this._lockOnRack ? this.audio.slideLock() : this.audio.slideForward()), () => {
          this.striker = true;
          if (this._lockOnRack) { this.slideLocked = true; this._event('status', 'Empty mag — slide locked back'); }
          else { this._feed(); this._event('status', this.chamber === 'live' ? 'Round chambered' : 'Chamber empty'); }
          this.syncVisual();
        }),
      this._pose(0.18, {}),
    ]);
  }
  _lockSlide() { // hold V: pull the slide back and push the slide stop up
    this._pendingFire = null;
    const st = this.p.state;
    if (this.busy || this.blocked) return;
    this.vLocked = true;
    this._seq([
      this._pose(0.13, { rz: -0.55, rx: 0.18, ry: 0.15, x: -0.02, y: 0.01 }),
      this._step(0.12, (k) => { st.slide = lerp(0, SLIDE_TRAVEL, ease(k)); }, () => this.audio.slideBack(), () => {
        if (this.malf === 'doubleFeed') { /* rounds stay jammed until the mag is out */ }
        else if (this.chamber === 'live') { this._eject(false); this.chamber = 'empty'; }
        if (this.malf === 'stovepipe') { this._eject(true); this.malf = null; }
        if (this.malf === 'ftf') { this._eject(false); this.malf = null; } // nosed-over round falls out
        this.syncVisual();
      }),
      this._step(0.06, (k) => { st.slideStop = k; st.slide = lerp(SLIDE_TRAVEL, SLIDE_LOCK, k); }, null, () => { this.slideLocked = true; this.audio.slideLock(); this.striker = true; this._event('status', 'Slide locked back'); }),
      this._pose(0.16, {}),
    ]);
  }

  dropMag() {
    if (this.busy || !this.mag || this.blocked) return;
    if (this.malf === 'doubleFeed' && !this.slideLocked) { this.toast('The magazine is bound by the jam — lock the slide back first (hold V)'); return; }
    const st = this.p.state;
    const dropped = this.mag;
    this._seq([
      this._pose(0.12, { rz: 0.25, rx: 0.12, y: 0.01 }),
      this._step(0.09, (k) => { st.magOut = 0.13 * k * k; }, () => this.audio.magOut(), () => {
        // hand the magazine over to physics
        this.p.inner.magG.updateMatrixWorld(true);
        const wp = this._vmToWorld(this.p.inner.magG, new THREE.Vector3());
        const m = new THREE.Matrix4().compose(wp, this.p.inner.magG.getWorldQuaternion(new THREE.Quaternion()), new THREE.Vector3(1, 1, 1));
        if (this.malf === 'ftf') { this.malf = null; dropped.count++; } // the nosed-over round goes back with the mag
        this.fx.dropMag(m, dropped.count, this._playerVelNow ? this._playerVelNow.clone().multiplyScalar(0.8) : null, this.p.makeLooseMag);
        this.mag = null; st.magOut = 0;
        if (this.malf === 'doubleFeed') { // stripping the mag frees both jammed rounds: they fall out of the port
          this.malf = null; this.chamber = 'empty'; this._eject(false); this._eject(false);
          this.toast('Jam cleared — reload (R), then release the slide (V)');
        } else this._event('status', 'Magazine out');
        this.syncVisual();
      }),
      this._pose(0.15, {}),
    ]);
  }

  reload() {
    if (this.busy || this.blocked) return;
    if (this.malf === 'doubleFeed' && !this.slideLocked) { this.toast('Clear the double feed first: hold V, then X'); return; }
    if (this.mag && this.mag.count === MAG_CAPACITY) { this.toast('Magazine already full'); return; }
    const st = this.p.state;
    const hadMag = !!this.mag;
    if (hadMag) this.dropMag();
    const s = [
      this._pose(0.22, { rz: 0.35, rx: 0.2, y: -0.01, x: -0.01 }),
      this._do(() => { this.mag = { count: MAG_CAPACITY }; st.magOut = 0.12; this.syncVisual(); }),
      this._step(0.22, (k) => { st.magOut = lerp(0.12, 0.018, ease(k)); }),
      this._step(0.06, (k) => { st.magOut = lerp(0.018, 0, k); }, null, () => { this.audio.magIn(); this.kickRx.v -= 3; this._event('status', 'Magazine in (17)'); }),
      this._pose(0.2, {}),
    ];
    this._seq(s);
    this.queue.push(this._do(() => {
      if (this.slideLocked) this.toast('Slide locked — release with V');
      else if (this.chamber !== 'live' && !this.malf) this.toast('Chamber empty — rack (V)');
    }));
  }

  chamberCheck() {
    if (this.busy || this.blocked) return;
    const st = this.p.state;
    if (this.slideLocked) { this.toast('Chamber: ' + (this.chamber === 'live' ? 'LOADED' : 'EMPTY') + ' (slide open)'); return; }
    let base = 0;
    this._seq([
      this._do(() => { base = st.slide; }),
      this._pose(0.2, { rz: -0.65, ry: 0.35, rx: 0.1, x: -0.06, y: 0.03, z: 0.04 }),
      this._step(0.15, (k) => { st.slide = lerp(base, 0.014, ease(k)); }, () => this.audio.slideBack()),
      this._wait(0.6, () => this._event('status', 'Chamber: ' + (this.malf ? 'JAMMED' : this.chamber === 'live' ? 'LOADED — brass visible' : 'EMPTY'))),
      this._step(0.08, (k) => { st.slide = lerp(0.014, base, k); }, null, () => this.audio.slideForward()),
      this._pose(0.2, {}),
    ]);
  }
  magCheck() {
    if (this.busy || this.blocked) return;
    if (!this.mag) { this.toast('No magazine inserted'); return; }
    const st = this.p.state;
    this._seq([
      this._pose(0.2, { rz: 0.55, rx: 0.35, ry: -0.2, y: 0.04, z: 0.05 }),
      this._step(0.15, (k) => { st.magOut = 0.045 * ease(k); }, () => this.audio.magOut()),
      this._wait(0.6, () => this._event('status', `Magazine: ${this.mag.count} round${this.mag.count === 1 ? '' : 's'}` + (this.chamber === 'live' ? ' + 1 chambered' : ''))),
      this._step(0.1, (k) => { st.magOut = 0.045 * (1 - k); }, null, () => this.audio.magIn()),
      this._pose(0.2, {}),
    ]);
  }

  toggleInspect() {
    this._pendingFire = null;
    if (this.busy && !this.inspect) return;
    this.inspect = !this.inspect;
    if (!this.inspect) this.stripTarget = 0;
    this._event('inspect', this.inspect);
  }
  stripStep(d) {
    if (!this.inspect) return;
    if (d > 0 && this.stripTarget === 0 && this.slideLocked) { this.toast('Release the slide first (F, then V)'); return; }
    if (d > 0 && this.stripTarget === 0 && (this.mag || this.chamber === 'live' || this.malf)) {
      this.toast('Unload first: drop the mag (X) and clear the chamber (V)');
      return;
    }
    const n = this.p.stripSteps.length - 1;
    const prev = this.stripTarget;
    this.stripTarget = clamp(this.stripTarget + d, 0, n);
    if (prev !== this.stripTarget) { this.audio.partClick(1 + this.stripTarget * 0.08); this._event('strip', { step: this.stripTarget, name: this.p.stripSteps[this.stripTarget].name }); }
  }
  inspectDrag(dx, dy) { this.inspectRot.y += dx * 0.008; this.inspectRot.x = clamp(this.inspectRot.x + dy * 0.008, -1.3, 1.3); }
  inspectWheel(d) { this.inspectZoom = clamp(this.inspectZoom + d * 0.0004, 0.18, 0.6); }

  // ------------------------------------------------------------ per-frame
  update(dt, { lookDelta, speed, moving, sprint, playerVel }) {
    this.time += dt;
    this._playerVelNow = playerVel;
    const st = this.p.state;
    if (this.vHeld > 0) { this.vHeld += dt; if (this.vHeld > 0.4 && !this.vLocked && !this.slideLocked) this._lockSlide(); }
    this._runQueue(dt);
    if (this._pendingFire && this.slideCycle < 0 && this.time - this.lastFire >= 0.085) { const v = this._pendingFire; this._pendingFire = null; if (!this.busy && !this.blocked) this.fire(v === true ? null : v); }

    // ---- slide recoil cycle after a shot
    if (this.slideCycle >= 0) {
      const t = this.slideCycle; this.slideCycle += dt;
      const back = 0.016, fwd = 0.05;
      const o = this._cycleOutcome;
      if (t < back) st.slide = SLIDE_TRAVEL * ease(t / back);
      else {
        if (!this._cycleEjected) {
          this._cycleEjected = true;
          if (o !== 'stovepipe') this._eject(true, this._playerVel);
          if (o === 'normal' && this.mag && this.mag.count === 0) { // last round: slide locks back
            this.slideLocked = true; st.slideStop = 1; this.audio.slideLock();
          }
        }
        const k = Math.min(1, (t - back) / fwd);
        if (this.slideLocked) st.slide = lerp(SLIDE_TRAVEL, SLIDE_LOCK, k);
        else {
          const stopAt = o === 'stovepipe' ? 0.013 : o === 'ftf' ? 0.016 : o === 'doubleFeed' ? 0.02 : 0;
          st.slide = lerp(SLIDE_TRAVEL, stopAt, easeOut(k));
        }
        if (k >= 1) {
          if (!this._cycleFed) {
            this._cycleFed = true;
            if (!this.slideLocked) {
              if (o === 'normal') this._feed();
              else if (o === 'stovepipe') { this.malf = 'stovepipe'; if (this.mag && this.mag.count > 0) { /* round stays in mag, case caught in port */ } }
              else if (o === 'ftf') { this.malf = 'ftf'; this.mag.count--; }
              else if (o === 'doubleFeed') { this.malf = 'doubleFeed'; this.mag.count -= 2; }
              if (this.malf) { this.toast(this._malfHint()); this._event('malfunction', this.malf); }
            }
            this.syncVisual();
          }
          this.slideCycle = -1;
        }
      }
      if (this.slideCycle < 0 || t < back) this.syncVisual();
    }

    // ---- aim / inspect blend
    this.adsTarget = this._adsHeld && !sprint && !this.inspect ? 1 : 0;
    this.ads += (this.adsTarget - this.ads) * Math.min(1, dt * 11);
    this.inspectAmt += ((this.inspect ? 1 : 0) - this.inspectAmt) * Math.min(1, dt * 7);
    st.strip += (this.stripTarget - st.strip) * Math.min(1, dt * 4);
    if (Math.abs(st.strip - this.stripTarget) < 0.002) st.strip = this.stripTarget;
    this.trigger = Math.max(0, this.trigger - dt * 9);
    st.trigger = this._triggerHeld ? Math.max(this.trigger, 0.6) : this.trigger;
    if (this.p.handRig) { // finger to the trigger when aiming/firing; support hand off the grip during mag work
      const hr = this.p.handRig.state;
      const want = (this._adsHeld || this._triggerHeld || this.time - this.lastFire < 0.6) && !this.busy ? 1 : 0;
      hr.trigger += (want - hr.trigger) * Math.min(1, dt * 14);
      const magWork = st.magOut > 0.002 ? 1 : 0;
      hr.supportOff += (magWork - hr.supportOff) * Math.min(1, dt * 10);
    }
    this.syncVisual();

    // ---- sway (lags mouse), bob, breathing
    const ld = lookDelta || { x: 0, y: 0 };
    this.swayVel.x += (-ld.x * 0.0009 - this.sway.x * 60) * dt * 8 - this.swayVel.x * dt * 10;
    this.swayVel.y += (ld.y * 0.0009 - this.sway.y * 60) * dt * 8 - this.swayVel.y * dt * 10;
    this.sway.addScaledVector(this.swayVel, dt);
    this.sway.clampScalar(-0.06, 0.06);
    if (moving) this.bobPhase += dt * speed * (sprint ? 2.6 : 3.4);
    const bobAmt = moving ? Math.min(1, speed / 3) * (sprint ? 1.8 : 1) : 0;
    this._bob = (this._bob || 0) + (bobAmt - (this._bob || 0)) * Math.min(1, dt * 6);
    const bob = this._bob * lerp(1, 0.25, this.ads);
    const breathe = Math.sin(this.time * 1.25) * 0.0018 * lerp(1, 0.5, this.ads);

    this.kickZ.step(dt); this.kickRx.step(dt); this.kickRy.step(dt);
    // camera kick recovery
    const rec = Math.min(this.camKick.recover, this.camKick.recover * dt * 9 + 0.0001);
    this.camKick.recover -= rec;
    this._camRecover = rec;

    // ---- compose viewmodel transform (vm camera space)
    const sightY = this.p.sightLine ? this.p.sightLine.rearY + (this.p.sightLine.rearY - this.p.sightLine.frontY) / (this.p.sightLine.frontX - this.p.sightLine.rearX) * 0.35 : this.p.sightY;
    const hip = { x: 0.09, y: -0.115, z: -0.32, rx: 0.03, ry: 0.05, rz: 0.035 };
    const ads = { x: 0, y: -sightY + 0.0011, z: -0.35, rx: 0, ry: 0, rz: 0 }; // +1.1 mm: POA = top of the front sight
    const spr = sprint && !this.inspect ? 1 : 0;
    this._spr = (this._spr || 0) + (spr - (this._spr || 0)) * Math.min(1, dt * 6);
    const insp = { x: 0.018 * st.strip, y: -0.005 - 0.008 * st.strip, z: -this.inspectZoom - 0.05 * st.strip, rx: 0, ry: 0, rz: 0 }; // back off as parts spread
    const a = this.ads, ia = this.inspectAmt;
    const r = this.p.root;
    const P = this.pose;
    const px = lerp(lerp(hip.x, ads.x, a), insp.x, ia) + P.x * (1 - ia) + this.sway.x * lerp(1, 0.3, a) + Math.sin(this.bobPhase) * 0.012 * bob - this._spr * 0.04;
    const py = lerp(lerp(hip.y, ads.y, a), insp.y, ia) + P.y * (1 - ia) + this.sway.y * lerp(1, 0.3, a) - Math.abs(Math.cos(this.bobPhase)) * 0.01 * bob + breathe - this._spr * 0.05;
    const pz = lerp(lerp(hip.z, ads.z, a), insp.z, ia) + P.z * (1 - ia) + this.kickZ.x * 0.012;
    r.position.set(px, py, pz);
    r.rotation.set(
      lerp(lerp(hip.rx, ads.rx, a), 0, ia) + P.rx * (1 - ia) + this.kickRx.x * 0.012 + this.sway.y * 1.5 - this._spr * 0.5,
      lerp(lerp(hip.ry, ads.ry, a), 0, ia) + P.ry * (1 - ia) + this.kickRy.x * 0.01 - this.sway.x * 2 + this._spr * 0.7,
      lerp(lerp(hip.rz, ads.rz, a), 0, ia) + P.rz * (1 - ia) + Math.sin(this.bobPhase * 0.5) * 0.02 * bob + this._spr * 0.3,
      'YXZ');
    // inspect orbit
    const sp = this.p.spin;
    sp.rotation.set(this.inspectRot.x * ia, this.inspectRot.y * ia, 0, 'YXZ');
    this.p.inspectLight.intensity = ia * 1.2;
    this.p.update();
  }
  setAim(on) { this._adsHeld = on; }
  setTrigger(on) { this._triggerHeld = on; }
}

function gauss() { let u = 0, v = 0; while (u === 0) u = Math.random(); while (v === 0) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
