// Asgari ücretle değişen diğer ödemeler (23 Aralık 2026). Yatay tek çekim: domino zinciri ve dört hesabı çalıştıran jeton.
// Dünya piksel, bölüm i başlangıcı i*P, yer YR. Jetonun yolu: jx, jy, jr. Çatı: animasyon/2b/ortak.js
LAC='#1E2A78';KREM='#FFF7E8';MER='#D42E6B';HAR='#FFC93C';TUR='#1FA39A';KOY='#2F3E9E';
const K=[0,2.9,7.3,11.5,15.5,19.3,20.9],P=1200,YR=960,TEN='#D9A079';
const rr=(a,b,w,h,r,f,s,lw)=>{x.beginPath();x.roundRect(a,b,w,h,r);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw;x.stroke()}};
const met=(m,a,b,p,f,w=900,h='center')=>{x.font=F(w,p);x.fillStyle=f;x.textAlign=h;x.textBaseline='middle';x.fillText(m,a,b);x.textAlign='left';x.textBaseline='alphabetic'};
const grup=(a,b,r,s,f)=>{x.save();x.translate(a,b);x.rotate(r);x.scale(s,s);f();x.restore()};
const son_=(l,h,s)=>l>0?Math.exp(-l*s)*Math.sin(l*h):0;
const uzuv=(a,b,a1,l1,a2,l2,w,k)=>{const c1=a+Math.sin(a1)*l1,d1=b+Math.cos(a1)*l1,c2=c1+Math.sin(a2)*l2,d2=d1+Math.cos(a2)*l2;x.beginPath();x.moveTo(a,b);x.lineTo(c1,d1);x.lineTo(c2,d2);x.lineCap=x.lineJoin='round';x.lineWidth=w;x.strokeStyle=k;x.stroke();x.lineCap='butt';return[c2,d2]};
// ---------- yüzsüz figür: ayak (0,0), boy ~245
function kisi(px,py,s,o){x.save();x.translate(px,py);x.scale(s*(o.yon||1),s);const c_=o.cok||0,ust=o.ust||TUR,pan=o.pan||LAC,kal=-98+c_*34;
 const bac=(d,k)=>{const e=uzuv(0,kal,c_*.9+d,48,-c_*.7-d*.2,48,22,k);rr(e[0]-9,e[1]-7,34,14,7,o.ayak||'#141B4F')};
 bac(-.13,rk(pan,'#000000',.22));bac(.12,pan);x.translate(0,kal);x.rotate(o.egim||0);const ar=o.ar||[-.15,.1],on=o.on||[.15,.4];
 uzuv(-2,-72,ar[0],38,ar[1],36,17,rk(ust,'#000000',.2));rr(-25,-88,50,o.uzun?136:96,20,ust);if(o.uzun){di(6,-60,3,104,'#CBD0EA');rr(-18,-40,16,20,3,'#DDE1F5')}
 if(o.kart){ciz(-10,-86,4,-52,4,o.kart);ciz(16,-86,4,-52,4,o.kart);rr(-10,-54,28,36,5,KREM,o.kart,3)}
 rr(-8,-104,17,24,6,rk(TEN,'#000000',.12));const sac=o.sac||'#3A231C';if(o.uzunsac)rr(-26,-132,24,58,12,sac);da(2,-122,24,TEN);
 x.save();x.beginPath();x.arc(2,-123,26,0,7);x.clip();x.fillStyle=sac;x.beginPath();x.moveTo(-30,-102);x.lineTo(-10,-105);x.lineTo(-6,-128);x.lineTo(30,-136);x.lineTo(30,-155);x.lineTo(-30,-155);x.fill();x.restore();
 const e=uzuv(0,-72,on[0],38,on[1],36,17,rk(ust,'#FFFFFF',.14));da(e[0],e[1],10,TEN);if(o.el)o.el(e);x.restore()}
