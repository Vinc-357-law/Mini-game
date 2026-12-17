// Game 1 — "Con của tương lai": Bé Linh chọn nghề gì?
// Khách quét mã QR (Google Form) đoán nghề. Chủ tiệc bấm 1 nút: vòng sáng chạy quanh các ô nghề,
// chậm dần rồi dừng ở nghề tương lai của bé (ngẫu nhiên) → công bố + người đoán đúng → lưu thẻ kỷ niệm.
import * as store from './storage.js';
import { sfx } from './audio.js';
import { kidSVG, frameSVG, svgToImage } from './art.js';
import { addPhoto, allPhotos, deletePhoto, countPhotos } from './db.js';
import { makeZip } from './zip.js';
import * as form from './form.js';
import { $, $$, el, esc, toast, download, sleep, randInt } from './ui.js';

const W = 1600, H = 1200;
const POLL_MS = 8000;

let root;
let active = false;
let spinning = false;
let pollTimer = 0;
let votes = null;          // { votes: [{ name, career }], total } đọc từ Google Sheet
let voteError = '';
let result = null;         // nghề vừa gacha ra { name, emoji, key }
let saved = false;
let frameImg = null;
let albumUrls = [];
let photos = [];
// slideshow
let ssIdx = 0, ssTimer = 0, ssPaused = false, ssFront = 0;

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const babyGender = () => (store.settings().babyGender === 'boy' ? 'boy' : 'girl');

export function init(section) {
  root = section;
  root.innerHTML = '';
  root.appendChild(el(`
    <div class="g1">
      <div class="g1-step g1-main" data-step="main">
        <aside class="g1-side">
          <h2 class="screen-title">Con của tương lai</h2>
          <div class="qr-card">
            <p class="qr-title">Quét mã đoán xem<br><b class="qr-baby"></b> sẽ làm nghề gì!</p>
            <div class="qr-box"></div>
            <p class="qr-link"></p>
            <p class="qr-count"></p>
          </div>
          <button class="btn btn-primary btn-lg gacha-btn" data-act="gacha" data-primary>🎁 <span class="gacha-label"></span></button>
          <button class="btn btn-ghost btn-sm album-btn" data-act="album">
            <svg viewBox="0 0 24 24" class="ico"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 8l1.5 3 3.3.5-2.4 2.3.6 3.2-3-1.6-3 1.6.6-3.2-2.4-2.3 3.3-.5z"/></svg>
            Album thẻ · <b class="album-count">0</b>
          </button>
        </aside>
        <div class="job-grid"></div>
      </div>

      <div class="g1-step g1-reveal" data-step="reveal" hidden>
        <div class="rv-wrap">
          <div class="rv-kid"></div>
          <div class="rv-info">
            <p class="rv-kicker"></p>
            <h2 class="rv-career"></h2>
            <p class="rv-stat"></p>
            <div class="rv-names"></div>
            <div class="rv-actions">
              <button class="btn btn-primary btn-lg" data-act="save">💾 Lưu thẻ kỷ niệm</button>
              <button class="btn btn-ghost" data-act="back">↻ Quay lại</button>
            </div>
          </div>
        </div>
      </div>

      <div class="g1-step" data-step="album" hidden>
        <div class="g1-head">
          <div>
            <h2 class="screen-title">Album “Con của tương lai”</h2>
            <p class="screen-sub album-sub"></p>
          </div>
          <div class="g1-actions">
            <button class="btn btn-ghost" data-act="back">
              <svg viewBox="0 0 24 24" class="ico"><path d="M15 5l-7 7 7 7"/></svg> Quay lại
            </button>
            <button class="btn btn-ghost" data-act="zip">
              <svg viewBox="0 0 24 24" class="ico"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg> Tải cả bộ
            </button>
            <button class="btn btn-primary" data-act="slideshow" data-primary>
              <svg viewBox="0 0 24 24" class="ico"><path d="M7 5l12 7-12 7z"/></svg> Trình chiếu
            </button>
          </div>
        </div>
        <div class="album-grid"></div>
      </div>

      <div class="slideshow" hidden>
        <img class="ss-img" alt=""><img class="ss-img" alt="">
        <div class="ss-bar">
          <button class="icon-btn" data-act="ss-prev" title="Thẻ trước"><svg viewBox="0 0 24 24" class="ico"><path d="M15 5l-7 7 7 7"/></svg></button>
          <button class="icon-btn" data-act="ss-pause" data-primary title="Tạm dừng / tiếp tục (Space)"><svg viewBox="0 0 24 24" class="ico ss-ico-pause"><path d="M8 5v14M16 5v14"/></svg><svg viewBox="0 0 24 24" class="ico ss-ico-play"><path d="M7 5l12 7-12 7z"/></svg></button>
          <button class="icon-btn" data-act="ss-next" title="Thẻ sau"><svg viewBox="0 0 24 24" class="ico"><path d="M9 5l7 7-7 7"/></svg></button>
          <span class="ss-count"></span>
          <button class="icon-btn" data-act="ss-close" title="Đóng (Esc)"><svg viewBox="0 0 24 24" class="ico"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
        </div>
      </div>
    </div>`));

  root.addEventListener('click', onClick);
  svgToImage(frameSVG()).then((img) => { frameImg = img; });
}

