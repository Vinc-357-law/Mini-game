// Game 1: Google Form cho khách đoán bé bốc món gì (chủ tiệc tự tạo Form + mã QR).
// - Mã QR: ưu tiên ảnh chủ tiệc tải lên; chưa có ảnh mà có link Form thì web tự vẽ QR từ link
//   (thư viện qrcode-generator, MIT — assets/vendor/qrcode.js).
// - Chấm điểm: đọc Google Sheet câu trả lời của Form (tên khách, món đoán, giờ gửi) bằng JSONP
//   (thẻ <script>) qua đường đọc công khai của Google Sheet (gviz) → chạy được cả khi mở web bằng file://.
//   Sheet phải chia sẻ "Bất kỳ ai có đường liên kết đều có thể xem".
import * as store from './storage.js';

let seq = 0;

export const formUrl = () => (store.settings().formUrl || '').trim();
// Ảnh QR chủ tiệc tự tạo, để sẵn trong dự án (q.me-qr.com/xzlhc5d0 → forms.gle/A1Ln1f74NUHV1qYTA).
// Tải ảnh khác lên trong Cài đặt thì dùng ảnh đó.
export const DEFAULT_QR = 'assets/img/qr-form.png';
export const uploadedQR = () => store.settings().qrImage || '';
export const qrImage = () => uploadedQR() || DEFAULT_QR;
export const hasQR = () => !!qrImage() || /^https?:\/\/\S+$/.test(formUrl());

export function qrSVG(text) {
  if (typeof window.qrcode !== 'function' || !text) return '';
  const q = window.qrcode(0, 'M');
  q.addData(text);
  q.make();
  return q.createSvgTag({ cellSize: 8, margin: 2, scalable: true }).replace('fill="black"', 'fill="#1f2a22"');
}

