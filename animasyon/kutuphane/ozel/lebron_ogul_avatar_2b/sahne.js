// LeBron oğlunu yendi (26 Aralık 2026, öğle), avatarlı bölünmüş ekranın üst yarısı. Salonda yana kayan tek çekim; yüzsüz oyuncular.
// Figürler animasyon/2b/insan.js (FIGUR) ile çizilir: 7 baş boy, eklemli kol ve bacak, tam boy (ayaklar y 846, piyasa şeridinin üstünde).
// Olaylar söylenen kelimeye bağlıdır: kb('s1',3) = "yendi" kelimesinin başladığı an.
LAC='#191B47';KREM='#FFF6E3';MER='#EE4B2B';HAR='#FFC53D';TUR='#2C7BE5';
KIYAFET.bordo=['#8A2846','#5F1730','#AD4263','#FFC53D'];
const KOY2='#12122F',MAV='#2467D6',MAK='#17459B',TOP_='#F58A2C',TOK='#D2661A',DER='#8A5638',SACR='#23161B';
const OY={ten:DER,kol:'yok',altBoy:'kisa'},FA={...OY,ust:MAV,alt:MAV,serit:MER,ayakkabi:MER,bilek:'#fff',sac:SACR,yaziRenk:'#fff'},FB={...FA,bant:'#fff'},FO={...OY,ust:HAR,alt:HAR,serit:'#6A2FA8',ayakkabi:'#7A3FC0',bilek:'#fff',sac:'#2B1A1E',yaziRenk:'#5A2394'};
const Fc=FIGUR.ciz,Fg=FIGUR.gec,DU=FIGUR.DUR;
const G2=kb('s2',0)-.25,G3=kb('s3',0)-.35,G4=kb('s4',0)-.35,G5=kb('s5',0)-.35,G6=kb('s6',0)-.3,G7=kb('s7',0)-.3;
const YE=kb('s1',3),ILK=kb('s2',2),BA=kb('s2',5),OG=kb('s2',7),RA=kb('s2',8),T76=kb('s3',2),TLA=kb('s3',4),SK=kb('s3',5),GE=kb('s3',6),Y24=kb('s4',3),R12=kb('s4',6),AL=kb('s4',8),AD=kb('s5',2),KA=kb('s5',5),YB=kb('s6',2),MI=kb('s6',3);
const E=(...K)=>egri(K),golge='rgba(10,8,35,.35)';
const enYaz=(m,p)=>{x.font=F(900,p);return x.measureText(m).width};
const etiket=(m,a,b,e,f=HAR,y=LAC,p=48,r=0)=>{if(e<=0)return;const w=enYaz(m,p)+48;grup(a,b,r,e,()=>{rr(-w/2+5,-p*.72+7,w,p*1.44,14,golge);rr(-w/2,-p*.72,w,p*1.44,14,f);met(m,0,3,p,y)})};
// kişi kartı: ad ve altında tanıtma. p: ad punto
function kart(a,b,w,ad,S,e,vr=HAR,p=44){if(e<=0)return;grup(a,b,0,e,()=>{const h=S.length>1?126:104;rr(-w/2+5,-h/2+7,w,h,16,golge);rr(-w/2,-h/2,w,h,16,LAC);rr(-w/2,-h/2,12,h,[16,0,0,16],vr);met(ad,-w/2+28,S.length>1?-36:-20,p,KREM,900,'left');S.forEach((m,i)=>{x.font='italic 600 28px "Inter Display","Inter"';x.fillStyle=HAR;x.textBaseline='middle';x.fillText(m,-w/2+28,(S.length>1?5:24)+i*33);x.textBaseline='alphabetic'})})}
// figürün başının üstünde küçük ad etiketi
const adi=(m,a,b,f,y,e=1)=>{if(e<=0)return;const w=enYaz(m,30)+28;grup(a,b,0,e,()=>{po([[-9,18],[9,18],[0,30]],f);rr(-w/2,-21,w,42,11,f);met(m,0,2,30,y)})};
// ---------- basketbol topu
function topu(a,b,r,u){x.save();x.translate(a,b);da(0,0,r+Math.max(3,r*.045),KOY2);da(0,0,r,TOP_);x.beginPath();x.arc(0,0,r,0,7);x.clip();da(-r*.2,-r*.24,r*1.02,'#FF9F43');da(-r*.42,-r*.48,r*.2,'rgba(255,240,205,.5)');x.rotate(u);x.strokeStyle='#3A1A16';x.lineWidth=Math.max(3,r*.07);
 x.beginPath();x.moveTo(-r,0);x.lineTo(r,0);x.moveTo(0,-r);x.lineTo(0,r);x.stroke();for(const s of[-1,1]){x.beginPath();x.arc(s*r*1.28,0,r*.88,0,7);x.stroke()}x.restore()}
