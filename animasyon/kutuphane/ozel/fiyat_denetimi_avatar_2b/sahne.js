// Market fiyat denetimi (23 Aralık 2026), bölünmüş ekran denemesi: üst yarı bu dosya, alt yarı animasyon/2b/avatar/avatar.js
// Yatay tek çekim, 5 durak (P px arayla). Bütün hareketler söylenen kelimeye bağlı: kb('s5',8) = "ceza" kelimesinin başladığı an.
LAC='#12304A';KREM='#FFF6E3';MER='#F0522B';HAR='#FFC445';TUR='#1D9A8A';
const P=1200,YR=930,TN='#D9A079',YES='#8FCBB4',YE2='#7FBEA6';
const uzuv=(a,b,a1,l1,a2,l2,w,k)=>{const c1=a+Math.sin(a1)*l1,d1=b+Math.cos(a1)*l1,c2=c1+Math.sin(a2)*l2,d2=d1+Math.cos(a2)*l2;x.beginPath();x.moveTo(a,b);x.lineTo(c1,d1);x.lineTo(c2,d2);x.lineCap=x.lineJoin='round';x.lineWidth=w;x.strokeStyle=k;x.stroke();x.lineCap='butt';return[c2,d2]};
const golge=(px,w,a=.22)=>{x.fillStyle=`rgba(10,30,45,${a})`;x.beginPath();x.ellipse(px,YR+6,w,9,0,0,7);x.fill()};
// yüzsüz figür: ayak (0,0), boy ~245. yur: yürüme evresi (yoksa durur)
function kisi(px,py,s,o){x.save();x.translate(px,py);x.scale(s*(o.yon||1),s);const c_=o.cok||0,ust=o.ust||TUR,pan=o.pan||LAC,kal=-98+c_*34,Yu=o.yur!=null,sw=Yu?Math.sin(o.yur)*.5:0;
 const bac=(d,k,g)=>{const kal2=Yu?Math.max(0,Math.sin(o.yur*1+g))*.7:0,e=uzuv(0,kal,c_*.9+d,48,-c_*.7-d*.2-(Yu?kal2-d*.2:0)+(Yu?d:0),48,22,k);rr(e[0]-9,e[1]-7,34,14,7,'#0D2234')};
 bac(Yu?-sw:-.13,rk(pan,'#000000',.22),2.2);bac(Yu?sw:.12,pan,5.3);x.translate(0,kal-(Yu?Math.abs(Math.cos(o.yur))*5:0));x.rotate(o.egim||0);const ar=o.ar||(Yu?[sw*.9,sw*.9+.3]:[-.15,.1]),on=o.on||(Yu?[-sw*.9,-sw*.9+.4]:[.15,.4]);
 uzuv(-2,-72,ar[0],38,ar[1],36,17,rk(ust,'#000000',.2));rr(-25,-88,50,96,20,ust);
 if(o.yelek){rr(-25,-84,50,84,14,o.yelek);di(-25,-46,50,9,KREM);di(-25,-22,50,9,KREM)}if(o.onluk){rr(-12,-64,38,80,8,o.onluk)}
 rr(-8,-104,17,24,6,rk(TN,'#000000',.12));const sac=o.sac||'#3A231C';if(o.uzunsac)rr(-26,-132,24,58,12,sac);da(2,-122,24,TN);
 x.save();x.beginPath();x.arc(2,-123,26,0,7);x.clip();x.fillStyle=sac;x.beginPath();x.moveTo(-30,-102);x.lineTo(-10,-105);x.lineTo(-6,-128);x.lineTo(30,-136);x.lineTo(30,-155);x.lineTo(-30,-155);x.fill();x.restore();
 const E=[0,0],e=uzuv(0,-72,on[0],38,on[1],36,17,rk(ust,'#FFFFFF',.14));da(e[0],e[1],10,TN);if(o.el)o.el(e);x.restore()}
