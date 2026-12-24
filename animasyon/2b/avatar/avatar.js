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
// ---------- renkler: düz renk + tek gölge tonu. Yarı gerçekçi yüze dönülmez (Atahan, 24 Aralık 2026: "çok uncanny geliyor")
const TEN='#F0B98F',TKO='#D9956C',TKI='#C98058',SKL='#DBA27F',SAC='#3A2528',SAI='#5B3B3A';
const KIYAFET={lacivert:['#2C3F63','#1D2B48','#41588A','#F0522B'],turuncu:['#EE5A34','#BD3A1B','#FF8158','#12304A'],yesil:['#23655E','#154640','#3A8A80','#FFC445'],antrasit:['#474C5A','#2F333E','#666D7E','#F0522B']};
let MASA='#7A4632';
const kiy=()=>KIYAFET[SAHNE.kiyafet||'lacivert'];
const lg=(a,b,c,d,...k)=>{const g=x.createLinearGradient(a,b,c,d);k.forEach(([o,r])=>g.addColorStop(o,r));return g};
const yumusak=(px,f)=>{x.save();x.filter=`blur(${px}px)`;f();x.restore()};
// kalınlığı değişen yuvarlak uçlu şekil: P=[[x,y,yarıçap]...]
const boru=(P,f,e=0)=>{x.fillStyle=f;for(let i=0;i<P.length;i++){const[a,b,r]=P[i];x.beginPath();x.arc(a,b,r+e,0,7);x.fill();if(i){const[c,d,q]=P[i-1],u=Math.atan2(b-d,a-c),l=Math.hypot(a-c,b-d);if(l<1)continue;const v=Math.acos(cl((q-r)/l,-1,1));x.beginPath();for(const[X_,Y_,R,A]of[[c,d,q+e,u+v],[a,b,r+e,u+v],[a,b,r+e,u-v],[c,d,q+e,u-v]])x.lineTo(X_+Math.cos(A)*R,Y_+Math.sin(A)*R);x.closePath();x.fill()}}};
// ---------- el: bilek (0,0), parmaklar yukarı. ac: [işaret, orta, yüzük, serçe, başparmak] 0 kapalı..1 açık. Açı büyüyünce (el yatınca) elin sırtı görünür
const ELB=[-25,-8.5,8.5,24],ELU=[52,59,54,42],ELR=[11.5,12,11.5,10],ELA=[-.17,-.05,.07,.21],KN=2.6;
const kat=(P,f=TEN)=>{boru(P,TKI,KN);boru(P,f)};
function el(px,py,r,ac,yon,s=1){const q=eio((Math.abs(r)-.62)/.36),cv=mix(1,-1,q),sx=Math.abs(cv)<.45?(cv<0?-.45:.45):cv;x.save();x.translate(px,py);x.rotate(r);x.scale(s*yon*sx,s);
 const sp=mix(1,.5,q),av=e=>{boru([[0,14,23],[-8,-30,28],[-10,-56,26]],e?TKI:TEN,e);boru([[0,14,23],[8,-30,26],[9,-56,25]],e?TKI:TEN,e)};
 const bp=()=>{const o=ac[4],g=mix(.5,-.8,o),m=[-30+Math.sin(g)*27,-36-Math.cos(g)*30],u=g+mix(.4,.3,o);return[[-20,-20,17],[...m,12.5],[m[0]+Math.sin(u)*22,m[1]-Math.cos(u)*22,11]]};
 av(KN);const acik=ac[4]>=.5||q>=.5;if(acik)kat(bp());
 for(let i=3;i>=0;i--){const o=ac[i];if(o>.45){const g=ELA[i]*o*sp,l=ELU[i]*o,k=g*1.35,m=[ELB[i]+Math.sin(g)*l*.55,-72-Math.cos(g)*l*.55];kat([[ELB[i],-62,ELR[i]],[...m,ELR[i]],[m[0]+Math.sin(k)*l*.45,m[1]-Math.cos(k)*l*.45,ELR[i]-1]])}}
 av(0);if(acik)boru([bp()[0],bp()[1]],TEN,-1);
 for(let i=0;i<4;i++)if(ac[i]<=.45)kat([[ELB[i],-76,11.5],[ELB[i]+1,-54,11]]);
 if(!acik)kat([[-28,-32,15],[-8,-42,12.5],[12,-44,11]]);
 x.restore()}
