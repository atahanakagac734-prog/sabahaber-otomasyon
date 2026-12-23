// avatar.js - bölünmüş ekran: üstte SAHNE.ciz(t), altta konuşan sunucu. ortak.js'ten sonra, haberin sahne.js'inden önce yüklenir.
// KON: {cumle:[{ad,b,s,k:[{m,b,s,p}]}], agiz:[[açıklık,genişlik,diş,dil,enerji]...], sure}. Kullanım: BENIOKU.md
const BOL=985;                                             // iki yarının sınırı
const cum=a=>KON.cumle.find(q=>q.ad==a),kb=(a,i)=>cum(a).k[i].b,ks=(a,i)=>cum(a).k[i].s;   // kelimenin başı ve sonu (sn)
const rr=(a,b,w,h,r,f,s,lw)=>{x.beginPath();x.roundRect(a,b,w,h,r);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw;x.stroke()}};
const met=(m,a,b,p,f,w=900,h='center')=>{x.font=F(w,p);x.fillStyle=f;x.textAlign=h;x.textBaseline='middle';x.fillText(m,a,b);x.textAlign='left';x.textBaseline='alphabetic'};
const grup=(a,b,r,s,f)=>{x.save();x.translate(a,b);x.rotate(r);x.scale(s,s);f();x.restore()};
const son_=(l,h,s)=>l>0?Math.exp(-l*s)*Math.sin(l*h):0;     // sönen salınım
const isik=(a,b,r,k='255,247,215',o=.75)=>{const g=x.createRadialGradient(a,b,10,a,b,r);g.addColorStop(0,`rgba(${k},${o})`);g.addColorStop(1,`rgba(${k},0)`);x.fillStyle=g;x.fillRect(a-r,b-r,2*r,2*r)};
const agizAl=t=>{const A=KON.agiz,f=cl(t*30,0,A.length-1),i=Math.floor(f),j=Math.min(A.length-1,i+1);return A[i].map((v,k)=>mix(v,A[j][k],f-i))};
// tutulan duruşlar arası geçiş: K=[[an, değer(ler), geçiş süresi]]
const durus=(K,t)=>{let v=K[0][1];for(const[a,h,d=.38]of K.slice(1)){const k=eio((t-a)/d);if(k<=0)break;const u=(t-a)/d,g=u<1?0:son_(t-a-d,11,6)*.05;v=v.map((q,i)=>q+(h[i]-q)*(k+g))}return v};
const TEN='#E8AE85',TKO='#CC875F',SAC='#33202A',SAI='#513442';
let CEK='#F0522B',CEG='#C43C1B',DUV='#1C4A5E',DU2='#235A70',MASA='#7A4632';
// ---------- el: bilek (0,0), parmaklar yukarı. ac: [işaret, orta, yüzük, serçe, başparmak] 0 kapalı..1 açık
function el(px,py,r,ac,yon,s=1){x.save();x.translate(px,py);x.rotate(r);x.scale(s*yon,s);x.lineCap='round';x.lineJoin='round';
 const B=[-27,-9,9,26],U=[58,66,60,46],A=[-.15,-.04,.07,.2];
 const par=(a,b,e,f,w,k)=>{ciz(a,b,e,f,w+5,TKO);ciz(a,b,e,f,w,k)};
 rr(-24,-22,48,40,16,TKO);
 for(let i=3;i>=0;i--){const o=ac[i];if(o>.45){const g=A[i]*o,l=U[i]*o;par(B[i],-70,B[i]+Math.sin(g)*l,-70-Math.cos(g)*l,18,TEN)}}
 {const o=ac[4],g=mix(.35,-1.0,o),l=mix(30,48,o);par(-26,-34,-26+Math.sin(g)*l,-34-Math.cos(g)*l,20,TEN)}
 rr(-38,-84,76,84,28,TEN);x.save();x.beginPath();x.roundRect(-38,-84,76,84,28);x.clip();x.globalAlpha=.35;x.beginPath();x.ellipse(40,-20,30,60,.2,0,7);x.fillStyle=TKO;x.fill();x.restore();
 for(let i=0;i<4;i++)if(ac[i]<=.45){rr(B[i]-10,-90,20,42,10,TEN,TKO,3)}
 {const o=ac[4];if(o<.5){ciz(-28,-36,6,-46,23,TKO);ciz(-28,-36,6,-46,18,TEN)}else ciz(-26,-32,-26+Math.sin(mix(.35,-1.0,o))*22,-32-Math.cos(mix(.35,-1.0,o))*22,20,TEN)}
 x.lineCap='butt';x.restore()}
