// spiker.js - haber videolarının spikeri (31 Aralık 2026, Atahan: "güzel", "Evet, isimlikle birlikte"). studyo3d.js'ten sonra, haberin sahne.js'inden önce yüklenir; oradaki `sunucu`nun yerine geçer.
// SAHNE.sunucu listeleri (oyun, JEST, YUZ) avatar.js'teki gibi yazılır, burada yeni gövdeye çevrilir. SAHNE.kiyafet, vakit, telefon aynen çalışır. Yüz düz 2B kalır.
// Hareket: hazırlık, yay çizen eylem, geriden gelen el ve parmak (skill animasyon-2b). El masadan dışa kayıp yükselir; göğüsten ve omuzdan geçmez.
(()=>{
const T0='#EDB48A',T1='#D08C63',T2='#A9633F',S0='#2E1D28',S1='#4A2F3C',S2='#6A4654';
const G0='#FFF8E9',G1='#DCCFB6',RENK={lacivert:['#31497A','#20325A','#4867A3','#16233F','#F0522B','#FF8B66'],antrasit:['#4A5062','#343948','#6A7186','#20242E','#F0522B','#FF8B66'],yesil:['#23655E','#174A45','#3A8A80','#0F322F','#FFC445','#FFDF90'],turuncu:['#D9532F','#A93A1B','#F0774F','#7A2510','#1F4468','#3A6A98']};let J0,J1,J2,J3,VUR,VUR2;   // ceket: ana, gölge, yaka, dikiş; mendil

const dn=([a,b],r)=>[a*Math.cos(r)-b*Math.sin(r),a*Math.sin(r)+b*Math.cos(r)];
const yol=(f,d)=>{x.fillStyle=f;x.beginPath();d();x.closePath();x.fill()};
const cizgi=(w,r,d)=>{x.lineWidth=w;x.strokeStyle=r;x.lineCap=x.lineJoin='round';x.beginPath();d();x.stroke();x.lineCap='butt';x.lineJoin='miter'};
// ---- el
const DRG={'-1':0,1:0};let SR=0,PK=1;   // parmakların geriden gelme payı
const parmak=(a,b,u,L,kv,r)=>{const P=[[a,b,r]];L.forEach((l,i)=>{l*=PK;u+=kv[i];a+=Math.sin(u)*l;b-=Math.cos(u)*l;P.push([a,b,r-(i+1)*.75])});return P};
const etli=(P,k=2.4)=>{boru(P,T2,k);boru(P,T0)};
function avuc(g=1){x.beginPath();x.moveTo(-17,14);x.bezierCurveTo(-17,-6,-33*g,-20,-34*g,-46);x.bezierCurveTo(-34*g,-66,-26*g,-76,-12,-78);x.lineTo(16,-75);x.bezierCurveTo(30*g,-72,33*g,-60,31*g,-44);x.bezierCurveTo(29*g,-22,18,-8,17,14);x.closePath()}
const avucCiz=g=>{avuc(g);x.lineWidth=4.8;x.lineJoin='round';x.strokeStyle=T2;x.stroke();x.fillStyle=T0;x.fill()};
const say=n=>{avucCiz(.96);const F=[[-21,-62,-.10,[36,28,20],10.6],[-3,-68,.05,[38,29,20],10.6],[14,-65,.20,[34,26,18],9.8]];for(let i=n-1;i>=0;i--){const[a,b,u,L,k]=F[i];etli(parmak(a,b,u+SR,L,[0,.02,.03],k))}avuc(.96);x.fillStyle=T0;x.fill();
 for(const[a,b,k]of[[23,-60,9.2],[8,-65,10.2]].slice(0,n==3?1:2))etli([[a,b,k],[a-1,b+23,k-.4]]);etli([[-24,-18,13],[-17,-34,11.4],[8,-38,9.6]]);x.save();avuc(.96);x.clip();boru([[-14,-8,14],[-22,-22,12]],T0);x.restore()};
let TEL=[0,0];   // telefon tutan el: [diklik, an]; ekranı SAHNE.telefon.ekran(t) çizer (merkez 0,0; 128 x 232)
function telefonTut(){const[q,t]=TEL,v=mix(.2,1,q);x.save();x.scale(.86,.86);boru([[0,12,19],[0,-22*v,27],[2,-54*v,mix(20,32,q)]],T0);x.save();x.translate(0,mix(-14,-118,q));x.scale(1,mix(.3,1,q));rr(-72,-132,144,264,25,'#14233A');rr(-64,-116,128,232,14,'#EAF3EE');x.beginPath();x.roundRect(-64,-116,128,232,14);x.clip();x.scale(-1,1);SAHNE.telefon.ekran(t);x.restore();
 for(let i=3;i>=0;i--){const y=mix(-22,-50-i*22,q),R=[9,10.2,10.4,10][i];etli([[-80,y+3,R],[-64+(i==0?-2:i==3?-3:0),y-1,R-1.2]])}const u=mix(-24,-74,q);etli([[36,-10,16],[63,mix(-12,-38,q),11.5],[67,u,9.2]]);x.restore()}
const ELLER={
 acik(){avucCiz(1);
  etli(parmak(24,-62,.42+SR,[24,18,14],[0,-.10,-.16],8.6));etli(parmak(10,-70,.16+SR,[31,23,17],[0,-.05,-.12],9.8));etli(parmak(-7,-72,-.06+SR,[33,25,18],[0,.02,-.06],10.2));etli(parmak(-23,-66,-.30+SR,[29,22,16],[0,.06,.08],9.8));
  avuc();x.fillStyle=T0;x.fill();const B=parmak(-19,-22,-1.0,[33,24,18],[0,.28,.22],12.5);etli(B);
  x.save();avuc();x.clip();boru([[-10,-10,18],[-22,-30,19]],T0);x.restore();
  cizgi(2.6,T1,()=>{x.moveTo(-14,-50);x.bezierCurveTo(-2,-42,2,-26,-3,-6)});cizgi(2.4,T1,()=>{x.moveTo(-6,-56);x.quadraticCurveTo(10,-50,24,-54)})},
 isaret(){avucCiz(.94);etli(parmak(-20,-62,-.05+SR,[36,28,20],[0,.03,.04],10.6));avuc(.94);x.fillStyle=T0;x.fill();
  for(const[a,b,r]of[[23,-60,9.2],[7,-66,10.3]])etli([[a,b,r],[a-1,b+23,r-.4]]);etli([[-8.5,-65,10.4],[-9,-44,9.8]]);
  etli([[-24,-20,13],[-20,-38,11.4],[3,-43,9.6]]);x.save();avuc(.94);x.clip();boru([[-14,-8,14],[-22,-24,12]],T0);x.restore()},
 iki(){say(2)},uc(){say(3)},
 onay(){for(let i=3;i>=0;i--)etli([[26,-10-i*17,10],[-20,-9-i*17.5,9.6]]);etli([[8,-60,14],[0,-92,12],[-9,-118,10.4]].map(([a,b,r],i)=>[a*1,mix(-60,b,PK),r]));x.fillStyle=T0;rr(6,-74,32,88,15,T0);cizgi(2.4,T1,()=>{x.moveTo(-2,-70);x.quadraticCurveTo(12,-60,22,-66)})},
 telefon(){telefonTut()},
 masa(){avucCiz(.9);etli(parmak(-22,-52,-.42,[22,20,14],[0,.34,.22],10.6));
  etli(parmak(20,-64,.12,[23,19,12],[0,-.10,-.10],8.8));etli(parmak(8,-70,.05,[30,24,14],[0,-.05,-.12],9.7));etli(parmak(-5,-71,-.01,[32,25,15],[0,-.02,-.10],10));etli(parmak(-18,-67,-.05,[29,23,14],[0,.02,-.06],9.8));
  avuc(.9);x.fillStyle=T0;x.fill();for(const a of[-13,1,13])cizgi(2.2,T1,()=>{x.moveTo(a,-69);x.lineTo(a-1,-58)})}};
const evi=(yon,o)=>{x.moveTo(o[0]-yon*16,o[1]-66);x.quadraticCurveTo(o[0]-yon*50,o[1]+4,o[0]-yon*34,o[1]+112)};
// ---- kol: omuz, dirsek, bilek; dirsekte köşe, bileğe doğru incelen kol, manşet
function kolYol(o,d,b){const a=[mix(d[0],o[0],.22),mix(d[1],o[1],.22)],e=[mix(d[0],b[0],.22),mix(d[1],b[1],.22)],P=[[...o,49],[mix(o[0],d[0],.45),mix(o[1],d[1],.45),46]];
 for(let i=0;i<=6;i++){const v=i/6;P.push([(1-v)**2*a[0]+2*v*(1-v)*d[0]+v*v*e[0],(1-v)**2*a[1]+2*v*(1-v)*d[1]+v*v*e[1],mix(41,38,v)])}P.push([...b,30]);return P}
function kolCiz(yon,o,d,b,elr,tip,s=1.25,en=1,pk=1){SR=DRG[yon]*yon;PK=pk*(tip=='telefon'?1:tip=='masa'?.8:.78);const onde=Math.hypot(b[0]-d[0],b[1]-d[1])<118;const u=Math.atan2(b[1]-d[1],b[0]-d[0]),P=kolYol(o,d,b),uc=[b[0]+Math.cos(u)*17,b[1]+Math.sin(u)*17];
 const EL=()=>parca(()=>{x.translate(...uc);x.rotate(elr);x.scale(s*yon*en,s);ELLER[tip]()},{...YUMUSAK,golge:9});if(!onde)EL();
 parca(()=>{grup(b[0],b[1],u,1,()=>{rr(-8,-27,26,54,[4,8,8,4],G0);rr(-8,8,26,19,[0,0,8,4],G1)})},{...YUMUSAK,golge:6});
 parca(()=>{boru(P,J0);x.globalCompositeOperation='destination-out';grup(b[0],b[1],u,1,()=>x.fillRect(2,-60,80,120));x.beginPath();evi(yon,o);x.lineTo(o[0]-yon*160,o[1]+112);x.lineTo(o[0]-yon*160,o[1]-66);x.closePath();x.fill()},{...YUMUSAK,golge:12,yok:[o[0],o[1]-6,104],son:()=>{
  // tek gölge tonu: kolun alt/dış yanı; dirsek içinde iki kıvrım
  x.save();x.globalAlpha=.85;x.beginPath();x.rect(0,BOL,W,S3.h);const Q=P.slice(1).map(([a,c,r])=>[a-r*.30,c-r*.34,r*.93]);
  const k=tuval(W,S3.h),e=x;x=k.getContext('2d');x.translate(0,-BOL);boru(P,J1);x.globalCompositeOperation='destination-out';boru(Q,'#000');boru([[...o,70],[...P[1].slice(0,2),70],[mix(o[0],d[0],.68),mix(o[1],d[1],.68),44]],'#000');x=e;x.drawImage(k,0,BOL);x.restore();
  const w=[(o[0]+b[0])/2-d[0],(o[1]+b[1])/2-d[1]],n=Math.hypot(...w),c=[w[0]/n,w[1]/n],q=[d[0]+c[0]*46,d[1]+c[1]*46];
  for(const[z,l]of[[.35,30]]){const g=dn(c,z);cizgi(4,J1,()=>{x.moveTo(...q);x.quadraticCurveTo(q[0]-g[0]*l*.5+4,q[1]-g[1]*l*.5-4,q[0]-g[0]*l,q[1]-g[1]*l)})}
  grup(b[0],b[1],u,1,()=>{for(const i of[0,1])da(-23-i*15,16,3.8,J3);cizgi(3,J3,()=>{x.moveTo(-9,-31);x.lineTo(-9,31)})});cizgi(5,J1,()=>evi(yon,o))}});if(onde){EL();parca(()=>grup(uc[0],uc[1],elr-Math.PI/2,1,()=>{rr(-34,-27,28,54,[4,8,8,4],G0);rr(-34,8,28,19,[0,0,8,4],G1)}),{...YUMUSAK,golge:5})}}
// ---- gövde: N boyun kökü, ome omuz çizgisi açısı, omuzlar oL oR
function govde2(N,eg,oL,oR){
 const p=(a,b)=>{const[q,r]=dn([a,b],eg);return[N[0]+q,N[1]+r]},M=(a,b)=>x.moveTo(...p(a,b)),L=(a,b)=>x.lineTo(...p(a,b)),B=(...k)=>x.bezierCurveTo(...p(k[0],k[1]),...p(k[2],k[3]),...p(k[4],k[5])),Q=(...k)=>x.quadraticCurveTo(...p(k[0],k[1]),...p(k[2],k[3]));
 parca(()=>{yol(T0,()=>{M(-55,-90);L(55,-90);Q(54,-20,74,14);L(0,120);L(-74,14);Q(-54,-20,-55,-90)});
  yol(T1,()=>{M(-55,-60);L(55,-60);L(56,-14);B(38,24,-24,34,-56,-26)});cizgi(3,T1,()=>{M(-14,62);Q(-4,70,-1,84);M(16,60);Q(8,70,5,84)})},{...YUMUSAK,golge:0});
 parca(()=>{yol(J0,()=>{M(-62,2);x.bezierCurveTo(...p(-96,16),oL[0]+44,oL[1]-70,oL[0]+10,oL[1]-54);x.bezierCurveTo(oL[0]-28,oL[1]-42,oL[0]-50,oL[1]-16,oL[0]-48,oL[1]+36);B(-196,220,-168,300,-172,420);L(172,420);x.bezierCurveTo(...p(168,300),...p(192,220),oR[0]+48,oR[1]+36);x.bezierCurveTo(oR[0]+50,oR[1]-16,oR[0]+28,oR[1]-42,oR[0]-10,oR[1]-54);x.bezierCurveTo(oR[0]-44,oR[1]-70,...p(96,16),...p(62,2));L(0,190)})},{...YUMUSAK,golge:0});
 // gömlek
 parca(()=>{yol(G0,()=>{M(-66,-2);L(0,112);L(66,-2);L(92,60);L(40,420);L(-40,420);L(-92,60)});yol(T0,()=>{M(-50,-6);L(50,-6);L(1,106)});yol(T1,()=>{M(-52,-20);L(54,-20);L(48,4);B(24,30,-20,32,-44,4)});cizgi(3,G1,()=>{M(4,112);L(7,420)});for(const b of[158,226])da(...p(-3,b),4.6,'#C2B08F')},{...YUMUSAK,golge:0});
 // yaka kanatları
 parca(()=>{for(const s of[-1,1])yol('#FFFDF5',()=>{M(s*52,-30);Q(s*72,-14,s*80,10);L(s*50,94);L(s*2,108);Q(s*40,46,s*52,-30)});},{...YUMUSAK,golge:7});
 // ceketin ön parçaları ve devrik yaka: tek düğme, V açıklık
 parca(()=>{for(const s of[-1,1]){yol(J0,()=>{M(s*76,0);L(s*150,40);L(s*170,420);L(-s*8,420);L(-s*6,296);Q(s*48,190,s*76,0)})}},{...YUMUSAK,golge:6,son:()=>yol(J1,()=>{M(24,300);Q(74,250,132,60);L(176,60);L(176,420);L(-6,420)})});
 parca(()=>{for(const s of[-1,1]){yol(J2,()=>{M(s*66,-12);B(s*94,2,s*112,26,s*126,54);L(s*96,88);L(s*122,110);Q(s*92,214,s*4,298);Q(s*60,150,s*66,-12)});cizgi(3.4,J1,()=>{M(s*96,88);L(s*66,74)})}},{...YUMUSAK,golge:9});
 parca(()=>{yol(VUR,()=>{M(100,176);L(108,150);L(121,164);L(134,142);L(147,170);L(146,180)});yol(VUR2,()=>{M(100,176);L(108,150);L(121,164);L(117,178)});x.save();x.translate(...p(123,180));x.rotate(eg-.06);rr(-30,-3,60,9,3,J3);x.restore()},{...YUMUSAK,golge:0})}
// ---- baş: origin çene altı; yüz öğeleri yaw/pit ile kayar, saç perçemi geriden gelir
function bas2(q,m){const{yaw=0,pit=0,kas=0,gul=0,kirp=0,bak=[0,0],cat=0,sac=0}=q,[ac,gen,dis,dil]=m,fx=yaw*38,fy=-pit*22,cn=ac*12;
 for(const s of[-1,1]){const e=s*112-yaw*16;yol(s*yaw>.2||s>0?T1:T0,()=>x.ellipse(e,-152-fy*.3,20,31,s*.18,0,7));yol(s>0?T2:T1,()=>x.ellipse(e+s*3,-152-fy*.3,9,17,s*.18,0,7))}
 // ense ve yan saç
 yol(S0,()=>{x.moveTo(-108,-165);x.bezierCurveTo(-116,-240,-120,-330,0,-335);x.bezierCurveTo(124+fx*.3,-330,124+fx*.3,-240,109+fx*.1,-165);x.lineTo(90,-150);x.lineTo(-90,-150)});
 const yuz=()=>{x.beginPath();x.moveTo(-106,-214);x.bezierCurveTo(-110,-150,-106,-96,-90+fx*.2,-52+cn*.6);x.bezierCurveTo(-76+fx*.35,-22+cn,-44+fx*.5,-1+cn,fx*.5,0+cn);x.bezierCurveTo(44+fx*.5,-1+cn,76+fx*.35,-22+cn,90+fx*.2,-52+cn*.6);x.bezierCurveTo(106,-96,110,-150,106,-214);x.bezierCurveTo(104,-318,-104,-318,-106,-214);x.closePath()};
 yuz();x.fillStyle=T0;x.fill();x.save();yuz();x.clip();
 // sağ yüz yarısında tek gölge planı
 x.globalAlpha=.55;yol(T1,()=>{x.moveTo(130,-320);x.lineTo(84+fx*.6,-262);x.bezierCurveTo(70+fx*.8,-210,92+fx*.7,-176,84+fx*.7,-140);x.bezierCurveTo(80+fx,-110,58+fx,-96,52+fx,-60);x.lineTo(140,0)});x.globalAlpha=1;
 // sakal: favori, yanak kıvrımı, bıyık
 const mx=fx*1.05,my=-60+fy+ac*2;
 yol(S0,()=>{x.moveTo(-126,-270);x.lineTo(-92+fx*.12,-262);x.bezierCurveTo(-94+fx*.15,-176,-98+fx*.25,-138,-82+fx*.5,-112+fy*.5);x.bezierCurveTo(-70+fx*.8,-94+fy,-50+mx,-86+fy,-36+mx,-88+fy);x.quadraticCurveTo(-14+mx,-97+fy,mx,-88+fy);x.quadraticCurveTo(14+mx,-97+fy,36+mx,-88+fy);x.bezierCurveTo(50+mx,-86+fy,70+fx*.8,-94+fy,82+fx*.5,-112+fy*.5);x.bezierCurveTo(98+fx*.25,-138,94+fx*.15,-176,92+fx*.12,-262);x.lineTo(126,-270);x.lineTo(126,50);x.lineTo(-126,50)});
 yol(S1,()=>{x.moveTo(-126,-190);x.lineTo(-108+fx*.12,-190);x.bezierCurveTo(-106,-140,-104,-100,-76+fx*.4,-40+cn*.7);x.bezierCurveTo(-60+fx*.4,-22+cn,-40+fx*.5,-2+cn,-20+fx*.5,2+cn);x.lineTo(-40,40);x.lineTo(-130,20)});
 x.globalAlpha=.30;yol(S0,()=>x.ellipse(fx*.4,-296,130,40,0,0,7));x.globalAlpha=1;x.restore();
 for(const s of[-1,1])cizgi(3,S0,()=>{x.moveTo(s*106,-214);x.bezierCurveTo(s*110,-150,s*106,-96,s*90+fx*.2,-52+cn*.6);x.bezierCurveTo(s*76+fx*.35,-22+cn,s*44+fx*.5,-1+cn,fx*.5,0+cn)});
 // gözler
 for(const s of[-1,1]){const k=1-.14*yaw*s,h=(21+4*cl(kas,-1,1.3))*(1-kirp)-gul*2,al=12-gul*5;x.save();x.translate(s*46+fx,-158+fy);x.scale(k*s,1);
  const goz=()=>{x.beginPath();x.moveTo(-25,3);x.bezierCurveTo(-20,-h*1.12,14,-h*1.2,27,-2);x.bezierCurveTo(18,al+2,-14,al+3,-25,3);x.closePath()};
  if(h>5){goz();x.fillStyle='#FFFDF7';x.fill();x.save();goz();x.clip();const ix=(bak[0]*10+yaw*4)*s,iy=-3+bak[1]*7;da(ix,iy,14,'#5B3623');da(ix,iy+3,9.5,'#7E5033');da(ix,iy,7.6,'#1B1014');da(ix-5*s,iy-5.5,4.2,'#fff');x.globalAlpha=.2;yol('#3A1C2A',()=>{x.moveTo(-32,-34);x.lineTo(32,-34);x.lineTo(32,-h*.5);x.lineTo(-32,-h*.36)});x.globalAlpha=1;x.restore();
   yol(S0,()=>{x.moveTo(-28,5);x.bezierCurveTo(-21,-h*1.2-3,14,-h*1.3-4,33,-7);x.bezierCurveTo(16,-h*1.1+3,-16,-h*1.02+3,-28,5)});}
  else cizgi(6,S0,()=>{x.moveTo(-25,1);x.quadraticCurveTo(0,11,27,0)});x.restore();
  // kaş: köşeli kemer
  x.save();x.translate(s*46+fx*1.05,-199+fy-kas*11-(s>0?cl(kas)*3:0));x.scale(k*s,1);const c1=cat*11;yol(S0,()=>{x.moveTo(-30,-6+c1);x.bezierCurveTo(-14,-13+c1*.3,6,-16,20,-12);x.quadraticCurveTo(32,-7,37,4);x.quadraticCurveTo(22,-3,8,-3);x.quadraticCurveTo(-12,-2+c1*.4,-28,5+c1);x.quadraticCurveTo(-33,0+c1,-30,-6+c1)});x.restore()}
 // burun
 {const nx=fx*1.4,ny=-112+fy;yol(T1,()=>{x.moveTo(fx*1.1+7,-160+fy);x.quadraticCurveTo(nx+14,ny-14,nx+19,ny+1);x.quadraticCurveTo(nx+21,ny+13,nx+8,ny+13);x.lineTo(nx-12,ny+11);x.quadraticCurveTo(nx+2,ny+7,nx+4,ny-6)});}
 // ağız: alt dudak altında küçük ten boşluğu yok, sakal temiz
 {const w=mix(30,39,cl(gen))+gul*7,h=ac*40,g=gul*8;
  if(h<5)cizgi(6.5,'#C8705F',()=>{x.moveTo(mx-w,my-g);x.quadraticCurveTo(mx,my+g+3,mx+w,my-g)});
  else{const a=()=>{x.beginPath();x.moveTo(mx-w,my-g);x.bezierCurveTo(mx-w*.5,my-h*.18-4,mx+w*.5,my-h*.18-4,mx+w,my-g);x.bezierCurveTo(mx+w*.92,my+h*1.08+4,mx-w*.92,my+h*1.08+4,mx-w,my-g);x.closePath()};
   a();x.lineWidth=8;x.lineJoin='round';x.strokeStyle='#C8705F';x.stroke();x.fillStyle='#561420';x.fill();x.save();a();x.clip();yol('#E0675F',()=>x.ellipse(mx,my+h*.9,w*.62,h*.34+3,0,0,7));x.fillStyle='#FFFDF5';x.fillRect(mx-w,my-h*.3-16,2*w,16+Math.max(6,h*.42)+dis*3);x.restore()}}
 // saç: arkaya taranmış hacim + geriden gelen perçem (sac)
 x.save();x.translate(fx*.25,-fy*.2);const z=sac*26;
 yol(S0,()=>{x.moveTo(-110,-206);x.bezierCurveTo(-124,-262,-116,-306,-86,-326);x.bezierCurveTo(-62+z*.5,-366,18+z,-380,72+z,-354);x.bezierCurveTo(104+z,-352,124+z*.6,-322,121,-288);x.bezierCurveTo(122,-256,116,-230,109,-206);x.bezierCurveTo(104,-236,100,-250,88,-264);x.bezierCurveTo(40,-248,-24,-254,-66,-280);x.bezierCurveTo(-84,-262,-102,-244,-110,-206)});
 yol(S1,()=>{x.moveTo(-70,-292);x.bezierCurveTo(-54+z*.5,-346,20+z,-362,66+z,-338);x.bezierCurveTo(24+z*.8,-338,-24+z*.4,-326,-42,-280);x.quadraticCurveTo(-56,-284,-70,-292)});
 yol(S1,()=>{x.moveTo(-8,-270);x.bezierCurveTo(0+z*.4,-306,48+z*.8,-324,96+z*.7,-316);x.bezierCurveTo(66+z*.5,-302,40,-288,30,-264)});
 yol(S2,()=>{x.moveTo(-60,-304);x.bezierCurveTo(-40+z*.5,-342,12+z,-352,44+z,-342);x.bezierCurveTo(4+z*.8,-338,-34+z*.4,-326,-52,-298)});
 x.restore()}
// ---- hareket
const gec=(u,d,on,yay)=>{const a=.12;if(u<=0)return 0;if(u<a)return-on*eio(u/a);const v=u-a;if(v<d)return mix(-on,1,eio(v/d));const s=v-d;return 1+yay*(1-Math.exp(-s*14))*Math.exp(-s*4.6)*Math.sin(s*12)};
const kanal=(K,t,d,on,yay)=>{let v=K[0][1].slice();for(const[a,h]of K.slice(1)){if(t<=a)break;const k=gec(t-a,d,on,yay);v=v.map((q,i)=>q+(h[i]-q)*k)}return v};
// sağ kol duruşları (sol kol aynalanır): dirsek x,y | bilek x,y | el açısı | gövdeye katkı: N, eğim, omuz (aynı yan), omuz (öbür yan)
const uc_=(d,a,l)=>[d[0]+Math.cos(a)*l,d[1]+Math.sin(a)*l],P_=(dx,dy,a,l,el,tip,...g)=>({d:[dx,dy],b:uc_([dx,dy],a,l),el,tip,g});
const KOL={masa:P_(776,1722,2.74,150,-1.46,'masa',0,0,0,0),anlat:P_(794,1738,5.08,198,.44,'acik',-4,-.018,-8,4),ikiEl:P_(790,1740,5.14,196,.42,'acik',0,0,-12,0),yukari:P_(806,1730,4.99,206,.12,'isaret',16,.055,-15,8),
 bir:P_(802,1734,5.02,200,.10,'isaret',0,.01,-9,3),iki:P_(802,1734,5.02,200,.10,'iki',0,.01,-9,3),uc:P_(802,1734,5.02,200,.10,'uc',0,.01,-9,3),onay:P_(800,1738,4.98,170,.04,'onay',-4,-.02,-7,3),gogus:P_(792,1716,3.62,158,-1.0,'masa',0,-.01,-5,0)};
// avatar.js'in [x,y,açı,5 parmak] değerinden duruşu bulur; tanımadığı koordinatta bilek oraya gider
function durusBul(h,s,iki){const X_=s<0?1080-h[0]:h[0],Y=h[1],a=h[2]*s,p=h.slice(3).map(v=>v>.45?1:0),n=p[0]+p[1]+p[2]+p[3];if(Y>1660)return'masa';
 if(n==0&&p[4])return'onay';if(X_<720&&Y>1540)return'gogus';if(n==1)return Y<1405?'yukari':'bir';if(n==2)return'iki';if(n==3)return'uc';return iki?'ikiEl':'anlat'}
let OLAY=null;
function hazirla(){const S=SAHNE.sunucu,hav=(k,s,a)=>{let v=S[k][0];for(const q of S[k])if(q[0]<=a+.01)v=q;return v[1][1]<1660};const o={};
 for(const[k,s,d]of[['sol',-1,'sag'],['sag',1,'sol']]){const L=S[k].map(([a,h])=>[a,durusBul(h,s,hav(d,-s,a)&&h[1]<1660),h]);L[0][0]=-9;o[s]=L.filter((q,i)=>!i||q[1]!=L[i-1][1])}
 // hep aynı duruşta kalan baş arada yer değiştirir: iki el masadayken uzun duran gövde canlı kalsın
 o.bas=S.bas.map(([a,h],i)=>[i?a:-9,h]);return o}
const ORTA=[950,1790];
function kolDur(s,t,sal,el_=0){const L=OLAY[s],T=SAHNE.telefon;let v=null,on=null,bm=0;
 for(const[a,ad,h]of L){if(v&&t<=a)break;const q=KOL[ad];let hb=q.b,hel=q.el,hd=q.d;if(ad!='masa'){hb=[q.b[0]+sal*1.5,q.b[1]-Math.abs(sal)];}
  if(T&&s<0&&ad!='masa'&&t>=T.al&&t<T.birak){hb=[1080-h[0],h[1]+34];hel=-h[2];hd=[790,1734]}
  if(!v){v={d:hd.slice(),b:hb.slice(),el:hel,r:ad=='masa'?0:1,tip:q.tip,g:q.g.slice()};on=ad;continue}
  const k=gec(t-a-.04,.42,.07,.05),e=gec(t-a-.11,.44,.05,.11),c=k<0?0:k,b0=v.b,disa=(on=='masa')!=(ad=='masa')&&on!='gogus'&&ad!='gogus';let b;
  if(k<0){const y=disa?ORTA:hb;b=[0,1].map(i=>b0[i]+(b0[i]-y[i])*-k*.4)}else if(disa)b=[0,1].map(i=>(1-c)**2*b0[i]+2*c*(1-c)*ORTA[i]+c*c*hb[i]);else b=[0,1].map(i=>mix(b0[i],hb[i],k));
  const m=Math.exp(-(((e-.5)/.27)**2))*(on=='gogus'||ad=='gogus'?.35:1)*(e>0&&e<1.2?1:0);bm=Math.max(m,t-a>.62?0:bm*(1-c));
  v={d:[0,1].map(i=>mix(v.d[i],hd[i],k)),b,el:mix(v.el,hel,e),r:mix(v.r,ad=='masa'?0:1,k),tip:e>.5?q.tip:v.tip,g:v.g.map((z,i)=>mix(z,q.g[i],k))};on=ad}
 // selam: SAHNE.salla=[[baş,son,1|-1]] açık eli iki yana sallar
 let wl=0;for(const[a,z,y]of SAHNE.salla||[])if(y==s&&t>a&&t<z){const z1=Math.min(eio((t-a)/.25),eio((z-t)/.3)),w=.15*z1*Math.sin((t-a)*9.5),[p,q]=dn([v.b[0]-v.d[0],v.b[1]-v.d[1]],w);v.b=[v.d[0]+p,v.d[1]+q];wl=.24*z1*Math.sin((t-a)*9.5-.9)}
 v.el+=wl;v.bm=bm;return v}
let ISO=null;
sunucu=function(t){if(!OLAY||ISO!==SAHNE.sunucu){OLAY=hazirla();ISO=SAHNE.sunucu}[J0,J1,J2,J3,VUR,VUR2]=RENK[SAHNE.kiyafet||'lacivert'];
 const m=agizAl(t),e6=agizAl(t-.06)[4],eg=(agizAl(t-.12)[4]+agizAl(t)[4]+agizAl(t+.1)[4])/3,nef=Math.sin(t*1.9)*2.2,sal=Math.sin(t*.9)*.6+Math.sin(t*1.7+1)*.4;
 const b=kanal(OLAY.bas,t,.34,.06,.06),bo=kanal(OLAY.bas,t-.13,.34,.06,.06),bg=kanal(OLAY.bas,t-.10,.44,.09,.07);
 const K={},cz={};for(const s of[-1,1]){const v=kolDur(s,t,sal),o=kolDur(s,t-.05,sal);DRG[s]=cl(-(v.b[0]-o.b[0])/.05*.0006,-.35,.35)*s;K[s]=v;const X_=a=>s<0?1080-a:a;const f=v.bm;cz[s]=[[X_(v.d[0]),v.d[1]],[X_(v.b[0]),v.b[1]],v.el*s,v.tip,1.25,1-.12*f,1-.74*f]}
 // gövde: başın döndüğü yana hafif yaslanır, kalkan kolun omzu yükselir
 const sg=K[1].g,sl=K[-1].g,yw=b[0]*1.35,yg=cl(bg[0],-.3,.3),N=[540-yg*62+sg[0]-sl[0]+sal*2.5,1452+nef-eg*4],E=-yg*.18+sg[1]-sl[1]+sal*.003,oR_=sg[2]+sl[3]-nef*.5,oL_=sl[2]+sg[3]-nef*.5;
 const O=s=>{const[p,q]=dn([s*170,100+(s<0?oL_:oR_)],E);return[N[0]+p,N[1]+q]},oL=O(-1),oR=O(1);
 let ki=0;for(const k of KIRP){const l=t-k;if(l>0&&l<.22)ki=l<.08?eo(l/.08):1-eio((l-.08)/.14)}
 x.drawImage(S3G()?S3.im.gece:S3.im.aksam,0,BOL,W,S3.h);x.save();x.globalCompositeOperation='lighter';x.fillStyle=lg(236,0,760,0,[0,'rgba(255,160,80,.20)'],[1,'rgba(255,150,90,0)']);x.fillRect(236,BOL,560,S3.arka-BOL);x.restore();toz(t,0);
 katman(KA,()=>{});govde2(N,E,oL,oR);
 parca(()=>{x.translate(N[0]-2+E*40,N[1]+eg*3);x.rotate(b[2]*1.3+E*.55+b[0]*.04+sal*.008);x.scale(.98,.98);bas2({yaw:yw+sal*.03,pit:b[1]*1.3-(e6-.5)*.16,kas:b[3]+cl(eg-.6)*.5,gul:b[4],bak:[b[5],b[6]],cat:b[7],kirp:ki,sac:cl((bo[0]-b[0])*2.2+(bo[1]-b[1])*1.4+sal*.05,-1,1)},m)},{...YUMUSAK,golge:15});
 katman(KA,()=>x.clearRect(0,S3.arka+3-BOL,W,300),0);   // gövde masanın arkasında kalır
 const T=SAHNE.telefon;if(T){if(t>=T.al&&t<T.birak){TEL=[eio((1740-K[-1].b[1])/70),t];cz[-1][3]='telefon';cz[-1][5]=cz[-1][6]=1}else katman(KA,()=>{x.translate(0,S3.kay-BOL);rr(T.x-74,1702,148,20,8,'#0D1828');rr(T.x-66,1702,132,4,3,'#6D7F95')},0)}
 for(const s of[-1,1])kolCiz(s,s<0?oL:oR,...cz[s]);
 katman(KY,()=>{x.drawImage(KA,0,0);x.globalCompositeOperation='source-in';x.fillStyle=lg(290,0,850,0,[0,'rgba(255,206,130,.95)'],[.42,'rgba(255,206,130,.25)'],[.55,S3G()?'rgba(150,180,255,.22)':'rgba(255,140,170,.25)'],[1,S3G()?'rgba(150,185,255,.55)':'rgba(255,150,180,.6)']);x.fillRect(0,0,W,S3.h);x.globalCompositeOperation='destination-out';x.filter='blur(3px)';x.drawImage(KA,4,5);x.drawImage(KA,-4,5);x.filter='none'});
 x.save();x.beginPath();x.rect(0,S3.arka,W,S3.on-S3.arka);x.clip();x.save();x.globalAlpha=.24;x.filter='blur(5px)';x.translate(0,2*(S3.arka+16)-BOL);x.scale(1,-1);x.drawImage(KA,0,0);x.restore();
 x.filter='blur(13px)';x.fillStyle='rgba(12,4,4,.62)';x.beginPath();x.ellipse(N[0],S3.arka+22,268,20,0,0,7);x.fill();x.filter='none';x.restore();
 x.drawImage(KA,0,BOL);x.drawImage(KY,0,BOL);
 x.drawImage(S3G()?S3.im.on_gece:S3.im.on_aksam,0,BOL,W,S3.h);   // bardak ve isimlik spikerin önünde
 yumusak(4,()=>{x.lineCap='round';for(let i=0;i<2;i++){x.beginPath();x.strokeStyle=`rgba(255,255,255,${.16+.08*Math.sin(t*2+i*2)})`;x.lineWidth=8;const a=90+i*28;x.moveTo(a,1642);x.bezierCurveTo(a-16+6*Math.sin(t*2+i),1614,a+16,1598,a+6*Math.sin(t*1.7+i),1566);x.stroke()}x.lineCap='butt'});toz(t,1)};
})();
