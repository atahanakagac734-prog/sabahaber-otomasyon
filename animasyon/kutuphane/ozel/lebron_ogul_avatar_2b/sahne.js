// LeBron oğlunu yendi (26 Aralık 2026, öğle), avatarlı bölünmüş ekranın üst yarısı. Salonda yana kayan tek çekim; sırtı dönük, yüzsüz oyuncular.
// Olaylar söylenen kelimeye bağlıdır: kb('s1',3) = "yendi" kelimesinin başladığı an.
LAC='#191B47';KREM='#FFF6E3';MER='#EE4B2B';HAR='#FFC53D';TUR='#2C7BE5';
KIYAFET.bordo=['#8A2846','#5F1730','#AD4263','#FFC53D'];
const KOY2='#12122F',MAV='#2467D6',MAK='#17459B',TOP_='#F58A2C',TOK='#D2661A',DER='#8A5638',DEK='#6E4129',SACR='#23161B';
const FA={f:MAV,k:MAK,c:MER,y:'#FFFFFF'},FO={f:HAR,k:'#E0A01E',c:'#6A2FA8',y:'#5A2394'};
const G2=kb('s2',0)-.25,G3=kb('s3',0)-.35,G4=kb('s4',0)-.35,G5=kb('s5',0)-.35,G6=kb('s6',0)-.3,G7=kb('s7',0)-.3;
const YE=kb('s1',3),ILK=kb('s2',2),BA=kb('s2',5),OG=kb('s2',7),RA=kb('s2',8),T76=kb('s3',2),TLA=kb('s3',4),SK=kb('s3',5),GE=kb('s3',6),Y24=kb('s4',3),R12=kb('s4',6),AL=kb('s4',8),AD=kb('s5',2),KA=kb('s5',5),YB=kb('s6',2),MI=kb('s6',3);
const E=(...K)=>egri(K),golge='rgba(10,8,35,.35)';
const enYaz=(m,p)=>{x.font=F(900,p);return x.measureText(m).width};
const etiket=(m,a,b,e,f=HAR,y=LAC,p=48,r=0)=>{if(e<=0)return;const w=enYaz(m,p)+48;grup(a,b,r,e,()=>{rr(-w/2+5,-p*.72+7,w,p*1.44,14,golge);rr(-w/2,-p*.72,w,p*1.44,14,f);met(m,0,3,p,y)})};
// kişi kartı: ad ve altında tanıtma
function kart(a,b,w,ad,S,e,vr=HAR){if(e<=0)return;grup(a,b,0,e,()=>{const h=S.length>1?126:104;rr(-w/2+5,-h/2+7,w,h,16,golge);rr(-w/2,-h/2,w,h,16,LAC);rr(-w/2,-h/2,12,h,[16,0,0,16],vr);met(ad,-w/2+32,S.length>1?-36:-20,44,KREM,900,'left');S.forEach((m,i)=>{x.font='italic 600 28px "Inter Display","Inter"';x.fillStyle=HAR;x.textBaseline='middle';x.fillText(m,-w/2+32,(S.length>1?5:24)+i*33);x.textBaseline='alphabetic'})})}
// ---------- basketbol topu
function topu(a,b,r,u){x.save();x.translate(a,b);da(0,0,r+Math.max(3,r*.045),KOY2);da(0,0,r,TOP_);x.beginPath();x.arc(0,0,r,0,7);x.clip();da(-r*.2,-r*.24,r*1.02,'#FF9F43');da(-r*.42,-r*.48,r*.2,'rgba(255,240,205,.5)');x.rotate(u);x.strokeStyle='#3A1A16';x.lineWidth=Math.max(3,r*.07);
 x.beginPath();x.moveTo(-r,0);x.lineTo(r,0);x.moveTo(0,-r);x.lineTo(0,r);x.stroke();for(const s of[-1,1]){x.beginPath();x.arc(s*r*1.28,0,r*.88,0,7);x.stroke()}x.restore()}
