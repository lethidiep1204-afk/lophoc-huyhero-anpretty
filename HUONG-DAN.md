# LophocHuyhero-Anpretty — Hướng dẫn sử dụng bản web độc lập

Sổ tay tự học THCS lớp 6–9: Khoa học tự nhiên, Toán (Số và Đại số), Tiếng Anh.
Phiên bản học liệu: 1.13 — 30/11/2026 (Gia sư AI Gemini đã bật; Má mở sổ tay của con không cần mật khẩu; thang leo nâng cao đủ Toán, KHTN, Tiếng Anh lớp 6, 7; huy hiệu mới) (giao diện sổ tay, có tài khoản, thưởng sao, Má nhắc ôn, ôn ngắt quãng; 59 chủ đề lớp 6, 7, 8; lớp 6 đủ chương trình; lớp 7 đủ KHTN, Toán Số và Đại số, Tiếng Anh Unit 1–12).

**Lớp 6 (mới):** 17 chủ đề — Toán 5 (Chương I, II, III, VI, VII), KHTN 7 (Chương II, IV, V, VII, VIII, IX), Tiếng Anh 5 (Unit 1–4). Câu hỏi do nhóm biên soạn tự soạn (loại C). Căn cứ kiến thức đối chiếu theo **mục lục sách giáo viên** lớp 6 (Toán, KHTN) và phần **Objectives** của Unit trong SGV Tiếng Anh 6 — số trang ghi là trang SGV, chưa đối chiếu số trang SGK học sinh. Đợt 28/11/2026 đã thêm KHTN Chương I, III, VI, X và Tiếng Anh Unit 5–12 (đối chiếu Objectives từng Unit trong SGV) → lớp 6 đủ 29 chủ đề.

## 1. Trong thư mục có gì

| Tệp | Dùng để |
|---|---|
| `index.html` | Giao diện website. Không cần sửa. |
| `hoc-lieu.js` | **Toàn bộ học liệu**: bài giảng, câu hỏi, đáp án, gợi ý, nguồn. Giáo viên chỉ sửa tệp này. |
| `sw.js` | Cho phép dùng khi mất mạng (chỉ khi đã đưa lên web https). |
| `manifest.webmanifest`, `icon.svg`, `icon-192.png`, `icon-512.png` | Biểu tượng, cho phép "Thêm vào màn hình chính" trên điện thoại. |
| `may-chu-ai/worker.js` | (Tùy chọn) Máy chủ trung gian để bật "Hỏi AI tự do". |
| `HUONG-DAN.md` | Tệp này. |

Ngoài thư mục còn có **`LophocHuyhero-Anpretty-1-tep.html`**: bản gộp mọi thứ vào một tệp, tiện gửi qua Zalo, email hoặc USB. Học sinh chỉ cần mở tệp này bằng trình duyệt.

## 2. Mở trên máy (không cần mạng, không cần cài đặt)

1. Giải nén tệp `.zip`.
2. Mở thư mục `LophocHuyhero-Anpretty`, nháy đúp `index.html` (Chrome, Edge, Firefox, Safari đều được).
3. Tiến độ (bài đang học, câu đang làm, lần làm đầu, các lần sửa, câu cần ôn) được lưu **trong trình duyệt của máy đó**. Đổi máy hoặc xóa dữ liệu trình duyệt thì tiến độ bắt đầu lại.

Khi không có mạng, trang dùng phông chữ hệ thống thay cho Be Vietnam Pro; mọi chức năng vẫn chạy.

## 2b. Thành viên học và thống kê cho Má

- Khi mở web, màn hình đầu tiên là **"Ai đang học hôm nay?"** với hai thành viên **Huyhero** và **Anpretty**. Con phải chọn đúng tên mình mới vào được phần chọn lớp và học bài. Nút 👤 ở góc trên dùng để đổi người học.
- Mỗi con có sổ tiến độ riêng: bài đang học, câu đã làm, lần làm đầu, các lần sửa, câu cần ôn.
- Mục **"Má Điệp yêu con"** cho xem từng con: số câu đã làm, tỉ lệ đúng ngay lần đầu, số câu tự sửa đúng, câu còn sai, số lần xin gợi ý, lần học gần nhất; **những vấn đề nên ôn luyện thêm**; lỗi con hay mắc; kết quả theo chủ đề; các câu còn sai; hoạt động gần đây.
- Tiến độ được lưu **trong trình duyệt của từng máy**. Nếu con học trên máy khác máy của Má: ở trang chủ, con mở **"Gửi kết quả cho Má"**, bấm **"Sao chép mã"** (hoặc "Tải tệp kết quả") và gửi cho Má. Má mở "Má Điệp yêu con" › **"Nhận kết quả của con từ máy khác"**, dán mã (hoặc chọn tệp) rồi bấm **"Nhận kết quả"**.
- Thêm hoặc đổi tên thành viên: sửa `thanhVien: ['Huyhero', 'Anpretty']` trong `caiDat` của `hoc-lieu.js`.
- Không có mật khẩu: con nào cũng có thể bấm tên bạn kia. Nếu cần, nhắc các con chọn đúng tên.

## 3. Đưa lên web miễn phí

Chọn một trong ba cách. Điều khoản gói miễn phí có thể thay đổi, hãy kiểm tra trên trang của dịch vụ.

**Netlify Drop (nhanh nhất):** vào trang Netlify Drop, kéo thả cả thư mục `LophocHuyhero-Anpretty` vào, nhận liên kết. Tạo tài khoản miễn phí để giữ trang lâu dài và đổi tên miền con.

**Cloudflare Pages:** tạo dự án Pages, chọn "Upload assets" (tải tệp trực tiếp), kéo thả thư mục.

**GitHub Pages:** tạo kho (repository) công khai, tải mọi tệp trong thư mục lên (giữ nguyên cấu trúc), vào Settings → Pages → chọn nhánh `main`, thư mục `/ (root)`.

Sau khi có liên kết `https://…`: học sinh mở một lần khi có mạng, sau đó vẫn dùng được khi mất mạng. Trên điện thoại có thể chọn "Thêm vào màn hình chính".

**Mỗi lần cập nhật học liệu trên web:** sửa `hoc-lieu.js`; mở `sw.js` và tăng số phiên bản (ví dụ `lophoc-v2` → `lophoc-v3`); mở `index.html`, tìm `hoc-lieu.js?v=` và đổi chuỗi phía sau thành bất kì chữ mới nào (ví dụ `?v=2026-12-01`). Tải cả ba tệp lên. Nếu chỉ sửa `hoc-lieu.js`, trang vẫn cập nhật nhưng có thể chậm tới khoảng 10 phút.

## 4. Thêm, sửa câu hỏi

Mở `hoc-lieu.js` bằng Notepad, Notepad++ hoặc VS Code (lưu dạng UTF-8).

- Mỗi chủ đề là một khối `const … = { id, lop, mon, phanMon, ten, kienThucTruoc, yeuCauCanDat, bai, cauHoi: [ … ] }`.
- Mỗi câu hỏi nằm trong mảng `cauHoi`. Mẫu đầy đủ có trong trang web, mục **Má Điệp yêu con → Thêm câu hỏi** (có nút sao chép).
- Dạng câu (`loai`): `so` (nhập số), `chon1` (một đáp án), `chonNhieu` (nhiều đáp án — ghi rõ "Chọn TẤT CẢ" trong đề), `chu` (nhập chữ), `mo` (câu mở, chấm theo tiêu chí).
- Mức (`muc`): `co-ban`, `van-dung`, `nang-cao`, kèm `liDoMuc` nêu lí do xếp mức.
- Phân số trong đề: `F(1, 2)`.
- Muốn có câu luyện lại sau khi sửa đúng: thêm `tuongTu: { … }` cùng cấu trúc, `id` kết thúc bằng `-TT`.
- Để một chủ đề mới xuất hiện: thêm khối vào `chuDe: [ … ]` và ghi `id` của nó vào cột thứ ba trong `danhMuc` (ví dụ `['Số và Đại số', 'Số thực', 'toan7-so-thuc']`).

Sau khi lưu, tải lại trang và xem **Má Điệp yêu con → Kiểm tra dữ liệu tự động**. Trang báo thiếu trường, sai cấu trúc, câu một đáp án có hai đáp án đúng, chủ đề thiếu mức…

### Sửa đáp án

- `so`: sửa `dapAn` (số hoặc `'a/b'`), `saiSo` nếu cho phép làm tròn. Lỗi thường gặp: `loi: [{ gt, nhan, phanHoi }]`. Dùng nhãn "Lỗi đổi đơn vị" hoặc "Lỗi dùng công thức" để học sinh biết nguyên nhân.
- `chon1`, `chonNhieu`: đặt `dung: true` ở phương án đúng; mỗi phương án sai nên có `phanHoi`.
- `chu`: liệt kê mọi cách viết đúng trong `chapNhan` (không phân biệt hoa thường, dấu câu). Tiếng Việt thêm `boDau: true` để chấp nhận gõ không dấu.

## 5. Cập nhật nguồn

Hiện có **60/120 câu đã đối chiếu SGK**: 36 câu KHTN 7 (Bài 2, 8, 22 — SGK KHTN 7 Kết nối tri thức, ISBN 978-604-0-30713-2; vị trí ghi trong khối `DC_KHTN7`) và 24 câu Toán 8 (Chương I, II — SGK Toán 8 tập một Kết nối tri thức, bản PDF có dấu "Bản mẫu"; vị trí ghi trong từng câu, hàm `sgk8`). 2 câu là loại B (phỏng theo). 60 câu Toán 7 và Tiếng Anh 7 vẫn "Chờ đối chiếu tài liệu" vì thư mục Drive chưa có SGK Toán 7, Tiếng Anh 7. Giáo viên chưa duyệt câu nào. Với câu khác, sau khi mở sách và đối chiếu:

1. Thay `nguon: tuSoan(…)` bằng đối tượng nguồn đầy đủ (mẫu A/B có trong trang, mục **Cập nhật nguồn**). Chỉ ghi trang, số bài khi đã thấy trong sách.
2. Đổi `kiemTra.doiChieuNguon` thành `'da-doi-chieu'` và `giaoVienDuyet` thành `true`.
3. Câu tự chuyển sang "Ngân hàng đã xác minh" trong bảng kiểm kê.

## 6. Gia sư AI "Hỏi AI tự do" (đã bật từ 29/11/2026)

- Trên trang GitHub của Má, nút **Hỏi AI tự do** dùng Gemini qua **Firebase AI Logic** trong dự án Firebase `lophoc-huyhero-anpretty` (gói miễn phí Spark). Không có khoá bí mật nào trong mã.
- **App Check** (reCAPTCHA / Fraud Defense, khoá trang web `lophoc-web-appcheck`) chỉ cho trang `lethidiep1204-afk.github.io` gọi AI, người lạ không dùng chùa được.
- Mỗi máy hỏi tối đa **40 câu/ngày**. Gia sư chỉ gợi ý từng bước, **không đưa đáp số** khi con chưa làm đúng; nếu AI lỡ nói đáp số, trang tự che bằng ▢.
- Đổi mô hình hoặc số câu/ngày: sửa `AI_CFG` trong `index.html` (`model`, `duPhong`, `moiNgay`).
- Khi hết hạn mức hoặc mất mạng, trang tự chuyển về **Trợ giúp theo bài học** và giữ nguyên bài làm.
- Xem lượt dùng: Console Firebase → AI Logic. Tắt AI: Console Firebase → AI Logic → tắt API.

## 7. Lưu ý trước khi giao cho học sinh

- Đáp án đã được giải lại và kiểm thử tự động (572/572 phép kiểm tra đạt). 60 câu (KHTN 7, Toán 8) đã đối chiếu SGK; 60 câu Toán 7, Tiếng Anh 7 chưa. **Giáo viên chưa duyệt** câu nào.
- Các chủ đề ghi "Đang biên soạn" chỉ là tên dự kiến theo mạch nội dung, chưa đối chiếu số bài, Unit hay trang.
- Tài liệu cần để hoàn tất đối chiếu: xem mục **Má Điệp yêu con → Tài liệu cần bổ sung** trên trang.


## Tài khoản và kết quả tự cập nhật (từ 28/11/2026)
- Mỗi con đăng nhập bằng **tên + mật khẩu** do Má tạo (Firebase → Authentication → Utilisateurs). E-mail đăng nhập nội bộ: `huyhero@lophoc-huyhero-anpretty.web.app`, `anpretty@lophoc-huyhero-anpretty.web.app`.
- Quên/đổi mật khẩu của con: vào https://console.firebase.google.com/project/lophoc-huyhero-anpretty/authentication/users → bấm ⋮ ở dòng của con → "Réinitialiser le mot de passe" hoặc xóa rồi tạo lại (kết quả học không mất).
- Má vào mục **"Má Điệp yêu con"** → **Đăng nhập bằng Google** (tài khoản lethidiep1204@gmail.com) để xem kết quả của hai con, tự cập nhật.
- Mất mạng: con vẫn học được, kết quả lưu trên máy và tự gửi khi có mạng.
- Dịch vụ: Firebase gói Spark (miễn phí), dự án `lophoc-huyhero-anpretty`. Quy tắc bảo mật: chỉ Má đọc được kết quả của cả hai con; mỗi con chỉ đọc/ghi sổ của mình.


