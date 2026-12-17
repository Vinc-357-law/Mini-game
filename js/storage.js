// Lưu & đọc dữ liệu trong localStorage (cài đặt + tiến độ các game).
// Thẻ ước mơ (ảnh) lưu riêng trong IndexedDB (xem db.js) vì dung lượng lớn.

const KEY = 'thoinoi-xmas.v1';

const SAMPLE_GUESTS = [
  'Ông bà nội | Bàn 1', 'Ông bà ngoại | Bàn 1', 'Bác Tâm | Bàn 2', 'Cô Hạnh | Bàn 2',
  'Chú Hùng | Bàn 3', 'Dì Mai | Bàn 3', 'Anh Khoa | Bàn 4', 'Chị Thảo | Bàn 4',
  'Cậu Long | Bàn 5', 'Mợ Lan | Bàn 5', 'Gia đình bé Bin | Bàn 6', 'Gia đình bé Bống | Bàn 6',
  'Anh Tuấn | Bàn 7', 'Chị Ngọc | Bàn 7', 'Chú Phát | Bàn 8', 'Cô Vy | Bàn 8',
];

// Các mẫu danh sách nghề cũ — máy còn giữ y nguyên thì tự chuyển sang bộ bốc nghề mới
const OLD_CAREER_LISTS = [
  [
    'Bác sĩ | 🩺', 'Phi hành gia | 🚀', 'Đầu bếp | 🍳', 'Lính cứu hỏa | 🚒',
    'Họa sĩ | 🎨', 'Ca sĩ | 🎤', 'Cảnh sát | 👮', 'Giáo viên | 📚',
  ],
  [
    'Bác sĩ | 🩺', 'Phi hành gia | 🚀', 'Đầu bếp | 🍳', 'Lính cứu hỏa | 🚒',
    'Họa sĩ | 🎨', 'Ca sĩ | 🎤', 'Cảnh sát | 👮', 'Giáo viên | 📚',
    'Lập trình viên | 💻', 'Phi công | ✈️', 'Nhà khoa học | 🔬', 'Kỹ sư xây dựng | 👷',
    'Doanh nhân | 💼', 'Cầu thủ bóng đá | ⚽', 'Luật sư | ⚖️', 'Kiến trúc sư | 📐',
  ],
].map((l) => l.join('\n'));

// Google Form của chủ tiệc cho Game 1 (khách quét QR để đoán)
const FORM_URL = 'https://forms.gle/A1Ln1f74NUHV1qYTA';
const OLD_FORM_URLS = ['https://forms.gle/raLPjASoBs5F5WGaA'];   // link cũ → tự đổi sang link mới

export const SAMPLE = {
  babyName: 'Linh',
  babyGender: 'girl',          // bé thôi nôi là bé gái / bé trai (hình trong Game 1)
  formUrl: FORM_URL,           // link Google Form (hiện chữ dưới mã QR; chưa có ảnh QR thì web tự vẽ QR từ link)
  qrImage: '',                 // ảnh mã QR chủ tiệc tự tạo (data URL)
  sheetUrl: '',                // link Google Sheet câu trả lời của Form (để chấm ai đoán trúng)
  babyPick: '',                // món bé đã bốc trong video (chọn sẵn, bí mật) — lưu theo slug của món
  videoName: '',               // tên video bé bốc quà (tệp lưu trong IndexedDB, xem db.js)
  videoSize: 0,
  // Bộ bốc nghề thôi nôi — mỗi dòng: Món đồ | Nghề | biểu tượng
  careers: [
    'Micro | Ca sĩ / MC | 🎤',
    'Laptop | Công nghệ / IT | 💻',
    'Ống nghe | Bác sĩ | 🩺',
    'Máy tính | Kế toán / Tài chính | 🧮',
    'Hộp màu | Họa sĩ / Nghệ thuật | 🎨',
    'Kéo | Thời trang / Thiết kế | ✂️',
    'Máy ảnh | Nhiếp ảnh gia | 📷',
    'Kính soi / gương | Làm đẹp | 🔍',
    'La bàn | Du lịch / Khám phá | 🧭',
    'Vợt đồ chơi | Thể thao / Vận động viên | 🏸',
    'Túi vàng | Kinh doanh / Tài chính | 💰',
    'Đồ chơi mô phỏng | Theo sở thích riêng của bé | 🧸',
  ].join('\n'),
  kids: [
    'Bin | trai', 'Bống | gái', 'Cà Rốt | trai', 'Su Su | gái', 'Mít | trai', 'Gạo | gái',
    'Tôm | trai', 'Nấm | gái', 'Bơ | trai', 'Kem | gái', 'Sóc | trai', 'Na Na | gái',
  ].join('\n'),
  guests: SAMPLE_GUESTS.join('\n'),
  prizes: [
    'Giải Khuyến khích | 1 phần quà nhỏ | 3',
    'Giải Ba | 1 phần quà | 2',
    'Giải Nhì | 1 hộp quà lớn | 1',
    'Giải Nhất | 1 phần quà đặc biệt | 1',
  ].join('\n'),
};