// ---------- pota: çember merkezi (0,0). ara(): topu çemberle file arasına çizer. sal: file salınımı
function pota(a,b,s,sal,ara){grup(a,b,0,s,()=>{rr(-150+7,-198+9,300,204,12,golge);rr(-150,-198,300,204,12,'#F7FAFF',KOY2,7);rr(-52,-112,104,82,3,null,MER,9);rr(-26,-8,52,22,5,MER);
 x.beginPath();x.ellipse(0,16,66,14,0,3.14,6.29);x.lineWidth=9;x.strokeStyle='#A92D17';x.stroke();if(ara)ara();
 x.strokeStyle='#FFFFFF';x.lineWidth=4.5;x.lineCap='round';const sx=sal*18,uz=1+Math.abs(sal)*.35,P=(i,j)=>{const w=mix(62,34,j/3);return[(i/6*2-1)*w+sx*j/3,20+j*27*uz+(1-Math.abs(i/3-1)**2)*6]};
 for(let j=0;j<3;j++)for(let i=0;i<=6;i++)for(const d of[-1,1]){if((i+j)%2||i+d<0||i+d>6)continue;ciz(...P(i,j),...P(i+d,j+1),4.5,'#fff')}
 x.lineCap='butt';x.beginPath();x.ellipse(0,16,66,14,0,0,3.15);x.lineWidth=11;x.strokeStyle=MER;x.stroke()})}
// ---------- oyuncu: sırtı dönük, ayak (0,0), boy ~440. kol: [omuz açısı, ön kol açısı] aşağıdan dışa doğru
const KOLU=82,KOLO=76;
const elN=(a,b,s,d,k,eg=0)=>{const X0=d*64+d*Math.sin(k[0])*KOLU+d*Math.sin(k[1])*(KOLO+16),Y0=-314+Math.cos(k[0])*KOLU+Math.cos(k[1])*(KOLO+16),c=Math.cos(eg),n=Math.sin(eg);return[a+s*(X0*c-Y0*n),b+s*(X0*n+Y0*c)]};
function oyuncu(a,b,s,o){const R=o.f,sol=o.sol||[.25,.15],sag=o.sag||[.25,.15],kos=o.kos,C=kos==null?0:Math.sin(kos),ten=o.ten||DER,tk=o.tk||DEK;x.save();x.translate(a,b);x.rotate(o.eg||0);x.scale(s,s);
 // bacaklar
 for(const d of[-1,1]){const kal=kos==null?(o.cek||0)*46:Math.max(0,d*C)*52,yan=kos==null?6:d*C*-8;x.lineCap='round';ciz(d*30,-150,d*(33+yan)+(o.cek?d*10:0),-28-kal,33,d>0?tk:ten);x.lineCap='butt';rr(d*(33+yan)+(o.cek?d*10:0)-18,-52-kal,36,26,5,'#fff');rr(d*(33+yan)+(o.cek?d*10:0)-23,-26-kal,46,28,[12,12,7,7],R.c,KOY2,3)}
 // şort
 po([[-52,-206],[52,-206],[66,-92],[8,-88],[0,-132],[-8,-88],[-66,-92]],R.f);po([[20,-206],[52,-206],[66,-92],[36,-90]],R.k);for(const d of[-1,1])po([[d*50,-206],[d*56,-206],[d*68,-92],[d*58,-91]],R.c);
 // kollar
 const kol_=(d,k)=>{const p=[d*64,-314],q=[p[0]+d*Math.sin(k[0])*KOLU,p[1]+Math.cos(k[0])*KOLU],h=[q[0]+d*Math.sin(k[1])*KOLO,q[1]+Math.cos(k[1])*KOLO];boru([[...p,24],[...q,17],[...h,13]],d>0?tk:ten);if(o.ti)boru([[...p,27],[mix(p[0],q[0],.62),mix(p[1],q[1],.62),25]],d>0?R.k:R.f);else{const u=Math.atan2(h[1]-q[1],h[0]-q[0]);boru([[h[0]-Math.cos(u)*14,h[1]-Math.sin(u)*14,14.5],[h[0]-Math.cos(u)*5,h[1]-Math.sin(u)*5,14.5]],'#fff')}da(h[0]+d*Math.sin(k[1])*8,h[1]+Math.cos(k[1])*8,17,d>0?tk:ten)};
 kol_(-1,sol);kol_(1,sag);
 // boyun, forma
 rr(-21,-368,42,54,14,tk);boru([[-46,-318,19],[0,-330,19],[46,-318,19]],o.ti?R.f:ten);
 const G=()=>{x.beginPath();x.moveTo(-46,-342);x.quadraticCurveTo(0,-318,46,-342);x.bezierCurveTo(50,-312,58,-296,76,-284);x.bezierCurveTo(72,-250,60,-226,56,-198);x.lineTo(-56,-198);x.bezierCurveTo(-60,-226,-72,-250,-76,-284);x.bezierCurveTo(-58,-296,-50,-312,-46,-342);x.closePath()};
 G();x.fillStyle=R.f;x.fill();x.save();G();x.clip();x.beginPath();x.moveTo(80,-350);x.lineTo(44,-350);x.quadraticCurveTo(58,-270,30,-190);x.lineTo(90,-190);x.fillStyle=R.k;x.fill();G();x.lineWidth=11;x.strokeStyle=R.c;if(!o.ti)x.stroke();x.restore();
 let p=42;while(enYaz(o.ad,p)>104)p-=1;met(o.ad,0,-262,p,R.y);
 // baş
 grup(0,-346,o.bas||0,1,()=>{for(const d of[-1,1]){x.beginPath();x.ellipse(d*37,-42,8,12,0,0,7);x.fillStyle=d>0?tk:ten;x.fill()}x.beginPath();x.ellipse(0,-44,37,43,0,0,7);x.fillStyle=ten;x.fill();x.beginPath();x.moveTo(-37,-36);x.bezierCurveTo(-46,-108,46,-108,37,-36);x.quadraticCurveTo(24,-14,0,-14);x.quadraticCurveTo(-24,-14,-37,-36);x.fillStyle=o.sac||SACR;x.fill();if(o.bant){x.save();x.beginPath();x.ellipse(0,-44,39,46,0,0,7);x.clip();di(-50,-66,100,13,o.bant);x.restore()}});
 x.restore()}
