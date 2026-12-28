const C = window.CONFIG, st = document.getElementById('stage');
const $ = s => document.querySelector(s);

/* ---------- neutral ornament shown if an image file is missing ---------- */
const ornament = `data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="#d9b36c" stroke-width="1.4"><path d="M50 8l7 33 33 9-33 9-7 33-7-33-33-9 33-9z"/><circle cx="50" cy="50" r="30" opacity=".5"/><circle cx="50" cy="50" r="38" opacity=".25"/></svg>')}`;
let pi = 0;
const pet = () => {
  const list = C.doraemon || [];
  const src = list.length ? list[pi++ % list.length] : ornament;
  return `<div class="portrait rv" onclick="this.classList.remove('jump');void this.offsetWidth;this.classList.add('jump');burst(innerWidth/2,innerHeight/2,40,'heart')"><div class="frame"><div class="inner"><img src="${src}" alt="" onerror="this.onerror=null;this.src='${ornament}';this.classList.add('orn')"></div></div></div>`;
};

/* ---------- SVG art ---------- */
const arrow = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const giftSvg = (i) => {
  const c = [['#7b2d45', '#a8435f'], ['#1f4a6b', '#2f6d9a'], ['#2f5d4a', '#43866a']][i % 3]; return `<svg viewBox="0 0 120 130"><defs><linearGradient id="g${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[0]}"/></linearGradient><linearGradient id="r${i}" x1="0" x2="1"><stop offset="0" stop-color="#b98a3e"/><stop offset=".5" stop-color="#f4deaa"/><stop offset="1" stop-color="#b98a3e"/></linearGradient></defs>
<rect x="14" y="56" width="92" height="66" rx="4" fill="url(#g${i})"/><rect x="53" y="56" width="14" height="66" fill="url(#r${i})"/>
<g class="lid"><rect x="8" y="38" width="104" height="24" rx="4" fill="url(#g${i})" stroke="rgba(255,255,255,.18)"/><rect x="53" y="38" width="14" height="24" fill="url(#r${i})"/>
<path d="M60 38C40 10 18 24 40 38zM60 38C80 10 102 24 80 38z" fill="url(#r${i})"/><circle cx="60" cy="38" r="6" fill="#f4deaa"/></g></svg>`;
};
const cakeSvg = `<svg viewBox="0 0 240 250"><defs>
<linearGradient id="cA" x1="0" x2="1"><stop offset="0" stop-color="#e9dcc4"/><stop offset=".5" stop-color="#fff9ec"/><stop offset="1" stop-color="#d9c8a6"/></linearGradient>
<linearGradient id="cB" x1="0" x2="1"><stop offset="0" stop-color="#a8435f"/><stop offset=".5" stop-color="#d9708a"/><stop offset="1" stop-color="#8d3250"/></linearGradient>
<radialGradient id="fg" cx=".5" cy=".7" r=".6"><stop offset="0" stop-color="#fff6c8"/><stop offset=".5" stop-color="#ffb43c"/><stop offset="1" stop-color="#ff7a18" stop-opacity="0"/></radialGradient>
<radialGradient id="hl"><stop offset="0" stop-color="#ffcf70" stop-opacity=".55"/><stop offset="1" stop-color="#ffcf70" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="120" cy="232" rx="108" ry="13" fill="#d9b36c"/><ellipse cx="120" cy="228" rx="108" ry="12" fill="#f4deaa"/>
<rect x="28" y="160" width="184" height="66" rx="10" fill="url(#cB)"/><path d="M28 168q12 22 24 0t24 0 24 0 24 0 24 0 24 0 24 0 12 0v-8H28z" fill="url(#cA)"/>
<rect x="56" y="104" width="128" height="58" rx="9" fill="url(#cA)"/><path d="M56 112q10 18 20 0t20 0 20 0 20 0 20 0 8 0v-8H56z" fill="url(#cB)"/>
<rect x="82" y="58" width="76" height="48" rx="8" fill="url(#cB)"/><path d="M82 66q9 16 19 0t19 0 19 0 19 0v-8H82z" fill="url(#cA)"/>
<g fill="#f4deaa"><circle cx="50" cy="200" r="3"/><circle cx="90" cy="206" r="3"/><circle cx="130" cy="200" r="3"/><circle cx="170" cy="206" r="3"/><circle cx="198" cy="198" r="3"/></g>
${[100, 120, 140].map(x => `<rect x="${x - 2.5}" y="26" width="5" height="34" rx="2" fill="#f7efe0"/><path d="M${x - 2.5} 34l5 5M${x - 2.5} 44l5 5" stroke="#d9b36c" stroke-width="1.5"/><g><circle class="halo" cx="${x}" cy="14" r="22" fill="url(#hl)"/><path class="fl" d="M${x} -2c6 8 7 14 0 20c-7-6-6-12 0-20z" fill="url(#fg)"/></g>`).join('')}
${[100, 120, 140].map((x, k) => `<path class="smoke" style="animation-delay:${k * .15}s" d="M${x} 24c-8-14 8-22 0-38"/>`).join('')}</svg>`;

