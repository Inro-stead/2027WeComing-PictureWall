(() => {
'use strict';

const CONFIG = {
  storageKey: 'paperwall.v3',
  musicDir: './music/',
  musicTracks: ['bgm.mp3', 'bgm.m4a', 'bgm.ogg', 'bgm.wav'],
  countdownTarget: '2027-01-01T00:00:00+08:00',
  maxMessages: 100,
  photoMax: 1500,
  photoQuality: 0.92,
  cropSide: 900,
  sharePhotoSide: 360,
  sharePhotoQuality: 0.5,
  maxShareLength: 60000,
};

const PALETTE = ['#BADCEA', '#9CC3DF', '#E5E5E1', '#8289A2', '#6B8E7A'];
const DEFAULT_COLOR = PALETTE[0];
const DEFAULT_CAP = 'InCave CAMERA';
const SLOT_COUNT = 17;

/* 三种照片排列：爱心（17 格复刻参考图）、散落（不规则重叠）、网格 */
const LAYOUTS = {
  heart: {
    name: '爱心',
    desc: '17 格心形拼图',
    stage: 0.80,
    slots: [
      { x: 17.77, y: 0.00,  w: 16.20, h: 23.35, r: 0, z: 17 },
      { x: 34.42, y: 7.74,  w: 11.59, h: 15.61, r: 0, z: 16 },
      { x: 53.99, y: 7.74,  w: 11.59, h: 15.61, r: 0, z: 15 },
      { x: 66.03, y: 0.00,  w: 16.20, h: 23.35, r: 0, z: 14 },
      { x: 1.57,  y: 12.10, w: 15.75, h: 27.14, r: 0, z: 13 },
      { x: 17.77, y: 23.91, w: 21.15, h: 30.52, r: 0, z: 12 },
      { x: 39.37, y: 23.91, w: 21.26, h: 30.52, r: 0, z: 11 },
      { x: 61.08, y: 23.91, w: 21.15, h: 30.52, r: 0, z: 10 },
      { x: 82.68, y: 12.10, w: 15.75, h: 27.14, r: 0, z: 9 },
      { x: 3.82,  y: 39.80, w: 13.50, h: 13.50, r: 0, z: 8 },
      { x: 82.68, y: 39.80, w: 13.50, h: 13.50, r: 0, z: 7 },
      { x: 20.92, y: 54.99, w: 18.00, h: 15.19, r: 0, z: 6 },
      { x: 39.37, y: 54.99, w: 21.26, h: 30.52, r: 0, z: 5 },
      { x: 61.08, y: 54.99, w: 18.00, h: 15.19, r: 0, z: 4 },
      { x: 28.12, y: 70.75, w: 10.80, h: 13.50, r: 0, z: 3 },
      { x: 61.08, y: 70.75, w: 10.80, h: 13.50, r: 0, z: 2 },
      { x: 43.19, y: 86.08, w: 13.61, h: 13.36, r: 0, z: 1 },
    ],
  },
  scatter: {
    name: '散落',
    desc: '大小错落、互相压边',
    stage: 0.90,
    slots: [
      { x: 3,  y: 4,  w: 20, r: -6, z: 17 },
      { x: 21, y: 1,  w: 19, r: 4,  z: 16 },
      { x: 38, y: 5,  w: 22, r: -3, z: 15 },
      { x: 58, y: 1,  w: 20, r: 5,  z: 14 },
      { x: 76, y: 4,  w: 20, r: -5, z: 13 },
      { x: 2,  y: 30, w: 18, r: 4,  z: 12 },
      { x: 18, y: 26, w: 20, r: -5, z: 11 },
      { x: 34, y: 31, w: 19, r: 3,  z: 10 },
      { x: 50, y: 27, w: 20, r: -4, z: 9 },
      { x: 66, y: 32, w: 19, r: 6,  z: 8 },
      { x: 80, y: 28, w: 17, r: -3, z: 7 },
      { x: 4,  y: 59, w: 19, r: -4, z: 6 },
      { x: 20, y: 55, w: 20, r: 5,  z: 5 },
      { x: 36, y: 60, w: 20, r: -2, z: 4 },
      { x: 53, y: 56, w: 19, r: 4,  z: 3 },
      { x: 68, y: 61, w: 18, r: -5, z: 2 },
      { x: 81, y: 57, w: 16, r: 3,  z: 1 },
    ],
  },
  grid: {
    name: '网格',
    desc: '四行错落、微微倾斜',
    stage: 0.92,
    slots: [
      { x: 8,  y: 3,  w: 16.5, r: -4, z: 17 },
      { x: 30, y: 4,  w: 16.5, r: 3,  z: 16 },
      { x: 52, y: 3,  w: 16.5, r: -2, z: 15 },
      { x: 74, y: 4,  w: 16.5, r: 4,  z: 14 },
      { x: 3,  y: 27, w: 15.5, r: 3,  z: 13 },
      { x: 22, y: 26, w: 15.5, r: -3, z: 12 },
      { x: 42, y: 28, w: 15.5, r: 2,  z: 11 },
      { x: 61, y: 26, w: 15.5, r: -4, z: 10 },
      { x: 80, y: 27, w: 15.5, r: 3,  z: 9 },
      { x: 8,  y: 51, w: 16.5, r: -3, z: 8 },
      { x: 30, y: 52, w: 16.5, r: 4,  z: 7 },
      { x: 52, y: 50, w: 16.5, r: -2, z: 6 },
      { x: 74, y: 52, w: 16.5, r: 3,  z: 5 },
      { x: 8,  y: 74, w: 16.5, r: 2,  z: 4 },
      { x: 30, y: 73, w: 16.5, r: -4, z: 3 },
      { x: 52, y: 75, w: 16.5, r: 3,  z: 2 },
      { x: 74, y: 73, w: 16.5, r: -2, z: 1 },
    ],
  },
};

function slots() {
  return (LAYOUTS[state && state.layout] || LAYOUTS.heart).slots;
}

const FRAMES = [
  ['polaroid', '拍立得'],
  ['black', '黑框'],
  ['film', '胶片'],
  ['round', '圆角'],
  ['bare', '无边框'],
];

const FONT_FAMILY = {
  brush: '"YanshiLiuyunkai","STXingkai","华文行楷","STKaiti","KaiTi","楷体",serif',
  mincho: '"HuiwenMincho","Songti SC","STSong","Noto Serif SC","SimSun",serif',
  kai: '"Kaiti","楷体","STKaiti","KaiTi",serif',
  song: '"Songti SC","STSong","SimSun",serif',
  sans: '-apple-system,"PingFang SC","Microsoft YaHei",sans-serif',
};

const DEFAULT_MARQUEE = ['不开心的事\n在年终了结', '友情\n出镜', '属于我们的\n2026', '有你们\n胜所有'];

const els = {};
const cardEls = [];
let state = null;
let pendingSlot = null;
let currentPanel = '';
let toastTimer = 0;
let saveTimer = 0;
let userPausedMusic = false;
let musicTried = false;

const audio = new Audio();
audio.loop = true;
audio.preload = 'auto';
audio.volume = 0.6;
const music = { src: '', label: '', ready: false, custom: false, playing: false };

/* ------------------------------- state ------------------------------- */

function defaultState() {
  return {
    v: 3,
    title: '2027\n一起跨年吧',
    sub: '值此跨年之际',
    font: 'brush',
    frame: 'bare',
    layout: 'heart',
    countdown: false,
    fx: 'none',
    bg: '',
    bgColor: DEFAULT_COLOR,
    photos: Array.from({ length: SLOT_COUNT }, () => null),
    marquee: DEFAULT_MARQUEE.slice(),
    mqSpeed: 1,
    messages: [],
  };
}

function normalize(raw) {
  const d = defaultState();
  if (!raw || typeof raw !== 'object') return d;
  const s = Object.assign(d, raw);
  s.photos = Array.from({ length: SLOT_COUNT }, (_, i) => {
    const p = s.photos && s.photos[i];
    if (!p) return null;
    if (p.cap === 'MI CAMERA') p.cap = DEFAULT_CAP;
    return p;
  });
  if (!Array.isArray(s.marquee) || !s.marquee.length) s.marquee = d.marquee;
  if (!Array.isArray(s.messages)) s.messages = [];
  if (!FRAMES.some(f => f[0] === s.frame)) s.frame = d.frame;
  if (!LAYOUTS[s.layout]) s.layout = d.layout;
  if (!FONT_FAMILY[s.font]) s.font = 'brush';
  if (!/^#[0-9a-f]{6}$/i.test(s.bgColor || '')) s.bgColor = DEFAULT_COLOR;
  if (!s.bg) s.bg = '';
  return s;
}

function load() {
  let raw = null;
  try { raw = JSON.parse(localStorage.getItem(CONFIG.storageKey) || 'null'); } catch (e) { raw = null; }
  state = normalize(raw);
}

function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      localStorage.setItem(CONFIG.storageKey, JSON.stringify(state));
    } catch (e) {
      try {
        localStorage.setItem(CONFIG.storageKey, JSON.stringify(Object.assign({}, state, { bg: '' })));
        toast('本地存储接近上限，自定义背景未能保存');
      } catch (e2) {
        toast('本地存储已满，新的照片可能无法保存');
      }
    }
  }, 260);
}

/* ------------------------------- utils ------------------------------- */

function $(sel) { return document.querySelector(sel); }

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function toast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2600);
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const im = new Image();
    im.onload = () => resolve(im);
    im.onerror = () => reject(new Error('image load failed'));
    im.src = src;
  });
}

function fileToDataUrl(file, maxSide, quality) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const im = new Image();
    im.onload = () => {
      const scale = Math.min(1, maxSide / Math.max(im.width, im.height));
      const w = Math.max(1, Math.round(im.width * scale));
      const h = Math.max(1, Math.round(im.height * scale));
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(im, 0, 0, w, h);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL('image/jpeg', quality));
    };
    im.onerror = () => { URL.revokeObjectURL(url); reject(new Error('decode failed')); };
    im.src = url;
  });
}

async function shrinkDataUrl(src, maxSide, quality) {
  const im = await loadImage(src);
  const scale = Math.min(1, maxSide / Math.max(im.width, im.height));
  const w = Math.max(1, Math.round(im.width * scale));
  const h = Math.max(1, Math.round(im.height * scale));
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(im, 0, 0, w, h);
  return c.toDataURL('image/jpeg', quality);
}

async function squareCrop(src, side) {
  const im = await loadImage(src);
  const min = Math.min(im.width, im.height);
  const c = document.createElement('canvas');
  c.width = side; c.height = side;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(im, (im.width - min) / 2, (im.height - min) / 2, min, min, 0, 0, side, side);
  return c.toDataURL('image/jpeg', 0.85);
}

function download(url, name) {
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
    ta.remove();
    return ok;
  }
}

/* ------------------------------- theme ------------------------------- */

