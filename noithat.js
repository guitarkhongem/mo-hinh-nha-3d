// Đồ nội thất trên mô hình: tên, cỡ, và phần dựng hình. Hình đồ nằm ở các tệp nt-*.js, tự dựng, không dùng ảnh hay mô hình của hãng.
// Vân gỗ, vải, ánh sáng và bóng mềm tính sẵn bằng máy trong cong-cu/noi-that.
const NT={},NTM={
 sofa:{n:"Sofa góc bọc vải be",k:"287 × 155 × 64 cm",c:"Đứng cách kệ sách 0,5 m để mở được cửa tủ dưới của kệ.",
 },
 bantra:{n:"Bàn trà tròn, sồi đậm",k:"Ø67 × 42 cm",
 },
 bangoc:{n:"Bàn góc tròn, màu sồi",k:"Ø55 × 42 cm",
 },
 thamkhach:{n:"Thảm màu kem",k:"160 × 230 cm",
 },
 dencay:{n:"Đèn cây, chao vải be",k:"Ø30 × 140 cm",
 },
 ketivi:{n:"Kệ tivi treo",k:"430 × 36 × 30 cm",c:"Đóng theo tường.",
 },
 kesach:{n:"Kệ sách",k:"450 × 50 × 270 cm",c:"Đóng theo tường. Bốn tầng hở, tủ dưới có cửa mở.",
 },
 bepduoi:{n:"Tủ bếp dưới, cánh acrylic",k:"dài 446 cm",
 },
 cuachau:{n:"Cánh tủ dưới chậu rửa",k:"52 cm",c:"Phía sau là chỗ gợi ý đặt máy lọc nước.",
 },
 beptren:{n:"Tủ bếp trên, cánh acrylic",k:"dài 277 cm",
 },
 banan:{n:"Bàn ăn, sồi đậm",k:"90 × 160 × 76 cm",
 },
 ghean:{n:"Ghế ăn bọc vải be",k:"45,5 × 53 × 89 cm",
 },
 bansan:{n:"Bàn gỗ nguyên tấm ở sân trong",k:"180 × 70 cm, mặt dày 5 cm",c:"Gỗ me tây, chân sắt.",
 },
 don:{n:"Đôn gỗ tròn",k:"Ø30 × 44 cm",
 },
 bantho:{n:"Bàn thờ gỗ sồi",k:"153 × 67 × 127 cm",c:"Hỏi nơi bán trong giá có tủ dưới và đồ thờ không.",
 },
 tugiay:{n:"Tủ giày ở sảnh",k:"120 × 35 × 100 cm",
 },
 giuongbi:{n:"Giường đơn bọc vải be",k:"90 × 200 cm",c:"KT-01 vẽ giường rộng khoảng 1,1 m. Giường 0,9 m chừa lối trước tủ áo rộng hơn.",
 },
 nembi:{n:"Nệm lò xo",k:"90 × 200 × 19 cm",
 },
 ghehoc:{n:"Ghế học, vải be",k:"54 × 58 × 80–93 cm",
 },
 tapbi:{n:"Tủ đầu giường, màu sồi",k:"41 × 33 × 57 cm",
 },
 thambi:{n:"Thảm phòng hai giường",k:"140 × 200 cm",
 },
 banhoc:{n:"Bàn học liền",k:"323 × 55 × 75 cm",c:"Đóng theo tường.",
 },
 dotke:{n:"Hai đợt kệ treo",k:"140 × 24 cm",
 },
 tubi:{n:"Tủ áo",k:"220 × 59 × 240 cm",c:"Đóng theo tường.",
 },
 giuonggiua:{n:"Giường đôi, sồi đậm",k:"160 × 200 × 100 cm",
 },
 nemgiua:{n:"Nệm lò xo",k:"160 × 200 × 19 cm",
 },
 tapgiua:{n:"Tủ đầu giường, sồi đậm",k:"50 × 43 × 45 cm",
 },
 thamgiua:{n:"Thảm phòng ngủ giữa",k:"160 × 230 cm",
 },
 tugiua:{n:"Tủ áo",k:"220 × 59 × 240 cm",c:"Đóng theo tường.",
 },
 giuongmaster:{n:"Giường đôi, sồi đậm",k:"180 × 200 cm",
 },
 nemmaster:{n:"Nệm lò xo",k:"180 × 200 × 19 cm",
 },
 tapmaster:{n:"Tủ đầu giường, sồi đậm",k:"50 × 43 × 45 cm",
 },
 thammaster:{n:"Thảm phòng ngủ master",k:"160 × 230 cm",
 },
 tumaster:{n:"Tủ áo",k:"318 × 59 × 240 cm",c:"Đóng theo tường.",
 },
 rem:{n:"Rèm hai lớp",k:"ngang 8 m cho 3 cửa",
 },
 chan:{n:"Chăn, ga, gối",k:"",
 },
 trangtri:{n:"Đồ trang trí",k:"",c:"Minh họa.",
 },
 matbep:{n:"Mặt bếp đá",k:"sâu 69 cm",c:"Bề sâu theo KT-01.",
 },
 tulanh:{n:"Tủ lạnh",k:"70 × 70 × 178 cm, cỡ giả định",c:"Bản vẽ chỉ có ô trống và ổ cắm, không ghi tên.",
 },
 beptu:{n:"Bếp nấu",k:"cỡ giả định",
 },
 hutmui:{n:"Máy hút mùi",k:"cỡ giả định",
 },
 voichau:{n:"Chậu, vòi bếp",k:"cỡ giả định",
 },
 tivi:{n:"Tivi",k:"145 × 82 cm, cỡ giả định",
 },
};
Object.entries({"changiua": "chan", "chanbi": "chan", "chanmaster": "chan", "sach": "trangtri", "cay": "trangtri", "tranh": "trangtri", "denban": "trangtri"}).forEach(([a,b])=>NTM[a]={...NTM[b],...({"sach": "Sách trên kệ", "cay": "Cây và chậu", "tranh": "Tranh treo tường", "denban": "Đèn bàn"}[a]?{n:{"sach": "Sách trên kệ", "cay": "Cây và chậu", "tranh": "Tranh treo tường", "denban": "Đèn bàn"}[a]}:{})});
// dựng một lần, dùng lại khi mô hình dựng lại vì đổi mái
const DUNGDO=(()=>{let nho=null,anh=null;const PH=['living','kitchen','court','altar','hall','kids','mid','master'];
 const giai=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
 const tep=n=>new Promise((ok,no)=>{const s=document.createElement('script');s.src='nt-'+n+'.js';s.onload=ok;s.onerror=no;document.head.append(s)});
 const hinh=p=>{const h=NT[p],n=h.nv,u=giai(h.d),q=new Uint16Array(u.buffer,0,n*3),c=6*n,I=h.to?new Uint32Array(u.buffer.slice(13*n)):new Uint16Array(u.buffer.slice(13*n));delete h.d;
  const P=new Float32Array(n*3),N=new Int8Array(n*3),C=new Float32Array(n*3),L=new Float32Array(n*4),U=new Float32Array(n*2),[x0,y0,z0,s]=h.b,lin=v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4},pal=h.pal.map(v=>[lin(v[0]),lin(v[1]),lin(v[2]),v[3],v[4]]);
  for(let i=0;i<n;i++){const x=q[i]*s+x0,y=q[n+i]*s+y0,z=q[2*n+i]*s+z0,m=pal[u[c+3*n+i]],f=u[c+4*n+i],v=[x,y,z];P[i*3]=x;P[i*3+1]=z;P[i*3+2]=-y;N[i*3]=u[c+i]-127;N[i*3+1]=u[c+2*n+i]-127;N[i*3+2]=127-u[c+n+i];
   C[i*3]=m[0];C[i*3+1]=m[1];C[i*3+2]=m[2];L[i*4]=u[c+6*n+i]/252;L[i*4+1]=u[c+5*n+i]/252;L[i*4+2]=2;L[i*4+3]=m[3]==4?.01:m[3];
   const a=m[4]==f?(f+1)%3:m[4],b=3-a-f;U[i*2]=v[a]+x0*.37;U[i*2+1]=v[b]+v[f]*.31}
  const A={position:new THREE.BufferAttribute(P,3),normal:new THREE.BufferAttribute(N,3,true),color:new THREE.BufferAttribute(C,3),aL:new THREE.BufferAttribute(L,4),uv:new THREE.BufferAttribute(U,2)},ds=[];
  // cánh tủ dưới chậu để riêng cho mở được
  const cua=h.mon.filter(m=>m[0]=='cuachau');
  for(const[k,a,m]of h.nhom){const mon=h.mon.filter(q=>q[1]>=a&&q[1]<a+m&&q[0]!='cuachau');ds.push([k,mon]);const e=cua.filter(q=>q[1]>=a&&q[1]<a+m);e.length&&ds.push([k,e,1])}
  return ds.map(([k,mon,cu])=>{const g=new THREE.BufferGeometry();for(const a in A)g.setAttribute(a,A[a]);const t=mon.reduce((r,m)=>r+m[2],0),ix=new I.constructor(t*3),R=[];let o=0;for(const[id,a,m]of mon){ix.set(I.subarray(a*3,(a+m)*3),o*3);R.push([o,id]);o+=m}g.setIndex(new THREE.BufferAttribute(ix,1));
   const b=new THREE.Box3(),w=new THREE.Vector3();for(const i of ix)b.expandByPoint(w.fromBufferAttribute(A.position,i));g.boundingBox=b;g.boundingSphere=b.getBoundingSphere(new THREE.Sphere());return{k,g,R,cu}})};
 const tai=()=>anh||(anh=Promise.all(PH.map(p=>tep(p))).then(()=>nho=PH.flatMap(hinh)));
 const van=(k,w,h)=>{const t=new THREE.Texture(new Image());t.image.onload=()=>{t.needsUpdate=true;DUNGDO.ve()};t.image.src=NT.van[k];t.wrapS=t.wrapT=THREE.MirroredRepeatWrapping;t.repeat.set(1/w,1/h);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t};
 return{ve(){},co:()=>!!nho,tai,
 // gắn tọa độ ảnh sáng nướng sẵn vào mặt nhà
 sang(H){const S=NT.sang;if(!SANG.U.dN.value){const t=new THREE.Texture(new Image());t.image.onload=()=>{t.needsUpdate=true;DUNGDO.ve()};t.image.src=S.anh;t.flipY=false;t.generateMipmaps=false;t.minFilter=THREE.LinearFilter;SANG.U.dN.value=t}
  const BO={gach1000:.8,go:.45,kimsa:1,wcnen:.25,granit:.3,wcvach:.4};
  for(const l of['floor','wall','slab','ceil','roof'])H.G[l].traverse(o=>{if(!o.isMesh||o.material.transparent)return;const P=o.geometry.attributes.position,N=o.geometry.attributes.normal,L=new Float32Array(P.count*4),w=BO[o.material.userData.vl]||0;let co=0;
   for(let i=0;i<P.count;i++){const n=[N.getX(i),-N.getZ(i),N.getY(i)],a=n.findIndex(v=>Math.abs(v)>.999);if(a<0)continue;const v=[P.getX(i),-P.getZ(i),P.getY(i)],r=S.T[a+(n[a]>0?'+':'-')+Math.round(v[a]*100)];if(!r)continue;co=1;L.set([(r[5]+(v[r[0]]-r[2])*r[4])/S.W,(r[6]+(v[r[1]]-r[3])*r[4])/S.W,1,w],i*4)}
   if(co)o.geometry.setAttribute('aL',new THREE.BufferAttribute(L,4))})},
 dat(H,clip){if(!nho)return;const V=[['wal',2.4,1.2],['oak',2.4,1.2],['vai',.25,.25],['tham',.8,.8]],M={};
  for(const d of nho){const k=d.k,m=M[k]||(M[k]=(()=>{const o={color:'#ffffff',vertexColors:true,side:THREE.DoubleSide,clippingPlanes:clip,clipShadows:true};if(V[k]){o.map=van(...V[k]);if(k>1)o.color=new THREE.Color(1.8,1.8,1.8)}if(k==6){o.transparent=true;o.opacity=.6;o.depthWrite=false}const m=new THREE.MeshLambertMaterial(o);if(k==7){m.emissive.set('#ffca8a').convertSRGBToLinear();m.emissiveIntensity=.75;H.toa.push(m)}m.onBeforeCompile=s=>SANG.inject(s);return m})());
   const e=new THREE.Mesh(d.g,m);e.castShadow=k!=6&&k!=7;e.receiveShadow=true;const R=d.R;e.userData.mon=f=>{let i=R.length-1;while(i&&R[i][0]>f)i--;return R[i][1]};if(d.cu)H.cua.push(e);H.G.furn.add(e)}}}
})();
