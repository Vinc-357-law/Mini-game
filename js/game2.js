// Game 2 — Cùng trang trí cây thông
// Cây đã trang trí sẵn 15 món + N vòng trống đánh số (N = số bé trong Cài đặt).
// Bé lên chọn món và chỉ vòng số; MC bấm món trên bảng rồi bấm vòng số (hoặc phím số)
// → món đồ bay lên đúng vòng đó → chọn tên bé → hộp quà rơi xuống gốc cây.
import * as store from './storage.js';
import { sfx } from './audio.js';
import { treeSVG, ornamentSVG, giftSVG, ORNAMENTS, cardArt } from './art.js';
import { $, $$, el, esc, toast } from './ui.js';

const PARTY_DATE = '20.12.2026';   // dòng chữ trên dải băng xe tuần lộc kéo khi thắp đèn
const DECO_COUNT = 15;             // số món trang trí sẵn trên cây
const SUB_TEXT = 'Chọn một món đồ, chỉ vào vòng số trên cây — treo xong là có quà!';

let root, treeBox, decoLayer, ornLayer, nameLayer, slotLayer, pile;
let active = false;
let press = null;       // nhấn vào món trên bảng: { item, type, x, y } — chưa biết là bấm hay kéo
let drag = null;        // { type, ghost, startRect, size }
let armed = null;       // món đang cầm (đã bấm chọn trên bảng)
let pending = null;     // { type, x, y, slot, node }
let flying = false;

export function init(section) {
  root = section;
  root.innerHTML = '';
  root.appendChild(el(`
    <div class="g2">
      <div class="g2-top">
        <!-- Tiêu đề ở giữa; thắp đèn thì mờ đi -->
        <div class="g2-title">
          <h2 class="screen-title">Cùng trang trí cây thông</h2>
          <p class="screen-sub g2-sub">${SUB_TEXT}</p>
        </div>
        <div class="g2-counter"><b class="got">0</b> / <span class="total">0</span> bạn nhỏ đã nhận quà</div>
      </div>

      <!-- Thắp đèn: ông già Noel đi xe tuần lộc bay ngang, kéo dải băng ghi ngày tiệc (chạy bằng CSS khi .g2.lit) -->
      <div class="g2-sky" aria-hidden="true">
        <div class="g2-sleigh">
          <div class="g2-sleigh-bob">
            <div class="g2-sleigh-art">${cardArt('deco-sleigh')}</div>
            <div class="g2-banner"><span>${PARTY_DATE}</span></div>
          </div>
        </div>
      </div>

      <!-- Trái: cây thông to + quà dưới gốc · Phải: bảng đồ trang trí 2 cột + nút; thắp đèn thì bảng nhường chỗ cho lời chúc -->
      <div class="g2-main">
        <div class="g2-stage">
          <div class="tree-box">
            <div class="tree-art">${treeSVG()}</div>
            <div class="deco-layer"></div>
            <div class="ornament-layer"></div>
            <div class="name-layer"></div>
            <div class="slot-layer"></div>
          </div>
          <div class="gift-pile"></div>
          <!-- Lời chúc khi thắp đèn: 1 dòng nằm trên sàn, ngay dưới cây -->
          <div class="greet" aria-live="polite">
            <span class="greet-xmas">Merry Christmas</span>
            <span class="greet-dot">·</span>
            <span class="greet-baby">Chúc mừng thôi nôi <b class="greet-name"></b></span>
          </div>
        </div>

        <div class="g2-side">
          <div class="g2-panel">
            <div class="g2-tray">
              <i class="tray-holly" aria-hidden="true">${cardArt('st-holly-bunch')}</i>
              <h3 class="tray-title">Đồ trang trí</h3>
              <div class="tray-grid">
                ${ORNAMENTS.map((o) => `
                  <div class="tray-item" data-type="${o.type}" title="${esc(o.name)}">
                    <div class="tray-orn">${ornamentSVG(o.type)}</div>
                    <span>${esc(o.name)}</span>
                  </div>`).join('')}
              </div>
            </div>
          </div>
          <div class="g2-actions">
            <button class="btn btn-ghost" data-act="undo" title="Gỡ món vừa treo">
              <svg viewBox="0 0 24 24" class="ico"><path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg> Hoàn tác
            </button>
            <button class="btn btn-primary" data-act="light" data-primary>
              <svg viewBox="0 0 24 24" class="ico"><path d="M12 3l2.4 5.2 5.6.6-4.2 3.8 1.2 5.6L12 15.4 7 18.2l1.2-5.6L4 8.8l5.6-.6z"/></svg>
              <span class="light-label">Thắp sáng cây thông</span>
            </button>
          </div>
        </div>
      </div>

      <div class="modal" data-modal="kid" hidden>
        <div class="modal-card">
          <h3 class="kid-title">Bạn nhỏ nào vừa treo đồ nhỉ?</h3>
          <p class="modal-sub">Chọn tên bé (tên gạch ngang là đã nhận quà) hoặc gõ tên mới.</p>
          <div class="chips kid-chips"></div>
          <div class="kid-new">
            <input class="text-input kid-field" maxlength="24" placeholder="Hoặc gõ tên bạn mới…" autocomplete="off">
          </div>
          <div class="modal-actions">
            <button class="btn btn-ghost" data-act="kid-cancel">Huỷ · gỡ món đồ</button>
            <button class="btn btn-primary" data-act="kid-ok" data-primary>Tặng quà</button>
          </div>
        </div>
      </div>
    </div>`));

  treeBox = $('.tree-box', root);
  decoLayer = $('.deco-layer', root);
  ornLayer = $('.ornament-layer', root);
  nameLayer = $('.name-layer', root);
  slotLayer = $('.slot-layer', root);
  pile = $('.gift-pile', root);

  root.addEventListener('click', onClick);
  $$('.tray-item', root).forEach((it) => it.addEventListener('pointerdown', onTrayDown));
  $('.kid-field', root).addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); confirmKid($('.kid-field', root).value); }
  });
  window.addEventListener('resize', fitTree);
  window.addEventListener('keydown', onKey);
}

