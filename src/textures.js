import * as THREE from 'three';

export function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')];
}

export function rng(seed = 1) {
  let s = (seed >>> 0) || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}

function hash(x, y) {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967295;
}
const mod = (a, n) => ((a % n) + n) % n;

// periodic value noise (period p) so textures tile
export function vnoise(x, y, p = 0) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const P = (a) => (p ? mod(a, p) : a);
  const a = hash(P(xi), P(yi)), b = hash(P(xi + 1), P(yi));
  const c = hash(P(xi), P(yi + 1)), d = hash(P(xi + 1), P(yi + 1));
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
export function fbm(x, y, oct = 4, p = 0) {
  let s = 0, a = 0.5, f = 1;
  for (let i = 0; i < oct; i++) { s += a * vnoise(x * f, y * f, p ? p * f : 0); f *= 2; a *= 0.5; }
  return s;
}

function toTex(c, srgb = true, repeat = 1) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = 8;
  return t;
}

export function sandTextures() {
  const N = 512;
  const [c, g] = makeCanvas(N, N);
  const [cb, gb] = makeCanvas(N, N);
  const img = g.createImageData(N, N), bimg = gb.createImageData(N, N);
  const r = rng(7);
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const n = fbm(x / N * 6, y / N * 6, 5, 6);
      const ripple = Math.sin((x / N * 2 * Math.PI) * 18 + fbm(x / N * 4, y / N * 4, 3, 4) * 9) * 0.5 + 0.5;
      const grain = r();
      const v = 0.78 + n * 0.32 + ripple * 0.05 + (grain - 0.5) * 0.12;
      const i = (y * N + x) * 4;
      img.data[i] = Math.min(255, 212 * v);
      img.data[i + 1] = Math.min(255, 176 * v);
      img.data[i + 2] = Math.min(255, 128 * v);
      img.data[i + 3] = 255;
      const bv = 255 * Math.min(1, n * 0.6 + ripple * 0.3 + grain * 0.2);
      bimg.data[i] = bimg.data[i + 1] = bimg.data[i + 2] = bv; bimg.data[i + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0); gb.putImageData(bimg, 0, 0);
  return { map: toTex(c), bump: toTex(cb, false) };
}

export function stippleTexture() {
  const N = 256;
  const [c, g] = makeCanvas(N, N);
  g.fillStyle = '#808080'; g.fillRect(0, 0, N, N);
  const r = rng(3);
  for (let i = 0; i < 2600; i++) {
    const x = r() * N, y = r() * N, rad = 1 + r() * 2.2;
    const shade = r() < 0.5 ? 40 : 210;
    g.fillStyle = `rgb(${shade},${shade},${shade})`;
    for (const dx of [-N, 0, N]) for (const dy of [-N, 0, N]) {
      g.beginPath(); g.arc(x + dx, y + dy, rad, 0, Math.PI * 2); g.fill();
    }
  }
  return toTex(c, false);
}

export function brushedMetalTexture() {
  const N = 256;
  const [c, g] = makeCanvas(N, N);
  const r = rng(11);
  g.fillStyle = '#7a7a7a'; g.fillRect(0, 0, N, N);
  for (let i = 0; i < 1400; i++) {
    const y = r() * N, v = 90 + r() * 80;
    g.strokeStyle = `rgba(${v},${v},${v},0.35)`;
    g.beginPath(); g.moveTo(0, y); g.lineTo(N, y + (r() - 0.5) * 2); g.stroke();
  }
  return toTex(c, false);
}