function hexLum(hex) {
  const n = String(hex || '').replace('#', '');
  if (n.length < 6) return 1;
  const r = parseInt(n.slice(0, 2), 16) / 255;
  const g = parseInt(n.slice(2, 4), 16) / 255;
  const b = parseInt(n.slice(4, 6), 16) / 255;
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

async function applyTheme() {
  const photo = !!state.bg;
  document.body.classList.toggle('bg-photo', photo);
  document.documentElement.style.setProperty('--page-bg', state.bgColor || DEFAULT_COLOR);
  let dark = false;
  if (photo) {
    try {
      const im = await loadImage(state.bg);
      const c = document.createElement('canvas');
      c.width = 24; c.height = 24;
      const ctx = c.getContext('2d');
      ctx.drawImage(im, 0, 0, 24, 24);
      const d = ctx.getImageData(0, 0, 24, 24).data;
      let lum = 0;
      for (let i = 0; i < d.length; i += 4) lum += (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
      dark = lum / (d.length / 4) < 0.6;
    } catch (e) {
      dark = true;
    }
    els.bgImg.src = state.bg;
  } else {
    els.bgImg.removeAttribute('src');
    dark = hexLum(state.bgColor) < 0.6;
  }
  document.body.classList.toggle('on-dark', dark);
}

/* ------------------------------- render ------------------------------- */

function render() {
  els.title.textContent = state.title;
  els.title.style.fontFamily = FONT_FAMILY[state.font];
  els.sub.textContent = state.sub;
  document.title = (state.title || '照片墙').replace(/\s+/g, ' ') + ' · 照片墙';
  els.stage.dataset.frame = state.frame;
  els.stage.dataset.layout = state.layout;
  applyLayout();
  els.switchCd.setAttribute('aria-checked', String(!!state.countdown));
  els.countdown.hidden = !state.countdown;
  state.photos.forEach((_, i) => updateCard(i));
  renderMarquee();
  updateHint();
  updateMsgDot();
  tickCountdown();
  setFx(state.fx, true);
  applyTheme();
}

function buildCards() {
  for (let i = 0; i < SLOT_COUNT; i += 1) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'card empty';
    b.dataset.i = String(i);
    b.innerHTML = '<span class="ph"></span><span class="cap"></span>';
    b.addEventListener('click', () => openPhotoSheet(i));
    els.stage.appendChild(b);
    cardEls.push(b);
  }
  applyLayout();
}

function applyLayout() {
  slots().forEach((s, i) => {
    const b = cardEls[i];
    if (!b) return;
    b.style.left = s.x + '%';
    b.style.top = s.y + '%';
    b.style.width = s.w + '%';
    if (s.h) {
      b.style.height = s.h + '%';
      b.classList.add('sized');
    } else {
      b.style.height = '';
      b.classList.remove('sized');
    }
    b.style.setProperty('--r', s.r + 'deg');
    b.style.setProperty('--z', String(s.z));
  });
}

function updateCard(i) {
  const card = cardEls[i];
  if (!card) return;
  const p = state.photos[i];
  const ph = card.querySelector('.ph');
  const cap = card.querySelector('.cap');
  if (p && p.src) {
    card.classList.remove('empty');
    ph.innerHTML = `<img src="${p.src}" alt="照片 ${i + 1}" loading="lazy">`;
  } else {
    card.classList.add('empty');
    ph.innerHTML = '<span class="ph-hint"><b>＋</b><i>添加照片</i></span>';
  }
  cap.innerHTML = (p && p.src ? '' : '<b>＋</b>') + escapeHtml((p && p.cap) || DEFAULT_CAP);
}

function marqueeFontCqw(text) {
  const maxLen = Math.max(1, ...String(text).split('\n').map(l => l.trim().length));
  if (maxLen <= 2) return 5.5;
  if (maxLen === 3) return 4.9;
  if (maxLen === 4) return 4.3;
  if (maxLen === 5) return 3.7;
  return Math.max(2.3, 18.5 / maxLen);
}

function renderMarquee() {
  const items = (state.marquee || []).filter(t => String(t).trim());
  const list = items.length ? items : ['照片墙'];
  const one = list.map(t => `<span class="mq-item" style="--fs:${marqueeFontCqw(t).toFixed(2)}cqw">${escapeHtml(t)}</span>`).join('');
  els.mqTrack.innerHTML = one;
  const unit = Math.max(1, els.mqTrack.scrollWidth);
  const view = els.film ? (els.film.clientWidth || 480) : 480;
  let copies = 2;
  while (unit * copies < view * 2 && copies < 16) copies += 2;
  els.mqTrack.innerHTML = one.repeat(copies);
  requestAnimationFrame(() => {
    const half = els.mqTrack.scrollWidth / 2;
    const dur = Math.max(14, (half / 42) * (1 / (state.mqSpeed || 1)));
    els.mqTrack.style.setProperty('--dur', dur.toFixed(1) + 's');
  });
}

function updateHint() {
  const filled = state.photos.filter(p => p && p.src).length;
  const total = state.photos.length;
  els.hint.textContent = filled === 0
    ? '拼满后，可合成照片墙图片及视频'
    : filled >= total
      ? '已拼满，可合成照片墙图片及视频'
      : `还差 ${total - filled} 张照片，拼满后可合成照片墙图片及视频`;
}

function updateMsgDot() {
  const has = state.messages.length > 0;
  els.msgDot.hidden = !has;
  const btn = els.msgDot.closest('.rail-btn');
  if (btn) btn.title = has ? `${state.messages.length} 条留言` : '留言';
}

/* ------------------------------ countdown ----------------------------- */

function pad(n) { return String(n).padStart(2, '0'); }

function tickCountdown() {
  if (!state.countdown) { els.countdown.hidden = true; return; }
  els.countdown.hidden = false;
  const target = new Date(CONFIG.countdownTarget).getTime();
  const left = target - Date.now();
  if (left <= 0) { els.cdTime.textContent = '新年快乐'; return; }
  const day = Math.floor(left / 86400000);
  const h = Math.floor(left % 86400000 / 3600000);
  const m = Math.floor(left % 3600000 / 60000);
  const s = Math.floor(left % 60000 / 1000);
  els.cdTime.textContent = `${day} 天 ${pad(h)}:${pad(m)}:${pad(s)}`;
}

/* -------------------------------- effects ------------------------------ */

const fx = {
  type: 'none',
  parts: [],
  rockets: [],
  sparks: [],
  meteors: [],
  grainTile: null,
  grainOffX: 0,
  grainOffY: 0,
  w: 0,
  h: 0,
  raf: 0,
  last: 0,
  grainAt: 0,
  nextFirework: 0,
  nextMeteor: 0,
};

const FX_PALETTES = {
  petal: [
    ['#ffd1e0', '#fff6f9'],
    ['#ffb7cf', '#ffeef4'],
    ['#ffe0ea', '#ffffff'],
    ['#f7a8c4', '#ffe8f0'],
  ],
  leaf: [
    ['#f0b84c', '#cf8428'],
    ['#df6b42', '#b04426'],
    ['#d8933a', '#a86722'],
    ['#c45538', '#8f3320'],
    ['#e8c65a', '#c49630'],
  ],
  bokeh: [
    [255, 226, 168],
    [255, 248, 232],
    [255, 204, 190],
    [196, 228, 255],
  ],
  firework: [
    [[255, 224, 150], [255, 248, 226]],
    [[245, 134, 108], [255, 222, 148]],
    [[255, 184, 210], [255, 245, 248]],
    [[156, 218, 246], [238, 246, 255]],
    [[202, 182, 242], [255, 226, 156]],
  ],
  starDark: [
    [255, 232, 178],
    [255, 255, 255],
    [204, 230, 255],
  ],
  starLight: [
    [232, 176, 68],
    [255, 250, 232],
    [214, 158, 60],
  ],
};

function initFx() {
  fx.grainTile = buildGrainTile();
  resizeFx();
  if (fx.type !== 'none') seedParts(fx.type);
  window.addEventListener('resize', resizeFx);
  if (fx.type !== 'none' && !fx.raf) {
    fx.last = 0;
    fx.raf = requestAnimationFrame(loopFx);
  }
}

function buildGrainTile() {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const r = Math.random();
    if (r < 0.42) {
      d[i + 3] = 0;
    } else if (r < 0.72) {
      // subtle dark silver-halide grain
      const v = 22 + Math.floor(Math.random() * 28);
      d[i] = v;
      d[i + 1] = v - 2;
      d[i + 2] = v - 6;
      d[i + 3] = Math.floor(14 + Math.random() * 34);
    } else {
      // subtle bright warm grain
      const v = 220 + Math.floor(Math.random() * 35);
      d[i] = v;
      d[i + 1] = v - 4;
      d[i + 2] = v - 12;
      d[i + 3] = Math.floor(12 + Math.random() * 36);
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

function resizeFx() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  fx.w = window.innerWidth;
  fx.h = window.innerHeight;
  const c = els.fx;
  c.width = Math.round(fx.w * dpr);
  c.height = Math.round(fx.h * dpr);
  c.style.width = fx.w + 'px';
  c.style.height = fx.h + 'px';
  const ctx = c.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (fx.type !== 'none' && fx.parts.length === 0) {
    seedParts(fx.type);
  }
}

function seedParts(type) {
  fx.parts = [];
  fx.rockets = [];
  fx.sparks = [];
  fx.meteors = [];
  fx.grainAt = 0;
  const now = performance.now();
  fx.nextFirework = now + 260;
  fx.nextMeteor = now + 1800 + Math.random() * 2400;

  if (type === 'snow') {
    for (let i = 0; i < 85; i++) {
      const tier = Math.random();
      const z = tier < 0.42 ? 0.35 + Math.random() * 0.25 : tier < 0.8 ? 0.6 + Math.random() * 0.35 : 0.95 + Math.random() * 0.4;
      const crystal = z > 0.9 && Math.random() < 0.45;
      fx.parts.push({
        x: Math.random() * fx.w,
        y: Math.random() * fx.h,
        z,
        r: crystal ? 4.2 + z * 3.6 + Math.random() * 2.5 : (1.1 + Math.random() * 2.1) * z,
        vy: (18 + Math.random() * 18) * z,
        vx: -8 + Math.random() * 16,
        sway: (10 + Math.random() * 14) * z,
        swayFreq: 0.7 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * (crystal ? 0.9 : 0.4),
        a: crystal ? 0.58 + Math.random() * 0.28 : 0.28 + z * 0.36,
        crystal,
      });
    }
  } else if (type === 'petal') {
    for (let i = 0; i < 34; i++) {
      const z = 0.55 + Math.random() * 0.75;
      fx.parts.push({
        x: Math.random() * fx.w,
        y: Math.random() * fx.h,
        z,
        r: (5.8 + Math.random() * 4.5) * z,
        vy: (24 + Math.random() * 20) * z,
        vx: (10 + Math.random() * 18) * z,
        sway: (18 + Math.random() * 22) * z,
        swayFreq: 0.9 + Math.random() * 0.8,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 1.35,
        tilt: Math.random() * Math.PI * 2,
        vt: 1.4 + Math.random() * 1.8,
        a: 0.52 + z * 0.32,
        pal: FX_PALETTES.petal[i % FX_PALETTES.petal.length],
      });
    }
  } else if (type === 'leaf') {
    for (let i = 0; i < 28; i++) {
      const z = 0.6 + Math.random() * 0.65;
      const shape = Math.random() < 0.46 ? 1 : 0; // 0: tapered leaf, 1: ginkgo fan
      fx.parts.push({
        x: Math.random() * fx.w,
        y: Math.random() * fx.h,
        z,
        r: (shape === 1 ? 8.5 + Math.random() * 4.8 : 8 + Math.random() * 5.2) * z,
        vy: (26 + Math.random() * 22) * z,
        vx: -8 + Math.random() * 20,
        sway: (24 + Math.random() * 26) * z,
        swayFreq: 1.0 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.6,
        tilt: Math.random() * Math.PI * 2,
        vt: 1.1 + Math.random() * 1.4,
        a: 0.62 + z * 0.24,
        shape,
        pal: FX_PALETTES.leaf[Math.floor(Math.random() * FX_PALETTES.leaf.length)],
      });
    }
  } else if (type === 'bokeh') {
    for (let i = 0; i < 30; i++) {
      fx.parts.push({
        kind: 'orb',
        x: Math.random() * fx.w,
        y: Math.random() * fx.h,
        r: 12 + Math.random() * 34,
        vy: -(5 + Math.random() * 11),
        vx: -5 + Math.random() * 10,
        sway: 8 + Math.random() * 14,
        swayFreq: 0.35 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.55 + Math.random() * 0.9,
        rot: Math.random() * Math.PI,
        hex: Math.random() < 0.26,
        a: 0.22 + Math.random() * 0.34,
        rgb: FX_PALETTES.bokeh[i % FX_PALETTES.bokeh.length],
      });
    }
    for (let i = 0; i < 18; i++) {
      fx.parts.push({
        kind: 'mote',
        x: Math.random() * fx.w,
        y: Math.random() * fx.h,
        r: 1.5 + Math.random() * 1.5,
        vy: -(10 + Math.random() * 16),
        vx: -6 + Math.random() * 12,
        sway: 6 + Math.random() * 10,
        swayFreq: 0.8 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        pulseSpeed: 1.4 + Math.random() * 2.0,
        a: 0.38 + Math.random() * 0.42,
        rgb: FX_PALETTES.bokeh[i % FX_PALETTES.bokeh.length],
      });
    }
  } else if (type === 'star') {
    for (let i = 0; i < 55; i++) {
      const sparkle = i < 24;
      fx.parts.push({
        x: Math.random() * fx.w,
        y: Math.random() * fx.h,
        r: sparkle ? 4.5 + Math.random() * 6.5 : 1.2 + Math.random() * 2.0,
        vx: -2.2 + Math.random() * 4.4,
        vy: -3.2 + Math.random() * 2.0,
        phase: Math.random() * Math.PI * 2,
        speed: 1.1 + Math.random() * 2.1,
        rot: Math.random() * Math.PI * 0.25,
        sparkle,
        ci: i % 3,
        a: sparkle ? 0.55 + Math.random() * 0.4 : 0.32 + Math.random() * 0.42,
      });
    }
  }
}

function setFx(type, silent) {
  const allowed = ['none', 'snow', 'petal', 'leaf', 'bokeh', 'star', 'firework', 'grain'];
  if (!allowed.includes(type)) type = 'none';
  if (fx.type !== type || silent) {
    fx.type = type;
    state.fx = type;
    seedParts(type);
    const ctx = els.fx.getContext('2d');
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, fx.w, fx.h);
  }
  if (fx.type === 'none') {
    if (fx.raf) {
      cancelAnimationFrame(fx.raf);
      fx.raf = 0;
    }
  } else if (!fx.raf) {
    fx.last = 0;
    fx.raf = requestAnimationFrame(loopFx);
  }
  if (!silent) save();
}

function drawSnowflake(ctx, r) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    ctx.moveTo(0, 0);
    ctx.lineTo(ca * r, sa * r);
    const bx = ca * r * 0.62;
    const by = sa * r * 0.62;
    const bl = r * 0.34;
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.cos(a + 0.62) * bl, by + Math.sin(a + 0.62) * bl);
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.cos(a - 0.62) * bl, by + Math.sin(a - 0.62) * bl);
  }
  ctx.stroke();
}

