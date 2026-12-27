// Phần đối chiếu gắn với mô hình: câu hỏi bổ sung, từng phần nhà.
ASK.push(
 {lv:1,t:'Nền nhà chưa rõ mấy lớp, dày bao nhiêu',p:[5.6,2.1,-.1],cam:[5.6,-6.5,1.6],to:[5.6,2.9,-.1],v:'cut',
  d:'KT-08 không ghi chiều dày và mác của bê tông lót nền, trong khi KT-15, KT-16 ghi nền vệ sinh dày 100, mác 100. Cát tôn nền ghi dày 10 mm, có thể nhầm đơn vị.',e:'',
  a:'Ghi đủ các lớp nền, chiều dày, mác bê tông và cách đầm chặt.'},
 {lv:1,t:'Chưa thấy kết quả khảo sát đất nền',p:[3.2,0,-1.2],cam:[-4,-9,3],to:[5,2,-1],v:'struct',
  d:'KC.05 tính móng với giả thiết đất chịu được 1,8 kg/cm². Trong hồ sơ không có kết quả khảo sát để xác nhận con số này.',e:'',
  a:'Kỹ sư kiểm tra đất tại hố móng đầu tiên và ghi vào biên bản nghiệm thu.'},
 {lv:1,t:'Bê tông lót và móng tường ghi nhiều mác khác nhau',p:[11.85,0,-1.3],cam:[8,-9,2],to:[12,2,-1],v:'struct',
  d:'KC.01 có chỗ ghi bê tông lót mác 75 dày 50 mm, có chỗ ghi mác 100. KC.05 ghi mác 100, KC.04 vẽ dày 100 mm. Ở KC.09, lớp lót dưới móng tường ghi mác 75. Phần xây móng tường cũng ghi mác 75.',e:'',
  a:'Chốt một loại bê tông lót và một mác cho móng tường.'},
 {lv:1,t:'Khung kèo mái chưa có trong bản kết cấu',p:[4.6,1.2,4.9],cam:[-4,-10,9],to:[6,2.9,4],v:'all',
  d:'Bản kết cấu chỉ có giằng mái, kèm râu thép Ø6 để hàn xà gồ. Không có tờ bố trí kèo, xà gồ và cách neo kèo.',e:'Vì vậy mô hình không dựng kèo.',
  a:'Bổ sung bản vẽ kèo, li tô, cách neo vào giằng và để kỹ sư duyệt.'},
 {lv:1,t:'Thép giằng mái ghi hai cỡ',p:[15.4,2.9,3.9],cam:[8,-11,9],to:[16,2.9,2.5],v:'struct',
  d:'Giằng GT-1, GT-2 ở KC.21 ghi 2Ø8 trên mặt cắt nhưng Ø10 trong bảng thép.',e:'',
  a:'Xác nhận cỡ thép đúng và sửa chỗ lệch ở KC.21.'},
 {lv:1,t:'Tổng công suất và áp tô mát không khớp',p:null,cam:null,v:'all',
  d:'Các nhánh trên Đ-03 cộng lại là 15,9 kW, trong khi bảng ghi 14,0 kW, và chưa có bếp từ. Đ-03 và bảng vật tư Đ-07 cũng khác nhau: áp tô mát tổng 16 kA và 10 kA, loại 20 A là 9 cái và 14 cái, nhánh dự phòng 1 cực và 2 cực, chống giật bình nóng lạnh RCBO và RCCB, tủ điện 14 module và loại EM-10PL.',e:'Điểm này là sơ đồ điện nên không ghim lên mô hình.',
  a:'Tính lại công suất khi có bếp từ, rồi thống nhất Đ-03 với Đ-07 trước khi mua tủ điện.'},
 {lv:1,t:'Sàn dưới mái ngói đã bị bỏ lớp chống thấm',p:[6,3.2,3.7],cam:[5.5,-7,7],to:[6,3.1,3.8],v:'tank',
  d:'KT-08 bản cũ có ba lớp chống thấm cho sàn bê tông dưới mái ngói. Bản cuối cùng không còn. Sàn lộ thiên ở trục 4–5 vẫn có ba lớp.',e:'',
  a:'Hỏi vì sao bỏ, và khi ngói dột thì nước đi đâu.'},
 {lv:2,t:'Khung mái kính sân trong đổi vật liệu',p:[13.6,2.2,5],cam:[8.5,-7,11],to:[13.6,2.3,4.9],v:'all',
  d:'Bản vẽ cuối ghi kính dán 12 mm, khung thép hộp 30 × 60 × 1,4 (bản cũ là inox) và chưa ghi cách chống gỉ.',e:'Kính dán khi vỡ vẫn giữ mảnh lại, nên loại kính ở trên đầu người cần chốt rõ.',
  a:'Chốt loại kính, khung và cách chống gỉ.'}
);
// Đèn, công tắc, nền sảnh. m: các chỗ khác cùng câu hỏi; gc: ghi chú ngắn cạnh ghim; den: nhóm đèn liên quan trong den.js
ASK.push(
 {lv:2,t:'Đèn chùm: mặt bằng 2 bộ, bảng vật tư 1 bộ',gc:'Đ-01: 2 đèn chùm. Đ-07: 1',den:['F04','F08'],p:[5.55,3.1,3],m:[[9.85,4.57,2.85]],cam:[3.6,.5,1.6],to:[8.6,4.1,2.5],v:'walk',
  d:'Đ-01 vẽ hai đèn chùm: giữa phòng khách (nhóm 4) và trên bàn ăn (nhóm 8). Bảng Đ-07 ghi 1 đèn chùm và 1 đèn ốp trần.',e:'Đ-01 có đèn ốp trần 20 W trong bảng ký hiệu nhưng không đặt cái nào trên mặt bằng. KT-17 ghi hai chỗ này là quạt trần kèm đèn chùm.',
  a:'Bàn ăn dùng đèn chùm kèm quạt hay đèn ốp trần? Sửa Đ-07 cho khớp.'},
 {lv:2,t:'Đèn tường: mặt bằng 4 cái 26 W, bảng vật tư 2 cái 12 W',gc:'Đ-01: 4 cái 26 W. Đ-07: 2 cái 12 W',den:['F01','F09','M07'],p:[13.2,3.94,1.8],m:[[1.366,2.86,1.8],[13.6,.19,1.8],[27.76,1.23,1.8]],cam:null,v:'plan',
  d:'Đ-01 vẽ bốn đèn tường: sảnh (nhóm 1), hai cái ở sân trong (nhóm 9) và khu giặt (nhóm 7 phía sau). Bảng ký hiệu ghi loại 26 W. Bảng Đ-07 ghi 2 bộ “đèn gắn tường ngoài nhà 12W”.',e:'KT-17 chỉ vẽ hai cái ở sân trong, đúng bằng số trong Đ-07. Có thể Đ-07 chưa cộng đèn ở sảnh và khu giặt.',
  a:'Mua mấy cái, công suất bao nhiêu, và cái nào phải là loại chịu nước vì ở sân trong, khu giặt.'},
 {lv:2,t:'Đèn gương có trên mặt bằng, không có trong bảng vật tư',gc:'Đ-01: 2 bộ. Đ-07: không có',den:['F14','M04'],p:[14.7,5.62,1.8],m:[[25.06,1.33,1.8]],cam:[14.6,3.9,1.5],to:[14.7,5.6,1.5],v:'walk',
  d:'Đ-01 vẽ đèn gương ở chỗ rửa mặt cạnh WC 01 (nhóm 14) và trong WC 02 (nhóm 4 phía sau), cao +1,8 m, bóng 7 W. Bảng Đ-07 không có dòng nào cho đèn gương.',e:'KT-17 chỉ vẽ một bộ ở cạnh WC 01, không có ở WC 02. Số thứ tự trong Đ-07 nhảy từ 7 sang 10, nên có thể đã mất hai dòng.',
  a:'Bổ sung 2 đèn gương vào Đ-07, và hỏi hai dòng số 8, số 9 là gì.'},
 {lv:2,t:'Đèn LED dây: 25 m không khớp với ô trần',gc:'Một vòng khoảng 14 m. Đ-07: 25 m',den:['F05'],p:[7.1,3.1,3.38],cam:[3.7,4.9,1.6],to:[6.9,2.7,3],v:'walk',
  d:'Đ-01 vẽ hai nét đứt song song quanh ô trần giật cấp phòng khách (nhóm 5), một vòng dài khoảng 14 m. Bảng Đ-07 ghi 25 m.',e:'Nếu đi hai vòng thì khoảng 28 m, cũng không khớp. Đ-01 và Đ-07 không ghi công suất hay bộ nguồn.',
  a:'Đi một hay hai vòng, còn chỗ nào khác dùng LED dây, công suất mỗi mét và chỗ đặt bộ nguồn.'},
 {lv:2,t:'Số mặt công tắc không khớp',gc:'Đ-01: 15 bộ. Đ-07: 21 mặt',den:[],an:1,p:[14.12,5.1,1.3],m:Object.keys(CONGTAC).filter(k=>k!='S05').map(k=>{const [,[x,y],[a,b]]=CONGTAC[k];return[x+a*.05,y+b*.05,1.3]}),cam:null,v:'plan',
  d:'Đ-01 có 15 bộ. Loại thường: một bộ 1 phím, hai bộ 2 phím, hai bộ 3 phím, hai bộ 4 phím. Loại đảo chiều: hai bộ 1 phím, sáu bộ 2 phím. Đ-07 ghi 21 mặt: loại thường 3, 4, 4 mặt cho 1, 2, 3 phím và không có loại 4 phím, loại đảo chiều 2 và 8 mặt.',e:'Bộ cạnh giường ở phòng hai giường vẽ hai phím nhưng chỉ ghi số 16.',
  a:'Đếm lại theo Đ-01 trước khi mua, và hỏi các mặt dư dùng ở đâu.'},
 {lv:2,t:'Nền sảnh: bản vẽ là đá tự nhiên, ảnh là gạch hoa văn',gc:'KT-18: đá tự nhiên. Ảnh: gạch hoa văn',p:[1.5,4.2,-.02],cam:[-4.6,3.6,2.6],to:[1.6,4.2,.2],v:'all',
  d:'KT-18 ký hiệu sảnh và bậc cấp ốp đá tự nhiên. Ảnh phối cảnh nhìn từ trên lại vẽ nền sảnh lát gạch hoa văn be và ghi, còn bậc cấp là đá tối màu.',e:'Mô hình đang theo bản vẽ, dùng đá granite ghi đậm.',
  a:'Chọn đá hay gạch hoa văn cho nền sảnh. Loại nào cũng nên có mặt nhám vì sảnh hở, dễ ướt khi mưa.'}
);
const WHEN=[['Trước khi làm móng, nền',[3,4,5,12,16,17,18]],['Trước khi xây tường, làm mái',[1,2,9,10,14,19,20,22]],['Trước khi đi điện, đặt cửa, lát ốp',[6,7,8,11,21,23,24,25,26,27,28,29]],['Phần ngoài nhà',[13,15]]];