// ---------- jeton: gap 0..1 → %30'luk dilim eksik
const DIL=[-.62,-.62+Math.PI*.6];                  // dilimin açıları (sağda), %30 = 0,6 pi
const dilimYol=(r,a,b)=>{x.beginPath();x.moveTo(0,0);x.arc(0,0,r,a,b);x.closePath()};
function yuz(r){da(0,0,r,HAR);da(0,0,r*.8,'#F6AE2D');x.lineWidth=r*.035;x.strokeStyle='#FFE9A6';x.beginPath();x.arc(0,0,r*.8,0,7);x.stroke()}
function jeton(px,py,r,rot,gap=0){x.save();x.translate(px,py);if(gap>0){const m=(DIL[0]+DIL[1])/2,h=(DIL[1]-DIL[0])/2*gap;x.save();x.translate(r*.05,r*.05);dilimYol(r,m+h,m-h+6.2832);x.fillStyle='#A9650F';x.fill();x.restore();dilimYol(r,m+h,m-h+6.2832);x.clip()}else da(r*.06,r*.05,r,'#A9650F');
 yuz(r);x.rotate(rot);met('₺',0,r*.05,r*1.15,'#8A5208');x.restore()}
const golge=(px,w,a=.22)=>{x.fillStyle=`rgba(20,27,79,${a})`;x.beginPath();x.ellipse(px,YR+12,w,9,0,0,7);x.fill()};
const isik=(a,b,r,k='255,247,215',o=.75)=>{const g=x.createRadialGradient(a,b,10,a,b,r);g.addColorStop(0,`rgba(${k},${o})`);g.addColorStop(1,`rgba(${k},0)`);x.fillStyle=g;x.fillRect(a-r,b-r,2*r,2*r)};
const etiket=(px,py,m,l,p=50,f=MER,z=KREM)=>{const e=asma(l/.32,1.1);if(e<=0)return;grup(px,py,.05*son_(l-.2,12,3.5),e,()=>{x.font=F(900,p);const w=x.measureText(m).width+48;rr(-w/2,-p*.8,w,p*1.6,p*.32,f);met(m,0,3,p,z)})};
const toz=(px,l,n=10,k=KREM)=>{if(l<=0||l>.7)return;for(let i=0;i<n;i++){const s=i%2?1:-1;x.globalAlpha=(1-l/.7)*.85;da(px+s*(30+eo(l/.6)*(50+90*rnd(i))),YR-8-34*rnd(i+4)*eo(l/.5),8+20*rnd(i+8)*eo(l/.4),k)}x.globalAlpha=1};
// ---------- jetonun yolu
const VR=2.1,IN=3.3,S1=P+165,S2=2*P+350,S3=3*P+175,S4=4*P+240;
const jX=egri([[IN,S1],[6.35,S1],[6.6,S1-26],[8.0,S2],[10.75,S2],[10.95,S2-24],[12.15,S3],[14.75,S3],[14.95,S3-24],[16.3,S4],[21,S4]]);
const jR=egri([[IN,64],[7.3,64],[8.15,205],[10.6,205],[11.3,64],[15.5,64],[16.45,140]]);
const jx=t=>t<VR?938:t<IN?mix(938,S1,(t-VR)/(IN-VR)):jX(t);
const ped=t=>18*eo((t-IN)/.12)*(1-eio((t-6.5)/.3));
function jy(t,r){if(t<VR)return YR-22-r;if(t<IN){const u=(t-VR)/(IN-VR);return mix(YR-22-r,YR-44-r,u)-4*430*u*(1-u)}
 const s=eio((t-6.62)/.2);return mix(YR-44+ped(t),YR,s)-r-(t<4.4?Math.abs(son_(t-IN,11,5))*50:0)}
