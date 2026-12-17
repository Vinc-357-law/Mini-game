# Kế hoạch & tiến độ — Web mini game Thôi nôi Giáng sinh

## Mục tiêu
Web mini game cho tiệc thôi nôi của bé vào tháng 12/2026, để MC điều khiển trên máy chiếu.
Concept: **ấm cúng – vui – không ồn ào**. Tông đỏ – xanh lá Giáng sinh, ánh vàng như nến, tuyết rơi thưa, nhạc hộp nhẹ.
*(Từ 19/11/2026: đổi từ nền xanh đêm sang đỏ – xanh lá, bỏ webcam. Xem nhật ký cuối.)*

## Phương án đã duyệt (19/11/2026)
- HTML/CSS/JS thuần, không cần server, chạy bằng Live Server trong VS Code. Chạy được cả khi không có mạng (font tải sẵn, không dùng CDN).
- Dữ liệu: cài đặt + tiến độ game lưu `localStorage`; ảnh chụp lưu `IndexedDB`.
- Hình minh họa: tự vẽ bằng SVG (mũ, đạo cụ, viền Noel, cây thông, đồ trang trí, lò, bánh gừng). Có thể thay bằng PNG riêng.
- Âm thanh: tự tạo bằng Web Audio (chuông, "ting", nhạc hộp Silent Night / Jingle Bells). Có thể thay nhạc nền bằng `assets/audio/bgm.mp3`.
- Đèn cây thông: sáng/tối từ từ (chu kỳ 2–4 giây), không chớp gắt.
- Photobooth: làm bản Đơn giản (khung cố định, ô tròn) trước; bản Nâng cao (MediaPipe) làm sau dưới dạng công tắc.

## Lộ trình
| Giai đoạn | Nội dung | Trạng thái |
|---|---|---|
| 1 | Khung chung: trang chính, cài đặt, lưu trữ, tuyết, nhạc, phím tắt, thư viện hình SVG | ✅ Xong |
| 2 | Game 1 – Photobooth "Con của tương lai" (bản Đơn giản) + Album | ✅ Xong |
| 3 | Game 2 – Cùng trang trí cây thông | ✅ Xong |
| 4 | Game 3 – Lò nướng bánh gừng may mắn | ✅ Xong |
| 5 | Hoàn thiện, README hướng dẫn MC, Photobooth Nâng cao (MediaPipe) | ✅ Xong (sau đó bỏ ở giai đoạn 6) |
| 6 | Đổi tông đỏ – xanh lá, bỏ webcam: Game 1 thành "Thẻ ước mơ", nhấp đúp `index.html` là chạy | ✅ Xong |
| 7 | Rà soát & sửa lỗi logic toàn bộ 3 game + Cài đặt; chỉ còn một cách mở web | ✅ Xong |
| 8 | Phong cách "cute" (sticker, sổ tay, chữ tròn) giữ nguyên bảng màu đỏ – xanh lá | 🟡 Trang chính xong · chờ duyệt để làm Game 1, 2, 3 + Cài đặt |
| 9 | Sửa lỗi logic lần 2 (vừa màn hình laptop, tên dài/trống, nút nhạc, phím Space, khay Game 2) | ✅ Xong |
| 10 | Thêm chi tiết Noel cho sinh động (trang chính) | ✅ Xong |
| 11 | Game 1: mã QR cho khách đoán nghề bé bốc + Google Sheet + giao diện chủ tiệc | ♻️ Thay bằng giai đoạn 12 |
| 12 | Game 1 mới: QR Google Form + gacha vòng sáng, 16 nghề, nút "Bé Linh chọn nghề gì?" | ✅ Xong |
| 13 | Game 1: dùng ảnh QR tự tạo, bỏ đếm phiếu + nút tạo Form tự động | ✅ Xong |
| 14 | Game 1: bộ bốc nghề 12 món, vòng sáng dừng ở món bé đã bốc, chấm người trúng + nhanh nhất, video | ✅ Xong |
| 15 | Game 2: cây trang trí sẵn 15 món + vòng trống đánh số theo số bé, bấm món → bấm vòng | ✅ Xong |
| 16 | Game 2: thắp đèn → cây ra giữa phóng to, xe tuần lộc bay trên ngọn, lời chúc 1 dòng dưới gốc | ✅ Xong |

## Nhật ký tiến độ

### 19/11/2026 — Giai đoạn 1: Khung chung ✅
**Đã làm**
- `index.html`: một trang, 5 màn hình (trang chính, cài đặt, 3 game), điều hướng bằng `#hash`.
- Trang chính: tên bé viết tay phát sáng ánh nến, 3 thẻ game có hình minh họa, gợi ý phím tắt.
- Cài đặt: tên bé, danh sách nghề, các bé, khách, giải thưởng (mỗi dòng một mục, tự lưu, hiện số lượng đã nhận diện); xuất/nhập file sao lưu `.json`; các nút làm lại từng game.
- Nền: gradient xanh đêm, đốm sáng vàng tĩnh, tuyết rơi thưa bằng canvas (tôn trọng chế độ giảm chuyển động).
- Nhạc: nút bật/tắt, hộp nhạc tự tạo; nhớ trạng thái bật/tắt sau khi tải lại.
- Phím tắt: `Space` hành động chính, `Esc` về trang chính, `F` toàn màn hình, `M` nhạc, `1/2/3` mở game.
- `js/art.js`: toàn bộ hình SVG cho 3 game (8 mũ + 8 đạo cụ nghề, vương miện cho nghề khác, 8 đồ trang trí, hộp quà, cây thông có đèn, bánh gừng, viền Noel 1600×1200).
- Font Be Vietnam Pro + Dancing Script (có dấu tiếng Việt) tải về `assets/fonts`.

**Đã kiểm tra**: cú pháp toàn bộ JS (`node --check`), chụp màn hình trang chính + cài đặt bằng Edge headless.

### 19/11/2026 — Giai đoạn 2: Game 1 Photobooth ✅
**Đã làm**
- Lưới 8 thẻ nghề, mỗi thẻ là một bé đội mũ + cầm đạo cụ của nghề đó.
- Chọn nghề → hộp nhập tên (gõ tên, chọn nhanh từ danh sách các bé, hoặc Bỏ qua) → hình webcam lật như soi gương.
- Khung ảnh 1600×1200: hình webcam, ô tròn nét đứt "Đưa mặt vào khung nhé!" (chỉ hiện lúc ngắm, không có trong ảnh), mũ + đạo cụ, viền Noel (dây thông, quả châu, nơ đỏ, lá nhựa ruồi, bông tuyết), dòng chữ "Mai này Na là Bác sĩ 🩺" + "Thôi nôi bé … · Giáng sinh 2026".
- Bấm Chụp (hoặc Space): đếm 3-2-1 kèm tiếng chuông → tiếng chụp + ánh vàng dịu (không chớp trắng) → Xem lại: Giữ ảnh / Chụp lại.
- Album: lưới ảnh, tải từng ảnh, xoá ảnh, **tải cả bộ .zip** (tự viết bộ tạo zip, không cần thư viện).
- Trình chiếu: toàn màn hình, mỗi ảnh 4,5 giây, chuyển mờ dần; thanh điều khiển (trước / dừng / sau / đóng) chỉ hiện khi di chuột; Esc để đóng.
- Báo lỗi webcam dễ hiểu (chưa cho phép, không có webcam, webcam đang bị app khác dùng, mở file trực tiếp không qua Live Server).
- Thay hình riêng: đặt `assets/props/<nghề>-hat.png`, `<nghề>-prop.png`, `frame.png` là web tự dùng.

**Đã kiểm tra** (Edge headless + webcam giả lập): chọn nghề, nhập/bỏ qua tên, chụp bằng Space, giữ ảnh, album 2 ảnh, trình chiếu, Esc đóng trình chiếu.
**Sửa trong lúc test**: phím Space không ăn ngay sau khi đóng hộp nhập tên; bấm Space liên tiếp có thể kích hoạt chụp hai lần; thanh trình chiếu che chữ trên ảnh.