export function enter() {
  active = true;
  root.querySelector('.g1-main').classList.remove('spinning');
  $$('.job', root).forEach((t) => t.classList.remove('lit', 'win'));
  renderMain();
  showStep('main');
  refreshCount();
  poll();
}

export function leave() {
  active = false;
  spinning = false;
  clearTimeout(pollTimer);
  closeSlideshow();
}

export function onEsc() {
  if (!$('.slideshow', root).hidden) { closeSlideshow(); return true; }
  if (spinning) return true;                         // đang quay thì không thoát ngang
  if (!$('[data-step="main"]', root).hidden) return false;
  backToMain();
  return true;
}

// ---------------------------------------------------------
function onClick(e) {
  const btn = e.target.closest('[data-act]');
  if (!btn || btn.disabled) return;
  ({
    gacha,
    album: openAlbum,
    back: backToMain,
    save: saveCard,
    zip: downloadAll,
    slideshow: openSlideshow,
    'ss-prev': () => ssGo(ssIdx - 1),
    'ss-next': () => ssGo(ssIdx + 1),
    'ss-pause': toggleSsPause,
    'ss-close': closeSlideshow,
    'dl-one': () => downloadOne(Number(btn.dataset.id)),
    'del-one': () => removeOne(Number(btn.dataset.id)),
  })[btn.dataset.act]?.();
}

function showStep(name) {
  $$('.g1-step', root).forEach((s) => { s.hidden = s.dataset.step !== name; });
}

function backToMain() {
  $$('.job', root).forEach((t) => t.classList.remove('lit', 'win'));
  showStep('main');
  refreshCount();
}

// ---------------- Màn chính: QR + lưới nghề ----------------
const gridCols = (n) => (n <= 4 ? n : n <= 6 ? 3 : n <= 16 ? 4 : n <= 25 ? 5 : 6);

