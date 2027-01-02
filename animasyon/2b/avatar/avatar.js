// avatar.js - bölünmüş ekran: üstte SAHNE.ciz(t), altta konuşan sunucu. ortak.js'ten sonra, haberin sahne.js'inden önce yüklenir.
// KON: {cumle:[{ad,b,s,k:[{m,b,s,p}]}], agiz:[[açıklık,genişlik,diş,dil,enerji]...], sure}. Kullanım: BENIOKU.md
const BOL=985;                                             // iki yarının sınırı
const CZG=28;                                              // orta çizginin kalınlığı (Atahan, 31 Aralık 2026: "kalınlaştır"; önce 10)
const cum=a=>KON.cumle.find(q=>q.ad==a),kb=(a,i)=>cum(a).k[i].b,ks=(a,i)=>cum(a).k[i].s;   // kelimenin başı ve sonu (sn)
const rr=(a,b,w,h,r,f,s,lw)=>{x.beginPath();x.roundRect(a,b,w,h,r);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw;x.stroke()}};
const met=(m,a,b,p,f,w=900,h='center')=>{x.font=F(w,p);x.fillStyle=f;x.textAlign=h;x.textBaseline='middle';x.fillText(m,a,b);x.textAlign='left';x.textBaseline='alphabetic'};
const grup=(a,b,r,s,f)=>{x.save();x.translate(a,b);x.rotate(r);x.scale(s,s);f();x.restore()};
const son_=(l,h,s)=>l>0?Math.exp(-l*s)*Math.sin(l*h):0;     // sönen salınım
const isik=(a,b,r,k='255,247,215',o=.75)=>{const g=x.createRadialGradient(a,b,10,a,b,r);g.addColorStop(0,`rgba(${k},${o})`);g.addColorStop(1,`rgba(${k},0)`);x.fillStyle=g;x.fillRect(a-r,b-r,2*r,2*r)};
const agizAl=t=>{const A=KON.agiz,f=cl(t*30,0,A.length-1),i=Math.floor(f),j=Math.min(A.length-1,i+1);return A[i].map((v,k)=>mix(v,A[j][k],f-i))};
// tutulan duruşlar arası geçiş: K=[[an, değer(ler), geçiş süresi]]
const durus=(K,t)=>{let v=K[0][1];for(const[a,h,d=.38]of K.slice(1)){const k=eio((t-a)/d);if(k<=0)break;const u=(t-a)/d,g=u<1?0:son_(t-a-d,11,6)*.05;v=v.map((q,i)=>q+(h[i]-q)*(k+g))}return v};
// ---------- renkler: düz renk + tek gölge tonu. Yarı gerçekçi yüze dönülmez (Atahan, 24 Aralık 2026: "çok uncanny geliyor")
const TEN='#E8AE85',TKO='#CC875F',TKI='#B9744E',SKL='#49303A',SAC='#33202A',SAI='#513442';
const KIYAFET={lacivert:['#2C3F63','#1D2B48','#41588A','#F0522B'],turuncu:['#EE5A34','#BD3A1B','#FF8158','#12304A'],yesil:['#23655E','#154640','#3A8A80','#FFC445'],antrasit:['#474C5A','#2F333E','#666D7E','#F0522B']};
let MASA='#7A4632';
const kiy=()=>KIYAFET[SAHNE.kiyafet||'lacivert'];
const lg=(a,b,c,d,...k)=>{const g=x.createLinearGradient(a,b,c,d);k.forEach(([o,r])=>g.addColorStop(o,r));return g};
const yumusak=(px,f)=>{x.save();x.filter=`blur(${px}px)`;f();x.restore()};
// kalınlığı değişen yuvarlak uçlu şekil: P=[[x,y,yarıçap]...]
const boru=(P,f,e=0)=>{x.fillStyle=f;for(let i=0;i<P.length;i++){const[a,b,r]=P[i];x.beginPath();x.arc(a,b,r+e,0,7);x.fill();if(i){const[c,d,q]=P[i-1],u=Math.atan2(b-d,a-c),l=Math.hypot(a-c,b-d);if(l<1)continue;const v=Math.acos(cl((q-r)/l,-1,1));x.beginPath();for(const[X_,Y_,R,A]of[[c,d,q+e,u+v],[a,b,r+e,u+v],[a,b,r+e,u-v],[c,d,q+e,u-v]])x.lineTo(X_+Math.cos(A)*R,Y_+Math.sin(A)*R);x.closePath();x.fill()}}};
// ---------- el: bilek (0,0), parmaklar yukarı. ac: [işaret, orta, yüzük, serçe, başparmak] 0 kapalı..1 açık. Açı büyüyünce (el yatınca) elin sırtı görünür
const ELB=[-21,-7,7.5,21],ELU=[57,64,58,44],ELR=[8.9,9.3,8.9,7.7],ELA=[-.23,-.07,.09,.27],KN=2.3;
const kat=(P,f=TEN)=>{boru(P,TKI,KN);boru(P,f)};
function el(px,py,r,ac,yon,s=1){const q=eio((Math.abs(r)-.62)/.36),cv=mix(1,-1,q),sx=Math.abs(cv)<.45?(cv<0?-.45:.45):cv;x.save();x.translate(px,py);x.rotate(r);x.scale(s*yon*sx,s);
 const o=ac[4],iki=cl(ac[0]+ac[1]-ac[2]-ac[3]-1),sp=mix(1,.3,q);
 const ayasi=e=>{x.beginPath();x.moveTo(-16,8);x.bezierCurveTo(-17,-8,-29,-16,-30,-40);x.lineTo(-30,-56);x.quadraticCurveTo(-29,-70,-17,-70);x.lineTo(17,-69);x.quadraticCurveTo(29,-68,29,-55);x.bezierCurveTo(29,-34,18,-12,16,8);x.quadraticCurveTo(0,18,-16,8);x.closePath();if(e){x.lineWidth=2*KN;x.lineJoin='round';x.strokeStyle=TKI;x.stroke()}x.fillStyle=TEN;x.fill()};
 // başparmak avucun alt yanından çıkar, ucu hafif dışa kıvrılır
 const g=mix(.2,-.98,o),m=[-27+Math.sin(g)*24,-32-Math.cos(g)*20],u=g+mix(.08,.34,o),bp=[[-17,-18,12.5],[...m,9.6],[m[0]+Math.sin(u)*25,m[1]-Math.cos(u)*25,8]],acik=o>=.5||q>=.5;
 ayasi(1);if(acik)kat(bp);
 for(let i=3;i>=0;i--){const v=ac[i];if(v>.45){const a=ELA[i]*v*sp+iki*(i==0?-.02:.13)*(i<2),l=ELU[i]*v,k=a*.72+(q>.5?.05:0),R=ELR[i],m1=[ELB[i]+Math.sin(a)*l*.52,-62-Math.cos(a)*l*.52];kat([[ELB[i],-58,R],[...m1,R-.3],[m1[0]+Math.sin(k)*l*.48,m1[1]-Math.cos(k)*l*.48,R-1.7]])}}
 ayasi(0);if(acik){x.save();ayasi(0);boru([bp[0],[mix(bp[0][0],m[0],.75),mix(-18,m[1],.75),10]],TEN);x.restore()}
 // avuç çizgisi ya da parmak kökleri: tek ince iz
 x.lineCap='round';x.strokeStyle=TKO;x.lineWidth=2.2;if(q<.5&&ac[0]+ac[1]+ac[2]+ac[3]>3){x.beginPath();x.moveTo(-15,-50);x.quadraticCurveTo(-4,-36,-7,-16);x.stroke()}x.lineCap='butt';
 for(let i=3;i>=0;i--)if(ac[i]<=.45)kat([[ELB[i],-69,9],[ELB[i]+.5,-49,8.6]]);
 if(!acik)kat([[-22,-26,11.5],[-8,-37,9.6],[10,-39,8.4]]);
 x.restore()}
