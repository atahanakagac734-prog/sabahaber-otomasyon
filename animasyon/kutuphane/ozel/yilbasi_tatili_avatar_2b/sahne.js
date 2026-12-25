// Yılbaşı tatili hafta sonuyla uzuyor (25 Aralık 2026), avatarlı bölünmüş ekranın üst yarısı. Işıklı ipe asılı takvim yaprakları; tek yatay çekim.
// Bütün olaylar söylenen kelimeye bağlıdır: kb('s3',5) = "değil" kelimesinin başladığı an.
LAC='#221B52';KREM='#FFF6E3';MER='#E2353F';HAR='#FFC443';TUR='#1C9C88';MASA='#6E3F33';
const YR=838,SA=1200,UZ=kb('s1',4),G2=kb('s2',0)-.32,CU=kb('s2',2),HS=kb('s2',4),UC=kb('s2',7),G3=kb('s3',0)-.42,YAR=kb('s3',3),DEG=kb('s3',5),G4=kb('s4',0)-.42,OKL=kb('s4',1),ISY=kb('s4',3),TAM=kb('s4',5),G5=kb('s5',0)-.5,G6=kb('s6',0)-.42;
// kameranın bölümü: 0 yılbaşı gecesi, -1 31 Aralık yaprağı, -2 okul ve iş yeri, 1 kapanış
const kam=t=>-eio((t-G3)/.62)-eio((t-G4)/.62)+2*eio((t-G5)/.8)+eio((t-G6)/.62);
const kirp_=(f,g)=>{x.save();x.beginPath();f();x.clip();g();x.restore()};
const golge='rgba(20,12,50,.30)';
// ---------- takvim yaprağı: üst orta (0,0), 300 x 330. o:{ay,g,ad,sol: soluk 0..1, v: gün adı vurgusu 0..1, k: başlık rengi}
function yaprak(o){const k=rk(o.k||MER,'#8B86AE',o.sol||0),m=rk(o.k||MER,'#8B86AE',o.sol||0),z=rk('#FFFFFF','#CFCBE2',o.sol||0);
 rr(-150+9,12,300,330,24,golge);rr(-150,0,300,330,24,z);rr(-150,0,300,80,[24,24,0,0],k);di(-150,72,300,8,rk(o.k||MER,'#2A1040',.35));
 for(const u of[-84,84]){da(u,18,11,'#2A1040');rr(u-6,-20,12,42,6,'#E6E2F5')}
 met(o.ay,0,46,50,KREM);met(o.g,0,168,184,m);
 const v=o.v||0;rr(-128,256,256,60,16,v>.02?rk('#FFFFFF',HAR,v):z);met(o.ad,0,288,o.ad.length>8?44:50,LAC)}
const as=(px,py,r,s,o,e=1)=>{if(e<=0)return;for(const u of[-84,84])ciz(px+u*s*.9,398,px+u*s,py-14*s,4,'rgba(255,240,205,.55)');grup(px,py,r,s*e,()=>yaprak(o))};
// ---------- gökyüzü, kar, evler
function fisek(a,b,R,t0,t,k1,k2,n=26){const l=t-t0;if(l<0||l>1.9)return;const e=eo(l/1.15),s=1-ei(l/1.9);x.save();x.lineCap='round';if(l<.3){x.globalAlpha=1-l/.3;isik(a,b,R*1.1,'255,240,200',.8)}
 for(let i=0;i<n;i++){const u=i*6.2832/n+rnd(i+a)*.12,q=R*(i%2?1:.66)*(.92+.16*rnd(i*3+b)),r1=q*e,r0=q*Math.max(0,e-.24*s-.03),g=l*l*26;x.globalAlpha=s*(l>.9?.55+.45*Math.sin(t*34+i*2):1);ciz(a+Math.cos(u)*r0,b+Math.sin(u)*r0+g*.8,a+Math.cos(u)*r1,b+Math.sin(u)*r1+g,mix(4,8,s),i%2?k1:k2);da(a+Math.cos(u)*r1,b+Math.sin(u)*r1+g,6*s+1,'#FFF8DC')}x.restore()}
