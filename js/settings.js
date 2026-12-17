// Màn hình Cài đặt
import * as store from './storage.js';
import { clearPhotos } from './db.js';
import { el, esc, toast, download } from './ui.js';
import * as form from './form.js';

const FIELDS = [
  {
    key: 'careers', label: 'Danh sách nghề (Game 1)',
    hint: 'Mỗi dòng: <code>Tên nghề | biểu tượng</code>. Có sẵn hình cho 16 nghề: Bác sĩ, Phi hành gia, Đầu bếp, Lính cứu hỏa, Họa sĩ, Ca sĩ, Cảnh sát, Giáo viên, Lập trình viên, Phi công, Nhà khoa học, Kỹ sư xây dựng, Doanh nhân, Cầu thủ bóng đá, Luật sư, Kiến trúc sư. Nghề khác mặc áo len Noel, đội vương miện. Nhớ sửa giống hệt trong Google Form.',
    count: () => `${store.careers().length} nghề`,
  },
  {
    key: 'kids', label: 'Các bé dự tiệc (Game 2)',
    hint: 'Mỗi dòng một tên. Dùng để chọn nhanh tên bé khi phát quà ở cây thông.',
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

const TRIMMED = new Set(['formUrl']);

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
          <div class="field-top"><label for="f-formUrl">Mã QR · Game 1 "Bé chọn nghề gì?"</label><span class="count" id="formState"></span></div>
          <p class="hint">Bạn tự tạo Google Form và mã QR, rồi tải ảnh QR lên đây để hiện trên máy chiếu. Ô link (không bắt buộc) hiện thành chữ dưới mã QR cho khách gõ tay.</p>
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
              <button class="btn btn-ghost btn-sm" id="btnCopyCareers" type="button">Chép danh sách nghề để dán vào Form</button>
            </div>
          </div>
          <textarea id="copyBox" class="gas-code" readonly hidden spellcheck="false"></textarea>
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
  // Chép tên các nghề (mỗi dòng một nghề) để dán vào câu hỏi trắc nghiệm của Form
  wrap.querySelector('#btnCopyCareers').addEventListener('click', () => {
    flush();
    copyText(store.careers().map((c) => c.name).join('\n'), `Đã chép ${store.careers().length} nghề ✓ — dán vào ô lựa chọn đầu tiên của Form`);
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
  if (v) v.textContent = img ? 'Đã có ảnh QR' : form.hasQR() ? 'Web tự vẽ QR từ link' : 'Chưa có mã QR';
  const pv = root.querySelector('#qrPreview');
  if (pv) pv.innerHTML = img ? `<img src="${img}" alt="Mã QR">` : '<span>Chưa có ảnh</span>';
  const rm = root.querySelector('#btnQrRemove');
  if (rm) rm.hidden = !img;
}

function refreshCounts() {
  if (!root) return;
  FIELDS.forEach((f) => {
    const c = root.querySelector(`[data-count="${f.key}"]`);
    if (c) c.textContent = f.count();
  });
}

export function enter() { render(); }
