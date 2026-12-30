// Ediz Gürel satrançta dünya ikincisi (31 Aralık 2026). Avatar üstte, anlatım altta: sahne y 975..1920, önemli olan 1100-1500 arasında.
// Çekimler düz kesmeyle geçer (yonetim.md). Olaylar söylenen kelimeye bağlı. Yüz ve logo yok, taşlar ve saat temsilidir.
LAC='#0C2A30';KREM='#FFF5DF';MER='#E8432E';HAR='#FFC83A';TUR='#1F8A83';
const K2=kb('s2',0)-.14,K3=kb('s3',0)-.16,K4=kb('s4',0)-.16,K5=kb('s5',0)-.18,K6=kb('s6',0)-.14,K7=kb('s7',0)-.14,FL=1690;
const YAS=kb('s1',0),KRAL=kb('s1',4),KARSI=kb('s1',5),RAK=kb('s2',3),YEN=kb('s2',4),FIN=kb('s2',5),YIR=kb('s3',1),CARL=kb('s3',5),SURE=kb('s4',2),BIT=kb('s4',3),GITT=kb('s5',1),AMA=kb('s5',2),DUN=kb('s5',4),IKN=kb('s5',5),ARK=kb('s6',2),YENR=kb('s6',4);
const KIR=['#E8432E','#A82A1C','#FF7B62'],SIY=['#26323F','#141C26','#45576B'],BEY=['#FFF3D8','#D3BE97','#FFFFFF'],ALT=['#F2B632','#B97C14','#FFE08A'],GUM=['#D5DEE6','#93A3B1','#FFFFFF'];
const dev=(m,a,y,p,e,f=KREM,r=0)=>{if(e<=0)return;grup(a,y,r,e,()=>{x.letterSpacing='-1px';x.lineJoin='round';x.font=F(900,p);x.textAlign='center';x.textBaseline='middle';x.lineWidth=p*.2;x.strokeStyle=LAC;x.strokeText(m,0,4);met(m,0,4,p,f);x.letterSpacing='0px'})};
const etiket=(m,a,y,w,h,p,e,f=HAR,r=0,yz=LAC)=>{if(e<=0)return;grup(a,y,r,e,()=>{rr(-w/2+6,-h/2+9,w,h,h*.24,'rgba(0,10,14,.4)');rr(-w/2,-h/2,w,h,h*.24,f);met(m,0,3,p,yz)})};
// kişi tanıtma: ad ve altında kim olduğu
const kisi=(ad,kim,a,y,e,w=560)=>{if(e<=0)return;x.save();x.globalAlpha=cl(e);x.translate((1-eo(e))*-60,0);rr(a-w/2,y-56,w,112,16,LAC);di(a-w/2,y-56,12,112,MER);met(ad,a+4,y-18,54,KREM);met(kim,a+4,y+28,31,HAR,600);x.restore()};
const vin=(a,b,r)=>{const g=x.createRadialGradient(a,b,r*.45,a,b,r);g.addColorStop(0,'rgba(2,14,18,0)');g.addColorStop(1,'rgba(2,14,18,.62)');x.fillStyle=g;x.fillRect(0,960,W,960)};
const kam=(cx,cy,s,f)=>{x.save();x.translate(cx,cy);x.scale(s,s);x.translate(-cx,-cy);f();x.restore()};
// ---------- satranç taşları: tek siluet, gölge ve ışık tonu. Taban (0,0), şah 216 birim
const TAS={};{const gv=(p,H,g=30)=>{p.roundRect(-48,-18,96,18,6);p.roundRect(-39,-35,78,19,8);p.addPath(new Path2D(`M-${g} -33 C-14 -58 -13 -84 -12 -${H} L12 -${H} C13 -84 14 -58 ${g} -33 Z`));p.roundRect(-25,-H-7,50,12,6)};
 let p=new Path2D();gv(p,80);p.moveTo(25,-108);p.arc(0,-108,25,0,6.2832);TAS.piyon=p;
 p=new Path2D();gv(p,126);p.roundRect(-20,-H_(126),40,9,4);p.addPath(new Path2D('M-16 -138 L-31 -182 Q0 -198 31 -182 L16 -138 Z'));p.roundRect(-5,-216,10,30,2);p.roundRect(-14,-208,28,10,2);TAS.sah=p;
 p=new Path2D();gv(p,116);p.addPath(new Path2D('M-15 -124 L-33 -172 L-16 -156 L0 -178 L16 -156 L33 -172 L15 -124 Z'));p.moveTo(8,-183);p.arc(0,-183,8,0,6.2832);TAS.vezir=p;
 p=new Path2D();gv(p,88,32);p.addPath(new Path2D('M-22 -94 L-28 -134 L-16 -134 L-16 -124 L-6 -124 L-6 -134 L6 -134 L6 -124 L16 -124 L16 -134 L28 -134 L22 -94 Z'));TAS.kale=p;
 p=new Path2D();gv(p,96);p.addPath(new Path2D('M-14 -102 C-32 -124 -12 -146 0 -160 C12 -146 32 -124 14 -102 Z'));p.moveTo(6,-164);p.arc(0,-164,6,0,6.2832);TAS.fil=p}