const FR=[['#FFC443','#FF6B5E'],['#7FF0D8','#FFFFFF'],['#FF8AC6','#FFC443'],['#9BC4FF','#FFE79A']];
const gosteri=(t,b,P)=>P.forEach(([a,y,R,o,per],i)=>{const q=Math.floor((t-b-o)/per);for(const j of[q-1,q])if(j>=0)fisek(a+(rnd(i*7+j)-.5)*70,y+(rnd(i*5+j*3)-.5)*40,R,b+o+j*per,t,...FR[(i+j)%4])});
function gokyuzu(k){const g=cl(-k-.35),c1=rk('#1A1650','#4E9BE0',g),c2=rk('#4A2C82','#A8D8F4',g),c3=rk('#C65A8E','#FFE9C6',g);x.fillStyle=lg(0,330,0,YR+20,[0,c1],[.6,c2],[1,c3]);x.fillRect(0,300,W,700);
 x.globalAlpha=1-g;for(let i=0;i<46;i++)da((rnd(i)*1300-k*40+1300)%1300-60,392+rnd(i+60)*300,1.4+rnd(i+9)*2.3,'rgba(255,255,255,.85)');x.globalAlpha=1;return g}
function evler(k,g){for(let i=-14;i<18;i++){const a=i*150-k*560+300;if(a<-160||a>1240)continue;const h=70+rnd(i+30)*95;po([[a-70,YR],[a-70,YR-h],[a,YR-h-46],[a+70,YR-h],[a+70,YR]],rk('#2B2166','#8FB4DA',g));po([[a-80,YR-h+4],[a,YR-h-52],[a+80,YR-h+4],[a+64,YR-h+2],[a,YR-h-34],[a-64,YR-h+2]],rk('#B9A8E8','#FFFFFF',g));for(const u of[-34,12])rr(a+u,YR-h+22,24,28,3,rk('#FFC766','#DDEBFA',g))}
 di(0,YR,W,200,rk('#D9CFF5','#F4F8FF',g));di(0,YR,W,6,'#fff')}
function karYag(t,n=40){for(let i=0;i<n;i++){const y=390+((rnd(i)*500+t*(45+45*rnd(i+7)))%500),a=rnd(i+40)*1120-20+Math.sin(t*.9+i)*18;x.globalAlpha=.8;da(a,y,2.2+3.4*rnd(i+3),'#fff')}x.globalAlpha=1}
// ışıklı ip: yapraklar buna asılıdır
function ip(t,k){const y=u=>400+14*Math.sin((u+k*SA)/190);x.beginPath();for(let u=0;u<=1080;u+=20)u?x.lineTo(u,y(u)):x.moveTo(u,y(u));x.lineWidth=5;x.strokeStyle='#1C5B4E';x.stroke();
 for(let i=Math.floor(k*SA/64)-1;i<(k*SA+1160)/64;i++){const a=i*64-k*SA,b=y(a)+14,c_=[HAR,MER,'#49D3BC','#FF8AC6'][((i%4)+4)%4],p=.55+.45*Math.sin(t*4+i*1.7);x.globalAlpha=.42*p;da(a,b,23,c_);x.globalAlpha=1;rr(a-5,b-16,10,10,3,'#1C5B4E');x.beginPath();x.ellipse(a,b+2,9,12,0,0,7);x.fillStyle=rk(c_,'#FFFFFF',.35*p);x.fill()}}