function renderMain() {
  const phrase = store.babyPhrase();
  $('.qr-baby', root).textContent = phrase;
  $('.gacha-label', root).textContent = `${cap(phrase)} chọn nghề gì?`;
  // Mã QR tới Google Form
  const box = $('.qr-box', root);
  const link = form.hasForm() ? form.formUrl() : '';
  if (box.dataset.url !== link) {
    box.dataset.url = link;
    box.classList.toggle('empty', !link);
    box.innerHTML = link
      ? (form.qrSVG(link) || '<p>Không tạo được mã QR</p>')
      : '<div class="qr-empty"><b>Chưa có link Google Form</b><span>Vào Cài đặt ⚙ → "Google Form (Game 1)" để dán link.</span></div>';
  }
  $('.qr-link', root).textContent = link.replace(/^https?:\/\//, '');
  // Lưới nghề: mỗi ô là bé mặc đồ nghề đó
  const list = store.careers();
  const grid = $('.job-grid', root);
  const sig = `${list.map((c) => c.name).join('|')}#${babyGender()}`;
  if (grid.dataset.sig !== sig) {
    grid.dataset.sig = sig;
    const cols = gridCols(list.length);
    grid.style.setProperty('--cols', cols);
    grid.style.setProperty('--rows', Math.max(1, Math.ceil(list.length / cols)));
    grid.innerHTML = list.length ? list.map((c, i) => `
      <div class="job" data-i="${i}" data-name="${esc(c.name)}">
        <span class="job-votes" hidden></span>
        <div class="job-art">${kidSVG(c.key, babyGender(), '100%', '100%', true)}</div>
        <b class="job-name"><span class="em">${esc(c.emoji)}</span> ${esc(c.name)}</b>
      </div>`).join('')
      : '<p class="placeholder">Chưa có nghề nào. Vào Cài đặt để thêm danh sách nghề.</p>';
  }
  $('[data-act="gacha"]', root).disabled = !list.length || spinning;
  renderVotes();
}

// Số phiếu khách đoán trên từng ô + tổng
function renderVotes() {
  const count = $('.qr-count', root);
  if (!form.hasSheet()) { count.textContent = ''; $$('.job-votes', root).forEach((b) => { b.hidden = true; }); return; }
  if (!votes) { count.textContent = voteError ? `⚠️ ${voteError}` : 'Đang đọc phiếu…'; return; }
  count.textContent = `🗳️ ${votes.total} người đã đoán${voteError ? ' · ⚠️ mất kết nối, đang thử lại' : ''}`;
  const per = {};
  votes.votes.forEach((v) => { per[v.career] = (per[v.career] || 0) + 1; });
  const top = Math.max(0, ...Object.values(per));
  $$('.job', root).forEach((t) => {
    const n = per[t.dataset.name] || 0;
    const b = $('.job-votes', t);
    b.hidden = !n;
    b.textContent = n === top && n > 0 ? `👑 ${n}` : `${n}`;
    t.classList.toggle('lead', n > 0 && n === top);
  });
}

async function poll() {
  clearTimeout(pollTimer);
  if (!active) return;
  if (form.hasSheet()) {
    try {
      votes = await form.readVotes();
      voteError = '';
    } catch (err) {
      voteError = err.message;
    }
    if (!active) return;
    renderVotes();
    if (!$('[data-step="reveal"]', root).hidden) renderRevealStats();
  }
  pollTimer = setTimeout(poll, POLL_MS);
}

// ---------------- Gacha: vòng sáng chạy quanh các ô ----------------
// Thứ tự chạy hình chữ chi: hàng 1 trái→phải, hàng 2 phải→trái…
function snakeOrder(n, cols) {
  const order = [];
  for (let r = 0; r * cols < n; r++) {
    const row = [];
    for (let c = 0; c < cols && r * cols + c < n; c++) row.push(r * cols + c);
    order.push(...(r % 2 ? row.reverse() : row));
  }
  return order;
}

async function gacha() {
  if (spinning) return;
  const list = store.careers();
  const tiles = $$('.job', root);
  if (!tiles.length) return;
  spinning = true;
  const btn = $('[data-act="gacha"]', root);
  btn.disabled = true;
  tiles.forEach((t) => t.classList.remove('lit', 'win'));
  root.querySelector('.g1-main').classList.add('spinning');

  const n = tiles.length;
  const order = snakeOrder(n, gridCols(n));
  const target = randInt(n);                     // nghề tương lai: ngẫu nhiên (crypto)
  let pos = randInt(n);
  const rounds = Math.max(3, Math.ceil(40 / n));
  const steps = rounds * n + ((order.indexOf(target) - pos + n) % n);
  let prev = null;
  for (let i = 1; i <= steps; i++) {
    pos = (pos + 1) % n;
    const tile = tiles[order[pos]];
    if (prev) prev.classList.remove('lit');
    tile.classList.add('lit');
    prev = tile;
    sfx.blip();
    const t = i / steps;
    await sleep(38 + 420 * t * t * t);         // nhanh rồi chậm dần (~6–7 giây)
    if (!active) { spinning = false; return; }
  }
  const win = tiles[target];
  win.classList.remove('lit');
  win.classList.add('win');
  sfx.ting();
  sparkles(win);
  result = list[target];
  saved = false;
  store.update((s) => { s.pick = { career: result.name, at: Date.now() }; });
  await sleep(1600);
  root.querySelector('.g1-main').classList.remove('spinning');
  spinning = false;
  btn.disabled = false;
  if (!active) return;
  showReveal();
}

// ---------------- Công bố ----------------
function showReveal() {
  showStep('reveal');
  const c = result;
  $('.rv-kid', root).innerHTML = kidSVG(c.key, babyGender(), '100%', '100%', true);
  $('.rv-kicker', root).textContent = `Mai này ${store.babyPhrase()} sẽ là`;
  $('.rv-career', root).textContent = `${c.name}${c.emoji ? ` ${c.emoji}` : ''}`;
  const save = $('[data-act="save"]', root);
  save.disabled = false;
  save.textContent = '💾 Lưu thẻ kỷ niệm';
  renderRevealStats();
  sfx.bloom();
  setTimeout(() => { sfx.sparkle(); sparkles($('.rv-kid', root)); }, 600);
}

function renderRevealStats() {
  const stat = $('.rv-stat', root);
  const names = $('.rv-names', root);
  if (!result) return;
  if (!form.hasSheet() || !votes) {
    stat.textContent = form.hasSheet() ? 'Đang đếm người đoán đúng…' : `Chúc mừng ${store.babyPhrase()}! 🎉`;
    names.innerHTML = '';
    return;
  }
  const right = votes.votes.filter((v) => v.career === result.name);
  const n = right.length;
  stat.innerHTML = n
    ? `🎉 <b>${n}</b> / ${votes.total} người đoán đúng!`
    : votes.total ? `Chưa ai đoán đúng, ${esc(store.babyPhrase())} thật bất ngờ! 😄` : 'Chưa có ai tham gia đoán.';
  const MAX = 24;
  const list = right.map((v) => v.name || 'Khách');
  names.innerHTML = list.slice(0, MAX).map((x) => `<span class="chip">${esc(x)}</span>`).join('')
    + (n > MAX ? `<span class="chip more">+${n - MAX} người nữa</span>` : '');
}

async function saveCard() {
  if (!result || saved) return;
  const btn = $('[data-act="save"]', root);
  btn.disabled = true;
  try {
    const blob = await renderCard({ career: result, gender: babyGender(), name: store.babyName() });
    await addPhoto({ blob, name: store.babyName(), career: result.name, emoji: result.emoji || '', ts: Date.now() });
    saved = true;
    btn.textContent = '✓ Đã lưu vào album';
    sfx.sparkle();
    toast('Đã lưu thẻ vào album ✨');
    refreshCount();
  } catch (err) {
    console.error(err);
    btn.disabled = false;
    toast('Chưa lưu được thẻ, thử bấm lần nữa nhé', 3500);
  }
}

function sparkles(box) {
  const r = box.getBoundingClientRect();
  for (let i = 0; i < 26; i++) {
    const s = document.createElement('i');
    s.className = 'spark';
    const a = Math.random() * Math.PI * 2;
    const d = 120 + Math.random() * 220;
    s.style.left = `${r.left + r.width * (0.2 + Math.random() * 0.6)}px`;
    s.style.top = `${r.top + r.height * (0.25 + Math.random() * 0.5)}px`;
    s.style.setProperty('--tx', `${Math.cos(a) * d}px`);
    s.style.setProperty('--ty', `${Math.sin(a) * d}px`);
    s.style.animationDelay = `${Math.random() * 0.25}s`;
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 1600);
  }
}

