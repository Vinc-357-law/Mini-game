# Mini game Thôi nôi · Giáng sinh

Web mini game cho tiệc thôi nôi mùa Noel, tông đỏ và xanh lá, gồm 3 trò:

1. **Con của tương lai**: khách quét mã QR (Google Form) đoán bé sẽ làm nghề gì; chủ tiệc bấm một nút, **vòng sáng gacha** chạy qua 16 ô nghề rồi dừng ở nghề tương lai của bé.
2. **Cùng trang trí cây thông**: bé treo đồ trang trí lên cây và nhận một hộp quà mang tên mình.
3. **Lò nướng bánh gừng may mắn**: bốc thăm trúng thưởng cho khách mời.

Web viết bằng HTML/CSS/JS thuần, không cần webcam, không cần server và **chạy được khi không có mạng**. Font chữ đã nằm sẵn trong thư mục dự án.

---

## 1. Cách chạy

**Nhấp đúp `index.html`** là xong. Nên mở bằng **Chrome** hoặc **Edge**.

> Dữ liệu (danh sách, thẻ ước mơ, kết quả) lưu **trong trình duyệt đang dùng**. Hãy luôn mở bằng **cùng một trình duyệt trên cùng một máy**. Đổi sang trình duyệt hoặc máy khác thì dùng Xuất / Nhập file sao lưu.

**Mở bằng link trên mạng (mọi máy, kể cả điện thoại):** https://vinc-357-law.github.io/Mini-game/
(GitHub Pages, tự cập nhật vài phút sau mỗi lần push lên nhánh `main`.)

> ⚠ **Không gửi riêng file `index.html`** qua Messenger, Zalo hay email: người nhận chỉ có một file, thiếu thư mục `css/`, `js/`, `assets/` nên web hiện chữ trần, không có màu và hình. Muốn gửi thì gửi **link ở trên**, hoặc nén **cả thư mục** thành file zip.
>
> Mở bằng file và mở bằng link là **2 nơi lưu dữ liệu khác nhau**: nhập ở cách này không thấy ở cách kia. Hãy chọn **một cách** dùng ở tiệc, hoặc chuyển dữ liệu bằng Xuất / Nhập file sao lưu.

## 2. Chuẩn bị trước tiệc (Cài đặt ⚙)

Bấm biểu tượng ⚙ ở góc trên bên phải. Các ô đều nhập theo kiểu **mỗi dòng một mục**, dán từ Excel hoặc Zalo vào là được:

| Ô | Cách ghi mỗi dòng | Ví dụ |
|---|---|---|
| Tên em bé | (một dòng) | `Linh` |
| Danh sách nghề | `Tên nghề \| biểu tượng` | `Lập trình viên \| 💻` |
| Các bé dự tiệc (Game 2) | `Tên bé` | `Bin` |
| Danh sách khách | `Tên khách \| Bàn số` | `Chú Hùng \| Bàn 3` |
| Giải thưởng | `Tên giải \| Phần quà \| Số lượng` | `Giải Ba \| 1 phần quà \| 2` |

- Giải thưởng nên xếp **từ giải thấp đến giải cao**, vì game bốc lần lượt theo đúng thứ tự này.
- Từ **31 khách** trở lên, bánh trong lò hiện **số bàn** thay vì tên để màn hình đỡ rối. Lúc công bố vẫn hiện đầy đủ tên.
- Trang phục có sẵn cho 16 nghề: Bác sĩ, Phi hành gia, Đầu bếp, Lính cứu hỏa, Họa sĩ, Ca sĩ, Cảnh sát, Giáo viên, Lập trình viên, Phi công, Nhà khoa học, Kỹ sư xây dựng, Doanh nhân, Cầu thủ bóng đá, Luật sư, Kiến trúc sư. Nghề khác dùng áo len Noel và vương miện.
- Cạnh ô tên bé có nút chọn **Bé gái / Bé trai**: dùng cho hình bé trong Game 1.
- **Mã QR cho Game 1**: bạn tự tạo Google Form và mã QR, rồi tải ảnh QR lên Cài đặt, xem **mục 7**.
- Mọi thay đổi **tự lưu** trong trình duyệt. Tải lại trang không mất dữ liệu.
- **Xuất file sao lưu**: soạn sẵn ở nhà, xuất file `.json`, mang sang máy ở tiệc rồi bấm **Nhập file sao lưu**.