/* ---------- slides ---------- */
const opened = new Set();
const orn = '<div class="rule rv"></div>';
const S = [
  () => `<p class="eyebrow rv">A little something</p><h2 class="rv">I have made something for you, ${C.name}</h2>${pet()}<p class="rv">Would you like to see it?</p><div class="row rv" style="min-height:64px"><button class="btn solid" onclick="go(2)">Yes</button><button class="btn" id="no" onmouseover="dodge(this)" ontouchstart="dodge(this)" onclick="go(1)">No</button></div>`,
  () => `<p class="eyebrow rv">Excuse me?</p><h2 class="rv">How dare you!</h2>${pet()}<button class="btn rv" onclick="go(0)">Try again</button>`,
  () => `<p class="eyebrow rv">Good choice</p><h2 class="rv">Are you really excited?</h2>${pet()}<div class="row rv"><button class="btn" onclick="go(3)">Yes</button><button class="btn solid" onclick="go(3)">Absolutely</button></div>`,
  () => `<p class="eyebrow rv">Three gifts</p><h2 class="rv">Each one holds something for you</h2><div class="row rv" style="gap:clamp(12px,3vw,36px)">${C.gifts.map((g, i) => `<button class="gift" onclick="gift(${i},this)" aria-label="Open gift ${i + 1}">${giftSvg(i)}</button>`).join('')}</div><p class="hint rv">Tap each gift to open it</p><button class="next" id="gn" hidden onclick="go(4)">${arrow}</button>`,
  () => `<p class="eyebrow rv">Happy</p><h1 class="huge rv">Birthday</h1>${orn}${pet()}<p class="rv">${C.name}, wishing you happiness, love, laughter and joy today, and always.</p><button class="btn solid rv" onclick="burst(innerWidth/2,innerHeight*.45,160,'confetti')">Celebrate</button><button class="next" onclick="go(5)">${arrow}</button>`,
  () => `<p class="eyebrow rv">Make a wish</p><div class="cake rv" id="cake" onclick="blow()">${cakeSvg}</div><p id="wt" class="rv">Tap the cake, or blow into your microphone</p><div class="row rv"><button class="btn sm" onclick="mic()">Blow the candles</button></div><button class="next" onclick="go(6)">${arrow}</button>`,
  () => { const pal = ['#d9a441', '#c95b78', '#2f8f9d', '#7a4fa3', '#e8dcc0', '#2f5f9e']; return `<p class="eyebrow rv">Wishes</p><h2 class="rv">Pop a balloon</h2><div class="sky rv" id="sky">${C.wishes.map((w, i) => `<button class="balloon" style="--c:${pal[i % pal.length]};left:${4 + i * (84 / Math.max(C.wishes.length - 1, 1))}%;top:${(i % 2) * 34 + 2}%;animation-delay:${i * -.8}s" onclick="pop(this,'${w}')" aria-label="Balloon"><span class="b"></span><span class="str"></span></button>`).join('')}</div><p id="bt" class="rv">Each balloon hides a wish for you</p><button class="next" onclick="go(7)">${arrow}</button>`; },
  () => `<p class="eyebrow rv">Memories</p><h2 class="rv">Moments we kept</h2><div class="photos">${C.photos.map((p, i) => `<div class="card" style="--i:${i}" onclick="this.classList.toggle('flip')"><i><b><div class="ph" style="${p.src ? `background-image:url(${encodeURI(p.src)})` : ''}">${p.src ? '' : '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>'}</div></b><b>${p.caption}</b></i></div>`).join('')}</div><p class="hint rv">Tap a photo to turn it over</p><button class="next" onclick="go(8)">${arrow}</button>`,
  () => `<div class="letter rv"><h2>${C.letterTitle}</h2><p class="dear">Dear ${C.name},</p><p id="lt" class="typing"></p></div><button class="next" onclick="go(9)">${arrow}</button>`,
  () => `<p class="eyebrow rv">Always</p><div class="final-photo rv"><img src="${encodeURI(C.finalPhoto)}" alt="${C.name}"></div><h1 class="final-greeting rv">Happy Birthday Thalaiviiii</h1>`
];
S.forEach(() => { const d = document.createElement('div'); d.className = 's'; st.appendChild(d); });
const slides = st.querySelectorAll('.s'), dots = $('#dots'); let cur = -1, tId = 0;
S.forEach(() => dots.appendChild(document.createElement('span')));

