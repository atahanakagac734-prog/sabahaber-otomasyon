// kizil.js - KIZILELMA (14,7 x 10 m). Oranlar gerçek uçuş fotoğraflarından ve ölçülü çizimden. Eksen: +Z burun, +Y yukarı, +X sol kanat
// q: ayrıntı (1 yakın, .35 güvertedeki küçükler), teker: iniş takımı açık
function kizil(q=1,teker=false){const A=new Ag(),n=v=>Math.max(4,Math.round(v*q)),B=MZ.boya;
 const xc=yum([[7.35,.012],[7,.13],[6.5,.28],[6,.41],[5,.63],[4,.80],[3,.91],[2,.98],[0,1.02],[-3,1.0],[-5,.82],[-6.5,.56]]);
 const yc=yum([[7.35,-.1],[6,-.05],[4,0],[2,.04],[-6.5,.08]]);
 const yt=yum([[7.35,-.085],[7,.03],[6.5,.15],[6,.26],[5,.46],[4,.62],[3,.74],[2,.82],[.5,.87],[-2,.85],[-4,.76],[-5.5,.66],[-6.5,.60]]);
 const yb=yum([[7.35,-.115],[7,-.19],[6.5,-.27],[6,-.34],[5,-.46],[4,-.54],[3,-.59],[2,-.62],[-4,-.6],[-6.5,-.42]]);
 const zo=v=>7.35-v*13.85;
 // gövde: kesintisiz kubbe sırt (kokpit yok), keskin yan kenar
 A.yuzey((u,v)=>{const z=zo(v),a=u*Math.PI/2,s=Math.sin(a),c=Math.max(0,Math.cos(a));return[xc(z)*s,yc(z)+(yt(z)-yc(z))*Math.pow(c,1.05),z]},n(18),n(80),B,true);
 A.yuzey((u,v)=>{const z=zo(v),a=u*Math.PI/2,s=Math.sin(a),c=Math.max(0,Math.cos(a)),k=1.3;return[xc(z)*Math.pow(c,1/k),yc(z)+(yb(z)-yc(z))*Math.pow(s,k*.72),z]},n(14),n(60),B,true);
 // yan hava alıkları ve alt gövde
 const Z0=2.75,X=yum([[Z0,1.40],[1,1.46],[-2,1.5],[-5,1.48],[-6.95,1.36]]),YC=yum([[Z0,.10],[0,.08],[-4,.04],[-6.95,-.05]]),XB=yum([[Z0,.92],[1,.98],[-4,1.02],[-6.95,1.1]]),YB=yum([[Z0,-.62],[2,-.64],[-3.5,-.62],[-5,-.5],[-6.95,-.16]]);
 const sirt=yum([[Z0,.30],[1.8,.42],[0,.56],[-3,.56],[-5,.34],[-6.95,0]]);
 const egik=(x,y,z)=>{const s=cl01((z-.4)/2.3);return z+s*s*((y-.1)*1.0-(x-1.3)*.9-.25)},zb=v=>Z0-v*(Z0+6.95);
 const ust=(u,z,p=0)=>{const a=u*Math.PI/2;return[(X(z)-p)*Math.sin(a),YC(z)-p*.3+(sirt(z)-p-YC(z))*Math.pow(Math.max(Math.cos(a),0),1.9)]};
 const alt=(u,z,p=0)=>{const x0=X(z)-p,y0=YC(z)-p*.3,x1=XB(z)-p*.6,y1=YB(z)+p;if(u<.5){const k=u/.5;return[x0+(x1-x0)*k,y0+(y1-y0)*(k-.05*Math.sin(k*Math.PI))]}const k=(u-.5)/.5;return[x1*(1-k),y1]};
 for(const f of[ust,alt]){A.yuzey((u,v)=>{const z=zb(v),[x,y]=f(u,z);return[x,y,egik(x,y,z)]},n(24),n(50),B,true);
  A.yuzey((u,v)=>{const z=Z0-v*3.2,[x,y]=f(u,z,.04+.25*v*v);return[x,y,egik(x,y,z)]},n(20),n(10),MZ.kanal,true);
  A.yuzey((u,v)=>{const[x,y]=f(u,Z0,v*.04);return[x,y,egik(x,y,Z0)+Math.sin(v*Math.PI)*.015]},n(24),2,B,true)}
 // kuyruk altı sivri uçlar
 for(const s of[-1,1])A.yuzey((u,v)=>{const g=u*2*Math.PI,k=1-v*.96;return[s*(1.0+.1*v)+Math.cos(g)*.36*k,-.1+Math.sin(g)*.07*k,-6.6-v*1.05]},n(12),n(5),B);
 // tek motor
 const o=[0,.1,0];A.donel([[-6.3,.56],[-6.55,.54],[-6.6,.47]],B,n(48),o);A.donel([[-6.5,.49],[-6.95,.48],[-7.3,.41]],MZ.egzoz,n(48),o,0,.05);A.donel([[-7.3,.395],[-6.9,.36],[-6.2,.4]],MZ.egzoz,n(32),o,1);A.donel([[-6.25,.4],[-6.2,0]],MZ.isik,n(24),o,1);
 // kanatlar: mercek kesit
 const kanat=(f,ns,nc,t)=>{for(const yon of[1,-1])A.yuzey((u,v)=>{const{l,f:r,n:m,k}=f(v),h=yon*t*k*Math.pow(4*u*(1-u),.62)*(1.25-.5*u);return v3.a(v3.m(l,r,u),v3.k(m,h))},n(nc),n(ns),B,true);
  A.yuzey((u,v)=>{const{l,f:r,n:m,k}=f(1),h=(v*2-1)*t*k*Math.pow(4*u*(1-u),.62)*(1.25-.5*u);return v3.a(v3.m(l,r,u),v3.k(m,h))},n(nc),2,B,true)};
 kanat(v=>{const x=1.3+3.7*v;return{l:[x,.07-.02*v,.95-4.55*v],f:[x,.07-.02*v,-5.35+.75*v],n:[0,1,0],k:1-.72*v}},20,18,.13);
 kanat(v=>{const x=1.1+1.55*v;return{l:[x,.16+.14*v,2.75-1.5*v],f:[x,.16+.14*v,1.05-.35*v],n:[-.09,1,0],k:1-.6*v}},10,12,.055);           // ön kanatçık
 const ct=33*Math.PI/180,sb=2.15;kanat(v=>({l:[1.05+Math.sin(ct)*sb*v,.1+Math.cos(ct)*sb*v,-4.35-1.55*v],f:[1.05+Math.sin(ct)*sb*v,.1+Math.cos(ct)*sb*v,-6.5-.62*v],n:[Math.cos(ct),-Math.sin(ct),0],k:1-.5*v}),12,14,.08);
 // burun altı kamera, hava verisi çubuğu, antenler
 if(q>.6){// burun altı hedefleme camı: düz yüzeyli (facetli) gövdeye gömük, çerçeveli
  {const z0=5.55,z1=4.35,h=(y,w,a,b)=>[[w*.35,y,a],[w,y,a-(a-b)*.32],[w,y,b+(a-b)*.22],[w*.45,y,b],[-w*.45,y,b],[-w,y,b+(a-b)*.22],[-w,y,a-(a-b)*.32],[-w*.35,y,a]],o=h(-.36,.27,z0-.1,z1+.1),i=h(-.53,.25,z0-.16,z1+.14),p=h(-.62,.13,z0-.36,z1+.34);for(let k=0;k<8;k++){const j=(k+1)%8;A.dort(o[k],o[j],i[j],i[k],MZ.boya);A.dort(i[k],i[j],p[j],p[k],MZ.cam)}for(let k=1;k<7;k++)A.uc(p[0],p[k],p[k+1],MZ.cam);
   for(let k=0;k<8;k++){const j=(k+1)%8;A.boru(i[k],i[j],.012,.012,MZ.celik,6);A.boru(i[k],p[k],.009,.009,MZ.celik,6);A.boru(p[k],p[j],.009,.009,MZ.celik,6)}}
  // kanat altı kumanda kaportaları, statik püsküller, sırt havalandırması, kuyruk ışığı
  for(const s of[-1,1]){for(const x of[2.2,3.2,4.2])A.yuzey((u,v)=>{const g=u*6.2832,w=v*Math.PI;return[s*x+Math.cos(g)*.055*Math.sin(w),.0-Math.sin(g)*.075*Math.sin(w),-4.75+(x-2.2)*.1+Math.cos(w)*.55]},10,14,B);for(let i=0;i<5;i++){const x=3.3+i*.38,z=-5.35+(x-1.3)*.203;A.boru([s*x,.05,z],[s*x,.05,z-.16],.006,.003,MZ.koyu,4)}
   for(let i=0;i<5;i++)A.kutu([s*.42,yt(-3.1-i*.16)*.93-.005,-3.1-i*.16],[.2,.012,.03],MZ.koyu);A.kutu([s*5.0,.055,-3.9],[.02,.02,.14],MZ.isik,s>0?4:5)}
A.boru([0,-.1,7.3],[0,-.1,7.85],.014,.006,MZ.celik,8);
  A.boru([0,.86,.9],[0,1.08,.72],.03,.012,B,6);A.boru([.16,.4,5.35],[.18,.52,5.3],.02,.012,MZ.celik,6);A.boru([-.16,.4,5.35],[-.18,.52,5.3],.02,.012,MZ.celik,6)}
 if(teker)for(const[x,z]of[[0,4.2],[1.15,-2.4],[-1.15,-2.4]]){const g=n(18),w=x?.13:.09,r=x?.33:.26,y=-1.86+r,y0=x?-.45:-.5;A.boru([x*.82,y0,z],[x*.95,y+.5,z],.085,.085,MZ.fuze,n(10));A.boru([x*.95,y+.55,z],[x,y,z],.055,.055,MZ.celik,n(8));
  const lst=x?[0]:[-.14,.14];for(const d of lst){A.boru([x+d-w,y,z],[x+d+w,y,z],r,r,MZ.koyu,g);for(const s of[-1,1]){A.yuzey((u,v)=>{const a=u*6.2832;return[x+d+s*(w+.03*Math.sin(v*3.14)),y+Math.cos(a)*r*(1-v*.42),z+Math.sin(a)*r*(1-v*.42)]},g,3,MZ.koyu);A.yuzey((u,v)=>{const a=u*6.2832;return[x+d+s*(w+.015),y+Math.cos(a)*r*.56*(1-v),z+Math.sin(a)*r*.56*(1-v)]},g,2,MZ.fuze)}}
  if(q>.6){A.boru([x*.9,y0-.1,z+.75],[x*.97,y+.45,z],.035,.035,MZ.fuze,8);const s=Math.sign(x)||1;A.dort([x*.82+s*.16,y0+.08,z+.7],[x*.82+s*.16,y0+.08,z-.7],[x*.9+s*.3,y0-.62,z-.55],[x*.9+s*.3,y0-.62,z+.55],MZ.fuze)}}
 return A.dizi()}