// telefon tutan el: q 0 masada yatık .. 1 dik. Ekranı haberin SAHNE.telefon.ekran(t) işlevi çizer (merkez 0,0; 128 x 232)
function telefonlu(px,py,r,q,t){x.save();x.translate(px,py);x.rotate(r*q);rr(-24,-22,48,40,16,TKO);rr(-40,-78,80,82,28,TEN);
 x.save();x.translate(0,mix(-14,-118,q));x.scale(1,mix(.07,1,q));rr(-72,-132,144,264,24,'#0D2234');rr(-64,-116,128,232,14,'#EAF3EE');x.beginPath();x.roundRect(-64,-116,128,232,14);x.clip();SAHNE.telefon.ekran(t);x.restore();
 x.lineCap='round';for(let i=0;i<4;i++){const y=mix(-22,-46-i*25,q);ciz(-84,y,-62,y-3,24,TKO);ciz(-84,y,-62,y-3,19,TEN)}const u=mix(-26,-60,q);ciz(46,-14,72,u,27,TKO);ciz(46,-14,72,u,22,TEN);x.lineCap='butt';x.restore()}
function kol(yon,cx,cy,H,tel){const sx=cx+yon*188,sy=cy+92,[hx,hy,r,...ac]=H,L1=185,L2=170,dx=hx-sx,dy=hy-sy,d=Math.min(L1+L2-2,Math.hypot(dx,dy)),a=Math.atan2(dy,dx),b=Math.acos(cl((L1*L1+d*d-L2*L2)/(2*L1*d),-1,1));
 const e=[sx+Math.cos(a+yon*-b)*L1,sy+Math.sin(a+yon*-b)*L1],e2=[sx+Math.cos(a+yon*b)*L1,sy+Math.sin(a+yon*b)*L1],E=e[1]>e2[1]?e:e2;
 const w=[E[0]+(hx-E[0])*.86,E[1]+(hy-E[1])*.86];x.lineCap=x.lineJoin='round';
 for(const[o,k,g]of[[7,CEG,88],[0,CEK,82]]){x.beginPath();x.moveTo(o?mix(sx,E[0],.55):sx-yon*6,o?mix(sy,E[1],.55)+o:sy);x.lineTo(E[0],E[1]+o);x.lineTo(w[0],w[1]+o);x.lineWidth=g;x.strokeStyle=k;x.stroke()}
 ciz(E[0]-yon*10,E[1]-26,E[0]-yon*26,E[1]+14,5,CEG);
 const u=Math.atan2(hy-E[1],hx-E[0]);x.lineCap='butt';ciz(w[0]-Math.cos(u)*4,w[1]-Math.sin(u)*4,w[0]+Math.cos(u)*22,w[1]+Math.sin(u)*22,64,KREM);
 if(tel)tel(hx,hy,r);else el(hx,hy,r,ac,yon<0?-1:1,1.06)}