// Bullseye paper target. returns {texture, score(uv)}
export function bullseyeTarget() {
  const W = 512, H = 640;
  const [c, g] = makeCanvas(W, H);
  g.fillStyle = '#efe7d4'; g.fillRect(0, 0, W, H);
  // subtle paper fibers
  const r = rng(21);
  for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(120,100,70,${r() * 0.05})`; g.fillRect(r() * W, r() * H, 1 + r() * 2, 1); }
  const cx = 256, cy = 330, r10 = 22, step = 36;
  for (let s = 5; s <= 10; s++) {
    const rad = r10 + (10 - s) * step;
    const black = s >= 7;
    g.fillStyle = black ? '#151515' : '#efe7d4';
    g.beginPath(); g.arc(cx, cy, rad, 0, Math.PI * 2); g.fill();
    g.lineWidth = 2; g.strokeStyle = black ? '#efe7d4' : '#151515'; g.stroke();
    if (s < 10) {
      g.fillStyle = black ? '#efe7d4' : '#151515';
      g.font = 'bold 18px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
      const mid = rad - step / 2;
      g.fillText(String(s), cx, cy - mid); g.fillText(String(s), cx, cy + mid);
      g.fillText(String(s), cx - mid, cy); g.fillText(String(s), cx + mid, cy);
    }
  }
  g.strokeStyle = '#efe7d4'; g.lineWidth = 1.5;
  g.beginPath(); g.arc(cx, cy, 10, 0, Math.PI * 2); g.stroke();
  g.fillStyle = '#151515'; g.font = 'bold 26px Arial'; g.textAlign = 'center';
  g.fillText('DESERT RANGE  •  PRECISION 25', cx, 40);
  g.font = '16px Arial'; g.fillText('9mm  •  scoring rings 5–10', cx, 600);
  const tex = toTex(c); tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping; tex.repeat.set(1, 1);
  const score = (uv) => {
    const px = uv.x * W, py = (1 - uv.y) * H;
    const d = Math.max(0, Math.hypot(px - cx, py - cy) - 4.5); // a hole touching a line scores the higher ring
    if (d <= r10) return d <= 10 ? 10.1 : 10;
    const s = 10 - Math.ceil((d - r10) / step);
    return s >= 5 ? s : 0;
  };
  return { texture: tex, score, aspect: H / W };
}

export function silhouetteTexture() {
  const W = 256, H = 384;
  const [c, g] = makeCanvas(W, H);
  g.fillStyle = '#b88a57'; g.fillRect(0, 0, W, H);
  const r = rng(5);
  for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(80,50,20,${r() * 0.08})`; g.fillRect(r() * W, r() * H, 2, 1 + r() * 3); }
  g.strokeStyle = 'rgba(60,35,15,0.65)'; g.lineWidth = 2; g.setLineDash([6, 5]);
  g.strokeRect(W * 0.33, H * 0.36, W * 0.34, H * 0.36); // A zone
  g.strokeRect(W * 0.39, H * 0.07, W * 0.22, H * 0.12); // head A
  g.strokeRect(W * 0.2, H * 0.3, W * 0.6, H * 0.55); // C zone
  g.setLineDash([]);
  g.fillStyle = 'rgba(60,35,15,0.7)'; g.font = 'bold 22px Arial'; g.textAlign = 'center';
  g.fillText('A', W / 2, H * 0.55); g.fillText('C', W * 0.27, H * 0.8); g.fillText('D', W * 0.1, H * 0.95);
  const t = toTex(c); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.repeat.set(1, 1);
  return t;
}

export function labelTexture(text, o = {}) {
  const W = o.w || 256, H = o.h || 128;
  const [c, g] = makeCanvas(W, H);
  g.fillStyle = o.bg || '#20242a'; g.fillRect(0, 0, W, H);
  if (o.border) { g.strokeStyle = o.border; g.lineWidth = o.borderW || 8; g.strokeRect(4, 4, W - 8, H - 8); }
  g.fillStyle = o.fg || '#ffffff';
  g.font = o.font || `bold ${Math.floor(H * 0.42)}px Arial`;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  const lines = String(text).split('\n');
  const lh = H / (lines.length + 0.6);
  lines.forEach((l, i) => g.fillText(l, W / 2, H / 2 + (i - (lines.length - 1) / 2) * lh));
  const t = toTex(c); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.repeat.set(1, 1);
  return t;
}

export function canLabelTexture(variant = 0) {
  const W = 256, H = 128;
  const [c, g] = makeCanvas(W, H);
  const pal = [['#c0222b', '#ffffff', 'DUNE FIZZ'], ['#1d5fb8', '#ffe14d', 'OASIS'], ['#2c8a3e', '#ffffff', 'CACTUS LIME'], ['#e0a21c', '#2a1a05', 'SUN TEA']][variant % 4];
  g.fillStyle = pal[0]; g.fillRect(0, 0, W, H);
  g.fillStyle = 'rgba(255,255,255,0.15)'; g.fillRect(0, 14, W, 8); g.fillRect(0, H - 22, W, 8);
  g.fillStyle = pal[1]; g.font = 'bold italic 30px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(pal[2], W * 0.25, H / 2); g.fillText(pal[2], W * 0.75, H / 2);
  return toTex(c);
}