const pano=(e)=>{x.save();x.translate(e[0]+10,e[1]-14);x.rotate(-.35);rr(-6,-34,46,58,5,'#8A5A3A');rr(-1,-28,36,48,3,KREM);for(let i=0;i<4;i++)di(5,-20+i*10,24,4,'#B9C6CF');rr(8,-38,18,9,3,'#5C6E7C');x.restore()};
// ---------- ürünler: taban (0,0), yukarı doğru
const URUN={sut(){po([[-34,0],[34,0],[34,-104],[0,-140],[-34,-104]],'#F4F8FA');di(-34,-70,68,44,'#3E8FD0');met('SÜT',0,-47,27,'#fff');po([[0,-140],[34,-104],[34,0],[20,0],[20,-104]],'rgba(20,60,90,.14)');rr(-16,-150,32,18,4,'#DCE6EC')},
 ekmek(){x.fillStyle='#C98240';x.beginPath();x.roundRect(-70,-62,140,62,[34,34,14,14]);x.fill();x.fillStyle='#E2A863';x.beginPath();x.roundRect(-62,-58,124,34,[28,28,10,10]);x.fill();for(let i=-1;i<2;i++)ciz(i*36-10,-52,i*36+8,-26,8,'#F3CE93')},
 yag(){rr(-32,-104,64,104,14,'#F2B62F');rr(-13,-134,26,34,6,'#F2B62F');rr(-15,-148,30,20,5,'#D33F2A');rr(-32,-74,64,42,2,KREM);met('YAĞ',0,-52,26,'#B0361F');di(-24,-98,8,90,'rgba(255,255,255,.4)')},
 yumurta(){for(let i=0;i<5;i++){x.fillStyle=i%2?'#F0D5B4':'#FAEBD5';x.beginPath();x.ellipse(-56+i*28,-40,15,21,0,0,7);x.fill()}po([[-76,-38],[76,-38],[66,0],[-66,0]],'#7F8FA0');for(let i=0;i<4;i++)ciz(-42+i*28,-38,-40+i*27,0,5,'#6B7B8B')},
 un(){rr(-44,-112,88,112,10,'#F8F1E2');di(-44,-84,88,50,'#C8492E');met('UN',0,-58,36,'#fff');rr(-44,-122,88,20,5,'#E3D8C0')},
 cay(){rr(-38,-92,76,92,6,'#A3262A');rr(-28,-76,56,44,4,HAR);met('ÇAY',0,-53,26,'#7A1A1E')}};
const AD=['sut','ekmek','yag','yumurta','un','cay'];
const etk=(px,py,k=1,f=HAR)=>{rr(px-40*k,py-20*k,80*k,40*k,7*k,f);met('₺',px,py+2*k,30*k,LAC)};
function duvar(O,w=P){di(O-80,-20,w+100,YR+20,YES);for(let q=0;q<w/150;q++)di(O+q*150,0,70,YR,YE2)}
function lambalar(O){for(let i=0;i<3;i++){const a=O+200+i*400;ciz(a,0,a,150,6,'#4C6E70');po([[a-90,190],[a+90,190],[a+56,150],[a-56,150]],LAC);rr(a-80,188,160,10,5,'#FFF3C4')}}
function rafli(O,w,ys){rr(O,400,w,YR-400,10,'#E4EDE6');di(O+10,410,w-20,YR-420,'#C7DBD0');for(const y of ys){di(O-6,y,w+12,24,'#F7FBF8');di(O-6,y+24,w+12,9,'#9DBBAF')}for(const a of[O-10,O+w-10])di(a,392,20,YR-392,'#5E8580')}
// ---------- şişen fiyat etiketi (g 0..1)
function balon(px,py,g,t,ger=0){const tit=ger*Math.sin(t*62)*5,w=mix(44,238,g)+tit,h=mix(23,205,g)-tit*.7,r=mix(8,h*.86,cl(g*1.6));x.save();x.translate(px,py);x.rotate(.05*Math.sin(t*7)*g+ger*.02*Math.sin(t*49));
 rr(-w+7,-h+9,2*w,2*h,r,'rgba(12,40,55,.22)');rr(-w,-h,2*w,2*h,r,'#E59A1C');x.save();x.beginPath();x.roundRect(-w,-h,2*w,2*h,r);x.clip();x.beginPath();x.ellipse(-w*.10,-h*.12,w*1.02,h*1.0,0,0,7);x.fillStyle=rk(HAR,'#FF8A3C',ger*.6);x.fill();
 x.globalAlpha=.65*g;x.beginPath();x.ellipse(-w*.55,-h*.55,w*.2,h*.12,-.6,0,7);x.fillStyle='#fff';x.fill();x.globalAlpha=1;x.restore();
 if(g>.25){x.globalAlpha=cl((g-.25)*4);met('FİYAT',0,-h*.42,h*.3,LAC,800);x.globalAlpha=1}met('₺',0,mix(1,h*.22,g),mix(32,h*.98,g),MER);
 if(g>.3){po([[-14,h-2],[14,h-2],[20,h+20],[-20,h+20]],'#E59A1C')}x.restore()}
