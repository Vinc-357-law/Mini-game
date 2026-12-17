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
          <div class="field-top"><label for="f-formUrl">Google Form · Game 1 "Bé chọn nghề gì?"</label><span class="count" id="formState"></span></div>
          <p class="hint">Khách quét mã QR mở Google Form để đoán nghề. Cách tạo Form xem README mục 7 (khoảng 5 phút). Cần Internet ở tiệc.</p>
          <div class="vote-steps">
            <div class="vote-step grow">
              <b>1.</b> Link Google Form (để tạo mã QR)
              <input type="text" id="f-formUrl" data-key="formUrl" value="${esc(s.formUrl)}" placeholder="https://forms.gle/…" autocomplete="off" spellcheck="false">
            </div>
            <div class="vote-step">
              <button class="btn btn-primary btn-sm" id="btnCopyFormScript" type="button">⚡ Chép mã tạo Form tự động</button>
              <button class="btn btn-ghost btn-sm" id="btnCopyCareers" type="button">Chép danh sách nghề cho Form</button>
            </div>
            <div class="vote-step grow">
              <b>2.</b> Link Google Sheet câu trả lời (để hiện số phiếu, không bắt buộc)
              <input type="text" id="f-sheetUrl" data-key="sheetUrl" value="${esc(s.sheetUrl)}" placeholder="https://docs.google.com/spreadsheets/d/…" autocomplete="off" spellcheck="false">
            </div>
            <div class="vote-step">
              <button class="btn btn-ghost btn-sm" id="btnTestSheet" type="button">Kiểm tra đọc phiếu</button>
              <span class="vote-test" id="sheetTest"></span>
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
      sample: 'Thay toàn bộ danh sách hiện tại bằng dữ liệu mẫu? (Giữ nguyên link Google Form / Sheet)',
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
  // Mã Apps Script tự tạo Form + Sheet câu trả lời (README mục 7, cách nhanh)
  wrap.querySelector('#btnCopyFormScript').addEventListener('click', () => {
    flush();
    if (!store.careers().length) { toast('Danh sách nghề đang trống', 3000); return; }
    copyText(buildFormScript(), 'Đã chép mã ✓ — dán vào script.new rồi bấm Chạy (README mục 7)');
  });
  // Chép tên các nghề (mỗi dòng một nghề) để dán vào câu hỏi trắc nghiệm của Form
  wrap.querySelector('#btnCopyCareers').addEventListener('click', () => {
    flush();
    copyText(store.careers().map((c) => c.name).join('\n'), `Đã chép ${store.careers().length} nghề ✓ — dán vào ô lựa chọn đầu tiên của Form`);
  });
  const sheetTest = wrap.querySelector('#sheetTest');
  wrap.querySelector('#btnTestSheet').addEventListener('click', async () => {
    flush();
    if (!form.hasSheet()) { sheetTest.textContent = 'Dán link Google Sheet câu trả lời vào ô số 2 trước nhé'; sheetTest.className = 'vote-test bad'; return; }
    sheetTest.textContent = 'Đang đọc…';
    sheetTest.className = 'vote-test';
    try {
      const v = await form.readVotes();
      sheetTest.textContent = `Đọc được ✓ · ${v.total} phiếu`;
      sheetTest.className = 'vote-test good';
    } catch (err) {
      sheetTest.textContent = err.message;
      sheetTest.className = 'vote-test bad';
    }
  });
  refreshFormState();
}

// Mã Google Apps Script: tạo Form (2 câu hỏi, đúng danh sách nghề), Sheet câu trả lời đã chia sẻ xem,
// rồi in ra 2 link để dán vào Cài đặt. Chạy 1 lần trong script.new.
function buildFormScript() {
  const phrase = store.babyPhrase();
  const careers = store.careers().map((c) => c.name);
  const year = new Date().getFullYear();
  const q = (s) => JSON.stringify(s);
  return `// Tạo Google Form "Đoán nghề" cho Game 1 — mini game thôi nôi.
// Cách dùng: dán toàn bộ vào script.new → bấm Chạy (Run) → cấp quyền → xem 2 link ở "Nhật ký thực thi".
function taoFormDoanNghe() {
  var BE = ${q(phrase)};
  var NGHE = ${q(careers)};
  var form = FormApp.create('Đoán xem ' + BE + ' sẽ làm nghề gì? 🎄');
  form.setDescription('Mừng thôi nôi ' + BE + ' · Giáng sinh ${year} 🎁\\nBạn đoán bé sẽ chọn nghề gì nào? Kết quả sẽ công bố trên màn hình lớn!');
  form.setConfirmationMessage('Cảm ơn bạn! Cùng chờ xem ' + BE + ' chọn nghề gì nhé 🎄✨');
  form.setShowLinkToRespondAgain(false);
  form.addTextItem().setTitle('Tên của bạn').setRequired(true);
  form.addMultipleChoiceItem().setTitle('Bạn đoán bé sẽ làm nghề gì?').setChoiceValues(NGHE).setRequired(true);
  var ss = SpreadsheetApp.create('Đoán nghề ' + BE + ' – câu trả lời');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  DriveApp.getFileById(ss.getId()).setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  var link = form.getPublishedUrl();
  try { link = form.shortenFormUrl(link); } catch (e) {}
  Logger.log('1. Link Google Form (dán vào ô số 1): ' + link);
  Logger.log('2. Link Google Sheet (dán vào ô số 2): ' + ss.getUrl());
  Logger.log('Sửa Form tại: ' + form.getEditUrl());
}
`;
}

function refreshFormState() {
  const v = root && root.querySelector('#formState');
  if (v) v.textContent = form.hasForm() ? (form.hasSheet() ? 'Có QR + thống kê' : 'Có mã QR') : 'Chưa dán link';
}

function refreshCounts() {
  if (!root) return;
  FIELDS.forEach((f) => {
    const c = root.querySelector(`[data-count="${f.key}"]`);
    if (c) c.textContent = f.count();
  });
}

export function enter() { render(); }