const kk=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k)];
// ---------- salon: bs mavi yarının bittiği yer (ekran x)
const SA=1180,YR=852;
const KZ=['#FFC53D','#FF7A59','#FFFFFF','#7FB6FF','#C79BFF'];
const kam=E([0,0],[G3-.05,0],[G3+.55,1],[G4-.05,1],[G4+.55,2],[G5-.05,2],[G5+.55,3]);
function salon(t,k){const bs=mix(540,1500,eio((k-1)/1));
 di(0,120,W,900,'#1C4CB4');po([[bs+70,120],[1200,120],[1200,900],[bs-70,900]],'#5B2A9A');
 for(const[a,q]of[[120,.3],[400,-.2],[680,.2],[960,-.3]]){x.save();x.translate(a,340);x.rotate(q+Math.sin(t*.7+a)*.09);const g=x.createLinearGradient(0,0,0,520);g.addColorStop(0,'rgba(255,246,210,.30)');g.addColorStop(1,'rgba(255,246,210,0)');po([[-14,0],[14,0],[130,540],[-130,540]],g);x.restore()}
 const cos=Math.max(0,Math.exp(-Math.max(0,t-YE-.1)*1.1)*(t>YE+.1))+Math.max(0,Math.exp(-Math.max(0,t-KA)*1.1)*(t>KA))+.6*Math.max(0,Math.exp(-Math.max(0,t-GE)*1.4)*(t>GE));
 for(let r=0;r<4;r++)for(let i=0;i<21;i++){let a=i*62+(r%2)*31-k*(150+r*30);a=((a%1302)+1302)%1302-90;const n=i*5+r*7,b=590+r*50-Math.abs(Math.sin(t*8+n))*cos*20+Math.sin(t*1.5+n)*2,mv=a<bs-((b-120)/780*140-70);rr(a-24,b+15,48,60,18,rk(mv?'#1A47A8':'#54268F',KZ[n%5],.22+.05*r));da(a,b,17,rk(mv?'#173F98':'#4B2182',['#E9B58E','#B9794F','#8A5638'][n%3],.34+.05*r))}
 // reklam panosu yok: düz kenar, parke
 di(0,768,W,14,'#0F1238');di(0,782,W,240,'#D9914F');for(let i=-2;i<16;i++){const a=((i*110-k*SA)%1540+1540)%1540-230;po([[540+(a-540)*.8,782],[540+(a-430)*.8,782],[540+(a-420)*1.05,1000],[540+(a-540)*1.05,1000]],i%2?'#E3A05F':'#D58B48')}di(0,800,W,6,'rgba(255,255,255,.75)')}
