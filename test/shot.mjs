// Headless screenshot tool.
//   node test/shot.mjs <url-or-relative-page> <out.png> [waitMs] [--gpu] [--eval "js"] [--size 1280x720]
// Relative pages are opened via file:// (that's how the owner double-clicks index.html).
// Uses the system Google Chrome. Software GL (SwiftShader) by default, --gpu for Metal/ANGLE.
import { chromium } from 'playwright-core';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const flag = (n) => { const i = args.indexOf(n); if (i < 0) return null; const v = args[i + 1]; args.splice(i, 2); return v; };
const gpu = args.includes('--gpu'); if (gpu) args.splice(args.indexOf('--gpu'), 1);
const evals = []; let e; while ((e = flag('--eval')) !== null) evals.push(e);
const size = (flag('--size') || '1280x720').split('x').map(Number);
const [page, out, wait = '3000'] = args;
const url = /^[a-z]+:/.test(page) ? page : pathToFileURL(path.resolve(page.split('?')[0])).href + (page.includes('?') ? '?' + page.split('?')[1] : '');

const chromeArgs = ['--allow-file-access-from-files', '--autoplay-policy=no-user-gesture-required'];
if (!gpu) chromeArgs.push('--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist');
else chromeArgs.push('--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist');
const b = await chromium.launch({ channel: 'chrome', headless: true, args: chromeArgs });
const pg = await b.newPage({ viewport: { width: size[0], height: size[1] } });
const logs = [];
pg.on('console', (m) => logs.push(m.type() + ': ' + m.text()));
pg.on('pageerror', (err) => logs.push('PAGEERROR: ' + err.message + '\n' + (err.stack || '').split('\n').slice(0, 4).join('\n')));
await pg.goto(url);
await pg.waitForTimeout(+wait);
for (const js of evals) {
  if (js.startsWith('wait:')) { await pg.waitForTimeout(+js.slice(5)); continue; }
  if (js.startsWith('shot:')) { await pg.screenshot({ path: js.slice(5) }); continue; }
  try { const r = await pg.evaluate(js); if (r !== undefined) logs.push('eval: ' + JSON.stringify(r)); } catch (err) { logs.push('EVALERR: ' + err.message); }
}
await pg.waitForTimeout(300);
await pg.screenshot({ path: out });
for (const l of logs.slice(0, 60)) console.log(l);
await b.close();
