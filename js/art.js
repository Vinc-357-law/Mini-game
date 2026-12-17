// Thư viện hình minh họa SVG (vẽ tay bằng code) — phong cách phẳng, viền nâu ấm.

const O = '#3b2414';            // màu viền
const NS = 'http://www.w3.org/2000/svg';

export function svg(viewBox, w, h, inner, extra = '') {
  return `<svg xmlns="${NS}" viewBox="${viewBox}" width="${w}" height="${h}" ${extra}>${inner}</svg>`;
}

export function starPath(cx, cy, R, r, n = 5, rot = -90) {
  let d = '';
  for (let i = 0; i < n * 2; i++) {
    const rad = i % 2 ? r : R;
    const a = ((rot + (i * 180) / n) * Math.PI) / 180;
    d += `${i ? 'L' : 'M'}${(cx + rad * Math.cos(a)).toFixed(1)} ${(cy + rad * Math.sin(a)).toFixed(1)}`;
  }
  return d + 'Z';
}

const tube = (d, color, w = 10) =>
  `<path d="${d}" stroke="${O}" stroke-width="${w + 7}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="${d}" stroke="${color}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

const sparkle = (x, y, s = 1, c = '#ffd770') =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -12 Q2 -2 12 0 Q2 2 0 12 Q-2 2 -12 0 Q-2 -2 0 -12Z" fill="${c}"/>`;