function H_(h){return h+16}
const tas=(tip,a,b,s,[f,g,i],r=0,ez=0,gl=1)=>{const p=TAS[tip];if(gl){x.fillStyle='rgba(0,12,16,.38)';x.beginPath();x.ellipse(a+10*s,b,62*s,13*s,0,0,7);x.fill()}
 x.save();x.translate(a,b);x.rotate(r);x.scale(s*(1+ez*.5),s*(1-ez));x.fillStyle=g;x.fill(p);x.save();x.clip(p);x.translate(-9,-1);x.fillStyle=f;x.fill(p);x.restore();x.save();x.clip(p);x.fillStyle=i;x.globalAlpha=.55;x.beginPath();x.ellipse(-11,-100,3.4,46,.04,0,7);x.fill();x.fillRect(-36,-30,34,4);x.restore();x.restore()};
const tac=(a,b,s,r=0)=>grup(a,b,r,s,()=>{po([[-34,0],[-40,-42],[-18,-22],[0,-52],[18,-22],[40,-42],[34,0]],ALT[0]);po([[6,0],[10,-38],[18,-22],[40,-42],[34,0]],ALT[1]);rr(-36,-4,72,12,4,ALT[2]);for(const[q,w]of[[-40,-44],[0,-55],[40,-44]])da(q,w,6,ALT[2])});
// ---------- salon: koyu yeşil duvar, spot, seyirci
function salon(t,kx=0,sp=540){x.fillStyle=lg(0,975,0,FL,[0,'#0B3439'],[1,'#17636A']);x.fillRect(-200,940,W+400,FL-930);
 for(let i=-1;i<8;i++)di(i*180-kx*.3,940,8,FL-940,'rgba(255,245,223,.05)');
 x.save();x.globalCompositeOperation='lighter';x.fillStyle=lg(0,960,0,FL,[0,'rgba(255,236,180,.26)'],[1,'rgba(255,236,180,0)']);x.beginPath();x.moveTo(sp-70,940);x.lineTo(sp+70,940);x.lineTo(sp+430,FL);x.lineTo(sp-430,FL);x.fill();x.restore();
 for(let s=0;s<2;s++)for(let i=0;i<13;i++){const a=i*98-60+s*48-kx*(.45+s*.15),b=FL-(s?128:176)+Math.sin(t*1.7+i*2.3+s)*3,f=s?'#0D3C42':'#125056';da(a,b,25,f);rr(a-38,b+22,76,170,30,f)}
 x.fillStyle=lg(0,FL-34,0,1920,[0,'#C98F54'],[.25,'#9A6234'],[1,'#4B2A17']);x.fillRect(-200,FL-34,W+400,400);di(-200,FL-34,W+400,5,'#F0BE82');isikli(sp,FL+24,420,60,'rgba(255,232,170,.34)')}