Trước tiệc nhớ bấm các nút **Làm lại** trong Cài đặt để xoá dữ liệu chạy thử: thẻ ước mơ, cây thông, kết quả bốc thăm.

## 3. Điều khiển cho MC

Chỉ cần dùng chuột. Có thêm vài phím tắt:

| Phím | Tác dụng |
|---|---|
| `Space` | Hành động chính của màn hình đang mở: Gacha nghề cho bé / Thắp sáng cây / Nướng bánh / Tiếp tục |
| `Esc` | Đóng hộp thoại đang mở. Nếu không có hộp thoại nào thì về màn hình chính |
| `F` | Bật/tắt toàn màn hình |
| `M` | Bật/tắt nhạc nền |
| `1` `2` `3` | Ở màn hình chính: mở thẳng game tương ứng |

### Game 1: Con của tương lai (Bé Linh chọn nghề gì?)
Bên trái là **mã QR** (ảnh bạn tự tạo, tải lên trong Cài đặt) dẫn tới Google Form của bạn; bên phải là **16 ô nghề**, mỗi ô là bé mặc đồ nghề đó.
1. Trước giờ chơi, mời khách **quét mã QR** để đoán nghề trên Google Form.
2. Đến giờ, chủ tiệc bấm **🎁 Bé Linh chọn nghề gì?** (hoặc `Space`). **Vòng sáng vàng** chạy qua các ô, nhanh rồi chậm dần khoảng 6–7 giây, dừng ở một nghề **ngẫu nhiên**. Ô đó phát sáng.
3. Màn hình công bố **"Mai này bé Linh sẽ là Lập trình viên 💻"**. Xem ai đoán đúng trong tab **Câu trả lời** của Google Form.
4. Bấm **💾 Lưu thẻ kỷ niệm** để cất thẻ vào album. Bấm **↻ Quay lại** nếu muốn gacha lần nữa.

Nút **Album thẻ** (dưới nút gacha) dùng để xem lại, tải từng thẻ, **tải cả bộ (.zip)** hoặc **Trình chiếu**.
Tên trên nút lấy theo tên bé trong Cài đặt. Chưa có ảnh QR thì ô QR hiện hướng dẫn, gacha vẫn chơi được bình thường.

### Game 2: Cùng trang trí cây thông
Cây thông ở bên trái, bảng **Đồ trang trí** ở bên phải. Bé kéo một món từ bảng lên cây. Thả ra ngoài cây thì món đồ tự quay về bảng. Treo xong, MC chọn tên bé (tên bé đã nhận quà bị gạch đi) → hộp quà ghi tên bé rơi xuống gốc cây, bé lên nhận quà thật.
Treo nhầm thì bấm **Hoàn tác** (dưới bảng). Trang trí xong bấm **Thắp sáng cây thông**: bảng biến mất, cây sáng đèn, hiện lời chúc "Merry Christmas · Chúc mừng thôi nôi bé …" và ông già Noel đi xe tuần lộc bay ngang kéo dải băng **20.12.2026**. Đây là lúc chụp ảnh tập thể. Bấm **Tắt đèn cây thông** để quay lại trang trí tiếp.

### Game 3: Lò nướng bánh gừng may mắn
Bấm **Nướng bánh** (hoặc `Space`): lò sáng dần, bánh nhảy và đổi chỗ, "ting!", rồi người trúng hiện ra giữa màn hình.
- **Tiếp tục**: ghi người trúng vào bảng và chuyển sang lượt tiếp theo.
- **Bốc lại (vắng mặt)**: người trúng không có mặt sẽ được ghi "vắng", web bốc lại cho chính giải đó.
- Lỡ bấm sang màn hình khác khi lò đang nướng thì lượt đó bị huỷ, chưa ai trúng. Vào lại bấm Nướng bánh từ đầu.
- Có thể sửa số lượng hoặc thêm giải giữa chừng. Web đếm số người đã trúng của từng giải để biết đang bốc giải nào.

## 4. Nhạc nền riêng (không bắt buộc)

Muốn dùng nhạc riêng thay cho hộp nhạc có sẵn: đặt file nhạc vào `assets/audio/` và đặt tên là **`bgm.mp3`**.