### 19/11/2026 — Giai đoạn 3: Game 2 Cây thông ✅
**Đã làm**
- Cây thông lớn 4 tầng (có tuyết đọng, dây kim tuyến, 28 bóng đèn chưa sáng, ngôi sao trên đỉnh, chậu đỏ).
- Khay 8 món: quả châu đỏ, quả châu vàng, chuông, kẹo gậy, người tuyết, ngôi sao nhỏ, tất Noel, găng tay.
- Kéo thả bằng chuột (cả cảm ứng): món đồ phát sáng khi đang ở trên cây; chỉ dính khi thả trong vùng lá cây (nhận diện đúng hình cây, không phải khung chữ nhật); thả ra ngoài thì bay về khay + nhắc nhẹ.
- Treo xong: món đồ đung đưa nhẹ → hỏi tên bé (chọn từ danh sách, tên đã nhận quà bị gạch và khoá; hoặc gõ tên mới) → tên hiện dưới món đồ → hộp quà ghi tên rơi nhẹ xuống gốc cây + lấp lánh + tiếng chuông.
- Quà xếp thành hàng dưới gốc (hàng dưới nhiều, lên trên ít dần), đủ chỗ cho 30+ bé.
- Bộ đếm "x/y bạn nhỏ đã nhận quà" (tên mới gõ thêm được cộng vào tổng); đủ hết thì viền sáng vàng.
- Hoàn tác: gỡ món vừa treo + hộp quà, trả lại tên cho bé. Huỷ trong hộp hỏi tên cũng gỡ món đồ.
- Thắp sáng (nút hoặc Space): đèn sáng dần và "thở" chậm 2–4 giây mỗi bóng (không chớp), ngôi sao toả sáng, nền tối dịu, hai bên cây hiện "Merry Christmas" và "& Chúc mừng thôi nôi Na"; khay đồ ẩn đi cho ảnh tập thể gọn đẹp. Bấm lại để tắt đèn.
- Toàn bộ trạng thái (đồ đã treo, quà, đèn) lưu lại, tải lại trang không mất.

**Đã kiểm tra** (Edge headless, kéo thả thật bằng chuột giả lập): treo 6 món, thả trượt ra ngoài, tên đã nhận bị khoá, gõ tên mới, hoàn tác, thắp sáng bằng Space, tải lại trang vẫn giữ nguyên.

### 19/11/2026 — Giai đoạn 4: Game 3 Lò nướng bánh gừng ✅
**Đã làm**
- Góc bếp ấm cúng: tường gạch men mờ, dây đèn vàng treo trên cao, mặt bàn gỗ; lò nướng màu kem có núm vặn, đồng hồ nhiệt độ, cửa kính phản chiếu.
- Khay bánh gừng trong lò, mỗi chiếc mang tên khách (≤ 30 khách) hoặc **số bàn** (> 30 khách, tối đa 18 bánh cho đỡ rối). Người trúng luôn bốc ngẫu nhiên trên **toàn bộ** khách còn lại (dùng `crypto.getRandomValues`).
- Cột bên phải: thẻ "Đang bốc" (tên giải, phần quà, lượt x/y, số khách còn trong lò), nút **Nướng bánh**, bảng **Đã trúng** (mới nhất ở trên) + dòng "Vắng mặt".
- Nướng bánh (nút hoặc Space), khoảng 6 giây: lò sáng cam dần, nhiệt độ chạy 0 → 180°C, núm xoay, bánh nhún nhảy và đổi chỗ → tiếng "ting" → cửa lò mở xuống → một chiếc bánh bay ra giữa màn hình, phóng to, kèm tên giải + tên người trúng + số bàn.
- **Tiếp tục** (Space): người trúng rời khỏi khay, ghi vào bảng; tự chuyển sang lượt/giải tiếp theo theo thứ tự thấp → cao; hết giải thì báo "Đã trao hết giải 🎉".
- **Bốc lại (vắng mặt)**: người vừa trúng được ghi "vắng" (không quay lại lò), tự nướng lại cho chính giải đó.
- Kết quả lưu lại, tải lại trang không mất; nút "Làm lại bốc thăm" trong Cài đặt.

**Đã kiểm tra** (Edge headless): nướng → công bố → bốc lại → tiếp tục; bảng Đã trúng + Vắng mặt; chế độ 45 khách hiện số bàn.
**Sửa trong lúc test**: nền màn công bố quá trong làm chữ lẫn với bảng phía sau; tên giải trong bảng bị cắt.

### 19/11/2026 — Giai đoạn 5: Hoàn thiện ✅
**Đã làm**
- **Photobooth nâng cao**: công tắc trong Cài đặt. Bật lên thì MediaPipe Face Detector nhận diện khuôn mặt (~15 lần/giây), mũ tự bám theo đầu bé (chọn mặt to nhất, có làm mượt chuyển động), ô tròn hướng dẫn tự ẩn, dòng nhắc đổi thành "Mũ đang bám theo bé đấy! ✨". Không thấy mặt quá 0,9 giây hoặc không tải được thư viện thì tự quay về khung tròn cố định.
- Thư viện MediaPipe 0.10.14 + model `blaze_face_short_range` **tải sẵn vào `assets/vendor/mediapipe`** (~19MB) để chạy không cần mạng; CDN chỉ là dự phòng.
- `README.md`: hướng dẫn chạy, chuẩn bị dữ liệu, điều khiển cho MC từng game, phím tắt, tuỳ biến hình/nhạc, xử lý sự cố.
- Kiểm tra giao diện ở bề ngang điện thoại (390px): không tràn ngang.

**Đã kiểm tra**: cú pháp toàn bộ JS; bật bản nâng cao → thư viện tải từ máy (không dùng mạng), trạng thái `ready`, chụp vẫn bình thường.
**Chưa kiểm tra được**: độ khớp của mũ với khuôn mặt thật (webcam giả lập không có mặt người) → cần thử với webcam thật, có thể phải tinh chỉnh vị trí/kích thước mũ trong `hatPlacement()` ở `js/game1.js`.

### 19/11/2026 — Sửa lỗi "web chưa chạy" ✅
**Nguyên nhân**: máy chưa cài extension Live Server. Mở `index.html` bằng cách nhấp đúp (`file://`) thì trình duyệt chặn JavaScript module do CORS, nên trang đứng im, không game nào chạy.
**Đã sửa**
- Thêm **`Mo-web.bat`** + `tools/serve.ps1`: server tĩnh viết bằng PowerShell có sẵn trong Windows, không cần cài Node hay VS Code. Nhấp đúp là mở `http://localhost:5500/` (cổng bận thì tự chuyển cổng khác); trả đúng kiểu dữ liệu cho `.js`, `.wasm`, font.
- Mở nhầm bằng `file://` thì trang hiện hộp hướng dẫn mở lại cho đúng, thay vì đứng im.
- README cập nhật cách chạy.

**Đã kiểm tra** qua chính server mới (Edge headless): trang chính → Game 1 chụp và lưu album → Game 2 treo 2 món và thắp sáng → Game 3 nướng, công bố, Tiếp tục; mở bằng `file://` hiện đúng hộp hướng dẫn.

### 19/11/2026 — Giai đoạn 6: Tông đỏ – xanh lá, bỏ webcam ✅
**Yêu cầu**: màu ấm cúng hơn, chủ đạo đỏ – xanh lá cho không khí Giáng sinh; bỏ webcam.
**Đã làm**
- **Bảng màu mới**: nền xanh lá thông đậm, có kẻ caro đỏ rất mờ và quầng sáng vàng ở giữa; nút chính đỏ nhung viền vàng; nút phụ xanh lá; hộp thoại xanh lá có dải đỏ trên đầu; favicon mới.
- **Trang chính**: 3 thẻ game kiểu tấm thiệp giấy kem, viền đỏ, ruy băng đỏ chéo góc, hình minh hoạ trên nền xanh.
- **Cây thông**: phòng khách tường đỏ rượu có sọc mờ, sàn gỗ; hộp quà nằm trên sàn. Hộp quà xanh dương đổi thành xanh lá.
- **Lò nướng**: tường gạch caro đỏ – kem (phủ tối nhẹ cho đỡ chói), lò màu xanh rêu, viền cửa lò đỏ, thẻ "Đang bốc" màu đỏ.
- **Game 1 "Con của tương lai" thành "Thẻ ước mơ"** (không dùng webcam):
  - Thẻ chọn nghề vẽ một bé mặc **đồ của đúng nghề** (áo blouse, đồ phi hành gia, áo đầu bếp, áo lính cứu hoả có sọc phản quang, áo hoạ sĩ, áo ca sĩ lấp lánh, đồng phục cảnh sát, áo len giáo viên; nghề khác mặc áo len Noel), đội mũ, cầm đạo cụ.
  - MC chọn **Bé trai / Bé gái** (bé gái có tóc buộc hai bên với nơ đỏ). Trong Cài đặt có thể ghi `Bin | trai`, `Na | gái` để web tự chọn khi chọn hoặc gõ đúng tên.
  - Bấm **Lật thẻ**: mặt sau thẻ đỏ có ngôi sao vàng, lật chậm 1,1 giây ra thẻ 1600×1200: bé mặc đồ nghề + "MAI NÀY / Bin / là Lính cứu hỏa 🚒" + ruy băng "Thôi nôi bé Na · Giáng sinh 2026" + viền Noel đỏ. Có tiếng chuông và lấp lánh.
  - **Lưu thẻ** (Space) vào album. Album, tải từng thẻ, tải cả bộ .zip, trình chiếu vẫn như cũ.
  - Bố mẹ dùng điện thoại chụp bé đứng cạnh màn hình.