// ---------- 0: raf ve şişen etiket
const T5=kb('s1',2);
function A(t){duvar(-300,1500);lambalar(-100);rafli(60,960,[600,790]);
 const g=.16+.24*eo((t-kb('s1',1)+.1)/.4)+.60*eio((t-T5+.05)/.65),R=mix(44,250,g),bx=560,by=mix(803,665,cl(g*1.15)),ger=.45*cl((t-T5-.5)/.4),tf=eio((t-kb('s1',5)+.3)/.35),fl=t-kb('s1',6)-.05;
 const sira=(y,k,n,L)=>{for(let i=0;i<n;i++){const u0=130+i*(820/(n-1)),d=u0-bx,s=d<0?-1:1,yak=cl(1-(Math.abs(d)-R*.72)/170),it=Math.max(0,R*.92+44-Math.abs(d))*(Math.abs(by-y+60)<R+30?1:0),dus=it>70&&Math.abs(d)<260;
   const px=u0+s*Math.min(it,120)*.9,a=s*yak*g*.24+son_(t-T5,14,2.2)*.05*s*(it>0);if(dus&&Math.abs(d)<140){const l=cl((g-.3)/.7);grup(u0+s*l*260,y-120*Math.sin(l*2.6)*1.3,s*l*1.9,k,URUN[AD[(i+L)%6]])}else grup(px,y,a,k,URUN[AD[(i+L)%6]])}};
 sira(600,.98,7,0);sira(790,1.02,7,3);for(const a of[160,350,760,950])etk(a,803);for(const a of[160,350,760,950])etk(a,613);
 isik(bx,by,R*1.9,'255,240,180',.5*g);
 const s=eo((t-T5+.1)/.3);golge(170,60);kisi(170-26*s,YR,1.55,{ust:'#7A4FC0',pan:LAC,sac:'#2B1A18',uzunsac:1,egim:-.05-.17*s*(1-tf),cok:.12*s*(1-tf),el:e=>{if(tf>.02){x.save();x.translate(e[0]+4,e[1]-14);x.rotate(.12);x.scale(tf,tf);rr(-13,-26,26,50,6,'#0D2234');rr(-10,-22,20,40,3,'#BFE6F2');x.restore()}},on:[mix(mix(.7,1.9,s),1.35,tf),mix(mix(1.6,2.5,s),2.15,tf)],ar:[mix(-.1,-1.2,s),mix(.15,-.5,s)]});
 balon(bx,by,g,t,ger);if(fl>0&&fl<.28){x.globalAlpha=(1-fl/.28)*.8;isik(300,640,420,'255,255,255',1);x.globalAlpha=1}
 if(ger>0)for(let i=0;i<9;i++){const a=i*.698+.2,q=((t*2.3+i*.37)%1);x.globalAlpha=ger*(1-q);ciz(bx+Math.cos(a)*(R*1.02+20+q*36),by+Math.sin(a)*(R*.9+20+q*36),bx+Math.cos(a)*(R*1.02+48+q*40),by+Math.sin(a)*(R*.9+48+q*40),9,KREM)}x.globalAlpha=1}
// ---------- 1: bildirim
const AC=kb('s2',4)+.08,FO=kb('s2',6)+.15,BI=kb('s2',9)+.12,VAR=BI+1.02;     // uygulama açılır, fotoğraf, gönder, bildirim binaya varır
function ekran(t){di(-64,-116,128,250,'#BFE0E6');for(let i=0;i<6;i++)rr(-50+(i%3)*37,-88+Math.floor(i/3)*40,26,26,7,['#fff','#8FC3CF','#fff','#8FC3CF','#fff','#8FC3CF'][i]);const o=eio((t-AC)/.3),b=mix(1,.86,Math.exp(-(((t-AC)/.07)**2)));
 grup(0,mix(36,0,o),0,o>0?1:b,()=>{const w=mix(30,64,o),h=mix(30,125,o);rr(-w,-h,2*w,2*h,mix(16,2,o),o>.02?'#EAF3EE':TUR);if(o<.6){x.globalAlpha=1-o/.6;rr(-w,-h,2*w,2*h,mix(16,2,o),TUR);met('HFA',0,1,24,'#fff');x.globalAlpha=1}});
 if(o>.6){x.globalAlpha=(o-.6)/.4;di(-64,-116,128,31,TUR);met('HFA',0,-99,19,'#fff');di(-64,-85,128,113,'#C7DBD0');di(-64,-2,128,9,'#F7FBF8');grup(0,-2,0,.46,URUN.yag);etk(0,9,.64);const z=mix(57,45,eio((t-FO+.35)/.35));x.lineWidth=3.4;x.strokeStyle='#fff';for(const[s,u]of[[-1,-1],[1,-1],[-1,1],[1,1]]){x.beginPath();x.moveTo(s*z,-30+u*(z-14));x.lineTo(s*z,-30+u*z);x.lineTo(s*(z-14),-30+u*z);x.stroke()}
  const f=t-FO;if(f>0&&f<.3){x.globalAlpha=1-f/.3;di(-64,-85,128,113,'#fff');x.globalAlpha=1}
  const g=t>BI;grup(0,60,0,g?1-.1*Math.exp(-(t-BI)*8):1,()=>{rr(-54,-18,108,36,10,g?TUR:MER);met(g?'GÖNDERİLDİ':'BİLDİR',0,1,g?15:20,'#fff')});x.globalAlpha=1}}
