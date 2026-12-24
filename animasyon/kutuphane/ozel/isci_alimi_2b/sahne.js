// Sağlık Bakanlığı işçi alımı (22 Aralık 2026). Dünya piksel cinsinden, x sağa, y aşağı; kamera sağa kayar. Çatı: animasyon/2b/ortak.js
LAC='#0F3B45';KREM='#FFF8EA';MER='#D93A63';HAR='#FFC94A';TUR='#2FA08F';KOY='#17505C';
const K=[0,3.0,7.2,10.9,14.6,18.2,19.7],YER=965,NANE='#CDEBDD',NAN2='#A9D8C6',TEN='#E9B48E';
const rr=(a,b,w,h,r,f,s,lw)=>{x.beginPath();x.roundRect(a,b,w,h,r);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw;x.stroke()}};
const met=(m,a,b,p,f,w=900,h='center')=>{x.font=F(w,p);x.fillStyle=f;x.textAlign=h;x.textBaseline='middle';x.fillText(m,a,b);x.textAlign='left';x.textBaseline='alphabetic'};
const grup=(a,b,r,s,f)=>{x.save();x.translate(a,b);x.rotate(r);x.scale(s,s);f();x.restore()};
const uzuv=(a,b,a1,l1,a2,l2,w,k)=>{const c1=a+Math.sin(a1)*l1,d1=b+Math.cos(a1)*l1,c2=c1+Math.sin(a2)*l2,d2=d1+Math.cos(a2)*l2;x.beginPath();x.moveTo(a,b);x.lineTo(c1,d1);x.lineTo(c2,d2);x.lineCap=x.lineJoin='round';x.lineWidth=w;x.strokeStyle=k;x.stroke();x.lineCap='butt';return[c2,d2]};
// yüzsüz figür: ayak (0,0), boy ~235. faz+adim yürüyüş, cok çökme, on/ar kol açıları [omuz, dirsek] (0 aşağı, +pi/2 ileri, pi yukarı)
function kisi(px,py,s,o){x.save();x.translate(px,py);x.scale(s*(o.yon||1),s);const f=o.faz||0,A=o.adim||0,c_=o.cok||0,ust=o.ust||MER,pan=o.pan||KOY,egim=o.egim||0;
 const kal=-98+c_*34-Math.abs(Math.sin(f))*7*A;
 const bac=(q,k)=>{const a=.62*A*Math.sin(q)+c_*.95,b=a-(Math.max(0,Math.cos(q))*1.15*A+c_*1.7);const e=uzuv(0,kal,a,48,b,46,21,k);x.save();x.translate(e[0],e[1]);x.rotate(-b*.35);rr(-9,-7,33,14,7,o.ayak||LAC);x.restore()};
 bac(f+3.1416,rk(typeof pan=='string'&&pan[0]=='#'?pan:KOY,'#000000',.22));bac(f,pan);
 x.translate(0,kal);x.rotate(egim);const S=.95*A*Math.sin(f),ar=o.ar||[S,S+.7*A+.1],on=o.on||[-S,-S+.7*A+.1];
 uzuv(-2,-72,ar[0],38,ar[1],36,17,rk(ust,'#000000',.2));
 rr(-25,-88,50,96,20,ust);if(o.onluk){rr(-14,-60,39,66,8,o.onluk)}if(o.yelek){di(-25,-46,50,9,o.yelek)}
 rr(-8,-104,17,24,6,rk(TEN,'#000000',.12));da(2,-122,24,TEN);x.save();x.beginPath();x.arc(2,-122,25,0,7);x.clip();x.fillStyle=o.sac||'#3B2A2A';x.beginPath();x.moveTo(-30,-105);x.lineTo(-10,-106);x.lineTo(-6,-128);x.lineTo(30,-134);x.lineTo(30,-150);x.lineTo(-30,-150);x.fill();x.restore();
 if(o.kep){x.beginPath();x.arc(2,-128,26,3.1416,0);x.fillStyle=o.kep;x.fill();rr(14,-133,30,8,4,o.kep)}
 if(o.topuz)da(-20,-140,11,o.sac||'#3B2A2A');
 const e=uzuv(0,-72,on[0],38,on[1],36,17,rk(ust,'#FFFFFF',.10));da(e[0],e[1],9.5,TEN);if(o.el)o.el(e);x.restore()}