- **Bỏ webcam**: xoá `js/facetrack.js`, thư viện MediaPipe (~19MB) và công tắc "Photobooth nâng cao" trong Cài đặt.
- **Nhấp đúp `index.html` là chạy**: thêm `tools/build.mjs` gộp các file trong `js/` thành `js/app.bundle.js` (script thường, không phải module). Nhạc riêng `bgm.mp3` cũng nạp được khi mở bằng file. `Mo-web.bat` giữ lại làm cách dự phòng. Bỏ hộp cảnh báo "mở sai cách".

**Đã kiểm tra** (Edge headless, mở bằng `file://`): trang chính → chọn 3 nghề, chọn tên từ danh sách, gõ tên, chọn bé gái thủ công → lật thẻ → lưu, album 3 thẻ → cây thông treo 2 món + thắp sáng → lò nướng công bố + Tiếp tục → Cài đặt. Không có lỗi trong Console. Bề ngang 390px không tràn.
**Sửa trong lúc test**: gõ tay tên bé có trong danh sách (vd. "Bin | trai") vẫn ra hình bé gái của bé trước → giờ web tự tra giới tính theo tên.
**Lưu ý khi sửa code**: sửa file trong `js/` xong phải chạy `node tools/build.mjs` để cập nhật `js/app.bundle.js`.

### 19/11/2026 — Giai đoạn 7: Sửa lỗi logic ✅
**Yêu cầu**: sửa các lỗi logic.
**Đã sửa**
| Chỗ | Lỗi | Cách sửa |
|---|---|---|
| Cách mở web | Có 2 cách mở (nhấp đúp `index.html` và `Mo-web.bat` qua localhost) → trình duyệt lưu dữ liệu ở 2 nơi khác nhau, nhập ở cách này không thấy ở cách kia; viền PNG riêng chỉ chạy ở một cách | Bỏ `Mo-web.bat` + `tools/serve.ps1` và tuỳ chọn viền PNG. Chỉ còn nhấp đúp `index.html`. Nhạc `bgm.mp3` vẫn dùng được |
| Game 1 | Bấm "Lưu thẻ" 2 lần nhanh (hoặc `Space` 2 lần) → album lưu trùng 2 thẻ | Khoá nút ngay khi bắt đầu lưu; lưu lỗi thì báo và cho bấm lại |
| Game 1 | Đang sửa tên mà bấm `Esc` → tên bé bị xoá, thẻ vẽ lại không tên | Khi sửa tên: `Esc` / nút **Huỷ** chỉ đóng hộp, giữ tên cũ. Lần đầu mở: `Esc` vẫn là Bỏ qua tên |
| Game 1 | Đổi nghề trong lúc thẻ đang vẽ/lật → thẻ của nghề cũ có thể lật ra, nút Lưu bật với thẻ cũ; mở nghề mới thấy thẻ cũ quay ngược | Mỗi lần lật có số thứ tự, lần cũ tự dừng; úp thẻ lại ngay không chạy hiệu ứng |
| Game 1 | MC bấm Bé trai/Bé gái nhưng bé có trong danh sách với giới tính khác → web tự đổi lại | Lựa chọn của MC được ưu tiên |
| Game 1 | Gõ `bin` thì thẻ ghi "bin" | Tự dùng đúng tên trong danh sách ("Bin") |
| Game 1 | Có thể vẽ chữ tiếng Việt (ư, ơ, ố…) bằng font dự phòng nếu font chưa kịp tải | Nạp font cho đúng các chữ sắp vẽ trước khi vẽ thẻ |
| Cài đặt | Ghi `bé gái`, `con trai`, `nữ`… không được hiểu | Hiểu được nhiều cách ghi |
| Cài đặt | Gõ ô này rồi sang ô khác trong 0,35 giây → ô trước **không được lưu** | Chuyển ô là lưu ngay ô trước; cũng lưu khi rời màn hình, đóng trang |
| Cài đặt | Gõ xong bấm ngay Xuất / Khôi phục mẫu → file xuất thiếu dòng vừa gõ / dữ liệu mẫu bị ghi đè lại | Lưu hết trước khi Xuất, Nhập, Làm lại |
| Cài đặt | Nhập lại đúng file sao lưu vừa nhập → không có gì xảy ra | Cho chọn lại cùng một file |
| Game 2 | Bấm Hoàn tác 2 lần liền → dữ liệu gỡ 2 món nhưng trên cây vẫn còn 1 món | Gỡ đúng món + hộp quà theo mã của từng lượt |
| Game 2 | Đang kéo đồ mà rời màn hình → món đó trong khay bị mờ mãi | Dọn trạng thái kéo khi rời màn hình |
| Game 2 | Đang kéo mà bấm `Space` thắp sáng → vẫn treo được lên cây | Cây đã thắp sáng thì món đồ bay về khay |
| Game 2 | Gõ `bống` thì hộp quà ghi "bống" | Tự dùng đúng tên trong danh sách |
| Game 3 | Đang nướng mà bấm sang màn khác → lò vẫn chạy ngầm và **ghi một người trúng** không ai thấy; quay lại thấy màn công bố cũ | Rời màn hình là huỷ lượt nướng, chưa ai trúng |
| Game 3 | Đang bốc theo thứ tự "người thứ n", sửa số lượng giải giữa chừng → bốc nhầm giải (giải đã đủ người bị bốc thêm, giải thiếu người bị bỏ qua) | Đếm số người đã trúng của từng giải |
| Game 3 | Đông khách (≥31), khách không ghi bàn → bánh hiện "?" | Hiện tên khách |
| Game 3 | Chưa nhập khách nào → báo "Không còn khách nào trong lò" (khó hiểu) | Báo "Chưa có khách — vào Cài đặt" |

**Đã kiểm tra** (Edge headless, mở bằng `file://`, có kịch bản cho từng lỗi trên): Space 2 lần chỉ lưu 1 thẻ; sửa tên + Esc giữ tên; đổi nghề giữa chừng không lật thẻ cũ; `bin` → "Bin" bé trai; Bống + MC bấm Bé trai → bé trai; `Tí | bé gái` → bé gái; Cài đặt gõ 2 ô liên tiếp đều lưu, gõ rồi khôi phục mẫu ngay → đúng dữ liệu mẫu, gõ rồi rời màn → đã lưu; Hoàn tác 2 lần → cây, quà, dữ liệu, bộ đếm đều về 0; rời màn giữa lúc kéo → khay bình thường; rời lò giữa lúc nướng → 0 người trúng, vào lại lò sạch; tăng số lượng Giải A sau khi đã bốc Giải B → đang bốc "Giải A, Lượt 2 / 2"; 32 khách có 1 người không ghi bàn → không có bánh "?". Chạy lại toàn bộ kịch bản cũ: đạt, Console không lỗi.

### 19/11/2026 — Giai đoạn 8 (phần 1): Trang chính phong cách "cute" ✅
**Yêu cầu**: làm nét cute như ảnh mẫu (thẻ công thức kiểu sổ tay, sticker, chữ tròn), giữ nguyên bảng màu. Người dùng duyệt: chữ tròn mập cho tiêu đề, cả 3 con vật (tuần lộc, người tuyết, mèo đội mũ Noel), **làm trang chính trước** để xem.
**Đã làm** (chỉ học phong cách, tự vẽ mới toàn bộ, không dùng nhân vật/chữ trong ảnh mẫu)
- Font mới, tải sẵn để chạy không cần mạng: **Baloo 2** (tiêu đề tròn mập) và **Mali** (chữ viết tay tròn), đều có dấu tiếng Việt. Baloo 2 là font biến thiên nên chỉ cần 1 file cho mỗi bộ chữ.
- **Tên bé**: chữ tròn mập tô vàng chuyển màu, viền nâu đỏ mảnh, viền trắng dày và bóng đỏ, giống chữ sticker. Xung quanh có sao lấp lánh nhấp nháy nhẹ và một trái tim vẽ tay. (Viền nâu đỏ nằm ở lớp dưới chữ vàng để không lộ các nét chồng bên trong font.)
- **"Mừng thôi nôi"** thành nhãn giấy kem có đường khâu và đuôi ruy băng đỏ hai bên. **Dòng phụ** chữ viết tay trên vệt cọ đỏ, hai đầu có bông tuyết.
- **3 thẻ game** thành trang sổ: bìa đỏ nhung, giấy kem kẻ ô mờ, đường chỉ khâu, 3 góc bọc vàng, băng dính washi (đỏ / xanh / vàng), sticker số thứ tự, tờ giấy lệch phía sau. Thẻ nghiêng nhẹ, rê chuột thì dựng thẳng và nhấc lên. Hình minh hoạ có viền trắng kiểu sticker trên vệt màu loang. 3 thẻ luôn cao bằng nhau.
- **Con vật ló ra ở mép**: mèo trắng đốm cam đội mũ Noel (mép phải), tuần lộc mũi đỏ quàng khăn xanh (góc dưới trái), người tuyết đội mũ len đỏ vẫy tay (góc dưới phải). Chúng chuyển động rất chậm và nhẹ. Thêm 8 sticker nhỏ bay lơ lửng: kẹo gậy, bông tuyết, sao, chuông, găng tay, lá nhựa ruồi, trái tim, hộp quà.
- Viền trắng sticker tạo bằng **một bộ lọc SVG dùng chung** (`#sticker` trong `index.html`), không phải vẽ lại từng hình.
- **Mặt bé kiểu chibi** (mắt to 2 đốm sáng, má hồng có vạch, miệng cười há, bé gái có mi) dùng cho hình thẻ 1. Game 1 tạm giữ mặt cũ đến khi làm phần tiếp theo.
- **Mẩu giấy phím tắt** dán băng dính chéo, phím vẽ như nút bấm. **Nút trên cùng** (nhạc, toàn màn hình, cài đặt) thành viên kẹo kem có gờ, bấm thấy lún, bật nhạc thì chuyển đỏ.
- Tự co theo màn hình: 1920×1080, 1600×900, 1366×768, 1280×720, 1024×768 đều vừa một màn không tràn; dưới 1200px ẩn bớt mèo và sticker; điện thoại thì xếp thẻ một cột, ẩn trang trí.