// gönderilen bildirim: sunucunun telefonundan çıkar, iki ekranın sınırını aşıp Bakanlığa uçar
const bz=u=>{const v=1-u,f=(a,b,c,d)=>v*v*v*a+3*v*v*u*b+3*v*u*u*c+u*u*u*d;return[f(285,20,330,820),f(1400,1010,300,560)]};
function gonder(t){const l=t-BI;if(l<=0||t>VAR+.02)return;
 if(l<.45)for(let i=0;i<3;i++){const q=cl((l-i*.07)/.36);if(q>0&&q<1){x.globalAlpha=1-q;x.beginPath();x.arc(285,1415,60+150*eo(q),0,7);x.lineWidth=12*(1-q)+2;x.strokeStyle=i%2?HAR:KREM;x.stroke()}}
 const U=q=>eio(cl((q-BI)/(VAR-BI)))*.55+.45*cl((q-BI)/(VAR-BI))**1.3,u=U(t);x.lineCap='round';for(let i=1;i<15;i++){const a=U(t-i*.028),b=U(t-i*.028-.016);if(a<=0)break;const A=bz(a),B=bz(b);x.globalAlpha=.9*(1-i/15);ciz(...A,...B,11*(1-i/17),i%2?KREM:HAR)}x.lineCap='butt';x.globalAlpha=1;
 const p=bz(u),n=bz(Math.min(1,u+.01)),m=bz(Math.max(0,u-.01)),s=mix(.5,1.9,eo(l/.3))*mix(1,.45,ei((u-.6)/.4));grup(p[0],p[1],Math.atan2(n[1]-m[1],n[0]-m[0]),s,()=>{po([[-46,-34],[56,0],[-46,34],[-26,0]],KREM);po([[-26,0],[56,0],[-46,34]],'#C9D8E0');po([[-26,0],[56,0],[-30,12]],'#9DB4C0')})}
function Ff(t){const O=P;duvar(O);lambalar(O);const c2=kb('s2',0)+.3;
 // bakanlık binası
 const e=eo((t-c2+.35)/.4),bx=O+820;x.save();x.beginPath();x.rect(O,0,1130,YR);x.clip();x.translate(0,(1-e)*560);po([[bx-215,600],[bx+215,600],[bx,490]],KREM);da(bx,560,22,MER);di(bx-215,600,430,74,LAC);met('TİCARET BAKANLIĞI',bx,639,38,KREM);di(bx-196,674,392,YR-674,'#E8DCC2');for(let i=0;i<5;i++)rr(bx-186+i*83,682,38,YR-690,6,KREM);rr(bx-34,800,68,130,8,'#8A5238');di(bx-225,YR-18,450,18,'#CDBE9D');x.restore();
 // telefon: sunucunun elindeki ekranın büyütülmüş hâli
 const a=eo((t-kb('s2',0)+.3)/.45),px=O+300,py=mix(1300,672,a);grup(px,py,-.04+.012*Math.sin(t*2),1,()=>{rr(-152,-272,304,620,38,'#0D2234');x.beginPath();x.roundRect(-136,-254,272,600,26);x.clip();x.translate(0,-10);x.scale(2.125,2.125);ekran(t)});
 onay(bx,560,t-VAR,44);
 const h=asma((t-kb('s2',1))/.3,.8);if(h>0)grup(O+770,436,0,h,()=>{rr(-245,-36,490,72,18,HAR);met('HFA uygulaması, ücretsiz',0,3,36,LAC,800)})}