const baslik=(m,y,p,e,f=KREM)=>{if(e<=0)return;grup(540,y,0,e,()=>{x.letterSpacing='-2px';x.lineJoin='round';x.font=F(900,p);x.textAlign='center';x.textBaseline='middle';x.lineWidth=20;x.strokeStyle=LAC;x.strokeText(m,0,0);x.textAlign='left';x.textBaseline='alphabetic';met(m,0,0,p,f);x.letterSpacing='0px'})};
// ---------- 0: 1-2-3 Ocak
function gece(t){const z=eio((t-G2)/.5),haz=.07*Math.sin(cl((t-UZ+.26)/.26)*3.1416),d=asma((t-UZ+.04)/.42,.75),s=mix(1,.68,z)*(1-haz),py=mix(512,506,z),ay=mix(344,300,z);
 isik(540,650,560,'255,205,150',.40);
 const sl=.045*Math.exp(-t*2.2)*Math.cos(t*10)+son_(t-UZ-.2,11,3.2)*.05,sg=son_(t-HS,10,4)*.09;
 const L=[[2,'CUMARTESİ',HS,0],[3,'PAZAR',kb('s2',5),1],[1,'CUMA',0,-1]];
 const kay=[...L];kay.sort((a,b)=>b[3]-a[3]);       // 3 en arkada, 1 en önde
 kay.forEach(([g,ad,an,c_])=>{const sol=c_<0?0:eio((t-G2)/.4)*(1-eo((t-an)/.2)),pop=c_<0?1+.10*Math.max(0,son_(t-CU,8,5)):1+.13*Math.max(0,son_(t-an,9,5));
  if(d<.02&&c_>=0)return;as(540+c_*ay*d,py,sl*(c_||1)+(c_<0?son_(t-CU,10,4)*.08:sg),s*pop,{ay:'OCAK',g:String(g),ad,sol,v:c_<0?eo((t-CU)/.2):eo((t-an)/.2)})});
 // dev kanca yazısı
 const ck=1-eo((t-G2)/.2);if(ck>0){x.globalAlpha=ck;const u=(t-UZ+.04)/.34,e=.86+.14*asma(t/.3,2);if(u<=0)baslik('YILBAŞI TATİLİ',462,112,e);x.globalAlpha=1;uzun(t)}
 // 1 Ocak cuma > 3 gün
 if(t>G2&&t<G5-.1){const e=asma((t-G2-.2)/.28,.8),y=1-eo((t-UC+.1)/.12);if(y>0){x.globalAlpha=y;baslik('1  OCAK  CUMA',457,96,e);x.globalAlpha=1}baslik('3  GÜN  TATİL!',457,108,asma((t-UC+.02)/.28,1.1),HAR);hamak(t)}
 if(t>G5)soru(t)}
// ---------- hamak: 1 ve 3 Ocak yaprağının alt köşelerine bağlı, içinde yüzsüz figür
function hamak(t){const e=asma((t-UC+.08)/.36,1);if(t<UC-.08)return;const sw=Math.sin((t-UC)*2.6)*.035,h=88*e;grup(540,732,sw,1,()=>{const y=u=>h*(1-(u/300)**2);
 for(const s of[-1,1])ciz(s*300,-6,s*214,y(214)-4,5,'#FFE9B8');x.lineCap='round';
 // bacaklar, gövde, kol, baş
 const Q=(a,b,k,f)=>{x.beginPath();for(let i=0;i<=12;i++){const u=mix(a,b,i/12);i?x.lineTo(u,y(u)-k):x.moveTo(u,y(u)-k)}x.lineWidth=36;x.strokeStyle=f;x.stroke()};
 Q(20,150,24,'#2C4C8C');Q(-80,24,28,TUR);ciz(160,y(160)-26,164,y(164)-54,20,'#5A3A2E');
 const bx=-122,by=y(-122)-34;ciz(-70,y(-70)-34,-128,by-12,17,'#167F6F');da(bx,by,26,'#E8AE85');grup(bx,by,-.5,1,()=>{po([[-27,-10],[27,-10],[-8,-58]],MER);rr(-31,-18,62,15,8,'#fff');da(-10,-58,9,'#fff')});
 // kumaş önde
 const P=[];for(let i=0;i<=24;i++){const u=mix(-216,216,i/24);P.push([u,y(u)-16+Math.abs(u/216)**3*10])}for(let i=24;i>=0;i--){const u=mix(-216,216,i/24);P.push([u,y(u)+22*(1-(u/216)**4)])}po(P,HAR);
 kirp_(()=>{P.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath()},()=>{for(let i=-4;i<5;i++)di(i*54-12,-20,24,160,MER)});x.lineCap='butt'})}