// ---------- baş: boyun kökü (0,0). q: {yaw,pit,kas,gul,bak:[x,y],kirp,sac,cat}. Köşeli çene, kısa sakal, yana taranmış hacimli saç
const SKL='#49303A';
function bas(q,m){const{yaw=0,pit=0,kas=0,gul=0,kirp=0,sac=0,bak=[0,0],cat=0}=q,[ac,gen,dis,dil]=m,fx=yaw*34,fy=-pit*18,cn=ac*13,hx=yaw*15;
 // kulaklar ve yan saç
 for(const s of[-1,1]){const ex=s*117-yaw*19;x.fillStyle=s*yaw>.35?TKO:TEN;x.beginPath();x.ellipse(ex,-158+fy*.3,19,33,s*.14,0,7);x.fill();x.beginPath();x.ellipse(ex+s*2,-158+fy*.3,9,19,s*.14,0,7);x.fillStyle=TKO;x.fill()}
 x.fillStyle=SKL;x.beginPath();x.ellipse(-yaw*10,-238,120,96,0,0,7);x.fill();
 const yuzY=()=>{x.beginPath();x.moveTo(-113,-215);x.bezierCurveTo(-117,-150,-110,-100,-95+hx*.6,-50+cn*.7);x.bezierCurveTo(-86+hx*.8,-20+cn,-58+hx,12+cn,-30+hx,15+cn);x.lineTo(30+hx,15+cn);x.bezierCurveTo(58+hx,12+cn,86+hx*.8,-20+cn,95+hx*.6,-50+cn*.7);x.bezierCurveTo(110,-100,117,-150,113,-215);x.bezierCurveTo(108,-335,-108,-335,-113,-215)};
 yuzY();x.fillStyle=TEN;x.fill();x.save();yuzY();x.clip();
 // tek yönlü ışık, elmacık kemiği gölgesi
 x.fillStyle=TKO;x.globalAlpha=.5;x.beginPath();x.moveTo(130,-330);x.lineTo(88+fx*.7,-250);x.bezierCurveTo(74+fx,-160,96+fx,-120,56+hx,20);x.lineTo(150,30);x.fill();
 x.globalAlpha=.22;x.beginPath();x.moveTo(-118,-128+fy);x.quadraticCurveTo(-84+fx,-112+fy,-62+fx,-72+fy);x.lineTo(-118,-60);x.fill();
 // sakal: favoriden çeneye, üst kenarı temiz; bıyıkla birleşir
 const my=-56+fy+ac*4,mx=fx*1.1+hx*.1;x.globalAlpha=1;x.fillStyle=SKL;x.beginPath();x.moveTo(-124,-290);x.lineTo(-96+fx*.1,-272);x.quadraticCurveTo(-92+fx*.12,-226,-102+fx*.15,-190);x.bezierCurveTo(-101+fx*.2,-128,-92+fx*.4,-92+fy*.5,-66+fx*.8,-74+fy);x.bezierCurveTo(-54+mx,-88+fy,-30+mx,-90+fy,mx,-83+fy);x.bezierCurveTo(30+mx,-90+fy,54+mx,-88+fy,66+fx*.8,-74+fy);x.bezierCurveTo(92+fx*.4,-92+fy*.5,101+fx*.2,-128,102+fx*.15,-190);x.quadraticCurveTo(96+fx*.12,-226,98+fx*.1,-272);x.lineTo(124,-290);x.lineTo(124,60);x.lineTo(-124,60);x.fill();
 x.globalAlpha=.3;x.fillStyle=SAC;x.beginPath();x.moveTo(130,-200);x.lineTo(98,-190);x.bezierCurveTo(92+fx*.4,-90,74+hx,-40,48+hx,30);x.lineTo(130,40);x.fill();
 // ağız çevresindeki açıklık
 x.globalAlpha=1;x.fillStyle=TEN;x.beginPath();x.ellipse(mx,my+4+ac*13,mix(43,48,cl(gen)),19+ac*20,0,0,7);x.fill();x.fillStyle=SKL;x.beginPath();x.ellipse(mx,my+27+ac*37,12,10,0,0,7);x.fill();
 x.globalAlpha=.32;x.fillStyle=SAC;x.beginPath();x.ellipse(fx*.4,-300,140,48,0,0,7);x.fill();x.globalAlpha=1;x.restore();
 // gözler: badem biçimli, belirgin üst kapak
 for(const s of[-1,1]){const k=1-.17*yaw*s,ex=s*49+fx,ey=-166+fy;x.save();x.translate(ex,ey);x.scale(k*s,1);const h=(17+3*cl(kas))*(1-kirp)-gul*1.6,al=8.5+gul*1.2;
  const goz=()=>{x.beginPath();x.moveTo(-25,3);x.bezierCurveTo(-15,-h*1.15,10,-h*1.25,27,-3);x.bezierCurveTo(16,al,-10,al+2,-25,3);x.closePath()};
  if(h>4){goz();x.fillStyle='#FFFDF6';x.fill();x.save();goz();x.clip();const ix=(bak[0]*10+yaw*3)*s,iy=-3+bak[1]*7;da(ix,iy,12.5,'#6A4128');da(ix,iy,6.6,'#170E12');da(ix-4*s,iy-5,3.6,'#fff');x.fillStyle='rgba(50,25,35,.28)';x.beginPath();x.moveTo(-30,-30);x.lineTo(30,-30);x.lineTo(30,-h*.62);x.lineTo(-30,-h*.42);x.fill();x.restore();
   x.beginPath();x.moveTo(-25,3);x.bezierCurveTo(-15,-h*1.15,10,-h*1.25,29,-4);x.lineWidth=5.5;x.lineCap='round';x.strokeStyle=SAC;x.stroke();x.beginPath();x.moveTo(-17,-h-5);x.quadraticCurveTo(4,-h*1.3-7,24,-h*.7-6);x.lineWidth=3;x.strokeStyle=TKO;x.stroke()}
  else{x.beginPath();x.moveTo(-24,2);x.quadraticCurveTo(2,10,26,0);x.lineWidth=5.5;x.lineCap='round';x.strokeStyle=SAC;x.stroke()}
  x.restore();
  // kaş: içte kalın, dışta incelen, hafif kemerli
  x.save();x.translate(ex,-205+fy-kas*11);x.scale(k*s,1);const c1=cat*10;x.beginPath();x.moveTo(-31,-2+c1-kas*2);x.bezierCurveTo(-12,-8+c1*.4,10,-12-kas*2,38,5);x.bezierCurveTo(14,0,-8,3+c1*.4,-30,9+c1-kas*2);x.closePath();x.fillStyle=SAC;x.fill();x.lineJoin='round';x.lineWidth=2.5;x.strokeStyle=SAC;x.stroke();x.restore()}
 // burun: düz sırt
 {const nx=fx*1.35,ny=-110+fy;x.beginPath();x.moveTo(fx*1.05+8,-172+fy);x.lineTo(nx+18,ny+1);x.quadraticCurveTo(nx+19,ny+11,nx+8,ny+11);x.lineTo(nx-13,ny+9);x.quadraticCurveTo(nx-2,ny+6,nx+3,ny-4);x.closePath();x.fillStyle=TKO;x.fill()}
 // ağız
 {const w=(gen<0?mix(32,20,-gen):mix(32,40,gen))+gul*5*(1-cl(ac*2)*.4),h=ac*43,ks_=gul*7;x.lineJoin=x.lineCap='round';
  if(h<4.5){x.beginPath();x.moveTo(mx-w,my-ks_*.8);x.quadraticCurveTo(mx+4,my+ks_*1.2+2,mx+w,my-ks_*1.0);x.lineWidth=6;x.strokeStyle='#8E3B35';x.stroke();x.beginPath();x.moveTo(mx-13,my+13);x.quadraticCurveTo(mx,my+17,mx+13,my+13);x.lineWidth=5;x.strokeStyle='#C9796A';x.stroke()}
  else{const yol=()=>{x.beginPath();x.moveTo(mx-w,my-ks_*.7);x.bezierCurveTo(mx-w*.6,my-h*.32-5,mx+w*.6,my-h*.32-5,mx+w,my-ks_*.7);x.bezierCurveTo(mx+w*.85,my+h*.95+3,mx-w*.85,my+h*.95+3,mx-w,my-ks_*.7);x.closePath()};
   yol();x.lineWidth=7;x.strokeStyle='#B85A4A';x.stroke();x.fillStyle='#5A1822';x.fill();x.save();yol();x.clip();
   x.fillStyle='#D9605A';x.beginPath();x.ellipse(mx,my+h*(.86-.3*dil*cl(1.4-ac)),w*.62,h*.36+3,0,0,7);x.fill();
   if(dis>.12){x.fillStyle='#FFFCF2';x.fillRect(mx-w,my-h*.32-14,2*w,14+Math.max(5,h*.2)+dis*6)}x.restore()}}
 // saç: ayrık soldan, öne kalkıp sağa taranmış hacim
 x.save();x.translate(fx*.22,-fy*.25);const z=sac*14;x.fillStyle=SAC;
 x.beginPath();x.moveTo(-112,-228);x.bezierCurveTo(-128,-300,-104,-340,-70+z*.3,-352);x.bezierCurveTo(-40+z,-404,60+z,-412,104+z,-372);x.bezierCurveTo(140+z*.6,-344,132,-280,113,-226);x.bezierCurveTo(108,-252,104,-268,92,-284);x.bezierCurveTo(50,-272,-10,-272,-62,-300);x.bezierCurveTo(-84,-284,-100,-262,-112,-228);x.fill();
 x.strokeStyle=SAI;x.lineWidth=9;x.lineCap='round';for(const[a,b,e,f,g,h]of[[-52,-318,0+z,-382,84+z,-366],[-34,-306,20+z,-346,104+z*.8,-334],[4,-296,58+z*.6,-312,108,-298]]){x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(e,f,g,h);x.stroke()}
 x.lineCap='butt';x.restore()}