const kam=egri([[2.2,0],[3.25,P],[6.75,P],[7.75,2*P],[10.95,2*P],[11.95,3*P],[15.0,3*P],[16.05,4*P],[21,4*P+26]]);
// ---------- 0: domino
const DX=[184,292,400,508],DH=250,DW=62,D0=[.55,.86,1.17,1.48];
function domino(t){isik(480,640,560);
 // pencere
 rr(690,400,300,270,18,KREM);rr(708,418,264,234,8,'#5FB4E0');da(905,480,34,HAR);po([[708,652],[708,590],[790,530],[870,600],[930,560],[972,600],[972,652]],'#3E8FC2');di(833,418,12,234,KREM);
 // rampa
 po([[-160,520],[-40,520],[100,YR],[-160,YR]],KOY);ciz(-160,520,-40,520,14,HAR);ciz(-42,520,100,YR,14,HAR);
 const r=88,q=cl((t+.42)/.97),u=q*q,cx=mix(40,DX[0]-r-4,u)-26*son_(t-.56,7,3)*(t>.55),rx=cx;
 const cy=Math.min(YR-r,YR-r-mix(400,0,cl(u*1.1)));golge(rx,60);jeton(cx,cy,r,(cx-90)/r);
 // taşlar (sağ alt köşe çevresinde devrilir)
 for(let i=3;i>=0;i--){const l=t-D0[i],a=l>0?(i==3?1.18:1.0)*cl(l/.62)**2-.035*Math.max(0,son_(l-.62,20,6)):0,k=[MER,'#4C5FD0',TUR,'#7A4FC0'][i];golge(DX[i]+DW/2+a*90,34+a*70,.16);
  x.save();x.translate(DX[i]+DW,YR);x.rotate(a);rr(-DW,-DH,DW,DH,14,rk(k,'#000000',.25));rr(-DW,-DH,DW-12,DH,14,k);
  if(i==0){x.save();x.translate(-DW/2-6,-DH/2);x.rotate(-1.5708);met('ASGARİ',0,-11,27,KREM);met('ÜCRET',0,16,27,KREM);x.restore()}else{met('?',-DW/2-6,-DH/2+4,76,KREM)}x.restore()}
 // tahterevalli
 const b=mix(-.26,.2,eo((t-VR+.06)/.12))+.12*son_(t-VR-.08,18,4);grup(846,YR-44,-b*-1,1,()=>{rr(-125,-9,250,18,9,HAR);rr(-128,-22,70,16,8,MER)});po([[846,YR-48],[884,YR],[808,YR]],LAC);
 // şaşıran kişi: çayını yudumlarken geri çekilir
 const s=eo((t-VR)/.18),h=34*Math.max(0,Math.sin(cl((t-VR)/.4)*3.1416)),b2=eio((t-1.0)/.4);golge(1015,46);
 kisi(1015+10*s,YR-h,1.28,{ust:'#F08A3C',pan:LAC,yon:-1,sac:'#5A3420',uzunsac:1,cok:.1*b2*(1-s),egim:-.12*s+.05*b2*(1-s),on:[mix(.55,2.3,s),mix(2.0,2.75,s)],ar:[mix(-.1,-2.2,s),mix(.15,-2.7,s)]});
 if(t>VR)toz(780,t-VR,10)}
// ---------- 1: para sütunları yerden yükselir (her jeton ~1.000 lira)
const JH=12.8;
function sutun(px,n,w,i0){x.save();x.beginPath();x.rect(px-w,0,2*w,YR+8);x.clip();const N=Math.ceil(n)+1;for(let i=N;i>=0;i--){const y=YR-(n-i)*JH,o=(rnd(i*3+i0)-.5)*8;if(y>YR+30)continue;const b=i%2;x.fillStyle=b?'#D88E1B':'#E9A227';x.fillRect(px-w/2+o,y,w,JH);x.beginPath();x.ellipse(px+o,y+JH,w/2,w*.075,0,0,7);x.fill();for(let q=-3;q<=3;q++)di(px+o+q*w*.135-2,y+4,4,JH-3,'#B06F10');
  if(i==0||1){x.fillStyle=i==0?HAR:'#F6B53A';x.beginPath();x.ellipse(px+o,y,w/2,w*.075,0,0,7);x.fill()}}x.restore();
 x.fillStyle=LAC;x.beginPath();x.ellipse(px,YR+8,w*.62,10,0,0,3.1416);x.fill()}
