{
const $=s=>document.querySelector(s),css=v=>{const d=document.createElement('i');d.style.color=`var(${v})`;document.body.append(d);const c=getComputedStyle(d).color;d.remove();return c};
const hint=$('#hint'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const store={get(){try{return JSON.parse(localStorage.getItem('nha-da-hoi')||'[]')}catch{return[]}},set(v){try{localStorage.setItem('nha-da-hoi',JSON.stringify(v))}catch{}}};
let done=store.get(),sel=-1,R=null,live=false;

// ---------- bảng bên
const TABS=[['part','Đối chiếu'],['mat','Vật liệu'],['check','Kiểm tra'],['ask','Cần hỏi'],['den','Đèn'],['layer','Lớp, cắt'],['sun','Nắng']];
$('#tabs').innerHTML=TABS.map(t=>`<button role="tab" id="b-${t[0]}" data-t="${t[0]}">${t[1]}</button>`).join('');
const tab=k=>{TABS.forEach(([t])=>{$('#t-'+t).hidden=t!=k;$('#b-'+t).setAttribute('aria-selected',t==k)});cur=k;if(k!='ask'&&sel>=0){sel=-1;drawAsk();R&&R.pins()}k!='part'&&R&&R.mark('');k=='part'&&R&&R.mark(part);if(k!='check'&&ck>=0){ck=-1;drawCheck();R&&R.checks()}R&&R.tab(k)};let cur='part',part='',ck=-1;
$('#tabs').onclick=e=>e.target.dataset.t&&tab(e.target.dataset.t);
// ---------- kéo giãn, ẩn hiện bảng bên
const side=(()=>{const B=document.body,g=$('#grip'),btn=$('#full'),low=matchMedia('(max-width:860px)'),KEY='nha-bang';
 let z={};try{z=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
 const show=v=>{B.classList.toggle('full',!v);btn.textContent=v?'Ẩn bảng':'Hiện bảng';btn.setAttribute('aria-expanded',v)};
 const now=()=>{const r=$('#side').getBoundingClientRect();return low.matches?r.height/innerHeight*100:r.width/innerWidth*100};
 const put=()=>{z.w?B.style.setProperty('--pw',z.w+'vw'):B.style.removeProperty('--pw');z.h?B.style.setProperty('--ph',z.h+'%'):B.style.removeProperty('--ph');g.setAttribute('aria-orientation',low.matches?'horizontal':'vertical');g.setAttribute('aria-valuenow',Math.round(now()))};
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(z))}catch{}};
 // p: phần trăm màn hình dành cho bảng; kéo nhỏ hơn mức tối thiểu thì ẩn hẳn
 const size=p=>{const all=low.matches?innerHeight:innerWidth,min=(low.matches?130:320)/all*100,max=100-(low.matches?180:280)/all*100;show(p>min*.6);if(p>min*.6)z[low.matches?'h':'w']=+Math.min(max,Math.max(min,p)).toFixed(1);put()};
 let off=null,old=null;
 g.onpointerdown=e=>{e.preventDefault();old={...z};g.setPointerCapture(e.pointerId);g.classList.add('on');const r=$('#side').getBoundingClientRect();off=low.matches?r.top-e.clientY:r.left-e.clientX};
 g.onpointermove=e=>{if(off==null)return;size(low.matches?(innerHeight-e.clientY-off)/innerHeight*100:(innerWidth-e.clientX-off)/innerWidth*100)};
 g.onpointerup=g.onpointercancel=()=>{if(off==null)return;off=null;g.classList.remove('on');if(B.classList.contains('full')){z=old;put()}save()};
 g.ondblclick=()=>{delete z[low.matches?'h':'w'];put();save()};
 g.onkeydown=e=>{const d={ArrowLeft:4,ArrowUp:4,ArrowRight:-4,ArrowDown:-4}[e.key];if(d){e.preventDefault();e.stopPropagation();size(now()+d);save();if(B.classList.contains('full'))btn.focus()}};
 btn.onclick=()=>show(B.classList.contains('full'));low.addEventListener('change',put);put();
 return{open:()=>show(true)}})();