function drawPetal(ctx, r) {
  ctx.beginPath();
  ctx.moveTo(0, r * 0.85);
  ctx.bezierCurveTo(-r * 0.88, r * 0.42, -r * 0.82, -r * 0.52, -r * 0.24, -r * 0.92);
  ctx.quadraticCurveTo(-r * 0.08, -r * 0.72, 0, -r * 0.58);
  ctx.quadraticCurveTo(r * 0.08, -r * 0.72, r * 0.24, -r * 0.92);
  ctx.bezierCurveTo(r * 0.82, -r * 0.52, r * 0.88, r * 0.42, 0, r * 0.85);
  ctx.closePath();
}

function drawAutumnLeaf(ctx, r, shape) {
  if (shape === 1) {
    // fan-shaped ginkgo leaf
    ctx.beginPath();
    ctx.moveTo(0, r * 0.62);
    ctx.quadraticCurveTo(-r * 0.96, r * 0.14, -r * 0.92, -r * 0.52);
    ctx.quadraticCurveTo(-r * 0.46, -r * 0.92, -r * 0.09, -r * 0.76);
    ctx.lineTo(0, -r * 0.44);
    ctx.lineTo(r * 0.09, -r * 0.76);
    ctx.quadraticCurveTo(r * 0.46, -r * 0.92, r * 0.92, -r * 0.52);
    ctx.quadraticCurveTo(r * 0.96, r * 0.14, 0, r * 0.62);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, r * 0.62);
    ctx.quadraticCurveTo(r * 0.04, r * 0.92, -r * 0.1, r * 1.18);
    ctx.stroke();
  } else {
    // pointed autumn leaf with central midrib
    ctx.beginPath();
    ctx.moveTo(0, r * 0.92);
    ctx.bezierCurveTo(-r * 0.68, r * 0.46, -r * 0.72, -r * 0.34, 0, -r * 1.02);
    ctx.bezierCurveTo(r * 0.72, -r * 0.34, r * 0.68, r * 0.46, 0, r * 0.92);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, r * 1.18);
    ctx.lineTo(0, -r * 0.82);
    ctx.moveTo(0, r * 0.25);
    ctx.lineTo(-r * 0.28, -r * 0.02);
    ctx.moveTo(0, r * 0.25);
    ctx.lineTo(r * 0.28, -r * 0.02);
    ctx.moveTo(0, -r * 0.22);
    ctx.lineTo(-r * 0.2, -r * 0.44);
    ctx.moveTo(0, -r * 0.22);
    ctx.lineTo(r * 0.2, -r * 0.44);
    ctx.stroke();
  }
}

function drawHexBokeh(ctx, r) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function drawFourPointStar(ctx, r) {
  const ir = r * 0.2;
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(ir * 0.45, -ir * 0.45, r, 0);
  ctx.quadraticCurveTo(ir * 0.45, ir * 0.45, 0, r);
  ctx.quadraticCurveTo(-ir * 0.45, ir * 0.45, -r, 0);
  ctx.quadraticCurveTo(-ir * 0.45, -ir * 0.45, 0, -r);
  ctx.closePath();
}

function spawnMeteor() {
  const fromLeft = Math.random() < 0.7;
  const speed = 280 + Math.random() * 190;
  const angle = fromLeft ? 0.42 + Math.random() * 0.24 : Math.PI - (0.42 + Math.random() * 0.24);
  fx.meteors.push({
    x: fromLeft ? -20 + Math.random() * fx.w * 0.55 : fx.w * 0.45 + Math.random() * fx.w * 0.55,
    y: Math.random() * fx.h * 0.3,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    len: 70 + Math.random() * 65,
    life: 0,
    maxLife: 0.65 + Math.random() * 0.4,
  });
}

function spawnRocket() {
  const pal = FX_PALETTES.firework[Math.floor(Math.random() * FX_PALETTES.firework.length)];
  const x = fx.w * (0.15 + Math.random() * 0.7);
  const targetY = fx.h * (0.14 + Math.random() * 0.3);
  fx.rockets.push({
    x,
    y: fx.h + 10,
    vx: (Math.random() - 0.5) * 34,
    vy: -(330 + Math.random() * 140),
    targetY,
    pal,
    doubleRing: Math.random() < 0.36,
    trail: [],
  });
}

function explodeRocket(rk) {
  const [c1, c2] = rk.pal;
  const count = rk.doubleRing ? 28 : 28 + Math.floor(Math.random() * 15);
  const baseSpeed = 88 + Math.random() * 52;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.14;
    const sp = baseSpeed * (0.72 + Math.random() * 0.34);
    fx.sparks.push({
      x: rk.x,
      y: rk.y,
      px: rk.x,
      py: rk.y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp,
      life: 0,
      maxLife: 1.05 + Math.random() * 0.55,
      r: 1.4 + Math.random() * 1.4,
      rgb: i % 3 === 0 ? c2 : c1,
      twinkle: Math.random() * Math.PI * 2,
    });
  }
  if (rk.doubleRing) {
    const innerCount = 16;
    const innerSpeed = baseSpeed * 0.48;
    for (let i = 0; i < innerCount; i++) {
      const a = (i / innerCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.1;
      const sp = innerSpeed * (0.88 + Math.random() * 0.22);
      fx.sparks.push({
        x: rk.x,
        y: rk.y,
        px: rk.x,
        py: rk.y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        life: 0,
        maxLife: 0.85 + Math.random() * 0.35,
        r: 1.2 + Math.random() * 1.0,
        rgb: [255, 228, 152],
        twinkle: Math.random() * Math.PI * 2,
      });
    }
  }
}