const kos_=(a,w,al=.3)=>{x.fillStyle=`rgba(40,15,30,${al})`;x.beginPath();x.ellipse(a,YR+4,w,9,0,0,7);x.fill()};
// ---------- 0: kanca ve "ilk kez"
function yer0(t){const u=eio((t-G2)/.5),s=mix(1.45,1.06,u),yb=mix(1172,972,u);
 const cm=t<YE?eio((t-YE+.42)/.22):1-eo((t-YE+.05)/.12),zp=t>YE-.12&&t<YE+.55?Math.sin(cl((t-YE+.12)/.62)*3.1416):0;   // çömel, sıçra
 const hv=t>RA-.1?Math.sin(cl((t-RA+.1)/.75)*3.1416):0;
 isik(540,620,430,'255,240,190',.6);
 // top: önce iki oyuncunun arasında dev, "yendi"de fileden geçer
 const fl=son_(t-YE-.14,13,3.2)+son_(t-RA-.7,13,4)*.3;let ty,tr,tx_=540,arkada=false;const vu=t<YE?0:1;
 if(t<YE+.02){const v=eio((t-YE+.3)/.3);ty=mix(640+Math.sin(t*5)*9,548,v);tr=mix(122,74,v)}
 else if(t<G2+.1){const l=t-YE-.02;ty=l<.32?mix(548,840,ei(l/.32)*.6+l/.32*.4):840-Math.abs(Math.sin((l-.32)*7))*70*Math.exp(-(l-.32)*2);tr=mix(74,66,cl(l/.2))}
 else{const v=eio((t-G2-.1)/.45);ty=mix(790,676,v)-hv*150+Math.sin(t*3)*6*v;tr=mix(66,88,v)}
 const T_=()=>topu(tx_,ty,tr,t*2.4+vu);
 const icerde=t>YE+.02&&t<YE+.3;pota(540,702,1,fl,icerde?()=>{x.save();x.translate(-540,-702);T_();x.restore()}:null);
 // kollar
 const uz=[2.02+.05*Math.sin(t*6),1.86],sm=eio((t-YE+.3)/.24)*(1-eio((t-YE-.35)/.3)),ra=t<G2?0:1;
 const bk=ra?kk([.35,.2],[2.5,2.15],eio((t-RA+.25)/.25)*(1-.55*eio((t-RA-.7)/.3))):kk(uz,[2.45,1.9],sm),ok=ra?kk([.35,.2],[2.42,2.1],eio((t-RA+.2)/.27)*(1-.55*eio((t-RA-.7)/.3))):kk(uz,[.7,.3],eio((t-YE-.12)/.35));
 const nef=Math.sin(t*3)*3,ax=mix(212,250,u),ox=mix(868,830,u);
 oyuncu(ax+zp*46+hv*26,yb+cm*22*(1-u)-zp*30-hv*40+nef,s,{f:FA,ad:'BABA',sag:bk,sol:kk([.5,.25],[1.25,2.5],sm),eg:.05+zp*.08+hv*.05,bas:.08,bant:'#fff'});
 oyuncu(ox-hv*26,yb+eo((t-YE-.1)/.4)*16*(1-u)-hv*34-nef,s,{f:FO,ad:'OĞUL',sol:ok,sag:[.5,.25],eg:-.05-hv*.05+eo((t-YE-.1)/.4)*.07*(1-u),bas:-.08-eo((t-YE-.1)/.4)*.12*(1-u),sac:'#2B1A1E'});
 if(!icerde)T_();
 // kanca yazısı ilk karede hazır, "yendi" vurguyla büyür
 {const e=1-eo((t-G2)/.2);if(e>0){x.save();x.globalAlpha=e;x.lineJoin='round';x.textBaseline='middle';x.font=F(900,112);x.letterSpacing='-3px';const a=x.measureText('OĞLUNU').width,b=x.measureText('YENDİ!').width,s0=(1080-a-b-32)/2,Q=(m,l,w,f,q)=>{x.save();x.translate(l+w/2,487);x.scale(q,q);x.lineWidth=24;x.strokeStyle=KOY2;x.strokeText(m,-w/2,0);x.fillStyle=f;x.fillText(m,-w/2,0);x.restore()};Q('OĞLUNU',s0,a,KREM,1+.05*Math.max(0,son_(t-kb('s1',2),12,6)));Q('YENDİ!',s0+a+32,b,HAR,1+.2*Math.max(0,son_(t-YE,10,5)));x.restore()}}
 etiket('NBA TARİHİNDE İLK KEZ',540,434,asma((t-ILK+.08)/.24,1.2),HAR,LAC,58,-.015);
 kart(288,796,446,'LeBron James',['NBA tarihinin en çok','sayı atan oyuncusu'],asma((t-BA+.06)/.28,.8),MAV);
 kart(792,796,446,'Bronny James',["LeBron'un oğlu,",'Lakers oyuncusu'],asma((t-OG+.06)/.28,.8),'#A566E8')}
