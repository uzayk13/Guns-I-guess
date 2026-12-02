// DOM HUD overlay.
const CSS = `
#hud{position:fixed;inset:0;pointer-events:none;font-family:"DIN Alternate","DIN Condensed",Bahnschrift,"Arial Narrow",sans-serif;color:#f4efe6;user-select:none;z-index:5}
#hud .shadow{text-shadow:0 1px 3px rgba(0,0,0,.7)}
#xh{position:absolute;left:50%;top:50%;width:0;height:0;transition:opacity .12s}
#xh i{position:absolute;background:rgba(255,255,255,.85);box-shadow:0 0 2px rgba(0,0,0,.8)}
#xh .d{width:2px;height:2px;left:-1px;top:-1px;border-radius:1px}
#xh .l{width:7px;height:1.5px;top:-.75px}#xh .v{width:1.5px;height:7px;left:-.75px}
#hm{position:absolute;left:50%;top:50%;width:22px;height:22px;margin:-11px 0 0 -11px;opacity:0;transition:opacity .15s}
#hm:before,#hm:after{content:"";position:absolute;left:10px;top:-2px;width:2px;height:26px;background:#fff;transform:rotate(45deg);box-shadow:0 0 3px #000}
#hm:after{transform:rotate(-45deg)}#hm.steel:before,#hm.steel:after{background:#ffd27a}
#ammo{position:absolute;right:20px;bottom:16px;text-align:right;padding:10px 14px 10px 40px;background:linear-gradient(90deg,rgba(10,9,8,0),rgba(10,9,8,.55) 35%);border-radius:0 8px 8px 0}
#ammo .n{font-size:46px;font-weight:700;letter-spacing:1px;font-variant-numeric:tabular-nums}
#ammo .n small{font-size:26px;opacity:.75;font-weight:600}
#ammo .cap{font-size:11px;letter-spacing:3px;opacity:.6;margin-top:-4px}
#ammo .pips{display:flex;gap:2px;justify-content:flex-end;margin-top:6px}
#ammo .pips b{width:5px;height:12px;background:#d8b25c;border-radius:1px 1px 0 0;opacity:.9}
#ammo .pips b.e{background:rgba(255,255,255,.18)}
#status{position:absolute;right:34px;bottom:118px;font-size:13px;letter-spacing:1px;text-align:right;opacity:0;transition:opacity .3s}
#status.malf{color:#ff7a5c;font-weight:700}
#malf{position:absolute;right:20px;bottom:142px;font-size:14px;letter-spacing:1px;text-align:right;color:#ff7a5c;font-weight:700;max-width:420px}
#toasts{position:absolute;top:22px;left:50%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:6px}
#toasts div{background:rgba(18,16,14,.62);padding:7px 14px;border-radius:6px;font-size:14px;backdrop-filter:blur(4px);transition:opacity .4s,transform .4s}
#pops{position:absolute;left:50%;top:50%}
#pops div{position:absolute;left:28px;font-weight:700;font-size:20px;white-space:nowrap;animation:pop 1.1s ease-out forwards}
#pops div.good{color:#ffd86b}
@keyframes pop{0%{transform:translateY(0) scale(1.25);opacity:1}100%{transform:translateY(-46px) scale(1);opacity:0}}
#drill{position:absolute;top:70px;left:50%;transform:translateX(-50%);font-size:30px;font-weight:700;font-variant-numeric:tabular-nums;display:none;text-align:center}
#drill small{display:block;font-size:12px;letter-spacing:3px;opacity:.7}
#prompt{position:absolute;left:50%;top:58%;transform:translateX(-50%);background:rgba(18,16,14,.6);padding:6px 12px;border-radius:6px;font-size:14px;display:none}
#prompt b{display:inline-block;border:1px solid #f4efe6;border-radius:3px;padding:0 5px;margin-right:6px;font-size:12px}
#insp{position:absolute;left:30px;top:50%;transform:translateY(-50%);background:rgba(18,16,14,.55);padding:16px 18px;border-radius:10px;font-size:13px;line-height:1.7;display:none;min-width:250px}
#insp h3{margin:0 0 6px;font-size:13px;letter-spacing:3px;opacity:.75}
#insp .step{font-size:16px;font-weight:700;margin:6px 0 10px;color:#ffd86b}
#insp .parts span{display:block;opacity:.85}
#insp .keys{margin-top:12px;font-size:12px;opacity:.7}
#help{position:fixed;inset:0;z-index:20;pointer-events:auto;cursor:pointer;display:none;align-items:center;justify-content:center;background:rgba(8,7,6,.55)}
#help .box{background:rgba(24,21,18,.92);padding:26px 30px;border-radius:12px;max-width:640px;font-size:14px;line-height:1.75;columns:2;column-gap:36px}
#help h2{column-span:all;margin:0 0 10px;font-size:15px;letter-spacing:4px}
#help kbd{display:inline-block;min-width:22px;text-align:center;border:1px solid rgba(255,255,255,.5);border-radius:4px;padding:0 5px;margin-right:8px;font-family:inherit;font-size:12px}
#hint{position:absolute;left:24px;bottom:22px;font-size:12px;opacity:.55;letter-spacing:1px}
`;

