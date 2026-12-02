// Main menu / pause / settings overlay (the 3D part is driven from main.js).
const CSS = `
#menu{position:fixed;inset:0;z-index:10;display:flex;align-items:stretch;font-family:"DIN Alternate","DIN Condensed",Bahnschrift,"Arial Narrow",sans-serif;color:#f6efe3;user-select:none}
#menu .side{width:min(420px,92vw);padding:56px 44px;background:linear-gradient(90deg,rgba(16,11,8,.78),rgba(16,11,8,.35) 80%,rgba(16,11,8,0));display:flex;flex-direction:column}
#menu h1{font-family:"DIN Condensed","DIN Alternate",Bahnschrift,"Arial Narrow",sans-serif;font-size:76px;line-height:.9;margin:0;font-weight:700;letter-spacing:1px;text-shadow:0 2px 18px rgba(0,0,0,.4)}
#menu h1 span{display:block;font-size:15px;letter-spacing:7px;font-weight:600;color:#f2b46a;margin-top:12px}
#menu .btns{margin-top:44px;display:flex;flex-direction:column;gap:10px}
#menu button{all:unset;cursor:pointer;font-size:19px;font-weight:600;letter-spacing:2px;padding:12px 18px;border-radius:8px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);transition:background .15s,transform .15s}
#menu button:hover{background:rgba(242,180,106,.22);transform:translateX(4px)}
#menu button.primary{background:#e08a3c;color:#1b1209;border-color:#e08a3c}
#menu button.primary:hover{background:#f0a055}
#menu .settings{display:none;margin-top:28px;background:rgba(0,0,0,.35);border-radius:10px;padding:16px 18px;font-size:14px}
#menu .settings.open{display:block}
#menu .row{display:flex;align-items:center;justify-content:space-between;gap:14px;margin:9px 0}
#menu .row input[type=range]{width:150px;accent-color:#e08a3c}
#menu .row select{background:#2a211a;color:#f6efe3;border:1px solid rgba(255,255,255,.2);border-radius:5px;padding:3px 6px}
#menu .row input[type=checkbox]{accent-color:#e08a3c;width:17px;height:17px}
#menu .foot{margin-top:auto;font-size:12px;opacity:.6;line-height:1.6}
#menu .loading{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:#140e0a;font-size:14px;letter-spacing:4px;transition:opacity .6s}
`;

export const DEFAULTS = { sensitivity: 1, volume: 0.8, malfunctions: false, shadows: 'high', hands: true, tod: 0 };

export function loadSettings() {
  try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem('fungun.settings') || '{}') }; } catch { return { ...DEFAULTS }; }
}
export function saveSettings(s) { try { localStorage.setItem('fungun.settings', JSON.stringify(s)); } catch { /* private mode */ } }

export class Menu {
  constructor(settings, { onPlay, onChange }) {
    this.settings = settings;
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const el = this.el = document.createElement('div'); el.id = 'menu';
    el.innerHTML = `
      <div class="side">
        <h1>FUN GUN<span>DESERT RANGE</span></h1>
        <div class="btns">
          <button class="primary" data-a="play">START SHOOTING</button>
          <button data-a="settings">SETTINGS</button>
          <button data-a="help">CONTROLS</button>
        </div>
        <div class="settings">
          <div class="row">Mouse sensitivity <input type="range" min="0.2" max="3" step="0.05" data-s="sensitivity"></div>
          <div class="row">Volume <input type="range" min="0" max="1" step="0.01" data-s="volume"></div>
          <div class="row">Malfunctions <input type="checkbox" data-s="malfunctions"></div>
          <div class="row">Show hands <input type="checkbox" data-s="hands"></div>
          <div class="row">Graphics <select data-s="shadows"><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select></div>
        </div>
        <div class="foot">Generic 9 mm striker pistol · full-sim handling<br>Click START, then use the mouse to aim. H shows all controls.</div>
      </div>
      <div class="loading">LOADING RANGE…</div>`;
    document.body.appendChild(el);
    this.$ = (s) => el.querySelector(s);
    el.querySelectorAll('[data-s]').forEach((inp) => {
      const k = inp.dataset.s;
      if (inp.type === 'checkbox') inp.checked = !!settings[k]; else inp.value = settings[k];
      inp.addEventListener('input', () => {
        settings[k] = inp.type === 'checkbox' ? inp.checked : inp.type === 'range' ? +inp.value : inp.value;
        saveSettings(settings); onChange && onChange(k, settings[k]);
      });
    });
    el.querySelectorAll('button').forEach((b) => b.addEventListener('click', (e) => {
      e.stopPropagation();
      const a = b.dataset.a;
      if (a === 'play') onPlay();
      if (a === 'settings') this.$('.settings').classList.toggle('open');
      if (a === 'help') this.onHelp && this.onHelp();
    }));
  }
  ready() { const l = this.$('.loading'); l.style.opacity = 0; setTimeout(() => l.remove(), 700); }
  show(mode = 'main') {
    this.el.style.display = 'flex';
    this.$('[data-a=play]').textContent = mode === 'pause' ? 'RESUME' : 'START SHOOTING';
    this.mode = mode;
  }
  hide() { this.el.style.display = 'none'; }
}