// telefon tutan el: q 0 masada yatık .. 1 dik. Ekranı haberin SAHNE.telefon.ekran(t) işlevi çizer (merkez 0,0; 128 x 232)
function telefonlu(px,py,r,q,t){x.save();x.translate(px,py);x.rotate(r*q);const v=mix(.2,1,q);boru([[0,12,19],[0,-22*v,27],[2,-54*v,mix(20,32,q)]],TEN);
 x.save();x.translate(0,mix(-14,-118,q));x.scale(1,mix(.3,1,q));rr(-72,-132,144,264,25,'#14233A');rr(-64,-116,128,232,14,'#EAF3EE');x.beginPath();x.roundRect(-64,-116,128,232,14);x.clip();SAHNE.telefon.ekran(t);x.restore();
 for(let i=3;i>=0;i--){const y=mix(-22,-50-i*22,q),R=[9,10.2,10.4,10][i];kat([[-80,y+3,R],[-64+(i==0?-2:i==3?-3:0),y-1,R-1.2]])}const u=mix(-24,-74,q);kat([[36,-10,16],[63,mix(-12,-38,q),11.5],[67,u,9.2]]);x.restore()}
// ---------- kol: dirsek masada durur, ön kol oradan kalkar; tek parça, dirsekte yumuşak kıvrılan ceket kolu
function kol(yon,cx,cy,H,tel){const[A_,AK]=kiy(),sx=cx+yon*178,sy=cy+100,[hx,hy,r,...ac]=H;
 let ex=sx+yon*52,ey=1690;{const q=cl(1-(1690-hy)/130);ey-=q*Math.sqrt(Math.max(0,16900-(ex-hx)**2))}const l0=Math.hypot(ex-hx,ey-hy),L=232;if(l0>L){const k=L/l0;ex=hx+(ex-hx)*k;ey=hy+(ey-hy)*k}
 const f=Math.hypot(hx-ex,hy-ey)||1,u=Math.atan2(hy-ey,hx-ex),w=[hx-Math.cos(u)*26,hy-Math.sin(u)*26],P=[],kv=.36;
 // omuz -> dirsek (yuvarlatılmış köşe) -> bilek
 const a0=[mix(ex,sx,kv),mix(ey,sy,kv)],b0=[mix(ex,w[0],kv),mix(ey,w[1],kv)];for(let i=0;i<=4;i++)P.push([mix(sx,a0[0],i/4),mix(sy,a0[1],i/4),mix(47,42,i/4)]);for(let i=1;i<=8;i++){const v=i/8;P.push([(1-v)**2*a0[0]+2*v*(1-v)*ex+v*v*b0[0],(1-v)**2*a0[1]+2*v*(1-v)*ey+v*v*b0[1],mix(42,38,v)])}for(let i=1;i<=4;i++)P.push([mix(b0[0],w[0],i/4),mix(b0[1],w[1],i/4),mix(38,33,i/4)]);
 boru(P.slice(3),AK,3);boru(P,AK);boru(P.map(([a,b,c])=>[a-3.5,b-5,c-5]),A_);boru(P.slice(0,2).map(([a,b,c])=>[a,b,c]),A_);
 // dirsek içi tek kıvrım
 {const m=P[8],n=[(a0[0]+b0[0])/2-m[0],(a0[1]+b0[1])/2-m[1]],k=Math.hypot(...n);if(k>14){x.lineCap='round';ciz(m[0]+n[0]/k*30,m[1]+n[1]/k*30,m[0]+n[0]/k*6,m[1]+n[1]/k*6,4,AK);x.lineCap='butt'}}
 if(!tel)el(hx,hy,r,ac,yon<0?-1:1,1.2);
 grup(w[0],w[1],u,1,()=>{rr(2,-29,25,58,9,KREM,'#D8CBB0',2);rr(-22,-34,32,68,9,A_);di(5,-31,4,62,AK)});if(tel)tel(hx,hy,r)}