// ---------- 1: skor tabelası ve çalım
function yer1(t){const in_=(1-asma((t-G3-.25)/.5,.6))*-330,sl=son_(t-G3-.75,7,3)*.012;
 grup(540,398+in_,sl,1,()=>{for(const a of[-300,300])ciz(a,-300,a,8,8,'#0F1238');rr(-430+8,8,860,234,26,golge);rr(-430,0,860,234,26,KOY2,HAR,6);
  const bt=eo((t-SK-.6)/.2),r=eo((t-SK+.15)/.8);rr(-414,16,404,202,16,rk('#1D3F8F',MAV,bt));rr(10,16,404,202,16,'#4B2182');
  const y7=asma((t-T76+.05)/.25,1),yl=asma((t-TLA+.05)/.25,1);if(y7>0)grup(-212,52,0,y7,()=>met('76ERS',0,0,56,KREM));if(yl>0)grup(212,52,0,yl,()=>met('LAKERS',0,0,56,HAR));
  if(t>SK-.15){grup(-212,146,0,1+.12*Math.max(0,son_(t-SK-.6,10,5)),()=>met(String(Math.round(126*r)),0,4,138,'#fff'));met(String(Math.round(104*r)),212,150,138,'#D9C2F2')}else for(const a of[-212,212])for(const d of[-46,0,46])da(a+d,150,10,'rgba(255,255,255,.35)');
  if(bt>0){x.beginPath();x.roundRect(-414,16,404,202,16);x.lineWidth=8*bt;x.strokeStyle=HAR;x.stroke()}});
 // çalım: baba top sürerek oğlunun yanından geçer
 const dx=E([G3,150],[T76,210],[TLA,330],[GE-.12,400],[GE+.38,790],[GE+.9,850])(t),ox=580+Math.sin(t*2.2)*14,ge=eio((t-GE+.05)/.35),dur_=eio((t-GE-.45)/.3);
 kos_(ox,58);kos_(dx,58);
 oyuncu(ox,YR,.465,{f:FO,ad:'OĞUL',sol:kk([1.45,1.6],[.7,.5],ge),sag:kk([1.4,1.55],[1.9,2.2],ge*(1-dur_)),eg:-.05+ge*.16*(1-dur_),kos:null,bas:ge*.25,sac:'#2B1A1E'});
 oyuncu(dx,YR-ge*(1-dur_)*8,.48,{f:FA,ad:'BABA',sol:kk([.7,1.2],[2.6,2.8],dur_),sag:[.75,.62+.25*Math.sin(t*9)],eg:.07+.12*ge*(1-dur_),kos:dur_>.9?null:t*(9+ge*3),bant:'#fff'});
 const sk=Math.abs(Math.sin(t*6.2));topu(dx+88,YR-26-sk*82,28,t*5)}
