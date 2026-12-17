# Mini game Thôi nôi · Giáng sinh

Web mini game cho tiệc thôi nôi mùa Noel, tông đỏ và xanh lá, gồm 3 trò:

1. **Con của tương lai**: khách quét mã QR (Google Form) đoán bé sẽ bốc món gì trong **bộ bốc nghề 12 món**; chủ tiệc bấm một nút, **vòng sáng** chạy qua các ô rồi dừng đúng món bé đã bốc. Màn kết quả chấm **bao nhiêu khách đoán trúng** và **ai trúng nhanh nhất**, rồi phát **video bé bốc quà**.
2. **Cùng trang trí cây thông**: cây đã trang trí sẵn, chừa các vòng số cho từng bé chọn chỗ treo đồ; treo xong bé nhận một hộp quà mang tên mình.
3. **Lò nướng bánh gừng may mắn**: bốc thăm trúng thưởng cho khách mời.

Web viết bằng HTML/CSS/JS thuần, không cần webcam, không cần server và **chạy được khi không có mạng** (riêng phần chấm điểm Game 1 cần mạng để đọc Google Sheet). Font chữ đã nằm sẵn trong thư mục dự án.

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
| Bộ bốc nghề (Game 1) | `Món đồ \| Nghề \| biểu tượng` | `Micro \| Ca sĩ / MC \| 🎤` |
| Các bé dự tiệc (Game 2) | `Tên bé` (số bé = số vòng trống trên cây) | `Bin` |
| Danh sách khách | `Tên khách \| Bàn số` | `Chú Hùng \| Bàn 3` |
| Giải thưởng | `Tên giải \| Phần quà \| Số lượng` | `Giải Ba \| 1 phần quà \| 2` |

- Giải thưởng nên xếp **từ giải thấp đến giải cao**, vì game bốc lần lượt theo đúng thứ tự này.
- Từ **31 khách** trở lên, bánh trong lò hiện **số bàn** thay vì tên để màn hình đỡ rối. Lúc công bố vẫn hiện đầy đủ tên.
- Bộ bốc nghề mẫu có 12 món: Micro (Ca sĩ / MC), Laptop (Công nghệ / IT), Ống nghe (Bác sĩ), Máy tính (Kế toán / Tài chính), Hộp màu (Họa sĩ / Nghệ thuật), Kéo (Thời trang / Thiết kế), Máy ảnh (Nhiếp ảnh gia), Kính soi / gương (Làm đẹp), La bàn (Du lịch / Khám phá), Vợt đồ chơi (Thể thao / Vận động viên), Túi vàng (Kinh doanh / Tài chính), Đồ chơi mô phỏng (Theo sở thích riêng của bé). Mỗi món đều có hình bé mặc đồ nghề tương ứng; nghề lạ dùng áo len Noel và vương miện.
- Cạnh ô tên bé có nút chọn **Bé gái / Bé trai**: dùng cho hình bé trong Game 1.
- **Game 1** cần chuẩn bị: mã QR Google Form, link Google Sheet câu trả lời, **món bé đã bốc** (bí mật) và video bé bốc quà, xem **mục 7**.
- Mọi thay đổi **tự lưu** trong trình duyệt. Tải lại trang không mất dữ liệu.
- **Xuất file sao lưu**: soạn sẵn ở nhà, xuất file `.json`, mang sang máy ở tiệc rồi bấm **Nhập file sao lưu**.

Trước tiệc nhớ bấm các nút **Làm lại** trong Cài đặt để xoá dữ liệu chạy thử: thẻ ước mơ, cây thông, kết quả bốc thăm.

## 3. Điều khiển cho MC

Chỉ cần dùng chuột. Có thêm vài phím tắt:

| Phím | Tác dụng |
|---|---|
| `Space` | Hành động chính của màn hình đang mở: Công bố món bé bốc / Xem video, tạm dừng video / Thắp sáng cây / Nướng bánh / Tiếp tục |
| `Esc` | Đóng hộp thoại đang mở. Nếu không có hộp thoại nào thì về màn hình chính |
| `F` | Bật/tắt toàn màn hình |
| `M` | Bật/tắt nhạc nền |
| `1` `2` `3` | Ở màn hình chính: mở thẳng game tương ứng |