// ---------- baş: boyun kökü (0,0). q: {yaw,pit,kas,gul,bak:[x,y],kirp,sac,cat}. 23 Aralık'ta yayınlanan videonun yüzü (Atahan, 24 Aralık: "bu gövdeyle eski avatarın yüzünü birleştir")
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
// ---------- stüdyo: pencereden akşam şehri (bir kez çizilir, bulanık), ahşap panel, raf. SAHNE.vakit: 'aksam' | 'gece'
let fon=null;
function fonYap(){const k=document.createElement('canvas');k.width=W;k.height=940;const ana=x,g=k.getContext('2d');x=g;x.save();x.translate(0,-BOL);const gece=SAHNE.vakit=='gece';
 x.filter='blur(2px)';di(-20,BOL-20,W+40,980,gece?'#161E38':'#22304F');
 // gökyüzü
 x.fillStyle=lg(0,BOL,0,1640,...(gece?[[0,'#101A3A'],[.55,'#243564'],[1,'#5B5F94']]:[[0,'#2A3C70'],[.4,'#6B5C91'],[.72,'#D77E70'],[1,'#FFC083']]));x.fillRect(180,BOL-20,W-180,700);if(gece)for(let i=0;i<40;i++)da(200+rnd(i)*860,BOL+rnd(i+50)*330,1.5+rnd(i+9)*2,'rgba(255,255,255,.8)');else isik(860,1560,330,'255,214,150',.8);
 // tepe silueti: kubbeler, minareler, kule, binalar
 const s1=gece?'#1E2A52':'#8A5F86',s2=gece?'#141D3E':'#4B3F6B';
 x.fillStyle=s1;for(let i=0;i<16;i++)di(180+i*58,1470-rnd(i+4)*80,62,300,s1);
 const cami=(a,b,s)=>{x.fillStyle=s1;x.beginPath();x.arc(a,b,58*s,3.14,0);x.fill();di(a-90*s,b-2,180*s,200,s1);for(const u of[-34,34]){x.beginPath();x.arc(a+u*s*1.7,b+4,26*s,3.14,0);x.fill()}for(const u of[-104,104]){di(a+u*s-4,b-120*s,8,320,s1);po([[a+u*s-6,b-120*s],[a+u*s+6,b-120*s],[a+u*s,b-160*s]],s1)}};cami(330,1420,.95);
 di(838,1330,56,300,s1);po([[830,1332],[902,1332],[866,1240]],s1);di(826,1346,80,12,s1);
 for(let i=0;i<14;i++)di(180+i*70,1560-rnd(i+31)*96,64,300,s2);
 for(let i=0;i<150;i++){const a=190+rnd(i)*880,b=1490+rnd(i+77)*190;x.globalAlpha=.35+.6*rnd(i+5);da(a,b,2.6+3*rnd(i+3),['#FFD98A','#FFB55E','#FFF1C9'][i%3])}x.globalAlpha=1;
 x.filter='none';for(const a of[176,640,1062])di(a,BOL-20,16,960,'#141C30');di(176,1118,W,9,'#141C30');
 // sol ahşap panel, ışık şeridi, raf
 di(-20,BOL-20,196,980,'#4A2E2A');for(let i=0;i<8;i++)di(i*24-8,BOL-20,14,980,i%2?'#6B4238':'#5C3830');isik(182,1300,250,'255,170,100',.55);di(172,BOL-20,6,980,'#FFC58A');
 rr(-20,1330,176,14,4,'#2A1A1C');for(const[a,w,h,q]of[[10,22,92,HAR],[35,28,112,'#F0522B'],[66,22,82,KREM]])rr(a,1330-h,w,h,3,q);x.fillStyle='#4FA878';for(let i=0;i<7;i++){x.save();x.translate(124,1290);x.rotate((i-3)*.42);x.beginPath();x.ellipse(0,-34,10,36,0,0,7);x.fill();x.restore()}po([[104,1290],[144,1290],[138,1330],[110,1330]],KREM);
 x.filter='none';x.fillStyle=lg(0,BOL,0,1240,[0,'rgba(10,14,30,.55)'],[1,'rgba(10,14,30,0)']);x.fillRect(0,BOL,W,300);
 x.restore();x=ana;fon=k}
