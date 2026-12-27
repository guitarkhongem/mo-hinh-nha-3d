// Vật liệu hoàn thiện: bản kê (VLIEU) và vân bề mặt vẽ bằng máy (VAN). Không dùng ảnh của hãng nào.
// st: 'dung' đúng loại ghi trong hồ sơ, 'gan' mẫu có thật nhưng do trang này chọn, 'gia' giả định, 'chon' chủ nhà chọn.
// bv: bản vẽ ghi gì; dung: mô hình đang dựng gì; hoi: việc cần chốt.
const VLST={dung:'Đúng loại trong hồ sơ',gan:'Mẫu gần giống',gia:'Giả định',chon:'Chủ nhà chọn'};
const VLIEU={
ngoi:{g:'Ngoài nhà',n:'Ngói lợp mái',st:'gan',van:'ngoi',s:['KT-05'],go:['all',[-6,-9,10],[6,2.9,4.6]],
 bv:'KT-05 vẽ ngói phẳng, mạch so le.',
 dung:'Màu xanh tím than, viên 300 × 410 mm, mỗi hàng lộ ra 330 mm. Mẫu lấy theo: Amado 6873 phẳng lõm. Trang bán 6873 không ghi cỡ viên, nên cỡ lấy từ ngói phẳng Amado 6893 cùng hãng.',
 hoi:'Màu tím than chọn cho giống ảnh phối cảnh. Dòng phẳng lõm còn có đỏ 6872, xanh rêu 6875, nâu cà phê 6876, xanh coban 6878. Cần chốt hãng và mã.',
 w:[['Amado 6873 phẳng lõm','https://tongkhothepngoinghean.vn/ngoi-phang-lom-trang-men-cao-cap-mau-xanh-tim-than'],['Cỡ viên Amado 6893','https://davannam.vn/san-pham/ngoi-phang-amado-6893-tim-than']]},
sonbe:{g:'Ngoài nhà',n:'Sơn mặt tiền',st:'gia',mau:'#eadcbd',s:['KT-05'],go:['all',[-6.5,1.2,2.2],[1,3,1.5]],
 bv:'KT-05 ghi tường trước màu vàng be, theo ảnh phối cảnh.',
 dung:'Màu be nhạt ước lượng bằng mắt.',hoi:'Bản vẽ không ghi mã màu, nên cần chọn trên bảng màu giấy của hãng sơn và sơn thử một mảng.',
 w:[['Các nhóm màu Kova ngoài trời','https://khoilapphuong.vn/mau-son-kova-ngoai-troi/']]},
songhi:{g:'Ngoài nhà',n:'Sơn tường biên',st:'gia',van:'songhi',s:['KT-05'],go:['all',[-4,-19,6],[12,1,2]],
 bv:'KT-05 ghi màu ghi. Ảnh phối cảnh cho thấy bề mặt loang như bê tông.',
 dung:'Màu ghi đậm có vân loang như ảnh.',hoi:'Sơn ghi thường sẽ phẳng một màu. Muốn loang như ảnh thì phải chọn sơn hiệu ứng bê tông, hỏi riêng. Mã ghi đậm có thể xem: Kova KV 600 T.',
 w:[['Các mã ghi của Kova','https://thosonnhadep.net/ma-mau-son-nha-ghi-sang-ghi-dam-la-bao-nhieu/']]},
the:{g:'Ngoài nhà',n:'Gạch thẻ ốp đầu tường biên',st:'gia',van:'the',s:['KT-05'],go:['all',[-3.6,2.9,1.9],[-.1,.8,1],1],
 bv:'KT-05 vẽ ốp gạch màu ghi ở đầu hai tường biên, cao đến +2,00.',dung:'Gạch thẻ ghi 60 × 240 mm. Cỡ và mẫu tự đặt. Khi bấm xem, lớp cổng và sân trước được tắt đi cho dễ nhìn.',hoi:'Chốt mẫu gạch.',w:[]},
granit:{g:'Ngoài nhà',n:'Đá bậc cấp và nền sảnh',st:'gia',van:'granit',s:['KT-18','KT-14'],go:['all',[-5,2.2,2.2],[1.2,4.3,0]],
 bv:'KT-18 ghi đá tự nhiên cho sảnh, bậc cấp. KT-14 vẽ mũi bậc nhô 50 mm.',
 dung:'Granite ghi đậm có hạt, theo màu bậc cấp trong ảnh.',hoi:'Ảnh phối cảnh lại vẽ nền sảnh lát gạch hoa văn be và ghi, khác bản vẽ. Chọn một trong hai. Nên lấy đá mặt nhám ở bậc ngoài trời.',w:[]},
gachsanh:{g:'Ngoài nhà',n:'Mảng ốp trang trí ở sảnh',st:'chon',van:'xanh',s:['KT-14','KT-09'],go:['all',[-3.6,2.9,1.9],[1.8,5.7,1.3]],
 bv:'KT-14 và KT-09 vẽ một mảng vòm rộng 1,8 m, cao 2,8 m trên tường trục B, không ghi vật liệu.',dung:'Gạch men xanh lá nhỏ, theo ảnh phối cảnh.',hoi:'Chọn mẫu gạch hoặc giữ sơn.',w:[]},
gach1000:{g:'Nền nhà',n:'Gạch phòng thờ, khách, bếp',st:'gia',van:'gach1000',s:['KT-18'],go:['walk',[4,5,1.6],[9,2.2,.2]],
 bv:'KT-18 ghi 1000 × 1000, viên đầu tiên đặt ở góc trục 2 với trục B. KT-08 lại ghi 800 × 800.',
 dung:'Cỡ và cách chia viên đúng theo KT-18. Màu kem nhạt, vân đá mờ là giả định.',
 hoi:'Chọn mẫu gạch. Viglacera có cỡ này, ví dụ mã SH25-P101001, nhưng trang bán không ghi màu nên phải xem mẫu thật.',
 w:[['Gạch Viglacera 100 × 100','https://noithathungphat24h.com/gach-viglacera-100x100']]},
go:{g:'Nền nhà',n:'Gạch vân gỗ phòng ngủ, hành lang',st:'gan',van:'go',s:['KT-18'],go:['walk',[23.8,3.1,1.6],[27.5,4.2,.1]],
 bv:'KT-18 ghi gạch giả gỗ 600 × 1200, cạnh dài chạy dọc nhà, viên đầu đặt ở góc cửa từng phòng.',
 dung:'Cỡ và cách chia viên đúng theo KT-18. Màu gỗ sồi ấm, men mờ, mẫu lấy theo Taicera G12L32JF-CA.',hoi:'Mẫu Taicera là ví dụ có thật đúng cỡ, không có trong hồ sơ. Cần chọn hãng và mã.',
 w:[['Taicera G12L32JF-CA','https://khogachlat.com/san-pham/gach-60x120-ma-g12l32jf-ca-oak'],['Màu đậm hơn: G12L04JF-CA','https://taiceravn.com/san-pham/gach-taicera-g12l04jf-ca-60x120-oak-carving/']]},
wcnen:{g:'Nền nhà',n:'Gạch nền WC, khu giặt, sân sau',st:'gan',van:'wcnen',s:['KT-18','KT-15','KT-16'],go:['walk',[24.9,2.2,1.6],[26.6,1.9,.1]],
 bv:'KT-18 ghi gạch chống trơn 400 × 800, cạnh dài chạy ngang nhà.',
 dung:'400 × 800 theo KT-18. Màu xám vân cát, men mờ nhám, mẫu lấy theo Viglacera CL2-GM4801.',hoi:'Chốt cỡ gạch và mã. Hỏi nơi bán chỉ số chống trơn (R10 trở lên) vì trang bán chỉ ghi chung là chống trơn.',
 w:[['Viglacera CL2-GM4801','https://ducvietceramic.com/products/gach-op-lat-40x80-viglacera-cl2-gm4801']]},
wcvach:{g:'Tường, trần',n:'Gạch ốp tường WC',st:'gan',van:'wcvach',s:['KT-15','KT-16'],go:['walk',[24.85,2.2,1.6],[27.2,1.7,1.1]],
 bv:'KT-15, KT-16 vẽ gạch 400 × 800 nằm ngang, ốp lên tới trần.',
 dung:'Đúng cỡ và hướng ốp. Màu xám nhạt vân cát, mẫu lấy theo Viglacera CL3-GM4801.',hoi:'Chọn mẫu gạch.',
 w:[['Viglacera CL3-GM4801','https://ducvietceramic.com/products/gach-op-lat-40x80-viglacera-cl3-gm4801']]},
kimsa:{g:'Nền nhà',n:'Đá mặt bếp, ốp bếp, ngạch cửa',st:'gan',van:'kimsa',s:['KT-18'],go:['walk',[9.4,2.5,1.6],[10.6,.3,1]],
 bv:'KT-18 vẽ ngạch cửa bằng đá tự nhiên.',
 dung:'Đá Kim Sa (Black Galaxy, Ấn Độ): nền đen, chấm vàng đồng.',hoi:'Kim Sa có loại hạt to và hạt nhỏ, xem tấm thật trước khi cắt.',
 w:[['Đá Black Galaxy','https://stonegalleria.in/black-galaxy-granite/']]},
santrong:{g:'Nền nhà',n:'Đá lát sân trong',st:'chon',van:'dasan',s:['KT-18'],go:['walk',[11.4,3.2,1.6],[14.2,1.8,.1]],
 bv:'KT-18 ghi ốp đá, mẫu mã do chủ đầu tư chọn.',dung:'Đá ghi be mặt nhám 300 × 600, chỉ để tạm.',hoi:'Bạn chọn loại đá. Chỗ này có cây và nước tưới nên cần mặt nhám.',w:[]},
datuong:{g:'Tường, trần',n:'Đá ốp tường sân trong',st:'chon',van:'datuong',s:['KT-10'],go:['walk',[11.5,2.9,1.6],[14,.1,1.5]],
 bv:'Không tờ nào vẽ rõ mảng ốp.',dung:'Đá thanh ghép màu ghi be trên tường trục A, chỉ để tạm.',hoi:'Bạn chọn loại đá và mảng tường nào được ốp.',w:[]},
sontrong:{g:'Tường, trần',n:'Sơn trong nhà',st:'gia',mau:'#f3e9d6',s:['KT-08'],go:['walk',[4,5,1.6],[7.5,2,1.3]],
 bv:'Không ghi mã màu trong nhà.',dung:'Kem ấm, theo ảnh render phòng khách bạn đã xem.',hoi:'Chọn mã màu.',w:[]},
tran:{g:'Tường, trần',n:'Trần thạch cao',st:'dung',mau:'#fbfaf5',s:['KT-17'],go:['walk',[3.7,5.2,1.5],[7,2,3.1]],
 bv:'KT-17: trần +3,30, ô giật cấp phòng khách 2,9 × 3,6 m lên +3,45, WC +2,80.',dung:'Đúng cao độ và ô giật cấp. Dải đèn hắt quanh ô vẽ theo nét đứt trên KT-17.',hoi:'',w:[]},
lamsong:{g:'Tường, trần',n:'Trần lam sóng ở sảnh, phòng thờ',st:'gan',van:'lamsong',s:['KT-17','KT-09'],go:['walk',[2.8,2.1,1.5],[.6,1,2.6]],
 bv:'KT-17: trần phòng thờ +2,80. KT-09 vẽ trần sảnh dốc theo mái rồi hạ thấp dần về cửa.',
 dung:'Tấm 4 sóng thấp, rộng 150 mm, màu gỗ.',hoi:'Chọn màu gỗ và loại sóng. Kích thước này là cỡ phổ biến, mỗi hãng lệch một chút.',
 w:[['Cỡ tấm lam sóng','https://tongkhovatlieuxaydung.com/tin-tuc/kich-thuoc-tam-nhua-op-tuong-nano/']]},
nano:{g:'Tường, trần',n:'Trần WC',st:'gan',van:'nano',s:['KT-17'],go:['walk',[26.3,2.4,1.4],[25,1.6,2.7]],
 bv:'KT-17 ghi trần chống ẩm ở +2,80.',dung:'Tấm phẳng trắng rộng 400 mm.',hoi:'',
 w:[['Cỡ tấm nano phẳng','https://tongkhovatlieuxaydung.com/tin-tuc/kich-thuoc-tam-nhua-op-tuong-nano/']]},
nhom:{g:'Cửa',n:'Cửa nhôm kính',st:'gan',van:'vango',s:['KT-20','KT-22','KT-23','KT-24'],go:['all',[-3.8,3,1.9],[3.2,4.1,1.5]],
 bv:'KT-20 đến KT-24 cho kích thước và cách mở.',dung:'Khung dày 55 mm theo hệ 55, màu vân gỗ nâu như ảnh phối cảnh.',
 hoi:'Chốt màu: Xingfa có trắng sứ, nâu cà phê, ghi, đen và vân gỗ. Hỏi giá màu vân gỗ, vì nhiều nơi tính riêng.',
 w:[['Các màu nhôm Xingfa','https://asnwindoor.com/bang-mau-nhom-xingfa-nhap-khau/']]},
cuago:{g:'Cửa',n:'Cửa phòng, cửa WC',st:'gia',van:'composite',s:['KT-20','KT-21'],go:['walk',[17.6,3.9,1.6],[15.9,1.4,1.2]],
 bv:'KT-20, KT-21 ghi cửa composite, đầu cửa bo cong.',dung:'Cánh phẳng dày 40 mm, vân gỗ nâu đỏ.',hoi:'Chọn màu vân. Hỏi xưởng có làm được đầu cửa bo cong không.',w:[]},
xi:{g:'Thiết bị',n:'Bồn cầu',st:'dung',mau:'#f7f7f4',s:['KT-15','KT-16'],go:['walk',[25,2.35,1.5],[26.1,1.5,.3]],
 bv:'KT-15, KT-16 cho vị trí.',dung:'Viglacera V38M một khối màu trắng, dựng đúng khối 700 × 390 × 730 mm. Đường cong thân bồn chỉ gần đúng.',hoi:'',
 w:[['Viglacera V38M','https://www.tdm.vn/bon-cau-viglacera-v38m-xa-xoay.html']]},
lavabo:{g:'Thiết bị',n:'Tủ chậu rửa mặt',st:'dung',mau:'#4b4e52',s:['KT-15','KT-16'],go:['walk',[14.6,4,1.5],[14.7,5.6,.9]],
 bv:'KT-15, KT-16 cho vị trí.',dung:'Viglacera CB70: chậu sứ 610 × 460 × 180 mm, tủ PVC đen xám 525 × 420 × 400 mm. Gương 600 × 700 là giả định.',
 hoi:'KT-15 vẽ bàn lavabo dài hết ô, còn bộ CB70 chỉ rộng 610 mm. Chốt làm bàn đá hay treo tủ có sẵn.',
 w:[['Viglacera CB70','https://vattuhoanthien.com/san-pham/bo-tu-chau-lavabo-viglacera-cb70-8128.html']]},
nong:{g:'Thiết bị',n:'Bình nóng lạnh, sen tắm',st:'gan',mau:'#f4f5f5',s:['KT-15','KT-16'],go:['walk',[25.4,2.3,1.5],[27.4,1.7,1.9]],
 bv:'Bản vẽ kiến trúc không ghi cỡ bình.',dung:'Ferroli MIDO-DE 20 lít. Không tìm được bảng kích thước, nên khối bình 400 × 400 × 300 mm và chỗ treo là ước lượng.',hoi:'',
 w:[['Ferroli MIDO-DE 20 lít','https://havietpro.vn/binh-nong-lanh-gian-tiep-ferroli-20-lit-2500w-mido-de.html']]},
den:{g:'Thiết bị',n:'Đèn, quạt trần, công tắc',st:'gia',mau:'#eef5ff',s:['Đ-01','KT-17','Đ-07'],go:['walk',[4,4.9,1.4],[9.8,2.6,2.7]],
 bv:'Đ-01 và KT-17 đặt 60 đèn rọi âm trần 9 W ánh sáng trắng, khớp số lượng ở Đ-07. Ngoài ra có 2 đèn chùm kèm quạt trần, 4 đèn tường, 2 đèn gương, 2 đèn sưởi, 2 quạt thông gió.',dung:'Vị trí, nhóm và công tắc theo Đ-01, cao độ theo KT-17. Kiểu dáng đèn, quạt là giả định vì không có hãng, mã. Bật tắt từng nhóm ở tab Đèn.',hoi:'Chọn kiểu đèn và màu ánh sáng. Bản vẽ ghi ánh sáng trắng, phòng ngủ có thể hợp màu ấm hơn.',w:[]},
kesach:{g:'Thiết bị',n:'Kệ sách phòng khách',st:'gia',van:'vango',s:['KT-01','KT-03','KT-17'],go:['walk',[5.55,4.7,1.6],[5.55,.3,1.4]],
 bv:'KT-01 chỉ ghi chữ “kệ sách” và vẽ đường bao dài 4,5 m, sâu 0,5 m. Không có mặt đứng hay chi tiết.',
 dung:'Phần này là đề xuất, theo ảnh render phòng khách. Ván lõi chống ẩm phủ melamine vân gỗ, cùng tông với cửa: đợt và vách 25 mm, cánh 18 mm, hậu 9 mm. Kích thước ở bản vẽ kệ trong tab Cần hỏi.',
 hoi:'Chọn màu ván trên mẫu thật. Khung làm bằng ván dán chống ẩm thì cứng và chịu ẩm tốt hơn ván sợi, giá thường cao hơn.',w:[]},
bon:{g:'Thiết bị',n:'Bồn nước 1,5 m³',st:'gan',mau:'#b9c2c6',s:['N-02','KT-09'],go:['tank'],
 bv:'N-02 đặt bồn nằm trên sàn mái, dưới mái ngói.',dung:'Khối bồn vẫn theo N-02, chưa đổi theo sản phẩm.',
 hoi:'Bồn nằm Sơn Hà 1500 lít cao 1.170 mm kể cả chân, rộng 1.005 mm, dài khoảng 2.070 mm. Khoảng trống dưới mái ở chỗ này chỉ khoảng 1,09 m, nên bồn này không lọt.',
 w:[['Bồn nằm Sơn Hà 1500 lít','https://www.sonha.net.vn/bon-nuoc-son-ha-nam-1500-lit-960.html']]}
};
// ---- vân bề mặt. w, h: cỡ thật của một lần lặp (mét); p: số điểm ảnh
const VAN=(()=>{
 const rng=s=>()=>{s=s*16807%2147483647;return s/2147483647};
 const hex=(h,d)=>{const n=parseInt(h.slice(1),16);return`rgb(${[n>>16,n>>8&255,n&255].map(v=>Math.max(0,Math.min(255,v+d|0))).join()})`};
 // chấm hạt
 const hat=(c,W,H,r,n,cols,a,b)=>{for(let i=0;i<n;i++){c.fillStyle=cols[r()*cols.length|0];const s=a+r()*(b-a);c.fillRect(r()*W,r()*H,s,s)}};
 // vệt loang mềm, lặp liền mép
 const loang=(c,W,H,r,n,cols,a,b)=>{for(let i=0;i<n;i++){const x=r()*W,y=r()*H,s=a+r()*(b-a),k=cols[r()*cols.length|0];for(const dx of[-W,0,W])for(const dy of[-H,0,H]){if(x+dx+s<0||x+dx-s>W||y+dy+s<0||y+dy-s>H)continue;const g=c.createRadialGradient(x+dx,y+dy,0,x+dx,y+dy,s);g.addColorStop(0,k);g.addColorStop(1,k.replace(/[\d.]+\)$/,'0)'));c.fillStyle=g;c.fillRect(x+dx-s,y+dy-s,2*s,2*s)}}};
 // thớ gỗ chạy ngang trong ô x,y,w,h
 const tho=(c,x,y,w,h,r,base,n,al)=>{c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle=hex(base,(r()-.5)*14);c.fillRect(x,y,w,h);
  for(let i=0;i<n;i++){const y0=y+r()*h,am=r()*h*.03,ph=r()*6,fr=1+r()*2;c.strokeStyle=r()<.62?`rgba(60,32,14,${al*(.3+r()*.7)})`:`rgba(255,232,196,${al*.7*r()})`;c.lineWidth=.6+r()*2.2;c.beginPath();for(let k=0;k<=16;k++)c.lineTo(x+w*k/16,y0+Math.sin(ph+k/16*fr*6.28)*am);c.stroke()}
  for(let i=0;i<2;i++){const cx=x+w*(.15+r()*.7),cy=y+h*(.25+r()*.5);for(let k=1;k<6;k++){c.strokeStyle=`rgba(70,38,16,${al*.6})`;c.lineWidth=1;c.beginPath();c.ellipse(cx,cy,w*.035*k,h*.028*k,0,0,6.29);c.stroke()}}c.restore()};
 const doc=(f)=>(c,W,H,r)=>{c.save();c.translate(0,H);c.rotate(-Math.PI/2);f(c,H,W,r);c.restore()};
 const o=(c,W,H,nx,ny,f)=>{for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)f(i*W/nx,j*H/ny,W/nx,H/ny,i,j)};
 const mach=(c,W,H,nx,ny,col,g)=>{c.fillStyle=col;for(let i=0;i<nx;i++){c.fillRect(i*W/nx-g/2,0,g,H);if(!i)c.fillRect(W-g/2,0,g,H)}for(let j=0;j<ny;j++){c.fillRect(0,j*H/ny-g/2,W,g);if(!j)c.fillRect(0,H-g/2,W,g)}};
 const cat=(base,spk)=>(c,W,H,r)=>{c.fillStyle=base;c.fillRect(0,0,W,H);loang(c,W,H,r,26,['rgba(255,255,255,.05)','rgba(50,55,60,.04)'],W*.08,W*.3);hat(c,W,H,r,5200,spk,1,2.4)};
 const D={
 ngoi:{w:.6,h:.66,p:[512,512],f(c,W,H,r){o(c,W,H,2,2,(x,y,w,h,i,j)=>{for(const dx of j?[-W,0]:[0]){const X=x+(j?w/2:0)+dx,k='#333c4c',d=((i+j*2)*37%11)-5;c.fillStyle=hex(k,d);c.fillRect(X,y,w,h);
   let g=c.createLinearGradient(X+w*.2,0,X+w*.8,0);g.addColorStop(0,hex(k,d-15));g.addColorStop(.12,hex(k,d-3));g.addColorStop(.88,hex(k,d+4));g.addColorStop(1,hex(k,d+19));c.fillStyle=g;c.fillRect(X+w*.2,y,w*.6,h);
   c.fillStyle=hex(k,d+17);c.fillRect(X+w*.05,y,w*.03,h);c.fillStyle='#11151d';c.fillRect(X-1.5,y,4,h)}
   g=c.createLinearGradient(0,y,0,y+h*.2);g.addColorStop(0,'rgba(8,10,15,.85)');g.addColorStop(1,'rgba(8,10,15,0)');c.fillStyle=g;c.fillRect(0,y,W,h*.2);c.fillStyle='rgba(150,166,190,.5)';c.fillRect(0,y+h*.955,W,h*.03);c.fillStyle='#0c0f15';c.fillRect(0,y+h*.985,W,h*.015)});var g}},
 songhi:{w:3,h:3,p:[512,512],f(c,W,H,r){c.fillStyle='#7e8183';c.fillRect(0,0,W,H);loang(c,W,H,r,70,['rgba(58,62,66,.10)','rgba(170,172,172,.10)','rgba(95,92,86,.09)'],30,130);hat(c,W,H,r,2600,['rgba(50,52,55,.3)','rgba(190,190,188,.22)'],1,2)}},
 the:{w:.5,h:.28,p:[512,256],f(c,W,H,r){c.fillStyle='#5b5d5f';c.fillRect(0,0,W,H);for(let j=0;j<4;j++)for(let i=-1;i<2;i++){c.fillStyle=hex('#8c8f91',(r()-.5)*26);c.fillRect(i*W/2+(j%2?W/4:0)+4,j*H/4+4,W/2-8,H/4-8)}}},
 granit:{w:1.2,h:1.2,p:[512,512],f(c,W,H,r){c.fillStyle='#5f6264';c.fillRect(0,0,W,H);hat(c,W,H,r,26000,['#2c2e30','#7f8284','#4a4d50','#a2a4a3','#6c6a66'],1,3.4);mach(c,W,H,2,2,'#3b3d3f',2)}},
 xanh:{w:.4,h:.4,p:[256,256],f(c,W,H,r){c.fillStyle='#d6dccf';c.fillRect(0,0,W,H);o(c,W,H,2,8,(x,y,w,h,i,j)=>{for(const dx of j%2?[-W,0]:[0]){c.fillStyle=hex('#2f7463',((i*31+j*17)%23)-11);c.fillRect(x+dx+(j%2?w/2:0)+2,y+2,w-4,h-4)}})}},
 gach1000:{w:2,h:2,p:[1024,1024],f(c,W,H,r){o(c,W,H,2,2,(x,y,w,h)=>{c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle=hex('#ebe4d6',(r()-.5)*4);c.fillRect(x,y,w,h);c.translate(x,y);loang(c,w,h,r,20,['rgba(255,252,244,.16)','rgba(176,162,138,.10)'],60,210);
   for(let i=0;i<7;i++){let a=r()*w,b=r()*h,t=r()*6.28;c.strokeStyle=`rgba(150,132,104,${.08+r()*.16})`;c.lineWidth=.7+r()*1.8;c.beginPath();c.moveTo(a,b);for(let k=0;k<26;k++){t+=(r()-.5)*.7;a+=Math.cos(t)*20;b+=Math.sin(t)*20;c.lineTo(a,b)}c.stroke()}c.restore()});mach(c,W,H,2,2,'#8f8675',3)}},
 go:{w:2.4,h:1.2,p:[1024,512],f(c,W,H,r){o(c,W,H,2,2,(x,y,w,h)=>tho(c,x,y,w,h,r,'#bb9468',130,.26));mach(c,W,H,2,2,'#79593a',2)}},
 wcnen:{w:.8,h:1.6,p:[512,1024],f(c,W,H,r){cat('#8f9293',['#7a7d7f','#a5a7a7','#85888a'])(c,W,H,r);mach(c,W,H,2,2,'#5f6263',3)}},
 wcvach:{w:1.6,h:.8,p:[1024,512],f(c,W,H,r){cat('#cfd0cd',['#bfc0bd','#dcdcd8','#c6c7c4'])(c,W,H,r);mach(c,W,H,2,2,'#a3a5a3',3)}},
 kimsa:{w:.8,h:.8,p:[512,512],f(c,W,H,r){c.fillStyle='#131416';c.fillRect(0,0,W,H);hat(c,W,H,r,3800,['#23252a','#1b1c1f','#2c2e33'],1,3);hat(c,W,H,r,900,['#b08a4c','#8c6a3a','#d1b071','#6d5a40'],1,2.6)}},
 dasan:{w:1.2,h:.6,p:[512,256],f(c,W,H,r){o(c,W,H,2,2,(x,y,w,h)=>{c.fillStyle=hex('#a39c8c',(r()-.5)*22);c.fillRect(x,y,w,h)});loang(c,W,H,r,24,['rgba(255,250,235,.12)','rgba(60,54,44,.12)'],20,80);hat(c,W,H,r,7000,['#8a8474','#b8b1a1','#79746a'],1,2.6);mach(c,W,H,2,2,'#6c675c',2.5)}},
 datuong:{w:1.2,h:.6,p:[512,256],f(c,W,H,r){c.fillStyle='#3f3c37';c.fillRect(0,0,W,H);for(let j=0;j<12;j++){const h=H/12;let x=0;while(x<W-8){const w=Math.min(W-x,50+r()*120);c.fillStyle=hex('#9b9385',(r()-.5)*56);c.fillRect(x,j*h,w-1.5,h-1.5);c.fillStyle='rgba(255,255,255,.12)';c.fillRect(x,j*h,w-1.5,3);x+=w}}hat(c,W,H,r,3000,['rgba(40,36,30,.3)','rgba(230,222,205,.25)'],1,2.4)}},
 lamsong:{w:1.2,h:.3,p:[512,256],f(c,W,H,r){tho(c,0,0,W,H,r,'#a8744a',150,.2);for(let i=0;i<8;i++){const h=H/8,g=c.createLinearGradient(0,i*h,0,(i+1)*h);g.addColorStop(0,'rgba(30,14,5,.75)');g.addColorStop(.22,'rgba(30,14,5,0)');g.addColorStop(.5,'rgba(255,225,190,.22)');g.addColorStop(.8,'rgba(30,14,5,0)');g.addColorStop(1,'rgba(30,14,5,.6)');c.fillStyle=g;c.fillRect(0,i*h,W,h)}}},
 nano:{w:.8,h:.8,p:[256,256],f(c,W,H,r){c.fillStyle='#f3f4f2';c.fillRect(0,0,W,H);c.fillStyle='#c9cccb';for(const y of[0,128,255])c.fillRect(0,y,W,1.5)}},
 vango:{w:.5,h:2,p:[256,512],f:doc((c,W,H,r)=>tho(c,0,0,W,H,r,'#6f4227',90,.34))},
 composite:{w:.9,h:2.4,p:[256,512],f:doc((c,W,H,r)=>tho(c,0,0,W,H,r,'#7c4c2e',120,.36))}
 };
 const C={};return k=>{if(C[k])return C[k];const d=D[k],c=document.createElement('canvas');[c.width,c.height]=d.p;d.f(c.getContext('2d'),c.width,c.height,rng(k.length*7919+k.charCodeAt(0)*131));return C[k]={c,w:d.w,h:d.h}};
})();