// telefon tutan el: q 0 masada yatık .. 1 dik. Ekranı haberin SAHNE.telefon.ekran(t) işlevi çizer (merkez 0,0; 128 x 232)
function telefonlu(px,py,r,q,t){x.save();x.translate(px,py);x.rotate(r*q);const v=mix(.2,1,q);boru([[0,14,23],[0,-26*v,30],[2,-56*v,mix(20,32,q)]],TEN);
 x.save();x.translate(0,mix(-14,-118,q));x.scale(1,mix(.3,1,q));rr(-72,-132,144,264,25,'#14233A');rr(-64,-116,128,232,14,'#EAF3EE');x.beginPath();x.roundRect(-64,-116,128,232,14);x.clip();SAHNE.telefon.ekran(t);x.restore();
 for(let i=0;i<4;i++){const y=mix(-22,-46-i*25,q);kat([[-84,y+2,11.5],[-62,y-1,11]])}const u=mix(-24,-62,q);kat([[38,-12,17],[60,(u-12)/2,13],[68,u,11.5]]);x.restore()}
// ---------- kol: dirsek masada durur, ön kol oradan kalkar; tek parça, dirsekte yumuşak kıvrılan ceket kolu
function kol(yon,cx,cy,H,tel){const[A_,AK]=kiy(),sx=cx+yon*178,sy=cy+100,[hx,hy,r,...ac]=H;
 let ex=sx+yon*52,ey=1690;{const q=cl(1-(1690-hy)/130);ey-=q*Math.sqrt(Math.max(0,16900-(ex-hx)**2))}const l0=Math.hypot(ex-hx,ey-hy),L=232;if(l0>L){const k=L/l0;ex=hx+(ex-hx)*k;ey=hy+(ey-hy)*k}
 const f=Math.hypot(hx-ex,hy-ey)||1,u=Math.atan2(hy-ey,hx-ex),w=[hx-Math.cos(u)*26,hy-Math.sin(u)*26],P=[],kv=.36;
 // omuz -> dirsek (yuvarlatılmış köşe) -> bilek
 const a0=[mix(ex,sx,kv),mix(ey,sy,kv)],b0=[mix(ex,w[0],kv),mix(ey,w[1],kv)];for(let i=0;i<=4;i++)P.push([mix(sx,a0[0],i/4),mix(sy,a0[1],i/4),mix(47,42,i/4)]);for(let i=1;i<=8;i++){const v=i/8;P.push([(1-v)**2*a0[0]+2*v*(1-v)*ex+v*v*b0[0],(1-v)**2*a0[1]+2*v*(1-v)*ey+v*v*b0[1],mix(42,38,v)])}for(let i=1;i<=4;i++)P.push([mix(b0[0],w[0],i/4),mix(b0[1],w[1],i/4),mix(38,33,i/4)]);
 boru(P.slice(3),AK,3);boru(P,AK);boru(P.map(([a,b,c])=>[a-3.5,b-5,c-5]),A_);boru(P.slice(0,2).map(([a,b,c])=>[a,b,c]),A_);
 // dirsek içi tek kıvrım
 {const m=P[8],n=[(a0[0]+b0[0])/2-m[0],(a0[1]+b0[1])/2-m[1]],k=Math.hypot(...n);if(k>14){x.lineCap='round';ciz(m[0]+n[0]/k*30,m[1]+n[1]/k*30,m[0]+n[0]/k*6,m[1]+n[1]/k*6,4,AK);x.lineCap='butt'}}
 if(!tel)el(hx,hy,r,ac,yon<0?-1:1,1.1);
 grup(w[0],w[1],u,1,()=>{rr(2,-29,25,58,9,KREM,'#D8CBB0',2);rr(-22,-34,32,68,9,A_);di(5,-31,4,62,AK)});if(tel)tel(hx,hy,r)}