function stüdyo(t){if(!fon)fonYap();x.drawImage(fon,0,BOL);
 // uzakta yanıp sönen birkaç ışık
 for(let i=0;i<7;i++){x.globalAlpha=.25+.35*Math.sin(t*(1+rnd(i))+i*2);isik(230+rnd(i+20)*800,1500+rnd(i+40)*110,26,'255,220,150',.9)}x.globalAlpha=1}
// ---------- sunucu. SAHNE.sunucu: {bas:[[an,[yaw,pit,rol,kas,gul,bakx,baky,çat]]], sol:[[an,[x,y,açı,5 parmak]]], sag:[...]}
const KIRP=[1.7,3.9,6.3,6.62,9.4,12.7,15.6,18.2,20.2,22.6,25.1,27.4];
function govde(cx,cy){const[A_,AK,AI,ME]=kiy();x.save();x.translate(cx-540,cy-1438);
 rr(486,1340,108,140,30,TEN);x.save();x.beginPath();x.roundRect(486,1340,108,140,30);x.clip();x.fillStyle=TKO;x.beginPath();x.ellipse(540,1392,74,44,0,0,7);x.fill();x.restore();
 const G=()=>{x.beginPath();x.moveTo(484,1442);x.bezierCurveTo(440,1466,392,1474,356,1487);x.bezierCurveTo(318,1502,312,1540,318,1590);x.lineTo(330,1770);x.lineTo(750,1770);x.lineTo(762,1590);x.bezierCurveTo(768,1540,762,1502,724,1487);x.bezierCurveTo(688,1474,640,1466,596,1442);x.closePath()};G();x.fillStyle=A_;x.fill();x.save();G();x.clip();
 po([[470,1430],[610,1430],[580,1780],[504,1780]],KREM);po([[494,1430],[586,1430],[541,1516]],TEN);po([[494,1430],[586,1430],[572,1456],[508,1456]],TKO);ciz(541,1520,541,1780,3,'#D8CBB0');da(541,1566,4.5,'#C9BA9B');da(541,1630,4.5,'#C9BA9B');x.restore();
 for(const s of[-1,1])po([[540+s*52,1426],[540+s*62,1450],[540+s*42,1512],[541,1518],[540+s*42,1440]],'#FFFDF6','#D8CBB0',2);
 for(const s of[-1,1]){x.beginPath();x.moveTo(540+s*60,1432);x.quadraticCurveTo(540+s*98,1454,540+s*118,1488);x.lineTo(540+s*92,1520);x.lineTo(540+s*114,1538);x.quadraticCurveTo(540+s*88,1650,540+s*14,1770);x.lineTo(540+s*30,1650);x.quadraticCurveTo(540+s*58,1540,540+s*60,1432);x.closePath();x.fillStyle=AI;x.fill();x.lineWidth=3;x.strokeStyle=AK;x.stroke()}
 po([[668,1594],[682,1568],[698,1586],[712,1566],[724,1594]],ME);rr(662,1592,68,8,3,AK);x.restore()}