// ---------------- Google Sheet câu trả lời ----------------
// Địa chỉ đọc dữ liệu của Sheet. Link http://localhost… để thử nghiệm trên máy.
export function sheetQueryUrl() {
  const u = (store.settings().sheetUrl || '').trim();
  const m = u.match(/\/spreadsheets\/d\/([\w-]+)/);
  if (m) {
    const gid = (u.match(/[#&?]gid=(\d+)/) || [])[1];
    return `https://docs.google.com/spreadsheets/d/${m[1]}/gviz/tq?headers=1${gid ? `&gid=${gid}` : ''}`;
  }
  if (/^http:\/\/(127\.0\.0\.1|localhost)[:/]/.test(u)) return u;
  return '';
}
export const hasSheet = () => !!sheetQueryUrl();

// Bỏ dấu, bỏ biểu tượng/ký tự lạ: "🎤 Micro – Ca sĩ / MC" → "micro ca si mc"
const clean = (s) => store.normalize(String(s ?? '')).replace(/[^a-z0-9]+/g, ' ').trim();

// Câu trả lời của khách → món trong danh sách (khớp đúng nguyên dòng trước, rồi tới tên món / tên nghề)
export function matchCareer(answer, list = store.careers()) {
  const a = clean(answer);
  if (!a) return null;
  const keys = (c) => [c.label, c.name, c.item].map(clean).filter(Boolean);
  const exact = list.find((c) => keys(c).includes(a));
  if (exact) return exact;
  let best = null, bestLen = 0;
  list.forEach((c) => keys(c).forEach((k) => {
    if (k.length > bestLen && ` ${a} `.includes(` ${k} `)) { best = c; bestLen = k.length; }
  }));
  return best;
}

// Ô ngày giờ của gviz: "Date(2026,11,20,18,5,12)" (tháng tính từ 0) hoặc chữ "20/12/2026 18:05:12"
function parseTime(v, f) {
  const m = String(v ?? '').match(/^Date\((\d+),(\d+),(\d+)(?:,(\d+),(\d+),(\d+)(?:,(\d+))?)?\)$/);
  if (m) return new Date(+m[1], +m[2], +m[3], +(m[4] || 0), +(m[5] || 0), +(m[6] || 0), +(m[7] || 0)).getTime();
  const t = String(f || v || '').match(/(\d{1,2})\/(\d{1,2})\/(\d{4})\D+(\d{1,2}):(\d{2})(?::(\d{2}))?/);
  if (t) return new Date(+t[3], +t[2] - 1, +t[1], +t[4], +t[5], +(t[6] || 0)).getTime();
  return 0;
}

// Đọc câu trả lời: { entries: [{ name, slug, ts }] (mỗi khách 1 lượt, xếp theo giờ gửi), total, dupes, unknown }
export function readAnswers(timeout = 12000) {
  const base = sheetQueryUrl();
  if (!base) return Promise.reject(new Error('Chưa dán link Google Sheet câu trả lời (Cài đặt ⚙)'));
  return new Promise((resolve, reject) => {
    const cb = `__gvizCb${Date.now().toString(36)}${seq++}`;
    const s = document.createElement('script');
    let finished = false;
    const finish = (err, data) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      s.remove();
      window[cb] = () => {};                    // phản hồi đến muộn: bỏ qua
      setTimeout(() => { delete window[cb]; }, 60000);
      if (err) reject(err); else resolve(data);
    };
    const timer = setTimeout(() => finish(new Error('Chưa đọc được Sheet. Kiểm tra mạng và Sheet đã chia sẻ "Bất kỳ ai có đường liên kết".')), timeout);
    window[cb] = (res) => {
      if (!res || res.status === 'error') {
        const e = res && res.errors && res.errors[0];
        finish(new Error(`Google Sheet báo lỗi: ${(e && (e.detailed_message || e.message)) || 'không rõ'}`));
        return;
      }
      try { finish(null, parseAnswers(res.table)); } catch (err) { finish(err); }
    };
    s.onerror = () => finish(new Error('Không kết nối được Google Sheet. Kiểm tra mạng, link và quyền chia sẻ.'));
    s.src = `${base}${base.includes('?') ? '&' : '?'}tqx=responseHandler:${cb}&_=${Date.now()}`;
    document.head.appendChild(s);
  });
}

export function parseAnswers(table) {
  const list = store.careers();
  const cols = (table && table.cols) || [];
  const rows = ((table && table.rows) || []).map((r) => (r.c || []).map((c) => (c ? { v: c.v ?? '', f: c.f ?? '' } : { v: '', f: '' })));
  const val = (cell) => (cell ? String(cell.v === '' || cell.v == null ? cell.f : cell.v) : '');
  // Cột món đoán = cột có nhiều ô khớp danh sách nhất
  let guessCol = -1, best = 0;
  cols.forEach((_, i) => {
    const n = rows.filter((r) => matchCareer(val(r[i]), list)).length;
    if (n > best) { best = n; guessCol = i; }
  });
  // Cột giờ gửi = cột kiểu ngày giờ (Form luôn có cột "Dấu thời gian" đầu tiên)
  let timeCol = cols.findIndex((c) => c.type === 'datetime');
  if (timeCol < 0) timeCol = cols.findIndex((c) => /dau thoi gian|timestamp|thoi gian/.test(clean(c.label)));
  // Cột tên = tiêu đề có chữ "tên"/"name", không thì cột chữ đầu tiên còn lại
  const free = (i) => i !== guessCol && i !== timeCol;
  let nameCol = cols.findIndex((c, i) => free(i) && /(^| )(ten|name|ho ten)( |$)/.test(clean(c.label)) && !/email/.test(clean(c.label)));
  if (nameCol < 0) nameCol = cols.findIndex((c, i) => free(i) && c.type === 'string' && !/email/.test(clean(c.label)));

  const all = [];
  let unknown = 0;
  if (guessCol >= 0) {
    rows.forEach((r, idx) => {
      const c = matchCareer(val(r[guessCol]), list);
      if (!c) { if (val(r[guessCol]).trim()) unknown++; return; }
      const ts = timeCol >= 0 ? parseTime(r[timeCol].v, r[timeCol].f) : 0;
      const name = nameCol >= 0 ? val(r[nameCol]).trim() : '';
      all.push({ name: name || `Khách #${idx + 1}`, slug: c.slug, ts, row: idx });
    });
  }
  // Mỗi khách chỉ tính lượt gửi ĐẦU TIÊN (gửi lại nhiều lần không được tính thêm)
  all.sort((a, b) => (a.ts - b.ts) || (a.row - b.row));
  const seen = new Set();
  const entries = [];
  let dupes = 0;
  all.forEach((e) => {
    const k = store.normalize(e.name).replace(/\s+/g, ' ');
    if (seen.has(k)) { dupes++; return; }
    seen.add(k);
    entries.push(e);
  });
  return { entries, total: entries.length, dupes, unknown, guessCol, nameCol, timeCol };
}

// "18:05:12" (thêm ngày nếu khác hôm nay)
export function timeText(ts) {
  if (!ts) return '';
  const d = new Date(ts);
  const p = (n) => String(n).padStart(2, '0');
  const hms = `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
  const now = new Date();
  return d.toDateString() === now.toDateString() ? hms : `${hms} · ${p(d.getDate())}/${p(d.getMonth() + 1)}`;
}