## Bản 29/11/2026: giao diện sổ tay, khóa trang Má, giao bài, ôn ngắt quãng, ảnh hai con
- **Giao diện sổ tay giấy kẻ**: Huyhero màu xanh lá 🦖, Anpretty màu cam đào 🐰; mỗi ngày có một lời nhắn của Má (20 câu mẫu mỗi con, đổi theo ngày, kèm nhắc theo kết quả học).
- **Trang "Má Điệp yêu con" đã khóa**: chỉ mở khi Má đăng nhập Google (lethidiep1204@gmail.com). Bảng đáp án, nút xóa tiến độ chỉ hiện với Má.
- **Đáp án được mã hóa** trong tệp `hoc-lieu.js` đăng lên web (con mở mã nguồn không đọc lướt được). Bản dễ đọc để sửa/thêm câu: `ma-nguon/hoc-lieu-goc.js` — **chỉ có trong tệp zip, không đưa lên GitHub**. Lưu ý: các bản cũ trước 29/11 vẫn còn trong lịch sử của kho GitHub.
- **Má giao bài** (ngay trên điện thoại, mục "📌 Giao bài cho con"): giao chủ đề có sẵn kèm hạn, hoặc tự soạn câu trắc nghiệm / điền số / điền từ. Con thấy ngay ở trang chủ, mục "Bài Má giao"; Má thấy con đã làm đến đâu.
- **Ôn lỗi ngắt quãng**: câu con làm sai lần đầu được hẹn ôn lại sau 1 → 3 → 7 ngày; trang chủ hiện "Ôn lại hôm nay: N câu". Đúng đủ 3 lần là "đã thuộc".
- **Ảnh hai con (riêng tư)**: Má đổi ảnh ở mục "🖼 Ảnh của hai con". Ảnh lưu trên Firebase, chỉ hiện khi đã đăng nhập; người ngoài mở web không thấy.
- **Chống kẹt màn hình chờ**: quá 8 giây sổ tay chưa mở thì hiện lời nhắn và nút "Thử lại".
- Quy tắc bảo mật Firebase (29/11): `tienDo` (kết quả), `giaoBai` (bài giao, chỉ Má ghi), `giaDinh` (ảnh, chỉ Má ghi; chỉ người trong nhà đọc).


## Bản 1.12 — 29/11/2026: Thang leo đợt 3 — Tiếng Anh 6, 7 (hoàn tất)

Thêm thang leo cho 23 chủ đề Tiếng Anh lớp 6, 7. Tổng cộng 69 bài mới, mỗi bài kèm một câu tương tự.

Ba bậc của thang Tiếng Anh:
- ① Tình huống thực tế: điền dạng đúng, ví dụ tin nhắn của Huyhero, công thức làm bánh của Anpretty, biển báo bể bơi.
- ② Viết đoạn 40–80 từ: máy dò độ dài và cấu trúc ngữ pháp (số lần dùng some/any, will, although…), đồng thời cảnh báo lỗi hay gặp như "he play", "more bigger", "If … will".
- ③ Thử thách: viết lại câu, đặt câu hỏi, tìm và sửa lỗi. Máy chỉ ra lỗi cụ thể, ví dụ "didn't went", "Although … but".

Tổng cả ba đợt: 171 bài thang leo cho 57 chủ đề lớp 6, 7.

## Bản 1.11 — 29/11/2026: Thang leo đợt 2 — KHTN 6, 7

Thêm thang leo 3 bậc cho cả 25 chủ đề KHTN lớp 6, 7. Tổng cộng 75 bài mới, mỗi bài kèm một câu tương tự.

Các tình huống trong bài:
- Huyhero: sân bóng, tia chớp khi đá bóng, nam châm, khủng long đồ chơi.
- Anpretty: cân bột làm bánh, gương soi, vẹt học nói, giàn bí, khăn len.
- Chung: bình gas, ruộng muối, an toàn giao thông.

Số bài, số trang ghi theo mục lục đã đối chiếu:
- Lớp 6: SGV KHTN 6.
- Lớp 7: SGK KHTN 7.

Đợt sau: Tiếng Anh 6, 7.

## Bản 1.10 — 29/11/2026: Thang leo nâng cao (đợt 1: Toán 6, 7), huy hiệu mới

**Thang leo 🪜**
- 9 chủ đề Toán lớp 6, 7, mỗi chủ đề có 3 bậc: ① bài thực tế, ② bài tự luận nhiều bước, ③ bài thử thách.
- Bậc trên tự mở khi con làm đúng bậc dưới (bài tự luận: khi con bấm "Em đã tự đối chiếu xong").
- Mỗi câu có 3 gợi ý tăng dần, không lộ đáp số, và có câu tương tự với dữ kiện mới.
- Trong chủ đề, bấm nút "🪜 Thang leo" để vào thang.

**Tự luận**
- Máy chấm sơ bộ theo ý chính (dò các con số, từ khoá), con tự đối chiếu với bài tham khảo.
- Má đọc bài con viết ở mục "📝 Bài tự luận con viết gần đây" trên trang Má.

**Sao và huy hiệu**
- Mỗi bậc làm đúng được thêm 1, 2 hoặc 3 sao. Bài tự luận được +2 sao. Leo hết thang một chủ đề được +5 sao.
- Thêm 5 huy hiệu mới, tên riêng theo sở thích từng con:
  - Huyhero: Thợ săn hoá thạch, Kì thủ chiến thuật, Cú sút thành bàn, Khủng long vượt núi lửa, Cúp vô địch.
  - Anpretty: Đầu bếp tí hon, Vẹt kể chuyện, Khăn len đầu tay, Vẹt bay qua cầu vồng, Bánh kem năm tầng.

**Nguồn**
- Toán 7: số bài, số trang đã đối chiếu với SGK Toán 7 tập một, tập hai (bản PDF Má gửi).

**Gia sư AI**
- Đã có mã Worker và hướng dẫn trong thư mục `tro-li-ai`. Sau khi Má tạo Worker, em gắn địa chỉ vào web.
- AI có lưới an toàn: tự che đáp số nếu lỡ nói ra.

## Bản 1.9.3 — 29/11/2026: đối chiếu nguồn lớp 6, 7

Toàn bộ câu hỏi lớp 6 và lớp 7 nay đều có trạng thái "Đã đối chiếu nguồn":
- Lớp 6 (29 chủ đề): theo mục lục sách giáo viên Toán 6, KHTN 6, Tiếng Anh 6 (bộ Kết nối tri thức, bản PDF trong Drive) — số trang là trang SGV.
- KHTN 7 (14 chủ đề): theo SGK KHTN 7 (bản PDF trong Drive), có số bài, số trang.
- Toán 7 (4 chủ đề) và Tiếng Anh 7 (10 chủ đề): mới bổ sung số bài/Unit và số trang theo mục lục SGK đăng trên trang tra cứu (giaokhoaonline.com, vietjack.com, zim.vn), vì Drive chưa có hai cuốn sách này. Khi có SGK giấy hoặc PDF, Má có thể mở lại để soát.
  Ví dụ: Tỉ lệ thức → Toán 7 tập hai, Chương VI, Bài 20–23, trang 4–21; Mạo từ → Tiếng Anh 7, Unit 12, A Closer Look 2, trang 127–128.

## Bản 1.9.2 — 29/11/2026: băng hình nền trang chủ

Đầu trang chủ có băng tranh Má chọn (khủng long, cờ vua bên trái; vẹt, đan len, bánh bên phải), lời chào nằm giữa. Trên điện thoại, tranh hiện đủ ở trên, lời chào nằm ngay dưới.
Đổi tranh: thay tệp nen-trang-chu.webp (giữ đúng tên, tỉ lệ khoảng 5 : 2, phần giữa nên trống).

## Bản 1.9.1 — 29/11/2026 tối: rà soát kiến thức lớp 6 và lớp 7

Đã đọc lại toàn bộ câu hỏi, đáp án, lời giải của toàn bộ chủ đề lớp 6 và 7. Sửa:
- Tiếng Anh 6, So sánh hơn: thêm lưu ý một số tính từ 2 âm tiết vẫn thêm -er (narrow → narrower, quiet → quieter…); câu TA6C-05 đổi ví dụ sai thành "more wide" (đúng là wider) cho khỏi gây tranh cãi.
- Tiếng Anh 6, giới từ (TA6B-05-TT): câu (2) đổi thành "a lamp in the desk" để lỗi rõ ràng (đúng: on the desk).
- Tiếng Anh 6, câu điều kiện (TA6L-05): câu (5) đổi thành "If it rain, we will stay at home" (đúng: rains), vì câu cũ "If it rains, we stay at home" vẫn đúng ngữ pháp.
- Toán 7 (4 chủ đề) và Tiếng Anh 7 Unit 1: bổ sung tên chương/bài SGK còn thiếu.
Các chủ đề còn lại: kiến thức, đáp án, phép tính đều đúng.

## Bản 1.9 — 29/11/2026 chiều: thưởng sao, trang trí theo sở thích, Má nhắc ôn lỗi
- **Hũ sao ⭐**: đúng ngay lần đầu ⭐⭐⭐; tự sửa đúng ⭐; câu nâng cao +⭐⭐; đúng hết một chủ đề +10⭐; ôn đúng câu đến hạn ⭐⭐; ôn xong một lượt Má nhắc +5⭐; mỗi ngày giữ chuỗi học +2⭐. Mỗi câu chỉ tính một lần; sao được tính lại từ bài làm nên con không tự cộng được.
- **Sổ huy hiệu** (13 huy hiệu). Huyhero: Trứng khủng long → Khủng long con → Kiện tướng cờ vua → Vua phá lưới → Bạo chúa T-Rex. Anpretty: Trứng vẹt nhỏ → Vẹt con biết nói → Thợ làm bánh nhí → Nghệ nhân đan len → Đại bánh kem.
- **Quà đổi sao**: Má đặt quà ở trang Má (mục "⭐ Sao và quà"); con bấm "Xin đổi quà"; Má "Đồng ý" thì sao được trừ.
- **Trang trí theo sở thích**: Huyhero 🦖 khủng long · ♟️ cờ vua · ⚽ bóng đá; Anpretty 🦜 vẹt · 🧁 làm bánh · 🧶 đan len.
- **Con tự học, Má không giao bài.** Má chỉ theo dõi và dùng mục "🔁 Nhắc con ôn lỗi": chọn câu con từng làm sai → "Nhắc con ôn". Con thấy ở trang chủ và trang Ôn lỗi; ôn đúng thì Má thấy ngay.
- Quy tắc Firebase thêm: `qua` (chỉ Má ghi), `doiQua` (con chỉ tạo đơn xin của mình; chỉ Má duyệt).

## Bản 1.13 — 30/11/2026: Gia sư AI và sổ tay cho Má

- **Gia sư AI Gemini đã chạy** trên trang thật (xem mục 6).
- **Má mở sổ tay của con không cần mật khẩu:** Má đăng nhập Google ở Góc Má, bấm "📒 Mở sổ tay của Huyhero/Anpretty" (hoặc bấm tên con ở màn hình chọn người học). Thanh vàng trên đầu trang báo Má đang xem; kết quả của con tự cập nhật khi con làm bài.
- Má bấm làm thử bài trong sổ tay con thì **không ghi vào kết quả của con** (không lưu trên máy, không gửi lên mạng).
- Nút **📘 Bài cũ** trong phần Luyện của mỗi bài: chỉ hiện các câu có từ trước, không lẫn Thang leo.
- Mọi bài cũ giữ nguyên, chỉ thêm: Toán 66 → 93 câu, KHTN 150 → 225 câu, Tiếng Anh 138 → 207 câu, không mất câu nào. Bài con đã làm và chưa làm vẫn lưu đủ (mã câu không đổi).

## Bản 1.14 — 30/11/2026: Góc bé ANNhiênCUTE (lớp 1)

- Thêm bé **ANNhiênCUTE** (6 tuổi, lớp 1): màu hồng, gấu bông 🧸. Bé có tài khoản riêng: `annhiencute@lophoc-huyhero-anpretty.web.app` (Má đặt mật khẩu trong Firebase → Authentication).
- **Góc của bé**: chữ to, câu ngắn, nút **🔊 Nghe** để máy đọc câu hỏi (tiếng Việt, tiếng Anh). Sai thì có gợi ý; sai 3 lần mới xem đáp án. Làm đúng được gấu bông 🧸 và sao ⭐.
- **Toán 1** (12 bài): số 0–10, so sánh, mấy và mấy, hình phẳng, cộng trừ phạm vi 10; số đến 100, so sánh số có hai chữ số, cộng trừ không nhớ phạm vi 100.
- **Tiếng Việt 1** (4 bài): chữ cái, dấu thanh, ghép tiếng, đọc từ chọn hình.
- **Thơ và truyện** (9 bài): đồng dao, ca dao xưa (Cái Bống, Công cha như núi Thái Sơn, Dung dăng dung dẻ, Con mèo mà trèo cây cau, Anh em như thể tay chân, Ai ơi bưng bát cơm đầy) và truyện ngắn (Rùa và Thỏ, Kiến và Bồ Câu, Chú gấu bông biết chia sẻ). Bé bấm từng câu thơ để nghe đọc.
- **Tiếng Anh 1** (Unit 1–4).
- Kết quả của bé hiện ở Góc Má như hai anh chị.
- Học liệu lớp 1 nằm trong `hoc-lieu.js`, khối `LOP1`. Thêm câu: chép một dòng `B(...)` rồi sửa.