// ---------- đối chiếu theo phần nhà
// nút mở từng tờ bản vẽ, xem nguon.js
const src=(k,h='Nguồn')=>`<div class="src"><b>${h}</b>${NG[k].length?'<span>Bấm vào số tờ để mở bản vẽ, chỗ cần xem tô vàng.</span>':''}<div>${NG[k].map(([s,n],j)=>`<button data-ng="${k},${j}" class="${s[0]=='@'?'ss':''}" aria-label="Mở ${s[0]=='@'?'':s+'. '}${n.replaceAll('"','')}">${s=='@kesach'?'Bản vẽ kệ đề xuất':s[0]=='@'?'So các chỗ ghi khác nhau':s}</button>`).join('')}</div>${NGT[k]?`<p>${NG[k].length?'Ngoài ra: ':''}${NGT[k]}.</p>`:''}</div>`,
srcT=k=>[...NG[k].filter(x=>x[0][0]!='@').map(x=>x[0]),...(NGT[k]?[NGT[k]]:[])].join(', ');
const goiY=q=>q.g?'<em class="gy">Gợi ý</em> ':'';
const qd=n=>{const q=ASK[n-1];return`<details class="${q.lv>1?'b':''}"><summary><span class="n">${n}</span><span>${goiY(q)}${q.t}</span></summary><div><p>${q.d}</p>${q.e?`<p>${q.e}</p>`:''}<p class="ask"><b>Cần hỏi:</b> ${q.a}</p>${src('q'+QK[n-1])}${q.p?`<button data-go="${n-1}">Xem chỗ này trên mô hình</button>`:''}</div></details>`};
const drawPart=()=>{const P=PARTS[part],b=$('#t-part');if(!P){
  const row=k=>{const p=PARTS[k];return`<button class="rm" data-p="${k}" id="p-${k}">${p.n}<span>${p.q.length?p.q.length+' điểm':''}</span></button>`},ks=Object.keys(PARTS);
  b.innerHTML=`<h2>Bấm vào nhà để đọc đối chiếu</h2><p>Bấm một phòng hay một phần trên mô hình, hoặc chọn trong danh sách bên dưới.</p><button class="go" data-pour id="gopour">Dầm móng đã đổ 27/12: ${CHECK.length} điểm cần xem<small>Điểm nào chưa xác minh, điểm nào còn sửa được trước khi lấp đất</small></button><h3>Nên xem trước</h3><ul class="first"><li><button data-p="mong" id="f2">Hỏi ngay về ống ngầm và nền<small>Dầm móng đã đổ, nhưng ống và nền còn sửa được trước khi lấp đất.</small></button></li><li><button data-p="r13" id="f3">Làm rõ cổng, mái xe, sân trước<small>Chỉ có trên ảnh phối cảnh, không có trong tờ bản vẽ nào.</small></button></li></ul><h3>Từng phần của nhà</h3>${ks.filter(k=>!PARTS[k].r).map(row).join('')}<h3>Từng phòng</h3>${ks.filter(k=>PARTS[k].r).map(row).join('')}
  <p class="note" style="margin-top:18px">Đây là đối chiếu bản vẽ, không phải thẩm tra kết cấu.</p>`;return}
 b.innerHTML=`<button class="back" data-p="" id="pback">← Tất cả các phần</button><h2>${P.n}</h2><p>${P.t}</p><div class="row">${P.r?`<button data-in="${P.room}" id="pin">Bước vào xem</button>`:''}<button data-p="${part}" id="pre">${P.r?'Nhìn từ trên':'Đưa về góc nhìn này'}</button></div>
 ${P.m&&P.m.length?`<h3>Cần lưu ý</h3><ul>${P.m.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}
 <h3>${P.q.length?`${P.q.length} điểm cần hỏi`:'Điểm cần hỏi'}</h3>${P.q.length?P.q.map(qd).join(''):'<p class="note">Chưa thấy mâu thuẫn riêng cho phần này.</p>'}
 ${src(part,'Tờ bản vẽ')}`;b.scrollTop=0};
const showPart=(k,fly=1)=>{side.open();part=k;if(cur!='part')tab('part');drawPart();if(R){R.mark(k);k&&fly&&R.part(k)}};
$('#t-part').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.p!=null)showPart(d.p);else if(d.pour!=null)pour();else if(d.go)pick(+d.go);else if(d.in&&R)R.enter(+d.in)};
// ---------- vật liệu hoàn thiện, xem vatlieu.js
let vk='';const mau=v=>v.van?`background-image:url(${VAN(v.van).c.toDataURL('image/jpeg',.8)})`:`background-color:${v.mau}`,MAU={};
const drawMat=()=>{const E=Object.entries(VLIEU),n=k=>E.filter(e=>e[1].st==k).length;
 $('#t-mat').innerHTML=`<h2>Vật liệu hoàn thiện</h2><p>Bấm một dòng để xem hồ sơ ghi gì, mô hình đang dùng mẫu nào và chỗ cần chốt. Bấm thẳng vào nền, tường, cửa trên mô hình cũng được.</p><ul class="st">${Object.entries(VLST).map(([k,t])=>`<li><i class="s-${k}">${n(k)}</i><span>${t}<small>${{dung:'Hồ sơ ghi rõ loại này.',gan:'Mẫu có thật trên mạng, chọn cho khớp loại hoặc cỡ trong hồ sơ. Chưa phải mẫu đã chốt.',gia:'Hồ sơ không ghi đủ mẫu hoặc màu, nên phần thiếu là tự đặt.',chon:'Bản vẽ để chủ nhà chọn hoặc bỏ trống. Mô hình để tạm một mẫu.'}[k]}</small></span></li>`).join('')}</ul>`+
 [...new Set(E.map(e=>e[1].g))].map(g=>`<h3>${g}</h3>`+E.filter(e=>e[1].g==g).map(([k,v])=>`<div class="q vl"><button data-vl="${k}" id="vl-${k}" aria-expanded="${vk==k}"><i class="mau" style="${MAU[k]||(MAU[k]=mau(v))}"></i><span>${v.n}<small class="s-${v.st}">${VLST[v.st]}</small></span></button>${vk!=k?'':`<div>${v.tk?`<h4>Hồ sơ vật liệu</h4><p>${v.tk}</p>`:''}<h4>Bản vẽ</h4><p>${v.bv}</p><h4>Mô hình đang dựng</h4><p>${v.dung}</p>${v.hoi?`<p class="ask"><b>Cần chốt:</b> ${v.hoi}</p>`:''}<div class="src"><b>Nguồn</b><div>${v.s.map(s=>`<button data-to="${s}">${s}</button>`).join('')}</div>${v.w.map(w=>`<p><a href="${w[1]}" target="_blank" rel="noopener noreferrer">${w[0]}</a></p>`).join('')}</div><button data-vgo="${k}">Xem trên mô hình</button></div>`}</div>`).join('')).join('')+
 `<p class="note" style="margin-top:16px">Vân và màu trên mô hình được vẽ lại, không phải ảnh của hãng. Màu trên màn hình luôn lệch so với mẫu thật, nên xem mẫu thật trước khi đặt hàng. Tra cứu ngày 27/12/2026.</p>`};
const showMat=(k,fly=0)=>{side.open();vk=k;if(cur!='mat')tab('mat');drawMat();if(k){$('#vl-'+k).scrollIntoView({block:'start',behavior:still?'auto':'smooth'});fly&&R&&R.vat(VLIEU[k].go)}};
$('#t-mat').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.vl)showMat(vk==d.vl?'':d.vl,1);else if(d.vgo)R&&R.vat(VLIEU[d.vgo].go);else if(d.to)openV(VLIEU[vk].s.map(s=>({u:to(s),s,m:[],n:`${s} · ${TO[s]}`})),VLIEU[vk].s.indexOf(d.to))};
// ---------- đèn, xem den.js
const den={bat:new Set,mau:'trang',dem:false};
const drawDen=()=>{const L=Object.entries(DEN),n=L.filter(([k,d])=>d.t=='roi').reduce((a,[k,d])=>a+(den.bat.has(k)?d.v.length:0),0),q=Object.keys(CANH).find(c=>CANH[c][1].length==den.bat.size&&CANH[c][1].every(k=>den.bat.has(k)));
 const nut=(k,d)=>{const o=den.bat.has(k);return`<label class="nd"><input type="checkbox" id="dn-${k}" data-dn="${k}" ${o?'checked':''}><i>${d.so}</i><span>${d.n}<small>${d.v.length>1&&d.t!='day'?d.v.length+' đèn. ':''}${d.ct.map(c=>c+' '+CONGTAC[c][0]).join('; ')}${d.lu?'. '+d.lu:''}</small></span></label>`};
 $('#t-den').innerHTML=`<h2>Đèn trong nhà</h2><p>Bật tắt theo đúng nhóm công tắc trên tờ Đ-01. Bấm vào đèn hoặc công tắc trên mô hình cũng được.</p>
 <div class="row"><button data-dem="1" id="dem1" aria-pressed="${den.dem}">Ban đêm</button><button data-dem="0" id="dem0" aria-pressed="${!den.dem}">Ban ngày</button></div>
 <h3>Cảnh thử nhanh</h3><div class="row">${Object.entries(CANH).map(([k,c])=>`<button data-canh="${k}" id="ca-${k}" aria-pressed="${q==k}">${c[0]}</button>`).join('')}</div>
 <h3>Màu ánh sáng</h3><div class="row">${Object.entries(MAUDEN).map(([k,c])=>`<button data-mau="${k}" id="md-${k}" aria-pressed="${den.mau==k}">${c[0]}</button>`).join('')}</div>
 <p id="wat">Đang bật ${n}/60 đèn rọi, ${n*9} W. <small>Chưa cộng đèn chùm, đèn tường, đèn LED dây.</small></p>`+
 [...new Set(L.map(([k,d])=>d.p))].map(p=>`<div class="ph1"><h3>${ROOMS[p][0]}</h3><button data-xem="${p}" aria-label="Đi vào xem ${ROOMS[p][0]}">Vào xem</button></div>`+L.filter(([k,d])=>d.p==p).map(([k,d])=>nut(k,d)).join('')).join('')+
 `<h3>Chỗ bản vẽ lệch nhau, có ghim trên mô hình</h3>${ASK.map((q,i)=>q.den?`<div class="q b"><button data-hoi="${i}"><span class="n">${i+1}</span><span>${q.t}</span></button></div>`:'').join('')}<h3>Cao độ và màu ánh sáng</h3><ul>${DENLECH.map(x=>`<li>${x}</li>`).join('')}</ul><div class="src"><b>Bản vẽ</b><div><button data-to="Đ-01">Đ-01</button><button data-to="KT-17">KT-17</button><button data-to="Đ-07">Đ-07</button></div></div><p class="note">Độ sáng chỉ để hình dung, không phải tính độ rọi: đồ đạc không đổ bóng dưới đèn. Kiểu đèn là giả định.</p>`};
const datDen=()=>{const s=$('#t-den').scrollTop,f=document.activeElement&&document.activeElement.id;drawDen();$('#t-den').scrollTop=s;f&&$('#'+f)&&$('#'+f).focus({preventScroll:true});R&&R.den()};
const batDen=k=>{den.bat.has(k)?den.bat.delete(k):den.bat.add(k);datDen()};
$('#t-den').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.dem){den.dem=d.dem=='1';datDen()}else if(d.canh){den.bat=new Set(CANH[d.canh][1]);datDen()}else if(d.mau){den.mau=d.mau;datDen()}else if(d.hoi)pick(+d.hoi);else if(d.xem)R&&R.enter(+d.xem);else if(d.to){const S=['Đ-01','KT-17','Đ-07'];openV(S.map(s=>({u:to(s),s,m:[],n:`${s} · ${TO[s]}`})),S.indexOf(d.to))}};
$('#t-den').onchange=e=>e.target.dataset.dn&&batDen(e.target.dataset.dn);
// ---------- kiểm tra dầm móng sau khi đổ bê tông
const okd=(()=>{const K='nha-kiem-tra';let a=[];try{a=JSON.parse(localStorage.getItem(K))||[]}catch{}return{has:t=>a.includes(t),flip(t){a=a.includes(t)?a.filter(x=>x!=t):[...a,t];try{localStorage.setItem(K,JSON.stringify(a))}catch{}},n:()=>CHECK.filter(c=>a.includes(c.t)).length}})();
// ảnh chụp có bản nhỏ để tải nhanh; hình vẽ (tên có đuôi tệp) dùng một tệp
const pic=(f,nho)=>'anh/'+(f.includes('.')?f:f+(nho?'-nho':'')+'.jpg'),pics=c=>[...(c.anh2||[]),...(c.img||[]),...c.hv,...c.bv],
tiles=(c,i,L,o)=>L.map(([f,n],j)=>`<button data-ph="${i},${o+j}" aria-label="Phóng to: ${n}"><img src="${pic(f,1)}" alt="" loading="lazy"><span>${n}</span></button>`).join('');
const drawCheck=()=>{$('#t-check').innerHTML=`<h2>Sau khi đổ dầm móng 27/12</h2><p><b>Việc cần làm ngay</b></p><ul>${GAP.map(x=>`<li>${x}</li>`).join('')}</ul><h3>Từng điểm kiểm tra</h3><p>Bấm dấu trên mô hình hoặc một dòng bên dưới. Đã xong ${okd.n()}/${CHECK.length}.</p><p class="note">Các điểm này rút ra từ ảnh, chưa phải lỗi đã xác nhận. Kỹ sư kết cấu cần đánh giá.</p>`+
 CHECK.map((c,i)=>`<div class="q c ${okd.has(c.t)?'done':''}"><button data-k="${i}" id="k${i}" aria-expanded="${ck==i}"><span class="n" style="background:${ST[c.s][1]}">K${i+1}</span><span>${c.t}<small class="st">${ST[c.s][0]}</small></span></button>${ck!=i?'':`<div>${c.gan?'<p class="note">Dấu viền đứt: '+c.gan+'</p>':''}<h4>Tình trạng sau khi đổ 27/12</h4><p>${c.moi}</p>${c.anh2?`<div class="ph">${tiles(c,i,c.anh2,0)}</div>`:''}<h4>Ảnh 25/12 cho thấy</h4><p>${c.see}</p>${c.img?`<div class="ph">${tiles(c,i,c.img,(c.anh2||[]).length)}</div><p class="note">Bấm vào ảnh hoặc hình để phóng to. Vòng vàng là chỗ cần xem.</p>`:''}<h4>Bản vẽ yêu cầu</h4><p>${c.req}</p><div class="ph bv">${tiles(c,i,[...c.hv,...c.bv],(c.anh2||[]).length+(c.img||[]).length)}</div>${c.img||!c.hv.length?'':'<p class="note">Bấm vào hình để phóng to.</p>'}<h4>Nhận xét, gợi ý <small>(không có trên bản vẽ)</small></h4><p>${c.y}</p><h4>Việc cần làm bây giờ</h4><ul>${c.do.map(x=>`<li>${x}</li>`).join('')}</ul>${src('k'+(i+1))}<label><input type="checkbox" id="kd${i}" data-kd="${i}" ${okd.has(c.t)?'checked':''}>Đã xem xong, kỹ sư đồng ý</label></div>`}</div>`).join('')+
 `<h3>Chỗ đã xây khác bản vẽ</h3><p class="note">Trên mô hình, khối xanh là phần đã xây, nét đỏ là vị trí theo bản vẽ. Đo từ ảnh nhìn từ trên nên có thể sai khoảng 10 cm hoặc hơn, chiều sâu bể chưa đo. Bấm một dòng để xem.</p>${KHAC.map((k,i)=>`<div class="q"><button data-kh="${i}"><span>${k.t}<small class="st">${k.d}</small></span></button></div>`).join('')}<p class="note">Các dầm trục chính khớp KC.09, lệch dưới khoảng 5 cm. Nên đo thước chiều dài trục 1 đến 9, chiều rộng A đến B và hai đường chéo để chắc chắn.</p><h3>Số liệu bản vẽ khi dò thép</h3>${TAPE.map(([h,r,n],i)=>`<details class="wide"><summary>${h}</summary><div>${r.map(x=>`<div class="tp"><span>${x[0]}</span><b>${x[1]}</b></div>`).join('')}<p class="note" style="margin-top:8px">${n}</p>${src('t'+(i+1))}</div></details>`).join('')}<p class="note" style="margin-top:14px">Trục 1 là phía trước nhà, trục 9 phía sau. Dấu đặt theo mặt bằng dầm móng KC.09. Danh sách này không thay cho kết luận của kỹ sư.</p>`};
// ---------- xem ảnh, tờ bản vẽ toàn màn hình: chụm hoặc bấm đúp để phóng, kéo để dời, vuốt để sang ảnh khác
const D=$('#photo'),I=$('#photo img'),box=$('#photo .v');let VL=[],pj=0,z=1,zx=0,zy=0,mj=0;
const mk=$('#mk'),bm=$('#photo [data-m]'),bw=$('#photo [data-w]'),KH=s=>s[1]=='C'?[88,16,1712,1118]:[72,4,1746,1138];
const fit=()=>{const a=Math.max(0,(I.offsetWidth*z-box.clientWidth)/2),b=Math.max(0,(I.offsetHeight*z-box.clientHeight)/2);zx=Math.min(a,Math.max(-a,zx));zy=Math.min(b,Math.max(-b,zy));I.style.transform=mk.style.transform=`translate(${zx}px,${zy}px) scale(${z})`;if(VL[pj]?.m){const c=getComputedStyle(I);mk.style.width=c.width;mk.style.height=c.height;mk.style.strokeWidth=2.5/z/(I.offsetWidth/KH(VL[pj].s)[2]||1)}};
const zoom=(n,cx,cy)=>{const r=box.getBoundingClientRect(),x=cx-r.left-r.width/2,y=cy-r.top-r.height/2;n=Math.min(VL[pj]?.s?16:6,Math.max(1,n));zx=x-(x-zx)*n/z;zy=y-(y-zy)*n/z;z=n;fit()};
// đưa các ô r (tọa độ tờ) vào giữa khung nhìn, chữ trên tờ vừa đủ đọc
const seat=r=>{const K=KH(VL[pj].s),w=I.offsetWidth,h=I.offsetHeight,x0=Math.min(...r.map(a=>a[0])),y0=Math.min(...r.map(a=>a[1])),x1=Math.max(...r.map(a=>a[0]+a[2])),y1=Math.max(...r.map(a=>a[1]+a[3])),u=w/K[2];
 z=Math.max(1,Math.min(16,1.9/u,box.clientWidth*.86/((x1-x0)*u),box.clientHeight*.78/((y1-y0)*u)));zx=(w/2-((x0+x1)/2-K[0])*u)*z;zy=(h/2-((y0+y1)/2-K[1])*u)*z;fit();return z*u};
const tomark=j=>{const m=VL[pj].m;mj=j;seat(m.length>1&&j>=0?[m[j]]:m);bm.textContent=j<0?`Từng chỗ (${m.length})`:`Chỗ ${j+1}/${m.length} ›`};
const ready=()=>{const v=VL[pj];I.style.visibility=mk.style.visibility='';D.classList.remove('tai');fit();if(v.m&&v.m.length){const m=v.m;m.length>1&&seat(m)<.85?tomark(0):tomark(-1)}};
const show=()=>{const v=VL[pj],K=v.s&&KH(v.s);z=1;zx=zy=0;I.style.backgroundImage=v.lo?`url("${v.lo}")`:'none';I.style.visibility=mk.style.visibility=v.lo?'':'hidden';D.classList.toggle('tai',!v.lo);
 mk.innerHTML='';mk.style.display=v.m?'':'none';if(v.m){mk.setAttribute('viewBox',K.join(' '));mk.innerHTML=v.m.map(r=>`<rect x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}"/>`).join('')}
 I.src=v.u;I.alt=v.n;fit();$('#photo p').textContent=v.n+(VL.length>1?` (${pj+1}/${VL.length})`:'');for(const b of D.querySelectorAll('[data-go]'))b.hidden=VL.length<2;bm.hidden=!v.m||v.m.length<2;bw.hidden=!v.s};
