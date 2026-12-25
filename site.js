// Dấu cần kiểm tra trước khi đổ bê tông dầm móng.
// p: chỗ gắn dấu; cam, to: góc nhìn; gan: ghi chú khi dấu không chỉ đúng một chỗ; req: bản vẽ yêu cầu; do: việc đo, đếm tại chỗ
const CHECK=[
 {t:'Thép tăng cường của dầm cong D-4',p:[.12,2.58,-.05],cam:[-2.9,.1,2.1],to:[.6,2.3,-.3],
  req:'5 thanh Ø16 phía trên ở hai đầu dầm và 5 thanh Ø16 phía dưới ở giữa nhịp. Trong đó 2 thanh trên, 2 thanh dưới chạy suốt; 3 thanh trên dài 2,34 m và 3 thanh dưới dài 3,9 m là thép tăng cường.',
  do:['Đếm thanh trên ở hai đầu dầm: đủ 5.','Đếm thanh dưới ở giữa nhịp: đủ 5.','Hỏi kỹ sư vị trí chính xác của thép tăng cường ở đoạn cong.'],s:'KC.10'},
 {t:'Đai ở đầu dầm D-1 nhô qua cột trước',p:[-.35,5.8,-.05],cam:[-2.8,8.9,1.7],to:[.1,5.8,-.25],
  req:'Đai Ø6 cách nhau 100 đến 200 mm cho cả dầm, tính đến tận đầu dầm.',
  do:['Đai đã buộc đến hết đoạn nhô chưa.','Khoảng cách giữa các đai.'],s:'KC.10'},
 {t:'Khoảng cách đai dầm D-1 gần cột trước',p:[.75,5.8,-.05],gan:'vị trí gần đúng.',cam:[-1.2,9.1,1.9],to:[1,5.8,-.25],
  req:'Trong đoạn gần cột, đai cách nhau tối đa 100 mm. Ở nhịp trục 1–2, đoạn này dài 0,75 m tính từ mép cột.',
  do:['Đo từng khoảng đai trong 0,75 m đầu, tính từ mép cột.','Khoảng nào quá 100 mm thì yêu cầu thêm đai.','Rà tiếp cả dầm theo bảng đai bên dưới.'],s:'KC.01, KC.10'},
 {t:'Đai dày ở chỗ dầm phụ gác lên dầm chính',p:[11.95,4.1,-.05],cam:[9.4,1.2,2.2],to:[12,4,-.3],
  req:'5 đai cách nhau 50 mm trên dầm chính, ở mỗi bên dầm phụ.',
  do:['Đếm đai ở hai bên từng chỗ giao, theo các ô vàng trên mô hình.','Đo khoảng cách giữa các đai.','D-11 gặp D-9 có góc bo cong như bản vẽ không. Nếu không, hỏi kỹ sư.'],s:'KC.02 chi tiết 7; KC.09'},
 {t:'Đai cột trong nút dầm và cột',p:[7.9,5.8,-.05],gan:'áp dụng cho cả 18 nút cột, dấu chỉ đặt ở một nút làm ví dụ.',cam:[5.2,9.3,2.3],to:[7.9,5.8,-.3],
  req:'KC.02 vẽ đai cột chạy qua nút, nhưng KC.04 không vẽ rõ.',
  do:['Xem từng nút có đai ôm thép cột trong chiều cao dầm không.','Nhờ kỹ sư chốt số đai trong mỗi nút.','Thép chờ cột nhô trên mặt dầm: ít nhất 500 mm.'],s:'KC.02 chi tiết 10; KC.04'},
 {t:'Cục kê, cốp pha và cao độ thép',p:[7.9,2.9,-.05],gan:'áp dụng cho toàn bộ dầm móng.',cam:[-3,-11,9],to:[11,2.9,-.3],
  req:'Lớp bê tông bảo vệ dầm móng: KC.05 ghi 30 mm, KC.01 ghi 35 mm cho đà kiềng tiếp xúc đất. Mặt trên dầm ở cao độ −0,05.',
  do:['Có cục kê ở đáy và hai bên, đo từ đai ra mặt cốp pha không dưới 30 mm.','Cốp pha kín, đáy sạch đất và gỗ vụn.','Đã tháo gạch, gỗ kê tạm và hạ thép đúng cao độ.'],s:'KC.01, KC.05, KC.10'},
 {t:'Ống thoát D110 cắt qua dầm móng',p:[19.25,2.5,-.2],cam:[14.2,-4.6,3.6],to:[20,2.2,-.5],
  req:'Lỗ xuyên dầm chỉ được bằng 1/4 chiều cao dầm: 100 mm với dầm cao 400, khoảng 87 mm với dầm cao 350. Ống D110 lớn hơn cả hai, nên không được khoét xuyên dầm. Ống nên đi dưới đáy dầm.',
  do:['Xin cao độ đáy ống tại từng dầm, có kỹ sư đồng ý.','Ống hoặc ống lồng đã đặt trước khi đổ.','Nếu ống đi dưới dầm, kiểm tra lại cao độ cửa vào bể tự hoại.'],s:'KC.02 chi tiết 4; N-03, N-07'},
 {t:'Bể tự hoại: số ngăn, lỗ ống, chống thấm',p:[30.85,2.4,-.35],cam:[36,-3.2,4.6],to:[30.6,2.3,-1.1],
  req:'Bể 3 ngăn, sâu khoảng 1,47 m tính từ đáy nắp. Có tê D140 giữa các ngăn, lỗ ống D110 vào và ra, ống thông hơi D60. Bể phải chống thấm.',
  do:['Đếm số ngăn. Nếu nhiều hơn 3, xin sơ đồ nước đi qua từng ngăn.','Đủ lỗ ống giữa các ngăn, ống vào, ống ra, ống thông hơi.','Đã trát trong, chống thấm, trám kín mạch vữa.','Đổ đầy nước, theo dõi ít nhất 24 giờ trước khi đậy nắp, lấp đất (khuyến nghị thêm, bản vẽ không ghi).'],s:'N-03, N-07; KC.01'}
];
// bảng đo nhanh theo bản vẽ
const TAPE=[
 ['Đai dầm: đoạn phải buộc cách nhau tối đa 100 mm',[['Dầm ngang từ A sang B','1,40 m'],['Dầm dọc, trục 1–2','0,75 m'],['Trục 2–3','1,13 m'],['Trục 3–4','0,94 m'],['Trục 4–5','0,84 m'],['Trục 5–6','0,91 m'],['Trục 6–7','0,80 m'],['Trục 7–8','1,19 m'],['Trục 8–9','0,33 m']],'Chiều dài mỗi đầu, tính từ mép cột. Phần giữa nhịp: tối đa 200 mm. Đai Ø6. Nguồn: KC.01, KC.10, KC.11.'],
 ['Thép tăng cường cần đếm đủ',[['D-3, D-7, D-8','trên 3, dưới 3'],['D-4','trên 3, dưới 3'],['D-9','trên 2, dưới 2'],['D-10','trên 1, dưới 1'],['D-1, D-2 ở trục 2, 3, 7, 8','trên 1'],['D-1, D-2 ở nhịp 2–3, 7–8','dưới 1'],['D-6 ở trục 7','trên 1'],['D-6 ở trục 8','trên 3'],['D-6 ở nhịp 7–8','dưới 1']],'Số thanh thêm vào, ngoài 2 thanh trên và 2 thanh dưới chạy suốt. “Trên” tính ở đầu dầm, “dưới” tính ở giữa nhịp. Nguồn: KC.10, KC.11.'],
 ['Kích thước dầm, đường kính thép',[['Dầm ngang D-3, D-4, D-7 đến D-10','cao 400 mm'],['Dầm dọc D-1, D-2','cao 350 mm'],['Bề rộng dầm','200 mm'],['Riêng D-12, D-14','150 mm'],['Một đoạn D-15','400 mm'],['Thép dọc D-1 đến D-4, D-6 đến D-10','Ø16'],['Thép dọc D-5, D-11','Ø14'],['Nối chồng thép Ø16 ở vùng kéo','từ 560 mm']],'Không nối quá 50% thép tại một chỗ. Nguồn: KC.01, KC.10, KC.11.']
];