// ---------------- Vẽ thẻ kỷ niệm 1600×1200 ----------------
function fitFont(c, text, weight, family, size, maxW, min) {
  c.font = `${weight} ${size}px ${family}`;
  while (c.measureText(text).width > maxW && size > min) {
    size -= 4;
    c.font = `${weight} ${size}px ${family}`;
  }
  return size;
}

async function renderCard({ career, gender, name }) {
  const job = `là ${career.name}${career.emoji ? ' ' + career.emoji : ''}`;
  const footer = `Thôi nôi ${store.babyPhrase()} · Giáng sinh ${new Date().getFullYear()}`;
  const [kid] = await Promise.all([
    svgToImage(kidSVG(career.key, gender, 460, 540, true)),
    // Nạp đủ nét chữ tiếng Việt (ư, ơ, ố…) cho đúng các chữ sắp vẽ, tránh canvas vẽ bằng font dự phòng
    document.fonts.load('700 100px "Dancing Script"', name + job).catch(() => {}),
    document.fonts.load('600 40px "Be Vietnam Pro"', `MAI NÀY ${footer}`).catch(() => {}),
  ]);
  if (!frameImg) frameImg = await svgToImage(frameSVG());

  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const c = cv.getContext('2d');

  // Nền xanh thông ấm + quầng sáng nến sau lưng bé
  const bg = c.createRadialGradient(560, 640, 80, 700, 600, 1100);
  bg.addColorStop(0, '#2c6447');
  bg.addColorStop(0.55, '#1b4431');
  bg.addColorStop(1, '#0f2a1e');
  c.fillStyle = bg;
  c.fillRect(0, 0, W, H);
  const glow = c.createRadialGradient(520, 660, 40, 520, 660, 520);
  glow.addColorStop(0, 'rgba(255, 207, 122, 0.42)');
  glow.addColorStop(1, 'rgba(255, 207, 122, 0)');
  c.fillStyle = glow;
  c.fillRect(0, 0, W, H);
  // Tuyết lấm tấm
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  c.fillStyle = 'rgba(255, 255, 255, 0.16)';
  for (let i = 0; i < 70; i++) {
    c.beginPath();
    c.arc(80 + rnd() * 1440, 260 + rnd() * 880, 2 + rnd() * 4, 0, Math.PI * 2);
    c.fill();
  }

  // Bé
  const kh = 830, kw = (kh * 460) / 540;
  c.drawImage(kid, 140, 1192 - kh, kw, kh);   // thân bé khuất dưới viền cho tự nhiên

  // Chữ bên phải
  const cx = 1150;
  const emojiFont = '"Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji"';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.font = '600 40px "Be Vietnam Pro", sans-serif';
  c.fillStyle = '#fbe7b5';
  c.fillText('MAI NÀY', cx, 430);

  const fam = `"Dancing Script", ${emojiFont}, cursive`;
  fitFont(c, name, 700, fam, 170, 740, 80);
  c.save();
  c.shadowColor = 'rgba(255, 190, 100, 0.7)';
  c.shadowBlur = 30;
  c.fillStyle = '#ffcf7a';
  c.fillText(name, cx, 570);
  c.restore();

  fitFont(c, job, 700, fam, 104, 760, 56);
  c.fillStyle = '#fdf3df';
  c.fillText(job, cx, 730);

  // Dải ruy băng đỏ + dòng kỷ niệm
  const rw = 640, ry = 840;
  c.fillStyle = '#b8323a';
  c.beginPath();
  c.moveTo(cx - rw / 2 - 30, ry); c.lineTo(cx + rw / 2 + 30, ry);
  c.lineTo(cx + rw / 2 + 6, ry + 37); c.lineTo(cx + rw / 2 + 30, ry + 74);
  c.lineTo(cx - rw / 2 - 30, ry + 74); c.lineTo(cx - rw / 2 - 6, ry + 37);
  c.closePath();
  c.fill();
  c.strokeStyle = '#f2c46d';
  c.lineWidth = 3;
  c.stroke();
  c.font = '600 30px "Be Vietnam Pro", sans-serif';
  c.fillStyle = '#fdf3df';
  c.fillText(footer, cx, ry + 39);

  if (frameImg) c.drawImage(frameImg, 0, 0, W, H);
  return new Promise((r) => cv.toBlob(r, 'image/jpeg', 0.92));
}