// ---------- soru: her günün altında bir seçenek
function soru(t){baslik('SEN NE YAPACAKSIN?',457,88,asma((t-kb('s5',0))/.3,.8),HAR);
 const g=(i)=>asma((t-kb('s5',2+i)+.03)/.28,1.1),w=(i)=>Math.sin(t*2.4+i*1.7)*.035;
 if(g(0)>0)grup(240,846,w(0),g(0),()=>{rr(-20,-104,40,30,8,null,'#5A2C22',8);rr(-58,-84,116,80,14,'#F07A35');di(-34,-84,10,80,'#B9501C');di(24,-84,10,80,'#B9501C');for(const u of[-38,38])da(u,-2,9,'#2A1040')});
 if(g(1)>0)grup(540,846,0,g(1),()=>{x.beginPath();x.ellipse(0,-6,58,11,0,0,7);x.fillStyle='#fff';x.fill();const B=[[-30,-96],[30,-96],[21,-58],[29,-12],[-29,-12],[-21,-58]];po(B,'rgba(255,255,255,.75)');po([[-26,-80],[26,-80],[21,-58],[28,-14],[-28,-14],[-21,-58]],'#C4311F');x.lineCap='round';for(const u of[-14,12]){x.beginPath();for(let i=0;i<=8;i++){const b=-102-i*2.4;x.lineTo(u+Math.sin(i*.9+t*5)*5,b)}x.lineWidth=5;x.strokeStyle='rgba(255,255,255,.8)';x.stroke()}x.lineCap='butt'});
 if(g(2)>0)grup(840,846,w(2),g(2),()=>{da(0,-30,36,'#fff');da(0,-80,25,'#fff');rr(-26,-64,52,11,5,MER);da(-8,-84,3.5,LAC);da(8,-84,3.5,LAC);po([[0,-79],[20,-74],[0,-71]],'#F07A35');rr(-24,-106,48,8,3,LAC);x.lineCap='round';ciz(-32,-44,-60,-62,5,'#6B4238');ciz(32,-44,60,-66,5,'#6B4238');x.lineCap='butt'})}
// ---------- -1: 31 Aralık ikiye ayrılmak ister, birleşir
const ZIG=[[14,-40],[-12,40],[16,95],[-14,150],[14,205],[-12,260],[10,310],[-6,390]];
function otuzbir(t){isik(290,640,430,'255,240,190',.6);const e=eio((t-YAR+.05)/.3)*(1-ei((t-DEG+.1)/.13)),c_=t-DEG-.03,tit=son_(c_,30,7)*6,s=1.13,O={ay:'ARALIK',g:'31',ad:'PERŞEMBE',v:eo(c_/.2)},sl=son_(t-G3-.5,8,2.4)*.05;
 for(const u of[-84,84])ciz(290+u,398,290+u*s,440,4,'rgba(80,50,60,.5)');
 grup(290+tit,452,sl,s*(1+.05*Math.max(0,son_(c_,12,6))),()=>{if(e<.004)yaprak(O);else for(const y of[-1,1]){x.save();x.translate(y*42*e,0);x.rotate(y*.10*e);kirp_(()=>{x.moveTo(y*260,-60);ZIG.forEach(p=>x.lineTo(...p));x.lineTo(y*260,400)},()=>yaprak(O));x.restore()}});
 if(c_>0&&c_<.5)for(let i=0;i<14;i++){const u=i*.4488,q=eo(c_/.5);ciz(290+Math.cos(u)*(210+60*q),640+Math.sin(u)*(210+60*q),290+Math.cos(u)*(225+100*q),640+Math.sin(u)*(225+100*q),9*(1-q),HAR)}
 const b=asma((t-YAR+.05)/.28,.9);if(b>0)grup(776,530,son_(c_,20,6)*.03,b,()=>{rr(-256+7,-66+9,512,136,22,golge);rr(-256,-66,512,136,22,'#fff');met('YARIM GÜN',0,5,88,LAC);const k=eo((t-DEG+.08)/.16);if(k>0){x.lineCap='round';ciz(-236,20,mix(-236,236,k),mix(20,-14,k),15,MER);x.lineCap='butt'}});
 const d=t-DEG;if(d>-.06)grup(776,704,-.05,1+.8*(1-eo((d+.06)/.17)),()=>{x.globalAlpha=eo((d+.06)/.1);rr(-236+7,-82+9,472,164,24,golge);rr(-236,-82,472,164,24,MER,KREM,9);met('DEĞİL!',0,7,130,KREM);x.globalAlpha=1})}