// =========================================================
// MŨ NGHỀ — viewBox 0 0 300 200, đáy mũ ở khoảng y = 190
// =========================================================
const HATS = {
  doctor: `
    <defs><radialGradient id="mirD" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#dfe5ee"/><stop offset="1" stop-color="#93a0b4"/></radialGradient></defs>
    <path d="M22 188 Q150 128 278 188 L278 164 Q150 104 22 164 Z" fill="#f4f6fa" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="141" y="102" width="18" height="36" rx="6" fill="#cfd6e2" stroke="${O}" stroke-width="4"/>
    <circle cx="150" cy="76" r="50" fill="url(#mirD)" stroke="${O}" stroke-width="5"/>
    <circle cx="150" cy="76" r="37" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3"/>
    <circle cx="150" cy="76" r="9" fill="#5b6475"/>
    <path d="M122 58 Q132 44 148 42" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".85"/>
    <g transform="translate(224 160) rotate(14)"><rect x="-14" y="-5" width="28" height="10" rx="2.5" fill="#d94b45"/><rect x="-5" y="-14" width="10" height="28" rx="2.5" fill="#d94b45"/></g>`,

  astronaut: `
    <path d="M10 196 A140 140 0 0 1 290 196 L254 196 A104 104 0 0 0 46 196 Z" fill="#f1f3f8" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M30 196 A120 120 0 0 1 270 196" fill="none" stroke="#c9d0dc" stroke-width="5"/>
    <path d="M213 74 L238 26" stroke="${O}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="240" cy="22" r="11" fill="#d6423a" stroke="${O}" stroke-width="4"/>
    <rect x="130" y="50" width="40" height="16" rx="5" fill="#ffcf7a" stroke="${O}" stroke-width="4"/>
    <circle cx="58" cy="150" r="18" fill="#2a4677" stroke="${O}" stroke-width="4"/>
    <path d="${starPath(58, 151, 10, 4.5)}" fill="#fff"/>
    <rect x="228" y="138" width="30" height="12" rx="3" fill="#d6423a" stroke="${O}" stroke-width="3"/>
    <rect x="230" y="156" width="26" height="10" rx="3" fill="#3f8fd9" stroke="${O}" stroke-width="3"/>
    <path d="M70 92 Q104 66 140 60" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/>`,

  chef: (() => {
    const puffs = [[95, 100, 46], [150, 70, 58], [205, 100, 46], [122, 110, 40], [178, 110, 40]];
    return puffs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fffdf8" stroke="${O}" stroke-width="5"/>`).join('') +
      puffs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r - 3}" fill="#fffdf8"/>`).join('') + `
      <path d="M78 96 Q84 72 104 66" stroke="#e7e2d6" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M150 44 Q168 46 178 62" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>
      <rect x="68" y="120" width="164" height="64" rx="10" fill="#fffdf8" stroke="${O}" stroke-width="5"/>
      <path d="M110 128 V176 M150 128 V176 M190 128 V176" stroke="#e2ddd0" stroke-width="5" stroke-linecap="round"/>`;
  })(),

  firefighter: `
    <defs><linearGradient id="badgeF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe19a"/><stop offset="1" stop-color="#d9a441"/></linearGradient></defs>
    <ellipse cx="150" cy="178" rx="142" ry="18" fill="#a92e27" stroke="${O}" stroke-width="5"/>
    <path d="M48 178 Q44 64 150 56 Q256 64 252 178 Z" fill="#d6423a" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M150 60 V176" stroke="#a92e27" stroke-width="16"/>
    <path d="M150 60 V176" stroke="#e85a50" stroke-width="6"/>
    <path d="M86 84 Q74 122 78 168" stroke="#f08a80" stroke-width="8" fill="none" stroke-linecap="round" opacity=".75"/>
    <path d="M116 92 H184 V128 Q184 158 150 172 Q116 158 116 128 Z" fill="url(#badgeF)" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <path d="${starPath(150, 128, 20, 9)}" fill="#d6423a" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>`,

  painter: `
    <path d="M36 168 Q18 118 92 96 Q170 72 248 106 Q292 128 272 160 Q262 176 236 176 L70 178 Q44 180 36 168Z" fill="#b8334a" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M60 166 Q150 186 252 164" stroke="#8c2236" stroke-width="13" fill="none" stroke-linecap="round"/>
    <path d="M150 84 q4 -18 20 -22" stroke="${O}" stroke-width="9" stroke-linecap="round" fill="none"/>
    <path d="M90 112 Q140 92 196 98" stroke="#d9566b" stroke-width="8" fill="none" stroke-linecap="round" opacity=".85"/>
    <circle cx="214" cy="126" r="9" fill="#ffc23d" stroke="${O}" stroke-width="3"/>
    <circle cx="236" cy="142" r="7" fill="#3f8fd9" stroke="${O}" stroke-width="3"/>
    <circle cx="196" cy="146" r="6" fill="#4caf6e" stroke="${O}" stroke-width="3"/>`,

  singer: `
    ${tube('M95 140 q-14 -10 0 -20 q14 -10 0 -20 q-14 -10 0 -20 q14 -10 0 -20', '#c9d1dd', 4)}
    ${tube('M205 140 q14 -10 0 -20 q-14 -10 0 -20 q14 -10 0 -20 q-14 -10 0 -20', '#c9d1dd', 4)}
    ${tube('M28 192 Q150 100 272 192', '#e05a9a', 16)}
    <path d="${starPath(95, 44, 34, 15)}" fill="#ffd25e" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <g transform="translate(205 46)">
      <ellipse cx="-6" cy="16" rx="17" ry="13" transform="rotate(-22 -6 16)" fill="#8a5cd6" stroke="${O}" stroke-width="5"/>
      <path d="M9 12 V-30 Q26 -22 32 -4" stroke="${O}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    ${sparkle(50, 92, 0.9)}${sparkle(252, 96, 0.8, '#fbe7b5')}`,

  police: `
    <path d="M58 140 L32 92 Q150 42 268 92 L242 140 Z" fill="#26375f" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M60 96 Q150 60 240 96" stroke="#3a5088" stroke-width="7" fill="none" stroke-linecap="round"/>
    <rect x="56" y="132" width="188" height="34" rx="6" fill="#141c30" stroke="${O}" stroke-width="5"/>
    <path d="M62 149 H238" stroke="#f2c46d" stroke-width="3"/>
    <path d="M50 162 Q150 212 250 162 Q150 184 50 162 Z" fill="#0d1220" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M150 72 L174 82 L172 108 Q168 124 150 132 Q132 124 128 108 L126 82 Z" fill="#f2c46d" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <path d="${starPath(150, 103, 13, 6)}" fill="#26375f"/>`,

  teacher: `
    <path d="M84 104 L84 158 Q150 190 216 158 L216 104 Z" fill="#232a3d" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M150 40 L292 88 L150 136 L8 88 Z" fill="#2f374f" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M150 54 L262 88" stroke="#4a5576" stroke-width="5" stroke-linecap="round"/>
    <path d="M150 88 Q228 92 252 102 L252 148" stroke="${O}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M150 88 Q228 92 252 102 L252 148" stroke="#f2c46d" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="150" cy="88" r="9" fill="#f2c46d" stroke="${O}" stroke-width="3"/>
    <path d="M242 144 H262 L268 180 H236 Z" fill="#f2c46d" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`,

  // Lập trình viên: mũ lưỡi trai xanh có "</>"
  coder: `
    <path d="M60 176 Q58 92 150 86 Q242 92 240 176 Z" fill="#2f7d5b" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M150 88 V170" stroke="#256b4d" stroke-width="5"/>
    <path d="M228 166 Q288 162 296 184 Q270 196 224 186 Z" fill="#256b4d" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="56" y="166" width="188" height="20" rx="8" fill="#256b4d" stroke="${O}" stroke-width="4.5"/>
    <circle cx="150" cy="88" r="9" fill="#f2c46d" stroke="${O}" stroke-width="3.5"/>
    <path d="M118 128 l-16 14 l16 14 M182 128 l16 14 l-16 14 M160 122 l-20 40" stroke="#fdf3df" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,

  // Phi công: mũ phi công có huy hiệu cánh vàng
  pilot: `
    <path d="M50 150 Q50 94 150 90 Q250 94 250 150 Z" fill="#26375f" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M80 112 Q150 92 220 112" stroke="#3a5088" stroke-width="7" fill="none" stroke-linecap="round"/>
    <rect x="46" y="144" width="208" height="26" rx="8" fill="#141c30" stroke="${O}" stroke-width="5"/>
    <path d="M54 157 H246" stroke="#f2c46d" stroke-width="3"/>
    <path d="M68 168 Q150 208 232 168 Q150 188 68 168 Z" fill="#0d1220" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M150 116 L102 106 L140 124 M150 116 L198 106 L160 124" stroke="#f2c46d" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="150" cy="120" r="12" fill="#f2c46d" stroke="${O}" stroke-width="3"/>`,

  // Nhà khoa học: kính bảo hộ đẩy lên trán
  scientist: `
    <path d="M34 180 Q150 148 266 180" stroke="${O}" stroke-width="20" fill="none" stroke-linecap="round"/>
    <path d="M34 180 Q150 148 266 180" stroke="#3f4a5e" stroke-width="12" fill="none" stroke-linecap="round"/>
    <circle cx="110" cy="164" r="31" fill="#9fd7ff" stroke="${O}" stroke-width="6"/>
    <circle cx="190" cy="164" r="31" fill="#9fd7ff" stroke="${O}" stroke-width="6"/>
    <rect x="138" y="156" width="24" height="13" rx="5" fill="#3f4a5e" stroke="${O}" stroke-width="3"/>
    <path d="M94 150 Q102 140 114 140 M174 150 Q182 140 194 140" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>`,

  // Kỹ sư xây dựng: mũ bảo hộ vàng
  engineer: `
    <path d="M56 170 Q54 80 150 74 Q246 80 244 170 Z" fill="#ffc23d" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M150 78 V164" stroke="#e0a020" stroke-width="16"/>
    <path d="M26 168 H274 Q280 184 266 190 H34 Q20 184 26 168 Z" fill="#f2b21f" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M88 98 Q76 126 80 160" stroke="#ffe08a" stroke-width="8" fill="none" stroke-linecap="round" opacity=".85"/>`,

  // Doanh nhân, luật sư, kiến trúc sư: không đội mũ
  business: '',
  lawyer: '',
  architect: '',

  // Cầu thủ bóng đá: băng đô thể thao
  football: `
    <path d="M38 180 Q150 148 262 180 L260 198 Q150 168 40 198 Z" fill="#fdfdfd" stroke="${O}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M44 189 Q150 160 256 189" stroke="#2f7d5b" stroke-width="5" fill="none"/>`,

  // ---- Bộ bốc nghề thôi nôi ----
  // Kế toán: không đội mũ, đeo kính
  accountant: '',

  // Thời trang: mũ rộng vành, dải ruy băng đỏ và bông hoa
  fashion: `
    <ellipse cx="150" cy="172" rx="142" ry="22" fill="#f6e3c4" stroke="${O}" stroke-width="5"/>
    <path d="M80 172 Q78 90 150 86 Q222 90 220 172 Z" fill="#f6e3c4" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M82 148 Q150 134 218 148 L219 170 Q150 158 81 170 Z" fill="#d6423a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <g transform="translate(204 150)">
      ${[0, 72, 144, 216, 288].map((a) => `<circle cx="${(Math.cos((a * Math.PI) / 180) * 15).toFixed(1)}" cy="${(Math.sin((a * Math.PI) / 180) * 15).toFixed(1)}" r="12" fill="#f7a8c4" stroke="${O}" stroke-width="3.5"/>`).join('')}
      <circle r="9" fill="#ffd25e" stroke="${O}" stroke-width="3.5"/>
    </g>
    <path d="M104 106 Q96 124 98 140" stroke="#fff6e6" stroke-width="7" fill="none" stroke-linecap="round"/>`,

  // Nhiếp ảnh gia: mũ lưỡi trai đội ngược màu mù tạt
  photographer: `
    <path d="M62 176 Q60 94 150 88 Q240 94 238 176 Z" fill="#e9a23b" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M150 90 V170" stroke="#d6912e" stroke-width="5"/>
    <path d="M66 168 Q22 168 6 186 Q34 198 76 188 Z" fill="#d6912e" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="58" y="166" width="184" height="20" rx="8" fill="#d6912e" stroke="${O}" stroke-width="4.5"/>
    <circle cx="150" cy="90" r="9" fill="#d6423a" stroke="${O}" stroke-width="3.5"/>
    <path d="M96 112 Q86 130 88 156" stroke="#f6c77a" stroke-width="7" fill="none" stroke-linecap="round"/>`,

  // Làm đẹp: nơ hồng to trên đầu
  beauty: `
    <g transform="translate(150 128)">
      <path d="M-8 10 L-44 66 L-22 60 L-14 80 L4 16 Z M8 10 L44 66 L22 60 L14 80 L-4 16 Z" fill="#e0609a" stroke="${O}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M0 0 C-30 -56 -108 -44 -90 12 C-78 46 -30 28 0 0 Z" fill="#f27fa8" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M0 0 C30 -56 108 -44 90 12 C78 46 30 28 0 0 Z" fill="#f27fa8" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M-72 -12 Q-62 -30 -40 -28 M72 -12 Q62 -30 40 -28" stroke="#ffd0e2" stroke-width="7" fill="none" stroke-linecap="round"/>
      <circle r="18" fill="#e0609a" stroke="${O}" stroke-width="5"/>
    </g>
    ${sparkle(40, 70, 0.9)}${sparkle(262, 64, 0.8, '#fbe7b5')}`,

  // Du lịch / khám phá: mũ thám hiểm
  explorer: `
    <ellipse cx="150" cy="172" rx="130" ry="20" fill="#c9a66b" stroke="${O}" stroke-width="5"/>
    <path d="M62 170 Q58 72 150 66 Q242 72 238 170 Z" fill="#dcbc80" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M64 148 Q150 132 236 148 L237 168 Q150 154 63 168 Z" fill="#7a4e2c" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="150" cy="68" r="10" fill="#c9a66b" stroke="${O}" stroke-width="4"/>
    <path d="M98 94 Q84 118 86 142" stroke="#f0dcae" stroke-width="8" fill="none" stroke-linecap="round"/>`,

  // Thể thao: băng đô xanh
  athlete: `
    <path d="M38 180 Q150 148 262 180 L260 198 Q150 168 40 198 Z" fill="#3f8fd9" stroke="${O}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M44 189 Q150 160 256 189" stroke="#fdfdfd" stroke-width="5" fill="none"/>`,

  // Đồ chơi / sở thích: bờm tai gấu
  toy: `
    ${[70, 230].map((x) => `<circle cx="${x}" cy="118" r="36" fill="#a8703f" stroke="${O}" stroke-width="5"/><circle cx="${x}" cy="118" r="19" fill="#e9b98a"/>`).join('')}
    ${tube('M40 190 Q150 118 260 190', '#f2c46d', 11)}`,

  generic: `
    <defs><linearGradient id="crownG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#e0a940"/></linearGradient></defs>
    <path d="M40 180 L26 78 L92 126 L150 50 L208 126 L274 78 L260 180 Z" fill="url(#crownG)" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="38" y="158" width="224" height="26" rx="7" fill="#d9a441" stroke="${O}" stroke-width="5"/>
    <circle cx="26" cy="78" r="11" fill="#fbe7b5" stroke="${O}" stroke-width="4"/>
    <circle cx="150" cy="50" r="11" fill="#fbe7b5" stroke="${O}" stroke-width="4"/>
    <circle cx="274" cy="78" r="11" fill="#fbe7b5" stroke="${O}" stroke-width="4"/>
    <circle cx="150" cy="136" r="13" fill="#d6423a" stroke="${O}" stroke-width="4"/>
    <circle cx="96" cy="146" r="9" fill="#3f8fd9" stroke="${O}" stroke-width="3.5"/>
    <circle cx="204" cy="146" r="9" fill="#4caf6e" stroke="${O}" stroke-width="3.5"/>`,
};

// =========================================================
// ĐẠO CỤ — viewBox 0 0 200 200
// =========================================================
const PROPS = {
  doctor: `
    <defs><radialGradient id="chestD" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#9aa6b8"/></radialGradient></defs>
    ${tube('M58 30 Q50 82 96 106 M142 30 Q150 82 104 106', '#3f4a5e', 9)}
    ${tube('M100 106 Q100 166 140 164 Q178 160 166 124', '#3f4a5e', 9)}
    <circle cx="58" cy="26" r="10" fill="#c9d1dd" stroke="${O}" stroke-width="4"/>
    <circle cx="142" cy="26" r="10" fill="#c9d1dd" stroke="${O}" stroke-width="4"/>
    <circle cx="100" cy="106" r="11" fill="#c9d1dd" stroke="${O}" stroke-width="4"/>
    <circle cx="166" cy="114" r="24" fill="url(#chestD)" stroke="${O}" stroke-width="5"/>
    <circle cx="166" cy="114" r="12" fill="#e8edf3" stroke="#9aa6b8" stroke-width="3"/>`,

  astronaut: `
    <g transform="rotate(32 100 100)">
      <path d="M84 150 Q100 200 116 150 Z" fill="#ffb347" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M92 150 Q100 180 108 150 Z" fill="#fff1a8"/>
      <path d="M76 116 L50 154 L80 148 Z" fill="#d6423a" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M124 116 L150 154 L120 148 Z" fill="#d6423a" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M100 16 Q138 50 128 150 L72 150 Q62 50 100 16 Z" fill="#f4f6fa" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M100 16 Q120 32 127 58 L73 58 Q80 32 100 16 Z" fill="#d6423a" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="100" cy="92" r="17" fill="#5fb0e8" stroke="${O}" stroke-width="5"/>
      <circle cx="94" cy="86" r="5" fill="#fff" opacity=".85"/>
      <path d="M80 70 Q78 110 82 140" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>
    </g>
    ${sparkle(30, 40)}${sparkle(170, 170, 0.7, '#fbe7b5')}`,

  chef: `
    <rect x="128" y="112" width="70" height="20" rx="10" transform="rotate(-22 128 122)" fill="#7a4e2c" stroke="${O}" stroke-width="5"/>
    <circle cx="84" cy="112" r="64" fill="#2e3440" stroke="${O}" stroke-width="5"/>
    <circle cx="84" cy="112" r="52" fill="#474f5e"/>
    <path d="M54 104 Q50 74 80 74 Q110 70 112 96 Q124 124 96 136 Q60 146 54 120 Z" fill="#fff" stroke="${O}" stroke-width="3.5"/>
    <circle cx="84" cy="106" r="16" fill="#ffc23d" stroke="${O}" stroke-width="3.5"/>
    <circle cx="79" cy="100" r="5" fill="#fff3c4"/>
    ${sparkle(160, 50, 0.8)}`,

  firefighter: `
    ${tube('M112 46 Q176 50 162 112 Q156 142 176 156', '#1d222c', 9)}
    <rect x="170" y="148" width="16" height="26" rx="4" transform="rotate(-20 178 160)" fill="#3f4a5e" stroke="${O}" stroke-width="4"/>
    <rect x="84" y="34" width="28" height="26" rx="5" fill="#3f4a5e" stroke="${O}" stroke-width="4"/>
    ${tube('M86 40 L56 28', '#3f4a5e', 6)}
    <rect x="64" y="56" width="66" height="130" rx="28" fill="#d6423a" stroke="${O}" stroke-width="5"/>
    <path d="M78 74 V168" stroke="#f08a80" stroke-width="7" stroke-linecap="round" opacity=".8"/>
    <rect x="86" y="104" width="38" height="40" rx="6" fill="#fdf6e7" stroke="${O}" stroke-width="3"/>
    <path d="M105 136 Q92 130 96 118 Q100 124 104 116 Q108 108 106 104 Q120 116 114 130 Q112 136 105 136Z" fill="#ff8a3d"/>`,

  painter: `
    <path d="M100 30 C40 30 16 80 28 120 C38 156 70 172 104 170 C132 168 130 146 120 136 C110 126 118 114 134 116 C162 120 184 106 182 80 C180 50 146 30 100 30 Z" fill="#e9c48f" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <ellipse cx="70" cy="132" rx="14" ry="11" fill="#c99c62" stroke="${O}" stroke-width="3.5"/>
    <circle cx="62" cy="76" r="13" fill="#d6423a" stroke="${O}" stroke-width="3.5"/>
    <circle cx="100" cy="58" r="13" fill="#ffc23d" stroke="${O}" stroke-width="3.5"/>
    <circle cx="140" cy="64" r="13" fill="#3f8fd9" stroke="${O}" stroke-width="3.5"/>
    <circle cx="158" cy="94" r="12" fill="#4caf6e" stroke="${O}" stroke-width="3.5"/>
    <circle cx="46" cy="108" r="11" fill="#8a5cd6" stroke="${O}" stroke-width="3.5"/>
    <g transform="rotate(38 150 150)">
      <rect x="144" y="92" width="13" height="92" rx="6" fill="#8a5a33" stroke="${O}" stroke-width="4"/>
      <rect x="142" y="78" width="17" height="18" rx="3" fill="#c9d1dd" stroke="${O}" stroke-width="4"/>
      <path d="M143 80 Q150 46 158 80 Z" fill="#d6423a" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>
    </g>`,

  singer: `
    <defs>
      <radialGradient id="micS" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#c9d1dd"/><stop offset="1" stop-color="#7c879a"/></radialGradient>
      <clipPath id="micClip"><circle cx="100" cy="66" r="38"/></clipPath>
    </defs>
    <path d="M86 110 L114 110 L107 188 L93 188 Z" fill="#2a2f3a" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="82" y="100" width="36" height="18" rx="5" fill="#f2c46d" stroke="${O}" stroke-width="4"/>
    <circle cx="100" cy="66" r="40" fill="url(#micS)" stroke="${O}" stroke-width="5"/>
    <g clip-path="url(#micClip)" stroke="#7c879a" stroke-width="2.5" fill="none" opacity=".7">
      <path d="M50 46 H150 M50 60 H150 M50 74 H150 M50 88 H150"/>
      <path d="M72 20 V110 M88 20 V110 M104 20 V110 M120 20 V110 M136 20 V110"/>
    </g>
    ${sparkle(36, 40, 1.1)}${sparkle(166, 34, 0.8, '#fbe7b5')}${sparkle(170, 104, 0.7)}`,

  police: `
    <defs><linearGradient id="badgeP" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#d49a36"/></linearGradient></defs>
    <path d="M100 18 L166 42 L160 112 Q152 160 100 186 Q48 160 40 112 L34 42 Z" fill="url(#badgeP)" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M100 38 L148 55 L144 110 Q138 146 100 166 Q62 146 56 110 L52 55 Z" fill="none" stroke="#b8862f" stroke-width="4" stroke-linejoin="round"/>
    <path d="${starPath(100, 100, 32, 14)}" fill="#26375f" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M64 56 Q70 90 66 118" stroke="#fff6d6" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>`,

  teacher: `
    <rect x="28" y="142" width="144" height="30" rx="4" fill="#3f8fd9" stroke="${O}" stroke-width="5"/>
    <rect x="150" y="148" width="16" height="18" fill="#fdf6e7"/>
    <rect x="42" y="114" width="124" height="30" rx="4" fill="#d6423a" stroke="${O}" stroke-width="5"/>
    <rect x="46" y="120" width="14" height="18" fill="#fdf6e7"/>
    <rect x="34" y="88" width="132" height="28" rx="4" fill="#4caf6e" stroke="${O}" stroke-width="5"/>
    <rect x="146" y="94" width="14" height="16" fill="#fdf6e7"/>
    <path d="M100 46 C82 34 60 48 66 70 C70 88 88 92 100 84 C112 92 130 88 134 70 C140 48 118 34 100 46 Z" fill="#d6423a" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M100 46 L97 30" stroke="${O}" stroke-width="5" stroke-linecap="round"/>
    <path d="M102 42 Q106 26 124 24 Q120 40 102 42 Z" fill="#4caf6e" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M80 56 Q78 66 84 74" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>`,

  coder: `
    <path d="M40 50 H160 Q168 50 168 58 V130 H32 V58 Q32 50 40 50 Z" fill="#3f4a5e" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="42" y="60" width="116" height="62" rx="4" fill="#12301f"/>
    <path d="M54 76 H96 M54 92 H122 M66 108 H110" stroke="#6fdc9a" stroke-width="5" stroke-linecap="round"/>
    <path d="M106 76 H140 M132 108 H146" stroke="#ffd36b" stroke-width="5" stroke-linecap="round"/>
    <path d="M14 130 H186 L176 148 Q172 154 164 154 H36 Q28 154 24 148 Z" fill="#c9d1dd" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="84" y="136" width="32" height="6" rx="3" fill="#9aa6b8"/>
    ${sparkle(176, 34, 0.8)}`,

  pilot: `
    <g transform="rotate(-22 100 100)">
      <path d="M86 92 L66 36 H88 L124 92 Z M86 108 L66 164 H88 L124 108 Z" fill="#d6423a" stroke="${O}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M30 100 Q30 86 50 86 H150 Q178 86 188 100 Q178 114 150 114 H50 Q30 114 30 100 Z" fill="#f4f6fa" stroke="${O}" stroke-width="5"/>
      <path d="M44 92 L30 62 H44 L64 92 Z" fill="#d6423a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="152" cy="96" r="6" fill="#5fb0e8"/><circle cx="132" cy="96" r="6" fill="#5fb0e8"/><circle cx="112" cy="96" r="6" fill="#5fb0e8"/>
    </g>
    ${sparkle(170, 40, 0.8, '#fbe7b5')}`,

  scientist: `
    <rect x="80" y="20" width="40" height="13" rx="4" fill="#c9d1dd" stroke="${O}" stroke-width="4"/>
    <path d="M86 32 H114 V76 L160 152 Q166 168 150 170 H50 Q34 168 40 152 L86 76 Z" fill="#eaf4fb" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M62 120 H138 L155 150 Q159 160 149 161 H51 Q41 160 45 150 Z" fill="#6fdc9a"/>
    <circle cx="96" cy="104" r="7" fill="#6fdc9a" stroke="${O}" stroke-width="2.5"/>
    <circle cx="110" cy="84" r="5" fill="#6fdc9a" stroke="${O}" stroke-width="2.5"/>
    <circle cx="94" cy="62" r="4" fill="#6fdc9a" stroke="${O}" stroke-width="2"/>
    <path d="M60 140 Q66 128 74 132" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>`,

  engineer: `
    <g transform="rotate(-40 100 100)">
      <rect x="88" y="62" width="24" height="112" rx="10" fill="#9aa6b8" stroke="${O}" stroke-width="5"/>
      <path d="M74 26 Q72 66 100 68 Q128 66 126 26 L112 36 V50 H88 V36 Z" fill="#9aa6b8" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M96 82 V160" stroke="#c9d1dd" stroke-width="5" stroke-linecap="round"/>
    </g>
    ${sparkle(160, 50, 0.7)}`,

  // Kinh doanh: túi vàng
  business: `
    <ellipse cx="36" cy="178" rx="20" ry="9" fill="#f2c46d" stroke="${O}" stroke-width="4"/>
    <ellipse cx="168" cy="180" rx="20" ry="9" fill="#f2c46d" stroke="${O}" stroke-width="4"/>
    <path d="M74 64 Q16 100 28 150 Q38 188 100 188 Q162 188 172 150 Q184 100 126 64 Z" fill="#f2c46d" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M68 62 Q52 38 74 32 Q100 46 126 32 Q148 38 132 62 Z" fill="#e0a940" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    ${tube('M70 66 H130', '#d6423a', 8)}
    <path d="M118 108 Q112 98 100 98 Q84 98 84 112 Q84 124 100 126 Q116 128 116 142 Q116 156 100 156 Q86 156 80 146 M100 88 V166" stroke="#b8862f" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M48 116 Q48 96 64 84" stroke="#fff3c4" stroke-width="7" fill="none" stroke-linecap="round"/>
    ${sparkle(170, 46, 0.9)}`,

  // Kế toán: máy tính bỏ túi
  accountant: `
    <rect x="44" y="22" width="112" height="160" rx="14" fill="#3f4a5e" stroke="${O}" stroke-width="5"/>
    <rect x="58" y="36" width="84" height="36" rx="5" fill="#cfe9c2" stroke="${O}" stroke-width="3.5"/>
    <path d="M100 44 V64 M112 44 H126 V54 H112 V64 H126" stroke="#2f5a3a" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${[88, 112, 136, 160].map((y, r) => [66, 100, 134].map((x, c) => `<rect x="${x - 12}" y="${y - 9}" width="24" height="17" rx="4" fill="${c === 2 ? '#f28c28' : r === 3 && c === 0 ? '#d6423a' : '#e6ebf2'}" stroke="${O}" stroke-width="2.5"/>`).join('')).join('')}
    ${sparkle(172, 30, 0.8)}`,

  // Thời trang: kéo cắt vải
  fashion: `
    <g transform="rotate(-24 100 100)">
      <path d="M82 132 L124 24 Q132 26 130 36 L94 134 Z" fill="#dfe5ee" stroke="${O}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M118 132 L76 24 Q68 26 70 36 L106 134 Z" fill="#eef2f7" stroke="${O}" stroke-width="4.5" stroke-linejoin="round"/>
      ${tube('M88 132 Q80 140 76 146', '#e05a9a', 9)}${tube('M112 132 Q120 140 124 146', '#e05a9a', 9)}
      <circle cx="68" cy="160" r="20" fill="none" stroke="${O}" stroke-width="17"/><circle cx="68" cy="160" r="20" fill="none" stroke="#e05a9a" stroke-width="10"/>
      <circle cx="132" cy="160" r="20" fill="none" stroke="${O}" stroke-width="17"/><circle cx="132" cy="160" r="20" fill="none" stroke="#e05a9a" stroke-width="10"/>
      <circle cx="100" cy="88" r="7" fill="#f2c46d" stroke="${O}" stroke-width="3"/>
    </g>
    ${sparkle(170, 40, 0.8, '#fbe7b5')}`,

  // Nhiếp ảnh gia: máy ảnh
  photographer: `
    <rect x="56" y="42" width="42" height="24" rx="5" fill="#3f4a5e" stroke="${O}" stroke-width="4"/>
    <rect x="20" y="58" width="160" height="106" rx="16" fill="#2e3440" stroke="${O}" stroke-width="5"/>
    <rect x="23" y="80" width="154" height="58" fill="#7a4e2c"/>
    <circle cx="100" cy="111" r="42" fill="#c9d1dd" stroke="${O}" stroke-width="5"/>
    <circle cx="100" cy="111" r="29" fill="#1d222c" stroke="${O}" stroke-width="4"/>
    <circle cx="100" cy="111" r="15" fill="#3f6fa8"/>
    <circle cx="92" cy="103" r="6" fill="#fff" opacity=".85"/>
    <rect x="138" y="66" width="26" height="12" rx="3" fill="#fff3c4" stroke="${O}" stroke-width="3"/>
    <circle cx="42" cy="70" r="6" fill="#d6423a" stroke="${O}" stroke-width="3"/>
    ${sparkle(174, 34, 0.9)}`,

  // Làm đẹp: gương cầm tay
  beauty: `
    <rect x="89" y="120" width="22" height="70" rx="10" fill="#f27fa8" stroke="${O}" stroke-width="5"/>
    <circle cx="100" cy="74" r="58" fill="#f27fa8" stroke="${O}" stroke-width="5"/>
    <circle cx="100" cy="74" r="44" fill="#dff1fb" stroke="${O}" stroke-width="4"/>
    <path d="M74 60 Q82 42 102 38" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path d="M118 96 Q124 88 128 78" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M100 132 C96 126 88 128 90 136 C92 142 100 146 100 146 C100 146 108 142 110 136 C112 128 104 126 100 132 Z" fill="#fdf3df"/>
    ${sparkle(170, 30, 0.9)}${sparkle(30, 150, 0.7, '#fbe7b5')}`,

  // Du lịch / khám phá: la bàn
  explorer: `
    <circle cx="100" cy="30" r="12" fill="none" stroke="${O}" stroke-width="12"/><circle cx="100" cy="30" r="12" fill="none" stroke="#d9a441" stroke-width="6"/>
    <circle cx="100" cy="108" r="70" fill="#f2c46d" stroke="${O}" stroke-width="5"/>
    <circle cx="100" cy="108" r="56" fill="#fdf6e7" stroke="${O}" stroke-width="4"/>
    <path d="M100 56 V66 M100 150 V160 M48 108 H58 M142 108 H152" stroke="${O}" stroke-width="4" stroke-linecap="round"/>
    <path d="M100 62 L113 108 L87 108 Z" fill="#d6423a" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M100 154 L113 108 L87 108 Z" fill="#3f8fd9" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="100" cy="108" r="7" fill="${O}"/>
    <path d="M58 82 Q66 64 84 58" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".9"/>`,

  // Thể thao: vợt cầu lông + quả cầu
  athlete: `
    <defs><clipPath id="rkt"><ellipse cx="100" cy="58" rx="36" ry="46"/></clipPath></defs>
    <g transform="rotate(-28 100 110)">
      <rect x="91" y="112" width="18" height="78" rx="7" fill="#d6423a" stroke="${O}" stroke-width="4"/>
      <rect x="96" y="96" width="8" height="20" fill="#c9d1dd" stroke="${O}" stroke-width="3"/>
      <ellipse cx="100" cy="58" rx="36" ry="46" fill="#fdfdfd" fill-opacity=".45"/>
      <g clip-path="url(#rkt)" stroke="#9aa6b8" stroke-width="2.5">
        <path d="M70 0 V120 M82 0 V120 M94 0 V120 M106 0 V120 M118 0 V120 M130 0 V120 M50 22 H150 M50 34 H150 M50 46 H150 M50 58 H150 M50 70 H150 M50 82 H150 M50 94 H150"/>
      </g>
      <ellipse cx="100" cy="58" rx="40" ry="50" fill="none" stroke="${O}" stroke-width="13"/>
      <ellipse cx="100" cy="58" rx="40" ry="50" fill="none" stroke="#3f8fd9" stroke-width="7"/>
    </g>
    <g transform="translate(160 146) rotate(30)">
      <path d="M-14 -4 L-22 -40 L22 -40 L14 -4 Z" fill="#fdfdfd" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M-7 -6 L-9 -38 M7 -6 L9 -38" stroke="#c9d1dd" stroke-width="3"/>
      <path d="M-15 -4 H15 Q15 14 0 14 Q-15 14 -15 -4 Z" fill="#f2c46d" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    </g>`,

  // Đồ chơi mô phỏng / sở thích: gấu bông
  toy: `
    <ellipse cx="100" cy="148" rx="46" ry="40" fill="#c08850" stroke="${O}" stroke-width="5"/>
    <ellipse cx="100" cy="154" rx="26" ry="24" fill="#f0d2a8"/>
    <circle cx="56" cy="138" r="16" fill="#c08850" stroke="${O}" stroke-width="4.5"/>
    <circle cx="144" cy="138" r="16" fill="#c08850" stroke="${O}" stroke-width="4.5"/>
    <ellipse cx="72" cy="184" rx="18" ry="13" fill="#c08850" stroke="${O}" stroke-width="4.5"/>
    <ellipse cx="128" cy="184" rx="18" ry="13" fill="#c08850" stroke="${O}" stroke-width="4.5"/>
    <circle cx="62" cy="40" r="19" fill="#c08850" stroke="${O}" stroke-width="4.5"/><circle cx="62" cy="40" r="9" fill="#f0d2a8"/>
    <circle cx="138" cy="40" r="19" fill="#c08850" stroke="${O}" stroke-width="4.5"/><circle cx="138" cy="40" r="9" fill="#f0d2a8"/>
    <circle cx="100" cy="76" r="44" fill="#c08850" stroke="${O}" stroke-width="5"/>
    <ellipse cx="100" cy="92" rx="20" ry="15" fill="#f0d2a8"/>
    <ellipse cx="100" cy="86" rx="7" ry="5" fill="${O}"/>
    <path d="M92 98 Q100 104 108 98" stroke="${O}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <circle cx="84" cy="70" r="5" fill="${O}"/><circle cx="116" cy="70" r="5" fill="${O}"/>
    <path d="M100 120 L84 110 L84 132 Z M100 120 L116 110 L116 132 Z" fill="#d6423a" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="100" cy="121" r="5" fill="#d6423a" stroke="${O}" stroke-width="3"/>`,

  football: `
    <circle cx="100" cy="104" r="66" fill="#fdfdfd" stroke="${O}" stroke-width="5"/>
    <path d="M100 76 L126 94 L116 124 H84 L74 94 Z" fill="${O}"/>
    <path d="M100 76 V40 M126 94 L162 82 M116 124 L138 156 M84 124 L62 156 M74 94 L38 82" stroke="${O}" stroke-width="4"/>
    <path d="M76 50 L100 40 L124 50 M156 120 L162 82 M48 120 L38 82" stroke="${O}" stroke-width="4" fill="none"/>
    <path d="M60 70 Q70 56 86 52" stroke="#e6ebf2" stroke-width="7" fill="none" stroke-linecap="round"/>`,

  lawyer: `
    <rect x="62" y="156" width="76" height="16" rx="6" fill="#d9a441" stroke="${O}" stroke-width="4"/>
    <rect x="94" y="42" width="12" height="116" fill="#d9a441" stroke="${O}" stroke-width="3.5"/>
    <path d="M36 60 H164" stroke="${O}" stroke-width="13" stroke-linecap="round"/>
    <path d="M36 60 H164" stroke="#f2c46d" stroke-width="7" stroke-linecap="round"/>
    <circle cx="100" cy="40" r="10" fill="#f2c46d" stroke="${O}" stroke-width="3.5"/>
    <path d="M38 62 L20 110 M38 62 L56 110 M162 62 L144 110 M162 62 L180 110" stroke="${O}" stroke-width="2.5"/>
    <path d="M12 110 H64 Q60 134 38 134 Q16 134 12 110 Z M136 110 H188 Q184 134 162 134 Q140 134 136 110 Z" fill="#f2c46d" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`,

  architect: `
    <path d="M30 150 L150 40 V150 Z" fill="none" stroke="${O}" stroke-width="20" stroke-linejoin="round"/>
    <path d="M30 150 L150 40 V150 Z" fill="none" stroke="#3f8fd9" stroke-width="12" stroke-linejoin="round"/>
    <path d="M62 140 L140 68 V140 Z" fill="#cfe6fb" opacity=".55"/>
    <path d="M100 150 V138 M120 150 V140 M140 150 V136" stroke="#fdfdfd" stroke-width="3"/>
    <rect x="52" y="152" width="124" height="30" rx="15" fill="#3f8fd9" stroke="${O}" stroke-width="4"/>
    <ellipse cx="176" cy="167" rx="10" ry="15" fill="#cfe6fb" stroke="${O}" stroke-width="4"/>
    <path d="M66 162 H160" stroke="#cfe6fb" stroke-width="3"/>`,

  generic: giftInner('#d6423a', '#f2c46d', 2, 1),
};

function giftInner(box, ribbon, s = 2, k = 1) {
  // hộp quà trong khung 200x200 (s=2) hoặc 100x100 (s=1)
  const t = (v) => v * s;
  const lid = shade(box, 0.12);
  return `
    <rect x="${t(12)}" y="${t(42)}" width="${t(76)}" height="${t(52)}" rx="${t(4)}" fill="${box}" stroke="${O}" stroke-width="${t(2.2) * k}"/>
    <rect x="${t(44)}" y="${t(42)}" width="${t(12)}" height="${t(52)}" fill="${ribbon}"/>
    <rect x="${t(6)}" y="${t(30)}" width="${t(88)}" height="${t(16)}" rx="${t(4)}" fill="${lid}" stroke="${O}" stroke-width="${t(2.2) * k}"/>
    <rect x="${t(44)}" y="${t(30)}" width="${t(12)}" height="${t(16)}" fill="${ribbon}"/>
    <path d="M${t(50)} ${t(30)} C${t(38)} ${t(10)} ${t(18)} ${t(14)} ${t(28)} ${t(28)} Z" fill="${ribbon}" stroke="${O}" stroke-width="${t(2) * k}" stroke-linejoin="round"/>
    <path d="M${t(50)} ${t(30)} C${t(62)} ${t(10)} ${t(82)} ${t(14)} ${t(72)} ${t(28)} Z" fill="${ribbon}" stroke="${O}" stroke-width="${t(2) * k}" stroke-linejoin="round"/>
    <circle cx="${t(50)}" cy="${t(29)}" r="${t(5)}" fill="${ribbon}" stroke="${O}" stroke-width="${t(2) * k}"/>`;
}

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const mix = (c) => Math.round(c + (255 - c) * amt);
  const r = mix(n >> 16), g = mix((n >> 8) & 255), b = mix(n & 255);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

export const hatSVG = (key, w = 300, h = 200) => svg('0 0 300 200', w, h, HATS[key] ?? HATS.generic);
export const propSVG = (key, w = 200, h = 200) => svg('0 0 200 200', w, h, PROPS[key] ?? PROPS.generic);

// =========================================================
// NHÂN VẬT BÉ MẶC ĐỒ NGHỀ — viewBox 0 0 460 540
// gender: 'boy' | 'girl'
// =========================================================
const SKIN = '#f8d6bb', HAIR = '#4a2c1a';
// Kính tròn (vẽ sau mặt) cho luật sư, kiến trúc sư
const GLASSES = `<g fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round">
    <circle cx="165" cy="225" r="26" fill="#cfe6fb" fill-opacity=".22"/><circle cx="235" cy="225" r="26" fill="#cfe6fb" fill-opacity=".22"/>
    <path d="M191 221 Q200 214 209 221 M139 219 L104 212 M261 219 L296 212"/></g>`;

// Áo theo nghề: [màu áo, màu tay áo, chi tiết vẽ thêm trên thân]
const OUTFITS = {
  doctor: ['#f7f9fc', '#e6ebf2', `
    <path d="M172 322 L200 392 L228 322 Z" fill="#9fd0e8" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M160 324 L200 410 M240 324 L200 410" stroke="${O}" stroke-width="5" stroke-linecap="round"/>
    <rect x="234" y="420" width="44" height="34" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/>
    <rect x="250" y="426" width="12" height="22" rx="2" fill="#d6423a"/><rect x="245" y="431" width="22" height="12" rx="2" fill="#d6423a"/>`],
  astronaut: ['#eef1f6', '#dfe4ec', `
    <ellipse cx="200" cy="328" rx="62" ry="16" fill="#c9d0dc" stroke="${O}" stroke-width="4"/>
    <rect x="160" y="388" width="80" height="54" rx="10" fill="#26375f" stroke="${O}" stroke-width="4"/>
    <circle cx="180" cy="408" r="8" fill="#d6423a"/><circle cx="202" cy="408" r="8" fill="#ffd25e"/><circle cx="224" cy="408" r="8" fill="#4caf6e"/>
    <rect x="172" y="424" width="56" height="8" rx="4" fill="#9fb0cc"/>`],
  chef: ['#fffdf8', '#f1ece0', `
    <path d="M166 322 L200 362 L234 322 Z" fill="#d6423a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M200 362 L188 392 L212 392 Z" fill="#d6423a" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>
    ${[400, 436, 472].map((y) => `<circle cx="178" cy="${y}" r="6" fill="#c9b99a"/><circle cx="222" cy="${y}" r="6" fill="#c9b99a"/>`).join('')}`],
  firefighter: ['#d6423a', '#c43a33', `
    <path d="M100 436 H300 M104 470 H296" stroke="#ffd25e" stroke-width="12"/>
    <path d="M100 436 H300 M104 470 H296" stroke="#fff3c4" stroke-width="3"/>
    <path d="M200 330 V500" stroke="#3b2414" stroke-width="5"/>
    <path d="M170 326 L200 346 L230 326" stroke="#3b2414" stroke-width="5" fill="none" stroke-linejoin="round"/>`],
  painter: ['#3f8f7a', '#357a68', `
    <path d="M200 340 L168 322 Q160 350 176 360 Z M200 340 L232 322 Q240 350 224 360 Z" fill="#d6423a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="200" cy="342" r="10" fill="#d6423a" stroke="${O}" stroke-width="4"/>
    <circle cx="150" cy="420" r="11" fill="#ffd25e"/><circle cx="246" cy="452" r="9" fill="#fdf6e7"/><circle cx="178" cy="476" r="8" fill="#d6423a"/><circle cx="262" cy="404" r="7" fill="#f2c46d"/>`],
  singer: ['#8a5cd6', '#7a4ec4', `
    <path d="M200 338 L170 322 L170 356 Z M200 338 L230 322 L230 356 Z" fill="#f2c46d" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="200" cy="339" r="8" fill="#f2c46d" stroke="${O}" stroke-width="4"/>
    ${sparkle(150, 420, 0.9)}${sparkle(252, 450, 1.1)}${sparkle(196, 488, 0.7, '#fbe7b5')}`],
  police: ['#26375f', '#1f2e52', `
    <path d="M172 322 L200 358 L228 322 Z" fill="#dfe6f3" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M200 358 L190 372 L200 452 L210 372 Z" fill="#141c30" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M248 392 L270 400 L268 424 Q264 438 248 444 Q232 438 228 424 L226 400 Z" fill="#f2c46d" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="${starPath(248, 418, 10, 4.5)}" fill="#26375f"/>`],
  teacher: ['#2f7d5b', '#286b4e', `
    <path d="M200 334 L164 322 L172 354 Z M200 334 L236 322 L228 354 Z" fill="#fdf6e7" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M200 340 V500" stroke="#1e5a40" stroke-width="5"/>
    ${[392, 428, 464].map((y) => `<circle cx="214" cy="${y}" r="6" fill="#fdf6e7"/>`).join('')}`],
  coder: ['#2b6f7a', '#256270', `
    <path d="M178 324 L180 378 M222 324 L220 378" stroke="#fdf3df" stroke-width="5" stroke-linecap="round"/>
    <circle cx="180" cy="382" r="5" fill="#fdf3df"/><circle cx="220" cy="382" r="5" fill="#fdf3df"/>
    <path d="M186 406 Q174 406 174 418 Q174 424 166 424 Q174 424 174 430 Q174 442 186 442 M214 406 Q226 406 226 418 Q226 424 234 424 Q226 424 226 430 Q226 442 214 442" stroke="#f2c46d" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M140 458 H260 V496 Q200 504 140 496 Z" fill="#256270" stroke="${O}" stroke-width="4"/>`],
  pilot: ['#f4f6fa', '#e6ebf2', `
    <path d="M172 322 L200 352 L228 322 Z" fill="#dfe6f3" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M200 352 L190 366 L200 452 L210 366 Z" fill="#26375f" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
    <rect x="132" y="332" width="34" height="11" rx="4" fill="#26375f" stroke="${O}" stroke-width="3"/>
    <rect x="234" y="332" width="34" height="11" rx="4" fill="#26375f" stroke="${O}" stroke-width="3"/>
    <path d="M136 338 H162 M238 338 H264" stroke="#f2c46d" stroke-width="3"/>
    <path d="M234 404 L252 398 L270 404" stroke="#f2c46d" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`],
  scientist: ['#f7f9fc', '#e6ebf2', `
    <path d="M172 322 L200 380 L228 322 Z" fill="#6fdc9a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M160 324 L200 410 M240 324 L200 410" stroke="${O}" stroke-width="5" stroke-linecap="round"/>
    <path d="M246 396 V424 M258 392 V424 M270 398 V424" stroke-width="5" stroke-linecap="round" stroke="#3f8fd9"/>
    <rect x="236" y="414" width="44" height="40" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/>`],
  engineer: ['#f28c28', '#4a78a8', `
    <path d="M172 322 L200 346 L228 322 Z" fill="#4a78a8" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M200 346 V500" stroke="${O}" stroke-width="4"/>
    <path d="M104 424 H296 M106 462 H294" stroke="#fff3c4" stroke-width="11"/>
    <path d="M150 330 V500 M250 330 V500" stroke="#fff3c4" stroke-width="8"/>`],
  business: ['#2b3a5c', '#24324f', `
    <path d="M168 322 L200 400 L232 322 Z" fill="#fdfdfd" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M200 344 L190 358 L200 422 L210 358 Z" fill="#d6423a" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M160 324 L196 412 M240 324 L204 412" stroke="#1c2740" stroke-width="8" stroke-linecap="round"/>
    <path d="M240 398 H270 L264 412 H246 Z" fill="#f2c46d"/>
    <circle cx="200" cy="442" r="5" fill="#f2c46d"/><circle cx="200" cy="470" r="5" fill="#f2c46d"/>`],
  football: ['#d6423a', '#c43a33', `
    <path d="M178 322 L200 346 L222 322" stroke="#fdfdfd" stroke-width="8" fill="none" stroke-linejoin="round"/>
    <path d="M174 406 L186 396 V454" stroke="#fdfdfd" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="216" cy="425" rx="14" ry="27" fill="none" stroke="#fdfdfd" stroke-width="9"/>
    <path d="M104 486 H296" stroke="#fdfdfd" stroke-width="7"/>`],
  lawyer: ['#2f2a3a', '#262230', `
    <path d="M176 322 L200 342 L224 322" fill="#fdfdfd" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M190 342 L186 388 L199 388 L199 346 Z M210 342 L214 388 L201 388 L201 346 Z" fill="#fdfdfd" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M150 332 Q140 420 150 500 M250 332 Q260 420 250 500" stroke="#46405a" stroke-width="6" fill="none"/>`, GLASSES],
  architect: ['#e9a23b', '#d6912e', `
    <path d="M168 326 Q200 346 232 326" stroke="#fdf3df" stroke-width="11" fill="none" stroke-linecap="round"/>
    <path d="M246 414 L252 370 L258 414 Z" fill="#ffd36b" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
    <rect x="234" y="408" width="44" height="40" rx="6" fill="#d6912e" stroke="${O}" stroke-width="4"/>
    <path d="M132 470 H192" stroke="#fdf3df" stroke-width="5" stroke-dasharray="6 6"/>`, GLASSES],
  // ---- Bộ bốc nghề thôi nôi ----
  accountant: ['#7a9cc6', '#6a8cb6', `
    <path d="M172 322 L200 352 L228 322 Z" fill="#fdfdfd" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M200 352 L190 366 L200 440 L210 366 Z" fill="#d6423a" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M246 404 V384 M260 404 V388" stroke="${O}" stroke-width="10" stroke-linecap="round"/>
    <path d="M246 404 V384" stroke="#f2c46d" stroke-width="5" stroke-linecap="round"/><path d="M260 404 V388" stroke="#d6423a" stroke-width="5" stroke-linecap="round"/>
    <rect x="234" y="398" width="40" height="34" rx="5" fill="#6a8cb6" stroke="${O}" stroke-width="4"/>`, GLASSES],
  fashion: ['#e77fa8', '#d86e98', `
    <path d="M162 326 Q150 400 158 474 M238 326 Q250 400 242 474" stroke="${O}" stroke-width="21" fill="none" stroke-linecap="round"/>
    <path d="M162 326 Q150 400 158 474 M238 326 Q250 400 242 474" stroke="#ffd36b" stroke-width="14" fill="none" stroke-linecap="round"/>
    <path d="M162 326 Q150 400 158 474 M238 326 Q250 400 242 474" stroke="${O}" stroke-width="14" fill="none" stroke-dasharray="2 9" opacity=".7"/>
    <circle cx="200" cy="384" r="7" fill="#fdf6e7" stroke="${O}" stroke-width="3"/><circle cx="200" cy="424" r="7" fill="#fdf6e7" stroke="${O}" stroke-width="3"/><circle cx="200" cy="464" r="7" fill="#fdf6e7" stroke="${O}" stroke-width="3"/>`],
  photographer: ['#5c6b4f', '#4f5d43', `
    <path d="M172 322 L200 346 L228 322 Z" fill="#fdf3df" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <rect x="122" y="428" width="48" height="38" rx="5" fill="#4f5d43" stroke="${O}" stroke-width="4"/>
    <rect x="230" y="428" width="48" height="38" rx="5" fill="#4f5d43" stroke="${O}" stroke-width="4"/>
    <path d="M124 442 H168 M232 442 H276" stroke="${O}" stroke-width="3"/>
    <path d="M150 328 L262 486" stroke="${O}" stroke-width="16" stroke-linecap="round"/>
    <path d="M150 328 L262 486" stroke="#7a4e2c" stroke-width="9" stroke-linecap="round"/>`],
  beauty: ['#f3a6c0', '#e695b1', `
    <path d="M158 324 Q170 352 186 328 Q200 354 214 328 Q230 352 242 324 Z" fill="#fdfdfd" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M200 430 C192 416 172 420 176 438 C180 452 200 464 200 464 C200 464 220 452 224 438 C228 420 208 416 200 430 Z" fill="#d6423a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    ${sparkle(144, 396, 0.9, '#fdfdfd')}${sparkle(258, 470, 0.8, '#fdfdfd')}${sparkle(262, 384, 0.6, '#ffd770')}`],
  explorer: ['#c9a66b', '#b8955b', `
    <path d="M150 330 V500 M250 330 V500" stroke="${O}" stroke-width="19"/>
    <path d="M150 330 V500 M250 330 V500" stroke="#7a4e2c" stroke-width="12"/>
    <path d="M168 324 Q200 350 232 324" stroke="${O}" stroke-width="18" fill="none" stroke-linecap="round"/>
    <path d="M168 324 Q200 350 232 324" stroke="#d6423a" stroke-width="11" fill="none" stroke-linecap="round"/>
    <rect x="170" y="400" width="26" height="30" rx="4" fill="#b8955b" stroke="${O}" stroke-width="3.5"/>
    <rect x="204" y="400" width="26" height="30" rx="4" fill="#b8955b" stroke="${O}" stroke-width="3.5"/>
    <path d="M170 410 H196 M204 410 H230" stroke="${O}" stroke-width="3"/>`],
  athlete: ['#3f8fd9', '#357fc6', `
    <path d="M178 322 L200 346 L222 322" stroke="#fdfdfd" stroke-width="8" fill="none" stroke-linejoin="round"/>
    <path d="M190 406 L202 396 V454" stroke="#fdfdfd" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M122 342 L114 500 M278 342 L286 500" stroke="#fdfdfd" stroke-width="7"/>`],
  toy: ['#f6b26b', '#e9a25a', `
    <path d="M164 330 L172 386 M236 330 L228 386" stroke="${O}" stroke-width="17" stroke-linecap="round"/>
    <path d="M164 330 L172 386 M236 330 L228 386" stroke="#3f8fd9" stroke-width="10" stroke-linecap="round"/>
    <path d="M96 456 H304 L307 500 H93 Z" fill="#3f8fd9" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <rect x="156" y="380" width="88" height="80" rx="10" fill="#3f8fd9" stroke="${O}" stroke-width="4"/>
    <circle cx="172" cy="394" r="6" fill="#f2c46d" stroke="${O}" stroke-width="2.5"/><circle cx="228" cy="394" r="6" fill="#f2c46d" stroke="${O}" stroke-width="2.5"/>
    <path d="M200 420 C194 410 180 413 183 426 C186 436 200 444 200 444 C200 444 214 436 217 426 C220 413 206 410 200 420 Z" fill="#d6423a" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>`],
  generic: ['#c8473f', '#b63c35', `
    <path d="M104 420 H296" stroke="#fdf6e7" stroke-width="20"/>
    <path d="M104 420 l12 -8 l12 8 l12 -8 l12 8 l12 -8 l12 8 l12 -8 l12 8 l12 -8 l12 8 l12 -8 l12 8 l12 -8 l12 8 l12 -8 l12 8" stroke="#2f7d5b" stroke-width="5" fill="none" stroke-linejoin="round"/>
    <path d="M168 324 Q200 344 232 324" stroke="#fdf6e7" stroke-width="12" fill="none" stroke-linecap="round"/>
    <circle cx="150" cy="466" r="6" fill="#fdf6e7"/><circle cx="200" cy="474" r="6" fill="#fdf6e7"/><circle cx="250" cy="466" r="6" fill="#fdf6e7"/>`],
};

function kidBody(key, gender, cute = false) {
  const [coat, sleeve, detail, extra = ''] = OUTFITS[key] || OUTFITS.generic;
  const girl = gender === 'girl';
  const hairBack = girl ? `
    <path d="M102 210 Q84 300 116 336 L136 312 Q114 270 118 214 Z" fill="${HAIR}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M298 210 Q316 300 284 336 L264 312 Q286 270 282 214 Z" fill="${HAIR}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>` : '';
  const pigtails = girl ? [[78, 262, 1], [322, 262, -1]].map(([x, y, f]) => `
    <circle cx="${x}" cy="${y}" r="30" fill="${HAIR}" stroke="${O}" stroke-width="4"/>
    <g transform="translate(${x + f * 18} ${y - 26})">
      <path d="M0 0 L-20 -14 L-20 14 Z M0 0 L20 -14 L20 14 Z" fill="#d6423a" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>
      <circle r="6" fill="#d6423a" stroke="${O}" stroke-width="3.5"/>
    </g>`).join('') : '';
  const fringe = girl
    ? `M102 222 Q92 116 200 108 Q308 116 298 222 Q286 166 240 158 Q214 176 200 160 Q184 178 156 162 Q116 170 102 222Z`
    : `M102 222 Q92 118 200 108 Q308 118 298 222 Q290 180 262 168 Q240 186 210 172 Q182 190 154 172 Q124 182 102 222Z`;
  return `
    ${hairBack}
    <path d="M92 500 L96 414 Q100 344 160 322 L240 322 Q300 344 304 414 L308 500 Z" fill="${coat}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    ${detail}
    <path d="M112 352 Q84 400 90 452" stroke="${O}" stroke-width="46" fill="none" stroke-linecap="round"/>
    <path d="M112 352 Q84 400 90 452" stroke="${sleeve}" stroke-width="37" fill="none" stroke-linecap="round"/>
    <circle cx="90" cy="462" r="20" fill="${SKIN}" stroke="${O}" stroke-width="4.5"/>
    <path d="M288 352 Q322 370 334 404" stroke="${O}" stroke-width="46" fill="none" stroke-linecap="round"/>
    <path d="M288 352 Q322 370 334 404" stroke="${sleeve}" stroke-width="37" fill="none" stroke-linecap="round"/>
    <circle cx="100" cy="230" r="17" fill="${SKIN}" stroke="${O}" stroke-width="4.5"/>
    <circle cx="300" cy="230" r="17" fill="${SKIN}" stroke="${O}" stroke-width="4.5"/>
    <circle cx="200" cy="222" r="100" fill="${SKIN}" stroke="${O}" stroke-width="5"/>
    <path d="${fringe}" fill="${HAIR}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    ${pigtails}
    ${cute ? cuteFace(girl) : CLASSIC_FACE}
    ${extra}`;
}

const CLASSIC_FACE = `
    <ellipse cx="166" cy="222" rx="9" ry="12" fill="${O}"/><ellipse cx="234" cy="222" rx="9" ry="12" fill="${O}"/>
    <circle cx="169" cy="217" r="3.2" fill="#fff"/><circle cx="237" cy="217" r="3.2" fill="#fff"/>
    <ellipse cx="146" cy="254" rx="17" ry="10" fill="#f29a9a" opacity=".6"/><ellipse cx="254" cy="254" rx="17" ry="10" fill="#f29a9a" opacity=".6"/>
    <path d="M178 262 Q200 284 222 262" stroke="${O}" stroke-width="5" fill="none" stroke-linecap="round"/>`;

// Mặt kiểu chibi: mắt to long lanh (2 đốm sáng), má hồng có vạch, miệng cười há
function cuteFace(girl) {
  const eye = (x) => `<ellipse cx="${x}" cy="226" rx="14" ry="17" fill="${O}"/>
    <circle cx="${x + 5}" cy="219" r="5.6" fill="#fff"/><circle cx="${x - 5}" cy="233" r="2.6" fill="#fff"/>`;
  const lashes = girl
    ? `<path d="M151 216 l-9 -7 M150 225 l-11 -2 M249 216 l9 -7 M250 225 l11 -2" stroke="${O}" stroke-width="3.5" stroke-linecap="round"/>` : '';
  return `${eye(164)}${eye(236)}${lashes}
    <ellipse cx="140" cy="258" rx="19" ry="11" fill="#f29a9a" opacity=".7"/><ellipse cx="260" cy="258" rx="19" ry="11" fill="#f29a9a" opacity=".7"/>
    <path d="M128 262 l7 -9 M138 264 l7 -9 M148 263 l7 -9 M246 263 l7 -9 M256 264 l7 -9 M266 262 l7 -9" stroke="#e06f70" stroke-width="3" stroke-linecap="round"/>
    <path d="M184 262 Q200 286 216 262 Z" fill="#8a2f28" stroke="${O}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M191 271 Q200 281 209 271 Q200 266 191 271 Z" fill="#f08a80"/>`;
}

export function kidSVG(key, gender = 'boy', w = '100%', h = '100%', cute = false) {
  const hat = HATS[key] ?? HATS.generic;      // '' = nghề không đội mũ
  const prop = PROPS[key] ?? PROPS.generic;
  return svg('0 0 460 540', w, h, `<g transform="translate(0 40)">
    ${kidBody(key, gender, cute)}
    <svg x="75" y="-8" width="250" height="167" viewBox="0 0 300 200">${hat}</svg>
    <svg x="292" y="296" width="150" height="150" viewBox="0 0 200 200">${prop}</svg>
    <circle cx="338" cy="410" r="20" fill="${SKIN}" stroke="${O}" stroke-width="4.5"/>
  </g>`);
}

// Thẻ chọn nghề: bé trai/bé gái xen kẽ cho sinh động
export const careerCardSVG = (key, i = 0) => kidSVG(key, i % 2 ? 'girl' : 'boy');

// =========================================================
// ĐỒ TRANG TRÍ CÂY THÔNG — viewBox 0 0 100 110, móc treo ở trên
// =========================================================
const hook = `<path d="M50 3 a5 5 0 1 0 0.1 0" fill="none" stroke="#d9a441" stroke-width="3"/>`;
const ORN = {
  'red-ball': `${hook}<rect x="41" y="10" width="18" height="12" rx="3" fill="#d9a441" stroke="${O}" stroke-width="3"/>
    <circle cx="50" cy="60" r="36" fill="#d6423a" stroke="${O}" stroke-width="4"/>
    <path d="M16 58 Q50 76 84 58" stroke="#f2c46d" stroke-width="6" fill="none"/>
    <circle cx="32" cy="68" r="3.5" fill="#fbe7b5"/><circle cx="50" cy="73" r="3.5" fill="#fbe7b5"/><circle cx="68" cy="68" r="3.5" fill="#fbe7b5"/>
    <ellipse cx="36" cy="44" rx="7" ry="11" transform="rotate(35 36 44)" fill="#fff" opacity=".45"/>`,
  'gold-ball': `${hook}<rect x="41" y="10" width="18" height="12" rx="3" fill="#c9d1dd" stroke="${O}" stroke-width="3"/>
    <circle cx="50" cy="60" r="36" fill="#f2c46d" stroke="${O}" stroke-width="4"/>
    <path d="M18 50 L30 58 L42 50 L50 58 L58 50 L70 58 L82 50" stroke="#c98a2a" stroke-width="5" fill="none" stroke-linejoin="round"/>
    <path d="M18 68 L30 76 L42 68 L50 76 L58 68 L70 76 L82 68" stroke="#c98a2a" stroke-width="5" fill="none" stroke-linejoin="round"/>
    <ellipse cx="36" cy="42" rx="7" ry="11" transform="rotate(35 36 42)" fill="#fff" opacity=".55"/>`,
  bell: `${hook}<path d="M50 14 C30 14 26 38 26 56 C26 72 18 80 12 88 L88 88 C82 80 74 72 74 56 C74 38 70 14 50 14Z" fill="#f2c46d" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <rect x="10" y="84" width="80" height="10" rx="5" fill="#d9a441" stroke="${O}" stroke-width="4"/>
    <circle cx="50" cy="100" r="8" fill="#d9a441" stroke="${O}" stroke-width="4"/>
    <path d="M38 30 Q32 46 34 64" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>
    <path d="M50 18 C40 6 28 10 34 20 Z M50 18 C60 6 72 10 66 20 Z" fill="#d6423a" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`,
  candy: `<path d="M62 104 L62 40 Q62 14 40 14 Q20 14 20 36" fill="none" stroke="${O}" stroke-width="21" stroke-linecap="round"/>
    <path d="M62 104 L62 40 Q62 14 40 14 Q20 14 20 36" fill="none" stroke="#fffdf8" stroke-width="14" stroke-linecap="round"/>
    <path d="M62 104 L62 40 Q62 14 40 14 Q20 14 20 36" fill="none" stroke="#d6423a" stroke-width="14" stroke-dasharray="9 9"/>`,
  snowman: `<circle cx="50" cy="78" r="25" fill="#fffdf8" stroke="${O}" stroke-width="4"/>
    <circle cx="50" cy="42" r="18" fill="#fffdf8" stroke="${O}" stroke-width="4"/>
    <rect x="35" y="6" width="30" height="20" rx="3" fill="#26375f" stroke="${O}" stroke-width="3.5"/>
    <rect x="28" y="23" width="44" height="7" rx="3.5" fill="#26375f" stroke="${O}" stroke-width="3.5"/>
    <circle cx="44" cy="40" r="2.6" fill="${O}"/><circle cx="56" cy="40" r="2.6" fill="${O}"/>
    <path d="M50 45 L64 48 L50 50 Z" fill="#ff8a3d"/>
    <path d="M32 58 Q50 66 68 58" stroke="#d6423a" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M60 60 L66 76" stroke="#d6423a" stroke-width="7" stroke-linecap="round"/>
    <circle cx="50" cy="74" r="3" fill="${O}"/><circle cx="50" cy="86" r="3" fill="${O}"/>`,
  star: `${hook}<path d="${starPath(50, 60, 42, 19)}" fill="#ffd25e" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M40 42 L46 54" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>`,
  stocking: `<path d="M50 4 Q40 4 40 12" stroke="#d9a441" stroke-width="3" fill="none"/>
    <path d="M30 24 H68 V64 L84 76 Q98 88 86 100 Q76 108 62 98 L38 82 Q30 76 30 66 Z" fill="#d6423a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M70 76 Q76 86 86 88" stroke="#fffdf8" stroke-width="6" fill="none" stroke-linecap="round" opacity=".85"/>
    <rect x="24" y="10" width="50" height="20" rx="8" fill="#fffdf8" stroke="${O}" stroke-width="4"/>`,
  mitten: `<path d="M50 4 Q44 4 44 10" stroke="#d9a441" stroke-width="3" fill="none"/>
    <ellipse cx="24" cy="56" rx="11" ry="17" transform="rotate(-32 24 56)" fill="#2f7d5b" stroke="${O}" stroke-width="4"/>
    <path d="M30 42 Q30 14 54 14 Q76 14 76 42 L76 84 L30 84 Z" fill="#2f7d5b" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="46" cy="38" r="3" fill="#fffdf8"/><circle cx="60" cy="50" r="3" fill="#fffdf8"/><circle cx="46" cy="62" r="3" fill="#fffdf8"/><circle cx="62" cy="28" r="3" fill="#fffdf8"/>
    <rect x="26" y="80" width="54" height="20" rx="8" fill="#fffdf8" stroke="${O}" stroke-width="4"/>`,
};

export const ORNAMENTS = [
  { type: 'red-ball', name: 'Quả châu đỏ' },
  { type: 'gold-ball', name: 'Quả châu vàng' },
  { type: 'bell', name: 'Chuông' },
  { type: 'candy', name: 'Kẹo gậy' },
  { type: 'snowman', name: 'Người tuyết' },
  { type: 'star', name: 'Ngôi sao nhỏ' },
  { type: 'stocking', name: 'Tất Noel' },
  { type: 'mitten', name: 'Găng tay' },
];
export const ornamentSVG = (type) => svg('0 0 100 110', '100%', '100%', ORN[type] || ORN['red-ball']);

const GIFT_COLORS = [
  ['#d6423a', '#f2c46d'], ['#f2c46d', '#d6423a'], ['#2f7d5b', '#fbe7b5'], ['#fdf6e7', '#d6423a'],
  ['#1f5a43', '#f2c46d'], ['#b8334a', '#fdf6e7'], ['#e9a23b', '#2f7d5b'],
];
export function giftSVG(i = 0) {
  const [box, ribbon] = GIFT_COLORS[i % GIFT_COLORS.length];
  return svg('0 0 100 100', '100%', '100%', giftInner(box, ribbon, 1, 1.4));
}

// =========================================================
// CÂY THÔNG LỚN — viewBox 0 0 600 720
// =========================================================
const TIERS = [
  // [apexY, bottomY, halfWidth]
  [350, 610, 260],
  [230, 460, 190],
  [130, 320, 130],
  [70, 200, 80],
];
const GARLANDS = [
  // [x1,y1, cx,cy, x2,y2, số đèn]
  [242, 170, 300, 205, 352, 158, 4],
  [204, 275, 300, 330, 385, 258, 6],
  [154, 410, 300, 480, 432, 392, 8],
  [94, 560, 300, 640, 488, 540, 10],
];
const LIGHT_COLORS = ['#ffcf7a', '#fff1c4', '#ff9a7a', '#ffd770', '#ffe6b0'];

export function treeSVG() {
  const tiers = TIERS.map(([a, b, hw], i) => {
    const d = `M300 ${a} L${300 + hw} ${b} Q300 ${b + 34} ${300 - hw} ${b} Z`;
    const fill = ['#1d5640', '#22604a', '#26684f', '#2b7055'][i];
    const snow = `M${300 - hw * 0.72} ${b - hw * 0.1} Q${300 - hw * 0.45} ${b + 10} ${300 - hw * 0.2} ${b + 6}
                  M${300 + hw * 0.15} ${b + 8} Q${300 + hw * 0.45} ${b + 12} ${300 + hw * 0.7} ${b - hw * 0.08}`;
    const shadeSide = `M300 ${a + 8} L${300 + hw * 0.92} ${b - 2} Q${300 + hw * 0.5} ${b + 18} 300 ${b + 16} Z`;
    return `<path class="tree-hit" d="${d}" fill="${fill}" stroke="#123a2c" stroke-width="4" stroke-linejoin="round"/>
      <path d="${shadeSide}" fill="#0f2f24" opacity=".22" pointer-events="none"/>
      <path d="${snow}" stroke="#eef4fb" stroke-width="7" fill="none" stroke-linecap="round" opacity=".75" pointer-events="none"/>`;
  }).join('');

  let lights = '';
  let li = 0;
  const garlands = GARLANDS.map(([x1, y1, cx, cy, x2, y2, n]) => {
    for (let k = 1; k <= n; k++) {
      const t = k / (n + 1);
      const x = (1 - t) ** 2 * x1 + 2 * (1 - t) * t * cx + t * t * x2;
      const y = (1 - t) ** 2 * y1 + 2 * (1 - t) * t * cy + t * t * y2;
      const c = LIGHT_COLORS[li % LIGHT_COLORS.length];
      const delay = ((li * 0.73) % 3.2).toFixed(2);
      const dur = (2.4 + ((li * 0.37) % 1.6)).toFixed(2);
      lights += `<circle class="light" cx="${x.toFixed(1)}" cy="${(y + 5).toFixed(1)}" r="8" style="--c:${c};--d:${delay}s;--t:${dur}s"/>`;
      li++;
    }
    return `<path d="M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}" stroke="#e8b85a" stroke-width="4" fill="none" stroke-dasharray="1 9" stroke-linecap="round" opacity=".85" pointer-events="none"/>`;
  }).join('');

  return svg('0 0 600 720', '100%', '100%', `
    <ellipse cx="300" cy="700" rx="250" ry="16" fill="#000" opacity=".25"/>
    <rect x="272" y="612" width="56" height="70" rx="6" fill="#6b4428" stroke="${O}" stroke-width="4"/>
    <path d="M244 668 H356 L348 710 H252 Z" fill="#9e2f2a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M244 676 H356" stroke="#f2c46d" stroke-width="5"/>
    ${tiers}
    <g pointer-events="none">${garlands}${lights}</g>
    <g class="tree-star" pointer-events="none">
      <circle class="star-halo" cx="300" cy="60" r="70" fill="url(#halo)"/>
      <path d="${starPath(300, 62, 46, 20)}" stroke-width="4" stroke-linejoin="round"/>
    </g>
    <defs><radialGradient id="halo"><stop offset="0" stop-color="#ffd770" stop-opacity=".75"/><stop offset="1" stop-color="#ffd770" stop-opacity="0"/></radialGradient></defs>
  `, 'class="tree-svg"');
}

// =========================================================
// BÁNH GỪNG — viewBox 0 0 200 240
// =========================================================
export function gingerSVG(w = '100%', h = '100%') {
  return svg('0 0 200 240', w, h, `
    <path d="M70 92 Q40 92 26 104 Q12 118 26 130 Q38 138 64 128 L66 160 Q46 196 44 210 Q42 228 60 228 Q74 228 84 206 L100 180 L116 206 Q126 228 140 228 Q158 228 156 210 Q154 196 134 160 L136 128 Q162 138 174 130 Q188 118 174 104 Q160 92 130 92 Z"
      fill="#c8814a" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="100" cy="56" r="40" fill="#c8814a" stroke="${O}" stroke-width="5"/>
    <path d="M30 108 q6 6 0 12 M170 108 q-6 6 0 12 M56 206 q6 6 12 0 M132 206 q6 6 12 0" stroke="#fffdf8" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="86" cy="50" r="5.5" fill="${O}"/><circle cx="114" cy="50" r="5.5" fill="${O}"/>
    <circle cx="88" cy="48" r="1.8" fill="#fff"/><circle cx="116" cy="48" r="1.8" fill="#fff"/>
    <ellipse cx="74" cy="66" rx="8" ry="5" fill="#e8a07a" opacity=".9"/><ellipse cx="126" cy="66" rx="8" ry="5" fill="#e8a07a" opacity=".9"/>
    <path d="M86 70 Q100 82 114 70" stroke="#fffdf8" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M86 98 L100 104 L86 110 Z M114 98 L100 104 L114 110 Z" fill="#2f7d5b" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="100" cy="124" r="7" fill="#d6423a" stroke="#fffdf8" stroke-width="3"/>
    <circle cx="100" cy="148" r="7" fill="#f2c46d" stroke="#fffdf8" stroke-width="3"/>`);
}

// =========================================================
// TRANG CHÍNH: con vật ló ra ở mép màn hình (mèo đội mũ Noel,
// tuần lộc, người tuyết), sticker nhỏ, hoạ tiết vẽ tay
// =========================================================
const FUR = '#fffaf2', GINGER = '#f0a54a', PINK = '#f4a7a3';
const eyeBig = (x, y, rx = 11, ry = 13) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${O}"/>
  <circle cx="${x + rx * 0.38}" cy="${y - ry * 0.38}" r="${rx * 0.4}" fill="#fff"/><circle cx="${x - rx * 0.36}" cy="${y + ry * 0.38}" r="${rx * 0.18}" fill="#fff"/>`;
const blush = (x, y, rx = 13, ry = 7.5, c = PINK) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity=".75"/>`;

function mascotSVG(kind) {
  if (kind === 'cat') {
    // Mèo trắng đốm cam đội mũ Noel, nằm bò trên cành thông phủ tuyết chìa ra từ mép phải:
    // thân nằm dọc cành (khuất ngoài màn hình), đuôi thả xuống sau cành, 2 chân trước vắt qua cành,
    // mũ đội trên đỉnh đầu, 2 tai ló ra 2 bên mũ.
    const r = rng(91);
    const greens = ['#1f5a43', '#24684d', '#2f7d5b', '#163f30', '#2b7055'];
    const stickY = (x) => 214 - (x - 22) * 0.056;          // gần đúng đường cong cành M22 214 → 270 200
    let needles = '', snow = '';
    for (let x = 30; x <= 270; x += 8) {
      const spread = x < 60 ? 12 : 22;                     // đầu cành thon lại
      for (let k = 0; k < 4; k++) {
        const nx = (x + (r() - 0.5) * 12).toFixed(0), ny = (stickY(x) + (r() - 0.35) * spread).toFixed(0);
        needles += `<ellipse cx="${nx}" cy="${ny}" rx="${(11 + r() * 7).toFixed(0)}" ry="4.5" transform="rotate(${Math.round(r() * 180)} ${nx} ${ny})" fill="${greens[Math.floor(r() * greens.length)]}"/>`;
      }
    }
    // tuyết đọng thành từng cục tròn trên mặt cành
    for (let x = 34; x <= 262; x += 16) {
      const w = 11 + r() * 6, y = stickY(x) - 7;
      snow += `<ellipse cx="${x}" cy="${(y + 2).toFixed(0)}" rx="${(w + 1).toFixed(0)}" ry="7" fill="#cfe2f0"/>` +
        `<ellipse cx="${x}" cy="${y.toFixed(0)}" rx="${w.toFixed(0)}" ry="${(5 + r() * 2.5).toFixed(1)}" fill="#fbfdff"/>`;
    }
    return svg('0 0 260 260', '100%', '100%', `
      <defs><clipPath id="catHeadClip"><ellipse cx="112" cy="136" rx="80" ry="62"/></clipPath></defs>
      ${tube('M240 198 Q258 230 238 246 Q224 255 214 244', FUR, 13)}
      <path d="M224 252 Q215 251 214 244" stroke="${GINGER}" stroke-width="12" fill="none" stroke-linecap="round"/>
      <path d="M140 156 Q196 128 270 140 L270 206 L140 206 Z" fill="${FUR}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M204 136 Q244 130 270 144 L270 182 Q236 168 204 136 Z" fill="${GINGER}"/>
      <path d="M46 118 L40 52 Q42 40 54 44 L100 82 Z" fill="${FUR}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M56 102 L54 62 L86 86 Z" fill="${PINK}"/>
      <path d="M178 118 L184 52 Q182 40 170 44 L124 82 Z" fill="${FUR}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M168 102 L170 62 L138 86 Z" fill="${PINK}"/>
      <ellipse cx="112" cy="136" rx="80" ry="62" fill="${FUR}" stroke="${O}" stroke-width="5"/>
      <g clip-path="url(#catHeadClip)"><path d="M26 132 Q40 84 100 74 Q86 104 96 132 Q60 120 26 132 Z" fill="${GINGER}"/></g>
      <path d="M72 106 Q74 52 116 32 Q150 14 186 22 Q200 26 204 38 Q172 36 160 52 Q150 72 154 104 Z" fill="#d6423a" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M92 70 Q104 44 132 34" stroke="#ec6a5f" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M58 110 Q112 70 166 110 Q170 122 160 124 Q112 90 64 124 Q54 122 58 110 Z" fill="#fffdf8" stroke="${O}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="206" cy="34" r="13" fill="#fffdf8" stroke="${O}" stroke-width="4.5"/>
      ${eyeBig(82, 146)}${eyeBig(142, 148)}
      ${blush(60, 168)}${blush(164, 170)}
      <path d="M112 160 L105 154 H119 Z" fill="#f08a80" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M100 166 Q106 174 112 166 Q118 174 124 166" stroke="${O}" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M40 156 L14 150 M40 164 L12 166 M184 158 L210 152 M184 166 L212 168" stroke="${O}" stroke-width="3" stroke-linecap="round"/>
      <g>${needles}</g>
      ${tube('M270 200 Q160 202 22 214 M84 210 Q66 222 50 228', '#7a4e2c', 7)}
      <g>${snow}</g>
      <ellipse cx="80" cy="208" rx="22" ry="15" fill="${FUR}" stroke="${O}" stroke-width="5"/>
      <path d="M73 203 v9 M87 203 v9" stroke="${O}" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="142" cy="205" rx="22" ry="15" fill="${FUR}" stroke="${O}" stroke-width="5"/>
      <path d="M135 200 v9 M149 200 v9" stroke="${O}" stroke-width="3" stroke-linecap="round"/>`);
  }
  if (kind === 'deer') {
    // Tuần lộc mũi đỏ quàng khăn xanh, ló lên từ góc dưới bên trái
    const antlers = ['M98 78 Q86 44 62 20', 'M84 54 Q62 52 46 36', 'M76 40 Q80 24 92 14',
      'M162 78 Q174 44 198 20', 'M176 54 Q198 52 214 36', 'M184 40 Q180 24 168 14'];
    return svg('0 0 260 270', '100%', '100%', `
      <defs><clipPath id="deerScarfClip"><path d="M72 222 Q130 248 188 222 L194 252 Q130 280 66 252 Z"/></clipPath></defs>
      <path d="${antlers.join(' ')}" stroke="${O}" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${antlers.join(' ')}" stroke="#e3b47c" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M68 104 Q26 88 18 110 Q30 130 74 122 Z" fill="#b07042" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M62 109 Q38 102 31 111 Q41 120 63 117 Z" fill="#f4b39a"/>
      <path d="M192 104 Q234 88 242 110 Q230 130 186 122 Z" fill="#b07042" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M198 109 Q222 102 229 111 Q219 120 197 117 Z" fill="#f4b39a"/>
      <path d="M86 214 Q130 236 174 214 L190 280 L70 280 Z" fill="#b07042" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M130 64 C186 64 204 106 200 148 C196 198 166 222 130 222 C94 222 64 198 60 148 C56 106 74 64 130 64 Z" fill="#b07042" stroke="${O}" stroke-width="5"/>
      <path d="M110 74 Q120 56 130 70 Q140 54 150 74" fill="#94572f" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>
      <ellipse cx="130" cy="186" rx="50" ry="34" fill="#f1d2ad" stroke="${O}" stroke-width="4.5"/>
      <ellipse cx="130" cy="168" rx="22" ry="17" fill="#d6423a" stroke="${O}" stroke-width="4.5"/>
      <ellipse cx="123" cy="162" rx="7" ry="4.5" fill="#fff" opacity=".8"/>
      <path d="M118 198 Q130 208 142 198" stroke="${O}" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${eyeBig(100, 132, 12, 14)}${eyeBig(160, 132, 12, 14)}
      ${blush(80, 162, 13, 8, '#f29a9a')}${blush(180, 162, 13, 8, '#f29a9a')}
      <path d="M72 222 Q130 248 188 222 L194 252 Q130 280 66 252 Z" fill="#2f7d5b"/>
      <g clip-path="url(#deerScarfClip)"><path d="M88 220 L82 270 M114 226 L110 280 M146 226 L150 280 M172 220 L178 270" stroke="#fdf3df" stroke-width="7"/></g>
      <path d="M72 222 Q130 248 188 222 L194 252 Q130 280 66 252 Z" fill="none" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>`);
  }
  // Người tuyết đội mũ len đỏ, vẫy tay, ló lên từ góc dưới bên phải
  return svg('0 0 240 280', '100%', '100%', `
    <defs>
      <clipPath id="snowBodyClip"><circle cx="120" cy="268" r="94"/></clipPath>
      <clipPath id="snowScarfClip"><path d="M62 172 Q120 198 178 172 L182 194 Q120 222 58 194 Z"/></clipPath>
    </defs>
    ${tube('M194 214 Q220 178 232 146 M222 172 L240 166 M229 156 Q226 140 238 132', '#7a4e2c', 7)}
    ${tube('M46 216 Q26 202 12 188 M26 202 L8 206', '#7a4e2c', 7)}
    <circle cx="120" cy="268" r="94" fill="#fdfdfd" stroke="${O}" stroke-width="5"/>
    <g clip-path="url(#snowBodyClip)"><path d="M46 236 Q56 304 112 336" stroke="#dbe6ef" stroke-width="20" fill="none"/></g>
    <circle cx="120" cy="226" r="7" fill="${O}"/><circle cx="120" cy="254" r="7" fill="${O}"/>
    <path d="M142 194 L150 240 L174 234 L162 190 Z" fill="#d6423a" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M62 172 Q120 198 178 172 L182 194 Q120 222 58 194 Z" fill="#d6423a"/>
    <g clip-path="url(#snowScarfClip)"><path d="M86 170 L84 210 M154 170 L156 210" stroke="#2f7d5b" stroke-width="7"/></g>
    <path d="M62 172 Q120 198 178 172 L182 194 Q120 222 58 194 Z" fill="none" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="120" cy="118" r="62" fill="#fdfdfd" stroke="${O}" stroke-width="5"/>
    <path d="M76 152 Q100 178 144 174" stroke="#dbe6ef" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M62 102 Q64 42 120 38 Q176 42 178 102 Z" fill="#d6423a" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M92 54 Q96 78 94 100 M120 44 V100 M148 54 Q144 78 146 100" stroke="#b8323a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <rect x="56" y="90" width="128" height="26" rx="13" fill="#fdf3df" stroke="${O}" stroke-width="5"/>
    <path d="M76 97 v12 M96 97 v12 M116 97 v12 M136 97 v12 M156 97 v12" stroke="#e2d2b2" stroke-width="4" stroke-linecap="round"/>
    <circle cx="120" cy="32" r="17" fill="#fdf3df" stroke="${O}" stroke-width="5"/>
    ${eyeBig(98, 136, 9, 11)}${eyeBig(142, 136, 9, 11)}
    ${blush(78, 156, 12, 7, '#f29a9a')}${blush(162, 156, 12, 7, '#f29a9a')}
    <path d="M120 148 L80 158 L120 160 Z" fill="#ff8a3d" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M104 152 l2 5 M94 155 l2 4" stroke="#c9601f" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="102" cy="170" r="3.6" fill="${O}"/><circle cx="112" cy="175" r="3.6" fill="${O}"/><circle cx="124" cy="175" r="3.6" fill="${O}"/><circle cx="134" cy="170" r="3.6" fill="${O}"/>`);
}

// Sticker nhỏ bay lơ lửng quanh trang (viền trắng do CSS filter #sticker tạo)
function stickerSVG(kind) {
  if (kind === 'holly') {
    return svg('0 0 120 100', '100%', '100%', `${holly(58, 60, -158, 0.62)}${holly(62, 60, -22, 0.62)}
      <circle cx="55" cy="54" r="9" fill="#d6423a" stroke="#7a1f1a" stroke-width="3"/>
      <circle cx="69" cy="58" r="8.5" fill="#d6423a" stroke="#7a1f1a" stroke-width="3"/>
      <circle cx="60" cy="68" r="8" fill="#d6423a" stroke="#7a1f1a" stroke-width="3"/>
      <circle cx="52" cy="50" r="3" fill="#fff" opacity=".7"/>`);
  }
  if (kind === 'holly-bunch') {
    // Chùm quả mọng đỏ + 4 lá ô-rô xoè 2 bên — gắn trên đỉnh bảng đồ trang trí (Game 2)
    const berry = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d6423a" stroke="#7a1f1a" stroke-width="3"/>
      <circle cx="${x - r * 0.35}" cy="${y - r * 0.38}" r="${(r * 0.28).toFixed(1)}" fill="#fff" opacity=".65"/>`;
    return svg('0 0 240 130', '100%', '100%', `
      ${holly(118, 62, 192, 1.1)}${holly(118, 66, 152, 1.0)}${holly(122, 62, -12, 1.1)}${holly(122, 66, 28, 1.0)}
      ${berry(100, 70, 11)}${berry(140, 72, 11)}${berry(108, 50, 13)}${berry(132, 50, 13)}${berry(120, 68, 14)}${berry(120, 90, 11)}`);
  }
  if (kind === 'star') {
    return svg('0 0 100 100', '100%', '100%', `<path d="${starPath(50, 54, 44, 20)}" fill="#ffd25e" stroke="${O}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M38 38 L44 50" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"/>`);
  }
  if (kind === 'heart') {
    return svg('0 0 100 92', '100%', '100%', `<path d="M50 84 C20 64 6 46 10 28 C14 12 36 6 50 24 C64 6 86 12 90 28 C94 46 80 64 50 84 Z" fill="#d6423a" stroke="${O}" stroke-width="4.5" stroke-linejoin="round"/>
      <ellipse cx="30" cy="30" rx="6" ry="10" transform="rotate(-35 30 30)" fill="#fff" opacity=".6"/>`);
  }
  if (kind === 'gift') return svg('0 0 100 100', '100%', '100%', giftInner('#2f7d5b', '#f2c46d', 1, 1.4));
  if (kind === 'snowflake') return snowflakeSVG(O, '#eaf4fb');
  if (kind === 'cookie') return gingerSVG();
  const orn = { candy: 'candy', bell: 'bell', mitten: 'mitten' }[kind] || 'red-ball';
  return ornamentSVG(orn);
}

// Bông tuyết 6 cánh: nét viền + nét trong
function snowflakeSVG(outline, fill, wo = 13, wi = 7) {
  const r = (deg, len) => [50 + len * Math.sin((deg * Math.PI) / 180), 50 - len * Math.cos((deg * Math.PI) / 180)];
  const d = [0, 60, 120].map((deg) => {
    const [x1, y1] = r(deg, 40), [x2, y2] = r(deg + 180, 40);
    const [a1, b1] = r(deg, 26), [a2, b2] = r(deg - 26, 37), [a3, b3] = r(deg + 26, 37);
    const [c1, e1] = r(deg + 180, 26), [c2, e2] = r(deg + 154, 37), [c3, e3] = r(deg + 206, 37);
    return `M${x1} ${y1} L${x2} ${y2} M${a2} ${b2} L${a1} ${b1} L${a3} ${b3} M${c2} ${e2} L${c1} ${e1} L${c3} ${e3}`;
  }).join(' ').replace(/(\d+\.\d)\d+/g, '$1');
  return svg('0 0 100 100', '100%', '100%', `<path d="${d}" stroke="${outline}" stroke-width="${wo}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${d}" stroke="${fill}" stroke-width="${wi}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
}

// =========================================================
// TRANG TRÍ NOEL: dây đèn, cành thông 2 góc, đồi tuyết, chồng quà,
// xe tuần lộc của ông già Noel, bông tuyết rơi, mũ Noel trên tên bé
// =========================================================
const BULB_COLORS = ['#ff6b6b', '#ffd36b', '#6fdc9a', '#fff3c4'];
const qPoint = (p0, c, p1, t) => [
  (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p1[0],
  (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p1[1],
];

function decoSVG(kind) {
  if (kind === 'garland') {
    // Dây đèn võng 4 nhịp; mỗi bóng có quầng sáng thở chậm (CSS .bulb)
    const xs = [-20, 380, 800, 1220, 1620];
    let wire = `M${xs[0]} 10`, bulbs = '', n = 0;
    for (let s = 0; s < xs.length - 1; s++) {
      const p0 = [xs[s], 10], p1 = [xs[s + 1], 10], c = [(xs[s] + xs[s + 1]) / 2, 96];
      wire += ` Q${c[0]} ${c[1]} ${p1[0]} ${p1[1]}`;
      for (let k = 0; k < 7; k++) {
        const t = (k + 0.5) / 7;
        const [x, y] = qPoint(p0, c, p1, t);
        const dx = 2 * (1 - t) * (c[0] - p0[0]) + 2 * t * (p1[0] - c[0]);
        const dy = 2 * (1 - t) * (c[1] - p0[1]) + 2 * t * (p1[1] - c[1]);
        const ang = ((Math.atan2(dy, dx) * 180) / Math.PI) * 0.6;
        const col = n % 4;
        bulbs += `<g class="bulb" style="--d:${((n * 0.37) % 3.4).toFixed(2)}s" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)})">
          <circle class="halo" cy="16" r="18" fill="url(#bulbGlow${col})"/>
          <rect x="-4.5" y="-2" width="9" height="8" rx="2" fill="#2b4a3a" stroke="${O}" stroke-width="2"/>
          <ellipse class="glass" cy="16" rx="7.5" ry="10.5" fill="${BULB_COLORS[col]}" stroke="${O}" stroke-width="2.2"/>
          <ellipse cx="-2.6" cy="12" rx="2" ry="3.6" fill="#fff" opacity=".7"/></g>`;
        n++;
      }
    }
    const defs = BULB_COLORS.map((c, i) => `<radialGradient id="bulbGlow${i}"><stop offset="0" stop-color="${c}" stop-opacity=".95"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('');
    return svg('0 0 1600 120', '100%', '100%', `<defs>${defs}</defs>
      <path d="${wire}" stroke="#173f2e" stroke-width="3.5" fill="none" stroke-linecap="round"/>${bulbs}`, 'preserveAspectRatio="xMidYMin slice"');
  }

  if (kind === 'swag') {
    // Cành thông ôm góc trên-trái, nơ đỏ, quả châu treo (góc phải lật bằng CSS)
    const r = rng(77);
    const greens = ['#1f5a43', '#24684d', '#2f7d5b', '#163f30', '#2b7055'];
    let needles = '';
    const arm = (x0, y0, x1, y1, steps) => {
      for (let i = 0; i <= steps; i++) {
        const t = i / steps, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t, spread = 28 * (1 - t * 0.55);
        for (let k = 0; k < 5; k++) {
          const nx = (x + (r() - 0.5) * spread).toFixed(0), ny = (y + (r() - 0.5) * spread).toFixed(0);
          needles += `<ellipse cx="${nx}" cy="${ny}" rx="${(14 + r() * 9).toFixed(0)}" ry="5" transform="rotate(${Math.round(r() * 360)} ${nx} ${ny})" fill="${greens[Math.floor(r() * greens.length)]}"/>`;
        }
      }
    };
    arm(8, 16, 272, 22, 26);
    arm(14, 10, 20, 172, 16);
    const bauble = (x, y0, len, rad, col) => `<path d="M${x} ${y0} V${y0 + len}" stroke="#d9a441" stroke-width="2.5"/>
      <rect x="${x - 6}" y="${y0 + len - 4}" width="12" height="8" rx="2" fill="#d9a441" stroke="${O}" stroke-width="2"/>
      <circle cx="${x}" cy="${y0 + len + rad + 3}" r="${rad}" fill="${col}" stroke="${O}" stroke-width="3"/>
      <ellipse cx="${(x - rad * 0.35).toFixed(1)}" cy="${(y0 + len + rad * 0.75).toFixed(1)}" rx="${(rad * 0.22).toFixed(1)}" ry="${(rad * 0.38).toFixed(1)}" fill="#fff" opacity=".55"/>`;
    const bow = `<g transform="translate(48 42)">
      <path d="M0 0 C-30 -34 -66 -20 -50 6 C-42 18 -20 12 0 0Z" fill="#d6423a" stroke="#7a1f1a" stroke-width="3.5"/>
      <path d="M0 0 C30 -34 66 -20 50 6 C42 18 20 12 0 0Z" fill="#d6423a" stroke="#7a1f1a" stroke-width="3.5"/>
      <path d="M-4 4 L-22 52 L-10 46 L-4 60 L3 8Z M4 4 L22 52 L10 46 L4 60 L-3 8Z" fill="#c43a33" stroke="#7a1f1a" stroke-width="3" stroke-linejoin="round"/>
      <circle r="11" fill="#e0524a" stroke="#7a1f1a" stroke-width="3.5"/></g>`;
    return svg('0 0 300 200', '100%', '100%', `${bauble(150, 22, 34, 15, '#f2c46d')}${bauble(226, 22, 14, 12, '#d6423a')}${bauble(22, 120, 22, 12, '#f2c46d')}
      <g>${needles}</g>${bow}`);
  }

  if (kind === 'snowbank') {
    // Đồi tuyết chạy ngang đáy màn hình (cao ở 2 bên, thấp ở giữa) + hàng thông xa phủ tuyết
    const tree = (x, h, o) => {
      const w = h * 0.56, b = 150;
      return `<g opacity="${o}"><path d="M${x} ${b - h} L${x + w * 0.42} ${b - h * 0.48} H${x - w * 0.42} Z M${x} ${b - h * 0.72} L${x + w * 0.62} ${b - h * 0.1} H${x - w * 0.62} Z" fill="#1d4a35"/>
        <path d="M${x} ${b - h} L${(x + w * 0.15).toFixed(1)} ${(b - h * 0.83).toFixed(1)} H${(x - w * 0.15).toFixed(1)} Z" fill="#fbfdff"/></g>`;
    };
    const trees = [[330, 72, 0.6], [420, 96, 0.66], [520, 64, 0.55], [612, 86, 0.6], [996, 82, 0.6], [1088, 62, 0.55], [1180, 98, 0.66], [1272, 72, 0.6]]
      .map(([x, h, o]) => tree(x, h, o)).join('');
    const r = rng(9);
    let glints = '';
    for (let i = 0; i < 40; i++) glints += `<circle cx="${(r() * 1600).toFixed(0)}" cy="${(112 + r() * 34).toFixed(0)}" r="${(1 + r() * 1.6).toFixed(1)}" fill="#ffffff" opacity=".9"/>`;
    const front = 'M0 150 L0 80 C90 60 210 68 300 94 C420 124 560 118 700 114 C860 110 1000 118 1140 112 C1250 106 1330 82 1420 74 C1500 68 1560 76 1600 84 L1600 150 Z';
    return svg('0 0 1600 150', '100%', '100%', `${trees}
      <path d="M0 150 L0 52 C120 24 260 40 360 70 C520 104 700 92 860 98 C1040 104 1180 84 1300 56 C1400 34 1520 34 1600 48 L1600 150 Z" fill="#dce8f2"/>
      <path d="${front}" fill="#fbfdff"/>
      <path d="${front.replace(/ L1600 150 Z$/, '').replace(/^M0 150 L/, 'M')}" stroke="#c9dceb" stroke-width="3" fill="none"/>
      ${glints}`, 'preserveAspectRatio="none"');
  }

  if (kind === 'gifts') {
    const g = (x, y, s, box, rib) => `<g transform="translate(${x} ${y}) scale(${s})">${giftInner(box, rib, 1, 1.4)}</g>`;
    return svg('0 0 180 150', '100%', '100%', `${g(74, 70, 0.84, '#2f7d5b', '#fdf3df')}${g(-4, 46, 1.08, '#d6423a', '#f2c46d')}${g(22, 20, 0.62, '#f2c46d', '#d6423a')}`);
  }

  if (kind === 'sleigh') {
    // Ông già Noel trên xe trượt tuyết, 2 tuần lộc kéo, bay từ phải sang trái
    const deer = (x, y, lead) => `<g transform="translate(${x} ${y})">
      <path d="M-16 8 L-34 20 M-6 11 L-16 30 M14 10 L26 26 M22 5 L42 12" stroke="${O}" stroke-width="5" stroke-linecap="round"/>
      <ellipse rx="30" ry="14" fill="#b07042" stroke="${O}" stroke-width="3.5"/>
      <circle cx="29" cy="-7" r="5" fill="#fdf3df" stroke="${O}" stroke-width="2.5"/>
      <path d="M-20 -6 Q-28 -18 -32 -24" stroke="${O}" stroke-width="15" stroke-linecap="round"/>
      <path d="M-20 -6 Q-28 -18 -32 -24" stroke="#b07042" stroke-width="9" stroke-linecap="round"/>
      <path d="M-34 -36 L-40 -50 M-38 -44 L-46 -46 M-28 -36 L-24 -50 M-26 -44 L-18 -47" stroke="#e3b47c" stroke-width="4" stroke-linecap="round"/>
      <circle cx="-36" cy="-27" r="11" fill="#b07042" stroke="${O}" stroke-width="3.5"/>
      <ellipse cx="-45" cy="-23" rx="7" ry="5.5" fill="#f1d2ad" stroke="${O}" stroke-width="2.5"/>
      <circle cx="-51" cy="-24" r="${lead ? 4.6 : 3.4}" fill="${lead ? '#ff5a5a' : O}" stroke="${O}" stroke-width="1.5"/>
      <circle cx="-35" cy="-30" r="2.3" fill="${O}"/>
      <path d="M-14 -4 Q0 2 12 -4" stroke="#d6423a" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
    return svg('0 0 380 150', '100%', '100%', `
      <path d="M200 92 Q150 100 128 80 M200 92 Q120 104 48 82" stroke="#f2c46d" stroke-width="2.5" fill="none"/>
      ${deer(70, 78, true)}${deer(150, 76, false)}
      <g transform="translate(222 92)">
        <path d="M74 -6 Q62 -48 94 -52 Q126 -48 114 -6 Z" fill="#a8673a" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>
        <rect x="80" y="-62" width="14" height="14" rx="2" fill="#d6423a" stroke="${O}" stroke-width="2.5"/>
        <rect x="98" y="-66" width="14" height="16" rx="2" fill="#2f7d5b" stroke="${O}" stroke-width="2.5"/>
        <path d="M12 -30 Q-2 -44 -2 -60" stroke="${O}" stroke-width="13" fill="none" stroke-linecap="round"/>
        <path d="M12 -30 Q-2 -44 -2 -60" stroke="#d6423a" stroke-width="8" fill="none" stroke-linecap="round"/>
        <circle cx="-2" cy="-62" r="6" fill="#fffdf8" stroke="${O}" stroke-width="2.5"/>
        <path d="M10 -6 Q8 -40 34 -42 Q60 -40 58 -6 Z" fill="#d6423a" stroke="${O}" stroke-width="3.5"/>
        <rect x="12" y="-20" width="44" height="7" fill="${O}"/><rect x="29" y="-21" width="10" height="9" rx="1.5" fill="#f2c46d"/>
        <circle cx="34" cy="-52" r="12" fill="#f8d6bb" stroke="${O}" stroke-width="3"/>
        <path d="M22 -52 Q34 -26 46 -52 Q40 -44 34 -44 Q28 -44 22 -52 Z" fill="#fffdf8" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="30" cy="-55" r="1.8" fill="${O}"/><circle cx="39" cy="-55" r="1.8" fill="${O}"/>
        <path d="M22 -60 Q30 -82 48 -76 Q58 -72 60 -62 Q52 -68 46 -64 Z" fill="#d6423a" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
        <rect x="20" y="-64" width="29" height="7" rx="3.5" fill="#fffdf8" stroke="${O}" stroke-width="2.5"/>
        <circle cx="60" cy="-61" r="5" fill="#fffdf8" stroke="${O}" stroke-width="2"/>
        <path d="M-6 -10 Q-12 -30 4 -30 L4 -14 L120 -14 Q128 -14 128 -4 L128 10 Q128 22 114 22 L10 22 Q-6 22 -6 6 Z" fill="#c8353a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M8 -6 H118" stroke="#f2c46d" stroke-width="4"/>
        <path d="M-20 34 H114 Q132 34 132 22 M10 22 V34 M100 22 V34 M-20 34 Q-30 32 -28 24 Q-26 18 -18 20" stroke="#f2c46d" stroke-width="5" fill="none" stroke-linecap="round"/>
      </g>
      ${sparkle(366, 70, 0.7, '#fff3c4')}${sparkle(352, 104, 0.5)}${sparkle(374, 116, 0.4, '#fff3c4')}`);
  }

  if (kind === 'flake-soft') return snowflakeSVG('#a9c9e2', '#ffffff', 11, 6);

  // Mũ Noel nhỏ đội lên chữ cái đầu của tên bé
  return svg('0 0 140 110', '100%', '100%', `
    <path d="M14 84 Q30 22 86 16 Q126 14 132 54 Q114 40 98 46 Q92 62 96 82 Z" fill="#d6423a" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M40 58 Q56 32 84 28" stroke="#ec6a5f" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M6 84 Q56 66 104 80 Q110 92 102 100 Q56 86 12 102 Q2 94 6 84 Z" fill="#fffdf8" stroke="${O}" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="130" cy="60" r="13" fill="#fffdf8" stroke="${O}" stroke-width="4.5"/>`);
}