**Đã kiểm tra** (Edge headless, `file://`): chụp 5 cỡ màn hình + tên dài có dấu "Bảo Ngọc"; bấm vào thẻ 1, 2 → mở đúng game; `Space` → Game 1; nút nhạc đổi trạng thái; chạy lại toàn bộ kịch bản 3 game: đạt, không lỗi (trừ thông báo "không có bgm.mp3" khi bật nhạc — bình thường, web chuyển sang hộp nhạc có sẵn).
**Tiếp theo (chờ duyệt)**: áp phong cách này cho Game 1 (thẻ chọn nghề + thẻ ước mơ + album), Game 2, Game 3, Cài đặt và các hộp thoại.

### 19/11/2026 — Giai đoạn 9: Sửa lỗi logic lần 2 ✅
| Chỗ | Lỗi | Cách sửa |
|---|---|---|
| Trang chính | Cửa sổ thấp (laptop 1366×768 trừ thanh trình duyệt ≈ 650px) → mất phần dưới, không cuộn được | Tự thu nhỏ cả khối giữa cho vừa chiều cao (`fitHome` trong `app.js`) |
| Trang chính | Tên bé dài (vd. "Nguyễn Ngọc Bảo Anh") tràn ra ngoài màn hình | Tên luôn một dòng, tự thu nhỏ chữ cho vừa bề ngang |
| Tên bé | Để trống → hiện "bé" và "Thôi nôi bé bé"; gõ "Bé Na" → "Thôi nôi bé Bé Na" | Trống → "Bé yêu"; tên đã có chữ "Bé" thì không thêm ("Thôi nôi Bé Na") |
| Nhạc | Lần trước bật nhạc, lần sau bấm nút nhạc → nhạc vừa bật đã tắt, phải bấm 2 lần | Thao tác đầu tiên là nút nhạc / phím M thì để nút tự xử lý |
| Phím tắt | Dùng Tab chọn thẻ 2 rồi bấm Space → lại mở Game 1 | Space mở đúng thẻ đang được chọn |
| Game 2 | Màn hình hẹp hơn ~1400px → nút "Thắp sáng cây thông" bị cắt mất ở mép phải | Khay đồ trang trí tự co; dưới 1300px chỉ hiện hình món đồ (to, rõ hơn) |

**Đã kiểm tra** (Edge headless, `file://`) ở 1366×657, 1280×720, 1024×768, 1600×900: trang chính vừa khít; tên 19 ký tự nằm gọn; nút nhạc bấm 1 lần là phát; Tab + Space mở đúng thẻ 2; tên trống → "Bé yêu", tên "Bé Na" → tiêu đề "Thôi nôi Bé Na"; khay Game 2 không bị cắt; chạy lại toàn bộ kịch bản 3 game: đạt.

### 19/11/2026 — Giai đoạn 10: Chi tiết Noel cho trang chính ✅
**Yêu cầu**: thêm nhiều chi tiết Giáng sinh cho sinh động (duyệt toàn bộ đề xuất).
**Đã làm**
- **Đầu màn hình**: dây đèn 28 bóng (đỏ, vàng, xanh, kem) vắt 4 nhịp ngang màn hình, các bóng sáng dịu lần lượt, không chớp. Cành thông thắt nơ đỏ ôm 2 góc trên, có quả châu treo. 4 món treo lủng lẳng đung đưa: quả châu đỏ, kẹo gậy, quả châu vàng, ngôi sao.
- **Chân màn hình**: đồi tuyết trắng chạy ngang đáy (cao ở 2 bên, thấp ở giữa) có hàng thông xa phủ tuyết và tuyết lấp lánh. Tuần lộc và người tuyết đứng trong tuyết. Chồng 3 hộp quà ở góc phải.
- **Bầu trời**: tuyết rơi dày hơn khoảng 50% (vẫn nhẹ). Thêm 5 bông tuyết to xoay chậm khi rơi. Khoảng 42 giây một lần, **xe trượt tuyết của ông già Noel** (2 tuần lộc kéo, ông vẫy tay, túi quà) bay vòng cung từ phải sang trái.
- **Trên chữ và thẻ**: mũ Noel đội lệch trên chữ cái đầu của tên bé (thỉnh thoảng lắc nhẹ). Nhãn "Mừng thôi nôi" có cành nhựa ruồi và quả chuông đung đưa. Tuyết đọng có giọt băng trên mép trên 3 thẻ.
- **Tương tác cho các bé** (`js/home.js` mới):
  - Bấm vào mèo / tuần lộc / người tuyết thì con vật nhún nhảy, hiện bong bóng lời chúc có tên bé ("Meo meo! Chúc mừng thôi nôi bé Na!", "Ho ho ho!"…) kèm tiếng chuông leng keng mới (`sfx.jingle`). Mỗi lần bấm một câu khác.
  - Rê chuột để lại vệt lấp lánh vàng nhỏ.
  - Rê vào thẻ game thì hình minh hoạ lắc nhẹ.
- Phần tự co cho vừa màn hình chuyển từ `app.js` sang `home.js`. Trang chính giờ là một màn có `init/enter/leave` như các game.
- Mọi chuyển động chậm, không chớp. Máy bật "giảm chuyển động" thì tự tắt. Điện thoại ẩn phần trang trí.

**Đã kiểm tra** (Edge headless, `file://`): 1920×1080, 1600×900, 1366×657, 1280×720, 1024×768 đều vừa một màn, không tràn ngang. Dừng hiệu ứng xe tuần lộc ở 7% và 27% để chụp: hiện đúng. Bấm tuần lộc → bong bóng "Ho ho ho! Ông già Noel sắp tới rồi!". Chạy lại toàn bộ kịch bản 3 game + thao tác trang chính: đạt, không lỗi.

### 19/11/2026 — Giai đoạn 11: "Đoán xem bé bốc gì?" (mã QR + Google Sheet) ✅
**Yêu cầu**: ở Game 1 thêm mã QR cho khách quét và chọn, nối Google Sheet để thống kê. Sau đó bé tự bốc; giao diện chủ tiệc chọn nghề bé bốc và hiện lên màn hình chính. Duyệt: dùng Apps Script, giao diện chủ tiệc trên laptop, hiện tên người đoán đúng.
**Đã làm**
- **Mã cho Google** (`tools/google-apps-script/Code.gs`, một file duy nhất):
  - API cho màn hình lớn (`?api=state|setup|lock|result|reset`, có mã PIN chủ tiệc, trả JSONP).
  - Trang bình chọn cho điện thoại khách, cùng phong cách: dây đèn, thẻ giấy kem, chọn nghề bằng ô có biểu tượng.
  - Mỗi điện thoại 1 phiếu, đổi ý được tới khi khoá. Trang tự cập nhật: đã khoá / bé đã bốc / bạn đoán đúng hay chưa.
  - Lưu ở trang tính **Phiếu**; trang tính **Thống kê** tự cập nhật (số người đoán từng nghề, tỉ lệ, kết quả, người đoán đúng).
  - Chặn tên có dạng công thức (`=…`).