// ---------- pota: çember merkezi (0,0). ara(): topu çemberle file arasına çizer. sal: file salınımı
function pota(a,b,s,sal,ara){grup(a,b,0,s,()=>{rr(-150+7,-198+9,300,204,12,golge);rr(-150,-198,300,204,12,'#F7FAFF',KOY2,7);rr(-52,-112,104,82,3,null,MER,9);rr(-26,-8,52,22,5,MER);
 x.beginPath();x.ellipse(0,16,66,14,0,3.14,6.29);x.lineWidth=9;x.strokeStyle='#A92D17';x.stroke();if(ara)ara();
 x.strokeStyle='#FFFFFF';x.lineWidth=4.5;x.lineCap='round';const sx=sal*18,uz=1+Math.abs(sal)*.35,P=(i,j)=>{const w=mix(62,34,j/3);return[(i/6*2-1)*w+sx*j/3,20+j*27*uz+(1-Math.abs(i/3-1)**2)*6]};
 for(let j=0;j<3;j++)for(let i=0;i<=6;i++)for(const d of[-1,1]){if((i+j)%2||i+d<0||i+d>6)continue;ciz(...P(i,j),...P(i+d,j+1),4.5,'#fff')}
 x.lineCap='butt';x.beginPath();x.ellipse(0,16,66,14,0,0,3.15);x.lineWidth=11;x.strokeStyle=MER;x.stroke()})}
// ---------- yandan pota: çember merkezi (0,0), pano sağda, direk yerde. ara(): topu çemberle file arasına çizer
function potaYan(a,b,yer_,sal,ara){x.save();x.translate(a,b);const z=yer_-b;
 x.lineCap='round';ciz(168,z-6,168,-30,20,'#2B2F5E');ciz(168,-30,96,-70,15,'#2B2F5E');ciz(168,30,96,-40,10,'#2B2F5E');x.lineCap='butt';rr(128,z-16,86,18,6,KOY2);
 po([[66,-150],[98,-170],[98,22],[66,34]],'#F7FAFF',KOY2,6);po([[74,-84],[90,-93],[90,-18],[74,-10]],null,MER,5);
 x.beginPath();x.ellipse(0,0,56,13,0,3.14,6.29);x.lineWidth=8;x.strokeStyle='#A92D17';x.stroke();if(ara)ara();
 x.lineCap='round';const sx=sal*16,uz=1+Math.abs(sal)*.35,P=(i,j)=>{const w=mix(53,29,j/3);return[(i/6*2-1)*w+sx*j/3,4+j*24*uz+(1-Math.abs(i/3-1)**2)*6]};
 for(let j=0;j<3;j++)for(let i=0;i<=6;i++)for(const d of[-1,1]){if((i+j)%2||i+d<0||i+d>6)continue;ciz(...P(i,j),...P(i+d,j+1),4,'#fff')}
 x.lineCap='butt';x.beginPath();x.ellipse(0,0,56,13,0,0,3.15);x.lineWidth=10;x.strokeStyle=MER;x.stroke();ciz(54,0,70,0,12,MER);x.restore()}
const kk=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k)];
// ---------- salon: bs mavi yarının bittiği yer (ekran x)
const SA=1180,YR=846;
const KZ=['#FFC53D','#FF7A59','#FFFFFF','#7FB6FF','#C79BFF'];
const kam=E([0,0],[G2-.05,0],[G2+.5,1],[G3-.05,1],[G3+.55,2],[G4-.05,2],[G4+.55,3],[G5-.05,3],[G5+.55,4]);
function salon(t,k){const bs=mix(540,1500,eio(k-2));
 di(0,120,W,900,'#1C4CB4');po([[bs+70,120],[1200,120],[1200,900],[bs-70,900]],'#5B2A9A');
 for(const[a,q]of[[120,.3],[400,-.2],[680,.2],[960,-.3]]){x.save();x.translate(a,340);x.rotate(q+Math.sin(t*.7+a)*.09);const g=x.createLinearGradient(0,0,0,520);g.addColorStop(0,'rgba(255,246,210,.30)');g.addColorStop(1,'rgba(255,246,210,0)');po([[-14,0],[14,0],[130,540],[-130,540]],g);x.restore()}
 const cos=Math.max(0,Math.exp(-Math.max(0,t-YE-.1)*1.1)*(t>YE+.1))+Math.max(0,Math.exp(-Math.max(0,t-KA)*1.1)*(t>KA))+.6*Math.max(0,Math.exp(-Math.max(0,t-GE)*1.4)*(t>GE));
 for(let r=0;r<4;r++)for(let i=0;i<21;i++){let a=i*62+(r%2)*31-k*(150+r*30);a=((a%1302)+1302)%1302-90;const n=i*5+r*7,b=590+r*50-Math.abs(Math.sin(t*8+n))*cos*20+Math.sin(t*1.5+n)*2,mv=a<bs-((b-120)/780*140-70);const G_=rk(mv?'#1A47A8':'#54268F',KZ[n%5],.22+.05*r),T_=rk(mv?'#173F98':'#4B2182',['#E9B58E','#B9794F','#8A5638'][n%3],.34+.05*r);if(cos>.25&&n%2)for(const d of[-1,1]){x.lineCap='round';ciz(a+d*21,b+30,a+d*27,b+2,9,G_);ciz(a+d*27,b+2,a+d*22,b-20,7,T_);x.lineCap='butt'}di(a-5,b+8,10,14,T_);x.beginPath();x.moveTo(a-8,b+17);x.quadraticCurveTo(a-26,b+20,a-28,b+40);x.lineTo(a-22,b+80);x.lineTo(a+22,b+80);x.lineTo(a+28,b+40);x.quadraticCurveTo(a+26,b+20,a+8,b+17);x.closePath();x.fillStyle=G_;x.fill();x.beginPath();x.ellipse(a,b-2,11.5,15,0,0,7);x.fillStyle=T_;x.fill()}
 // reklam panosu yok: düz kenar, parke
 di(0,768,W,14,'#0F1238');di(0,782,W,240,'#D9914F');for(let i=-2;i<16;i++){const a=((i*110-k*SA)%1540+1540)%1540-230;po([[540+(a-540)*.8,782],[540+(a-430)*.8,782],[540+(a-420)*1.05,1000],[540+(a-540)*1.05,1000]],i%2?'#E3A05F':'#D58B48')}di(0,800,W,6,'rgba(255,255,255,.75)')}
