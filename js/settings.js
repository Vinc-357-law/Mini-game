// Màn hình Cài đặt
import * as store from './storage.js';
import { clearPhotos, putFile, deleteFile } from './db.js';
import { el, esc, toast, download } from './ui.js';
import * as form from './form.js';

const FIELDS = [
  {
    key: 'careers', label: 'Bộ bốc nghề (Game 1)',
    hint: 'Mỗi dòng: <code>Món đồ | Nghề | biểu tượng</code>, ví dụ <code>Micro | Ca sĩ / MC | 🎤</code>. Có sẵn hình bé mặc đồ cho 12 món của bộ bốc nghề và các nghề quen thuộc (bác sĩ, đầu bếp, cảnh sát, giáo viên…); nghề khác mặc áo len Noel, đội vương miện. Sửa danh sách xong nhớ chép lại vào Form.',
    count: () => `${store.careers().length} món`,
  },
  {
    key: 'kids', label: 'Các bé dự tiệc (Game 2)',
    hint: 'Mỗi dòng một tên. <b>Số bé = số vòng trống đánh số trên cây thông</b> (cây có sẵn 15 món trang trí). Dùng để chọn nhanh tên bé khi phát quà.',
    count: () => `${store.kids().length} bé`,
  },
  {
    key: 'guests', label: 'Danh sách khách (Game 3)',
    hint: 'Mỗi dòng: <code>Tên khách | Bàn 5</code> (có thể chỉ ghi số bàn). Trên 30 khách, bánh trong lò sẽ hiện số bàn thay vì tên.',
    count: () => {
      const n = store.guests().length;
      return n > 30 ? `${n} khách · hiện số bàn` : `${n} khách`;
    },
  },
  {
    key: 'prizes', label: 'Giải thưởng (Game 3)',
    hint: 'Mỗi dòng: <code>Tên giải | Phần quà | Số lượng</code>. Xếp từ giải <b>thấp</b> đến giải <b>cao</b> — game bốc lần lượt theo thứ tự này.',
    count: () => `${store.prizeSlots().length} lượt bốc`,
  },
];

const TRIMMED = new Set(['formUrl', 'sheetUrl']);

let root;
// Tự lưu sau khi ngừng gõ 350ms. Ô đang chờ lưu được ghi ngay khi chuyển sang ô khác,
// khi rời màn hình, đóng trang, hoặc trước khi Xuất / Nhập / Khôi phục.
let saveTimer = 0;
let pendingField = null;

function flush() {
  clearTimeout(saveTimer);
  const f = pendingField;
  pendingField = null;
  if (!f) return;
  const key = f.dataset.key;
  store.update((st) => { st.settings[key] = TRIMMED.has(key) ? f.value.trim() : f.value; });
  if (root) {
    refreshCounts();
    refreshFormState();
    const s = root.querySelector('#saveState');
    if (s) s.textContent = 'Đã lưu ✓';
  }
}
window.addEventListener('pagehide', flush);

export function init(section) {
  root = section;
  render();
}

export function leave() { flush(); }