// ---------- kişiler
const EDZ={ust:'#E8432E',alt:'#26324A',sac:'#2A1B18',ten:'#E9B48C',kol:'uzun',ayakkabi:'#FFF5DF'},CAR={ust:'#2F5FA8',alt:'#1C2433',sac:'#C99A55',ten:'#F0C3A0',kol:'uzun',ayakkabi:'#6B4A2E'},AMR={ust:'#5B6675',alt:'#22303A',sac:'#5A3A22',ten:'#EDBE9A',kol:'uzun',ayakkabi:'#26323F'},ARD={ust:'#F2B632',alt:'#2B4A66',sac:'#1D1A20',ten:'#D79C70',kol:'uzun',ayakkabi:'#FFF5DF'};
const OT={bacA:[1.46,.04],bacU:[1.4,-.10]},BOY=560,SO=BOY/700;
function sandalye(a,yon){const h=FL-168*SO+6;for(const q of[-44,34])rr(a+q*yon-5,h,10,FL-h,3,'#3A2012');rr(a-58,h-2,116,18,7,'#8A4B26');rr(a-yon*66-8,h-180,16,190,7,'#8A4B26');rr(a-yon*66-8,h-180,7,190,4,'#A9623A')}
const MY=FL-262*SO;
function masa(kr){for(const q of[-128,116]){rr(540+q,MY+14,14,FL-MY-14,3,'#3A2012')}rr(376,MY,328,22,6,'#B9743F');di(376,MY,328,5,'#E9B27A');rr(420,MY-10,240,11,3,'#2A3A34');for(let i=0;i<8;i++)di(424+i*29,MY-9,29,8,i%2?'#1C5B57':'#FFF3D8')}
// satranç saati (küçük, masada)
const saatK=(a,b)=>{rr(a-34,b-34,68,34,6,'#6B3A1E');for(const q of[-15,15]){da(a+q,b-16,12,'#FFF5DF');ciz(a+q,b-16,a+q+4,b-24,2,'#26323F')}};
// ---------- 1: dev şah, küçük piyon
function tahta(t){x.fillStyle=lg(0,975,0,1400,[0,'#071F25'],[1,'#17636A']);x.fillRect(-100,940,W+200,900);isik(700,1240,430,'255,214,130',.5);
 const P=(u,v)=>{const z=1+v*.42;return[540+(u-3.6)*330/z,1300+470/z]};for(let v=7;v>=-1;v--)for(let u=-3;u<11;u++){const o=v<0?-.7:v;po([P(u,o),P(u+1,o),P(u+1,v+1),P(u,v+1)],(u+v)&1?'#17625E':'#F3E2BD')}
 x.fillStyle=lg(0,1395,0,1560,[0,'rgba(7,31,37,.75)'],[1,'rgba(7,31,37,0)']);x.fillRect(-100,1395,W+200,170)}
function c1(t){const in_=.34,v=cl(t/in_),y=-150*(1-v*v),car=t-in_,ez=car>0?.13*Math.exp(-car*9)*Math.cos(car*22):-.04,sar=car>0?Math.exp(-car*8)*Math.sin(car*48)*11:0;
 kam(560,1400,mix(1,1.05,eio(t/2.6)),()=>{x.translate(0,sar);tahta(t);
  for(const[q,a,b,s]of[['kale',930,1452,.55],['fil',480,1452,.55]])tas(q,a,b,s,SIY);
  // şah iner, piyona doğru eğilir
  const eg=-.085*eio((t-KRAL+.1)/.5)-.02*Math.sin(t*1.6)*cl(car);tas('sah',760,1660+y,2.38,SIY,eg,ez,car>0);
  if(car>0)grup(760+Math.sin(eg)*495,1660-Math.cos(eg)*468*(1-ez),eg,1,()=>{});
  if(car>0&&car<.7)for(let i=0;i<10;i++){const s=i%2?1:-1,k=eo(car/.7);x.globalAlpha=(1-k)*.7;da(760+s*(120+k*(90+rnd(i)*150)),1652-k*rnd(i+4)*60,16+22*k*rnd(i+9),'#F3E2BD')}x.globalAlpha=1;
  // piyon: sarsıntıda geri seker, "karşı"da çömelip bir kare öne sıçrar
  const g=eo(car/.32),h1=car>0&&car<.32?Math.sin(car/.32*Math.PI)*46:0,z0=KARSI-.12,cm=eio((t-z0+.16)/.16),l=cl((t-z0)/.34),h2=Math.sin(l*Math.PI)*92,in2=t-z0-.34,px=mix(330,268,g)+128*eio(l);
  const pe=l<=0?.2*cm*(t>z0-.16):in2>0?.18*Math.exp(-in2*10)*Math.cos(in2*20):-.08;
  isik(px,1560,170,'255,120,90',.35);tas('piyon',px,1668-h1-h2,1.5,KIR,-.10*(1-g)*0+.05*Math.sin(t*2)-.12*Math.sin(l*Math.PI),pe,1)});
 const e1=1,e2=asma((t-KARSI+.08)/.26,1.4);dev('18 YAŞINDA',322,1160,88,e1+.05*son_(t,14,5),HAR,-.02);dev('KRALA KARŞI!',352,1256,76,mix(0,1,e2),KREM,-.02);vin(560,1400,860)}