async function refreshCount() {
  try { $('.album-count', root).textContent = await countPhotos(); } catch { /* IndexedDB lỗi */ }
}

// ---------------- Album ----------------
function fileName(p, i) {
  return `${String(i + 1).padStart(2, '0')}-${store.slug(p.name || 'be')}-${store.slug(p.career || 'nghe')}.jpg`;
}

async function loadPhotos() {
  photos = (await allPhotos()).sort((a, b) => a.ts - b.ts);
  albumUrls.forEach((u) => URL.revokeObjectURL(u));
  albumUrls = photos.map((p) => URL.createObjectURL(p.blob));
}

async function openAlbum() {
  showStep('album');
  await loadPhotos();
  $('.album-sub', root).textContent = photos.length ? `${photos.length} thẻ kỷ niệm` : 'Chưa có thẻ nào. Gacha nghề cho bé rồi bấm "Lưu thẻ kỷ niệm" nhé!';
  $('[data-act="slideshow"]', root).disabled = !photos.length;
  $('[data-act="zip"]', root).disabled = !photos.length;
  $('.album-grid', root).innerHTML = photos.map((p, i) => `
    <figure class="album-item">
      <img src="${albumUrls[i]}" alt="${esc(p.name)} - ${esc(p.career)}" loading="lazy">
      <figcaption>
        <span><b>${esc(p.name || 'Bé')}</b> · ${esc(p.career)} ${esc(p.emoji)}</span>
        <span class="album-tools">
          <button class="icon-btn sm" data-act="dl-one" data-id="${p.id}" title="Tải thẻ"><svg viewBox="0 0 24 24" class="ico"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg></button>
          <button class="icon-btn sm" data-act="del-one" data-id="${p.id}" title="Xoá thẻ"><svg viewBox="0 0 24 24" class="ico"><path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/></svg></button>
        </span>
      </figcaption>
    </figure>`).join('');
}