// ---------- 2: şutlar ve ribaunt
function sayac(a,b,n,m,e,v,f){if(e<=0)return;grup(a,b,0,e*(1+.08*Math.max(0,v)),()=>{rr(-125+6,-104+8,250,208,24,golge);rr(-125,-104,250,208,24,f);met(n,0,-22,132,KREM);met(m,0,66,46,HAR)})}
function yer2(t){const PX=842,PY=600,at=[0,.22,.44].map(q=>Y24-.28+q);let fl=0;for(const q of at)fl+=son_(t-q-.5,15,5);fl+=son_(t-R12-.02,18,8)*.3;
 isik(PX,560,360,'255,240,190',.6);
 const atis=t>at[0]-.3&&t<at[2]+.3,yk=eio((t-at[2]-.35)/.45),zp=Math.sin(cl((t-R12-.1)/(AL+.12-R12))*3.1416),dx=mix(500,640,yk),dy=-zp*40-(atis?Math.sin(cl((t-at[0]+.15)/.8)*3.1416)*26:0);
 // ribaunt topu: çemberden seker, babanın ellerine gelir
 const tut=AL-.02,EL=[640,452];let rb=null;if(t>=at[2]+.5){const l=t-at[2]-.5;if(t<R12-.02){const v=cl(l/Math.max(.05,R12-.02-at[2]-.5));rb=[mix(PX,PX+22,v),mix(PY+80,PY-26,v)-Math.sin(v*3.14)*0];if(v<1){rb=v<.5?[PX+130*Math.sin(v*2*1.57),mix(PY+110,PY-60,v*2)]:[mix(PX+130,PX+40,(v-.5)*2),mix(PY-60,PY-34,(v-.5)*2)-Math.sin((v-.5)*6.28)*50]}}else if(t<tut){const v=(t-R12+.02)/(tut-R12+.02);rb=[mix(PX+40,EL[0],v),mix(PY-34,EL[1]-12,v)-Math.sin(v*3.1416)*46]}else rb='el'}
 const dus=[];at.forEach((q,i)=>{const l=(t-q)/.5;if(l>=0&&l<1)dus.push(['h',mix(dx+70,PX,l),mix(470,PY-8,l)-Math.sin(l*3.1416)*62]);else if(l>=1&&l<1.5&&i<2)dus.push(['i',PX,PY+(l-1)*2*170])});
 const son3=(t-at[2])/.5;
 pota(PX,PY,1,fl,()=>{for(const q of dus)if(q[0]=='i')topu(0,q[2]-PY,44,t*4)});
 const ks=atis?eio((t-at[0]+.3)/.25):0,rk_=eio((t-R12+.1)/.25),yuk=[2.75,2.95],in1=kk([.5,.35],[2.55,2.75],ks),kl=t>at[2]+.3?kk([2.55,2.75],yuk,Math.max(rk_,0)):in1,ks2=t>at[2]+.3?kk([1.2,1.4],yuk,rk_):kk([.4,.25],[1.9,2.6],ks);
 const ky=t<Y24-.55;kos_(dx,86);oyuncu(dx,YR+dy,.82,{f:FA,ad:'BABA',sag:kl,sol:ks2,eg:.03,bas:.1,bant:'#fff',cek:Math.max(zp,0)*.7});
 if(t<at[0])topu(...(()=>{const h=elN(dx,YR+dy,.82,1,kl,.03);return[h[0]+10,h[1]+(ks<.2?18+Math.abs(Math.sin(t*6))*60:-24*ks)]})(),44,t*3);
 for(const q of dus)if(q[0]=='h')topu(q[1],q[2],44,t*-6);
 if(rb==='el')topu(dx,YR+dy-.82*314-.82*158-26,46,t*1.2);else if(rb)topu(rb[0],rb[1],44,t*4);
 etiket('41 YAŞINDA',500,424,asma((t-kb('s4',0)+.05)/.26,1)*(1-eo((t-at[0]+.32)/.18)),HAR,LAC,50);
 const nn=Math.round(24*eo((t-at[0]-.35)/.62));sayac(190,508,String(nn),'SAYI',asma((t-Y24+.1)/.26,.9),son_(t-at[2]-.5,10,5),MAK);
 sayac(190,738,String(Math.round(12*eo((t-R12)/Math.max(.3,AL-R12)))),'RİBAUNT',asma((t-R12+.08)/.26,.9),son_(t-AL,10,5),'#A9301A')}
// ---------- 3: Adem Bona
function bayrak(a,b,G,t){const L=G*1.5,n=48,tv=bayrak.c||(()=>{const c_=document.createElement('canvas');c_.width=600;c_.height=400;const g=c_.getContext('2d'),D=(X_,Y_,r,f)=>{g.beginPath();g.arc(X_,Y_,r,0,7);g.fillStyle=f;g.fill()};g.fillStyle='#E30A17';g.fillRect(0,0,600,400);D(200,200,100,'#fff');D(225,200,80,'#E30A17');g.beginPath();for(let i=0;i<5;i++){const u=Math.PI+i*4*Math.PI/5,X_=328+Math.cos(u)*50,Y_=200+Math.sin(u)*50;i?g.lineTo(X_,Y_):g.moveTo(X_,Y_)}g.closePath();g.fillStyle='#fff';g.fill();return bayrak.c=c_})();
 rr(a-14,b-22,10,480,5,'#DDE3F2');da(a-9,b-26,12,HAR);for(let i=0;i<n;i++){const u=i/n,dy=Math.sin(t*3.6-u*6)*13*u;x.drawImage(tv,i*600/n,0,600/n,400,a+u*L,b+dy,L/n+1,G);x.fillStyle=`rgba(40,0,10,${.13+.13*Math.sin(t*3.6-u*6+1.2)*u})`;x.fillRect(a+u*L,b+dy,L/n+(i<n-1?0:1),G)}}
