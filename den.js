// Đèn, thiết bị trần và công tắc. Vị trí, số nhóm, công tắc theo tờ Đ-01.
// Cao độ trần theo KT-17. t: roi (đèn rọi âm trần 9 W), chum, tuong, guong, day (đèn LED dây), suoi, quat.
// so: số nhóm trên tờ Đ-01 (phòng master, WC 02, khu giặt đánh số lại từ 1); p: phòng trong ROOMS; v: vị trí [x, y]; ct: bộ công tắc.
const DEN={
F01:{so:1,p:0,n:'Đèn tường lối vào',t:'tuong',v:[[1.366,2.8]],h:[0,1],ct:['S01']},
F02:{so:2,p:2,n:'Đèn rọi phía trục B',t:'roi',v:[[3.7,5.3],[3.7,3.835],[4.93,5.3],[6.17,5.3],[7.4,5.3],[7.4,3.835]],ct:['S01']},
F03:{so:3,p:2,n:'Đèn rọi phía trục A',t:'roi',v:[[3.7,2.37],[3.7,.9],[4.93,.9],[6.17,.9],[7.4,2.37],[7.4,.9]],ct:['S01']},
F04:{so:4,p:2,n:'Đèn chùm kèm quạt trần',t:'chum',v:[[5.55,3.1]],z:3.45,ct:['S02']},
F05:{so:5,p:2,n:'Đèn LED hắt quanh ô trần',t:'day',v:[[4.1,1.3],[5.55,1.3],[7,1.3],[7,3.1],[7,4.9],[5.55,4.9],[4.1,4.9],[4.1,3.1]],ct:['S02'],lu:'Đ-01 vẽ hai nét đứt quanh ô trần giật cấp, không ghi công suất.'},
F06:{so:6,p:1,n:'Đèn rọi phòng thờ',t:'roi',v:[[.7,.7],[.7,2],[2.5,.7],[2.5,2]],z:2.8,ct:['S02']},
F07:{so:7,p:3,n:'Đèn rọi bếp, bàn ăn',t:'roi',v:[[9,.9],[9,2.37],[9,3.835],[9,5.3],[10.6,.9],[10.6,2.37],[10.6,3.835],[10.6,5.3]],ct:['S03']},
F08:{so:8,p:3,n:'Đèn chùm bàn ăn kèm quạt trần',t:'chum',v:[[9.85,4.57]],z:3.3,ct:['S03']},
F09:{so:9,p:5,n:'Đèn tường sân trong',t:'tuong',v:[[13.2,4],[13.6,.125]],h:[0,-1,0,1],ct:['S04']},
F10:{so:10,p:5,n:'Đèn rọi chỗ rửa mặt',t:'roi',v:[[14.7,4.85]],ct:['S04']},
F11:{so:11,p:4,n:'Đèn rọi',t:'roi',v:[[12.925,4.925]],z:2.8,ct:['S05']},
F12:{so:12,p:4,n:'Đèn sưởi',t:'suoi',v:[[12.457,4.925]],z:2.8,ct:['S05']},
F13:{so:13,p:4,n:'Quạt thông gió',t:'quat',v:[[13.465,5.35]],z:2.8,ct:['S05']},
F14:{so:14,p:5,n:'Đèn gương chỗ rửa mặt',t:'guong',v:[[14.7,5.696]],h:[0,-1],ct:['S05']},
F15:{so:15,p:6,n:'Đèn rọi chính',t:'roi',v:[[15.875,2.25],[15.875,3.775],[15.875,5.3],[17.325,2.25],[17.325,3.775],[17.325,5.3]],ct:['S06']},
F16:{so:16,p:6,n:'Đèn rọi cạnh giường',t:'roi',v:[[18.775,2.25],[18.775,3.775]],ct:['S06','S07']},
F17:{so:17,p:7,n:'Đèn rọi chính',t:'roi',v:[[19.725,2.25],[19.725,3.5],[19.725,4.75],[20.95,2.25],[20.95,4.75]],ct:['S08','S09']},
F18:{so:18,p:7,n:'Đèn rọi cạnh giường',t:'roi',v:[[22.175,2.25],[22.175,4.75]],ct:['S08','S09']},
F19:{so:19,p:10,n:'Đèn rọi hành lang',t:'roi',v:[[15.7,.7],[17.2,.7],[18.7,.7],[20.2,.7],[21.7,.7],[23.2,.7],[24.7,.7],[26.2,.7]],ct:['S13','S14']},
M01:{so:1,p:9,n:'Đèn rọi',t:'roi',v:[[25.525,1.95],[27,1.95]],z:2.8,ct:['S12']},
M02:{so:2,p:9,n:'Đèn sưởi',t:'suoi',v:[[27,2.34]],z:2.8,ct:['S12']},
M03:{so:3,p:9,n:'Quạt thông gió',t:'quat',v:[[26.06,1.605]],z:2.8,ct:['S12']},
M04:{so:4,p:9,n:'Đèn gương',t:'guong',v:[[25.06,1.261]],h:[0,1],ct:['S12']},
M05:{so:5,p:8,n:'Đèn rọi phía chân giường',t:'roi',v:[[23.86,2.125],[23.86,3.4],[25.4,3.4],[26.9,3.4],[28.4,3.4]],ct:['S10','S11']},
M06:{so:6,p:8,n:'Đèn rọi phía đầu giường',t:'roi',v:[[23.86,5.1],[25.4,5.1],[26.9,5.1],[28.4,5.1]],ct:['S10','S11'],lu:'Hai đèn nằm ngay trên đầu giường, dễ chói khi nằm.'},
M07:{so:7,p:11,n:'Đèn tường khu giặt',t:'tuong',v:[[27.7,1.23]],h:[1,0],ct:['S15']}
};
// bộ công tắc: tên, [x, y] trên mặt tường, hướng quay mặt. Cao +1,30 theo Đ-01.
const CONGTAC={
S01:['Cửa phòng khách, bộ 1–3',[3.304,2.89],[1,0]],S02:['Cửa phòng khách, bộ 4–6',[3.304,2.72],[1,0]],S03:['Cạnh bàn ăn',[8.14,5.696],[0,-1]],S04:['Sân trong',[12.77,4],[0,-1]],S05:['Cửa WC 01, phía chỗ rửa mặt',[14.075,5.1],[1,0]],
S06:['Cửa phòng',[16.62,1.45],[0,1]],S07:['Cạnh giường',[19.175,4.05],[-1,0]],S08:['Cửa phòng',[19.325,2.41],[1,0]],S09:['Cạnh giường',[22.575,4.5],[-1,0]],S10:['Cửa phòng',[24.4,1.6],[-1,0]],S11:['Đầu giường',[27.19,5.696],[0,-1]],
S12:['Cửa WC 02',[24.4,2.71],[-1,0]],S13:['Đầu hành lang',[15.06,.125],[0,1]],S14:['Cuối hành lang',[24.78,1.1],[0,-1]],S15:['Cạnh cửa ra khu giặt',[26.35,1.1],[0,-1]]
};
const DENT={roi:'Đèn rọi âm trần 9 W',chum:'Đèn chùm kèm quạt trần',tuong:'Đèn tường',guong:'Đèn gương',day:'Đèn LED dây',suoi:'Đèn sưởi',quat:'Quạt thông gió'};
// cảnh thử
const CANH={khach:['Đón khách',['F01','F02','F03','F07','F08','F09','F19']],loi:['Lối đi',['F09','F19','M07']],het:['Bật hết đèn',Object.keys(DEN).filter(k=>!/suoi|quat/.test(DEN[k].t))],tat:['Tắt hết',[]]};
const MAUDEN={trang:['Trắng','#d9ebff'],trung:['Trung tính','#fff0d2'],am:['Ấm','#ffd095']};
const DENLECH=[
 'Cao độ đèn theo trần ở KT-17: đa số phòng +3,30, ô giữa phòng khách +3,45, phòng thờ và WC +2,80.',
 'Màu ánh sáng: tờ Đ-01 ghi đèn rọi 9 W ánh sáng trắng, còn ảnh render phòng khách dùng ánh ấm. Mô hình mở ra ở mức trung tính, đổi được ngay trong tab này.'];