### Game 1: Con của tương lai (Bé Linh chọn nghề gì?)
Bên trái là **mã QR** (ảnh bạn tự tạo, tải lên trong Cài đặt) dẫn tới Google Form của bạn; bên phải là **12 ô** của bộ bốc nghề, mỗi ô ghi món đồ, nghề và hình bé mặc đồ nghề đó.
1. Trước giờ công bố, mời khách **quét mã QR** đoán bé sẽ bốc món gì.
2. Đến giờ, **khoá Form** (Câu trả lời → tắt "Chấp nhận câu trả lời") rồi bấm **🎁 Bé Linh chọn nghề gì?** (hoặc `Space`). **Vòng sáng vàng** chạy qua các ô, chậm dần khoảng 6–7 giây rồi **dừng đúng món bé đã bốc** (chọn sẵn trong Cài đặt). Trong lúc đó web đọc Google Sheet câu trả lời.
3. Màn kết quả: **"Bé Linh đã bốc 🩺 Ống nghe · Mai này: Bác sĩ"**, số khách đoán trúng (ví dụ **5 / 9**), bảng số người đoán từng món, danh sách người trúng theo giờ gửi và khung **🏆 Đoán trúng nhanh nhất** (người gửi Form sớm nhất trong số đoán trúng, nhận 1 phần quà).
4. Bấm **▶ Xem video bé bốc quà** (hoặc `Space`): video phát toàn màn hình, xem hết tự quay về màn kết quả. `Space` tạm dừng / phát tiếp, `Esc` đóng video.
5. Bấm **💾 Lưu thẻ kỷ niệm** để cất thẻ vào album.

- Mỗi khách chỉ tính **lượt gửi đầu tiên** (theo tên). Gửi lại nhiều lần không được tính thêm.
- Bấm **↻ Đọc lại** ở góc bảng nếu muốn đọc Sheet lần nữa. Mất mạng thì màn kết quả vẫn hiện món bé bốc, kèm thông báo chưa đọc được Sheet.
- Chưa chọn món bé đã bốc thì nút công bố không chạy và có dòng nhắc màu vàng dưới nút.
- Nút **Album thẻ** dùng để xem lại, tải từng thẻ, **tải cả bộ (.zip)** hoặc **Trình chiếu**.
### Game 2: Cùng trang trí cây thông
Cây đã **trang trí sẵn 15 món** và chừa **các vòng sáng đánh số 1, 2, 3…** để các bé treo đồ. Số vòng bằng **số bé trong Cài đặt** (nhập 9 tên → 9 vòng). Bảng **Đồ trang trí** ở bên phải.
1. Bé lên máy chiếu chọn món trên bảng và chỉ vòng số mình thích.
2. MC **bấm vào món đó** trên bảng: món sáng viền, dòng chữ dưới tiêu đề báo "Đang cầm …".
3. MC **bấm vào vòng số** bé chỉ, hoặc bấm **phím số** `1`–`9` (`0` là vòng 10). Món đồ **bay lên đúng vòng đó**.
4. Chọn tên bé → hộp quà ghi tên bé rơi xuống gốc cây, bé lên nhận quà thật.