// phần nhà. r: khung trên mặt bằng [x1,x2,y1,y2]; room: thứ tự trong ROOMS
const PARTS={
 mong:{n:'Móng và nền',go:['struct',[-5,-14,5],[13,2.9,-.8]],t:'Thép móng, dầm móng, móng tường trong bảng KC.03 và KC.13 cộng lại 2.183 kg, chưa tính hao hụt và bể tự hoại.',q:[3,4,5,16,17,18,12]},
 khung:{n:'Cột, dầm, sàn mái, tường',go:['struct',[-3,-17,11],[15,2.9,1.4]],t:'Thép cột, dầm mái, sàn mái, giằng mái cộng lại 3.862 kg: cột 566, dầm mái 1.483, sàn mái 1.684, giằng 129. Chưa tính hao hụt và lanh tô.',q:[20,3,2,12]},
 mai:{n:'Mái ngói',go:['all',[-8,-16,13],[13,2.9,4]],t:'Hai mái dốc lệch nhau, mái trước cao +5,750, mái sau +6,350 theo mặt cắt. Phần mái kính và rãnh nước nằm ở giữa.',q:[1,2,19,22,9,14]},
 nuoc:{n:'Cấp nước, thoát nước',go:['mep',[1,-19,12],[16,2.9,0]],t:'Nâu là thoát xí, xanh lá là thoát ra đường, xanh ngọc là nước mưa, xanh dương là nước cấp.',q:[4,5,2,9,10]},
 dien:{n:'Điện',go:['plan'],t:'Mô hình có đèn, quạt và công tắc theo Đ-01, bật tắt được ở tab Đèn. Dây, ổ cắm và tủ điện chưa dựng.',q:[7,21,24,25,26,27,28]},
 cua:{n:'Cửa và kính',go:['all',[-13,-9,5],[4,2.9,1.6]],t:'Bấm từng cửa trên mô hình để xem mã và kích thước theo bản vẽ.',q:[6,8,23]},
 hoan:{n:'Gạch, đá, trần, sơn',go:['plan'],t:'Vật liệu hoàn thiện theo bản vẽ kiến trúc và ảnh phối cảnh.',q:[11,15,29]},
 r0:{r:[0,3.2,2.7,5.8],q:[11,29,25]},
 r1:{r:[0,3.2,0,2.7],q:[]},
 r2:{r:[3.2,7.9,0,5.8],q:[11,16,22,24,27]},
 r3:{r:[7.9,11.85,0,5.8],q:[7,2,21,24]},
 r4:{r:[11.85,14,4.1,5.8],q:[4,11,26]},
 r5:{r:[11.85,15.4,0,4.1],q:[23,9,25]},
 r6:{r:[15.4,19.25,1.4,5.8],q:[8]},
 r7:{r:[19.25,22.65,1.4,5.8],q:[6,10,14]},
 r8:{r:[22.65,29.1,2.7,5.8],q:[11],m:['Cửa kính D4 nhìn về Tây Nam, nhận nắng chiều muộn. Xem tab Nắng.']},
 r9:{r:[24.4,27.6,1.2,2.7],q:[11,26]},
 r10:{r:[15.4,26.6,0,1.4],q:[],m:['Hành lang không có cửa sổ, nên ban ngày sáng chủ yếu nhờ sân trong và cửa D3.']},
 r11:{r:[27.6,29.1,0,2.7],q:[11,25]},
 r12:{r:[29.1,32.2,0,5.8],q:[3,4,5]},
 r13:{r:[-13.4,-1.1,0,5.8],q:[13,15]}
};
for(const k in PARTS)if(/^r\d/.test(k)){const i=+k.slice(1);Object.assign(PARTS[k],{n:ROOMS[i][0],room:i,t:(ROOMS[i][3]+' m². '+ROOMS[i][4])})}