function render() {
  const s = store.settings();
  root.innerHTML = '';
  const wrap = el(`
    <div class="settings">
      <div class="settings-head">
        <div>
          <h2 class="screen-title">Cài đặt</h2>
          <p class="screen-sub">Dán danh sách vào, mỗi dòng một mục. Tự động lưu trong trình duyệt.</p>
        </div>
        <span class="save-state" id="saveState">Đã lưu</span>
      </div>
      <div class="settings-grid">
        <div class="field wide">
          <div class="field-top">
            <label for="f-babyName">Tên em bé thôi nôi</label>
            <span class="seg" role="radiogroup" aria-label="Bé thôi nôi là">
              <label><input type="radio" name="babyGender" value="girl" ${s.babyGender !== 'boy' ? 'checked' : ''}> 👧 Bé gái</label>
              <label><input type="radio" name="babyGender" value="boy" ${s.babyGender === 'boy' ? 'checked' : ''}> 👦 Bé trai</label>
            </span>
          </div>
          <input type="text" id="f-babyName" class="name-input" data-key="babyName" value="${esc(s.babyName)}" maxlength="30" autocomplete="off">
        </div>
        <div class="field wide vote-field">
          <div class="field-top"><label for="f-formUrl">Game 1 · "Bé bốc món gì?"</label><span class="count" id="formState"></span></div>
          <p class="hint"><b>① Mã QR:</b> bạn tự tạo Google Form (câu "Tên của bạn" + câu trắc nghiệm "Bé sẽ bốc món gì?") và mã QR, rồi tải ảnh QR lên đây. Ô link (không bắt buộc) hiện thành chữ dưới mã QR.</p>
          <div class="vote-steps">
            <div class="qr-pick">
              <div class="qr-preview" id="qrPreview"></div>
              <div class="qr-pick-btns">
                <label class="btn btn-primary btn-sm" for="qrFile">Chọn ảnh mã QR…</label>
                <input type="file" id="qrFile" accept="image/*" hidden>
                <button class="btn btn-danger btn-sm" id="btnQrRemove" type="button">Bỏ ảnh</button>
              </div>
            </div>
            <div class="vote-step grow">
              Link Form (hiện dưới mã QR)
              <input type="text" id="f-formUrl" data-key="formUrl" value="${esc(s.formUrl)}" placeholder="https://forms.gle/…" autocomplete="off" spellcheck="false">
            </div>
            <div class="vote-step">
              <button class="btn btn-ghost btn-sm" id="btnCopyCareers" type="button">Chép 12 lựa chọn để dán vào Form</button>
            </div>
          </div>
          <textarea id="copyBox" class="gas-code" readonly hidden spellcheck="false"></textarea>

          <p class="hint"><b>② Chấm điểm:</b> trong Form → Câu trả lời → "Liên kết với Trang tính". Mở Sheet → Chia sẻ → "Bất kỳ ai có đường liên kết – Người xem", rồi dán link Sheet vào đây. Laptop cần mạng lúc công bố.</p>
          <div class="vote-steps">
            <div class="vote-step grow">
              Link Google Sheet câu trả lời
              <input type="text" id="f-sheetUrl" data-key="sheetUrl" value="${esc(s.sheetUrl)}" placeholder="https://docs.google.com/spreadsheets/d/…" autocomplete="off" spellcheck="false">
            </div>
            <div class="vote-step">
              <button class="btn btn-ghost btn-sm" id="btnSheetTest" type="button">Kiểm tra Sheet</button>
            </div>
          </div>
          <p class="sheet-state" id="sheetState" hidden></p>

          <p class="hint"><b>③ Kết quả (bí mật):</b> chọn sẵn món bé đã bốc trong video. Khi bấm công bố, vòng sáng sẽ dừng đúng món này.</p>
          <div class="vote-steps">
            <div class="vote-step grow">
              🔒 Món bé đã bốc
              <select id="f-babyPick"></select>
            </div>
          </div>

          <p class="hint"><b>④ Video bé bốc quà</b> (phát sau màn kết quả): video lưu trong trình duyệt của máy này, không cần chọn lại.</p>
          <div class="vote-steps">
            <div class="vote-step grow"><span id="videoState">Chưa có video</span></div>
            <div class="vote-step row">
              <label class="btn btn-primary btn-sm" for="videoFile">Chọn video…</label>
              <input type="file" id="videoFile" accept="video/*" hidden>
              <button class="btn btn-danger btn-sm" id="btnVideoRemove" type="button">Bỏ video</button>
            </div>
          </div>
        </div>
        ${FIELDS.map((f) => `
          <div class="field">
            <div class="field-top"><label for="f-${f.key}">${f.label}</label><span class="count" data-count="${f.key}"></span></div>
            <p class="hint">${f.hint}</p>
            <textarea id="f-${f.key}" data-key="${f.key}" spellcheck="false">${esc(s[f.key])}</textarea>
          </div>`).join('')}
      </div>

      <div class="settings-actions">
        <button class="btn btn-ghost" id="btnExport">Xuất file sao lưu</button>
        <label class="btn btn-ghost" for="fileImport">Nhập file sao lưu</label>
        <input type="file" id="fileImport" accept="application/json,.json" hidden>
        <span class="spacer"></span>
        <a class="btn btn-primary" href="#home">Xong · Về trang chính</a>
      </div>

      <div class="danger-zone">
        <h3>Làm lại từ đầu</h3>
        <div class="settings-actions" style="margin-top:0">
          <button class="btn btn-danger btn-sm" data-reset="photos">Xoá album thẻ kỷ niệm</button>
          <button class="btn btn-danger btn-sm" data-reset="tree">Làm lại cây thông</button>
          <button class="btn btn-danger btn-sm" data-reset="oven">Làm lại bốc thăm</button>
          <button class="btn btn-danger btn-sm" data-reset="sample">Khôi phục dữ liệu mẫu</button>
        </div>
      </div>
    </div>`);
  root.appendChild(wrap);
  refreshCounts();

  const state = wrap.querySelector('#saveState');
  wrap.addEventListener('input', (e) => {
    if (!e.target.dataset.key) return;
    if (pendingField && pendingField !== e.target) flush();   // ô trước chưa kịp lưu → lưu ngay
    pendingField = e.target;
    state.textContent = 'Đang lưu…';
    clearTimeout(saveTimer);
    saveTimer = setTimeout(flush, 350);
  });

  wrap.querySelector('#btnExport').addEventListener('click', () => {
    flush();
    const blob = new Blob([store.exportJSON()], { type: 'application/json' });
    const d = new Date();
    download(blob, `thoinoi-saoluu-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}.json`);
  });

  wrap.querySelector('#fileImport').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    e.target.value = '';      // để chọn lại đúng file đó lần sau vẫn nhập được
    if (!file) return;
    flush();
    try {
      store.importJSON(await file.text());
      render();
      toast('Đã nhập dữ liệu từ file sao lưu');
    } catch (err) {
      toast('Không đọc được file: ' + err.message, 3500);
    }
  });

  wrap.querySelectorAll('[data-reset]').forEach((b) => b.addEventListener('click', async () => {
    const kind = b.dataset.reset;
    const msg = {
      photos: 'Xoá toàn bộ thẻ kỷ niệm trong album? Không thể hoàn tác.',
      tree: 'Gỡ hết đồ trang trí và quà ở cây thông, làm lại từ đầu?',
      oven: 'Xoá kết quả bốc thăm (bảng "Đã trúng") để bốc lại từ đầu?',
      sample: 'Thay toàn bộ danh sách hiện tại bằng dữ liệu mẫu? (Giữ nguyên link Google Form và ảnh mã QR)',
    }[kind];
    flush();
    if (!confirm(msg)) return;
    if (kind === 'photos') await clearPhotos();
    if (kind === 'tree') store.resetTree();
    if (kind === 'oven') store.resetOven();
    if (kind === 'sample') { store.resetSettingsToSample(); render(); }
    toast('Đã làm lại ✓');
  }));

  // ----- Bé gái / bé trai -----
  wrap.querySelectorAll('input[name="babyGender"]').forEach((r) => r.addEventListener('change', () => {
    store.update((st) => { st.settings.babyGender = r.value; });
    state.textContent = 'Đã lưu ✓';
  }));

  // ----- Google Form -----
  const copyText = async (text, okMsg) => {
    const box = wrap.querySelector('#copyBox');
    box.value = text;
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch { /* thử cách khác */ }
    if (!ok) {
      box.hidden = false;
      box.select();
      try { ok = document.execCommand('copy'); } catch { ok = false; }
    }
    if (ok) { box.hidden = true; toast(okMsg, 4000); }
    else toast('Không tự chép được — bôi đen toàn bộ chữ trong ô bên dưới rồi bấm Ctrl+C', 5000);
  };
  // Ảnh mã QR tự tạo: thu nhỏ còn tối đa 800px (giữ nét, không làm mờ ô vuông) rồi lưu dạng data URL
  wrap.querySelector('#qrFile').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    try {
      const url = await shrinkImage(file, 800);
      store.update((st) => { st.settings.qrImage = url; });
      refreshFormState();
      toast('Đã lưu ảnh mã QR ✓', 2500);
    } catch (err) {
      toast(`Không đọc được ảnh: ${err.message}`, 3500);
    }
  });
  wrap.querySelector('#btnQrRemove').addEventListener('click', () => {
    store.update((st) => { st.settings.qrImage = ''; });
    refreshFormState();
  });
  // Chép các lựa chọn (mỗi dòng một món, vd "🎤 Micro – Ca sĩ / MC") để dán vào câu trắc nghiệm của Form
  wrap.querySelector('#btnCopyCareers').addEventListener('click', () => {
    flush();
    const list = store.careers();
    copyText(list.map((c) => c.formLabel).join('\n'), `Đã chép ${list.length} lựa chọn ✓ — dán vào ô lựa chọn đầu tiên của câu hỏi trong Form`);
  });

  // ----- Google Sheet câu trả lời -----
  wrap.querySelector('#btnSheetTest').addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    flush();
    const out = wrap.querySelector('#sheetState');
    out.hidden = false;
    out.className = 'sheet-state';
    if (!form.hasSheet()) { out.textContent = 'Link chưa đúng — cần link dạng https://docs.google.com/spreadsheets/d/…'; out.classList.add('bad'); return; }
    btn.disabled = true;
    out.textContent = 'Đang đọc Sheet…';
    try {
      const d = await form.readAnswers();
      const extra = [
        d.dupes ? `${d.dupes} lượt gửi lại của cùng một người (chỉ tính lượt đầu)` : '',
        d.unknown ? `${d.unknown} câu trả lời không khớp món nào trong danh sách` : '',
        d.total && d.nameCol < 0 ? 'không tìm thấy cột tên khách' : '',
      ].filter(Boolean).join(' · ');
      out.textContent = `✓ Đọc được ${d.total} câu trả lời${extra ? ` · ${extra}` : ''}`;
      out.classList.add(d.unknown ? 'warn' : 'ok');
    } catch (err) {
      out.textContent = err.message;
      out.classList.add('bad');
    } finally {
      btn.disabled = false;
    }
  });

  // ----- Món bé đã bốc (bí mật) -----
  wrap.querySelector('#f-babyPick').addEventListener('change', (e) => {
    store.update((st) => { st.settings.babyPick = e.target.value; });
    state.textContent = 'Đã lưu ✓';
  });

  // ----- Video bé bốc quà (lưu trong IndexedDB) -----
  wrap.querySelector('#videoFile').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    const vs = wrap.querySelector('#videoState');
    vs.textContent = `Đang lưu video "${file.name}"…`;
    try {
      await putFile('video', { blob: file, name: file.name, size: file.size, type: file.type, ts: Date.now() });
      store.update((st) => { st.settings.videoName = file.name; st.settings.videoSize = file.size; });
      toast('Đã lưu video ✓', 2500);
    } catch (err) {
      toast(`Chưa lưu được video: ${err && err.message ? err.message : 'bộ nhớ trình duyệt không đủ'}`, 5000);
    }
    refreshFormState();
  });
  wrap.querySelector('#btnVideoRemove').addEventListener('click', async () => {
    try { await deleteFile('video'); } catch { /* bỏ qua */ }
    store.update((st) => { st.settings.videoName = ''; st.settings.videoSize = 0; });
    refreshFormState();
  });
  refreshFormState();
}