// ---------- 2: yarı final masası
function c2(t){const l=t-K2,kx=eio(l/3.4)*60;const sev=eio((t-FIN+.05)/.32),dus=t-YEN-.1;
 kam(540,1450,1.02,()=>{x.save();x.translate(-kx*.35+12,0);salon(t,kx);
  sandalye(232,1);sandalye(848,-1);
  // Ediz'in eli: taşa uzanır, yay çizerek rakibin şahına sürer
  const al=eio((t-RAK+.25)/.28),ge=eio((t-YEN+.18)/.30),bir=eio((t-YEN-.34)/.35),hx=mix(mix(400,462,al),562,ge)-bir*150,hy=mix(MY-34,MY-106,al)-Math.sin(ge*Math.PI)*70-Math.sin(bir*Math.PI)*20+bir*50;
  const zor=eio((dus-.1)/.4);
  FIGUR.ciz(232,FL,BOY,{...EDZ,...OT,gor:'yan',yon:1,golge:false,egim:mix(.16+.10*ge*(1-bir),-.02,sev),elTur:sev>.3?'yumruk':'tut',...(sev>0?{kolA:[mix(1.0,2.75,sev),mix(1.6,2.95+.12*Math.sin(t*12),sev)],kolU:[mix(1,2.5,sev),mix(1.5,2.8+.12*Math.sin(t*12+1),sev)]}:{elA:[hx,hy,1,1],kolU:[.7,1.55]})});
  FIGUR.ciz(848,FL,BOY,{...AMR,...OT,gor:'yan',yon:-1,golge:false,egim:mix(.16,.34,zor),bas:.38*zor,elTur:'rahat',kolA:[mix(.75,.95,zor),mix(1.5,2.5,zor)],kolU:[.7,1.5]});
  masa();saatK(540,MY-10);
  const vx=mix(466,566,ge),vy=MY-10-(al-bir>0?mix(0,34,al)*(1-bir)+Math.sin(ge*Math.PI)*70:0),q=eo(cl(dus/.5)),dy=dus>0?Math.min(1,dus/.5):0;
  tas('kale',430,MY-10,.42,BEY,0,0,0);tas('vezir',vx,vy,.48,BEY,.22*Math.sin(ge*Math.PI),0,0);
  if(dus<=0)tas('sah',606,MY-10,.48,SIY,0,0,0);else if(dus<1.2){const s_=dus-.5,yy=mix(MY-10,FL+4,dy*dy)-(s_>0?Math.abs(Math.sin(s_*9))*26*Math.exp(-s_*5):0);tas('sah',606+q*52,yy,.48,SIY,1.62*eo(dus/.3),0,0)}else tas('sah',658,FL+4,.48,SIY,1.62,0,0);
  x.restore()});vin(540,1420,860);
 const k=eio((t-FIN+.1)/.2);kisi('EDİZ GÜREL','18 yaşında milli satranççı',540,1162,(l-.05)/.25*(1-k));
 const s1=asma((t-YEN-.12)/.26,1.4);etiket('2,5 - 0,5',540,MY+92,300,92,68,s1,KREM,-.03);dev('FİNALDE!',620,1158,108,asma((t-FIN+.04)/.26,1.3),HAR,-.02)}
