// Game 1 — "Con của tương lai": Bé bốc món gì?
// Khách quét mã QR (Google Form) đoán bé sẽ bốc món nào trong mâm bốc nghề.
// Công bố: chủ tiệc bấm 1 nút → vòng sáng chạy quanh các ô, chậm dần rồi dừng đúng món bé đã bốc
// (chọn sẵn, bí mật, trong Cài đặt) → màn kết quả: số khách đoán trúng, người trúng nhanh nhất
// (đọc Google Sheet câu trả lời) → xem video bé bốc quà.
import * as store from './storage.js';
import { sfx, isPlaying as musicPlaying, startMusic, stopMusic } from './audio.js';
import { kidSVG, frameSVG, svgToImage } from './art.js';
import { addPhoto, allPhotos, deletePhoto, countPhotos, getFile } from './db.js';
import { makeZip } from './zip.js';
import * as form from './form.js';
import { $, $$, el, esc, toast, download, sleep, randInt } from './ui.js';

const W = 1600, H = 1200;

let root;
let active = false;
let spinning = false;
let result = null;         // món bé đã bốc { item, name, emoji, label, key, slug }
let answers = null;        // { state: 'loading' | 'ok' | 'error' | 'none', data, error }
let readSeq = 0;
let saved = false;
let frameImg = null;
let albumUrls = [];
let photos = [];
// video
let videoUrl = '';
let musicWasOn = false;
// slideshow
let ssIdx = 0, ssTimer = 0, ssPaused = false, ssFront = 0;

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const babyGender = () => (store.settings().babyGender === 'boy' ? 'boy' : 'girl');
const hasVideo = () => !!store.settings().videoName;