// top sürme: 0 yerde .. 1 elde
const sek=(t,h)=>1-Math.abs(((t*h)%1)*2-1)**2;
// ---------- 0: kanca. Baba havada süzülür, "yendi"de smaç basar; oğul altta kalır
function yer0(t){const RX=885,RY=508,bitti=eio((t-YE-.12)/.3);isik(RX-60,560,420,'255,240,190',.6);
 // sıçrama: yavaş süzülüş, vuruşta hızlanır, sonra iner
 const px=E([0,372],[YE-.32,690],[YE-.02,770],[YE+.3,782],[YE+.75,760],[YE+1.2,752])(t),zp=E([0,26],[YE-.35,74],[YE-.02,82],[YE+.12,74],[YE+.5,0],[YE+.9,0])(t);
 const u=eio((t-YE+.2)/.18),fl=son_(t-YE-.05,13,3);
 // top elde geride durur, "yendi"de çembere iner, fileden düşer
 const geri=[px-44,YR-zp-268],pot=[RX-2,RY-26],e=[mix(geri[0],pot[0],u),mix(geri[1],pot[1],u)-Math.sin(u*3.1416)*22],l=t-YE;
 const tr=38,ic=l>=0&&l<.2;let tp=l<0?[e[0]-4*(1-u),e[1]-10-u*8]:l<.2?[RX,RY-30+l/.2*140]:[RX-(l-.2)*40,Math.min(YR-tr,RY+110+(l-.2)*900)];if(l>.44)tp=[RX-10-(l-.44)*70,YR-tr-Math.abs(Math.sin((l-.44)*6.5))*90*Math.exp(-(l-.44)*1.8)];
 // kanca yazısı ilk karede hazır, oyuncuların arkasında, "yendi" vurguyla büyür
 {x.save();x.lineJoin='round';x.textBaseline='middle';x.font=F(900,92);x.letterSpacing='-3px';const a=x.measureText('OĞLUNU').width,b=x.measureText('YENDİ!').width,s0=60,Q=(m,l,w,f,q)=>{x.save();x.translate(l+w/2,457);x.scale(q,q);x.lineWidth=22;x.strokeStyle=KOY2;x.strokeText(m,-w/2,0);x.fillStyle=f;x.fillText(m,-w/2,0);x.restore()};Q('OĞLUNU',s0,a,KREM,1+.05*Math.max(0,son_(t-kb('s1',2),12,6)));Q('YENDİ!',s0+a+28,b,HAR,1+.14*Math.max(0,son_(t-YE,10,5)));x.restore()}
 potaYan(RX,RY,YR,fl,ic?()=>topu(0,tp[1]-RY,tr,t*3):null);
 // oğul: elleri yukarıda bekler, üstünden geçilince döner, bakakalır
 const gec_=t>YE-.42,don_=eio((t-YE+.30)/.3),bl={egim:.02,bacA:[.30,.02],bacU:[-.10,-.38],kolA:[2.55,2.95],kolU:[2.1,2.6]},bk={egim:-.06,bacA:[.16,.02],bacU:[-.16,-.24],kolA:[.95,2.0],kolU:[1.5,2.3]},us={egim:.12,bacA:[.12,-.02],bacU:[-.12,-.2],kolA:[.05,.25],kolU:[.12,.3]};
 const o=gec_?Fg(bk,us,eio((t-YE-.1)/.4)):bl;Fc(560,YR,300,{...FO,...o,yon:gec_?1:-1,bas:gec_?mix(-.32,.38,eio((t-YE-.25)/.4)):-.22,zipla:gec_?0:Math.sin(cl((t-.05)/(YE-.5))*3.1416)*20,elTur:gec_?'rahat':'acik'});
 // baba
 const h0=Fg({...DU.sicra,kolU:[1.35,1.9]},{egim:.10,bacA:[.75,-.75],bacU:[.12,-1.0],kolA:[2.7,2.9],kolU:[1.0,1.9]},u),h1={egim:.10,bacA:[.30,-.18],bacU:[-.02,-.42],kolA:[.4,1.7],kolU:[.5,1.8]},h2={egim:-.02,bacA:[.14,.02],bacU:[-.12,-.2],kolA:[2.6,2.95],kolU:[.2,.7]};
 let h=Fg(h0,h1,eio((t-YE-.14)/.3));h=Fg(h,h2,eio((t-YE-.5)/.35));const w=1-eio((t-YE-.1)/.2);
 Fc(px,YR,328,{...FB,...h,zipla:zp,bas:mix(-.12,0,bitti),elA:w>0?[e[0],e[1]+6,w]:null,elTurA:t<YE+.05?'tut':t>YE+.6?'yumruk':'acik',elTurU:'acik',once:()=>{}});
 if(!ic)topu(...tp,tr,t*2.4);
 adi('OĞUL',560,mix(mix(516,524,eio((t-YE)/.3)),524,1),HAR,'#5A2394',1-eio((t-.24)/.12)+eio((t-YE-.2)/.2));
 adi('BABA',px-mix(120,0,eio((t-YE-.3)/.3)),mix(YR-zp-190,500,eio((t-YE-.3)/.3)),MER,'#fff',1-eio((t-.36)/.12)+eio((t-YE-.45)/.15)*0);}