// hayalet kokpit: cam kapak + koltuk + kumanda kolu. "Yok" derken Voronoi parçalarına ayrılır. Yerel merkez: kokpitin olması gereken yer
const KOKPIT=[0,.42,3.55];
function kokpit(){const A=new Ag(),a=.50,b=.66,c=1.45,nu=12,nv=12,P=(i,j)=>{const g=i/nu*Math.PI,w=j/nv*Math.PI;return[Math.cos(g)*a*Math.sin(w),Math.sin(g)*b*Math.sin(w),Math.cos(w)*c]},yuz=[];
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const q=[P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1)].filter((p,k,L)=>!L.slice(0,k).some(r=>Math.hypot(...v3.s(r,p))<1e-6));if(q.length>2)yuz.push({p:q,ic:0})}
 yuz.push({p:[...Array(nv+1)].map((_,j)=>P(0,j)).concat([...Array(nv-1)].map((_,j)=>P(nu,nv-1-j))),ic:0});
 say.k(4);const T=[...Array(64)].map(()=>{const g=say.r()*Math.PI,w=Math.acos(1-2*say.r()),k=.75+.2*say.r();return[Math.cos(g)*a*Math.sin(w)*k,Math.sin(g)*b*Math.sin(w)*k,Math.cos(w)*c*k]});parcala(A,yuz,T,11,11);
 const k=(o,h,R=p=>p)=>{const n=A.v.length;A.kutu(o,h,11,0,R);for(let i=n;i<A.v.length;i+=11){A.v[i+8]=o[0];A.v[i+9]=o[1];A.v[i+10]=o[2]}};const e=p=>[p[0],p[1],p[2]-(p[1])*.3];
 k([0,-.02,-.25],[.24,.06,.26]);k([0,.2,-.5],[.23,.2,.05],e);k([0,.46,-.5],[.14,.07,.05],e);for(const s of[-1,1])k([s*.26,.06,-.2],[.03,.05,.26]);k([0,.08,.22],[.02,.12,.02]);k([0,.14,.62],[.3,.12,.05]);return A.dizi()}