// ---------- 2: haber ekranı ve denetçiler
function B(t){const O=2*P;duvar(O);lambalar(O);const a=kb('s3',2),l=t-a;
 // televizyon
 rr(O+62,420,440,290,22,LAC);rr(O+80,438,404,254,10,'#1E5A78');ciz(O+282,340,O+282,420,14,LAC);isik(O+282,560,330,'150,220,255',.35);
 const g=asma((t-kb('s3',0)+.05)/.35,.8);if(g>0){x.save();x.beginPath();x.roundRect(O+80,438,404,254,10);x.clip();grup(O+282,500,0,g,()=>{met('ASGARİ ÜCRET',0,-22,50,KREM)});const k=eo((l+.05)/.25);di(O+80-420*(1-k),514,404,70,MER);met('AÇIKLANDI',O+282-420*(1-k),551,52,KREM);x.restore()}
 // sürgülü kapı ve sokak
 const k=eio((t-kb('s3',2)-.25)/.45);rr(O+556,404,484,YR-404,12,LAC);di(O+574,470,448,YR-470,'#F2C78A');x.save();x.beginPath();x.rect(O+574,470,448,YR-470);x.clip();for(let i=0;i<4;i++){di(O+590+i*115,640-60*(i%2),92,320,['#D99B66','#C98857'][i%2]);for(let j=0;j<6;j++)di(O+604+i*115+(j%2)*38,664-60*(i%2)+Math.floor(j/2)*56,24,30,'#FCE6B8')}di(O+574,900,448,40,'#8C97A3');
 for(const s of[-1,1]){const u=O+798+s*(112+k*205);x.fillStyle='rgba(190,235,240,.55)';x.fillRect(u-112,470,224,460);x.lineWidth=10;x.strokeStyle='#E9F4F3';x.strokeRect(u-107,475,214,450);di(u-s*88-5,690,10,90,'#E9F4F3')}x.restore();met('GİRİŞ',O+798,437,40,KREM);
 // denetçiler: her kelimede biri daha
 const D=[[2,.5,470,1.5,'#2B1A18'],[3,.15,640,1.44,'#8D8078'],[3,.45,320,1.58,'#5A3420'],[5,-.1,850,1.42,'#2B1A18']];
 D.map((d,i)=>({d,i})).sort((p,q)=>p.d[3]-q.d[3]).forEach(({d,i})=>{const b=kb('s3',d[0])+d[1]-.1,q=cl((t-b)/1.05);if(q<=0)return;const u=1-(1-q)**1.7,px=mix(O+960,O+d[2],u),yu=q<1;golge(px,48*cl(q*4));x.globalAlpha=cl(q*30);
  kisi(px,YR,d[3],{ust:'#DDE7EE',yelek:TUR,pan:'#33475A',yon:-1,sac:d[4],uzunsac:i%2,yur:yu?(px-O)/44:null,on:[.55+.04*Math.sin(t*5+i),1.75],el:pano});x.globalAlpha=1})}