// ánh sáng: tính ngay trên từng mặt, theo từng phòng để đèn không xuyên tường. Minh họa, không phải tính độ rọi.
const SANG=(()=>{
 // khu [x1,x2,y1,y2,trần], cùng số n thì dùng chung nhóm đèn
 const K=[[-3.4,3.15,2.7,5.75,4.4,0],[-.05,3.15,-.05,2.7,3,1],[3.15,11.85,-.05,5.75,3.6,2],[14,15.4,4.08,5.75,3.6,3],[11.85,15.4,-.05,4.08,4.94,3],[11.85,14,4.08,5.75,3,4],[15.4,19.25,1.375,5.75,3.6,5],[19.25,22.65,1.375,5.72,3.6,6],[24.475,27.6,1.175,2.725,3,8],[22.65,29.1,2.725,5.75,3.6,7],[22.65,24.475,1.375,2.725,3.6,7],[15.4,26.62,-.05,1.375,3.6,9],[26.62,32,-.05,2.725,3.6,10],[29.1,32,2.725,5.75,3.6,10]];
 const KP=[0,1,2,2,4,3,5,6,7,8,9,10],N=64*2,U={dT:{value:null},dB:{value:null},dK:{value:null},dR:{value:null},dA:{value:null},dO:{value:0},dC:{value:null},dN:{value:null},uA:{value:new THREE.Color(.7,.7,.7)}};
 const vec=n=>Array.from({length:n},()=>new THREE.Vector4());
 return{U,K,init(){U.dC.value=U.dC.value||new THREE.Vector3();U.dB.value=vec(K.length);U.dK.value=vec(K.length);U.dA.value=vec(K.length);K.forEach((k,i)=>U.dB.value[i].set(k[0],k[1],k[2],k[3]))},
 inject(s){Object.assign(s.uniforms,U);
  s.vertexShader='attribute vec4 aL;varying vec4 vL;varying vec3 vWp;varying vec3 vWn;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;vWn=mat3(modelMatrix)*objectNormal;vL=aL;');
  // vL: (u, v, 1, bóng) mặt nhà có ảnh sáng nướng sẵn; (ngày, che khuất, 2, bóng) đồ nội thất; còn lại lấy mức trung bình của phòng
  s.fragmentShader=`varying vec4 vL;varying vec3 vWp;varying vec3 vWn;uniform highp sampler2D dT;uniform sampler2D dN;uniform vec4 dB[${K.length}];uniform vec4 dK[${K.length}];uniform vec4 dA[${K.length}];uniform float dO;uniform vec3 dC;uniform vec3 uA;
vec3 anhSang(vec3 mau,vec3 goc){vec3 n=normalize(vWn),t=normalize(vWp-dC);if(dot(n,t)>0.)n=-n;vec3 q=vWp+n*.06,r=reflect(t,n),e=vec3(0.),sp=vec3(0.);vec2 p=vec2(q.x,-q.z);int z=-1;
 for(int i=0;i<${K.length};i++){vec4 b=dB[i];if(p.x<b.x||p.x>=b.y||p.y<b.z||p.y>=b.w||q.y>dK[i].z||q.y<-.62)continue;z=i;
  if(dO>0.){e=dA[i].rgb;int a=int(dK[i].x),c=int(dK[i].y);
  for(int j=0;j<40;j++){if(j>=c)break;vec4 l=texelFetch(dT,ivec2(a+j,0),0),m=texelFetch(dT,ivec2(a+j,1),0);vec3 d=l.xyz-vWp;float r2=dot(d,d),k;d/=sqrt(r2);
   if(l.w<.5)k=mix(.05,1.,smoothstep(.42,.93,d.y))*step(0.,d.y);else k=1.;
   e+=m.rgb*k*max(dot(n,d)*.92+.08,0.)/(r2+.12);if(vL.z>.5)sp+=m.rgb*pow(max(dot(r,d),0.),220.)*3.;}
  e=(1.-exp(-e*.95))*dO;sp*=dO;}break;}
 vec2 h=vec2(.8,1.);float g=vL.z>.5?vL.w:0.;
 if(vL.z>1.5)h=vL.xy;else if(z<0)return goc;else if(vL.z>.5&&q.x>-.15&&q.x<29.15&&q.y<4.9)h=texture2D(dN,vL.xy).rg;else h=vec2(dK[z].w,.9);
 h.x*=1.25;vec3 ng=uA*h.x*mix(.62,1.,h.y),den=e*mix(.38,1.,h.y);vec3 o=mau*(ng+den);
 if(g>0.){float c=1.-abs(dot(n,t)),f=c*c*c*c*c;vec3 pt=mix(vec3(.30,.25,.19),vec3(.95,.93,.88),smoothstep(-.35,.55,r.y))*(uA*h.x+e*.8);
  if(g>1.5)o=o*.25+mau*pt*1.05+mau*sp*.5;else{f=(.04+.6*f)*g;o=o*(1.-f)+pt*f+sp*f*1.5;}}
 vec3 k=max(o-.45,0.);return min(o,vec3(.45))+.5*(1.-exp(-k/.5));}
`+s.fragmentShader.replace('vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse','vec3 outgoingLight = reflectedLight.directDiffuse + anhSang(diffuseColor.rgb,reflectedLight.indirectDiffuse)')},
 // bật: tập khóa nhóm; mau: màu; o: độ mạnh
 set(bat,mau,o){const L=[],n=11,cot=new THREE.Color(mau).convertSRGBToLinear(),do_=new THREE.Color('#ff7a3c').convertSRGBToLinear(),sum=Array(n).fill(0),seg=[];
  for(let z=0;z<n;z++){const a=L.length;for(const k in DEN){const d=DEN[k];if(!bat.has(k)||KP[d.p]!=z||d.t=='quat')continue;const w={roi:2.7,chum:2.4,tuong:1.8,guong:.7,day:.32,suoi:1.6}[d.t],c=d.t=='suoi'?do_:cot;
    d.v.forEach((p,i)=>{const h=d.h||[0,0],hx=h[i*2]??h[0],hy=h[i*2+1]??h[1],z0=d.t=='tuong'?1.8:d.t=='guong'?1.8:d.t=='day'?3.4:(d.z||3.3)-(d.t=='chum'?.45:.02);L.push([p[0]+hx*.16,z0,-(p[1]+hy*.16),d.t=='roi'||d.t=='suoi'?0:1,c.r*w,c.g*w,c.b*w]);sum[z]+=w})}seg.push([a,L.length-a])}
  const D=new Float32Array(N*2*4);L.forEach((l,i)=>{D.set(l.slice(0,4),i*4);D.set([...l.slice(4),0],(N+i)*4)});U.dT.value&&U.dT.value.dispose();const t=new THREE.DataTexture(D,N,2,THREE.RGBAFormat,THREE.FloatType);t.needsUpdate=true;U.dT.value=t;
  // ánh sáng dội trong phòng, và phần lọt qua ô mở lớn sang phòng bên
  const S=[14,8,48,16,5,17,14,20,6,14,12],b=sum.map((v,i)=>v/S[i]*.72),x={2:[[3,.12]],3:[[2,.12],[9,.1]],9:[[3,.1]],0:[[2,.08]],10:[[7,.05]],7:[[10,.03]]};
  K.forEach((k,i)=>{const z=k[5],a=b[z]+(x[z]||[]).reduce((q,[j,f])=>q+b[j]*f,0);U.dK.value[i].set(seg[z][0],seg[z][1],k[4],(self.NT&&NT.sang?NT.sang.vung[i]:.7));U.dA.value[i].set(cot.r*a,cot.g*a,cot.b*a,0)});U.dO.value=o}}
})();