const openV=(L,j)=>{VL=L;pj=j;D.open||D.showModal();show()},go=d=>{const n=VL.length;if(n>1){pj=(pj+d+n)%n;show()}},
photo=(k,j)=>openV(pics(CHECK[k]).map(([f,n])=>({u:pic(f),lo:pic(f,1),n:`K${k+1} · ${n}`})),j),
to=s=>'anh/to-'+s.replace('Đ','D')+'.png',
sheet=(k,j)=>openV(NG[k].map(([s,n,...m])=>s[0]=='@'?{u:`anh/ss-${s.slice(1)}.png`,n}:{u:to(s),s,m,n:`${s} · ${n}`}),j);
I.onload=ready;I.onerror=()=>{D.classList.remove('tai');$('#photo p').textContent='Không tải được hình này. Kiểm tra mạng rồi mở lại.'};addEventListener('resize',()=>D.open&&fit());
document.addEventListener('click',e=>{const b=e.target.closest('[data-ng]');if(!b)return;const[k,j]=b.dataset.ng.split(',');sheet(k,+j)});
D.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.go)go(+b.dataset.go);else if(b.dataset.m!=null)tomark(mj+1>=VL[pj].m.length?-1:mj+1);else if(b.dataset.w!=null){z=1;fit()}else if(b.dataset.z){const r=box.getBoundingClientRect();zoom(z*b.dataset.z,r.left+r.width/2,r.top+r.height/2)}else D.close()};
D.addEventListener('keydown',e=>{e.stopPropagation();if(e.key=='ArrowLeft')go(-1);if(e.key=='ArrowRight')go(1)});
{const P=new Map;let tap=0,tx=0,ty=0,sx=0,sy=0,many=false;const mid=()=>{const [a,b]=[...P.values()];return[(a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(a[0]-b[0],a[1]-b[1])||1]};
 box.onpointerdown=e=>{e.preventDefault();box.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size==1){sx=e.clientX;sy=e.clientY;many=false}else many=true};
 box.onpointermove=e=>{const o=P.get(e.pointerId);if(!o)return;if(P.size==2){const a=mid();P.set(e.pointerId,[e.clientX,e.clientY]);const b=mid();zx+=b[0]-a[0];zy+=b[1]-a[1];zoom(z*b[2]/a[2],b[0],b[1])}else{P.set(e.pointerId,[e.clientX,e.clientY]);if(z>1){zx+=e.clientX-o[0];zy+=e.clientY-o[1];fit()}}};
 box.onpointerup=box.onpointercancel=e=>{if(!P.delete(e.pointerId)||P.size||many||e.type!='pointerup')return;const dx=e.clientX-sx,dy=e.clientY-sy;
  if(Math.hypot(dx,dy)<10){if(e.timeStamp-tap<320&&Math.hypot(e.clientX-tx,e.clientY-ty)<40){zoom(z>1?1:VL[pj].s?7:3,e.clientX,e.clientY);tap=0}else{tap=e.timeStamp;tx=e.clientX;ty=e.clientY}}
  else if(z==1&&Math.abs(dx)>50&&Math.abs(dx)>1.5*Math.abs(dy))go(dx<0?1:-1)};
 box.addEventListener('wheel',e=>{e.preventDefault();zoom(z*Math.exp(-e.deltaY/400),e.clientX,e.clientY)},{passive:false})}