// ---------- 1: "ilk kez": karşı karşıya, "rakip"te hava atışı
function yer1(t){isik(540,640,400,'255,240,190',.6);const l=t-RA+.12,cok=eio((t-RA+.42)/.26)*(1-eio(l/.16)),zp=l>0?Math.sin(cl(l/.72)*3.1416):0,ka=eio(l/.2)*(1-eio((l-.62)/.3)),dur=[.10,.55],nef=Math.sin(t*2.6)*.02;
 const H0={egim:.16+nef,bacA:[.42,-.16],bacU:[-.04,-.48],kolA:[.2,1.35],kolU:[.35,1.5]},H1={egim:.42,bacA:[.95,-.55],bacU:[.5,-.9],kolA:[-.3,.8],kolU:[-.1,1.0]},H2={egim:.05,bacA:[.10,-.25],bacU:[-.12,-.55],kolA:[2.75,3.0],kolU:[.5,1.3]};
 const poz=Fg(Fg(H0,H1,cok),H2,ka),tut=1-eio((l-.10)/.09),bx=mix(496,540,eio((l-.08)/.3)),by=690+cok*30+nef*150,b2=l<.14?690+cok*30-150*ei(l/.14):l<.6?540-118*eo((l-.14)/.46):422+Math.min(1,(l-.6)/.6)**2*250;
 // önce top sürer, "baba"da iki eliyle tutar
 const tk=eio((t-BA+.45)/.3),sk=sek(t,1.9),T=[bx+(l>.4?-26*eio((l-.4)/.4):0)+(1-tk)*18,l<0?mix(YR-40-sk*104,by,tk):b2];
 Fc(655,YR,286,{...FO,...poz,yon:-1,egim:(poz.egim||0)+(1-tk)*(.10+.05*Math.sin(t*3.7)),bas:-.05-ka*.3,zipla:zp*44,elTur:'acik'});
 const D_=()=>topu(T[0],T[1],38,t*2);
 Fc(425,YR,304,{...FB,...poz,yon:1,bas:-.05-ka*.3,zipla:zp*50,elTurA:'acik',elTurU:'acik',elA:tut>0?[T[0]-mix(4,22,tk),mix(Math.min(T[1]-38,YR-138),T[1]+20,tk),tut]:null,elU:tut>0&&tk>0?[T[0]-8,T[1]-32,tut*tk]:null,arada:l<.12?D_:null});if(l>=.12)D_();
 etiket('NBA TARİHİNDE İLK KEZ',540,430,asma((t-ILK+.08)/.24,1.2)*(1-eio((t-RA+.28)/.16)),HAR,LAC,54,-.012);
 kart(214,646,316,'LeBron James',['NBA tarihinin en çok','sayı atan oyuncusu'],asma((t-BA+.06)/.28,.8),MAV,37);
 kart(866,646,316,'Bronny James',["LeBron'un oğlu,",'Lakers oyuncusu'],asma((t-OG+.06)/.28,.8),'#A566E8',37)}
