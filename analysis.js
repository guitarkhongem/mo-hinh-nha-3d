// Phần đối chiếu gắn với mô hình: câu hỏi bổ sung, từng phần nhà.
ASK.push(
 {lv:1,t:'Nền nhà chưa rõ mấy lớp, dày bao nhiêu',p:[5.6,2.1,-.1],cam:[5.6,-6.5,1.6],to:[5.6,2.9,-.1],v:'cut',
  d:'KT-08 không ghi chiều dày và mác của bê tông lót nền, trong khi KT-15, KT-16 ghi nền vệ sinh dày 100, mác 100. Cát tôn nền ghi dày 10 mm, có thể nhầm đơn vị.',e:'',
  a:'Ghi đủ các lớp nền, chiều dày, mác bê tông và cách đầm chặt.',s:'KT-08, KT-15, KT-16'},
 {lv:1,t:'Chưa thấy kết quả khảo sát đất nền',p:[3.2,0,-1.2],cam:[-4,-9,3],to:[5,2,-1],v:'struct',
  d:'KC.05 tính móng với giả thiết đất chịu được 1,8 kg/cm². Trong hồ sơ không có kết quả khảo sát để xác nhận con số này.',e:'',
  a:'Kỹ sư kiểm tra đất tại hố móng đầu tiên và ghi vào biên bản nghiệm thu.',s:'KC.05'},
 {lv:1,t:'Bê tông lót và móng tường ghi nhiều mác khác nhau',p:[11.85,0,-1.3],cam:[8,-9,2],to:[12,2,-1],v:'struct',
  d:'KC.01 có chỗ ghi bê tông lót mác 75 dày 50 mm, có chỗ ghi mác 100. KC.04 vẽ dày 100 mm. Móng tường ghi mác 75 ở KC.09.',e:'',
  a:'Chốt một loại bê tông lót và một mác cho móng tường.',s:'KC.01, KC.04, KC.09'},
 {lv:1,t:'Khung kèo mái chưa có trong bản kết cấu',p:[4.6,1.2,4.9],cam:[-4,-10,9],to:[6,2.9,4],v:'all',
  d:'Bản kết cấu chỉ có giằng mái, không có tờ bố trí kèo và cách neo.',e:'Vì vậy mô hình không dựng kèo.',
  a:'Bổ sung bản vẽ kèo, li tô, cách neo vào giằng và để kỹ sư duyệt.',s:'KC.20, KC.21'},
 {lv:1,t:'Thép giằng mái ghi hai cỡ',p:[15.4,2.9,3.9],cam:[8,-11,9],to:[16,2.9,2.5],v:'struct',
  d:'Giằng GT-1, GT-2 ở KC.21 ghi 2Ø8 trên mặt cắt nhưng Ø10 trong bảng thép.',e:'',
  a:'Xác nhận cỡ thép đúng và sửa chỗ lệch ở KC.21.',s:'KC.21'},
 {lv:1,t:'Tổng công suất và áp tô mát không khớp',p:null,cam:null,v:'all',
  d:'Các nhánh trên Đ-03 cộng lại là 15,9 kW, trong khi bảng ghi 14,0 kW, và chưa có bếp từ. Đ-03 và bảng vật tư Đ-07 cũng khác nhau: áp tô mát tổng 16 kA và 10 kA, loại 20 A là 9 cái và 14 cái, nhánh dự phòng 1 cực và 2 cực, chống giật bình nóng lạnh RCBO và RCCB.',e:'Điểm này là sơ đồ điện nên không ghim lên mô hình.',
  a:'Tính lại công suất khi có bếp từ, rồi thống nhất Đ-03 với Đ-07 trước khi mua tủ điện.',s:'Đ-03, Đ-07'},
 {lv:1,t:'Sàn dưới mái ngói đã bị bỏ lớp chống thấm',p:[6,3.2,3.7],cam:[5.5,-7,7],to:[6,3.1,3.8],v:'tank',
  d:'KT-08 bản cũ có ba lớp chống thấm cho sàn bê tông dưới mái ngói. Bản cuối cùng không còn. Sàn lộ thiên ở trục 4–5 vẫn có ba lớp.',e:'',
  a:'Hỏi vì sao bỏ, và khi ngói dột thì nước đi đâu.',s:'KT-08 bản cũ và bản cuối'},
 {lv:2,t:'Khung mái kính sân trong đổi vật liệu',p:[13.6,2.2,5],cam:[8.5,-7,11],to:[13.6,2.3,4.9],v:'all',
  d:'Bản vẽ cuối ghi kính dán 12 mm, khung thép hộp 30 × 60 × 1,4 (bản cũ là inox) và chưa ghi cách chống gỉ.',e:'Kính dán khi vỡ vẫn giữ mảnh lại, nên loại kính ở trên đầu người cần chốt rõ.',
  a:'Chốt loại kính, khung và cách chống gỉ.',s:'KT-13'}
);
const WHEN=[['Trước khi làm móng, nền',[3,4,5,12,16,17,18]],['Trước khi xây tường, làm mái',[1,2,9,10,14,19,20,22]],['Trước khi đi điện, đặt cửa, lát ốp',[6,7,8,11,21,23]],['Phần ngoài nhà',[13,15]]];