// Hoạ tiết vẽ tay (nét phẳng, không viền sticker)
function doodleSVG(kind) {
  if (kind === 'heart') {
    return svg('0 0 100 92', '100%', '100%', `<path d="M50 80 C22 62 10 46 14 30 C18 16 38 12 50 28 C62 12 82 16 86 30 C90 46 78 62 50 80 Z" fill="none" stroke="#ff9a9a" stroke-width="8" stroke-linejoin="round"/>`);
  }
  if (kind === 'flake') {
    return svg('0 0 100 100', '100%', '100%', `<g stroke="#fdf3df" stroke-width="7" stroke-linecap="round" fill="none">
      <path d="M50 10 V90 M15 30 L85 70 M15 70 L85 30 M40 16 L50 26 L60 16 M40 84 L50 74 L60 84"/></g>`);
  }
  const fill = kind === 'spark-cream' ? '#fff6d6' : '#ffd770';
  return svg('0 0 100 100', '100%', '100%', `<path d="M50 2 Q56 44 98 50 Q56 56 50 98 Q44 56 2 50 Q44 44 50 2 Z" fill="${fill}"/>`);
}

// =========================================================
// THẺ GAME Ở TRANG CHÍNH
// =========================================================
export function cardArt(name) {
  if (name.startsWith('mascot-')) return mascotSVG(name.slice(7));
  if (name.startsWith('st-')) return stickerSVG(name.slice(3));
  if (name.startsWith('doodle-')) return doodleSVG(name.slice(7));
  if (name.startsWith('deco-')) return decoSVG(name.slice(5));
  if (name.startsWith('orn-')) return ornamentSVG(name.slice(4));
  if (name === 'card-photobooth') {
    const back = `<g transform="rotate(-9 110 130)">
        <rect x="46" y="36" width="128" height="176" rx="14" fill="#9e2630" stroke="${O}" stroke-width="5"/>
        <rect x="56" y="46" width="108" height="156" rx="9" fill="none" stroke="#f2c46d" stroke-width="3"/>
        <path d="${starPath(110, 124, 30, 13)}" fill="#f2c46d" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
      </g>`;
    const front = `<g transform="rotate(7 200 130)">
        <rect x="132" y="28" width="140" height="190" rx="14" fill="#fdf3df" stroke="${O}" stroke-width="5"/>
        <rect x="142" y="38" width="120" height="170" rx="9" fill="#1d4532" stroke="#f2c46d" stroke-width="3"/>
        <circle cx="202" cy="118" r="52" fill="#ffcf7a" opacity=".22"/>
        <svg x="146" y="52" width="116" height="136" viewBox="0 0 460 540">${kidSVG('chef', 'girl', '100%', '100%', true).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>
        <rect x="158" y="184" width="88" height="14" rx="7" fill="#f2c46d" opacity=".85"/>
      </g>`;
    return svg('0 0 320 240', '100%', '100%', `${back}${front}
      ${sparkle(34, 40, 1.2)}${sparkle(292, 46, 0.9, '#fbe7b5')}${sparkle(296, 206, 0.7)}`);
  }
  if (name === 'card-tree') {
    return svg('0 0 320 240', '100%', '100%', `
      <path d="M160 34 L230 140 Q160 156 90 140 Z" fill="#26684f" stroke="#123a2c" stroke-width="4" stroke-linejoin="round"/>
      <path d="M160 74 L252 196 Q160 214 68 196 Z" fill="#22604a" stroke="#123a2c" stroke-width="4" stroke-linejoin="round"/>
      <path d="M160 34 L230 140 Q160 156 90 140 Z" fill="#26684f" stroke="#123a2c" stroke-width="4" stroke-linejoin="round"/>
      <path d="${starPath(160, 32, 22, 10)}" fill="#ffd25e" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="130" cy="120" r="9" fill="#d6423a" stroke="${O}" stroke-width="3"/>
      <circle cx="184" cy="104" r="8" fill="#f2c46d" stroke="${O}" stroke-width="3"/>
      <circle cx="110" cy="180" r="10" fill="#f2c46d" stroke="${O}" stroke-width="3"/>
      <circle cx="168" cy="168" r="10" fill="#d6423a" stroke="${O}" stroke-width="3"/>
      <circle cx="218" cy="184" r="9" fill="#fbe7b5" stroke="${O}" stroke-width="3"/>
      <svg x="34" y="168" width="64" height="64" viewBox="0 0 100 100">${giftInner('#d6423a', '#f2c46d', 1, 1.4)}</svg>
      <svg x="222" y="176" width="56" height="56" viewBox="0 0 100 100">${giftInner('#f2c46d', '#d6423a', 1, 1.4)}</svg>
      ${sparkle(258, 60, 1)}${sparkle(60, 80, 0.8, '#fbe7b5')}`);
  }
  // card-oven
  return svg('0 0 320 240', '100%', '100%', `
    <rect x="40" y="40" width="200" height="180" rx="20" fill="#4f7a52" stroke="${O}" stroke-width="5"/>
    <rect x="40" y="40" width="200" height="40" rx="20" fill="#3d6342" stroke="${O}" stroke-width="5"/>
    <circle cx="80" cy="60" r="9" fill="#3b2414"/><circle cx="110" cy="60" r="9" fill="#3b2414"/>
    <rect x="160" y="52" width="56" height="16" rx="5" fill="#10291f"/>
    <rect x="62" y="98" width="156" height="100" rx="14" fill="#ff9a4d" stroke="${O}" stroke-width="5"/>
    <rect x="70" y="106" width="140" height="84" rx="10" fill="#ffc27a" opacity=".55"/>
    <rect x="96" y="88" width="88" height="10" rx="5" fill="#d9a441" stroke="${O}" stroke-width="3"/>
    <svg x="186" y="96" width="120" height="144" viewBox="0 0 200 240">${gingerSVG().replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>
    ${sparkle(282, 70, 1.1)}${sparkle(28, 30, 0.8, '#fbe7b5')}`);
}