// ---------- 2: skor tabelası ve çalım
function yer2(t){const in_=(1-asma((t-G3-.25)/.5,.6))*-260,sl=son_(t-G3-.75,7,3)*.012;
 grup(540,396+in_,sl,1,()=>{for(const a of[-300,300])ciz(a,-300,a,8,8,'#0F1238');rr(-470+8,8,940,146,24,golge);rr(-470,0,940,146,24,KOY2,HAR,6);
  const bt=eo((t-SK-.6)/.2),r=eo((t-SK+.15)/.8);rr(-456,14,450,118,15,rk('#1D3F8F',MAV,bt));rr(6,14,450,118,15,'#4B2182');
  const y7=asma((t-T76+.05)/.25,1),yl=asma((t-TLA+.05)/.25,1);if(y7>0)grup(-346,75,0,y7,()=>met('76ERS',0,0,50,KREM));if(yl>0)grup(342,75,0,yl,()=>met('LAKERS',0,0,50,HAR));
  if(t>SK-.15){grup(-140,75,0,1+.1*Math.max(0,son_(t-SK-.6,10,5)),()=>met(String(Math.round(126*r)),0,4,110,'#fff'));met(String(Math.round(104*r)),124,79,110,'#D9C2F2')}else for(const a of[-140,124])for(const d of[-34,0,34])da(a+d,77,8,'rgba(255,255,255,.35)');
  if(bt>0){x.beginPath();x.roundRect(-456,14,450,118,15);x.lineWidth=7*bt;x.strokeStyle=HAR;x.stroke()}});
 // çalım: baba top sürerek oğlunun yanından geçer; ayak fazı gidilen yola bağlı, ayak kaymaz
 const dx=E([G3-.2,190],[T76,290],[TLA,370],[GE-.14,430],[GE+.42,800],[GE+.9,850])(t),ge=eio((t-GE+.06)/.35),bit=eio((t-GE-.42)/.3),ox=632+Math.sin(t*2.1)*12+ge*10;
 const sv={egim:.24,bacA:[.62,-.22],bacU:[.04,-.62],kolA:[1.25,1.75],kolU:[1.5,1.9]},sk={egim:-.10,bacA:[.45,.10],bacU:[-.10,-.55],kolA:[1.5,2.1],kolU:[1.9,2.5]},son={egim:.10,bacA:[.12,-.02],bacU:[-.12,-.2],kolA:[.05,.25],kolU:[.1,.3]};
 const o_=Fg(Fg(sv,sk,ge),son,bit),arka=dx>ox-10;
 const by_=(q,h)=>YR-22-h*q,s_=sek(t+.1,2.1),tx_=dx+mix(70,58,bit),ty=by_(s_,88);
 Fc(ox,YR,250,{...FO,...o_,yon:arka?1:-1,elTur:'acik',bas:arka?.05:0});
 const yr=FIGUR.yuru(dx/34,mix(.42,.95,ge*(1-bit))),bs={egim:.10,bacA:[.20,-.02],bacU:[-.16,-.30],kolA:[.4,.9],kolU:[2.5,2.95]},b_=Fg({...yr,egim:.22,kolU:[.7,1.7]},bs,bit);
 Fc(dx,YR,260,{...FB,...b_,yon:1,elA:[tx_,Math.min(ty-24,YR-94),1],elTurA:'acik',elTurU:t>GE+.45?'yumruk':'rahat'});topu(tx_+4,ty,22,t*5);
 adi('OĞUL',ox,YR-250-26,HAR,'#5A2394',(1-eio((t-GE+.1)/.14)+eio((t-GE-.4)/.2)));adi('BABA',dx+16,YR-260-18,MER,'#fff',1-eio((t-GE-.3)/.12))}
// ---------- 3: şutlar ve ribaunt
function sayac(a,b,n,m,e,v,f){if(e<=0)return;grup(a,b,0,e*(1+.08*Math.max(0,v)),()=>{rr(-125+6,-104+8,250,208,24,golge);rr(-125,-104,250,208,24,f);met(n,0,-22,132,KREM);met(m,0,66,46,HAR)})}
function yer3(t){const PX=880,PY=530,at=[0,.22,.44].map(q=>Y24-.28+q);let fl=0;for(const q of at)fl+=son_(t-q-.5,15,5);fl+=son_(t-R12-.02,18,8)*.3;
 isik(PX-40,560,360,'255,240,190',.6);const B=334,s=B/700;
 const atis=eio((t-at[0]+.34)/.24)*(1-eio((t-at[2]-.22)/.25)),cok=eio((t-at[0]+.62)/.26)*(1-eio((t-at[0]+.30)/.18)),zs=Math.sin(cl((t-at[0]+.2)/.95)*3.1416)*40;
 const g0=at[2]+.42,yk=eio((t-g0)/.5),dx=mix(452,668,yk),tut=AL-.02,zr=Math.sin(cl((t-tut+.34)/.68)*3.1416)*62,uz=eio((t-tut+.36)/.24),ind=eio((t-tut-.22)/.34);
 // ribaunt topu: çembere çarpar, sola seker, babanın iki elinin arasına düşer
 const EL=[dx+34,YR-zr-B*.5-352*s],GO=[dx+52,YR-215];let rb=null;
 if(t>=at[2]+.5){const b0=at[2]+.5,v=cl((t-b0)/Math.max(.1,R12-b0));if(t<R12)rb=[mix(PX,PX-34,v),v<.45?mix(PY+90,PY+60,v/.45):0];if(t<R12&&v>=.45){const q=(v-.45)/.55;rb=[mix(PX-110,PX-44,q),mix(250,PY-36,ei(q)*.6+q*.4)]}else if(t<R12)rb=null;if(t>=R12&&t<tut){const q=(t-R12)/(tut-R12);rb=[mix(PX-44,EL[0],q),mix(PY-36,EL[1],q)-Math.sin(q*3.1416)*70]}else if(t>=tut)rb='el'}
 const dus=[];at.forEach((q,i)=>{const l=(t-q)/.5;if(l>=0&&l<1)dus.push(['h',mix(dx+62,PX,l),mix(YR-B-52-zs*.6,PY-4,l)-Math.sin(l*3.1416)*46]);else if(l>=1&&l<1.5)dus.push(['i',PX,PY+(l-1)*2*130])});
 potaYan(PX,PY,YR,fl,()=>{for(const q of dus)if(q[0]=='i')topu(0,q[2]-PY,34,t*4)});
 // eller hep topta: sürme, kaldırma, bırakma
 const S0={egim:.10,bacA:[.24,-.04],bacU:[-.14,-.34],kolA:[.3,1.0],kolU:[.7,1.5]},SC={egim:.24,bacA:[.80,-.42],bacU:[.30,-.72],kolA:[.4,1.8],kolU:[.5,1.9]},SU={...DU.sut},SR={egim:.05,bacA:[.30,-.45],bacU:[-.05,-.75],kolA:[2.6,2.95],kolU:[2.5,2.85]},SG={egim:.04,bacA:[.20,-.02],bacU:[-.16,-.30],kolA:[.3,1.6],kolU:[.4,1.7]};
 let p_=Fg(Fg(S0,SC,cok),SU,atis);if(t>g0)p_=Fg(p_,{...FIGUR.yuru((dx-452)/32,.8)},Math.sin(yk*3.1416));p_=Fg(p_,SR,uz);p_=Fg(p_,SG,ind);
 const q_=eio((t-at[0]+.36)/.3),sk_=sek(t,2.1),tb=t<at[0]?[mix(dx+70,dx+58,q_),mix(YR-34-sk_*118,YR-B-46-zs*.6,q_)]:null;
 const bt=rb==='el'?[mix(EL[0],GO[0],ind),mix(EL[1],GO[1],ind)]:null,et=tb?1:bt?1:0,yak=!bt&&rb&&t>=R12?eio((t-R12)/(tut-R12)):0;
 let eA=null,eU=null;if(tb){const by=q_>.05?tb[1]+mix(-34,24,q_):Math.min(tb[1]-34,YR-150);eA=[tb[0]-mix(4,16,q_),by,1];if(q_>.1)eU=[tb[0]+8,tb[1]+18,q_]}else if(bt){eA=[bt[0]-26,bt[1]+16,1,1];eU=[bt[0]+22,bt[1]+18,1,1]}else if(yak){eA=[EL[0]-26,EL[1]+16,yak];eU=[EL[0]+22,EL[1]+18,yak]}
 Fc(dx,YR,B,{...FB,...p_,zipla:t<g0?zs:zr,bas:-.14*Math.max(atis,uz*(1-ind)),elA:eA,elU:eU,elTur:'acik',arada:bt?()=>topu(...bt,36,.6):null});
 if(tb)topu(...tb,34,t*3);for(const q of dus)if(q[0]=='h')topu(q[1],q[2],34,t*-6);if(rb&&rb!=='el')topu(rb[0],rb[1],36,t*4);
 etiket('41 YAŞINDA',480,434,asma((t-kb('s4',0)+.05)/.26,1)*(1-eo((t-at[0]+.42)/.16)),HAR,LAC,50);
 const nn=Math.round(24*eo((t-at[0]-.35)/.62));sayac(190,508,String(nn),'SAYI',asma((t-Y24+.1)/.26,.9),son_(t-at[2]-.5,10,5),MAK);
 sayac(190,738,String(Math.round(12*eo((t-R12)/Math.max(.3,AL-R12)))),'RİBAUNT',asma((t-R12+.08)/.26,.9),son_(t-AL,10,5),'#A9301A')}