function renderGrain(ctx, now, dark) {
  if (now - fx.grainAt < 75) return;
  fx.grainAt = now;
  ctx.clearRect(0, 0, fx.w, fx.h);

  // 1. Tiled 35mm organic grain
  if (fx.grainTile) {
    fx.grainOffX = Math.floor(Math.random() * fx.grainTile.width);
    fx.grainOffY = Math.floor(Math.random() * fx.grainTile.height);
    const pat = ctx.createPattern(fx.grainTile, 'repeat');
    if (pat) {
      ctx.save();
      ctx.globalAlpha = dark ? 0.22 : 0.18;
      ctx.translate(-fx.grainOffX, -fx.grainOffY);
      ctx.fillStyle = pat;
      ctx.fillRect(0, 0, fx.w + fx.grainTile.width, fx.h + fx.grainTile.height);
      ctx.restore();
    }
  }

  // 2. Soft vintage vignette
  const cx = fx.w / 2;
  const cy = fx.h / 2;
  const maxR = Math.hypot(cx, cy);
  const vg = ctx.createRadialGradient(cx, cy, maxR * 0.38, cx, cy, maxR);
  vg.addColorStop(0, 'rgba(15,12,8,0)');
  vg.addColorStop(1, dark ? 'rgba(15,12,8,0.34)' : 'rgba(15,12,8,0.16)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, fx.w, fx.h);

  // 3. Slow-breathing warm analog light leak
  const leakPulse = 0.05 + 0.04 * (0.5 + 0.5 * Math.sin(now * 0.00055));
  const topRight = ctx.createRadialGradient(fx.w * 0.96, fx.h * 0.06, 0, fx.w * 0.96, fx.h * 0.06, Math.max(fx.w, fx.h) * 0.42);
  topRight.addColorStop(0, `rgba(255,178,110,${leakPulse.toFixed(3)})`);
  topRight.addColorStop(1, 'rgba(255,178,110,0)');
  ctx.fillStyle = topRight;
  ctx.fillRect(0, 0, fx.w, fx.h);

  const botLeft = ctx.createRadialGradient(fx.w * 0.04, fx.h * 0.9, 0, fx.w * 0.04, fx.h * 0.9, Math.max(fx.w, fx.h) * 0.32);
  botLeft.addColorStop(0, `rgba(255,178,110,${(leakPulse * 0.7).toFixed(3)})`);
  botLeft.addColorStop(1, 'rgba(255,178,110,0)');
  ctx.fillStyle = botLeft;
  ctx.fillRect(0, 0, fx.w, fx.h);

  // 4. Occasional faint film hairline scratches & dust specks
  if (Math.random() < 0.24) {
    const lines = Math.random() < 0.35 ? 2 : 1;
    ctx.save();
    ctx.lineWidth = 0.8;
    for (let i = 0; i < lines; i++) {
      const lx = Math.random() * fx.w;
      const ly = Math.random() * fx.h * 0.45;
      const lh = fx.h * (0.35 + Math.random() * 0.6);
      const la = 0.05 + Math.random() * 0.06;
      ctx.strokeStyle = dark ? `rgba(255,248,232,${la.toFixed(3)})` : `rgba(38,30,22,${la.toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.lineTo(lx + (Math.random() - 0.5) * 1.6, ly + lh);
      ctx.stroke();
    }
    ctx.restore();
  }
  if (Math.random() < 0.32) {
    const dots = 1 + Math.floor(Math.random() * 3);
    for (let i = 0; i < dots; i++) {
      const da = 0.06 + Math.random() * 0.08;
      ctx.fillStyle = dark ? `rgba(255,248,232,${da.toFixed(3)})` : `rgba(38,30,22,${da.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(Math.random() * fx.w, Math.random() * fx.h, 0.7 + Math.random() * 1.0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function loopFx(now) {
  if (fx.type === 'none') {
    fx.raf = 0;
    return;
  }
  fx.raf = requestAnimationFrame(loopFx);
  if (document.hidden) {
    fx.last = now;
    return;
  }
  const dt = Math.min(0.05, (now - (fx.last || now)) / 1000);
  fx.last = now;
  const t = now / 1000;
  const ctx = els.fx.getContext('2d');
  const dark = document.body.classList.contains('on-dark');

  if (fx.type === 'grain') {
    renderGrain(ctx, now, dark);
    return;
  }

  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = 1;
  ctx.clearRect(0, 0, fx.w, fx.h);

  if (fx.type === 'snow') {
    const wind = Math.sin(t * 0.35) * 14 + Math.sin(t * 0.85) * 6;
    for (const p of fx.parts) {
      p.y += p.vy * dt;
      p.x += (p.vx + wind * p.z + Math.sin(t * p.swayFreq + p.phase) * p.sway) * dt;
      p.rot += p.vr * dt;
      if (p.y > fx.h + 24) { p.y = -24; p.x = Math.random() * fx.w; }
      if (p.x < -30) p.x = fx.w + 26;
      if (p.x > fx.w + 30) p.x = -26;

      if (p.crystal) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        if (!dark) {
          ctx.lineWidth = Math.max(2.2, p.r * 0.3);
          ctx.lineCap = 'round';
          ctx.strokeStyle = `rgba(150,190,220,${(p.a * 0.45).toFixed(3)})`;
          drawSnowflake(ctx, p.r);
        }
        ctx.lineWidth = Math.max(1.0, p.r * 0.14);
        ctx.lineCap = 'round';
        ctx.strokeStyle = `rgba(255,255,255,${p.a.toFixed(3)})`;
        drawSnowflake(ctx, p.r);
        ctx.restore();
      } else {
        const haloR = p.r * (dark ? 2.1 : 2.3);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, haloR);
        g.addColorStop(0, `rgba(255,255,255,${p.a.toFixed(3)})`);
        if (!dark) {
          g.addColorStop(0.45, `rgba(255,255,255,${(p.a * 0.85).toFixed(3)})`);
          g.addColorStop(0.75, `rgba(150,190,220,${(p.a * 0.45).toFixed(3)})`);
        } else {
          g.addColorStop(0.5, `rgba(255,255,255,${(p.a * 0.55).toFixed(3)})`);
        }
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, haloR, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    return;
  }

  if (fx.type === 'petal') {
    const breeze = Math.sin(t * 0.42) * 18 + Math.sin(t * 0.95) * 8;
    for (const p of fx.parts) {
      p.y += p.vy * dt;
      p.x += (p.vx + breeze * p.z + Math.sin(t * p.swayFreq + p.phase) * p.sway) * dt;
      p.rot += p.vr * dt;
      p.tilt += p.vt * dt;
      if (p.y > fx.h + 32) { p.y = -28; p.x = Math.random() * fx.w; }
      if (p.x < -36) p.x = fx.w + 30;
      if (p.x > fx.w + 36) p.x = -30;

      const sy = 0.25 + 0.75 * Math.abs(Math.cos(p.tilt));
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(1, sy);
      ctx.globalAlpha = p.a;
      if (!dark) {
        ctx.shadowColor = 'rgba(130,72,96,0.22)';
        ctx.shadowBlur = 4;
        ctx.shadowOffsetY = 2;
      }
      const g = ctx.createLinearGradient(0, -p.r, 0, p.r * 0.9);
      g.addColorStop(0, p.pal[0]);
      g.addColorStop(1, p.pal[1]);
      ctx.fillStyle = g;
      drawPetal(ctx, p.r);
      ctx.fill();
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    return;
  }

  if (fx.type === 'leaf') {
    const breeze = Math.sin(t * 0.36) * 16;
    for (const p of fx.parts) {
      const swing = Math.sin(t * p.swayFreq + p.phase);
      p.y += p.vy * dt;
      p.x += (p.vx + breeze * p.z + swing * p.sway) * dt;
      p.rot += p.vr * dt + Math.cos(t * p.swayFreq + p.phase) * 0.35 * dt;
      p.tilt += p.vt * dt;
      if (p.y > fx.h + 40) { p.y = -36; p.x = Math.random() * fx.w; }
      if (p.x < -44) p.x = fx.w + 36;
      if (p.x > fx.w + 44) p.x = -36;

      const sy = 0.28 + 0.72 * Math.abs(Math.cos(p.tilt));
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot + swing * 0.32);
      ctx.scale(1, sy);
      ctx.globalAlpha = p.a;
      if (!dark) {
        ctx.shadowColor = 'rgba(92,54,24,0.22)';
        ctx.shadowBlur = 5;
        ctx.shadowOffsetY = 2;
      }
      const g = ctx.createLinearGradient(-p.r * 0.6, -p.r, p.r * 0.6, p.r);
      g.addColorStop(0, p.pal[0]);
      g.addColorStop(1, p.pal[1]);
      ctx.fillStyle = g;
      ctx.strokeStyle = 'rgba(92,52,22,0.42)';
      ctx.lineWidth = Math.max(0.7, p.r * 0.065);
      ctx.lineCap = 'round';
      drawAutumnLeaf(ctx, p.r, p.shape);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    return;
  }

  if (fx.type === 'bokeh') {
    ctx.save();
    if (dark) ctx.globalCompositeOperation = 'screen';
    for (const p of fx.parts) {
      p.y += p.vy * dt;
      p.x += (p.vx + Math.sin(t * p.swayFreq + p.phase) * p.sway) * dt;
      if (p.y < -p.r * 1.6) { p.y = fx.h + p.r * 1.4; p.x = Math.random() * fx.w; }
      if (p.x < -p.r * 1.6) p.x = fx.w + p.r * 1.4;
      if (p.x > fx.w + p.r * 1.6) p.x = -p.r * 1.4;

      const pulse = 0.72 + 0.28 * Math.sin(t * p.pulseSpeed + p.phase);
      const [r, g0, b] = p.rgb;
      if (p.kind === 'mote') {
        const a = p.a * pulse * (dark ? 0.9 : 0.75);
        const mg = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.2);
        mg.addColorStop(0, `rgba(255,255,248,${a.toFixed(3)})`);
        mg.addColorStop(0.5, `rgba(${r},${g0},${b},${(a * 0.55).toFixed(3)})`);
        mg.addColorStop(1, `rgba(${r},${g0},${b},0)`);
        ctx.fillStyle = mg;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 2.2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const a = p.a * pulse * (dark ? 0.86 : 0.62);
        const bg = ctx.createRadialGradient(p.x, p.y, p.r * 0.08, p.x, p.y, p.r);
        bg.addColorStop(0, `rgba(${r},${g0},${b},${(a * 0.34).toFixed(3)})`);
        bg.addColorStop(0.76, `rgba(${r},${g0},${b},${(a * 0.22).toFixed(3)})`);
        bg.addColorStop(0.9, `rgba(${r},${g0},${b},${(a * 0.72).toFixed(3)})`);
        bg.addColorStop(1, `rgba(${r},${g0},${b},0)`);
        ctx.fillStyle = bg;
        if (p.hex) {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot + t * 0.04);
          drawHexBokeh(ctx, p.r);
          ctx.fill();
          ctx.strokeStyle = `rgba(${r},${g0},${b},${(a * 0.35).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.restore();
    ctx.globalCompositeOperation = 'source-over';
    return;
  }

  if (fx.type === 'star') {
    const pal = dark ? FX_PALETTES.starDark : FX_PALETTES.starLight;
    for (const p of fx.parts) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.x < -16) p.x = fx.w + 16;
      if (p.x > fx.w + 16) p.x = -16;
      if (p.y < -16) p.y = fx.h + 16;
      if (p.y > fx.h + 16) p.y = -16;

      const tw = Math.pow(0.5 + 0.5 * Math.sin(t * p.speed + p.phase), 2);
      const a = p.a * (0.14 + 0.86 * tw);
      const [r, g0, b] = pal[p.ci];

      if (p.sparkle) {
        const size = p.r * (0.68 + 0.48 * tw);
        const halo = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, size * 1.35);
        halo.addColorStop(0, `rgba(${r},${g0},${b},${(a * (dark ? 0.55 : 0.4)).toFixed(3)})`);
        halo.addColorStop(1, `rgba(${r},${g0},${b},0)`);
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(p.x, p.y, size * 1.35, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = dark ? `rgba(255,255,252,${a.toFixed(3)})` : `rgba(${r},${g0},${b},${Math.min(0.95, a * 1.05).toFixed(3)})`;
        drawFourPointStar(ctx, size);
        ctx.fill();
        ctx.restore();
      } else {
        const dg = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.2);
        dg.addColorStop(0, dark ? `rgba(255,255,255,${a.toFixed(3)})` : `rgba(${r},${g0},${b},${a.toFixed(3)})`);
        dg.addColorStop(1, `rgba(${r},${g0},${b},0)`);
        ctx.fillStyle = dg;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (now >= fx.nextMeteor) {
      spawnMeteor();
      fx.nextMeteor = now + 3500 + Math.random() * 3000;
    }
    for (let i = fx.meteors.length - 1; i >= 0; i--) {
      const m = fx.meteors[i];
      m.life += dt;
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      if (m.life >= m.maxLife) {
        fx.meteors.splice(i, 1);
        continue;
      }
      const p = m.life / m.maxLife;
      const a = Math.sin(p * Math.PI) * (dark ? 0.92 : 0.72);
      const speed = Math.hypot(m.vx, m.vy) || 1;
      const tx = m.x - (m.vx / speed) * m.len;
      const ty = m.y - (m.vy / speed) * m.len;
      const mg = ctx.createLinearGradient(m.x, m.y, tx, ty);
      mg.addColorStop(0, dark ? `rgba(255,250,235,${a.toFixed(3)})` : `rgba(232,176,68,${a.toFixed(3)})`);
      mg.addColorStop(0.35, dark ? `rgba(255,232,178,${(a * 0.55).toFixed(3)})` : `rgba(255,244,212,${(a * 0.55).toFixed(3)})`);
      mg.addColorStop(1, 'rgba(255,244,212,0)');
      ctx.save();
      ctx.strokeStyle = mg;
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();

      ctx.translate(m.x, m.y);
      ctx.fillStyle = dark ? `rgba(255,255,255,${a.toFixed(3)})` : `rgba(255,248,220,${a.toFixed(3)})`;
      drawFourPointStar(ctx, 5.2);
      ctx.fill();
      ctx.restore();
    }
    return;
  }

  if (fx.type === 'firework') {
    if (now >= fx.nextFirework && fx.rockets.length < 3) {
      spawnRocket();
      fx.nextFirework = now + 1100 + Math.random() * 1000;
    }

    ctx.save();
    if (dark) ctx.globalCompositeOperation = 'lighter';

    for (let i = fx.rockets.length - 1; i >= 0; i--) {
      const rk = fx.rockets[i];
      rk.trail.push({ x: rk.x, y: rk.y });
      if (rk.trail.length > 9) rk.trail.shift();
      rk.x += rk.vx * dt;
      rk.y += rk.vy * dt;
      rk.vy += 120 * dt;

      if (rk.trail.length > 1) {
        const last = rk.trail[0];
        const rg = ctx.createLinearGradient(rk.x, rk.y, last.x, last.y);
        rg.addColorStop(0, dark ? 'rgba(255,232,168,0.72)' : 'rgba(228,158,64,0.62)');
        rg.addColorStop(1, 'rgba(255,214,140,0)');
        ctx.strokeStyle = rg;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(rk.x, rk.y);
        for (let k = rk.trail.length - 1; k >= 0; k--) ctx.lineTo(rk.trail[k].x, rk.trail[k].y);
        ctx.stroke();
      }
      ctx.fillStyle = dark ? 'rgba(255,246,214,0.78)' : 'rgba(232,164,62,0.74)';
      ctx.beginPath();
      ctx.arc(rk.x, rk.y, 2.2, 0, Math.PI * 2);
      ctx.fill();

      if (rk.y <= rk.targetY || rk.vy >= -40) {
        explodeRocket(rk);
        fx.rockets.splice(i, 1);
      }
    }

    for (let i = fx.sparks.length - 1; i >= 0; i--) {
      const sp = fx.sparks[i];
      sp.px = sp.x;
      sp.py = sp.y;
      sp.life += dt;
      if (sp.life >= sp.maxLife) {
        fx.sparks.splice(i, 1);
        continue;
      }
      const drag = Math.pow(0.28, dt);
      sp.vx *= drag;
      sp.vy = sp.vy * drag + 48 * dt;
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;

      const prog = sp.life / sp.maxLife;
      const fade = 1 - Math.pow(prog, 1.5);
      const twinkle = prog > 0.55 ? 0.55 + 0.45 * Math.sin(t * 28 + sp.twinkle) : 1;
      const alpha = Math.min(0.78, fade * twinkle * (dark ? 0.78 : 0.72));
      const [r, g0, b] = sp.rgb;

      const tx = sp.x - (sp.x - sp.px) * 3.8;
      const ty = sp.y - (sp.y - sp.py) * 3.8;
      const sg = ctx.createLinearGradient(sp.x, sp.y, tx, ty);
      sg.addColorStop(0, `rgba(${r},${g0},${b},${alpha.toFixed(3)})`);
      sg.addColorStop(1, `rgba(${r},${g0},${b},0)`);
      ctx.strokeStyle = sg;
      ctx.lineWidth = sp.r * (1.25 - prog * 0.45);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sp.x, sp.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();

      ctx.fillStyle = `rgba(255,252,244,${(alpha * 0.92).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, Math.max(0.6, sp.r * (1 - prog * 0.5)), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
    ctx.globalCompositeOperation = 'source-over';
  }
}

/* -------------------------------- sheets ------------------------------ */

function openSheet(title, html) {
  els.sheetTitle.textContent = title;
  els.sheetBody.innerHTML = html;
  els.mask.hidden = false;
  els.sheetBody.scrollTop = 0;
  document.body.style.overflow = 'hidden';
  return els.sheetBody;
}

function closeSheet() {
  els.mask.hidden = true;
  els.sheetBody.innerHTML = '';
  document.body.style.overflow = '';
  currentPanel = '';
}

function openPanel(name) {
  if (!name) return;
  closeSheet();
  if (name === 'music') return panelMusic();
  if (name === 'danmaku') return panelDanmaku();
  if (name === 'frame') return panelFrame();
  if (name === 'bg') return panelBg();
  if (name === 'title') return panelTitle();
  if (name === 'fx') return panelFx();
  if (name === 'msg') return panelMessages();
  if (name === 'list') return panelList();
  if (name === 'manage') return panelManage();
  if (name === 'share') return panelShare();
}

/* ------------------------------ photo sheet --------------------------- */

function openPhotoSheet(i) {
  const p = state.photos[i];
  const has = !!(p && p.src);
  const body = openSheet(has ? `第 ${i + 1} 格 · 照片设置` : `第 ${i + 1} 格 · 添加照片`, `
    <div class="btnrow">
      <button class="btn coral" id="pickOne">${has ? '更换照片' : '选择照片'}</button>
      ${has ? '<button class="btn soft" id="cropOne">裁剪</button>' : ''}
      ${has ? '<button class="btn danger" id="delOne">删除</button>' : ''}
    </div>
    <div class="field" style="margin-top:14px">
      <label>图注</label>
      <input class="input" id="capInput" maxlength="14" value="${escapeHtml((p && p.cap) || DEFAULT_CAP)}" placeholder="${DEFAULT_CAP}">
    </div>
    <p class="note">照片先裁剪成正方形再放进相框，换相框也不会变形；照片只在浏览器本地保存。</p>
  `);
  body.querySelector('#pickOne').addEventListener('click', () => {
    pendingSlot = i;
    els.filePhoto.click();
  });
  const cropBtn = body.querySelector('#cropOne');
  if (cropBtn) cropBtn.addEventListener('click', () => openCrop(state.photos[i].src, i));
  const del = body.querySelector('#delOne');
  if (del) del.addEventListener('click', () => {
    state.photos[i] = null;
    save(); updateCard(i); updateHint(); closeSheet();
    toast('已删除第 ' + (i + 1) + ' 格照片');
  });
  const cap = body.querySelector('#capInput');
  cap.addEventListener('input', () => {
    const cur = state.photos[i];
    if (cur && cur.src) {
      cur.cap = cap.value;
      save();
      updateCard(i);
    }
  });
  cap.addEventListener('change', () => {
    if (!state.photos[i]) state.photos[i] = { src: '', cap: cap.value };
    else state.photos[i].cap = cap.value;
    save();
    updateCard(i);
  });
}

/* -------------------------------- crop -------------------------------- */

function openCrop(src, slot) {
  currentPanel = 'crop';
  const body = openSheet(`裁剪照片 · 第 ${slot + 1} 格`, `
    <div class="crop-view" id="cropView">
      <img id="cropImg" alt="裁剪预览">
      <span class="crop-grid"></span>
    </div>
    <div class="row" style="margin-top:12px">
      <span class="grow" style="font-size:13px;color:#6f7c89">缩放</span>
      <input type="range" id="cropZoom" min="100" max="320" value="100">
    </div>
    <div class="btnrow" style="margin-top:12px">
      <button class="btn soft" id="cropRotate">旋转 90°</button>
      <button class="btn soft" id="cropReset">重置</button>
    </div>
    <div class="btnrow" style="margin-top:10px">
      <button class="btn coral" id="cropOk">用这张照片</button>
    </div>
    <p class="note">拖动画面调整位置，滑块缩放，方框内就是照片在相框里的最终效果。</p>
  `);
  const view = body.querySelector('#cropView');
  const img = body.querySelector('#cropImg');
  const zoomInput = body.querySelector('#cropZoom');
  const st = { iw: 0, ih: 0, base: 1, zoom: 1, tx: 0, ty: 0, vw: 0, vh: 0 };

  const scale = () => st.base * st.zoom;
  function clampOffsets() {
    const s = scale();
    const maxX = Math.max(0, (st.iw * s - st.vw) / 2);
    const maxY = Math.max(0, (st.ih * s - st.vh) / 2);
    st.tx = Math.min(maxX, Math.max(-maxX, st.tx));
    st.ty = Math.min(maxY, Math.max(-maxY, st.ty));
  }
  function paint() {
    const s = scale();
    img.style.width = st.iw * s + 'px';
    img.style.height = st.ih * s + 'px';
    img.style.transform = `translate(-50%,-50%) translate(${st.tx}px,${st.ty}px)`;
  }
  function layout() {
    const rect = view.getBoundingClientRect();
    st.vw = rect.width;
    st.vh = rect.height;
    st.base = Math.max(st.vw / st.iw, st.vh / st.ih);
    clampOffsets();
    paint();
  }

  img.addEventListener('load', () => {
    st.iw = img.naturalWidth;
    st.ih = img.naturalHeight;
    if (!st.iw || !st.ih) { toast('图片读取失败'); return; }
    st.zoom = 1; st.tx = 0; st.ty = 0;
    zoomInput.value = 100;
    layout();
  });
  img.src = src;

  let drag = null;
  view.addEventListener('pointerdown', e => {
    e.preventDefault();
    view.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, y: e.clientY, tx: st.tx, ty: st.ty };
  });
  view.addEventListener('pointermove', e => {
    if (!drag) return;
    st.tx = drag.tx + (e.clientX - drag.x);
    st.ty = drag.ty + (e.clientY - drag.y);
    clampOffsets();
    paint();
  });
  const endDrag = () => { drag = null; };
  view.addEventListener('pointerup', endDrag);
  view.addEventListener('pointercancel', endDrag);

  view.addEventListener('wheel', e => {
    e.preventDefault();
    const next = Math.min(3.2, Math.max(1, st.zoom * (e.deltaY < 0 ? 1.08 : 0.92)));
    st.zoom = next;
    zoomInput.value = Math.round(next * 100);
    clampOffsets();
    paint();
  }, { passive: false });

  zoomInput.addEventListener('input', () => {
    st.zoom = Number(zoomInput.value) / 100;
    clampOffsets();
    paint();
  });

  body.querySelector('#cropReset').addEventListener('click', () => {
    st.zoom = 1; st.tx = 0; st.ty = 0;
    zoomInput.value = 100;
    clampOffsets();
    paint();
  });

  body.querySelector('#cropRotate').addEventListener('click', async () => {
    const im = await loadImage(img.src);
    const c = document.createElement('canvas');
    c.width = im.height; c.height = im.width;
    const ctx = c.getContext('2d');
    ctx.translate(c.width / 2, c.height / 2);
    ctx.rotate(Math.PI / 2);
    ctx.drawImage(im, -im.width / 2, -im.height / 2);
    st.iw = c.width; st.ih = c.height;
    st.zoom = 1; st.tx = 0; st.ty = 0;
    zoomInput.value = 100;
    img.src = c.toDataURL('image/jpeg', 0.92);
  });

  body.querySelector('#cropOk').addEventListener('click', () => {
    if (!st.iw || !st.vw) { toast('照片还没准备好'); return; }
    const s = scale();
    const cw = st.vw / s;
    const ch = st.vh / s;
    const sx = st.iw / 2 - (st.vw / 2 + st.tx) / s;
    const sy = st.ih / 2 - (st.vh / 2 + st.ty) / s;
    const out = CONFIG.cropSide;
    const c = document.createElement('canvas');
    c.width = out; c.height = out;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, out, out);
    ctx.drawImage(img, sx, sy, cw, ch, 0, 0, out, out);
    const data = c.toDataURL('image/jpeg', 0.85);
    const prev = state.photos[slot];
    state.photos[slot] = { src: data, cap: (prev && prev.cap) || DEFAULT_CAP };
    save();
    updateCard(slot);
    updateHint();
    closeSheet();
    toast(`第 ${slot + 1} 格照片已就位`);
  });
}

/* -------------------------------- panels ------------------------------ */

function layoutThumb(key) {
  const s = LAYOUTS[key].slots;
  const w = 58;
  const h = Math.round(w * (LAYOUTS[key].stage || 0.80));
  return `<span class="lay-thumb" style="width:${w}px;height:${h}px">${s.map(k => {
    const bw = Math.max(4, (k.w / 100) * w);
    const bh = k.h ? Math.max(3, (k.h / 100) * h) : bw;
    return `<i style="left:${(k.x / 100) * w}px;top:${(k.y / 100) * h}px;width:${bw}px;height:${bh}px;transform:rotate(${k.r}deg)"></i>`;
  }).join('')}</span>`;
}

function panelFrame() {
  currentPanel = 'frame';
  const body = openSheet('定制相框与排版', `
    <div class="field">
      <label>排列方式</label>
      <div class="lay-opts">
        ${Object.keys(LAYOUTS).map(k => `
          <button class="lay-opt" data-layout="${k}" aria-pressed="${state.layout === k}">
            ${layoutThumb(k)}<b>${LAYOUTS[k].name}</b><small>${LAYOUTS[k].desc}</small>
          </button>`).join('')}
      </div>
    </div>
    <div class="field" style="margin-top:14px">
      <label>相框样式</label>
      <div class="frame-opts">
        ${FRAMES.map(([k, label]) => `<button class="frame-opt" data-frame="${k}" aria-pressed="${state.frame === k}"><span></span>${label}</button>`).join('')}
      </div>
    </div>
    <p class="note">默认排版为「爱心」，默认相框为「无边框」。图注默认「${DEFAULT_CAP}」，可在每张照片的设置里单独修改；换相框不会裁掉照片内容。</p>
  `);
  body.querySelectorAll('.lay-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      state.layout = btn.dataset.layout;
      els.stage.dataset.layout = state.layout;
      applyLayout();
      body.querySelectorAll('.lay-opt').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      save();
    });
  });
  body.querySelectorAll('.frame-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      state.frame = btn.dataset.frame;
      els.stage.dataset.frame = state.frame;
      body.querySelectorAll('.frame-opt').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      save();
    });
  });
}

function panelTitle() {
  currentPanel = 'title';
  const body = openSheet('换标题', `
    <div class="field">
      <label>主标题（可换行）</label>
      <textarea class="textarea" id="tTitle" maxlength="40">${escapeHtml(state.title)}</textarea>
    </div>
    <div class="field">
      <label>副标题</label>
      <input class="input" id="tSub" maxlength="24" value="${escapeHtml(state.sub)}">
    </div>
    <div class="field">
      <label>字体</label>
      <select class="select" id="tFont">
        <option value="brush">演示流云楷（毛笔感）</option>
        <option value="mincho">汇文明朝体（复古明朝）</option>
        <option value="kai">楷体</option>
        <option value="song">宋体</option>
        <option value="sans">黑体</option>
      </select>
    </div>
    <p class="note">演示流云楷与汇文明朝体分别从 <code>fonts/yanshi-liuyunkai.ttf</code> 和 <code>fonts/huiwen-mincho.otf</code> 加载；未放置文件或加载中会自动回退系统字体。</p>
  `);
  const title = body.querySelector('#tTitle');
  const sub = body.querySelector('#tSub');
  const font = body.querySelector('#tFont');
  font.value = state.font;
  title.addEventListener('input', () => {
    state.title = title.value;
    els.title.textContent = state.title;
    els.title.style.fontFamily = FONT_FAMILY[state.font];
    document.title = (state.title || '照片墙').replace(/\s+/g, ' ') + ' · 照片墙';
    save();
  });
  sub.addEventListener('input', () => {
    state.sub = sub.value;
    els.sub.textContent = state.sub;
    save();
  });
  font.addEventListener('change', () => {
    state.font = font.value;
    els.title.style.fontFamily = FONT_FAMILY[state.font];
    save();
  });
}

function panelBg() {
  currentPanel = 'bg';
  const body = openSheet('换背景', `
    <div class="field">
      <label>纯色背景（取自莫兰迪配色）</label>
      <div class="swatches" id="swatches">
        ${PALETTE.map(c => `<button class="sw" data-color="${c}" style="--c:${c}" aria-pressed="${!state.bg && state.bgColor === c}" title="${c}"></button>`).join('')}
      </div>
    </div>
    <div class="btnrow">
      <button class="btn coral" id="bgUp">上传背景照片</button>
      <button class="btn soft" id="bgReset">恢复默认</button>
    </div>
    <p class="note">上传的照片会整张铺满背景，并按明暗自动切换文字颜色；不上传时就是上面选中的纯色色块。</p>
    <div class="divider"></div>
    <div class="field">
      <label>当前背景</label>
      <img class="preview" id="bgPrev" src="${state.bg || ''}" alt="背景预览" style="${state.bg ? '' : 'display:none'}">
      <div id="colorPrev" style="height:72px;border-radius:10px;background:${state.bg ? 'transparent' : state.bgColor};${state.bg ? 'display:none' : ''}"></div>
    </div>
  `);
  body.querySelectorAll('.sw').forEach(sw => {
    sw.addEventListener('click', () => {
      state.bg = '';
      state.bgColor = sw.dataset.color;
      save();
      body.querySelectorAll('.sw').forEach(b => b.setAttribute('aria-pressed', String(b === sw)));
      body.querySelector('#bgPrev').style.display = 'none';
      const cp = body.querySelector('#colorPrev');
      cp.style.display = 'block';
      cp.style.background = state.bgColor;
      applyTheme();
    });
  });
  body.querySelector('#bgUp').addEventListener('click', () => els.fileBg.click());
  body.querySelector('#bgReset').addEventListener('click', () => {
    state.bg = '';
    state.bgColor = DEFAULT_COLOR;
    save();
    applyTheme();
    closeSheet();
    toast('已恢复默认纯色背景');
  });
}

function panelDanmaku() {
  currentPanel = 'danmaku';
  const items = state.marquee.slice(0, 4);
  while (items.length < 4) items.push('');
  const body = openSheet('胶片弹幕', `
    <p class="note" style="margin-top:0">这四段文字会在照片墙下方以浅色水印滚动，回车可以换行。</p>
    ${items.map((t, i) => `
      <div class="field">
        <label>第 ${i + 1} 段</label>
        <textarea class="textarea" data-mq="${i}" maxlength="24" style="min-height:56px">${escapeHtml(t)}</textarea>
      </div>`).join('')}
    <div class="field">
      <label>滚动速度</label>
      <div class="chips" id="speedChips">
        <button class="chip" data-speed="0.7" aria-pressed="${state.mqSpeed === 0.7}">慢</button>
        <button class="chip" data-speed="1" aria-pressed="${state.mqSpeed === 1}">中</button>
        <button class="chip" data-speed="1.6" aria-pressed="${state.mqSpeed === 1.6}">快</button>
      </div>
    </div>
  `);
  body.querySelectorAll('[data-mq]').forEach(ta => {
    ta.addEventListener('input', () => {
      const arr = state.marquee.slice(0, 4);
      while (arr.length < 4) arr.push('');
      arr[Number(ta.dataset.mq)] = ta.value;
      state.marquee = arr.filter(t => t.trim());
      renderMarquee();
      save();
    });
  });
  body.querySelectorAll('#speedChips .chip').forEach(chip => {
    chip.addEventListener('click', () => {
      state.mqSpeed = Number(chip.dataset.speed);
      body.querySelectorAll('#speedChips .chip').forEach(c => c.setAttribute('aria-pressed', String(c === chip)));
      renderMarquee();
      save();
    });
  });
}

function panelFx() {
  currentPanel = 'fx';
  const opts = [
    ['none', '无'],
    ['snow', '飘雪'],
    ['petal', '樱花'],
    ['leaf', '落叶'],
    ['bokeh', '光斑'],
    ['star', '星光'],
    ['firework', '烟花'],
    ['grain', '胶片颗粒'],
  ];
  const body = openSheet('特效', `
    <div class="chips" id="fxChips">
      ${opts.map(([k, l]) => `<button class="chip" data-fx="${k}" aria-pressed="${state.fx === k}">${l}</button>`).join('')}
    </div>
    <p class="note">特效覆盖在照片墙上层，不影响照片本身，合成图片时不包含粒子。</p>
  `);
  body.querySelectorAll('[data-fx]').forEach(chip => {
    chip.addEventListener('click', () => {
      setFx(chip.dataset.fx);
      body.querySelectorAll('[data-fx]').forEach(c => c.setAttribute('aria-pressed', String(c === chip)));
    });
  });
}

function panelMessages() {
  currentPanel = 'msg';
  const body = openSheet(`留言 · ${state.messages.length}/${CONFIG.maxMessages}`, `
    <div class="field">
      <input class="input" id="mName" maxlength="10" placeholder="昵称（可不填）">
    </div>
    <div class="field">
      <textarea class="textarea" id="mText" maxlength="120" style="min-height:64px" placeholder="写一句跨年祝福…"></textarea>
    </div>
    <div class="btnrow">
      <button class="btn coral" id="mSend">发布留言</button>
    </div>
    <div class="divider"></div>
    <div class="msg-list" id="mList"></div>
  `);
  renderMsgList(body);

  body.querySelector('#mSend').addEventListener('click', () => {
    const text = body.querySelector('#mText').value.trim();
    const name = body.querySelector('#mName').value.trim() || '匿名的朋友';
    if (!text) { toast('留言不能为空'); return; }
    if (state.messages.length >= CONFIG.maxMessages) { toast(`留言已达上限 ${CONFIG.maxMessages} 条`); return; }
    state.messages.push({ n: name.slice(0, 10), t: text, d: Date.now() });
    body.querySelector('#mText').value = '';
    save();
    updateMsgDot();
    renderMsgList(body);
    els.sheetTitle.textContent = `留言 · ${state.messages.length}/${CONFIG.maxMessages}`;
    toast('留言已发布');
  });

  body.addEventListener('click', e => {
    const btn = e.target.closest('[data-mdel]');
    if (!btn) return;
    state.messages.splice(Number(btn.dataset.mdel), 1);
    save();
    updateMsgDot();
    renderMsgList(body);
    els.sheetTitle.textContent = `留言 · ${state.messages.length}/${CONFIG.maxMessages}`;
  });
}

function renderMsgList(scope) {
  const list = scope.querySelector('#mList');
  if (!list) return;
  if (!state.messages.length) {
    list.innerHTML = '<p class="msg-empty">还没有留言，写下第一句祝福吧</p>';
    return;
  }
  list.innerHTML = state.messages.map((m, i) => {
    const t = new Date(m.d || Date.now());
    const time = `${t.getMonth() + 1}月${t.getDate()}日 ${pad(t.getHours())}:${pad(t.getMinutes())}`;
    return `<div class="msg"><header><b>${escapeHtml(m.n)}</b><time>${time}</time><button class="del" data-mdel="${i}" title="删除">删除</button></header><p>${escapeHtml(m.t)}</p></div>`;
  }).join('');
}

function panelList() {
  currentPanel = 'list';
  const body = openSheet('照片列表', `
    <div class="photolist" id="plist">
      ${Array.from({ length: SLOT_COUNT }, (_, i) => {
        const p = state.photos[i];
        return p && p.src
          ? `<button class="pitem" data-slot="${i}"><img src="${p.src}" alt="第 ${i + 1} 张"><span class="idx">${i + 1}</span></button>`
          : `<button class="pitem empty" data-slot="${i}">＋ ${i + 1}</button>`;
      }).join('')}
    </div>
    <div class="btnrow" style="margin-top:14px">
      <button class="btn coral" id="bulkUp">批量上传</button>
      <button class="btn soft" id="bulkClear">清空全部</button>
    </div>
    <p class="note">点任意格子可以单独选择、裁剪或删除该位置的照片。</p>
  `);
  body.querySelectorAll('[data-slot]').forEach(btn => {
    btn.addEventListener('click', () => openPhotoSheet(Number(btn.dataset.slot)));
  });
  body.querySelector('#bulkUp').addEventListener('click', () => {
    pendingSlot = null;
    els.filePhoto.click();
  });
  body.querySelector('#bulkClear').addEventListener('click', () => {
    state.photos = Array.from({ length: SLOT_COUNT }, () => null);
    save();
    state.photos.forEach((_, i) => updateCard(i));
    updateHint();
    closeSheet();
    toast('已清空照片');
  });
}

function panelManage() {
  currentPanel = 'manage';
  const body = openSheet('照片墙管理', `
    <div class="btnrow">
      <button class="btn soft" data-goto="bg">换背景</button>
      <button class="btn soft" data-goto="title">换标题</button>
      <button class="btn soft" data-goto="frame">定制相框</button>
    </div>
    <div class="btnrow" style="margin-top:10px">
      <button class="btn soft" data-goto="danmaku">胶片弹幕</button>
      <button class="btn soft" data-goto="music">换音乐</button>
      <button class="btn soft" data-goto="fx">特效</button>
    </div>
    <div class="divider"></div>
    <div class="btnrow">
      <button class="btn soft" id="expJson">导出工程 JSON</button>
      <button class="btn soft" id="impJson">导入工程 JSON</button>
    </div>
    <p class="note">导入 / 导出的是 <b>JSON 字符串</b>：导出的 <code>.json</code> 文件里就是一整段 JSON 文本，照片是其中的 dataURL；导入时选择这个 <code>.json</code> 文件即可还原。</p>
    <div class="btnrow" style="margin-top:10px">
      <button class="btn soft" id="demoFill">填充占位色块（预览）</button>
    </div>
    <div class="divider"></div>
    <div class="btnrow">
      <button class="btn danger" id="resetAll">恢复默认设置</button>
    </div>
  `);
  body.querySelectorAll('[data-goto]').forEach(btn => {
    btn.addEventListener('click', () => openPanel(btn.dataset.goto));
  });
  body.querySelector('#expJson').addEventListener('click', exportWallFile);
  body.querySelector('#impJson').addEventListener('click', () => els.fileJson.click());
  body.querySelector('#demoFill').addEventListener('click', fillDemo);
  body.querySelector('#resetAll').addEventListener('click', () => {
    state = defaultState();
    save();
    render();
    closeSheet();
    toast('已恢复默认设置');
  });
}

function fillDemo() {
  const colors = [
    ['#BADCEA', '#8289A2'], ['#9CC3DF', '#6B8E7A'], ['#E5E5E1', '#8289A2'],
    ['#6B8E7A', '#BADCEA'], ['#9CC3DF', '#E5E5E1'], ['#8289A2', '#9CC3DF'],
    ['#6B8E7A', '#E5E5E1'], ['#8289A2', '#BADCEA'], ['#9CC3DF', '#6B8E7A'],
    ['#E5E5E1', '#9CC3DF'], ['#BADCEA', '#6B8E7A'], ['#8289A2', '#E5E5E1'],
  ];
  for (let i = 0; i < SLOT_COUNT; i += 1) {
    if (state.photos[i] && state.photos[i].src) continue;
    const c = document.createElement('canvas');
    c.width = 280; c.height = 280;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 280, 280);
    g.addColorStop(0, colors[i % colors.length][0]);
    g.addColorStop(1, colors[i % colors.length][1]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 280, 280);
    ctx.globalAlpha = 0.16;
    ctx.fillStyle = '#fff';
    for (let k = 0; k < 8; k++) ctx.fillRect(k * 35, 0, 8, 280);
    state.photos[i] = { src: c.toDataURL('image/jpeg', 0.7), cap: DEFAULT_CAP };
    updateCard(i);
  }
  save();
  updateHint();
  closeSheet();
  toast('已填入占位色块');
}

/* -------------------------------- music ------------------------------- */

function canPlayUrl(url) {
  return new Promise(resolve => {
    const a = new Audio();
    let done = false;
    const finish = ok => {
      if (done) return;
      done = true;
      a.oncanplay = null;
      a.onerror = null;
      a.removeAttribute('src');
      resolve(ok);
    };
    a.oncanplay = () => finish(true);
    a.onerror = () => finish(false);
    a.src = url;
    setTimeout(() => finish(false), 2000);
  });
}

async function detectMusic() {
  for (const f of CONFIG.musicTracks) {
    const url = CONFIG.musicDir + f;
    if (await canPlayUrl(url)) {
      music.src = url;
      music.label = f;
      music.ready = true;
      music.custom = false;
      audio.src = url;
      return;
    }
  }
  music.ready = false;
}

function setMusicSource(url, label, custom) {
  music.src = url;
  music.label = label;
  music.custom = !!custom;
  music.ready = true;
  music.playing = false;
  audio.src = url;
  audio.load();
}

async function toggleMusic() {
  if (!music.src) { toast('没有找到可播放的音乐'); return; }
  if (music.playing) {
    audio.pause();
    music.playing = false;
    userPausedMusic = true;
  } else {
    try {
      await audio.play();
      music.playing = true;
      userPausedMusic = false;
    } catch (e) {
      toast('浏览器阻止了播放，请再点一次');
      return;
    }
  }
  if (currentPanel === 'music') panelMusic();
}

function panelMusic() {
  closeSheet();
  currentPanel = 'music';
  const status = music.ready ? (music.custom ? '本地音乐' : '已就绪') : '未找到';
  const body = openSheet('换音乐', `
    <div class="field">
      <label>music/ 目录中的曲目</label>
      <div class="track ${music.playing ? 'playing' : ''}" id="trackRow">
        <span class="t-name">${escapeHtml(music.label || 'bgm.mp3')}</span>
        <span class="t-tag">${status}</span>
        ${music.playing ? '<span class="eq"><i></i><i></i><i></i></span>' : ''}
      </div>
      <p class="note">点击曲目播放 / 暂停，音乐默认循环。</p>
    </div>
    <div class="btnrow">
      <button class="btn soft" id="pickMusic">上传本地音乐</button>
    </div>
    <div class="divider"></div>
    <div class="row">
      <span>音量</span>
      <input type="range" id="volRange" min="0" max="100" value="${Math.round(audio.volume * 100)}">
      <span id="volVal">${Math.round(audio.volume * 100)}</span>
    </div>
    <p class="note">把音乐文件命名为 bgm.mp3 放入 music/ 目录，网页打开时会直接读取并播放（首次需点击一次页面）。上传的音乐只在本次打开有效。</p>
  `);
  body.querySelector('#trackRow').addEventListener('click', toggleMusic);
  body.querySelector('#pickMusic').addEventListener('click', () => els.fileMusic.click());
  const vol = body.querySelector('#volRange');
  vol.addEventListener('input', () => {
    audio.volume = Number(vol.value) / 100;
    body.querySelector('#volVal').textContent = vol.value;
  });
}

/* -------------------------------- share ------------------------------- */

const b64u = {
  enc(bytes) {
    let s = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      s += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  },
  dec(str) {
    const s = str.replace(/-/g, '+').replace(/_/g, '/');
    const bin = atob(s);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  },
};

async function pack(text) {
  const data = new TextEncoder().encode(text);
  if (!('CompressionStream' in window)) return 'j' + b64u.enc(data);
  const stream = new Blob([data]).stream().pipeThrough(new CompressionStream('gzip'));
  const buf = new Uint8Array(await new Response(stream).arrayBuffer());
  return 'z' + b64u.enc(buf);
}

async function unpack(payload) {
  const kind = payload[0];
  const raw = b64u.dec(payload.slice(1));
  if (kind === 'j') return new TextDecoder().decode(raw);
  const stream = new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'));
  return new Response(stream).text();
}

async function buildShareData(withPhotos) {
  const photos = [];
  for (const p of state.photos) {
    if (!p || !p.src) { photos.push(null); continue; }
    if (!withPhotos) { photos.push({ c: p.cap }); continue; }
    photos.push({ s: await shrinkDataUrl(p.src, CONFIG.sharePhotoSide, CONFIG.sharePhotoQuality), c: p.cap });
  }
  let bg = '';
  if (state.bg && withPhotos) bg = await shrinkDataUrl(state.bg, 720, 0.6);
  return {
    v: 3,
    t: state.title,
    s: state.sub,
    f: state.frame,
    l: state.layout,
    fo: state.font,
    cd: state.countdown ? 1 : 0,
    fx: state.fx,
    m: state.marquee,
    sp: state.mqSpeed,
    bc: state.bgColor,
    msg: state.messages.slice(0, CONFIG.maxMessages).map(m => ({ n: m.n, t: m.t, d: m.d })),
    ph: photos,
    bg,
  };
}

async function shareLink(withPhotos) {
  if (location.protocol === 'file:') {
    toast('本地文件模式无法生成分享链接，请部署到 GitHub Pages 后再用');
    return;
  }
  const data = await buildShareData(withPhotos);
  const payload = await pack(JSON.stringify(data));
  const url = `${location.origin}${location.pathname}#s=${payload}`;
  const ok = await copyText(url);
  const kb = (url.length / 1024).toFixed(1);
  if (!ok) { toast('复制失败，请手动复制地址栏链接'); return; }
  toast(`分享链接已复制（${kb} KB）${withPhotos ? '' : ' · 不含照片'}`);
  if (withPhotos && url.length > CONFIG.maxShareLength) {
    toast(`链接较长（${kb} KB），部分聊天软件可能截断，建议改用短链或直接发送图片`);
  }
}

function panelShare() {
  currentPanel = 'share';
  const filled = state.photos.filter(p => p && p.src).length;
  const body = openSheet('分享照片墙', `
    <p class="note" style="margin-top:0">对方打开链接会看到同一面照片墙${filled ? `（${filled} 张照片）` : ''}，也可以继续修改并再次分享。</p>
    <div class="btnrow">
      <button class="btn coral" id="shFull">复制完整链接</button>
    </div>
    <div class="btnrow" style="margin-top:10px">
      <button class="btn soft" id="shLite">复制短链接（不含照片）</button>
    </div>
    <div class="divider"></div>
    <div class="btnrow">
      <button class="btn soft" id="shWall">导出墙文件 JSON</button>
      <button class="btn soft" id="shImg">先合成图片</button>
    </div>
    <p class="note">照片会压缩成缩略图写进链接，照片越多链接越长。被聊天软件截断时，可以把墙文件 JSON 放进仓库，用 <b>?w=墙文件路径</b> 生成永久短链。</p>
  `);
  body.querySelector('#shFull').addEventListener('click', () => shareLink(true));
  body.querySelector('#shLite').addEventListener('click', () => shareLink(false));
  body.querySelector('#shImg').addEventListener('click', () => compose());
  body.querySelector('#shWall').addEventListener('click', exportWallFile);
}

function exportWallFile() {
  const data = {
    v: 3,
    t: state.title,
    s: state.sub,
    f: state.frame,
    l: state.layout,
    fo: state.font,
    cd: state.countdown ? 1 : 0,
    fx: state.fx,
    m: state.marquee,
    sp: state.mqSpeed,
    bc: state.bgColor,
    msg: state.messages,
    bg: state.bg,
    ph: state.photos.map(p => (p && p.src ? { s: p.src, c: p.cap } : null)),
  };
  const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const name = 'wall-' + new Date().toISOString().slice(0, 10) + '.json';
  download(url, name);
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  toast(`已导出 ${name}（JSON），放进仓库 walls/ 即可用 ?w=walls/${name} 分享`);
}

async function loadFromHash() {
  const m = location.hash.match(/^#s=(.+)$/);
  if (!m) return;
  try {
    const json = await unpack(m[1]);
    applyShareData(JSON.parse(json));
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* ignore */ }
    toast('已载入分享的照片墙');
  } catch (e) {
    toast('分享链接解析失败');
  }
}

async function loadFromQuery() {
  const target = new URLSearchParams(location.search).get('w');
  if (!target) return false;
  try {
    const res = await fetch(target, { cache: 'no-store' });
    if (!res.ok) throw new Error(String(res.status));
    applyShareData(JSON.parse(await res.text()));
    toast('已载入 ' + decodeURIComponent(target.split('/').pop()));
    return true;
  } catch (e) {
    toast('墙文件读取失败：' + target);
    return false;
  }
}

function applyShareData(d) {
  const next = defaultState();
  if (typeof d.t === 'string') next.title = d.t;
  if (typeof d.s === 'string') next.sub = d.s;
  if (FRAMES.some(f => f[0] === d.f)) next.frame = d.f;
  if (LAYOUTS[d.l]) next.layout = d.l;
  if (FONT_FAMILY[d.fo]) next.font = d.fo;
  next.countdown = !!d.cd;
  next.fx = d.fx || 'none';
  if (Array.isArray(d.m)) next.marquee = d.m.filter(t => typeof t === 'string');
  if (d.sp) next.mqSpeed = Number(d.sp) || 1;
  if (/^#[0-9a-f]{6}$/i.test(d.bc || '')) next.bgColor = d.bc;
  if (Array.isArray(d.msg)) next.messages = d.msg.slice(0, CONFIG.maxMessages);
  next.bg = typeof d.bg === 'string' ? d.bg : '';
  if (Array.isArray(d.ph)) {
    next.photos = Array.from({ length: SLOT_COUNT }, (_, i) => {
      const p = d.ph[i];
      if (!p) return null;
      return { src: p.s || '', cap: p.c || DEFAULT_CAP };
    });
  }
  state = next;
  save();
  render();
}

/* ------------------------------- compose ------------------------------ */

function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function drawCover(ctx, img, dx, dy, dw, dh) {
  const ir = img.width / img.height;
  const dr = dw / dh;
  let sx, sy, sw, sh;
  if (ir > dr) { sh = img.height; sw = sh * dr; sx = (img.width - sw) / 2; sy = 0; }
  else { sw = img.width; sh = sw / dr; sx = 0; sy = (img.height - sh) / 2; }
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
}

function drawSpacedText(ctx, text, cx, y, spacing) {
  const chars = [...text];
  const widths = chars.map(c => ctx.measureText(c).width);
  const total = widths.reduce((a, b) => a + b, 0) + spacing * (chars.length - 1);
  const prev = ctx.textAlign;
  ctx.textAlign = 'left';
  let x = cx - total / 2;
  chars.forEach((c, i) => {
    ctx.fillText(c, x, y);
    x += widths[i] + spacing;
  });
  ctx.textAlign = prev;
}

function frameGeom(frame, w) {
  if (frame === 'bare') return { pad: 0, capH: 0 };
  if (frame === 'film') return { pad: Math.round(w * 0.035), capH: Math.round(w * 0.15) };
  return { pad: 0, capH: Math.round(w * 0.185) };
}

async function renderWallCanvas() {
  const W = 1080;
  const stageRatio = (LAYOUTS[state.layout] || LAYOUTS.heart).stage || 0.80;
  const stageH = Math.round(W * stageRatio);
  const headH = Math.round(W * (state.countdown ? 0.40 : 0.34));
  const filmH = Math.round(W * 0.264);
  const filmOverlap = state.layout === 'heart' ? Math.round(W * 0.10) : Math.round(W * 0.02);
  const filmTop = headH + stageH - filmOverlap;
  const tailH = Math.round(W * 0.08);
  const H = filmTop + filmH + tailH;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');

  const dark = document.body.classList.contains('on-dark');
  const txtColor = dark ? '#ffffff' : '#22405B';
  const dimColor = dark ? 'rgba(255,255,255,.84)' : 'rgba(34,64,91,.8)';

  if (state.bg) {
    try {
      const bg = await loadImage(state.bg);
      drawCover(ctx, bg, 0, 0, W, H);
    } catch (e) {
      ctx.fillStyle = '#2c3a2c';
      ctx.fillRect(0, 0, W, H);
    }
    const veil = ctx.createLinearGradient(0, 0, 0, H);
    veil.addColorStop(0, 'rgba(6,12,6,.74)');
    veil.addColorStop(0.2, 'rgba(6,12,6,.34)');
    veil.addColorStop(0.52, 'rgba(6,12,6,.22)');
    veil.addColorStop(0.78, 'rgba(6,12,6,.5)');
    veil.addColorStop(1, 'rgba(6,12,6,.84)');
    ctx.fillStyle = veil;
    ctx.fillRect(0, 0, W, H);
  } else {
    ctx.fillStyle = state.bgColor || DEFAULT_COLOR;
    ctx.fillRect(0, 0, W, H);
  }

  const titleLines = String(state.title || '').split('\n').slice(0, 3);
  const titleSize = Math.round(W * 0.112);
  if (document.fonts && document.fonts.load) {
    try {
      await Promise.race([
        document.fonts.load(`700 ${titleSize}px ${FONT_FAMILY[state.font]}`, state.title || '2027'),
        new Promise(res => setTimeout(res, 2500)),
      ]);
    } catch (e) { /* fallback to system font */ }
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const titleTop = Math.round(headH * (state.countdown ? 0.14 : 0.16));
  titleLines.forEach((line, i) => {
    const fs = i === 0 ? titleSize * 1.12 : titleSize;
    ctx.font = `700 ${fs}px ${FONT_FAMILY[state.font]}`;
    if (dark) {
      ctx.shadowColor = 'rgba(0,0,0,.55)';
      ctx.shadowBlur = fs * 0.18;
    }
    ctx.fillStyle = txtColor;
    ctx.fillText(line, W / 2, titleTop + i * fs * 0.98 + fs * 0.55);
    ctx.shadowBlur = 0;
  });

  const subSize = Math.round(W * 0.029);
  const subY = titleTop + titleLines.length * titleSize * 0.98 + subSize * 1.5;
  ctx.font = `400 ${subSize}px "Songti SC","STSong",serif`;
  ctx.fillStyle = dimColor;
  drawSpacedText(ctx, state.sub || '', W / 2, subY, subSize * 0.36);

  if (state.countdown) {
    const target = new Date(CONFIG.countdownTarget).getTime();
    const left = Math.max(0, target - Date.now());
    const day = Math.floor(left / 86400000);
    const hh = Math.floor(left % 86400000 / 3600000);
    const mm = Math.floor(left % 3600000 / 60000);
    const ss = Math.floor(left % 60000 / 1000);
    const label = left > 0 ? `距 2027 还有 ${day} 天 ${pad(hh)}:${pad(mm)}:${pad(ss)}` : '新年快乐';
    ctx.font = `500 ${Math.round(W * 0.026)}px ${FONT_FAMILY.sans}`;
    ctx.fillStyle = dimColor;
    ctx.fillText(label, W / 2, subY + subSize * 1.65);
  }

  /* Layer 3: 35mm 胶片带（位于照片墙下方图层，底尖照片压在其上） */
  const filmBodyColor = dark ? 'rgba(255,255,255,0.24)' : 'rgba(34,64,91,0.14)';
  const filmWinColor = dark ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.08)';
  const filmTxtColor = dark ? 'rgba(255,255,255,0.46)' : 'rgba(34,64,91,0.36)';
  const railH = Math.round(filmH * 0.163);
  const winH = filmH - railH * 2;
  const frameCount = 4;
  const frameW = W / frameCount;
  const divW = Math.round(W * 0.011);

  const fCanvas = document.createElement('canvas');
  fCanvas.width = W;
  fCanvas.height = filmH;
  const fCtx = fCanvas.getContext('2d');
  fCtx.fillStyle = filmBodyColor;
  fCtx.fillRect(0, 0, W, railH);
  fCtx.fillRect(0, filmH - railH, W, railH);
  for (let fi = 1; fi < frameCount; fi++) {
    fCtx.fillRect(Math.round(fi * frameW - divW / 2), railH, divW, winH);
  }
  const pitch = W * 0.026;
  const holeW = W * 0.014;
  const holeH = W * 0.024;
  const holeMargin = W * 0.012;
  fCtx.globalCompositeOperation = 'destination-out';
  fCtx.fillStyle = '#000';
  for (let x = (pitch - holeW) / 2; x < W; x += pitch) {
    roundRect(fCtx, x, holeMargin, holeW, holeH, holeW * 0.2);
    fCtx.fill();
    roundRect(fCtx, x, filmH - holeMargin - holeH, holeW, holeH, holeW * 0.2);
    fCtx.fill();
  }
  fCtx.globalCompositeOperation = 'source-over';
  ctx.drawImage(fCanvas, 0, filmTop);

  const rawItems = (state.marquee || []).filter(t => String(t).trim());
  const mqList = rawItems.length ? rawItems : ['照片墙'];
  for (let fi = 0; fi < frameCount; fi++) {
    const leftEdge = fi === 0 ? 0 : Math.round(fi * frameW + divW / 2);
    const rightEdge = fi === frameCount - 1 ? W : Math.round((fi + 1) * frameW - divW / 2);
    const innerW = rightEdge - leftEdge;
    ctx.fillStyle = filmWinColor;
    ctx.fillRect(leftEdge, filmTop + railH, innerW, winH);

    const text = String(mqList[fi % mqList.length]);
    const lines = text.split('\n');
    const fs = Math.round(marqueeFontCqw(text) / 100 * W);
    const lh = fs * 1.24;
    ctx.font = `600 ${fs}px "Songti SC","STSong",serif`;
    ctx.fillStyle = filmTxtColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const startY = filmTop + railH + winH / 2 - (lines.length - 1) * lh / 2;
    lines.forEach((line, li) => {
      drawSpacedText(ctx, line.trim(), leftEdge + innerW / 2, startY + li * lh, fs * 0.08);
    });
  }

  /* Layer 4: 照片墙（在胶片带之上绘制） */
  const photos = await Promise.all(state.photos.map(p => {
    if (!p || !p.src) return Promise.resolve(null);
    return loadImage(p.src).catch(() => null);
  }));

  const stageY = headH;
  const isBare = state.frame === 'bare';
  const items = slots().map((s, i) => ({ s, i })).sort((a, b) => a.s.z - b.s.z);
  for (const { s, i } of items) {
    const w = Math.round(W * s.w / 100);
    const geo = frameGeom(state.frame, w);
    const h = s.h ? Math.round(stageH * s.h / 100) : w + geo.capH;
    const cx = (s.x / 100) * W + w / 2;
    const cy = stageY + (s.y / 100) * stageH + h / 2;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(s.r * Math.PI / 180);

    if (isBare) {
      ctx.shadowColor = dark ? 'rgba(0,0,0,.46)' : 'rgba(45,80,110,.28)';
      ctx.shadowBlur = w * 0.14;
      ctx.shadowOffsetY = w * 0.045;
      if (photos[i]) {
        drawCover(ctx, photos[i], -w / 2, -h / 2, w, h);
      } else {
        ctx.fillStyle = dark ? 'rgba(255,255,255,.14)' : 'rgba(255,255,255,.52)';
        roundRect(ctx, -w / 2, -h / 2, w, h, Math.max(2, w * 0.012));
        ctx.fill();
      }
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      if (!photos[i]) {
        ctx.setLineDash([w * 0.03, w * 0.025]);
        ctx.strokeStyle = dark ? 'rgba(255,255,255,.45)' : 'rgba(96,106,92,.6)';
        ctx.lineWidth = Math.max(1, w * 0.007);
        ctx.strokeRect(-w / 2 + w * 0.06, -h / 2 + Math.min(w, h) * 0.06, w * 0.88, h - Math.min(w, h) * 0.12);
        ctx.setLineDash([]);
        ctx.fillStyle = dark ? 'rgba(255,255,255,.6)' : 'rgba(120,128,112,.8)';
        ctx.font = `${Math.round(Math.min(w, h) * 0.22)}px "Songti SC",serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('＋', 0, 0);
      }
      ctx.restore();
      continue;
    }

    ctx.shadowColor = dark ? 'rgba(0,0,0,.4)' : 'rgba(45,80,110,.22)';
    ctx.shadowBlur = w * 0.16;
    ctx.shadowOffsetY = w * 0.05;
    ctx.fillStyle = state.frame === 'black' || state.frame === 'film' ? '#191917' : '#fdfbf4';
    roundRect(ctx, -w / 2, -h / 2, w, h, state.frame === 'round' ? w * 0.07 : 2);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    const capH = s.h ? Math.min(geo.capH, Math.round(h * 0.22)) : geo.capH;
    const pw = w - geo.pad * 2;
    const phH = Math.max(8, h - geo.pad * 2 - capH);
    const px = -pw / 2;
    const py = -h / 2 + geo.pad;
    ctx.save();
    ctx.beginPath();
    roundRect(ctx, px, py, pw, phH, state.frame === 'round' ? w * 0.05 : 1);
    ctx.clip();
    if (photos[i]) {
      drawCover(ctx, photos[i], px, py, pw, phH);
    } else {
      ctx.fillStyle = '#efebdf';
      ctx.fillRect(px, py, pw, phH);
      ctx.setLineDash([w * 0.03, w * 0.025]);
      ctx.strokeStyle = 'rgba(96,106,92,.65)';
      ctx.lineWidth = Math.max(1, w * 0.008);
      ctx.strokeRect(px + pw * 0.07, py + phH * 0.07, pw * 0.86, phH * 0.86);
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(120,128,112,.8)';
      ctx.font = `${Math.round(Math.min(pw, phH) * 0.22)}px "Songti SC",serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('＋', 0, py + phH / 2);
    }
    ctx.restore();

    if (capH > 0) {
      const capText = (photos[i] ? '' : '＋ ') + ((state.photos[i] && state.photos[i].cap) || DEFAULT_CAP);
      const fs = Math.min(Math.round(w * 0.062), Math.round(capH * 0.56));
      ctx.font = `600 ${fs}px ${FONT_FAMILY.sans}`;
      ctx.fillStyle = state.frame === 'black' || state.frame === 'film' ? 'rgba(232,227,214,.92)' : '#4a4a44';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      drawSpacedText(ctx, capText, 0, h / 2 - capH * 0.45, fs * 0.12);
    }
    ctx.restore();
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `400 ${Math.round(W * 0.021)}px ${FONT_FAMILY.sans}`;
  ctx.fillStyle = dimColor;
  ctx.globalAlpha = 0.7;
  ctx.fillText('2027 · 一起跨年吧', W / 2, H - tailH * 0.5);
  ctx.globalAlpha = 1;

  return c;
}

async function compose() {
  closeSheet();
  toast('正在合成…');
  try {
    const canvas = await renderWallCanvas();
    const url = canvas.toDataURL('image/png');
    const body = openSheet('照片墙已合成', `
      <img class="preview" src="${url}" alt="照片墙合成预览">
      <p class="note">${canvas.width}×${canvas.height} · PNG</p>
      <div class="btnrow" style="margin-top:12px">
        <button class="btn coral" id="dlPng">保存图片</button>
        <button class="btn soft" id="dlVideo">生成视频</button>
      </div>
      <div class="btnrow" style="margin-top:10px">
        <button class="btn soft" id="dlShare">分享链接</button>
      </div>
    `);
    body.querySelector('#dlPng').addEventListener('click', () => {
      download(url, 'photo-wall-2027.png');
      toast('图片已保存');
    });
    body.querySelector('#dlVideo').addEventListener('click', () => exportVideo(canvas));
    body.querySelector('#dlShare').addEventListener('click', () => openPanel('share'));
  } catch (e) {
    toast('合成失败，请重试');
  }
}

async function exportVideo(base) {
  const probe = document.createElement('canvas');
  if (!window.MediaRecorder || typeof probe.captureStream !== 'function') {
    toast('当前浏览器不支持视频导出，建议用 Chrome / Edge');
    return;
  }
  toast('正在录制 9 秒视频…');
  const out = document.createElement('canvas');
  out.width = base.width;
  out.height = base.height;
  const ctx = out.getContext('2d');
  const stream = out.captureStream(30);
  const mime = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm']
    .find(m => MediaRecorder.isTypeSupported(m)) || '';
  let rec;
  try {
    rec = new MediaRecorder(stream, mime ? { mimeType: mime, videoBitsPerSecond: 6000000 } : undefined);
  } catch (e) {
    toast('视频录制初始化失败');
    return;
  }
  const chunks = [];
  rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
  const stopped = new Promise(res => { rec.onstop = res; });
  rec.start();

  const dur = 9000;
  const t0 = performance.now();
  await new Promise(resolve => {
    const frame = () => {
      const t = (performance.now() - t0) / dur;
      if (t >= 1) { resolve(); return; }
      const zoom = 1 + 0.05 * Math.sin(Math.PI * t);
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, out.width, out.height);
      ctx.save();
      ctx.translate(out.width / 2, out.height / 2);
      ctx.scale(zoom, zoom);
      ctx.globalAlpha = Math.max(0, Math.min(1, Math.min(t / 0.12, (1 - t) / 0.08)));
      ctx.drawImage(base, -out.width / 2, -out.height / 2, out.width, out.height);
      ctx.restore();
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  });
  rec.stop();
  await stopped;
  if (!chunks.length) { toast('视频生成失败'); return; }
  const blob = new Blob(chunks, { type: 'video/webm' });
  const url = URL.createObjectURL(blob);
  download(url, 'photo-wall-2027.webm');
  setTimeout(() => URL.revokeObjectURL(url), 10000);
  toast('视频已保存（WebM）');
}

/* --------------------------------- init ------------------------------- */

function bindUI() {
  document.querySelectorAll('[data-panel]').forEach(btn => {
    btn.addEventListener('click', () => openPanel(btn.dataset.panel));
  });
  els.btnShareTop.addEventListener('click', () => openPanel('share'));
  els.sheetClose.addEventListener('click', closeSheet);
  els.mask.addEventListener('click', e => { if (e.target === els.mask) closeSheet(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });

  els.switchCd.addEventListener('click', () => {
    state.countdown = !state.countdown;
    els.switchCd.setAttribute('aria-checked', String(state.countdown));
    els.countdown.hidden = !state.countdown;
    tickCountdown();
    save();
  });

  els.btnUpload.addEventListener('click', () => { pendingSlot = null; els.filePhoto.click(); });
  els.btnCompose.addEventListener('click', compose);

  els.filePhoto.addEventListener('change', async e => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (!files.length) return;
    const target = pendingSlot;
    pendingSlot = null;
    if (target !== null) {
      try {
        const src = await fileToDataUrl(files[0], CONFIG.photoMax, CONFIG.photoQuality);
        openCrop(src, target);
      } catch (err) {
        toast('这张图片无法读取，换一张试试');
      }
      return;
    }
    const empty = state.photos.map((p, i) => (p && p.src ? -1 : i)).filter(i => i >= 0);
    if (!empty.length) { toast(`${SLOT_COUNT} 个格子已经拼满`); return; }
    let done = 0;
    for (const file of files) {
      if (done >= empty.length) break;
      try {
        const raw = await fileToDataUrl(file, CONFIG.photoMax, CONFIG.photoQuality);
        const src = await squareCrop(raw, CONFIG.cropSide);
        const idx = empty[done];
        state.photos[idx] = { src, cap: DEFAULT_CAP };
        updateCard(idx);
        done++;
      } catch (err) { /* skip unreadable */ }
    }
    save();
    updateHint();
    toast(done ? `已上传 ${done} 张照片，点照片可再裁剪` : '照片读取失败，请换格式再试');
  });

  els.fileBg.addEventListener('change', async e => {
    const file = (e.target.files || [])[0];
    e.target.value = '';
    if (!file) return;
    try {
      const src = await fileToDataUrl(file, 1440, 0.82);
      state.bg = src;
      save();
      await applyTheme();
      const prev = els.sheetBody.querySelector('#bgPrev');
      if (prev) {
        prev.src = src;
        prev.style.display = '';
        const cp = els.sheetBody.querySelector('#colorPrev');
        if (cp) cp.style.display = 'none';
      }
      toast('背景已更换');
    } catch (err) {
      toast('背景图读取失败');
    }
  });

  els.fileMusic.addEventListener('change', async e => {
    const file = (e.target.files || [])[0];
    e.target.value = '';
    if (!file) return;
    const url = URL.createObjectURL(file);
    setMusicSource(url, file.name.replace(/\.[^.]+$/, ''), true);
    try {
      await audio.play();
      music.playing = true;
    } catch (err) {
      toast('音乐已载入，点一下播放按钮开始');
    }
    if (currentPanel === 'music') panelMusic();
    toast('已载入本地音乐');
  });

  els.fileJson.addEventListener('change', async e => {
    const file = (e.target.files || [])[0];
    e.target.value = '';
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (data && data.ph && !data.photos) applyShareData(data);
      else {
        state = normalize(data);
        save();
        render();
      }
      closeSheet();
      toast('工程已导入');
    } catch (err) {
      toast('工程文件不是有效的 JSON');
    }
  });

  audio.addEventListener('pause', () => { music.playing = false; });
  audio.addEventListener('play', () => { music.playing = true; });

  document.addEventListener('pointerdown', () => {
    if (musicTried || userPausedMusic) return;
    if (!music.ready) return;
    musicTried = true;
    audio.play().then(() => { music.playing = true; }).catch(() => {});
  }, { passive: true });
}

async function init() {
  els.bgImg = $('#bgImg');
  els.title = $('#wallTitle');
  els.sub = $('#wallSub');
  els.countdown = $('#countdown');
  els.cdTime = $('#cdTime');
  els.stage = $('#stage');
  els.mqTrack = $('#mqTrack');
  els.film = $('.film');
  els.hint = $('#hint');
  els.msgDot = $('#msgDot');
  els.switchCd = $('#switchCd');
  els.fx = $('#fx');
  els.btnShareTop = $('#btnShareTop');
  els.btnUpload = $('#btnUpload');
  els.btnCompose = $('#btnCompose');
  els.mask = $('#mask');
  els.sheetTitle = $('#sheetTitle');
  els.sheetBody = $('#sheetBody');
  els.sheetClose = $('#sheetClose');
  els.toast = $('#toast');
  els.filePhoto = $('#filePhoto');
  els.fileBg = $('#fileBg');
  els.fileMusic = $('#fileMusic');
  els.fileJson = $('#fileJson');

  load();
  buildCards();
  bindUI();
  render();
  initFx();
  setInterval(tickCountdown, 1000);
  await loadFromQuery();
  await loadFromHash();
  render();
  window.addEventListener('hashchange', () => {
    if (location.hash.startsWith('#s=')) loadFromHash();
  });
  detectMusic();
}

init();
})();
