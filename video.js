/* ==================== 🎬 VIDEO HOẠT HÌNH CÁC DẠNG BÀI — Thầy Vẹt & Thầy Khủng Long ====================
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
      K('vet', 'Còn tôi là Thầy Vẹt! Nhắc lại, nhắc lại: hai nhân mười lăm là ba mươi, năm nhân sáu cũng là ba mươi. Bằng nhau thật!', '30 = 30 ✓', { cam: 'vui', kieu: 'dung' }),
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
      K('vet', 'Thầy Vẹt đây! Hai bạn x và y chia nhau ba mươi hai cái kẹo, theo tỉ lệ: x phần ba bằng y phần năm.', F('x', 3) + ' = ' + F('y', 5) + '  và  x + y = 32', { xoa: true }),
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
})();
