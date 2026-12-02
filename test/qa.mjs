// QA pass: renders a fixed set of views (file://, like a double-click), checks them automatically and writes
//   test/out/qa/report.md   (pass/fail list, fps, errors)
//   test/out/qa/sheet.png   (contact sheet of every view for visual review)
// Usage: node test/qa.mjs        (run after `npm run build`; `npm run qa` does both + the input test)
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const OUT = 'test/out/qa';
fs.mkdirSync(OUT, { recursive: true });
const base = pathToFileURL(path.resolve('index.html')).href;
const U = 'for(let i=0;i<30;i++) w.update(0.05,{lookDelta:{x:0,y:0},speed:0});';
// name, query, setup js (runs after load), wait ms
const VIEWS = [
  ['menu', '', '', 6000],
  ['noon_hip', 'autostart=1&nolock=1&tod=0', '', 5000],
  ['noon_ads', 'autostart=1&nolock=1&tod=0', '__game.weapon.setAim(true)', 5000],
  ['golden_hip', 'autostart=1&nolock=1&tod=1', '', 5000],
  ['dusk_hip', 'autostart=1&nolock=1&tod=2', '', 5000],
  ['gun_closeup', 'autostart=1&nolock=1&tod=1', "(()=>{const w=__game.weapon; w.toggleInspect(); w.inspectZoom=0.24; w.inspectRot.set(0.15,1.35,0,'YXZ');})()", 5500],
  ['field_strip', 'autostart=1&nolock=1&tod=0', `(()=>{const w=__game.weapon; w.dropMag(); ${U} w.rack(); ${U} w.toggleInspect(); for(let i=0;i<5;i++) w.stripStep(1);})()`, 7000],
  ['stovepipe', 'autostart=1&nolock=1&tod=0', "(()=>{const w=__game.weapon; w.forceMalf='stovepipe'; w.fire();})()", 5000],
  ['targets_tele', 'autostart=1&nolock=1&tod=0&nogun=1', "__game.targets.raiseAllPopups(true); __game.look(2,1.0,-14); __game.camera.fov=30; __game.camera.updateProjectionMatrix()", 5500],
  ['panel', 'autostart=1&nolock=1&tod=0', "(()=>{const b=__game.targets.interactables[0]; const p=b.getWorldPosition(new __game.camera.position.constructor()); __game.look(p.x,p.y,p.z);})()", 5000],
  ['overview', 'autostart=1&nolock=1&tod=1&nogun=1', "__game.player.pos.set(-25,0,12); __game.player.y=6; __game.look(0,0,-30)", 5500],
  ['look_back', 'autostart=1&nolock=1&tod=0&nogun=1', '__game.look(0,1.6,10)', 5000],
];

const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--allow-file-access-from-files', '--autoplay-policy=no-user-gesture-required'] });
const rows = [], shots = [];
for (const [name, query, setup, wait] of VIEWS) {
  const pg = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = [];
  pg.on('pageerror', (e) => errs.push(e.message));
  pg.on('console', (m) => { if (m.type() === 'error' || (m.type() === 'warning' && !/GPU stall|deprecated/i.test(m.text()))) errs.push(m.type() + ': ' + m.text()); });
  await pg.goto(base + (query ? '?' + query : ''));
  await pg.waitForTimeout(wait * 0.6);
  if (setup) { try { await pg.evaluate(setup); } catch (e) { errs.push('setup: ' + e.message); } }
  await pg.waitForTimeout(wait * 0.4);
  const measure = () => pg.evaluate(() => new Promise((r) => { let n = 0; const f = () => { n++; requestAnimationFrame(f); }; f(); setTimeout(() => r(n / 1.5), 1500); }));
  let fps = await measure();
  if (fps < 50) fps = Math.max(fps, await measure()); // ignore one-off hitches (shader compiles)
  const file = path.join(OUT, name + '.png');
  await pg.screenshot({ path: file });
  // image statistics in the page (no extra deps)
  const stats = await pg.evaluate(async (dataUrl) => {
    const img = new Image(); img.src = dataUrl; await img.decode();
    const c = document.createElement('canvas'); c.width = 160; c.height = 90; const g = c.getContext('2d'); g.drawImage(img, 0, 0, 160, 90);
    const d = g.getImageData(0, 0, 160, 90).data; let sum = 0, sum2 = 0, hi = 0, lo = 0; const n = d.length / 4;
    for (let i = 0; i < d.length; i += 4) { const l = 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]; sum += l; sum2 += l * l; if (l > 250) hi++; if (l < 6) lo++; }
    const mean = sum / n; return { mean: Math.round(mean), std: Math.round(Math.sqrt(sum2 / n - mean * mean)), clipHi: +(hi / n * 100).toFixed(1), clipLo: +(lo / n * 100).toFixed(1) };
  }, 'data:image/png;base64,' + fs.readFileSync(file).toString('base64'));
  const issues = [];
  if (errs.length) issues.push(errs.length + ' console errors/warnings');
  if (stats.std < 12) issues.push('flat/blank frame');
  if (stats.clipHi > 12) issues.push('over-exposed (' + stats.clipHi + '% clipped white)');
  if (stats.clipLo > 25) issues.push('crushed blacks (' + stats.clipLo + '%)');
  if (stats.mean < 35) issues.push('too dark (mean ' + stats.mean + ')');
  if (fps < 50) issues.push('low fps ' + fps.toFixed(0));
  rows.push({ name, fps: fps.toFixed(0), ...stats, issues, errs: errs.slice(0, 4) });
  shots.push(file);
  await pg.close();
}
// contact sheet
const pg = await b.newPage({ viewport: { width: 1920, height: 1100 } });
const cells = shots.map((f, i) => `<figure><img src="data:image/png;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${VIEWS[i][0]}${rows[i].issues.length ? ' ⚠ ' + rows[i].issues.join('; ') : ''}</figcaption></figure>`).join('');
await pg.setContent(`<style>body{margin:0;background:#111;color:#eee;font:13px sans-serif;display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:4px}figure{margin:0}img{width:100%;display:block}figcaption{padding:2px 4px}</style>${cells}`);
await pg.waitForTimeout(500);
await pg.screenshot({ path: path.join(OUT, 'sheet.png'), fullPage: true });
await b.close();
const fails = rows.filter((r) => r.issues.length);
const md = ['# QA report', '', `${rows.length} views · ${fails.length} with issues`, '', '| view | fps | mean | std | clip hi % | clip lo % | issues |', '|---|---|---|---|---|---|---|',
  ...rows.map((r) => `| ${r.name} | ${r.fps} | ${r.mean} | ${r.std} | ${r.clipHi} | ${r.clipLo} | ${r.issues.join('; ') || 'ok'} |`), '',
  ...rows.filter((r) => r.errs.length).map((r) => `- **${r.name}** errors: ${r.errs.join(' / ')}`)].join('\n');
fs.writeFileSync(path.join(OUT, 'report.md'), md);
console.log(md);
process.exit(fails.length ? 1 : 0);