## 5. Gặp sự cố?

| Hiện tượng | Cách xử lý |
|---|---|
| Không nghe nhạc | Bấm vào trang một lần (trình duyệt chặn tự phát nhạc), rồi bấm nút ♪ hoặc phím `M` |
| Mở lên thấy mất danh sách đã nhập | Kiểm tra có đang mở bằng đúng trình duyệt lúc nhập không (Chrome và Edge lưu riêng) |
| Muốn chơi lại từ đầu | Cài đặt → Làm lại từ đầu |
| Đổi sang máy khác | Cài đặt → Xuất file sao lưu → sang máy mới bấm Nhập file. Thẻ ước mơ không nằm trong file sao lưu, hãy tải album .zip trước |

## 6. Dành cho người sửa code

Trang chạy file gộp `js/app.bundle.js`. Sửa các file trong `js/` xong thì chạy lệnh sau để gộp lại (cần Node.js):

```
node tools/build.mjs
```

```
index.html          Trang duy nhất (5 màn hình)
css/                main.css (chung, bảng màu) + home.css (trang chính kiểu sticker) + game1/2/3.css
js/
  app.js            Điều hướng, phím tắt, nhạc, toàn màn hình
  storage.js        Lưu cài đặt + tiến độ (localStorage), đọc danh sách
  db.js             Lưu thẻ kỷ niệm (IndexedDB)
  art.js            Toàn bộ hình minh hoạ SVG (bé mặc đồ nghề, cây thông, lò...)
  audio.js          Chuông, "ting", nhạc hộp (Web Audio)
  snow.js           Tuyết rơi
  settings.js       Màn hình Cài đặt
  home.js           Trang chính (tự co màn hình, con vật biết nói, vệt lấp lánh)
  game1.js          Game 1: mã QR, lưới nghề, vòng sáng gacha, công bố, album
  form.js           Ảnh mã QR tải lên (hoặc tự vẽ QR từ link Google Form)
  game2.js          Cây thông
  game3.js          Lò nướng bánh gừng
  zip.js, ui.js     Tiện ích
  app.bundle.js     (tự tạo) bản gộp mà index.html chạy
tools/build.mjs     Gộp các file JS thành js/app.bundle.js
assets/vendor/qrcode.js            Thư viện tạo mã QR (qrcode-generator, giấy phép MIT)
assets/             font (Be Vietnam Pro, Dancing Script, Baloo 2, Mali), favicon, (nhạc nền tuỳ biến)
plan.md             Kế hoạch & nhật ký tiến độ
```

## 7. Mã QR và Google Form cho Game 1 (bạn tự tạo)

1. **Tạo Google Form** (mở **forms.new**), ví dụ:
   - Câu 1, loại Trả lời ngắn: `Tên của bạn`
   - Câu 2, loại Trắc nghiệm: `Bạn đoán bé sẽ làm nghề gì?` → trong web vào **Cài đặt ⚙ → Mã QR · Game 1 → Chép danh sách nghề để dán vào Form**, rồi dán vào ô **Tùy chọn 1**: Google tự tách thành đủ các nghề, đúng tên như trong web.
2. **Tạo mã QR** cho link Form theo cách bạn thích (Google Form: **Gửi → 🔗 → Rút ngắn URL**, rồi dùng trang tạo QR bất kỳ), lưu thành ảnh PNG/JPG.
3. Trong web: **Cài đặt ⚙ → Mã QR · Game 1 → Chọn ảnh mã QR…** → chọn ảnh vừa lưu. Ô link (không bắt buộc) hiện thành chữ dưới mã QR cho khách gõ tay.

Lưu ý:
- Ảnh QR lưu trong trình duyệt, có trong file sao lưu (Xuất / Nhập). Ảnh quá to sẽ tự thu nhỏ còn 800px, vẫn giữ nét.
- Chưa tải ảnh mà có dán link thì web tự vẽ mã QR từ link đó.
- Xem ai đoán đúng trong tab **Câu trả lời** của Google Form. Chạy thử xong: ⋮ → **Xoá tất cả câu trả lời**.
- Ở tiệc điện thoại khách cần **4G/Wi-Fi** để mở Form. Laptop không cần mạng.