export function enter() {
  active = true;
  renderAll();
  requestAnimationFrame(fitTree);
}

export function leave() {
  active = false;
  if (pending) cancelPending();
  endDrag();
  disarm();
}

export function onEsc() {
  if (!$('[data-modal="kid"]', root).hidden) { cancelPending(); return true; }
  if (armed) { disarm(); return true; }
  return false;
}

// ---------------------------------------------------------
function onClick(e) {
  const chip = e.target.closest('.kid-chips .chip');
  if (chip && !chip.disabled) { confirmKid(chip.dataset.name); return; }
  const slot = e.target.closest('.slot');
  if (slot) { onSlot(Number(slot.dataset.slot)); return; }
  const btn = e.target.closest('[data-act]');
  if (btn) {
    ({
      undo,
      light: toggleLight,
      'kid-ok': () => confirmKid($('.kid-field', root).value),
      'kid-cancel': cancelPending,
    })[btn.dataset.act]?.();
    return;
  }
  // Đang cầm món mà bấm vào cây (ngoài vòng số)
  if (armed && e.target.closest('.tree-box')) toast('Bấm vào một vòng số trống trên cây nhé');
}

// Phím số 1–9 (và 0 = vòng 10): gắn món đang cầm vào vòng số đó
function onKey(e) {
  if (!active || flying || pending || !armed) return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.target;
  if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
  if (!/^[0-9]$/.test(e.key)) return;
  e.preventDefault();
  onSlot(e.key === '0' ? 10 : Number(e.key));
}

// Cây luôn giữ đúng tỉ lệ 600:720 và vừa khung (khung trái — cây chiếm gần hết).
// Thắp đèn: cột phải rút đi, cây ra giữa; khung cây chừa dải trên cho xe tuần lộc và dải dưới cho lời chúc (padding CSS)
function fitTree() {
  const stage = $('.g2-stage', root);
  if (!stage || !stage.clientHeight) return;
  const cs = getComputedStyle(stage);
  const availH = stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
  const h = Math.max(120, Math.min(availH, (stage.clientWidth * 0.9 * 720) / 600));
  treeBox.style.height = `${h}px`;
  treeBox.style.width = `${(h * 600) / 720}px`;
  root.style.setProperty('--gift', `${Math.max(38, Math.min(68, h * 0.095))}px`);
}

