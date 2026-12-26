// insan.js - oranlı, eklemli insan figürü (26 Aralık 2026; Atahan: "insan animasyonlarına biraz daha dikkat et, çok orantısız yapmışsın").
// ortak.js'ten sonra kendiliğinden yüklenir; ortak.js'in genel adlarını kullanır, dışarı tek ad verir: FIGUR. Kullanım: BENIOKU.md "İnsan figürü".
// Ölçü: boy = 7 baş (700 birim). Baş 100, omuz eklemi 548, kalça 350, diz 178, bilek 33. Kol: üst 122, ön 106, el 58 (parmak ucu uyluk ortasında).
var FIGUR=(()=>{
const KOL1=122,KOL2=106,BAC1=172,BAC2=145,BIL=33,AVUC=30,OMH=191;
const sinir=(v,a,b)=>Math.min(b,Math.max(a,v));
// gövde kesiti [kalçadan yükseklik, önden yarı genişlik, yandan yarı derinlik, yandan öne kayma]
const KES=[[-34,30,30,-4],[-14,49,43,-6],[8,51,43,-5],[42,48,37,0],[80,47,34,3],[122,56,39,5],[160,65,43,6],[188,70,40,3],[206,66,31,0],[217,46,23,-1],[228,29,19,0],[242,22,17,1]];
const kes=(h,don)=>{let i=0;while(i<KES.length-2&&h>KES[i+1][0])i++;const a=KES[i],b=KES[i+1],k=sinir((h-a[0])/(b[0]-a[0]),0,1);return{w:mix(mix(a[1],b[1],k),mix(a[2],b[2],k),don),o:mix(0,mix(a[3],b[3],k),don)}};
// kapalı yumuşak eğri (Catmull-Rom)
const egriYol=(P,kapali=true)=>{const p=new Path2D(),n=P.length,g=i=>kapali?P[(i+n)%n]:P[sinir(i,0,n-1)];p.moveTo(...P[0]);for(let i=0;i<(kapali?n:n-1);i++){const a=g(i-1),b=g(i),c_=g(i+1),d=g(i+2);p.bezierCurveTo(b[0]+(c_[0]-a[0])/6,b[1]+(c_[1]-a[1])/6,c_[0]-(d[0]-b[0])/6,c_[1]-(d[1]-b[1])/6,...c_)}if(kapali)p.closePath();return p};
// kalınlığı değişen uzuv: P=[[x,y,yarıçap]...]
const uzuv=(P,e=0)=>{const p=new Path2D();P.forEach(([a,b,r],i)=>{r+=e;p.moveTo(a+r,b);p.arc(a,b,r,0,6.2832);if(!i)return;const[c_,d,q0]=P[i-1],q=q0+e,l=Math.hypot(a-c_,b-d);if(l<1)return;const u=Math.atan2(b-d,a-c_),v=Math.acos(sinir((q-r)/l,-1,1));
 const Q=[[c_,d,q,u-v],[a,b,r,u-v],[a,b,r,u+v],[c_,d,q,u+v]].map(([X_,Y_,R,A])=>[X_+Math.cos(A)*R,Y_+Math.sin(A)*R]);let al=0;Q.forEach((m,j)=>{const z=Q[(j+1)%4];al+=m[0]*z[1]-z[0]*m[1]});if(al<0)Q.reverse();p.moveTo(...Q[0]);p.lineTo(...Q[1]);p.lineTo(...Q[2]);p.lineTo(...Q[3]);p.closePath()});return p};
// düz renk + tek gölge tonu (ışık sol üstten)
const boya=(p,f,g,dx,dy)=>{x.fillStyle=g;x.fill(p);x.save();x.clip(p);x.translate(dx,dy);x.fillStyle=f;x.fill(p);x.restore()};
// saat yönünde çokgen (üst üste binen parçalar delik açmasın) ve düz uçlu bant
const yon_=P=>{let al=0;P.forEach((m,j)=>{const z=P[(j+1)%P.length];al+=m[0]*z[1]-z[0]*m[1]});if(al<0)P=P.slice().reverse();const p=new Path2D();P.forEach((q,i)=>i?p.lineTo(...q):p.moveTo(...q));p.closePath();return p};
const bant_=(a,b)=>{const u=Math.atan2(b[1]-a[1],b[0]-a[0]),n=-Math.sin(u),m=Math.cos(u);return yon_([[a[0]+n*a[2],a[1]+m*a[2]],[b[0]+n*b[2],b[1]+m*b[2]],[b[0]-n*b[2],b[1]-m*b[2]],[a[0]-n*a[2],a[1]-m*a[2]]])};
const ren=(a,k,b='#1A0C20')=>'#'+rk(a,b,k).match(/\d+/g).map(v=>(+v).toString(16).padStart(2,'0')).join('');
const cizgi=(P,w,f)=>{x.lineWidth=w;x.strokeStyle=f;x.lineCap=x.lineJoin='round';x.stroke(P);x.lineCap='butt';x.lineJoin='miter'};
// ---------- iskelet: bütün noktalar ekran pikselinde
function hesap(px,py,boy,o={}){const s=boy/700,g=o.gor||'yan',yan=g=='yan',Y=yan?(o.yon||1):1,don=o.don??(yan?.8:0),eg=o.egim||0;
 const yA=yan?Y:1,yU=yan?Y:-1,kw=mix(27,8,don),ow=mix(66,8,don);
 const adim=(p,a,l)=>[p[0]+p[2]*Math.sin(a)*l*s,p[1]+Math.cos(a)*l*s,p[2]];
 const bA=o.bacA||(yan?[.10,.02]:[.07,.04]),bU=o.bacU||(yan?[-.08,-.14]:[.07,.04]);
 const bacak=(k,d,b)=>{const diz=adim([k[0],k[1],d],b[0],BAC1),bil=adim(diz,b[1],BAC2);return{kal:k,diz,bil,d,b}};
 const kur=ky=>[bacak([px+(yan?-Y:1)*kw*s,ky],yA,bA),bacak([px+(yan?Y:-1)*kw*s,ky],yU,bU)];
 // en alttaki ayak yere basar; zipla: yerden yükseklik (px)
 let L=kur(0);const alt=Math.max(L[0].bil[1],L[1].bil[1])+BIL*s;const ky=py-(o.zipla||0)-alt;L=kur(ky);
 for(const l of L){const kalk=Math.max(0,py-(o.zipla||0)-(l.bil[1]+BIL*s)-14*s)+(o.zipla||0)*.6;l.ayak=l.b[2]!=null?l.b[2]:yan?Math.min(.25,l.b[1]*.85)*sinir(kalk/(46*s),0,1):sinir(kalk/(60*s),0,1)}
 const T=(xl,h)=>{const e=eg*(.62+.38*sinir(h/200,0,1));return[px+s*Y*(xl*Math.cos(e)+h*Math.sin(e)),ky-s*(h*Math.cos(e)-xl*Math.sin(e))]};
 // kol: [üst kol açısı, ön kol açısı]; 0 aşağı, + öne (yandan) ya da dışa (önden/arkadan), pi yukarı. el: [x, y, ağırlık, dirsek yönü] ekran hedefi (avuç)
 const kol=(ta,d,k,hed)=>{const c0=kes(OMH,don).o;const om=a=>{const q=eio((a-1.1)/1.7);return T(c0+ta*(ow-q*mix(9,0,don)),OMH+q*20)};let a=k[0],b=k[1],S=om(a);
  if(hed){const L2=KOL2+AVUC,coz=()=>{const vx=(hed[0]-S[0])*d/s,vy=(hed[1]-S[1])/s,l=sinir(Math.hypot(vx,vy),40,KOL1+L2-1),u=Math.atan2(vx,vy),dr=hed[3]||1,A=Math.acos(sinir((KOL1*KOL1+l*l-L2*L2)/(2*KOL1*l),-1,1)),B=Math.acos(sinir((L2*L2+l*l-KOL1*KOL1)/(2*L2*l),-1,1));return[u-dr*A,u+dr*B]};
   let r=coz();S=om(Math.abs(r[0]));r=coz();const w=hed[2]??1,yk=(p,q)=>{while(q-p>3.6)q-=6.2832;while(p-q>3.6)q+=6.2832;return mix(p,q,w)};a=yk(a,r[0]);b=yk(b,r[1])}
  const D=adim([S[0],S[1],d],a,KOL1),B=adim(D,b,KOL2),bk=b+(k[2]||0),E=adim(B,bk,AVUC),U=adim(B,bk,58);return{om:S,dir:D,bil:B,el:E,uc:U,d,a,b,bk}};
 const kA=o.kolA||(yan?[-.08,.22]:[.16,.08]),kU=o.kolU||(yan?[.14,.42]:[.16,.08]);
 const A=kol(yan?-1:1,yA,kA,o.elA),U=kol(yan?1:-1,yU,kU,o.elU);
 const be=(o.bas||0)+eg*.45,boy0=T(kes(222,don).o,220),Bm=[boy0[0]+Y*Math.sin(be)*78*s+Y*don*7*s,boy0[1]-Math.cos(be)*78*s];
 return{s,Y,yan,g,don,T,L,A,U,boyun:boy0,bas:Bm,be,tepe:Bm[1]-52*s,kal:[px,ky],elA:A.el,elU:U.el}}
// ---------- parçalar
function el(k,s,tur,f,gl){const r=Math.atan2(-(k.uc[0]-k.bil[0]),k.uc[1]-k.bil[1]);x.save();x.translate(k.bil[0],k.bil[1]);x.rotate(r);x.scale(s*k.d,s);
 // parmaklar +y yönünde, başparmak öne bakan yanda
 const P=[];if(tur=='yumruk'){P.push(uzuv([[0,2,12],[1,20,17],[1,29,16]]),uzuv([[13,15,6.5],[8,31,6.5]]))}
 else{const a=tur=='acik'?1:.18,b=tur=='tut'?.34:0;P.push(uzuv([[0,-2,11.5],[0,14,15.5],[0,27,15.5]]));[[-11.5,24,5.4],[-4,28,6],[4,28,6],[11.5,26,5.6]].forEach(([u,l,w],i)=>{const q=(i-1.5)*.17*a+b;P.push(uzuv([[u,28,w],[u+Math.sin(q)*l*.55,28+Math.cos(q)*l*.55,w],[u+Math.sin(q+b)*l,28+Math.cos(q+b)*l*.98,w*.86]]))});const g=tur=='acik'?.95:.42;P.push(uzuv([[9,10,7],[9+Math.sin(g)*17,10+Math.cos(g)*17,6],[9+Math.sin(g*.7)*31,10+Math.cos(g*.7)*30,5]]))}
 x.fillStyle=f;for(const p of P)x.fill(p);if(tur=='yumruk'||tur=='tut'||tur=='rahat'){x.strokeStyle=gl;x.lineWidth=2;x.lineCap='round';x.beginPath();for(const u of tur=='yumruk'?[-6,1,8]:[-7.6,0,7.6]){x.moveTo(u,tur=='yumruk'?27:33);x.lineTo(u+(tur=='tut'?4:0),tur=='yumruk'?40:46)}x.stroke();x.lineCap='butt'}x.restore()}
const ara=(p,q,k,r)=>[mix(p[0],q[0],k),mix(p[1],q[1],k),r];
function kolCiz(H,k,G,uzak){const s=H.s,f=uzak?G.ten2:G.ten,g=uzak?G.ten3:G.ten2,ui=k.dir[0]-k.om[0],vi=k.dir[1]-k.om[1];
 // pazı ve ön kol: ortada dolgun, dirsek ve bilekte ince
 const p1=uzuv([[k.om[0],k.om[1],23*s],ara(k.om,k.dir,.42,19.5*s),[k.dir[0],k.dir[1],15*s],ara(k.dir,k.bil,.28,16.5*s),[k.bil[0],k.bil[1],10.5*s]]);
 el(k,s,(uzak?G.o.elTurU:G.o.elTurA)||G.o.elTur||'rahat',f,g);
 boya(p1,f,g,-6*s,-2*s);
 if(G.bilek){x.fillStyle=G.bilek;x.fill(bant_(ara(k.dir,k.bil,.80,13.5*s),ara(k.dir,k.bil,.97,12.5*s)))}
 const kc=G.kol;if(kc!='yok'){const u=uzak?G.ust2:G.ust,gg=uzak?G.ust3:G.ust2,n=Math.hypot(ui,vi)||1;
  if(kc=='uzun'){boya(uzuv([[k.om[0],k.om[1],25*s],ara(k.om,k.dir,.45,22*s),[k.dir[0],k.dir[1],18*s],ara(k.dir,k.bil,.35,18*s),ara(k.dir,k.bil,.92,14.5*s)]),u,gg,-7*s,-2*s)}
  else{const nx=-vi/n,ny=ui/n,m=ara(k.om,k.dir,.62),p=uzuv([[k.om[0],k.om[1],25*s]]),w=26*s;p.addPath(yon_([[k.om[0]+nx*25*s,k.om[1]+ny*25*s],[m[0]+nx*w,m[1]+ny*w],[m[0]-nx*w,m[1]-ny*w],[k.om[0]-nx*25*s,k.om[1]-ny*25*s]]));boya(p,u,gg,-8*s,-2*s);ciz(m[0]+nx*w,m[1]+ny*w,m[0]-nx*w,m[1]-ny*w,4*s,gg)}}}
function ayakCiz(H,l,G,uzak){const s=H.s,[a,b]=l.bil,f=uzak?ren(G.ayak,.22):G.ayak,tb=uzak?'#CFCBD6':'#FFFFFF';x.save();x.translate(a,b);
 if(H.yan){x.scale(s*H.Y,s);x.rotate(-l.ayak);const p=new Path2D('M-15 -16 C-20 0 -24 12 -22 25 L70 25 C73 12 58 6 44 2 C30 -3 20 -10 16 -17 Z');x.fillStyle=f;x.fill(p);x.fillStyle=ren(f,.25);x.fill(new Path2D('M-22 14 C-23 20 -22 25 -22 25 L30 25 C10 24 -6 22 -22 14 Z'));x.beginPath();x.roundRect(-24,24,96,9.5,4.5);x.fillStyle=tb;x.fill();x.strokeStyle=tb;x.lineWidth=3;x.lineCap='round';for(const q of[0,9]){x.beginPath();x.moveTo(20+q,-9+q*.75);x.lineTo(29+q,-14+q*.9);x.stroke()}x.lineCap='butt'}
 else{const on=H.g=='on';x.scale(s*l.d,s);const u=l.ayak;x.scale(1,1+u*.35);const p=new Path2D(on?'M-15 -16 C-20 4 -22 14 -20 25 L30 25 C30 10 20 -2 15 -16 Z':'M-15 -16 C-18 0 -19 14 -18 25 L25 25 C26 14 17 0 15 -16 Z');x.fillStyle=f;x.fill(p);if(!on){x.fillStyle=ren(f,.25);x.fill(new Path2D('M-3 -16 L5 -16 L6 25 L-4 25 Z'))}x.beginPath();x.roundRect(-21,24,on?53:48,9.5,4.5);x.fillStyle=tb;x.fill()}
 x.restore()}
function bacakCiz(H,l,G,uzak){const s=H.s,f=uzak?G.ten2:G.ten,g=uzak?G.ten3:G.ten2,al=uzak?G.alt2:G.alt,ag=uzak?G.alt3:G.alt2,ge=H.yan?-9*H.Y*s:0,k=l.kal,d=l.diz,b=l.bil;
 if(G.boy=='uzun'){ayakCiz(H,l,G,uzak);const c1=ara(d,b,.35),c2=ara(d,b,.93);boya(uzuv([[k[0],k[1],37*s],ara(k,d,.45,32*s),[d[0],d[1],25*s],[c1[0]+ge*.5,c1[1],23.5*s],[c2[0],c2[1],20*s]]),al,ag,-9*s,-2*s);const e=ara(d,b,1.09);x.fillStyle=ag;x.fill(bant_([c2[0],c2[1],20.5*s],[e[0],e[1],20.5*s]));return}
 const c1=ara(d,b,.3);boya(uzuv([[k[0],k[1],34*s],ara(k,d,.5,29*s),[d[0],d[1],20*s],[c1[0]+ge,c1[1],21*s],ara(d,b,.68,15*s),[b[0],b[1],12*s]]),f,g,-7*s,-2*s);
 x.fillStyle=uzak?'#D5D0DC':G.corap;x.fill(bant_(ara(d,b,.70,16*s),ara(d,b,1.02,13.5*s)));ayakCiz(H,l,G,uzak);
 // şort paçası: uyluğu sarar, dizin hemen üstünde biter, ağzı biraz açık
 const u=Math.atan2(d[1]-k[1],d[0]-k[0]),nx=-Math.sin(u),ny=Math.cos(u),m=ara(k,d,.80),w0=37*s,w1=39*s,p=uzuv([[k[0],k[1],w0]]);
 p.addPath(yon_([[k[0]+nx*w0,k[1]+ny*w0],[m[0]+nx*w1,m[1]+ny*w1],[m[0]-nx*w1,m[1]-ny*w1],[k[0]-nx*w0,k[1]-ny*w0]]));boya(p,al,ag,-11*s,0);
 ciz(m[0]+nx*w1,m[1]+ny*w1,m[0]-nx*w1,m[1]-ny*w1,6*s,uzak?ren(G.serit,.25):G.serit)}
function govdeYol(H,h0,h1,e=0){const hs=KES.map(k=>k[0]).filter(h=>h>h0&&h<h1);hs.unshift(h0);hs.push(h1);const on=hs.map(h=>{const k=kes(h,H.don);return H.T(k.o+k.w+e,h)}),ar=hs.map(h=>{const k=kes(h,H.don);return H.T(k.o-k.w-e,h)}).reverse();const p=new Path2D(),E_=(P,ilk)=>{ilk?p.moveTo(...P[0]):p.lineTo(...P[0]);for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c_=P[i+1],d=P[Math.min(P.length-1,i+2)];p.bezierCurveTo(b[0]+(c_[0]-a[0])/6,b[1]+(c_[1]-a[1])/6,c_[0]-(d[0]-b[0])/6,c_[1]-(d[1]-b[1])/6,...c_)}};E_(on,1);E_(ar);p.closePath();return p}
function govdeCiz(H,G){const s=H.s,o=G.o;
 // boyun: enseden omza doğru genişler
 const bo=H.boyun,bs=H.bas,b2=[mix(bo[0],bs[0],.62),mix(bo[1],bs[1],.62)];
 boya(govdeYol(H,120,238),G.ten,G.ten2,-9*s,0);x.fillStyle=H.yan?G.ten:G.ten2;x.fill(uzuv([[bo[0],bo[1]+6*s,mix(25,21,H.don)*s],[b2[0],b2[1],mix(21,18,H.don)*s]]));if(H.yan){x.save();x.clip(uzuv([[bo[0],bo[1]+6*s,21*s],[b2[0],b2[1],18*s]]));x.fillStyle=G.ten2;x.beginPath();x.ellipse(bs[0]+H.Y*6*s,bs[1]+42*s,34*s,20*s,0,0,7);x.fill();x.restore()}
 // üst giysi
 const U_=govdeYol(H,8,236,2);boya(U_,G.ust,G.ust2,-13*s,0);x.save();x.clip(U_);
 // yaka
 const yk=H.T(kes(222,H.don).o+H.don*6,236),yw=mix(33,24,H.don)*s,yh=(H.g=='on'||H.yan?30:17)*s;x.beginPath();x.ellipse(yk[0],yk[1],yw,yh,H.yan?H.Y*.35:0,0,7);x.fillStyle=H.yan?G.ten:G.ten2;x.fill();x.lineWidth=7*s;x.strokeStyle=G.serit;x.stroke();
 if(G.kol=='yok'){for(const k of[H.A,H.U]){x.beginPath();x.arc(k.om[0],k.om[1]+4*s,29*s,0,7);x.lineWidth=7*s;x.strokeStyle=G.serit;if(!H.yan||k===H.A)x.stroke()}}
 // yan şerit ve etek
 if(o.yanSerit!==false&&G.kol=='yok'&&!H.yan)for(const d of[-1,1]){const p=new Path2D();[150,100,60,8].forEach((h,i)=>{const w=kes(h,H.don).w,q=H.T(d*(w-3),h);i?p.lineTo(...q):p.moveTo(...q)});cizgi(p,7*s,G.serit)}
 x.restore();
 if(o.yazi&&H.don<.5){const m=H.T(0,o.yaziH||138),p=o.yaziP||42;x.save();x.translate(...m);x.rotate((o.egim||0)*.9);x.font=F(900,p*s);let w=x.measureText(o.yazi).width,k=Math.min(1,108*s/w);x.scale(k,k);x.fillStyle=G.yaz;x.textAlign='center';x.textBaseline='middle';x.fillText(o.yazi,0,0);x.restore()}}
function basCiz(H,G){const s=H.s,sac=G.sac,o=G.o;x.save();x.translate(...H.bas);x.scale(s*H.Y,s);x.rotate(H.be);
 if(H.yan&&!o.basArka){ // yandan: alın, burun, çene; yüz çizilmez
  const p=egriYol([[31,-26],[35,-9],[45,8],[36,15],[37,24],[31,45],[10,47],[-12,34],[-30,20],[-42,-8],[-31,-38],[0,-50]]);boya(p,G.ten,G.ten,0,0);x.save();x.clip(p);x.fillStyle=G.ten2;x.beginPath();x.moveTo(40,52);x.quadraticCurveTo(6,48,-16,18);x.lineTo(-30,60);x.fill();
  const h=new Path2D('M36 -30 C24 -31 14 -29 9 -20 C7 -13 8 -8 5 -3 L-4 -6 C-10 -4 -10 8 -12 18 C-18 26 -26 30 -34 30 L-60 10 L-50 -60 L40 -60 Z');x.fillStyle=sac;x.fill(h);if(G.bant){x.save();x.rotate(-.08);x.fillStyle=G.bant;x.fillRect(-60,-30,120,13);x.restore()}x.restore();
  if(o.sacTur=='uzun'){x.fillStyle=sac;x.fill(uzuv([[-28,-14,17],[-34,20,15],[-32,50,10]]))}if(o.sacTur=='topuz'){x.fillStyle=sac;x.beginPath();x.arc(-40,-30,14,0,7);x.fill()}
  x.beginPath();x.ellipse(-3,4,7,11,-.15,0,7);x.fillStyle=G.ten;x.fill();x.beginPath();x.ellipse(-2,5,3.5,6.5,-.15,0,7);x.fillStyle=G.ten2;x.fill()}
 else{const on=H.g=='on';for(const d of[-1,1]){x.beginPath();x.ellipse(d*37,5,6.5,11,d*.12,0,7);x.fillStyle=d>0?G.ten2:G.ten;x.fill()}
  const p=egriYol([[0,-50],[27,-39],[37,-8],[33,20],[17,43],[0,48],[-17,43],[-33,20],[-37,-8],[-27,-39]]);boya(p,G.ten,G.ten2,-7,0);x.save();x.clip(p);const h=new Path2D(on?'M-50 -4 C-34 -8 -32 -24 -22 -27 C-6 -31 12 -31 24 -26 C32 -22 33 -8 50 -4 L50 -70 L-50 -70 Z':'M-50 6 L-33 6 C-32 22 -24 31 -14 33 C-4 35 4 35 14 33 C24 31 32 22 33 6 L50 6 L50 -70 L-50 -70 Z');x.fillStyle=ren(sac,.18);x.fill(h);x.translate(-8,-2);x.fillStyle=sac;x.fill(h);x.translate(8,2);if(G.bant){x.fillStyle=G.bant;x.beginPath();x.moveTo(-50,-26);x.quadraticCurveTo(0,-16,50,-26);x.lineTo(50,-13);x.quadraticCurveTo(0,-3,-50,-13);x.fill()}x.restore()}
 x.restore()}
const kalca=(H,G)=>boya(govdeYol(H,-34,42,1),G.alt,G.alt2,-9*H.s,0);
// ---------- çizim. o.arada(H): gövdeden sonra, öndeki koldan önce çizilir (ör. kucaktaki top). o.arka(H): figürün arkası. Dönüş: iskelet
function ciz_(px,py,boy,o={}){const H=hesap(px,py,boy,o),t=o.ten||'#E3A67C',u=o.ust||'#2467D6',a=o.alt||'#24324F';
 const G={o,ten:t,ten2:ren(t,.17,'#5A1E1E'),ten3:ren(t,.32,'#5A1E1E'),ust:u,ust2:ren(u,.2),ust3:ren(u,.36),alt:a,alt2:ren(a,.2),alt3:ren(a,.36),serit:o.serit||ren(u,.2),kol:o.kol||'kisa',boy:o.altBoy||'uzun',ayak:o.ayakkabi||'#EF5B3F',corap:o.corap||'#FFFFFF',sac:o.sac||'#2A1B20',yaz:o.yaziRenk||'#FFFFFF',bilek:o.bilek,bant:o.bant};
 x.save();if(o.golge!==false){const y=py,kk=sinir(1-(o.zipla||0)/(boy*.55),.35,1);x.fillStyle=`rgba(30,12,30,${.32*kk})`;x.beginPath();x.ellipse((H.L[0].bil[0]+H.L[1].bil[0])/2,y+2,(boy*.15+Math.abs(H.L[0].bil[0]-H.L[1].bil[0])*.5)*kk,boy*.022,0,0,7);x.fill()}
 if(o.arka)o.arka(H);
 if(H.yan){kolCiz(H,H.U,G,1);bacakCiz(H,H.L[1],G,1);kalca(H,G);bacakCiz(H,H.L[0],G,0);govdeCiz(H,G);basCiz(H,G);if(o.arada)o.arada(H);kolCiz(H,H.A,G,0)}
 else{kalca(H,G);bacakCiz(H,H.L[1],G,0);bacakCiz(H,H.L[0],G,0);govdeCiz(H,G);if(o.arada)o.arada(H);kolCiz(H,H.U,G,0);kolCiz(H,H.A,G,0);basCiz(H,G)}
 if(o.once)o.once(H);x.restore();return H}
// ---------- hazır duruşlar ve hareketler (yandan). Karıştırmak için: FIGUR.gec(a,b,k)
const DUR={dik:{},hazir:{egim:.32,bacA:[.62,-.42],bacU:[.30,-.62],kolA:[.35,1.45],kolU:[.6,1.7]},
 sicra:{egim:.16,bacA:[.95,-.55],bacU:[-.22,-1.05],kolA:[2.7,2.9],kolU:[1.5,2.2]},sut:{egim:.03,bacA:[.06,-.02],bacU:[-.04,-.14],kolA:[2.35,2.95],kolU:[2.2,2.75]}};
const gec=(a,b,k)=>{const o={...a,...b};k=sinir(k,0,1);for(const q of['egim','bas','zipla','don'])if(a[q]!=null||b[q]!=null)o[q]=mix(a[q]||0,b[q]||0,k);const V={bacA:[.10,.02],bacU:[-.08,-.14],kolA:[-.08,.22],kolU:[.14,.42]};for(const q in V)o[q]=V[q].map((v,i)=>mix((a[q]||V[q])[i],(b[q]||V[q])[i],k));return o};
// yürüyüş/koşu: f faz (radyan), A 0..1 adım büyüklüğü (.45 yürür, 1 koşar)
const yuru=(f,A=.45)=>{const b=q=>{const a=(.78*Math.sin(q)+.06)*mix(.75,1,A)*(A>.05?Math.min(1,A*1.6):A*1.6);return[a,a-.08-Math.max(0,Math.cos(q))*1.55*A-.1*A]},S=Math.sin(f)*.85*A;return{egim:.05+.16*A,bacA:b(f),bacU:b(f+Math.PI),kolA:[-S,-S+.25+1.15*A],kolU:[S,S+.25+1.15*A],zipla:0}};
return{ciz:ciz_,hesap,gec,yuru,DUR}})();