function issizlik(t){const l=t-IN,O=P;isik(O+520,640,560);
 rr(O+390,372,420,92,18,LAC);met('İŞSİZLİK MAAŞI',O+600,420,50,HAR);
 const k=eio((l-.08)/1.25),n=mix(13,17.3,k)+.5*son_(l-1.3,12,4),k2=eio((l-.75)/1.35),m=mix(-1,34.3,k2)+.6*son_(l-2.05,11,4);
 // hortum ve pedal
 const pd=ped(t);x.beginPath();x.moveTo(O+230,YR-16);x.bezierCurveTo(O+280,YR-90,O+320,YR+10,O+390,YR-10);x.lineWidth=16;x.strokeStyle=MER;x.stroke();rr(O+75,YR-16,190,18,8,LAC);rr(O+80,YR-44+pd,176,16,8,MER);for(const q of[110,210])di(O+q,YR-30+pd,12,16-pd*.8,KOY);
 if(m>0)sutun(O+850,m,190,9);sutun(O+480,n,190,2);
 const y=YR-n*JH,se=eio((l-1.25)/.3)*(1-eio((l-2.3)/.4)),zz=se*Math.abs(Math.sin((l-1.25)*6))*20;
 kisi(O+455,y+4-zz,.95,{ust:TUR,pan:'#59407F',sac:'#2B1A18',cok:.25*(1-k)*eio(l/.2)+.05,on:[mix(.2,2.4,se),mix(.5,2.8,se)],ar:[mix(-.15,-2.4,se),mix(.1,-2.8,se)]});
 rr(O+380,YR-140,200,46,12,KREM);met('EN DÜŞÜK',O+480,YR-116,34,LAC);const g=l>1.15;
 g?etiket(O+480,YR-62,'17.000+ ₺',l-1.15,44):etiket(O+480,YR-62,'yaklaşık 13.000 ₺',9,34,KOY);
 if(k2>.55){x.globalAlpha=cl((k2-.55)*5);rr(O+737,YR-140,226,46,12,KREM);met('EN YÜKSEK',O+850,YR-116,34,LAC);x.globalAlpha=1}etiket(O+850,YR-62,'34.000+ ₺',l-2.05,44)}
// ---------- 2: %30'luk dilim
const kes_=9.05;
function staj(t){const O=2*P,l=t-kes_;isik(S2,690,480);
 rr(O+610,372,400,150,18,KREM);rr(O+610,372,400,150,18,null,LAC,8);met('STAJ ÜCRETİ',O+810,420,48,LAC);met("%30'unu alanlar",O+810,482,40,MER,800);
 met('NET ASGARİ ÜCRET',S2,YR-478,42,LAC)}
function stajOn(t){const O=2*P,l=t-kes_,r=jR(t);
 // kesici tekerlek: dilimin iki kenarını çizer
 const cx=S2,cy=YR-205,ucu=(a,k)=>[cx+Math.cos(a)*205*1.12*k,cy+Math.sin(a)*205*1.12*k],a0=DIL[0],a1=DIL[1];
 const p1=eio((l+.62)/.3),p2=eio((l+.3)/.3);if(l>-.75&&l<.02){for(const[a,p,g]of[[a0,1-p1,l>-.62],[a1,p2,l>-.3]])if(g){const s=ucu(a,a==a0?1:0),e=ucu(a,p);ciz(s[0],s[1],e[0],e[1],9,KREM)}}
 if(l>-.95&&l<.5){const w=l<-.31?ucu(a0,1-p1):ucu(a1,p2),g=eo((l+.95)/.25)*(1-eio((l-.02)/.3));x.globalAlpha=g;ciz(w[0],w[1],w[0]+90,w[1]-150,16,MER);da(w[0],w[1],38,'#DDE3F7');da(w[0],w[1],10,LAC);x.globalAlpha=1}
 // stajyer
 const u=eio((l-.12)/.75),al=l>.8,h=al?Math.abs(Math.sin((l-.85)*6))*18*(1-cl((l-1.5)/.4)):0,ix=O+905;golge(ix,50);
 kisi(ix,YR-h,1.17,{ust:'#4C5FD0',pan:'#59407F',yon:-1,uzunsac:1,sac:'#2B1A18',kart:HAR,cok:.12*(1-u)+.3*Math.max(0,son_(l-.86,10,6)),on:[mix(.9,1.5,u),mix(1.3,1.9,u)],ar:[mix(.7,1.35,u),mix(1.1,1.8,u)],egim:.05*(1-u)});
 if(l>0){const kay=eo(l/.22)*26,m=(a0+a1)/2,sx=mix(cx+Math.cos(m)*kay,O+700,u),sy=mix(cy+Math.sin(m)*kay,YR-212,u)-40*Math.sin(u*3.1416)-h;
  grup(sx,sy,mix(0,-.33,u)+.08*son_(l-.86,12,4),mix(1,.62,u),()=>{x.save();x.translate(9,9);dilimYol(205,a0,a1);x.fillStyle='#A9650F';x.fill();x.restore();x.save();dilimYol(205,a0,a1);x.clip();yuz(205);x.restore();met('%30',Math.cos(m)*118,Math.sin(m)*118,66,'#7A4506')});
  etiket(O+810,584,'10.900+ ₺',l-.95,56)}}