// ---------- 3: Carlsen ve 21 kupa
const kupa=(a,b,s,R=ALT)=>grup(a,b,0,s,()=>{for(const d of[-1,1]){x.beginPath();x.arc(d*27,-62,14,0,7);x.lineWidth=7;x.strokeStyle=R[1];x.stroke()}x.fillStyle=R[1];x.fill(KUP);x.save();x.clip(KUP);x.translate(-8,0);x.fillStyle=R[0];x.fill(KUP);x.restore();rr(-19,-78,7,34,3,R[2]);rr(-24,-12,48,13,3,'#3A2012')}),KUP=new Path2D('M-30 -88 L30 -88 C30 -52 20 -40 6 -36 L6 -22 L18 -12 L-18 -12 L-6 -22 L-6 -36 C-20 -40 -30 -52 -30 -88 Z');
function c3(t){const l=t-K3,w=(1-eo(l/.32))*760,ad=.052;kam(540,1400,mix(1.07,1,eio(l/2.6)),()=>{x.save();x.translate(w,0);salon(t,200,300);
  for(let r=0;r<3;r++){const y=1366+r*124;rr(452,y,572,12,4,'#8A4B26');di(452,y,572,3,'#D9965C')}
  let n=0;for(let i=0;i<21;i++){const s=t-YIR-i*ad+.05,e=asma(s/.2,1.3);if(s>0){n++;const r=Math.floor(i/7),d=(1-eo(s/.2))*-40;kupa(494+(i%7)*81,1366+r*124+d,e)}}
  const v=eio((t-CARL+.05)/.35);
  FIGUR.ciz(222,FL,560,{...CAR,gor:'yan',yon:1,egim:.02+.02*Math.sin(t*2),bas:-.06*v,kolA:[mix(-.05,.5,v),mix(.25,2.0,v)],kolU:[mix(.1,.62,v),mix(.4,1.9,v)],bacA:[.12,.04],bacU:[-.1,-.16]});
  if(n)dev(n+' KEZ',736,1178,118,(t<CARL-.12?1:0)+.12*(1-eo((t-YIR-20*ad)/.25))*(n==21),HAR);x.restore()});
 vin(560,1400,880);kisi('MAGNUS CARLSEN','21 dünya şampiyonluğu, Norveç',736,1176,(t-CARL+.12)/.22,570)}
// ---------- 4: saat, yetişemeyen el
function c4(t){const l=t-K4,b=t-BIT;kam(420,1360,mix(1,1.13,eio(l/1.5)),()=>{x.fillStyle=lg(0,975,0,1700,[0,'#1B1016'],[.5,'#4A1A1C'],[1,'#7A2A20']);x.fillRect(-100,900,W+200,1100);isik(400,1330,460,'255,170,90',.5);
  di(-100,1640,W+200,460,'#7A4422');di(-100,1640,W+200,6,'#E0A062');for(let i=0;i<6;i++)di(-100,1700+i*62,W+200,3,'rgba(40,16,6,.3)');
  x.translate(0,120);const zil=b>0?Math.sin(b*70)*7*Math.exp(-b*3.5):0;x.save();x.translate(zil,0);x.fillStyle='rgba(20,6,4,.45)';x.beginPath();x.ellipse(560,1526,450,24,0,0,7);x.fill();
  const bas_=0;rr(262,1112+0,120,60,14,MER);rr(262,1112,120,14,8,'#FF8B72');rr(738,1142,120,44,14,'#5B6675');
  rr(130,1160,860,360,46,'#6B3A1E');rr(130,1160,860,340,46,'#96562D');rr(154,1180,812,18,9,'rgba(255,220,170,.28)');
  for(const[a,ed]of[[336,1],[784,0]]){da(a,1340,142,'#4A2512');da(a,1336,130,ed&&b>0?rk('#FFF5DF','#FFB9A6',.5+.5*Math.sin(b*16)):'#FFF5DF');for(let i=0;i<12;i++){const u=i*Math.PI/6;ciz(a+Math.sin(u)*106,1336-Math.cos(u)*106,a+Math.sin(u)*(i%3?116:120),1336-Math.cos(u)*(i%3?116:120),i%3?5:9,'#26323F')}
   // ibre 12'ye yaklaşır; kırmızı bayrak yatarken düşer
   const u=ed?(b>0?0:-.62*(1-cl((t-K4)/(BIT-K4)))-.02):-1.5;ciz(a,1336,a+Math.sin(u)*96,1336-Math.cos(u)*96,11,'#26323F');da(a,1336,13,'#26323F');met(ed?'EDİZ':'CARLSEN',a,1398,ed?38:30,ed?MER:'#5B6675');
   const f=ed?eo(cl(b/.14))+(b>.14?son_(b-.14,26,9)*.2:0):0;if(ed)grup(a+4,1218,mix(1.5,.05,f),1,()=>{ciz(0,0,0,34,5,MER);po([[0,8],[0,36],[30,22]],MER)});else grup(a+4,1218,.05,.8,()=>{ciz(0,0,0,34,5,'#5B6675')})}
  x.restore();
  // el yukarıdan yay çizerek gelir, düğmenin hemen üstünde donar
  const g=eio((t-SURE+.2)/(BIT-SURE+.34)),dn_=b>0?eio((b-.12)/.5):0,hx=mix(20,250,g),hy=mix(980,1056,g)-Math.sin(g*Math.PI)*36-dn_*18+(b>0?son_(b,30,8)*4:0);
  boru([[hx-260,hy-150,54],[hx-46,hy-30,42]],KIR[1]);boru([[hx-260,hy-158,50],[hx-48,hy-36,38]],KIR[0]);grup(hx-40,hy-30,2.05,1,()=>rr(-36,-14,72,30,8,KREM));x.save();el(hx-30,hy-22,2.05,[1,.75,.55,.35,.5],-1,1.35);x.restore()});
 vin(420,1360,820);const e=cl(b/.16);if(b>0){x.globalAlpha=.4*(1-eo(b/.4));di(0,975,W,945,'#fff');x.globalAlpha=1;etiket('SÜRE BİTTİ!',600,1300,640,136,100,1+.7*(1-eo(e)),MER,-.05,'#fff')}}