function sunucu(t){const S=SAHNE.sunucu,m=agizAl(t),e=agizAl(t-.06)[4],eg=(agizAl(t-.12)[4]+agizAl(t)[4]+agizAl(t+.1)[4])/3,b=durus(S.bas,t),bo=durus(S.bas,t-.1);
 const nef=Math.sin(t*1.9)*2.5,sal=Math.sin(t*.9)*.35+Math.sin(t*1.7+1)*.2,cx=540+b[0]*10+sal*3,cy=1438+nef-eg*4;
 let ki=0;for(const k of KIRP){const l=t-k;if(l>0&&l<.2)ki=l<.07?eo(l/.07):1-eio((l-.07)/.13)}
 stüdyo(t);isik(cx,1330,430,'255,196,140',.38);govde(cx,cy);
 x.save();x.translate(cx+b[0]*8,cy-20+eg*3);x.rotate(b[2]+sal*.012+b[0]*.035);x.scale(.95,.95);bas({yaw:b[0]+sal*.1,pit:b[1]-(e-.5)*.16+Math.sin(t*2.3)*.04,kas:b[3]+cl(eg-.6)*.5,gul:b[4],bak:[b[5],b[6]],cat:b[7],kirp:ki,sac:(bo[0]-b[0])*1.4+(bo[1]-b[1])*.6+sal*.12},m);x.restore();
 // masa: cilalı yüzey, hafif yansıma
 x.fillStyle=lg(0,1712,0,1800,[0,'#A2694C'],[.12,'#80492F'],[1,'#5B3223']);x.fillRect(0,1712,W,88);di(0,1712,W,4,'#E0A57C');di(0,1800,W,120,'#3B2019');x.fillStyle=lg(0,1800,0,1830,[0,'rgba(0,0,0,.45)'],[1,'rgba(0,0,0,0)']);x.fillRect(0,1800,W,30);
 yumusak(12,()=>{x.globalAlpha=.4;x.fillStyle='#1A0D0A';x.beginPath();x.ellipse(cx,1732,270,17,0,0,7);x.fill();x.beginPath();x.ellipse(124,1728,66,9,0,0,7);x.fill()});x.globalAlpha=1;
 grup(118,1722,0,1,()=>{x.beginPath();x.arc(40,-46,21,-1.5,1.5);x.lineWidth=11;x.strokeStyle='#D9D3C6';x.stroke();rr(-44,-88,84,88,[8,8,20,20],lg(-44,0,40,0,[0,'#fff'],[.5,'#F3EDE0'],[1,'#C4BBAA']));di(-44,-58,84,18,lg(-44,0,40,0,[0,'#FF7048'],[1,'#BD3A1B']));x.beginPath();x.ellipse(-2,-88,42,6,0,0,7);x.fillStyle='#4A2A20';x.fill();x.lineWidth=3;x.strokeStyle='#fff';x.stroke();
  yumusak(3,()=>{x.lineCap='round';for(let i=0;i<2;i++){x.beginPath();x.strokeStyle=`rgba(255,255,255,${.3+.15*Math.sin(t*2+i*2)})`;x.lineWidth=7;x.moveTo(-16+i*26,-100);x.bezierCurveTo(-32+i*26+6*Math.sin(t*2+i),-124,i*26,-138,-16+i*26+6*Math.sin(t*1.7+i),-164);x.stroke()}x.lineCap='butt'})});
 // eller tutulduğu yerde sakin durur (Atahan, 23 Aralık 2026: "elleri sürekli hareket ediyor")
 const v=k=>[...durus(k,t)];
 const T=SAHNE.telefon;let tel=null;if(T){const el_=t>=T.al&&t<T.birak;if(el_)tel=(a,b,r)=>telefonlu(a,b,r,eio((1700-b)/70),t);else{rr(T.x-74,1702,148,20,8,'#0D1828');rr(T.x-66,1702,132,4,3,'#6D7F95')}}
 kol(-1,cx,cy,v(S.sol),tel);kol(1,cx,cy,v(S.sag))}