### Giọng đọc 🔊 cho bé (30/11/2026)
- Trang tự chọn **giọng nữ tiếng Việt** (Hoài My trên Edge, Linh trên iPhone, giọng Google trên Android), đọc chậm, nhẹ. Không còn đọc tiếng Việt bằng giọng Tây.
- **Máy tính Windows:** mở trang bằng **Microsoft Edge** (Chrome trên Windows không có giọng tiếng Việt).
- **Android:** Cài đặt → Quản lý chung → Ngôn ngữ → Chuyển văn bản thành giọng nói → Google → Cài đặt dữ liệu giọng nói → Tiếng Việt → chọn giọng nữ.
- **iPhone, iPad:** Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Việt → tải giọng Linh.
- Tiếng Anh đọc bằng **giọng Anh – Anh (UK)**, ưu tiên giọng nữ (Google UK English Female trên Chrome, Sonia/Libby trên Edge).
- **Giọng Gemini** (01/12/2026): máy nào không có giọng tiếng Việt (như Chrome trên Windows) thì trang tự đọc bằng giọng nữ Gemini (mặc định Leda – trẻ trung; đổi được Zephyr, Aoede, Kore). Lần đầu mỗi câu mất vài giây để tạo, sau đó lưu trên máy nên đọc ngay. Trang **chuẩn bị trước** câu đang làm, câu kế tiếp, bài thơ và các lời khen nên khi bé bấm 🔊 thường đọc ngay. Mỗi máy tối đa 300 câu mới/ngày.
- **Kiểu giọng** (01/12/2026): 🧸 Dễ thương (mặc định, giọng cao và chậm), 🌸 Nhẹ nhàng, 🙂 Bình thường; nếu máy có nhiều giọng tiếng Việt thì chọn được giọng. Lựa chọn lưu trên từng máy.
- Ở Góc của bé có mục **🔊 Giọng đọc** để xem máy đang dùng giọng nào và bấm **Nghe thử**.

## Bản 1.15 — 30/11/2026: 30 huy hiệu, bài tập bổ sung Toán 6, 7 (đợt 1)

- **30 huy hiệu** (thêm 12), mỗi con có tên riêng theo sở thích:
  - Học đều: 14, 21, 30 ngày liền.
  - Làm đúng: 100, 200, 300, 500 câu.
  - Ôn lỗi: tự sửa đúng 30, 50 câu sai.
  - Xong trọn 1, 2, 3 môn của lớp mình.
- **Toán 6, 7:** mỗi chủ đề thêm 4 câu (trắc nghiệm, bài thực tế, tự luận ngắn, nâng cao), có câu luyện lại tương tự: Toán 93 → 129 câu.
- Nút **✨ Bài mới** lọc riêng các câu vừa thêm; nút **📘 Bài cũ** vẫn chỉ hiện câu có từ đầu.
- Sao "hoàn thành chủ đề" con đã có được giữ nguyên (không tính các câu mới thêm), không bị mất sao.
- **KHTN 6, 7 (đợt 2):** mỗi chủ đề thêm 3 câu (trắc nghiệm, tình huống thực tế, nâng cao chọn nhiều ý hoặc tính toán), có câu luyện lại: KHTN 225 → 300 câu.
- **Tiếng Anh 6, 7 (đợt 3):** mỗi chủ đề thêm 3 câu (trắc nghiệm, điền từ, chọn tất cả câu đúng), có câu luyện lại: Tiếng Anh 207 → 276 câu.
- Tổng cộng lớp 6, 7 thêm 180 câu (Toán 36, KHTN 75, Tiếng Anh 69), không bớt câu cũ nào.

## Bản 1.16 — 🎬 Thử tài lồng tiếng (01/12/2026)
- Trong môn **Tiếng Anh** của mỗi con có thẻ **🎬 Thử tài lồng tiếng**: 5 cảnh hoạt hình ngắn cho mỗi con (trang tự vẽ, nhân vật riêng của nhà mình).
  - ANNhiênCUTE: chào hỏi, cảm ơn, xin lỗi, chia sẻ, tạm biệt (câu rất ngắn).
  - Huyhero, Anpretty: hội thoại đời sống ngoài SGK (giữ công viên sạch, bạn mới, nhận lỗi, chơi đẹp, tiết kiệm nước / nướng bánh tặng bà, tặng khăn len, thư viện, tái chế, chỉ đường).
- Con bấm ▶ Xem mẫu → 🎤 Lồng tiếng (đếm 3-2-1, nói theo phụ đề) → ▶ Nghe lại → 📤 Gửi Má. Gửi được **+1 ⭐**.
- Má vào **Góc Má → 🎬 Bài lồng tiếng của các con**: bấm ▶ Nghe, rồi bấm 1–5 ⭐ để thưởng thêm.
- Cần đăng nhập mới gửi được; bản thu chỉ người trong nhà đã đăng nhập nghe được.
- Sửa lỗi chấm: câu điền từ, nếu con chép lại cả câu có điền đúng từ (ví dụ "My town is noisier than Anpretty's village.") thì được tính đúng.

## Bản 1.17 — 📝 Yêu cầu rõ ràng cho từng câu + rà soát đáp án (01/12/2026)
- Mọi câu luyện tập có khung vàng "📝 Yêu cầu" ngay trên ô trả lời, nói rõ cách làm theo dạng bài: chọn 1 đáp án / chọn tất cả đáp án đúng / chỉ nhập số / gõ từ cần điền (khoảng mấy từ) / viết cả câu hoàn chỉnh / bài tự luận.
- Câu tiếng Anh: thêm dòng "📝 Task" (yêu cầu bằng tiếng Anh) và dòng "🔤 Lệnh đề nghĩa là…" dịch lệnh đề sang tiếng Việt.
- Góc bé: thêm dòng "👆 Con bấm chọn 1 đáp án nhé!".
- Câu viết lại bắt đầu bằng từ cho sẵn: con gõ cả câu hay chỉ gõ phần còn lại đều được tính đúng.
- Rà soát toàn bộ 1 596 câu (kể cả câu tương tự và bài mẫu tự luận). Đã sửa:
  - Bài ca dao "Con mèo mà trèo cây cau" (góc bé): "đi chợ đường xa", "giỗ cha chú mèo"; đáp án câu 3 là "Đi chợ đường xa".
  - Câu TA7B-02-TT: bỏ phương án "brought" (cũng hợp nghĩa), thêm gợi ý (buy) để chỉ còn một đáp án đúng.

## Bản 1.18 — 🎞️ Lồng tiếng phim kinh điển + 20 bài thơ, truyện cho bé (01/12/2026)
- Thử tài lồng tiếng: thêm mục "🎞️ Phim kinh điển", mỗi con 20 đoạn phim câm nổi tiếng đã hết bản quyền, phát trực tiếp từ Wikimedia Commons (cần có mạng). Lời thoại tiếng Anh do trang tự viết theo trình độ từng con.
  - ANNhiênCUTE: mèo Felix (đi bơi, xứ đồ chơi, đi vòng quanh thế giới, lên vũ trụ) và khủng long Gertie; câu 2–4 từ.
  - Huyhero: khủng long Gertie (1914), Gertie đi du lịch (1921), Felix chơi bóng chày, xem bóng đá, bay vào vũ trụ.
  - Anpretty: Charlie Chaplin – The Kid (1921, hai bố con làm bữa sáng), The Gold Rush (1925, tiệc năm mới, điệu nhảy bánh mì), The Circus (1928, chia sẻ bữa ăn).
  - Chỉ chọn các đoạn vui, nhẹ nhàng; đã bỏ các phim, đoạn có cảnh đánh nhau, đáng sợ hoặc hình ảnh không phù hợp.
- Góc bé – Thơ và truyện: thêm 20 bài (10 ca dao, đồng dao; 10 truyện cổ tích, ngụ ngôn kể lại ngắn), mỗi bài 3 câu hỏi.

## Bản 1.19 — 🔊 Giọng đọc cho bé An Nhiên (01/12/2026)
- Thêm nút 🔊 ở mọi chỗ bé cần nghe: từng đáp án có chữ, lời giải sau khi làm, gợi ý khi làm sai, lời chào ở trang chủ, nghĩa tiếng Việt trong phần lồng tiếng.
- 🎙️ Giọng thu sẵn: Góc Má → "Giọng đọc thu sẵn cho bé" → bấm "Thu các câu còn thiếu". Trang thu giọng cô Leda (Gemini) cho khoảng 1 140 câu của Góc bé và lưu lên Firebase; từ đó bé bấm 🔊 là nghe ngay trên mọi máy. Bấm lại nhiều lần được, chỉ thu câu còn thiếu.
  - Cần bật gói trả phí (Blaze) cho dự án Firebase: gói miễn phí của Gemini chỉ cho khoảng 10 câu mỗi ngày.
- Máy tính Windows chưa thu xong giọng: mở trang bằng Microsoft Edge để có giọng nữ tiếng Việt Hoài My.

## Bản 1.20 — Tiếng Anh cho bé An Nhiên (01/12/2026)
- Thêm Unit 5–16 (phỏng theo Tiếng Anh 1 Global Success, chờ đối chiếu SGK): mỗi unit 7 câu nghe – chọn hình, từ – hình, chữ cái đầu.
- Thêm 6 chủ đề vui ngoài SGK: Màu sắc, Số đếm 1–10, Con vật, Gia đình, Đồ ăn, Cơ thể (mỗi chủ đề 8 câu).
- Mục Tiếng Anh của bé có 22 bài, 162 câu; câu nào cũng có nghĩa tiếng Việt và nút 🔊.

## Phiên bản 1.21 – 🎬 Trailer phim hiện đại để lồng tiếng
- Mục **🎬 Thử tài lồng tiếng** có thêm phần **Trailer phim hiện đại**: 20 đoạn cho mỗi con (60 đoạn), lấy từ trailer chính thức trên YouTube của Pixar, Disney, DreamWorks/Universal, Sony, Illumination: Inside Out 2, The Wild Robot, Kung Fu Panda 4, Paddington in Peru, Moana 2, Elemental, Luca, Despicable Me 4, Encanto. Chỉ chọn cảnh vui, gần gũi đời sống; bỏ cảnh đánh nhau, bão tố, cảnh tối đáng sợ.
- Trailer phát bằng trình phát YouTube (không sao chép phim), **tắt tiếng**, có lớp che để con không bấm sang video khác. Lời thoại tiếng Anh + nghĩa tiếng Việt do trang tự viết; bé An Nhiên câu 2–4 từ.
- Cần có mạng để xem trailer. Nếu YouTube bị chặn, trang báo "Trailer này tạm thời không xem được".
- Cách thêm đoạn: mở `hoc-lieu.js`, tìm `TRAILER PHIM HIỆN ĐẠI`, chép một dòng `{ id: 'ta01', … }`, đổi id, `t0`–`t1` (giây trong trailer) và lời thoại.

## Phiên bản 1.22 – Trailer giọng thật cho lớp 6–7
- **Huyhero và Anpretty**: mỗi con 20 **trailer đầy đủ** (khoảng 1,5–3,5 phút). Bấm **▶ Xem mẫu** nghe giọng thật của diễn viên, phụ đề tiếng Anh do YouTube hiện ở cuối khung phim. Khi **🎤 Lồng tiếng**, phim tắt tiếng, phụ đề vẫn hiện để con đọc theo.
  - Huyhero: Kung Fu Panda 4, The Wild Robot, Luca, Despicable Me 4, Inside Out 2, Incredibles 2, Toy Story 4, Super Mario Bros., Minions: The Rise of Gru, Onward, Lightyear, Zootopia 2, The Bad Guys 2, Dog Man, Elio, Soul, Migration, Ice Age: Collision Course, Toy Story 5, Hoppers.
  - Anpretty: Inside Out 2, Elemental, Encanto, Moana 2, Turning Red, Coco, Frozen II, Wish, Sing 2, Trolls Band Together, Wonka, Paddington 2, Lilo & Stitch, Inside Out, Zootopia 2, Migration, Luca, Soul, Toy Story 5, Hoppers.
  - Trang không chép lời thoại gốc (thuộc bản quyền hãng phim); mỗi phim có 1–2 câu tiếng Việt giới thiệu nội dung.
- **Bé An Nhiên**: giữ 20 đoạn ngắn, phim tắt tiếng, lời 2–4 từ. Đã xem lại từng khung hình và chỉnh mốc thời gian, lời cho khớp cảnh.