// Đọc ảnh, thu nhỏ nếu quá lớn (vẽ không làm mịn để mã QR vẫn sắc nét)
function shrinkImage(file, max) {
  return new Promise((resolve, reject) => {
    if (!/^image\//.test(file.type)) { reject(new Error('file không phải ảnh')); return; }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('lỗi đọc file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('ảnh hỏng'));
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height));
        if (k === 1 && reader.result.length < 1.5e6) { resolve(reader.result); return; }
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * k);
        c.height = Math.round(img.height * k);
        const g = c.getContext('2d');
        g.imageSmoothingEnabled = false;
        g.fillStyle = '#fff';
        g.fillRect(0, 0, c.width, c.height);
        g.drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL('image/png'));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function refreshFormState() {
  if (!root) return;
  const img = form.qrImage();
  const v = root.querySelector('#formState');
  const own = form.uploadedQR();
  if (v) v.textContent = own ? 'Đang dùng ảnh QR vừa tải lên' : 'Đang dùng ảnh QR có sẵn';
  const pv = root.querySelector('#qrPreview');
  if (pv) pv.innerHTML = `<img src="${img}" alt="Mã QR">`;
  const rm = root.querySelector('#btnQrRemove');
  if (rm) { rm.hidden = !own; rm.textContent = 'Dùng lại ảnh có sẵn'; }
  // Danh sách chọn món bé đã bốc — theo bộ bốc nghề hiện tại
  const sel = root.querySelector('#f-babyPick');
  if (sel) {
    const cur = store.settings().babyPick || '';
    const list = store.careers();
    const lost = cur && !list.some((c) => c.slug === cur);
    sel.innerHTML = `<option value="">— Chưa chọn —</option>${list.map((c) => `<option value="${esc(c.slug)}">${esc(c.formLabel)}</option>`).join('')}`
      + (lost ? '<option value="" disabled>(Món đã chọn không còn trong danh sách — chọn lại)</option>' : '');
    sel.value = lost ? '' : cur;
  }
  const vs = root.querySelector('#videoState');
  const s = store.settings();
  if (vs) vs.textContent = s.videoName ? `🎬 ${s.videoName}${s.videoSize ? ` · ${(s.videoSize / 1048576).toFixed(1)} MB` : ''}` : 'Chưa có video';
  const vr = root.querySelector('#btnVideoRemove');
  if (vr) vr.hidden = !s.videoName;
}

function refreshCounts() {
  if (!root) return;
  FIELDS.forEach((f) => {
    const c = root.querySelector(`[data-count="${f.key}"]`);
    if (c) c.textContent = f.count();
  });
}

export function enter() { render(); }