// phần nhà. r: khung trên mặt bằng [x1,x2,y1,y2]; room: thứ tự trong ROOMS
const PARTS={
 mong:{n:'Móng và nền',go:['struct',[-5,-14,5],[13,2.9,-.8]],t:'Thép móng, dầm móng, móng tường trong bảng KC.03 và KC.13 cộng lại 2.183 kg, chưa tính hao hụt và bể tự hoại.',q:[3,4,5,16,17,18,12],s:'KT-08; KC.01 đến KC.06, KC.09 đến KC.13'},
 khung:{n:'Cột, dầm, sàn mái, tường',go:['struct',[-3,-17,11],[15,2.9,1.4]],t:'Thép cột, dầm mái, sàn mái, giằng mái cộng lại 3.862 kg: cột 566, dầm mái 1.483, sàn mái 1.684, giằng 129. Chưa tính hao hụt và lanh tô.',q:[20,3,2,12],s:'KC.07, KC.08, KC.14 đến KC.21'},
 mai:{n:'Mái ngói',go:['all',[-8,-16,13],[13,2.9,4]],t:'Hai mái dốc lệch nhau, mái trước cao +5,750, mái sau +6,350 theo mặt cắt. Phần mái kính và rãnh nước nằm ở giữa.',q:[1,2,19,22,9,14],s:'KT-02, KT-04, KT-06, KT-09, KT-11; KC.20, KC.21'},
 nuoc:{n:'Cấp nước, thoát nước',go:['mep',[1,-19,12],[16,2.9,0]],t:'Nâu là thoát xí, xanh lá là thoát ra đường, xanh ngọc là nước mưa, xanh dương là nước cấp.',q:[4,5,2,9,10],s:'N-02, N-03, N-04, N-09'},
 dien:{n:'Điện',go:['plan'],t:'Mô hình chưa dựng dây và thiết bị điện, nên phần này chỉ có nội dung đối chiếu.',q:[7,21],s:'Đ-02, Đ-03, Đ-07'},
 cua:{n:'Cửa và kính',go:['all',[-13,-9,5],[4,2.9,1.6]],t:'Bấm từng cửa trên mô hình để xem mã và kích thước theo bản vẽ.',q:[6,8,23],s:'KT-13, KT-19 đến KT-24'},
 hoan:{n:'Gạch, đá, trần, sơn',go:['plan'],t:'Vật liệu hoàn thiện theo bản vẽ kiến trúc và ảnh phối cảnh.',q:[11,15],s:'KT-08, KT-15 đến KT-18'},
 r0:{r:[0,3.2,2.7,5.8],q:[11],s:'KT-05, KT-14, KT-20'},
 r1:{r:[0,3.2,0,2.7],q:[],s:'KT-05, KT-23'},
 r2:{r:[3.2,7.9,0,5.8],q:[11,16,22],s:'KT-03, KT-17, KT-18'},
 r3:{r:[7.9,11.85,0,5.8],q:[7,2,21],s:'KT-03, KT-18; Đ-02, Đ-03'},
 r4:{r:[11.85,14,4.1,5.8],q:[4,11],s:'KT-15, KT-16; N-03'},
 r5:{r:[11.85,15.4,0,4.1],q:[23,9],s:'KT-09, KT-13'},
 r6:{r:[15.4,19.25,1.4,5.8],q:[8],s:'KT-03, KT-09, KT-19'},
 r7:{r:[19.25,22.65,1.4,5.8],q:[6,10,14],s:'KT-12, KT-19, KT-24'},
 r8:{r:[22.65,29.1,2.7,5.8],q:[11],s:'KT-03, KT-22',m:['Cửa kính D4 nhìn về Tây Nam, nhận nắng chiều muộn. Xem tab Nắng.']},
 r9:{r:[24.4,27.6,1.2,2.7],q:[11],s:'KT-15, KT-16, KT-23'},
 r10:{r:[15.4,26.6,0,1.4],q:[],s:'KT-03, KT-21',m:['Hành lang không có cửa sổ, nên ban ngày sáng chủ yếu nhờ sân trong và cửa D3.']},
 r11:{r:[27.6,29.1,0,2.7],q:[11],s:'KT-03'},
 r12:{r:[29.1,32.2,0,5.8],q:[3,4,5],s:'KT-01, KT-03, KT-06; KC.03, KC.09; N-03, N-09'},
 r13:{r:[-13.4,-1.1,0,5.8],q:[13,15],s:'Ba ảnh phối cảnh'}
};
for(const k in PARTS)if(/^r\d/.test(k)){const i=+k.slice(1);Object.assign(PARTS[k],{n:ROOMS[i][0],room:i,t:(ROOMS[i][3]+' m². '+ROOMS[i][4])})}