// ---------- kamera
let CX=0,T_=0;
const gec=(t,k)=>eio((t-(k-.42))/.95);
const kam=t=>{CX=1240*gec(t,K[1])+1240*gec(t,K[2])+1240*gec(t,K[3])+14*Math.sin(t*.5)};
// ---------- takvim yaprağı: (0,0) üst orta
function yaprak(n,w,h,vur){rr(-w/2,0,w,h,14,KREM);x.save();x.beginPath();x.roundRect(-w/2,0,w,h,14);x.clip();di(-w/2,0,w,h*.22,vur?MER:TUR);x.restore();met('ARALIK',0,h*.118,h*.135,KREM,800);met(''+n,0,h*.63,h*.6,vur?MER:LAC)}
const KOP=[.42,.72,.98,1.2,1.4,1.6];     // 22..27'nin kopma anları
function takvim(t){const px=690,py=430,w=440,h=430;
 for(const s of[-1,1])di(px+s*150-10,py-10,20,YER-py+10,'#6F8F95');rr(px-w/2-24,py-34,w+48,h+58,22,LAC);
 const a28=t>1.75?(.05+.30*eio((t-1.75)/1.0))*(1+.35*Math.sin(t*15))*1+.12*Math.sin(t*23)*eio((t-1.9)/.6):0;
 if(t>1.7){x.globalAlpha=.42;grup(px,py,0,1,()=>yaprak(29,w,h));x.globalAlpha=1}
 let i=0;while(i<6&&t>=KOP[i])i++;                                     // sıradaki yaprak
 if(i<6)grup(px,py,0,1,()=>yaprak(23+i>27?28:23+i,w,h,23+i==28));
 const son28=i==6;if(son28){x.save();x.translate(px-w/2,py);x.rotate(Math.max(0,a28)*.62);x.transform(1,.02*Math.sin(t*19),0,1,0,0);x.translate(w/2,0);yaprak(28,w,h,1);x.restore()}
 else{const l=cl((t-(KOP[i]-.13))/.13);x.save();x.translate(px-w/2,py);x.rotate(.10*ei(l));x.translate(w/2,0);yaprak(22+i,w,h);x.restore()}
 for(let q=0;q<4;q++)rr(px-165+q*110-8,py-50,16,40,8,'#D7DEDC');
 for(let j=0;j<6;j++){const q=t-KOP[j];if(q<0||q>1.5)continue;const u=eo(q/1.5);grup(px-60+q*q*330+240*u,py+60-330*u*(.7+.4*rnd(j))+q*q*150+40*Math.sin(q*7+j),(.5+1.3*rnd(j+3))*q*1.9,1-.5*u,()=>{x.transform(1,0,.25*Math.sin(q*9),Math.cos(q*5)*.75+.05,0,0);x.translate(0,-h/2);yaprak(22+j,w,h)})}}
function kosan(t){ // kancada koşup 28'e uzanır
 const g=eo(t/2.15),px=-150+505*(1-(1-cl(t/2.1))**1.7),kos=1-eio((t-1.85)/.3),cok=eio((t-1.95)/.24)*(1-eio((t-2.2)/.12)),zi=t>2.24?Math.max(0,1-((t-2.72)/.48)**2):0,uz=eio((t-2.12)/.3);
 kisi(px+40*uz,YER-105*zi,1.42,{faz:t*12.5,adim:kos+.35*zi,cok:cok*.8+.12*zi,egim:.2*kos+.05,ust:MER,on:uz>0?[mix(.4,2.55,uz),mix(1,2.75,uz)]:0,ar:uz>0?[mix(-.4,2.2,uz),mix(.3,2.6,uz)]:0});
 if(kos>.3)for(let i=0;i<3;i++){const q=(t*3+i/3)%1;x.globalAlpha=.5*(1-q);da(px-40-q*70,YER-6-q*18,8+14*q,KREM)}x.globalAlpha=1}