// ---------- baş: boyun kökü (0,0). q: {yaw,pit,kas,gul,bak:[x,y],kirp,sac,cat}. Sade çizgi karakter: nokta gözler, dudaksız ağız, düz renk
function bas(q,m){const{yaw=0,pit=0,kas=0,gul=0,kirp=0,sac=0,bak=[0,0],cat=0}=q,[ac,gen,dis,dil]=m,fx=yaw*38,fy=-pit*20,cn=ac*9,hx=yaw*14;
 for(const s of[-1,1]){const ex=s*122-yaw*20;da(ex,-140+fy*.3,25,TEN);x.lineCap='round';x.beginPath();x.arc(ex+s*1,-140+fy*.3,11,s>0?-1.9:1.2,s>0?1.9:5.1);x.lineWidth=5;x.strokeStyle=TKO;x.stroke();x.lineCap='butt'}
 x.fillStyle=SAC;x.beginPath();x.roundRect(-122-yaw*10,-330,244,170,70);x.fill();
 const yuz=()=>{x.beginPath();x.moveTo(-118,-230);x.lineTo(-117,-118);x.bezierCurveTo(-115+hx*.4,-72+cn*.4,-108+hx*.8,-40+cn*.8,-88+hx,-18+cn);x.bezierCurveTo(-68+hx,6+cn,-54+hx,18+cn,-34+hx,18+cn);x.lineTo(34+hx,18+cn);x.bezierCurveTo(54+hx,18+cn,68+hx,6+cn,88+hx,-18+cn);x.bezierCurveTo(108+hx*.8,-40+cn*.8,115+hx*.4,-72+cn*.4,117,-118);x.lineTo(118,-230);x.bezierCurveTo(116,-330,-116,-330,-118,-230);x.closePath()};
 yuz();x.fillStyle=TEN;x.fill();x.save();yuz();x.clip();
 // kirli sakal: tek düz ton
 const mx=fx*1.05,my=-52+fy+ac*3;x.fillStyle=SKL;x.beginPath();x.moveTo(-130,-176);x.lineTo(-106+fx*.12,-172);x.bezierCurveTo(-104+fx*.2,-116,-92+fx*.5,-84+fy*.6,-62+fx*.8,-80+fy);x.bezierCurveTo(-40+mx,-79+fy,-28+mx,-92+fy,mx,-88+fy);x.bezierCurveTo(28+mx,-92+fy,40+mx,-79+fy,62+fx*.8,-80+fy);x.bezierCurveTo(92+fx*.5,-84+fy*.6,104+fx*.2,-116,106+fx*.12,-172);x.lineTo(130,-176);x.lineTo(130,60);x.lineTo(-130,60);x.fill();
 // saçın alna düşen gölgesi
 x.fillStyle=TKO;x.globalAlpha=.55;x.beginPath();x.moveTo(-130,-330);x.lineTo(-130,-196);x.lineTo(-104,-226);x.bezierCurveTo(-60+fx*.2,-270,40+fx*.2,-222,130,-238);x.lineTo(130,-330);x.fill();x.globalAlpha=1;
 for(const s of[-1,1]){x.globalAlpha=.16+.12*cl(gul);x.fillStyle='#E8694A';x.beginPath();x.ellipse(s*74+fx*.8,-106+fy,20,12,0,0,7);x.fill()}x.globalAlpha=1;x.restore();
 // gözler ve kaşlar
 for(const s of[-1,1]){const k=1-.14*yaw*s,ex=s*49+fx+bak[0]*7,ey=-146+fy+bak[1]*6,h=16.5*(1-kirp)*(1+.12*cl(kas-.6))-gul*1.5;x.lineCap='round';
  if(h>4){x.fillStyle='#2A1A1E';x.beginPath();x.ellipse(ex,ey,11.5*k,h,0,0,7);x.fill();da(ex-3.5,ey-h*.38,3.8,'#fff')}else{x.beginPath();x.moveTo(ex-14*k,ey);x.quadraticCurveTo(ex,ey+9,ex+14*k,ey);x.lineWidth=5.5;x.strokeStyle='#2A1A1E';x.stroke()}
  const kx=s*50+fx,ky=-187+fy-kas*11,c1=cat*11;x.beginPath();x.moveTo(kx-s*25*k,ky+3+c1);x.quadraticCurveTo(kx+s*4*k,ky-9-kas*2+c1*.2,kx+s*29*k,ky+4);x.lineWidth=11.5;x.strokeStyle=SAC;x.stroke();x.lineCap='butt'}
 // burun: tek yumuşak çizgi
 {const nx=fx*1.35,ny=-112+fy;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(nx+3,ny-22);x.quadraticCurveTo(nx+17,ny+2,nx+11,ny+7);x.quadraticCurveTo(nx+4,ny+12,nx-9,ny+8);x.lineWidth=6;x.strokeStyle=TKI;x.stroke()}
 // ağız: kapalıyken gülen tek çizgi, açıkken yuvarlak
 {const w=(gen<0?mix(27,17,-gen):mix(27,35,gen))+gul*6*(1-cl(ac*2)*.5),h=ac*44,g_=3+gul*8;
  if(h<5){x.beginPath();x.moveTo(mx-w,my-g_*.5);x.quadraticCurveTo(mx,my+g_*1.1,mx+w,my-g_*.5);x.lineWidth=6.5;x.strokeStyle='#8A3F35';x.stroke()}
  else{const y0=my-h*.28-g_*.35,y1=my+h*.78,yol=()=>{x.beginPath();x.moveTo(mx-w,y0+2);x.quadraticCurveTo(mx,y0+g_*.5,mx+w,y0+2);x.bezierCurveTo(mx+w*1.02,y1+2,mx+w*.45,y1+7,mx,y1+7);x.bezierCurveTo(mx-w*.45,y1+7,mx-w*1.02,y1+2,mx-w,y0+2);x.closePath()};yol();x.fillStyle='#6B2028';x.fill();x.save();yol();x.clip();x.fillStyle='#E9736A';x.beginPath();x.ellipse(mx,y1+mix(9,1,dil),w*.62,h*.34+4,0,0,7);x.fill();if(dis>.12){x.fillStyle='#fff';x.beginPath();x.roundRect(mx-w,y0-8,2*w,12+Math.max(4,h*.2)+dis*3,6);x.fill()}x.restore();yol();x.lineWidth=4;x.strokeStyle='#6B2028';x.stroke()}x.lineCap='butt'}
 // saç: yuvarlak, yumuşak lüleler; yana yatık perçem
 x.save();x.translate(fx*.22,-fy*.25);const z=sac*13;x.fillStyle=SAC;
 x.beginPath();x.moveTo(-122,-176);x.bezierCurveTo(-136,-226,-142,-292,-112+z*.3,-318);x.bezierCurveTo(-116+z*.5,-358,-70+z*.8,-386,-34+z*.9,-374);x.bezierCurveTo(-6+z,-404,54+z,-402,74+z,-374);x.bezierCurveTo(116+z*.9,-376,142+z*.7,-338,130+z*.5,-304);x.bezierCurveTo(144+z*.2,-270,136,-220,122,-176);
 x.bezierCurveTo(118,-204,116,-226,104,-244);x.bezierCurveTo(70,-232,36,-240,16,-254);x.bezierCurveTo(-2,-240,-34,-240,-52,-256);x.bezierCurveTo(-84,-250,-110,-228,-122,-176);x.fill();
 x.lineCap='round';x.strokeStyle=SAI;x.lineWidth=10;for(const[a,b,c1,d1,e,f]of[[-74,-292,-62+z*.6,-338,-18+z,-344],[-10,-290,14+z*.7,-334,62+z,-342],[52,-276,84+z*.4,-290,98+z*.6,-322]]){x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(c1,d1,e,f);x.stroke()}x.lineCap='butt';x.restore()}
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
 x.save();x.translate(cx+b[0]*8,cy-14+eg*3);x.rotate(b[2]+sal*.012+b[0]*.035);x.scale(.96,.96);bas({yaw:b[0]+sal*.1,pit:b[1]-(e-.5)*.16+Math.sin(t*2.3)*.04,kas:b[3]+cl(eg-.6)*.5,gul:b[4],bak:[b[5],b[6]],cat:b[7],kirp:ki,sac:(bo[0]-b[0])*1.4+(bo[1]-b[1])*.6+sal*.12},m);x.restore();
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
function altyazi(t){let c_=null;for(const q of KON.cumle)if(t>=q.b-.12&&t<q.s+.2)c_=q;if(!c_)return;const k=c_.k;let i=0;while(i<k.length-1&&t>=k[i+1].b-.03)i++;
 const s=k.filter(q=>q.p==k[i].p),bas0=Math.min(...s.map(q=>q.b)),e=k[i].p==0&&c_===KON.cumle[0]?1:asma((t-bas0+.1)/.2,.8);x.save();let p=64;x.letterSpacing='-1px';x.font=F(900,p);let w=()=>s.reduce((a,q)=>a+x.measureText(q.m).width,0)+(s.length-1)*20;while(w()>880){p-=2;x.font=F(900,p)}
 const T=w();x.translate(540,BOL);x.scale(.9+.1*e,.9+.1*e);rr(-T/2-34,-52,T+68,104,26,LAC);let a=-T/2;x.textBaseline='middle';for(const q of s){const g=x.measureText(q.m).width;if(q===k[i]){const u=asma((t-q.b+.05)/.16,.7);x.save();x.translate(a+g/2,0);x.scale(mix(.85,1,u),mix(.85,1,u));rr(-g/2-10,-38,g+20,76,14,MER);x.restore()}x.fillStyle=KREM;x.fillText(q.m,a,4);a+=g+20}x.restore()}