function onay(px,py,l,r=26){const e=asma(l/.24,1.2);if(e<=0)return;grup(px,py,0,e,()=>{da(0,0,r,TUR);x.beginPath();x.moveTo(-r*.45,0);x.lineTo(-r*.1,r*.36);x.lineTo(r*.5,-r*.38);x.lineWidth=r*.26;x.lineCap=x.lineJoin='round';x.strokeStyle='#fff';x.stroke();x.lineCap='butt'})}
// ---------- 3: üç aylık faturalar
function Dd(t){const O=3*P;duvar(O);lambalar(O);const b=kb('s4',2);
 di(O+40,760,1000,YR-760,'#8A5238');di(O+20,738,1040,30,'#B5724E');
 // yazarkasa
 const zl=son_(t-b+.1,30,5)*3;grup(O+165,738+zl,0,1,()=>{rr(-92,-150,184,150,16,LAC);rr(-74,-206,148,66,10,'#1E5A78');met('₺',0,-172,46,HAR);for(let i=0;i<9;i++)rr(-62+(i%3)*44,-124+Math.floor(i/3)*34,34,24,5,i==8?MER:'#7E97A8')});
 for(let i=0;i<3;i++){const a=b-.05+i*.22,q=eo((t-a)/.5);if(t<a)continue;const px=mix(O+165,O+400+i*225,q),py=mix(560,610,q)-130*Math.sin(cl((t-a)/.5)*3.14),ac_=eio((t-a-.2)/.35),H=mix(120,370,ac_);
  grup(px,py,mix(-.9,(i-1)*.045,q)+son_(t-a-.45,9,4)*.05,mix(.35,1,q),()=>{rr(-94,-178,200,H+6,4,'rgba(12,40,55,.25)');x.save();x.beginPath();x.rect(-100,-190,200,H);x.clip();di(-100,-190,200,370,'#FFFFFF');di(-100,-190,200,62,[MER,TUR,'#7A4FC0'][i]);met(`${i+1}. AY`,0,-157,42,'#fff');
   [['ALIŞ',4],['SATIŞ',6]].forEach(([m,w],j)=>{const l=t-kb('s4',w),y=-98+j*132;met(m,-80,y,34,LAC,900,'left');for(let n=0;n<3;n++){const e=eo((l-n*.07-i*.06)/.2);di(-80,y+28+n*22,(n==1?90:112)*e,9,'#B9C6CF');di(54,y+28+n*22,30*e,9,'#8FA3B1')}});x.restore();
   for(let n=0;n<10;n++)po([[-100+n*20,H-191],[-80+n*20,H-191],[-90+n*20,H-181]],'#fff')})}
 // büyüteç faturaları gezer
 const m=t-kb('s4',7);if(m>0){const e=eo(m/.3),mx=mix(O+1250,O+400,eio((m-.1)/1.0)*1)+Math.sin(m*3)*6,my=mix(980,600,e);x.save();x.translate(mx,my);ciz(46,50,120,140,26,'#8A5238');da(0,0,82,LAC);x.beginPath();x.arc(0,0,68,0,7);x.fillStyle='rgba(200,240,255,.55)';x.fill();met('₺',0,4,84,LAC);x.beginPath();x.arc(0,0,54,3.5,4.6);x.lineWidth=9;x.strokeStyle='rgba(255,255,255,.8)';x.stroke();x.restore()}}
// ---------- 4: pompa, patlama, ceza kulesi
const PAT=kb('s5',4);
function Ee(t){const O=4*P;duvar(O);lambalar(O);const bx=O+560,by=640,b0=kb('s5',0),l=t-PAT;
 const V=[b0+.05,kb('s5',1)+.05,kb('s5',2),kb('s5',3)+.05,kb('s5',3)+.45];let g=.12;for(const a of V)g+=.176*eo((t-a)/.22);
 const pm=V.reduce((s,a)=>{const q=(t-a+.16)/.32;return q>0&&q<1?Math.sin(q*3.14):s},0);
 // pompa ve tezgahtar
 const cek=eio((l-.15)/.5)*340;golge(O+190-cek,60);x.globalAlpha=1;x.beginPath();if(l<0){x.moveTo(O+300,YR-12);x.bezierCurveTo(O+400,YR+6,O+520,YR,bx,by+mix(23,205,g)+18);x.lineWidth=13;x.strokeStyle=LAC;x.stroke()}
 rr(O+278-cek,YR-120,40,120,8,MER);di(O+258-cek,YR-10,80,12,LAC);di(O+293-cek,YR-196+pm*62,10,90,'#7E97A8');rr(O+256-cek,YR-206+pm*62,84,18,9,LAC);
 kisi(O+190-cek,YR,1.5,{ust:'#F7FBF8',onluk:'#7A4FC0',pan:LAC,sac:'#5A3420',egim:.14+.14*pm,cok:.1+.35*pm,on:[mix(1.0,.72,pm),mix(1.3,.9,pm)],ar:[mix(.9,.6,pm),mix(1.25,.85,pm)]});
 // denetçinin kalemi
 if(l<.5){const q=ei((t-PAT+.42)/.42),ge=eo(l/.35)*200,px=bx+mix(620,198,q)+ge,py=by-mix(190,60,q)-ge*.3;x.save();x.translate(px,py);x.rotate(-.32);po([[0,0],[44,-17],[44,17]],TN);po([[0,0],[15,-6],[15,6]],LAC);di(44,-17,250,34,TUR);di(44,-17,250,11,'#3DBBA9');di(294,-17,26,34,KREM);x.restore()}
 if(l<0){isik(bx,by,430,'255,240,180',.5*g);balon(bx,by,g,t,cl((t-V[3])/.5))}
 else{if(l<.16){x.globalAlpha=1-l/.16;da(bx,by,240+l*1500,KREM);x.globalAlpha=1}
  for(let i=0;i<22;i++){const a=i*.2856*2+rnd(i),v=520+520*rnd(i+3),q=Math.min(l,2),px=bx+Math.cos(a)*v*(1-Math.exp(-q*2.6))/1.6,py=by+Math.sin(a)*v*.6*(1-Math.exp(-q*3))+620*q*q*.75;if(py>YR-4)continue;grup(px,py,rnd(i)*6+q*(6-12*rnd(i+1)),1,()=>po([[-26,-10],[10,-24],[30,6],[-6,24]],[HAR,'#E59A1C',MER][i%3]))}}
 // kule: her kat 230.882 lira, on kat 2.308.836 lira
 const t1=PAT+.42,t2=kb('s5',5)+.1,n=t<t2?1:1+9*eio((t-t2)/1.15),kh=43,cx=O+560;
 if(t>t1-.3){isik(cx,YR-n*kh/2-40,330,'255,247,215',.45);for(let i=0;i<Math.ceil(n);i++){const q=i?cl(n-i):1,dy=i?-(1-q)*50:-(1-eo((t-t1+.3)/.3))*560,y=YR-(i+1)*kh+dy,w=250,o=i?(rnd(i*3)-.5)*14:0;x.globalAlpha=i?cl(q*3):1;rr(cx-w/2+o,y,w,kh-3,7,i%2?'#3FA06B':'#4DB37A');di(cx-26+o,y,52,kh-3,KREM);met('₺',cx+o,y+kh/2,27,'#23734A');di(cx-w/2+12+o,y+9,70,5,'rgba(255,255,255,.45)');x.globalAlpha=1}
  const e1=asma((t-t1)/.3,1);if(e1>0)grup(O+240,YR-62,-.03,e1,()=>{rr(-178,-62,356,112,16,KREM);met('EN AZ',0,-36,30,LAC,800);met('230.882 ₺',0,12,62,MER)});
  const e2=asma((t-t2-.45)/.35,1);if(e2>0)grup(O+845,mix(YR-140,YR-380,eio((t-t2-.2)/1)),.03,e2,()=>{rr(-196,-66,392,122,16,MER);met('EN ÇOK',0,-38,30,KREM,800);met('2.308.836 ₺',0,14,60,KREM)});
  const e3=eo((t-kb('s5',8))/.3);if(e3>0){x.globalAlpha=e3;rr(O+715,YR-230,280,96,14,LAC);met('her aykırılık için',O+855,YR-201,30,KREM,700);met("2027'de",O+855,YR-162,34,HAR);x.globalAlpha=1}}}
