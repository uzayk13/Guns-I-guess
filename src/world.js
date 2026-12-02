// Outdoor desert range: terrain + berms, sky/time of day, HDRI lighting, structures, living environment.
// Coordinates: firing line at z = 0, downrange is -Z, range floor x ±28, z −60..15.
import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { loadModel, modelVariants, instance } from './assets.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { fbm, vnoise, rng, labelTexture, makeCanvas, fabricNormalTexture } from './textures.js';

import hdrNoon from '../assets/ph/hdri/noon.hdr';
import hdrGolden from '../assets/ph/hdri/golden.hdr';
import hdrDusk from '../assets/ph/hdri/dusk.hdr';
import gravelDiff from '../assets/ph/tex/gravelly_sand_diff.jpg';
import gravelNor from '../assets/ph/tex/gravelly_sand_nor.jpg';
import gravelArm from '../assets/ph/tex/gravelly_sand_arm.jpg';
import sandDiff from '../assets/ph/tex/aerial_sand_diff.jpg';
import plankDiff from '../assets/ph/tex/weathered_planks_diff.jpg';
import plankNor from '../assets/ph/tex/weathered_planks_nor.jpg';
import plankArm from '../assets/ph/tex/weathered_planks_arm.jpg';
import ironDiff from '../assets/ph/tex/corrugated_iron_diff.jpg';
import ironNor from '../assets/ph/tex/corrugated_iron_nor.jpg';
import ironArm from '../assets/ph/tex/corrugated_iron_arm.jpg';
import cliffDiff from '../assets/ph/tex/cliff_side_diff.jpg';
import cliffNor from '../assets/ph/tex/cliff_side_nor.jpg';
import rustDiff from '../assets/ph/tex/rusty_metal_02_diff.jpg';
import rustNor from '../assets/ph/tex/rusty_metal_02_nor.jpg';
import rustArm from '../assets/ph/tex/rusty_metal_02_arm.jpg';

export const RANGE = { x0: -28, x1: 28, z0: -60, z1: 15 };
export const BENCH_XS = [-3.2, 0, 3.2];
export const BENCH = { z: -0.55, w: 1.6, d: 0.75, h: 0.92 };

const smooth = THREE.MathUtils.smoothstep;
const texLoader = new THREE.TextureLoader();
function tex(url, { srgb = false, rep = 1 } = {}) {
  const t = texLoader.load(url);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rep, rep);
  t.anisotropy = 8;
  return t;
}
function pbr(diff, nor, arm, o = {}) {
  const m = new THREE.MeshStandardMaterial({ map: tex(diff, { srgb: true }), normalMap: nor ? tex(nor) : null, roughness: 1, metalness: arm && o.metal ? 1 : 0, ...o.params });
  if (arm) { const a = tex(arm); m.roughnessMap = a; m.aoMap = null; if (o.metal) m.metalnessMap = a; }
  delete m.metal;
  return m;
}
const u8buf = (u8) => u8.buffer.slice(u8.byteOffset, u8.byteOffset + u8.byteLength);

// ---------------------------------------------------------------- terrain height
const bump = (u, top = 0.35) => 1 - smooth(Math.abs(u), top, 1);
export function groundHeight(x, z) {
  const dx = Math.max(RANGE.x0 - x, 0, x - RANGE.x1), dz = Math.max(RANGE.z0 - z, 0, z - RANGE.z1);
  const d = Math.hypot(dx, dz);
  let h = 0;
  // dunes outside the range
  if (d > 0) {
    const warp = fbm(x * 0.006 + 11, z * 0.006 - 4, 3) * 9;
    const roll = (fbm(x * 0.0035 + 31, z * 0.0035 - 7, 4) - 0.3) * 30;
    // transverse dunes: asymmetric (gentle windward, steep lee) crests, broken up by a mask
    const ph = x * 0.021 + z * 0.009 + warp;
    const saw = ph - Math.floor(ph);
    const crest = saw < 0.75 ? saw / 0.75 : (1 - saw) / 0.25;
    const amp = THREE.MathUtils.smoothstep(fbm(x * 0.008 - 5, z * 0.008 + 9, 3), 0.35, 0.7);
    const dunes = Math.max(0, roll) + crest * crest * (3 + crest) * 2.2 * amp;
    h = dunes * smooth(d, 6, 50);
  }
  const nb = fbm(x * 0.15, z * 0.15, 3) - 0.5;
  // back berm (bullet stop)
  const back = 7.5 * bump((z + 67) / 8.5) * (1 - smooth(Math.abs(x), 40, 52)) + nb * 0.8 * bump((z + 67) / 8.5);
  // side berms
  const side = 4.2 * bump((Math.abs(x) - 34) / 5.5) * smooth(z, -80, -70) * (1 - smooth(z, 6, 14)) + nb * 0.6 * bump((Math.abs(x) - 34) / 5.5);
  h = Math.max(h, back, side);
  return h;
}
// 1 = gravel range floor, 0 = loose sand
function rangeMask(x, z) {
  const dx = Math.max(RANGE.x0 - 1 - x, 0, x - RANGE.x1 - 1), dz = Math.max(RANGE.z0 - 2 - z, 0, z - RANGE.z1 - 2);
  const n = fbm(x * 0.3, z * 0.3, 2) * 2.5;
  return 1 - smooth(Math.hypot(dx, dz) + n, 0, 3.5);
}

// ---------------------------------------------------------------- time of day presets
export const TOD = [
  { name: 'Noon', hdri: hdrNoon, elev: 64, az: 25, sun: 0xfff4e2, sunI: 3.4, hemiSky: 0xa9c4e8, hemiGround: 0xbfa07c, hemiI: 0.34, env: 0.65, exposure: 0.95,
    fog: 0xd7d2c8, fogNear: 120, fogFar: 2200, sky: { turbidity: 6, rayleigh: 1.1, mieCoefficient: 0.004, mieDirectionalG: 0.8, cloudCoverage: 0.25 }, flood: 0 },
  { name: 'Golden hour', hdri: hdrGolden, elev: 8.5, az: 62, sun: 0xffaa62, sunI: 2.8, hemiSky: 0x9fb2d4, hemiGround: 0xb27e55, hemiI: 0.25, env: 0.6, exposure: 1.0,
    fog: 0xe2b48c, fogNear: 90, fogFar: 1800, sky: { turbidity: 7, rayleigh: 2.2, mieCoefficient: 0.003, mieDirectionalG: 0.78, cloudCoverage: 0.35 }, flood: 0 },
  { name: 'Dusk', hdri: hdrDusk, elev: 4, skyElev: 0.6, az: 100, sun: 0xd88a6a, sunI: 0.5, hemiSky: 0x4a5a85, hemiGround: 0x3a2e2a, hemiI: 0.35, env: 0.55, exposure: 1.25,
    fog: 0x4a4350, fogNear: 80, fogFar: 1500, sky: { turbidity: 10, rayleigh: 3, mieCoefficient: 0.005, mieDirectionalG: 0.8, cloudCoverage: 0.3 }, flood: 1 },
];

export class World {
  constructor({ renderer, scene, audio = null, shadowSize = 4096 }) {
    this.renderer = renderer; this.scene = scene; this.audio = audio;
    this.hittables = [];       // meshes bullets can hit
    this.colliders = [];       // {x0,x1,z0,z1} player blockers
    this.surfaces = [];        // {x0,x1,z0,z1,y} physics table tops
    this.animated = [];        // fn(dt,t,playerPos)
    this.wind = new THREE.Vector2(1, 0.2);
    this.windStrength = 0.5;
    this.groundHeight = groundHeight;
    this.envMaps = [];
    this.todIndex = 0;
    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.root = new THREE.Group(); scene.add(this.root);
    this.mats = this._materials();

    this._lights(shadowSize);
    this._sky();
    this._terrain();
    this._mountains();
    this._structures();
    this._signs();
    this._flag();
    this._nature();
    this._models();
    this._dust();
    this._tumbleweeds();
    this._vultures();
    this.setTimeOfDay(0);
  }