function ustbilgi(){serit();rr(60,342,960,46,0,LAC);di(60,342,12,46,MER);x.font=F(600,27);x.fillStyle='rgba(251,241,220,.85)';x.textBaseline='middle';x.fillText('Kaynak: '+SAHNE.kaynak+'  ·  Temsili çizim',98,362);x.textBaseline='alphabetic'}
// piyasa şeridi (rutin bülten): üst yarının en altında, altyazının üstünde
function piyasaA(t){const m=window.PIYASA;if(!m)return;x.save();di(0,868,W,54,'#0B1429');di(0,866,W,3,MER);x.beginPath();x.rect(230,868,W-230,54);x.clip();x.font=F(700,31);x.textBaseline='middle';x.fillStyle=KREM;const w=x.measureText(m).width;for(let u=250-(t*95)%w;u<W;u+=w)x.fillText(m,u,896);x.restore();di(0,868,212,54,MER);met('PİYASA',132,897,31,KREM)}
window.render=t=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.clearRect(0,0,W,H);x.save();x.beginPath();x.rect(0,0,W,BOL);x.clip();SAHNE.ciz(t);x.restore();x.globalAlpha=1;
 x.save();x.beginPath();x.rect(0,BOL,W,H-BOL);x.clip();sunucu(t);x.restore();x.globalAlpha=1;di(0,BOL-5,W,10,MER);piyasaA(t);if(SAHNE.ust)SAHNE.ust(t);altyazi(t);ustbilgi();
 const g=Math.floor(t*10);x.globalCompositeOperation='overlay';x.fillStyle=x.createPattern(gren,'repeat');x.save();const ox=rnd(g)*256,oy=rnd(g+9)*256;x.translate(-ox,-oy);x.fillRect(0,0,W+256,H+256);x.restore();x.globalCompositeOperation='source-over';
 return c.toDataURL('image/jpeg',.95).split(',')[1]};
window.denetle=()=>[];