function yer3(t){isik(560,560,430,'255,240,190',.6);bayrak(78,410,228,t);
 const ck=eio((t-KA+.3)/.3)*(1-.0*t),vr=son_(t-KA-.02,16,6),zp=Math.sin(cl((t-KA+.25)/.5)*3.1416)*24,s=1.12;
 const bs_=[2.05+ck*.42,2.25+ck*.25],b0=kk([.3,.2],bs_,ck),d0=kk([.35,.25],bs_,ck),sel=eio((t-AD+.2)/.3)*(1-eio((t-KA+.45)/.25));
 const bn=[556,1010-zp],bb=[878,1016-zp],yan=[1.0,2.5];
 oyuncu(...bb,s*.98,{f:FA,ad:'BABA',sol:d0,sag:[.3,.15],eg:-.03-vr*.02,bas:-.08,bant:'#fff'});
 oyuncu(...bn,s,{f:FA,ad:'BONA',sag:b0,sol:kk([.4,.3],[2.5+Math.sin(t*9)*.12,2.85+Math.sin(t*9)*.2],sel),eg:.03+vr*.02,bas:.08,sac:'#1D1216'});
 // çak anında ışınlar ve konfeti
 {const l=t-KA-.02,h=elN(...bn,s,1,b0,.03);if(l>0&&l<.4){const q=l/.4;x.globalAlpha=1-q;for(let i=0;i<12;i++){const u=i*.5236,r0=mix(34,86,eo(q));ciz(h[0]+Math.cos(u)*r0,h[1]+Math.sin(u)*r0,h[0]+Math.cos(u)*(r0+34),h[1]+Math.sin(u)*(r0+34),9,HAR)}x.globalAlpha=1}
  if(l>0)for(let i=0;i<34;i++){const a=60+rnd(i)*960,v=l-rnd(i+40)*.35;if(v<0)continue;const b=395+v*(190+rnd(i+9)*170);if(b<840)grup(a+Math.sin(v*4+i)*22,b,v*5+i,1,()=>di(-9,-5,18,10*Math.abs(Math.cos(v*6+i))+2,KZ[i%5]))}}
 kart(322,800,520,'Adem Bona',['Milli basketbolcu, 76ers oyuncusu'],asma((t-AD+.06)/.28,.8),'#E30A17');
 // top parkede seker
 const sk=Math.abs(Math.sin(t*3.4));topu(962,806-sk*44,48,t*2)}
// ---------- 4: mahalle sahası, izleyiciye soru. Dev top yuvarlanarak açar
const SEN={f:'#17A398',k:'#0F7D75',c:'#F6EFE0',y:'#fff'},BBN={f:'#F6EFE0',k:'#DDD2BC',c:'#4A5578',y:'#33406B'};
function mahalle(t){x.fillStyle=lg(0,380,0,790,[0,'#5CC3F0'],[1,'#D5F1F7']);x.fillRect(0,120,W,700);isik(900,470,250,'255,250,210',.95);for(const[a,b,s]of[[170,600,1],[960,640,.8]]){const d=Math.sin(t*.5+a)*12;for(const[c_,e,r]of[[-52,8,30],[0,-8,44],[52,8,32]])da(a+d+c_*s,b+e*s,r*s,'#fff')}
 for(const[a,w,h,f]of[[0,170,180,'#F2A66A'],[150,130,120,'#E9805F'],[800,140,130,'#E9805F'],[920,170,200,'#F2C06A']]){di(a,790-h,w,h,f);for(let i=0;i<Math.floor(w/44);i++)for(let j=0;j<Math.floor(h/54);j++)rr(a+18+i*44,790-h+20+j*54,24,30,3,'rgba(255,255,255,.65)')}
 for(let i=0;i<9;i++)da(270+i*68,780,34+rnd(i)*14,'#4FA36B');di(0,784,W,250,'#C9573C');di(0,784,W,9,'#fff');x.beginPath();x.ellipse(540,880,360,60,0,3.14,6.29);x.lineWidth=7;x.strokeStyle='rgba(255,255,255,.75)';x.stroke();
 const at=YB-.2,l=(t-at)/.55,fl=son_(t-at-.55,14,3.5),zp=Math.sin(cl((t-at+.1)/.5)*3.1416)*26,ks=eio((t-at+.28)/.25)*(1-eio((t-at-.7)/.35)),sg=kk([.75,.95],[2.5,2.5],ks);
 di(530,740,20,130,'#5B6480');const ic=l>=1&&l<1.45;pota(540,722,.8,fl,ic?()=>topu(0,(l-1)*2.2*120,52,t*4):null);
 oyuncu(836,1040-Math.sin(t*2.6)*3,.98,{f:BBN,ad:'BABAN',ti:1,ten:'#E3A67C',tk:'#C98A60',sac:'#8C8C96',sol:kk([.5,1.0],[2.2,2.6],eio((t-at)/.25)*(1-eio((t-at-.8)/.4))),sag:[.3,.2],bas:-.1,eg:-.02});
 oyuncu(244,1040-zp,.98,{f:SEN,ad:'SEN',ti:1,ten:'#E3A67C',tk:'#C98A60',sac:'#4A2C22',sag:sg,sol:[.35,.25],bas:.1,eg:.03});
 const h=elN(244,1040-zp,.98,1,sg,.03);if(l<0)topu(h[0]+8,h[1]-34-(1-ks)*8,42,t*3);else if(l<1)topu(mix(h[0],540,l),mix(h[1]-34,712,l)-Math.sin(l*3.1416)*70,42,t*6);else if(!ic){const q=t-at-.8;topu(540+Math.min(q,1)*0,830-Math.abs(Math.sin(q*6))*42*Math.exp(-q*1.2),42,q*2)}
 {const e=asma((t-G6-.32)/.3,.7);if(e>0)grup(540,480,0,e,()=>{rr(-452+7,-84+9,904,168,24,golge);rr(-452,-84,904,168,24,LAC);met('SEN BABANI',0,-46,50,KREM);met('YENEBİLİR MİYDİN?',0,36,82,HAR)})}
 etiket('Yorumlara yaz',540,642,asma((t-MI-.15)/.28,.9),MER,KREM,42)}