  _materials() {
    const planks = pbr(plankDiff, plankNor, plankArm);
    const planks2 = planks.clone(); planks2.map = tex(plankDiff, { srgb: true }); planks2.map.repeat.set(2, 0.5);
    const iron = pbr(ironDiff, ironNor, ironArm, { metal: true });
    const rust = pbr(rustDiff, rustNor, rustArm, { metal: true });
    const cliff = pbr(cliffDiff, cliffNor, null, { params: { color: 0x958d84 } });
    return {
      planks, planks2, iron, rust, cliff,
      post: new THREE.MeshStandardMaterial({ color: 0x6b5a48, roughness: 0.9 }),
      steelPost: new THREE.MeshStandardMaterial({ color: 0x6d7074, roughness: 0.55, metalness: 0.8 }),
      paint: new THREE.MeshStandardMaterial({ color: 0x2e4a3a, roughness: 0.7, metalness: 0.3 }),
      cactus: new THREE.MeshStandardMaterial({ color: 0x5d7a45, roughness: 0.75 }),
      white: new THREE.MeshStandardMaterial({ color: 0xeeeeea, roughness: 0.6 }),
      lamp: new THREE.MeshStandardMaterial({ color: 0x222222, emissive: 0xfff2d0, emissiveIntensity: 0, roughness: 0.4 }),
    };
  }

