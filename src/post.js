// Post-processing: world pass -> GTAO -> viewmodel pass (own depth, never clips) -> bloom -> SMAA -> output (ACES + sRGB)
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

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
  }
  setQuality({ ao, bloom, smaa }) {
    if (ao !== undefined) this.ao.enabled = ao;
    if (bloom !== undefined) this.bloom.enabled = bloom;
    if (smaa !== undefined) this.smaa.enabled = smaa;
  }
  setSize(w, h) { this.composer.setPixelRatio(this.renderer.getPixelRatio()); this.composer.setSize(w, h); }
  render(dt) { this.composer.render(dt); }
}