// ---------- -2: okul ve iş yeri, saat tam tur
function levha(m,a,b,e,p=52){if(e<=0)return;grup(a,b,0,e,()=>{x.font=F(900,p);const w=x.measureText(m).width+52;rr(-w/2,-p*.72,w,p*1.44,14,LAC);met(m,0,3,p,KREM)})}
function isgunu(t){isik(540,640,430,'255,246,205',.6);
 grup(222,YR,0,1,()=>{x.fillStyle='rgba(40,50,90,.22)';x.beginPath();x.ellipse(0,4,200,12,0,0,7);x.fill();di(-178,-212,356,212,'#F3B45C');di(120,-212,58,212,'#DE9A45');po([[-194,-206],[194,-206],[160,-250],[-160,-250]],'#C2453C');rr(-162,-258,324,14,7,'#fff');di(-46,-300,92,92,'#F3B45C');po([[-62,-296],[62,-296],[0,-348]],'#C2453C');po([[-32,-322],[32,-322],[0,-350]],'#fff');
  da(0,-256,29,'#7A3B30');const z=Math.sin(t*22)*.5*Math.exp(-Math.max(0,t-OKL)*1.6)*(t>OKL-.05);grup(0,-280,z,1,()=>{po([[-9,6],[9,6],[18,36],[-18,36]],HAR);da(-z*14,39,6,'#A9661B')});
  const k=eo((t-OKL)/.3);for(const a of[-132,-76,76,132])for(const b of[-172,-96]){if(b>-100&&Math.abs(a)<60)continue;rr(a-22,b,44,50,4,'#fff');rr(a-17,b+5,34,40,2,rk('#7E93B8','#FFE27A',k))}
  rr(-42,-104,84,104,6,'#fff');di(-34,-96,68,96,'#5B2F3A');for(const s of[-1,1]){const w=34*(1-.7*k);po([[s*34,-96],[s*34-s*w,-96+6*k],[s*34-s*w,0],[s*34,0]],TUR)}});
 grup(862,YR,0,1,()=>{x.fillStyle='rgba(40,50,90,.22)';x.beginPath();x.ellipse(0,4,172,12,0,0,7);x.fill();di(-144,-352,288,352,'#4668B8');di(92,-352,52,352,'#38549B');rr(-156,-364,312,20,6,'#fff');
  for(let i=0;i<15;i++){const a=-108+(i%5)*54,b=-326+Math.floor(i/5)*76,k=cl((t-ISY+.05-[4,9,1,12,6,0,10,3,14,7,2,11,5,13,8][i]*.03)/.12);rr(a-19,b,38,50,4,rk('#2C4380','#FFE27A',k))}
  rr(-52,-86,104,86,6,'#BFE3F5');di(-3,-86,6,86,'#2C4380')});
 levha('OKUL',222,868-60,asma((t-OKL+.04)/.26,1));levha('İŞ YERİ',862,868-60,asma((t-ISY+.04)/.26,1));
 as(540,430,son_(t-G4-.5,8,2.4)*.05,.66,{ay:'ARALIK',g:'31',ad:'PERŞEMBE',v:1});
 // saat: halka tam doluncaya kadar döner
 const q=eio((t-OKL+.1)/(TAM+.25-OKL)),b=1+.10*Math.max(0,son_(t-TAM-.25,10,5));grup(540,756,0,b*asma((t-G4-.3)/.35,.8)||.001,()=>{da(5,7,88,golge);da(0,0,88,'#fff');x.beginPath();x.arc(0,0,76,-1.5708,-1.5708+6.2832*q);x.lineWidth=17;x.strokeStyle=MER;x.stroke();x.lineCap='round';
  if(q<.985){for(let i=0;i<12;i++)da(Math.sin(i*.5236)*55,-Math.cos(i*.5236)*55,3.5,LAC);const u=q*6.2832;ciz(0,0,Math.sin(u)*44,-Math.cos(u)*44,9,LAC);ciz(0,0,Math.sin(u/12)*28,-Math.cos(u/12)*28,11,LAC);da(0,0,9,MER)}else{met('TAM',0,-18,46,LAC);met('GÜN',0,24,42,MER)}x.lineCap='butt'})}
