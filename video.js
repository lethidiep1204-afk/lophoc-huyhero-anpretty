/* ==================== 🎬 VIDEO HOẠT HÌNH CÁC DẠNG BÀI — Cô Vẹt & Thầy Khủng Long ====================
   window.VIDEO['mã chủ đề'][số thứ tự dạng] = { phut, canh: [ { ai: 'vet' | 'khung', noi: 'lời đọc (cũng là phụ đề)', bang: 'dòng viết lên bảng',
     xoa: true (xoá bảng trước khi viết), cam: 'vui' | 'nham' | 'ngac', kieu: 'sai' | 'dung' | 'meo' (màu dòng trên bảng) } ] }
   Lời đọc viết bằng chữ (không dùng kí hiệu) để máy đọc đúng. Kịch bản do trợ lí AI (Claude) viết — 20/12/2026. Cấu trúc mỗi video: mở màn → kiến thức → ví dụ → bẫy hay nhầm → thử thách (đếm ngược 3 giây) → chốt. */
(function () {
  const F = (a, b) => '<span class="frac"><span>' + a + '</span><span>' + b + '</span></span>';
  const K = (ai, noi, bang, them) => Object.assign({ ai, noi }, bang ? { bang } : {}, them || {});
  const V = window.VIDEO = window.VIDEO || {};

  /* ============ TOÁN 6 – CHƯƠNG I. TẬP HỢP CÁC SỐ TỰ NHIÊN (20/12/2026, cấu trúc mới: mở màn → kiến thức → ví dụ → bẫy → thử thách → chốt) ============ */
  const DEM = { cho: 3, kieu: 'meo' }; // cảnh thử thách: dừng 3 giây cho con tự nghĩ
  V['toan6-so-tu-nhien'] = [
    /* Dạng 1. Viết tập hợp, dùng kí hiệu ∈, ∉ */
    { phut: 2, canh: [
      K('khung', 'Chào các bạn! Thầy Khủng Long đây. Đội bóng của thầy có bốn cầu thủ mặc áo số bốn, năm, sáu, bảy. Làm sao gom họ vào một nhóm cho gọn nhỉ?', '⚽ Áo số: 4, 5, 6, 7', { xoa: true }),
      K('vet', 'Cô Vẹt đây! Gom thành một tập hợp! Tập hợp, tập hợp! Tên tập hợp là chữ in hoa, các phần tử viết trong dấu ngoặc nhọn, cách nhau bởi dấu chấm phẩy.', 'A = {4; 5; 6; 7}', { cam: 'vui', kieu: 'meo' }),
      K('vet', 'Có hai cách viết. Cách một: liệt kê các phần tử, mỗi phần tử chỉ viết một lần.', 'Cách 1 – Liệt kê: A = {4; 5; 6; 7}'),
      K('vet', 'Cách hai: chỉ ra tính chất đặc trưng. A là tập hợp các số tự nhiên x lớn hơn ba và nhỏ hơn tám.', 'Cách 2 – Tính chất: A = {x ∈ ℕ | 3 < x < 8}'),
      K('khung', 'Còn kí hiệu thuộc và không thuộc? Số năm có trong đội, vậy năm thuộc A. Số tám không có, vậy tám không thuộc A.', '5 ∈ A        8 ∉ A', { kieu: 'dung' }),
      K('vet', 'Ví dụ: viết tập hợp M các số tự nhiên nhỏ hơn năm.', 'Ví dụ: M là tập hợp các số tự nhiên nhỏ hơn 5', { xoa: true }),
      K('khung', 'Dễ ợt! Một, hai, ba, bốn!', 'M = {1; 2; 3; 4} ?', { cam: 'nham', kieu: 'sai' }),
      K('vet', 'Khoan đã! Quên số không rồi! Số tự nhiên bắt đầu từ số không. Nhắc lại, nhắc lại: bắt đầu từ số không!', '✗ Thiếu số 0', { cam: 'ngac', kieu: 'sai' }),
      K('vet', 'Viết đúng là: M bằng không, một, hai, ba, bốn. Hoặc M là tập hợp các x thuộc N mà x nhỏ hơn năm.', 'M = {0; 1; 2; 3; 4} = {x ∈ ℕ | x < 5}', { kieu: 'dung' }),
      K('khung', 'Đến lượt thầy! Tập hợp các chữ số của số hai nghìn không trăm hai mươi sáu là: hai, không, hai, sáu!', 'C = {2; 0; 2; 6} ?', { xoa: true, cam: 'nham', kieu: 'sai' }),
      K('vet', 'Ối, số hai bị viết hai lần! Mỗi phần tử chỉ viết một lần thôi. Đúng là: không, hai, sáu.', '✓ C = {0; 2; 6}', { cam: 'ngac', kieu: 'dung' }),
      K('vet', 'Thử thách cho các bạn: A bằng bốn, năm, sáu, bảy. Số mười thuộc hay không thuộc A? Nghĩ nhanh nào!', 'Thử thách: A = {4; 5; 6; 7}.   10 … A ?', Object.assign({ xoa: true }, DEM)),
      K('khung', 'Mười không có trong A, nên mười không thuộc A!', '10 ∉ A ✓', { cam: 'vui', kieu: 'dung' }),
      K('vet', 'Ghi nhớ nè: Ngoặc nhọn ôm phần tử, mỗi bạn chỉ một lần, chấm phẩy ngăn ở giữa!', 'Ngoặc nhọn ôm phần tử – mỗi bạn chỉ một lần!', { kieu: 'meo' }),
      K('khung', 'Đập tay nào! Gràooo! Làm bài trên web để nhận sao nhé!', null, { cam: 'vui' })
    ] },
    /* Dạng 2. Đếm số phần tử của tập hợp */
    { phut: 2, canh: [
      K('vet', 'Cô Vẹt vừa nướng một hàng bánh, đánh số chẵn từ mười đến chín mươi tám. Có bao nhiêu cái bánh nhỉ?', '🧁 10; 12; 14; …; 98', { xoa: true }),
      K('khung', 'Để thầy đếm từng cái: mười, mười hai, mười bốn, mười sáu... ôi mỏi tay quá!', null, { cam: 'nham' }),
      K('vet', 'Không cần đếm từng cái! Công thức đây: số phần tử bằng số cuối trừ số đầu, chia cho khoảng cách, rồi cộng một.', 'Số phần tử = (số cuối − số đầu) : khoảng cách + 1', { kieu: 'meo' }),
      K('vet', 'Bước một: số đầu là mười, số cuối là chín mươi tám, hai số liền nhau cách nhau hai đơn vị.', 'Số đầu 10 · số cuối 98 · khoảng cách 2'),
      K('khung', 'Bước hai: chín mươi tám trừ mười bằng tám mươi tám, chia hai bằng bốn mươi tư. Có bốn mươi tư cái bánh!', '(98 − 10) : 2 = 44 cái ?', { cam: 'vui', kieu: 'sai' }),
      K('vet', 'Ấy ấy, quên cộng một rồi! Phép chia chỉ đếm số khoảng cách thôi.', '✗ Quên cộng 1', { cam: 'ngac', kieu: 'sai' }),
      K('vet', 'Giống hàng rào vậy: bốn khoảng thì có năm cái cọc. Số cọc luôn nhiều hơn số khoảng một cái.', '🪵—🪵—🪵—🪵—🪵   4 khoảng → 5 cọc', { kieu: 'meo' }),
      K('khung', 'À ra thế! Bốn mươi tư cộng một bằng bốn mươi lăm. Có bốn mươi lăm cái bánh!', '(98 − 10) : 2 + 1 = 45 phần tử ✓', { cam: 'vui', kieu: 'dung' }),
      K('vet', 'Thử thách: tập hợp các số tự nhiên từ năm đến hai mươi có bao nhiêu phần tử?', 'Thử thách: {5; 6; 7; …; 20} có mấy phần tử?', Object.assign({ xoa: true }, DEM)),
      K('khung', 'Hai mươi trừ năm bằng mười lăm, chia một vẫn là mười lăm, cộng một bằng mười sáu phần tử!', '(20 − 5) : 1 + 1 = 16 ✓', { cam: 'vui', kieu: 'dung' }),
      K('vet', 'Ghi nhớ: Cuối trừ đầu, chia khoảng cách, nhớ cộng một kẻo thiếu một!', 'Cuối trừ đầu, chia khoảng cách, cộng 1!', { kieu: 'meo' }),
      K('khung', 'Đập tay nào! Làm bài trên web để nhận sao nhé!', null, { cam: 'vui' })
    ] },
    /* Dạng 3. Số và chữ số; số La Mã */
    { phut: 2, canh: [
      K('khung', 'Áo đấu mới của thầy in số bốn nghìn sáu trăm tám mươi ba. Cô Vẹt hỏi: chữ số hàng trăm và số trăm là bao nhiêu? Hai cái đó giống nhau mà, đúng không?', '⚽ 4 683', { xoa: true, cam: 'nham' }),
      K('vet', 'Khác nhau đấy! Chữ số hàng trăm là một chữ số đứng ở hàng trăm. Còn số trăm là số còn lại khi bỏ đi hai chữ số cuối.', 'Chữ số hàng trăm: chữ số ở hàng trăm', { kieu: 'meo' }),
      K('vet', 'Số trăm: bỏ hai chữ số cuối, phần còn lại chính là số trăm.', 'Số trăm: bỏ 2 chữ số cuối', { kieu: 'meo' }),
      K('vet', 'Với số bốn nghìn sáu trăm tám mươi ba, chữ số hàng trăm là sáu.', '4 <u>6</u>83 → chữ số hàng trăm: 6'),
      K('vet', 'Bỏ hai chữ số cuối là tám và ba, còn lại bốn mươi sáu. Vậy số trăm là bốn mươi sáu.', '<u>46</u>83 → số trăm: 46', { kieu: 'dung' }),
      K('khung', 'Thầy hiểu rồi! Giống như có bốn mươi sáu túi, mỗi túi một trăm viên kẹo, còn lẻ tám mươi ba viên.', '46 túi × 100 viên + 83 viên lẻ = 4 683', { cam: 'vui' }),
      K('vet', 'Phần hai: số La Mã. Ba kí tự cơ bản: I là một, V là năm, X là mười.', 'I = 1      V = 5      X = 10', { xoa: true, kieu: 'meo' }),
      K('vet', 'Quy tắc vàng: kí tự nhỏ đứng trước kí tự lớn thì trừ. I đứng trước V là bốn, I đứng trước X là chín.', 'IV = 4      IX = 9'),
      K('khung', 'Viết mười bốn nhé: mười là X, bốn là I V. Ghép lại: X, I, V.', '14 = 10 + 4 = X + IV = XIV', { kieu: 'dung' }),
      K('khung', 'Còn số bốn, thầy viết bốn que I cho chắc ăn!', '4 = IIII ?', { xoa: true, cam: 'nham', kieu: 'sai' }),
      K('vet', 'Sai rồi! Một kí tự không được viết liền nhau quá ba lần. Số bốn phải là I V. Nhắc lại, nhắc lại: I V!', '✗ IIII   →   ✓ IV', { cam: 'ngac', kieu: 'dung' }),
      K('vet', 'Thử thách: X, I, X là số mấy?', 'Thử thách: XIX = ?', Object.assign({ xoa: true }, DEM)),
      K('khung', 'X là mười, I X là chín. Mười cộng chín bằng mười chín!', 'XIX = X + IX = 10 + 9 = 19 ✓', { cam: 'vui', kieu: 'dung' }),
      K('vet', 'Ghi nhớ: Nhỏ đứng trước lớn thì trừ, nhỏ đứng sau lớn thì cộng!', 'Nhỏ trước lớn: trừ – Nhỏ sau lớn: cộng', { kieu: 'meo' }),
      K('khung', 'Đập tay nào! Làm bài trên web để nhận sao nhé!', null, { cam: 'vui' })
    ] },
    /* Dạng 4. Tính nhanh, tính hợp lí */
    { phut: 2, canh: [
      K('vet', 'Cô Vẹt có bài toán: hai mươi lăm nhân ba mươi bảy nhân bốn. Thầy Khủng Long tính thử xem!', '25 · 37 · 4 = ?', { xoa: true }),
      K('khung', 'Hai mươi lăm nhân ba mươi bảy bằng... chín trăm hai mươi lăm. Rồi nhân bốn... ôi rối quá!', '25 · 37 = 925 … 😵', { cam: 'nham' }),
      K('vet', 'Có mẹo đó! Đổi chỗ và nhóm các số để được số tròn trăm, tròn nghìn. Nhớ các cặp bạn thân: hai mươi lăm nhân bốn bằng một trăm, một trăm hai mươi lăm nhân tám bằng một nghìn.', 'Cặp bạn thân: 25 · 4 = 100     125 · 8 = 1 000', { kieu: 'meo' }),
      K('vet', 'Ta ghép hai mươi lăm với bốn trước.', '25 · 37 · 4 = (25 · 4) · 37'),
      K('khung', 'Hai mươi lăm nhân bốn bằng một trăm. Một trăm nhân ba mươi bảy bằng ba nghìn bảy trăm. Nhanh như sút phạt đền!', '= 100 · 37 = 3 700 ✓', { cam: 'vui', kieu: 'dung' }),
      K('vet', 'Mẹo thứ hai: đặt thừa số chung ra ngoài. a nhân b cộng a nhân c bằng a nhân, mở ngoặc, b cộng c.', 'a · b + a · c = a · (b + c)', { xoa: true, kieu: 'meo' }),
      K('vet', 'Ví dụ: ba mươi bảy nhân bốn mươi sáu cộng ba mươi bảy nhân năm mươi tư.', '37 · 46 + 37 · 54'),
      K('khung', 'Ba mươi bảy có mặt hai lần, mời ra ngoài: ba mươi bảy nhân, bốn mươi sáu cộng năm mươi tư, bằng ba mươi bảy nhân một trăm, bằng ba nghìn bảy trăm.', '= 37 · (46 + 54) = 37 · 100 = 3 700 ✓', { kieu: 'dung' }),
      K('khung', 'Thầy làm bài này: ba mươi bảy nhân chín mươi chín cộng ba mươi bảy. Đặt ba mươi bảy ra ngoài thì còn ba mươi bảy nhân chín mươi chín!', '37 · 99 + 37 = 37 · 99 ?', { xoa: true, cam: 'nham', kieu: 'sai' }),
      K('vet', 'Ối! Ba mươi bảy đứng một mình chính là ba mươi bảy nhân một. Phải là ba mươi bảy nhân, chín mươi chín cộng một, bằng ba nghìn bảy trăm.', '✓ 37 · 99 + 37 · 1 = 37 · (99 + 1) = 3 700', { cam: 'ngac', kieu: 'dung' }),
      K('vet', 'Thử thách: tính nhanh một trăm hai mươi lăm nhân mười bảy nhân tám.', 'Thử thách: 125 · 17 · 8 = ?', Object.assign({ xoa: true }, DEM)),
      K('khung', 'Ghép một trăm hai mươi lăm với tám được một nghìn. Một nghìn nhân mười bảy bằng mười bảy nghìn!', '= (125 · 8) · 17 = 1 000 · 17 = 17 000 ✓', { cam: 'vui', kieu: 'dung' }),
      K('vet', 'Ghi nhớ: Tìm cặp bạn thân, ghép tròn trăm tròn nghìn, tính nhanh như chớp!', 'Tìm cặp bạn thân – ghép tròn trăm, tròn nghìn!', { kieu: 'meo' }),
      K('khung', 'Đập tay nào! Làm bài trên web để nhận sao nhé!', null, { cam: 'vui' })
    ] },
    /* Dạng 5. Tổng dãy số cách đều */
    { phut: 2, canh: [
      K('khung', 'Thầy tập tâng bóng: ngày thứ nhất tâng một quả, ngày thứ hai tâng hai quả, cứ thế đến ngày thứ năm mươi tâng năm mươi quả. Tổng cộng bao nhiêu quả?', '⚽ 1 + 2 + 3 + … + 50 = ?', { xoa: true }),
      K('vet', 'Cộng lần lượt từng số thì đến tối mất! Có mẹo ghép cặp rất hay.', null, { cam: 'vui' }),
      K('vet', 'Ghép số đầu với số cuối: một cộng năm mươi bằng năm mươi mốt. Hai cộng bốn mươi chín cũng bằng năm mươi mốt. Cặp nào cũng bằng năm mươi mốt!', '1 + 50 = 51    2 + 49 = 51    3 + 48 = 51 …', { kieu: 'meo' }),
      K('vet', 'Năm mươi số thì ghép được hai mươi lăm cặp. Từ đó có công thức: tổng bằng số đầu cộng số cuối, nhân với số số hạng, rồi chia hai.', 'Tổng = (số đầu + số cuối) · số số hạng : 2', { kieu: 'meo' }),
      K('khung', 'Bước một, đếm số số hạng: năm mươi trừ một, chia một, cộng một, bằng năm mươi số hạng.', 'Số số hạng: (50 − 1) : 1 + 1 = 50'),
      K('khung', 'Bước hai: một cộng năm mươi bằng năm mươi mốt, nhân năm mươi bằng hai nghìn năm trăm năm mươi, chia hai bằng một nghìn hai trăm bảy mươi lăm quả!', '(1 + 50) · 50 : 2 = 2 550 : 2 = 1 275 ✓', { cam: 'vui', kieu: 'dung' }),
      K('vet', 'Bài khó hơn chút: hai cộng bốn cộng sáu, cứ thế đến hai mươi.', '2 + 4 + 6 + … + 20', { xoa: true }),
      K('khung', 'Dễ! Hai cộng hai mươi bằng hai mươi hai, nhân hai mươi số hạng, chia hai bằng hai trăm hai mươi!', '(2 + 20) · 20 : 2 = 220 ?', { cam: 'nham', kieu: 'sai' }),
      K('vet', 'Ối! Đâu có hai mươi số hạng! Khoảng cách là hai, nên số số hạng bằng hai mươi trừ hai, chia hai, cộng một, bằng mười.', '✗ Số số hạng = (20 − 2) : 2 + 1 = 10', { cam: 'ngac', kieu: 'sai' }),
      K('khung', 'Vậy tổng bằng hai mươi hai nhân mười, chia hai, bằng một trăm mười.', '(2 + 20) · 10 : 2 = 110 ✓', { kieu: 'dung' }),
      K('vet', 'Thử thách: tính một cộng ba cộng năm cộng bảy cộng chín.', 'Thử thách: 1 + 3 + 5 + 7 + 9 = ?', Object.assign({ xoa: true }, DEM)),
      K('khung', 'Có năm số hạng. Một cộng chín bằng mười, nhân năm bằng năm mươi, chia hai bằng hai mươi lăm!', '(1 + 9) · 5 : 2 = 25 ✓', { cam: 'vui', kieu: 'dung' }),
      K('vet', 'Ghi nhớ: Đếm số hạng trước tiên, đầu cộng cuối, nhân rồi chia hai!', 'Đếm số hạng – đầu cộng cuối – nhân rồi chia 2', { kieu: 'meo' }),
      K('khung', 'Đập tay nào! Làm bài trên web để nhận sao nhé!', null, { cam: 'vui' })
    ] },
    /* Dạng 6. Luỹ thừa với số mũ tự nhiên */
    { phut: 2, canh: [
      K('vet', 'Cô Vẹt đan len: hàng thứ nhất hai mũi, mỗi hàng sau gấp đôi. Viết hai nhân hai nhân hai nhân hai nhân hai thì dài quá!', '🧶 2 · 2 · 2 · 2 · 2', { xoa: true }),
      K('vet', 'Ta viết gọn là hai mũ năm. Hai là cơ số, năm là số mũ. Số mũ cho biết có bao nhiêu thừa số bằng nhau.', '2 · 2 · 2 · 2 · 2 = 2<sup>5</sup>   (cơ số 2, số mũ 5)', { kieu: 'meo' }),
      K('vet', 'Quy tắc vàng thứ nhất: nhân hai lũy thừa cùng cơ số, giữ nguyên cơ số, cộng các số mũ.', 'a<sup>m</sup> · a<sup>n</sup> = a<sup>m + n</sup>', { kieu: 'meo' }),
      K('vet', 'Quy tắc vàng thứ hai: chia hai lũy thừa cùng cơ số, giữ nguyên cơ số, trừ các số mũ, với a khác không và m lớn hơn hoặc bằng n.', 'a<sup>m</sup> : a<sup>n</sup> = a<sup>m − n</sup>   (a ≠ 0, m ≥ n)', { kieu: 'meo' }),
      K('vet', 'Ví dụ: tìm x biết hai mũ x bằng sáu mươi tư.', 'Ví dụ: 2<sup>x</sup> = 64', { xoa: true }),
      K('khung', 'Bí kíp: viết sáu mươi tư thành lũy thừa cơ số hai. Hai, bốn, tám, mười sáu, ba mươi hai, sáu mươi tư: đúng sáu thừa số hai.', '64 = 2 · 2 · 2 · 2 · 2 · 2 = 2<sup>6</sup>'),
      K('khung', 'Hai vế cùng cơ số hai, nên số mũ bằng nhau: x bằng sáu!', '2<sup>x</sup> = 2<sup>6</sup>  ⇒  x = 6 ✓', { cam: 'vui', kieu: 'dung' }),
      K('khung', 'Để thầy thử: hai mũ ba bằng hai nhân ba, bằng sáu!', '2<sup>3</sup> = 2 · 3 = 6 ?', { xoa: true, cam: 'nham', kieu: 'sai' }),
      K('vet', 'Không phải! Hai mũ ba là ba thừa số hai nhân với nhau: hai nhân hai nhân hai bằng tám.', '✓ 2<sup>3</sup> = 2 · 2 · 2 = 8', { cam: 'ngac', kieu: 'dung' }),
      K('khung', 'Còn ba mũ hai nhân ba mũ bốn, thầy nhân hai số mũ: ba mũ tám!', '3<sup>2</sup> · 3<sup>4</sup> = 3<sup>8</sup> ?', { cam: 'nham', kieu: 'sai' }),
      K('vet', 'Lại nhầm! Nhân lũy thừa thì cộng số mũ: hai cộng bốn bằng sáu. Nhắc lại, nhắc lại: nhân thì cộng mũ!', '✓ 3<sup>2</sup> · 3<sup>4</sup> = 3<sup>6</sup>', { cam: 'ngac', kieu: 'dung' }),
      K('vet', 'Thử thách: viết năm mũ bảy chia năm mũ ba dưới dạng một lũy thừa.', 'Thử thách: 5<sup>7</sup> : 5<sup>3</sup> = ?', Object.assign({ xoa: true }, DEM)),
      K('khung', 'Chia thì trừ mũ: bảy trừ ba bằng bốn. Kết quả là năm mũ bốn!', '5<sup>7</sup> : 5<sup>3</sup> = 5<sup>4</sup> ✓', { cam: 'vui', kieu: 'dung' }),
      K('vet', 'Ghi nhớ: Nhân thì cộng mũ, chia thì trừ mũ, cơ số đứng yên không nhúc nhích!', 'Nhân: cộng mũ – Chia: trừ mũ – Cơ số giữ nguyên', { kieu: 'meo' }),
      K('khung', 'Đập tay nào! Làm bài trên web để nhận sao nhé!', null, { cam: 'vui' })
    ] },
    /* Dạng 7. Thứ tự thực hiện phép tính, tìm x */
    { phut: 2, canh: [
      K('khung', 'Thầy Khủng Long vừa nhận đề: mười tám cộng hai nhân ba mũ hai trừ mười chia năm. Thầy tính từ trái sang phải nhé!', '18 + 2 · 3<sup>2</sup> − 10 : 5', { xoa: true }),
      K('khung', 'Mười tám cộng hai bằng hai mươi, nhân chín bằng một trăm tám mươi...', '(18 + 2) · 9 = 180 … ?', { cam: 'nham', kieu: 'sai' }),
      K('vet', 'Dừng lại! Phép tính cũng phải xếp hàng như xếp hàng mua bánh. Nhắc lại, nhắc lại: lũy thừa, nhân chia, cộng trừ!', '✗ Không tính từ trái sang phải!', { cam: 'ngac', kieu: 'sai' }),
      K('vet', 'Quy tắc: biểu thức không có ngoặc thì làm lũy thừa trước, rồi nhân chia, cuối cùng cộng trừ.', 'Không ngoặc: Luỹ thừa → Nhân, chia → Cộng, trừ', { xoa: true, kieu: 'meo' }),
      K('vet', 'Có ngoặc thì làm trong ngoặc tròn trước, rồi đến ngoặc vuông, rồi ngoặc nhọn.', 'Có ngoặc: ( ) → [ ] → { }', { kieu: 'meo' }),
      K('vet', 'Làm lại nào. Bước một, lũy thừa: ba mũ hai bằng chín.', '18 + 2 · 3<sup>2</sup> − 10 : 5 = 18 + 2 · 9 − 10 : 5', { xoa: true }),
      K('khung', 'Bước hai, nhân chia: hai nhân chín bằng mười tám, mười chia năm bằng hai.', '= 18 + 18 − 2'),
      K('khung', 'Bước ba, cộng trừ: mười tám cộng mười tám bằng ba mươi sáu, trừ hai bằng ba mươi tư. Gràooo!', '= 36 − 2 = 34 ✓', { cam: 'vui', kieu: 'dung' }),
      K('vet', 'Phần hai: tìm x. Ví dụ: x trừ mười lăm, tất cả nhân ba, bằng bốn mươi lăm.', 'Tìm x: (x − 15) · 3 = 45', { xoa: true }),
      K('vet', 'Mẹo: coi cả cái ngoặc là một hộp bánh. Hộp nhân ba bằng bốn mươi lăm, vậy hộp bằng bốn mươi lăm chia ba, bằng mười lăm.', 'x − 15 = 45 : 3 = 15', { kieu: 'meo' }),
      K('khung', 'x trừ mười lăm bằng mười lăm, vậy x bằng mười lăm cộng mười lăm, bằng ba mươi.', 'x = 15 + 15 = 30'),
      K('vet', 'Thử lại: ba mươi trừ mười lăm bằng mười lăm, nhân ba bằng bốn mươi lăm. Chuẩn rồi!', 'Thử lại: (30 − 15) · 3 = 45 ✓', { cam: 'vui', kieu: 'dung' }),
      K('vet', 'Thử thách: tính hai mươi trừ bốn nhân ba.', 'Thử thách: 20 − 4 · 3 = ?', Object.assign({ xoa: true }, DEM)),
      K('khung', 'Nhân trước: bốn nhân ba bằng mười hai. Hai mươi trừ mười hai bằng tám. Lần này thầy không tính từ trái sang phải nữa đâu!', '20 − 4 · 3 = 20 − 12 = 8 ✓', { cam: 'vui', kieu: 'dung' }),
      K('vet', 'Ghi nhớ: Mũ đi đầu, nhân chia theo sau, cộng trừ xếp cuối, có ngoặc thì vào ngoặc trước!', 'Ngoặc → Mũ → Nhân, chia → Cộng, trừ', { kieu: 'meo' }),
      K('khung', 'Đập tay nào! Làm bài trên web để nhận sao nhé!', null, { cam: 'vui' })
    ] }
  ];
  V['toan6-so-tu-nhien'].nen = 'radial-gradient(circle at 50% 120%,#cfe8ff,#eef6ff 60%)';
  /* ============ 20/12/2026 — các chương Toán 6 còn lại (cấu trúc mới) ============ */
  const MO = (ai, noi, bang, cam) => K(ai, noi, bang, Object.assign({ xoa: true }, cam ? { cam } : {}));
  const CH = (ai, noi, bang) => K(ai, noi, bang, { kieu: 'meo' });
  const DU = (ai, noi, bang, cam) => K(ai, noi, bang, Object.assign({ kieu: 'dung' }, cam ? { cam } : {}));
  const BAY = (noi, bang) => K('khung', noi, bang, { xoa: true, cam: 'nham', kieu: 'sai' });
  const SUA = (noi, bang, kieu) => K('vet', noi, bang, { cam: 'ngac', kieu: kieu || 'dung' });
  const TT = (noi, bang) => K('vet', noi, bang, Object.assign({ xoa: true }, DEM));
  const DA = (noi, bang) => K('khung', noi, bang, { cam: 'vui', kieu: 'dung' });
  const HET = () => K('khung', 'Đập tay nào! Gràooo! Làm bài trên web để nhận sao nhé!', null, { cam: 'vui' });
  const VD2 = (...canh) => ({ phut: 2, canh });

  V['toan6-chia-het'] = [
    VD2( /* 1. Tìm ước và bội */
      MO('khung', 'Thầy có mười tám quả bóng, muốn chia đều vào các rổ, không thừa quả nào. Chia được thành mấy rổ nhỉ?', '⚽ 18 quả bóng → chia đều được mấy rổ?'),
      CH('vet', 'Số rổ phải là ước của mười tám! Nếu a chia hết cho b thì b là ước của a, còn a là bội của b.', 'a ⋮ b ⇒ b là ước của a, a là bội của b'),
      K('vet', 'Tìm ước: chia mười tám lần lượt cho một, hai, ba, và cứ thế, lấy những số chia hết.', 'Tìm Ư(18): chia 18 cho 1, 2, 3, …'),
      DU('khung', 'Mười tám chia hết cho một, hai, ba, sáu, chín và mười tám. Chia cho bốn, cho năm thì dư.', 'Ư(18) = {1; 2; 3; 6; 9; 18}'),
      CH('vet', 'Tìm bội: nhân bốn lần lượt với không, một, hai, ba. Bội của bốn là không, bốn, tám, mười hai, và còn mãi.', 'B(4) = {0; 4; 8; 12; 16; …}'),
      BAY('Ước của mười hai à? Dễ: hai, ba, bốn, sáu!', 'Ư(12) = {2; 3; 4; 6} ?'),
      SUA('Quên hai bạn quan trọng: số một và chính số mười hai! Số nào cũng có ước là một và chính nó.', '✓ Ư(12) = {1; 2; 3; 4; 6; 12}'),
      TT('Thử thách: hai mươi có phải là bội của sáu không?', 'Thử thách: 20 có là bội của 6?'),
      DA('Hai mươi chia sáu được ba, dư hai, không chia hết. Vậy hai mươi không phải bội của sáu!', '20 = 6 · 3 + 2 ⇒ 20 không là bội của 6 ✓'),
      CH('vet', 'Ghi nhớ: Ước thì chia hết, bội thì nhân lên, đừng quên số một và chính nó!', 'Ước: chia hết – Bội: nhân lên – nhớ 1 và chính nó'),
      HET()),
    VD2( /* 2. Tính chất chia hết của một tổng, một hiệu */
      MO('vet', 'Cô Vẹt có hai khay bánh: khay ba mươi sáu cái và khay bốn mươi hai cái. Gộp lại chia đều cho sáu bạn được không?', '🧁 36 + 42 có chia hết cho 6?'),
      K('khung', 'Để thầy cộng đã: bảy mươi tám, rồi chia sáu...', null, { cam: 'nham' }),
      CH('vet', 'Khỏi cộng! Tính chất một: nếu mọi số hạng đều chia hết cho m thì tổng chia hết cho m.', 'a ⋮ m và b ⋮ m ⇒ (a + b) ⋮ m'),
      DU('vet', 'Ba mươi sáu chia hết cho sáu, bốn mươi hai cũng chia hết cho sáu. Vậy tổng chia hết cho sáu!', '36 ⋮ 6, 42 ⋮ 6 ⇒ (36 + 42) ⋮ 6 ✓'),
      CH('vet', 'Tính chất hai: chỉ có một số hạng không chia hết cho m, các số hạng còn lại đều chia hết, thì tổng không chia hết cho m. Hiệu cũng vậy.', 'a ⋮ m, b không ⋮ m ⇒ (a + b) không ⋮ m'),
      DU('khung', 'Ví dụ ba mươi lăm cộng mười hai: ba mươi lăm chia hết cho năm, mười hai thì không. Vậy tổng không chia hết cho năm!', '35 ⋮ 5, 12 không ⋮ 5 ⇒ (35 + 12) không ⋮ 5 ✓'),
      BAY('Còn mười bảy cộng mười ba: cả hai đều không chia hết cho năm, vậy tổng chắc chắn không chia hết cho năm!', '17 + 13 không ⋮ 5 ?'),
      SUA('Ối! Tính chất hai chỉ dùng khi đúng một số hạng không chia hết. Mười bảy cộng mười ba bằng ba mươi, lại chia hết cho năm đấy!', '✓ 17 + 13 = 30 ⋮ 5'),
      TT('Thử thách: hiệu bảy mươi hai trừ mười lăm có chia hết cho ba không?', 'Thử thách: (72 − 15) có chia hết cho 3?'),
      DA('Bảy mươi hai chia hết cho ba, mười lăm cũng chia hết cho ba. Vậy hiệu chia hết cho ba!', '72 ⋮ 3, 15 ⋮ 3 ⇒ (72 − 15) ⋮ 3 ✓'),
      CH('vet', 'Ghi nhớ: Tất cả cùng chia hết thì tổng chia hết; một bạn lẻ loi thì tổng không chia hết!', 'Tất cả ⋮ m → tổng ⋮ m;  đúng một số không ⋮ m → tổng không ⋮ m'),
      HET()),
    VD2( /* 3. Dấu hiệu chia hết cho 2, 3, 5, 9 */
      MO('khung', 'Áo đấu mới số bốn trăm sáu mươi tám. Số này chia hết cho hai, ba, năm, chín không nhỉ? Chia thử từng cái thì lâu lắm!', '⚽ 468 chia hết cho 2? 3? 5? 9?'),
      CH('vet', 'Có dấu hiệu nhận biết! Chia hết cho hai: chữ số tận cùng là số chẵn. Chia hết cho năm: tận cùng là không hoặc năm.', '⋮ 2: tận cùng 0; 2; 4; 6; 8      ⋮ 5: tận cùng 0; 5'),
      CH('vet', 'Chia hết cho ba và cho chín thì nhìn tổng các chữ số. Tổng chia hết cho ba thì số chia hết cho ba; tổng chia hết cho chín thì số chia hết cho chín.', '⋮ 3, ⋮ 9: xét tổng các chữ số'),
      K('khung', 'Bốn trăm sáu mươi tám tận cùng là tám, số chẵn, nên chia hết cho hai. Tận cùng không phải không hay năm, nên không chia hết cho năm.', '468: ⋮ 2 ✓    không ⋮ 5'),
      DU('khung', 'Tổng các chữ số: bốn cộng sáu cộng tám bằng mười tám. Mười tám chia hết cho chín, nên số này chia hết cho chín, và cũng chia hết cho ba!', '4 + 6 + 8 = 18 ⇒ 468 ⋮ 9 và 468 ⋮ 3 ✓'),
      MO('vet', 'Ví dụ: điền chữ số vào dấu sao để bốn sao năm chia hết cho chín.', 'Ví dụ: 4*5 ⋮ 9'),
      DU('vet', 'Tổng bốn cộng sao cộng năm, tức chín cộng sao, phải chia hết cho chín. Vậy sao bằng không hoặc sao bằng chín: bốn trăm linh năm và bốn trăm chín mươi lăm.', '4 + * + 5 = 9 + * ⋮ 9 ⇒ * = 0 hoặc * = 9'),
      BAY('Hai trăm ba mươi tư tận cùng là bốn, mà bốn không chia hết cho ba, nên hai trăm ba mươi tư không chia hết cho ba!', '234 không ⋮ 3 ?'),
      SUA('Ối! Chia hết cho ba không nhìn chữ số tận cùng, mà cộng các chữ số: hai cộng ba cộng bốn bằng chín, chia hết cho ba. Vậy hai trăm ba mươi tư chia hết cho ba!', '✓ 2 + 3 + 4 = 9 ⇒ 234 ⋮ 3'),
      TT('Thử thách: số nào chia hết cho cả hai và năm: một trăm hai mươi lăm hay một trăm ba mươi?', 'Thử thách: 125 hay 130 chia hết cho cả 2 và 5?'),
      DA('Chia hết cho cả hai và năm thì tận cùng phải là không. Đáp án: một trăm ba mươi!', '130 ✓ (tận cùng là 0)'),
      CH('vet', 'Ghi nhớ: Hai, năm nhìn đuôi; ba, chín cộng hết các chữ số!', '2, 5: nhìn chữ số tận cùng – 3, 9: cộng các chữ số'),
      HET()),
    VD2( /* 4. Số nguyên tố, hợp số; phân tích ra thừa số nguyên tố */
      MO('vet', 'Cô Vẹt xếp cuộn len. Bảy cuộn chỉ xếp được một hàng bảy. Sáu cuộn thì xếp được một hàng sáu, hoặc hai hàng ba!', '🧶 7 = 1 · 7      6 = 1 · 6 = 2 · 3'),
      CH('vet', 'Số nguyên tố là số tự nhiên lớn hơn một, chỉ có hai ước là một và chính nó, như bảy.', 'Số nguyên tố: lớn hơn 1, chỉ có ước 1 và chính nó (2; 3; 5; 7; 11; …)'),
      CH('vet', 'Hợp số là số tự nhiên lớn hơn một, có nhiều hơn hai ước, như sáu. Số không và số một không phải số nguyên tố, cũng không phải hợp số.', 'Hợp số: lớn hơn 1, có hơn 2 ước (4; 6; 8; 9; …)   – 0 và 1: không là cả hai'),
      CH('khung', 'Phân tích ra thừa số nguyên tố là viết một số thành tích các số nguyên tố. Giống tháo khối đồ chơi ra từng viên nhỏ nhất!', 'Phân tích: viết thành tích các số nguyên tố'),
      MO('vet', 'Ví dụ: phân tích một trăm hai mươi. Chia lần lượt cho các số nguyên tố từ nhỏ đến lớn.', 'Ví dụ: 120 = ?'),
      K('khung', 'Một trăm hai mươi chia hai được sáu mươi. Sáu mươi chia hai được ba mươi. Ba mươi chia hai được mười lăm.', '120 : 2 = 60 → 60 : 2 = 30 → 30 : 2 = 15'),
      K('khung', 'Mười lăm không chia hết cho hai, chia ba được năm. Năm chia năm được một. Xong!', '15 : 3 = 5 → 5 : 5 = 1'),
      DU('vet', 'Vậy một trăm hai mươi bằng hai mũ ba nhân ba nhân năm.', '120 = 2<sup>3</sup> · 3 · 5 ✓'),
      BAY('Thầy phân tích nhanh: một trăm hai mươi bằng mười hai nhân mười!', '120 = 12 · 10 ?'),
      SUA('Chưa xong! Mười hai và mười đều là hợp số, phải tách tiếp đến khi chỉ còn các số nguyên tố.', '✗ 12 và 10 chưa phải số nguyên tố', 'sai'),
      TT('Thử thách: phân tích ba mươi sáu ra thừa số nguyên tố.', 'Thử thách: 36 = ?'),
      DA('Ba mươi sáu bằng hai nhân hai nhân ba nhân ba, bằng hai mũ hai nhân ba mũ hai!', '36 = 2<sup>2</sup> · 3<sup>2</sup> ✓'),
      CH('vet', 'Ghi nhớ: Chia mãi cho số nguyên tố, từ bé đến lớn, chia đến khi còn một!', 'Chia cho số nguyên tố từ bé đến lớn, đến khi được 1'),
      HET()),
    VD2( /* 5. Ước chung, ƯCLN và bài toán chia đều */
      MO('vet', 'Cô Vẹt có bốn mươi tám bánh quy và bảy mươi hai cái kẹo, muốn chia đều vào các túi quà, càng nhiều túi càng tốt. Được nhiều nhất mấy túi?', '🍪 48 bánh, 🍬 72 kẹo → nhiều túi nhất?'),
      CH('khung', 'Số túi phải là ước của cả bốn mươi tám và bảy mươi hai, lại phải lớn nhất. Đó là ước chung lớn nhất!', 'Số túi = ƯCLN(48, 72)'),
      CH('vet', 'Cách tìm: phân tích ra thừa số nguyên tố, chọn các thừa số chung, mỗi thừa số lấy số mũ nhỏ nhất, rồi nhân lại.', 'ƯCLN: thừa số CHUNG, số mũ NHỎ NHẤT'),
      K('vet', 'Bốn mươi tám bằng hai mũ bốn nhân ba. Bảy mươi hai bằng hai mũ ba nhân ba mũ hai.', '48 = 2<sup>4</sup> · 3      72 = 2<sup>3</sup> · 3<sup>2</sup>'),
      DU('khung', 'Thừa số chung là hai và ba. Hai lấy mũ ba, ba lấy mũ một. Hai mũ ba nhân ba bằng hai mươi tư. Được hai mươi tư túi!', 'ƯCLN(48, 72) = 2<sup>3</sup> · 3 = 24 túi ✓', 'vui'),
      CH('vet', 'Mỗi túi có hai bánh và ba kẹo. Còn các ước chung chính là các ước của ước chung lớn nhất.', '48 : 24 = 2 bánh;  72 : 24 = 3 kẹo      ƯC = Ư(ƯCLN)'),
      BAY('Thầy lấy số mũ lớn nhất cho chắc: hai mũ bốn nhân ba mũ hai bằng một trăm bốn mươi tư!', 'ƯCLN = 2<sup>4</sup> · 3<sup>2</sup> = 144 ?'),
      SUA('Ối! Ước chung lớn nhất không thể lớn hơn chính các số đó. Lấy số mũ nhỏ nhất cơ! Số mũ lớn nhất là dành cho bội chung nhỏ nhất.', '✗ 144 lớn hơn cả 48 – vô lí!', 'sai'),
      TT('Thử thách: tìm ước chung lớn nhất của mười hai và mười tám.', 'Thử thách: ƯCLN(12, 18) = ?'),
      DA('Mười hai bằng hai mũ hai nhân ba, mười tám bằng hai nhân ba mũ hai. Lấy hai nhân ba bằng sáu!', 'ƯCLN(12, 18) = 2 · 3 = 6 ✓'),
      CH('vet', 'Ghi nhớ: Ước chung lớn nhất: chung thôi, mũ nhỏ thôi!', 'ƯCLN: chung – mũ nhỏ nhất'),
      HET()),
    VD2( /* 6. Bội chung, BCNN và bài toán gặp lại */
      MO('khung', 'Thầy cứ mười hai ngày đá một trận, Cô Vẹt cứ mười tám ngày làm một mẻ bánh lớn. Hôm nay cả hai cùng làm. Sau ít nhất bao nhiêu ngày lại trùng nhau?', '⚽ 12 ngày, 🧁 18 ngày → trùng lại sau ít nhất?'),
      CH('vet', 'Số ngày phải là bội của cả mười hai và mười tám, lại nhỏ nhất khác không. Đó là bội chung nhỏ nhất!', 'Số ngày = BCNN(12, 18)'),
      CH('vet', 'Cách tìm: phân tích ra thừa số nguyên tố, chọn các thừa số chung và riêng, mỗi thừa số lấy số mũ lớn nhất, rồi nhân lại.', 'BCNN: thừa số CHUNG và RIÊNG, số mũ LỚN NHẤT'),
      K('khung', 'Mười hai bằng hai mũ hai nhân ba. Mười tám bằng hai nhân ba mũ hai.', '12 = 2<sup>2</sup> · 3      18 = 2 · 3<sup>2</sup>'),
      DU('vet', 'Hai lấy mũ hai, ba lấy mũ hai. Hai mũ hai nhân ba mũ hai bằng ba mươi sáu. Sau ba mươi sáu ngày lại trùng nhau!', 'BCNN(12, 18) = 2<sup>2</sup> · 3<sup>2</sup> = 36 ngày ✓'),
      CH('vet', 'Các bội chung là các bội của bội chung nhỏ nhất: không, ba mươi sáu, bảy mươi hai, và cứ thế.', 'BC(12, 18) = {0; 36; 72; 108; …}'),
      BAY('Thầy nhân luôn: mười hai nhân mười tám bằng hai trăm mười sáu ngày!', '12 · 18 = 216 ngày ?'),
      SUA('Hai trăm mười sáu đúng là bội chung, nhưng chưa nhỏ nhất. Mới ba mươi sáu ngày đã trùng rồi!', '✗ 216 là bội chung nhưng không nhỏ nhất – BCNN = 36', 'sai'),
      TT('Thử thách: tìm bội chung nhỏ nhất của bốn và sáu.', 'Thử thách: BCNN(4, 6) = ?'),
      DA('Bốn bằng hai mũ hai, sáu bằng hai nhân ba. Lấy hai mũ hai nhân ba bằng mười hai!', 'BCNN(4, 6) = 2<sup>2</sup> · 3 = 12 ✓'),
      CH('vet', 'Ghi nhớ: Bội chung nhỏ nhất: chung riêng lấy hết, mũ to nhất!', 'BCNN: chung và riêng – mũ lớn nhất'),
      HET())
  ];
  V['toan6-chia-het'].nen = 'radial-gradient(circle at 50% 120%,#d9f5d6,#f0fbee 60%)';

  V['toan6-so-nguyen'] = [
    VD2( /* 1. Số nguyên âm, trục số, số đối */
      MO('khung', 'Brrr! Sáng nay sân bóng lạnh âm năm độ C, tức là dưới không độ năm độ. Trưa ấm lên tám độ. Nhiệt độ buổi trưa là bao nhiêu?', '🌡️ −5 °C, tăng thêm 8 °C → ? °C'),
      CH('vet', 'Số âm dùng cho những gì ngược hướng: dưới không độ, dưới mực nước biển, nợ tiền, thua bàn.', 'Số nguyên âm: −1; −2; −3; …  (dưới 0 °C, nợ, thua…)'),
      CH('vet', 'Trên trục số, số âm nằm bên trái số không, số dương nằm bên phải.', '←  −3   −2   −1   0   1   2   3  →'),
      DU('khung', 'Từ âm năm đi sang phải tám bước: âm bốn, âm ba, âm hai, âm một, không, một, hai, ba. Trưa ba độ C!', '−5 + 8 = 3 (°C) ✓', 'vui'),
      CH('vet', 'Hai số đối nhau nằm hai bên số không và cách đều số không, như ba và âm ba. Số đối của không là không.', 'Số đối: 3 và −3;   số đối của 0 là 0'),
      BAY('Số đối của âm bảy là... âm bảy luôn!', 'Số đối của −7 là −7 ?'),
      SUA('Không phải! Số đối nằm ở bên kia số không. Số đối của âm bảy là bảy.', '✓ Số đối của −7 là 7'),
      TT('Thử thách: tàu ngầm ở độ sâu ba mươi mét dưới mực nước biển. Viết bằng số nguyên thế nào?', 'Thử thách: dưới mực nước biển 30 m → ?'),
      DA('Dưới mực nước biển là âm. Âm ba mươi mét!', '−30 m ✓'),
      CH('vet', 'Ghi nhớ: Trái số không là âm, phải số không là dương, số đối đứng hai bên như soi gương!', 'Trái 0: âm – Phải 0: dương – Số đối: cách đều 0'),
      HET()),
    VD2( /* 2. So sánh số nguyên */
      MO('vet', 'Bốn chú chim đậu trên trục số: hai, âm bảy, không, âm ba. Xếp từ bé đến lớn giúp Cô Vẹt nào!', 'Sắp xếp tăng dần: 2; −7; 0; −3'),
      CH('vet', 'Trên trục số nằm ngang, số bên trái luôn nhỏ hơn số bên phải. Nên số âm nhỏ hơn không, không nhỏ hơn số dương.', 'Số âm < 0 < số dương'),
      K('khung', 'Còn hai số âm? Âm bảy với âm ba: bảy to hơn ba, vậy âm bảy lớn hơn!', '−7 > −3 ?', { cam: 'nham', kieu: 'sai' }),
      SUA('Ngược lại mới đúng! Nợ bảy nghìn còn tệ hơn nợ ba nghìn. Hai số âm, số nào có phần số tự nhiên lớn hơn thì nhỏ hơn.', '✓ −7 < −3  (nợ 7 nghìn tệ hơn nợ 3 nghìn)'),
      DU('khung', 'À! Vậy xếp tăng dần: âm bảy, âm ba, không, hai.', '−7 < −3 < 0 < 2 ✓', 'vui'),
      BAY('So sánh âm một và không: âm một có số một, lớn hơn không!', '−1 > 0 ?'),
      SUA('Sai rồi! Mọi số âm đều nhỏ hơn không. Âm một nhỏ hơn không.', '✓ −1 < 0'),
      TT('Thử thách: số nào lớn hơn, âm mười hai hay âm hai mươi?', 'Thử thách: −12 hay −20 lớn hơn?'),
      DA('Hai mươi lớn hơn mười hai, nên âm hai mươi nhỏ hơn. Âm mười hai lớn hơn!', '−12 > −20 ✓'),
      CH('vet', 'Ghi nhớ: Đứng bên trái là nhỏ hơn; hai số âm, phần số to thì số lại nhỏ!', 'Bên trái nhỏ hơn – Hai số âm: phần số lớn thì số nhỏ'),
      HET()),
    VD2( /* 3. Cộng, trừ số nguyên; quy tắc dấu ngoặc */
      MO('khung', 'Trận đầu đội thầy thua ba bàn, trận sau thắng năm bàn. Hiệu số bàn thắng là bao nhiêu?', '⚽ (−3) + 5 = ?'),
      DU('vet', 'Cộng hai số khác dấu: lấy phần số lớn trừ phần số nhỏ, mang dấu của số có phần số lớn hơn. Năm trừ ba bằng hai, mang dấu cộng.', '(−3) + 5 = 5 − 3 = 2'),
      CH('vet', 'Cộng hai số cùng dấu: cộng hai phần số, giữ nguyên dấu. Âm bốn cộng âm sáu bằng âm mười.', '(−4) + (−6) = −(4 + 6) = −10'),
      CH('vet', 'Trừ một số là cộng với số đối của nó. Bỏ ngoặc có dấu trừ đằng trước thì đổi dấu mọi số hạng trong ngoặc.', 'a − b = a + (−b)      −(a − b + c) = −a + b − c'),
      MO('vet', 'Ví dụ: mười bảy trừ âm tám, trừ ba mươi.', 'Ví dụ: 17 − (−8) − 30'),
      DU('khung', 'Trừ âm tám thành cộng tám: mười bảy cộng tám bằng hai mươi lăm. Hai mươi lăm trừ ba mươi bằng âm năm.', '= 17 + 8 − 30 = 25 − 30 = −5 ✓'),
      BAY('Bỏ ngoặc nè: hai mươi trừ, mở ngoặc năm trừ ba, bằng hai mươi trừ năm trừ ba!', '20 − (5 − 3) = 20 − 5 − 3 ?'),
      SUA('Quên đổi dấu rồi! Trước ngoặc có dấu trừ, nên trừ ba phải thành cộng ba. Hai mươi trừ năm cộng ba bằng mười tám.', '✓ 20 − (5 − 3) = 20 − 5 + 3 = 18'),
      TT('Thử thách: tính âm chín cộng bốn.', 'Thử thách: (−9) + 4 = ?'),
      DA('Khác dấu: chín trừ bốn bằng năm, mang dấu của âm chín. Kết quả âm năm!', '(−9) + 4 = −5 ✓'),
      CH('vet', 'Ghi nhớ: Cùng dấu thì cộng, khác dấu thì trừ, dấu theo bạn lớn; ngoặc có dấu trừ, đổi dấu cả nhà!', 'Cùng dấu: cộng – Khác dấu: trừ, dấu theo số lớn – Ngoặc có “−”: đổi dấu'),
      HET()),
    VD2( /* 4. Nhân, chia số nguyên; dấu của tích */
      MO('vet', 'Cô Vẹt có câu thần chú về dấu: bạn của bạn là bạn, thù của thù là bạn, bạn của thù là thù!', '(+) · (+) = +     (−) · (−) = +     (+) · (−) = −', 'vui'),
      CH('vet', 'Nghĩa là nhân hoặc chia hai số cùng dấu được số dương, khác dấu được số âm.', 'Cùng dấu → dương      Khác dấu → âm'),
      DU('khung', 'Âm sáu nhân năm: khác dấu, âm ba mươi. Âm sáu nhân âm năm: cùng dấu, ba mươi!', '(−6) · 5 = −30      (−6) · (−5) = 30'),
      CH('vet', 'Nhiều thừa số thì đếm số thừa số âm: chẵn thì tích dương, lẻ thì tích âm.', 'Số thừa số âm: chẵn → tích dương;  lẻ → tích âm'),
      MO('vet', 'Ví dụ: âm bốn nhân âm hai mươi lăm nhân âm ba.', 'Ví dụ: (−4) · (−25) · (−3)'),
      DU('khung', 'Có ba thừa số âm, ba là số lẻ, tích mang dấu âm. Bốn nhân hai mươi lăm bằng một trăm, nhân ba bằng ba trăm. Kết quả âm ba trăm!', '= −(4 · 25 · 3) = −300 ✓'),
      BAY('Âm hai nhân âm ba bằng âm sáu, vì có dấu âm thì kết quả âm!', '(−2) · (−3) = −6 ?'),
      SUA('Ối! Cùng dấu thì dương. Thù của thù là bạn! Âm hai nhân âm ba bằng sáu.', '✓ (−2) · (−3) = 6'),
      TT('Thử thách: âm bốn mươi tám chia sáu bằng bao nhiêu?', 'Thử thách: (−48) : 6 = ?'),
      DA('Khác dấu nên âm. Bốn mươi tám chia sáu bằng tám. Kết quả âm tám!', '(−48) : 6 = −8 ✓'),
      CH('vet', 'Ghi nhớ: Cùng dấu thì dương, khác dấu thì âm, nhiều thừa số thì đếm số âm chẵn hay lẻ!', 'Cùng dấu: + – Khác dấu: − – Đếm số thừa số âm'),
      HET()),
    VD2( /* 5. Bội và ước của số nguyên */
      MO('khung', 'Hồi trước, ước của sáu là một, hai, ba, sáu. Giờ có thêm số âm, có gì mới không?', 'Ư(6) trong ℕ: {1; 2; 3; 6}'),
      CH('vet', 'Có chứ! Với số nguyên, nếu a bằng b nhân q, với q là số nguyên, thì b là ước của a và a là bội của b.', 'a = b · q (q ∈ ℤ) ⇒ b là ước của a, a là bội của b'),
      CH('vet', 'Âm hai nhân âm ba cũng bằng sáu, nên âm hai, âm ba cũng là ước của sáu. Ước của a gồm các ước dương và số đối của chúng.', '6 = (−2) · (−3) ⇒ −2 và −3 cũng là ước của 6'),
      DU('khung', 'Vậy ước của sáu là một, âm một, hai, âm hai, ba, âm ba, sáu, âm sáu. Tám ước tất cả!', 'Ư(6) = {±1; ±2; ±3; ±6} – 8 ước ✓'),
      CH('vet', 'Bội của ba gồm không, ba, âm ba, sáu, âm sáu, và cứ thế.', 'B(3) = {0; ±3; ±6; ±9; …}'),
      BAY('Ước của bốn: một, hai, bốn. Xong!', 'Ư(4) = {1; 2; 4} ?'),
      SUA('Thiếu một nửa rồi! Phải có cả âm một, âm hai, âm bốn nữa.', '✓ Ư(4) = {±1; ±2; ±4}'),
      TT('Thử thách: âm mười lăm có phải là bội của năm không?', 'Thử thách: −15 có là bội của 5?'),
      DA('Âm mười lăm bằng năm nhân âm ba. Có! Âm mười lăm là bội của năm.', '−15 = 5 · (−3) ✓'),
      CH('vet', 'Ghi nhớ: Ước số nguyên đi theo cặp, có dương thì có âm!', 'Ước của số nguyên: có ±'),
      HET()),
    VD2( /* 6. Tìm số nguyên x */
      MO('vet', 'Đố vui: gấp đôi một số rồi cộng mười lăm thì được âm bảy. Số đó là bao nhiêu?', 'Tìm x: 2x + 15 = −7'),
      CH('vet', 'Quy tắc chuyển vế: chuyển một số hạng từ vế này sang vế kia thì phải đổi dấu. Cộng thành trừ, trừ thành cộng.', 'Chuyển vế: đổi dấu  (+ → −,   − → +)'),
      K('khung', 'Chuyển mười lăm sang phải thành trừ mười lăm: hai x bằng âm bảy trừ mười lăm, bằng âm hai mươi hai.', '2x = −7 − 15 = −22'),
      DU('khung', 'Hai x bằng âm hai mươi hai, vậy x bằng âm hai mươi hai chia hai, bằng âm mười một.', 'x = (−22) : 2 = −11 ✓'),
      DU('vet', 'Thử lại: hai nhân âm mười một bằng âm hai mươi hai, cộng mười lăm bằng âm bảy. Chuẩn!', 'Thử lại: 2 · (−11) + 15 = −7 ✓', 'vui'),
      BAY('Bài này: x trừ tám bằng âm ba. Chuyển tám sang: x bằng âm ba trừ tám, bằng âm mười một!', 'x − 8 = −3 ⇒ x = −3 − 8 = −11 ?'),
      SUA('Quên đổi dấu! Trừ tám chuyển sang vế phải thành cộng tám: x bằng âm ba cộng tám, bằng năm.', '✓ x = −3 + 8 = 5'),
      TT('Thử thách: tìm x biết x cộng chín bằng bốn.', 'Thử thách: x + 9 = 4'),
      DA('Chuyển chín sang thành trừ chín: x bằng bốn trừ chín, bằng âm năm!', 'x = 4 − 9 = −5 ✓'),
      CH('vet', 'Ghi nhớ: Qua cầu thì đổi dấu, làm xong nhớ thử lại!', 'Chuyển vế đổi dấu – Tìm xong thử lại'),
      HET())
  ];
  V['toan6-so-nguyen'].nen = 'radial-gradient(circle at 50% 120%,#d6e6ff,#eef3ff 60%)';

  V['toan6-phan-so'] = [
    VD2( /* 1. Hai phân số bằng nhau, tìm số chưa biết */
      MO('vet', 'Cô Vẹt cắt bánh: một nửa cái bánh với hai phần tư cái bánh, phần nào nhiều hơn?', '🎂 ' + F(1, 2) + ' và ' + F(2, 4)),
      DU('khung', 'Bằng nhau! Hai phần tư chia cả tử và mẫu cho hai là được một phần hai mà.', F(1, 2) + ' = ' + F(2, 4), 'vui'),
      CH('vet', 'Quy tắc: a phần b bằng c phần d khi a nhân d bằng b nhân c. Gọi là nhân chéo.', F('a', 'b') + ' = ' + F('c', 'd') + '  khi  a · d = b · c'),
      DU('khung', 'Thử nhé: một nhân bốn bằng bốn, hai nhân hai bằng bốn. Bằng nhau thật!', '1 · 4 = 2 · 2 ✓'),
      MO('vet', 'Ví dụ: tìm x biết x phần sáu bằng âm mười phần mười lăm.', 'Ví dụ: ' + F('x', 6) + ' = ' + F('−10', 15)),
      K('khung', 'Nhân chéo: x nhân mười lăm bằng sáu nhân âm mười, bằng âm sáu mươi.', 'x · 15 = 6 · (−10) = −60'),
      DU('khung', 'x bằng âm sáu mươi chia mười lăm, bằng âm bốn!', 'x = (−60) : 15 = −4 ✓', 'vui'),
      BAY('Hai phần ba với ba phần bốn: thầy nhân hai với ba, ba với bốn. Sáu khác mười hai, nên không bằng nhau!', F(2, 3) + ' và ' + F(3, 4) + ':  2 · 3 ≠ 3 · 4 ?'),
      SUA('Kết luận đúng nhưng nhân sai cặp rồi! Phải nhân chéo: tử bên này với mẫu bên kia. Hai nhân bốn bằng tám, ba nhân ba bằng chín. Tám khác chín.', '✓ 2 · 4 = 8 ≠ 3 · 3 = 9'),
      TT('Thử thách: ba phần bốn có bằng chín phần mười hai không?', 'Thử thách: ' + F(3, 4) + ' = ' + F(9, 12) + ' ?'),
      DA('Ba nhân mười hai bằng ba mươi sáu, bốn nhân chín bằng ba mươi sáu. Bằng nhau!', '3 · 12 = 4 · 9 = 36 ✓'),
      CH('vet', 'Ghi nhớ: Phân số bằng nhau thì nhân chéo bằng nhau!', 'Bằng nhau ⇔ nhân chéo bằng nhau'),
      HET()),
    VD2( /* 2. Rút gọn phân số */
      MO('khung', 'Ba mươi sáu phần tám mươi tư cái bánh pizza. Số to quá, đọc mỏi cả miệng!', '🍕 ' + F(36, 84)),
      CH('vet', 'Rút gọn thôi! Chia cả tử và mẫu cho cùng một ước chung khác một. Chia cho ước chung lớn nhất thì được phân số tối giản ngay.', 'Rút gọn: chia cả tử và mẫu cho ƯCLN'),
      MO('vet', 'Ví dụ: rút gọn âm ba mươi sáu phần tám mươi tư.', 'Ví dụ: ' + F('−36', 84)),
      K('khung', 'Ước chung lớn nhất của ba mươi sáu và tám mươi tư là mười hai.', 'ƯCLN(36, 84) = 12'),
      DU('khung', 'Chia cả tử và mẫu cho mười hai: âm ba phần bảy. Tối giản rồi!', F('−36', 84) + ' = ' + F('−36 : 12', '84 : 12') + ' = ' + F('−3', 7) + ' ✓'),
      CH('vet', 'Nếu mẫu âm thì đổi dấu cả tử và mẫu cho mẫu dương. Năm phần âm tám bằng âm năm phần tám.', F(5, '−8') + ' = ' + F('−5', 8)),
      BAY('Rút gọn mười hai phần mười tám: chia cho hai được sáu phần chín. Xong!', F(12, 18) + ' = ' + F(6, 9) + ' ?'),
      SUA('Chưa xong! Sáu và chín vẫn còn chia hết cho ba. Sáu phần chín bằng hai phần ba. Chia ngay cho ước chung lớn nhất là sáu thì một bước ra luôn.', '✓ ' + F(12, 18) + ' = ' + F('12 : 6', '18 : 6') + ' = ' + F(2, 3)),
      TT('Thử thách: rút gọn hai mươi phần ba mươi.', 'Thử thách: ' + F(20, 30) + ' = ?'),
      DA('Ước chung lớn nhất là mười. Hai mươi chia mười bằng hai, ba mươi chia mười bằng ba. Hai phần ba!', F(20, 30) + ' = ' + F(2, 3) + ' ✓'),
      CH('vet', 'Ghi nhớ: Rút gọn đến khi tối giản, mẫu âm thì đổi dấu cả đôi!', 'Rút gọn đến tối giản – Mẫu luôn dương'),
      HET()),
    VD2( /* 3. So sánh phân số */
      MO('vet', 'Cô Vẹt ăn hai phần ba cái bánh, Thầy Khủng Long ăn ba phần tư cái bánh. Ai ăn nhiều hơn?', '🎂 ' + F(2, 3) + ' và ' + F(3, 4)),
      CH('vet', 'Quy tắc: quy đồng về cùng một mẫu dương, rồi so sánh tử. Tử lớn hơn thì phân số lớn hơn.', 'Quy đồng mẫu dương → so sánh tử'),
      DU('khung', 'Mẫu chung mười hai: hai phần ba bằng tám phần mười hai, ba phần tư bằng chín phần mười hai. Thầy ăn nhiều hơn! Gràooo!', F(2, 3) + ' = ' + F(8, 12) + ' < ' + F(9, 12) + ' = ' + F(3, 4), 'vui'),
      MO('vet', 'Ví dụ khó hơn: so sánh âm năm phần sáu và âm bảy phần chín.', 'Ví dụ: ' + F('−5', 6) + ' và ' + F('−7', 9)),
      K('vet', 'Mẫu chung mười tám: âm năm phần sáu bằng âm mười lăm phần mười tám, âm bảy phần chín bằng âm mười bốn phần mười tám.', F('−5', 6) + ' = ' + F('−15', 18) + ';    ' + F('−7', 9) + ' = ' + F('−14', 18)),
      DU('khung', 'Âm mười lăm nhỏ hơn âm mười bốn, nên âm năm phần sáu nhỏ hơn âm bảy phần chín.', F('−5', 6) + ' < ' + F('−7', 9) + ' ✓'),
      BAY('So sánh một phần ba và một phần năm: năm lớn hơn ba, vậy một phần năm lớn hơn!', F(1, 3) + ' < ' + F(1, 5) + ' ?'),
      SUA('Ngược rồi! Cùng một cái bánh, chia năm phần thì mỗi phần nhỏ hơn chia ba phần. Hai phân số cùng tử dương, mẫu nào lớn hơn thì phân số đó nhỏ hơn.', '✓ ' + F(1, 3) + ' > ' + F(1, 5)),
      TT('Thử thách: so sánh ba phần năm với một.', 'Thử thách: ' + F(3, 5) + ' và 1'),
      DA('Tử và mẫu đều dương, tử nhỏ hơn mẫu, nên ba phần năm nhỏ hơn một!', F(3, 5) + ' < 1 ✓'),
      CH('vet', 'Ghi nhớ: Muốn so phân số, cùng mẫu dương trước, rồi so tử sau!', 'Cùng mẫu dương → so tử'),
      HET()),
    VD2( /* 4. Cộng, trừ, nhân, chia phân số; hỗn số */
      MO('khung', 'Thầy ăn hai cái bánh và một phần ba cái, rồi ăn thêm một cái và ba phần tư cái. Tổng cộng bao nhiêu cái?', '🎂 2' + F(1, 3) + ' + 1' + F(3, 4) + ' = ?'),
      CH('vet', 'Cộng, trừ phân số: quy đồng mẫu, rồi cộng hoặc trừ các tử, giữ nguyên mẫu.', 'Cộng, trừ: quy đồng mẫu → cộng, trừ tử'),
      CH('vet', 'Nhân: tử nhân tử, mẫu nhân mẫu. Chia: nhân với phân số nghịch đảo của số chia.', 'Nhân: tử · tử, mẫu · mẫu      Chia: nhân với nghịch đảo'),
      CH('vet', 'Hỗn số đổi ra phân số: lấy phần nguyên nhân mẫu, cộng tử. Hai và một phần ba bằng bảy phần ba. Một và ba phần tư bằng bảy phần tư.', '2' + F(1, 3) + ' = ' + F('2 · 3 + 1', 3) + ' = ' + F(7, 3) + '      1' + F(3, 4) + ' = ' + F(7, 4)),
      DU('khung', 'Quy đồng mẫu mười hai: hai mươi tám phần mười hai cộng hai mươi mốt phần mười hai, bằng bốn mươi chín phần mười hai!', F(7, 3) + ' + ' + F(7, 4) + ' = ' + F(28, 12) + ' + ' + F(21, 12) + ' = ' + F(49, 12) + ' ✓', 'vui'),
      BAY('Một phần hai cộng một phần ba: tử cộng tử bằng hai, mẫu cộng mẫu bằng năm. Hai phần năm!', F(1, 2) + ' + ' + F(1, 3) + ' = ' + F(2, 5) + ' ?'),
      SUA('Ối! Kết quả còn nhỏ hơn một phần hai, vô lí! Phải quy đồng: ba phần sáu cộng hai phần sáu bằng năm phần sáu.', '✓ ' + F(3, 6) + ' + ' + F(2, 6) + ' = ' + F(5, 6)),
      K('khung', 'Còn phép chia: hai phần ba chia bốn phần năm, thầy chia tử cho tử...', F(2, 3) + ' : ' + F(4, 5) + ' = ?', { cam: 'nham' }),
      DU('vet', 'Chia thì nhân với nghịch đảo: hai phần ba nhân năm phần bốn bằng mười phần mười hai, rút gọn là năm phần sáu.', F(2, 3) + ' · ' + F(5, 4) + ' = ' + F(10, 12) + ' = ' + F(5, 6)),
      TT('Thử thách: tính ba phần tư nhân tám phần chín.', 'Thử thách: ' + F(3, 4) + ' · ' + F(8, 9) + ' = ?'),
      DA('Tử nhân tử: hai mươi tư; mẫu nhân mẫu: ba mươi sáu. Rút gọn: hai phần ba!', F(24, 36) + ' = ' + F(2, 3) + ' ✓'),
      CH('vet', 'Ghi nhớ: Cộng trừ quy đồng, nhân thẳng một đường, chia thì lật ngược phân số thứ hai!', 'Cộng, trừ: quy đồng – Nhân: thẳng – Chia: lật ngược số chia'),
      HET()),
    VD2( /* 5. Hai bài toán về phân số */
      MO('vet', 'Cô Vẹt có ba mươi cái bánh, cho Thầy Khủng Long hai phần năm số bánh. Thầy nhận được bao nhiêu cái?', '🧁 ' + F(2, 5) + ' của 30 = ?'),
      CH('vet', 'Bài toán một: muốn tìm m phần n của số a, ta lấy a nhân m phần n.', 'Giá trị ' + F('m', 'n') + ' của a  =  a · ' + F('m', 'n')),
      DU('khung', 'Ba mươi nhân hai phần năm bằng mười hai. Thầy được mười hai cái bánh!', '30 · ' + F(2, 5) + ' = 12 cái ✓', 'vui'),
      MO('vet', 'Bài toán hai thì ngược lại: biết m phần n của một số bằng a, muốn tìm số đó, ta lấy a chia m phần n.', 'Số đó  =  a : ' + F('m', 'n'), null),
      K('vet', 'Ví dụ: tìm một số biết hai phần ba của nó bằng mười tám.', 'Ví dụ: ' + F(2, 3) + ' của số đó là 18'),
      DU('khung', 'Mười tám chia hai phần ba bằng mười tám nhân ba phần hai, bằng hai mươi bảy.', '18 : ' + F(2, 3) + ' = 18 · ' + F(3, 2) + ' = 27 ✓'),
      BAY('Bài này thầy làm: số đó bằng mười tám nhân hai phần ba, bằng mười hai!', '18 · ' + F(2, 3) + ' = 12 ?'),
      SUA('Nhầm bài toán rồi! Biết một phần của số, tìm cả số thì phải chia. Kiểm tra lại: hai phần ba của mười hai là tám, đâu phải mười tám!', '✗ Biết một phần, tìm cả số → phép CHIA', 'sai'),
      TT('Thử thách: ba phần tư của hai mươi là bao nhiêu?', 'Thử thách: ' + F(3, 4) + ' của 20 = ?'),
      DA('Hai mươi nhân ba phần tư bằng mười lăm!', '20 · ' + F(3, 4) + ' = 15 ✓'),
      CH('vet', 'Ghi nhớ: Tìm một phần thì nhân, tìm cả số thì chia!', 'Tìm phần: nhân – Tìm cả số: chia'),
      HET())
  ];
  V['toan6-phan-so'].nen = 'radial-gradient(circle at 50% 120%,#ffe0e9,#fff2f6 60%)';

  V['toan6-so-thap-phan'] = [
    VD2( /* 1. So sánh, sắp xếp số thập phân */
      MO('khung', 'Bốn số đo trên bảng của đội thầy: không phẩy ba, âm hai phẩy không năm, không phẩy hai lăm, âm hai phẩy năm. Xếp từ bé đến lớn!', 'Sắp xếp tăng dần: 0,3; −2,05; 0,25; −2,5'),
      CH('vet', 'Số âm nhỏ hơn không, không nhỏ hơn số dương. Hai số dương: so phần nguyên trước, rồi lần lượt hàng phần mười, phần trăm.', 'So phần nguyên → hàng phần mười → hàng phần trăm …'),
      CH('vet', 'Hai số âm thì ngược lại: số nào có phần số lớn hơn thì nhỏ hơn.', 'Hai số âm: phần số lớn hơn thì số nhỏ hơn'),
      K('khung', 'Hai số dương không phẩy ba và không phẩy hai lăm: hàng phần mười, ba lớn hơn hai, nên không phẩy ba lớn hơn.', '0,3 > 0,25'),
      K('khung', 'Hai số âm: hai phẩy năm lớn hơn hai phẩy không năm, nên âm hai phẩy năm nhỏ hơn.', '−2,5 < −2,05'),
      DU('vet', 'Xếp tăng dần: âm hai phẩy năm, âm hai phẩy không năm, không phẩy hai lăm, không phẩy ba.', '−2,5 < −2,05 < 0,25 < 0,3 ✓'),
      BAY('Không phẩy năm với không phẩy bốn lăm: bốn mươi lăm lớn hơn năm, vậy không phẩy bốn lăm lớn hơn!', '0,45 > 0,5 ?'),
      SUA('Không so như số tự nhiên đâu! So hàng phần mười trước: năm lớn hơn bốn. Thêm số không cho dễ thấy: không phẩy năm mươi lớn hơn không phẩy bốn lăm.', '✓ 0,50 > 0,45'),
      TT('Thử thách: số nào lớn hơn, một phẩy hai hay một phẩy mười chín?', 'Thử thách: 1,2 hay 1,19 lớn hơn?'),
      DA('Hàng phần mười: hai lớn hơn một. Một phẩy hai lớn hơn!', '1,2 > 1,19 ✓'),
      CH('vet', 'Ghi nhớ: So từ trái sang phải từng hàng một, đừng đếm xem số nào nhiều chữ số hơn!', 'So từng hàng từ trái sang phải'),
      HET()),
    VD2( /* 2. Cộng, trừ, nhân, chia số thập phân */
      MO('vet', 'Đề của Cô Vẹt hôm nay: tính nhanh hai phẩy năm nhân ba mươi bảy nhân không phẩy bốn.', 'Tính nhanh: 2,5 · 37 · 0,4'),
      CH('vet', 'Dấu của phép tính với số thập phân làm như với số nguyên. Cộng, trừ thì đặt tính thẳng hàng dấu phẩy.', 'Cộng, trừ: đặt thẳng hàng dấu phẩy'),
      CH('vet', 'Tính nhanh nhớ các cặp bạn thân: hai phẩy năm nhân bốn bằng mười, không phẩy năm nhân hai bằng một, hai phẩy năm nhân không phẩy bốn bằng một.', '2,5 · 4 = 10     0,5 · 2 = 1     2,5 · 0,4 = 1'),
      DU('khung', 'Ghép hai phẩy năm với không phẩy bốn được một. Một nhân ba mươi bảy bằng ba mươi bảy!', '(2,5 · 0,4) · 37 = 1 · 37 = 37 ✓', 'vui'),
      MO('vet', 'Ví dụ phép cộng: ba phẩy bảy lăm cộng mười hai phẩy năm.', 'Ví dụ: 3,75 + 12,5'),
      DU('khung', 'Đặt thẳng dấu phẩy: ba phẩy bảy lăm cộng mười hai phẩy năm mươi, bằng mười sáu phẩy hai lăm.', '   3,75\n+ 12,50\n= 16,25 ✓'),
      BAY('Không phẩy ba nhân không phẩy hai: ba nhân hai bằng sáu, vậy kết quả là không phẩy sáu!', '0,3 · 0,2 = 0,6 ?'),
      SUA('Đếm chữ số sau dấu phẩy! Mỗi thừa số có một chữ số sau dấu phẩy, cộng lại là hai. Kết quả là không phẩy không sáu.', '✓ 0,3 · 0,2 = 0,06'),
      TT('Thử thách: tính nhanh một phẩy hai lăm nhân mười chín nhân tám.', 'Thử thách: 1,25 · 19 · 8 = ?'),
      DA('Một phẩy hai lăm nhân tám bằng mười. Mười nhân mười chín bằng một trăm chín mươi!', '(1,25 · 8) · 19 = 10 · 19 = 190 ✓'),
      CH('vet', 'Ghi nhớ: Cộng trừ thẳng hàng dấu phẩy, nhân xong đếm đủ chữ số sau dấu phẩy!', 'Cộng, trừ: thẳng dấu phẩy – Nhân: đếm chữ số thập phân'),
      HET()),
    VD2( /* 3. Làm tròn và ước lượng */
      MO('khung', 'Sân vận động có ba nghìn bốn trăm sáu mươi bảy khán giả. Báo viết khoảng ba nghìn năm trăm người. Sao lại thế?', '⚽ 3 467 khán giả ≈ 3 500'),
      CH('vet', 'Đó là làm tròn! Nhìn chữ số ngay bên phải hàng làm tròn: từ năm trở lên thì cộng một vào hàng làm tròn, nhỏ hơn năm thì giữ nguyên.', 'Chữ số bên phải ≥ 5: cộng 1      < 5: giữ nguyên'),
      DU('vet', 'Làm tròn đến hàng trăm: chữ số hàng chục là sáu, lớn hơn năm, nên hàng trăm bốn tăng lên năm. Ba nghìn năm trăm.', '3 4<u>6</u>7 → 6 ≥ 5 ⇒ 3 500'),
      DU('khung', 'Số thập phân cũng vậy: ba phẩy một bốn một năm chín làm tròn đến hàng phần trăm. Chữ số hàng phần nghìn là một, nhỏ hơn năm: ba phẩy một bốn.', '3,14<u>1</u>59 ≈ 3,14'),
      CH('vet', 'Ước lượng là làm tròn các số rồi tính nhẩm. Ba mươi chín nhân hai mươi mốt khoảng bốn mươi nhân hai mươi, bằng tám trăm.', '39 · 21 ≈ 40 · 20 = 800'),
      BAY('Làm tròn hai phẩy bốn bốn chín đến hàng phần mười: chín làm tròn lên thành hai phẩy bốn lăm, rồi lại làm tròn lên thành hai phẩy năm!', '2,449 → 2,45 → 2,5 ?'),
      SUA('Không được làm tròn dần từng bước! Chỉ nhìn một chữ số ngay bên phải hàng phần mười, là bốn. Bốn nhỏ hơn năm, giữ nguyên: hai phẩy bốn.', '✓ 2,4<u>4</u>9 ≈ 2,4'),
      TT('Thử thách: làm tròn bảy phẩy tám sáu đến hàng đơn vị.', 'Thử thách: 7,86 ≈ ? (hàng đơn vị)'),
      DA('Chữ số hàng phần mười là tám, lớn hơn năm. Bảy tăng lên tám!', '7,86 ≈ 8 ✓'),
      CH('vet', 'Ghi nhớ: Năm trở lên thì tiến, dưới năm thì đứng yên, chỉ nhìn một chữ số bên phải!', 'Chỉ nhìn 1 chữ số bên phải: ≥ 5 tiến, < 5 giữ'),
      HET()),
    VD2( /* 4. Tỉ số và tỉ số phần trăm */
      MO('khung', 'Thầy sút hai mươi tư quả, vào mười tám quả. Tỉ lệ sút vào là bao nhiêu phần trăm?', '⚽ Sút 24 quả, vào 18 quả → ? %'),
      CH('vet', 'Tỉ số của a và b là a chia b. Tỉ số phần trăm thì lấy a nhân một trăm, chia b, rồi ghi thêm dấu phần trăm.', 'Tỉ số phần trăm của a và b:  ' + F('a · 100', 'b') + ' %'),
      DU('khung', 'Mười tám nhân một trăm chia hai mươi tư bằng bảy mươi lăm. Thầy sút vào bảy mươi lăm phần trăm! Gràooo!', F('18 · 100', 24) + ' % = 75% ✓', 'vui'),
      CH('vet', 'Lưu ý quan trọng: hai đại lượng phải cùng đơn vị đo.', 'Hai đại lượng phải cùng đơn vị!'),
      BAY('Tỉ số phần trăm của ba mươi xăng-ti-mét và một mét: ba mươi nhân một trăm chia một, bằng ba nghìn phần trăm!', F('30 · 100', 1) + ' % = 3 000% ?'),
      SUA('Ối, khác đơn vị rồi! Một mét bằng một trăm xăng-ti-mét. Ba mươi nhân một trăm chia một trăm, bằng ba mươi phần trăm.', '✓ 1 m = 100 cm ⇒ ' + F('30 · 100', 100) + ' % = 30%'),
      TT('Thử thách: tỉ số phần trăm của chín và mười hai là bao nhiêu?', 'Thử thách: tỉ số phần trăm của 9 và 12 = ?'),
      DA('Chín nhân một trăm chia mười hai bằng bảy mươi lăm phần trăm!', F('9 · 100', 12) + ' % = 75% ✓'),
      CH('vet', 'Ghi nhớ: Cùng đơn vị trước, nhân một trăm rồi chia, nhớ thêm dấu phần trăm!', 'Cùng đơn vị → a · 100 : b → thêm %'),
      HET()),
    VD2( /* 5. Hai bài toán về tỉ số phần trăm */
      MO('vet', 'Cô Vẹt mua áo giá hai trăm năm mươi nghìn đồng, cửa hàng giảm giá hai mươi phần trăm. Cô phải trả bao nhiêu?', '👚 250 000 đồng, giảm 20% → ?'),
      CH('vet', 'Bài toán một: m phần trăm của a bằng a nhân m, chia một trăm.', 'm% của a  =  a · ' + F('m', 100)),
      CH('vet', 'Bài toán hai: biết m phần trăm của một số bằng a, thì số đó bằng a chia m phần trăm.', 'Số đó  =  a : ' + F('m', 100)),
      DU('khung', 'Giảm hai mươi phần trăm thì còn phải trả tám mươi phần trăm. Hai trăm năm mươi nghìn nhân tám mươi phần trăm bằng hai trăm nghìn đồng.', '250 000 · 80% = 200 000 đồng ✓'),
      DU('vet', 'Ví dụ bài toán hai: hai mươi phần trăm số học sinh của lớp là tám bạn. Lớp có tám chia hai mươi phần trăm, bằng bốn mươi bạn.', '8 : 20% = 8 · ' + F(100, 20) + ' = 40 bạn ✓'),
      BAY('Áo giảm hai mươi phần trăm, tuần sau giảm tiếp hai mươi phần trăm nữa. Tổng cộng giảm bốn mươi phần trăm!', 'Giảm 20% rồi giảm 20% = giảm 40% ?'),
      SUA('Không phải! Lần hai giảm trên giá mới. Hai trăm nghìn giảm hai mươi phần trăm còn một trăm sáu mươi nghìn, tức là chỉ giảm ba mươi sáu phần trăm so với giá gốc.', '✓ 200 000 · 80% = 160 000 đồng (giảm 36%)'),
      TT('Thử thách: mười lăm phần trăm của hai trăm là bao nhiêu?', 'Thử thách: 15% của 200 = ?'),
      DA('Hai trăm nhân mười lăm chia một trăm bằng ba mươi!', '200 · ' + F(15, 100) + ' = 30 ✓'),
      CH('vet', 'Ghi nhớ: Tìm phần trăm của một số thì nhân, biết phần trăm tìm cả số thì chia!', 'Tìm m% của a: nhân – Biết m% là a, tìm số: chia'),
      HET())
  ];
  V['toan6-so-thap-phan'].nen = 'radial-gradient(circle at 50% 120%,#fff0c9,#fff9e8 60%)';

  /* ============ 20/12/2026 — Toán 7 (cấu trúc mới) ============ */
  const P = (a, b) => '(' + F(a, b) + ')';
  V['toan7-so-huu-ti'] = [
    VD2( /* 1. Nhận biết số hữu tỉ */
      MO('khung', 'Nhà số có ba tầng lồng nhau: N là số tự nhiên, Z là số nguyên, Q là số hữu tỉ. Ai được ở tầng nào nhỉ?', 'ℕ ⊂ ℤ ⊂ ℚ'),
      CH('vet', 'Số hữu tỉ là số viết được dưới dạng phân số a phần b, với a, b là số nguyên và b khác không.', 'Số hữu tỉ: ' + F('a', 'b') + '   (a, b ∈ ℤ, b ≠ 0)'),
      CH('vet', 'Vì thế mọi số tự nhiên đều là số nguyên, mọi số nguyên đều là số hữu tỉ. Âm ba bằng âm ba phần một, không phẩy năm bằng một phần hai.', '−3 = ' + F('−3', 1) + ' ∈ ℚ      0,5 = ' + F(1, 2) + ' ∈ ℚ'),
      MO('vet', 'Ví dụ: điền thuộc hay không thuộc. Âm ba với N, âm ba với Q, hai phần ba với Z.', 'Ví dụ: −3 … ℕ;   −3 … ℚ;   ' + F(2, 3) + ' … ℤ'),
      DU('khung', 'Âm ba không phải số tự nhiên, không thuộc N. Âm ba viết được thành âm ba phần một, thuộc Q. Hai phần ba không phải số nguyên, không thuộc Z.', '−3 ∉ ℕ;   −3 ∈ ℚ;   ' + F(2, 3) + ' ∉ ℤ ✓'),
      BAY('Âm năm là số âm, chắc không phải số hữu tỉ!', '−5 ∉ ℚ ?'),
      SUA('Ối! Số hữu tỉ có cả số âm. Âm năm bằng âm năm phần một, nên âm năm thuộc Q.', '✓ −5 = ' + F('−5', 1) + ' ∈ ℚ'),
      TT('Thử thách: không phẩy bảy lăm có phải số hữu tỉ không?', 'Thử thách: 0,75 ∈ ℚ ?'),
      DA('Không phẩy bảy lăm bằng ba phần tư. Có, là số hữu tỉ!', '0,75 = ' + F(3, 4) + ' ∈ ℚ ✓'),
      CH('vet', 'Ghi nhớ: Viết được thành phân số, mẫu khác không, là số hữu tỉ!', 'Viết được ' + F('a', 'b') + ' (b ≠ 0) → số hữu tỉ'),
      HET()),
    VD2( /* 2. So sánh hai số hữu tỉ */
      MO('vet', 'Hai nhiệt kế trong tủ đông chỉ âm ba phần tư độ và âm năm phần bảy độ. Bên nào lạnh hơn?', '❄️ ' + F('−3', 4) + ' và ' + F('−5', 7)),
      CH('vet', 'Cách so sánh: viết hai số về phân số cùng mẫu dương rồi so sánh tử. Hoặc so với không, với một, với âm một.', 'Cùng mẫu dương → so sánh tử'),
      K('khung', 'Mẫu chung hai mươi tám: âm ba phần tư bằng âm hai mươi mốt phần hai mươi tám, âm năm phần bảy bằng âm hai mươi phần hai mươi tám.', F('−3', 4) + ' = ' + F('−21', 28) + ';    ' + F('−5', 7) + ' = ' + F('−20', 28)),
      DU('khung', 'Âm hai mươi mốt nhỏ hơn âm hai mươi, nên âm ba phần tư nhỏ hơn. Ngăn âm ba phần tư độ lạnh hơn!', F('−3', 4) + ' < ' + F('−5', 7) + ' ✓'),
      CH('vet', 'Mẹo nhanh: số âm luôn nhỏ hơn số dương. Âm một phần trăm vẫn nhỏ hơn một phần nghìn.', F('−1', 100) + ' < 0 < ' + F(1, 1000)),
      BAY('Hai phần âm ba với một phần ba: thầy so tử, hai lớn hơn một, vậy hai phần âm ba lớn hơn!', F(2, '−3') + ' > ' + F(1, 3) + ' ?'),
      SUA('Mẫu đang âm kìa! Đổi về mẫu dương trước: hai phần âm ba bằng âm hai phần ba, là số âm, nhỏ hơn một phần ba.', '✓ ' + F(2, '−3') + ' = ' + F('−2', 3) + ' < ' + F(1, 3)),
      TT('Thử thách: so sánh năm phần tư với một.', 'Thử thách: ' + F(5, 4) + ' và 1'),
      DA('Tử và mẫu đều dương, tử lớn hơn mẫu, nên năm phần tư lớn hơn một!', F(5, 4) + ' > 1 ✓'),
      CH('vet', 'Ghi nhớ: Đưa về mẫu dương, rồi so sánh tử; số âm luôn đứng trước số dương!', 'Mẫu dương → so tử – Số âm < 0 < số dương'),
      HET()),
    VD2( /* 3. Cộng, trừ, nhân, chia và tính hợp lí */
      MO('khung', 'Đề hôm nay: năm phần bảy nhân hai phần chín, cộng năm phần bảy nhân bảy phần chín. Thầy nhân từng cái rồi cộng nhé...', F(5, 7) + ' · ' + F(2, 9) + ' + ' + F(5, 7) + ' · ' + F(7, 9), 'nham'),
      CH('vet', 'Khoan! Tính hợp lí đi. Viết các số về phân số, dùng giao hoán, kết hợp, và đặt thừa số chung ra ngoài.', 'a · b + a · c = a · (b + c)'),
      K('vet', 'Năm phần bảy xuất hiện hai lần, mời ra ngoài ngoặc: năm phần bảy nhân, hai phần chín cộng bảy phần chín.', '= ' + F(5, 7) + ' · (' + F(2, 9) + ' + ' + F(7, 9) + ')'),
      DU('khung', 'Hai phần chín cộng bảy phần chín bằng một. Năm phần bảy nhân một bằng năm phần bảy. Nhanh quá!', '= ' + F(5, 7) + ' · 1 = ' + F(5, 7) + ' ✓', 'vui'),
      CH('vet', 'Có số thập phân thì đổi ra phân số: không phẩy năm cộng một phần ba bằng một phần hai cộng một phần ba, bằng năm phần sáu.', '0,5 + ' + F(1, 3) + ' = ' + F(1, 2) + ' + ' + F(1, 3) + ' = ' + F(5, 6)),
      BAY('Âm hai phần ba cộng một phần ba bằng âm ba phần ba, bằng âm một!', F('−2', 3) + ' + ' + F(1, 3) + ' = −1 ?'),
      SUA('Khác dấu thì trừ chứ! Âm hai cộng một bằng âm một. Kết quả là âm một phần ba.', '✓ ' + F('−2 + 1', 3) + ' = ' + F('−1', 3)),
      TT('Thử thách: tính âm ba phần tư nhân tám phần chín.', 'Thử thách: ' + F('−3', 4) + ' · ' + F(8, 9) + ' = ?'),
      DA('Khác dấu nên âm. Ba nhân tám bằng hai mươi tư, bốn nhân chín bằng ba mươi sáu. Rút gọn: âm hai phần ba!', F('−24', 36) + ' = ' + F('−2', 3) + ' ✓'),
      CH('vet', 'Ghi nhớ: Thấy thừa số chung thì mời ra ngoài, tính vừa nhanh vừa chắc!', 'Thừa số chung → đặt ra ngoài'),
      HET()),
    VD2( /* 4. Luỹ thừa của số hữu tỉ */
      MO('vet', 'Cô Vẹt có bốn công thức lũy thừa như bốn chiếc bánh. Hai chiếc đầu: nhân thì cộng số mũ, chia thì trừ số mũ.', 'x<sup>m</sup> · x<sup>n</sup> = x<sup>m + n</sup>      x<sup>m</sup> : x<sup>n</sup> = x<sup>m − n</sup>  (x ≠ 0, m ≥ n)'),
      CH('vet', 'Hai chiếc sau: lũy thừa của lũy thừa thì nhân hai số mũ; lũy thừa của một tích bằng tích các lũy thừa.', '(x<sup>m</sup>)<sup>n</sup> = x<sup>m · n</sup>      (x · y)<sup>n</sup> = x<sup>n</sup> · y<sup>n</sup>'),
      MO('vet', 'Ví dụ: hai phần ba mũ năm, chia hai phần ba mũ ba.', 'Ví dụ: ' + P(2, 3) + '<sup>5</sup> : ' + P(2, 3) + '<sup>3</sup>'),
      DU('khung', 'Cùng cơ số, phép chia, trừ số mũ: năm trừ ba bằng hai. Hai phần ba mũ hai bằng bốn phần chín.', '= ' + P(2, 3) + '<sup>2</sup> = ' + F(4, 9) + ' ✓'),
      BAY('Âm hai mũ hai bằng âm bốn!', '(−2)<sup>2</sup> = −4 ?'),
      SUA('Ối! Âm hai nhân âm hai bằng bốn, dương mà. Lũy thừa bậc chẵn của số âm là số dương.', '✓ (−2)<sup>2</sup> = (−2) · (−2) = 4'),
      K('khung', 'Còn hai mũ ba, tất cả mũ hai, thầy cộng số mũ: hai mũ năm!', '(2<sup>3</sup>)<sup>2</sup> = 2<sup>5</sup> ?', { cam: 'nham', kieu: 'sai' }),
      SUA('Lũy thừa của lũy thừa thì nhân số mũ: ba nhân hai bằng sáu. Hai mũ sáu, bằng sáu mươi tư.', '✓ (2<sup>3</sup>)<sup>2</sup> = 2<sup>6</sup> = 64'),
      TT('Thử thách: tính âm một phần hai, tất cả mũ ba.', 'Thử thách: ' + P('−1', 2) + '<sup>3</sup> = ?'),
      DA('Mũ lẻ của số âm thì âm. Một mũ ba bằng một, hai mũ ba bằng tám. Âm một phần tám!', P('−1', 2) + '<sup>3</sup> = ' + F('−1', 8) + ' ✓'),
      CH('vet', 'Ghi nhớ: Nhân cộng mũ, chia trừ mũ, mũ của mũ thì nhân; số âm mũ chẵn hóa dương!', 'Nhân: + mũ – Chia: − mũ – Mũ của mũ: × mũ'),
      HET()),
    VD2( /* 5. Tìm x */
      MO('vet', 'Một bài tìm x: hai phần ba x trừ một phần hai bằng năm phần sáu.', 'Tìm x: ' + F(2, 3) + 'x − ' + F(1, 2) + ' = ' + F(5, 6)),
      CH('vet', 'Làm như với số nguyên: chuyển vế đổi dấu, rồi tìm thành phần chưa biết.', 'Chuyển vế → đổi dấu → tìm thành phần chưa biết'),
      K('khung', 'Chuyển trừ một phần hai sang thành cộng một phần hai: hai phần ba x bằng năm phần sáu cộng ba phần sáu, bằng tám phần sáu, tức bốn phần ba.', F(2, 3) + 'x = ' + F(5, 6) + ' + ' + F(3, 6) + ' = ' + F(4, 3)),
      DU('khung', 'x bằng bốn phần ba chia hai phần ba, bằng bốn phần ba nhân ba phần hai, bằng hai!', 'x = ' + F(4, 3) + ' : ' + F(2, 3) + ' = ' + F(4, 3) + ' · ' + F(3, 2) + ' = 2 ✓', 'vui'),
      CH('vet', 'Dạng đặc biệt: x bình phương bằng chín. Có hai số mà bình phương bằng chín: ba và âm ba.', 'x<sup>2</sup> = 9 ⇒ x = 3 hoặc x = −3'),
      BAY('x bình phương bằng hai mươi lăm, vậy x bằng năm. Xong!', 'x<sup>2</sup> = 25 ⇒ x = 5 ?'),
      SUA('Thiếu một đáp số rồi! Âm năm bình phương cũng bằng hai mươi lăm. x bằng năm hoặc x bằng âm năm.', '✓ x = 5 hoặc x = −5'),
      TT('Thử thách: tìm x biết x cộng một phần tư bằng ba phần tư.', 'Thử thách: x + ' + F(1, 4) + ' = ' + F(3, 4)),
      DA('x bằng ba phần tư trừ một phần tư, bằng hai phần tư, tức một phần hai!', 'x = ' + F(2, 4) + ' = ' + F(1, 2) + ' ✓'),
      CH('vet', 'Ghi nhớ: Qua cầu đổi dấu; bình phương bằng số dương thì có hai đáp số!', 'Chuyển vế đổi dấu – x² = a (a > 0): hai đáp số'),
      HET()),
    VD2( /* 6. Tổng có quy luật */
      MO('khung', 'Đề siêu dài: một phần một nhân hai, cộng một phần hai nhân ba, cứ thế đến một phần chín nhân mười. Cộng chín phân số khác mẫu chắc đến tối!', F(1, '1 · 2') + ' + ' + F(1, '2 · 3') + ' + … + ' + F(1, '9 · 10'), 'nham'),
      CH('vet', 'Có phép màu tách đôi! Một phần n nhân n cộng một, bằng một phần n trừ một phần n cộng một.', F(1, 'n(n + 1)') + ' = ' + F(1, 'n') + ' − ' + F(1, 'n + 1')),
      DU('vet', 'Kiểm tra: một phần một nhân hai bằng một trừ một phần hai, đúng bằng một phần hai.', F(1, '1 · 2') + ' = 1 − ' + F(1, 2) + ' = ' + F(1, 2) + ' ✓'),
      K('khung', 'Tách hết ra: một trừ một phần hai, cộng một phần hai trừ một phần ba, cộng một phần ba trừ một phần tư, cứ thế đến một phần chín trừ một phần mười.', '= 1 − ' + F(1, 2) + ' + ' + F(1, 2) + ' − ' + F(1, 3) + ' + … + ' + F(1, 9) + ' − ' + F(1, 10)),
      DU('vet', 'Các số ở giữa triệt tiêu từng cặp, như cầu thủ vào sân rồi ra sân. Chỉ còn số đầu và số cuối: một trừ một phần mười, bằng chín phần mười.', '= 1 − ' + F(1, 10) + ' = ' + F(9, 10) + ' ✓', 'vui'),
      BAY('Thầy tách một phần hai nhân bốn thành một phần hai trừ một phần tư!', F(1, '2 · 4') + ' = ' + F(1, 2) + ' − ' + F(1, 4) + ' ?'),
      SUA('Cẩn thận! Hai và bốn hơn kém nhau hai đơn vị, nên một phần hai trừ một phần tư bằng hai phần tám, gấp đôi. Phải nhân thêm một phần hai.', '✓ ' + F(1, '2 · 4') + ' = ' + F(1, 2) + ' · (' + F(1, 2) + ' − ' + F(1, 4) + ')'),
      TT('Thử thách: tính một phần một nhân hai, cộng một phần hai nhân ba, cộng một phần ba nhân bốn.', 'Thử thách: ' + F(1, '1 · 2') + ' + ' + F(1, '2 · 3') + ' + ' + F(1, '3 · 4') + ' = ?'),
      DA('Bằng một trừ một phần tư, bằng ba phần tư!', '= 1 − ' + F(1, 4) + ' = ' + F(3, 4) + ' ✓'),
      CH('vet', 'Ghi nhớ: Tách đôi từng số hạng, ở giữa triệt tiêu, còn lại đầu với cuối!', 'Tách đôi → triệt tiêu → còn đầu và cuối'),
      HET())
  ];
  V['toan7-so-huu-ti'].nen = 'radial-gradient(circle at 50% 120%,#e3dcff,#f4f1ff 60%)';

  V['toan7-so-thuc'] = [
    VD2( /* 1. Số thập phân hữu hạn, vô hạn tuần hoàn */
      MO('vet', 'Cô Vẹt chia bảy cái bánh cho hai mươi bạn: mỗi bạn không phẩy ba lăm cái, gọn gàng. Chia năm cái cho mười hai bạn: không phẩy bốn một sáu sáu sáu... sáu mãi không hết!', F(7, 20) + ' = 0,35      ' + F(5, 12) + ' = 0,41666…'),
      CH('vet', 'Không phẩy ba lăm là số thập phân hữu hạn. Không phẩy bốn một sáu sáu sáu là số thập phân vô hạn tuần hoàn: chữ số sáu lặp mãi, gọi là chu kì, viết trong ngoặc.', '0,41666… = 0,41(6)   – chu kì 6'),
      CH('vet', 'Mẹo nhận biết: rút gọn phân số với mẫu dương. Mẫu chỉ có ước nguyên tố hai và năm thì hữu hạn. Mẫu có ước nguyên tố khác hai và năm thì vô hạn tuần hoàn.', 'Mẫu chỉ có ước nguyên tố 2, 5 → hữu hạn\nCó ước nguyên tố khác 2, 5 → vô hạn tuần hoàn'),
      DU('khung', 'Hai mươi bằng hai mũ hai nhân năm: chỉ có hai và năm, hữu hạn. Mười hai bằng hai mũ hai nhân ba: có ba, vô hạn tuần hoàn!', '20 = 2<sup>2</sup> · 5 → hữu hạn      12 = 2<sup>2</sup> · 3 → vô hạn tuần hoàn ✓'),
      BAY('Ba phần sáu: mẫu sáu có ước ba, vậy là vô hạn tuần hoàn!', F(3, 6) + ' → vô hạn tuần hoàn ?'),
      SUA('Quên rút gọn rồi! Ba phần sáu bằng một phần hai, mẫu là hai, nên là số thập phân hữu hạn: không phẩy năm.', '✓ ' + F(3, 6) + ' = ' + F(1, 2) + ' = 0,5'),
      TT('Thử thách: một phần ba viết được thành số thập phân nào?', 'Thử thách: ' + F(1, 3) + ' = ?'),
      DA('Mẫu là ba, khác hai và năm, nên vô hạn tuần hoàn: không phẩy ba ba ba, viết là không phẩy, mở ngoặc, ba!', F(1, 3) + ' = 0,(3) ✓'),
      CH('vet', 'Ghi nhớ: Rút gọn trước; mẫu chỉ hai với năm thì hữu hạn, có bạn khác thì tuần hoàn!', 'Rút gọn → xét ước nguyên tố của mẫu'),
      HET()),
    VD2( /* 2. Làm tròn số */
      MO('khung', 'Số pi dài thượt: ba phẩy một bốn một năm chín, và còn mãi. Làm sao nhớ hết!', 'π = 3,14159…'),
      CH('vet', 'Làm tròn thôi! Nhìn chữ số ngay bên phải hàng làm tròn: nhỏ hơn năm thì giữ nguyên, từ năm trở lên thì cộng một vào hàng làm tròn, rồi bỏ các chữ số phía sau.', 'Chữ số bên phải < 5: giữ nguyên      ≥ 5: cộng 1'),
      DU('khung', 'Làm tròn đến hàng phần trăm: chữ số bên phải là một, nhỏ hơn năm. Pi xấp xỉ ba phẩy một bốn.', '3,14<u>1</u>59 ≈ 3,14'),
      DU('vet', 'Đến hàng phần nghìn: chữ số bên phải là năm, cộng một. Pi xấp xỉ ba phẩy một bốn hai.', '3,141<u>5</u>9 ≈ 3,142'),
      CH('vet', 'Số nguyên lớn cũng thế. Làm tròn một trăm hai mươi ba nghìn bốn trăm năm mươi sáu đến hàng nghìn: chữ số hàng trăm là bốn, giữ nguyên, được một trăm hai mươi ba nghìn.', '123 <u>4</u>56 ≈ 123 000'),
      BAY('Làm tròn tám phẩy chín sáu đến hàng phần mười: chín cộng một thành mười, thầy ghi tám phẩy mười!', '8,96 ≈ 8,10 ?'),
      SUA('Ối! Chín cộng một bằng mười thì phải nhớ một sang hàng đơn vị: tám phẩy chín sáu xấp xỉ chín phẩy không.', '✓ 8,96 ≈ 9,0'),
      TT('Thử thách: làm tròn hai phẩy bảy một tám đến hàng phần mười.', 'Thử thách: 2,718 ≈ ? (hàng phần mười)'),
      DA('Chữ số bên phải là một, nhỏ hơn năm. Giữ nguyên: hai phẩy bảy!', '2,718 ≈ 2,7 ✓'),
      CH('vet', 'Ghi nhớ: Chỉ nhìn một chữ số bên phải; năm trở lên thì tiến một!', '≥ 5: tiến 1 – < 5: giữ nguyên'),
      HET()),
    VD2( /* 3. Căn bậc hai số học */
      MO('vet', 'Bàn cờ vua của Thầy Khủng Long hình vuông, có sáu mươi tư ô. Mỗi cạnh có mấy ô?', '♟️ Hình vuông 64 ô → mỗi cạnh ? ô'),
      DU('khung', 'Tám nhân tám bằng sáu mươi tư. Mỗi cạnh tám ô! Tám chính là căn bậc hai số học của sáu mươi tư.', '√64 = 8  vì  8<sup>2</sup> = 64', 'vui'),
      CH('vet', 'Căn bậc hai số học của số a không âm là số b không âm sao cho b bình phương bằng a.', '√a = b   khi   b ≥ 0 và b<sup>2</sup> = a'),
      DU('vet', 'Ví dụ: căn của không phẩy bốn chín bằng không phẩy bảy, vì không phẩy bảy bình phương bằng không phẩy bốn chín.', '√0,49 = 0,7   vì   0,7<sup>2</sup> = 0,49'),
      DU('khung', 'Ngược lại, biết căn x bằng sáu, thì x bằng sáu bình phương, bằng ba mươi sáu.', '√x = 6 ⇒ x = 6<sup>2</sup> = 36'),
      BAY('Căn chín bằng ba hoặc âm ba!', '√9 = ±3 ?'),
      SUA('Căn bậc hai số học luôn không âm, nên căn chín chỉ bằng ba. Còn số âm thì không có căn bậc hai số học đâu nhé!', '✓ √9 = 3      √(−9): không có'),
      TT('Thử thách: căn một trăm bốn mươi tư bằng bao nhiêu?', 'Thử thách: √144 = ?'),
      DA('Mười hai nhân mười hai bằng một trăm bốn mươi tư. Bằng mười hai!', '√144 = 12 ✓'),
      CH('vet', 'Ghi nhớ: Căn bậc hai số học không bao giờ âm, bình phương lên là ra số trong căn!', '√a ≥ 0 – (√a)² = a'),
      HET()),
    VD2( /* 4. Số vô tỉ, số thực và so sánh */
      MO('khung', 'Căn hai bằng một phẩy bốn một bốn hai một ba năm sáu, không bao giờ hết, cũng chẳng lặp lại!', '√2 = 1,41421356…'),
      CH('vet', 'Đó là số vô tỉ: số thập phân vô hạn không tuần hoàn. Số hữu tỉ và số vô tỉ gộp lại thành tập số thực, kí hiệu R.', 'Số vô tỉ: thập phân vô hạn KHÔNG tuần hoàn (√2, π …)\nSố hữu tỉ + số vô tỉ = số thực ℝ'),
      CH('vet', 'So sánh căn: với a, b không âm, a nhỏ hơn b thì căn a nhỏ hơn căn b. Muốn so một số với một căn thì viết số đó thành căn.', 'a < b (a, b ≥ 0) ⇒ √a < √b'),
      MO('vet', 'Ví dụ: so sánh căn mười bảy và bốn.', 'Ví dụ: √17 và 4'),
      DU('khung', 'Bốn bằng căn mười sáu. Mười bảy lớn hơn mười sáu, nên căn mười bảy lớn hơn bốn!', '4 = √16 < √17  ⇒  √17 > 4 ✓'),
      BAY('Căn bốn là số vô tỉ, vì có dấu căn!', '√4 là số vô tỉ ?'),
      SUA('Không phải cứ có dấu căn là vô tỉ! Căn bốn bằng hai, là số hữu tỉ. Căn hai, căn ba mới là số vô tỉ.', '✓ √4 = 2 ∈ ℚ'),
      TT('Thử thách: so sánh căn tám và ba.', 'Thử thách: √8 và 3'),
      DA('Ba bằng căn chín. Tám nhỏ hơn chín, nên căn tám nhỏ hơn ba!', '√8 < √9 = 3 ✓'),
      CH('vet', 'Ghi nhớ: Đưa về cùng dạng căn rồi so; số trong căn lớn hơn thì căn lớn hơn!', 'Viết số thành căn → so số trong căn'),
      HET()),
    VD2( /* 5. Giá trị tuyệt đối của số thực */
      MO('vet', 'Nhà Cô Vẹt ở số không trên trục số. Một bạn ở âm năm, một bạn ở năm. Ai ở xa nhà Cô Vẹt hơn?', '🏠 ở 0;  bạn ở −5 và bạn ở 5: ai xa hơn?'),
      DU('khung', 'Bằng nhau! Đều cách năm bước. Khoảng cách từ một số đến số không gọi là giá trị tuyệt đối.', '|−5| = |5| = 5', 'vui'),
      CH('vet', 'Giá trị tuyệt đối của x bằng x nếu x không âm, bằng âm x nếu x âm. Giá trị tuyệt đối không bao giờ âm.', '|x| = x nếu x ≥ 0;     |x| = −x nếu x < 0'),
      MO('vet', 'Ví dụ: tìm x biết giá trị tuyệt đối của x trừ một bằng ba.', 'Ví dụ: |x − 1| = 3'),
      DU('khung', 'Số bên trong cách số không ba bước, nên bằng ba hoặc âm ba. x trừ một bằng ba thì x bằng bốn; x trừ một bằng âm ba thì x bằng âm hai.', 'x − 1 = 3 ⇒ x = 4      x − 1 = −3 ⇒ x = −2 ✓'),
      BAY('Giá trị tuyệt đối của x bằng âm hai, vậy x bằng hai hoặc âm hai!', '|x| = −2 ⇒ x = ±2 ?'),
      SUA('Ối! Giá trị tuyệt đối không bao giờ âm, nên không có x nào cả!', '✓ |x| = −2: không có x'),
      TT('Thử thách: tính giá trị tuyệt đối của âm ba phẩy năm.', 'Thử thách: |−3,5| = ?'),
      DA('Âm ba phẩy năm cách số không ba phẩy năm bước. Bằng ba phẩy năm!', '|−3,5| = 3,5 ✓'),
      CH('vet', 'Ghi nhớ: Giá trị tuyệt đối là khoảng cách, luôn không âm; bằng một số dương thì có hai đáp số!', '|x| ≥ 0 – |x| = a (a > 0): x = a hoặc x = −a'),
      HET())
  ];
  V['toan7-so-thuc'].nen = 'radial-gradient(circle at 50% 120%,#d2f1ef,#ecfaf9 60%)';

  V['toan7-da-thuc'] = [
    VD2( /* 1. Tính giá trị của biểu thức đại số */
      MO('khung', 'Mỗi bàn thắng được hai điểm, mỗi thẻ vàng bị trừ ba điểm. Đội thầy có x bàn, y thẻ. Điểm bằng hai x trừ ba y. Đó là một biểu thức đại số!', '⚽ Điểm = 2x − 3y'),
      CH('vet', 'Muốn tính giá trị, thay số vào biến rồi tính. Số âm phải đặt trong ngoặc. Tính đúng thứ tự: lũy thừa, nhân chia, cộng trừ.', 'Thay số vào biến (số âm trong ngoặc) → tính đúng thứ tự'),
      MO('vet', 'Ví dụ: tính hai x bình phương trừ ba x cộng một, tại x bằng âm hai.', 'Ví dụ: 2x<sup>2</sup> − 3x + 1  tại  x = −2'),
      K('khung', 'Thay vào: hai nhân âm hai bình phương, trừ ba nhân âm hai, cộng một.', '= 2 · (−2)<sup>2</sup> − 3 · (−2) + 1'),
      DU('khung', 'Âm hai bình phương bằng bốn, hai nhân bốn bằng tám. Trừ ba nhân âm hai là cộng sáu. Tám cộng sáu cộng một bằng mười lăm!', '= 8 + 6 + 1 = 15 ✓', 'vui'),
      BAY('Tính x bình phương tại x bằng âm ba: thầy viết âm ba bình phương, không cần ngoặc... bằng âm chín!', '−3<sup>2</sup> = −9 ?'),
      SUA('Quên ngoặc rồi! Phải đặt âm ba trong ngoặc rồi mới bình phương: âm ba nhân âm ba bằng chín.', '✓ (−3)<sup>2</sup> = 9'),
      TT('Thử thách: tính ba x trừ năm tại x bằng hai.', 'Thử thách: 3x − 5 tại x = 2'),
      DA('Ba nhân hai bằng sáu, trừ năm bằng một!', '3 · 2 − 5 = 1 ✓'),
      CH('vet', 'Ghi nhớ: Thay số vào biến, số âm đội ngoặc, tính đúng thứ tự!', 'Thay số – số âm trong ngoặc – đúng thứ tự'),
      HET()),
    VD2( /* 2. Thu gọn, sắp xếp; tìm bậc và các hệ số */
      MO('vet', 'Giỏ len của Cô Vẹt lộn xộn quá: năm x mũ ba, trừ hai x, cộng bảy, trừ năm x mũ ba, cộng x bình phương. Sắp xếp lại nào!', 'P(x) = 5x<sup>3</sup> − 2x + 7 − 5x<sup>3</sup> + x<sup>2</sup>'),
      CH('vet', 'Thu gọn: cộng các hạng tử cùng bậc. Sắp xếp: theo lũy thừa giảm dần của biến.', 'Thu gọn: gộp hạng tử cùng bậc → sắp xếp giảm dần'),
      DU('khung', 'Năm x mũ ba trừ năm x mũ ba bằng không, biến mất! Còn lại: x bình phương trừ hai x cộng bảy.', 'P(x) = x<sup>2</sup> − 2x + 7', 'vui'),
      CH('vet', 'Bậc là số mũ cao nhất sau khi thu gọn: bậc hai. Hệ số cao nhất là một, hệ số tự do là bảy.', 'Bậc 2 · hệ số cao nhất 1 · hệ số tự do 7'),
      BAY('Lúc đầu có x mũ ba, nên bậc của P là ba!', 'Bậc của P(x) = 3 ?'),
      SUA('Phải thu gọn trước rồi mới tìm bậc! Hạng tử x mũ ba đã triệt tiêu, nên bậc là hai.', '✓ Thu gọn trước ⇒ bậc 2'),
      TT('Thử thách: tìm hệ số tự do của ba x bình phương cộng x trừ tám.', 'Thử thách: 3x<sup>2</sup> + x − 8: hệ số tự do = ?'),
      DA('Hạng tử không chứa biến là âm tám. Hệ số tự do là âm tám!', 'Hệ số tự do: −8 ✓'),
      CH('vet', 'Ghi nhớ: Gộp cùng bậc, xếp từ cao xuống thấp, thu gọn xong mới tìm bậc!', 'Thu gọn → sắp xếp → tìm bậc, hệ số'),
      HET()),
    VD2( /* 3. Nghiệm của đa thức một biến */
      MO('khung', 'Đố vui: thay số nào vào hai x trừ sáu thì kết quả bằng không?', '2x − 6 = 0 khi x = ?'),
      CH('vet', 'Số a là nghiệm của đa thức P khi P tại a bằng không. Muốn tìm nghiệm thì cho đa thức bằng không rồi tìm x.', 'a là nghiệm của P(x)  ⇔  P(a) = 0'),
      DU('khung', 'Hai x trừ sáu bằng không, hai x bằng sáu, x bằng ba. Nghiệm là ba!', '2x − 6 = 0 ⇒ 2x = 6 ⇒ x = 3 ✓', 'vui'),
      DU('vet', 'Kiểm tra: hai nhân ba trừ sáu bằng không. Chuẩn!', '2 · 3 − 6 = 0 ✓'),
      CH('vet', 'Muốn biết một số có là nghiệm không, thay vào xem có bằng không. Âm một có là nghiệm của x bình phương trừ một? Âm một bình phương trừ một bằng không. Có!', '(−1)<sup>2</sup> − 1 = 0 ⇒ −1 là nghiệm của x<sup>2</sup> − 1'),
      BAY('Đa thức x bình phương cộng một: thầy đoán nghiệm là âm một!', 'x<sup>2</sup> + 1 có nghiệm −1 ?'),
      SUA('Thay vào: âm một bình phương cộng một bằng hai, khác không. Thật ra x bình phương không âm, cộng một luôn dương, nên đa thức này không có nghiệm!', '✓ x<sup>2</sup> + 1 ≥ 1 > 0: không có nghiệm'),
      TT('Thử thách: tìm nghiệm của x cộng năm.', 'Thử thách: nghiệm của x + 5 = ?'),
      DA('x cộng năm bằng không, x bằng âm năm!', 'x + 5 = 0 ⇒ x = −5 ✓'),
      CH('vet', 'Ghi nhớ: Thay vào bằng không là nghiệm; tìm nghiệm thì cho đa thức bằng không!', 'P(a) = 0 ⇔ a là nghiệm'),
      HET()),
    VD2( /* 4. Cộng, trừ đa thức một biến */
      MO('vet', 'Hai giỏ len: P bằng ba x bình phương trừ hai x cộng năm; Q bằng x bình phương cộng bốn x trừ một. Tính P trừ Q.', 'P = 3x<sup>2</sup> − 2x + 5;    Q = x<sup>2</sup> + 4x − 1'),
      CH('vet', 'Cách làm: bỏ ngoặc, trước ngoặc có dấu trừ thì đổi dấu tất cả hạng tử trong ngoặc, rồi cộng các hạng tử cùng bậc.', 'Bỏ ngoặc (trước có “−” thì đổi dấu tất cả) → gộp cùng bậc'),
      K('khung', 'P trừ Q bằng ba x bình phương trừ hai x cộng năm, trừ x bình phương, trừ bốn x, cộng một.', 'P − Q = 3x<sup>2</sup> − 2x + 5 − x<sup>2</sup> − 4x + 1'),
      DU('khung', 'Gộp lại: hai x bình phương trừ sáu x cộng sáu!', '= 2x<sup>2</sup> − 6x + 6 ✓', 'vui'),
      BAY('Lần trước thầy chỉ đổi dấu hạng tử đầu: trừ x bình phương, cộng bốn x, trừ một!', '−(x<sup>2</sup> + 4x − 1) = −x<sup>2</sup> + 4x − 1 ?'),
      SUA('Phải đổi dấu tất cả! Cộng bốn x thành trừ bốn x, trừ một thành cộng một.', '✓ −(x<sup>2</sup> + 4x − 1) = −x<sup>2</sup> − 4x + 1'),
      TT('Thử thách: tính hai x cộng ba, cộng với năm x trừ bảy.', 'Thử thách: (2x + 3) + (5x − 7) = ?'),
      DA('Hai x cộng năm x bằng bảy x, ba trừ bảy bằng âm bốn. Kết quả: bảy x trừ bốn!', '= 7x − 4 ✓'),
      CH('vet', 'Ghi nhớ: Trước ngoặc có dấu trừ thì đổi dấu cả nhà, rồi gộp các hạng tử cùng bậc!', 'Dấu “−” trước ngoặc: đổi dấu tất cả'),
      HET()),
    VD2( /* 5. Nhân, chia đa thức một biến */
      MO('khung', 'Hôm nay nhân đa thức: hai x trừ một, nhân với x cộng ba.', '(2x − 1)(x + 3) = ?'),
      CH('vet', 'Quy tắc: nhân từng hạng tử của đa thức này với từng hạng tử của đa thức kia, rồi cộng các tích lại. Như mỗi cầu thủ đội này bắt tay từng cầu thủ đội kia!', 'Nhân từng hạng tử với từng hạng tử → cộng lại'),
      K('khung', 'Hai x nhân x bằng hai x bình phương, hai x nhân ba bằng sáu x, âm một nhân x bằng âm x, âm một nhân ba bằng âm ba.', '= 2x<sup>2</sup> + 6x − x − 3'),
      DU('khung', 'Gộp lại: hai x bình phương cộng năm x trừ ba!', '= 2x<sup>2</sup> + 5x − 3 ✓', 'vui'),
      MO('vet', 'Chia đa thức: chia hạng tử bậc cao nhất trước. Ví dụ: x bình phương cộng năm x cộng sáu, chia cho x cộng hai.', '(x<sup>2</sup> + 5x + 6) : (x + 2)'),
      DU('vet', 'x bình phương chia x được x; trừ đi x nhân x cộng hai, còn ba x cộng sáu. Ba x chia x được ba; trừ đi ba nhân x cộng hai, còn không. Thương là x cộng ba.', '= x + 3  (dư 0) ✓'),
      BAY('Dễ mà: x nhân x bằng hai x!', 'x · x = 2x ?'),
      SUA('Ối! x nhân x là x bình phương. Còn x cộng x mới bằng hai x.', '✓ x · x = x<sup>2</sup>;    x + x = 2x'),
      TT('Thử thách: tính x nhân, x cộng bốn.', 'Thử thách: x(x + 4) = ?'),
      DA('x nhân x bằng x bình phương, x nhân bốn bằng bốn x. Kết quả: x bình phương cộng bốn x!', '= x<sup>2</sup> + 4x ✓'),
      CH('vet', 'Ghi nhớ: Nhân thì bắt tay từng người; chia thì hạng tử bậc cao đi trước!', 'Nhân: từng hạng tử – Chia: bậc cao nhất trước'),
      HET())
  ];
  V['toan7-da-thuc'].nen = 'radial-gradient(circle at 50% 120%,#ffe3cc,#fff4ea 60%)';

  /* Tỉ lệ thức — làm lại 20/12/2026 theo cấu trúc mới (thay bản thử) */
  V['toan7-ti-le-thuc'] = [
    VD2( /* 1. Lập tỉ lệ thức từ đẳng thức */
      MO('khung', 'Thầy nhặt được một đẳng thức: hai nhân mười lăm bằng năm nhân sáu. Biến nó thành tỉ lệ thức được không?', '2 · 15 = 5 · 6'),
      CH('vet', 'Tỉ lệ thức là đẳng thức của hai tỉ số. Từ a nhân d bằng b nhân c, với các số khác không, ta lập được bốn tỉ lệ thức.', F('a', 'b') + ' = ' + F('c', 'd') + ';   ' + F('a', 'c') + ' = ' + F('b', 'd') + ';   ' + F('d', 'b') + ' = ' + F('c', 'a') + ';   ' + F('d', 'c') + ' = ' + F('b', 'a')),
      CH('vet', 'Bí kíp: hai số của cùng một tích phải nằm chéo nhau.', 'Mẹo: cùng một tích → nằm chéo nhau'),
      K('khung', 'Hai và mười lăm nằm chéo, năm và sáu nằm chéo: hai phần năm bằng sáu phần mười lăm.', F(2, 5) + ' = ' + F(6, 15)),
      DU('khung', 'Đổi chỗ thêm: hai phần sáu bằng năm phần mười lăm, mười lăm phần năm bằng sáu phần hai, mười lăm phần sáu bằng năm phần hai. Đủ bốn cái!', F(2, 6) + ' = ' + F(5, 15) + ';   ' + F(15, 5) + ' = ' + F(6, 2) + ';   ' + F(15, 6) + ' = ' + F(5, 2) + ' ✓', 'vui'),
      BAY('Hai phần mười lăm bằng sáu phần năm, được không?', F(2, 15) + ' = ' + F(6, 5) + ' ?'),
      SUA('Không được! Hai và mười lăm cùng một tích mà lại nằm chung một phân số. Nhân chéo thử: hai nhân năm bằng mười, mười lăm nhân sáu bằng chín mươi. Lệch xa!', '✗ 2 · 5 ≠ 15 · 6', 'sai'),
      TT('Thử thách: từ ba nhân tám bằng bốn nhân sáu, lập một tỉ lệ thức.', 'Thử thách: 3 · 8 = 4 · 6 ⇒ ?'),
      DA('Ba và tám nằm chéo: ba phần bốn bằng sáu phần tám!', F(3, 4) + ' = ' + F(6, 8) + ' ✓'),
      CH('vet', 'Ghi nhớ: Cùng một tích thì nằm chéo; lập xong nhân chéo kiểm tra!', 'Cùng một tích → nằm chéo'),
      HET()),
    VD2( /* 2. Tìm số chưa biết trong tỉ lệ thức */
      MO('vet', 'Chữ x đang trốn trong tỉ lệ thức: ba phần x bằng mười hai phần hai mươi. Bắt nó nào!', 'Tìm x: ' + F(3, 'x') + ' = ' + F(12, 20)),
      CH('vet', 'Tính chất cơ bản: nếu a phần b bằng c phần d thì a nhân d bằng b nhân c. Gọi là nhân chéo.', F('a', 'b') + ' = ' + F('c', 'd') + '  ⇒  a · d = b · c'),
      K('khung', 'Nhân chéo: mười hai nhân x bằng ba nhân hai mươi, bằng sáu mươi.', '12 · x = 3 · 20 = 60'),
      DU('khung', 'x bằng sáu mươi chia mười hai, bằng năm. Bắt được rồi!', 'x = 60 : 12 = 5 ✓', 'vui'),
      DU('vet', 'Thử lại: ba phần năm và mười hai phần hai mươi đều bằng không phẩy sáu.', F(3, 5) + ' = ' + F(12, 20) + ' = 0,6 ✓'),
      BAY('Bài này: x phần bốn bằng sáu phần tám. Thầy nhân ngang: x nhân sáu bằng bốn nhân tám!', F('x', 4) + ' = ' + F(6, 8) + ':   x · 6 = 4 · 8 ?'),
      SUA('Nhân ngang là sai! Phải nhân chéo: x nhân tám bằng bốn nhân sáu, bằng hai mươi tư. x bằng ba.', '✓ 8x = 4 · 6 = 24 ⇒ x = 3'),
      TT('Thử thách: tìm x biết hai phần năm bằng x phần mười lăm.', 'Thử thách: ' + F(2, 5) + ' = ' + F('x', 15)),
      DA('Năm x bằng hai nhân mười lăm, bằng ba mươi. x bằng sáu!', '5x = 30 ⇒ x = 6 ✓'),
      CH('vet', 'Ghi nhớ: Nhân chéo bằng nhau, chia ra là bắt được x!', 'Nhân chéo → tìm x → thử lại'),
      HET()),
    VD2( /* 3. Dãy tỉ số bằng nhau */
      MO('vet', 'Cô Vẹt và Thầy Khủng Long chia ba mươi hai cái bánh theo tỉ lệ ba và năm. Mỗi người được mấy cái?', '🧁 ' + F('x', 3) + ' = ' + F('y', 5) + ',   x + y = 32'),
      CH('vet', 'Tính chất dãy tỉ số bằng nhau: x phần a bằng y phần b, bằng x cộng y phần a cộng b, và bằng x trừ y phần a trừ b.', F('x', 'a') + ' = ' + F('y', 'b') + ' = ' + F('x + y', 'a + b') + ' = ' + F('x − y', 'a − b')),
      K('khung', 'Biết tổng x cộng y bằng ba mươi hai: x phần ba bằng y phần năm, bằng ba mươi hai phần tám, bằng bốn.', F('x', 3) + ' = ' + F('y', 5) + ' = ' + F('x + y', '3 + 5') + ' = ' + F(32, 8) + ' = 4'),
      DU('khung', 'x bằng bốn nhân ba bằng mười hai, y bằng bốn nhân năm bằng hai mươi. Cô Vẹt mười hai cái, thầy hai mươi cái! Gràooo!', 'x = 12;   y = 20 ✓', 'vui'),
      DU('vet', 'Thử lại: mười hai cộng hai mươi bằng ba mươi hai. Chuẩn!', '12 + 20 = 32 ✓'),
      BAY('Bài khác: x phần hai bằng y phần ba, x trừ y bằng năm. Thầy lấy năm chia cho hai cộng ba!', F('x', 2) + ' = ' + F('y', 3) + ' = ' + F(5, '2 + 3') + ' ?'),
      SUA('Biết hiệu thì chia cho hiệu! Năm chia cho hai trừ ba, tức năm phần âm một, bằng âm năm. Vậy x bằng âm mười, y bằng âm mười lăm.', '✓ ' + F('x − y', '2 − 3') + ' = ' + F(5, '−1') + ' = −5 ⇒ x = −10;  y = −15'),
      TT('Thử thách: x phần một bằng y phần hai, x cộng y bằng chín. Tìm x và y.', 'Thử thách: ' + F('x', 1) + ' = ' + F('y', 2) + ',   x + y = 9'),
      DA('Chín chia ba bằng ba. x bằng ba, y bằng sáu!', 'x = 3;   y = 6 ✓'),
      CH('vet', 'Ghi nhớ: Biết tổng thì chia tổng, biết hiệu thì chia hiệu!', 'Biết tổng: chia tổng – Biết hiệu: chia hiệu'),
      HET()),
    VD2( /* 4. Đại lượng tỉ lệ thuận */
      MO('khung', 'Một quả bóng giá năm mươi nghìn. Mua hai quả một trăm nghìn, ba quả một trăm năm mươi nghìn. Số tiền tăng theo số bóng!', '⚽ y = 50 000 · x'),
      CH('vet', 'Đó là đại lượng tỉ lệ thuận: y bằng k nhân x, k là hằng số khác không. Tỉ số hai giá trị tương ứng luôn không đổi.', 'y = k · x   ⇒   ' + F('y', 'x') + ' = k (không đổi)'),
      MO('vet', 'Ví dụ: chia một trăm hai mươi cây cho ba lớp, tỉ lệ thuận với ba, bốn, năm.', 'Ví dụ: chia 120 cây tỉ lệ với 3; 4; 5'),
      K('khung', 'Dãy tỉ số bằng nhau: a phần ba bằng b phần bốn bằng c phần năm, bằng một trăm hai mươi phần mười hai, bằng mười.', F('a', 3) + ' = ' + F('b', 4) + ' = ' + F('c', 5) + ' = ' + F(120, 12) + ' = 10'),
      DU('khung', 'Lớp một ba mươi cây, lớp hai bốn mươi cây, lớp ba năm mươi cây!', '30;  40;  50 cây ✓', 'vui'),
      BAY('Chia đều cho ba lớp thì mỗi lớp bốn mươi cây!', '120 : 3 = 40 cây mỗi lớp ?'),
      SUA('Đề bảo tỉ lệ với ba, bốn, năm mà! Lớp ứng với số lớn hơn thì được nhiều cây hơn, không chia đều được.', '✗ Tỉ lệ 3; 4; 5 – không chia đều', 'sai'),
      TT('Thử thách: hai ki-lô-gam táo giá sáu mươi nghìn đồng. Năm ki-lô-gam giá bao nhiêu?', 'Thử thách: 2 kg → 60 000 đồng;  5 kg → ?'),
      DA('Một ki-lô-gam ba mươi nghìn. Năm ki-lô-gam một trăm năm mươi nghìn đồng!', '5 · 30 000 = 150 000 đồng ✓'),
      CH('vet', 'Ghi nhớ: Tỉ lệ thuận: cái này gấp đôi thì cái kia gấp đôi, tỉ số luôn không đổi!', 'Tỉ lệ thuận: y = kx – tỉ số không đổi'),
      HET()),
    VD2( /* 5. Đại lượng tỉ lệ nghịch */
      MO('vet', 'Một người làm xong mẻ bánh trong sáu giờ. Hai người cùng làm thì chỉ ba giờ. Thêm người, thời gian giảm!', '🧁 1 người: 6 giờ  →  2 người: 3 giờ'),
      CH('vet', 'Đó là đại lượng tỉ lệ nghịch: y bằng a chia x. Tích x nhân y luôn không đổi.', 'y = ' + F('a', 'x') + '   ⇒   x · y = a (không đổi)'),
      MO('vet', 'Ví dụ: mười hai công nhân làm xong một việc trong mười ngày. Mười lăm công nhân thì mấy ngày? Biết năng suất mọi người như nhau.', 'Ví dụ: 12 người – 10 ngày;   15 người – ? ngày'),
      K('khung', 'Số người nhân số ngày không đổi: mười hai nhân mười bằng mười lăm nhân x.', '12 · 10 = 15 · x'),
      DU('khung', 'Một trăm hai mươi chia mười lăm bằng tám. Tám ngày!', 'x = 120 : 15 = 8 ngày ✓', 'vui'),
      BAY('Thầy lập tỉ lệ thuận: mười hai phần mười lăm bằng mười phần x, x bằng mười hai phẩy năm ngày!', F(12, 15) + ' = ' + F(10, 'x') + ' ⇒ x = 12,5 ?'),
      SUA('Thêm người mà làm lâu hơn à? Vô lí! Đây là tỉ lệ nghịch, phải dùng tích không đổi.', '✗ Thêm người → ít ngày hơn: tỉ lệ NGHỊCH', 'sai'),
      TT('Thử thách: bốn bạn tưới xong vườn trong sáu phút. Tám bạn thì mấy phút?', 'Thử thách: 4 bạn – 6 phút;   8 bạn – ? phút'),
      DA('Bốn nhân sáu bằng hai mươi tư, chia tám bằng ba phút!', '24 : 8 = 3 phút ✓'),
      CH('vet', 'Ghi nhớ: Tỉ lệ nghịch: cái này tăng thì cái kia giảm, tích luôn không đổi!', 'Tỉ lệ nghịch: x · y không đổi'),
      HET())
  ];
  V['toan7-ti-le-thuc'].nen = 'radial-gradient(circle at 50% 120%,#fde2c8,#fff3e6 60%)';
  /* ============ 20/12/2026 — CHUYỂN SANG VIDEO ĐỒ HỌA ĐỘNG (kiểu tranh động) ============
     Mỗi cảnh có hinh: tranh nền + chữ bay lên (bang2), hoặc hình riêng (tapHop, trucSo, banh, tieuDe).
     Dạng 1 chương Tập hợp làm tay (TAY); các video khác tự chuyển từ kịch bản bảng đen ở trên, cộng thêm hình riêng (RIENG). */
  const C = (ai, noi, hinh, them) => Object.assign({ ai, noi, hinh }, them || {});
  const hl = t => '<span class="hl">' + t + '</span>', lam = t => '<span class="lam">' + t + '</span>', xanh = t => '<span class="xanh">' + t + '</span>';
  const TAY = { 'toan6-so-tu-nhien': { 0: { phut: 3, dong: true, canh: [
    C('vet', 'Xin chào các bạn! Cô Vẹt và Thầy Khủng Long đến rồi đây! Hôm nay mình học bài một, Tập hợp. Dạng một: viết tập hợp và dùng kí hiệu thuộc, không thuộc.', { k: 'tieuDe', nen: 'troi', bai: 'Bài 1. Tập hợp', dang: 'Dạng 1. Viết tập hợp, dùng kí hiệu ∈, ∉' }, { cam: 'vui' }),
    C('khung', 'Thầy có bốn cầu thủ mặc áo số bốn, năm, sáu, bảy. Gom cả đội vào một vòng tròn nào!', { k: 'tapHop', nen: 'san', ten: 'A', icon: '⚽', pt: ['4', '5', '6', '7'], duoi: 'Đội bóng của Thầy Khủng Long' }),
    C('vet', 'Một nhóm các đối tượng như thế gọi là một tập hợp. Mỗi cầu thủ là một phần tử của tập hợp.', { k: 'chu', nen: 'giay', tren: 'Tập hợp là gì?', dong: ['Nhóm các đối tượng → một ' + hl('tập hợp'), 'Mỗi đối tượng → một ' + lam('phần tử')] }),
    C('vet', 'Tên tập hợp viết bằng chữ in hoa. Các phần tử nằm trong dấu ngoặc nhọn, ngăn cách bởi dấu chấm phẩy.', { k: 'chu', nen: 'giay', tren: 'Cách viết', dong: ['Tên: chữ in hoa  A, B, C …', 'Phần tử trong ngoặc nhọn ' + hl('{ }'), 'Ngăn cách bằng dấu chấm phẩy ' + hl(';')] }),
    C('khung', 'Cách một: liệt kê từng phần tử. A bằng bốn, năm, sáu, bảy.', { k: 'chu', nen: 'san', tren: 'Cách 1 – Liệt kê các phần tử', dong: ['A = {' + hl('4') + '; ' + hl('5') + '; ' + hl('6') + '; ' + hl('7') + '}'] }),
    C('vet', 'Cách hai: chỉ ra tính chất đặc trưng. A là tập hợp các số tự nhiên x lớn hơn ba và nhỏ hơn tám.', { k: 'chu', nen: 'giay', tren: 'Cách 2 – Chỉ ra tính chất đặc trưng', dong: ['A = {x ∈ ℕ | ' + lam('3 < x < 8') + '}'] }),
    C('khung', 'Số năm ở trong vòng, ta nói năm thuộc A. Số tám đứng ngoài vòng, tám không thuộc A.', { k: 'tapHop', nen: 'san', ten: 'A', icon: '⚽', pt: ['4', '5', '6', '7'], ngoai: ['8'], duoi: '5 ' + xanh('∈') + ' A          8 ' + hl('∉') + ' A' }),
    C('vet', 'Kí hiệu này đọc là thuộc. Kí hiệu có gạch chéo đọc là không thuộc.', { k: 'chu', nen: 'giay', tren: 'Kí hiệu', dong: [xanh('∈') + '  đọc là “thuộc”', hl('∉') + '  đọc là “không thuộc”'] }),
    C('vet', 'Ví dụ nhé: Cô Vẹt có mấy khay bánh đánh số là các số tự nhiên nhỏ hơn năm. Viết tập hợp M nào!', { k: 'chu', nen: 'bep', tren: 'Ví dụ', dong: ['Viết tập hợp M các số tự nhiên nhỏ hơn 5'] }),
    C('khung', 'Dễ ợt! Một, hai, ba, bốn!', { k: 'chu', nen: 'bep', tren: 'Thầy Khủng Long làm', dong: ['M = {1; 2; 3; 4}'], dau: 'sai' }, { cam: 'nham' }),
    C('vet', 'Khoan! Thầy quên số không rồi! Số tự nhiên bắt đầu từ số không. Nhắc lại, nhắc lại: bắt đầu từ số không!', { k: 'tapHop', nen: 'bep', ten: 'M', icon: '🧁', pt: ['0', '1', '2', '3', '4'], duoi: 'Số tự nhiên bắt đầu từ ' + hl('0') + '!' }, { cam: 'ngac' }),
    C('vet', 'Viết đúng là: M bằng không, một, hai, ba, bốn. Hoặc M là tập hợp các x thuộc N mà x nhỏ hơn năm.', { k: 'chu', nen: 'bep', tren: 'Viết đúng', dong: ['M = {' + hl('0') + '; 1; 2; 3; 4}', 'M = {x ∈ ℕ | x < 5}'], dau: 'dung' }),
    C('khung', 'Đến lượt thầy! Các chữ số của hai nghìn không trăm hai mươi sáu là: hai, không, hai, sáu!', { k: 'chu', nen: 'giay', tren: 'Bẫy hay nhầm', dong: ['Tập hợp C các chữ số của 2026', 'C = {2; 0; 2; 6}'], dau: 'sai' }, { cam: 'nham' }),
    C('vet', 'Ối, số hai bị viết hai lần! Mỗi phần tử chỉ viết một lần thôi. Đúng là: không, hai, sáu.', { k: 'tapHop', nen: 'giay', ten: 'C', pt: ['0', '2', '6'], duoi: 'Mỗi phần tử chỉ viết ' + hl('một lần') }, { cam: 'ngac' }),
    C('vet', 'Thử thách cho các bạn: A bằng bốn, năm, sáu, bảy. Số mười thuộc hay không thuộc A? Nghĩ nhanh nào!', { k: 'chu', nen: 'troi', tren: '⏳ Thử thách', dong: ['A = {4; 5; 6; 7}', '10  …  A ?'] }, { cho: 3 }),
    C('khung', 'Mười không có trong A, nên mười không thuộc A!', { k: 'tapHop', nen: 'san', ten: 'A', icon: '⚽', pt: ['4', '5', '6', '7'], ngoai: ['10'], duoi: '10 ' + hl('∉') + ' A ✓' }, { cam: 'vui' }),
    C('vet', 'Ghi nhớ nè: Ngoặc nhọn ôm phần tử, mỗi bạn chỉ một lần, chấm phẩy ngăn ở giữa!', { k: 'chu', nen: 'giay', tren: '📌 Ghi nhớ', dong: ['Ngoặc nhọn ôm phần tử', 'Mỗi bạn chỉ một lần', 'Chấm phẩy ngăn ở giữa'] }),
    C('khung', 'Đập tay nào! Gràooo! Làm bài trên web để nhận sao nhé!', { k: 'tieuDe', nen: 'troi', bai: '🎉 Đập tay nào!', dang: 'Làm bài trên web để nhận ⭐' }, { cam: 'vui' })
  ] } } };

  const TEN_CHUONG = { 'toan6-so-tu-nhien': 'Tập hợp các số tự nhiên', 'toan6-chia-het': 'Tính chia hết', 'toan6-so-nguyen': 'Số nguyên', 'toan6-phan-so': 'Phân số', 'toan6-so-thap-phan': 'Số thập phân', 'toan7-so-huu-ti': 'Số hữu tỉ', 'toan7-so-thuc': 'Số thực', 'toan7-ti-le-thuc': 'Tỉ lệ thức và đại lượng tỉ lệ', 'toan7-da-thuc': 'Biểu thức đại số và đa thức' };
  const LOP = tid => tid.startsWith('toan7') ? 7 : 6;
  const RIENG = {
    'toan6-chia-het': { 0: { 3: { k: 'tapHop', ten: 'Ư(18)', icon: '⚽', pt: ['1', '2', '3', '6', '9', '18'], ngoai: ['4', '5'], duoi: 'Ư(18) = {1; 2; 3; 6; 9; 18}' } } },
    'toan6-so-nguyen': {
      0: { 2: { k: 'trucSo', tu: -4, den: 4, nhan2: '💡 Kiến thức', duoi: '← số âm    0    số dương →' },
           3: { k: 'trucSo', tu: -6, den: 4, diem: [{ x: -5, ten: '−5 °C' }, { x: 3, ten: '3 °C', mau: '#1f9d55' }], nhay: { tu: -5, den: 3, nhan: '+8' }, duoi: '−5 + 8 = 3 (°C) ✓' },
           4: { k: 'trucSo', tu: -4, den: 4, diem: [{ x: -3, ten: '−3' }, { x: 3, ten: '3' }], duoi: 'Số đối: 3 và −3 cách đều 0' } },
      1: { 4: { k: 'trucSo', tu: -8, den: 3, diem: [{ x: -7, ten: '−7' }, { x: -3, ten: '−3' }, { x: 0, ten: '0' }, { x: 2, ten: '2' }], duoi: '−7 < −3 < 0 < 2 ✓' } },
      2: { 1: { k: 'trucSo', tu: -4, den: 3, diem: [{ x: -3, ten: '−3' }, { x: 2, ten: '2', mau: '#1f9d55' }], nhay: { tu: -3, den: 2, nhan: '+5' }, duoi: '(−3) + 5 = 2' } }
    },
    'toan6-phan-so': {
      0: { 1: { k: 'banh', ds: [{ tu: 1, mau: 2, ten: F(1, 2) }, { tu: 2, mau: 4, ten: F(2, 4) }], duoi: F(1, 2) + ' = ' + F(2, 4) + ' ✓' } },
      2: { 2: { k: 'banh', ds: [{ tu: 2, mau: 3, ten: F(2, 3) }, { tu: 3, mau: 4, ten: F(3, 4) }], duoi: F(2, 3) + ' < ' + F(3, 4) },
           7: { k: 'banh', ds: [{ tu: 1, mau: 3, ten: F(1, 3) }, { tu: 1, mau: 5, ten: F(1, 5) }], duoi: '✓ ' + F(1, 3) + ' > ' + F(1, 5) } },
      4: { 2: { k: 'banh', ds: [{ tu: 2, mau: 5, ten: F(2, 5) + ' số bánh' }], duoi: '30 · ' + F(2, 5) + ' = 12 cái ✓' } }
    },
    'toan7-so-thuc': { 4: { 1: { k: 'trucSo', tu: -6, den: 6, diem: [{ x: -5, ten: '−5' }, { x: 0, ten: '🏠', mau: '#2f6fd6' }, { x: 5, ten: '5' }], duoi: '|−5| = |5| = 5' } } }
  };
  // 20/12/2026 (đợt 2): thêm hình động — cân thăng bằng, hàng rào, cột, thanh phần trăm, bàn cờ
  const THEM = (tid, i, k, h) => { RIENG[tid] = RIENG[tid] || {}; RIENG[tid][i] = RIENG[tid][i] || {}; RIENG[tid][i][k] = h; };
  THEM('toan6-so-tu-nhien', 1, 6, { k: 'rao', coc: 5, duoi: '4 khoảng → 5 cọc: số cọc = số khoảng + 1' });
  THEM('toan6-so-tu-nhien', 5, 0, { k: 'cot', ds: [1, 2, 3, 4, 5].map(n => ({ ten: 'hàng ' + n, gt: 2 ** n, nhan: 2 ** n + ' mũi' })), duoi: '🧶 2 · 2 · 2 · 2 · 2 = 2<sup>5</sup> = 32' });
  THEM('toan6-so-tu-nhien', 6, 9, { k: 'can', trai: '(x − 15) · 3', phai: '45', duoi: '📦 x − 15 = 45 : 3 = 15' });
  THEM('toan6-so-tu-nhien', 6, 10, { k: 'can', trai: 'x − 15', phai: '15', duoi: 'x = 15 + 15 = 30 ✓' });
  THEM('toan6-so-nguyen', 5, 0, { k: 'can', trai: '2x + 15', phai: '−7' });
  THEM('toan6-so-nguyen', 5, 2, { k: 'can', trai: '2x', phai: '−7 − 15 = −22', duoi: 'Chuyển vế: +15 sang bên kia thành −15' });
  THEM('toan6-so-nguyen', 5, 3, { k: 'can', trai: 'x', phai: '(−22) : 2 = −11', duoi: 'x = −11 ✓' });
  THEM('toan6-so-thap-phan', 3, 2, { k: 'phanTram', pt: 75, ten: '⚽ Sút 24 quả, vào 18 quả', duoi: F('18 · 100', 24) + ' % = 75% ✓' });
  THEM('toan6-so-thap-phan', 4, 3, { k: 'phanTram', pt: 80, ten: '👚 Giảm 20% → còn trả 80% giá', duoi: '250 000 · 80% = 200 000 đồng ✓' });
  THEM('toan7-so-huu-ti', 4, 0, { k: 'can', trai: F(2, 3) + 'x − ' + F(1, 2), phai: F(5, 6) });
  THEM('toan7-so-huu-ti', 4, 2, { k: 'can', trai: F(2, 3) + 'x', phai: F(5, 6) + ' + ' + F(1, 2) + ' = ' + F(4, 3) });
  THEM('toan7-so-huu-ti', 4, 3, { k: 'can', trai: 'x', phai: F(4, 3) + ' : ' + F(2, 3) + ' = 2', duoi: 'x = 2 ✓' });
  THEM('toan7-so-thuc', 2, 0, { k: 'luoi', n: 8, duoi: '♟️ Bàn cờ 8 × 8 = 64 ô' });
  THEM('toan7-so-thuc', 2, 1, { k: 'luoi', n: 8, duoi: '√64 = 8 vì 8<sup>2</sup> = 64 ✓' });
  THEM('toan7-da-thuc', 2, 2, { k: 'can', trai: '2x − 6', phai: '0', duoi: '2x = 6 ⇒ x = 3 ✓' });
  THEM('toan7-ti-le-thuc', 1, 2, { k: 'can', trai: '12 · x', phai: '3 · 20 = 60' });
  THEM('toan7-ti-le-thuc', 1, 3, { k: 'can', trai: 'x', phai: '60 : 12 = 5', duoi: 'x = 5 ✓' });
  THEM('toan7-ti-le-thuc', 3, 4, { k: 'cot', ds: [{ ten: 'Lớp 1 (3 phần)', gt: 30, nhan: '30 cây' }, { ten: 'Lớp 2 (4 phần)', gt: 40, nhan: '40 cây' }, { ten: 'Lớp 3 (5 phần)', gt: 50, nhan: '50 cây' }], duoi: '30 + 40 + 50 = 120 cây ✓' });
  THEM('toan7-ti-le-thuc', 4, 0, { k: 'cot', ds: [{ ten: '1 người', gt: 6, nhan: '6 giờ' }, { ten: '2 người', gt: 3, nhan: '3 giờ' }], duoi: 'Thêm người → ít giờ hơn' });
  THEM('toan7-ti-le-thuc', 4, 4, { k: 'cot', ds: [{ ten: '12 người', gt: 10, nhan: '10 ngày' }, { ten: '15 người', gt: 8, nhan: '8 ngày' }], duoi: '12 · 10 = 15 · 8 = 120 ✓' });
  const nenCua = t => /⚽|♟️|bóng|cầu thủ|sân/.test(t) ? 'san' : /🧁|🎂|🍕|🍪|🍬|🧶|👚|bánh|len/.test(t) ? 'bep' : 'giay';
  function chuyen(tid, i, v) {
    const c = v.canh, ra = [], nenVd = nenCua(c.map(x => (x.bang || '') + x.noi).slice(0, 2).join(' '));
    ra.push({ ai: 'vet', noi: 'Xin chào các bạn! Cô Vẹt và Thầy Khủng Long đến rồi đây! Cùng học dạng bài hôm nay nhé!', cam: 'vui', hinh: { k: 'tieuDe', nen: 'troi', bai: 'Toán ' + LOP(tid) + ' · ' + TEN_CHUONG[tid], dang: '' } });
    let seg = [], nhan = '🎬 Mở màn', nk = '', nen = nenVd;
    c.forEach((x, k) => {
      const y = Object.assign({}, x); delete y.xoa;
      if (x.xoa) { seg = []; nen = x.bang ? nenCua(x.bang + ' ' + x.noi) === 'giay' ? (k === 0 ? nenVd : 'giay') : nenCua(x.bang + ' ' + x.noi) : nen; }
      if (x.cho) { nhan = '⏳ Thử thách'; nk = 'tt'; }
      else if (/^Ghi nhớ/.test(x.noi)) { nhan = '📌 Ghi nhớ'; nk = 'nho'; }
      else if (x.xoa && /^Ví dụ/.test(x.bang || '')) { nhan = '✏️ Ví dụ'; nk = ''; }
      else if (x.xoa && x.kieu === 'sai' && x.ai === 'khung') { nhan = '⚠️ Bẫy hay nhầm'; nk = 'bay'; }
      else if (x.kieu === 'meo' && k > 0 && !/Thử thách|Ví dụ|Bẫy/.test(nhan)) { nhan = '💡 Kiến thức'; nk = 'kt'; }
      if (x.bang) seg.push({ t: x.bang, kieu: x.kieu || '' });
      const r = RIENG[tid] && RIENG[tid][i] && RIENG[tid][i][k];
      if (r) y.hinh = Object.assign({ nen }, r);
      else if (x.bang) y.hinh = { k: 'bang2', nen, nhan, nhanKieu: nk, dong: seg.slice(-3).map((d, j, a) => ({ t: d.t, kieu: d.kieu, moi: j === a.length - 1 })), dau: x.kieu === 'sai' && /\?|✗/.test(x.bang) ? 'sai' : x.kieu === 'dung' && /✓/.test(x.bang) ? 'dung' : '' };
      else if (k === c.length - 1) y.hinh = { k: 'tieuDe', nen: 'troi', bai: '🎉 Đập tay nào!', dang: 'Làm bài trên web để nhận ⭐' };
      ra.push(y);
    });
    return { phut: 3, dong: true, canh: ra };
  }
  /* ============ 20/12/2026 (đợt 3) — Toán 6: Hình học, Thống kê – Xác suất (video đồ họa động viết thẳng) ============ */
  const G = {
    t: d => d ? ` style="animation-delay:${d}s"` : '',
    pts: a => a.map(p => (+p[0]).toFixed(1) + ',' + (+p[1]).toFixed(1)).join(' '),
    deu: (n, cx, cy, r, rot = -90) => Array.from({ length: n }, (_, i) => { const g = (rot + i * 360 / n) * Math.PI / 180; return [cx + r * Math.cos(g), cy + r * Math.sin(g)]; }),
    da: (p, o = {}) => `<polygon class="ve" pathLength="100" points="${G.pts(p)}" fill="${o.fill || '#ffffffb0'}" stroke="${o.mau || '#2f6fd6'}" stroke-width="${o.w || 1}" stroke-linejoin="round"${G.t(o.d)}/>`,
    dt: (a, b, o = {}) => `<line class="${o.net ? 'mo' : 've'}" pathLength="100" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${o.mau || '#e8453c'}" stroke-width="${o.w || .8}"${o.net ? ' stroke-dasharray="2 1.4"' : ''} stroke-linecap="round"${G.t(o.d)}/>`,
    ch: (x, y, t, o = {}) => `<text class="hien" x="${x}" y="${y}" font-size="${o.s || 4}" fill="${o.c || '#1f2a44'}" font-weight="800" text-anchor="${o.a || 'middle'}"${G.t(o.d)}>${t}</text>`,
    cham: (p, o = {}) => `<circle class="hien" cx="${p[0]}" cy="${p[1]}" r="${o.r || 1.2}" fill="${o.c || '#ff9a1f'}" stroke="#fff" stroke-width=".4"${G.t(o.d)}/>`,
    vuong: (o, a, b, d, s = 2.6) => { const u = (p) => { const dx = p[0] - o[0], dy = p[1] - o[1], l = Math.hypot(dx, dy); return [dx / l * s, dy / l * s]; }, A = u(a), B = u(b); return `<polyline class="mo" points="${G.pts([[o[0] + A[0], o[1] + A[1]], [o[0] + A[0] + B[0], o[1] + A[1] + B[1]], [o[0] + B[0], o[1] + B[1]]])}" fill="none" stroke="#e8453c" stroke-width=".6"${G.t(d)}/>`; },
    gach: (a, b, n = 1, d) => { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l; return Array.from({ length: n }, (_, i) => { const k = (i - (n - 1) / 2) * 1.3, c = [m[0] + ux * k, m[1] + uy * k]; return `<line class="mo" x1="${c[0] - uy * 1.6}" y1="${c[1] + ux * 1.6}" x2="${c[0] + uy * 1.6}" y2="${c[1] - ux * 1.6}" stroke="#1f9d55" stroke-width=".7"${G.t(d)}/>`; }).join(''); },
    truc: (a, b, d, mau = '#7b2fd6') => G.dt(a, b, { net: 1, mau, w: .7, d }),
    nhom: (cls, o, inner, d, them = '') => `<g class="${cls}" style="transform-origin:${o[0]}px ${o[1]}px;animation-delay:${d || 0}s;${them}">${inner}</g>`,
    luoi: (x, y, cot, hang, o, d0 = 0) => Array.from({ length: cot * hang }, (_, i) => `<rect class="hien" x="${x + (i % cot) * o}" y="${y + (i / cot | 0) * o}" width="${o - .3}" height="${o - .3}" fill="${(i % cot + (i / cot | 0)) % 2 ? '#ffd27a' : '#ffe9b8'}" stroke="#c98b5e" stroke-width=".2"${G.t(d0 + i * .03)}/>`).join('')
  };
  const SV = (ve, them) => Object.assign({ k: 'svg', nen: 'giay', ve }, them || {});
  const CU = (tren, dong, them) => Object.assign({ k: 'chu', nen: 'giay', tren, dong }, them || {});
  const S = (ai, noi, hinh, them) => Object.assign({ ai, noi, hinh }, them || {});
  const DAU = (lop, ten) => S('vet', 'Xin chào các bạn! Cô Vẹt và Thầy Khủng Long đến rồi đây! Cùng học dạng bài hôm nay nhé!', { k: 'tieuDe', nen: 'troi', bai: 'Toán ' + lop + ' · ' + ten, dang: '' }, { cam: 'vui' });
  const CUOI = (noi, dong) => [S('vet', noi, CU('📌 Ghi nhớ', dong)), S('khung', 'Đập tay nào! Gràooo! Làm bài trên web để nhận sao nhé!', { k: 'tieuDe', nen: 'troi', bai: '🎉 Đập tay nào!', dang: 'Làm bài trên web để nhận ⭐' }, { cam: 'vui' })];
  const VM = (lop, ten, ...c) => ({ phut: 3, dong: true, canh: [DAU(lop, ten)].concat(...c) });
  const SAI = { cam: 'nham' }, NGAC = { cam: 'ngac' }, VUI = { cam: 'vui' }, THU = { cho: 3 };

  // hình mẫu
  const VU = [[30, 12], [54, 12], [54, 36], [30, 36]], TG = G.deu(3, 50, 30, 18), LG = G.deu(6, 50, 28, 18, 0);
  const CN = [[22, 14], [62, 14], [62, 40], [22, 40]], THOI = [[50, 6], [70, 28], [50, 50], [30, 28]], BH = [[26, 40], [38, 14], [76, 14], [64, 40]], THC = [[30, 40], [40, 14], [62, 14], [72, 40]];
  const nhan3 = (a, b, c) => G.ch(a[0], a[1] - 2, 'A', { s: 3.5 }) + G.ch(b[0] - 2, b[1] + 3, 'B', { s: 3.5 }) + G.ch(c[0] + 2, c[1] + 3, 'C', { s: 3.5 });

  V['toan6-hinh-phang'] = [
    VM(6, 'Một số hình phẳng trong thực tiễn', /* 1. Nhận biết tam giác đều, hình vuông, lục giác đều */
      S('khung', 'Thầy Khủng Long đi dạo quanh sân: bàn cờ hình vuông, biển báo hình tam giác, tổ ong hình lục giác. Toàn hình đẹp!', SV(G.da(G.deu(4, 18, 30, 13, -45), { mau: '#2f6fd6' }) + G.da(G.deu(3, 50, 32, 14), { mau: '#e8453c', d: .5 }) + G.da(G.deu(6, 82, 30, 13, 0), { mau: '#ff9a1f', d: 1 }) + G.ch(18, 52, '♟️ hình vuông', { s: 3.4, d: 1.3 }) + G.ch(50, 52, '⚠️ tam giác đều', { s: 3.4, d: 1.5 }) + G.ch(82, 52, '🐝 lục giác đều', { s: 3.4, d: 1.7 }), { nen: 'san' })),
      S('vet', 'Tam giác đều có ba cạnh bằng nhau và ba góc bằng nhau.', SV(G.da(TG) + G.gach(TG[0], TG[1], 1, 1) + G.gach(TG[1], TG[2], 1, 1.2) + G.gach(TG[2], TG[0], 1, 1.4) + nhan3(...TG), { duoi: 'AB = BC = CA;  ba góc bằng nhau' })),
      S('vet', 'Hình vuông có bốn cạnh bằng nhau và bốn góc vuông.', SV(G.da(VU) + VU.map((p, i) => G.vuong(p, VU[(i + 1) % 4], VU[(i + 3) % 4], 1 + i * .2)).join('') + VU.map((p, i) => G.gach(p, VU[(i + 1) % 4], 1, 1.8)).join(''), { duoi: '4 cạnh bằng nhau · 4 góc vuông' })),
      S('vet', 'Lục giác đều có sáu cạnh bằng nhau, sáu góc bằng nhau, và ba đường chéo chính bằng nhau, cắt nhau tại tâm.', SV(G.da(LG, { mau: '#ff9a1f' }) + [0, 1, 2].map(i => G.dt(LG[i], LG[i + 3], { d: 1 + i * .5 })).join('') + G.cham([50, 28], { d: 2.6, c: '#e8453c' }), { duoi: '3 đường chéo chính bằng nhau, cắt nhau tại tâm', tre: 2.8 })),
      S('khung', 'Ví dụ: lục giác đều có mấy đường chéo chính? Thầy đếm nè: một, hai, ba. Ba đường chéo chính!', SV(G.da(LG, { mau: '#ff9a1f' }) + [0, 1, 2].map(i => G.dt(LG[i], LG[i + 3], { d: .5 + i * .6 }) + G.ch((LG[i][0] * .75 + 50 * .25), (LG[i][1] * .75 + 28 * .25) - 1, String(i + 1), { c: '#e8453c', d: .8 + i * .6 })).join(''), { duoi: 'Có 3 đường chéo chính ✓', tre: 2.6 }), VUI),
      S('khung', 'Tam giác này có ba cạnh, chắc chắn là tam giác đều!', SV(G.da([[24, 44], [70, 44], [36, 12]], { mau: '#e8453c' }), { dau: 'sai' }), SAI),
      S('vet', 'Chưa chắc đâu! Tam giác đều phải có ba cạnh bằng nhau. Tam giác này cạnh dài cạnh ngắn, nên không phải tam giác đều.', SV(G.da([[24, 44], [70, 44], [36, 12]], { mau: '#e8453c' }) + G.ch(47, 49, '46', { s: 3.5, c: '#e8453c', d: .6 }) + G.ch(26, 27, '34', { s: 3.5, c: '#e8453c', d: .9 }) + G.ch(57, 27, '45', { s: 3.5, c: '#e8453c', d: 1.2 }), { duoi: '3 cạnh khác nhau → không phải tam giác đều' }), NGAC),
      S('vet', 'Thử thách: hình vuông có mấy góc vuông?', CU('⏳ Thử thách', ['Hình vuông có mấy góc vuông?'], { nen: 'troi' }), THU),
      S('khung', 'Bốn góc vuông!', SV(G.da(VU) + VU.map((p, i) => G.vuong(p, VU[(i + 1) % 4], VU[(i + 3) % 4], .4 + i * .3)).join(''), { duoi: '4 góc vuông ✓' }), VUI),
      CUOI('Ghi nhớ: Tam giác đều ba cạnh bằng, hình vuông bốn góc vuông, lục giác đều sáu cạnh bằng!', ['Tam giác đều: 3 cạnh bằng, 3 góc bằng', 'Hình vuông: 4 cạnh bằng, 4 góc vuông', 'Lục giác đều: 6 cạnh bằng, 3 đường chéo chính bằng'])),
    VM(6, 'Một số hình phẳng trong thực tiễn', /* 2. Đặc điểm HCN, thoi, bình hành, thang cân */
      S('vet', 'Cô Vẹt nướng bốn tấm bánh quy: hình chữ nhật, hình thoi, hình bình hành, hình thang cân. Mỗi hình có một bí mật riêng!', SV(G.da([[4, 20], [24, 20], [24, 36], [4, 36]], { mau: '#2f6fd6' }) + G.da([[38, 16], [46, 28], [38, 40], [30, 28]], { mau: '#e8453c', d: .3 }) + G.da([[54, 36], [60, 20], [76, 20], [70, 36]], { mau: '#1f9d55', d: .6 }) + G.da([[80, 36], [85, 20], [93, 20], [98, 36]], { mau: '#ff9a1f', d: .9 }) + G.ch(14, 46, 'chữ nhật', { s: 3, d: 1.2 }) + G.ch(38, 48, 'thoi', { s: 3, d: 1.3 }) + G.ch(65, 46, 'bình hành', { s: 3, d: 1.4 }) + G.ch(89, 46, 'thang cân', { s: 3, d: 1.5 }), { nen: 'bep' })),
      S('vet', 'Hình chữ nhật: bốn góc vuông, các cạnh đối bằng nhau, hai đường chéo bằng nhau.', SV(G.da(CN) + CN.map((p, i) => G.vuong(p, CN[(i + 1) % 4], CN[(i + 3) % 4], .8)).join('') + G.dt(CN[0], CN[2], { d: 1.2 }) + G.dt(CN[1], CN[3], { d: 1.6 }), { duoi: '4 góc vuông · 2 đường chéo bằng nhau', tre: 2.2 })),
      S('khung', 'Hình thoi: bốn cạnh bằng nhau, hai đường chéo vuông góc với nhau.', SV(G.da(THOI, { mau: '#e8453c' }) + THOI.map((p, i) => G.gach(p, THOI[(i + 1) % 4], 1, .9)).join('') + G.dt(THOI[0], THOI[2], { mau: '#2f6fd6', d: 1.2 }) + G.dt(THOI[1], THOI[3], { mau: '#2f6fd6', d: 1.5 }) + G.vuong([50, 28], [50, 6], [70, 28], 2.4), { duoi: '4 cạnh bằng nhau · 2 đường chéo vuông góc', tre: 2.4 })),
      S('vet', 'Hình bình hành: các cạnh đối song song và bằng nhau.', SV(G.da(BH, { mau: '#1f9d55' }) + G.gach(BH[0], BH[1], 1, 1) + G.gach(BH[2], BH[3], 1, 1) + G.gach(BH[1], BH[2], 2, 1.3) + G.gach(BH[3], BH[0], 2, 1.3), { duoi: 'Cạnh đối song song và bằng nhau' })),
      S('khung', 'Hình thang cân: hai cạnh bên bằng nhau, hai đường chéo bằng nhau.', SV(G.da(THC, { mau: '#ff9a1f' }) + G.gach(THC[0], THC[1], 1, 1) + G.gach(THC[2], THC[3], 1, 1) + G.dt(THC[0], THC[2], { d: 1.4 }) + G.dt(THC[1], THC[3], { d: 1.8 }), { duoi: '2 cạnh bên bằng nhau · 2 đường chéo bằng nhau', tre: 2.4 })),
      S('khung', 'Ví dụ: hình nào có hai đường chéo vuông góc, hình chữ nhật hay hình thoi? Hình chữ nhật! Vì nó có góc vuông mà.', CU('✏️ Ví dụ', ['Hai đường chéo vuông góc:', 'hình chữ nhật hay hình thoi?', 'Hình chữ nhật ?'], { dau: 'sai' }), SAI),
      S('vet', 'Góc vuông của hình chữ nhật nằm ở đỉnh, còn hai đường chéo của nó cắt nhau xiên. Hình thoi mới có hai đường chéo vuông góc!', SV(G.da([[6, 16], [40, 16], [40, 40], [6, 40]]) + G.dt([6, 16], [40, 40], { d: .5 }) + G.dt([40, 16], [6, 40], { d: .7 }) + G.da([[74, 6], [92, 28], [74, 50], [56, 28]], { mau: '#e8453c', d: .3 }) + G.dt([74, 6], [74, 50], { mau: '#2f6fd6', d: 1 }) + G.dt([56, 28], [92, 28], { mau: '#2f6fd6', d: 1.2 }) + G.vuong([74, 28], [74, 6], [92, 28], 2) + G.ch(23, 50, 'chéo xiên ✗', { s: 3.4, c: '#e8453c', d: 1.6 }) + G.ch(74, 57, 'chéo vuông góc ✓', { s: 3.4, c: '#1f9d55', d: 1.8 })), NGAC),
      S('vet', 'Thử thách: hình nào có hai đường chéo bằng nhau, hình thoi hay hình chữ nhật?', CU('⏳ Thử thách', ['Hai đường chéo bằng nhau:', 'hình thoi hay hình chữ nhật?'], { nen: 'troi' }), THU),
      S('khung', 'Hình chữ nhật! Hai đường chéo của nó bằng nhau.', SV(G.da(CN) + G.dt(CN[0], CN[2], { d: .4 }) + G.dt(CN[1], CN[3], { d: .8 }) + G.gach([22, 14], [42, 27], 2, 1.3) + G.gach([62, 14], [42, 27], 2, 1.3), { duoi: 'Hình chữ nhật ✓' }), VUI),
      CUOI('Ghi nhớ: Chữ nhật chéo bằng nhau, hình thoi chéo vuông góc, bình hành cạnh đối song song, thang cân hai cạnh bên bằng nhau!', ['Chữ nhật: chéo bằng nhau', 'Thoi: chéo vuông góc', 'Bình hành: cạnh đối song song, bằng nhau', 'Thang cân: 2 cạnh bên bằng, 2 chéo bằng'])),
    VM(6, 'Một số hình phẳng trong thực tiễn', /* 3. Chu vi và diện tích */
      S('khung', 'Thầy muốn rào quanh mảnh sân hình chữ nhật dài tám mét, rộng năm mét, rồi trải cỏ kín sân. Cần bao nhiêu mét rào, bao nhiêu mét vuông cỏ?', SV(G.da([[18, 10], [82, 10], [82, 50], [18, 50]], { fill: '#7cc57666', mau: '#8a5a2b', w: 1.4 }) + G.ch(50, 7, '8 m', { d: .8 }) + G.ch(88, 31, '5 m', { d: 1 }), { nen: 'san' })),
      S('vet', 'Rào quanh sân là chu vi. Chu vi hình chữ nhật bằng hai nhân, chiều dài cộng chiều rộng. Hai nhân mười ba bằng hai mươi sáu mét.', CU('💡 Chu vi', ['C = 2 · (a + b)', '= 2 · (8 + 5) = 26 m'], { nhan: '' })),
      S('vet', 'Trải cỏ kín sân là diện tích: chiều dài nhân chiều rộng. Tám nhân năm bằng bốn mươi mét vuông.', SV(G.luoi(18, 10, 8, 5, 8) + G.ch(50, 7, '8 m', { d: .2 }) + G.ch(88, 31, '5 m', { d: .2 }), { duoi: 'S = a · b = 8 · 5 = 40 m²', tre: 1.6, nen: 'san' })),
      S('vet', 'Hình vuông cạnh a: chu vi bằng bốn a, diện tích bằng a bình phương. Hình bình hành: diện tích bằng cạnh đáy nhân chiều cao.', CU('💡 Công thức', ['Hình vuông: C = 4a,  S = a<sup>2</sup>', 'Hình bình hành: S = a · h'])),
      S('khung', 'Hình thoi: diện tích bằng tích hai đường chéo chia hai. Hình thang: tổng hai đáy nhân chiều cao, chia hai.', CU('💡 Công thức', ['Hình thoi: S = ' + F('d₁ · d₂', 2), 'Hình thang: S = ' + F('(a + b) · h', 2)])),
      S('vet', 'Ví dụ: hình thang có hai đáy tám xăng-ti-mét và mười hai xăng-ti-mét, chiều cao năm xăng-ti-mét. Tính diện tích.', SV(G.da([[20, 46], [32, 14], [64, 14], [80, 46]], { mau: '#ff9a1f' }) + G.dt([40, 14], [40, 46], { net: 1, mau: '#2f6fd6', d: .8 }) + G.ch(48, 11, '8 cm', { d: 1 }) + G.ch(50, 52, '12 cm', { d: 1.2 }) + G.ch(44, 32, 'h = 5', { a: 'start', c: '#2f6fd6', s: 3.4, d: 1.4 }))),
      S('khung', 'Tám cộng mười hai bằng hai mươi, nhân năm bằng một trăm, chia hai bằng năm mươi xăng-ti-mét vuông!', CU('✏️ Ví dụ', ['S = ' + F('(8 + 12) · 5', 2) + ' = 50 cm²'], { dau: 'dung' }), VUI),
      S('khung', 'Có lần thầy quên chia hai: tám cộng mười hai, nhân năm, bằng một trăm xăng-ti-mét vuông!', CU('⚠️ Bẫy hay nhầm', ['(8 + 12) · 5 = 100 cm² ?'], { dau: 'sai' }), SAI),
      S('vet', 'Ối! Hai hình thang giống nhau ghép lại mới được một hình bình hành, nên diện tích hình thang chỉ bằng một nửa. Phải chia hai: năm mươi xăng-ti-mét vuông.', SV(G.da([[8, 46], [20, 14], [52, 14], [68, 46]], { mau: '#ff9a1f' }) + G.nhom('xoay', [60, 30], G.da([[8, 46], [20, 14], [52, 14], [68, 46]], { mau: '#2f6fd6', fill: '#2f6fd633' }), .6, 'transform-box:view-box') , { duoi: '2 hình thang = 1 hình bình hành → chia 2', tre: 2.6 }), NGAC),
      S('vet', 'Thử thách: hình vuông cạnh sáu xăng-ti-mét có diện tích bao nhiêu?', CU('⏳ Thử thách', ['Hình vuông cạnh 6 cm: S = ?'], { nen: 'troi' }), THU),
      S('khung', 'Sáu nhân sáu bằng ba mươi sáu xăng-ti-mét vuông!', SV(G.luoi(32, 6, 6, 6, 8), { duoi: 'S = 6<sup>2</sup> = 36 cm² ✓', tre: 1.3 }), VUI),
      CUOI('Ghi nhớ: Chu vi là đường bao quanh, diện tích là phần mặt bên trong; hình thang, hình thoi nhớ chia hai!', ['Chu vi: đường bao quanh hình', 'Diện tích: phần mặt bên trong', 'Thang, thoi: nhớ chia 2'])),
    VM(6, 'Một số hình phẳng trong thực tiễn', /* 4. Bài toán thực tế */
      S('vet', 'Nhà Cô Vẹt lát nền bếp dài sáu mét, rộng bốn mét, bằng gạch vuông cạnh bốn mươi xăng-ti-mét. Cần bao nhiêu viên gạch?', SV(G.da([[20, 10], [80, 10], [80, 50], [20, 50]], { mau: '#8a5a2b', w: 1.4 }) + G.ch(50, 7, '6 m', { d: .6 }) + G.ch(86, 31, '4 m', { d: .8 }), { nen: 'bep' })),
      S('vet', 'Bước một: diện tích nền bếp. Sáu nhân bốn bằng hai mươi tư mét vuông.', CU('Bước 1', ['6 · 4 = 24 m²'])),
      S('khung', 'Bước hai: đổi cùng đơn vị. Một mét vuông bằng mười nghìn xăng-ti-mét vuông, nên hai mươi tư mét vuông bằng hai trăm bốn mươi nghìn xăng-ti-mét vuông.', CU('Bước 2', ['1 m² = 10 000 cm²', '24 m² = 240 000 cm²'])),
      S('khung', 'Bước ba: diện tích một viên gạch. Bốn mươi nhân bốn mươi bằng một nghìn sáu trăm xăng-ti-mét vuông.', CU('Bước 3', ['40 · 40 = 1 600 cm²'])),
      S('vet', 'Bước bốn: chia. Hai trăm bốn mươi nghìn chia một nghìn sáu trăm bằng một trăm năm mươi viên.', CU('Bước 4', ['240 000 : 1 600 = 150 viên'], { dau: 'dung' }), VUI),
      S('vet', 'Cách khác dễ thấy hơn: chiều dài sáu mét xếp được mười lăm viên, chiều rộng bốn mét xếp được mười viên. Mười lăm nhân mười bằng một trăm năm mươi!', SV(G.luoi(20, 10, 15, 10, 4), { duoi: '15 · 10 = 150 viên ✓', tre: 2.4, nen: 'bep' })),
      S('khung', 'Thầy lấy hai mươi tư chia một nghìn sáu trăm luôn, ra số lẻ tí xíu!', CU('⚠️ Bẫy hay nhầm', ['24 : 1 600 = 0,015 viên ?'], { dau: 'sai' }), SAI),
      S('vet', 'Quên đổi đơn vị rồi! Mét vuông và xăng-ti-mét vuông phải đổi về cùng một đơn vị rồi mới chia.', CU('⚠️ Bẫy hay nhầm', ['Đổi cùng đơn vị trước khi chia!', '1 m² = 10 000 cm²']), NGAC),
      S('vet', 'Thử thách: sân hình vuông cạnh hai mét, lát gạch vuông cạnh năm mươi xăng-ti-mét. Cần mấy viên?', CU('⏳ Thử thách', ['Sân vuông 2 m, gạch 50 cm: mấy viên?'], { nen: 'troi' }), THU),
      S('khung', 'Hai mét xếp được bốn viên mỗi chiều. Bốn nhân bốn bằng mười sáu viên!', SV(G.luoi(34, 6, 4, 4, 8), { duoi: '4 · 4 = 16 viên ✓', tre: 1 }), VUI),
      CUOI('Ghi nhớ: Tính diện tích, đổi cùng đơn vị, rồi mới chia!', ['Tính diện tích', 'Đổi cùng đơn vị', 'Chia cho diện tích 1 viên']))
  ];

  const TIM = [[50, 50], [26, 30], [30, 14], [42, 10], [50, 18], [58, 10], [70, 14], [74, 30]];
  const chuH = (cx, cy, s = 1) => `<rect x="${cx - 12 * s}" y="${cy - 14 * s}" width="${6 * s}" height="${28 * s}" fill="#2f6fd6"/><rect x="${cx + 6 * s}" y="${cy - 14 * s}" width="${6 * s}" height="${28 * s}" fill="#2f6fd6"/><rect x="${cx - 6 * s}" y="${cy - 3 * s}" width="${12 * s}" height="${6 * s}" fill="#2f6fd6"/>`;
  const chuN = (cx, cy) => `<polygon points="${G.pts([[cx - 12, cy + 14], [cx - 12, cy - 14], [cx - 6, cy - 14], [cx + 6, cy + 4], [cx + 6, cy - 14], [cx + 12, cy - 14], [cx + 12, cy + 14], [cx + 6, cy + 14], [cx - 6, cy - 4], [cx - 6, cy + 14]])}" fill="#e8453c"/>`;
  V['toan6-doi-xung'] = [
    VM(6, 'Tính đối xứng của hình phẳng', /* 1. Trục đối xứng */
      S('vet', 'Cô Vẹt gấp đôi tờ giấy hình trái tim: nửa bên phải lật sang, chồng khít lên nửa bên trái. Đường gấp đó gọi là trục đối xứng!', SV(G.da(TIM.slice(0, 5), { mau: '#e8453c', fill: '#ffd2e1' }) + `<polygon points="${G.pts([[50, 50], [74, 30], [70, 14], [58, 10], [50, 18]])}" fill="none" stroke="#e8453c" stroke-width=".5" stroke-dasharray="1.4 1"/>` + G.nhom('lat', [50, 0], G.da([[50, 50], [74, 30], [70, 14], [58, 10], [50, 18]], { mau: '#e8453c', fill: '#ffb3c7' }), .5) + G.truc([50, 4], [50, 56], 2), { duoi: 'Hai nửa chồng khít → đường gấp là trục đối xứng', tre: 2.4 })),
      S('khung', 'Hình chữ nhật có hai trục đối xứng: một trục dọc và một trục ngang, đi qua trung điểm các cặp cạnh đối.', SV(G.da(CN) + G.truc([42, 8], [42, 46], .8) + G.truc([16, 27], [68, 27], 1.2), { duoi: 'Hình chữ nhật: 2 trục đối xứng' })),
      S('vet', 'Hình vuông có bốn trục: hai trục qua trung điểm các cạnh và hai đường chéo.', SV(G.da(VU) + G.truc([42, 7], [42, 41], .6) + G.truc([25, 24], [59, 24], .9) + G.truc([27, 9], [57, 39], 1.2) + G.truc([57, 9], [27, 39], 1.5), { duoi: 'Hình vuông: 4 trục đối xứng' })),
      S('khung', 'Tam giác đều có ba trục, còn lục giác đều có tận sáu trục!', SV(G.da(G.deu(3, 26, 32, 18), { mau: '#e8453c' }) + G.deu(3, 26, 32, 18).map((p, i) => G.truc(p, [26 - (p[0] - 26) * .7, 32 - (p[1] - 32) * .7], .8 + i * .3)).join('') + G.da(G.deu(6, 74, 30, 17, 0), { mau: '#ff9a1f', d: .3 }) + [0, 1, 2].map(i => { const L = G.deu(6, 74, 30, 21, 0), M = G.deu(6, 74, 30, 19, 30); return G.truc(L[i], L[i + 3], 1.6 + i * .2) + G.truc(M[i], M[i + 3], 2.2 + i * .2); }).join(''), { duoi: 'Tam giác đều: 3 trục   ·   Lục giác đều: 6 trục', tre: 3 })),
      S('khung', 'Đường chéo hình chữ nhật cũng là trục đối xứng chứ!', SV(G.da(CN) + G.truc(CN[0], CN[2], .5), { dau: 'sai' }), SAI),
      S('vet', 'Gấp theo đường chéo thử xem: tam giác lật sang không chồng khít, nó chìa ra ngoài! Hình chữ nhật chỉ có hai trục thôi.', SV(G.da(CN) + G.truc(CN[0], CN[2], 0) + `<polygon class="mo" points="${G.pts([[22, 14], [62, 40], [40.5, -7.7]])}" fill="#e8453c33" stroke="#e8453c" stroke-width=".7" stroke-dasharray="1.5 1" style="animation-delay:.6s"/>`, { duoi: 'Lật theo đường chéo → không trùng khít ✗', tre: 1.4 }), NGAC),
      S('vet', 'Thử thách: hình thang cân có mấy trục đối xứng?', CU('⏳ Thử thách', ['Hình thang cân có mấy trục đối xứng?'], { nen: 'troi' }), THU),
      S('khung', 'Một trục, là đường thẳng đứng đi qua trung điểm hai đáy!', SV(G.da(THC, { mau: '#ff9a1f' }) + G.truc([51, 8], [51, 46], .5), { duoi: 'Hình thang cân: 1 trục ✓' }), VUI),
      CUOI('Ghi nhớ: Tam giác đều ba trục, chữ nhật hai, hình vuông bốn, lục giác đều sáu, thang cân một!', ['Tam giác đều 3 · Chữ nhật 2 · Thoi 2', 'Hình vuông 4 · Lục giác đều 6', 'Thang cân 1'])),
    VM(6, 'Tính đối xứng của hình phẳng', /* 2. Tâm đối xứng */
      S('khung', 'Thầy xoay hình bình hành nửa vòng quanh điểm O ở giữa... nhìn vẫn y nguyên! Điểm O gọi là tâm đối xứng.', SV(`<polygon points="${G.pts(BH)}" fill="none" stroke="#9aa6bd" stroke-width=".6" stroke-dasharray="1.5 1"/>` + G.nhom('xoay', [51, 27], G.da(BH, { mau: '#1f9d55', fill: '#1f9d5533' })) + G.cham([51, 27], { c: '#e8453c', d: .2 }) + G.ch(54, 25, 'O', { a: 'start', s: 3.6 }), { duoi: 'Quay nửa vòng quanh O → trùng chính nó', tre: 2.4 })),
      S('vet', 'Quay nửa vòng, tức một trăm tám mươi độ, mà hình trùng với chính nó thì điểm đó là tâm đối xứng. Hình bình hành, chữ nhật, thoi, vuông, lục giác đều đều có tâm: là giao điểm hai đường chéo.', SV(G.da([[4, 18], [24, 18], [24, 36], [4, 36]]) + G.cham([14, 27], { d: .4, c: '#e8453c' }) + G.da([[38, 14], [46, 27], [38, 40], [30, 27]], { mau: '#e8453c', d: .3 }) + G.cham([38, 27], { d: .7, c: '#e8453c' }) + G.da([[54, 36], [60, 18], [76, 18], [70, 36]], { mau: '#1f9d55', d: .6 }) + G.cham([65, 27], { d: 1, c: '#e8453c' }) + G.da(G.deu(6, 88, 27, 10, 0), { mau: '#ff9a1f', d: .9 }) + G.cham([88, 27], { d: 1.3, c: '#e8453c' }), { duoi: 'Tâm đối xứng = giao điểm hai đường chéo' })),
      S('vet', 'Tam giác đều và hình thang cân thì không có tâm đối xứng.', CU('💡 Kiến thức', ['Không có tâm đối xứng:', 'tam giác đều, hình thang cân'])),
      S('khung', 'Ví dụ: tam giác đều có tâm đối xứng không? Thầy xoay nửa vòng thử nhé...', SV(`<polygon points="${G.pts(TG)}" fill="none" stroke="#9aa6bd" stroke-width=".6" stroke-dasharray="1.5 1"/>` + G.nhom('xoay', [50, 30], G.da(TG, { mau: '#e8453c', fill: '#e8453c33' })) + G.cham([50, 30], { c: '#2f6fd6' }), { duoi: 'Quay xong đỉnh chĩa xuống → không trùng ✗', tre: 2.4 })),
      S('vet', 'Thấy chưa, quay xong thì đỉnh chĩa xuống dưới, không trùng hình cũ. Tam giác đều không có tâm đối xứng!', CU('✏️ Ví dụ', ['Tam giác đều: KHÔNG có tâm đối xứng'], { dau: 'dung' }), NGAC),
      S('khung', 'Tam giác đều có ba trục đối xứng, vậy chắc chắn có tâm đối xứng!', CU('⚠️ Bẫy hay nhầm', ['Có trục ⇒ có tâm ?'], { dau: 'sai' }), SAI),
      S('vet', 'Có trục đối xứng chưa chắc có tâm đối xứng! Phải kiểm tra riêng: gấp đôi để tìm trục, quay nửa vòng để tìm tâm.', CU('⚠️ Bẫy hay nhầm', ['Gấp đôi → tìm trục', 'Quay nửa vòng → tìm tâm']), NGAC),
      S('vet', 'Thử thách: hình thoi có tâm đối xứng không?', CU('⏳ Thử thách', ['Hình thoi có tâm đối xứng không?'], { nen: 'troi' }), THU),
      S('khung', 'Có! Tâm là giao điểm hai đường chéo.', SV(G.nhom('xoay', [50, 28], G.da(THOI, { mau: '#e8453c', fill: '#e8453c22' })) + G.dt(THOI[0], THOI[2], { mau: '#2f6fd6', d: .2 }) + G.dt(THOI[1], THOI[3], { mau: '#2f6fd6', d: .2 }) + G.cham([50, 28], { c: '#1f9d55', r: 1.6 }), { duoi: 'Có, tâm là giao điểm hai đường chéo ✓', tre: 2.4 }), VUI),
      CUOI('Ghi nhớ: Quay nửa vòng mà trùng thì có tâm; gấp đôi mà khít thì có trục!', ['Quay 180° trùng chính nó → có tâm', 'Gấp đôi khít → có trục', 'Có trục chưa chắc có tâm'])),
    VM(6, 'Tính đối xứng của hình phẳng', /* 3. Thực tế */
      S('vet', 'Nhìn quanh mình: chữ cái, biển báo, bông hoa, con bướm, nhiều thứ có trục hoặc tâm đối xứng lắm!', CU('🌸 Đối xứng quanh ta', ['🦋   🌸   ⚽   ❄️'], { nen: 'troi' })),
      S('vet', 'Cách kiểm tra: gấp đôi xem hai nửa có trùng không để tìm trục; quay nửa vòng xem có trùng không để tìm tâm.', CU('💡 Cách kiểm tra', ['Gấp đôi trùng khít → có trục', 'Quay nửa vòng trùng → có tâm'])),
      S('khung', 'Chữ H: gấp theo đường dọc thì trùng khít, gấp theo đường ngang cũng trùng khít. Hai trục!', SV(chuH(50, 28) + G.truc([50, 8], [50, 48], .5) + G.truc([30, 28], [70, 28], .9), { duoi: 'Chữ H: 2 trục đối xứng' })),
      S('vet', 'Quay chữ H nửa vòng, vẫn là chữ H. Vậy chữ H có tâm đối xứng!', SV(G.nhom('xoay', [50, 28], chuH(50, 28)) + G.cham([50, 28], { c: '#e8453c', r: 1.4 }), { duoi: 'Chữ H có tâm đối xứng ✓', tre: 2.4 })),
      S('khung', 'Chữ N có trục đối xứng dọc!', SV(chuN(50, 28) + G.truc([50, 8], [50, 48], .4), { dau: 'sai' }), SAI),
      S('vet', 'Gấp dọc thì nét chéo của chữ N bị ngược chiều, không trùng khít, nên chữ N không có trục. Nhưng quay nửa vòng thì vẫn là chữ N, nên chữ N có tâm đối xứng!', SV(G.nhom('xoay', [50, 28], chuN(50, 28)) + G.cham([50, 28], { c: '#2f6fd6', r: 1.4 }), { duoi: 'Chữ N: không có trục, CÓ tâm', tre: 2.4 }), NGAC),
      S('vet', 'Thử thách: chữ O có trục đối xứng không, có tâm đối xứng không?', CU('⏳ Thử thách', ['Chữ O: có trục? có tâm?'], { nen: 'troi' }), THU),
      S('khung', 'Chữ O có hai trục, dọc và ngang, và có tâm đối xứng ở chính giữa!', SV('<ellipse class="ve" pathLength="100" cx="50" cy="28" rx="13" ry="19" fill="none" stroke="#ff9a1f" stroke-width="4"/>' + G.truc([50, 4], [50, 52], .6) + G.truc([30, 28], [70, 28], .9) + G.cham([50, 28], { c: '#e8453c', d: 1.2, r: 1.4 }), { duoi: 'Chữ O: 2 trục và có tâm ✓' }), VUI),
      CUOI('Ghi nhớ: Gấp đôi tìm trục, quay nửa vòng tìm tâm; mỗi hình kiểm tra cả hai!', ['Gấp đôi → trục', 'Quay nửa vòng → tâm', 'Kiểm tra riêng từng điều']))
  ];

  const NGU = G.deu(5, 50, 28, 20);
  const doanDiem = (A, B, nhan) => G.dt(A, B, { mau: '#2f6fd6', w: 1 }) + G.cham(A, { c: '#e8453c' }) + G.cham(B, { c: '#e8453c' }) + nhan;
  V['toan6-hinh-co-ban'] = [
    VM(6, 'Những hình hình học cơ bản', /* 1. Điểm, đường thẳng, ba điểm thẳng hàng */
      S('khung', 'Thầy cắm năm lá cờ trên sân, không có ba cờ nào thẳng hàng. Muốn căng dây nối mỗi hai cờ với nhau, cần mấy sợi dây?', SV(NGU.map((p, i) => G.ch(p[0], p[1], '🚩', { s: 5, d: i * .25 })).join(''), { nen: 'san' })),
      S('vet', 'Qua hai điểm phân biệt có một và chỉ một đường thẳng. Ba điểm cùng nằm trên một đường thẳng gọi là ba điểm thẳng hàng.', SV(G.dt([6, 18], [94, 18], { mau: '#2f6fd6' }) + G.cham([30, 18]) + G.cham([62, 18]) + G.ch(30, 14, 'A', { s: 3.5 }) + G.ch(62, 14, 'B', { s: 3.5 }) + G.dt([6, 44], [94, 44], { mau: '#1f9d55', d: .8 }) + [20, 48, 76].map((x, i) => G.cham([x, 44], { d: 1.2 + i * .2 }) + G.ch(x, 40, 'MNP'[i], { s: 3.5, d: 1.2 + i * .2 })).join(''), { duoi: 'M, N, P thẳng hàng', tre: 2 })),
      S('vet', 'Với n điểm, không có ba điểm nào thẳng hàng, số đường thẳng bằng n nhân, n trừ một, chia hai.', CU('💡 Công thức', ['Số đường thẳng = ' + F('n · (n − 1)', 2)])),
      S('khung', 'Mỗi cờ nối với bốn cờ còn lại: năm nhân bốn bằng hai mươi. Nhưng mỗi dây bị đếm hai lần, nên chia hai: mười sợi dây!', SV(NGU.flatMap((p, i) => NGU.slice(i + 1).map(q => [p, q])).map((d, j) => G.dt(d[0], d[1], { mau: '#2f6fd6', w: .6, d: j * .25 }) + G.ch((d[0][0] + d[1][0]) / 2, (d[0][1] + d[1][1]) / 2, j + 1, { s: 2.6, c: '#e8453c', d: .3 + j * .25 })).join('') + NGU.map(p => G.cham(p, { c: '#e8453c' })).join(''), { duoi: F('5 · 4', 2) + ' = 10 sợi dây ✓', tre: 3 }), VUI),
      S('khung', 'Có lần thầy tính: năm nhân bốn bằng hai mươi đường thẳng!', CU('⚠️ Bẫy hay nhầm', ['5 · 4 = 20 đường thẳng ?'], { dau: 'sai' }), SAI),
      S('vet', 'Đường thẳng AB và đường thẳng BA là một! Mỗi đường bị đếm hai lần, phải chia hai: mười đường thẳng.', CU('⚠️ Bẫy hay nhầm', ['AB và BA là cùng một đường thẳng', '20 : 2 = 10 ✓']), NGAC),
      S('vet', 'Thử thách: bốn điểm, không có ba điểm nào thẳng hàng, vẽ được mấy đường thẳng?', CU('⏳ Thử thách', ['4 điểm → mấy đường thẳng?'], { nen: 'troi' }), THU),
      S('khung', 'Bốn nhân ba bằng mười hai, chia hai bằng sáu đường thẳng!', SV((() => { const B = [[30, 10], [70, 10], [70, 46], [30, 46]]; return B.flatMap((p, i) => B.slice(i + 1).map(q => [p, q])).map((d, j) => G.dt(d[0], d[1], { mau: '#2f6fd6', w: .6, d: j * .3 })).join('') + B.map(p => G.cham(p, { c: '#e8453c' })).join(''); })(), { duoi: F('4 · 3', 2) + ' = 6 ✓', tre: 2 }), VUI),
      CUOI('Ghi nhớ: Hai điểm một đường thẳng; nhiều điểm thì nhân rồi chia hai!', ['Qua 2 điểm có đúng 1 đường thẳng', 'n điểm: ' + F('n(n − 1)', 2) + ' đường thẳng'])),
    VM(6, 'Những hình hình học cơ bản', /* 2. Điểm nằm giữa, tia, tia đối */
      S('vet', 'Thầy Khủng Long đứng ở M, giữa nhà Cô Vẹt ở A và sân bóng ở B. Đường từ A đến B đi qua M.', SV(doanDiem([12, 30], [88, 30], G.ch(12, 24, 'A 🏠', { s: 3.6, d: .4 }) + G.ch(88, 24, 'B ⚽', { s: 3.6, d: .6 })) + G.cham([42, 30], { c: '#1f9d55', r: 1.6, d: .9 }) + G.ch(42, 24, 'M 🦖', { s: 3.6, d: 1 }), { nen: 'troi' })),
      S('vet', 'Điểm M nằm giữa A và B thì A M cộng M B bằng A B.', CU('💡 Kiến thức', ['M nằm giữa A và B ⇒ AM + MB = AB'])),
      S('khung', 'Ví dụ: A M bằng ba xăng-ti-mét, M B bằng năm xăng-ti-mét. A B bằng ba cộng năm, bằng tám xăng-ti-mét!', SV(G.dt([12, 30], [42, 30], { mau: '#2f6fd6', w: 1.4 }) + G.dt([42, 30], [88, 30], { mau: '#ff9a1f', w: 1.4, d: .8 }) + ['A', 'M', 'B'].map((t, i) => G.cham([[12, 42, 88][i], 30], { c: '#e8453c' }) + G.ch([12, 42, 88][i], 25, t, { s: 3.6 })).join('') + G.ch(27, 38, '3 cm', { s: 3.4, c: '#2f6fd6', d: .6 }) + G.ch(65, 38, '5 cm', { s: 3.4, c: '#ff9a1f', d: 1.2 }), { duoi: 'AB = 3 + 5 = 8 cm ✓' }), VUI),
      S('vet', 'Tia O x gồm điểm O và một phía của đường thẳng, kéo dài mãi không có điểm cuối.', SV(G.dt([20, 30], [92, 30], { mau: '#2f6fd6', w: 1 }) + '<path class="mo" d="M92 30l-3-2v4z" fill="#2f6fd6" style="animation-delay:.8s"/>' + G.cham([20, 30], { c: '#e8453c' }) + G.ch(18, 26, 'O', { s: 3.6 }) + G.ch(92, 26, 'x', { s: 3.6, d: .8 }), { duoi: 'Tia Ox: gốc O, kéo dài mãi về một phía' })),
      S('khung', 'Hai tia chung gốc O và tạo thành một đường thẳng gọi là hai tia đối nhau, như hai cầu thủ chạy ngược hướng từ giữa sân!', SV(G.dt([50, 30], [92, 30], { mau: '#2f6fd6', w: 1 }) + G.dt([50, 30], [8, 30], { mau: '#e8453c', w: 1, d: .4 }) + G.cham([50, 30], { c: '#1f2a44', r: 1.4 }) + G.ch(50, 25, 'O', { s: 3.6 }) + G.ch(92, 25, 'x', { s: 3.6 }) + G.ch(8, 25, 'y', { s: 3.6, d: .4 }), { duoi: 'Ox và Oy là hai tia đối nhau', nen: 'san' })),
      S('khung', 'Hai tia chung gốc là hai tia đối nhau!', SV(G.dt([30, 44], [88, 44], { mau: '#2f6fd6', w: 1 }) + G.dt([30, 44], [70, 8], { mau: '#e8453c', w: 1, d: .4 }) + G.cham([30, 44], { r: 1.4, c: '#1f2a44' }) + G.ch(27, 50, 'O', { s: 3.6 }), { dau: 'sai' }), SAI),
      S('vet', 'Chưa đủ! Hai tia đối nhau còn phải tạo thành một đường thẳng. Hai tia chung gốc mà xiên nhau như thế này thì không phải tia đối.', CU('⚠️ Bẫy hay nhầm', ['Tia đối: chung gốc VÀ tạo thành một đường thẳng']), NGAC),
      S('vet', 'Thử thách: M nằm giữa A và B, A B bằng mười xăng-ti-mét, A M bằng bốn xăng-ti-mét. Tính M B.', CU('⏳ Thử thách', ['AB = 10 cm, AM = 4 cm, MB = ?'], { nen: 'troi' }), THU),
      S('khung', 'M B bằng mười trừ bốn, bằng sáu xăng-ti-mét!', CU('⏳ Thử thách', ['MB = 10 − 4 = 6 cm'], { dau: 'dung' }), VUI),
      CUOI('Ghi nhớ: Điểm nằm giữa thì hai đoạn nhỏ cộng lại bằng đoạn lớn; tia đối chung gốc và thẳng một đường!', ['AM + MB = AB', 'Tia đối: chung gốc, thành một đường thẳng'])),
    VM(6, 'Những hình hình học cơ bản', /* 3. Độ dài đoạn thẳng, trung điểm */
      S('khung', 'Trên tia O x, thầy đặt quả bóng ở A cách O ba mét, và khung thành ở B cách O bảy mét. Bóng cách khung thành bao xa?', { k: 'trucSo', nen: 'san', tu: 0, den: 8, diem: [{ x: 0, ten: 'O' }, { x: 3, ten: 'A ⚽' }, { x: 7, ten: 'B 🥅', mau: '#1f9d55' }] }),
      S('vet', 'A và B cùng nằm trên tia O x, O A nhỏ hơn O B, nên A nằm giữa O và B. Vậy A B bằng O B trừ O A.', CU('💡 Kiến thức', ['OA < OB ⇒ AB = OB − OA'])),
      S('khung', 'Bảy trừ ba bằng bốn mét!', { k: 'trucSo', nen: 'san', tu: 0, den: 8, diem: [{ x: 3, ten: 'A' }, { x: 7, ten: 'B', mau: '#1f9d55' }], nhay: { tu: 3, den: 7, nhan: '4 m' }, duoi: 'AB = 7 − 3 = 4 m ✓' }, VUI),
      S('vet', 'Trung điểm M của đoạn A B là điểm nằm giữa và cách đều A, B: M A bằng M B bằng A B chia hai.', SV(doanDiem([14, 30], [86, 30], G.ch(14, 25, 'A', { s: 3.6 }) + G.ch(86, 25, 'B', { s: 3.6 })) + G.cham([50, 30], { c: '#1f9d55', r: 1.6, d: .6 }) + G.ch(50, 25, 'M', { s: 3.6, d: .6 }) + G.gach([14, 30], [50, 30], 1, 1) + G.gach([50, 30], [86, 30], 1, 1.2), { duoi: 'MA = MB = ' + F('AB', 2) })),
      S('vet', 'Ví dụ: A B dài bốn mét thì trung điểm M cách mỗi đầu hai mét.', CU('✏️ Ví dụ', ['AB = 4 m ⇒ MA = MB = 4 : 2 = 2 m'], { dau: 'dung' })),
      S('khung', 'Điểm M này cách đều A và B, chắc chắn là trung điểm!', SV(doanDiem([14, 44], [86, 44], G.ch(14, 50, 'A', { s: 3.6 }) + G.ch(86, 50, 'B', { s: 3.6 })) + G.cham([50, 12], { c: '#1f9d55', r: 1.6, d: .5 }) + G.ch(50, 8, 'M', { s: 3.6, d: .5 }) + G.dt([50, 12], [14, 44], { net: 1, mau: '#9aa6bd', d: .7 }) + G.dt([50, 12], [86, 44], { net: 1, mau: '#9aa6bd', d: .7 }), { dau: 'sai' }), SAI),
      S('vet', 'Chưa đủ! Trung điểm còn phải nằm trên đoạn A B nữa. Điểm ở phía trên, dù cách đều A và B, cũng không phải trung điểm.', CU('⚠️ Bẫy hay nhầm', ['Trung điểm: nằm GIỮA A, B và cách đều A, B']), NGAC),
      S('vet', 'Thử thách: đoạn thẳng dài mười hai xăng-ti-mét, trung điểm cách mỗi đầu bao nhiêu?', CU('⏳ Thử thách', ['AB = 12 cm, MA = ?'], { nen: 'troi' }), THU),
      S('khung', 'Mười hai chia hai bằng sáu xăng-ti-mét!', CU('⏳ Thử thách', ['MA = MB = 12 : 2 = 6 cm'], { dau: 'dung' }), VUI),
      CUOI('Ghi nhớ: Cùng trên một tia thì lớn trừ nhỏ; trung điểm nằm giữa và chia đôi đoạn thẳng!', ['AB = OB − OA (OA < OB)', 'Trung điểm: MA = MB = AB : 2'])),
    VM(6, 'Những hình hình học cơ bản', /* 4. Góc */
      S('vet', 'Cô Vẹt mở chiếc quạt giấy: khép lại thì góc nhỏ, mở dần ra thì góc to dần!', SV(G.dt([20, 46], [90, 46], { mau: '#2f6fd6', w: 1.2 }) + G.nhom('quay', [20, 46], `<line x1="20" y1="46" x2="90" y2="46" stroke="#e8453c" stroke-width="1.2"/>`, .3, '--g:-135deg') + G.cham([20, 46], { c: '#1f2a44', r: 1.4 }), { nen: 'bep', duoi: 'Mở quạt: góc to dần', tre: 2, vb: '0 0 100 60' })),
      S('vet', 'Góc nhọn nhỏ hơn chín mươi độ. Góc vuông bằng chín mươi độ. Góc tù lớn hơn chín mươi độ và nhỏ hơn một trăm tám mươi độ. Góc bẹt bằng một trăm tám mươi độ.', SV([[45, 'nhọn'], [90, 'vuông'], [135, 'tù'], [180, 'bẹt']].map(([g, t], i) => { const x = 6 + i * 24, r = g * Math.PI / 180; return G.dt([x, 40], [x + 16, 40], { mau: '#2f6fd6', d: i * .5 }) + G.dt([x, 40], [x + 16 * Math.cos(r), 40 - 16 * Math.sin(r)], { mau: '#e8453c', d: i * .5 + .2 }) + G.ch(x + 6, 50, g + '° ' + t, { s: 3, d: i * .5 + .4 }); }).join(''), { duoi: 'nhọn < 90° = vuông < tù < 180° = bẹt', tre: 2.4 })),
      S('khung', 'Ví dụ: góc một trăm ba mươi lăm độ là góc gì? Lớn hơn chín mươi, nhỏ hơn một trăm tám mươi: góc tù!', SV(G.dt([40, 44], [80, 44], { mau: '#2f6fd6', w: 1.2 }) + G.dt([40, 44], [40 - 28 * .707, 44 - 28 * .707], { mau: '#e8453c', w: 1.2, d: .4 }) + '<path class="ve" pathLength="100" d="M48 44 A8 8 0 0 0 34.3 38.3" fill="none" stroke="#ff9a1f" stroke-width="1" style="animation-delay:.8s"/>' + G.ch(48, 34, '135°', { s: 4, c: '#c2410c', d: 1 }), { duoi: '90° < 135° < 180° ⇒ góc tù ✓' }), VUI),
      S('vet', 'Có n tia chung gốc thì tạo được n nhân, n trừ một, chia hai góc.', CU('💡 Công thức', ['n tia chung gốc: ' + F('n · (n − 1)', 2) + ' góc'])),
      S('khung', 'Ba tia chung gốc: ba nhân hai chia hai bằng ba góc.', SV([0, 40, 100].map((g, i) => { const r = g * Math.PI / 180; return G.dt([30, 46], [30 + 40 * Math.cos(r), 46 - 40 * Math.sin(r)], { mau: '#2f6fd6', d: i * .3 }); }).join('') + G.ch(60, 36, '①', { s: 4.5, c: '#e8453c', d: 1.2 }) + G.ch(38, 22, '②', { s: 4.5, c: '#e8453c', d: 1.5 }) + G.ch(52, 18, '③', { s: 4.5, c: '#e8453c', d: 1.8 }), { duoi: F('3 · 2', 2) + ' = 3 góc ✓', tre: 2.2 })),
      S('khung', 'Góc một trăm tám mươi độ là góc tù!', CU('⚠️ Bẫy hay nhầm', ['180° là góc tù ?'], { dau: 'sai' }), SAI),
      S('vet', 'Góc tù phải nhỏ hơn một trăm tám mươi độ. Đúng một trăm tám mươi độ là góc bẹt, hai cạnh tạo thành một đường thẳng.', SV(G.dt([50, 34], [90, 34], { mau: '#2f6fd6', w: 1.2 }) + G.dt([50, 34], [10, 34], { mau: '#e8453c', w: 1.2, d: .4 }) + G.cham([50, 34], { r: 1.4, c: '#1f2a44' }), { duoi: '180° = góc bẹt ✓' }), NGAC),
      S('vet', 'Thử thách: góc bốn mươi lăm độ là góc gì?', CU('⏳ Thử thách', ['45° là góc gì?'], { nen: 'troi' }), THU),
      S('khung', 'Nhỏ hơn chín mươi độ: góc nhọn!', SV(G.dt([30, 44], [80, 44], { mau: '#2f6fd6', w: 1.2 }) + G.dt([30, 44], [30 + 40 * .707, 44 - 40 * .707], { mau: '#e8453c', w: 1.2, d: .4 }), { duoi: '45° < 90° ⇒ góc nhọn ✓' }), VUI),
      CUOI('Ghi nhớ: Nhọn dưới chín mươi, vuông đúng chín mươi, tù ở giữa, bẹt một trăm tám mươi!', ['Nhọn < 90° = vuông < tù < 180° = bẹt', 'n tia chung gốc: ' + F('n(n − 1)', 2) + ' góc']))
  ];

  const CAY = (x0, y0) => { // sơ đồ cây tung đồng xu 2 lần
    const L1 = [[x0 - 22, y0 + 16], [x0 + 22, y0 + 16]], L2 = [[x0 - 33, y0 + 34], [x0 - 11, y0 + 34], [x0 + 11, y0 + 34], [x0 + 33, y0 + 34]], t = ['S', 'N'];
    return G.cham([x0, y0], { c: '#1f2a44', r: 1.4 }) + L1.map((p, i) => G.dt([x0, y0], p, { mau: '#2f6fd6', d: .3 + i * .2 }) + G.ch(p[0], p[1] + 1.5, t[i], { s: 4.4, c: '#2f6fd6', d: .6 + i * .2 })).join('') + L2.map((p, i) => G.dt(L1[i >> 1], [p[0], p[1] - 5], { mau: '#ff9a1f', d: 1 + i * .2 }) + G.ch(p[0], p[1], t[i >> 1] + t[i & 1], { s: 4.4, c: '#c2410c', d: 1.3 + i * .25 })).join('');
  };
  V['toan6-thong-ke'] = [
    VM(6, 'Dữ liệu và xác suất thực nghiệm', /* 1. Thu thập, phân loại, kiểm tra tính hợp lí */
      S('vet', 'Cô Vẹt đo chiều cao bốn bạn lớp sáu: một trăm bốn mươi lăm, hai trăm năm mươi, một trăm bốn mươi, một trăm năm mươi hai xăng-ti-mét.', { k: 'cot', nen: 'giay', ds: [{ ten: 'Bạn 1', gt: 145 }, { ten: 'Bạn 2', gt: 250 }, { ten: 'Bạn 3', gt: 140 }, { ten: 'Bạn 4', gt: 152 }], duoi: 'Chiều cao (cm)' }),
      S('khung', 'Ơ kìa! Hai trăm năm mươi xăng-ti-mét, cao hơn cả cửa nhà! Vô lí quá!', CU('🔍 Kiểm tra', ['250 cm: học sinh lớp 6 không thể cao như vậy'], { dau: 'sai' }), NGAC),
      S('vet', 'Dữ liệu có hai loại: dữ liệu là số, như chiều cao, điểm số; và dữ liệu không phải là số, như màu sắc, tên môn thể thao.', CU('💡 Kiến thức', ['Dữ liệu là số: chiều cao, điểm số…', 'Không phải số: màu sắc, môn thể thao…'])),
      S('vet', 'Khi thu thập phải kiểm tra tính hợp lí, loại bỏ giá trị vô lí, như chiều cao hai trăm năm mươi xăng-ti-mét hay điểm số âm.', CU('💡 Kiến thức', ['Loại bỏ giá trị không hợp lí'])),
      S('khung', 'Màu áo yêu thích là dữ liệu số, vì đếm được mà!', CU('⚠️ Bẫy hay nhầm', ['Màu áo: dữ liệu là số ?'], { dau: 'sai' }), SAI),
      S('vet', 'Màu áo là dữ liệu không phải số. Số bạn chọn mỗi màu mới là số.', CU('⚠️ Bẫy hay nhầm', ['Màu áo: KHÔNG phải số', 'Số bạn chọn mỗi màu: là số']), NGAC),
      S('vet', 'Thử thách: điểm kiểm tra thang mười của bốn bạn là tám, chín, mười hai, bảy. Giá trị nào không hợp lí?', CU('⏳ Thử thách', ['Thang điểm 10: 8; 9; 12; 7', 'Giá trị nào không hợp lí?'], { nen: 'troi' }), THU),
      S('khung', 'Mười hai! Thang điểm mười thì không thể có điểm mười hai.', CU('⏳ Thử thách', ['12 không hợp lí'], { dau: 'dung' }), VUI),
      CUOI('Ghi nhớ: Phân loại số hay không phải số; thấy giá trị vô lí thì loại ra!', ['Dữ liệu: là số / không phải số', 'Kiểm tra tính hợp lí'])),
    VM(6, 'Dữ liệu và xác suất thực nghiệm', /* 2. Bảng thống kê, biểu đồ tranh */
      S('vet', 'Vườn của Cô Vẹt: mỗi hình quả táo ứng với năm quả thật. Hàng thứ nhất có bảy hình quả táo.', CU('📊 Biểu đồ tranh', ['🍎🍎🍎🍎🍎🍎🍎', 'Mỗi 🍎 = 5 quả'], { nen: 'bep' })),
      S('vet', 'Đọc biểu đồ tranh: số lượng bằng số biểu tượng nhân với giá trị mỗi biểu tượng.', CU('💡 Kiến thức', ['Số lượng = số biểu tượng · giá trị 1 biểu tượng'])),
      S('khung', 'Bảy nhân năm bằng ba mươi lăm quả!', CU('✏️ Ví dụ', ['7 · 5 = 35 quả'], { dau: 'dung', nen: 'bep' }), VUI),
      S('vet', 'Nửa biểu tượng thì bằng nửa giá trị: nửa quả táo ứng với hai phẩy năm quả.', CU('💡 Kiến thức', ['½ 🍎 = 2,5 quả'])),
      S('khung', 'Hàng này có bảy hình quả táo, vậy là bảy quả!', CU('⚠️ Bẫy hay nhầm', ['🍎 × 7 = 7 quả ?'], { dau: 'sai' }), SAI),
      S('vet', 'Quên nhân với giá trị mỗi biểu tượng rồi! Mỗi hình là năm quả thật.', CU('⚠️ Bẫy hay nhầm', ['Nhớ nhân với giá trị mỗi biểu tượng!']), NGAC),
      S('vet', 'Thử thách: mỗi hình quả bóng ứng với hai quả thật. Có sáu hình quả bóng. Bao nhiêu quả?', CU('⏳ Thử thách', ['⚽⚽⚽⚽⚽⚽', 'Mỗi ⚽ = 2 quả'], { nen: 'troi' }), THU),
      S('khung', 'Sáu nhân hai bằng mười hai quả bóng!', CU('⏳ Thử thách', ['6 · 2 = 12 quả'], { dau: 'dung', nen: 'san' }), VUI),
      CUOI('Ghi nhớ: Đếm biểu tượng, nhân với giá trị mỗi biểu tượng!', ['Số lượng = số biểu tượng · giá trị'])),
    VM(6, 'Dữ liệu và xác suất thực nghiệm', /* 3. Biểu đồ cột */
      S('vet', 'Bốn lớp quyên góp sách: sáu A bốn mươi lăm quyển, sáu B sáu mươi, sáu C năm mươi, sáu D ba mươi lăm.', { k: 'cot', nen: 'giay', ds: [{ ten: '6A', gt: 45 }, { ten: '6B', gt: 60 }, { ten: '6C', gt: 50 }, { ten: '6D', gt: 35 }], duoi: '📚 Số sách quyên góp' }),
      S('vet', 'Đọc biểu đồ cột: nhìn chiều cao từng cột. Cột cao nhất là nhiều nhất, cột thấp nhất là ít nhất.', CU('💡 Kiến thức', ['Cột cao nhất: nhiều nhất', 'Cột thấp nhất: ít nhất'])),
      S('khung', 'Cao nhất là sáu B, sáu mươi quyển. Thấp nhất là sáu D, ba mươi lăm quyển. Hơn nhau sáu mươi trừ ba mươi lăm, bằng hai mươi lăm quyển!', { k: 'cot', nen: 'giay', ds: [{ ten: '6A', gt: 45 }, { ten: '6B ⬆', gt: 60 }, { ten: '6C', gt: 50 }, { ten: '6D ⬇', gt: 35 }], duoi: '60 − 35 = 25 quyển ✓' }, VUI),
      S('vet', 'Biểu đồ cột kép có hai cột đứng cạnh nhau trong mỗi mục, để so sánh hai nhóm, ví dụ học kì một và học kì hai.', { k: 'cot', nen: 'giay', ds: [{ ten: '6A·HK1', gt: 45 }, { ten: '6A·HK2', gt: 52 }, { ten: '6B·HK1', gt: 60 }, { ten: '6B·HK2', gt: 58 }], duoi: 'Cột kép: so sánh hai nhóm' }),
      S('khung', 'Tổng số sách bốn lớp: sáu mươi cộng ba mươi lăm bằng chín mươi lăm!', CU('⚠️ Bẫy hay nhầm', ['Tổng = 60 + 35 = 95 ?'], { dau: 'sai' }), SAI),
      S('vet', 'Tổng là cộng cả bốn cột: bốn mươi lăm cộng sáu mươi cộng năm mươi cộng ba mươi lăm, bằng một trăm chín mươi quyển.', CU('⚠️ Bẫy hay nhầm', ['45 + 60 + 50 + 35 = 190 quyển ✓']), NGAC),
      S('vet', 'Thử thách: sáu C quyên góp nhiều hơn sáu A bao nhiêu quyển?', CU('⏳ Thử thách', ['6C hơn 6A bao nhiêu quyển?'], { nen: 'troi' }), THU),
      S('khung', 'Năm mươi trừ bốn mươi lăm bằng năm quyển!', CU('⏳ Thử thách', ['50 − 45 = 5 quyển'], { dau: 'dung' }), VUI),
      CUOI('Ghi nhớ: So sánh thì trừ, tính tổng thì cộng hết các cột!', ['So sánh: phép trừ', 'Tổng: cộng tất cả các cột'])),
    VM(6, 'Dữ liệu và xác suất thực nghiệm', /* 4. Kết quả có thể và sự kiện */
      S('khung', 'Thầy tung đồng xu hai lần. Có thể ra những kết quả nào nhỉ?', CU('🪙 Tung đồng xu', ['Tung 2 lần → những kết quả nào?'], { nen: 'troi' })),
      S('vet', 'Mỗi lần có hai khả năng: sấp hoặc ngửa. Vẽ sơ đồ cây để liệt kê đủ: sấp sấp, sấp ngửa, ngửa sấp, ngửa ngửa.', SV(CAY(50, 4), { duoi: 'SS, SN, NS, NN: 4 kết quả', tre: 2.4 })),
      S('vet', 'Sự kiện chắc chắn thì luôn xảy ra; sự kiện không thể thì không bao giờ xảy ra; sự kiện có thể thì lúc có lúc không.', CU('💡 Kiến thức', ['Chắc chắn: luôn xảy ra', 'Không thể: không bao giờ xảy ra', 'Có thể: lúc có lúc không'])),
      S('khung', 'Gieo xúc xắc: ra số nhỏ hơn bảy là chắc chắn, ra số bảy là không thể, ra số sáu là có thể!', CU('🎲 Gieo xúc xắc', ['Số < 7: chắc chắn', 'Số 7: không thể', 'Số 6: có thể'])),
      S('khung', 'Tung đồng xu hai lần thì chỉ có ba kết quả: hai sấp, hai ngửa, một sấp một ngửa!', CU('⚠️ Bẫy hay nhầm', ['Chỉ có 3 kết quả ?'], { dau: 'sai' }), SAI),
      S('vet', 'Sấp rồi ngửa khác với ngửa rồi sấp, vì thứ tự hai lần tung khác nhau. Nên có bốn kết quả.', SV(CAY(50, 4), { duoi: 'SN ≠ NS ⇒ 4 kết quả ✓', tre: 2.4 }), NGAC),
      S('vet', 'Thử thách: rút một quả bóng từ hộp chỉ có bóng xanh. Rút được bóng đỏ là sự kiện gì?', CU('⏳ Thử thách', ['Hộp chỉ có 🔵. Rút được 🔴 là sự kiện gì?'], { nen: 'troi' }), THU),
      S('khung', 'Không thể xảy ra, vì hộp không có bóng đỏ nào!', CU('⏳ Thử thách', ['Sự kiện không thể'], { dau: 'dung' }), VUI),
      CUOI('Ghi nhớ: Liệt kê đủ mọi kết quả, đổi thứ tự là kết quả khác!', ['Liệt kê đủ (dùng sơ đồ cây)', 'Chắc chắn / không thể / có thể'])),
    VM(6, 'Dữ liệu và xác suất thực nghiệm', /* 5. Xác suất thực nghiệm */
      S('vet', 'Thầy Khủng Long gieo xúc xắc năm mươi lần, mặt sáu xuất hiện tám lần.', CU('🎲 Thí nghiệm', ['Gieo 50 lần', 'Mặt ⚅ xuất hiện 8 lần'], { nen: 'troi' })),
      S('vet', 'Xác suất thực nghiệm bằng số lần sự kiện xảy ra chia cho tổng số lần thực hiện.', CU('💡 Công thức', ['Xác suất thực nghiệm = ' + F('số lần sự kiện xảy ra', 'tổng số lần thực hiện')])),
      S('khung', 'Tám chia năm mươi bằng bốn phần hai mươi lăm, bằng không phẩy mười sáu.', CU('✏️ Ví dụ', [F(8, 50) + ' = ' + F(4, 25) + ' = 0,16'], { dau: 'dung' })),
      S('vet', 'Đổi ra phần trăm thì là mười sáu phần trăm.', { k: 'phanTram', nen: 'giay', pt: 16, ten: 'Mặt ⚅: 8 trên 50 lần', duoi: '0,16 = 16%' }),
      S('khung', 'Thầy lấy năm mươi chia tám!', CU('⚠️ Bẫy hay nhầm', [F(50, 8) + ' ?'], { dau: 'sai' }), SAI),
      S('vet', 'Ngược rồi! Số lần xảy ra ở trên tử, tổng số lần ở dưới mẫu. Xác suất không bao giờ lớn hơn một.', CU('⚠️ Bẫy hay nhầm', ['Tử: số lần xảy ra · Mẫu: tổng số lần', 'Xác suất ≤ 1']), NGAC),
      S('vet', 'Thử thách: tung đồng xu hai mươi lần, có mười hai lần ngửa. Xác suất thực nghiệm mặt ngửa là bao nhiêu?', CU('⏳ Thử thách', ['20 lần tung, 12 lần ngửa', 'Xác suất mặt ngửa = ?'], { nen: 'troi' }), THU),
      S('khung', 'Mười hai chia hai mươi bằng ba phần năm, bằng không phẩy sáu!', { k: 'phanTram', nen: 'giay', pt: 60, ten: '12 trên 20 lần ngửa', duoi: F(12, 20) + ' = ' + F(3, 5) + ' = 0,6 ✓' }, VUI),
      CUOI('Ghi nhớ: Số lần xảy ra chia tổng số lần, kết quả không vượt quá một!', ['XS thực nghiệm = số lần xảy ra : tổng số lần', 'Luôn từ 0 đến 1']))
  ];

  // Hình động riêng thêm cho các video Toán 6 cũ (đợt 3)
  THEM('toan6-so-tu-nhien', 2, 6, { k: 'the', ds: [{ to: 'I', nho: '= 1' }, { to: 'V', nho: '= 5' }, { to: 'X', nho: '= 10' }], duoi: 'IV = 4 · IX = 9' });
  THEM('toan6-so-tu-nhien', 3, 2, { k: 'the', tren: 'Cặp bạn thân', ds: [{ to: '25 · 4', nho: '= 100' }, { to: '125 · 8', nho: '= 1 000', mau: '#e8453c' }] });
  THEM('toan6-so-tu-nhien', 4, 2, SV([1, 2, 3].map((v, i) => G.ch(10 + i * 10, 40, v, { s: 5, d: i * .15 }) + G.ch(90 - i * 10, 40, String(50 - i), { s: 5, d: i * .15 })).join('') + G.ch(50, 40, '…', { s: 5 }) + [0, 1, 2].map(i => `<path class="ve" pathLength="100" d="M${10 + i * 10} 34 Q50 ${4 + i * 8} ${90 - i * 10} 34" fill="none" stroke="#e8453c" stroke-width=".8" style="animation-delay:${.6 + i * .5}s"/>` + G.ch(50, 10 + i * 8, '= 51', { s: 3.4, c: '#e8453c', d: .9 + i * .5 })).join(''), { duoi: 'Mỗi cặp đầu + cuối = 51', tre: 2.4 }));
  THEM('toan6-chia-het', 1, 3, { k: 'the', ds: [{ to: '36 : 6', nho: '= 6 ✓' }, { to: '42 : 6', nho: '= 7 ✓' }], duoi: '⇒ (36 + 42) ⋮ 6' });
  THEM('toan6-chia-het', 2, 1, { k: 'the', ds: [{ to: '⋮ 2', nho: 'tận cùng 0, 2, 4, 6, 8' }, { to: '⋮ 5', nho: 'tận cùng 0, 5', mau: '#e8453c' }] });
  THEM('toan6-chia-het', 2, 2, { k: 'the', ds: [{ to: '⋮ 3', nho: 'tổng chữ số ⋮ 3', mau: '#1f9d55' }, { to: '⋮ 9', nho: 'tổng chữ số ⋮ 9', mau: '#7b2fd6' }] });
  THEM('toan6-chia-het', 3, 7, SV(G.ch(50, 6, '120', { s: 5 }) + `<circle class="hien" cx="99" cy="52.5" r="3.4" fill="#ffd27a" style="animation-delay:2.1s"/>` + [[50, 6, 36, 18, '2', 64, 18, '60'], [64, 18, 50, 30, '2', 78, 30, '30'], [78, 30, 64, 42, '2', 92, 42, '15'], [92, 42, 80, 54, '3', 99, 54, '5']].map(([x, y, a, b, t1, c, d, t2], i) => G.dt([x, y + 1.5], [a, b - 3], { mau: '#2f6fd6', d: .3 + i * .5 }) + G.dt([x, y + 1.5], [c, d - 3], { mau: '#2f6fd6', d: .3 + i * .5 }) + `<circle class="hien" cx="${a}" cy="${b - 1.5}" r="3.4" fill="#ffd27a" style="animation-delay:${.5 + i * .5}s"/>` + G.ch(a, b, t1, { s: 4.4, c: '#c2410c', d: .5 + i * .5 }) + G.ch(c, d, t2, { s: 4.4, d: .6 + i * .5 })).join(''), { vb: '0 0 110 58', duoi: '120 = 2<sup>3</sup> · 3 · 5 ✓', tre: 2.4 }));
  THEM('toan6-chia-het', 4, 4, { k: 'venn', trai: { ten: '48', pt: ['2'] }, giua: ['2', '2', '2', '3'], phai: { ten: '72', pt: ['3'] }, duoi: 'ƯCLN = phần chung = 2 · 2 · 2 · 3 = 24 ✓' });
  THEM('toan6-chia-het', 5, 4, { k: 'venn', trai: { ten: '12', pt: ['2'] }, giua: ['2', '3'], phai: { ten: '18', pt: ['3'] }, duoi: 'BCNN = lấy hết = 2 · 2 · 3 · 3 = 36 ✓' });
  THEM('toan6-so-nguyen', 3, 0, { k: 'the', tren: 'Thần chú về dấu', ds: [{ to: '(+)·(+)', nho: '= +  bạn của bạn', mau: '#1f9d55' }, { to: '(−)·(−)', nho: '= +  thù của thù', mau: '#1f9d55' }, { to: '(+)·(−)', nho: '= −  bạn của thù', mau: '#e8453c' }] });
  THEM('toan6-so-nguyen', 4, 3, { k: 'trucSo', tu: -7, den: 7, diem: [-6, -3, -2, -1, 1, 2, 3, 6].map(x => ({ x, ten: x < 0 ? '−' + (-x) : String(x), mau: x < 0 ? '#e8453c' : '#2f6fd6' })), duoi: 'Ư(6) = {±1; ±2; ±3; ±6} – 8 ước ✓' });
  THEM('toan6-phan-so', 1, 7, { k: 'banh', ds: [{ tu: 12, mau: 18, ten: F(12, 18) }, { tu: 2, mau: 3, ten: F(2, 3) }], duoi: F(12, 18) + ' = ' + F(2, 3) + ' (chia cả tử và mẫu cho 6)' });
  THEM('toan6-phan-so', 3, 6, { k: 'banh', ds: [{ tu: 3, mau: 6, ten: F(1, 2) + ' = ' + F(3, 6) }, { tu: 2, mau: 6, ten: F(1, 3) + ' = ' + F(2, 6) }, { tu: 5, mau: 6, ten: F(5, 6) }], duoi: F(3, 6) + ' + ' + F(2, 6) + ' = ' + F(5, 6) + ' ✓' });
  THEM('toan6-so-thap-phan', 0, 7, { k: 'cot', ds: [{ ten: '0,5 = 0,50', gt: 50, nhan: '0,50' }, { ten: '0,45', gt: 45, nhan: '0,45' }], duoi: '0,50 > 0,45 ✓' });
  THEM('toan6-so-thap-phan', 1, 7, SV(G.luoi(30, 2, 10, 10, 4.8) + `<rect class="hien" x="30" y="2" width="${4.8 * 3}" height="${4.8 * 2}" fill="#e8453c88" style="animation-delay:3.4s"/>` + G.ch(28, 8, '0,2', { a: 'end', s: 3.4, c: '#e8453c', d: 3.6 }) + G.ch(37, 56, '0,3', { s: 3.4, c: '#e8453c', d: 3.6 }), { duoi: '6 ô trong 100 ô: 0,3 · 0,2 = 0,06 ✓', tre: 3.8 }));
  THEM('toan6-so-thap-phan', 2, 2, { k: 'trucSo', tu: 340, den: 350, heSo: 10, diem: [{ x: 346.7, ten: '3 467' }], nhay: { tu: 346.7, den: 350, nhan: 'gần 3 500 hơn' }, duoi: '3 467 ≈ 3 500 ✓' });
  for (const tid in TEN_CHUONG) if (V[tid]) V[tid] = Object.assign(V[tid].map((v, i) => (TAY[tid] && TAY[tid][i]) || chuyen(tid, i, v)), { nen: V[tid].nen });
})();