// ---------------- Bố trí: đồ có sẵn + vòng trống ----------------
// Toạ độ theo hình cây (viewBox 600×720) — cùng thông số TIERS trong art.js: [đỉnh, đáy, nửa bề ngang]
const TIERS = [[350, 610, 260], [230, 460, 190], [130, 320, 130], [70, 200, 80]];
function halfWidth(y) {
  let w = -1;
  TIERS.forEach(([a, b, hw]) => { if (y >= a && y <= b) w = Math.max(w, (hw * (y - a)) / (b - a)); });
  return w;
}
// Các chỗ có thể treo đồ: lưới so le nằm gọn trong thân cây
function spotPool() {
  const pool = [];
  for (let r = 0, y = 170; y <= 595; r++, y += 58) {
    const w = halfWidth(y) - 10;
    if (w < 0) continue;
    const off = r % 2 ? 33 : 0;
    const xs = new Set();
    for (let d = off; d <= w; d += 66) { xs.add(300 + d); xs.add(300 - d); }
    [...xs].forEach((x) => pool.push([x, y]));
  }
  return pool;
}
// Chọn rải đều (lấy điểm xa nhất so với các điểm đã chọn), bắt đầu từ giữa cây
function spread(pool, count) {
  const chosen = [];
  const left = pool.slice();
  let first = left.reduce((b, p) => (Math.hypot(p[0] - 300, p[1] - 380) < Math.hypot(b[0] - 300, b[1] - 380) ? p : b), left[0]);
  while (chosen.length < count && left.length) {
    const pick = chosen.length ? left.reduce((best, p) => (minDist(p, chosen) > minDist(best, chosen) ? p : best), left[0]) : first;
    chosen.push(pick);
    left.splice(left.indexOf(pick), 1);
  }
  return chosen;
}
const minDist = (p, list) => Math.min(...list.map((q) => Math.hypot(p[0] - q[0], p[1] - q[1])));
const byReading = (a, b) => (a[1] - b[1]) || (a[0] - b[0]);
const DECO_TYPES = ['red-ball', 'gold-ball', 'candy', 'bell', 'star', 'snowman', 'stocking', 'mitten'];

let layoutCache = null;
// { slots: [{ n, x, y }] (x, y theo %), deco: [{ type, x, y }] }
function layout() {
  const n = Math.max(1, store.kids().length || 9);
  if (layoutCache && layoutCache.n === n) return layoutCache;
  const pool = spotPool();
  const slotCount = Math.min(n, pool.length);
  const decoCount = Math.max(0, Math.min(DECO_COUNT, pool.length - slotCount));
  const all = spread(pool, slotCount + decoCount).sort(byReading);
  // Vòng trống cũng rải đều khắp cây (ngọn, hai bên, gốc), còn lại là đồ có sẵn
  const slotPts = new Set(spread(all, slotCount));
  const pct = ([x, y]) => ({ x: +(x / 6).toFixed(2), y: +(y / 7.2).toFixed(2) });
  const slots = [], deco = [];
  all.forEach((p) => {
    if (slotPts.has(p)) slots.push({ n: slots.length + 1, ...pct(p) });     // đánh số theo thứ tự đọc: trên → dưới, trái → phải
    else deco.push({ type: DECO_TYPES[deco.length % DECO_TYPES.length], ...pct(p) });
  });
  layoutCache = { n, slots, deco };
  return layoutCache;
}

// ---------------- Dữ liệu ----------------
const treeState = () => store.getState().tree;
const received = () => treeState().items.map((i) => i.kid);
const isReceived = (name) => received().some((k) => store.normalize(k) === store.normalize(name));
const takenSlots = () => new Set(treeState().items.map((i) => i.slot).filter(Boolean).concat(pending && pending.slot ? [pending.slot] : []));
const freeSlots = () => layout().slots.filter((s) => !takenSlots().has(s.n));

function totals() {
  const list = store.kids();
  const known = new Set(list.map(store.normalize));
  const extra = new Set(received().map(store.normalize).filter((k) => !known.has(k)));
  return { got: treeState().items.length, total: list.length + extra.size };
}

