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
 if(q>.6){A.yuzey((u,v)=>{const g=u*Math.PI,w=v*Math.PI;return[Math.cos(g)*.2*Math.sin(w),-.44-Math.sin(g)*.2*Math.sin(w),4.75+Math.cos(w)*.36]},16,14,MZ.cam);A.boru([0,-.1,7.3],[0,-.1,7.85],.014,.006,MZ.celik,8);
  A.boru([0,.86,.9],[0,1.08,.72],.03,.012,B,6);A.boru([.16,.4,5.35],[.18,.52,5.3],.02,.012,MZ.celik,6);A.boru([-.16,.4,5.35],[-.18,.52,5.3],.02,.012,MZ.celik,6)}
 if(teker)for(const[x,z]of[[0,4.2],[1.1,-2.4],[-1.1,-2.4]]){A.boru([x*.8,-.4,z],[x,-1.5,z],.07,.05,MZ.fuze,6);A.boru([x-.1,-1.55,z],[x+.1,-1.55,z],.3,.3,MZ.koyu,12)}
 return A.dizi()}