// ---------- 5: kürsü
function madalya(H,t,t0){const l=t-t0;if(l<0)return;const a=son_(l,9,2.6)*.5,e=asma(l/.2,1.2),[p,q]=H.boyun;x.save();x.translate(p,q+6);x.rotate(a);x.scale(e*.72,e*.72);ciz(-13,-4,0,54,7,MER);ciz(13,-4,0,54,7,MER);da(0,70,25,GUM[1]);da(-2,69,22,GUM[0]);met('2',-1,71,27,'#5B6B78');x.restore()}
function c5(t){const l=t-K5,b=320,Y1=FL-114,Y2=FL-66,Y3=FL-40,X2=300;kam(420,FL,mix(1.4,1.3,eio(l/1.6)),()=>{salon(t,90,t<AMA?600:340);
  const kur=(a,y,n,f,g)=>{di(a-118,y,236,FL+6-y,g);di(a-118,y,220,FL+6-y,f);di(a-124,y-8,248,14,KREM);met(n,a-6,y+(n=='1'?60:n=='2'?38:24),n=='1'?72:n=='2'?58:34,'rgba(255,245,223,.95)')};
  kur(780,Y3,'3','#1F6E70','#14504F');kur(X2,Y2,'2','#2A8C86','#1A625F');kur(540,Y1,'1','#C98F1E','#8E6114');
  // kupa ortadan Carlsen'in eline gider
  const g=eio((t-GITT+.12)/.42),kx=mix(330,618,g),ky=mix(FL-250,FL-290,g)-Math.sin(g*Math.PI)*46;
  FIGUR.ciz(540,Y1-8,232,{...CAR,gor:'on',elTur:'tut',kolU:[.2,.1],golge:false,...(g>.55?{elA:[618,FL-286,eio((g-.55)/.4),1]}:{kolA:[mix(.2,1.9,g),mix(.2,2.5,g)]})});kupa(kx,ky+18,.95);
  // Ediz: yürür, çömelir, ikinci basamağa sıçrar, dizleri kırılır, yumruğunu kaldırır
  const z=DUN-.42,yu=eio((t-AMA+.45)/.62),a0=mix(-60,150,yu),s=cl((t-z)/.42),co=eio((t-z+.14)/.14)*(s<=0),ax=a0+(X2-150)*eio(s),yr=mix(FL,Y2-8,s>0?eio(s*1.4):0),hp=Math.sin(s*Math.PI)*104,in_=t-z-.42,ki=in_>0?Math.exp(-in_*9)*Math.cos(in_*13):0,ku=eio((in_-.12)/.26);
  let D=FIGUR.gec(FIGUR.DUR.dik,FIGUR.yuru(a0/26,.45),yu<1&&s<=0?1-cl((yu-.85)/.15):0);if(co>0)D=FIGUR.gec(D,FIGUR.DUR.hazir,co);if(s>0&&s<1)D=FIGUR.gec(FIGUR.DUR.hazir,FIGUR.DUR.sicra,s*2);if(s>=1)D=FIGUR.gec(FIGUR.DUR.dik,FIGUR.DUR.hazir,Math.max(0,ki)*.8);
  if(ku>0)D={...D,kolA:[mix(D.kolA[0],2.7,ku),mix(D.kolA[1],3.0+.1*Math.sin(t*11),ku)],kolU:[mix(D.kolU[0],-.3,ku),mix(D.kolU[1],1.3,ku)]};
  const H=FIGUR.ciz(ax,yr,250,{...D,...EDZ,gor:'yan',yon:1,zipla:hp,elTurA:'yumruk',golge:s<=0||s>=1});madalya(H,t,IKN-.12);
  });
 const kn=t-DUN-.1;if(kn>0)for(let i=0;i<34;i++){const a=rnd(i)*W,v=260+rnd(i+3)*220,y=1070+((kn*v+rnd(i+8)*120)),r=t*(3+rnd(i)*5);if(y>1640)continue;grup(a+Math.sin(t*3+i)*18,y,r,1,()=>{x.scale(1,Math.cos(t*8+i));di(-9,-6,18,12,[MER,HAR,'#FFF5DF','#5ED1C4'][i%4])})}
 vin(500,1400,880);const e=asma((t-DUN+.04)/.26,1.2);dev('DÜNYA İKİNCİSİ!',540,1150,98,e,KREM,-.015);etiket('Türk tarihinde ilk',835,1330,350,72,39,asma((t-IKN-.1)/.24,1.2),HAR,.03)}