function go(i) {
  pi = 0; opened.clear(); clearInterval(tId);
  const old = cur >= 0 ? slides[cur] : null;
  if (old) { old.classList.remove('on'); old.classList.add('out'); setTimeout(() => old.classList.remove('out'), 520); }
  const delay = old ? 380 : 0; cur = i;
  [...dots.children].forEach((d, k) => d.classList.toggle('on', k === i));
  setTimeout(() => {
    if (cur !== i) return;
    const el = slides[i]; el.innerHTML = S[i]();
    el.querySelectorAll('.rv').forEach((n, k) => n.style.setProperty('--d', k * 110 + 'ms'));
    el.classList.remove('out'); el.classList.add('on');
    if (i == 4) setTimeout(() => burst(innerWidth / 2, innerHeight * .4, 140, 'confetti'), 500);
    if (i == 9) setTimeout(() => fireworks(), 500);
    if (i == 8) setTimeout(() => type(C.letter.join('\n\n') + `\n\n— ${C.from}`), 900);
  }, delay);
}
function dodge(b) { b.style.position = 'relative'; b.style.left = (Math.random() * 180 - 90) + 'px'; b.style.top = (Math.random() * 90 - 45) + 'px'; }
function type(t) {
  const e = document.getElementById('lt'); if (!e) return; let i = 0; e.style.whiteSpace = 'pre-wrap';
  tId = setInterval(() => { if (!e.isConnected || i > t.length) { e.classList.remove('typing'); return clearInterval(tId); } e.textContent = t.slice(0, i++); e.parentNode.scrollTop = e.parentNode.scrollHeight; }, 32);
}
function modal(h) { const m = $('#modal'); m.firstChild.innerHTML = h + '<button class="btn sm" onclick="this.closest(\'.modal\').classList.remove(\'on\')">Close</button>'; m.classList.add('on'); }
function gift(i, el) {
  const g = C.gifts[i]; el.classList.add('done'); opened.add(i);
  const r = el.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 3, 50, 'sparkle');
  setTimeout(() => modal(`<div class="ic">${g.icon}</div><h2>${g.title}</h2><p>${g.text}</p>`), 450);
  if (opened.size == C.gifts.length) { const n = $('#gn'); if (n) n.hidden = false; }
}
function blow() {
  const c = $('#cake'); if (c.classList.contains('out')) return; c.classList.add('out');
  $('#wt').textContent = 'May every wish come true'; burst(innerWidth / 2, innerHeight * .45, 160, 'confetti');
}
async function mic() {
  try {
    const s = await navigator.mediaDevices.getUserMedia({ audio: true });
    const a = new AudioContext(), n = a.createAnalyser(); a.createMediaStreamSource(s).connect(n); const d = new Uint8Array(n.fftSize);
    $('#wt').textContent = 'Blow now…';
    const t = setInterval(() => { n.getByteTimeDomainData(d); const v = Math.max(...d) - 128; if (v > 60) { clearInterval(t); s.getTracks().forEach(x => x.stop()); blow(); } }, 80);
  } catch (e) { $('#wt').textContent = 'Microphone unavailable, just tap the cake'; }
}
function pop(el, w) {
  const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
  el.classList.add('pop'); burst(x, y, 36, 'sparkle', getComputedStyle(el).getPropertyValue('--c'));
  const sky = $('#sky'), sr = sky.getBoundingClientRect(), t = document.createElement('div');
  t.className = 'wishtag'; t.textContent = w; t.style.left = (x - sr.left) + 'px'; t.style.top = (y - sr.top) + 'px'; sky.appendChild(t); setTimeout(() => t.remove(), 2400);
  $('#bt').textContent = w;
}

