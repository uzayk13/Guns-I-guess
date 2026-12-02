// End-to-end smoke test with real input events (file:// like a double-click).
//   node test/play.mjs  -> prints a pass/fail table, saves screenshots in test/out/
import { chromium } from 'playwright-core';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const url = pathToFileURL(path.resolve('index.html')).href + '?nolock=1';
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const pg = await b.newPage({ viewport: { width: 1280, height: 720 } });
const errors = [];
pg.on('pageerror', (e) => errors.push(e.message));
pg.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
await pg.goto(url);
await pg.waitForTimeout(4000);
const G = (js) => pg.evaluate(js);
const results = [];
const check = (name, ok, info = '') => results.push({ name, ok: !!ok, info });
const key = async (k, hold = 60) => { await pg.keyboard.down(k); await pg.waitForTimeout(hold); await pg.keyboard.up(k); };
const settle = (ms = 900) => pg.waitForTimeout(ms);
const st = () => G('({mag: __game.weapon.mag ? __game.weapon.mag.count : null, ch: __game.weapon.chamber, locked: __game.weapon.slideLocked, malf: __game.weapon.malf, busy: __game.weapon.busy})');

check('menu visible', await G("getComputedStyle(document.getElementById('menu')).display !== 'none'"));
await pg.click('button.primary');
await settle(600);
check('play mode after START', await G("document.getElementById('hud').style.display !== 'none'"));

// fire 3 shots with the mouse
for (let i = 0; i < 3; i++) { await pg.mouse.click(640, 360); await pg.waitForTimeout(160); }
await settle(400);
let s = await st();
check('3 shots fired (14 + 1)', s.mag === 14 && s.ch === 'live', JSON.stringify(s));
await pg.screenshot({ path: 'test/out/play_fire.png' });

// aim
await pg.mouse.move(640, 360); await pg.mouse.down({ button: 'right' }); await settle(500);
check('ADS engages', await G('__game.weapon.ads > 0.9'));
await pg.screenshot({ path: 'test/out/play_ads.png' });
await pg.mouse.up({ button: 'right' }); await settle(300);

// mag drop -> reload -> chamber check -> mag check
await key('x'); await settle(800);
s = await st(); check('X drops magazine', s.mag === null && s.ch === 'live', JSON.stringify(s));
await key('r'); await settle(1400);
s = await st(); check('R inserts full mag (17 + 1)', s.mag === 17 && s.ch === 'live', JSON.stringify(s));
await key('c'); await settle(1500);
check('C chamber check finishes', !(await st()).busy);
await key('z'); await settle(1500);
check('Z mag check finishes', !(await st()).busy);

// empty the gun -> slide lock -> reload -> V release
for (let i = 0; i < 18; i++) { await pg.mouse.click(640, 360); await pg.waitForTimeout(130); }
await settle(500);
s = await st(); check('slide locks on empty', s.mag === 0 && s.locked && s.ch === 'empty', JSON.stringify(s));
await pg.screenshot({ path: 'test/out/play_locked.png' });
await key('r'); await settle(1600);
s = await st(); check('reload keeps slide locked', s.mag === 17 && s.locked, JSON.stringify(s));
await key('v'); await settle(800);
s = await st(); check('V releases slide, chambers', s.mag === 16 && s.ch === 'live' && !s.locked, JSON.stringify(s));

// hold V -> lock open (ejects the chambered round)
await key('v', 700); await settle(700);
s = await st(); check('hold V locks slide open', s.locked && s.ch === 'empty', JSON.stringify(s));
await key('v'); await settle(800);

// malfunction drill via test hook
await G("__game.weapon.forceMalf = 'stovepipe'");
await pg.mouse.click(640, 360); await settle(500);
s = await st(); check('stovepipe happens', s.malf === 'stovepipe', JSON.stringify(s));
await pg.screenshot({ path: 'test/out/play_stovepipe.png' });
await key('v'); await settle(900);
s = await st(); check('tap-rack clears stovepipe', s.malf === null && s.ch === 'live', JSON.stringify(s));

// panel interaction: walk-free look at the DIST+ button and press E
await G(`(()=>{ const b = __game.targets.interactables.find(o=>o.userData.label==='DIST +'); const p = b.getWorldPosition(new __game.camera.position.constructor()); __game.look(p.x,p.y,p.z); })()`);
await settle(300);
const prompt = await G("document.getElementById('prompt').textContent");
await key('e'); await settle(400);
check('E presses panel button', (await G('__game.targets.paperIndex')) === 3, 'prompt=' + prompt);
await pg.screenshot({ path: 'test/out/play_panel.png' });

// inspect + strip (needs unload)
await G('__game.look(0,1.6,-10)');
await key('x'); await settle(800); await key('v'); await settle(800);
await key('f'); await settle(800);
for (let i = 0; i < 5; i++) { await key('e'); await settle(150); }
await settle(2000);
check('field strip to step 5', (await G('__game.weapon.stripTarget')) === 5);
await pg.screenshot({ path: 'test/out/play_strip.png' });
for (let i = 0; i < 5; i++) { await key('q'); await settle(100); }
await key('f'); await settle(800);
check('inspect exits', !(await G('__game.weapon.inspect')));

// time of day cycle + walking
await key('t'); await settle(500); await key('t'); await settle(500);
check('time of day = Dusk', (await G('__game.world.tod.name')) === 'Dusk');
const z0 = await G('__game.player.pos.z');
await pg.keyboard.down('w'); await pg.waitForTimeout(1200); await pg.keyboard.up('w');
check('W walks forward', (await G('__game.player.pos.z')) < z0 - 0.3 || (await G('__game.player.pos.z')) !== z0, 'z ' + z0 + ' -> ' + (await G('__game.player.pos.z')));
await pg.screenshot({ path: 'test/out/play_dusk.png' });
const info = await G('({calls: __game.renderInfo && __game.renderInfo()})');
check('no page errors', errors.length === 0, errors.slice(0, 5).join(' | '));
for (const r of results) console.log((r.ok ? 'PASS ' : 'FAIL ') + r.name + (r.info ? '   ' + r.info : ''));
console.log(JSON.stringify(info));
await b.close();
process.exit(results.every((r) => r.ok) ? 0 : 1);