// ---------- arka plan
function gok(){const g=x.createLinearGradient(0,330,0,YER);g.addColorStop(0,'#8FD0DC');g.addColorStop(1,'#FCE9CB');x.fillStyle=g;x.fillRect(0,0,W,PAN);da(170-CX*.08,470,62,'#FFF3D2');
 for(let i=0;i<7;i++){const a=((rnd(i)*2400+i*330-CX*.22+T_*14)%2600+2600)%2600-300,b=380+rnd(i*4)*170;x.fillStyle='rgba(255,248,234,.85)';x.beginPath();x.roundRect(a,b,210,34,17);x.roundRect(a+45,b-26,110,52,26);x.fill()}
 for(let i=0;i<16;i++){const a=i*170-CX*.35-60,h=120+rnd(i*7)*150;di(a,YER-h,150,h,i%2?'#A5CFCB':'#B7DAD2');for(let r=0;r<3;r++)for(let q=0;q<3;q++)di(a+24+q*40,YER-h+24+r*42,20,22,'#D9ECE3')}}
const agac=(a,s)=>{di(a-8*s,YER-110*s,16*s,110*s,'#7A5B4A');da(a,YER-160*s,66*s,TUR);da(a-34*s,YER-120*s,44*s,'#268A7C');da(a+36*s,YER-126*s,46*s,'#3BB09D')};
function zemin(){di(-300,YER,2700,120,'#5E8C8F');di(-300,YER,2700,12,'#DCE7DF')}
// ---------- hastane dışı
function hane(r,px,py,w,h,p){x.save();x.beginPath();x.rect(px,py,w,h);x.clip();const k=Math.floor(r),d=r-k;for(const[q,o]of[[k,0],[k+1,1]])met(''+((q%10)+10)%10,px+w/2,py+h/2+(o-d)*h+4,p,HAR);x.restore()}
function hastane(t){const l=t-K[1],a=1290,w=980;di(a,600,w,YER-600,KREM);di(a,600,w,16,NAN2);di(a+w-60,616,60,YER-616,'#EBDFC8');
 for(let r=0;r<2;r++)for(let q=0;q<8;q++){if(q>2&&q<5)continue;const z=eo((l-.15-rnd(r*8+q)*1.7)/.2);rr(a+44+q*116,646+r*112,78,74,8,rk('#8DB9BE','#FFD873',z));di(a+81+q*116,646+r*112,5,74,KREM)}
 // kapı
 const kx_=a+w/2-18,ac=eio((l-.5)/.6)*78;di(kx_-125,752,250,YER-752,LAC);di(kx_-90,780,180,YER-780,'#FFE3A0');x.save();x.beginPath();x.rect(kx_-90,780,180,YER-780);x.clip();for(const s of[-1,1])di(kx_+(s<0?-90:0)+s*ac,780,90,YER-780,'rgba(111,184,190,.92)');x.restore();rr(kx_-150,694,300,50,10,TUR);met('HASTANE',kx_,720,36,KREM,800);
 // çatı tabelası
 for(const q of[230,w-250])di(a+q,560,16,44,'#6F8F95');rr(a+95,372,w-210,198,22,LAC);
 const N=[8,9,3,9],e=eio((l+.15)/2.2),D=150,x0=a+95+(w-210)/2-(4*D+44)/2;for(let i=0;i<4;i++){const r=N[i]*1+(i?10*i:0),px=x0+i*D+(i?44:0),v=r*eo((l+.1-i*.12)/(1.5+i*.28));rr(px+5,390,D-10,162,14,'#0A2C34');hane(v,px+5,390,D-10,162,176)}
 da(x0+D+22,530,13,HAR)}
function kuyruk(t){const l=t-K[1],kx_=1762;const R=[MER,TUR,'#F08A4B','#5B6BB5','#C9A227'];
 for(let i=0;i<7;i++){const s=i%2?-1:1,q=l+.5-i*.42,yol=430+0*i,u=q*215,px=kx_-s*(560-Math.min(560,u)),kal=cl((560-u)/60);if(u>640||u<-200)continue;const ic=cl((u-560)/80);x.globalAlpha=1-ic;kisi(px,YER+14-8*cl((u-430)/130),1.0-.08*cl((u-430)/130)-.1*ic,{yon:s,faz:t*8.4+i*2,adim:.8,ust:R[i%5],topuz:i%3==1,sac:i%2?'#5A3A28':'#2B2430',egim:.05})}x.globalAlpha=1}