/* ---------- canvas: ambient bokeh ---------- */
const amb = $('#amb'), ac = amb.getContext('2d'); let dust = [];
function sizeAll() { for (const c of [amb, fxc]) { c.width = innerWidth * devicePixelRatio; c.height = innerHeight * devicePixelRatio; } }
const fxc = $('#fx'), fc = fxc.getContext('2d'); sizeAll(); addEventListener('resize', sizeAll);
for (let i = 0; i < 46; i++) dust.push({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 38, s: .015 + Math.random() * .05, p: Math.random() * 6, a: .03 + Math.random() * .12, g: Math.random() > .3 });
(function ambLoop(t) {
  const W = amb.width, H = amb.height; ac.clearRect(0, 0, W, H);
  for (const d of dust) {
    d.y -= d.s / 600; if (d.y < -.1) { d.y = 1.1; d.x = Math.random(); }
    const x = (d.x + Math.sin(t / 4000 + d.p) * .02) * W, y = d.y * H, r = d.r * devicePixelRatio, big = d.r > 10;
    const g = ac.createRadialGradient(x, y, 0, x, y, r); const col = d.g ? '244,222,170' : '214,138,156';
    g.addColorStop(0, `rgba(${col},${big ? d.a : d.a * 4})`); g.addColorStop(1, `rgba(${col},0)`);
    ac.fillStyle = g; ac.beginPath(); ac.arc(x, y, r, 0, 7); ac.fill();
  }
  requestAnimationFrame(ambLoop);
})(0);

/* ---------- canvas: confetti, sparkles, fireworks ---------- */
let P = [], running = false;
const GOLD = ['#f4deaa', '#d9b36c', '#fff7de', '#d68a9c', '#8fd0d8', '#e8dcc0'];
function burst(cx, cy, n = 60, kind = 'confetti', color) {
  const k = devicePixelRatio;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, v = (kind == 'confetti' ? 4 + Math.random() * 11 : 1.5 + Math.random() * 5) * k;
    P.push({
      x: cx * k, y: cy * k, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (kind == 'confetti' ? 6 * k : 0), g: (kind == 'sparkle' ? .08 : .22) * k, life: 1, d: .006 + Math.random() * .01,
      w: (4 + Math.random() * 7) * k, h: (6 + Math.random() * 10) * k, rot: Math.random() * 6, vr: (Math.random() - .5) * .3, kind, c: color && kind == 'sparkle' && Math.random() > .4 ? color : GOLD[i % GOLD.length]
    });
  }
  if (!running) { running = true; requestAnimationFrame(fxLoop); }
}
function fireworks() { for (let i = 0; i < 6; i++) setTimeout(() => burst(innerWidth * (.15 + Math.random() * .7), innerHeight * (.15 + Math.random() * .35), 70, 'sparkle'), i * 420); setTimeout(() => burst(innerWidth / 2, innerHeight / 2, 120, 'confetti'), 300); }
function fxLoop() {
  fc.clearRect(0, 0, fxc.width, fxc.height);
  P = P.filter(p => p.life > 0 && p.y < fxc.height + 60);
  for (const p of P) {
    p.vx *= .985; p.vy += p.g; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= p.d;
    fc.globalAlpha = Math.max(p.life, 0); fc.fillStyle = p.c; fc.save(); fc.translate(p.x, p.y); fc.rotate(p.rot);
    if (p.kind == 'confetti') fc.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.rot * 2)));
    else if (p.kind == 'heart') { const s = p.w / 2; fc.beginPath(); fc.moveTo(0, s * .4); fc.bezierCurveTo(-s, -s * .6, -s * 1.6, s * .6, 0, s * 1.6); fc.bezierCurveTo(s * 1.6, s * .6, s, -s * .6, 0, s * .4); fc.fill(); }
    else { fc.shadowColor = p.c; fc.shadowBlur = 10; fc.beginPath(); fc.arc(0, 0, p.w / 3, 0, 7); fc.fill(); }
    fc.restore();
  }
  fc.globalAlpha = 1;
  if (P.length) requestAnimationFrame(fxLoop); else running = false;
}

/* ---------- cursor glow, music, keys ---------- */
const gl = $('#glow');
document.addEventListener('pointermove', e => { gl.style.setProperty('--gx', e.clientX + 'px'); gl.style.setProperty('--gy', e.clientY + 'px'); if (Math.random() < .12 && e.pointerType == 'mouse') burst(e.clientX, e.clientY, 1, 'sparkle'); });
const audio = new Audio(C.music); audio.loop = true;
$('#mute').onclick = e => { const b = e.currentTarget; if (audio.paused) { audio.play().then(() => b.classList.add('playing')).catch(() => { }); } else { audio.pause(); b.classList.remove('playing'); } };
document.addEventListener('keydown', e => { if (e.key == 'ArrowRight' || e.key == 'Enter') { const n = document.querySelector('.s.on .next:not([hidden])'); if (n) n.click(); } if (e.key == 'Escape') $('#modal').classList.remove('on'); });
go(0);
