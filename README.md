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
- **Google Form cho khách đoán nghề** (Game 1): tạo một lần, khoảng 5 phút, xem **mục 7**.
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
Bên trái là **mã QR** dẫn tới Google Form, bên phải là **16 ô nghề**: mỗi ô là bé mặc đồ nghề đó.
1. Trước giờ chơi, mời khách **quét mã QR** để đoán nghề. Nếu đã dán link Google Sheet câu trả lời (mục 7), mỗi ô hiện **số người đoán** (cập nhật mỗi 8 giây), nghề được đoán nhiều nhất có 👑.
2. Đến giờ, chủ tiệc bấm **🎁 Bé Linh chọn nghề gì?** (hoặc `Space`). **Vòng sáng vàng** chạy qua các ô, nhanh rồi chậm dần khoảng 6–7 giây, dừng ở một nghề **ngẫu nhiên**. Ô đó phát sáng.
3. Màn hình công bố **"Mai này bé Linh sẽ là Lập trình viên 💻"**, số người đoán đúng và tên từng người.
4. Bấm **💾 Lưu thẻ kỷ niệm** để cất thẻ vào album. Bấm **↻ Quay lại** nếu muốn gacha lần nữa.

Nút **Album thẻ** (dưới nút gacha) dùng để xem lại, tải từng thẻ, **tải cả bộ (.zip)** hoặc **Trình chiếu**.
Tên trên nút lấy theo tên bé trong Cài đặt. Chưa dán link Form thì ô QR hiện hướng dẫn, gacha vẫn chơi được bình thường.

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
| Game 1 báo "Chưa đọc được Sheet" | Sheet câu trả lời chưa chia sẻ **"Bất kỳ ai có đường liên kết – Người xem"**, hoặc laptop mất mạng (mục 7, bước 6) |
| Số phiếu ít hơn số người đã gửi Form | Câu trả lời ghi khác tên nghề trong Cài đặt. Bấm "Chép danh sách nghề cho Form" rồi dán lại vào Form để hai bên giống hệt nhau |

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
  form.js           Mã QR từ link Google Form + đọc số phiếu từ Google Sheet (JSONP)
  game2.js          Cây thông
  game3.js          Lò nướng bánh gừng
  zip.js, ui.js     Tiện ích
  app.bundle.js     (tự tạo) bản gộp mà index.html chạy
tools/build.mjs     Gộp các file JS thành js/app.bundle.js
assets/vendor/qrcode.js            Thư viện tạo mã QR (qrcode-generator, giấy phép MIT)
assets/             font (Be Vietnam Pro, Dancing Script, Baloo 2, Mali), favicon, (nhạc nền tuỳ biến)
plan.md             Kế hoạch & nhật ký tiến độ
```

## 7. Google Form cho khách đoán nghề (làm 1 lần, khoảng 5 phút)

Game 1 dùng **Google Form** để khách đoán bé sẽ làm nghề gì. Bạn cần một tài khoản Google. Tên nút trong Google có thể hơi khác tuỳ ngôn ngữ, tên tiếng Anh ghi trong ngoặc.

**Cách nhanh (khuyên dùng, khoảng 2 phút): để Google tự tạo Form**
1. Trong web vào **Cài đặt ⚙ → Google Form → ⚡ Chép mã tạo Form tự động** (mã đã có sẵn tên bé và danh sách nghề hiện tại).
2. Mở **script.new** trên trình duyệt (đăng nhập Google), xoá hết chữ có sẵn, **dán** mã vào, bấm 💾 Lưu.
3. Bấm **▶ Chạy (Run)**. Google hỏi cấp quyền: **Xem lại quyền (Review permissions)** → chọn tài khoản → màn "Google chưa xác minh ứng dụng này" (vì là mã tự viết) → **Nâng cao (Advanced)** → **Đi tới … (không an toàn)** → **Cho phép (Allow)**.
4. Chạy xong, phía dưới mục **Nhật ký thực thi (Execution log)** hiện 2 link: dán **link Form** vào ô số 1, **link Sheet** vào ô số 2 trong Cài đặt → bấm **Kiểm tra đọc phiếu**. Xong.

Google đã tự tạo Form (2 câu hỏi, đủ các nghề), tạo Google Sheet nhận câu trả lời và bật chia sẻ "Bất kỳ ai có đường liên kết – Người xem". Form và Sheet nằm trong Google Drive của bạn, sửa thêm được như bình thường.

**Cách tự tạo bằng tay** (nếu không muốn chạy mã)

**Tạo Form**
1. Mở **forms.new** trên trình duyệt (tạo Google Form mới).
2. Tiêu đề Form: `Đoán xem bé Linh sẽ làm nghề gì? 🎄` (đổi tên bé cho đúng).
3. Câu hỏi 1 — loại **Trả lời ngắn (Short answer)**: `Tên của bạn`, bật **Bắt buộc (Required)**.
4. Câu hỏi 2 — loại **Trắc nghiệm (Multiple choice)**: `Bạn đoán bé sẽ làm nghề gì?`, bật **Bắt buộc**.
   - Trong web vào **Cài đặt ⚙ → Google Form → Chép danh sách nghề cho Form**.
   - Bấm vào ô **Tùy chọn 1 (Option 1)** của câu hỏi 2, dán (Ctrl+V): Google tự tách thành 16 lựa chọn, đúng tên như trong web.
5. Bấm **Gửi (Send)** → biểu tượng 🔗 → tick **Rút ngắn URL (Shorten URL)** → **Sao chép (Copy)**. Dán link (dạng `https://forms.gle/…`) vào ô số 1 trong Cài đặt. Màn hình Game 1 hiện mã QR ngay.

**Cho máy chiếu hiện số phiếu (không bắt buộc)**

6. Trong Form, mở tab **Câu trả lời (Responses)** → **Liên kết với Trang tính (Link to Sheets)** → **Tạo bảng tính mới** → **Tạo**.
7. Trong Google Sheet vừa mở: bấm **Chia sẻ (Share)** → mục "Quyền truy cập chung" chọn **Bất kỳ ai có đường liên kết (Anyone with the link)**, vai trò **Người xem (Viewer)** → **Sao chép đường liên kết** → dán vào ô số 2 trong Cài đặt → bấm **Kiểm tra đọc phiếu**. Thấy "Đọc được ✓" là xong.

Lưu ý:
- Tên nghề trong Form phải **giống tên nghề trong Cài đặt** (viết hoa/thường hay có biểu tượng thì không sao). Sửa danh sách nghề trong web thì chép lại và dán lại vào Form.
- Xem thống kê đầy đủ ngay trong Form, tab **Câu trả lời** (có biểu đồ tròn).
- Chạy thử xong muốn xoá phiếu thử: tab **Câu trả lời** → ⋮ → **Xoá tất cả câu trả lời**, và xoá các dòng trong Sheet.
- Ở tiệc cần **Internet**: điện thoại khách để mở Form, laptop để cập nhật số phiếu (mỗi 8 giây). Mất mạng thì gacha vẫn chơi được, chỉ không có số phiếu.