export class HUD {
  constructor() {
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const el = this.el = document.createElement('div'); el.id = 'hud';
    el.innerHTML = `
      <div id="xh"><i class="d"></i><i class="l" style="left:-13px"></i><i class="l" style="left:6px"></i><i class="v" style="top:-13px"></i><i class="v" style="top:6px"></i></div>
      <div id="hm"></div>
      <div id="pops"></div>
      <div id="ammo" class="shadow"><div class="n">17 <small>+ 1</small></div><div class="cap">9×19 · STRIKER</div><div class="pips"></div></div>
      <div id="status" class="shadow"></div>
      <div id="malf" class="shadow"></div>
      <div id="toasts"></div>
      <div id="drill" class="shadow"></div>
      <div id="prompt"></div>
      <div id="insp"><h3>INSPECT</h3><div class="step"></div><div class="parts"></div>
        <div class="keys">Drag: rotate · Wheel: zoom<br>E / Q: field strip step · F: back</div></div>
      <div id="hint" class="shadow">H — controls</div>`;
    document.body.appendChild(el);
    const help = document.createElement('div'); help.style.cssText = 'font-family:inherit';
    help.innerHTML = `<div id="help"><div class="box"><h2>CONTROLS</h2>
        <div><kbd>LMB</kbd>Fire</div><div><kbd>RMB</kbd>Aim down sights</div><div><kbd>R</kbd>Reload</div>
        <div><kbd>X</kbd>Drop magazine</div><div><kbd>V</kbd>Rack / release slide / clear</div><div><kbd>V</kbd>hold: lock slide back</div>
        <div><kbd>C</kbd>Chamber check</div><div><kbd>Z</kbd>Magazine check</div><div><kbd>F</kbd>Inspect (E/Q strip, wheel zoom)</div>
        <div><kbd>E</kbd>Use panel buttons</div><div><kbd>WASD</kbd>Move</div><div><kbd>Shift</kbd>Sprint</div><div><kbd>Space</kbd>Jump</div>
        <div><kbd>T</kbd>Time of day</div><div><kbd>H</kbd>This help</div><div><kbd>Esc</kbd>Pause / settings</div>
        <div style="margin-top:8px;opacity:.75">Malfunctions: stovepipe & failure-to-feed → tap-rack (V). Double feed → hold V, X, V, R, V.</div>
      </div></div>`;
    this.helpEl = help.firstElementChild;
    this.helpEl.style.fontFamily = getComputedStyle(el).fontFamily; this.helpEl.style.color = '#f4efe6';
    document.body.appendChild(this.helpEl);
    this.helpEl.addEventListener('click', () => this.help(false));
    this.$ = (s) => el.querySelector(s);
    this.pips = [];
    const pipBox = this.$('#ammo .pips');
    for (let i = 0; i < 17; i++) { const b = document.createElement('b'); pipBox.appendChild(b); this.pips.push(b); }
    this._last = {};
    this.visible = true;
  }
  show(v) { this.visible = v; this.el.style.display = v ? '' : 'none'; }
  ammo(mag, chamber, magCap = 17) {
    const key = mag + '|' + chamber;
    if (this._last.ammo === key) return; this._last.ammo = key;
    this.$('#ammo .n').innerHTML = `${mag === null ? '—' : mag} <small>+ ${chamber ? 1 : 0}</small>`;
    this.pips.forEach((b, i) => b.classList.toggle('e', mag === null || i >= mag));
  }
  status(text, malf = false) {
    const s = this.$('#status');
    s.textContent = text; s.classList.toggle('malf', malf); s.style.opacity = text ? 1 : 0;
    clearTimeout(this._st); if (text && !malf) this._st = setTimeout(() => { s.style.opacity = 0; }, 2200);
  }
  malf(text) { if (this._last.malf === text) return; this._last.malf = text; this.$('#malf').textContent = text; }
  toast(text, ms = 2600) {
    const box = this.$('#toasts');
    if (box.lastChild && box.lastChild.textContent === text) return;
    const d = document.createElement('div'); d.textContent = text; box.appendChild(d);
    while (box.children.length > 3) box.firstChild.remove();
    setTimeout(() => { d.style.opacity = 0; d.style.transform = 'translateY(-6px)'; setTimeout(() => d.remove(), 450); }, ms);
  }
  hitmarker(steel) {
    const h = this.$('#hm'); h.className = steel ? 'steel' : ''; h.style.opacity = 1;
    clearTimeout(this._hm); this._hm = setTimeout(() => { h.style.opacity = 0; }, 90);
  }
  pop(label, good) {
    const d = document.createElement('div'); d.textContent = label; if (good) d.className = 'good';
    d.style.top = (-10 + Math.random() * 10) + 'px';
    this.$('#pops').appendChild(d); setTimeout(() => d.remove(), 1150);
  }
  crosshair(visible, spread = 0) {
    const x = this.$('#xh'); x.style.opacity = visible ? 1 : 0;
    const s = Math.round(spread * 10) / 10;
    if (this._last.spread === s) return; this._last.spread = s;
    const ls = x.querySelectorAll('.l'), vs = x.querySelectorAll('.v');
    ls[0].style.left = (-13 - s) + 'px'; ls[1].style.left = (6 + s) + 'px'; vs[0].style.top = (-13 - s) + 'px'; vs[1].style.top = (6 + s) + 'px';
  }
  drill(d) {
    const el = this.$('#drill');
    if (!d) { el.style.display = 'none'; return; }
    el.style.display = 'block';
    const html = `${d.time.toFixed(2)}<small>${d.done ? d.summary : d.text}</small>`;
    if (this._last.drill === html) return; this._last.drill = html;
    el.innerHTML = html;
    clearTimeout(this._dr); if (d.done) this._dr = setTimeout(() => { el.style.display = 'none'; }, 6000);
  }
  prompt(label) {
    const p = this.$('#prompt');
    if (this._last.prompt === label) return; this._last.prompt = label;
    p.style.display = label ? 'block' : 'none'; if (label) p.innerHTML = `<b>E</b>${label}`;
  }
  inspect(on, stepName = '', parts = []) {
    this.$('#insp').style.display = on ? 'block' : 'none';
    if (on) { this.$('#insp .step').textContent = stepName; this.$('#insp .parts').innerHTML = parts.map((p) => `<span>· ${p}</span>`).join(''); }
  }
  help(on) { this.helpEl.style.display = on ? 'flex' : 'none'; this.helpOn = on; }
}