// ---------- koridor: 2480..3620
function sark(px,l,n,ad,w,renk){const e=asma(l/.5,1.1),y=mix(-260,0,e),r=.10*Math.exp(-Math.max(0,l-.25)*2.6)*Math.sin(l*10);if(l<=0)return;x.save();x.translate(px,350);x.rotate(r);x.translate(0,y);for(const s of[-1,1])ciz(s*w*.32,-60,s*w*.32,52,6,KOY);rr(-w/2,44,w,170,20,renk);met(n,0,110,98,renk==MER?KREM:HAR);met(ad,0,181,32,KREM,800);x.restore()}
function koridor(t){const l=t-K[2],a=2420;di(a,0,2700,YER,NANE);di(a,760,2700,16,NAN2);di(a,776,2700,YER-776,'#BCE1D2');di(a,YER,2700,120,'#EAF3EA');di(a,YER,2700,10,'#8FC3B2');di(a-46,0,60,YER+80,KREM);di(a+6,0,10,YER+80,NAN2);
 // kapı (güvenlik) ve pencere
 rr(3010,640,190,YER-640,10,TUR);rr(3024,654,162,YER-654,6,'#46B5A3');da(3166,820,9,HAR);rr(3066,690,78,96,8,'#DDF3EA');
 // temizlik
 const m=Math.sin(l*5.2),px=2660+l*16;x.fillStyle='rgba(255,255,255,.75)';x.beginPath();x.ellipse(px+70,YER+36,cl(l/1.5)*210,17,0,0,7);x.fill();
 rr(2510,YER-62,74,62,10,HAR);di(2504,YER-66,86,12,'#E0A92C');
 for(let i=0;i<4;i++){const q=(l*.8+i/4)%1;x.globalAlpha=1-q;da(2530+i*14,YER-70-q*70,5+7*rnd(i),'#FFFFFF')}x.globalAlpha=1;
 const ux=px+118+m*62,uy=YER+26,tx=px+34+m*14,ty=YER-255;ciz(tx,ty,ux,uy-8,11,'#A9774D');po([[ux-14,uy-26],[ux+14,uy-26],[ux+46+m*8,uy+8],[ux-46+m*8,uy+8]],KREM);for(let i=-3;i<=3;i++)ciz(ux+i*4,uy-22,ux+i*13+m*8,uy+7,3,NAN2);
 kisi(px-10,YER+18,1.36,{egim:.10+.07*m,ust:'#F08A4B',onluk:KREM,topuz:1,sac:'#4A2E22',on:[.75+.18*m,1.45+.15*m],ar:[1.15+.18*m,2.0+.12*m],cok:.10+.05*m});
 // güvenlik
 kisi(3105,YER+18,1.36,{ust:'#2C4A7C',pan:'#22304F',kep:'#22304F',yelek:HAR,on:[-.35,.9],ar:[-.25,.7],cok:.02+.02*Math.sin(l*3)});
 // klinik destek: yatak iter
 const by=3500-222*eo((l-1.1)/1.6);x.save();x.translate(by,YER+22);for(const q of[-95,95]){da(q,-13,13,LAC);da(q,-13,5,NANE);di(q-4,-70,8,46,'#7C9AA0')}rr(-125,-84,250,18,8,'#7C9AA0');rr(-118,-114,236,32,12,'#FFFFFF');rr(-114,-136,64,28,12,'#CFE4F2');rr(-20,-122,138,42,12,TUR);di(-132,-150,12,86,'#7C9AA0');di(120,-150,12,86,'#7C9AA0');x.restore();
 kisi(by+190,YER+18,1.36,{yon:-1,faz:l*9,adim:.55*(1-eio((l-1.9)/.8)),egim:.12,ust:TUR,pan:TUR,sac:'#2B2430',on:[.95,1.5],ar:[1.0,1.5]});
 sark(2716,l-.05,'7.209','TEMİZLİK',350,MER);sark(3040,l-1.1,'874','GÜVENLİK',270,LAC);sark(3352,l-1.8,'856','KLİNİK DESTEK',290,LAC)}