- **Màn hình lớn** (`js/guess.js`, nút 🔮 ở Game 1), 3 màn:
  1. **Bình chọn**: mã QR to; biểu đồ cột cập nhật mỗi 4 giây, nghề dẫn đầu màu vàng có 👑; dòng "💌 Cô Lan vừa đoán Bác sĩ".
  2. **Bé bốc đồ!**: tự khoá bình chọn, biểu tượng nghề nhảy nhót, chủ tiệc bấm món bé chọn.
  3. **Công bố**: hình bé thôi nôi (bé gái/bé trai theo Cài đặt) mặc đồ nghề đó, "🎉 3 / 8 người đoán đúng!" + tên người đoán đúng. Có nút **Tạo thẻ ước mơ cho bé** và **Chọn lại**.
  - Mất mạng / chưa nối Google: vẫn bốc và công bố trên laptop; kết quả gửi lên Google sau khi có mạng lại.
- **Kết nối** (`js/vote.js`): gọi Google bằng JSONP (thẻ `<script>`) nên chạy được khi mở web bằng `file://`. Mã QR vẽ ngay trên máy bằng thư viện **qrcode-generator** (MIT, tải về `assets/vendor/qrcode.js`).
- **Cài đặt**:
  - Chọn Bé gái / Bé trai cho bé thôi nôi.
  - Mục "Bình chọn bằng mã QR": mã PIN tự tạo; nút **Chép mã cho Google** (điền sẵn PIN; nếu trình duyệt chặn chép thì hiện ô mã để chép tay); ô dán link `/exec`; nút **Kiểm tra kết nối**.
  - Nút "Xoá phiếu đoán bé bốc gì" (xoá cả trên Google). Khôi phục dữ liệu mẫu giữ nguyên link + PIN.
- `tools/build.mjs` tự tạo `js/gas-code.js` từ `Code.gs`, để nút "Chép mã" luôn đúng bản mới nhất.
- README: hướng dẫn MC (mục 3) + **hướng dẫn nối Google Sheet từng bước (mục 7)** + xử lý sự cố.

**Đã kiểm tra** (không có tài khoản Google nên dựng **Google giả lập** bằng Node: chạy đúng `Code.gs` với bảng tính giả trong bộ nhớ):
- Logic phía Google:
  - Từ chối sai PIN, phiếu không tên, nghề lạ, phiếu sau khi khoá.
  - Đổi ý thì cập nhật phiếu cũ, không thêm dòng.
  - Chặn công thức; công bố trả đúng danh sách người đoán đúng; trang "Thống kê" đúng.
- Trọn vòng trên giao diện (Edge headless):
  - Điện thoại khách (390×844) bình chọn → màn hình lớn hiện 8 phiếu, dẫn đầu "Bác sĩ", dòng người vừa đoán.
  - "Bé bốc đồ!" khoá bình chọn trên Google → chọn Bác sĩ → "3 / 8 người đoán đúng" + 3 tên.
  - Điện thoại tự đổi sang "Bạn đoán đúng rồi! Chúc mừng Cô Lan!".
  - Mở lại → vào thẳng màn công bố; "Tạo thẻ ước mơ cho bé" → thẻ "Na · Bác sĩ".
- Cài đặt: kiểm tra kết nối tốt / sai PIN; mã chép ra có đúng PIN.
- Chưa nối Google: vẫn bốc và công bố được.
- Chạy lại toàn bộ kịch bản cũ: đạt, không lỗi.

**Chưa kiểm tra được**: chạy trên Google thật (cần tài khoản Google của bạn) → bạn làm theo README mục 7, bấm "Kiểm tra kết nối", rồi lấy 1–2 điện thoại quét thử.

### 23/11/2026 — Sửa lỗi logic hình con mèo ở trang chính ✅
**Yêu cầu**: con mèo ló ra ở mép phải trông vô lý. Có 3 lỗi: hai chân trước lơ lửng dưới cằm mà không tì vào đâu, mèo chỉ có một tai vì mũ che mất tai phải, và mũ vắt chéo qua trán chứ không đội trên đầu.
**Đã làm** (`js/art.js` hình `mascot-cat`, `css/home.css` lớp `.m-cat`):
- Thêm **cành thông phủ tuyết** chìa ra từ mép phải. Cành có gỗ nâu, lá thông, tuyết đọng thành cục. Mèo nằm bò trên cành: thân nằm dọc cành và khuất ngoài màn hình, hai chân trước vắt qua cành, đuôi thả xuống sau cành.
- **Vẽ lại mũ Noel**: vành mũ ôm đỉnh đầu, chóp mũ ngả sang phải. **Hai tai** ló ra ở hai bên mũ.
- CSS: khung hình vuông, mèo nằm sát mép hơn để chóp mũ và quả bông không bị khuất. Động tác đổi từ "trượt ra thụt vào" thành **cành nhún nhẹ** quanh gốc cành ở mép màn hình.
- Giữ nguyên lời chúc khi bấm vào mèo và vị trí bong bóng lời chúc.

**Đã kiểm tra**: Edge headless ở 1600×900, chụp và phóng to vùng con mèo: đủ hai tai, mũ đội đúng trên đầu, chân tì lên cành, đuôi thả sau cành.

### 23/11/2026 — Bỏ dòng phím tắt ở trang chính ✅
- Xoá mẩu giấy "Space bắt đầu · Esc về trang chính · F toàn màn hình · M nhạc" dưới 3 thẻ game (`index.html`) cùng CSS của nó (`.kbd-hint`, `.home kbd` trong `css/home.css`).
- Các phím tắt vẫn hoạt động như cũ; README mục 3 vẫn có bảng phím tắt.
- Đã kiểm tra (Edge headless 1600×900): nội dung trang chính tự căn lại giữa màn hình, không vỡ bố cục.

### 23/11/2026 — Game 2: tiêu đề ra giữa, thắp đèn thì đổi thành lời chúc ✅
**Yêu cầu**: tiêu đề "Cùng trang trí cây thông" ra chính giữa. Khi thắp đèn thì tiêu đề biến mất, hiện "Merry Christmas" + "Chúc mừng thôi nôi bé Na". Bỏ 2 khối chữ hai bên cây.
**Đã làm** (`js/game2.js`, `css/game2.css`):
- Hàng trên chia 3 cột (trống · tiêu đề · bộ đếm) để tiêu đề luôn nằm đúng giữa màn hình. Bộ đếm quà vẫn ở góc phải.
- Tiêu đề và lời chúc nằm chồng lên nhau ở cùng một chỗ. Thắp đèn: tiêu đề mờ đi, lời chúc hiện dần thành 2 dòng ("Merry Christmas" chữ to, "Chúc mừng thôi nôi bé Na" chữ nhỏ, tên lấy từ Cài đặt). Tắt đèn: lời chúc biến mất nhanh, tiêu đề hiện lại.
- Bỏ 2 khối chữ "Merry / Christmas" bên trái và "& Chúc mừng thôi nôi Na" bên phải. Màn hẹp (≤ 900px) cũng hiện lời chúc ở giữa.

**Đã kiểm tra** (Edge headless): 1600×900 và 1024×768, trạng thái chưa thắp → thắp → tắt lại đều đúng; chữ không đè lên ngôi sao trên ngọn cây; không có lỗi console.

### 23/11/2026 — Game 2: thắp đèn thì ông già Noel bay ngang kéo dòng "20.12.2026" ✅
**Yêu cầu**: khi thắp đèn có ông già Noel đi xe tuần lộc chạy ngang qua, kèm dòng chữ 20.12.2026. Duyệt: ghi ngày cố định trong code, bay lặp lại.
**Đã làm** (`js/game2.js`, `css/game2.css`):
- Dùng lại hình xe tuần lộc ở trang chính (`deco-sleigh`). Đuôi xe buộc dây kéo một **dải băng màu kem viền đỏ, đuôi xẻ chữ V**, ghi **20.12.2026** bằng chữ viết tay, băng phấp phới nhẹ.
- Thắp đèn: sau 1,6 giây xe bay từ phải sang trái (khoảng 9 giây, vòng cung nhẹ), ngang nửa trên cây thông, dưới lời chúc. Sau đó cứ 25 giây bay lại. Tắt đèn là dừng và ẩn ngay.
- Máy bật "giảm chuyển động": xe và băng đứng yên ở khoảng trống bên trái.
- Ngày nằm ở hằng số `PARTY_DATE` đầu file `js/game2.js`, muốn đổi thì sửa ở đó rồi chạy `node tools/build.mjs`.

**Đã kiểm tra** (Edge headless 1600×900): chụp nhiều thời điểm sau khi thắp đèn, xe vào từ mép phải, băng chữ đi theo sau, đi qua cây rồi ra mép trái; tắt đèn thì xe biến mất, tiêu đề hiện lại; không có lỗi console.