// ---------- 4: Adem Bona
function bayrak(a,b,G,t){const L=G*1.5,n=48,tv=bayrak.c||(()=>{const c_=document.createElement('canvas');c_.width=600;c_.height=400;const g=c_.getContext('2d'),D=(X_,Y_,r,f)=>{g.beginPath();g.arc(X_,Y_,r,0,7);g.fillStyle=f;g.fill()};g.fillStyle='#E30A17';g.fillRect(0,0,600,400);D(200,200,100,'#fff');D(225,200,80,'#E30A17');g.beginPath();for(let i=0;i<5;i++){const u=Math.PI+i*4*Math.PI/5,X_=328+Math.cos(u)*50,Y_=200+Math.sin(u)*50;i?g.lineTo(X_,Y_):g.moveTo(X_,Y_)}g.closePath();g.fillStyle='#fff';g.fill();return bayrak.c=c_})();
 rr(a-14,b-22,10,480,5,'#DDE3F2');da(a-9,b-26,12,HAR);for(let i=0;i<n;i++){const u=i/n,dy=Math.sin(t*3.6-u*6)*13*u;x.drawImage(tv,i*600/n,0,600/n,400,a+u*L,b+dy,L/n+1,G);x.fillStyle=`rgba(40,0,10,${.13+.13*Math.sin(t*3.6-u*6+1.2)*u})`;x.fillRect(a+u*L,b+dy,L/n+(i<n-1?0:1),G)}}