// ---------- 3: gün yaprağı
function askerlik(t){const O=3*P,l=t-12.15,bx=O+578,by=640;isik(bx,by,520);
 // askı: bere ve çanta kayışı
 rr(O+850,392,200,18,9,'#8A5A3A');da(O+905,412,9,LAC);x.fillStyle='#5E7A3A';x.beginPath();x.ellipse(O+908,440,56,26,-.12,0,7);x.fill();rr(O+862,446,88,14,7,'#46602A');
 // takvim bloğu
 rr(bx-232,by-226,464,476,26,LAC);for(let i=3;i>0;i--)rr(bx-206+i*3,by-140+i*5,412,364,12,rk(KREM,'#9AA3D6',.18*i));
 rr(bx-206,by-140,412,364,12,KREM);met('ASKERLİK GÜNÜ',bx,by-184,45,HAR);
 met('1 GÜN',bx,by-82,54,LAC);met('en az',bx,by-20,44,MER,800);met('644 ₺',bx,by+82,122*(1+.06*son_(l-.75,12,4)),MER);met('en düşük bedel',bx,by+184,42,LAC,700);
 for(const s of[-120,120])rr(bx+s-10,by-266,20,48,8,HAR);
 // kopan yaprak
 const u=cl((l-.12)/.35),v=cl((l-.42)/.95);if(v<1){const dx=-330*eio(v),dy=-60*Math.sin(v*3.1)+560*v*v;x.save();x.translate(bx-206+dx,by-140+dy);x.rotate(.10*u*u+1.0*v+.12*Math.sin(v*9));x.scale(1-.25*v,1-.25*v);rr(0,0,412,364,12,'#FFFFFF');rr(0,0,412,364,12,null,'#C9CFEC',3);met('1',206,140,250,LAC);met('GÜN',206,300,80,LAC);x.restore()}
 // ödeme kolu: jeton itince iner
 const it=eo((l+.02)/.14)*(1-eio((l-2.55)/.3));grup(O+262,YR,mix(-.12,.32,it)+.1*son_(l-.1,16,5),1,()=>{di(-8,-150,16,150,LAC);da(0,-156,24,MER)});rr(O+230,YR-26,64,28,8,LAC);
 // sivil kişi ve asker çantası
 const s=eio((l-.7)/.35),ix=O+945;golge(ix,55);rr(ix-105,YR-146,74,148,26,'#5E7A3A');rr(ix-105,YR-112,74,12,3,'#46602A');rr(ix-88,YR-170,40,34,12,null,'#46602A',9);
 kisi(ix,YR,1.36,{ust:'#F08A3C',pan:LAC,yon:-1,sac:'#8D8078',egim:.04*s,on:[mix(.2,1.9,s),mix(.4,2.35,s)],ar:[-.1,.25],cok:.05+.2*Math.max(0,son_(l-.5,9,5))})}
