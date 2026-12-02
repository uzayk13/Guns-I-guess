// Fully synthesized sound effects (no audio files needed).
export class AudioSys {
  constructor() { this.ctx = null; this.volume = 0.8; }

  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = this.ctx = new AC();
    this.master = ctx.createGain(); this.master.gain.value = this.volume;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -10; comp.ratio.value = 6; comp.attack.value = 0.002; comp.release.value = 0.2;
    this.master.connect(comp); comp.connect(ctx.destination);
    // white noise buffer
    const len = ctx.sampleRate * 2;
    this.noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    // open-air reverb (short, sparse)
    this.reverb = ctx.createConvolver();
    const rl = ctx.sampleRate * 1.6;
    const ir = ctx.createBuffer(2, rl, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const ch = ir.getChannelData(c);
      for (let i = 0; i < rl; i++) { const t = i / rl; ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 3.2) * (Math.random() < 0.3 ? 1 : 0.35); }
    }
    this.reverb.buffer = ir;
    this.reverbGain = ctx.createGain(); this.reverbGain.gain.value = 0.22;
    this.reverb.connect(this.reverbGain); this.reverbGain.connect(this.master);
    this.startWind();
  }

  setVolume(v) { this.volume = v; if (this.master) this.master.gain.value = v; }
  get t() { return this.ctx.currentTime; }

  _noise({ dur = 0.2, type = 'lowpass', freq = 1000, q = 0.7, gain = 0.5, attack = 0.001, decayPow = 'exp', when = 0, rev = 0, dest, freqEnd }) {
    if (!this.ctx) return;
    const ctx = this.ctx, t0 = this.t + when;
    const src = ctx.createBufferSource(); src.buffer = this.noiseBuf;
    src.playbackRate.value = 0.8 + Math.random() * 0.4;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t0); f.Q.value = q;
    if (freqEnd) f.frequency.exponentialRampToValueAtTime(freqEnd, t0 + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f); f.connect(g); g.connect(dest || this.master);
    if (rev) { const rg = ctx.createGain(); rg.gain.value = rev; g.connect(rg); rg.connect(this.reverb); }
    src.start(t0, Math.random() * Math.max(0, 2 - (dur + 0.05) * 1.25)); src.stop(t0 + dur + 0.05);
  }

  _tone({ freq = 440, freqEnd, dur = 0.2, type = 'sine', gain = 0.3, attack = 0.001, when = 0, rev = 0 }) {
    if (!this.ctx) return;
    const ctx = this.ctx, t0 = this.t + when;
    const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t0);
    if (freqEnd) o.frequency.exponentialRampToValueAtTime(freqEnd, t0 + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(this.master);
    if (rev) { const rg = ctx.createGain(); rg.gain.value = rev; g.connect(rg); rg.connect(this.reverb); }
    o.start(t0); o.stop(t0 + dur + 0.05);
  }

  // distance attenuation + speed-of-sound delay for far sounds
  _dist(d) { return { g: 1 / (1 + d * 0.06), when: d / 343 }; }

  gunshot() {
    if (!this.ctx) return;
    this._noise({ dur: 0.045, type: 'highpass', freq: 2500, gain: 0.9, rev: 0.4 });            // supersonic crack / blast
    this._noise({ dur: 0.32, type: 'lowpass', freq: 3200, freqEnd: 400, gain: 1.0, rev: 1.0 }); // body
    this._tone({ freq: 150, freqEnd: 38, dur: 0.22, gain: 0.9, type: 'sine' });                 // thump
    this._tone({ freq: 70, freqEnd: 30, dur: 0.35, gain: 0.5, type: 'triangle' });
    // slap echo off the berms
    this._noise({ dur: 0.35, type: 'lowpass', freq: 900, gain: 0.16, when: 0.27, rev: 0.6 });
    this._noise({ dur: 0.5, type: 'lowpass', freq: 600, gain: 0.07, when: 0.55, rev: 0.6 });
    // mechanical cycle
    this._noise({ dur: 0.03, type: 'bandpass', freq: 3800, q: 2, gain: 0.25, when: 0.03 });
  }
  dryFire() { this._noise({ dur: 0.025, type: 'bandpass', freq: 3000, q: 3, gain: 0.5 }); this._tone({ freq: 1800, dur: 0.02, gain: 0.08 }); }
  slideBack() { this._noise({ dur: 0.06, type: 'bandpass', freq: 2200, q: 1.5, gain: 0.45 }); this._noise({ dur: 0.12, type: 'bandpass', freq: 5000, q: 4, gain: 0.08, attack: 0.03 }); }
  slideForward() { this._noise({ dur: 0.05, type: 'bandpass', freq: 1800, q: 1.2, gain: 0.7 }); this._tone({ freq: 900, freqEnd: 500, dur: 0.05, gain: 0.12, type: 'square' }); }
  slideLock() { this._noise({ dur: 0.04, type: 'bandpass', freq: 4200, q: 3, gain: 0.35 }); }
  magOut() { this._noise({ dur: 0.035, type: 'bandpass', freq: 2600, q: 2, gain: 0.4 }); this._noise({ dur: 0.1, type: 'bandpass', freq: 900, q: 1, gain: 0.15, when: 0.03 }); }
  magIn() { this._noise({ dur: 0.05, type: 'bandpass', freq: 1500, q: 1.5, gain: 0.65 }); this._noise({ dur: 0.025, type: 'bandpass', freq: 4500, q: 3, gain: 0.4, when: 0.04 }); }
  click() { this._noise({ dur: 0.02, type: 'bandpass', freq: 3500, q: 3, gain: 0.3 }); }
  partClick(p = 1) { this._noise({ dur: 0.04, type: 'bandpass', freq: 2000 * p, q: 2, gain: 0.35 }); this._tone({ freq: 1200 * p, dur: 0.04, gain: 0.05 }); }
  beep(ok = true) { this._tone({ freq: ok ? 880 : 330, dur: 0.09, gain: 0.12, type: 'square' }); if (ok) this._tone({ freq: 1320, dur: 0.08, gain: 0.08, type: 'square', when: 0.08 }); }
  buzzer() { this._tone({ freq: 220, dur: 0.5, gain: 0.18, type: 'sawtooth' }); this._tone({ freq: 223, dur: 0.5, gain: 0.12, type: 'square' }); }
  startBeep() { this._tone({ freq: 1600, dur: 0.35, gain: 0.2, type: 'square' }); }

  casing(dist = 1) {
    const { g } = this._dist(dist);
    const f = 3800 + Math.random() * 2400;
    this._tone({ freq: f, dur: 0.12, gain: 0.07 * g });
    this._tone({ freq: f * 1.51, dur: 0.08, gain: 0.04 * g });
    this._noise({ dur: 0.02, type: 'highpass', freq: 5000, gain: 0.05 * g });
  }
  magDrop(dist = 1) { const { g } = this._dist(dist); this._noise({ dur: 0.12, type: 'lowpass', freq: 700, gain: 0.35 * g }); }

  steelPing(dist, size = 1) {
    const { g, when } = this._dist(dist);
    const base = (900 + Math.random() * 200) / size;
    for (const [m, a] of [[1, 0.5], [2.32, 0.25], [3.9, 0.14], [5.4, 0.07]]) this._tone({ freq: base * m, dur: 1.1 / m + 0.2, gain: a * g * 0.8, when, rev: 0.5 });
    this._noise({ dur: 0.03, type: 'highpass', freq: 3000, gain: 0.4 * g, when });
  }
  clang(dist) {
    const { g, when } = this._dist(dist);
    this._tone({ freq: 340, dur: 0.5, gain: 0.3 * g, when, type: 'triangle', rev: 0.4 });
    this._noise({ dur: 0.15, type: 'bandpass', freq: 1200, gain: 0.4 * g, when });
  }
  paperHit(dist) { const { g, when } = this._dist(dist); this._noise({ dur: 0.05, type: 'bandpass', freq: 900, q: 1, gain: 0.35 * g, when }); }
  woodHit(dist) { const { g, when } = this._dist(dist); this._noise({ dur: 0.07, type: 'bandpass', freq: 600, q: 1.2, gain: 0.5 * g, when }); this._tone({ freq: 240, freqEnd: 140, dur: 0.08, gain: 0.2 * g, when }); }
  sandHit(dist) { const { g, when } = this._dist(dist); this._noise({ dur: 0.12, type: 'lowpass', freq: 500, gain: 0.35 * g, when }); }
  glass(dist) {
    const { g, when } = this._dist(dist);
    this._noise({ dur: 0.25, type: 'highpass', freq: 3000, gain: 0.5 * g, when, rev: 0.3 });
    for (let i = 0; i < 10; i++) this._tone({ freq: 3000 + Math.random() * 5000, dur: 0.05 + Math.random() * 0.15, gain: 0.08 * g, when: when + Math.random() * 0.35 });
  }
  can(dist) { const { g, when } = this._dist(dist); this._tone({ freq: 700 + Math.random() * 300, dur: 0.18, gain: 0.25 * g, when, type: 'triangle' }); this._noise({ dur: 0.08, type: 'bandpass', freq: 2500, gain: 0.35 * g, when }); }
  splat(dist) { const { g, when } = this._dist(dist); this._noise({ dur: 0.25, type: 'lowpass', freq: 600, freqEnd: 150, gain: 0.7 * g, when }); this._tone({ freq: 120, freqEnd: 60, dur: 0.2, gain: 0.4 * g, when }); }
  hitmarker() { this._tone({ freq: 2200, dur: 0.04, gain: 0.06, type: 'triangle' }); }

  // target carrier motor whine (loop while moving)
  motor(on) {
    if (!this.ctx) return;
    if (on && !this._motor) {
      const o = this.ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 118;
      const f = this.ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 2;
      const g = this.ctx.createGain(); g.gain.setValueAtTime(0.0001, this.t); g.gain.exponentialRampToValueAtTime(0.04, this.t + 0.15);
      o.connect(f); f.connect(g); g.connect(this.master); o.start();
      this._motor = { o, g };
    } else if (!on && this._motor) {
      const { o, g } = this._motor; g.gain.setTargetAtTime(0.0001, this.t, 0.05); o.stop(this.t + 0.3); this._motor = null;
    }
  }
  motorBlip() { this._noise({ dur: 0.18, type: 'bandpass', freq: 700, q: 3, gain: 0.08 }); this._tone({ freq: 160, freqEnd: 220, dur: 0.18, gain: 0.04, type: 'sawtooth' }); }
  ricochet(dist) { const { g, when } = this._dist(dist); this._tone({ freq: 2600 + Math.random() * 1500, freqEnd: 900, dur: 0.35, gain: 0.05 * g, when }); }

  startWind() {
    const ctx = this.ctx;
    const src = ctx.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 420; f.Q.value = 0.8;
    const g = ctx.createGain(); g.gain.value = 0.05;
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.09;
    const lg = ctx.createGain(); lg.gain.value = 0.035; lfo.connect(lg); lg.connect(g.gain);
    const lfo2 = ctx.createOscillator(); lfo2.frequency.value = 0.13;
    const lg2 = ctx.createGain(); lg2.gain.value = 180; lfo2.connect(lg2); lg2.connect(f.frequency);
    src.connect(f); f.connect(g); g.connect(this.master);
    src.start(); lfo.start(); lfo2.start();
    this.windGain = g;
  }
  bird(dist = 60) {
    if (!this.ctx) return;
    const { g, when } = this._dist(dist);
    const base = 2200 + Math.random() * 900;
    for (let i = 0; i < 3; i++) this._tone({ freq: base, freqEnd: base * 0.7, dur: 0.12, gain: 0.05 * g * 4, when: when + i * 0.18 });
  }
}