function renderAll() {
  const lay = layout();
  decoLayer.innerHTML = lay.deco.map((d) => `
    <div class="orn deco" style="left:${d.x}%;top:${d.y}%"><div class="orn-art">${ornamentSVG(d.type)}</div></div>`).join('');
  ornLayer.innerHTML = '';
  nameLayer.innerHTML = '';
  pile.innerHTML = '';
  treeState().items.forEach((it, i) => {
    ornLayer.appendChild(makeOrnament(it, false));
    if (it.kid) nameLayer.appendChild(makeName(it));
    pile.appendChild(makeGift(it, i, false));
  });
  $('.greet-name', root).textContent = store.babyPhrase();
  setLit(treeState().lit, false);
  renderSlots();
  updateCounter();
}

// Vòng số trống (vòng đã có món thì không vẽ)
function renderSlots() {
  const taken = takenSlots();
  slotLayer.innerHTML = layout().slots.filter((s) => !taken.has(s.n)).map((s) => `
    <button class="slot" data-slot="${s.n}" style="left:${s.x}%;top:${s.y}%" title="Vòng số ${s.n}"><b>${s.n}</b></button>`).join('');
  slotLayer.classList.toggle('ready', !!armed);
}

function updateCounter() {
  const { got, total } = totals();
  $('.got', root).textContent = got;
  $('.total', root).textContent = total;
  $('.g2-counter', root).classList.toggle('done', total > 0 && got >= total);
  $('[data-act="undo"]', root).disabled = !treeState().items.length;
  // Kín hết vòng số → nút Thắp sáng nhấp nháy mời MC bấm
  const full = layout().slots.length > 0 && !freeSlots().length && !pending;
  $('[data-act="light"]', root).classList.toggle('beckon', full && !treeState().lit);
}

function makeOrnament(it, animate) {
  return el(`
    <div class="orn ${animate ? 'swing' : ''}" ${it.id ? `data-id="${it.id}"` : ''} style="left:${it.x}%;top:${it.y}%">
      <div class="orn-art">${ornamentSVG(it.type)}</div>
    </div>`);
}

// Tên bé nằm ở lớp riêng phía trên mọi món đồ → không bị món treo bên dưới che mất
function makeName(it) {
  return el(`<span class="orn-name" data-id="${it.id}" style="left:${it.x}%;top:${(+it.y + 4.6).toFixed(2)}%">${esc(it.kid)}</span>`);
}

// Xếp quà dưới gốc cây: tối đa 12 bé → 1 hàng; đông hơn → 2 hàng, hàng sau đặt hẳn lên trên hàng trước
// (không chồng lấp) để tên bé trên hộp nào cũng đọc được. Chỗ tính theo tổng số bé → hàng luôn cân giữa gốc cây.
function giftSlot(i) {
  const total = Math.max(layout().slots.length, treeState().items.length, i + 1);
  const perRow = total <= 12 ? total : Math.ceil(total / 2);
  const row = Math.floor(i / perRow);
  const cap = row === 0 ? perRow : total - perRow;
  const dx = (i % perRow - (cap - 1) / 2) * 1.12;
  return { dx, dy: row * 1.04, row };
}

function makeGift(it, i, animate) {
  const { dx, dy, row } = giftSlot(i);
  return el(`
    <div class="gift ${animate ? 'drop' : ''}" data-id="${it.id}" style="--dx:${dx};--dy:${dy};z-index:${50 - row}">
      <div class="gift-art">${giftSVG(it.color ?? i)}</div>
      <span class="gift-tag">${esc(it.kid)}</span>
    </div>`);
}

// ---------------- Chọn món: bấm (cầm món) hoặc kéo thả ----------------
function onTrayDown(e) {
  if (pending || flying || treeState().lit) return;
  e.preventDefault();
  const item = e.currentTarget;
  press = { item, type: item.dataset.type, x: e.clientX, y: e.clientY };
  window.addEventListener('pointermove', onPressMove);
  window.addEventListener('pointerup', onPressUp, { once: true });
  window.addEventListener('pointercancel', onPressUp, { once: true });
}

function onPressMove(e) {
  if (drag) { moveGhost(e.clientX, e.clientY); return; }
  if (!press || Math.hypot(e.clientX - press.x, e.clientY - press.y) < 8) return;
  startDrag(press.item, e.clientX, e.clientY);      // rê chuột → chuyển sang kéo thả
}