// ---------- başvuru ekranı: merkez (4260, 650), 780x490
const EX=4260,EY=652;
const imlec=(a,b,s)=>grup(a,b,0,s,()=>po([[0,0],[0,52],[13,41],[22,62],[33,57],[24,37],[41,36]],LAC,KREM,5));
function ikon(n){ // 0 paspas+kova 1 kasket 2 yatak
 if(n==0){ciz(30,-52,-8,28,8,'#A9774D');po([[-18,20],[4,24],[8,48],[-40,48]],NAN2);rr(12,8,46,40,7,HAR);di(8,4,54,8,'#E0A92C')}
 if(n==1){x.beginPath();x.arc(-4,14,42,3.1416,0);x.fillStyle='#2C4A7C';x.fill();rr(-46,8,102,16,8,'#22304F');da(-4,-6,10,HAR)}
 if(n==2){for(const q of[-44,44])da(q,42,9,LAC);rr(-62,14,124,14,6,'#7C9AA0');rr(-58,-6,116,22,8,'#CFE4F2');rr(-12,-12,70,28,8,TUR);di(-66,-30,8,58,'#7C9AA0')}}
function bina(n){const h=[84,104,70][n],w=[92,96,116][n],k=[TUR,'#5B6BB5','#F08A4B'][n];rr(-w/2,48-h,w,h,6,k);for(let r=0;r<(h>90?2:1);r++)for(let q=0;q<3;q++)di(-w/2+13+q*(w-26)/3+2,60-h+r*28,15,17,KREM);di(-11,18,22,30,LAC)}
const kart=(px,py,r,s,sec,f)=>grup(px,py,r,s,()=>{rr(-92,-76,184,152,18,'#FFFFFF',sec>.02?MER:'#C5DDD5',mix(4,10,sec));f()});
function ekran(t){const l=t-K[3],m=t-K[4];
 di(EX-14,EY+240,28,70,KOY);rr(EX-150,YER-22,300,34,10,KOY);rr(EX-414,EY-269,828,538,30,LAC);x.save();x.beginPath();x.roundRect(EX-390,EY-245,780,490,12);x.clip();di(EX-390,EY-245,780,490,'#F1F8F3');x.translate(EX,EY);
 const g=eio((m+.25)/.7);
 x.save();x.translate(-860*g,0);di(-390,-245,780,86,TUR);met('İŞKUR e-şube',-350,-200,46,KREM,900,'left');
 for(let i=0;i<7;i++){const z=asma((l-.55-i*.17)/.3,1),b=i==6,px=-321+i*107;rr(px-47,-126,94,118,14,'#DCEBE4');if(z>.01){x.save();x.translate(px,-67);x.scale(z,z);rr(-47,-59,94,118,14,b?MER:TUR);x.restore()}met(''+(22+i),px,-76,52,z>.5?KREM:'#8FB5A9');met('ARALIK',px,-34,19,z>.5?KREM:'#8FB5A9',700)}
 const bas=l>2.35?Math.exp(-(l-2.35)*7):0,ok=eo((l-2.4)/.25);grup(40,110,0,1-.09*bas,()=>{rr(-190,-55,380,118,26,'#D99A1C');rr(-190,-63+8*bas,380,112,26,ok>.5?TUR:HAR);if(ok<.5)met('Başvur',0,-5,62,LAC);else{x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(-34,-6);x.lineTo(-10,18);x.lineTo(-10+50*ok,18-48*ok);x.lineWidth=17;x.strokeStyle=KREM;x.stroke();x.lineCap='butt'}});
 if(l>2.35&&l<2.95){x.globalAlpha=1-(l-2.35)/.6;x.beginPath();x.arc(-120,110,30+230*eo((l-2.35)/.6),0,7);x.lineWidth=8;x.strokeStyle=MER;x.stroke();x.globalAlpha=1}x.restore();
 // tek iş yeri, tek meslek
 if(g>0){x.save();x.translate(860*(1-g),0);const s1=eo((m-.95)/.2),s2=eo((m-1.75)/.2),bir=eio((m-2.2)/.55);
  for(let r=0;r<2;r++)for(let i=0;i<3;i++){const sec=r?i==0:i==1,z=r?m-1.8:m-1.0,s=r?s2:s1,p=asma((m-.1-i*.07-r*.1)/.35,.8);if(p<=0)continue;let px=-215+i*215,py=r?104:-92,ro=0;
   if(!sec&&z>0){const q=Math.max(0,z-.08-i*.05);py+=-34*Math.sin(cl(q/.22)*3.14)+q*q*1500;ro=(i-(r?0:1)>0?1:-1)*q*1.5;px+=(i-(r?0:1)>0?1:-1)*q*90}
   if(py>420)continue;if(sec){px=mix(px,-185,bir)}
   kart(px,py,ro,p*(sec?1+.10*bir-.08*Math.sin(cl(z/.25)*3.14):1),sec?s:0,()=>r?ikon(i):bina(i))}
  for(let r=0;r<2;r++){const e=asma((m-2.5-r*.14)/.3,.8);if(e>0){x.save();x.translate(-60,r?104:-92);x.scale(e,e);met('1',0,0,130,MER,900,'left');met(r?'meslek':'iş yeri',88,8,64,LAC,900,'left');x.restore()}}
  const p1=eio((m-.35)/.5),p2=eio((m-1.2)/.45),cik=eio((m-2.1)/.5);imlec(mix(mix(330,20,p1),-190,p2)-500*cik*0,mix(mix(230,-60,p1),130,p2)+260*cik,.95-.14*(Math.exp(-(((m-.95)/.07)**2))+Math.exp(-(((m-1.75)/.07)**2))));x.restore()}
 x.restore()}