- 1.22.1: phụ đề tiếng Anh của trailer (giọng thật) hiện cỡ lớn hơn.
- 1.22.2: sửa lỗi Má không nghe được bài lồng tiếng con gửi (trình duyệt chặn tiếng khi phải chờ tải phim; 10 đoạn cũ của Anpretty được giữ lại, ẩn khỏi danh sách, để Má vẫn nghe và chấm được).
- 1.22.3: tắt phụ đề tự động của YouTube ở các đoạn đã có phụ đề riêng của trang (đoạn của bé và đoạn cũ).

## Phiên bản 1.23 – Lớp 8 đủ danh mục (đợt 1 của lớp 8, 9)
- Thêm **17 chủ đề lớp 8**, mỗi chủ đề có bài học (mục tiêu, khởi động, trọng tâm, ví dụ) và **10 câu + 10 câu tương tự** (170 câu chính, 340 câu kể cả câu tương tự):
  - Toán 8 (tập hai): Phân thức đại số; Phương trình bậc nhất một ẩn; Hàm số bậc nhất.
  - KHTN 8: Khối lượng riêng và áp suất; Tác dụng làm quay của lực; Điện; Nhiệt; Phản ứng hoá học; Mol và tính theo phương trình hoá học; Acid – base – muối; Cơ thể người; Sinh vật và môi trường.
  - Tiếng Anh 8: Động từ chỉ sở thích + V-ing / to V (Unit 1); Câu đơn và câu ghép (Unit 3); Câu điều kiện loại 1 (Unit 6); Đọc hiểu bài báo ngắn; Viết đoạn văn nêu ý kiến.
- Đối chiếu: Toán 8 tập hai và chủ điểm ngữ pháp Tiếng Anh 8 đối chiếu mục lục qua trang tra cứu; KHTN 8 và hai chủ đề kĩ năng Tiếng Anh ghi "Chờ đối chiếu SGK" (Drive chưa có sách).
- Kiểm tra: mọi câu nhập số được giải lại độc lập; toàn bộ 5060 phép kiểm tra tự động đạt.
- Sửa câu lớp 8: mở `hoc-lieu.js`, tìm `LỚP 8 — BỔ SUNG`.

## Phiên bản 1.24 – Lớp 9 đủ danh mục (đợt 2)
- Thêm **16 chủ đề lớp 9**, mỗi chủ đề có bài học và **10 câu + 10 câu tương tự** (160 câu chính, 320 câu kể cả câu tương tự):
  - Toán 9: Phương trình và hệ hai phương trình bậc nhất hai ẩn; Bất phương trình bậc nhất một ẩn; Căn bậc hai và căn bậc ba; Hàm số y = ax² và phương trình bậc hai một ẩn.
  - KHTN 9: Năng lượng cơ học; Ánh sáng: khúc xạ và thấu kính; Điện; Kim loại; Hợp chất hữu cơ và hydrocarbon; Di truyền; Tiến hoá.
  - Tiếng Anh 9: Câu bị động (Unit 11); Câu tường thuật (Unit 3, 7); Mệnh đề quan hệ (Unit 9, 10); Đọc hiểu văn bản dài; Viết thư / bài luận ngắn.
- Đối chiếu: tên bài Toán 9 và chủ điểm ngữ pháp Tiếng Anh 9 đối chiếu mục lục qua trang tra cứu; KHTN 9 và hai chủ đề kĩ năng Tiếng Anh ghi "Chờ đối chiếu SGK".
- Kiểm tra: mọi câu nhập số lớp 9 được giải lại độc lập; toàn bộ 6000 phép kiểm tra tự động đạt.

## Phiên bản 1.24.1 – Thu giọng đọc thơ, truyện cho bé An Nhiên
- Góc Má → mục **🎙️ Giọng đọc thu sẵn cho bé** có thêm nút **📖 Thu thơ, truyện của bé trước**: chỉ thu 139 đoạn (110 câu thơ, truyện + 29 bài đọc liền cả bài), giọng nữ Gemini "Leda", kiểu dễ thương.
- Thu xong, bé bấm **🔊 Nghe cả bài** hoặc bấm từng câu là nghe giọng thu sẵn trên mọi máy (không còn giọng nam máy móc).
- Gói Gemini miễn phí chỉ thu được khoảng 10 đoạn mỗi ngày; muốn thu một lần cho xong, Má bật gói trả phí Blaze của Firebase rồi bấm nút. Bấm lại nhiều lần được, chỉ thu đoạn còn thiếu.

## Bản 1.24.2 — 05/12/2026
- Bài Tiếng Anh của bé Nhiên (22 bài): giọng đọc chỉ dùng tiếng Anh — câu hỏi, lời khen (Great job! / Well done!…), Try again!, gợi ý, lời giải, câu báo học xong. Chữ trên màn hình là tiếng Anh, kèm nghĩa tiếng Việt nhỏ để Má đọc giúp.
- Phần lồng tiếng của bé: bỏ nút đọc nghĩa tiếng Việt (nghĩa vẫn hiện bằng chữ).
- Bài Tiếng Anh của Huyhero, Anpretty: lời khen và câu báo chưa đúng hiện bằng tiếng Anh.

## Bản 1.25 — 05/12/2026: thêm bài tập lớp 6
- 16 chủ đề Toán 6 và KHTN 6, mỗi chủ đề thêm 10 câu (cơ bản, vận dụng, nâng cao), mỗi câu có câu tương tự. Tổng 160 câu mới + 160 câu tương tự.
- Câu mới nối tiếp sau câu cũ; bài làm, sao, tiến độ cũ giữ nguyên.
- Đáp án mọi câu nhập số được giải lại độc lập và kiểm thử tự động (6989/6989 phép kiểm tra đạt). Giáo viên chưa duyệt.
- Mã nguồn dễ đọc của phần thêm: thư mục ma-nguon (tệp them6-*.part.js).

## Bản 1.26 — 05/12/2026: môn Tiếng Trung
- Huyhero, Anpretty: môn mới "Tiếng Trung" (hiện ở mọi lớp 6–9), 12 chủ đề: HSK 1 (6 chủ đề) và HSK 2 (6 chủ đề). Mỗi chủ đề có bảng từ vựng (chữ Hán, pinyin, nghĩa, nút 🔊), mẫu câu, ngữ pháp, 10 câu + 10 câu tương tự (240 câu).
- Bé Nhiên: mục "🀄 Tiếng Trung" trong Góc của bé, 8 bài (số đếm, gia đình, màu sắc, con vật, hoa quả, cơ thể, ăn uống), 48 câu. Học bằng hình và nghe; giọng đọc, lời khen chỉ bằng tiếng Trung.
- Giọng đọc: ưu tiên giọng phổ thông tự nhiên có sẵn trên máy (Xiaoxiao, Google 普通话…); máy không có thì dùng giọng thu sẵn, rồi tới Gemini (lời nhắc yêu cầu đọc chuẩn phổ thông, ngữ điệu bản xứ). Góc Má có nút "🀄 Thu tiếng Trung" (384 câu).
- Sửa lỗi: trên điện thoại, đáp án chữ dài ở Góc bé (ví dụ "🐘 elephant") bị ẩn — nay đã hiện.
- Từ vựng, ngữ pháp chọn theo HSK 3.0 cấp 1–2, chờ đối chiếu danh mục chính thức; giáo viên chưa duyệt.

## Bản 1.27 — 05/12/2026: bé làm quen mặt chữ Hán, lớp 7 thêm bài tập, đối chiếu nguồn
- Bé Nhiên (Tiếng Trung): thêm bài mở đầu "Chữ Hán là gì?" (人 口 日 月 山 水); mỗi bài có thẻ chữ (chữ to + hình + pinyin, bấm để nghe, ✍️ xem viết từng nét — cần mạng, thư viện Hanzi Writer) và 3 câu "nhìn chữ, chọn hình". Nay có 9 bài, 81 câu.
- Lớp 7: 18 chủ đề Toán, KHTN mỗi chủ đề thêm 10 câu + câu tương tự (180 + 180 câu), bám mục lục SGK KHTN 7, Toán 7 Kết nối tri thức (đối chiếu qua vietjack.com, loigiaihay.com ngày 05/12/2026).
- Đối chiếu nguồn:
  - Tiếng Trung: đối chiếu từng từ với danh mục HSK 1 (300 từ) và HSK 2 (thêm 200 từ) của đề cương HSK 3.0 công bố 11/2025 (qua studycli.org, Chinese Language Institute). Từ ngoài danh mục được ghi chú trong bảng từ vựng.
  - Lớp 6: đối chiếu với SGK, SBT KHTN 6, Toán 6 Kết nối tri thức qua loigiaihay.com, vietjack.com. Đã thay 3 câu vượt chương trình (thời gian ánh sáng Mặt Trời; nồng độ phần trăm dung dịch); câu tính kWh giữ lại vì có dạng tương tự bài 51.5 SBT KHTN 6.
- Kiểm thử tự động: 8582/8582 phép kiểm tra đạt. Giáo viên chưa duyệt.

## Bản 1.28 — 05/12/2026: lớp 8 thêm bài tập Toán, KHTN
- **Toán 8** (5 chủ đề: đa thức, hằng đẳng thức, phân thức, phương trình bậc nhất, hàm số bậc nhất): mỗi chủ đề thêm 10 câu (mã T8A…T8E -21 đến -30), mỗi câu có câu tương tự. Số bài ghi theo SGK Toán 8 Kết nối tri thức (Bài 1–8, 21–29), đối chiếu qua vietjack.com, loigiaihay.com.
- **KHTN 8** (9 chủ đề): mỗi chủ đề thêm 10 câu (mã K8A…K8I -21 đến -30): khối lượng riêng, áp suất, lực đẩy Archimedes, moment lực, đòn bẩy, điện, nhiệt, phản ứng hoá học, mol và nồng độ, acid – base – muối, cơ thể người, sinh vật và môi trường.
- Dòng "SGK" của 9 chủ đề KHTN 8 đã ghi rõ chương và số bài theo mục lục SGK KHTN 8 Kết nối tri thức (47 bài, 8 chương).
- Thể tích khí dùng điều kiện chuẩn 25 °C, 1 bar (24,79 L/mol) đúng như SGK mới.
- Đáp án mọi câu tính số được giải lại độc lập và kiểm thử tự động (9472 phép thử, không lỗi). Câu mới vẫn ghi "bản nháp, chưa được giáo viên duyệt" để Má xem lại.

## Bản 1.29 — 05/12/2026: lớp 9 thêm bài tập Toán, KHTN
- **Toán 9** (4 chủ đề: hệ phương trình, bất phương trình, căn thức, phương trình bậc hai): mỗi chủ đề thêm 10 câu (mã T9A…T9D -21 đến -30), mỗi câu có câu tương tự. Số bài ghi theo SGK Toán 9 Kết nối tri thức (Bài 1–10, 18–21), đối chiếu qua vietjack.com, loigiaihay.com.
- **KHTN 9** (7 chủ đề): mỗi chủ đề thêm 10 câu (mã K9A…K9G -21 đến -30): năng lượng cơ học, ánh sáng – thấu kính, điện và cảm ứng điện từ, kim loại, hợp chất hữu cơ (kể cả ethylic alcohol, acetic acid), di truyền, tiến hoá.
- Dòng "SGK" của các chủ đề KHTN 9 và Toán 9 (căn thức, phương trình bậc hai) đã ghi rõ chương, số bài theo mục lục SGK Kết nối tri thức (KHTN 9: 51 bài, 14 chương).
- Câu về ảnh qua thấu kính chỉ dùng cách vẽ tia và tam giác đồng dạng như SGK, không dùng công thức thấu kính.
- Kiểm thử tự động: 10 207 phép, không lỗi. Câu mới vẫn ghi "bản nháp, chưa được giáo viên duyệt".

## Bản 1.30 — 05/12/2026: bé Nhiên thêm 4 bài Toán học kì 1
- Thêm 4 bài (mỗi bài 8 câu, có tranh, nút 🔊 nghe, gợi ý), xếp ngay sau bài "Phép trừ trong phạm vi 10":
  - Bảng cộng, bảng trừ trong phạm vi 10 (điền số còn thiếu, so sánh kết quả với số).
  - Khối lập phương, khối hộp chữ nhật (có hình vẽ khối).
  - Vị trí: trên – dưới, trái – phải, trước – sau, ở giữa.
  - Ôn tập học kì 1.
- Theo các chủ đề 3, 4, 5 của SGK Toán 1 Kết nối tri thức tập một (tên chủ đề đối chiếu qua vietjack.com). Môn Toán của bé nay có 16 bài, 121 câu.

