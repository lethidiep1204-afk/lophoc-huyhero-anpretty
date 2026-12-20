/* ==================== 🎬 VIDEO HOẠT HÌNH CÁC DẠNG BÀI — Cô Vẹt & Thầy Khủng Long ====================
   window.VIDEO['mã chủ đề'][số thứ tự dạng] = { phut, canh: [ { ai: 'vet' | 'khung', noi: 'lời đọc (cũng là phụ đề)', bang: 'dòng viết lên bảng',
     xoa: true (xoá bảng trước khi viết), cam: 'vui' | 'nham' | 'ngac', kieu: 'sai' | 'dung' | 'meo' (màu dòng trên bảng) } ] }
   Lời đọc viết bằng chữ (không dùng kí hiệu) để máy đọc đúng. Kịch bản do trợ lí AI (Claude) viết — 20/12/2026, chưa được giáo viên duyệt. */
(function () {
  const F = (a, b) => '<span class="frac"><span>' + a + '</span><span>' + b + '</span></span>';
  const K = (ai, noi, bang, them) => Object.assign({ ai, noi }, bang ? { bang } : {}, them || {});
  const V = window.VIDEO = window.VIDEO || {};

  V['toan7-ti-le-thuc'] = [
    /* Dạng 1. Lập tỉ lệ thức từ đẳng thức */
    { phut: 2, canh: [
      K('khung', 'Chào các bạn! Tôi là Thầy Khủng Long. Hôm nay tôi nhặt được một đẳng thức to đùng: hai nhân mười lăm bằng năm nhân sáu.', '2 · 15 = 5 · 6', { xoa: true }),
      K('vet', 'Còn tôi là Cô Vẹt! Nhắc lại, nhắc lại: hai nhân mười lăm là ba mươi, năm nhân sáu cũng là ba mươi. Bằng nhau thật!', '30 = 30 ✓', { cam: 'vui', kieu: 'dung' }),
      K('khung', 'Nhưng làm sao biến nó thành tỉ lệ thức nhỉ? Tôi chỉ giỏi ăn số thôi...', null, { cam: 'nham' }),
      K('vet', 'Bí kíp đây: hai số của cùng một tích phải nằm chéo nhau. Một số ở tử bên này, số kia ở mẫu bên kia.', 'a · d = b · c  ⇒  ' + F('a', 'b') + ' = ' + F('c', 'd'), { kieu: 'meo' }),
      K('vet', 'Hai lên tử bên trái, năm xuống mẫu. Sáu lên tử bên phải, mười lăm xuống mẫu. Ta được: hai phần năm bằng sáu phần mười lăm.', F(2, 5) + ' = ' + F(6, 15)),
      K('khung', 'Kiểm tra bằng nhân chéo: hai nhân mười lăm, năm nhân sáu. Khớp rồi! GRÀOOO!', 'Kiểm tra: 2 · 15 = 5 · 6 ✓', { cam: 'vui', kieu: 'dung' }),
      K('vet', 'Đổi chỗ năm và sáu, ta có tỉ lệ thức thứ hai: hai phần sáu bằng năm phần mười lăm.', F(2, 6) + ' = ' + F(5, 15)),
      K('khung', 'Đổi chỗ hai và mười lăm: mười lăm phần năm bằng sáu phần hai.', F(15, 5) + ' = ' + F(6, 2)),
      K('vet', 'Đổi cả hai cặp: mười lăm phần sáu bằng năm phần hai. Tổng cộng bốn tỉ lệ thức!', F(15, 6) + ' = ' + F(5, 2)),
      K('khung', 'Ơ, thế hai phần mười lăm bằng sáu phần năm có được không?', F(2, 15) + ' = ' + F(6, 5) + ' ?', { cam: 'nham', kieu: 'sai' }),
      K('vet', 'Không được đâu! Nhân chéo thử: hai nhân năm là mười, còn mười lăm nhân sáu là chín mươi. Lệch xa quá! Vì hai và mười lăm cùng một tích mà lại nằm chung một phân số.', '✗ 2 · 5 ≠ 15 · 6', { cam: 'ngac', kieu: 'sai' }),
      K('khung', 'Tôi nhớ rồi: cùng một tích thì nằm chéo nhau. Lập xong thì nhân chéo kiểm tra là chắc ăn!', 'Mẹo: cùng một tích → nằm chéo nhau', { cam: 'vui', kieu: 'meo' }),
      K('vet', 'Đến lượt các bạn rồi! Vào phần luyện tập, làm câu lập tỉ lệ thức nhé. Nhắc lại, nhắc lại: nhân chéo để kiểm tra!', null, { cam: 'vui' })
    ] },
    /* Dạng 2. Tìm số chưa biết trong tỉ lệ thức */
    { phut: 2, canh: [
      K('khung', 'Thầy Khủng Long đây! Có một chữ x đang trốn trong tỉ lệ thức: ba phần x bằng mười hai phần hai mươi.', F(3, 'x') + ' = ' + F(12, 20), { xoa: true }),
      K('vet', 'Đừng sợ! Ta bắt x bằng chiêu nhân chéo: hai tích chéo bằng nhau.', '12 · x = 3 · 20', { kieu: 'meo' }),
      K('khung', 'Mười hai nhân x bằng ba nhân hai mươi... tức là bằng sáu mươi!', '12x = 60'),
      K('vet', 'Đúng rồi! Muốn tìm x thì lấy sáu mươi chia cho mười hai.', 'x = 60 : 12 = 5'),
      K('khung', 'x bằng năm! Bắt được rồi! GRÀOOO!', null, { cam: 'vui' }),
      K('vet', 'Thử lại cho chắc: ba phần năm bằng không phẩy sáu, mười hai phần hai mươi cũng bằng không phẩy sáu. Chuẩn!', 'Thử lại: ' + F(3, 5) + ' = 0,6 ; ' + F(12, 20) + ' = 0,6 ✓', { kieu: 'dung' }),
      K('khung', 'Bài khó hơn nè: không phẩy bốn chia x bằng hai chia mười lăm.', '0,4 : x = 2 : 15', { xoa: true }),
      K('vet', 'Viết bằng dấu chia cũng là tỉ lệ thức. Hai số ở ngoài nhân với nhau, hai số ở trong nhân với nhau.', 'x · 2 = 0,4 · 15', { kieu: 'meo' }),
      K('khung', 'Không phẩy bốn nhân mười lăm bằng sáu. Hai x bằng sáu, vậy x bằng ba!', '2x = 6  ⇒  x = 3'),
      K('vet', 'Cẩn thận lỗi hay gặp: nhân nhầm cặp! Viết ba nhân mười hai bằng hai mươi nhân x là sai, vì ba và mười hai không nằm chéo nhau.', '✗ 3 · 12 = 20 · x', { cam: 'ngac', kieu: 'sai' }),
      K('khung', 'Tóm lại ba bước: nhân chéo, chia để tìm x, rồi thử lại. Dễ như tôi ăn bánh quy!', 'Nhân chéo → chia → thử lại', { cam: 'vui', kieu: 'meo' }),
      K('vet', 'Nhắc lại, nhắc lại! Giờ các bạn tự bắt x trong phần luyện tập nhé!', null, { cam: 'vui' })
    ] },
    /* Dạng 3. Dãy tỉ số bằng nhau */
    { phut: 2, canh: [
      K('vet', 'Cô Vẹt đây! Hai bạn x và y chia nhau ba mươi hai cái kẹo, theo tỉ lệ: x phần ba bằng y phần năm.', F('x', 3) + ' = ' + F('y', 5) + '  và  x + y = 32', { xoa: true }),
      K('khung', 'Chia kẹo à? Cho tôi ăn hết ba mươi hai cái được không?', null, { cam: 'nham' }),
      K('vet', 'Không được đâu, Thầy Khủng Long! Ta dùng tính chất dãy tỉ số bằng nhau: cộng tử với tử, cộng mẫu với mẫu, tỉ số vẫn không đổi.', F('x', 3) + ' = ' + F('y', 5) + ' = ' + F('x + y', '3 + 5'), { kieu: 'meo' }),
      K('khung', 'Tử là x cộng y, bằng ba mươi hai. Mẫu là ba cộng năm, bằng tám. Ba mươi hai chia tám bằng bốn!', '= ' + F(32, 8) + ' = 4'),
      K('vet', 'Vậy x phần ba bằng bốn, nên x bằng mười hai. Còn y phần năm bằng bốn, nên y bằng hai mươi.', 'x = 3 · 4 = 12 ;  y = 5 · 4 = 20'),
      K('khung', 'Thử lại: mười hai cộng hai mươi bằng ba mươi hai. Đủ kẹo, không ai bị thiệt! GRÀOOO!', '12 + 20 = 32 ✓', { cam: 'vui', kieu: 'dung' }),
      K('vet', 'Nếu đề cho hiệu thì sao? x phần y bằng ba phần bảy, và y trừ x bằng mười sáu.', F('x', 'y') + ' = ' + F(3, 7) + '  và  y − x = 16', { xoa: true }),
      K('khung', 'Đổi về dạng quen thuộc: x phần ba bằng y phần bảy. Rồi lấy y trừ x, chia cho bảy trừ ba.', F('x', 3) + ' = ' + F('y', 7) + ' = ' + F('y − x', '7 − 3') + ' = ' + F(16, 4) + ' = 4'),
      K('vet', 'Bằng bốn! Vậy x bằng mười hai, y bằng hai mươi tám.', 'x = 12 ;  y = 28'),
      K('khung', 'Lỗi tôi hay mắc nhất: cộng tử mà quên cộng mẫu, rồi lấy ba mươi hai chia cho ba. Sai bét!', '✗ 32 : 3', { cam: 'ngac', kieu: 'sai' }),
      K('vet', 'Nhắc lại, nhắc lại: tử cộng thì mẫu cũng cộng, tử trừ thì mẫu cũng trừ, và trừ đúng thứ tự!', 'Tử cộng ↔ mẫu cộng ; tử trừ ↔ mẫu trừ', { kieu: 'meo' }),
      K('khung', 'Xong rồi! Vào luyện tập chia kẹo tiếp nào các bạn!', null, { cam: 'vui' })
    ] },
    /* Dạng 4. Đại lượng tỉ lệ thuận */
    { phut: 2, canh: [
      K('khung', 'Ba lớp trồng một trăm hai mươi cây, số cây tỉ lệ với ba, bốn, năm. Mỗi lớp trồng bao nhiêu cây đây?', 'Chia 120 cây theo tỉ lệ 3 : 4 : 5', { xoa: true }),
      K('vet', 'Tỉ lệ thuận nghĩa là lớp nào nhiều phần hơn thì trồng nhiều cây hơn. Ta coi mỗi phần là một túi cây bằng nhau.'),
      K('khung', 'Đếm số phần: ba cộng bốn cộng năm, bằng mười hai phần.', 'Tổng: 3 + 4 + 5 = 12 phần'),
      K('vet', 'Mỗi phần: một trăm hai mươi chia mười hai, bằng mười cây.', 'Mỗi phần: 120 : 12 = 10 cây'),
      K('khung', 'Lớp thứ nhất ba phần, ba mươi cây. Lớp thứ hai bốn mươi cây. Lớp thứ ba năm mươi cây!', '30 ; 40 ; 50 cây', { cam: 'vui' }),
      K('vet', 'Thử lại: ba mươi cộng bốn mươi cộng năm mươi bằng một trăm hai mươi. Đủ cây rồi!', '30 + 40 + 50 = 120 ✓', { kieu: 'dung' }),
      K('khung', 'Dạng khác nè: y tỉ lệ thuận với x. Khi x bằng bốn thì y bằng mười. Hỏi x bằng sáu thì y bằng mấy?', 'y = k · x ;  x = 4 → y = 10 ;  x = 6 → y = ?', { xoa: true }),
      K('vet', 'Tìm hệ số k trước: k bằng y chia x, mười chia bốn bằng hai phẩy năm.', 'k = 10 : 4 = 2,5'),
      K('khung', 'Rồi y bằng hai phẩy năm nhân sáu, bằng mười lăm!', 'y = 2,5 · 6 = 15'),
      K('vet', 'Mẹo nhận ra tỉ lệ thuận: x gấp lên bao nhiêu lần thì y cũng gấp lên bấy nhiêu lần. Mua hai cái bánh thì trả gấp đôi tiền!', 'x gấp đôi → y gấp đôi', { kieu: 'meo' }),
      K('khung', 'Còn tôi ăn gấp đôi bánh thì... no gấp đôi! Cũng tỉ lệ thuận luôn!', null, { cam: 'vui' }),
      K('vet', 'Ha ha! Vào luyện tập chia phần nào các bạn!', null, { cam: 'vui' })
    ] },
    /* Dạng 5. Đại lượng tỉ lệ nghịch */
    { phut: 2, canh: [
      K('vet', 'Mười hai công nhân xây xong bức tường trong mười ngày. Nếu có mười lăm công nhân thì mất mấy ngày?', '12 người → 10 ngày ;  15 người → ? ngày', { xoa: true }),
      K('khung', 'Nhiều người hơn thì... lâu hơn à? Không đúng! Tôi rủ thêm bạn ăn bánh thì bánh hết nhanh hơn chứ!', null, { cam: 'nham' }),
      K('vet', 'Chính xác! Người nhiều hơn thì số ngày ít đi. Đó là tỉ lệ nghịch: tích của hai đại lượng không đổi.', 'Tỉ lệ nghịch: x · y = hằng số', { kieu: 'meo' }),
      K('khung', 'Tích ở đây là số người nhân số ngày: mười hai nhân mười bằng một trăm hai mươi.', '12 · 10 = 120'),
      K('vet', 'Mười lăm người thì số ngày bằng một trăm hai mươi chia mười lăm, bằng tám ngày.', '15 · x = 120  ⇒  x = 8 ngày'),
      K('khung', 'Tám ngày! Ít hơn mười ngày, hợp lí quá! GRÀOOO!', null, { cam: 'vui' }),
      K('vet', 'Lỗi hay gặp: làm như tỉ lệ thuận, ra mười hai phẩy năm ngày. Nhiều người mà lại làm lâu hơn, vô lí!', '✗ 12,5 ngày', { cam: 'ngac', kieu: 'sai' }),
      K('khung', 'Bài khó đây: ba đội cày ba cánh đồng như nhau, xong trong bốn ngày, sáu ngày, tám ngày. Tổng cộng hai mươi sáu máy. Mỗi đội mấy máy?', '4 ngày ; 6 ngày ; 8 ngày ;  tổng 26 máy', { xoa: true }),
      K('vet', 'Số máy tỉ lệ nghịch với số ngày, tức là tỉ lệ thuận với một phần bốn, một phần sáu và một phần tám.', 'x : y : z = ' + F(1, 4) + ' : ' + F(1, 6) + ' : ' + F(1, 8), { kieu: 'meo' }),
      K('khung', 'Nhân tất cả với hai mươi bốn cho gọn: được sáu, bốn, ba.', '= 6 : 4 : 3  (cùng nhân 24)'),
      K('vet', 'Tổng mười ba phần ứng với hai mươi sáu máy, mỗi phần hai máy. Đội một mười hai máy, đội hai tám máy, đội ba sáu máy.', '26 : 13 = 2  ⇒  12 ; 8 ; 6 máy'),
      K('khung', 'Đội cày nhanh nhất có nhiều máy nhất. Hợp lí! Vào luyện tập thôi các bạn!', null, { cam: 'vui' })
    ] }
  ];
  /* ============ TOÁN 6 – CHƯƠNG I. TẬP HỢP CÁC SỐ TỰ NHIÊN (20/12/2026, cấu trúc mới: mở màn → kiến thức → ví dụ → bẫy → thử thách → chốt) ============ */
  const DEM = { cho: 3, kieu: 'meo' }; // cảnh thử thách: dừng 3 giây cho con tự nghĩ
  V['toan6-so-tu-nhien'] = [
    /* Dạng 1. Viết tập hợp, dùng kí hiệu ∈, ∉ */
    { phut: 2, canh: [
      K('khung', 'Chào các bạn! Thầy Khủng Long đây. Đội bóng của tôi có bốn cầu thủ mặc áo số bốn, năm, sáu, bảy. Làm sao gom họ vào một nhóm cho gọn nhỉ?', '⚽ Áo số: 4, 5, 6, 7', { xoa: true }),
      K('vet', 'Cô Vẹt đây! Gom thành một tập hợp! Tập hợp, tập hợp! Tên tập hợp là chữ in hoa, các phần tử viết trong dấu ngoặc nhọn, cách nhau bởi dấu chấm phẩy.', 'A = {4; 5; 6; 7}', { cam: 'vui', kieu: 'meo' }),
      K('vet', 'Có hai cách viết. Cách một: liệt kê các phần tử, mỗi phần tử chỉ viết một lần.', 'Cách 1 – Liệt kê: A = {4; 5; 6; 7}'),
      K('vet', 'Cách hai: chỉ ra tính chất đặc trưng. A là tập hợp các số tự nhiên x lớn hơn ba và nhỏ hơn tám.', 'Cách 2 – Tính chất: A = {x ∈ ℕ | 3 < x < 8}'),
      K('khung', 'Còn kí hiệu thuộc và không thuộc? Số năm có trong đội, vậy năm thuộc A. Số tám không có, vậy tám không thuộc A.', '5 ∈ A        8 ∉ A', { kieu: 'dung' }),
      K('vet', 'Ví dụ: viết tập hợp M các số tự nhiên nhỏ hơn năm.', 'Ví dụ: M là tập hợp các số tự nhiên nhỏ hơn 5', { xoa: true }),
      K('khung', 'Dễ ợt! Một, hai, ba, bốn!', 'M = {1; 2; 3; 4} ?', { cam: 'nham', kieu: 'sai' }),
      K('vet', 'Khoan đã! Quên số không rồi! Số tự nhiên bắt đầu từ số không. Nhắc lại, nhắc lại: bắt đầu từ số không!', '✗ Thiếu số 0', { cam: 'ngac', kieu: 'sai' }),
      K('vet', 'Viết đúng là: M bằng không, một, hai, ba, bốn. Hoặc M là tập hợp các x thuộc N mà x nhỏ hơn năm.', 'M = {0; 1; 2; 3; 4} = {x ∈ ℕ | x < 5}', { kieu: 'dung' }),
      K('khung', 'Đến lượt tôi! Tập hợp các chữ số của số hai nghìn không trăm hai mươi sáu là: hai, không, hai, sáu!', 'C = {2; 0; 2; 6} ?', { xoa: true, cam: 'nham', kieu: 'sai' }),
      K('vet', 'Ối, số hai bị viết hai lần! Mỗi phần tử chỉ viết một lần thôi. Đúng là: không, hai, sáu.', '✓ C = {0; 2; 6}', { cam: 'ngac', kieu: 'dung' }),
      K('vet', 'Thử thách cho các bạn: A bằng bốn, năm, sáu, bảy. Số mười thuộc hay không thuộc A? Nghĩ nhanh nào!', 'Thử thách: A = {4; 5; 6; 7}.   10 … A ?', Object.assign({ xoa: true }, DEM)),
      K('khung', 'Mười không có trong A, nên mười không thuộc A!', '10 ∉ A ✓', { cam: 'vui', kieu: 'dung' }),
      K('vet', 'Ghi nhớ nè: Ngoặc nhọn ôm phần tử, mỗi bạn chỉ một lần, chấm phẩy ngăn ở giữa!', 'Ngoặc nhọn ôm phần tử – mỗi bạn chỉ một lần!', { kieu: 'meo' }),
      K('khung', 'Đập tay nào! Gràooo! Làm bài trên web để nhận sao nhé!', null, { cam: 'vui' })
    ] },
    /* Dạng 2. Đếm số phần tử của tập hợp */
    { phut: 2, canh: [
      K('vet', 'Cô Vẹt vừa nướng một hàng bánh, đánh số chẵn từ mười đến chín mươi tám. Có bao nhiêu cái bánh nhỉ?', '🧁 10; 12; 14; …; 98', { xoa: true }),
      K('khung', 'Để tôi đếm từng cái: mười, mười hai, mười bốn, mười sáu... ôi mỏi tay quá!', null, { cam: 'nham' }),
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
      K('khung', 'Áo đấu mới của tôi in số bốn nghìn sáu trăm tám mươi ba. Cô Vẹt hỏi: chữ số hàng trăm và số trăm là bao nhiêu? Hai cái đó giống nhau mà, đúng không?', '⚽ 4 683', { xoa: true, cam: 'nham' }),
      K('vet', 'Khác nhau đấy! Chữ số hàng trăm là một chữ số đứng ở hàng trăm. Còn số trăm là số còn lại khi bỏ đi hai chữ số cuối.', 'Chữ số hàng trăm: chữ số ở hàng trăm', { kieu: 'meo' }),
      K('vet', 'Số trăm: bỏ hai chữ số cuối, phần còn lại chính là số trăm.', 'Số trăm: bỏ 2 chữ số cuối', { kieu: 'meo' }),
      K('vet', 'Với số bốn nghìn sáu trăm tám mươi ba, chữ số hàng trăm là sáu.', '4 <u>6</u>83 → chữ số hàng trăm: 6'),
      K('vet', 'Bỏ hai chữ số cuối là tám và ba, còn lại bốn mươi sáu. Vậy số trăm là bốn mươi sáu.', '<u>46</u>83 → số trăm: 46', { kieu: 'dung' }),
      K('khung', 'Tôi hiểu rồi! Giống như có bốn mươi sáu túi, mỗi túi một trăm viên kẹo, còn lẻ tám mươi ba viên.', '46 túi × 100 viên + 83 viên lẻ = 4 683', { cam: 'vui' }),
      K('vet', 'Phần hai: số La Mã. Ba kí tự cơ bản: I là một, V là năm, X là mười.', 'I = 1      V = 5      X = 10', { xoa: true, kieu: 'meo' }),
      K('vet', 'Quy tắc vàng: kí tự nhỏ đứng trước kí tự lớn thì trừ. I đứng trước V là bốn, I đứng trước X là chín.', 'IV = 4      IX = 9'),
      K('khung', 'Viết mười bốn nhé: mười là X, bốn là I V. Ghép lại: X, I, V.', '14 = 10 + 4 = X + IV = XIV', { kieu: 'dung' }),
      K('khung', 'Còn số bốn, tôi viết bốn que I cho chắc ăn!', '4 = IIII ?', { xoa: true, cam: 'nham', kieu: 'sai' }),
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
      K('khung', 'Tôi làm bài này: ba mươi bảy nhân chín mươi chín cộng ba mươi bảy. Đặt ba mươi bảy ra ngoài thì còn ba mươi bảy nhân chín mươi chín!', '37 · 99 + 37 = 37 · 99 ?', { xoa: true, cam: 'nham', kieu: 'sai' }),
      K('vet', 'Ối! Ba mươi bảy đứng một mình chính là ba mươi bảy nhân một. Phải là ba mươi bảy nhân, chín mươi chín cộng một, bằng ba nghìn bảy trăm.', '✓ 37 · 99 + 37 · 1 = 37 · (99 + 1) = 3 700', { cam: 'ngac', kieu: 'dung' }),
      K('vet', 'Thử thách: tính nhanh một trăm hai mươi lăm nhân mười bảy nhân tám.', 'Thử thách: 125 · 17 · 8 = ?', Object.assign({ xoa: true }, DEM)),
      K('khung', 'Ghép một trăm hai mươi lăm với tám được một nghìn. Một nghìn nhân mười bảy bằng mười bảy nghìn!', '= (125 · 8) · 17 = 1 000 · 17 = 17 000 ✓', { cam: 'vui', kieu: 'dung' }),
      K('vet', 'Ghi nhớ: Tìm cặp bạn thân, ghép tròn trăm tròn nghìn, tính nhanh như chớp!', 'Tìm cặp bạn thân – ghép tròn trăm, tròn nghìn!', { kieu: 'meo' }),
      K('khung', 'Đập tay nào! Làm bài trên web để nhận sao nhé!', null, { cam: 'vui' })
    ] },
    /* Dạng 5. Tổng dãy số cách đều */
    { phut: 2, canh: [
      K('khung', 'Tôi tập tâng bóng: ngày thứ nhất tâng một quả, ngày thứ hai tâng hai quả, cứ thế đến ngày thứ năm mươi tâng năm mươi quả. Tổng cộng bao nhiêu quả?', '⚽ 1 + 2 + 3 + … + 50 = ?', { xoa: true }),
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
      K('khung', 'Để tôi thử: hai mũ ba bằng hai nhân ba, bằng sáu!', '2<sup>3</sup> = 2 · 3 = 6 ?', { xoa: true, cam: 'nham', kieu: 'sai' }),
      K('vet', 'Không phải! Hai mũ ba là ba thừa số hai nhân với nhau: hai nhân hai nhân hai bằng tám.', '✓ 2<sup>3</sup> = 2 · 2 · 2 = 8', { cam: 'ngac', kieu: 'dung' }),
      K('khung', 'Còn ba mũ hai nhân ba mũ bốn, tôi nhân hai số mũ: ba mũ tám!', '3<sup>2</sup> · 3<sup>4</sup> = 3<sup>8</sup> ?', { cam: 'nham', kieu: 'sai' }),
      K('vet', 'Lại nhầm! Nhân lũy thừa thì cộng số mũ: hai cộng bốn bằng sáu. Nhắc lại, nhắc lại: nhân thì cộng mũ!', '✓ 3<sup>2</sup> · 3<sup>4</sup> = 3<sup>6</sup>', { cam: 'ngac', kieu: 'dung' }),
      K('vet', 'Thử thách: viết năm mũ bảy chia năm mũ ba dưới dạng một lũy thừa.', 'Thử thách: 5<sup>7</sup> : 5<sup>3</sup> = ?', Object.assign({ xoa: true }, DEM)),
      K('khung', 'Chia thì trừ mũ: bảy trừ ba bằng bốn. Kết quả là năm mũ bốn!', '5<sup>7</sup> : 5<sup>3</sup> = 5<sup>4</sup> ✓', { cam: 'vui', kieu: 'dung' }),
      K('vet', 'Ghi nhớ: Nhân thì cộng mũ, chia thì trừ mũ, cơ số đứng yên không nhúc nhích!', 'Nhân: cộng mũ – Chia: trừ mũ – Cơ số giữ nguyên', { kieu: 'meo' }),
      K('khung', 'Đập tay nào! Làm bài trên web để nhận sao nhé!', null, { cam: 'vui' })
    ] },
    /* Dạng 7. Thứ tự thực hiện phép tính, tìm x */
    { phut: 2, canh: [
      K('khung', 'Thầy Khủng Long vừa nhận đề: mười tám cộng hai nhân ba mũ hai trừ mười chia năm. Tôi tính từ trái sang phải nhé!', '18 + 2 · 3<sup>2</sup> − 10 : 5', { xoa: true }),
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
      K('khung', 'Nhân trước: bốn nhân ba bằng mười hai. Hai mươi trừ mười hai bằng tám. Lần này tôi không tính từ trái sang phải nữa đâu!', '20 − 4 · 3 = 20 − 12 = 8 ✓', { cam: 'vui', kieu: 'dung' }),
      K('vet', 'Ghi nhớ: Mũ đi đầu, nhân chia theo sau, cộng trừ xếp cuối, có ngoặc thì vào ngoặc trước!', 'Ngoặc → Mũ → Nhân, chia → Cộng, trừ', { kieu: 'meo' }),
      K('khung', 'Đập tay nào! Làm bài trên web để nhận sao nhé!', null, { cam: 'vui' })
    ] }
  ];
  V['toan6-so-tu-nhien'].nen = 'radial-gradient(circle at 50% 120%,#cfe8ff,#eef6ff 60%)';
})();