function onPressUp(e) {
  window.removeEventListener('pointermove', onPressMove);
  if (drag) { onDragEnd(e); press = null; return; }
  const p = press;
  press = null;
  if (!p || e.type !== 'pointerup') return;
  if (armed === p.type) disarm(); else arm(p.type);   // bấm lần nữa vào món đang cầm = bỏ cầm
}

function arm(type) {
  armed = type;
  sfx.pick();
  $$('.tray-item', root).forEach((t) => t.classList.toggle('armed', t.dataset.type === type));
  const orn = ORNAMENTS.find((o) => o.type === type);
  const free = freeSlots();
  $('.g2-sub', root).innerHTML = free.length
    ? `Đang cầm <b>${esc(orn ? orn.name : 'đồ trang trí')}</b> · bấm vào vòng số trên cây (hoặc phím số) · <kbd>Esc</kbd> để bỏ`
    : `Đang cầm <b>${esc(orn ? orn.name : 'đồ trang trí')}</b> · cây đã kín chỗ — bấm Hoàn tác nếu muốn đổi`;
  slotLayer.classList.add('ready');
}

function disarm() {
  armed = null;
  if (!root) return;
  $$('.tray-item', root).forEach((t) => t.classList.remove('armed'));
  $('.g2-sub', root).textContent = SUB_TEXT;
  slotLayer.classList.remove('ready');
}

// Bấm vòng số (hoặc phím số)
function onSlot(n) {
  if (pending || flying || treeState().lit) return;
  const slot = layout().slots.find((s) => s.n === n);
  if (!slot) { toast(`Không có vòng số ${n}`); return; }
  if (takenSlots().has(n)) { toast(`Vòng số ${n} đã có món đồ rồi`); return; }
  if (!armed) { toast('Bấm chọn một món đồ trên bảng trước nhé'); return; }
  flyTo(armed, slot);
}

// Món đồ bay từ bảng lên đúng vòng số
function flyTo(type, slot) {
  const src = $(`.tray-item[data-type="${type}"] .tray-orn`, root).getBoundingClientRect();
  const tr = treeBox.getBoundingClientRect();
  const w = tr.width * 0.11, h = w * 1.1;            // đúng cỡ món đồ trên cây (.orn: 11% bề ngang)
  const tx = tr.left + (slot.x / 100) * tr.width - w / 2;
  const ty = tr.top + (slot.y / 100) * tr.height - h / 2;
  const ghost = el(`<div class="fly-ghost" style="width:${w}px;height:${h}px">${ornamentSVG(type)}</div>`);
  ghost.style.transform = `translate(${src.left + src.width / 2 - w / 2}px, ${src.top + src.height / 2 - h / 2}px)`;
  document.body.appendChild(ghost);
  flying = true;
  disarm();
  sfx.pick();
  requestAnimationFrame(() => requestAnimationFrame(() => {
    ghost.style.transform = `translate(${tx}px, ${ty}px)`;
  }));
  setTimeout(() => {
    ghost.remove();
    flying = false;
    if (!active || treeState().lit) return;
    placePending(type, slot.x, slot.y, slot.n);
  }, 750);
}

// ---------------- Kéo thả: thả gần vòng số nào thì hút vào vòng đó ----------------
function startDrag(item, x, y) {
  const rect = $('.tray-orn', item).getBoundingClientRect();
  const size = Math.max(64, treeBox.getBoundingClientRect().width * 0.12);
  const ghost = el(`<div class="drag-ghost" style="width:${size}px;height:${size * 1.1}px">${ornamentSVG(item.dataset.type)}</div>`);
  document.body.appendChild(ghost);
  drag = { type: item.dataset.type, ghost, startRect: rect, size };
  disarm();
  moveGhost(x, y);
  item.classList.add('picked');
  sfx.pick();
}

function moveGhost(x, y) {
  drag.ghost.style.transform = `translate(${x - drag.size / 2}px, ${y - drag.size * 0.55}px)`;
  const near = nearestSlot(x, y);
  drag.ghost.classList.toggle('over', !!near);
  $$('.slot', slotLayer).forEach((s) => s.classList.toggle('hot', !!near && Number(s.dataset.slot) === near.n));
}