// ---------- 1: kapanış
function kapanis(t){isik(540,640,520,'255,205,150',.4);const e=asma((t-G6-.32)/.34,.8);
 [[1,'CUMA'],[2,'CUMARTESİ'],[3,'PAZAR']].forEach(([g,ad],i)=>as(250+i*290,428,Math.sin(t*2+i)*.03,.50,{ay:'OCAK',g:String(g),ad,v:1}));
 if(e>0)grup(540,718,-.012,e,()=>{rr(-430+8,-118+10,860,240,30,golge);rr(-430,-118,860,240,30,KREM);met('Takip et',0,-50,128,LAC);rr(-340,20,680,86,18,MER);met('@sabahabertr',0,65,68,KREM)})}
// "TATİLİN UZUN!": UZUN kelimesi yana doğru uzar
function uzun(t){const ck=1-eo((t-G2)/.2),u=(t-UZ+.04)/.34;if(ck<=0||u<=0)return;x.save();x.globalAlpha=ck;const X_=(q,m,a,f)=>{x.save();x.translate(a,460);x.scale(q,1);x.letterSpacing='-2px';x.font=F(900,112);x.textBaseline='middle';x.lineJoin='round';x.lineWidth=20;x.strokeStyle=LAC;x.strokeText(m,0,0);x.fillStyle=f;x.fillText(m,0,0);x.restore()};
 x.font=F(900,112);x.letterSpacing='-2px';const a=x.measureText('TATİLİN').width,b=x.measureText('UZUN!').width,q=1.24*asma(u,1.4),s=(1080-(a+30+b*1.24))/2;X_(1,'TATİLİN',s,KREM);X_(Math.max(.05,q),'UZUN!',s+a+30,HAR);x.restore()}
function sahne(t){const k=kam(t),g=gokyuzu(k);const bol=(n,f)=>{const a=(n-k)*SA;if(Math.abs(a)<1150){x.save();x.translate(a,0);f(t);x.restore()}};
 if(k>-.9){x.save();x.translate(-k*300+(k>0?k*300:0),0);x.globalAlpha=1;if(t<G4)gosteri(t,-.22,[[180,600,250,0,1.7],[900,590,270,.12,1.6],[200,520,240,.72,1.8],[860,500,240,1.0,2.1]]);else gosteri(t,G5+.2,[[170,560,240,0,1.5],[910,570,260,.3,1.6],[540,500,230,.75,1.5],[720,640,190,1.1,1.7]]);x.restore()}
 evler(k,g);karYag(t,34);ip(t,k);bol(0,gece);bol(-1,otuzbir);bol(-2,isgunu);bol(1,kapanis);
 x.fillStyle=(()=>{const q=x.createRadialGradient(540,640,400,540,640,820);q.addColorStop(0,'rgba(20,10,50,0)');q.addColorStop(1,'rgba(20,10,50,.42)');return q})();x.fillRect(0,0,1080,990)}
// ---------- kanca altyazısı iki satır: kapakta kancanın tamamı okunsun
const altyaziA=altyazi;altyazi=t=>{const q=cum('s1');if(t>q.s+.3)return altyaziA(t);const k=q.k;let i=0;while(i<k.length-1&&t>=k[i+1].b-.03)i++;x.save();x.letterSpacing='-1px';x.font=F(900,64);const S=[k.slice(0,2),k.slice(2)],w=S.map(s=>s.reduce((a,z)=>a+x.measureText(z.m).width,0)+(s.length-1)*18),T=Math.max(...w);
 rr(540-T/2-32,924,T+64,138,26,LAC);x.textBaseline='middle';S.forEach((s,j)=>{let a=540-w[j]/2;const y=961+j*64;for(const z of s){const g=x.measureText(z.m).width;if(z===k[i])rr(a-9,y-32,g+18,64,12,MER);x.fillStyle=KREM;x.fillText(z.m,a,y+4);a+=g+18}});x.restore()};
var SAHNE={kategori:'GÜNDEM',kaynak:'NTV, Hürriyet, Habertürk',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'yesil',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','saskin'],[UZ-.1,'ikiEl','gulus'],[G2+.2,'dinlen','sicak'],[UC-.1,'uc','gulus'],[G3+.1,'dinlen','merak'],[DEG-.12,'yukariSol','ciddi'],[G4+.1,'dinlen','anlat'],[TAM-.05,'anlat','anlat'],[G5+.2,'dinlen','sicak'],[kb('s5',2)-.05,'ikiEl','merak'],[G6+.05,'dinlen','sicak'],[kb('s6',1)-.05,'onay','gulus']])};