// ---------- hazır jestler ve yüzler: SAHNE.sunucu=oyun([[an,'jest','yüz'],...]). Her cümleye tek jest, arada 'dinlen'
const ELS=[440,1698,1.42,1,1,1,1,.35],ELG=[640,1704,-1.42,1,1,1,1,.35],AVUC=[1,1,1,1,1];
const JEST={dinlen:{},anlat:{sag:[838,1452,.42,...AVUC]},anlatSol:{sol:[242,1452,-.42,...AVUC]},ikiEl:{sol:[262,1486,-.34,...AVUC],sag:[818,1486,.34,...AVUC]},yukari:{sag:[838,1400,.06,1,.05,.05,.05,.1]},yukariSol:{sol:[242,1400,-.06,1,.05,.05,.05,.1]},bir:{sag:[838,1410,.05,1,0,0,0,0]},iki:{sag:[838,1410,.05,1,1,0,0,0]},uc:{sag:[838,1410,.05,1,1,1,0,0]},onay:{sag:[806,1462,-1,0,0,0,0,1]},gogus:{sag:[636,1606,-1.05,1,1,1,1,.7]}};
// yaw,pit,rol,kaş,gülüş,bakışx,bakışy,çatık
const YUZ={sicak:[0,.08,-.02,.5,.8,0,0,0],anlat:[.12,.08,.02,.5,.4,0,0,0],ciddi:[-.05,0,0,.1,.05,0,0,.5],saskin:[0,.18,0,1.1,.25,0,0,0],yukari:[.2,.3,.03,.8,.4,.3,-.7,0],yukariSol:[-.2,.3,-.03,.8,.4,-.3,-.7,0],merak:[-.12,.05,-.05,.8,.35,0,0,.1],gulus:[0,.1,-.03,.8,1,0,0,0]};
function oyun(L){const o={bas:[],sol:[],sag:[]};L.forEach(([a,j,y],i)=>{const J=JEST[j];if(!J)throw Error('jest yok: '+j);if(y&&!YUZ[y])throw Error('yüz yok: '+y);const once=Math.max(0,a-(i?.18:0));if(y||!i)o.bas.push([once,YUZ[y||'sicak'],.42]);for(const[k,d]of[['sol',ELS],['sag',ELG]]){const h=J[k]||d,s=o[k].at(-1);if(!s||s[1]!==h)o[k].push([once,h,.5])}});return o}
// ---------- altyazı: konuşulan kelime vurgulanır
function altyazi(t,ay=BOL){let c_=null;for(const q of KON.cumle)if(t>=q.b-.12&&t<q.s+.2)c_=q;if(!c_)return;const k=c_.k;let i=0;while(i<k.length-1&&t>=k[i+1].b-.03)i++;
 const s=k.filter(q=>q.p==k[i].p),bas0=Math.min(...s.map(q=>q.b)),e=k[i].p==0&&c_===KON.cumle[0]?1:asma((t-bas0+.1)/.2,.8);x.save();let p=64;x.letterSpacing='-1px';x.font=F(900,p);let w=()=>s.reduce((a,q)=>a+x.measureText(q.m).width,0)+(s.length-1)*20;while(w()>880){p-=2;x.font=F(900,p)}
 const T=w();x.translate(540,ay);x.scale(.9+.1*e,.9+.1*e);rr(-T/2-34,-52,T+68,104,26,LAC);let a=-T/2;x.textBaseline='middle';for(const q of s){const g=x.measureText(q.m).width;if(q===k[i]){const u=asma((t-q.b+.05)/.16,.7);x.save();x.translate(a+g/2,0);x.scale(mix(.85,1,u),mix(.85,1,u));rr(-g/2-10,-38,g+20,76,14,MER);x.restore()}x.fillStyle=KREM;x.fillText(q.m,a,4);a+=g+20}x.restore()}
