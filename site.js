// Dấu cần kiểm tra trước khi đổ bê tông dầm móng.
// see: ảnh cho thấy gì (điều cần kiểm tra, chưa phải lỗi đã xác nhận); img: [tên ảnh, chú thích]; p: chỗ gắn dấu; cam, to: góc nhìn; gan: ghi chú khi dấu không chỉ đúng một chỗ; req: bản vẽ yêu cầu; do: việc đo, đếm tại chỗ
const CHECK=[
 {t:'Thép tăng cường của dầm cong D-4',p:[.12,2.58,-.05],cam:[-2.9,.1,2.1],to:[.6,2.3,-.3],
  see:'Chỉ thấy 2 thanh trên và 2 thanh dưới, cả ở đoạn cong lẫn đoạn vào cột góc.',
  img:[['k1-1','Đoạn cong của dầm D-4']],
  req:'5 thanh Ø16 phía trên ở hai đầu dầm và 5 thanh Ø16 phía dưới ở giữa nhịp. Trong đó 2 thanh trên, 2 thanh dưới chạy suốt; 3 thanh trên dài 2,34 m và 3 thanh dưới dài 3,9 m là thép tăng cường.',
  do:['Đếm thanh trên ở hai đầu dầm: đủ 5.','Đếm thanh dưới ở giữa nhịp: đủ 5.','Hỏi kỹ sư vị trí chính xác của thép tăng cường ở đoạn cong.'],s:'KC.10'},
 {t:'Đai ở đầu dầm D-1 nhô qua cột trước',p:[-.35,5.8,-.05],cam:[-2.8,8.9,1.7],to:[.1,5.8,-.25],
  see:'Đoạn nhô khoảng 60 cm chỉ có thép dọc, chưa thấy đai.',
  img:[['k2-1','Đầu dầm D-1 nhô qua cột trước']],
  req:'Đai Ø6 cách nhau 100 đến 200 mm cho cả dầm, tính đến tận đầu dầm.',
  do:['Đai đã buộc đến hết đoạn nhô chưa.','Khoảng cách giữa các đai.'],s:'KC.10'},
 {t:'Khoảng cách đai dầm D-1 gần cột trước',p:[.75,5.8,-.05],gan:'vị trí gần đúng.',cam:[-1.2,9.1,1.9],to:[1,5.8,-.25],
  see:'Có một khoảng trống không đai, ước chừng 25 cm, trong khi các đai bên cạnh cách nhau khoảng 10 cm. Ảnh không cho biết khoảng cách chính xác đến cột.',
  img:[['k3-1','Khoảng trống không đai, nhìn từ trên xuống'],['k3-2','Nhìn dọc dầm D-1 từ phía trước'],['k3-3','Đai nhìn gần, chưa rõ thuộc đoạn nào của dầm']],
  req:'Trong đoạn gần cột, đai cách nhau tối đa 100 mm. Ở nhịp trục 1–2, đoạn này dài 0,75 m tính từ mép cột.',
  do:['Đo từng khoảng đai trong 0,75 m đầu, tính từ mép cột.','Khoảng nào quá 100 mm thì yêu cầu thêm đai.','Rà tiếp cả dầm theo bảng đai bên dưới.'],s:'KC.01, KC.10'},
 {t:'Đai dày ở chỗ dầm phụ gác lên dầm chính',p:[11.95,4.1,-.05],cam:[9.4,1.2,2.2],to:[12,4,-.3],
  see:'Không thấy các đai dày này. Ảnh đầu có vẻ là chỗ D-11 gác lên D-9, cạnh WC 01. Ở đó D-11 nối thẳng vào D-9, còn bản vẽ có góc bo cong.',
  img:[['k4-1','Dầm phụ gác lên dầm chính, có vẻ là D-11 lên D-9'],['k4-2','Một chỗ giao khác, ở mép phải ảnh']],
  req:'5 đai cách nhau 50 mm trên dầm chính, ở mỗi bên dầm phụ.',
  do:['Đếm đai ở hai bên từng chỗ giao, theo các ô vàng trên mô hình.','Đo khoảng cách giữa các đai.','D-11 gặp D-9 có góc bo cong như bản vẽ không. Nếu không, hỏi kỹ sư.'],s:'KC.02 chi tiết 7; KC.09'},
 {t:'Đai cột trong nút dầm và cột',p:[7.9,5.8,-.05],gan:'áp dụng cho cả 18 nút cột, dấu chỉ đặt ở một nút làm ví dụ.',cam:[5.2,9.3,2.3],to:[7.9,5.8,-.3],
  see:'Không thấy đai ôm thép cột trong chiều cao dầm. Ảnh không cho biết đó là nút nào, nên dấu trên mô hình không phải chỗ chụp.',
  img:[['k5-1','Một nút dầm và cột, nhìn từ trên xuống'],['k5-2','Chân thép cột trong một nút']],
  req:'KC.02 vẽ đai cột chạy qua nút, nhưng KC.04 không vẽ rõ.',
  do:['Xem từng nút có đai ôm thép cột trong chiều cao dầm không.','Nhờ kỹ sư chốt số đai trong mỗi nút.','Thép chờ cột nhô trên mặt dầm: ít nhất 500 mm.'],s:'KC.02 chi tiết 10; KC.04'},
 {t:'Cục kê, cốp pha và cao độ thép',p:[7.9,2.9,-.05],gan:'áp dụng cho toàn bộ dầm móng.',cam:[-3,-11,9],to:[11,2.9,-.3],
  see:'Trong ảnh, các lồng thép còn treo trên chồng gạch và thanh gỗ kê tạm. Chưa thấy cục kê và cốp pha.',
  img:[['k6-1','Lồng thép kê trên chồng gạch và thanh gỗ'],['k6-2','Hai chỗ kê tạm trên cùng một dầm'],['k6-3','Đầu lồng thép phía sau nhà kê trên một viên gạch']],
  req:'Lớp bê tông bảo vệ dầm móng: KC.05 ghi 30 mm, KC.01 ghi 35 mm cho đà kiềng tiếp xúc đất. Mặt trên dầm ở cao độ −0,05.',
  do:['Có cục kê ở đáy và hai bên, đo từ đai ra mặt cốp pha không dưới 30 mm.','Cốp pha kín, đáy sạch đất và gỗ vụn.','Đã tháo gạch, gỗ kê tạm và hạ thép đúng cao độ.'],s:'KC.01, KC.05, KC.10'},
 {t:'Ống thoát D110 cắt qua dầm móng',p:[19.25,2.5,-.2],cam:[14.2,-4.6,3.6],to:[20,2.2,-.5],
  see:'Chưa có ảnh nào chụp chỗ này. Không thấy ống chờ thoát nước nào trong 19 ảnh đã chụp. Ống màu cam trông như ống luồn dây điện.',
  req:'Lỗ xuyên dầm chỉ được bằng 1/4 chiều cao dầm: 100 mm với dầm cao 400, khoảng 87 mm với dầm cao 350. Ống D110 lớn hơn cả hai, nên không được khoét xuyên dầm. Ống nên đi dưới đáy dầm.',
  do:['Xin cao độ đáy ống tại từng dầm, có kỹ sư đồng ý.','Ống hoặc ống lồng đã đặt trước khi đổ.','Nếu ống đi dưới dầm, kiểm tra lại cao độ cửa vào bể tự hoại.'],s:'KC.02 chi tiết 4; N-03, N-07'},
 {t:'Bể tự hoại: số ngăn, lỗ ống, chống thấm',p:[30.85,2.4,-.35],cam:[36,-3.2,4.6],to:[30.6,2.3,-1.1],
  see:'Ảnh đầu có ít nhất 5 ngăn, còn bản vẽ chỉ có 3. Ảnh chưa thấy lỗ ống nào. Hai ngăn thêm có thể là hố ga hoặc ngăn thấm. Có vài khe hở ở mạch vữa đầu tường.',
  img:[['k8-1','Năm ngăn nhìn thấy được'],['k8-2','Hai khe hở ở mạch vữa'],['k8-3','Một khe hở ở đỉnh tường ngăn'],['k8-4','Một ngăn đang đọng nước']],
  req:'Bể 3 ngăn, sâu khoảng 1,47 m tính từ đáy nắp. Có tê D140 giữa các ngăn, lỗ ống D110 vào và ra, ống thông hơi D60. Bể phải chống thấm.',
  do:['Đếm số ngăn. Nếu nhiều hơn 3, xin sơ đồ nước đi qua từng ngăn.','Đủ lỗ ống giữa các ngăn, ống vào, ống ra, ống thông hơi.','Đã trát trong, chống thấm, trám kín mạch vữa.','Đổ đầy nước, theo dõi ít nhất 24 giờ trước khi đậy nắp, lấp đất (khuyến nghị thêm, bản vẽ không ghi).'],s:'N-03, N-07; KC.01'}
];
// bảng đo nhanh theo bản vẽ
const TAPE=[
 ['Đai dầm: đoạn phải buộc cách nhau tối đa 100 mm',[['Dầm ngang từ A sang B','1,40 m'],['Dầm dọc, trục 1–2','0,75 m'],['Trục 2–3','1,13 m'],['Trục 3–4','0,94 m'],['Trục 4–5','0,84 m'],['Trục 5–6','0,91 m'],['Trục 6–7','0,80 m'],['Trục 7–8','1,19 m'],['Trục 8–9','0,33 m']],'Chiều dài mỗi đầu, tính từ mép cột. Phần giữa nhịp: tối đa 200 mm. Đai Ø6. Nguồn: KC.01, KC.10, KC.11.'],
 ['Thép tăng cường cần đếm đủ',[['D-3, D-7, D-8','trên 3, dưới 3'],['D-4','trên 3, dưới 3'],['D-9','trên 2, dưới 2'],['D-10','trên 1, dưới 1'],['D-1, D-2 ở trục 2, 3, 7, 8','trên 1'],['D-1, D-2 ở nhịp 2–3, 7–8','dưới 1'],['D-6 ở trục 7','trên 1'],['D-6 ở trục 8','trên 3'],['D-6 ở nhịp 7–8','dưới 1']],'Số thanh thêm vào, ngoài 2 thanh trên và 2 thanh dưới chạy suốt. “Trên” tính ở đầu dầm, “dưới” tính ở giữa nhịp. Nguồn: KC.10, KC.11.'],
 ['Kích thước dầm, đường kính thép',[['Dầm ngang D-3, D-4, D-7 đến D-10','cao 400 mm'],['Dầm dọc D-1, D-2','cao 350 mm'],['Bề rộng dầm','200 mm'],['Riêng D-12, D-14','150 mm'],['Một đoạn D-15','400 mm'],['Thép dọc D-1 đến D-4, D-6 đến D-10','Ø16'],['Thép dọc D-5, D-11','Ø14'],['Nối chồng thép Ø16 ở vùng kéo','từ 560 mm']],'Không nối quá 50% thép tại một chỗ. Nguồn: KC.01, KC.10, KC.11.']
];