// ---------- 4: sağlık primi, doktor jetonu dinler
function saglik(t){const O=4*P,l=t-16.3,mx=O+505,my=385,mw=505,mh=250;isik(S4,800,420);isik(mx+mw/2,my+mh/2,480,'255,247,235',.6);
 rr(mx-14,my-14,mw+28,mh+28,30,KREM);rr(mx,my,mw,mh,18,LAC);di(mx+mw/2-14,my+mh+14,28,60,KREM);
 met('SAĞLIK PRİMİ',mx+mw/2,my+48,46,HAR);
 // nabız çizgisi
 x.save();x.beginPath();x.rect(mx+16,my,mw-32,mh);x.clip();const a=cl((l-.35)/.3),nb=p=>{p=((p%1)+1)%1;return p>.4&&p<.46?-(p-.4)*700:p>=.46&&p<.54?-42+(p-.46)*950:p>=.54&&p<.6?34-(p-.54)*567:0};
 x.beginPath();const bas=mx+16+((l*300)%(mw-32));for(let q=0;q<=mw-32;q+=3){const X_=mx+16+q,y=my+112+a*nb(q/235);q?x.lineTo(X_,y):x.moveTo(X_,y)}x.lineWidth=8;x.lineJoin='round';x.strokeStyle='#5BE0C2';x.stroke();if(l>.3)di(bas,my+72,38,84,LAC),da(bas,my+112,8,KREM);x.restore();
 const g=l-.95;if(g>0){const e=asma(g/.35,1);grup(mx+mw/2-42,my+194,0,e,()=>met('2.500+ ₺',0,0,80,KREM));x.globalAlpha=cl((g-.2)/.2);met('/ ay',mx+mw-58,my+200,42,HAR,800);x.globalAlpha=1}
 // kalp
 const kv=1+.10*Math.max(0,Math.sin(t*7.5))**6;grup(O+215,500,0,kv*1.25,()=>{x.beginPath();x.moveTo(0,62);x.bezierCurveTo(-95,-10,-62,-78,0,-36);x.bezierCurveTo(62,-78,95,-10,0,62);x.fillStyle=MER;x.fill();rr(-40,-34,20,30,10,'rgba(255,255,255,.4)')})}
function saglikOn(t){const O=4*P,l=t-16.3,d=eio((l-.05)/.4),ix=O+610;golge(ix,55);golge(O+905,50);
 // doktor ve dinleme aleti
 let el=[0,0];const e2=Math.sin(l*2.4)*.02;kisi(ix,YR,1.4,{ust:'#FFFFFF',uzun:1,pan:TUR,yon:-1,sac:'#5A3420',uzunsac:1,egim:mix(.0,.16,d)+e2,cok:.18*d,on:[mix(.3,1.25,d),mix(1.0,1.5,d)],ar:[mix(-.1,-.3,d),mix(.2,.5,d)],el:e=>{el=e}});
 const px=mix(ix-70,S4+100,d),py=mix(YR-120,YR-165,d)+4*son_(l-.45,14,4);x.beginPath();x.moveTo(ix-34,YR-262);x.bezierCurveTo(ix-60,YR-130,px+90,py+110,px+12,py);x.lineWidth=9;x.strokeStyle=LAC;x.stroke();da(px,py,30,LAC);da(px,py,19,'#C9D2F5');
 if(l>.45)for(let i=0;i<2;i++){const q=((l-.45)*1.1+i*.5)%1;x.globalAlpha=(1-q)*.7;x.beginPath();x.arc(px,py,30+60*q,0,7);x.lineWidth=6;x.strokeStyle=KREM;x.stroke()}x.globalAlpha=1;
 const b=eio((l-1.0)/.4);kisi(O+905,YR,1.32,{ust:'#7A4FC0',pan:LAC,yon:-1,sac:'#8D8078',on:[mix(.2,.9,b),mix(.4,2.75,b)],ar:[-.1,.15],egim:-.07*b})}