## Bản 1.31 — 05/12/2026: đề ôn tập theo chương
- Ở trang chủ, khi chọn lớp 6–9 và môn Toán hoặc KHTN, cuối danh sách chủ đề có thêm mục **📝 Đề ôn chương**: 52 đề, mỗi chương SGK một đề.
- Mỗi lần làm, máy bốc ngẫu nhiên 12 câu từ các chủ đề của chương: 6 câu cơ bản, 4 câu vận dụng, 2 câu nâng cao. Hai câu "gốc" và "luyện lại" của cùng một bài không vào chung một đề.
- Có đồng hồ (gợi ý 20 phút), quá giờ vẫn làm tiếp được. Trong lúc làm không có gợi ý, không chấm từng câu. Câu trả lời được lưu ngay, tắt máy mở lại vẫn còn.
- Nộp bài: chấm thang điểm 10, hiện đáp án đúng và lời giải từng câu. Nếu còn câu bỏ trống, máy nhắc một lần trước khi nộp.
- Kết quả: điểm, số câu đúng, thời gian làm tự gửi cho Má (Góc Má → bảng "Đề ôn chương con đã làm"). Câu sai hoặc bỏ trống được hẹn ôn ở mục 🔁 Ôn lỗi. Đạt từ 8 điểm được +5 ⭐, 10 điểm được +10 ⭐ (mỗi đề, mỗi ngày tính một lần).
- Đề chỉ dùng câu chấm được tự động (nhập số, chọn đáp án, điền từ); câu tự luận và câu thang leo không đưa vào đề.

## Bản 1.32 — 06/12/2026: sửa số sao hiển thị thiếu
- **Lỗi:** khi mở trang của con trên máy mà con không đăng nhập (ví dụ máy của Má), Hũ sao và trang của bé chỉ đếm bài làm trên chính máy đó, nên số sao ít hơn thực tế. **Đã sửa:** mọi nơi hiện sao (trang bé, Hũ sao, kiểm tra đủ sao khi xin đổi quà) đều gộp thêm kết quả trên mạng. Số gấu bông của bé cũng tính đủ.
- **Lỗi:** Góc Má không tự cập nhật số sao khi con đang học. **Đã sửa:** bảng "⭐ Sao và quà của các con" tự cập nhật ngay khi con làm bài.
- **Thêm:** web tự kiểm tra bản mới (khi mở lại ứng dụng và mỗi 10 phút). Nếu con đang ở trang chủ thì tự tải bản mới; nếu đang làm bài thì hiện nút "Tải bản mới" (câu trả lời đã được lưu).
- Chỉ sửa cách hiển thị, không thay đổi dữ liệu kết quả của các con.
- Lưu ý: con làm bài trên máy chưa đăng nhập tài khoản của con thì kết quả chỉ lưu trên máy đó, không gửi lên mạng. Con nên đăng nhập trước khi học.
- (Ghi chú kĩ thuật: mỗi lần đăng bản mới, tăng số phiên bản ở cả sw.js và dòng BAN_WEB trong index.html.)

## Bản 1.33 — 06/12/2026: kết quả của bé Nhiên không bị mất
- **Trang của bé có dòng trạng thái** dưới số sao: "☁✓ Đã lưu lên mạng…" khi đã gửi cho Má; "📴 Chưa kết nối được mạng…" khi mất mạng; "⚠ Máy này chưa đăng nhập…" khi chưa đăng nhập.
- **Nhắc ngay khi kết quả chưa gửi được:** trang bé và từng bài hiện khung đỏ "⚠️ Kết quả của bé chưa gửi được cho Má" kèm nút "🔑 Đăng nhập cho bé". Ở trang chính của bé, máy đọc to một lần: "Con nhờ Má đăng nhập tài khoản cho con nhé" (hoặc nhắc kiểm tra wifi).
- **Gửi bù:** bài bé làm trên một máy lúc chưa đăng nhập hoặc mất mạng vẫn lưu trên máy đó. Khi máy có mạng lại, web tự kết nối lại (trước đây phải tải lại trang). Khi đăng nhập tài khoản của bé trên máy đó, kết quả được gửi bù cho Má và hiện thông báo "☁ Đã gửi bù … câu".
- **Lấy lại bài 2 hôm 4–5/12:** Má mở web trên chiếc máy tính bé đã học, đăng nhập tài khoản của bé; nếu bài còn lưu trên máy đó thì sẽ được gửi bù.

## Bản 1.34 — 06/12/2026: Tiếng Trung đợt 1 (chia lớp, thêm câu, bé thêm từ)
- **Chia theo lớp:** lớp 6 học 6 chủ đề HSK 1, lớp 7 học 6 chủ đề HSK 2. Lớp 8 (HSK 3) và lớp 9 (HSK 4) hiện "Đang biên soạn" (đợt 2, đợt 3). Tiến độ cũ của các con giữ nguyên.
- **Thêm câu:** mỗi chủ đề HSK 1–2 thêm 10 câu (mã -11 đến -20; 4 cơ bản, 4 vận dụng, 2 nâng cao), mỗi câu có câu tương tự. Nay mỗi chủ đề có 20 câu. Có thêm dạng "chọn tất cả đáp án đúng", "tìm câu sai", đọc hiểu đoạn ngắn và tính số bằng chữ Hán.
- **Đề ôn chương tiếng Trung:** lớp 6 và lớp 7 mỗi lớp 3 đề, mỗi đề gộp 2 chủ đề. Cách làm và chấm giống đề Toán, KHTN.
- **Bé Nhiên:** bài 6 (Hoa quả) thêm 橙子 (quả cam), 草莓 (dâu tây); bài 7 (Cơ thể) thêm 鼻子 (cái mũi), 牙 (cái răng). Mỗi bài có thêm thẻ chữ, nét viết và 6 câu hỏi (nghe, nhìn hình, nhìn chữ), giữ nguyên 9 câu cũ.
- Từ vựng dùng lại bảng từ của từng chủ đề (đã đối chiếu danh mục HSK 1–2, đề cương 11/2025); từ ngoài danh mục có ghi nghĩa ngay trong câu. Kiểm thử tự động 10 747 phép, không lỗi.

## Bản 1.35 — 06/12/2026: Tiếng Trung đợt 2 — HSK 3 cho lớp 8
- Lớp 8 có 6 chủ đề HSK 3: Sức khoẻ (越来越, 一…就), Mua quần áo (试, 换, 又…又), Bốn mùa và môi trường (除了…以外), Học tập (câu 把, 先…再), Sở thích và cảm xúc (对…感兴趣, 一边…一边), Đi lại (坐 + phương tiện, 一直, 离开).
- Mỗi chủ đề: bảng từ có nút nghe, ngữ pháp, ví dụ, 10 câu (4 cơ bản, 4 vận dụng, 2 nâng cao), mỗi câu có câu tương tự. Thêm 3 đề ôn chương tiếng Trung lớp 8.
- Từ khoá đối chiếu danh mục HSK 3 (500 từ, cộng dồn 1000 từ) của đề cương HSK 3.0 tháng 11/2025 qua studycli.org (xem 06/12/2026). Từ không có trong danh mục cấp 3 (医生, 药, 头疼, 衣服, 颜色, 考试, 爱好, 地铁…) được ghi chú ngay trong bảng từ.
- Kiểm thử tự động 11 005 phép, không lỗi.

## Bản 1.36 — 06/12/2026: Tiếng Trung đợt 3 — HSK 4 cho lớp 9
- Lớp 9 có 6 chủ đề HSK 4: Khoa học và Internet (不仅…而且), Du lịch và kế hoạch (于是), Nghề nghiệp và ước mơ (即使…也), Bảo vệ môi trường (因此, 只要…就), Giao tiếp và tình bạn (无论…都), Lễ hội và văn hoá (尽管…还是).
- Mỗi chủ đề: bảng từ có nút nghe, ngữ pháp, ví dụ, 10 câu (4 cơ bản, 4 vận dụng, 2 nâng cao), mỗi câu có câu tương tự. Thêm 3 đề ôn chương tiếng Trung lớp 9.
- Từ khoá đối chiếu danh mục HSK 4 (1000 từ mới, cộng dồn 2000 từ) của đề cương HSK 3.0 tháng 11/2025 qua studycli.org (xem 06/12/2026). Một số từ quen không có trong danh mục cấp 4 (春节, 中秋节, 文化, 传统, 节日, 旅游, 习惯, 努力…) được ghi chú trong bảng từ.
- Tiếng Trung nay đủ 4 lớp: lớp 6 HSK 1, lớp 7 HSK 2, lớp 8 HSK 3, lớp 9 HSK 4; mỗi lớp 6 chủ đề và 3 đề ôn. Kiểm thử tự động 11 255 phép, không lỗi.

## Bản 1.37 — 06/12/2026: Tiếng Trung có Luyện viết, Thẻ từ, Luyện nghe
Mỗi chủ đề tiếng Trung (lớp 6–9) có thêm 3 thẻ bên cạnh "Học kiến thức" và "Luyện tập":
- **✍️ Luyện viết**: chọn một từ, bấm "Xem mẫu" để xem thứ tự nét, bấm "Tập viết" để viết bằng ngón tay vào ô. Viết sai nét máy nhắc; sai 2 lần máy gợi ý nét đúng. Phần này cần có mạng để tải nét chữ.
- **🃏 Thẻ từ**: thẻ hiện chữ Hán; con tự nhớ rồi bấm "Lật thẻ" để xem pinyin và nghĩa. Bấm "Đã nhớ" hoặc "Chưa nhớ" (thẻ chưa nhớ quay lại sau).
- **🎧 Luyện nghe**: máy đọc 10 từ, con chọn nghĩa đúng; máy lưu điểm cao nhất.
Bảng từ được lấy tự động từ phần "Học kiến thức" của chủ đề, nên khi thêm từ vào bảng thì 3 thẻ này cũng có từ mới.

## Bản 1.38 — 06/12/2026: Tiếng Trung HSK 1–5 cho mọi lớp
- Lớp 6, 7, 8, 9 đều mở được đủ 5 cấp HSK (HSK 1 đến HSK 5), xếp theo nhóm "HSK 1", "HSK 2"… trong môn Tiếng Trung. Các chủ đề dùng chung, nên con làm bài ở lớp nào thì kết quả vẫn giữ nguyên.
- Thêm **HSK 5**: 6 chủ đề (Học tập hiệu quả; Tình cảm và giao tiếp; Sức khoẻ và giấc ngủ; Thiên nhiên và tài nguyên; Nghề nghiệp và tương lai; Văn học và nghệ thuật), mỗi chủ đề 10 câu có câu luyện tương tự, kèm Luyện viết, Thẻ từ, Luyện nghe.
- Đề ôn Tiếng Trung có 15 đề (mỗi cấp 3 đề), ghi rõ cấp HSK; điểm các đề đã làm trước đây vẫn giữ.
- Từ khoá HSK 5 đối chiếu danh mục HSK 5 (đề cương HSK 3.0 năm 2025). Câu hỏi là bản nháp do trợ lí AI soạn, cô xem lại khi có thời gian.

## Bản 1.39 — 06/12/2026: 8 chủ đề Tiếng Trung mới (HSK 1–2)
- HSK 1 (hợp với lớp 6): Trường lớp; Sở thích; Đi lại; Con vật và màu sắc.
- HSK 2 (hợp với lớp 7): Sức khoẻ; Quần áo và đồ dùng; Nhà cửa; Kì nghỉ và du lịch.
- Mỗi chủ đề 20 câu (có câu luyện tương tự): 8 câu cơ bản về nghĩa từ, nhận chữ, cách đọc; 12 câu vận dụng và nâng cao về mẫu câu. Có sẵn Luyện viết, Thẻ từ, Luyện nghe.
- Thêm 4 đề ôn: HSK 1 · Ôn tập 4, 5 và HSK 2 · Ôn tập 4, 5 (Tiếng Trung có tổng 19 đề).
- Từ vựng đối chiếu danh mục HSK 1 và HSK 2 (đề cương HSK 3.0); từ thuộc cấp khác có nhãn trong bảng từ. Câu hỏi là bản nháp do trợ lí AI soạn, cô xem lại khi có thời gian.

## Bản 1.40 — 06/12/2026: 12 chủ đề HSK 1–2 lên 30 câu
- 6 chủ đề HSK 1 (Chào hỏi, Số đếm, Gia đình, Ăn uống, Thời gian, Nơi chốn) và 6 chủ đề HSK 2 (Thời tiết, So sánh, 了/过, Đang làm – sắp làm, Bổ ngữ 得, Liên từ): mỗi chủ đề thêm 10 câu (mã -21 đến -30), từ 20 lên 30 câu, đều có câu luyện tương tự.
- Câu 21–25: ôn nghĩa từ, nhận chữ, cách đọc theo bảng từ của chủ đề. Câu 26–30: vận dụng và nâng cao (mẫu câu, đọc hiểu, tìm câu sai).
- Kết quả các con đã làm ở 20 câu cũ vẫn giữ nguyên. Đề ôn tự lấy thêm câu mới.

## Bản 1.41 — 06/12/2026: 18 chủ đề HSK 3–5 lên 20 câu
- 6 chủ đề HSK 3, 6 chủ đề HSK 4, 6 chủ đề HSK 5: mỗi chủ đề thêm 10 câu (mã -11 đến -20), từ 10 lên 20 câu, đều có câu luyện tương tự.
- Câu 11–15: nghĩa từ, nhận chữ, cách đọc theo bảng từ. Câu 16–20: mẫu câu (把, 被, 又…又, 一边…一边, 不仅…而且, 即使…也, 无论…都, 只有…才, 与其…不如…), đọc hiểu, tìm câu sai.