const pickCheck=i=>{ck=i;if(i>=0)side.open();if(cur!='check')tab('check');ck=i;drawCheck();if(R){i>=0?R.see(CHECK[i]):0;R.checks()}if(i>=0)$('#k'+i).scrollIntoView({block:'start',behavior:still?'auto':'smooth'})};
const pour=()=>{ck=-1;tab('check');drawCheck();$('#t-check').scrollTop=0;if(R){R.see();R.checks()}};
$('#t-check').onclick=e=>{const h=e.target.closest('[data-ph]');if(h)return photo(...h.dataset.ph.split(',').map(Number));const kh=e.target.closest('[data-kh]');if(kh){if(ck>=0){ck=-1;drawCheck()}if(R){R.see(KHAC[kh.dataset.kh]);R.checks()}return}const b=e.target.closest('[data-k]');if(b)pickCheck(ck==+b.dataset.k?-1:+b.dataset.k);else if(e.target.dataset.kd){okd.flip(CHECK[e.target.dataset.kd].t);drawCheck();R&&R.checks()}};
const drawAsk=()=>{const g=([h,ns])=>`<h3>${h}</h3>`+ns.map(n=>{const i=n-1,q=ASK[i];return`<div class="q ${q.lv>1?'b':''} ${done.includes(q.t)?'done':''}"><button data-q="${i}" id="q${i}" aria-expanded="${sel==i}"><span class="n">${i+1}</span><span>${goiY(q)}${q.t}</span></button>${sel!=i?'':`<div><p>${q.d}</p>${q.e?`<p>${q.e}</p>`:''}<p class="ask"><b>Cần hỏi:</b> ${q.a}</p>${q.roof?`<div class="row"><button data-roof="0" id="r0">Theo mặt cắt</button><button data-roof="1" id="r1">Thử số của KT-02</button></div>`:''}${src('q'+QK[i])}<label><input type="checkbox" id="d${i}" data-d="${i}" ${done.includes(q.t)?'checked':''}>Đã có câu trả lời</label></div>`}</div>`}).join('');
 $('#t-ask').innerHTML=`<h2>${ASK.length} điểm cần hỏi, ${ASK.filter(q=>q.lv==1).length} điểm nên chốt trước khi làm</h2><p>Số đỏ là điểm nên chốt trước. Điểm có chữ “Gợi ý” là đề xuất cho dễ ở, không phải lỗi bản vẽ. Bấm từng điểm để mô hình bay đến đúng chỗ. Đây là đối chiếu bản vẽ, không thay cho kỹ sư kiểm tra kết cấu.</p><button id="copy">Chép danh sách câu hỏi</button>`+WHEN.map(g).join('')+`<h3>Chỗ mô hình phải giả định</h3><ul class="note">${ASSUME.map(a=>`<li>${a}</li>`).join('')}</ul>`;
 R&&R.syncRoof()};
$('#t-ask').onclick=e=>{const q=e.target.closest('[data-q]'),r=e.target.closest('[data-roof]');
 if(q){const i=+q.dataset.q;pick(sel==i?-1:i)}else if(r)R&&R.roof(+r.dataset.roof);
 else if(e.target.dataset.d){const t=ASK[e.target.dataset.d].t;done=done.includes(t)?done.filter(x=>x!=t):[...done,t];store.set(done);drawAsk();R&&R.pins()}
 else if(e.target.id=='copy'){const s='CÂU HỎI VỀ HỒ SƠ THIẾT KẾ\n\n'+ASK.map((q,i)=>`${i+1}. ${q.t}\n${q.d}\nĐề nghị: ${q.a}\nBản vẽ: ${srcT('q'+QK[i])}`).join('\n\n');const b=e.target;(navigator.clipboard?navigator.clipboard.writeText(s):Promise.reject()).then(()=>b.textContent='Đã chép',()=>{b.textContent='Trình duyệt không cho chép'});setTimeout(()=>b.isConnected&&(b.textContent='Chép danh sách câu hỏi'),2500)}};
const pick=(i,scroll)=>{if(i>=0)side.open();sel=i;if(cur!='ask')tab('ask');drawAsk();if(i>=0){R&&R.go(ASK[i]);$('#q'+i).scrollIntoView({block:'start',behavior:still?'auto':'smooth'})}R&&R.pins()};
drawAsk();
drawPart();
drawMat();
drawDen();
drawCheck();
$('#t-layer').innerHTML='<h2>Bật tắt từng lớp</h2>'+Object.entries(LAYERS).map(([k,n])=>`<label><input type="checkbox" id="l-${k}" data-l="${k}">${n}</label>`).join('')+
 `<label><input type="checkbox" id="ghost">Tường trong suốt</label><label><input type="checkbox" id="names" checked>Tên phòng</label><label><input type="checkbox" id="axes">Trục 1–10, A, B</label><label><input type="checkbox" id="pins" checked>Ghim điểm cần hỏi</label>
 <h3>Cắt nhà</h3><div class="row" id="cutax"><button data-a="" id="c0">Không cắt</button><button data-a="y" id="cy">Cắt dọc</button><button data-a="x" id="cx">Cắt ngang</button><button data-a="z" id="cz">Cắt mặt bằng</button></div><div id="cutbox"><input type="range" id="cutv" step="0.05" aria-label="Vị trí mặt cắt"><p id="cuttx" class="note"></p><button id="flip">Lật phía cắt</button></div>`;