  _add(obj, { hit = true, surface = 'wood', collider = null } = {}) {
    obj.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; o.userData.surface = o.userData.surface || surface; if (hit) this.hittables.push(o); } });
    this.root.add(obj);
    if (collider) this.colliders.push(collider);
    return obj;
  }

  // ------------------------------------------------------------ lights
  _lights(shadowSize) {
    const sun = this.sun = new THREE.DirectionalLight(0xffffff, 3);
    sun.castShadow = true;
    sun.shadow.mapSize.set(shadowSize, shadowSize);
    const sc = sun.shadow.camera; sc.left = -45; sc.right = 45; sc.top = 45; sc.bottom = -45; sc.near = 1; sc.far = 260;
    sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.04; sun.shadow.radius = 2.5;
    this.scene.add(sun, sun.target);
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x886644, 0.5);
    this.scene.add(this.hemi);
    this.sunDir = new THREE.Vector3();
    // floodlights for dusk (two at the firing line, two mid-range)
    this.floods = [];
    const poleGeo = new THREE.CylinderGeometry(0.08, 0.1, 7, 8);
    const headGeo = new THREE.BoxGeometry(0.7, 0.4, 0.25);
    // lamp glare sprites (additive, only at dusk)
    const glareTex = (() => { const [c, g] = makeCanvas(128, 128); const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
      gr.addColorStop(0, 'rgba(255,250,235,1)'); gr.addColorStop(0.12, 'rgba(255,235,200,0.85)'); gr.addColorStop(0.4, 'rgba(255,210,150,0.18)'); gr.addColorStop(1, 'rgba(255,200,140,0)');
      g.fillStyle = gr; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
    this.glares = [];
    this.roofLight = new THREE.PointLight(0xffe2b8, 0, 13, 1.2); this.roofLight.position.set(0, 1.4, 0.6); this.scene.add(this.roofLight);
    // [x, z, height, target x, target z, pole?]  — the firing-line pair sits on the scanned floor floodlight units
    for (const [x, z, h, tx, tz, pole] of [[-11.5, 4.6, 1.55, -4, -25, false], [11.5, 4.6, 1.55, 4, -25, false], [-27, -32, 6.9, -5, -55, true], [27, -32, 6.9, 5, -55, true]]) {
      if (pole) {
        const p = new THREE.Mesh(poleGeo, this.mats.steelPost); p.position.set(x, 3.5, z);
        const head = new THREE.Mesh(headGeo, this.mats.lamp); head.position.set(x, 7, z); head.lookAt(tx, 0, tz);
        this._add(p, { surface: 'metal', collider: { x0: x - 0.15, x1: x + 0.15, z0: z - 0.15, z1: z + 0.15 } });
        this._add(head, { surface: 'metal' });
      }
      const L = new THREE.SpotLight(0xfff0d6, 0, 95, pole ? 0.62 : 0.5, 0.9, 1.3);
      L.position.set(x, h, z); L.target.position.set(tx, 0, tz);
      this.scene.add(L, L.target);
      this.floods.push(L);
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glareTex, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 }));
      s.position.set(x, h + 0.05, z).add(new THREE.Vector3(tx - x, 0, tz - z).normalize().multiplyScalar(0.3)); s.scale.setScalar(pole ? 3.2 : 2.2); s.layers.set(2);
      this.scene.add(s); this.glares.push(s);
    }
  }

  // ------------------------------------------------------------ sky + env
  _sky() {
    const sky = this.sky = new Sky();
    sky.scale.setScalar(9000);
    sky.material.uniforms.showSunDisc.value = 1;
    this.scene.add(sky);
    this.scene.fog = new THREE.Fog(0xd7d2c8, 120, 2200);
    // HDR environments (PMREM) — keep the sun direction in the HDR aligned with our sun via environmentRotation
    const loader = new HDRLoader();
    for (const t of TOD) {
      const d = loader.parse(u8buf(t.hdri));
      const tx = new THREE.DataTexture(d.data, d.width, d.height, THREE.RGBAFormat, d.type);
      tx.mapping = THREE.EquirectangularReflectionMapping; tx.colorSpace = THREE.LinearSRGBColorSpace;
      tx.minFilter = tx.magFilter = THREE.LinearFilter; tx.generateMipmaps = false; tx.needsUpdate = true;
      // find the brightest texel (the sun) -> azimuth in the equirect
      let best = -1, bi = 0;
      const arr = d.data, toF = d.type === THREE.HalfFloatType ? THREE.DataUtils.fromHalfFloat : (v) => v;
      const H = Math.floor(d.height * 0.5);
      for (let y = 0; y < H; y += 2) for (let x = 0; x < d.width; x += 2) {
        const i = (y * d.width + x) * 4; const l = toF(arr[i]) + toF(arr[i + 1]) + toF(arr[i + 2]);
        if (l > best) { best = l; bi = x; }
      }
      const u = bi / d.width; // three equirect: u=0.5 -> -Z? direction = (-cos(phi)...); measured empirically below
      this.envMaps.push({ tex: this.pmrem.fromEquirectangular(tx).texture, sunU: u });
      tx.dispose();
    }
  }

  setTimeOfDay(i) {
    this.todIndex = ((i % TOD.length) + TOD.length) % TOD.length;
    const t = this.tod = TOD[this.todIndex];
    const el = THREE.MathUtils.degToRad(t.elev), az = THREE.MathUtils.degToRad(t.az);
    this.sunDir.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).normalize();
    const u = this.sky.material.uniforms;
    const se = THREE.MathUtils.degToRad(t.skyElev ?? t.elev);
    u.sunPosition.value.set(Math.sin(az) * Math.cos(se), Math.sin(se), Math.cos(az) * Math.cos(se));
    for (const k in t.sky) if (u[k]) u[k].value = t.sky[k];
    this.sun.color.set(t.sun); this.sun.intensity = t.sunI;
    this.hemi.color.set(t.hemiSky); this.hemi.groundColor.set(t.hemiGround); this.hemi.intensity = t.hemiI;
    this.scene.fog.color.set(t.fog); if (this.haze) this.haze.value.set(t.fog); this.scene.fog.near = t.fogNear; this.scene.fog.far = t.fogFar;
    const env = this.envMaps[this.todIndex];
    this.scene.environment = env.tex;
    this.scene.environmentIntensity = t.env;
    // equirect u -> world azimuth: three maps u to atan2(dir.z, dir.x); sun azimuth (from +Z toward +X) = az
    const hdrAngle = (env.sunU - 0.5) * Math.PI * 2;  // angle of the HDR sun around Y in three's convention
    const wantAngle = Math.atan2(this.sunDir.z, this.sunDir.x);
    this.scene.environmentRotation.set(0, hdrAngle - wantAngle, 0);
    this.renderer.toneMappingExposure = t.exposure;
    for (const f of this.floods) f.intensity = t.flood ? 260 : 0;
    this.mats.lamp.emissiveIntensity = t.flood ? 6 : 0;
    for (const g of this.glares || []) g.material.opacity = t.flood ? 0.85 : 0;
    // bounce light off the sunlit sand under the shade roof (and the work light at dusk)
    this.roofLight.color.set(t.flood ? 0xffe2b8 : 0xffe6c8); this.roofLight.intensity = t.flood ? 7 : this.todIndex === 1 ? 5 : 6.5;
    if (this.mountTint) this.mountTint.value = t.flood ? 0.4 : this.todIndex === 1 ? 0.85 : 1;
    if (this.onTimeOfDay) this.onTimeOfDay(t);
    return t;
  }

  // ------------------------------------------------------------ terrain
  _terrain() {
    const S = 900, N = 360;
    const geo = new THREE.PlaneGeometry(S, S, N, N);
    geo.rotateX(-Math.PI / 2);
    // concentrate resolution: shift so the range is centered around z=-22
    geo.translate(0, 0, -22);
    const pos = geo.attributes.position, uv = geo.attributes.uv;
    const mask = new Float32Array(pos.count);
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      pos.setY(i, groundHeight(x, z));
      uv.setXY(i, x / 1.3, -z / 1.3);
      mask[i] = rangeMask(x, z);
    }
    geo.setAttribute('aMask', new THREE.BufferAttribute(mask, 1));
    geo.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({ map: tex(gravelDiff, { srgb: true }), normalMap: tex(gravelNor), roughnessMap: tex(gravelArm), roughness: 1, color: 0xcfc6b8 });
    mat.normalScale.set(1.3, 1.3);
    const sandMap = tex(sandDiff, { srgb: true });
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.sandMap = { value: sandMap };
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nattribute float aMask;\nvarying float vMask;')
        .replace('#include <uv_vertex>', '#include <uv_vertex>\nvMask = aMask;');
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform sampler2D sandMap;\nvarying float vMask;')
        .replace('#include <map_fragment>', `
          vec2 ruv2 = mat2(0.6, 0.8, -0.8, 0.6) * vMapUv;
          vec4 gC = mix(texture2D(map, vMapUv), texture2D(map, ruv2 * 0.37 + 0.5), 0.5);
          vec2 ruv = mat2(0.8, -0.6, 0.6, 0.8) * vMapUv;
          vec4 sC = mix(texture2D(sandMap, vMapUv * 0.0337), texture2D(sandMap, ruv * 0.0207 + 0.37), 0.5);
          float macro = texture2D(sandMap, ruv * 0.00378 + 0.3).g;
          vec4 tC = mix(sC * vec4(1.05, 0.98, 0.92, 1.0), gC, vMask);
          tC.rgb *= 0.72 + 0.55 * macro;
          tC.rgb = mix(vec3(dot(tC.rgb, vec3(0.3, 0.59, 0.11))), tC.rgb, 0.62);
          diffuseColor *= tC;`);
    };
    const terrain = this.terrain = new THREE.Mesh(geo, mat);
    terrain.receiveShadow = true;
    terrain.userData.surface = 'sand';
    this.root.add(terrain); // not in hittables: bullets use raycastGround() (259k tris would hitch every shot)
  }

  _mountains() {
    // distant ring of mesas & ridges, hazed by fog
    const segA = 1200, rings = 40;
    const pos = [], idx = [], col = [];
    const r = rng(11);
    const c0 = new THREE.Color(0x6f5e50), c1 = new THREE.Color(0x8a7f78);
    for (let j = 0; j <= rings; j++) for (let i = 0; i <= segA; i++) {
      const a = (i / segA) * Math.PI * 2;
      const rad = 480 + j * (1250 / rings);
      let n = 0, amp = 1, f = 2.2;
      for (let o = 0; o < 4; o++) { n += amp * (1 - Math.abs(vnoise(Math.cos(a) * f + 10 + o * 3.1, Math.sin(a) * f + j * 0.22 * f / 2.2) * 2 - 1)) ; amp *= 0.5; f *= 2.05; }
      n /= 1.875;
      const mesa = Math.min(1, Math.max(0, (vnoise(Math.cos(a) * 4 + 4, Math.sin(a) * 4 + j * 0.15) - 0.5) * 7));
      const rangeH = 0.45 + vnoise(Math.cos(a) * 1.5 + 2, Math.sin(a) * 1.5) * 0.9;
      let h = (Math.pow(n, 1.6) * 260 * rangeH + mesa * 90) * Math.pow(Math.sin((j / rings) * Math.PI), 0.7) * (j < rings ? 1 : 0) * (j < 10 ? 0.65 + j * 0.035 : 1);
      h = h - 25;
      pos.push(Math.sin(a) * rad, h, Math.cos(a) * rad - 22);
      const c = c0.clone().lerp(c1, j / rings + (r() - 0.5) * 0.1);
      col.push(c.r, c.g, c.b);
    }
    for (let j = 0; j < rings; j++) for (let i = 0; i < segA; i++) {
      const a = j * (segA + 1) + i, b = a + segA + 1;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx); g.computeVertexNormals();
    // aerial perspective: distant terrain fades into the haze colour of the time of day
    const mm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 });
    this.haze = { value: new THREE.Color(0xd7d2c8) }; this.mountTint = { value: 1 };
    mm.onBeforeCompile = (sh) => {
      sh.uniforms.hazeColor = this.haze; sh.uniforms.mountTint = this.mountTint;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', `#include <common>
          uniform vec3 hazeColor; uniform float mountTint; varying vec3 vWP;
          float mh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
          float mn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
            return mix(mix(mh(i), mh(i+vec2(1,0)), f.x), mix(mh(i+vec2(0,1)), mh(i+vec2(1,1)), f.x), f.y); }
          float mfbm(vec2 p){ float s = 0.0, a = 0.5; for (int k = 0; k < 4; k++) { s += a * mn(p); p *= 2.07; a *= 0.5; } return s; }`)
        .replace('#include <color_fragment>', `#include <color_fragment>
          vec3 wn = normalize(cross(dFdx(vWP), dFdy(vWP)));
          float n1 = mfbm(vWP.xz / 60.0), n2 = mfbm(vWP.xz / 9.0 + 7.0);
          float strata = 0.5 + 0.5 * sin(vWP.y * 0.16 + n1 * 6.0);
          vec3 steep = vec3(0.105, 0.068, 0.045), flat_ = vec3(0.33, 0.21, 0.11);   // linear #5b4a3c / #9b7c5c
          float sl = smoothstep(0.55, 0.85, abs(wn.y));
          vec3 mc = mix(steep * (0.8 + 0.4 * strata), flat_, sl) * (0.72 + 0.56 * n1) * (0.85 + 0.3 * n2);
          diffuseColor.rgb = mix(diffuseColor.rgb, mc * 1.6, 0.75);`)
        .replace('#include <fog_fragment>', 'gl_FragColor.rgb *= mountTint; gl_FragColor.rgb = mix(gl_FragColor.rgb, hazeColor, clamp(1.0 - exp(-vFogDepth * 0.0008), 0.0, 0.65));\n#include <fog_fragment>');
    };
    const m = new THREE.Mesh(g, mm);
    this.root.add(m);
  }

  // ------------------------------------------------------------ firing line: shade roof, benches, panel spot
  _structures() {
    const M = this.mats;
    // shade roof
    const roofW = 15, roofD = 6.2;
    const roof = new THREE.Group();
    const ironM = M.iron.clone(); ironM.map = tex(ironDiff, { srgb: true }); ironM.map.repeat.set(4, 2);
    ironM.normalMap = tex(ironNor); ironM.normalMap.repeat.set(4, 2);
    ironM.side = THREE.DoubleSide; ironM.color.set(0xd9d4cc); ironM.metalness = 0.45; ironM.roughness = 0.68; ironM.envMapIntensity = 0.18; ironM.color.set(0x55514c); ironM.roughness = 0.8; ironM.normalScale.set(0.6, 0.6);
    ironM.map.anisotropy = ironM.normalMap.anisotropy = 16; ironM.map.repeat.set(1.5, 1); ironM.normalMap.repeat.set(1.5, 1); ironM.normalScale.set(0.2, 0.2);
    const sg = new THREE.PlaneGeometry(roofW, roofD, 800, 2); sg.rotateX(-Math.PI / 2); // real corrugations: 76 mm pitch, 9 mm deep
    { const pp = sg.attributes.position; for (let i = 0; i < pp.count; i++) pp.setY(i, Math.sin(pp.getX(i) / 0.076 * Math.PI * 2) * 0.009); sg.computeVertexNormals(); }
    ironM.normalScale.set(0.15, 0.15);
    const sheet = new THREE.Mesh(sg, ironM);
    sheet.position.set(0, 3.15, 2.6); sheet.rotation.x = -0.07; roof.add(sheet);
    for (const x of [-7, -2.4, 2.4, 7]) for (const z of [0.0, 5.2]) {
      const h = z < 1 ? 3.35 : 2.98;
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.12, h, 0.12), M.steelPost); p.position.set(x, h / 2, z); roof.add(p);
      this.colliders.push({ x0: x - 0.12, x1: x + 0.12, z0: z - 0.12, z1: z + 0.12 });
    }
    for (const z of [0.0, 5.2]) { const beam = new THREE.Mesh(new THREE.BoxGeometry(roofW, 0.16, 0.1), M.steelPost); beam.position.set(0, z < 1 ? 3.3 : 2.93, z); roof.add(beam); }
    // concrete pad under the shade
    const padMap = tex(gravelDiff, { srgb: true }); padMap.repeat.set(5, 2.4); const padRough = tex(gravelArm); padRough.repeat.set(5, 2.4);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(roofW + 1, 0.06, 7.2), new THREE.MeshStandardMaterial({ color: 0x9d9486, map: padMap, roughnessMap: padRough, roughness: 1 }));
    pad.position.set(0, 0.0, 2.3); pad.userData.surface = 'concrete'; roof.add(pad);
    this._add(roof, { surface: 'metal' });
    // shooting benches
    for (const x of BENCH_XS) this._bench(x);
    // side partitions between lanes (wood)
    for (const x of [-1.6, 1.6]) {
      const pm = M.planks.clone(); pm.map = tex(plankDiff, { srgb: true }); pm.map.repeat.set(0.6, 1.1); pm.normalMap = tex(plankNor); pm.normalMap.repeat.set(0.6, 1.1);
      pm.color.set(0xc4b49c);
      const part = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.0, 1.2), pm);
      part.position.set(x, 1.0, 0.25);
      this._add(part, { surface: 'wood' });
    }
  }

  _bench(x) { // shooting bench: separate bevelled top planks with gaps, 2x4 legs, cross braces, lower shelf
    const M = this.mats, g = new THREE.Group();
    const plankG = (len, w, t) => new RoundedBoxGeometry(len, t, w, 2, 0.004);
    const nP = 5, gap = 0.006, pw = (BENCH.d - gap * (nP - 1)) / nP;
    for (let i = 0; i < nP; i++) {
      const p = new THREE.Mesh(plankG(BENCH.w, pw, 0.045), M.planks);
      p.position.set((i % 2 ? 0.004 : -0.003), BENCH.h - 0.0225, -BENCH.d / 2 + pw / 2 + i * (pw + gap)); p.rotation.y = (i - 2) * 0.002; g.add(p);
    }
    for (const sz of [-1, 1]) { const ap = new THREE.Mesh(plankG(BENCH.w - 0.04, 0.045, 0.09), M.planks); ap.position.set(0, BENCH.h - 0.09, sz * (BENCH.d / 2 - 0.06)); g.add(ap); } // aprons
    const legH = BENCH.h - 0.045, legG = new RoundedBoxGeometry(0.089, legH, 0.038, 2, 0.003);
    for (const lx of [-0.68, 0.68]) for (const lz of [-0.28, 0.28]) { const l = new THREE.Mesh(legG, M.planks); l.position.set(lx, legH / 2, lz); g.add(l); }
    for (const lx of [-0.68, 0.68]) { // side braces
      const br = new THREE.Mesh(plankG(0.56, 0.038, 0.089), M.planks); br.rotation.y = Math.PI / 2; br.position.set(lx, 0.32, 0); g.add(br);
      const dg = new THREE.Mesh(plankG(0.7, 0.03, 0.07), M.planks); dg.rotation.set(0, Math.PI / 2, 0.95); dg.position.set(lx + 0.05, 0.58, 0); g.add(dg);
    }
    for (let i = 0; i < 4; i++) { const s = new THREE.Mesh(plankG(1.4, 0.13, 0.025), M.planks); s.position.set(0, 0.36, -0.22 + i * 0.145); g.add(s); } // shelf slats
    // rubber mat on the bench
    if (!this._matFab) { this._matFab = fabricNormalTexture(); this._matFab.repeat.set(8, 6); }
    const mat = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.004, 0.4), new THREE.MeshStandardMaterial({ color: 0x2c2a27, roughness: 0.95, normalMap: this._matFab, normalScale: new THREE.Vector2(0.4, 0.4) }));
    mat.position.set(0.25, BENCH.h + 0.002, 0.05); g.add(mat);
    g.position.set(x, 0, BENCH.z);
    this._add(g, { surface: 'wood', collider: { x0: x - BENCH.w / 2, x1: x + BENCH.w / 2, z0: BENCH.z - BENCH.d / 2, z1: BENCH.z + BENCH.d / 2 } });
    this.surfaces.push({ x0: x - BENCH.w / 2, x1: x + BENCH.w / 2, z0: BENCH.z - BENCH.d / 2, z1: BENCH.z + BENCH.d / 2, y: BENCH.h + 0.008 });
  }

  // ------------------------------------------------------------ signs & rules board
  _signs() {
    const M = this.mats;
    for (const d of [5, 7, 10, 15, 25, 50]) {
      const g = new THREE.Group();
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.4, 0.08), M.post); post.position.y = 0.7; g.add(post);
      const t = labelTexture(d + ' m', { w: 256, h: 128, bg: '#f1e9d6', fg: '#2a2116', border: '#b2392b', borderW: 10 });
      const board = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.32, 0.03), [M.post, M.post, M.post, M.post, new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 }), M.post]);
      board.position.y = 1.35; g.add(board);
      g.position.set(-26.5, 0, -d); g.rotation.y = 0.5;
      this._add(g, { surface: 'wood' });
      const g2 = g.clone(); g2.position.x = 26.5; g2.rotation.y = -0.5; this._add(g2, { surface: 'wood' });
      // ground marker line
      for (const lx of [-3.2, 0, 3.2]) { // chalk tick per lane
        const line = new THREE.Mesh(this._chalkGeo || (this._chalkGeo = new THREE.PlaneGeometry(1.4, 0.07)), this._chalkMat || (this._chalkMat = new THREE.MeshStandardMaterial({ color: 0xe9e2d0, roughness: 1, transparent: true, opacity: 0.22, depthWrite: false })));
        line.rotation.x = -Math.PI / 2; line.rotation.z = (lx * 13 % 1) * 0.03; line.position.set(lx, 0.012, -d); line.receiveShadow = true;
        this.root.add(line);
      }
    }
    // firing line (painted)
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(56, 0.12), new THREE.MeshStandardMaterial({ color: 0xd94a2a, roughness: 0.9, transparent: true, opacity: 0.85, depthWrite: false }));
    fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0.035, -1.05); this.root.add(fl);
    // range rules board
    const [c, g] = makeCanvas(1024, 720);
    g.fillStyle = '#efe6cf'; g.fillRect(0, 0, 1024, 720);
    g.fillStyle = '#9e2b20'; g.fillRect(0, 0, 1024, 120);
    g.fillStyle = '#fff'; g.font = 'bold 72px Arial'; g.textAlign = 'center'; g.fillText('RANGE RULES', 512, 85);
    g.fillStyle = '#231c12'; g.textAlign = 'left'; g.font = 'bold 40px Arial';
    ['1. Treat every firearm as loaded.', '2. Muzzle downrange at all times.', '3. Finger off the trigger until on target.', '4. Know your target and what is beyond.', '5. Eye & ear protection required.', '6. Cease fire on the whistle.'].forEach((l, i) => g.fillText(l, 50, 200 + i * 82));
    g.font = 'italic 28px Arial'; g.fillStyle = '#6b5a40'; g.fillText('Desert Range · open sunrise to sunset', 50, 690);
    const rt = new THREE.CanvasTexture(c); rt.colorSpace = THREE.SRGBColorSpace; rt.anisotropy = 8;
    const board = new THREE.Group();
    const face = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.12, 0.04), [M.post, M.post, M.post, M.post, new THREE.MeshStandardMaterial({ map: rt, roughness: 0.85 }), M.post]);
    face.position.y = 1.75; board.add(face);
    for (const x of [-0.7, 0.7]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.3, 0.08), M.post); p.position.set(x, 1.15, -0.04); board.add(p); }
    board.position.set(-9.2, 0, 3.4); board.rotation.y = Math.PI / 2 - 0.35;
    this._add(board, { surface: 'wood', collider: { x0: -9.6, x1: -8.8, z0: 2.6, z1: 4.2 } });
  }

  // ------------------------------------------------------------ wind flag (red range flag)
  _flag() {
    const g = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 8, 10), this.mats.steelPost); pole.position.y = 4; g.add(pole);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 8), this.mats.steelPost); ball.position.y = 8.03; g.add(ball);
    const fg = new THREE.PlaneGeometry(1.6, 1.0, 24, 12); fg.translate(0.8, 0, 0);
    const flagMat = new THREE.MeshStandardMaterial({ color: 0xc8231b, roughness: 0.85, side: THREE.DoubleSide });
    const flag = new THREE.Mesh(fg, flagMat); flag.position.y = 7.45; flag.castShadow = true; g.add(flag);
    g.position.set(-13, 0, -3);
    this._add(g, { surface: 'metal', collider: { x0: -13.1, x1: -12.9, z0: -3.1, z1: -2.9 } });
    const base = fg.attributes.position.array.slice();
    const p = fg.attributes.position;
    this.animated.push((dt, t) => {
      const ang = Math.atan2(-this.wind.y, this.wind.x);
      flag.rotation.y += (ang - flag.rotation.y) * Math.min(1, dt * 1.5);
      const s = 0.4 + this.windStrength;
      for (let i = 0; i < p.count; i++) {
        const x = base[i * 3], y = base[i * 3 + 1];
        const k = x / 1.6;
        const w = Math.sin(x * 4.2 - t * 7 * s) * 0.13 * k + Math.sin(x * 7 + y * 3 - t * 11 * s) * 0.04 * k;
        p.setXYZ(i, x * (0.96 + 0.04 * Math.cos(t * 5)), y - k * k * 0.25 * (1.1 - s), w);
      }
      p.needsUpdate = true; fg.computeVertexNormals();
    });
  }

  // ------------------------------------------------------------ cacti & rocks
  _models() {
    const M = this.mats;
    // shipping container (procedural, corrugated texture)
    const cont = new THREE.Group();
    const contMat = M.iron.clone(); contMat.color.set(0xb0704f); contMat.envMapIntensity = 0.5; contMat.normalScale.set(2, 2); contMat.map = tex(ironDiff, { srgb: true }); contMat.map.repeat.set(12, 1); contMat.normalMap = tex(ironNor); contMat.normalMap.repeat.set(12, 1);
    const body = new THREE.Mesh(new THREE.BoxGeometry(6.06, 2.59, 2.44), contMat); body.position.y = 1.295; cont.add(body);
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.4, 2.3), M.rust); door.position.set(3.04, 1.3, 0); cont.add(door);
    const barM = M.steelPost;
    for (const dz of [-0.85, -0.35, 0.35, 0.85]) { const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.45, 8), barM); bar.position.set(3.08, 1.3, dz); cont.add(bar); }
    for (const sx of [-1, 1]) for (const sy of [0.09, 2.5]) for (const sz of [-1, 1]) { const cc = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.16), M.steelPost); cc.position.set(sx * 2.94, sy, sz * 1.13); cont.add(cc); }
    cont.position.set(-20, 0, 9); cont.rotation.y = 0.25;
    this._add(cont, { surface: 'metal', collider: { x0: -23.2, x1: -16.8, z0: 6.9, z1: 11.1 } });
    // water tank on a stand
    const tank = new THREE.Group();
    const tm = M.rust.clone(); tm.color.set(0xb8b0a5);
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 2.2, 28), tm); cyl.position.y = 3.2; tank.add(cyl);
    const lid = new THREE.Mesh(new THREE.ConeGeometry(1.34, 0.4, 28), tm); lid.position.y = 4.5; tank.add(lid);
    for (const [x, z] of [[-0.9, -0.9], [0.9, -0.9], [-0.9, 0.9], [0.9, 0.9]]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.1, 0.12), M.steelPost); l.position.set(x, 1.05, z); tank.add(l); }
    const deck = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.1, 2.2), M.planks2); deck.position.y = 2.1; tank.add(deck);
    tank.position.set(18, 0, 10);
    this._add(tank, { surface: 'metal', collider: { x0: 16.9, x1: 19.1, z0: 8.9, z1: 11.1 } });
    // CC0 props (Poly Haven) — clutter around the container, tank and firing line
    const prop = (name, list, surface, collide = 0) => loadModel(name).then((src) => {
      for (const [x, z, ry, sc = 1, y = null, rx = 0] of list) {
        const o = src.clone(); o.position.set(x, y ?? groundHeight(x, z), z); o.rotation.set(rx, ry, 0); o.scale.setScalar(sc);
        this._add(o, { surface, collider: collide ? { x0: x - collide, x1: x + collide, z0: z - collide, z1: z + collide } : null });
      }
    }).catch((err) => console.error('model failed', name, err));
    prop('Barrel_01', [[-16.2, 7.6, 0.3], [-15.4, 8.3, 1.2], [-16.0, 9.0, 2.0], [12.5, 6.5, 0.7]], 'metal', 0.32);
    loadModel('ammo_box').then((s0) => {
      const h = new THREE.Box3().setFromObject(s0).min.y;
      for (const [x, ry] of [[BENCH_XS[0] - 0.45, 0.2], [BENCH_XS[2] + 0.5, -0.3], [-0.55, 0.1]]) { const a = s0.clone(); a.position.set(x, BENCH.h - h, BENCH.z - 0.05); a.rotation.y = ry; this._add(a, { surface: 'metal' }); }
    }).catch((err) => console.error('model failed ammo_box', err));
    prop('wooden_military_crate', [[-17.2, 11.6, 0.1], [-17.0, 12.2, 0.15, 1, 0.46], [6.8, 5.6, -0.4]], 'wood', 0.55);
    prop('wooden_crate_02', [[-14.6, 10.8, 1.2], [13.4, 7.9, 0.4]], 'wood', 0.4);
    prop('cardboard_box_01', [[-14.4, 11.6, 0.6], [-14.1, 11.4, 0.2, 1, 0.34], [5.2, 4.9, 0.9]], 'wood');
    prop('cardboard_box_01', BENCH_XS.map((x, i) => [x - 0.5 + i * 0.05, BENCH.z + 0.12, 0.3 + i, 0.3, BENCH.h + 0.003]), 'wood'); // 9 mm boxes on the benches
    prop('old_tyre', [[-12.2, 9.4, 0, 1, 0.085, Math.PI / 2], [-12.3, 9.5, 0.4, 1, 0.255, Math.PI / 2], [26, -12, 1, 1, 0.085, Math.PI / 2], [-26.5, -30, 2, 1, 0.085, Math.PI / 2]], 'rubber');
    prop('metal_jerrycan', [[-15.8, 10.4, 0.4], [-15.5, 10.5, 0.1], [12.0, 7.6, 2.1]], 'metal');
    prop('propane_tank', [[16.4, 8.3, 0.3], [16.8, 8.1, 1.1]], 'metal');
    prop('portable_generator', [[-8.6, 3.6, 1.2], [8.8, 3.4, -1.1]], 'metal', 0.4);
    prop('utility_box_01', [[-6.9, 5.25, Math.PI]], 'metal', 0.3);
    prop('concrete_road_barrier', [[-27.6, -2, Math.PI / 2], [-27.6, -3.6, Math.PI / 2], [27.6, -2, Math.PI / 2], [27.6, -3.6, Math.PI / 2], [-11, 7.4, 0.05], [11, 7.6, -0.08]], 'concrete', 0.75);
    loadModel('flood_lights').then((s0) => { // floor floodlight units at the firing line, aimed downrange
      for (const [x, z, ry] of [[-11.5, 4.6, Math.PI + 0.25], [11.5, 4.6, Math.PI - 0.25]]) { const o = s0.clone(); o.position.set(x, 0, z); o.rotation.y = ry; o.scale.setScalar(0.8); this._add(o, { surface: 'metal' }); }
    }).catch((err) => console.error('model failed flood_lights', err));
  }

  // ------------------------------------------------------------ CC0 scans: rocks, shrubs, trees; grass
  _nature() {
    const r = rng(1234);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sv = new THREE.Vector3(), pv = new THREE.Vector3();
    const place = (x, z, scale, sink = 0.12, tilt = 0.15) => {
      e.set((r() - 0.5) * tilt, r() * 6.283, (r() - 0.5) * tilt); q.setFromEuler(e);
      pv.set(x, groundHeight(x, z) - sink * scale, z); sv.setScalar(scale);
      return m4.compose(pv, q, sv).clone();
    };
    const outside = (minD, maxD) => { // a point outside the range floor, biased toward the near ring
      for (;;) {
        const a = r() * Math.PI * 2, d = minD + Math.pow(r(), 1.7) * (maxD - minD);
        const x = Math.sin(a) * d, z = Math.cos(a) * d - 22;
        if (Math.abs(x) < 31 && z > -64 && z < 16) continue;
        return [x, z];
      }
    };
    const onBerm = () => (r() < 0.45 ? [(r() - 0.5) * 80, -67 + (r() - 0.5) * 12] : [(r() < 0.5 ? -1 : 1) * (34 + (r() - 0.5) * 9), -70 + r() * 76]);
    const add = (name, list, surface, opts = {}) => modelVariants(name).then((vars) => {
      const buckets = vars.map(() => []);
      for (const [x, z, s, sink, tilt] of list) buckets[(r() * vars.length) | 0].push(place(x, z, s, sink, tilt));
      vars.forEach((v, i) => {
        if (!buckets[i].length) return;
        const g = instance(v, buckets[i], { surface, shadow: opts.shadow !== false });
        this.root.add(g);
        if (opts.hit !== false) g.traverse((o) => { if (o.isMesh) this.hittables.push(o); });
      });
    }).catch((err) => console.error('model failed', name, err));
    const boulders = (n, near) => Array.from({ length: n }, () => { const [x, z] = r() < 0.4 ? onBerm() : outside(near, 260); return [x, z, 0.5 + Math.pow(r(), 2) * 2.2, 0.33, 0.3]; });
    add('namaqualand_boulder_02', boulders(28, 38), 'rock');
    add('namaqualand_boulder_04', boulders(22, 45), 'rock');
    add('namaqualand_boulder_05', boulders(30, 36), 'rock');
    const scatter = (n) => Array.from({ length: n }, () => {
      if (r() < 0.5) { const side = r() < 0.5 ? -1 : 1; return [side * (12 + r() * 16), -4 - r() * 58, 0.8 + r() * 0.6, 0.05, 0.05]; }
      const [x, z] = r() < 0.3 ? onBerm() : outside(33, 140); return [x, z, 0.8 + r() * 1.2, 0.05, 0.1];
    });
    add('namaqualand_rocks_01', scatter(140), 'rock');
    add('namaqualand_stones_01', scatter(220), 'rock', { shadow: false, hit: false });
    add('namaqualand_stones_01', Array.from({ length: 600 }, () => [(r() - 0.5) * 54, 12 - r() * 70, 0.5 + r() * 0.6, 0.02, 0.05]), 'rock', { shadow: false, hit: false }); // pebbles on the range floor
    add('sand_rocks_small_01', Array.from({ length: 26 }, () => { const [x, z] = r() < 0.5 ? onBerm() : outside(34, 120); return [x, z, 0.6 + r() * 0.7, 0.08, 0.05]; }), 'rock');
    add('didelta_spinosa', Array.from({ length: 110 }, () => { const [x, z] = r() < 0.35 ? onBerm() : outside(32, 170); return [x, z, 0.6 + r() * 0.7, 0.02, 0.1]; }), 'brush');
    add('dry_branches_medium_01', Array.from({ length: 60 }, () => { const [x, z] = r() < 0.3 ? [(r() < 0.5 ? -1 : 1) * (22 + r() * 8), -r() * 55] : outside(32, 110); return [x, z, 0.8 + r() * 0.6, 0.02, 0.05]; }), 'brush');
    add('quiver_tree_01', [...Array.from({ length: 14 }, () => { const [x, z] = outside(42, 190); return [x, z, 1.1 + r() * 1.2, 0.03, 0.06]; }), [-17, 15, 1.4, 0.03, 0.04], [22, 17, 1.6, 0.03, 0.04], [-36, -20, 1.8, 0.03, 0.04]], 'wood');
    add('dead_quiver_trunk', Array.from({ length: 9 }, () => { const [x, z] = outside(40, 150); return [x, z, 0.9 + r() * 0.8, 0.02, 0.1]; }), 'wood');
    this.colliders.push({ x0: -17.4, x1: -16.6, z0: 14.6, z1: 15.4 }, { x0: 21.6, x1: 22.4, z0: 16.6, z1: 17.4 });
    this._grass(r);
  }

  // dry grass tufts: instanced blade fans, swaying in the wind (vertex shader)
  _grass(r) {
    const blades = [], cols = [];
    const base = new THREE.Color(0x3a3022), tip = new THREE.Color(0x7d6b47);
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2 + r() * 0.5, lean = 0.3 + r() * 0.45, h = 0.12 + r() * 0.22, w = 0.012 + r() * 0.008;
      const dx = Math.cos(a), dz = Math.sin(a), px = -dz * w, pz = dx * w, ox = dx * 0.03, oz = dz * 0.03;
      const tx = ox + dx * h * lean, tz = oz + dz * h * lean;
      blades.push(ox - px, 0, oz - pz, ox + px, 0, oz + pz, tx, h, tz);
      cols.push(base.r, base.g, base.b, base.r, base.g, base.b, tip.r, tip.g, tip.b);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(blades, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    g.computeVertexNormals(); // then bend 60 % toward up: no black backlit blades, no paper-white sunlit ones
    { const nn = g.attributes.normal, v = new THREE.Vector3(); for (let i = 0; i < nn.count; i++) { v.fromBufferAttribute(nn, i).multiplyScalar(0.4).add(new THREE.Vector3(0, 0.6, 0)).normalize(); nn.setXYZ(i, v.x, v.y, v.z); } }
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide });
    const wind = this.grassWind = { time: { value: 0 }, dir: { value: new THREE.Vector2(1, 0) }, amp: { value: 0.5 } };
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, { gTime: wind.time, gDir: wind.dir, gAmp: wind.amp });
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float gTime, gAmp; uniform vec2 gDir;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          vec4 ip = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          float sway = (sin(gTime * 2.3 + ip.x * 0.7 + ip.z * 0.5) * 0.6 + 0.4) * gAmp * position.y * position.y * 1.6;
          transformed.xz += gDir * sway;`);
    };
    const N = 2200, inst = new THREE.InstancedMesh(g, mat, N);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sv = new THREE.Vector3(), pv = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
    let n = 0;
    while (n < N) {
      let x, z;
      const k = r();
      if (k < 0.25) { x = (r() < 0.5 ? -1 : 1) * (29 + r() * 8); z = 14 - r() * 76; }
      else if (k < 0.32) { x = (r() - 0.5) * 34; z = 6 + r() * 12; }
      else { const a = r() * Math.PI * 2, d = 30 + Math.pow(r(), 1.5) * 110; x = Math.sin(a) * d; z = Math.cos(a) * d - 22; if (Math.abs(x) < 29 && z > -61 && z < 16) continue; }
      q.setFromAxisAngle(up, r() * 6.283); sv.setScalar(0.7 + r() * 0.9); pv.set(x, groundHeight(x, z) - 0.01, z);
      inst.setMatrixAt(n++, m4.compose(pv, q, sv));
    }
    inst.receiveShadow = true; inst.castShadow = false; inst.computeBoundingSphere();
    this.root.add(inst);
    this.animated.push((dt, t) => { wind.time.value = t; wind.dir.value.set(this.wind.x, this.wind.y); wind.amp.value = 0.15 + this.windStrength * 0.45; });
  }

  // ------------------------------------------------------------ living environment
  _dust() {
    const N = 600;
    const g = new THREE.BufferGeometry();
    const p = new Float32Array(N * 3), seed = new Float32Array(N);
    const r = rng(5);
    for (let i = 0; i < N; i++) { p[i * 3] = (r() - 0.5) * 60; p[i * 3 + 1] = r() * 6; p[i * 3 + 2] = (r() - 0.5) * 60; seed[i] = r(); }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    const [c, ctx] = makeCanvas(32, 32);
    const gr = ctx.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, 'rgba(255,240,220,1)'); gr.addColorStop(1, 'rgba(255,240,220,0)');
    ctx.fillStyle = gr; ctx.fillRect(0, 0, 32, 32);
    const t = new THREE.CanvasTexture(c);
    const mat = new THREE.PointsMaterial({ size: 0.016, map: t, transparent: true, opacity: 0.3, depthWrite: false, color: 0xf0dcc0, sizeAttenuation: true });
    const pts = new THREE.Points(g, mat); pts.frustumCulled = false; pts.layers.set(2);
    this.root.add(pts);
    this.animated.push((dt, time, pp) => {
      const s = 0.6 + this.windStrength * 2;
      for (let i = 0; i < N; i++) {
        const k = i * 3;
        p[k] += (this.wind.x * s + Math.sin(time * 0.7 + seed[i] * 40) * 0.25) * dt;
        p[k + 1] += Math.sin(time * 1.3 + seed[i] * 17) * 0.12 * dt;
        p[k + 2] += (this.wind.y * s + Math.cos(time * 0.6 + seed[i] * 23) * 0.25) * dt;
        // wrap around the player
        if (p[k] < pp.x - 30) p[k] += 60; else if (p[k] > pp.x + 30) p[k] -= 60;
        if (p[k + 2] < pp.z - 30) p[k + 2] += 60; else if (p[k + 2] > pp.z + 30) p[k + 2] -= 60;
        if (p[k + 1] < 0.05) p[k + 1] = 5.5; else if (p[k + 1] > 6) p[k + 1] = 0.1;
      }
      g.attributes.position.needsUpdate = true;
      mat.opacity = this.todIndex === 2 ? 0.18 : 0.3;
    });
  }

  _tumbleweeds() {
    const r = rng(42);
    const mat = new THREE.MeshStandardMaterial({ color: 0x6b5236, roughness: 1 });
    const geos = [];
    for (let k = 0; k < 2; k++) {
      const parts = [];
      for (let i = 0; i < 110; i++) {
        const pts = []; let v = new THREE.Vector3().randomDirection().multiplyScalar(0.25 + r() * 0.12);
        for (let j = 0; j < 5; j++) { pts.push(v.clone()); v = v.clone().add(new THREE.Vector3().randomDirection().multiplyScalar(0.12)).clampLength(0.05, 0.38); }
        parts.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 8, 0.004 + r() * 0.003, 3, false));
      }
      geos.push(mergeGeometries(parts));
    }
    this.tumbleweeds = [];
    for (let i = 0; i < 4; i++) {
      const m = new THREE.Mesh(geos[i % 2], mat);
      const hitSphere = new THREE.Mesh(new THREE.SphereGeometry(0.34, 8, 6), new THREE.MeshBasicMaterial({ visible: false }));
      m.add(hitSphere);
      m.castShadow = true;
      const tw = { mesh: m, vel: new THREE.Vector3(), y: 0, vy: 0, size: 0.8 + r() * 0.6 };
      m.scale.setScalar(tw.size);
      hitSphere.userData.surface = 'brush';
      hitSphere.userData.hit = (hit, dir) => { tw.vy += 3.5; tw.vel.addScaledVector(dir, 2.5); };
      this.hittables.push(hitSphere);
      this._spawnTumble(tw, true, r);
      this.root.add(m);
      this.tumbleweeds.push(tw);
    }
    this.animated.push((dt) => {
      for (const tw of this.tumbleweeds) {
        const target = new THREE.Vector3(this.wind.x, 0, this.wind.y).multiplyScalar(1.2 + this.windStrength * 4.5);
        tw.vel.lerp(target, Math.min(1, dt * 0.8));
        tw.vy -= 9.8 * dt;
        const m = tw.mesh, R = 0.34 * tw.size;
        m.position.addScaledVector(tw.vel, dt);
        tw.y += tw.vy * dt;
        const g = groundHeight(m.position.x, m.position.z);
        if (tw.y < g) { tw.y = g; tw.vy = Math.abs(tw.vy) * 0.45 + (Math.random() < 0.02 ? 2.5 : 0); if (tw.vy < 0.4) tw.vy = 0; }
        m.position.y = tw.y + R;
        const sp = tw.vel.length();
        if (sp > 0.01) m.rotateOnWorldAxis(new THREE.Vector3(tw.vel.z, 0, -tw.vel.x).normalize(), (sp / R) * dt);
        if (Math.abs(m.position.x) > 90 || m.position.z > 60 || m.position.z < -110) this._spawnTumble(tw, false, Math.random);
      }
    });
  }
  _spawnTumble(tw, initial, r) {
    const up = new THREE.Vector2(-this.wind.x, -this.wind.y).normalize();
    const side = new THREE.Vector2(-up.y, up.x);
    const d = initial ? (r() - 0.3) * 60 : 70;
    const s = (r() - 0.5) * 70;
    tw.mesh.position.set(up.x * d + side.x * s, 0, up.y * d + side.y * s - 22);
    tw.y = groundHeight(tw.mesh.position.x, tw.mesh.position.z) + 0.5; tw.vy = 0;
    tw.vel.set(this.wind.x, 0, this.wind.y);
  }

  _vultures() {
    const mat = new THREE.MeshStandardMaterial({ color: 0x1c1816, roughness: 0.9 });
    const body = new THREE.SphereGeometry(0.22, 10, 8); body.scale(1, 0.7, 2.6);
    const head = new THREE.SphereGeometry(0.1, 8, 6); head.translate(0, 0.05, -0.62);
    const headMat = new THREE.MeshStandardMaterial({ color: 0x8b3c33, roughness: 0.8 });
    const wingShape = new THREE.Shape(); wingShape.moveTo(0, 0.3); wingShape.lineTo(1.6, 0.25); wingShape.lineTo(1.85, -0.05); wingShape.lineTo(1.5, -0.35); wingShape.lineTo(0, -0.3);
    const wingG = new THREE.ShapeGeometry(wingShape); wingG.rotateX(-Math.PI / 2);
    this.birds = [];
    for (let i = 0; i < 4; i++) {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(body, mat)); g.add(new THREE.Mesh(head, headMat));
      const wl = new THREE.Mesh(wingG, mat); const wr = new THREE.Mesh(wingG, mat); wr.scale.x = -1;
      for (const w of [wl, wr]) { w.material = mat.clone(); w.material.side = THREE.DoubleSide; g.add(w); }
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.6, 4), mat); tail.rotation.x = -Math.PI / 2; tail.position.z = 0.7; tail.scale.y = 0.3; g.add(tail);
      g.traverse((o) => { o.castShadow = true; });
      this.root.add(g);
      this.birds.push({ g, wl, wr, r: 25 + i * 9, h: 45 + i * 9, sp: 0.09 + i * 0.02, ph: i * 1.9, cx: (i % 2 ? -10 : 15), cz: -40 - i * 10 });
    }
    this.animated.push((dt, t) => {
      for (const b of this.birds) {
        const a = t * b.sp + b.ph;
        const x = b.cx + Math.cos(a) * b.r, z = b.cz + Math.sin(a) * b.r, y = b.h + Math.sin(t * 0.3 + b.ph) * 4;
        b.g.position.set(x, y, z);
        b.g.rotation.set(0, -a, 0.35); // banked circling (tangent heading)
        const flap = Math.max(0, Math.sin(t * 0.25 + b.ph * 3)) > 0.92 ? Math.sin(t * 9) * 0.6 : 0.08 * Math.sin(t * 1.3 + b.ph);
        b.wl.rotation.z = flap; b.wr.rotation.z = -flap;
      }
    });
  }

  // ray vs height field: march + bisection. Returns a raycaster-like hit or null.
  raycastGround(o, d, far = 600) {
    let t = 0, h = o.y - groundHeight(o.x, o.z);
    if (h < 0) return null;
    let prevT = 0;
    while (t < far) {
      prevT = t; t += Math.max(0.15, h * 0.5);
      const x = o.x + d.x * t, y = o.y + d.y * t, z = o.z + d.z * t;
      h = y - groundHeight(x, z);
      if (h < 0) {
        let a = prevT, b = t;
        for (let i = 0; i < 14; i++) { const m = (a + b) / 2; if (o.y + d.y * m - groundHeight(o.x + d.x * m, o.z + d.z * m) > 0) a = m; else b = m; }
        const p = new THREE.Vector3(o.x + d.x * b, 0, o.z + d.z * b); p.y = groundHeight(p.x, p.z);
        const e = 0.15, n = new THREE.Vector3(groundHeight(p.x - e, p.z) - groundHeight(p.x + e, p.z), 2 * e, groundHeight(p.x, p.z - e) - groundHeight(p.x, p.z + e)).normalize();
        return { distance: b, point: p, object: this.terrain, face: { normal: n } };
      }
    }
    return null;
  }

  update(dt, t, playerPos) {
    // slowly varying wind
    const wa = 0.35 + Math.sin(t * 0.021) * 0.9 + Math.sin(t * 0.0073) * 0.6;
    this.wind.set(Math.cos(wa), Math.sin(wa));
    this.windStrength = THREE.MathUtils.clamp(0.45 + 0.35 * Math.sin(t * 0.11) + 0.2 * Math.sin(t * 0.37 + 1), 0.05, 1);
    this._windT = (this._windT || 0) + dt;
    if (this._windT > 0.25 && this.audio && this.audio.windGain) { this._windT = 0; this.audio.windGain.gain.setTargetAtTime(0.03 + this.windStrength * 0.06, this.audio.ctx.currentTime, 0.5); }
    // shadow camera follows the player (texel-snapped to avoid shimmering)
    const sc = this.sun.shadow.camera, ext = sc.right - sc.left, texel = ext / this.sun.shadow.mapSize.x;
    const cx = Math.round(playerPos.x / texel) * texel, cz = Math.round((playerPos.z - 22) / texel) * texel;
    this.sun.target.position.set(cx, 0, cz);
    this.sun.position.copy(this.sun.target.position).addScaledVector(this.sunDir.y > 0.05 ? this.sunDir : new THREE.Vector3(0.3, 0.8, 0.4).normalize(), 120);
    for (const f of this.animated) f(dt, t, playerPos);
    if (this.audio && this.audio.ctx && Math.random() < dt * 0.06 && this.todIndex !== 2) this.audio.bird(40 + Math.random() * 60);
  }
}