function dokus(t){const l=(t-G6)/.62;if(l<=0)return;const R=640,a=mix(-R-40,1080+R*1.9,l*.55+eio(l)*.45);if(l>=1)return mahalle(t);
 x.save();x.beginPath();x.rect(0,0,Math.max(0,a),1000);x.clip();mahalle(t);x.restore();topu(a,560,R,(a/R))}
// ---------- kapanış
function kapanis(t){const l=t-G7;if(l<=0)return;x.save();x.beginPath();x.arc(850,640,eio(l/.42)*1250,0,7);x.clip();x.fillStyle=lg(0,340,0,900,[0,'#1B3FA6'],[1,'#5B2A9A']);x.fillRect(0,0,W,1000);
 x.save();x.translate(850,600);x.rotate(t*.06);for(let i=0;i<14;i++){x.rotate(6.2832/14);po([[0,0],[1300,-120],[1300,120]],'rgba(255,220,130,.10)')}x.restore();
 const g=asma((l+.1)/.34,.9);topu(846,620-Math.abs(son_(l-.3,6,2.2))*60,178*Math.max(.05,g),t*1.6);
 const e=asma((l-.12)/.3,.8);if(e>0)grup(352,622,-.012,e,()=>{met('Takip et',-4,-64,142,KREM);rr(-292,40,584,108,20,MER);met('@sabahabertr',0,97,72,KREM)});x.restore()}
function sahne(t){if(t<G6+.65){const k=kam(t);salon(t,k);[yer0,yer1,yer2,yer3].forEach((f,n)=>{const a=(n-k)*SA;if(Math.abs(a)<1150){x.save();x.translate(a,0);f(t);x.restore()}});
  x.fillStyle=(()=>{const q=x.createRadialGradient(540,620,400,540,620,820);q.addColorStop(0,'rgba(10,8,40,0)');q.addColorStop(1,'rgba(10,8,40,.45)');return q})();x.fillRect(0,0,1080,990)}
 dokus(t);kapanis(t)}
// ---------- kanca altyazısı iki satır: kapakta kancanın tamamı okunsun
const altyaziA=altyazi;altyazi=t=>{const q=cum('s1');if(t>q.s+.25)return altyaziA(t);const k=q.k;let i=0;while(i<k.length-1&&t>=k[i+1].b-.03)i++;x.save();x.letterSpacing='-1px';x.font=F(900,64);const S=[k.slice(0,2),k.slice(2)],w=S.map(s=>s.reduce((a,z)=>a+x.measureText(z.m).width,0)+(s.length-1)*18),T=Math.max(...w);
 rr(540-T/2-32,924,T+64,138,26,LAC);x.textBaseline='middle';S.forEach((s,j)=>{let a=540-w[j]/2;const y=961+j*64;for(const z of s){const g=x.measureText(z.m).width;if(z===k[i])rr(a-9,y-32,g+18,64,12,MER);x.fillStyle=KREM;x.fillText(z.m,a,y+4);a+=g+18}});x.restore()};
var SAHNE={kategori:'SPOR',kaynak:'AA, Habertürk',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'bordo',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','saskin'],[YE-.1,'ikiEl','saskin'],[G2+.2,'dinlen','sicak'],[ILK-.05,'bir','anlat'],[OG+.1,'dinlen','sicak'],[G3+.2,'dinlen','anlat'],[SK-.05,'yukari','yukari'],[G4+.1,'dinlen','sicak'],[Y24-.05,'yukariSol','yukariSol'],[R12+.1,'dinlen','anlat'],[G5+.2,'dinlen','sicak'],[AD-.05,'gogus','gulus'],[G6+.1,'dinlen','merak'],[YB-.05,'anlat','merak'],[G7-.1,'dinlen','sicak'],[kb('s7',1)-.05,'onay','gulus']])};