### 23/11/2026 — Game 2: bố cục mới, cây bên trái, bảng đồ trang trí bên phải ✅
**Yêu cầu**: cây thông sang trái và to hơn; bảng đồ trang trí sang phải, mỗi hàng 2 món; nút thắp đèn dưới bảng; thắp đèn thì bảng biến mất, hiện "Merry Christmas" + "thôi nôi bé Na" ở bên đó, ông già Noel bay ngang.
**Đã làm** (`js/game2.js`, `css/game2.css`, README mục Game 2):
- Thân màn chia 2 cột: **cây thông bên trái**, cao gần hết màn hình (to hơn trước khoảng 1,4 lần), hộp quà vẫn dưới gốc. Vệt sáng ấm trên tường và quầng sáng khi thắp đèn dời theo cây.
- **Cột phải**: bảng "Đồ trang trí" 2 cột × 4 hàng (cỡ món đồ theo chiều cao màn hình để luôn vừa). Dưới bảng là **Hoàn tác** và **Thắp sáng cây thông**.
- **Thắp đèn**: bảng và nút Hoàn tác biến mất; đúng chỗ bảng hiện "Merry Christmas / Chúc mừng thôi nôi / bé Na"; tiêu đề trên cùng mờ đi; xe tuần lộc kéo băng 20.12.2026 bay ngang **ngọn cây** (dời đường bay lên 14vh để không đè lời chúc); nút đổi thành "Tắt đèn cây thông" nhỏ, mờ.
- Màn hẹp (≤ 900px): cây ở trên, bảng xuống dưới thành 4 cột.
- Sửa thêm: đang mở hộp hỏi tên bé thì không thắp/tắt đèn được.

**Đã kiểm tra** (Edge headless, có kéo thả thật): 1600×900, 1280×720, 1024×768 (bảng làm kiểu mới ở mục kế tiếp). Kéo quả châu lên cây → hỏi tên → chọn "Bin" → quả châu có tên trên cây, hộp quà rơi xuống gốc, bộ đếm 1/12. Thắp đèn → bảng biến mất, lời chúc hiện ở cột phải, xe bay qua ngọn cây. Tắt đèn → bảng và tiêu đề hiện lại. Không có lỗi console.

### 23/11/2026 — Game 2: bảng đồ trang trí kiểu mới (khung xanh · nền be · chùm quả đỏ) ✅
**Yêu cầu**: tiêu đề bảng nằm trong khung màu xanh, phần chứa đồ bên dưới màu be, trang trí chùm đỏ phía trên bảng. Duyệt: chùm quả mọng đỏ + lá ô-rô.
**Đã làm** (`js/art.js` sticker mới `st-holly-bunch`, `js/game2.js`, `css/game2.css`):
- Dải tiêu đề **xanh lá** bo góc trên, chữ "Đồ trang trí" viết tay màu vàng.
- Phần chứa đồ **màu be** (kem giấy như thẻ game ở trang chính), cả bảng viền trắng kiểu sticker. Tên món chữ nâu đậm; rê chuột thì món đồ nổi lên trên nền vàng nhạt.
- **Chùm 6 quả mọng đỏ + 4 lá ô-rô** gắn giữa đỉnh bảng, đè lên mép khung xanh.
- Cỡ món đồ tính theo **chiều cao thật của cột phải** (CSS container query `cqh`) để tiêu đề + 4 hàng + nút luôn vừa khít. Trước đó ở laptop thấp 1366×657 bảng tràn đè lên nút.

**Đã kiểm tra** (Edge headless, đo bằng code: đáy bảng < đỉnh nút < đáy cột): 1920×1080, 1600×900, 1280×720, 1366×657 và màn dọc 800×1000 đều vừa; chùm quả không chạm bộ đếm quà; không có lỗi console.

### 12/12/2026 — Sửa lỗi "web hiện chữ trần trên điện thoại" + đưa lên GitHub Pages ✅
**Lỗi**: mở trên điện thoại thì web chỉ còn chữ đen, thẻ game thành link xanh gạch chân.
**Nguyên nhân**: file `index.html` được gửi riêng qua Messenger (địa chỉ `content://com.facebook…`). Trình duyệt chỉ có một file đó, thiếu `css/`, `js/`, `assets/`. Code không lỗi: đủ file, đã push hết.
**Đã làm**:
- Thêm `.nojekyll` để GitHub Pages trả nguyên các file, không qua Jekyll.
- Kiểm tra mọi đường dẫn mà `index.html`, CSS và `fonts.css` dùng: tất cả đều đã lên GitHub và **đúng chữ hoa/thường** (GitHub Pages phân biệt). `assets/audio/bgm.mp3` không có thì web tự dùng nhạc hộp nhạc, không lỗi.
- README mục 1: thêm link web online, cảnh báo không gửi riêng `index.html`, ghi chú dữ liệu lưu riêng giữa mở bằng file và mở bằng link.
- Bật Pages: repo **Settings → Pages → Deploy from a branch → `main` / `(root)`**. Link: https://vinc-357-law.github.io/Mini-game/

**Đã kiểm tra trên link online**:
- Cả 38 file (`index.html`, 5 file CSS, `fonts.css` + 27 font, `qrcode.js`, `app.bundle.js`, favicon) đều trả mã 200 và đúng kiểu nội dung (`text/css`, `application/javascript`, `font/woff2`, `image/svg+xml`). Dung lượng khớp bản trên máy; riêng `fonts.css` lệch 53 byte, có lẽ do khác ký tự xuống dòng (CRLF/LF).
- Edge headless: trang chính ở 1600×900 đủ font, hình, con vật, 3 thẻ game; ở khung điện thoại 390×844 xếp một cột, không tràn ngang; Game 2 (`#tree`) mở được.

### 17/12/2026 — Giai đoạn 12: Game 1 mới "Bé Linh chọn nghề gì?" ✅
**Yêu cầu**: Game 1 đổi thành quét QR / link Google Form để khách đoán bé sẽ chọn nghề gì. Trên máy chiếu chỉ một lần bấm (chủ tiệc bấm trên laptop) để gacha nghề: vòng sáng chạy quanh các ô nghề rồi chọn ra nghề tương lai của bé. Thêm nghề phổ biến (lập trình viên…). Nút ghi "Bé Linh chọn nghề gì?".
**Duyệt**: bỏ Thẻ ước mơ cho các bé khách; kết quả ngẫu nhiên hoàn toàn; **thử hiện số phiếu trên máy chiếu**; bỏ phần Apps Script cũ.
**Đã làm**
- **Màn chính Game 1**:
  - Bên trái là mã QR tới Google Form, link ngắn và số người đã đoán. Nút to **"🎁 Bé Linh chọn nghề gì?"** (tên lấy theo Cài đặt), bấm được bằng `Space`.
  - Bên phải là lưới **16 ô nghề**: mỗi ô là bé thôi nôi (bé gái/bé trai theo Cài đặt) mặc đồ nghề đó, góc ô có số người đoán, nghề dẫn đầu có 👑.
- **Gacha**:
  - Vòng sáng vàng chạy hình chữ chi qua các ô, sáng tức thì rồi tắt mờ dần để lại vệt nối đuôi, kèm tiếng "tách" nhỏ (`sfx.blip`). Nhanh rồi chậm dần trong khoảng 6–7 giây.
  - Dừng ở một ô **ngẫu nhiên** (crypto), ô đó phát sáng nhịp chậm, có "ting" và lấp lánh. Đang quay thì nút khoá, `Esc` không thoát ngang.
- **Công bố**: hình bé mặc đồ nghề đó, dòng "Mai này bé Linh sẽ là Lập trình viên 💻", "🎉 x / y người đoán đúng" kèm tên. Nút **Lưu thẻ kỷ niệm** (thẻ 1600×1200 như cũ, vào album) và **Quay lại**. Album và trình chiếu giữ nguyên.
- **8 nghề mới có hình riêng**:
  - Lập trình viên: mũ lưỡi trai "</>", áo hoodie, laptop chạy code.
  - Phi công: mũ cánh vàng, cà vạt, máy bay.
  - Nhà khoa học: kính bảo hộ trên trán, bình thí nghiệm.
  - Kỹ sư xây dựng: mũ bảo hộ, áo phản quang, cờ lê.
  - Doanh nhân: vest, cà vạt đỏ, cặp da.
  - Cầu thủ: băng đô, áo số 10, quả bóng.
  - Luật sư: áo choàng đen, cổ trắng, kính, cân công lý.
  - Kiến trúc sư: áo len vàng, bút chì, kính, thước tam giác và bản vẽ.
  - Nhận đúng nghề cả khi gõ khác đi, ví dụ "kỹ sư phần mềm" → lập trình viên, "phi công" không còn ra phi hành gia.