function freshState() {
  return {
    settings: { ...SAMPLE },
    musicOn: false,
    tree: { items: [], lit: false },
    oven: { winners: [], absent: [] },
    pick: { career: '', at: 0 },          // nghề gacha ra cho bé thôi nôi (Game 1)
  };
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return freshState();
    const data = JSON.parse(raw);
    const base = freshState();
    return {
      ...base,
      ...data,
      settings: { ...base.settings, ...(data.settings || {}) },
      tree: { ...base.tree, ...(data.tree || {}) },
      oven: { ...base.oven, ...(data.oven || {}) },
      pick: { ...base.pick, ...(data.pick || {}) },
    };
  } catch (e) {
    console.warn('Không đọc được dữ liệu, dùng mặc định', e);
    return freshState();
  }
}

let state = load();
const listeners = new Set();
// Máy còn giữ dữ liệu mẫu cũ (8/16 nghề, bé Na) → chuyển sang mẫu mới (bộ bốc nghề 12 món, bé Linh).
// Danh sách người dùng đã tự sửa thì giữ nguyên.
{
  const s = state.settings;
  let changed = false;
  if (OLD_CAREER_LISTS.includes(s.careers)) { s.careers = SAMPLE.careers; changed = true; }
  if (s.babyName === 'Na') { s.babyName = SAMPLE.babyName; changed = true; }
  const fu = (s.formUrl || '').trim();
  if (!fu || OLD_FORM_URLS.includes(fu)) { s.formUrl = FORM_URL; changed = true; }   // chưa có link / link cũ → link Form mới của chủ tiệc
  ['voteUrl', 'ownerPin', 'faceTracking'].forEach((k) => { if (k in s) { delete s[k]; changed = true; } });
  if (changed) { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* bỏ qua */ } }
}

export const getState = () => state;
export const settings = () => state.settings;

export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); }
  catch (e) { console.warn('Không lưu được', e); }
  listeners.forEach((fn) => fn(state));
}
export function update(fn) { fn(state); save(); }
export function onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }

export function resetTree() { update((s) => { s.tree = { items: [], lit: false }; }); }
export function resetOven() { update((s) => { s.oven = { winners: [], absent: [] }; }); }
// Khôi phục danh sách mẫu nhưng giữ nguyên link Google Form, ảnh QR, link Sheet
export function resetSettingsToSample() {
  update((s) => {
    const { formUrl, qrImage, sheetUrl, videoName, videoSize } = s.settings;
    s.settings = { ...SAMPLE, formUrl, qrImage, sheetUrl, videoName, videoSize };
  });
}
export function resetPick() { update((s) => { s.pick = { career: '', at: 0 }; }); }