## Bản 1.42 — 06/12/2026: Tiếng Anh lớp 6–7 lên 20 câu, thêm đề ôn
- 13 chủ đề Tiếng Anh lớp 6 và 10 chủ đề lớp 7: mỗi chủ đề thêm 8 câu (mã -N1 đến -N8), từ 12 lên 20 câu, đều có câu luyện tương tự. Gồm chọn đáp án, điền từ, đọc hiểu ngắn, tìm lỗi sai, viết lại câu.
- Thêm Đề ôn Tiếng Anh: mỗi lớp 4 đề (Các thì; So sánh – sở hữu – giới từ / lượng từ – mạo từ; …). Mỗi đề 12 câu bốc ngẫu nhiên, chấm điểm 10, gửi điểm cho Má, đạt từ 8 điểm được cộng sao như đề ôn các môn khác.

## Bản 1.43 — 07/12/2026: Toán 6–7 bổ sung 10 chương còn thiếu
- Toán 6: Chương IV (Một số hình phẳng trong thực tiễn), Chương V (Tính đối xứng), Chương VIII (Những hình hình học cơ bản), Chương IX (Dữ liệu và xác suất thực nghiệm).
- Toán 7: Chương III (Góc và đường thẳng song song), Chương IV (Tam giác bằng nhau), Chương V (Thu thập và biểu diễn dữ liệu), Chương VIII (Biến cố và xác suất), Chương IX (Quan hệ giữa các yếu tố trong tam giác), Chương X (Một số hình khối trong thực tiễn).
- Mỗi chủ đề 20 câu (có câu luyện tương tự), mỗi chương thêm một đề ôn. Tên chương, số bài đối chiếu mục lục SGK Kết nối tri thức (qua loigiaihay.com, ngày 07/12/2026). Đáp án các câu tính toán được kiểm tra lại bằng lời giải độc lập.
- Trong trang Toán, các chủ đề xếp theo nhóm: Số và Đại số; Hình học và Đo lường; Thống kê và Xác suất.

## Bản 1.44 — 07/12/2026: bé Nhiên thêm 7 bài (gộp cùng bản 1.43)
- Toán 1 học kì 2 (theo chủ đề SGK Kết nối tri thức tập hai): Dài hơn, ngắn hơn – đo xăng-ti-mét (Chủ đề 7); Xem giờ đúng trên đồng hồ; Các ngày trong tuần (Chủ đề 9); Ôn tập cuối năm (Chủ đề 10). Mỗi bài 8 câu, có giọng đọc. Toán của bé nay có 20 bài.
- Tiếng Trung cho bé: thêm 3 bài Đồ dùng học tập, Quần áo, Thời tiết (mỗi bài 9 câu: nghe chọn hình, nhìn hình chọn từ, nhìn chữ chọn hình). Tiếng Trung của bé nay có 12 bài.

## Bản 1.45 — 10/12/2026: Đề ôn cuối kì I lớp 7

- Mục mới **📘 Đề ôn cuối kì I** ở Lớp 7 · Toán và Lớp 7 · KHTN, mỗi môn **5 đề cố định** theo ma trận, bản đặc tả và đề minh hoạ cô gửi.
  - Toán 7 (90 phút): 6 câu trắc nghiệm (3,0 đ) + 4 bài tự luận (7,0 đ): tính toán số hữu tỉ/số thực, tìm x, bài toán phần trăm, biểu đồ hình quạt tròn, hình học tam giác bằng nhau.
  - KHTN 7 (60 phút): 12 câu nhiều lựa chọn (3,0 đ), 2 câu Đúng/Sai (2,0 đ), 8 câu trả lời ngắn (2,0 đ), 3 câu tự luận (3,0 đ) về tốc độ, đồ thị quãng đường – thời gian, tiếng vang.
- Máy tự chấm phần trắc nghiệm, Đúng/Sai (0,1 / 0,25 / 0,5 / 1 điểm theo số ý đúng) và các ý nhập số. Phần chứng minh, trình bày: con làm ra giấy, nộp bài xong xem lời giải mẫu, đối chiếu biểu điểm rồi tự chọn điểm.
- Kết quả hiện ở Góc Má (bảng "Đề ôn con đã làm"). Sao: từ 8 điểm +8⭐, 10 điểm +15⭐ (mỗi đề, mỗi ngày tính 1 lần).
- Câu hỏi do trợ lí AI (Claude) soạn, chưa được giáo viên duyệt.
- Mã nguồn đề: `ma-nguon/them9-zzzzzzzzzzzz-ck7.part.js`.

## Bản 1.46 — 10/12/2026: Bổ sung bài cho bé Nhiên; khung báo lỗi

- **Toán (bé Nhiên):** 20 bài cũ mỗi bài đủ 12 câu; thêm 6 bài mới: Các số từ 11 đến 20; Cộng, trừ các số tròn chục; Điền dấu +, − và >, <, =; Tìm số còn thiếu; Bài toán có lời văn; Đếm hình, đếm đồ vật.
- **Tiếng Việt:** 4 bài kĩ năng cũ mỗi bài thêm 4 câu; thêm 8 bài học vần, chính tả (âm ghép; c/k; g/gh, ng/ngh; các vần an–at–am–ap, om–ôm–ơm–ong–ông, iên–uôn–ươn–ương–uông; điền chữ còn thiếu; ghép từ thành câu); thêm 8 bài đọc (Nu na nu nống, Tháng Giêng là tháng ăn chơi, Một cây làm chẳng nên non, Ông giẳng ông giăng, Cáo và Cò, Chuột Thành Phố và Chuột Đồng, Sự tích hoa cúc trắng, Cô bé quàng khăn đỏ).
- **Tiếng Anh:** 16 Unit mỗi Unit đủ 10 câu; thêm 4 bài ôn tập Unit (1–4, 5–8, 9–12, 13–16); thêm 6 chủ đề vui: Toys, Shapes, Clothes, Weather, Fruits, Actions.
- Câu cũ giữ nguyên, kết quả bé đã làm không mất. Câu mới do trợ lí AI (Claude) soạn, chưa được giáo viên duyệt.
- **Khung báo lỗi:** nếu trang gặp lỗi chương trình (ví dụ trên iPad, điện thoại), góc dưới màn hình hiện khung đỏ ghi rõ lỗi. Má chụp màn hình khung đó gửi người sửa.
- Mã nguồn: `ma-nguon/them9-zzzzzzzzzzzzz-be2.part.js`.

## Bản 1.47 — 10/12/2026: Bé Nhiên đợt 2