function ustbilgi(){serit();rr(60,342,960,46,0,LAC);di(60,342,12,46,MER);x.font=F(600,27);x.fillStyle='rgba(251,241,220,.85)';x.textBaseline='middle';x.fillText('Kaynak: '+SAHNE.kaynak+'  ·  Temsili çizim',98,362);x.textBaseline='alphabetic'}
// piyasa şeridi (rutin bülten): üst yarının en altında, altyazının üstünde
function piyasaA(t){const m=window.PIYASA;if(!m)return;x.save();di(0,868,W,54,'#0B1429');di(0,866,W,3,MER);x.beginPath();x.rect(230,868,W-230,54);x.clip();x.font=F(700,31);x.textBaseline='middle';x.fillStyle=KREM;const w=x.measureText(m).width;for(let u=250-(t*95)%w;u<W;u+=w)x.fillText(m,u,896);x.restore();di(0,868,212,54,MER);met('PİYASA',132,897,31,KREM)}
// ---------- SAHNE.duzen 'ust': avatar üstte, anlatım altta (Atahan, 31 Aralık 2026). SAHNE.ciz(t) y USB..1920 arasını çizer; önemli olan 1100-1500 arasında, altı Instagram yazısının arkasında kalır
const USB=975,USK=900;      // sınırın y'si; avatarın yukarı kayması
function ustDuzen(t){x.save();x.beginPath();x.rect(0,USB,W,H-USB);x.clip();SAHNE.ciz(t);x.restore();x.globalAlpha=1;
 x.save();x.beginPath();x.rect(0,0,W,USB);x.clip();x.translate(0,-USK);sunucu(t);x.restore();x.globalAlpha=1;
 const b=BOL-USK;x.save();x.translate(0,2*b);x.scale(1,-1);x.drawImage(c,0,b,W,b,0,b,W,b);x.restore();      // tavan boşluğu: odanın üst kenarı aynalanır
 di(0,USB-CZG/2,W,CZG,MER);if(SAHNE.ust)SAHNE.ust(t);altyazi(t,USB+74);
 rr(60,252,258,58,8,LAC);di(60,252,9,58,MER);met('SabaHaber',194,282,38,KREM);x.font=F(800,28);const w=x.measureText(SAHNE.kategori||'HABER').width+36;rr(1020-w,252,w,58,8,LAC);met(SAHNE.kategori||'HABER',1020-w/2,282,28,HAR,800);
 x.save();x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=8;x.font=F(700,24);x.fillStyle=KREM;x.fillText('Kaynak:',62,344);x.fillText(SAHNE.kaynak,62,373,256);x.fillText('Temsili çizim',62,402);x.restore();geriSay(t,968,368,48)}
window.render=t=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.clearRect(0,0,W,H);if(SAHNE.duzen=='ust')ustDuzen(t);else{x.save();x.beginPath();x.rect(0,0,W,BOL);x.clip();SAHNE.ciz(t);x.restore();x.globalAlpha=1;
 x.save();x.beginPath();x.rect(0,BOL,W,H-BOL);x.clip();sunucu(t);x.restore();x.globalAlpha=1;di(0,BOL-CZG/2,W,CZG,MER);piyasaA(t);if(SAHNE.ust)SAHNE.ust(t);altyazi(t);ustbilgi();geriSay(t,960,319,56)}
 const g=Math.floor(t*10);x.globalCompositeOperation='overlay';x.fillStyle=x.createPattern(gren,'repeat');x.save();const ox=rnd(g)*256,oy=rnd(g+9)*256;x.translate(-ox,-oy);x.fillRect(0,0,W+256,H+256);x.restore();x.globalCompositeOperation='source-over';
 return c.toDataURL('image/jpeg',.95).split(',')[1]};
window.denetle=()=>[];