function yer4(t){isik(720,560,430,'255,240,190',.6);bayrak(78,410,228,t);
 const ck=eio((t-KA+.3)/.28),vr=son_(t-KA-.02,16,6),zp=Math.sin(cl((t-KA+.25)/.5)*3.1416)*14,ag=Math.sin(t*1.5)*.012,sel=eio((t-AD+.2)/.3)*(1-eio((t-KA+.5)/.25)),EY=444-zp-vr*5;
 const bn={gor:'arka',egim:.01+ag+ck*.02,kolA:[.20,.10],kolU:[mix(.20,2.15,sel),mix(.10,2.75+Math.sin(t*9)*.22,sel)]},bb={gor:'arka',egim:-.01-ag-ck*.02,kolU:[.20,.10],kolA:[.42,.05]};
 const bx=674,ax=896,tp=[ax+66,YR-168-zp*.6];
 Fc(ax,YR,384,{...FB,...bb,bas:-.05*ck,zipla:zp*.6,yazi:'BABA',elU:[(ax+bx)/2+10,EY+2,ck,1],elTurU:'acik',elA:[tp[0]+16,tp[1]+10,1,1],elTurA:'tut',arada:()=>topu(...tp,38,.5)});
 const H=Fc(bx,YR,396,{...FA,...bn,sac:'#1D1216',bas:.05*ck,zipla:zp,yazi:'BONA',elA:[(ax+bx)/2-8,EY,ck,1],elTurA:'acik',elTurU:sel>.3?'acik':'rahat'});
 // çak anında ışınlar ve konfeti
 {const l=t-KA-.02,h=H.elA;if(l>0&&l<.4){const q=l/.4;x.globalAlpha=1-q;for(let i=0;i<12;i++){const u=i*.5236,r0=mix(34,86,eo(q));ciz(h[0]+Math.cos(u)*r0,h[1]+Math.sin(u)*r0,h[0]+Math.cos(u)*(r0+34),h[1]+Math.sin(u)*(r0+34),9,HAR)}x.globalAlpha=1}
  if(l>0)for(let i=0;i<34;i++){const a=60+rnd(i)*960,v=l-rnd(i+40)*.35;if(v<0)continue;const b=395+v*(190+rnd(i+9)*170);if(b<840)grup(a+Math.sin(v*4+i)*22,b,v*5+i,1,()=>di(-9,-5,18,10*Math.abs(Math.cos(v*6+i))+2,KZ[i%5]))}}
 kart(320,772,500,'Adem Bona',['Milli basketbolcu, 76ers oyuncusu'],asma((t-AD+.06)/.28,.8),'#E30A17')}
// ---------- 5: mahalle sahası, izleyiciye soru. Dev top yuvarlanarak açar
const SEN={ust:'#17A398',serit:'#F6EFE0',alt:'#24405E',altBoy:'kisa',sac:'#4A2C22',ayakkabi:'#F0F0F0'},BBN={ust:'#F6EFE0',serit:'#C9BFA8',alt:'#4A5578',sac:'#8C8C96',ayakkabi:'#7A4632'};
function mahalle(t){x.fillStyle=lg(0,380,0,790,[0,'#5CC3F0'],[1,'#D5F1F7']);x.fillRect(0,120,W,700);isik(900,470,250,'255,250,210',.95);for(const[a,b,s]of[[170,600,1],[960,640,.8]]){const d=Math.sin(t*.5+a)*12;for(const[c_,e,r]of[[-52,8,30],[0,-8,44],[52,8,32]])da(a+d+c_*s,b+e*s,r*s,'#fff')}
 for(const[a,w,h,f]of[[0,170,180,'#F2A66A'],[150,130,120,'#E9805F'],[800,140,130,'#E9805F'],[920,170,200,'#F2C06A']]){di(a,790-h,w,h,f);for(let i=0;i<Math.floor(w/44);i++)for(let j=0;j<Math.floor(h/54);j++)rr(a+18+i*44,790-h+20+j*54,24,30,3,'rgba(255,255,255,.65)')}
 for(let i=0;i<9;i++)da(270+i*68,780,34+rnd(i)*14,'#4FA36B');di(0,784,W,250,'#C9573C');di(0,784,W,9,'#fff');x.beginPath();x.ellipse(540,880,360,60,0,3.14,6.29);x.lineWidth=7;x.strokeStyle='rgba(255,255,255,.75)';x.stroke();
 const at=YB-.2,l=(t-at)/.6,fl=son_(t-at-.6,14,3.5),zp=Math.sin(cl((t-at+.12)/.55)*3.1416)*16,ks=eio((t-at+.36)/.24)*(1-eio((t-at-.55)/.35)),ck=eio((t-at+.62)/.24)*(1-eio((t-at+.32)/.2)),B=236;
 rr(530,740,20,YR-736,4,'#5B6480');const ic=l>=1&&l<1.4;pota(540,712,.74,fl,ic?()=>topu(0,(l-1)*2.5*100,42,t*4):null);
 // SEN: sürer, çöker, şut atar, sonra kolunu indirir. BABAN: bloğa uzanır, sonra elleri belinde bakar
 const s0={egim:.08,bacA:[.22,-.02],bacU:[-.14,-.3],kolA:[.3,1.1],kolU:[.6,1.5]},s1={egim:.24,bacA:[.78,-.42],bacU:[.28,-.7],kolA:[.4,1.8],kolU:[.5,1.9]};let p=Fg(Fg(s0,s1,ck),DU.sut,ks);
 const sb=sek(t,2.1),q=eio((t-at+.42)/.34),tb=l<0?[mix(300,292,q),mix(YR-30-sb*84,YR-B-32-zp*.5,q)]:null,sevin=eio((t-at-.7)/.3);
 if(sevin>0)p=Fg(p,{egim:-.03,bacA:[.14,.02],bacU:[-.14,-.2],kolA:[2.55,3.0],kolU:[2.3,2.8]},sevin);
 Fc(244,YR,B,{...SEN,...p,zipla:zp+Math.max(0,Math.sin((t-at-.75)*7))*10*sevin*(t<at+1.7),bas:-.12*ks,elA:tb?[tb[0]-mix(2,12,q),tb[1]+mix(-30,20,q),1]:null,elU:tb&&q>.1?[tb[0]+8,tb[1]+14,q]:null,elTur:sevin>.5?'yumruk':'acik'});
 const bz=Math.sin(cl((t-at)/.6)*3.1416)*18,bl=eio((t-at+.1)/.22)*(1-eio((t-at-.55)/.35)),bp=Fg({egim:.05,bacA:[.16,.0],bacU:[-.14,-.24],kolA:[-.62,.72],kolU:[-.35,.85]},{egim:.02,bacA:[.12,-.05],bacU:[-.10,-.3],kolA:[2.5,2.9],kolU:[2.2,2.7]},bl);
 Fc(836,YR,B+6,{...BBN,...bp,yon:-1,zipla:bz,bas:mix(.02,-.16,bl),elTur:bl>.3?'acik':'yumruk'});
 if(tb)topu(...tb,30,t*3);else if(l<1)topu(mix(300,540,l),mix(YR-B-36-zp*.5,700,l)-Math.sin(l*3.1416)*34,30+2*l,t*6);else if(!ic){const q=t-at-.84;topu(540,YR-31-Math.abs(Math.sin(q*6))*46*Math.exp(-q*1.2),31,q*2)}
 {const e=asma((t-G6-.5)/.3,.7);etiket('SEN',128,690,e,'#0F7D75','#fff',36);etiket('BABAN',962,690,e,'#4A5578','#fff',36)}
 {const e=asma((t-G6-.32)/.3,.7);if(e>0)grup(540,464,0,e,()=>{rr(-452+7,-66+8,904,132,22,golge);rr(-452,-66,904,132,22,LAC);met('SEN BABANI',0,-36,42,KREM);met('YENEBİLİR MİYDİN?',0,27,76,HAR)})}
 etiket('Yorumlara yaz',540,592,asma((t-MI-.15)/.28,.9),MER,KREM,42)}