function stüdyo(t){di(0,BOL,W,H-BOL,DUV);for(let i=0;i<8;i++)di(i*150-20,BOL,74,H-BOL,DU2);isik(540,1290,620,'255,214,150',.62);
 // raf, bitki, lamba
 rr(30,1330,210,16,6,MASA);for(const[a,w,h,k]of[[46,26,96,HAR],[76,32,118,CEK],[112,24,84,KREM],[140,30,104,TUR]])rr(a,1330-h,w,h,4,k);
 grup(202,1330,0,1,()=>{po([[-24,-44],[24,-44],[17,0],[-17,0]],KREM);x.fillStyle='#3FA06B';for(let i=0;i<5;i++){x.save();x.translate(0,-42);x.rotate((i-2)*.5+Math.sin(t*1.1+i)*.03);x.beginPath();x.ellipse(0,-36,11,38,0,0,7);x.fill();x.restore()}});
 ciz(930,BOL,930,1120,7,'#142534');po([[880,1190],[980,1190],[950,1118],[910,1118]],HAR);isik(930,1205,170,'255,226,150',.7)}
function mikrofon(t){x.save();const g=Math.sin(t*1.3)*2;ciz(1000,1920,960,1668,14,'#142534');ciz(960,1668,824+g,1600+g,14,'#142534');da(960,1668,13,'#3A5568');x.translate(812+g,1592+g);x.rotate(-1.12);rr(-34,-104,68,112,33,'#142534');rr(-34,-104,68,56,28,'#3A5568');for(let i=0;i<3;i++)di(-28,-90+i*15,56,5,'#142534');di(-34,-46,68,8,CEK);x.restore()}
// ---------- sunucu. SAHNE.sunucu: {bas:[[an,[yaw,pit,rol,kas,gul,bakx,baky,çat]]], sol:[[an,[x,y,açı,5 parmak]]], sag:[...]}
const KIRP=[1.7,3.9,6.3,6.62,9.4,12.7,15.6,18.2,20.2,22.6];
function sunucu(t){const S=SAHNE.sunucu,m=agizAl(t),e=agizAl(t-.06)[4],eg=(agizAl(t-.12)[4]+agizAl(t)[4]+agizAl(t+.1)[4])/3,b=durus(S.bas,t),bo=durus(S.bas,t-.1);
 const nef=Math.sin(t*1.9)*2.5,sal=Math.sin(t*.9)*.35+Math.sin(t*1.7+1)*.2,cx=540+b[0]*10+sal*3,cy=1438+nef-eg*4;
 let ki=0;for(const k of KIRP){const l=t-k;if(l>0&&l<.2)ki=l<.07?eo(l/.07):1-eio((l-.07)/.13)}
 stüdyo(t);
 // gövde
 x.save();x.translate(cx-540,cy-1438);x.fillStyle=TKO;x.beginPath();x.moveTo(476,1360);x.lineTo(604,1360);x.lineTo(612,1470);x.lineTo(468,1470);x.fill();
 x.beginPath();x.moveTo(476,1446);x.bezierCurveTo(410,1466,312,1464,296,1556);x.lineTo(296,1800);x.lineTo(784,1800);x.lineTo(784,1556);x.bezierCurveTo(768,1464,670,1466,604,1446);x.closePath();x.fillStyle=CEK;x.fill();
 po([[470,1440],[610,1440],[582,1760],[498,1760]],KREM);x.beginPath();x.moveTo(476,1442);x.quadraticCurveTo(540,1500,604,1442);x.lineTo(592,1420);x.lineTo(488,1420);x.closePath();x.fillStyle=TKO;x.fill();x.beginPath();x.moveTo(470,1444);x.quadraticCurveTo(540,1512,610,1444);x.lineWidth=15;x.strokeStyle='#E9D9B8';x.stroke();
 for(const s of[-1,1]){x.beginPath();x.moveTo(540+s*66,1436);x.lineTo(540+s*122,1500);x.lineTo(540+s*92,1530);x.lineTo(540+s*108,1552);x.lineTo(540+s*26,1770);x.lineTo(540+s*40,1600);x.closePath();x.fillStyle=CEG;x.fill()}
 rr(672,1590,62,9,4,CEG);x.restore();
 // baş
 x.save();x.translate(cx+b[0]*8,cy-22+eg*3);x.rotate(b[2]+sal*.012+b[0]*.035);x.scale(.95,.95);bas({yaw:b[0]+sal*.1,pit:b[1]-(e-.5)*.16+Math.sin(t*2.3)*.04,kas:b[3]+cl(eg-.6)*.5,gul:b[4],bak:[b[5],b[6]],cat:b[7],kirp:ki,sac:(bo[0]-b[0])*1.4+(bo[1]-b[1])*.6+sal*.12},m);x.restore();
 // masa
 di(0,1716,W,H-1716,MASA);di(0,1716,W,14,'#A3654A');di(0,1780,W,H-1780,'#5E3325');
 grup(178,1716,0,1,()=>{rr(-46,-84,82,86,14,KREM);x.beginPath();x.arc(40,-44,22,-1.5,1.5);x.lineWidth=12;x.strokeStyle=KREM;x.stroke();di(-46,-54,82,16,CEK);x.lineCap='round';for(let i=0;i<2;i++){x.beginPath();const g=.35+.2*Math.sin(t*2+i*2);x.strokeStyle=`rgba(255,255,255,${g})`;x.lineWidth=7;x.moveTo(-18+i*28,-98);x.bezierCurveTo(-34+i*28+6*Math.sin(t*2+i),-122,-2+i*28,-136,-18+i*28+6*Math.sin(t*1.7+i),-160);x.stroke()}x.lineCap='butt'});
 // eller tutulduğu yerde sakin durur (Atahan, 23 Aralık 2026: "elleri sürekli hareket ediyor")
 const v=k=>[...durus(k,t)];
 const T=SAHNE.telefon;let tel=null;if(T){const el_=t>=T.al&&t<T.birak;if(el_)tel=(a,b,r)=>telefonlu(a,b,r,eio((1690-b)/150),t);else{rr(T.x-72,1696,144,20,8,'#0D2234');rr(T.x-66,1696,132,5,3,'#4B6B80')}}
 kol(-1,cx,cy,v(S.sol),tel);kol(1,cx,cy,v(S.sag));mikrofon(t)}