- **Toán:** thêm 14 bài (mỗi bài 10 câu): 6 bài tính nhẩm (cộng, trừ trong 10, trong 20, số có hai chữ số, tính hai bước, tìm số trong ô trống); 4 bài thử thách tư duy (tìm quy luật, câu đố đếm, so sánh nhanh, bài toán vui); 4 bài đo lường – thời gian (đo độ dài, xem lịch, giờ trong ngày, sắp xếp việc làm theo giờ).
- **Tiếng Việt:** thêm 8 bài vần (anh–ach, ăng–âng, inh–ich, oa–oe, uy–uê, ênh–êch, ai–ay–ây, ao–au–âu); 4 bài từ ngữ – nói câu (từ chỉ người; đồ vật, con vật, cây cối; hoạt động; lời chào, cảm ơn, xin lỗi, chúc mừng); 8 bài đọc (Con công hay múa, Tập tầm vông, Muốn sang thì bắc cầu kiều, Rủ nhau xem cảnh Kiếm Hồ, Trí khôn của ta đây, Mèo dạy Hổ, Ông lão đánh cá và con cá vàng, Ba chú lợn con).
- **Tiếng Anh:** thêm 6 chủ đề vui (Transport, My room, Feelings, Jobs, Days of the week, Nature) và 4 bài mẫu câu (What's this?, How old are you?, I like…, This is my…).
- **Tiếng Trung:** thêm 4 bài: Đồ chơi, Phương tiện, Ngôi nhà, Hoạt động hằng ngày.
- Câu do trợ lí AI (Claude) soạn, chưa được giáo viên duyệt. Mã nguồn: `ma-nguon/them9-zzzzzzzzzzzzzz-be3.part.js`.

## Bản 1.48 — 11/12/2026: Đề ôn cuối kì I lớp 7 các môn (Phỏng theo ma trận Phú Mỹ)

- Mỗi môn thêm 1 đề ghi “Phỏng theo ma trận Phú Mỹ”, theo ma trận và đề cương ôn tập cuối học kì I cô gửi: Toán 7 (Đề 6, 90 phút, 20% trắc nghiệm – 80% tự luận), KHTN 7 (Đề 6), Tiếng Anh 7, Ngữ văn 7, Lịch sử và Địa lí 7, Giáo dục công dân 7, Tin học 7, Công nghệ 7.
- Trang mới “Đề ôn cuối kì I – các môn lớp 7” (địa chỉ #ck-lop7), mở từ mục Đề ôn cuối kì I ở trang Lớp 7.
- Chấm như các đề cuối kì khác: máy chấm trắc nghiệm, Đúng/Sai, nhập số; tự luận (kể cả bài viết Ngữ văn) con tự chấm theo lời giải mẫu, biểu điểm; điểm gửi Góc Má; từ 8 điểm +8⭐, 10 điểm +15⭐.
- Văn bản đọc hiểu Ngữ văn do trợ lí AI soạn để luyện tập (có ghi rõ dưới văn bản). Câu hỏi chưa được giáo viên duyệt.
- Mã nguồn: `ma-nguon/them9-zzzzzzzzzzzzzzz-ckpm.part.js`.

## Bản 1.49 — 11/12/2026: Đề ôn cuối kì I lớp 7 tách theo từng môn

- Bỏ trang chung “Đề ôn cuối kì I – các môn lớp 7”. Ở trang Lớp 7, thanh chọn môn có thêm các nút Ngữ văn, Lịch sử và Địa lí, Giáo dục công dân, Tin học, Công nghệ; bấm môn nào chỉ thấy đề ôn cuối kì I của môn đó.
- Toán, KHTN, Tiếng Anh: đề nằm ở mục Đề ôn cuối kì I trong trang môn đó (Tiếng Anh có thêm đề).
- Nút “← Về Lớp 7 · …” và “Chọn đề khác” quay về đúng môn đang làm. Các lớp 6, 8, 9 không có các nút môn mới.

## Bản 1.50 — 11/12/2026: Tiếng Việt của bé đọc bằng giọng Gemini Leda

- Một số máy có tên giọng tiếng Việt nhưng khi đọc lại phát ra giọng tiếng Anh. Từ bản này, mọi câu tiếng Việt ở Góc của bé (câu hỏi, gợi ý, lời khen, bài đọc) mặc định đọc bằng **giọng Gemini Leda** trên mọi máy; câu đã nghe được lưu lại, lần sau đọc ngay.
- Ở Góc của bé → 🔊 Giọng đọc có nút **“🎙️ Đọc tiếng Việt bằng giọng Gemini Leda”** (mặc định bật). Tắt nếu muốn dùng giọng có sẵn của máy (chỉ áp dụng cho máy đó).
- Nếu Gemini tạm lỗi hoặc hết lượt trong ngày, máy tự đọc bằng giọng tiếng Việt có sẵn (nếu có).
- Bài Tiếng Anh vẫn dùng giọng Anh – Anh của máy.

## Bản 1.51 — 11/12/2026: Giọng đọc Góc bé (Leda ở câu thu sẵn, giọng máy ở câu khác); sửa lỗi bảng kết quả

- Câu đã thu sẵn (lưu trên Firebase) luôn đọc bằng giọng Leda. Câu chưa thu sẵn đọc bằng giọng tiếng Việt có sẵn của máy, nên câu nào cũng có tiếng ngay. Lí do: gói Gemini miễn phí chỉ tạo được khoảng 10 câu/ngày và mỗi câu phải chờ 4–5 giây.
- Máy tính Windows: nên mở trang bằng Microsoft Edge để có giọng nữ tiếng Việt Hoài My.
- Nút “🎙️ Đọc tiếng Việt bằng giọng Gemini Leda” ở 🔊 Giọng đọc mặc định tắt; chỉ bật trên máy đọc tiếng Việt sai giọng.
- Sửa lỗi “Cannot read properties of undefined (reading 'ten')” ở bảng kết quả khi bé đã làm bài Tiếng Việt.

## Bản 1.52 — 12/12/2026: Góc bé luôn dùng giọng nữ tiếng Việt nếu máy có

- Máy có giọng nữ tiếng Việt (Hoài My trên Microsoft Edge, Linh trên iPad/iPhone…) thì luôn đọc bằng giọng nữ, kể cả khi trước đó đã chọn giọng nam; danh sách chọn giọng chỉ còn giọng nữ.
- Máy chỉ có giọng nam (ví dụ Chrome trên Windows chỉ có “Microsoft An”) vẫn đọc được, và mục 🔊 Giọng đọc hiện lời nhắc: mở trang bằng Microsoft Edge để có giọng nữ Hoài My.
- Câu đã thu sẵn vẫn đọc bằng giọng Leda (nữ).

## Bản 1.53 (12/12/2026)
- Thêm **Đề ôn cuối kì I lớp 6**: Toán 6 (3 đề, 90 phút), KHTN 6 (3 đề, 60 phút), Lịch sử và Địa lí 6 (3 đề, 60 phút), phỏng theo đề cương, ma trận và đề tham khảo cô gửi. Lớp 6 có thêm nút môn "Lịch sử và Địa lí".
- Toán và LS–ĐL có hình vẽ (hình phẳng, trục/tâm đối xứng, lược đồ đường đồng mức). Câu hỏi do trợ lí AI soạn, cô xem lại trước khi giao cho con.
- Dữ liệu đề nằm ở `ma-nguon/them9-zzzzzzzzzzzzzzzz-ck6.part.js`.

## Bản 1.54 (15/12/2026)
- Cập nhật đề ôn cuối kì I theo đề cương, ma trận mới cô gửi:
  - Toán 6: sửa 3 đề cho khớp ma trận 17 câu (6 câu trắc nghiệm 3,0 đ; tự luận câu 7–12: phép tính, thứ tự thực hiện, số nguyên, chia hết và BCNN, chu vi – diện tích, trục và tâm đối xứng).
  - Ngữ văn 6 (mới, 3 đề): đọc hiểu thơ lục bát (6,0 đ) + viết đoạn văn cảm xúc về bài thơ lục bát (4,0 đ). Ba bài thơ ngữ liệu do trợ lí AI viết.
  - Tiếng Anh 6 (mới, 3 đề) và Tiếng Anh 7 (thêm 3 đề, giữ đề Phú Mỹ): 40 câu × 0,25 đ.
- Dữ liệu: `ma-nguon/them9-zzzzzzzzzzzzzzzz-ck6.part.js` (Toán, KHTN, LS–ĐL 6) và `ma-nguon/them9-zzzzzzzzzzzzzzzzz-ck6b.part.js` (Văn 6, Anh 6, Anh 7).

## Bản 1.55 (15/12/2026)
- Thêm 3 đề ôn cuối kì I KHTN 6 (Đề 4, 5, 6), cùng cấu trúc đề 1–3 theo đề cương cô gửi, câu hỏi mới. Dữ liệu: `ma-nguon/them9-zzzzzzzzzzzzzzzzzz-ck6c.part.js`.

## Bản 1.56 (17/12/2026)
- **Thưởng sao mới:** làm xong (nộp và chấm xong) mỗi đề ôn cuối kì lần đầu được **+30⭐**, bất kể điểm; làm lại cùng đề không cộng thêm. (Trước đây: từ 8 điểm +8⭐, 10 điểm +15⭐.)
- **Thêm 14 đề ôn cuối kì I** (mỗi môn 2 đề, cùng cấu trúc các đề đã có): Toán 6 (Đề 4, 5), Ngữ văn 6 (Đề 4, 5), Tiếng Anh 6 (Đề 4, 5), Ngữ văn 7 (Đề 2, 3), Toán 7 (Đề 7, 8), KHTN 7 (Đề 7, 8), Tiếng Anh 7 (Đề 5, 6).
- Dữ liệu: `ma-nguon/them9-zzzzzzzzzzzzzzzzzzz-ck67a.part.js` và `ma-nguon/them9-zzzzzzzzzzzzzzzzzzzz-ck67b.part.js`.

## Bản 1.57 (17/12/2026)
- Thêm 2 đề **Toán 6 nâng cao** (Đề 6, 7; ghi "Nâng cao" cạnh tên đề), giữ ma trận 17 câu nhưng khó hơn: nhiều bước, bài toán "thừa", lối đi, kết hợp nhiều hình.
- **Giọng đọc cho bé:** Góc Má (mục 🎙️ Giọng đọc thu sẵn cho bé) có thêm nút **🔤 Thu Tiếng Việt và Thơ truyện** — chỉ thu giọng cô Leda (giống bài “Cái Bống”) cho phần Tiếng Việt và Thơ truyện (khoảng 1 860 câu). Cần bật gói trả phí Gemini; thu dở chừng thì bấm lại, máy thu tiếp câu còn thiếu.
- **Bé Nhiên – Thơ Má đọc từ sách** (be-doc-46 … 53): 8 bài trong "Tuyển tập thơ hay sách Tiếng Việt cũ cấp Tiểu học" (Đi học, Làm anh, Bàn tay mẹ, Lời chào, Mẹ mẹ ơi! Cô dạy, Nhà em, Thăm nhà bà, Tạm biệt lớp Một). Trang ghi tên bài, tác giả, nguồn; lời thơ không chép lên web vì còn bản quyền — Má đọc từ sách, con trả lời 4 câu hỏi. Dữ liệu: `ma-nguon/them9-zzzzzzzzzzzzzzzzzzzzzz-be4.part.js`.

## Bản 1.58 (17/12/2026)
- **Làm đề cũng tính ngày học:** thẻ tên các con ở trang Chọn người học và Góc Má tính “học lần cuối” theo cả bài học lẫn lần nộp đề; thẻ ghi thêm số đề đã làm (vd. “Đã làm 1701 câu · 14 đề”).
- **Bé Nhiên chỉ dùng giọng nữ:** tiếng Việt chỉ dùng giọng nữ của máy (Hoài My, Linh…) hoặc giọng cô Leda thu sẵn/Gemini; máy chỉ có giọng nam (Chrome trên Windows) thì không đọc bằng giọng nam mà nhắc mở bằng Microsoft Edge. Tiếng Anh, tiếng Trung của bé cũng ưu tiên giọng nữ.

## Bản 1.59 (17/12/2026)
- **Chuỗi ngày học 🔥** (Hũ sao, Góc Má) tính cả ngày làm đề (đề ôn chương, đề ôn cuối kì) và ngày gửi bài lồng tiếng, không chỉ ngày làm bài học. Mỗi ngày học liên tiếp vẫn được +2⭐ như cũ.

## Bản 1.60 (17/12/2026)
- **Bé Nhiên – giọng nữ ổn định hơn trên Chrome máy tính:** tiếng Anh ưu tiên giọng nữ cài sẵn trên máy (Microsoft Zira) thay cho giọng Google trực tuyến (giọng trực tuyến lỗi mạng thì Chrome tự đọc bằng giọng nam mặc định); tiếng Trung ưu tiên giọng nữ, không dùng giọng nam (Kangkang, Yunxi…).
- **Lời chào tiếng Trung:** khi bé đang ở môn Tiếng Trung, bấm 🔊 lời chào thì cô nói 你好！我们一起学中文吧！ (bài học tiếng Trung vốn đã chỉ đọc và khen bằng tiếng Trung).
- **Nút “🌐 Mở bằng Microsoft Edge”** ở Góc của bé khi máy tính dùng Chrome chỉ có giọng tiếng Việt nam: bấm là mở trang bằng Edge để có giọng nữ Hoài My.

## Bản 1.61 — 19/12/2026
- Toán 7 – Đề 9 (Đề tham khảo): đề kiểm tra học kì I năm học 2026–2027 của Trường THCS & THPT Lê Quý Đôn (Hà Nội) cô gửi, ghi nguồn; đáp án và lời giải chi tiết. Bài 1, 2, 3, 5 nhập số (máy chấm); Bài 4 hình học con tự chấm theo lời giải mẫu.
- Toán 7 – Đề 10 (Theo mẫu đề tham khảo): đề mới cùng cấu trúc (12 câu trắc nghiệm; 5 bài tự luận).
- Làm xong mỗi đề lần đầu được +30⭐.

## Bản 1.62 — 19/12/2026
- Toán 7 – Đề 9 và Đề 10: Bài 4 ghi đầy đủ đề bài (cả ý a, b, c) ngay đầu bài.
- Bảng vẽ hình ngay trong đề: 📏 Thước (kéo để kẻ đoạn thẳng, đầu thước tự hút vào điểm có sẵn), ✏️ Bút vẽ tự do, 🔤 Tên điểm (tự chuyển A → B → C…), 🧽 Tẩy, ↩️ Hoàn tác, 🗑 Xoá hết. Ô ghi giả thiết – kết luận bên dưới.
- Hình con vẽ được lưu cùng bài làm: hiện ở trang tự chấm (cạnh lời giải mẫu), trang kết quả, và trong Góc Má (bảng "Đề ôn con đã làm" → "Xem hình con vẽ").

## Bản 1.63 — 20/12/2026
- Toán 7 (cả 10 chương) và Toán 6 học kì I (5 chương): mỗi bài học có thêm mục 🧩 "Các dạng bài thường gặp" (cách làm từng dạng + ví dụ có lời giải) và 10 câu luyện mới theo dạng, mỗi câu có câu tương tự (tổng 150 câu + 150 câu tương tự).
- Dạng bài tổng hợp theo tài liệu cô gửi (TOANMATH.com): "Phân dạng và bài tập Toán 7 tập 1 – KNTT", bộ "Tóm tắt lý thuyết và các dạng bài tập" Toán 7, "Thực hành giải toán Toán 6 – KNTT tập 1". Chương Đa thức, Quan hệ trong tam giác (Toán 7) và Hình phẳng, Đối xứng (Toán 6) theo SGK KNTT. Câu hỏi do trợ lí AI tự soạn, không chép tài liệu, chưa được giáo viên duyệt.

## Bản 1.64 — 20/12/2026
- Toán 6 học kì II (Phân số; Số thập phân; Những hình hình học cơ bản; Dữ liệu và xác suất thực nghiệm): mục 🧩 "Các dạng bài thường gặp" + 10 câu luyện mới mỗi chương, mỗi câu có câu tương tự (40 câu + 40 câu tương tự), theo SGK Toán 6 KNTT.
- 4 đề tham khảo cô gửi (ghi nguồn TOANMATH.com): Toán 6 – Đề 8 (THCS Đàm Quang Trung, Đà Nẵng); Toán 7 – Đề 11 (THCS Marie Curie, Hà Nội), Đề 12 (THCS Đàm Quang Trung, Đà Nẵng), Đề 13 (đề HSG cấp xã Đức Thọ, Hà Tĩnh — 120 phút, thang 20 quy về 10). Câu có đáp số máy chấm; bài hình có bảng vẽ; câu Đúng/Sai tách từng câu.

## Bản 1.65 — 20/12/2026 (bản thử video)
- 🎬 Video hoạt hình các dạng bài: Thầy Vẹt và Thầy Khủng Long giảng trên bảng đen, máy đọc lời bằng giọng tiếng Việt của thiết bị (có phụ đề), nút Phát/Dừng, Lùi, Tiến, Xem lại, Tốc độ, Tắt tiếng, Toàn màn hình. Xem xong được đánh dấu ✓.
- Bản thử: 5 video cho 5 dạng của chương "Tỉ lệ thức và đại lượng tỉ lệ" (Toán 7). Nút "🎬 Xem video dạng này" nằm trong mục 🧩 Các dạng bài của bài học.
- Dữ liệu video ở tệp riêng video.js (không làm nặng hoc-lieu.js).

## Bản 1.66 — 20/12/2026
- Sửa lỗi video không có tiếng trên máy chỉ có giọng tiếng Việt nam (Chrome trên Windows: "Microsoft An"): video được dùng mọi giọng tiếng Việt có trên máy (ưu tiên giọng nữ). Phần của bé An Nhiên vẫn chỉ dùng giọng nữ.

## Bản 1.67 — 20/12/2026
- Video: ưu tiên giọng đọc tự nhiên của Microsoft Edge — Thầy Vẹt đọc giọng HoaiMy, Thầy Khủng Long đọc giọng NamMinh. Trên Chrome (Windows) trang video có nút "🌐 Mở video này bằng Microsoft Edge". Với giọng máy thường, giảm chỉnh cao/trầm để đỡ méo tiếng.

## Bản 1.68 (20/12/2026)
- Bảng vẽ hình có thêm: 📐 Đo góc, 📏 Hiện độ dài, ∟ Góc vuông, 〃 Cạnh bằng nhau, ⟂ Kẻ vuông góc, ∥ Kẻ song song; bảng vẽ cho Đề ôn Toán 6, 7 và bài luyện hình học.

## Bản 1.69 (20/12/2026)
- 🏅 Máy chấm hình vẽ theo tiêu chí (Đề Toán 7: 0,25 đ "Vẽ hình đúng"; Đề 6, 13 và Toán 6: nhận xét). Thêm 📍 Trung điểm, ↗ Phân giác.

## Bản 1.70 (20/12/2026)
- ✏️ Bài luyện vẽ hình có máy chấm: 6 chương hình học, mỗi chương 3 bài + câu tương tự.

## Bản 1.71 (20/12/2026)
- 🎬 Video: Cô Vẹt (giọng nữ, xưng "cô") và Thầy Khủng Long (giọng nam, xưng "thầy"); gọi học sinh là "các con".
- Máy chọn giọng theo giới tính nhân vật; máy chưa có đủ giọng nam và nữ tiếng Việt thì hiện nút mở video bằng Microsoft Edge.

## Bản 1.72 – 1.76 (20/12/2026)
- 🎬 96 video đồ họa động cho mọi dạng bài Toán 6, 7 (Số và Đại số, Hình học, Thống kê – Xác suất): tranh mở đầu/kết thúc, nền theo nội dung, chữ bay, dấu ✓/✗, vòng tập hợp, trục số, bánh phân số, cân thăng bằng, biểu đồ, hình vẽ tự hiện nét; nhạc nền có nút tắt.
- Mỗi video: mở màn → kiến thức → ví dụ → bẫy hay nhầm → thử thách (đếm ngược 3 giây) → ghi nhớ.
- Xem hết video tính là một ngày học; Góc Má có ô "🎬 video đã xem".
- Dữ liệu video ở `video.js`: video viết thẳng dùng `VM(...)`, video chuyển từ kịch bản bảng đen dùng `chuyen(...)`; thêm hình riêng cho một cảnh bằng `THEM(mã chủ đề, dạng, cảnh, hình)`.
- Lưu ý khi đăng bản mới: tăng số phiên bản ở `sw.js` và `BAN_WEB` trong `index.html` cho khớp nhau (web chỉ tự tải lại 1 lần mỗi bản, không tự tải lại khi đang xem video).

## Bản 1.77 (21/12/2026)
- 📘 Đề ôn cuối kì I – Toán 6 – Đề 9 (Chuyên đề Tìm x và Tính biểu thức): 30 câu nhập đáp số, máy tự chấm (15 câu tính biểu thức, 15 câu tìm x; Chương I, II, III). Mã nguồn dễ đọc nằm ở cuối `hoc-lieu.js` (khối mã hoá cuối cùng).
  - Từ bản 1.78, đề này là **Đề 14** Toán 6 (số 9–13 đã dùng cho các đề MathX).

## Bản 1.72 (24/12/2026 — nhánh thứ hai, trùng số với bản 1.72 ngày 20/12)
- Sửa sao và ngày học:
  - Nộp đề ôn cuối kì có tự luận là được +30⭐ và tính ngày học ngay (trước đây phải tự chấm xong mới được).
  - Đề ôn chương: mỗi câu đúng +1⭐ (trước đây dưới 8 điểm không có sao).
  - Đọc bài học, xem video, làm bài của bé, làm đề từ 1 phút trở lên cũng tính là một ngày học.
  - Học trên nhiều máy: gộp đủ các lần làm của từng câu, nên sao ở các máy và ở Góc Má khớp nhau.
- Thêm 10 đề ôn cuối kì I: Toán 7 Đề 14–18 và Toán 6 Đề 9–13 (MathX — "Học toán cơ bản", chép đúng đề, có ghi nguồn).
- Bé Nhiên: 3 đề ôn cuối học kì 1 Toán 1 và 3 đề Tiếng Việt 1 (10 câu mỗi đề).
- Đề ôn cuối kì tách sang tệp de-on.js (hoc-lieu.js gần chạm giới hạn 3,8 MB mỗi lần tải lên GitHub). Bản gốc dễ đọc: ma-nguon/de-on-goc.js.

## Bản 1.72 — sửa lỗi (25/12/2026, web lophoc-v93)
- Sửa lỗi Góc Má không mở được (khung đỏ "Trang gặp lỗi … reading 'map'"): bảng "Chi tiết từng câu" chưa biết loại câu vẽ hình (thêm từ bản 1.70). Nay bảng ghi "Vẽ hình (máy chấm)" và số tiêu chí máy chấm. Học liệu và đề không đổi.

## Bản 1.78 (25/12/2026, web lophoc-v98) — gộp hai nhánh
- Bản 1.72 ngày 24/12 đã ghi đè phần việc của các bản 1.73–1.77 (ngày 20–21/12). Bản 1.78 gộp lại để có đủ cả hai bên:
  - 96 video đồ họa động có lại tranh động, nhạc nền và đồng hồ đếm ngược. Góc Má có lại ô "🎬 video đã xem".
  - Đề "Tìm x và Tính biểu thức" trở lại, nay là Đề 14 Toán 6.
  - Có lại phần chống web tự tải lại liên tục.
  - Giữ nguyên mọi thay đổi của bản 1.72 ngày 24/12 và bản sửa lỗi ngày 25/12.
- Trước mỗi lần đăng bản mới: kiểm tra trên GitHub xem có bản mới hơn bản mình đang sửa không, để không ghi đè việc của cuộc trò chuyện khác.

## Bản 1.79 (26/12/2026, web lophoc-v99) — bài mới cho bé Nhiên
- Tiếng Việt: 12 bài học vần còn thiếu, theo thứ tự SGK Tiếng Việt 1 tập một (Kết nối tri thức), bài 31 → 79 (be-tv-25 … be-tv-36).
- Toán 1: 10 bài luyện tập theo SGK (bài 6, 8, 9, 10, 11, 13, 16, 17, 18, 19–20), đặt ngay sau bài học cùng chủ đề (be-toan-41 … be-toan-50).
- Tiếng Anh: 8 chủ đề mới (đồ dùng học tập, con vật dưới biển, con vật nhỏ, thêm con vật, rau củ, đồ ăn vặt, số 11–20, thể thao) và 2 bài mẫu câu (câu lệnh trong lớp, lời chào – xin lỗi).
- Tiếng Trung: 10 bài mới (lời chào, con vật trong rừng, vật nuôi, màu sắc 2, rau củ, trường học, thiên nhiên, bàn ăn, hoạt động 2, cảm xúc).
- Mỗi bài 10 câu, 3 lựa chọn, có hình và giọng đọc như bài cũ. Câu hỏi do trợ lí AI (Claude) soạn, chưa được giáo viên duyệt.
- Mã nguồn: parts/them9-…-be5 (Tiếng Việt), -be6 (Toán), -be7 (Tiếng Anh), -be8 (Tiếng Trung).

## Bản 1.80 (26/12/2026, web lophoc-v100) — sửa cách đọc âm cho bé
- Âm đứng riêng đọc theo cách đọc âm của SGK lớp 1: ch → "chờ", nh → "nhờ", b → "bờ", k → "ca", gh → "gờ kép", ngh → "ngờ kép", gi → "di", qu → "quờ"… (trước đây máy đánh vần tên chữ cái, vd. "ch" thành "xê hát").
- Ô đáp án ở bài Tiếng Việt, Toán luôn đọc giọng Việt (trước đây ô chỉ có chữ không dấu như "a, o, u" bị đọc giọng Anh).
- Câu đã thu sẵn giọng Leda có âm đứng riêng: Má vào Góc Má → "Giọng đọc thu sẵn cho bé" bấm thu tiếp để thu lại các câu này.

## Bản 1.81 (27/12/2026, web lophoc-v101) — thêm đề luyện Tiếng Anh
- Bé Nhiên: 3 đề ôn Tiếng Anh 1 (be-de-anh-1 … 3), mỗi đề 10 câu, mục "Đề ôn cuối học kì 1" trong môn Tiếng Anh của bé — từ vựng Unit 1–8 và mẫu câu đã học.
- Tiếng Anh 6: Đề 6, 7, 8; Tiếng Anh 7: Đề 7, 8, 9 — đề rèn thêm Unit 1–6, 40 câu, cùng cấu trúc các đề đã có (phần viết lại câu con tự chấm).
- Câu hỏi do trợ lí AI (Claude) soạn, chưa được giáo viên duyệt. Hai khối dữ liệu mới nối vào cuối hoc-lieu.js và de-on.js (mã nguồn chưa mã hóa: be-de-anh.js, ck-anh-67-dot3.js).

## Bản 1.82 (29/12/2026, web lophoc-v102) — thêm Hình học 7
- Chương III (Góc và đường thẳng song song) và Chương IV (Tam giác bằng nhau): mỗi chương thêm 18 câu, câu nào cũng có câu tương tự — 10 bài tính có hình vẽ đúng tỉ lệ (H7GS, H7TG), 5 bài chứng minh điền từng bước (C7GS, C7TG), 3 bài vẽ hình máy chấm (V7GS-04…06, V7TG-04…06). Bài cũ giữ nguyên.
- Dạng câu mới `cm`: `buocCM: [{ t: 'câu có ___', lc: [lựa chọn], d: chỉ số đúng, g: gợi ý khi sai }]`. Nút lọc "🧩 Chứng minh" trong phần Luyện tập.
- 3 đề Chuyên đề Hình học (Toán 7, Đề 19–21): 60 phút, 10 điểm.
- Câu hỏi do trợ lí AI (Claude) soạn, chưa được giáo viên duyệt. Dữ liệu là khối mã hoá cuối cùng của hoc-lieu.js và de-on.js.

## Bản 1.83 (30/12/2026, web lophoc-v103) — Hình học 7 học kì II
- Chương IX (Quan hệ giữa các yếu tố trong tam giác) và Chương X (Một số hình khối trong thực tiễn): mỗi chương thêm 18 câu, câu nào cũng có câu tương tự — 10 bài tính có hình (H7QH, H7HK), 5 bài từng bước (C7QH chứng minh, C7HK bài thực tế), 3 bài vẽ hình máy chấm (V7QH-04…06, V7HK-01…03). Bài cũ giữ nguyên.
- 3 đề Chuyên đề Hình học học kì II, nằm ở mục mới "📗 Đề ôn học kì II" (đề có `ki: 2`, id ck-7toan-hk2-1…3). Khi đánh số đề cuối kì I tiếp theo, bỏ qua các đề có `ki: 2`.
- Câu hỏi do trợ lí AI (Claude) soạn, chưa được giáo viên duyệt.

## Bản 1.84 (30/12/2026, web lophoc-v104) — thay 10 đề tham khảo bằng đề tự soạn
- Toán 6 Đề 9–13 và Toán 7 Đề 14–18: gỡ đề chép từ tài liệu MathX, thay bằng đề tự biên soạn cùng cấu trúc (90 phút, 10 điểm). Mã đề mới: ck-6toan-9m … 13m, ck-7toan-14m … 18m.
- Kết quả và sao các con đã có ở 10 đề cũ vẫn giữ trong sổ; các đề khác không đổi.
- Câu hỏi do trợ lí AI (Claude) soạn, chưa được giáo viên duyệt.

## Bản 1.85 (30/12/2026, web lophoc-v105) — thay 4 đề của các trường bằng đề tự soạn
- Toán 6 Đề 8; Toán 7 Đề 11, 12 và Đề 13 (nâng cao, 120 phút): gỡ đề chép qua TOANMATH, thay bằng đề tự biên soạn cùng cấu trúc. Mã đề mới: ck-6toan-8m, ck-7toan-11m, 12m, 13m.
- Kết quả và sao ở đề cũ vẫn giữ; các đề khác không đổi. Câu hỏi do trợ lí AI (Claude) soạn, chưa được giáo viên duyệt.

## Bản 1.86 (30/12/2026, web lophoc-v106) — thay Toán 7 Đề 9 bằng đề tự soạn
- Gỡ đề của Trường THCS & THPT Lê Quý Đôn, thay bằng đề tự biên soạn cùng thang điểm. Mã đề mới: ck-7toan-9m.
- Kết quả và sao ở đề cũ vẫn giữ; các đề khác không đổi. Câu hỏi do trợ lí AI (Claude) soạn, chưa được giáo viên duyệt.

## Bản 1.87 (30/12/2026, web lophoc-v107) — thay Toán 7 Đề 10 bằng đề tự soạn
- Đề 10 cũ phỏng quá sát đề của Trường THCS & THPT Lê Quý Đôn; thay bằng đề tự biên soạn cùng thang điểm. Mã đề mới: ck-7toan-10m.
- Kết quả và sao ở đề cũ vẫn giữ; các đề khác không đổi. Câu hỏi do trợ lí AI (Claude) soạn, chưa được giáo viên duyệt.

## Bản 1.88 (31/12/2026, web lophoc-v108) — Tiếng Anh 6, 7: phát âm, trọng âm, động từ bất quy tắc
- Mỗi lớp thêm 7 chủ đề (6 phát âm – trọng âm, 1 động từ bất quy tắc), mỗi chủ đề 10 câu + 10 câu tương tự. Mã câu: PA6A…F, PA7A…F, DT6, DT7.
- Tab mới: 🔊 Nghe – đọc theo (thu âm, so với mẫu; không chấm giọng, không lưu, không gửi bản thu), 🎧 Nghe – chọn âm, 👏 Bấm âm nhấn, 📋 Bảng động từ, 🃏 Thẻ nhớ, ✍️ Tập viết V2.
- Thêm đề ôn "Ôn tập 5: Phát âm, trọng âm" cho lớp 6 và lớp 7. Các chủ đề mới không tính vào huy hiệu "Xong trọn một môn" để không làm mất huy hiệu con đã có.
- Phiên âm theo giọng Anh – Anh. Câu hỏi do trợ lí AI (Claude) soạn, chưa được giáo viên duyệt.