export function woodTexture(seed = 1, base = [150, 110, 70]) {
  const W = 128, H = 512;
  const [c, g] = makeCanvas(W, H);
  const img = g.createImageData(W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const n = fbm(x / 20 + seed, y / 140, 4);
    const grain = Math.sin((x / W) * 40 + n * 12) * 0.5 + 0.5;
    const v = 0.7 + grain * 0.2 + n * 0.25;
    const i = (y * W + x) * 4;
    img.data[i] = base[0] * v; img.data[i + 1] = base[1] * v; img.data[i + 2] = base[2] * v; img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return toTex(c);
}

export function radialTexture(stops) {
  const N = 128;
  const [c, g] = makeCanvas(N, N);
  const gr = g.createRadialGradient(N / 2, N / 2, 0, N / 2, N / 2, N / 2);
  stops.forEach(([o, col]) => gr.addColorStop(o, col));
  g.fillStyle = gr; g.fillRect(0, 0, N, N);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function flashTexture() {
  const N = 256;
  const [c, g] = makeCanvas(N, N);
  g.translate(N / 2, N / 2);
  const r = rng(99);
  for (let i = 0; i < 9; i++) {
    g.save(); g.rotate((i / 9) * Math.PI * 2 + r() * 0.4);
    const len = N * (0.25 + r() * 0.22);
    const gr = g.createLinearGradient(0, 0, len, 0);
    gr.addColorStop(0, 'rgba(255,240,200,1)'); gr.addColorStop(0.4, 'rgba(255,170,60,0.8)'); gr.addColorStop(1, 'rgba(255,90,10,0)');
    g.fillStyle = gr;
    g.beginPath(); g.moveTo(0, -6); g.lineTo(len, 0); g.lineTo(0, 6); g.fill();
    g.restore();
  }
  const gr = g.createRadialGradient(0, 0, 0, 0, 0, N * 0.22);
  gr.addColorStop(0, 'rgba(255,255,235,1)'); gr.addColorStop(0.5, 'rgba(255,190,90,0.6)'); gr.addColorStop(1, 'rgba(255,120,20,0)');
  g.fillStyle = gr; g.fillRect(-N / 2, -N / 2, N, N);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// woven glove fabric: tangent-space normal map from a procedural weave height field
export function fabricNormalTexture() {
  const N = 256, [c, g] = makeCanvas(N, N), img = g.createImageData(N, N);
  const H = new Float32Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const wx = Math.sin((x / N) * Math.PI * 2 * 48), wy = Math.sin((y / N) * Math.PI * 2 * 48);
    H[y * N + x] = 0.5 + 0.22 * (((x >> 2) + (y >> 2)) % 2 ? wx : wy) + 0.18 * (vnoise(x / 9, y / 9, N / 9) - 0.5) + 0.1 * (vnoise(x / 2.5, y / 2.5, N / 2.5) - 0.5);
  }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const dx = H[y * N + ((x + 1) % N)] - H[y * N + ((x - 1 + N) % N)], dy = H[((y + 1) % N) * N + x] - H[((y - 1 + N) % N) * N + x];
    const nx = -dx * 3, ny = -dy * 3, nz = 1, l = Math.hypot(nx, ny, nz), i = (y * N + x) * 4;
    img.data[i] = (nx / l * 0.5 + 0.5) * 255; img.data[i + 1] = (ny / l * 0.5 + 0.5) * 255; img.data[i + 2] = (nz / l * 0.5 + 0.5) * 255; img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return toTex(c, false);
}

export function holeTexture() {
  const N = 64;
  const [c, g] = makeCanvas(N, N);
  const gr = g.createRadialGradient(N / 2, N / 2, 0, N / 2, N / 2, N / 2);
  gr.addColorStop(0, 'rgba(5,5,5,1)'); gr.addColorStop(0.32, 'rgba(10,10,10,1)');
  gr.addColorStop(0.42, 'rgba(40,30,20,0.85)'); gr.addColorStop(0.7, 'rgba(60,50,40,0.25)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, N, N);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function corrugatedTexture() {
  const W = 256, H = 16;
  const [c, g] = makeCanvas(W, H);
  for (let x = 0; x < W; x++) { const v = 128 + 120 * Math.sin((x / W) * Math.PI * 2 * 16); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x, 0, 1, H); }
  return toTex(c, false);
}