// Vòng trống gần điểm (x, y) nhất, trong bán kính ~1 món đồ
function nearestSlot(x, y) {
  const r = treeBox.getBoundingClientRect();
  if (!r.width) return null;
  let best = null, bd = Infinity;
  freeSlots().forEach((s) => {
    const d = Math.hypot(r.left + (s.x / 100) * r.width - x, r.top + (s.y / 100) * r.height - y);
    if (d < bd) { bd = d; best = s; }
  });
  return bd <= r.width * 0.12 ? best : null;
}

function onDragEnd(e) {
  if (!drag) return;
  const { type, ghost, startRect, size } = drag;
  $$('.tray-item', root).forEach((t) => t.classList.remove('picked'));
  $$('.slot', slotLayer).forEach((s) => s.classList.remove('hot'));
  const near = e.type === 'pointerup' && !treeState().lit ? nearestSlot(e.clientX, e.clientY) : null;
  if (near) {
    ghost.remove();
    drag = null;
    placePending(type, near.x, near.y, near.n);
  } else {
    // không thả trúng vòng trống: món đồ bay về khay
    ghost.classList.add('return');
    ghost.style.transform = `translate(${startRect.left + startRect.width / 2 - size / 2}px, ${startRect.top + startRect.height / 2 - size * 0.55}px) scale(.6)`;
    ghost.style.opacity = '0';
    setTimeout(() => ghost.remove(), 450);
    drag = null;
    if (e.type === 'pointerup') toast('Thả món đồ vào một vòng số trống nhé!');
  }
}

// Rời màn hình giữa lúc đang kéo: dọn món đồ đang cầm, trả khay về bình thường
function endDrag() {
  window.removeEventListener('pointermove', onPressMove);
  press = null;
  if (!drag) return;
  drag.ghost.remove();
  drag = null;
  $$('.tray-item', root).forEach((t) => t.classList.remove('picked'));
}

// ---------------- Chọn tên bé ----------------
function placePending(type, x, y, slot) {
  const node = makeOrnament({ type, x, y }, true);
  ornLayer.appendChild(node);
  sfx.drop();
  sfx.ting();
  pending = { type, x, y, slot, node };
  renderSlots();
  setTimeout(() => sparkleAt(node), 150);
  openKid(type);
}

function openKid(type) {
  const orn = ORNAMENTS.find((o) => o.type === type);
  $('.kid-title', root).textContent = `Bạn nhỏ nào vừa treo ${orn ? orn.name.toLowerCase() : 'đồ trang trí'}?`;
  const kids = store.kids();
  $('.kid-chips', root).innerHTML = kids.length
    ? kids.map((k) => `<button class="chip" data-name="${esc(k)}" ${isReceived(k) ? 'disabled' : ''}>${esc(k)}</button>`).join('')
    : '<p class="modal-sub">Chưa có danh sách các bé — gõ tên bên dưới nhé.</p>';
  const field = $('.kid-field', root);
  field.value = '';
  $('[data-modal="kid"]', root).hidden = false;
}

function closeKid() {
  $('.kid-field', root).blur();
  $('[data-modal="kid"]', root).hidden = true;
}

function cancelPending() {
  if (!pending) { closeKid(); return; }
  const n = pending.node;
  n.classList.add('fade-out');
  setTimeout(() => n.remove(), 400);
  pending = null;
  closeKid();
  renderSlots();
  updateCounter();
}

function confirmKid(raw) {
  const typed = (raw || '').trim();
  if (!pending) return;
  if (!typed) { $('.kid-field', root).focus(); toast('Chọn hoặc gõ tên bé nhé'); return; }
  // Gõ tay tên có trong danh sách → dùng đúng cách viết trong danh sách ("bin" → "Bin")
  const name = store.kids().find((k) => store.normalize(k) === store.normalize(typed)) || typed;
  if (isReceived(name)) { toast(`Bạn ${name} đã nhận quà rồi`); return; }

  const items = treeState().items;
  const item = {
    id: Date.now(),
    type: pending.type,
    x: +pending.x.toFixed(2),
    y: +pending.y.toFixed(2),
    slot: pending.slot || 0,
    kid: name,
    color: Math.floor(Math.random() * 7),
  };
  const index = items.length;
  store.update((s) => { s.tree.items.push(item); });

  // gắn tên dưới món đồ vừa treo
  pending.node.dataset.id = item.id;
  nameLayer.appendChild(makeName(item));
  pending = null;
  closeKid();
  renderSlots();

  // hộp quà rơi nhẹ xuống gốc cây
  const gift = makeGift(item, index, true);
  pile.appendChild(gift);
  setTimeout(() => { sfx.drop(); sparkleAt(gift); }, 1050);
  setTimeout(() => sfx.sparkle(), 1250);
  updateCounter();
}