export function exportJSON() {
  return JSON.stringify({ app: 'thoinoi-xmas', version: 1, exportedAt: new Date().toISOString(), ...state }, null, 2);
}
export function importJSON(text) {
  const data = JSON.parse(text);
  if (!data || typeof data !== 'object' || !data.settings) throw new Error('File không đúng định dạng');
  const base = freshState();
  state = {
    settings: { ...base.settings, ...data.settings },
    musicOn: !!data.musicOn,
    tree: { ...base.tree, ...(data.tree || {}) },
    oven: { ...base.oven, ...(data.oven || {}) },
    pick: { ...base.pick, ...(data.pick || {}) },
  };
  save();
}

// ---------- Bộ đọc danh sách "mỗi dòng một mục" ----------
export const lines = (text) => (text || '').split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
const parts = (line) => line.split('|').map((s) => s.trim());

export function normalize(str) {
  return (str || '').normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().trim();
}
export function slug(str) {
  return normalize(str).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'anh';
}

// Thứ tự quan trọng: cụm cụ thể đứng trước ("kỹ sư phần mềm" là lập trình viên, không phải kỹ sư xây dựng)
const CAREER_KEYS = [
  ['lap trinh', 'coder'], ['phan mem', 'coder'], ['cong nghe', 'coder'], ['coder', 'coder'], ['developer', 'coder'],
  ['phi cong', 'pilot'], ['tiep vien', 'pilot'],
  ['khoa hoc', 'scientist'], ['nghien cuu', 'scientist'],
  ['kien truc', 'architect'],
  ['ky su', 'engineer'], ['xay dung', 'engineer'],
  ['ke toan', 'accountant'],
  ['doanh nhan', 'business'], ['kinh doanh', 'business'], ['giam doc', 'business'], ['ngan hang', 'business'],
  ['tai chinh', 'accountant'],
  ['cau thu', 'football'], ['bong da', 'football'],
  ['the thao', 'athlete'], ['van dong vien', 'athlete'], ['cau long', 'athlete'], ['tennis', 'athlete'],
  ['luat su', 'lawyer'], ['tham phan', 'lawyer'],
  ['bac si', 'doctor'], ['y ta', 'doctor'], ['nha si', 'doctor'],
  ['phi hanh gia', 'astronaut'],
  ['dau bep', 'chef'], ['tho lam banh', 'chef'],
  ['cuu hoa', 'firefighter'],
  ['hoa si', 'painter'], ['nghe thuat', 'painter'],
  ['ca si', 'singer'], ['nhac si', 'singer'], ['mc', 'singer'], ['dan chuong trinh', 'singer'],
  ['canh sat', 'police'], ['cong an', 'police'],
  ['giao vien', 'teacher'], ['co giao', 'teacher'], ['thay giao', 'teacher'],
  ['thoi trang', 'fashion'], ['thiet ke', 'fashion'], ['may mac', 'fashion'],
  ['nhiep anh', 'photographer'], ['quay phim', 'photographer'],
  ['lam dep', 'beauty'], ['trang diem', 'beauty'],
  ['du lich', 'explorer'], ['kham pha', 'explorer'], ['tham hiem', 'explorer'],
  ['so thich', 'toy'], ['do choi', 'toy'],
];
// Tên món đồ trong mâm bốc nghề — dùng khi tên nghề không nhận ra
const ITEM_KEYS = [
  ['micro', 'singer'], ['laptop', 'coder'], ['ong nghe', 'doctor'], ['hop mau', 'painter'], ['but mau', 'painter'],
  ['may anh', 'photographer'], ['guong', 'beauty'], ['la ban', 'explorer'], ['vot', 'athlete'],
  ['tui vang', 'business'], ['tien', 'business'], ['gau bong', 'toy'], ['ban tinh', 'accountant'],
];
export function careerKey(name, item = '') {
  const find = (list, s) => {
    const n = ` ${normalize(s).replace(/[^a-z0-9]+/g, ' ')} `;
    const hit = list.find(([k]) => n.includes(` ${k} `));
    return hit && hit[1];
  };
  return find(CAREER_KEYS, name) || find(ITEM_KEYS, item) || 'generic';
}