$('#t-sun').innerHTML=`<h2>Nắng vào nhà lúc mấy giờ</h2><p>Mặt tiền quay hướng Đông Bắc (khoảng 52°), sân sau quay Tây Nam, theo bản vẽ.</p><div class="row" id="day"><button data-d="172" id="d1">21 tháng 6</button><button data-d="80" id="d2">21 tháng 3</button><button data-d="356" id="d3">22 tháng 12</button></div><label for="hour" id="hourl"></label><input type="range" id="hour" min="5.5" max="18.5" step="0.25" value="15"><p id="suntx"></p>
 <div class="row"><button id="s1">Ngoài nhà</button><button id="s2">Phòng master</button><button id="s3">Sân trong</button></div><p class="note">Bóng nắng tính gần đúng cho miền Trung, trời quang, chưa có nhà bên cạnh, cây và núi.</p>
 <ul><li>Cửa kính D4 của phòng master nhìn về Tây Nam nên nhận nắng chiều. Mái đua 2,4 m che khi nắng cao, nhưng cuối chiều nắng xiên vẫn lọt vào giữa mái đua và tường rào cao 2,0 m.</li><li>Mái kính sân trong nhận nắng gần như cả ngày. Hồ sơ chỉ có một ô lam 1300 × 400 để thoát nóng, chưa ghi rèm hay phim cách nhiệt.</li></ul>`;

if(!self.THREE||!THREE.OrbitControls){hint.textContent='Không tải được thư viện 3D. Kiểm tra mạng rồi mở lại trang. Phần đối chiếu bên cạnh vẫn đọc được.';tab('part')}
else{try{R=start()}catch(e){console.error(e);hint.textContent='Trình duyệt này không mở được 3D. Thử Chrome hoặc Safari bản mới. Phần đối chiếu bên cạnh vẫn đọc được.'}tab('part');if(R)R.boot()}