// ---------- dünya
const DV=[['#A9DDF3','#9AD3EC'],['#FFC9A3','#FBBD92'],['#A8E2CB','#99D8BE'],['#F3DDA0','#ECD28C'],['#D9C6F5','#CCB6EE']];
function sahne(t){const C=kam(t);x.save();x.translate(-C,0);
 for(let i=0;i<5;i++){const O=i*P;if(Math.abs(O-C)>1500)continue;const a=O-60,b=O+P-60;po([[i?a+40:a-400,0],[b+40,0],[b-40,YR],[i?a-40:a-400,YR]],DV[i][0]);x.save();x.beginPath();x.moveTo(i?a+40:a-400,0);x.lineTo(b+400*(i==4)+40,0);x.lineTo(b+400*(i==4)-40,YR);x.lineTo(i?a-40:a-400,YR);x.clip();for(let q=0;q<9;q++)di(O-40+q*140,0,64,YR,DV[i][1]);if(i==4)di(b-40,0,400,YR,DV[4][0]);x.restore()}
 const g=i=>Math.abs(i*P-C)<1190;
 di(C-10,YR,1100,120,KOY);di(C-10,YR,1100,12,HAR);for(let q=Math.floor(C/180);q<C/180+7;q++)ciz(q*180,YR+12,q*180-34,YR+90,5,LAC);
 if(g(0))domino(t);if(g(1))issizlik(t);if(g(2))staj(t);if(g(3))askerlik(t);if(g(4))saglik(t);
 // jeton (fırlarken iz bırakır)
 const r=t<VR?62:jR(t),px=jx(t),py=jy(t,r);if(t>VR&&t<IN+.1)for(let i=1;i<7;i++){const q=t-i*.045;if(q<VR)break;x.globalAlpha=.32*(1-i/7);da(jx(q),jy(q,62),62*(1-i*.09),KREM)}x.globalAlpha=1;
 if(t>VR+.05&&t<IN+.05||py<YR-r-60?0:1)golge(px,r*.8);
 const l=t-kes_,gap=l>0?1-eio((t-10.45)/.3):0,rot=t<VR?0:t<IN?(t-VR)*5.236:(px-S1)/90,dur=t>7.9&&t<10.8;
 const rS=Math.round((S2-S1)/90/6.2832)*6.2832/((S2-S1)/90),kr=t<IN?rot:t<8?(px-S1)/90*rS:t<12.2?(px-S2)/90:t<14.8?(S3-S2)/90:(px-S4)/90*1;
 jeton(px,py,r,t>=8&&t<10.6?0:kr,gap);if(t>IN)toz(S1,t-IN,8);
 if(g(2))stajOn(t);if(g(4))saglikOn(t);x.restore()}
var SAHNE={kategori:'EKONOMİ',kaynak:'Habertürk, NTV, CNN Türk',kes:K,ciz:sahne,
 yazi:[{b:'Asgari ücretli değilsen de hesabın değişiyor.',v:['hesabın','değişiyor.']},
 {b:'En düşük işsizlik maaşı 17\u00a0bin lirayı geçiyor',v:['17\u00a0bin'],a:'Şu an yaklaşık 13 bin lira. En yükseği de 34 bin liranın üzerine çıkıyor.'},
 {b:'Bazı stajyerlere 10 bin 900 liradan fazla',v:['10','bin','900'],a:"Net asgari ücretin yüzde 30'unu alanlar için. Yüzde 15 alanlar da var."},
 {b:'Askerlik borçlanmasında bir gün en az 644 lira',v:['644','lira'],a:'Bu, bir gün için en düşük bedel. Gün sayısı arttıkça toplam da artıyor.'},
 {b:'Sağlık primi ayda 2\u00a0bin\u00a0500 lirayı geçiyor',v:['2\u00a0bin\u00a0500'],a:"Genel sağlık sigortasının aylık primi. Yeni tutarlar 1 Ocak 2027'de başlıyor."}],
 kapanis(l){const e=asma((l-.22)/.4,.7),r=150;jeton(mix(1300,850,e),1240,r,-1.5*(1-e)+.1*Math.sin(l*4));const h=Math.abs(Math.sin(l*5))*16;kisi(850,1094+700*(1-e)-h,1.25,{ust:TUR,pan:LAC,on:[2.35,2.9],ar:[-2.35,-2.9],cok:.05})}};