// ---------- 5: kapanış
function kapanis(t){const l=t-kb('s6',0)+.22;if(l<=0)return;x.save();x.beginPath();x.arc(540,BOL,eio(l/.4)*1250,0,7);x.clip();di(0,0,W,BOL,MER);x.save();x.translate(540,650);for(let i=0;i<14;i++){x.rotate(6.2832/14);x.fillStyle='rgba(255,196,69,.22)';x.beginPath();x.moveTo(0,0);x.lineTo(-90,-1100);x.lineTo(90,-1100);x.fill()}x.restore();
 const e=asma((l-.12)/.3,.9);if(e>0)grup(540,650,-.02,e,()=>{met('Takip et',0,-90,190,KREM);rr(-370,38,740,138,24,LAC);met('@sabahabertr',0,110,92,KREM)});x.restore()}
// ---------- kamera
const gec=[[ 's2',0],['s3',0],['s4',0],['s5',0]].map(q=>kb(...q)-.32);
const kam=t=>gec.reduce((s,a)=>s+P*eio((t-a)/.52),0)+Math.sin(t*.5)*5;
function sahne(t){const C_=kam(t),y=1.013+.012*Math.sin(t*.45);x.save();x.translate(540,600);x.scale(y,y);x.translate(-540-C_,-600);
 [A,Ff,B,Dd,Ee].forEach((f,i)=>{if(Math.abs(i*P-C_)<P-40)
  {x.save();x.beginPath();x.rect(i*P-(i?70:400),-100,P+(i>3?600:i?0:330),1200);x.clip();f(t);di(i*P-70-(i?0:330),YR,P+(i>3?600:330),200,'#4A7F78');di(i*P-70-(i?0:330),YR,P+(i>3?600:330),10,'#3B6A66');if(i)di(i*P-70,0,16,YR,'#5E8580');x.restore()}});x.restore();kapanis(t)}