- Bấm lại vào món đang cầm hoặc `Esc` để bỏ cầm. Kéo thả vẫn dùng được: thả gần vòng nào thì món tự hút vào vòng đó.
- Treo nhầm thì bấm **Hoàn tác**: món vừa treo được gỡ, vòng số trống lại.
- Kín hết các vòng thì nút **Thắp sáng cây thông** nhấp nháy. Bấm vào: bảng biến mất, cây **lướt ra chính giữa màn hình và phóng to**, rồi đèn sáng. Ông già Noel đi xe tuần lộc bay ngang **phía trên ngôi sao**, kéo dải băng **20.12.2026**. Lời chúc **"Merry Christmas · Chúc mừng thôi nôi bé …"** hiện thành một dòng **dưới gốc cây**. Đây là lúc chụp ảnh tập thể. Nút **Tắt đèn cây thông** nằm nhỏ ở góc phải dưới; bấm vào (hoặc phím Space) để quay lại.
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
| Game 1 báo "Chưa đọc được Google Sheet" | Kiểm tra mạng của laptop; Sheet đã chia sẻ "Bất kỳ ai có đường liên kết – Người xem"; dán đúng link bảng tính (không phải link Form). Bấm **Kiểm tra Sheet** trong Cài đặt |
| Game 1 đếm thiếu người | Câu trả lời phải khớp 12 lựa chọn: chép lại lựa chọn từ Cài đặt vào Form. Kiểm tra Sheet sẽ báo số câu không khớp |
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
  db.js             Lưu thẻ kỷ niệm + video bé bốc quà (IndexedDB)
  art.js            Toàn bộ hình minh hoạ SVG (bé mặc đồ nghề, cây thông, lò...)
  audio.js          Chuông, "ting", nhạc hộp (Web Audio)
  snow.js           Tuyết rơi
  settings.js       Màn hình Cài đặt
  home.js           Trang chính (tự co màn hình, con vật biết nói, vệt lấp lánh)
  game1.js          Game 1: mã QR, 12 ô bộ bốc nghề, vòng sáng, màn kết quả, video, album
  form.js           Mã QR + đọc Google Sheet câu trả lời (chấm người trúng, giờ gửi)
  game2.js          Cây thông
  game3.js          Lò nướng bánh gừng
  zip.js, ui.js     Tiện ích
  app.bundle.js     (tự tạo) bản gộp mà index.html chạy
tools/build.mjs     Gộp các file JS thành js/app.bundle.js
assets/vendor/qrcode.js            Thư viện tạo mã QR (qrcode-generator, giấy phép MIT)
assets/             font (Be Vietnam Pro, Dancing Script, Baloo 2, Mali), favicon, (nhạc nền tuỳ biến)
plan.md             Kế hoạch & nhật ký tiến độ
```

## 7. Chuẩn bị Game 1: Google Form, Sheet, món bé bốc, video

1. **Tạo Google Form** (mở **forms.new**):
   - Câu 1, loại Trả lời ngắn, bật **Bắt buộc**: `Tên của bạn`
   - Câu 2, loại Trắc nghiệm, bật **Bắt buộc**: `Bé sẽ bốc món gì?` → trong web vào **Cài đặt ⚙ → Game 1 → Chép 12 lựa chọn để dán vào Form**, rồi dán vào ô **Tùy chọn 1**: Google tự tách thành 12 lựa chọn, dạng `🎤 Micro – Ca sĩ / MC`, khớp đúng với web.
2. **Tạo mã QR** cho link Form (Google Form: **Gửi → 🔗 → Rút ngắn URL**, rồi dùng trang tạo QR bất kỳ), lưu thành ảnh. Trong web: **Cài đặt ⚙ → Game 1 → Chọn ảnh mã QR…**.
3. **Nối Form với Google Sheet**: trong Form → tab **Câu trả lời** → **Liên kết với Trang tính** → tạo bảng tính mới. Mở bảng tính → **Chia sẻ** → Quyền truy cập chung: **Bất kỳ ai có đường liên kết – Người xem**. Chép link bảng tính dán vào **Cài đặt ⚙ → Game 1 → Link Google Sheet câu trả lời**, bấm **Kiểm tra Sheet**: hiện "✓ Đọc được … câu trả lời" là xong.
4. **Chọn món bé đã bốc** (🔒 bí mật) sau khi quay video bé bốc quà. Khi công bố, vòng sáng dừng đúng món này.
5. **Chọn video** bé bốc quà (mp4/webm). Video lưu trong trình duyệt của máy này, không cần chọn lại, nhưng **không** nằm trong file sao lưu: đổi máy thì chọn lại video.

Lưu ý:
- Laptop cần **mạng** lúc công bố để đọc Sheet; điện thoại khách cần 4G/Wi-Fi để mở Form.
- Giờ "nhanh nhất" là **Dấu thời gian** Google ghi khi khách bấm Gửi.
- Sửa bộ bốc nghề trong Cài đặt thì nhớ chép lại 12 lựa chọn vào Form, để câu trả lời khớp với web.
- Chạy thử xong: trong Form → Câu trả lời → ⋮ → **Xoá tất cả câu trả lời**, rồi xoá các dòng thử trong Sheet.
- Ảnh QR lưu trong trình duyệt, có trong file sao lưu. Chưa tải ảnh mà có dán link Form thì web tự vẽ mã QR từ link.