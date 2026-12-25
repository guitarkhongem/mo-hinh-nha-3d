// Dựng hình ngôi nhà. Mọi kích thước là mét, theo hệ x, y, z trong data.js.
const LAYERS={roof:'Mái ngói, mái kính',slab:'Sàn mái bê tông',ceil:'Trần thạch cao',wall:'Tường',door:'Cửa',furn:'Nội thất',struct:'Cột, dầm, móng',floor:'Nền nhà',water:'Ống nước, bồn, bể',check:'Dấu kiểm tra trước khi đổ bê tông',yard:'Cổng, mái xe, sân trước (theo ảnh)',ground:'Mặt đất'};
function buildHouse(roofVer,clip){
 const G={},root=new THREE.Group();for(const k in LAYERS){G[k]=new THREE.Group();root.add(G[k])}
 const cache={};
 const M=(c,o={})=>{const key=c+JSON.stringify(o);if(cache[key])return cache[key];
  const m=new THREE.MeshLambertMaterial({color:c,side:THREE.DoubleSide,clippingPlanes:clip,clipShadows:true,...o});m.color.convertSRGBToLinear();
  // mặt trong của khối bị cắt tô màu đậm để nhìn ra phần vật liệu bị cắt
  if(!o.transparent&&!o.map)m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\nif(!gl_FrontFacing&&opacity>0.9) gl_FragColor=vec4(0.27,0.30,0.33,1.0);')};
  return cache[key]=m};
 const add=(l,g,m,i)=>{const k=new THREE.Mesh(g,m);k.castShadow=!m.transparent;k.receiveShadow=true;if(i)k.userData.i=i;G[l].add(k);return k};
 const box=(l,x1,x2,y1,y2,z1,z2,m,i)=>{const g=new THREE.BoxGeometry(x2-x1,z2-z1,y2-y1);g.translate((x1+x2)/2,(z1+z2)/2,-(y1+y2)/2);return add(l,g,m,i)};
 const path=(P,pts)=>{pts.forEach((p,i)=>i?P.lineTo(p[0],p[1]):P.moveTo(p[0],p[1]));P.closePath();return P};
 const ext=(s,d)=>new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:16});
 // ô mở: a,b dọc tường; z đáy; h cao; r bo góc trên; rl/rr bo riêng; o tròn
 const open=(P,h)=>{if(h.o){P.absarc((h.a+h.b)/2,h.z+h.h/2,h.h/2,0,Math.PI*2,true);return P}
  const l=h.rl??h.r??0,r=h.rr??h.r??0,t=h.z+h.h;P.moveTo(h.a,h.z);P.lineTo(h.a,t-l);if(l)P.absarc(h.a+l,t-l,l,Math.PI,Math.PI/2,true);P.lineTo(h.b-r,t);if(r)P.absarc(h.b-r,t-r,r,Math.PI/2,0,true);P.lineTo(h.b,h.z);P.closePath();return P};
 const prof=(a,b,z,top)=>Array.isArray(top)?[[a,z],[b,z],...top]:[[a,z],[b,z],[b,top],[a,top]];
 const sh=(a,b,z,top,H=[])=>{const s=path(new THREE.Shape(),prof(a,b,z,top));H.forEach(h=>s.holes.push(open(new THREE.Path(),h)));return s};
 const wx=(l,y1,y2,x1,x2,z,top,H,m,i)=>{const g=ext(sh(x1,x2,z,top,H),y2-y1);g.translate(0,0,-y2);return add(l,g,m,i)};
 const wy=(l,x1,x2,y1,y2,z,top,H,m,i)=>{const g=ext(sh(y1,y2,z,top,H),x2-x1);g.rotateY(Math.PI/2);g.translate(x1,0,0);return add(l,g,m,i)};
 const flat=(l,s,z1,z2,m,i)=>{const g=ext(s,z2-z1);g.rotateX(-Math.PI/2);g.translate(0,z1,0);return add(l,g,m,i)};
 const rect=(x1,x2,y1,y2)=>[[x1,y1],[x2,y1],[x2,y2],[x1,y2]];
 // góc tường cong: tâm, r ngoài, r trong, góc đầu, góc cuối
 const bend=(cx,cy,R,r,a1,a2,z1,z2)=>{const s=new THREE.Shape();s.absarc(cx,cy,R,a1,a2,false);s.absarc(cx,cy,r,a2,a1,true);s.closePath();return flat('wall',s,z1,z2,wall,WI)};
 const greyW=M('#85888a'),wall=M('#eadcbd'),inn=M('#f5f1e6'),conc=M('#a9b0b3'),wood=M('#74452a'),dark=M('#4a4038'),glass=M('#9fd0e2',{transparent:true,opacity:.32,depthWrite:false}),
  WI=['Tường xây','Tường 200 hoặc 150 mm','KT-03'];

 // ---- MÁI
 const F=roofVer?{r:7.525,z:6.35,s:(6.35-4.261)/4.325}:{r:7.525,z:5.75,s:(5.75-4.261)/4.325};
 const R=roofVer?{r:22.25,z:5.75,s:(5.75-4.256)/6.85}:{r:22.25,z:6.35,s:(6.35-4.256)/6.85};
 const zt=x=>{const k=x<13.6?F:R;return k.z-k.s*Math.abs(x-k.r)},T=.145;
 const cv=document.createElement('canvas');cv.width=cv.height=128;const c=cv.getContext('2d');c.fillStyle='#3d4653';c.fillRect(0,0,128,128);
 for(let i=0;i<2;i++)for(let j=0;j<2;j++){c.fillStyle=['#465060','#3b4452','#3f4957','#4a5465'][i*2+j];c.fillRect(i*64+1,j*64,62,58)}c.fillStyle='#232a34';c.fillRect(0,58,128,6);c.fillRect(0,122,128,6);
 const tx=new THREE.CanvasTexture(cv);tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.anisotropy=8;tx.encoding=THREE.sRGBEncoding;
 const tile=M('#ffffff',{map:tx}),rs=M('#4a4f57');
 const roof=(k,x1,x2,y1,y2,nm)=>{const pts=[];const xs=x1<k.r&&x2>k.r?[x1,k.r,x2]:[x1,x2];xs.forEach(x=>pts.push([x,zt(x)]));[...xs].reverse().forEach(x=>pts.push([x,zt(x)-T]));
  const g=ext(path(new THREE.Shape(),pts),y2-y1);g.translate(0,0,-y2);
  const inf=[nm,`Đỉnh +${k.z.toFixed(3).replace('.',',')}, dốc ${(Math.atan(k.s)*180/Math.PI).toFixed(0)}°`,roofVer?'Thử theo KT-02, KT-04':'KT-06, 07, 09, 11'];add('roof',g,rs,inf);
  for(let i=0;i<xs.length-1;i++){const a=xs[i],b=xs[i+1],L=Math.hypot(b-a,zt(b)-zt(a)),bg=new THREE.BufferGeometry(),h=.012;
   bg.setAttribute('position',new THREE.Float32BufferAttribute([a,zt(a)+h,-y1,b,zt(b)+h,-y1,b,zt(b)+h,-y2,a,zt(a)+h,-y2],3));
   const up=zt(b)>zt(a),u=(y2-y1)/.66,v=L/.66;bg.setAttribute('uv',new THREE.Float32BufferAttribute(up?[0,0,0,v,u,v,u,0]:[0,v,0,0,u,0,u,v],2));bg.setIndex([0,1,2,0,2,3]);bg.computeVertexNormals();add('roof',bg,tile,inf)}
  };
 roof(F,-.9,12.25,.1,5.7,'Mái trước');roof(R,15,31.5,.1,5.1,'Mái sau');roof(R,15,19.15,5.1,5.7,'Mái sau');roof(R,22.75,31.5,5.1,5.7,'Mái sau');
 box('roof',-1.07,-.9,.1,5.7,zt(-.9)-.2,zt(-.9)-.05,M('#c3cacd'),['Máng inox thu nước','Rộng 170 mm','KT-04, KT-06']);
 box('roof',12.175,15.075,-.1,4.4,5.01,5.022,glass,['Mái kính sân trong','Kính dán an toàn 12 mm, 2,9 × 4,5 m, cao +4,95','KT-13']);
 for(let i=0;i<5;i++)box('roof',12.375+i*.6175,12.405+i*.6175,-.1,4.2,4.95,5.01,dark);
 for(let i=0;i<8;i++)box('roof',12.375,14.875,-.1+i*.61,-.07+i*.61,4.95,5.01,dark);
 const SK=['Tường đỡ mái kính','Cao đến +4,95','KT-13'];
 wy('roof',12.375,12.575,.1,4.0,3.85,4.95,[],wall,SK);wy('roof',14.675,14.875,.1,4.0,3.85,4.95,[],wall,SK);
 wx('roof',4.0,4.2,12.375,14.875,3.85,4.95,[{a:12.975,b:14.275,z:4.45,h:.4}],wall,SK);
 for(let i=0;i<5;i++)box('roof',12.975,14.275,4.05,4.15,4.47+i*.08,4.49+i*.08,dark,['Lam thoáng','1300 × 400','KT-07, KT-13']);
 const LW=['Tường khe lấy sáng','Cao đến +6,65','KT-12, KC.21'];
 wx('roof',5.1,5.3,19.15,22.75,3.85,6.65,[],wall,LW);box('roof',19.15,19.35,5.3,5.7,3.85,6.65,wall,LW);box('roof',22.55,22.75,5.3,5.7,3.85,6.65,wall,LW);
 // tường thu hồi trên sàn mái
 for(const x of[3.2,11.85,15.4,29.1])box('roof',x-.1,x+.1,.1,5.7,3.85,zt(x)-T-.01,inn,['Tường thu hồi','Đỡ mái trên sàn +3,85','KT-09']);

 // ---- TƯỜNG BIÊN
 const P=.15,side=(b)=>{const t=[[32.2,2],[31.2,2],[31.2,zt(31.2)+P]];
  if(b)t.push([22.75,zt(22.75)+P],[22.75,6.65],[19.15,6.65],[19.15,zt(19.15)+P]);else t.push([22.25,zt(22.25)+P]);
  t.push([15.3,zt(15.3)+P],[15.3,4.05]);if(!b)t.push([14.875,4.05],[14.875,4.95],[12.375,4.95],[12.375,4.05]);
  t.push([11.95,4.05],[11.95,zt(11.95)+P],[7.525,F.z+P]);const s=b?-.6:-.1;t.push([s,zt(s)+P]);return[s,t]};
 let[s0,tA]=side(0);wx('wall',-.1,.1,s0,32.2,-.5,tA,[],greyW,['Tường biên trục A','200 mm, quay hướng Tây Bắc','KT-03, KT-06']);
 let[s1,tB]=side(1);wx('wall',5.7,5.9,s1,32.2,-.5,tB,[{a:19.35,b:22.55,z:.6,h:2.2}],greyW,['Tường biên trục B','200 mm, quay hướng Đông Nam','KT-03, KT-07']);
 for(let i=0;i<16;i++)box('wall',19.35+i*.2,19.39+i*.2,5.78,5.88,.6,2.8,inn,['Gạch thông gió','3200 × 2200, bậu 0,6 m','KT-12']);
 for(let i=1;i<11;i++)box('wall',19.35,22.55,5.785,5.875,.58+i*.2,.62+i*.2,inn);
 box('wall',32,32.2,-.1,5.9,-.5,2,greyW,['Tường rào sau','Cao +2,0. Bộ KC chưa có móng','KT-09']);
 // mặt trong tường biên sơn sáng
 wx('wall',.1,.104,.1,3.1,-.05,2.95,[],inn,WI);wx('wall',.1,.104,3.3,29,-.05,3.73,[],inn,WI);wx('wall',5.696,5.7,3.3,19.17,-.05,3.73,[],inn,WI);wx('wall',5.696,5.7,22.73,29,-.05,3.73,[],inn,WI);
 // ---- TƯỜNG TRONG
 const top=3.73;
 const fr=x=>zt(x)-T-.01;
 wy('wall',-.1,.1,.1,2.3,-.5,fr(-.1),[{a:.6,b:1.8,z:1,h:1.2,o:1}],wall,['Tường mặt tiền phòng thờ','Cửa sổ tròn S1 đường kính 1,2 m','KT-05']);
 {const s=new THREE.Shape();s.absarc(.4,2.3,.5,Math.PI/2,Math.PI,false);s.absarc(.4,2.3,.3,Math.PI,Math.PI/2,true);s.closePath();flat('wall',s,-.5,fr(-.1),wall,['Góc tường cong','R500','KT-14'])}
 wx('wall',2.6,2.8,.4,3.3,-.5,[[3.3,3.73],[3.1,fr(3.1)],[.4,fr(.4)]],[],wall,WI);
 wy('wall',3.1,3.3,2.8,5.7,-.05,top,[{a:3,b:5.2,z:0,h:2.8,r:.5}],wall,['Tường cửa chính','Cửa D1 2200 × 2800','KT-05, KT-20']);
 wy('wall',3.1,3.3,.1,2.6,-.05,top,[{a:.9,b:2.55,z:0,h:2.4}],inn,['Tường phòng thờ','Ô mở rộng 1,7 m, cao 2,4 m','KT-03, KT-11']);
 wy('wall',7.8,8,.1,.9,-.05,top,[],inn,WI);
 wy('wall',11.775,11.925,.1,4.5,-.05,top,[{a:2.3,b:3.98,z:0,h:2.8,rl:.5}],inn,['Tường giữa bếp và sân trong','Ô mở 1,7 × 2,8 m','KT-03, KT-10']);
 wy('wall',11.775,11.925,4.5,5.7,-.05,top,[],inn,WI);
 bend(12.275,4.5,.5,.35,Math.PI,1.5*Math.PI,-.05,top);
 wx('wall',4,4.15,12.275,14.075,-.05,top,[],inn,WI);
 wy('wall',13.925,14.075,4.15,5.7,-.05,top,[{a:4.25,b:5,z:0,h:2.4,r:.375}],inn,WI);
 wy('wall',15.325,15.475,1.3,5.7,-.05,top,[{a:2.37,b:4,z:.9,h:1}],inn,['Tường phòng hai giường','Ô cửa sổ 1630 × 1000 chưa có mã cửa','KT-03, KT-09']);
 wx('wall',1.3,1.45,15.475,23.425,-.05,top,[{a:15.575,b:16.475,z:0,h:2.4,r:.45},{a:19.425,b:20.325,z:0,h:2.4,r:.45}],inn,WI);
 wx('wall',1.3,1.45,23.425,24.4,2.4,top,[],inn,WI);
 wy('wall',19.175,19.325,1.45,5.7,-.05,top,[],inn,WI);wy('wall',22.575,22.725,1.45,5.7,-.05,top,[],inn,WI);
 wx('wall',5.15,5.3,19.3,22.6,-.05,top,[{a:19.325,b:22.575,z:.6,h:2.2}],inn,['Tường cửa sổ S2','Ô 3250 × 2200, bậu 0,6 m','KT-12, KT-24']);
 bend(24.6,1.3,.2,.05,Math.PI,1.5*Math.PI,-.05,top);
 wy('wall',24.4,24.55,1.3,2.8,-.05,top,[{a:1.8,b:2.55,z:0,h:2.4,r:.375}],inn,WI);
 wx('wall',1.1,1.25,24.6,27.7,-.05,top,[],inn,WI);wx('wall',2.65,2.8,24.55,29.2,-.3,top,[],inn,WI);
 wy('wall',27.5,27.7,1.1,2.65,-.3,top,[{a:1.45,b:2.45,z:1.8,h:.6}],inn,WI);
 wy('wall',26.55,26.7,.1,1.1,-.05,top,[{a:.15,b:1.05,z:0,h:2.4,r:.45}],inn,WI);
 wy('wall',29,29.2,2.8,5.7,-.3,top,[{a:2.82,b:5.68,z:0,h:2.4}],wall,['Tường cửa sau','Cửa D4 2900 × 2400','KT-22']);

 // ---- SÀN MÁI, TRẦN
 {const s=path(new THREE.Shape(),rect(3.1,29.2,-.095,5.895));s.holes.push(path(new THREE.Path(),rect(12.575,14.675,.1,4)),path(new THREE.Path(),rect(19.35,22.55,5.3,5.7)));flat('slab',s,3.73,3.85,conc,['Sàn mái bê tông','Dày 120 mm, mặt trên +3,85','KC.14'])}
 const ce=M('#fbfaf5'),C=(x1,x2,y1,y2,z)=>box('ceil',x1,x2,y1,y2,z,z+.012,ce,['Trần thạch cao',`Cao +${z.toFixed(2).replace('.',',')}`,'KT-17']);
 C(.1,3.1,.1,2.6,2.8);C(3.3,7.9,.1,5.7,3.3);C(7.9,11.775,.1,5.7,3.3);C(11.925,13.925,4.15,5.7,2.8);C(15.475,19.175,1.45,5.7,3.3);C(19.325,22.575,1.45,5.15,3.3);C(22.725,29,2.8,5.7,3.3);C(22.725,24.4,1.45,2.8,3.3);C(24.55,27.5,1.25,2.65,2.8);C(15.325,26.55,.1,1.3,3.3);

 // ---- NỀN
 const fl=(x1,x2,y1,y2,z,m,i)=>box('floor',x1,x2,y1,y2,z-.12,z,m,i);
 const stone=M('#dcd8cf'),wd=M('#c49a6c'),wet=M('#b9c6c9'),yard=M('#a9a59a');
 fl(3.1,11.85,.1,5.7,0,stone,['Nền phòng khách, bếp','±0,000','KT-18']);fl(.1,3.1,.1,2.7,0,stone,['Nền phòng thờ','±0,000','KT-18']);fl(11.85,15.4,.1,4.1,0,M('#c9c3b2'),['Nền sân trong','±0,000','KT-18']);
 fl(14,15.4,4.1,5.7,0,stone);fl(11.85,14,4.1,5.7,-.05,wet,['Nền WC 01','−0,050','KT-15']);fl(15.4,24.5,.1,5.7,0,wd,['Nền phòng ngủ, hành lang','±0,000','KT-18']);fl(24.5,29.1,2.7,5.7,0,wd);fl(24.5,27.7,.1,1.2,0,wd);
 fl(24.5,27.6,1.2,2.7,-.05,wet,['Nền WC 02','−0,050','KT-16']);fl(27.7,29.2,.1,2.7,-.15,yard,['Nền khu giặt','−0,150','KT-03']);fl(29.2,32,.1,5.7,-.3,yard,['Nền sân sau','−0,300','KT-03']);
 fl(.4,3.1,2.8,5.7,-.05,stone,['Nền sảnh','−0,050','KT-14']);
 const st=M('#cfc9bb');box('floor',-.1,.45,3.4,5.7,-.5,-.2,st,['Bậc cấp','Mỗi bậc cao 150 mm','KT-14']);box('floor',-.6,-.1,1.45,5.7,-.5,-.35,st,['Bậc cấp','Mỗi bậc cao 150 mm','KT-14']);box('floor',.4,.5,2.8,5.7,-.5,-.17,st);

 // ---- CỬA. leaf: bản lề hx,hy, hướng khi đóng (rad), góc mở
 const leaf=(hx,hy,dir,sw,w,h,r,gl,i,z0=0)=>{const g=new THREE.Group(),s=open(new THREE.Shape(),{a:0,b:w,z:0,h,r});
  const mk=(sh,d,m)=>{const e=ext(sh,d);e.translate(0,0,-d/2);const k=new THREE.Mesh(e,m);k.castShadow=!m.transparent;k.receiveShadow=true;k.userData.i=i;g.add(k)};
  if(gl){s.holes.push(open(new THREE.Path(),{a:.09,b:w-.09,z:.09,h:h-.18,r:Math.max(0,r-.09)}));mk(s,.045,wood);mk(open(new THREE.Shape(),{a:.09,b:w-.09,z:.09,h:h-.18,r:Math.max(0,r-.09)}),.01,glass)}else mk(s,.04,wood);
  g.position.set(hx,z0,-hy);g.rotation.y=dir+sw;G.door.add(g)};
 const Y=Math.PI/2,frame=(ax,pos,o,i,gl)=>{const s=open(new THREE.Shape(),o),q={...o,a:o.a+.05,b:o.b-.05,z:o.z+(o.z>.01?.05:-.0),h:o.h-(o.z>.01?.1:.05),r:o.r?o.r-.05:0};s.holes.push(open(new THREE.Path(),{...q,z:q.z+.001}));
  const f=(sh,d,m)=>{const g=ext(sh,d);g.translate(0,0,-d/2);if(ax=='y')g.rotateY(Y);g.translate(ax=='y'?pos:0,0,ax=='y'?0:-pos);add('door',g,m,i)};f(s,.1,wood);if(gl)f(open(new THREE.Shape(),q),.01,glass)};
 let i=['Cửa chính D1','2200 × 2800, nhôm kính 2 cánh','KT-20'];frame('y',3.2,{a:3,b:5.2,z:0,h:2.8,r:.5},i);
 leaf(3.15,3.06,Y,1.35,1.04,2.15,0,1,i);leaf(3.15,5.14,-Y,-1.35,1.04,2.15,0,1,i);
 {const o={a:3.05,b:5.15,z:2.2,h:.55,r:.45},g=ext(open(new THREE.Shape(),o),.01);g.rotateY(Y);g.translate(3.2,0,0);add('door',g,glass,i);box('door',3.16,3.24,3.05,5.15,2.15,2.2,wood,i)}
 {const mo=(o,q,p,ax)=>{const s=open(new THREE.Shape(),o);s.holes.push(open(new THREE.Path(),q));const g=ext(s,.03);g.rotateY(Y);g.translate(p,0,0);add('door',g,M('#f1efe8'),['Phào cửa đắp nổi','100 × 20 mm','KT-05'])};mo({a:.5,b:1.9,z:.9,h:1.4,o:1},{a:.6,b:1.8,z:1,h:1.2,o:1},-.13);mo({a:2.9,b:5.3,z:-.04,h:2.94,r:.6},{a:3,b:5.2,z:0,h:2.8,r:.5},3.07)}
 i=['Cửa sổ tròn S1','1200 × 1200, mở lật','KT-23'];{const s=open(new THREE.Shape(),{a:.6,b:1.8,z:1,h:1.2,o:1});s.holes.push(open(new THREE.Path(),{a:.66,b:1.74,z:1.06,h:1.08,o:1}));let g=ext(s,.08);g.rotateY(Y);g.translate(-.04,0,0);add('door',g,wood,i);g=ext(open(new THREE.Shape(),{a:.66,b:1.74,z:1.06,h:1.08,o:1}),.01);g.rotateY(Y);add('door',g,glass,i);for(const z of[1.33,1.83])box('door',-.03,.03,.68,1.72,z-.025,z+.025,wood,i)}
 i=['Cửa phòng D2','900 × 2400, composite','KT-20'];frame('x',1.375,{a:15.575,b:16.475,z:0,h:2.4,r:.45},i);leaf(15.63,1.42,0,1.45,.8,2.33,.4,0,i);
 frame('x',1.375,{a:19.425,b:20.325,z:0,h:2.4,r:.45},i);leaf(19.48,1.42,0,1.45,.8,2.33,.4,0,i);frame('x',1.375,{a:23.425,b:24.325,z:0,h:2.4,r:.45},i);leaf(23.48,1.42,0,1.45,.8,2.33,.4,0,i);
 i=['Cửa WC DW1','750 × 2400, composite','KT-21'];frame('y',14,{a:4.25,b:5,z:0,h:2.4,r:.375},i);leaf(13.95,4.3,Y,1.4,.65,2.33,.32,0,i);frame('y',24.47,{a:1.8,b:2.55,z:0,h:2.4,r:.375},i);leaf(24.52,2.5,-Y,1.4,.65,2.33,.32,0,i);
 i=['Cửa cuối hành lang D3','900 × 2400, nhôm kính','KT-21'];frame('y',26.62,{a:.15,b:1.05,z:0,h:2.4,r:.45},i);leaf(26.67,.2,Y,-1.4,.79,2.34,.39,1,i);
 i=['Cửa sân sau D4','2900 × 2400, nhôm kính 4 cánh','KT-22'];frame('y',29.1,{a:2.82,b:5.68,z:0,h:2.4},i);leaf(29.12,2.87,Y,0,.69,2.34,0,1,i);leaf(29.12,3.56,Y,0,.69,2.34,0,1,i);leaf(29.12,4.25,Y,0,.69,2.34,0,1,i);leaf(29.12,4.94,Y,0,.69,2.34,0,1,i);
 i=['Cửa sổ WC SW1','1000 × 600, mở lật','KT-23'];frame('y',27.6,{a:1.45,b:2.45,z:1.8,h:.6},i,1);
 i=['Cửa sổ S2','Dựng 3250 × 2200 theo hình vẽ. Phần chữ KT-24 ghi 1000 × 600','KT-19, KT-24'];for(let k=0;k<4;k++)frame('x',5.225+(k%3?.03:0),{a:19.335+k*.8075,b:20.1425+k*.8075,z:.61,h:2.18},i,1);

 // ---- KẾT CẤU (thu 15 mm để không trùng mặt tường)
 const e=.015,col=(n,x,y,zt,l)=>{box('struct',x-.1+e,x+.1-e,y-.1+e,y+.1-e,-1.4,zt,conc,[`Cột ${n}`,`200 × 200, đỉnh +${zt.toFixed(2).replace('.',',')}`,'KC.05, KC.06, KC.07'])};
 const hexa=(x1,x2,y1,y2,a1,a2,b1,b2,z1,z2,m,i)=>{const g=new THREE.BoxGeometry(1,1,1),p=g.attributes.position;for(let k=0;k<p.count;k++){const u=p.getX(k)>0,t=p.getY(k)>0,w=p.getZ(k)<0;p.setXYZ(k,t?(u?a2:a1):(u?x2:x1),t?z2:z1,-(t?(w?b2:b1):(w?y2:y1)))}g.computeVertexNormals();add('struct',g,m,i)};
 const foot=(x,b,l,r,n)=>{const y1=b?4.7:-.1,y2=b?5.9:1.1,i=[`Móng ${n}`,`${(l+r).toFixed(1).replace('.',',')} × 1,2 m, đáy bê tông −1,80`,'KC.03, KC.04'];box('struct',x-l,x+r,y1,y2,-1.8,-1.55,conc,i);hexa(x-l,x+r,y1,y2,x-.15,x+.15,b?5.65:-.1,b?5.9:.15,-1.55,-1.3,conc,i)};
 const tp={1:['C1',3,3],2:['C2',4.15,4.15],3:['C4',5.5,5.5],4:['C2',4.15,4.15],5:['C2',4.15,4.15],6:['C5 / C8',5.35,6.65],7:['C6 / C8',6.13,6.65],8:['C7',4.63,4.63],9:['C3',4.15,4.15]};
 for(const k in tp){const x=GRID[k];col(tp[k][0],x,0,tp[k][1]);col(tp[k][0],x,5.8,tp[k][2]);const[l,r,n]=k==1?[.6,.6,'M3']:k==9?[.4,1,'M2']:[.9,.9,'M1'];foot(x,0,l,r,n);foot(x,1,l,r,n)}
 const red=M('#d5382a');for(const y of[0,5.8])box('struct',31-e,31.2+e,y-.1-e,y+.1+e,-.5,zt(31.2)-.2,red,['Cột chỉ có trên kiến trúc','Bộ KC không có cột và móng này','KT-01, KT-03; KC.03']);
 const beams=[],arc=(l,cx,cy,g,z1,z2,m,i)=>{const s=new THREE.Shape();s.absarc(cx,cy,.5+g,Math.PI/2,Math.PI,false);s.absarc(cx,cy,.3-g,Math.PI,Math.PI/2,true);s.closePath();return flat(l,s,z1,z2,m,i)};
 // góc dầm bo cong: D-4 quay về trục A, D-11 quay về trục B
 const bow=(cx,cy,h,n)=>{const i=[`Dầm móng ${n}`,`Đoạn bo cong, cao ${h*1000} mm, mặt trên −0,05`,'KC.09, KC.10'];if(n=='D-4')return arc('struct',cx,cy,-e,-.05-h,-.05,conc,i);const s=new THREE.Shape();s.absarc(cx,cy,.5-e,Math.PI,1.5*Math.PI,false);s.absarc(cx,cy,.3+e,1.5*Math.PI,Math.PI,true);s.closePath();flat('struct',s,-.05-h,-.05,conc,i)};
 const D=(x1,x2,y1,y2,h,n)=>beams.push([x1,x2,y1,y2,h])&&box('struct',x1+e,x2-e,y1+e,y2-e,-.05-h,-.05,conc,[`Dầm móng ${n}`,`Cao ${h*1000} mm, mặt trên −0,05`,'KC.09, KC.10']);
 D(-.6,29.2,5.7,5.9,.35,'D-1');D(-.1,29.2,-.1,.1,.35,'D-2');
 D(3.1,3.3,.1,5.7,.4,'D-3');D(7.8,8,.1,5.7,.4,'D-10');D(11.75,11.95,.1,5.7,.4,'D-9');for(const x of[15.4,19.25,22.65])D(x-.1,x+.1,.1,5.7,.4,'D-8');D(27.5,27.7,.1,5.7,.4,'D-7');D(29,29.2,2.7,5.7,.35,'D-5');D(-.1,.1,.1,2.3,.4,'D-4');D(.4,3.1,2.6,2.8,.4,'D-4');bow(.4,2.3,.4,'D-4');
 D(12.25,15.3,4,4.2,.35,'D-11');bow(12.25,4.5,.35,'D-11');D(13.93,14.08,4.2,5.7,.35,'D-12');D(15.5,22.55,1.28,1.48,.35,'D-13');D(22.75,24.55,1.05,1.45,.35,'D-15');D(24.55,27.5,1.05,1.25,.35,'D-15');D(22.75,29,2.63,2.83,.35,'D-6');D(24.4,24.55,1.45,2.63,.35,'D-14');
 const B=(x1,x2,y1,y2,h,n)=>box('struct',x1+e,x2-e,y1+e,y2-e,3.85-h,3.845,conc,[`Dầm sàn mái ${n}`,`200 × ${h*1000}, mặt trên +3,85`,'KC.14, KC.15']);
 B(3.1,29.2,5.7,5.9,.35,'DM-5');B(3.1,29.2,-.1,.1,.35,'DM-5');[[3.2,1],[7.9,2],[11.85,3],[15.4,3],[19.25,3],[22.65,2],[27.6,3],[29.1,4]].forEach(([x,n])=>B(x-.1,x+.1,.1,5.7,.4,'DM-'+n));B(11.95,15.3,4,4.2,.35,'DM-6');B(19.35,22.55,5.1,5.3,.35,'DM-7');

 // ---- NƯỚC
 const pipe=(pts,r,m,i)=>{for(let k=0;k<pts.length-1;k++){const a=new THREE.Vector3(pts[k][0],pts[k][2],-pts[k][1]),b=new THREE.Vector3(pts[k+1][0],pts[k+1][2],-pts[k+1][1]),d=b.clone().sub(a),g=new THREE.CylinderGeometry(r,r,d.length()+r,14);const q=add('water',g,m,i);q.position.copy(a.add(b).multiplyScalar(.5));q.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize())}};
 const cold=M('#1677c9'),soil=M('#7a4a1e'),grey=M('#5b7f3a'),rain=M('#17a6b8');
 const sx=29.85,z0=-.71+.055,zs=d=>z0+.02*d,L=sx-13.45;i=['Ống thoát xí D110','Dốc 2%, dài khoảng 19 m. Cao độ hiểu theo mặt sân sau','N-03, N-09'];
 pipe([[13.45,5.45,-.05],[13.45,5.45,zs(L+2.95)],[13.45,2.5,zs(L)],[sx,2.5,z0]],.055,soil,i);pipe([[26.05,1.6,-.05],[26.05,1.6,zs(3.8)+.02],[26.05,2.5,zs(3.8)]],.055,soil,i);
 const zo=x=>-.76+.055-.02*(29.9-x);i=['Ống thoát ra đường D110','Dốc 2%, đáy ống ở mặt tiền khoảng −1,37','N-03, N-09'];
 pipe([[29.9,.88,zo(29.9)],[-16,.88,zo(-16)]],.055,grey,i);pipe([[28.1,1.02,zo(28.1)],[-16,1.02,zo(-16)]],.055,grey,i);pipe([[28.1,1.02,zo(28.1)],[28.1,2.2,-.2]],.045,grey,i);pipe([[24.95,1.45,.4],[24.95,1.45,-.2],[24.95,1.02,zo(24.95)]],.03,grey,i);pipe([[27.2,1.5,-.1],[27.2,1.02,zo(27.2)]],.04,grey,i);
 pipe([[14.7,5.4,-.12],[12.1,5.4,-.2],[12.1,1.02,zo(12.1)]],.045,grey,i);pipe([[10,.2,.4],[10,.2,-.3],[10,1.02,zo(10)]],.03,grey,i);
 for(const x of[12.05,15.2])pipe([[x,.17,3.95],[x,.17,-.6],[x-.2,.88,zo(x-.2)]],.045,rain,['Ống đứng nước mưa D90','Hai ống cho cả rãnh giữa nhà','N-03']);
 const TK=['Bồn nước 1,5 m³','Đặt theo N-02, chạm lớp mái tại đầu phía sau','N-02, N-04'];{const g=new THREE.CylinderGeometry(.55,.55,1.73,32);g.rotateZ(Math.PI/2);g.translate(8.605,4.55,-3.14);add('water',g,M('#4d8fc4'),TK);for(const x of[8,9.2])box('water',x-.05,x+.05,2.7,3.58,3.85,4.15,dark,TK)}
 i=['Ống cấp nước lạnh','D25 đến D50','N-01, N-02'];pipe([[8.45,3.7,3.95],[8.45,3.9,3.95],[11.65,3.9,3.95],[11.65,5.6,3.95],[11.65,5.6,.5],[14.7,5.6,.5]],.022,cold,i);pipe([[11.65,4.5,3.95],[23.9,4.5,3.95],[23.9,1.25,3.95],[23.9,1.25,3.4],[27.35,1.3,3.4],[27.35,1.3,.6]],.018,cold,i);pipe([[11.65,5.6,.5],[11.0,5.6,.5],[11.0,5.6,3.6],[10.2,5.6,3.6],[10.2,.15,3.6],[10.2,.15,.6]],.014,cold,i);
 i=['Bể tự hoại','Đo từ nét vẽ N-03, sâu khoảng 1,8 m','N-03, N-09'];const tk=M('#8b8f8c',{transparent:true,opacity:.55});box('water',29.87,31.83,1.2,3.61,-2.1,-.32,tk,i);box('water',29.87,30.78,.22,1.08,-1.3,-.32,tk,['Hố ga','Đo từ nét vẽ','N-03']);
 for(const[x,y]of[[13.45,4.1],[15.4,2.5],[19.25,2.5]]){const g=new THREE.TorusGeometry(.17,.035,10,28);if(y==2.5)g.rotateY(Y);g.translate(x+(y==2.5?-.13:0),zs(sx-x+(y>3?y-2.5:0)),-y+(y==2.5?0:.13));add('water',g,red,['Ống đụng dầm móng','Xem điểm 4','N-03, KC.09'])}

 // ---- DẤU KIỂM TRA TRƯỚC KHI ĐỔ BÊ TÔNG (xem site.js)
 const marks=CHECK.map(()=>new THREE.MeshLambertMaterial({color:'#ffb400',emissive:'#7a5200',transparent:true,opacity:.6,depthWrite:false,side:THREE.DoubleSide,clippingPlanes:clip}));marks.forEach(m=>m.color.convertSRGBToLinear());
 {const g=.03,tag=(k,m)=>{m.userData.k=k;m.castShadow=false;return m},mk=(k,x1,x2,y1,y2,z1,z2)=>tag(k,box('check',x1,x2,y1,y2,z1,z2,marks[k])),bm=(k,x1,x2,y1,y2,h)=>mk(k,x1-g,x2+g,y1-g,y2+g,-.05-h-g,-.05+g);
  bm(0,-.1,.1,.1,2.3,.4);bm(0,.4,3.1,2.6,2.8,.4);tag(0,arc('check',.4,2.3,g,-.45-g,-.05+g,marks[0]));
  bm(1,-.6,-.1,5.7,5.9,.35);bm(2,.13,.85,5.7,5.9,.35);
  // dầm phụ gác lên dầm chính: x, y chỗ giao; dầm chính chạy theo trục nào
  for(const[x,y,a]of[[3.2,2.7,'y'],[11.85,4.1,'y'],[15.4,4.1,'y'],[15.4,1.38,'y'],[19.25,1.38,'y'],[22.65,1.38,'y'],[22.65,2.73,'y'],[27.6,1.15,'y'],[27.6,2.73,'y'],[14,4.1,'x'],[14,5.8,'x'],[24.47,2.73,'x'],[24.47,1.15,'x']]){const p=a=='y'?[.1,.4]:[.4,.1];bm(3,x-p[0],x+p[0],y-p[1],y+p[1],a=='y'?.4:.35)}
  for(let n=1;n<10;n++)for(const y of[0,5.8])bm(4,GRID[n]-.13,GRID[n]+.13,y-.13,y+.13,.42);
  for(const b of beams)bm(5,...b);
  for(const[x,y,a]of[[13.45,4.1,'x'],[15.4,2.5,'y'],[19.25,2.5,'y'],[22.65,2.5,'y'],[27.6,2.5,'y'],[29.1,2.5,'y'],...[0,3.2,7.9,11.85,15.4,19.25,22.65,27.6].map(x=>[x,.95,'y'])]){if(x==29.1)continue;const p=a=='y'?[.12,.2]:[.2,.12];mk(6,x-p[0],x+p[0],y-p[1],y+p[1],-.62,0)}
  mk(7,29.87-g,31.83+g,1.2-g,3.61+g,-2.13,-.29)}

 // ---- NỘI THẤT
 const f=(x1,x2,y1,y2,z1,z2,m,n)=>box('furn',x1,x2,y1,y2,z1,z2,m,n?[n,'Vị trí theo KT-01, chiều cao giả định','KT-01']:0);
 const fab=M('#7d8f98'),wh=M('#f4f4f1'),wt=M('#b58455'),blu=M('#5f86a6'),gr=M('#4f8a4a'),blk=M('#23282b');
 const cyl=(x,y,r,z1,z2,m)=>{const g=new THREE.CylinderGeometry(r,r,z2-z1,20);g.translate(x,(z1+z2)/2,-y);add('furn',g,m)},ball=(x,y,z,r)=>{const g=new THREE.IcosahedronGeometry(r,1);g.translate(x,z,-y);add('furn',g,gr)};
 f(.85,2.37,.12,.85,0,1.2,wt,'Bàn thờ');f(3.35,7.75,.12,.6,0,.9,wt,'Kệ sách');f(3.4,7.7,5.3,5.68,0,.4,wt,'Kệ tivi');f(4.75,6.2,5.62,5.68,.8,1.65,blk,'Tivi');
 f(3.8,6.6,.72,1.6,0,.42,fab,'Sofa');f(3.8,6.6,.72,.92,.42,.8,fab);f(6.8,7.7,.72,2.85,0,.42,fab,'Sofa');f(7.5,7.7,.72,2.85,.42,.8,fab);f(4.65,5.95,2.1,2.7,.3,.36,wt,'Bàn trà');f(4.9,5.7,2.25,2.55,0,.3,wt);cyl(5.56,3.15,.32,0,.42,blu);
 f(9.35,10.15,4.2,5.68,.72,.76,wt,'Bàn ăn');cyl(9.75,4.5,.06,0,.72,dark);cyl(9.75,5.4,.06,0,.72,dark);for(const y of[5.35,4.85,4.35])for(const x of[9,10.5])cyl(x,y,.18,0,.45,blu);
 f(8.02,11.77,.12,.72,0,.86,wh,'Tủ bếp');f(11.12,11.77,.72,2.28,0,.86,wh,'Tủ bếp');f(8.02,11.77,.12,.74,.86,.9,blk);f(11.1,11.77,.74,2.28,.86,.9,blk);f(9.6,10.4,.22,.6,.9,.905,M('#c9d0d3'),'Chậu rửa');f(11.2,11.68,1.2,1.9,.9,.92,M('#3a4146'),'Bếp từ');f(9,11.77,.12,.45,1.5,2.2,wh,'Tủ bếp trên');
 f(13.35,14.05,1.4,3.1,.4,.48,wt,'Bàn gỗ sân trong');f(13.5,13.6,1.6,2.9,0,.4,dark);f(13.8,13.9,1.6,2.9,0,.4,dark);cyl(13.7,3.45,.07,0,1.9,dark);ball(13.7,3.45,2.3,.55);ball(13.45,3.3,1.95,.35);for(const[x,y]of[[12.95,1.6],[12.95,2.15],[12.95,2.7],[14.35,1.8],[14.35,2.5]])cyl(x,y,.17,0,.42,blu);
 f(12.2,15,.12,.5,0,.3,st,'Bồn cây');for(let k=0;k<6;k++)ball(12.4+k*.47,.32,.48,.24);cyl(12.6,3.6,.18,0,.35,st);ball(12.6,3.6,.7,.33);
 const wc=(x,y,s)=>{f(x-.19,x+.19,y,y+s*.2,0,.75,wh,'Bồn cầu');const g=new THREE.CylinderGeometry(.19,.13,.4,20);g.translate(x,.18,-(y+s*.42));add('furn',g,wh)};
 wc(13.45,5.68,-1);wc(26.05,1.27,1);f(12.915,12.925,4.2,5.68,0,2,glass,'Vách kính');f(26.5,26.51,1.27,2.63,0,2,glass,'Vách kính');f(14.1,15.3,5.15,5.68,.75,.85,wh,'Lavabo');f(24.57,25.55,1.27,1.75,.75,.85,wh,'Lavabo');f(14.15,15.25,5.68,5.695,1.05,1.75,glass);
 const bed=(x1,x2,y1,y2,hd)=>{f(x1,x2,y1,y2,0,.3,wt,'Giường');f(x1+.04,x2-.04,y1+.04,y2-.04,.3,.5,wh);if(hd=='x'){f(x2-.06,x2,y1,y2,.3,1,wt);f(x2-.5,x2-.1,y1+.12,y2-.12,.5,.6,blu);f(x1+.04,x2-.8,y1+.03,y2-.03,.5,.53,blu)}else{f(x1,x2,y2-.06,y2,.3,1,wt);f(x1+.12,x2-.12,y2-.5,y2-.1,.5,.6,blu);f(x1+.03,x2-.03,y1+.04,y2-.8,.5,.53,blu)}};
 bed(17.15,19.15,4.55,5.65,'x');bed(17.15,19.15,2.5,3.6,'x');f(15.5,16.05,2.45,5.68,.7,.74,wt,'Bàn học');f(15.5,16,3.9,3.95,0,.7,wt);f(15.5,16,2.45,2.5,0,.7,wt);for(const y of[4.9,3.1])cyl(16.35,y,.2,0,.45,blu);f(16.95,19.15,1.47,2.05,0,2.4,wh,'Tủ áo');
 bed(20.45,22.55,2.75,4.35,'x');f(20.35,22.55,1.47,2.05,0,2.4,wh,'Tủ áo');f(22,22.5,4.5,5,0,.5,wt,'Tủ đầu giường');f(22.74,23.3,2.5,5.68,0,2.4,wh,'Tủ áo');
 bed(25.1,27,3.65,5.68,'y');f(24.4,24.95,5.2,5.68,0,.5,wt,'Tủ đầu giường');f(27.1,27.7,5.2,5.68,0,.5,wt,'Tủ đầu giường');f(27.78,28.45,1.95,2.6,-.15,.72,wh,'Máy giặt');for(let k=0;k<4;k++)ball(30.8,5.35-k*.6,.1,.27);

 // ---- CỔNG, MÁI XE, SÂN TRƯỚC: chỉ có trên ảnh phối cảnh, kích thước ước lượng từ ảnh
 {const tex=(w,hh,f)=>{const c=document.createElement('canvas');c.width=c.height=256;f(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1/w,1/hh);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t};
 const EST='Chỉ có trên ảnh phối cảnh, kích thước ước lượng ±0,5 m',Yi=(n,s)=>[n,s+'. '+EST,'(không có tờ nào)'];
 const clad=M('#ffffff',{map:tex(1.2,1.8,c=>{['#8f8c85','#989389','#8a8882','#949089','#8d8a84','#9a958c','#918d86','#868480'].forEach((k,n)=>{c.fillStyle=k;c.fillRect((n%4)*64,(n>>2)*128,64,128);c.strokeStyle='#5f5d59';c.lineWidth=2;c.strokeRect((n%4)*64,(n>>2)*128,64,128)})})});
 const slat=M('#ffffff',{map:tex(1,.5,c=>{c.fillStyle='#2e1c12';c.fillRect(0,0,256,256);for(let n=0;n<5;n++){c.fillStyle=['#8a5230','#935935','#844d2c'][n%3];c.fillRect(0,n*51.2+6,256,40)}})});
 const chev=k=>M('#ffffff',{map:tex(.8,.8,c=>{c.fillStyle='#8c4f2a';c.fillRect(0,0,256,256);c.strokeStyle='#43230f';c.lineWidth=5;for(let n=-4;n<9;n++){c.beginPath();c.moveTo(0,n*64+(k?0:256));c.lineTo(256,n*64+(k?256:0));c.stroke()}})});
 const pav=M('#ffffff',{map:tex(1.2,1.2,c=>{for(let n=0;n<4;n++){c.fillStyle=['#8b857b','#938c81','#857f76','#8f887e'][n];c.fillRect((n%2)*128,(n>>1)*128,128,128);c.strokeStyle='#5e5a53';c.lineWidth=2;c.strokeRect((n%2)*128,(n>>1)*128,128,128)}})});
 const steel=M('#2a2c2f'),fr=M('#5b6064'),gf=M('#e6e9ea'),leafc=M('#4c8a3f');
 flat('yard',path(new THREE.Shape(),rect(-13.4,-.6,.1,5.7)),-.5,-.48,pav,Yi('Sân lát trước nhà','Khoảng 5,6 × 12,8 m'));flat('yard',path(new THREE.Shape(),rect(-.6,-.1,.1,1.45)),-.5,-.48,pav);
 const tp=[[-.6,3.07],[-2.4,2.05],[-12.8,2.05]],wi=Yi('Tường bên sân trước','Cao khoảng 2,55 m tính từ sân, ốp tấm xám');
 for(const y of[-.1,5.7])wx('yard',y,y+.2,-12.8,-.6,-.5,tp,[],greyW,wi);
 wx('yard',-.1,.1,-.6,-.1,-.5,[[-.1,3.26],[-.6,3.07]],[],greyW,wi);
 wx('yard',.1,.12,-12.8,-.6,-.48,tp,[],clad,wi);wx('yard',5.68,5.7,-12.8,-.6,-.48,tp,[],clad,wi);wx('yard',5.68,5.7,-.6,1.3,-.05,2.9,[],clad,Yi('Ốp tường sảnh','Ốp tấm xám'));
 let q=Yi('Khung cổng','Rộng 6 m, sâu khoảng 0,6 m');box('yard',-13.4,-12.8,-.1,.06,-.5,2.5,fr,q);box('yard',-13.4,-12.8,5.74,5.9,-.5,2.5,fr,q);box('yard',-13.4,-12.8,.06,5.74,2.34,2.5,fr,q);
 q=Yi('Mái xe','Khoảng 6,9 × 6 m, mặt mái cao khoảng 3,15 m từ sân');
 const sl=(x1,x2,y1,y2,z1,z2,m)=>{const s=path(new THREE.Shape(),rect(x1,x2,y1,y2)),p=new THREE.Path();p.absarc(-11.6,1,.62,0,Math.PI*2,true);s.holes.push(p);flat('yard',s,z1,z2,m,q)};
 sl(-13.45,-6.5,-.15,5.95,2.5,2.62,steel);sl(-13.37,-6.58,-.07,5.87,2.62,2.65,gf);sl(-12.8,-6.55,-.05,5.85,2.44,2.5,slat);
 for(const x of[-9.7,-6.75])for(const y of[-.05,5.75])box('yard',x-.05,x+.05,y,y+.1,2.05,2.44,wood,Yi('Trụ đỡ mái xe','Đứng trên tường bên'));
 q=Yi('Cổng bốn cánh','Khoảng 3,5 × 2,45 m, khung thép, nan giả gỗ xếp chéo');
 for(let k=0;k<4;k++){const y=2.2+k*.87;box('yard',-12.86,-12.8,y,y+.05,-.46,2,steel,q);box('yard',-12.86,-12.8,y+.82,y+.87,-.46,2,steel,q);box('yard',-12.86,-12.8,y+.05,y+.82,-.46,-.4,steel,q);box('yard',-12.86,-12.8,y+.05,y+.82,1.94,2,steel,q);wy('yard',-12.85,-12.81,y+.05,y+.82,-.4,1.94,[],chev(k%2),q)}
 q=Yi('Tường cổng','Ốp tấm xám, có khe ngang để biển');wy('yard',-12.98,-12.8,.06,2.18,-.5,1.2,[],clad,q);box('yard',-12.92,-12.82,.06,2.18,1.2,1.42,steel,q);wy('yard',-12.98,-12.8,.06,2.18,1.42,2.05,[],clad,q);
 box('yard',-13.45,-12.98,.08,2.25,-.5,-.34,steel,Yi('Bồn cây trước cổng','Khoảng 2,2 × 0,5 m'));
 const bush=(x,y,z,rr)=>{const g=new THREE.IcosahedronGeometry(rr,1);g.translate(x,z,-y);add('yard',g,leafc)};bush(-13.2,.5,.05,.3);bush(-13.2,.95,-.05,.26);bush(-13.2,1.4,.0,.22);bush(-13.2,1.75,.75,.24);box('yard',-13.22,-13.18,1.73,1.77,-.34,.7,dark);bush(-.45,.45,.0,.3);bush(-12.3,5.35,0,.3)}
 // ---- ĐẤT
 const gm=new THREE.MeshLambertMaterial({color:'#b9c7a6',transparent:true,opacity:1,side:THREE.DoubleSide});{const s=path(new THREE.Shape(),rect(-160,190,-160,160));s.holes.push(path(new THREE.Path(),rect(-.1,32.2,-.1,5.9)));const g=new THREE.ShapeGeometry(s);g.rotateX(-Math.PI/2);g.translate(0,-.5,0);const k=new THREE.Mesh(g,gm);k.receiveShadow=true;G.ground.add(k);G.ground.userData.m=gm}
 return{root,G,zt,T,marks,mats:{wall,inn,greyW,floor:[stone,wd,wet,yard,st]}};
}