- **Đọc số phiếu** (`js/form.js`): đọc Google Sheet câu trả lời của Form qua đường đọc công khai của Google (gviz, JSONP) nên chạy được cả khi mở web bằng `file://`. Tự tìm cột nghề và cột tên; khớp tên nghề bỏ qua hoa/thường, dấu và biểu tượng.
- **Cài đặt**: mục "Google Form" gồm link Form (tạo QR), nút **Chép danh sách nghề cho Form**, link Sheet câu trả lời và nút **Kiểm tra đọc phiếu**. Bỏ mục Apps Script và nút xoá phiếu cũ.
- **Dữ liệu mẫu**: 16 nghề, tên bé **Linh**. Máy còn giữ mẫu cũ (8 nghề, bé Na) tự chuyển sang mẫu mới; danh sách đã tự sửa thì giữ nguyên.
- **Đã xoá**: `js/guess.js`, `js/vote.js`, `js/gas-code.js`, `tools/google-apps-script/Code.gs`, bước tạo mã Google trong `build.mjs`.
- README mục 3 (cách chơi Game 1) và **mục 7 mới: tạo Google Form từng bước**.

**Đã kiểm tra** (Edge headless, `file://`, Google Sheet giả lập trên máy trả đúng định dạng của Google):
- Dữ liệu mẫu cũ tự chuyển sang 16 nghề, bé Linh.
- Đọc đủ 9 phiếu, kể cả câu trả lời viết thường hoặc có biểu tượng; "Lập trình viên 👑 3".
- Gacha bằng `Space`: vòng sáng chạy, bấm thêm lúc đang quay không làm hỏng; dừng ở một nghề → "Mai này bé Linh sẽ là Giáo viên 📚 · 1 / 9 người đoán đúng: Bác Tâm".
- Lưu thẻ → album 1 thẻ.
- Danh sách 3 nghề vẫn quay đúng. Chưa có link: ô QR hiện hướng dẫn.
- Laptop 1366×657 vừa màn hình. Game 2, Game 3 vẫn chạy; không có lỗi console.

**Chưa kiểm tra được**: Google Form/Sheet thật (cần tài khoản Google của bạn).

**Bổ sung (17/12/2026)**: nút **⚡ Chép mã tạo Form tự động** trong Cài đặt. Mã Google Apps Script lấy sẵn tên bé + danh sách nghề hiện tại; dán vào script.new, bấm Chạy một lần là Google tự tạo Form (2 câu hỏi), tạo Sheet câu trả lời đã chia sẻ xem và in ra 2 link để dán vào Cài đặt. README mục 7 thêm cách nhanh này. Đã kiểm tra: mã chép ra hợp lệ (`node --check`), đủ 16 nghề và tên bé.


### 17/12/2026 — Giai đoạn 13: Mã QR tự tạo cho Game 1 ✅
**Yêu cầu**: chủ tiệc tự tạo Google Form, tự tạo mã QR và link. Duyệt: **tải ảnh QR của mình lên** để hiện trên máy chiếu; **bỏ phần hiện số phiếu**; **bỏ nút "Chép mã tạo Form tự động"**.
**Đã làm**
- Cài đặt → mục **"Mã QR · Game 1"**:
  - Nút **Chọn ảnh mã QR…** có xem trước và nút **Bỏ ảnh**. Ảnh lớn tự thu nhỏ còn 800px, vẽ không làm mịn nên mã vẫn sắc nét; lưu trong trình duyệt và có trong file sao lưu.
  - Ô **Link Form** (không bắt buộc) hiện thành chữ dưới mã QR.
  - Giữ nút "Chép danh sách nghề để dán vào Form".
- Game 1 hiện **ảnh QR đã tải lên**. Chưa có ảnh mà có link thì web tự vẽ QR từ link; chưa có gì thì hiện hướng dẫn.
- **Bỏ**:
  - Phần đọc Google Sheet, số phiếu trên từng ô, dòng "x người đã đoán", danh sách người đoán đúng. Màn công bố giờ ghi "Chúc mừng bé Linh! 🎉 Ai đoán đúng thì giơ tay nào!".
  - Nút tạo Form tự động.
  - Ô link Sheet.
  - `form.js` chỉ còn phần mã QR.
- Sửa thêm: chuyển màn hình thì bỏ con trỏ khỏi ô nhập ở màn cũ. Trước đó, gõ trong Cài đặt rồi chuyển sang Game 1 thì phím `Space` bị coi là đang gõ chữ.
- README mục 3 và **mục 7** viết lại: tự tạo Form, tạo QR, tải ảnh lên.

**Đã kiểm tra** (Edge headless, `file://`):
- Tải ảnh QR (1110px) lên → lưu, có xem trước, trạng thái "Đã có ảnh QR".
- Game 1 hiện đúng ảnh + link, không còn ô đếm phiếu.
- Gacha bằng `Space` → "Mai này bé Linh sẽ là Kỹ sư xây dựng 👷".
- Bỏ ảnh → web tự vẽ QR từ link.
- Gõ trong ô link rồi chuyển sang Game 1 → `Space` vẫn quay. Không có lỗi console.

### 17/12/2026 — Giai đoạn 14: Bộ bốc nghề 12 món + chấm người đoán trúng + video ✅
**Yêu cầu**: khách chỉ điền Form đoán; kết quả công bố bằng video bé Heo bốc quà; thưởng người đoán trúng, thống kê số khách trúng, người trúng nhanh nhất được 1 phần quà; danh sách nghề theo bộ bốc nghề thôi nôi (ảnh sản phẩm). Duyệt: giữ món 12 "Đồ chơi mô phỏng"; đọc câu trả lời bằng **Google Sheet**; không thêm ô tên gọi ở nhà; vòng sáng giữ lại nhưng **dừng đúng món đã chọn sẵn**; số người đoán từng món **chỉ hiện ở màn kết quả**; thứ tự công bố: **kết quả trước → video sau**.
**Đã làm**
- **Bộ bốc nghề 12 món** (`Món đồ | Nghề | biểu tượng`): Micro, Laptop, Ống nghe, Máy tính, Hộp màu, Kéo, Máy ảnh, Kính soi / gương, La bàn, Vợt đồ chơi, Túi vàng, Đồ chơi mô phỏng. Máy còn danh sách mẫu cũ (8 hoặc 16 nghề) tự chuyển sang bộ mới; danh sách tự sửa thì giữ nguyên.
- **Vẽ mới 7 bộ đồ** cho bé: kế toán (kính, máy tính bỏ túi), thời trang (mũ rộng vành, thước dây, kéo), nhiếp ảnh (mũ lưỡi trai ngược, máy ảnh), làm đẹp (nơ hồng, gương), khám phá (mũ thám hiểm, la bàn), thể thao (băng đô, vợt cầu lông), sở thích (bờm tai gấu, gấu bông); túi vàng cho kinh doanh.
- Ô trên màn hình: tên món to, nghề nhỏ bên dưới.
- **Cài đặt → Game 1** gồm 4 bước: ① ảnh QR + link Form + nút "Chép 12 lựa chọn để dán vào Form" (dạng `🎤 Micro – Ca sĩ / MC`); ② link Google Sheet câu trả lời + nút **Kiểm tra Sheet** (báo số câu trả lời, số lượt gửi trùng, số câu không khớp); ③ **🔒 Món bé đã bốc** (chọn sẵn, bí mật); ④ **video bé bốc quà** (lưu trong IndexedDB).
- **Công bố**: nút "🎁 Bé Linh chọn nghề gì?" → vòng sáng chạy rồi dừng đúng món đã chọn; trong lúc chạy web đọc Sheet. Chưa chọn món thì nút không chạy và có dòng nhắc.
- **Màn kết quả**: "Bé Linh đã bốc 🩺 Ống nghe · Mai này: Bác sĩ"; "🎉 5 / 9 khách đoán trúng"; bảng số người đoán từng món; danh sách người trúng theo giờ gửi; khung **🏆 Đoán trúng nhanh nhất** (người gửi Form sớm nhất trong số trúng, kèm giờ gửi, "nhận 1 phần quà") hiện sau một nhịp, có chuông + lấp lánh. Mỗi khách chỉ tính lượt gửi đầu tiên theo tên. Mất mạng thì vẫn hiện món bé bốc + thông báo + nút đọc lại.
- **Video**: nút "▶ Xem video bé bốc quà" (`Space`) phát toàn màn hình, tạm dừng nhạc nền; `Space` dừng/phát, `Esc` đóng, xem hết tự về màn kết quả.
- Thẻ kỷ niệm ghi "BỐC NGHỀ THÔI NÔI · Linh · Ống nghe 🩺 · Mai này: Bác sĩ".
- README mục 1, 2, 3, 5, 6 và **mục 7** viết lại (tạo Form, nối Sheet, chia sẻ, chọn món, chọn video).

**Đã kiểm tra** (Edge headless, `file://`, Sheet giả lập 11 câu trả lời):
- Danh sách 16 nghề cũ tự chuyển sang 12 món.
- Kiểm tra Sheet: "Đọc được 9 câu trả lời · 1 lượt gửi lại · 1 câu không khớp".
- `Space` → vòng sáng dừng đúng "Ống nghe". Kết quả: 5 / 9 trúng; nhanh nhất là người gửi sớm nhất dù nằm cuối Sheet; đếm đúng câu trả lời chỉ ghi "Bác sĩ"; lượt gửi lại bị bỏ.
- Video mở bằng `Space`, tạm dừng/phát bằng `Space`, `Esc` đóng, xem hết tự đóng.
- Lưu thẻ → album có thẻ mới. Sheet không đọc được → hiện thông báo lỗi và nút đọc lại.
- Màn laptop 1366×657 vừa khung. Không có lỗi console.