// ---------- 6: karşı sandalyeye arkadaş gelir
function c6(t){const l=t-K6;kam(560,1450,mix(1,1.04,eio(l/2.4)),()=>{salon(t,20,620);sandalye(232,1);sandalye(848,-1);
  const dv=eio((l-.25)/.35);FIGUR.ciz(232,FL,BOY,{...EDZ,...OT,gor:'yan',yon:1,golge:false,egim:.1,elTur:'acik',kolA:[mix(.7,1.25,dv),mix(1.5,1.65+.1*Math.sin(t*5),dv)],kolU:[.7,1.5]});
  masa();saatK(540,MY-10);for(const[q,a,r]of[['kale',430,BEY],['vezir',482,BEY],['vezir',596,SIY],['sah',636,SIY]])tas(q,a,MY-10,.44,r,0,0,0);
  const v=eo(l/1.05),a=mix(1260,930,v),w=1-cl((l-.7)/.3),k=eio((t-YENR+.1)/.3);
  const D=FIGUR.gec(FIGUR.DUR.dik,FIGUR.yuru(-a/34,.45),w);if(k>0){D.kolA=[mix(D.kolA?.[0]??0,1.15,k),mix(D.kolA?.[1]??.2,2.95+.1*Math.sin(t*13),k)];D.bas=.12*k}
  FIGUR.ciz(a,FL,BOY-20,{...D,...ARD,gor:'yan',yon:-1,egim:(D.egim||0)-.05*k,elTurA:'acik'})});
 vin(560,1420,880);dev('ARKADAŞIN?',510,1148,82,asma((t-ARK+.06)/.26,1.2),HAR,.02);dev('EDİZ',225,1236,52,asma((l-.1)/.24,1),KREM);
 for(let i=0;i<2;i++)dev('?',[640,740][i],[1258,1310][i],[110,80][i],asma((t-YENR-i*.14)/.26,1.6),MER,(i?.18:-.12)+Math.sin(t*4+i)*.05)}
// ---------- 7: takip
function c7(t){const l=t-K7;tahta(t);const e=asma((l-.02)/.26,.9),h=cl((l-.2)/.4),q=Math.sin(h*Math.PI)*60;tas('piyon',540,1700-q,1.25,KIR,0,l>.6?.12*Math.exp(-(l-.6)*10):0);tac(540,1700-q-152-(1-eo((l-.25)/.35))*160,1.05*cl((l-.2)*9));
 if(e>0)grup(540,1270,0,e,()=>{rr(-330,-104,680,240,34,'rgba(0,10,14,.4)');rr(-340,-116,680,240,34,MER,'#FFF5DF',8);met('Takip et',0,-40,122,'#fff');met('@sabahabertr',0,64,60,KREM)});vin(540,1400,900)}
function sahne(t){(t<K2?c1:t<K3?c2:t<K4?c3:t<K5?c4:t<K6?c5:t<K7?c6:c7)(t)}
var SAHNE={duzen:'ust',kategori:'SPOR',kaynak:'TRT Haber, NTV',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'yesil',vakit:'gece',
 sunucu:oyun([[0,'dinlen','saskin'],[KRAL-.1,'anlat','saskin'],[K2+.15,'dinlen','anlat'],[FIN-.1,'onay','gulus'],[K3+.2,'dinlen','merak'],[YIR,'anlatSol','saskin'],[K4+.05,'dinlen','ciddi'],[BIT-.05,'ikiEl','saskin'],[K5+.1,'dinlen','ciddi'],[DUN-.05,'iki','gulus'],[K6+.1,'dinlen','merak'],[YENR-.1,'anlat','merak'],[K7+.05,'onay','gulus']])};