// Tên bé để hiện to trên màn hình. Bỏ trống → "Bé yêu".
export function babyName() {
  return (state.settings.babyName || '').trim() || 'Bé yêu';
}
// Cụm "bé Na" để ghép câu ("Thôi nôi bé Na"). Tên đã bắt đầu bằng "Bé" thì không thêm nữa.
export function babyPhrase() {
  const n = (state.settings.babyName || '').trim();
  if (!n) return 'bé yêu';
  return /^bé(\s|$)/.test(n.normalize('NFC').toLowerCase()) ? n : `bé ${n}`;
}

// Mỗi dòng: "Món đồ | Nghề | biểu tượng" (bộ bốc nghề) hoặc kiểu cũ "Nghề | biểu tượng"
const isEmoji = (s) => !!s && !/[\p{L}\p{N}]/u.test(s);
export function careers() {
  return lines(state.settings.careers).map((l) => {
    const p = parts(l);
    let item = '', name, emoji = '';
    if (p.length >= 3) [item, name, emoji] = p;
    else if (p.length === 2 && !isEmoji(p[1])) [item, name] = p;
    else [name, emoji = ''] = p;
    name = name || item;
    // Tên hiện trên ô / Form: "Micro – Ca sĩ / MC"
    const label = item && normalize(item) !== normalize(name) ? `${item} – ${name}` : name;
    return { item, name, emoji, label, formLabel: emoji ? `${emoji} ${label}` : label, key: careerKey(name, item), slug: slug(label) };
  });
}

// Món bé đã bốc (chọn sẵn trong Cài đặt). Không có / không còn trong danh sách → null
export function babyPickCareer() {
  const v = state.settings.babyPick || '';
  return v ? careers().find((c) => c.slug === v) || null : null;
}

// Mỗi dòng: "Tên bé" hoặc "Tên bé | trai/gái"
export function kidInfo() {
  const seen = new Set();
  const out = [];
  lines(state.settings.kids).forEach((l) => {
    const [name, g = ''] = parts(l);
    const k = normalize(name);
    if (!name || seen.has(k)) return;
    seen.add(k);
    // Chấp nhận nhiều cách ghi: "gái", "bé gái", "con gái", "nữ", "girl", "g" / "trai", "bé trai", "nam", "boy", "b"
    const gn = normalize(g);
    const gender = /\b(gai|nu|girl)\b|^g$/.test(gn) ? 'girl' : /\b(trai|nam|boy)\b|^b$/.test(gn) ? 'boy' : '';
    out.push({ name, gender });
  });
  return out;
}
export const kids = () => kidInfo().map((k) => k.name);

export function guests() {
  const used = new Map();
  return lines(state.settings.guests).map((l) => {
    const [name, tableRaw = ''] = parts(l);
    let table = tableRaw;
    if (/^\d+$/.test(table)) table = `Bàn ${table}`;
    const tableNo = (table.match(/\d+/) || [''])[0];
    let id = normalize(`${name}|${table}`);
    const n = (used.get(id) || 0) + 1;
    used.set(id, n);
    if (n > 1) id += `#${n}`;
    return { id, name, table, tableNo };
  });
}

// Mở rộng danh sách giải thành từng lượt bốc, theo thứ tự nhập (thấp → cao).
export function prizeSlots() {
  const slots = [];
  lines(state.settings.prizes).forEach((l, prizeIdx) => {
    const [name, gift = '', qtyRaw = '1'] = parts(l);
    const qty = Math.max(1, parseInt(qtyRaw, 10) || 1);
    for (let i = 0; i < qty; i++) {
      slots.push({ prizeIdx, name, gift, qty, round: i + 1, label: gift ? `${name} – ${gift}` : name });
    }
  });
  return slots;
}