// =========================================================
// VIỀN NOEL CHO ẢNH 1600x1200
// =========================================================
function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}
const holly = (x, y, rot, s = 1) => `
  <g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    <path d="M0 0 Q10 -18 20 -10 Q30 -24 40 -12 Q52 -26 60 -10 Q72 -20 84 0 Q72 20 60 10 Q52 26 40 12 Q30 24 20 10 Q10 18 0 0Z" fill="#2f7d5b" stroke="#173f2e" stroke-width="3"/>
    <path d="M4 0 H78" stroke="#173f2e" stroke-width="2.5"/>
  </g>`;
const hollyCluster = (x, y, flip = 1) => `
  ${holly(x, y, flip > 0 ? -30 : 210, 1.25)}${holly(x, y, flip > 0 ? -95 : 275, 1.15)}${holly(x, y, flip > 0 ? 25 : 155, 1.05)}
  <circle cx="${x - 4}" cy="${y - 6}" r="13" fill="#d6423a" stroke="#7a1f1a" stroke-width="3"/>
  <circle cx="${x + 16}" cy="${y + 6}" r="12" fill="#d6423a" stroke="#7a1f1a" stroke-width="3"/>
  <circle cx="${x - 8}" cy="${y + 16}" r="11" fill="#d6423a" stroke="#7a1f1a" stroke-width="3"/>
  <circle cx="${x - 8}" cy="${y - 10}" r="4" fill="#fff" opacity=".6"/>`;
