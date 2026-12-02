// Post-processing: world pass -> GTAO -> viewmodel pass (own depth, never clips) -> bloom -> SMAA -> output (ACES + sRGB)
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';

export class Post {
  constructor(renderer, scene, camera, vmScene, vmCamera, { ao = true, bloom = true, smaa = true } = {}) {
    this.renderer = renderer;
    const size = renderer.getSize(new THREE.Vector2());
    const pr = renderer.getPixelRatio();
    const composer = this.composer = new EffectComposer(renderer);
    composer.setPixelRatio(pr);
    composer.setSize(size.x, size.y);
    this.worldPass = new RenderPass(scene, camera);
    composer.addPass(this.worldPass);
    this.ao = new GTAOPass(scene, camera, size.x * pr, size.y * pr);
    this.ao.output = GTAOPass.OUTPUT.Default;
    this.ao.blendIntensity = 0.85;
    this.ao.updateGtaoMaterial({ radius: 0.6, distanceExponent: 1.5, thickness: 1.2, scale: 1.0, samples: 12 });
    this.ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 12 });
    this.ao.enabled = ao;
    // particles (layer 2) must not write into the AO depth/normal buffers
    camera.layers.enable(2);
    const aoRender = this.ao.render.bind(this.ao);
    this.ao.render = (...a) => { camera.layers.disable(2); aoRender(...a); camera.layers.enable(2); };
    composer.addPass(this.ao);
    // depth of field on the world only (the gun is drawn afterwards in its own pass): used in menu + inspect
    this.dof = new BokehPass(scene, camera, { focus: 1.2, aperture: 0.004, maxblur: 0.006 });
    this.dof.enabled = false; this.dofAmt = 0;
    const dofRender = this.dof.render.bind(this.dof);
    this.dof.render = (...a) => { camera.layers.disable(2); dofRender(...a); camera.layers.enable(2); };
    composer.addPass(this.dof);
    this.vmPass = new RenderPass(vmScene, vmCamera);
    this.vmPass.clear = false; this.vmPass.clearDepth = true;
    composer.addPass(this.vmPass);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(size.x, size.y), 0.3, 0.45, 6.0);
    this.bloom.enabled = bloom;
    composer.addPass(this.bloom);
    this.smaa = new SMAAPass(size.x * pr, size.y * pr);
    this.smaa.enabled = smaa;
    composer.addPass(this.smaa);
    composer.addPass(new OutputPass());
    // display-space grade: contrast, saturation, cool shadows / warm highlights, vignette, fine grain
    this.grade = new ShaderPass({
      uniforms: { tDiffuse: { value: null }, time: { value: 0 }, contrast: { value: 1.1 }, saturation: { value: 0.94 }, vignette: { value: 0.22 }, grain: { value: 0.022 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: `uniform sampler2D tDiffuse; uniform float time, contrast, saturation, vignette, grain; varying vec2 vUv;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
        void main(){
          vec3 c = texture2D(tDiffuse, vUv).rgb;
          float l = dot(c, vec3(0.2126,0.7152,0.0722));
          c = mix(vec3(l), c, saturation);
          c = (c - 0.5) * contrast + 0.5;
          c += mix(vec3(-0.012,-0.004,0.012), vec3(0.018,0.008,-0.012), smoothstep(0.2,0.8,l));
          vec2 d = vUv - 0.5; c *= 1.0 - vignette * smoothstep(0.25, 0.85, dot(d,d) * 2.2);
          c += (h(vUv * 1000.0 + time) - 0.5) * grain;
          gl_FragColor = vec4(clamp(c,0.0,1.0), 1.0);
        }` });
    composer.addPass(this.grade);
  }
  setQuality({ ao, bloom, smaa }) {
    if (ao !== undefined) this.ao.enabled = ao;
    if (bloom !== undefined) this.bloom.enabled = bloom;
    if (smaa !== undefined) this.smaa.enabled = smaa;
  }
  setSize(w, h) { this.composer.setPixelRatio(this.renderer.getPixelRatio()); this.composer.setSize(w, h); }
  setDof(amount, focus = 1.2) { // 0..1 blend
    this.dofAmt = amount; this.dof.enabled = amount > 0.15;
    const u = this.dof.uniforms; u.focus.value = focus; u.maxblur.value = 0.011 * amount; u.aperture.value = 0.006;
  }
  render(dt) { this.grade.uniforms.time.value = (this.grade.uniforms.time.value + dt) % 100; this.composer.render(dt); }
}
