// Game 1: Google Form cho khách đoán nghề.
// - Vẽ mã QR từ link Google Form (thư viện qrcode-generator, MIT — assets/vendor/qrcode.js).
// - Đọc Google Sheet câu trả lời của Form để đếm phiếu, bằng JSONP (thẻ <script>)
//   qua đường đọc công khai của Google Sheet (gviz) → chạy được cả khi mở web bằng file://.
//   Sheet phải chia sẻ "Bất kỳ ai có đường liên kết đều có thể xem".
import * as store from './storage.js';

let seq = 0;

export const formUrl = () => (store.settings().formUrl || '').trim();
export const hasForm = () => /^https?:\/\/\S+$/.test(formUrl());

// Địa chỉ đọc dữ liệu của Sheet. Link http://localhost… để thử nghiệm trên máy.
export function sheetQueryUrl() {
  const u = (store.settings().sheetUrl || '').trim();
  const m = u.match(/\/spreadsheets\/d\/([\w-]+)/);
  if (m) {
    const gid = (u.match(/[#&?]gid=(\d+)/) || [])[1];
    return `https://docs.google.com/spreadsheets/d/${m[1]}/gviz/tq${gid ? `?gid=${gid}` : ''}`;
  }
  if (/^http:\/\/(127\.0\.0\.1|localhost)[:/]/.test(u)) return u;
  return '';
}
export const hasSheet = () => !!sheetQueryUrl();

export function qrSVG(text) {
  if (typeof window.qrcode !== 'function' || !text) return '';
  const q = window.qrcode(0, 'M');
  q.addData(text);
  q.make();
  return q.createSvgTag({ cellSize: 8, margin: 2, scalable: true }).replace('fill="black"', 'fill="#1f2a22"');
}

// So khớp câu trả lời với tên nghề: bỏ dấu, bỏ biểu tượng/ký tự lạ ("Bác sĩ 🩺" = "bac si")
const clean = (s) => store.normalize(String(s ?? '')).replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

// Đọc phiếu: trả về { votes: [{ name, career }], total }
export function readVotes(timeout = 12000) {
  const base = sheetQueryUrl();
  if (!base) return Promise.reject(new Error('Chưa dán link Google Sheet câu trả lời'));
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
      try { finish(null, parse(res.table)); } catch (err) { finish(err); }
    };
    s.onerror = () => finish(new Error('Không kết nối được Google Sheet. Kiểm tra mạng và link.'));
    s.src = `${base}${base.includes('?') ? '&' : '?'}tqx=responseHandler:${cb}&_=${Date.now()}`;
    document.head.appendChild(s);
  });
}

function parse(table) {
  const careers = store.careers();
  const byClean = new Map(careers.map((c) => [clean(c.name), c.name]));
  const cols = (table && table.cols) || [];
  const rows = ((table && table.rows) || []).map((r) => (r.c || []).map((c) => (c ? (c.v ?? c.f ?? '') : '')));
  // Cột nghề = cột có nhiều ô trùng tên nghề nhất
  let careerCol = -1, best = 0;
  cols.forEach((_, i) => {
    const n = rows.filter((r) => byClean.has(clean(r[i]))).length;
    if (n > best) { best = n; careerCol = i; }
  });
  // Cột tên = cột có tiêu đề chứa "tên"/"name", không thì cột chữ đầu tiên khác cột nghề
  let nameCol = cols.findIndex((c, i) => i !== careerCol && /(^|\s)(ten|name)(\s|$)/.test(clean(c.label)));
  if (nameCol < 0) nameCol = cols.findIndex((c, i) => i !== careerCol && c.type === 'string');
  const votes = [];
  if (careerCol >= 0) {
    rows.forEach((r) => {
      const career = byClean.get(clean(r[careerCol]));
      if (career) votes.push({ name: nameCol >= 0 ? String(r[nameCol] || '').trim() : '', career });
    });
  }
  return { votes, total: votes.length };
}