function downloadOne(id) {
  const i = photos.findIndex((p) => p.id === id);
  if (i >= 0) download(photos[i].blob, fileName(photos[i], i));
}

async function removeOne(id) {
  if (!confirm('Xoá thẻ này khỏi album?')) return;
  await deletePhoto(id);
  openAlbum();
}

async function downloadAll() {
  if (!photos.length) return;
  toast('Đang đóng gói thẻ…');
  const files = [];
  for (let i = 0; i < photos.length; i++) {
    files.push({ name: fileName(photos[i], i), data: new Uint8Array(await photos[i].blob.arrayBuffer()) });
  }
  download(makeZip(files), `the-uoc-mo-${store.slug(store.babyName())}.zip`);
}

// ---------------- Trình chiếu ----------------
async function openSlideshow() {
  await loadPhotos();
  if (!photos.length) return;
  const ss = $('.slideshow', root);
  ss.hidden = false;
  document.body.classList.add('immersive');
  ssPaused = false;
  ss.classList.remove('paused');
  $$('.ss-img', ss).forEach((im) => { im.classList.remove('show'); im.removeAttribute('src'); });
  ssGo(0);
}
function ssGo(i) {
  if (!photos.length) return;
  ssIdx = (i + photos.length) % photos.length;
  const imgs = $$('.ss-img', root);
  ssFront = 1 - ssFront;
  const next = imgs[ssFront], prev = imgs[1 - ssFront];
  next.src = albumUrls[ssIdx];
  next.classList.add('show');
  prev.classList.remove('show');
  $('.ss-count', root).textContent = `${ssIdx + 1} / ${photos.length}`;
  clearTimeout(ssTimer);
  if (!ssPaused) ssTimer = setTimeout(() => ssGo(ssIdx + 1), 4500);
}
function toggleSsPause() {
  ssPaused = !ssPaused;
  $('.slideshow', root).classList.toggle('paused', ssPaused);
  clearTimeout(ssTimer);
  if (!ssPaused) ssTimer = setTimeout(() => ssGo(ssIdx + 1), 2500);
}
function closeSlideshow() {
  clearTimeout(ssTimer);
  document.body.classList.remove('immersive');
  const ss = root && $('.slideshow', root);
  if (ss) ss.hidden = true;
}

// Thanh điều khiển trình chiếu chỉ hiện khi di chuột
let barTimer = 0;
function wakeBar() {
  const ss = $('.slideshow', root);
  if (!ss || ss.hidden) return;
  ss.classList.add('awake');
  clearTimeout(barTimer);
  barTimer = setTimeout(() => ss.classList.remove('awake'), 2200);
}
window.addEventListener('mousemove', wakeBar);