function dokus(t){const l=(t-G6)/.62;if(l<=0)return;const R=640,a=mix(-R-40,1080+R*1.9,l*.55+eio(l)*.45);if(l>=1)return mahalle(t);
 x.save();x.beginPath();x.rect(0,0,Math.max(0,a),1000);x.clip();mahalle(t);x.restore();topu(a,560,R,(a/R))}
// ---------- kapanış
function kapanis(t){const l=t-G7;if(l<=0)return;x.save();x.beginPath();x.arc(850,640,eio(l/.42)*1250,0,7);x.clip();x.fillStyle=lg(0,340,0,900,[0,'#1B3FA6'],[1,'#5B2A9A']);x.fillRect(0,0,W,1000);
 x.save();x.translate(850,600);x.rotate(t*.06);for(let i=0;i<14;i++){x.rotate(6.2832/14);po([[0,0],[1300,-120],[1300,120]],'rgba(255,220,130,.10)')}x.restore();
 const g=asma((l+.1)/.34,.9);topu(846,620-Math.abs(son_(l-.3,6,2.2))*60,178*Math.max(.05,g),t*1.6);
 const e=asma((l-.12)/.3,.8);if(e>0)grup(352,622,-.012,e,()=>{met('Takip et',-4,-64,142,KREM);rr(-292,40,584,108,20,MER);met('@sabahabertr',0,97,72,KREM)});x.restore()}
function sahne(t){if(t<G6+.65){const k=kam(t);salon(t,k);[yer0,yer1,yer2,yer3,yer4].forEach((f,n)=>{const a=(n-k)*SA;if(Math.abs(a)<1150){x.save();x.translate(a,0);f(t);x.restore()}});
  x.fillStyle=(()=>{const q=x.createRadialGradient(540,620,400,540,620,820);q.addColorStop(0,'rgba(10,8,40,0)');q.addColorStop(1,'rgba(10,8,40,.45)');return q})();x.fillRect(0,0,1080,990)}
 dokus(t);kapanis(t)}
// ---------- kanca altyazısı iki satır: kapakta kancanın tamamı okunsun
const altyaziA=altyazi;altyazi=t=>{const q=cum('s1');if(t>q.s+.25)return altyaziA(t);const k=q.k;let i=0;while(i<k.length-1&&t>=k[i+1].b-.03)i++;x.save();x.letterSpacing='-1px';x.font=F(900,64);const S=[k.slice(0,2),k.slice(2)],w=S.map(s=>s.reduce((a,z)=>a+x.measureText(z.m).width,0)+(s.length-1)*18),T=Math.max(...w);
 rr(540-T/2-32,924,T+64,138,26,LAC);x.textBaseline='middle';S.forEach((s,j)=>{let a=540-w[j]/2;const y=961+j*64;for(const z of s){const g=x.measureText(z.m).width;if(z===k[i])rr(a-9,y-32,g+18,64,12,MER);x.fillStyle=KREM;x.fillText(z.m,a,y+4);a+=g+18}});x.restore()};
var SAHNE={kategori:'SPOR',kaynak:'AA, Habertürk',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'bordo',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','saskin'],[YE-.1,'ikiEl','saskin'],[G2+.2,'dinlen','sicak'],[ILK-.05,'bir','anlat'],[OG+.1,'dinlen','sicak'],[G3+.2,'dinlen','anlat'],[SK-.05,'yukari','yukari'],[G4+.1,'dinlen','sicak'],[Y24-.05,'yukariSol','yukariSol'],[R12+.1,'dinlen','anlat'],[G5+.2,'dinlen','sicak'],[AD-.05,'gogus','gulus'],[G6+.1,'dinlen','merak'],[YB-.05,'anlat','merak'],[G7-.1,'dinlen','sicak'],[kb('s7',1)-.05,'onay','gulus']])};