function start(){
 const st=$('#stage'),cv=$('#cv'),V=(x,y,z)=>new THREE.Vector3(x,z,-y);
 const rd=new THREE.WebGLRenderer({canvas:cv,antialias:true});rd.setPixelRatio(Math.min(devicePixelRatio,2));rd.localClippingEnabled=true;rd.shadowMap.enabled=true;rd.shadowMap.type=THREE.PCFSoftShadowMap;rd.shadowMap.autoUpdate=false;rd.outputEncoding=THREE.sRGBEncoding;
 const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,.05,300),ct=new THREE.OrbitControls(cam,cv);SANG.U.dC.value=cam.position;ct.maxDistance=170;ct.minDistance=.6;ct.screenSpacePanning=true;
 const hemi=new THREE.HemisphereLight('#ffffff','#b8b09c',.62),sun=new THREE.DirectionalLight('#fff4de',.62);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);Object.assign(sun.shadow.camera,{left:-27,right:27,top:18,bottom:-18,near:1,far:90});sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.0004;sun.shadow.normalBias=.02;sun.target.position.set(9,0,-3);sc.add(hemi,sun,sun.target);
 const clip=[],plane=new THREE.Plane();let H,hl=null,ver=0,mode='all',walk=false,yaw=0,pitch=0,need=true,sh=true,fly=null,on={},cut={a:'',v:0,f:1},measure=null,pts=[],asp=0,mg=new THREE.Group();sc.add(mg);
 const farK=w=>Math.max(1.22,1.55/w),renFov=w=>Math.min(80,2*Math.atan(1376/1750/Math.max(w,.95))*180/Math.PI);
 const inval=(s)=>{need=true;if(s)sh=true};
 const load=()=>{if(H){sc.remove(H.root);H.root.traverse(o=>{if(o.geometry){o.geometry.dispose();const m=o.material;m.map&&m.map.dispose();m.dispose()}})}H=buildHouse(ver,clip);sc.add(H.root);H.den(den.bat,MAUDEN[den.mau][1],den.dem);checks();apply()};
 const toi=()=>den.dem&&!sunny&&!/pour|struct|mep|tank/.test(mode);const paint=()=>{const k=new THREE.Color(css('--sky'));if(toi())k.set('#152236');sc.background=k.clone();sc.fog=new THREE.Fog(k,55,125);H.G.ground.userData.m.color.set(css('--ground')).convertSRGBToLinear();inval()};
 const apply=()=>{for(const k in LAYERS){H.G[k].visible=!!on[k];$('#l-'+k).checked=!!on[k]}
  const g=$('#ghost').checked,below=mode=='mep'||mode=='struct'||mode=='pour';for(const m of H.mats.duc){m.transparent=g;m.opacity=g?.16:1;m.depthWrite=!g;m.needsUpdate=true}
  H.G.ground.userData.m.opacity=below?.28:1;H.G.ground.userData.m.depthWrite=!below;H.G.wall.traverse(o=>{if(o.isMesh)o.castShadow=!g});paint();inval(1)};
 const setCut=(a,v,f=1)=>{cut={a,v,f};clip.length=0;$('#cutbox').hidden=!a;['','y','x','z'].forEach(k=>$('#c'+(k||0)).setAttribute('aria-pressed',k==a));
  if(a){const n={x:[1,0,0],y:[0,0,-1],z:[0,-1,0]}[a],c={x:-v,y:-v,z:v}[a];plane.normal.set(...n).multiplyScalar(f);plane.constant=c*f;clip.push(plane);const r=$('#cutv'),l={x:[-13.4,34],y:[-.1,5.9],z:[-2,6.7]}[a];r.min=l[0];r.max=l[1];r.value=v;$('#cuttx').textContent={x:'Cách trục 1: ',y:'Cách trục A: ',z:'Cao độ: '}[a]+(+v).toFixed(2).replace('.',',')+' m'}inval(1)};
 const VIEWS={all:['Cả nhà','roof slab lamp wall door furn struct floor yard ground'],ren:['Như ảnh phối cảnh','roof slab lamp wall door furn struct floor yard ground'],plan:['Nhìn xuống phòng','lamp wall door furn floor ground'],cut:['Cắt dọc nhà','roof slab lamp ceil wall door furn struct floor ground water'],pour:['Sau khi đổ 27/12','struct water check asb ground'],struct:['Khung và móng','struct ground'],mep:['Ống nước','struct water ground wall'],walk:['Đi trong nhà','roof slab ceil lamp wall door furn struct floor yard ground'],tank:['','roof slab wall struct floor ground water']};
 const say={ren:'Đặt cùng chỗ đứng với ảnh nhìn từ trên. Cổng và mái xe chỉ có trên ảnh, tắt được ở tab Lớp, cắt.',all:'Kéo để xoay, cuộn hoặc chụm để phóng to. Bấm vào một phần nhà để đọc đối chiếu.',plan:'Nhà bị cắt ở cao 2,5 m, nhìn từ trên xuống.',cut:'Dùng thanh trượt trong tab Lớp, cắt để dời mặt cắt.',pour:'Chỉ còn phần móng. Bấm dấu K để xem tình trạng. Khối xanh ở sân sau là phần đã xây, nét đỏ là theo bản vẽ.',struct:'Cột đỏ chỉ có trên bản kiến trúc, chưa có trong bản kết cấu.',mep:'Nâu: thoát xí. Xanh lá: thoát ra đường. Xanh ngọc: nước mưa. Xanh dương: nước cấp.',walk:'Kéo để nhìn quanh, dùng nút mũi tên hoặc phím W A S D để đi.',tank:'Đã cắt bớt mái để thấy bồn nước và sàn dưới mái ngói.'};
 $('#views').innerHTML=Object.entries(VIEWS).filter(v=>v[1][0]).sort((a,b)=>(b[0]=='pour')-(a[0]=='pour')).map(([k,v])=>`<button data-v="${k}" id="v-${k}">${v[0]}</button>`).join('')+'<button id="dem">Ban đêm</button><button id="ms">Đo khoảng cách</button>';
 const setWalk=w=>{walk=w;light();$('#dem').setAttribute('aria-pressed',den.dem);ct.enabled=!w;$('#pad').hidden=!w;cam.fov=w?68:45;cam.near=w?.05:.4;cam.updateProjectionMatrix()};
 const view=(k,c,t)=>{mode=k;on={};VIEWS[k][1].split(' ').forEach(l=>on[l]=1);$('#ghost').checked=k=='mep';hint.textContent=say[k];hint.classList.remove('off');$('#info').hidden=true;
  for(const b of $('#views').children)if(b.dataset.v)b.setAttribute('aria-pressed',b.dataset.v==k);
  if(k=='plan')setCut('z',2.5);else if(k=='cut')setCut('y',2.0);else if(k=='tank')setCut('y',2.5);else if(k=='pour')setCut('z',.35);else setCut('',0);setWalk(k=='walk');apply();
  if(hl)hl.visible=!walk;const wide=asp=st.clientWidth/st.clientHeight,far=farK(wide),d={all:[[-20,-20,17],[9,2.9,.6]],plan:[[15.8,-6,27],[15.8,2.9,0]],cut:[[14,-27,6],[15.8,2.9,1.8]],pour:[[-3.5,-10,10.5],[13,2.9,-.6]],struct:[[-3,-18,11],[15,2.9,.8]],mep:[[1,-19,12],[16,2.9,0]],walk:[[3.9,4.7,1.6],[7.6,1.6,1.3]],tank:[[9,-8,6],[9,3,4]]}[k];
  if(k=='ren'){cam.fov=renFov(wide);cam.updateProjectionMatrix();if(!c)return fly_([-18.3,-8.39,9.48],[-18.3+17.4,-8.39+14.8,9.48-10.2])}
  if(c)return fly_(c,t);if(k=='walk')return fly_(...d);const T=d[1];fly_(d[0].map((q,i)=>T[i]+(q-T[i])*far),T)};
 const fly_=(c,t)=>{const a={p:cam.position.clone(),t:walkT()},b={p:V(...c),t:V(...t)};if(still||!live||location.search.includes('still')){place(b.p,b.t);fly=null}else fly={a,b,s:performance.now()};inval()};
 const walkT=()=>walk&&live?cam.position.clone().add(new THREE.Vector3(Math.cos(pitch)*Math.cos(yaw),Math.sin(pitch),Math.cos(pitch)*Math.sin(yaw))):ct.target.clone();
 const place=(p,t)=>{cam.position.copy(p);ct.target.copy(t);cam.lookAt(t);if(walk){const d=t.clone().sub(p).normalize();yaw=Math.atan2(d.z,d.x);pitch=Math.asin(d.y)}else ct.update()};
 // ---------- nắng
 let day=172,sunny=false;
 const solar=()=>{const h=+$('#hour').value,r=Math.PI/180,B=2*Math.PI*(day-81)/364,eot=9.87*Math.sin(2*B)-7.53*Math.cos(B)-1.5*Math.sin(B),dec=23.45*Math.sin(B)*r,lat=16*r,ha=((h-12)*60+eot)/4*r,al=Math.asin(Math.sin(lat)*Math.sin(dec)+Math.cos(lat)*Math.cos(dec)*Math.cos(ha));
  let az=Math.atan2(Math.sin(ha),Math.cos(ha)*Math.sin(lat)-Math.tan(dec)*Math.cos(lat))/r+180;az=(az+360)%360;return{h,al,az}};
 const light=()=>{hemi.color.set('#ffffff');hemi.groundColor.set('#b8b09c');if(toi()){sun.position.set(-10,26,16);sun.target.position.set(9,0,-3);sun.intensity=.09;hemi.color.set('#8fa6cc');hemi.groundColor.set('#4a5468');hemi.intensity=walk?.13:.15}else if(!sunny){sun.position.set(-10,26,16);sun.intensity=walk?.35:.75;hemi.intensity=walk?1.0:.72;sun.target.position.set(9,0,-3)}else{const{h,al,az}=solar(),r=Math.PI/180,k=Math.cos(al);
   const d=new THREE.Vector3(-Math.cos((az-52)*r)*k,Math.sin(al),-Math.cos((az-142)*r)*k);sun.position.copy(sun.target.position).addScaledVector(d,40);sun.intensity=al>.02?1.35:0;hemi.intensity=al>.02?.5:.35;
   const hh=Math.floor(h)+' giờ'+(h%1?' '+h%1*60:'');$('#hourl').textContent=hh;const w=['Bắc','Đông Bắc','Đông','Đông Nam','Nam','Tây Nam','Tây','Tây Bắc'][Math.round(az/45)%8];
   const lit=[['mặt tiền',52],['tường trục B',142],['sân sau',232],['tường trục A',322]].filter(f=>Math.cos((az-f[1])*r)>.15).map(f=>f[0]);
   $('#suntx').textContent=al>.02?`Mặt trời ở hướng ${w}, cao ${Math.round(al/r)}°. Nắng chiếu vào ${lit.join(' và ')}.`:'Mặt trời đã lặn hoặc chưa mọc.';
   for(const b of $('#day').children)b.setAttribute('aria-pressed',b.dataset.d==day)}inval(1)};
 $('#day').onclick=e=>{if(e.target.dataset.d){day=+e.target.dataset.d;light()}};$('#hour').oninput=light;
 $('#s1').onclick=()=>view('all',[43,-15,14],[18,3,1]);$('#s2').onclick=()=>view('walk',[23.7,3.3,1.6],[29,4.4,.9]);$('#s3').onclick=()=>view('walk',[9.2,3.4,1.6],[14,2.4,1.2]);
 // ---------- nhãn
 const tags=$('#tags'),T=[];const mk=(c,h,p,k,tg='span')=>{const el=document.createElement(tg);el.className=c;el.textContent=h;tags.append(el);T.push({el,p:V(...p),k,yard:h.startsWith&&h.startsWith('Sân trước')});return el};
 ROOMS.forEach(r=>mk('lab',r[0],[r[1],r[2],.6],'names'));for(const g in GRID)mk('ax',g,[GRID[g],-1.6,-.4],'axes');for(const s of [['Bể đã xây',[31.4,4.75,-.2]],['Bể theo N-03',[30.85,1.5,-.2]],['Mép đã đổ: 33,9 m',[33.8,4.9,0]],['Mép theo KT-01: 32,2 m',[32.2,.7,0]]])mk('lab xay',s[0],s[1],'asb');mk('ax','A',[-2,0,-.4],'axes');mk('ax','B',[-2,5.8,-.4],'axes');
 const PN=[];ASK.forEach((q,i)=>q.p&&[q.p,...(q.m||[])].forEach((p,j)=>{const b=mk('pin'+(q.lv>1?' b':''),i+1,p,'pins','button');T[T.length-1].q=i;T[T.length-1].phu=j;if(!j&&q.gc)b.insertAdjacentHTML('beforeend',`<span class="gc${q.v=='plan'?' tr':''}">${q.gc}</span>`);b.title=q.t;b.setAttribute('aria-label',`Điểm ${i+1}: ${q.t}`);b.onclick=()=>pick(i);PN.push([b,i])}));
 const CK=CHECK.map((c,i)=>{const b=mk('ck'+(c.gan?' gan':''),'K'+(i+1),c.p,'marks','button');b.style.background=ST[c.s][1];b.title=c.t+' · '+ST[c.s][0];b.setAttribute('aria-label',`Điểm kiểm tra K${i+1}: ${c.t}. ${ST[c.s][0]}`);b.onclick=()=>pickCheck(i);return b});
 const checks=()=>{CK.forEach((b,i)=>{b.classList.toggle('sel',i==ck);b.classList.toggle('done',okd.has(CHECK[i].t))});H.marks.forEach((m,i)=>{m.visible=ck<0?i!=5:i==ck;m.opacity=i==ck?.75:.55});inval()};
 const pins=()=>{PN.forEach(([b,i])=>{b.classList.toggle('sel',i==sel);b.classList.toggle('done',done.includes(ASK[i].t))});inval()};
 const v=new THREE.Vector3(),dir=new THREE.Vector3();
 const place2=()=>{const w=st.clientWidth,h=st.clientHeight;cam.getWorldDirection(dir);const names=cur!='den'&&!(sel>=0&&ASK[sel].den)&&$('#names').checked&&!walk&&(mode=='plan'||mode=='cut'),show={names,axes:$('#axes').checked&&!walk,pins:$('#pins').checked&&mode!='pour'&&cur!='mat',marks:!!on.check&&!walk,asb:!!on.asb&&!walk&&cam.position.distanceTo(V(31.5,2.9,0))<16};
  tags.classList.toggle('xd',cur=='den'&&walk);const P=[];for(const t of T){let s=show[t.k];if(t.k=='pins'&&t.phu&&ASK[t.q].an&&sel!=t.q)s=false;if(t.k=='pins'&&cur=='den'){if(!ASK[t.q].den||mode=='ren')s=false}else if(t.k=='pins'&&(sel>=0||mode=='ren'||((mode=='plan'||mode=='cut')&&!(cur=='part'&&part)))&&!t.el.classList.contains('sel'))s=false;if(t.k=='pins'&&t.phu&&sel<0&&cur=='ask')s=false;if(t.k=='pins'&&sel<0&&cur=='part'&&!(part?PARTS[part].q.includes(t.q+1):!/\b(b|done|sel)\b/.test(t.el.className)))s=false;if(t.yard&&!on.yard)s=false;if(t.k=='names'&&mode=='cut'&&cut.a=='y'&&-t.p.z<cut.v)s=false;if(s){v.copy(t.p).sub(cam.position);const d=v.length();if(v.dot(dir)<=0||(walk&&d>7&&!t.el.classList.contains('sel')))s=false}if(s){v.copy(t.p).project(cam);const x=(v.x+1)/2*w,y=(1-v.y)/2*h;if(x<-20||x>w+20||y<-20||y>h+20)s=false;else if(t.k=='pins'||t.k=='marks')P.push({t,x,y:y-(t.k=='pins'&&cur=='den'&&walk?46:0),ax:x,ay:y});else t.el.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`}t.el.style.display=s?'':'none'}
  // tách các ghim chồng nhau, ghim bị dời có vạch nối về đúng chỗ
  const gap=mode=='pour'?42:36;for(let n=0;n<40;n++){let mv=0;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i],b=P[j];let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d>=gap)continue;if(d<.5){dx=Math.cos(j);dy=Math.sin(j);d=1}const m=(gap-d)/2+.1;a.x-=dx/d*m;a.y-=dy/d*m;b.x+=dx/d*m;b.y+=dy/d*m;mv=1}if(!mv)break}
  for(const{t,x,y,ax,ay}of P){const e=t.el,l=Math.hypot(ax-x,ay-y);e.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`;e.classList.toggle('far',l>15);if(l>15){e.style.setProperty('--l',l.toFixed(1)+'px');e.style.setProperty('--a',Math.atan2(ay-y,ax-x).toFixed(3)+'rad')}}
  for(const m of msl){v.copy(m.p).project(cam);m.el.style.transform=`translate(${(v.x+1)/2*w}px,${(1-v.y)/2*h}px) translate(-50%,-130%)`;m.el.style.display=v.z<1?'':'none'}};
 // ---------- bấm chọn, đo
 let msl=[];const ray=new THREE.Raycaster(),clearM=()=>{pts=[];msl.forEach(m=>m.el.remove());msl=[];mg.clear();inval()};
 const hit=e=>{const r=cv.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:1-(e.clientY-r.top)/r.height*2},cam);const o=[];for(const k in LAYERS)if(on[k]&&!(k=='wall'&&$('#ghost').checked))o.push(H.G[k]);
  return ray.intersectObjects(o,true).find(h=>h.object.material.visible&&(!clip.length||plane.distanceToPoint(h.point)>=-1e-4))};
 const n2=x=>x.toFixed(2).replace('.',',');
 const click=e=>{const h=hit(e);if(!h){$('#info').hidden=true;return}
  if(measure){if(pts.length==2)clearM();pts.push(h.point.clone());const s=new THREE.Mesh(new THREE.SphereGeometry(Math.max(.03,h.distance*.004),12,12),new THREE.MeshBasicMaterial({color:css('--hot'),depthTest:false}));s.renderOrder=9;s.position.copy(h.point);mg.add(s);
   if(pts.length==2){const[a,b]=pts,l=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:css('--hot'),depthTest:false}));l.renderOrder=9;mg.add(l);const el=document.createElement('span');el.className='lab';el.textContent=n2(a.distanceTo(b))+' m';tags.append(el);msl.push({el,p:a.clone().add(b).multiplyScalar(.5)});hint.textContent=`Thẳng ${n2(a.distanceTo(b))} m. Ngang ${n2(Math.hypot(a.x-b.x,a.z-b.z))} m, cao ${n2(Math.abs(a.y-b.y))} m. Bấm tiếp để đo chỗ khác.`}else hint.textContent='Bấm điểm thứ hai.';inval();return}
  if(h.object.userData.k!=null){pickCheck(h.object.userData.k);return}
  const b=$('#info'),k=partAt(h),i=h.object.userData.i||(k?[PARTS[k].n,'','']:null);if(!i){b.hidden=true;return}b.innerHTML='<b></b><span></span><small></small>';b.children[0].textContent=i[0];b.children[1].textContent=i[1];b.children[2].textContent=`Điểm bấm cao ${h.point.y<0?'−':'+'}${n2(Math.abs(h.point.y))}`;if(i[2]){let g='';const L=[];i[2].replace(/(KT-|KC\.|N-|Đ-)?(\d\d)/g,(m,a,n)=>{g=a||g;TO[g+n]&&L.push(g+n)});const d=document.createElement('div');d.className='src';d.innerHTML=!L.length?`<span>Nguồn: ${i[2]}</span>`:'<b>Bản vẽ</b><div>'+L.map((s,j)=>`<button data-j="${j}">${s}</button>`).join('')+'</div>';d.onclick=e=>e.target.dataset.j&&openV(L.map(s=>({u:to(s),s,m:[],n:`${s} · ${TO[s]}`})),+e.target.dataset.j);b.append(d)}
   const od=h.object.userData,gd=od.den?[od.den]:od.ct?Object.keys(DEN).filter(q=>DEN[q].ct.includes(od.ct)):[];for(const g of gd){const a=document.createElement('button'),t=()=>a.textContent=(den.bat.has(g)?'Tắt':'Bật')+' nhóm '+DEN[g].so;t();a.onclick=()=>{batDen(g);t()};b.append(a)}
   ASK.forEach((q,i)=>{if(q.den&&(od.ct?q.an:q.den.includes(od.den))){const a=document.createElement('button');a.textContent=`Điểm ${i+1}: bản vẽ lệch nhau`;a.onclick=()=>pick(i);b.append(a)}});
   const vl=h.object.material.userData.vl;if(vl){const a=document.createElement('button');a.className='vlb';a.textContent='Vật liệu: '+VLIEU[vl].n;a.onclick=()=>{b.hidden=true;showMat(vl)};b.append(a)}
   if(k){const a=document.createElement('button');a.textContent=(cur=='part'&&part==k?'Đang đọc: ':'Đọc đối chiếu: ')+PARTS[k].n;a.onclick=()=>{b.hidden=true;showPart(k,0)};b.append(a)}b.hidden=false};
 $('#dem').onclick=()=>{den.dem=!den.dem;if(den.dem&&!den.bat.size)den.bat=new Set(CANH.khach[1]);datDen()};
 $('#ms').onclick=()=>{measure=!measure;$('#ms').setAttribute('aria-pressed',measure);st.classList.toggle('measure',measure);clearM();hint.classList.remove('off');hint.textContent=measure?'Bấm hai điểm trên mô hình để đo.':say[mode]};
 let dn=null;cv.addEventListener('pointerdown',e=>{if(!measure)hint.classList.add('off');dn={x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,id:e.pointerId};fly=null;if(walk)cv.setPointerCapture(e.pointerId)});
 cv.addEventListener('pointermove',e=>{if(!walk||!dn||e.pointerId!=dn.id)return;yaw-=(e.clientX-dn.lx)*.004;pitch=Math.max(-1.3,Math.min(1.3,pitch+(e.clientY-dn.ly)*.004));dn.lx=e.clientX;dn.ly=e.clientY;inval()});
 cv.addEventListener('pointerup',e=>{if(dn&&Math.hypot(e.clientX-dn.x,e.clientY-dn.y)<5)click(e);dn=null});cv.addEventListener('pointercancel',()=>dn=null);
 cv.addEventListener('wheel',e=>{if(walk){e.preventDefault();step(-Math.sign(e.deltaY)*.25,0)}},{passive:false});
 const keys={},step=(f,s)=>{cam.position.x+=Math.cos(yaw)*f-Math.sin(yaw)*s;cam.position.z+=Math.sin(yaw)*f+Math.cos(yaw)*s;inval()};
 const km={w:'w',a:'a',s:'s',d:'d',arrowup:'w',arrowdown:'s',arrowleft:'a',arrowright:'d'};
 addEventListener('keydown',e=>{const k=km[e.key.toLowerCase()];if(walk&&k&&!/INPUT/.test(e.target.tagName)){keys[k]=1;fly=null;e.preventDefault();inval()}});addEventListener('keyup',e=>{delete keys[km[e.key.toLowerCase()]]});addEventListener('blur',()=>{for(const k in keys)delete keys[k]});
 for(const b of $('#pad').children){b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys[b.dataset.k]=1;fly=null;inval()};b.onpointerup=b.onpointercancel=()=>delete keys[b.dataset.k];b.onclick=e=>{if(!e.detail)step({w:.4,s:-.4}[b.dataset.k]||0,{d:.4,a:-.4}[b.dataset.k]||0)}}
 // ---------- nút
 $('#views').addEventListener('click',e=>{if(!e.target.dataset.v)return;if(e.target.dataset.v=='pour')return pour();if(sel>=0)pick(-1);if(ck>=0)pickCheck(-1);mark('');view(e.target.dataset.v)});
 const enter=i=>{const r=ROOMS[i];view('walk',[...r[5],1.6],[...r[6],1.25])};
 // ---------- khung đánh dấu phòng, tìm phần nhà theo điểm bấm
 const mark=k=>{if(hl){sc.remove(hl);hl.geometry.dispose();hl=null}const r=PARTS[k]&&PARTS[k].r;if(r){const g=new THREE.BoxGeometry(r[1]-r[0],2.6,r[3]-r[2]),e=new THREE.EdgesGeometry(g);e.translate((r[0]+r[1])/2,1.28-(+k.slice(1)>11?.45:0),-(r[2]+r[3])/2);hl=new THREE.LineSegments(e,new THREE.LineBasicMaterial({color:css('--hot'),depthTest:false}));hl.renderOrder=8;hl.visible=!walk;sc.add(hl)}inval()};
 const seePart=k=>{const p=PARTS[k];if(!p.r)return view(...p.go);const r=p.r,x=(r[0]+r[1])/2,y=(r[2]+r[3])/2,s=Math.max(r[1]-r[0],r[3]-r[2],4)*Math.max(1,1.3/(st.clientWidth/st.clientHeight));if(k=='r13'){view('all',[-24,-11,10],[-6.5,2.9,.5]);return}view('plan',[x-s*.35,y-s*.95,s*1.55],[x,y,.4])};
 const partAt=h=>{let l='';for(const k in LAYERS)if(h.object.parent==H.G[k]||(h.object.parent&&h.object.parent.parent==H.G[k]))l=k;if(l=='roof')return'mai';if(l=='asb')return'r12';if(l=='water')return'nuoc';if(l=='yard')return'r13';if(l=='struct'||l=='slab')return h.point.y<-.05?'mong':'khung';if(l=='ground'||!l)return'';
  if(l=='wall'&&(h.point.z>.05||h.point.z<-5.85))return'khung';const p=h.point.clone().add(cam.position.clone().sub(h.point).normalize().multiplyScalar(.2)),x=Math.max(.1,Math.min(32,p.x)),y=Math.max(.1,Math.min(5.7,-p.z));for(let i=0;i<13;i++){const r=PARTS['r'+i].r;if(x>=r[0]&&x<=r[1]&&y>=r[2]&&y<=r[3])return'r'+i}return x>13&&x<16?'r5':'r8'};
 $('#t-layer').addEventListener('change',e=>{const l=e.target.dataset.l;if(l)on[l]=e.target.checked?1:0;if(l||e.target.id=='ghost')apply();inval()});
 $('#cutax').onclick=e=>{const a=e.target.dataset.a;if(a!=null)setCut(a,{x:13.5,y:2,z:2.5}[a]||0)};$('#cutv').oninput=e=>setCut(cut.a,+e.target.value,cut.f);$('#flip').onclick=()=>setCut(cut.a,cut.v,-cut.f);
 ct.addEventListener('change',()=>inval());
 const ro=new ResizeObserver(()=>{const w=st.clientWidth,h=st.clientHeight;if(!w||!h)return;rd.setSize(w,h,false);const a=w/h;cam.aspect=a;if(mode=='ren')cam.fov=renFov(a);cam.updateProjectionMatrix();
  // giữ nhà vừa khung khi bảng bên đổi cỡ
  if(asp&&!walk&&mode!='ren'){const k=farK(a)/farK(asp);if(Math.abs(k-1)>1e-4){const s=(p,t)=>p.sub(t).multiplyScalar(k).add(t);if(fly)s(fly.b.p,fly.b.t);s(cam.position,ct.target);ct.update()}}asp=a;
  if(live)draw();else inval()});ro.observe(st);
 const mo=new MutationObserver(paint);mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});matchMedia('(prefers-color-scheme:dark)').addEventListener('change',paint);
 let last=performance.now();const draw=()=>{if(walk)cam.lookAt(cam.position.x+Math.cos(pitch)*Math.cos(yaw),cam.position.y+Math.sin(pitch),cam.position.z+Math.cos(pitch)*Math.sin(yaw));if(sh){rd.shadowMap.needsUpdate=true;sh=false}if(sc.fog){sc.fog.near=Math.max(55,cam.position.distanceTo(ct.target)+30);sc.fog.far=sc.fog.near+70}rd.render(sc,cam);place2();need=false};
 const loop=t=>{requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000);last=t;
  if(fly){const k=Math.min(1,(t-fly.s)/800),q=k<.5?2*k*k:1-2*(1-k)*(1-k);place(fly.a.p.clone().lerp(fly.b.p,q),fly.a.t.clone().lerp(fly.b.t,q));if(k==1)fly=null;need=true}
  if(walk){const f=(keys.w?1:0)-(keys.s?1:0),s=(keys.d?1:0)-(keys.a?1:0);if(f||s)step(f*2.2*dt,s*2.2*dt)}if(need)draw()};
 const syncRoof=()=>{for(const k of[0,1]){const b=$('#r'+k);b&&b.setAttribute('aria-pressed',ver==k)}};
 const roof=k=>{if(k!=ver){ver=k;load()}syncRoof();hint.classList.remove('off');hint.textContent=k?'Đang thử số của KT-02: trước +6,350, sau +5,750. Mép mái trước tụt thấp hơn đỉnh cửa.':say[mode]};
 return{den(){H.den(den.bat,MAUDEN[den.mau][1],den.dem);$('#dem').setAttribute('aria-pressed',den.dem);light();paint();inval()},checks,see:c=>{if(ver){ver=0;load()}c?view('pour',c.cam,c.to):view('pour')},pins,roof,syncRoof,enter,mark,vat:g=>{if(ver){ver=0;load()}mark('');view(...g);if(g[3]){on.yard=0;apply()}},part:k=>{if(ver){ver=0;load()}seePart(k)},go:q=>{if(ver&&!q.roof){ver=0;load()}q.cam?view(q.v,q.cam,q.to):view(q.v);if(q.v=='mep')setCut('',0)},tab:k=>{const s=sunny;sunny=k=='sun';if(k=='den'&&!den.moi){den.moi=1;den.dem=true;if(!den.bat.size)den.bat=new Set(CANH.het[1]);drawDen();H.den(den.bat,MAUDEN[den.mau][1],true);if(!/walk|plan/.test(mode)){mark('');view('plan')}}light();H&&paint();inval()},
  boot(){on={};load();view('all');light();live=true;last=performance.now();if(!location.search.includes('still'))requestAnimationFrame(loop);self.__t={draw,view,cam,setCut,place,V,solar,H:()=>H,rd}}};
}
}