// ---------- altyazı: konuşulan kelime vurgulanır
function altyazi(t){let c_=null;for(const q of KON.cumle)if(t>=q.b-.12&&t<q.s+.2)c_=q;if(!c_)return;const k=c_.k;let i=0;while(i<k.length-1&&t>=k[i+1].b-.03)i++;
 const s=k.filter(q=>q.p==k[i].p),bas0=Math.min(...s.map(q=>q.b)),e=k[i].p==0&&c_===KON.cumle[0]?1:asma((t-bas0+.1)/.2,.8);x.save();let p=64;x.letterSpacing='-1px';x.font=F(900,p);let w=()=>s.reduce((a,q)=>a+x.measureText(q.m).width,0)+(s.length-1)*20;while(w()>880){p-=2;x.font=F(900,p)}
 const T=w();x.translate(540,BOL);x.scale(.9+.1*e,.9+.1*e);rr(-T/2-34,-52,T+68,104,26,LAC);let a=-T/2;x.textBaseline='middle';for(const q of s){const g=x.measureText(q.m).width;if(q===k[i]){const u=asma((t-q.b+.05)/.16,.7);x.save();x.translate(a+g/2,0);x.scale(mix(.85,1,u),mix(.85,1,u));rr(-g/2-10,-38,g+20,76,14,MER);x.restore()}x.fillStyle=KREM;x.fillText(q.m,a,4);a+=g+20}x.restore()}