const flake = (x, y, s, o = 0.7) => `
  <g transform="translate(${x} ${y}) scale(${s})" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity="${o}">
    <path d="M0 -12 V12 M-10.4 -6 L10.4 6 M-10.4 6 L10.4 -6 M-3 -9 L0 -6 L3 -9 M-3 9 L0 6 L3 9"/>
  </g>`;

export function frameSVG() {
  const r = rng(20261225);
  const greens = ['#1f5a43', '#24684d', '#2f7d5b', '#163f30', '#2b7055'];
  let needles = '', lights = '', baubles = '';
  const swags = [[-30, 34, 400, 196, 800, 58], [800, 58, 1200, 196, 1630, 34]];
  const at = ([x1, y1, cx, cy, x2, y2], t) => [
    (1 - t) ** 2 * x1 + 2 * (1 - t) * t * cx + t * t * x2,
    (1 - t) ** 2 * y1 + 2 * (1 - t) * t * cy + t * t * y2,
  ];
  swags.forEach((sw, si) => {
    for (let i = 0; i <= 80; i++) {
      const [x, y] = at(sw, i / 80);
      for (let k = 0; k < 4; k++) {
        const ang = Math.round(r() * 360);
        needles += `<ellipse cx="${(x + (r() - 0.5) * 22).toFixed(0)}" cy="${(y + (r() - 0.5) * 18).toFixed(0)}" rx="${(18 + r() * 10).toFixed(0)}" ry="6" transform="rotate(${ang} ${x.toFixed(0)} ${y.toFixed(0)})" fill="${greens[Math.floor(r() * greens.length)]}"/>`;
      }
    }
    for (let i = 1; i < 10; i++) {
      const [x, y] = at(sw, i / 10);
      lights += `<circle cx="${x.toFixed(0)}" cy="${(y + 6).toFixed(0)}" r="16" fill="#ffcf7a" opacity=".28"/><circle cx="${x.toFixed(0)}" cy="${(y + 6).toFixed(0)}" r="6.5" fill="#fff1c4"/>`;
    }
    [0.22, 0.5, 0.78].forEach((t, bi) => {
      const [x, y] = at(sw, t);
      const len = 40 + ((bi + si) % 2) * 34;
      const rad = 22 + ((bi + si) % 3) * 3;
      const col = (bi + si) % 2 ? '#f2c46d' : '#d6423a';
      baubles += `<path d="M${x.toFixed(0)} ${y.toFixed(0)} V${(y + len).toFixed(0)}" stroke="#d9a441" stroke-width="3"/>
        <rect x="${(x - 8).toFixed(0)}" y="${(y + len - 4).toFixed(0)}" width="16" height="10" rx="2" fill="#d9a441"/>
        <circle cx="${x.toFixed(0)}" cy="${(y + len + rad + 2).toFixed(0)}" r="${rad}" fill="${col}" stroke="${O}" stroke-width="3"/>
        <ellipse cx="${(x - rad * 0.35).toFixed(0)}" cy="${(y + len + rad * 0.7).toFixed(0)}" rx="5" ry="8" transform="rotate(30 ${(x - rad * 0.35).toFixed(0)} ${(y + len + rad * 0.7).toFixed(0)})" fill="#fff" opacity=".5"/>`;
    });
  });
  const bow = `<g transform="translate(800 70)">
    <path d="M0 0 C-40 -46 -92 -30 -70 6 C-60 22 -30 16 0 0Z" fill="#d6423a" stroke="#7a1f1a" stroke-width="4"/>
    <path d="M0 0 C40 -46 92 -30 70 6 C60 22 30 16 0 0Z" fill="#d6423a" stroke="#7a1f1a" stroke-width="4"/>
    <path d="M-6 6 L-34 74 L-16 66 L-6 86 L4 10Z" fill="#c43a33" stroke="#7a1f1a" stroke-width="4" stroke-linejoin="round"/>
    <path d="M6 6 L34 74 L16 66 L6 86 L-4 10Z" fill="#c43a33" stroke="#7a1f1a" stroke-width="4" stroke-linejoin="round"/>
    <circle r="16" fill="#e0524a" stroke="#7a1f1a" stroke-width="4"/>
  </g>`;
  const flakes = [[70, 330, 1.4], [44, 520, 1], [92, 700, 1.6], [56, 880, 1.1], [1530, 340, 1.2], [1556, 540, 1.6], [1510, 720, 1], [1548, 900, 1.3], [210, 1150, 0.9], [1390, 1150, 0.9]]
    .map(([x, y, s]) => flake(x, y, s)).join('');
  const mask = 'M0 0H1600V1200H0Z M44 14 H1556 A30 30 0 0 1 1586 44 V1156 A30 30 0 0 1 1556 1186 H44 A30 30 0 0 1 14 1156 V44 A30 30 0 0 1 44 14Z';
  return svg('0 0 1600 1200', 1600, 1200, `
    <path d="${mask}" fill="#7a1d26" fill-rule="evenodd"/>
    <rect x="14" y="14" width="1572" height="1172" rx="30" fill="none" stroke="#f2c46d" stroke-width="8"/>
    <rect x="32" y="32" width="1536" height="1136" rx="20" fill="none" stroke="#fbe7b5" stroke-width="2" opacity=".75"/>
    ${flakes}
    <g>${needles}</g>${lights}${baubles}${bow}
    ${hollyCluster(96, 1100, 1)}${hollyCluster(1504, 1100, -1)}`);
}

// =========================================================
// Tiện ích: SVG → Image (để vẽ lên canvas)
// =========================================================
export function svgToImage(str) {
  return loadImage('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(str));
}
export function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}