function sparkleAt(node) {
  const r = node.getBoundingClientRect();
  for (let i = 0; i < 10; i++) {
    const s = document.createElement('i');
    s.className = 'spark';
    const a = (i / 10) * Math.PI * 2;
    s.style.left = `${r.left + r.width / 2}px`;
    s.style.top = `${r.top + r.height / 2}px`;
    s.style.setProperty('--tx', `${Math.cos(a) * (40 + Math.random() * 30)}px`);
    s.style.setProperty('--ty', `${Math.sin(a) * (30 + Math.random() * 30) - 20}px`);
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 1200);
  }
}

// ---------------- Hoàn tác ----------------
function undo() {
  const items = treeState().items;
  if (!items.length || pending || flying) return;
  const last = items[items.length - 1];
  store.update((s) => { s.tree.items.pop(); });
  // Gỡ đúng món đồ + hộp quà của lượt này (theo id), kể cả khi bấm Hoàn tác liên tục
  [$(`.orn[data-id="${last.id}"]`, ornLayer), $(`.orn-name[data-id="${last.id}"]`, nameLayer), $(`.gift[data-id="${last.id}"]`, pile)].forEach((n) => {
    if (!n) return;
    n.removeAttribute('data-id');
    n.classList.add('fade-out');
    setTimeout(() => n.remove(), 400);
  });
  renderSlots();
  updateCounter();
  toast(`Đã gỡ món đồ của ${last.kid}`);
}

// ---------------- Thắp sáng ----------------
function toggleLight() {
  if (pending || flying) return;     // đang treo / hỏi tên bé thì chưa cho thắp/tắt đèn
  const on = !treeState().lit;
  disarm();
  store.update((s) => { s.tree.lit = on; });
  setLit(on, true);
  updateCounter();
}

function setLit(on, withSound) {
  const g2 = root.querySelector('.g2');
  // Ghi lại chỗ cây + quà trước khi đổi bố cục để làm hiệu ứng trượt ra giữa & phóng to
  const before = withSound && active ? [treeBox.getBoundingClientRect(), pile.getBoundingClientRect()] : null;
  g2.classList.toggle('lit', on);
  $('.light-label', root).textContent = on ? 'Tắt đèn cây thông' : 'Thắp sáng cây thông';
  fitTree();
  if (before && before[0].width) glide(before[0], before[1]);
  if (on && withSound) sfx.bloom();
}

// Cây (và đống quà) lướt từ chỗ cũ sang chỗ mới, đổi cỡ mượt trong ~1 giây
function glide(oldTree, oldPile) {
  const nt = treeBox.getBoundingClientRect();
  const np = pile.getBoundingClientRect();
  const k = oldTree.width / nt.width;
  const anim = [
    [treeBox, `translate(${oldTree.left - nt.left}px, ${oldTree.top - nt.top}px) scale(${k})`],
    [pile, `translate(${oldPile.left - np.left}px, ${oldPile.top - np.top}px)`],
  ];
  for (const [node, from] of anim) {
    node.style.transition = 'none';
    node.style.transformOrigin = '0 0';
    node.style.transform = from;
  }
  treeBox.offsetWidth;    // ép trình duyệt vẽ vị trí cũ trước khi chạy hiệu ứng
  for (const [node] of anim) {
    node.style.transition = 'transform 1.1s cubic-bezier(.45, 0, .2, 1)';
    node.style.transform = '';
    node.addEventListener('transitionend', () => { node.style.transition = ''; node.style.transformOrigin = ''; }, { once: true });
  }
}