function basvuran(t){const l=t-K[3];if(l<-.9||l>5.2)return;const gel=eo((l-.1)/1.6),git=ei((l-2.95)/.9),dok=eio((l-1.95)/.38)*(1-eio((l-2.7)/.3)),y=Math.max(1-eio((l-1.0)/.7),cl((l-2.9)/.2));
 kisi(3640+390*gel-520*git,YER+30,1.2,{yon:l>2.95?-1:1,faz:l*11,adim:.85*y,ust:MER,egim:.06+.05*dok,on:dok>.01?[mix(.1,1.5,dok),mix(.2,1.62,dok)]:0})}
function sahne(t){T_=t;kam(t);const z=1+.42*eio((t-(K[4]-.35))/1.0),cy=mix(EY,695,(z-1)/.42);x.save();
 if(z>1){x.translate(540,cy);x.scale(z,z);x.translate(-540-20*(z-1)/.42*0,-EY)}
 if(CX<2500)gok();x.translate(-CX,0);
 if(CX<2500){zemin();agac(120,1.1);agac(1130,1.25);agac(2340,1.0);if(CX<1230){takvim(t);if(t<3.6)kosan(Math.min(t,3.4))}if(CX>150){hastane(t);kuyruk(t)}}
 if(CX>1300){koridor(t);if(CX>2490||t>K[3]-.5){rr(4740,YER-150,90,150,12,'#F08A4B');for(let i=-2;i<3;i++){x.beginPath();x.ellipse(4785+i*22,YER-200,17,70,i*.35,0,7);x.fillStyle=i%2?TUR:'#268A7C';x.fill()}ekran(t);basvuran(t)}}
 x.restore()}
var SAHNE={kategori:'İŞE YARAR',kaynak:'AA, TRT Haber',kes:K,ciz:sahne,
 yazi:[{b:"İş arıyorsan 28 Aralık'ı kaçırma.",p:87,v:['28',"Aralık'ı"]},
 {b:'Sağlık Bakanlığı 8 bin 939 işçi alacak',v:['8','bin','939'],a:"Sürekli işçi kadroları taşra teşkilatı için. İlan Resmi Gazete'de yayımlandı."},
 {b:"7 bin 209'u temizlik görevlisi",v:['temizlik','görevlisi'],a:'874 silahsız güvenlik görevlisi ve 856 klinik destek elemanı da alınacak.'},
 {b:'Başvuru İŞKUR e-şubede, son gün 28 Aralık',v:['28','Aralık'],a:'Başvurular 22-28 Aralık arasında e-şube üzerinden yapılıyor.'},
 {b:'Tek iş yeri, tek meslek seçebilirsin',v:['Tek','tek'],a:'Birden fazla iş yerine ya da mesleğe başvurulamıyor.'}],
 kapanis(l){const e=asma((l-.3)/.4,.7),h=Math.abs(Math.sin(l*5))*26*(1-cl((l-.9)/.5));x.save();x.translate(800,1436+520*(1-e)-h*.25);kisi(0,0,1.18,{ust:TUR,on:[2.35,2.75],ar:[-2.35,-2.75],cok:.05});x.save();x.translate(12,-452);x.rotate(.05*Math.sin(l*7));yaprak(28,250,200,1);x.restore();x.restore()}};