export function init(section) {
  root = section;
  root.innerHTML = '';
  root.appendChild(el(`
    <div class="g1">
      <div class="g1-step g1-main" data-step="main">
        <aside class="g1-side">
          <h2 class="screen-title">Con của tương lai</h2>
          <div class="qr-card">
            <p class="qr-title">Quét mã đoán xem<br><b class="qr-baby"></b> sẽ bốc món gì!</p>
            <div class="qr-box"></div>
            <p class="qr-link"></p>
          </div>
          <button class="btn btn-primary btn-lg gacha-btn" data-act="gacha" data-primary>🎁 <span class="gacha-label"></span></button>
          <p class="owner-warn" hidden></p>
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
            <p class="rv-job"></p>
            <div class="rv-score"></div>
            <div class="rv-fast" hidden></div>
            <div class="rv-actions">
              <button class="btn btn-ghost" data-act="back">↻ Quay lại</button>
              <button class="btn btn-ghost" data-act="save">💾 Lưu thẻ kỷ niệm</button>
              <button class="btn btn-primary btn-lg" data-act="video" data-primary hidden>▶ Xem video bé bốc quà</button>
            </div>
          </div>
          <div class="rv-board" hidden>
            <h3 class="rv-h">Khách đoán <span class="rv-total"></span><span class="rv-reread"></span></h3>
            <div class="rv-chart"></div>
            <h3 class="rv-h">Người đoán trúng</h3>
            <ol class="rv-winners"></ol>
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

      <div class="g1-video" hidden>
        <video class="vid" playsinline></video>
        <div class="vid-bar">
          <button class="icon-btn" data-act="vid-pause" data-primary title="Tạm dừng / tiếp tục (Space)"><svg viewBox="0 0 24 24" class="ico ss-ico-pause"><path d="M8 5v14M16 5v14"/></svg><svg viewBox="0 0 24 24" class="ico ss-ico-play"><path d="M7 5l12 7-12 7z"/></svg></button>
          <button class="icon-btn" data-act="vid-close" title="Đóng video (Esc)"><svg viewBox="0 0 24 24" class="ico"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
        </div>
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
  const vid = $('.vid', root);
  vid.addEventListener('ended', closeVideo);
  vid.addEventListener('play', () => $('.g1-video', root).classList.remove('paused'));
  vid.addEventListener('pause', () => $('.g1-video', root).classList.add('paused'));
  vid.addEventListener('click', toggleVideo);
  svgToImage(frameSVG()).then((img) => { frameImg = img; });
}

export function enter() {
  active = true;
  root.querySelector('.g1-main').classList.remove('spinning');
  $$('.job', root).forEach((t) => t.classList.remove('lit', 'win'));
  renderMain();
  showStep('main');
  refreshCount();
}

export function leave() {
  active = false;
  spinning = false;
  closeVideo();
  closeSlideshow();
}

export function onEsc() {
  if (!$('.g1-video', root).hidden) { closeVideo(); return true; }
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
    video: openVideo,
    'vid-pause': toggleVideo,
    'vid-close': closeVideo,
    reread: () => loadAnswers(true),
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
  renderMain();
  showStep('main');
  refreshCount();
}

// ---------------- Màn chính: QR + lưới món đồ ----------------
const gridCols = (n) => (n <= 4 ? n : n <= 6 ? 3 : n <= 16 ? 4 : n <= 25 ? 5 : 6);

function renderMain() {
  const phrase = store.babyPhrase();
  $('.qr-baby', root).textContent = phrase;
  $('.gacha-label', root).textContent = `${cap(phrase)} chọn nghề gì?`;
  // Mã QR: ảnh chủ tiệc tải lên; chưa có ảnh mà có link thì web tự vẽ QR từ link
  const box = $('.qr-box', root);
  const img = form.qrImage();
  const link = form.formUrl();
  const sig = img ? `img:${img.length}:${img.slice(-40)}` : `url:${link}`;
  if (box.dataset.sig !== sig) {
    box.dataset.sig = sig;
    box.classList.toggle('empty', !form.hasQR());
    box.classList.toggle('photo', !!img);
    box.classList.toggle('builtin', img === form.DEFAULT_QR);   // ảnh có sẵn: lề trắng rộng → phóng to cho mã to hơn
    box.innerHTML = img
      ? `<img src="${img}" alt="Mã QR Google Form">`
      : form.hasQR()
        ? (form.qrSVG(link) || '<p>Không tạo được mã QR</p>')
        : '<div class="qr-empty"><b>Chưa có mã QR</b><span>Vào Cài đặt ⚙ → "Game 1" để tải ảnh mã QR lên.</span></div>';
  }
  $('.qr-link', root).textContent = link.replace(/^https?:\/\//, '');
  // Lưới: mỗi ô là một món trong mâm bốc nghề + bé mặc đồ nghề đó
  const list = store.careers();
  const grid = $('.job-grid', root);
  const gsig = `${list.map((c) => `${c.label}${c.emoji}`).join('|')}#${babyGender()}`;
  if (grid.dataset.sig !== gsig) {
    grid.dataset.sig = gsig;
    const cols = gridCols(list.length);
    grid.style.setProperty('--cols', cols);
    grid.style.setProperty('--rows', Math.max(1, Math.ceil(list.length / cols)));
    grid.innerHTML = list.length ? list.map((c, i) => `
      <div class="job" data-i="${i}" data-slug="${esc(c.slug)}">
        <div class="job-art">${kidSVG(c.key, babyGender(), '100%', '100%', true)}</div>
        <b class="job-name"><span class="em">${esc(c.emoji)}</span> ${esc(c.item || c.name)}</b>
        ${c.item ? `<span class="job-sub">${esc(c.name)}</span>` : ''}
      </div>`).join('')
      : '<p class="placeholder">Chưa có món nào. Vào Cài đặt để thêm danh sách bộ bốc nghề.</p>';
  }
  $('[data-act="gacha"]', root).disabled = !list.length || spinning;
  // Nhắc riêng chủ tiệc (không lộ món đã chọn)
  const warn = !store.babyPickCareer()
    ? '⚠ Chưa chọn món bé đã bốc — vào Cài đặt ⚙ → Game 1.'
    : !form.hasSheet() ? 'Chưa dán link Google Sheet câu trả lời nên sẽ không chấm được ai đoán trúng (Cài đặt ⚙ → Game 1).' : '';
  const w = $('.owner-warn', root);
  w.textContent = warn;
  w.hidden = !warn;
}

// ---------------- Vòng sáng chạy quanh các ô, dừng ở món bé đã bốc ----------------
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
  const pick = store.babyPickCareer();
  const target = pick ? list.findIndex((c) => c.slug === pick.slug) : -1;
  if (target < 0) {
    toast('Chưa chọn món bé đã bốc. Vào Cài đặt ⚙ → Game 1 → "Món bé đã bốc".', 4500);
    return;
  }
  spinning = true;
  loadAnswers();                                   // đọc câu trả lời trong lúc vòng sáng chạy
  const btn = $('[data-act="gacha"]', root);
  btn.disabled = true;
  tiles.forEach((t) => t.classList.remove('lit', 'win'));
  root.querySelector('.g1-main').classList.add('spinning');

  const n = tiles.length;
  const order = snakeOrder(n, gridCols(n));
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
  store.update((s) => { s.pick = { career: result.label, at: Date.now() }; });
  await sleep(1600);
  root.querySelector('.g1-main').classList.remove('spinning');
  spinning = false;
  btn.disabled = false;
  if (!active) return;
  showReveal();
}

// ---------------- Đọc câu trả lời Google Sheet ----------------
function loadAnswers(manual = false) {
  if (!form.hasSheet()) { answers = { state: 'none' }; renderScore(); return; }
  const my = ++readSeq;
  answers = { state: 'loading', data: answers && answers.data };
  renderScore();
  form.readAnswers()
    .then((data) => {
      if (my !== readSeq) return;
      answers = { state: 'ok', data };
      renderScore();
      if (manual) toast(`Đã đọc ${data.total} câu trả lời ✓`);
    })
    .catch((err) => {
      if (my !== readSeq) return;
      answers = { state: 'error', error: err.message, data: answers && answers.data };
      renderScore();
    });
}

// ---------------- Màn kết quả ----------------
function showReveal() {
  showStep('reveal');
  const c = result;
  $('.rv-kid', root).innerHTML = kidSVG(c.key, babyGender(), '100%', '100%', true);
  $('.rv-kicker', root).textContent = `${cap(store.babyPhrase())} đã bốc`;
  $('.rv-career', root).innerHTML = `${c.emoji ? `<span class="em">${esc(c.emoji)}</span> ` : ''}${esc(c.item || c.name)}`;
  $('.rv-job', root).innerHTML = c.item ? `Mai này: <b>${esc(c.name)}</b>` : '';
  const save = $('[data-act="save"]', root);
  save.disabled = false;
  save.textContent = '💾 Lưu thẻ kỷ niệm';
  $('[data-act="video"]', root).hidden = !hasVideo();
  $('.rv-fast', root).hidden = true;
  delete $('.rv-fast', root).dataset.shown;
  renderScore();
  sfx.bloom();
  setTimeout(() => { sfx.sparkle(); sparkles($('.rv-kid', root)); }, 600);
}

function renderScore() {
  if (!root || !result || $('[data-step="reveal"]', root).hidden) return;
  const score = $('.rv-score', root);
  const board = $('.rv-board', root);
  const fast = $('.rv-fast', root);
  const a = answers || { state: 'none' };
  const phrase = store.babyPhrase();
  const reread = '<button class="btn btn-ghost btn-sm" data-act="reread">↻ Đọc lại Sheet</button>';

  if (a.state === 'none') {
    score.innerHTML = `<p class="rv-stat">Chúc mừng ${esc(phrase)}! 🎉 Ai đoán đúng thì giơ tay nào!</p>`;
    board.hidden = true;
    fast.hidden = true;
    return;
  }
  if (!a.data) {
    board.hidden = true;
    score.innerHTML = a.state === 'loading'
      ? '<p class="rv-stat muted">⏳ Đang chấm câu trả lời của khách…</p>'
      : `<p class="rv-stat">Chúc mừng ${esc(phrase)}! 🎉</p><p class="rv-err">Chưa đọc được Google Sheet: ${esc(a.error)}</p>${reread}`;
    return;
  }

  const list = store.careers();
  const { entries, total } = a.data;
  const counts = new Map(list.map((c) => [c.slug, 0]));
  entries.forEach((e) => counts.set(e.slug, (counts.get(e.slug) || 0) + 1));
  const winners = entries.filter((e) => e.slug === result.slug);

  score.innerHTML = `
    <p class="rv-count">${winners.length ? '🎉' : '😆'} <b>${winners.length}</b><span> / ${total}</span> khách đoán trúng</p>
    ${!total ? '<p class="rv-note">Sheet chưa có câu trả lời nào.</p>' : !winners.length ? `<p class="rv-note">Chưa ai đoán trúng — ${esc(phrase)} làm cả nhà bất ngờ!</p>` : ''}
    ${a.state === 'error' ? `<p class="rv-err">Đọc lại chưa được: ${esc(a.error)}</p>` : ''}
    ${a.state === 'loading' ? '<p class="rv-note">⏳ Đang đọc lại…</p>' : ''}`;

  // Bảng số khách đoán từng món
  board.hidden = false;
  $('.rv-total', root).textContent = `· ${total} người`;
  $('.rv-reread', root).innerHTML = a.state === 'loading' ? '' : '<button class="link-btn" data-act="reread" title="Đọc lại Google Sheet">↻ Đọc lại</button>';
  const max = Math.max(1, ...counts.values());
  $('.rv-chart', root).innerHTML = list.map((c) => {
    const n = counts.get(c.slug) || 0;
    return `<div class="bar${c.slug === result.slug ? ' hit' : ''}">
      <span class="bar-label"><span class="em">${esc(c.emoji)}</span> ${esc(c.item || c.name)}</span>
      <span class="bar-track"><i style="width:${((n / max) * 100).toFixed(1)}%"></i></span>
      <b class="bar-n">${n}</b>
    </div>`;
  }).join('');
  $('.rv-winners', root).innerHTML = winners.length
    ? winners.map((w, i) => `<li${i === 0 ? ' class="first"' : ''}><span class="w-name">${esc(w.name)}</span><span class="w-time">${esc(form.timeText(w.ts))}</span></li>`).join('')
    : '<li class="empty">Chưa có ai</li>';

  // Người đoán trúng nhanh nhất
  const first = winners[0];
  if (!first) { fast.hidden = true; return; }
  fast.innerHTML = `
    <span class="fast-kicker">🏆 Đoán trúng nhanh nhất</span>
    <b class="fast-name">${esc(first.name)}</b>
    <span class="fast-meta">${first.ts ? `gửi lúc ${esc(form.timeText(first.ts))} · ` : ''}nhận 1 phần quà 🎁</span>`;
  if (!fast.dataset.shown) {                       // lần đầu: chờ một nhịp rồi xướng tên cho hồi hộp
    fast.dataset.shown = '1';
    setTimeout(() => {
      if (!result || $('[data-step="reveal"]', root).hidden) return;
      fast.hidden = false;
      sfx.ting();
      sparkles(fast);
    }, 1400);
  } else {
    fast.hidden = false;
  }
}

// ---------------- Video bé bốc quà ----------------
async function openVideo() {
  let f = null;
  try { f = await getFile('video'); } catch { /* IndexedDB lỗi */ }
  if (!f || !f.blob) { toast('Chưa có video. Vào Cài đặt ⚙ → Game 1 để chọn video.', 4000); return; }
  if (videoUrl) URL.revokeObjectURL(videoUrl);
  videoUrl = URL.createObjectURL(f.blob);
  const box = $('.g1-video', root);
  const vid = $('.vid', root);
  musicWasOn = musicPlaying();
  if (musicWasOn) stopMusic();
  vid.src = videoUrl;
  box.hidden = false;
  document.body.classList.add('immersive');
  try { await vid.play(); } catch { box.classList.add('paused'); }
}
function toggleVideo() {
  const vid = $('.vid', root);
  if (vid.paused) vid.play().catch(() => {}); else vid.pause();
}
function closeVideo() {
  const box = root && $('.g1-video', root);
  if (!box || box.hidden) return;
  const vid = $('.vid', root);
  vid.pause();
  vid.removeAttribute('src');
  vid.load();
  box.hidden = true;
  document.body.classList.remove('immersive');
  if (videoUrl) { URL.revokeObjectURL(videoUrl); videoUrl = ''; }
  if (musicWasOn) { musicWasOn = false; startMusic(); }
}

// ---------------- Thẻ kỷ niệm ----------------
async function saveCard() {
  if (!result || saved) return;
  const btn = $('[data-act="save"]', root);
  btn.disabled = true;
  try {
    const blob = await renderCard({ career: result, gender: babyGender(), name: store.babyName() });
    await addPhoto({ blob, name: store.babyName(), career: result.label, emoji: result.emoji || '', ts: Date.now() });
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
  const big = `${career.item || career.name}${career.emoji ? ' ' + career.emoji : ''}`;
  const job = career.item ? `Mai này: ${career.name}` : '';
  const footer = `Thôi nôi ${store.babyPhrase()} · Giáng sinh ${new Date().getFullYear()}`;
  const [kid] = await Promise.all([
    svgToImage(kidSVG(career.key, gender, 460, 540, true)),
    // Nạp đủ nét chữ tiếng Việt (ư, ơ, ố…) cho đúng các chữ sắp vẽ, tránh canvas vẽ bằng font dự phòng
    document.fonts.load('700 100px "Dancing Script"', name + big).catch(() => {}),
    document.fonts.load('600 40px "Be Vietnam Pro"', `BỐC NGHỀ THÔI NÔI ${job} ${footer}`).catch(() => {}),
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
  c.fillText('BỐC NGHỀ THÔI NÔI', cx, 400);

  const fam = `"Dancing Script", ${emojiFont}, cursive`;
  fitFont(c, name, 700, fam, 170, 740, 80);
  c.save();
  c.shadowColor = 'rgba(255, 190, 100, 0.7)';
  c.shadowBlur = 30;
  c.fillStyle = '#ffcf7a';
  c.fillText(name, cx, 540);
  c.restore();

  fitFont(c, big, 700, fam, 112, 760, 56);
  c.fillStyle = '#fdf3df';
  c.fillText(big, cx, job ? 680 : 720);
  if (job) {
    fitFont(c, job, 600, '"Be Vietnam Pro", sans-serif', 44, 760, 26);
    c.fillStyle = '#ffd56e';
    c.fillText(job, cx, 772);
  }

  // Dải ruy băng đỏ + dòng kỷ niệm
  const rw = 640, ry = 846;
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
  $('.album-sub', root).textContent = photos.length ? `${photos.length} thẻ kỷ niệm` : 'Chưa có thẻ nào. Công bố món bé bốc rồi bấm "Lưu thẻ kỷ niệm" nhé!';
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

// Thanh điều khiển trình chiếu / video chỉ hiện khi di chuột
let barTimer = 0;
function wakeBar() {
  const box = root && [$('.slideshow', root), $('.g1-video', root)].find((b) => b && !b.hidden);
  if (!box) return;
  box.classList.add('awake');
  clearTimeout(barTimer);
  barTimer = setTimeout(() => box.classList.remove('awake'), 2200);
}
window.addEventListener('mousemove', wakeBar);