function ustbilgi(){serit();rr(60,342,960,46,0,LAC);di(60,342,12,46,MER);x.font=F(600,27);x.fillStyle='rgba(251,241,220,.85)';x.textBaseline='middle';x.fillText('Kaynak: '+SAHNE.kaynak+'  ·  Temsili çizim',98,362);x.textBaseline='alphabetic'}
window.render=t=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.clearRect(0,0,W,H);x.save();x.beginPath();x.rect(0,0,W,BOL);x.clip();SAHNE.ciz(t);x.restore();x.globalAlpha=1;
 x.save();x.beginPath();x.rect(0,BOL,W,H-BOL);x.clip();sunucu(t);x.restore();x.globalAlpha=1;di(0,BOL-5,W,10,MER);if(SAHNE.ust)SAHNE.ust(t);altyazi(t);ustbilgi();
 const g=Math.floor(t*10);x.globalCompositeOperation='overlay';x.fillStyle=x.createPattern(gren,'repeat');x.save();const ox=rnd(g)*256,oy=rnd(g+9)*256;x.translate(-ox,-oy);x.fillRect(0,0,W+256,H+256);x.restore();x.globalCompositeOperation='source-over';
 return c.toDataURL('image/jpeg',.95).split(',')[1]};
window.denetle=()=>[];