**Chưa kiểm tra được**: Google Sheet thật (cần tài khoản Google của bạn), video thật quay bằng điện thoại.

**Bổ sung (17/12/2026)**: gắn sẵn link Google Form của chủ tiệc (https://forms.gle/raLPjASoBs5F5WGaA) làm mặc định; máy nào chưa dán link Form sẽ tự dùng link này, Game 1 tự vẽ mã QR từ link nếu chưa tải ảnh QR. Đã đọc thử Form: tiêu đề "Bé Heo chọn nghề gì trong tương lai?", trang 1 có câu "Tên của bạn (Your name):" (bắt buộc), web nhận ra đúng cột tên này.

**Bổ sung (17/12/2026)**: chèn ảnh mã QR của chủ tiệc (hồng, khung mũi tên trái tim) vào `assets/img/qr-form.png`, làm mã QR mặc định của Game 1 (tải ảnh khác lên trong Cài đặt thì dùng ảnh đó; nút "Dùng lại ảnh có sẵn" để quay về). Ảnh có sẵn được phóng to 1,16 lần để cắt bớt lề trắng. Đã quét thử bằng thư viện đọc QR (jsQR): mã dẫn tới `https://q.me-qr.com/gpzme9us`, link này chuyển tiếp (302) tới đúng Google Form `forms.gle/raLPjASoBs5F5WGaA`.

**Bổ sung (17/12/2026)**: đổi sang link Form mới `https://forms.gle/A1Ln1f74NUHV1qYTA` và mã QR mới (đỏ hồng, khung bo góc, chùm tim treo bên dưới). Máy đang lưu link cũ tự chuyển sang link mới. Ảnh có sẵn giờ chỉ phóng 1,06 lần để không cắt mất khung và chùm tim. Đã quét thử: mã đọc được ở mọi cỡ (250–1000px), dẫn tới `q.me-qr.com/xzlhc5d0` → `forms.gle/A1Ln1f74NUHV1qYTA` → cùng Google Form "Bé Heo chọn nghề gì trong tương lai?".
### 17/12/2026 — Giai đoạn 15: Game 2 cây trang trí sẵn + vòng số cho từng bé ✅
**Yêu cầu**: 9 bé tham gia; cây trang trí sẵn một số món, chừa 9 chỗ trống. Bé lên máy chiếu chọn món và chỉ vị trí, chủ tiệc thao tác đưa món lên đúng điểm đó. Duyệt: số vòng **theo số bé trong Cài đặt**; vòng sáng **có số**; **15 món** có sẵn.
**Đã làm**
- Tự tính các chỗ treo trong thân cây (lưới so le 30 chỗ), chọn rải đều 15 chỗ cho đồ có sẵn + N vòng trống (N = số bé), vòng số cũng rải khắp cây (ngọn, hai bên, gốc), đánh số theo thứ tự đọc.
- Vòng trống: viền vàng nét đứt, phát sáng nhấp nháy, số to ở giữa; đang cầm món thì các vòng sáng mạnh hơn.
- Thao tác mới: **bấm món trên bảng** (sáng viền, phụ đề "Đang cầm …") → **bấm vòng số** hoặc **phím 1–9 (0 = 10)** → món bay từ bảng lên đúng vòng (đúng cỡ trên cây), "ting" + lấp lánh → chọn tên bé → quà rơi. Bấm lại món / `Esc` để bỏ cầm.
- Kéo thả vẫn dùng được: thả gần vòng nào thì hút vào vòng đó; thả chỗ khác thì món bay về bảng.
- Hoàn tác trả vòng số về trống. Kín hết vòng → nút Thắp sáng nhấp nháy. Thắp đèn thì ẩn các vòng số.
- Tên bé chuyển lên lớp riêng phía trên mọi món đồ, không bị món treo bên dưới che.
- README mục 1, 2, Game 2 và gợi ý trong Cài đặt cập nhật.

**Đã kiểm tra** (Edge headless, 9 bé):
- Cây có 15 món sẵn + vòng 1–9.
- Bấm Chuông → bấm vòng 5 → hỏi tên → treo đúng vòng 5.
- Phím `8` → vòng 8; `Esc` huỷ → vòng 8 trống lại.
- Bấm vòng khi chưa cầm món → nhắc.
- Treo đủ 9 → 9/9, nút Thắp sáng nhấp nháy; Hoàn tác → vòng 9 trống lại.
- Kéo Ngôi sao thả lệch gần vòng 4 → hút vào vòng 4; thả ngoài → về bảng.
- Thắp đèn → ẩn vòng số. Màn laptop 1366×657 vừa khung. Không có lỗi console.
### 17/12/2026 — Giai đoạn 16: Game 2 màn thắp đèn — cây ra chính giữa ✅
**Yêu cầu**: Treo quà xong → thắp đèn thì cây phóng to, ra chính giữa; "Merry Christmas" + mừng thôi nôi nằm dòng dưới cây; ông già Noel đi xe tuần lộc bay ngang phía trên. Duyệt: lời chúc **1 dòng**.
**Đã làm**
- Thắp đèn: cột bảng đồ trang trí rút khỏi bố cục, hàng tiêu đề + bộ đếm ẩn → cây có cả bề ngang, nằm chính giữa.
- Hiệu ứng: cây và đống quà **lướt từ trái ra giữa và đổi cỡ** trong ~1,1 giây, đèn + ngôi sao sáng sau 0,8 giây. Tắt đèn thì lướt ngược về chỗ cũ.
- Bố cục dọc: dải trên cho xe tuần lộc (bay ở 3vh, ngay trên ngôi sao, không bị cắt gạc) · cây + quà · dải dưới cho lời chúc "*Merry Christmas* · Chúc mừng thôi nôi bé …" (1 dòng, chữ Merry Christmas to hơn) nằm trên sàn gỗ.
- Nút "Tắt đèn cây thông" nhỏ, mờ ở góc phải dưới (Space vẫn bật/tắt).
- Quầng sáng ấm khi thắp đèn dời vào giữa màn.
- **Bổ sung — xếp hộp quà**: trước đây quà thứ 9 bị đẩy lên hàng 2 và tên bị hộp phía trước che. Nay tối đa 12 bé → 1 hàng; đông hơn → 2 hàng, hàng sau đặt hẳn lên trên (không chồng lấp). Chỗ xếp tính theo tổng số bé nên hàng luôn cân giữa gốc cây. Đã kiểm tra: 9 bé (1600×900) và 14 bé (1366×657) — 0 tên bị che, tâm đống quà trùng tâm cây cả lúc treo lẫn lúc thắp đèn; Hoàn tác gỡ đúng hộp cuối; không lỗi console.

**Đã kiểm tra** (Edge headless, 9 bé đã treo đủ):
- 1600×900: cây từ 591×709 ở trái → 556×667 chính giữa (tâm x = 800). Lời chúc 1 dòng dưới quà. Xe bay trên ngọn, không đè lời chúc.
- 1366×657: cây 388×466 → 399×479 (to hơn), vừa khung.
- Ảnh chụp giữa hiệu ứng: cây đang lướt, bảng mờ dần.
- Tắt đèn → về đúng bố cục cũ (cùng toạ độ). Tải lại trang khi đang thắp đèn → hiện thẳng bố cục giữa. Không có lỗi console.
## Việc cần làm trước ngày tiệc (người dùng)
1. Nhấp đúp `index.html` hoặc mở link online (chọn một cách và dùng cố định), nhập dữ liệu thật trong Cài đặt (tên bé, bé gái/bé trai, danh sách nghề, các bé, khách, giải thưởng) → Xuất file sao lưu.
2. Game 1 (README mục 7): tạo Google Form (Tên + "Bé sẽ bốc món gì?" với 12 lựa chọn chép từ Cài đặt), tạo ảnh QR và tải lên; nối Form với Google Sheet, chia sẻ "Người xem", dán link và bấm Kiểm tra Sheet; chọn món bé đã bốc và video. Lấy 1–2 điện thoại gửi thử, rồi xoá câu trả lời thử.
3. Thử trên máy chiếu/TV thật: bấm `F` toàn màn hình, kiểm tra màu, cỡ chữ và âm lượng.
4. Nhập đúng **9 tên bé** trong Cài đặt (số bé = số vòng trống trên cây Game 2).
5. Chạy thử xong → Cài đặt → Làm lại từ đầu (xoá album thẻ, cây thông, bốc thăm).