// ---------- sunucunun oyunu (Atahan: sürekli oynamasın ama donuk da durmasın). Her cümlede tek, yerinde bir hareket; aralarda eller masada.
// Telefonu masadan alır, uygulamayı açar, gönderir, geri bırakır.
// baş: yaw,pit,rol,kaş,gülüş,bakışx,bakışy,çatık. el: x,y,açı, işaret,orta,yüzük,serçe,başparmak
const YS=[438,1688,1.22,1,1,1,1,.4],YG=[642,1694,-1.22,1,1,1,1,.4],k=kb,AL=k('s2',0)-.12,BR=k('s3',0)+.42,AV=(x_,y_,r)=>[x_,y_,r,1,1,1,1,1],DOK=(dx,dy)=>[432+dx,1494+dy,-1.12,1,.05,.05,.05,.2],UZ=DOK(22,14);
var SAHNE={kategori:'EKONOMİ',kaynak:'TRT Haber, Ticaret Bakanlığı',kes:[0,KON.sure],yazi:[],ciz:sahne,ust:gonder,telefon:{x:300,al:AL,birak:BR,ekran},sunucu:{
 bas:[[0,[0,.1,0,.7,.4,0,0,0]],[k('s1',2)-.1,[.18,.2,.02,.9,.3,.2,-.4,0],.4],[k('s1',5)-.1,[0,.05,-.02,.9,.8,0,0,0]],[AL-.25,[-.4,-.35,-.05,.2,.5,-.6,.7,0],.35],[k('s2',1),[-.1,.05,-.02,.5,.7,0,0,0],.4],[AC-.35,[-.42,-.2,-.05,.3,.5,-.7,.5,0],.3],[k('s2',5)+.05,[-.05,0,-.02,.6,.6,0,0,0],.4],[k('s2',9)-.2,[-.4,-.2,-.05,.4,.6,-.7,.5,0],.3],[BI+.15,[-.3,.45,-.05,1,.9,-.5,-.8,0],.3],[BI+.6,[.12,.45,.03,1,1,.4,-.9,0],.4],
  [k('s3',0)-.05,[-.1,0,0,.2,.4,-.2,.2,0],.4],[k('s3',3)-.1,[.2,.1,.02,.5,.3,0,0,0],.45],[k('s4',0)-.1,[-.12,.05,-.02,.3,.3,0,0,0],.5],[k('s4',2)-.1,[.1,.05,.03,.8,.4,0,0,0]],[k('s5',0)-.1,[0,0,.01,.1,0,0,0,.6],.5],[PAT-.03,[0,.15,0,1.1,.2,0,0,0],.2],[k('s5',5)-.1,[.22,.2,.02,.9,.3,.2,-.4,0],.5],[k('s5',8),[0,0,0,.4,.3,0,0,.1],.5],[k('s6',0)-.1,[0,.08,-.02,.8,1,0,0,0],.4]],
 sol:[[0,YS],[AL-.42,[300,1700,.3,1,1,1,1,.8],.4],[AL,[285,1536,-.05,1,1,1,1,1],.5],[BI+.02,[285,1522,-.09,1,1,1,1,1],.16],[BI+.3,[285,1536,-.05,1,1,1,1,1],.35],[BR-.45,[300,1700,0,1,1,1,1,1],.45],[BR+.05,YS,.4],[k('s5',1)-.1,[322,1560,.28,1,1,1,1,1],.5],[k('s5',3)-.05,[214,1470,.05,1,1,1,1,1],.6],[PAT+.35,YS,.5]],
 sag:[[0,YG],[k('s1',1)+.1,AV(832,1440,.42),.5],[k('s1',5)+.1,YG,.5],[AC-.5,UZ,.42],[AC-.07,DOK(0,0),.09],[AC+.06,UZ,.2],[k('s2',7)-.2,DOK(34,22),.3],[BI-.07,DOK(0,0),.09],[BI+.08,UZ,.2],[BI+.4,YG,.5],
  [k('s3',3)-.2,AV(842,1450,.5),.5],[k('s3',5)+.5,YG,.5],[k('s4',2)-.2,[838,1400,.08,1,1,1,.05,.05],.45],[k('s4',7)-.05,YG,.5],[k('s5',1)-.1,AV(758,1560,-.28),.5],[k('s5',3)-.05,AV(866,1470,-.05),.6],[PAT+.35,[850,1385,.1,1,.05,.05,.05,.1],.6],[k('s5',8)-.1,YG,.6],[k('s6',0)-.2,[838,1420,.95,.05,.05,.05,.05,1],.5]]}};
