// 1 dakikada felsefe sınavı (2 Ocak 2027, Atahan'ın isteği), avatarlı bölünmüş ekranın üst yarısı. 10. sınıf: FEL.10.1.1, 10.2.1, 10.2.2, 10.3.1, 10.4.1.
// Dünya: kil rengi antik vazo. Sayfalar arasında mermer sütun geçer, altta meander kuşağı kayar. Her konunun bir rengi var ve video boyunca değişmez.
// Tanımlar, temsilciler ve örnekler MEB 10. sınıf felsefe ders kitabı ve destekleme kitabından (yonetim.md).
LAC='#2B1A3E';KREM='#FFF6E6';MER='#D4502A';HAR='#EDB13C';
const MUR='#2B1A3E',FEL='#C4461F',DIL='#0F746E',MAN='#3A4BB0',VAR_='#50781F',BIL='#8E2C72',SOL='#74667F',KIL='#F3DFC4',MRM='#F7F1E8',MRG='#D9CCBE',KIR='#C22F1F',YES='#2F7D3B';
const ADS=['s2','s3','s4','s5','s6','s7','s8','s9','s10','s11','s14','s12','s13'],G=ADS.map(a=>kb(a,0)-.3),kam=t=>G.reduce((a,g)=>a+eio((t-g)/.48),0);
const gel=(t,a,d=.3,m=1)=>asma((t-a+.05)/d,m),sol=(t,a,d=.25)=>eo((t-a+.05)/d);
const saydam=(k,f)=>{if(k<=0)return;x.save();x.globalAlpha*=cl(k);f();x.restore()};
const ok=(a,b,c_,d,w,f)=>{const u=Math.atan2(d-b,c_-a),l=Math.hypot(c_-a,d-b),h=Math.min(w*2.1,l*.6);if(l<3)return;x.save();x.translate(a,b);x.rotate(u);if(l-h>w/2)ciz(0,0,l-h,0,w,f);po([[l-h-2,-w*1.45],[l,0],[l-h-2,w*1.45]],f);x.restore()};
const kart=(a,y,w,h,f='#fff',k=MUR,lw=6,r=22)=>{rr(a+7,y+9,w,h,r,'rgba(43,26,62,.16)');rr(a,y,w,h,r,f,k,lw)};
const hap=(m,cx,cy,p,f,e=1,y='#fff',pad=56)=>{if(e<=0)return;grup(cx,cy,0,e,()=>{x.font=F(900,p);const w=x.measureText(m).width+pad,h=p*1.55;rr(-w/2+4,-h/2+6,w,h,h/2,'rgba(43,26,62,.18)');rr(-w/2,-h/2,w,h,h/2,f);met(m,0,p*.05,p,y)})};
// ---------- zemin: kil, meander kuşağı, sayfa aralarında sütun
function zemin(k){const g=x.createLinearGradient(0,380,0,970);g.addColorStop(0,'#F8E9D3');g.addColorStop(1,'#EFD3B0');x.fillStyle=g;x.fillRect(0,330,W,670);
 di(0,906,W,70,'#B5401C');const o=(k*1150)%64;x.strokeStyle=KIL;x.lineWidth=6;x.beginPath();for(let a=-o-64;a<W+64;a+=64){x.moveTo(a,956);x.lineTo(a,916);x.lineTo(a+48,916);x.lineTo(a+48,946);x.lineTo(a+18,946);x.lineTo(a+18,931);x.lineTo(a+32,931);x.moveTo(a,956);x.lineTo(a+64,956)}x.stroke();di(0,900,W,7,MUR)}
function sutun(a){x.save();x.translate(a,0);x.scale(.64,1);a=0;rr(a-52,392,104,26,6,MRM,MUR,5);rr(a-42,418,84,20,6,MRG,MUR,5);di(a-34,438,68,436,MRM);for(let j=0;j<4;j++)di(a-27+j*16,438,6,436,MRG);ciz(a-34,438,a-34,874,5,MUR);ciz(a+34,438,a+34,874,5,MUR);rr(a-48,872,96,30,6,MRM,MUR,5);x.restore()}
function baslik(n,m,f,t,a){const e=gel(t,a,.28,1);if(e<=0)return;x.font=F(900,54);const w=x.measureText(m).width+128;grup(60+w/2,456,0,e,()=>{rr(-w/2+6,-42+8,w,84,42,'rgba(43,26,62,.18)');rr(-w/2,-42,w,84,42,f);da(-w/2+42,0,31,'#fff');met(n,-w/2+42,3,46,f);met(m,-w/2+92,3,54,'#fff',900,'left')})}
// ---------- mermer düşünür büstü (kimse değil), taban orta noktası (a,y)
function bust(a,y,s,t,kas=0){x.save();x.translate(a,y);x.scale(s,s);x.lineJoin='round';const ana=(p,f)=>{x.fillStyle=f;x.fill(p);x.strokeStyle=MUR;x.lineWidth=6;x.stroke(p)};
 rr(-62,-34,124,34,6,MRG,MUR,6);rr(-40,-56,80,24,4,MRM,MUR,6);
 const g=new Path2D('M-104,-58 C-112,-112 -74,-128 -34,-138 L34,-138 C74,-128 112,-112 104,-58 Q0,-40 -104,-58Z');ana(g,MRM);const k_=new Path2D('M-34,-136 Q-10,-96 62,-64 M-52,-128 Q-26,-84 30,-58');x.strokeStyle=MRG;x.lineWidth=7;x.stroke(k_);
 x.translate(0,-140);x.rotate(Math.sin(t*1.7)*.03);rr(-26,-22,52,34,4,MRG,MUR,6);
 for(const[q,w,r]of[[-58,-110,24],[58,-110,24],[-54,-148,26],[54,-148,26],[-26,-172,28],[26,-172,28],[0,-178,26],[-62,-76,18],[62,-76,18]])da(q,w,r+3,MUR);
 for(const[q,w,r]of[[-58,-110,24],[58,-110,24],[-54,-148,26],[54,-148,26],[-26,-172,28],[26,-172,28],[0,-178,26],[-62,-76,18],[62,-76,18]])da(q,w,r-3,MRG);
 ana(new Path2D('M-54,-130 Q-54,-160 0,-160 Q54,-160 54,-130 L52,-62 Q40,-6 0,-4 Q-40,-6 -52,-62Z'),MRM);
 ana(new Path2D('M-53,-78 Q-44,-64 -28,-68 Q0,-78 28,-68 Q44,-64 53,-78 L50,-36 Q38,22 0,28 Q-38,22 -50,-36Z'),MRG);
 x.strokeStyle='#BBA999';x.lineWidth=5;x.stroke(new Path2D('M-26,-30 Q-22,-6 -28,10 M0,-28 Q5,-4 0,18 M26,-30 Q22,-6 28,10'));
 x.beginPath();x.ellipse(0,-50,15,5+2*Math.abs(Math.sin(t*3)),0,0,7);x.fillStyle=MUR;x.fill();
 for(const q of[-1,1]){x.beginPath();x.ellipse(q*24,-104,12,9,0,0,7);x.fillStyle='#fff';x.fill();x.strokeStyle=MUR;x.lineWidth=5;x.stroke();x.lineCap='round';ciz(q*11,-122+kas*5*q,q*38,-126-kas*9*q,8,MUR);x.lineCap='butt'}
 x.strokeStyle=MUR;x.lineWidth=5;x.stroke(new Path2D('M-4,-106 L-10,-76 L6,-76'));x.restore();x.lineJoin='miter'}
// düşünce bulutu ve konuşma balonu
function bulut(a,b,w,h,f='#fff',k=MUR,lw=6,kuy=0){const D=[];const n=Math.max(5,Math.round(w/70));for(let j=0;j<n;j++){const q=-w/2+w*(j+.5)/n;D.push([q,-h/2+h*.16+(j%2?6:0),h*.27],[q,h/2-h*.16-(j%2?6:0),h*.27])}D.push([-w/2+h*.08,0,h*.33],[w/2-h*.08,0,h*.33]);x.save();x.translate(a,b);for(const[q,z,r]of D)da(q,z,r+lw,k);rr(-w/2,-h/2+h*.1,w,h*.8,h*.3,f);for(const[q,z,r]of D)da(q,z,r,f);if(kuy){for(const[q,z,r]of[[kuy*(w/2+h*.34),h*.42,h*.10],[kuy*(w/2+h*.56),h*.60,h*.065]]){da(q,z,r+lw,k);da(q,z,r,f)}}x.restore()}
function balon(a,b,w,h,f='#fff',k=MUR,lw=6,ky=-1){x.save();x.translate(a,b);const p=new Path2D();p.roundRect(-w/2,-h/2,w,h,h*.28);const q=new Path2D(`M${ky*w*.34},${h/2-4} L${ky*w*.40},${h/2+h*.26} L${ky*w*.16},${h/2-4}Z`);x.lineJoin='round';x.strokeStyle=k;x.lineWidth=lw*2;x.stroke(p);x.stroke(q);x.fillStyle=f;x.fill(p);x.fill(q);x.lineJoin='miter';x.restore()}
const kalp=(s,f=KIR)=>{x.save();x.scale(s,s);const p=new Path2D('M0,40 C-70,-6 -44,-54 -14,-44 Q-3,-40 0,-26 Q3,-40 14,-44 C44,-54 70,-6 0,40Z');x.fillStyle=f;x.fill(p);x.strokeStyle=MUR;x.lineWidth=6;x.stroke(p);x.restore()};
function baykus(t){const p=new Path2D('M-50,-44 L-40,-70 L-18,-56 Q0,-60 18,-56 L40,-70 L50,-44 Q62,54 0,60 Q-62,54 -50,-44Z');x.lineJoin='round';x.fillStyle='#A8703A';x.fill(p);x.strokeStyle=MUR;x.lineWidth=6;x.stroke(p);x.lineJoin='miter';x.beginPath();x.ellipse(0,24,27,28,0,0,7);x.fillStyle='#E8C594';x.fill();const g=(t%2.3)>.14?1:.12;for(const q of[-1,1]){da(q*21,-24,20,'#fff');x.beginPath();x.arc(q*21,-24,20,0,7);x.strokeStyle=MUR;x.lineWidth=5;x.stroke();x.beginPath();x.ellipse(q*21,-24,10,10*g,0,0,7);x.fillStyle=MUR;x.fill()}po([[-8,-12],[8,-12],[0,4]],HAR,MUR,4);for(let j=0;j<3;j++)ciz(-12+j*12,16,-7+j*12,24,4,'#A8703A')}
function atom(r,t){for(let j=0;j<3;j++){x.save();x.rotate(j*Math.PI/3);x.beginPath();x.ellipse(0,0,r,r*.36,0,0,7);x.strokeStyle=MAN;x.lineWidth=5;x.stroke();const u=t*3+j*2;da(Math.cos(u)*r,Math.sin(u)*r*.36,7,MUR);x.restore()}da(-6,-3,10,KIR);da(7,-2,10,HAR);da(0,8,10,KIR)}
function elma(s,bos){x.save();x.scale(s,s);const p=new Path2D('M0,-40 C-30,-66 -76,-44 -70,8 C-66,52 -30,76 0,60 C30,76 66,52 70,8 C76,-44 30,-66 0,-40Z');if(!bos){x.fillStyle=KIR;x.fill(p);x.beginPath();x.ellipse(-38,-8,11,22,.3,0,7);x.fillStyle='rgba(255,255,255,.55)';x.fill()}x.strokeStyle=bos?'#A79AAE':MUR;x.lineWidth=7;if(bos)x.setLineDash([15,13]);x.stroke(p);x.setLineDash([]);x.lineCap='round';ciz(0,-42,8,-74,8,bos?'#A79AAE':MUR);x.lineCap='butt';if(!bos)po([[10,-62],[34,-82],[52,-70],[30,-56]],YES,MUR,5);x.restore()}
function serce(t,s,yon=1){x.save();x.scale(s*yon,s);x.lineJoin='round';const k=Math.sin(t*16)*34;po([[-44,0],[-92,-16],[-88,14]],'#7A4B2A',MUR,6);const p=new Path2D('M-52,2 Q-34,-38 14,-36 Q24,-60 50,-56 Q76,-48 70,-22 Q60,34 4,36 Q-34,34 -52,2Z');x.fillStyle='#B4743F';x.fill(p);x.strokeStyle=MUR;x.lineWidth=6;x.stroke(p);po([[70,-40],[94,-30],[70,-24]],HAR,MUR,5);da(54,-38,6,MUR);po([[-26,-10],[18,-12],[-22,-44-k]],'#8A552F',MUR,6);x.restore();x.lineJoin='miter'}
const soruK=(cx,cy,w,h,t,g,a)=>{if(t>a+.05)return;const e=gel(t,g);if(e>0)grup(cx,cy,0,e,()=>{x.setLineDash([16,12]);rr(-w/2,-h/2,w,h,22,'rgba(255,255,255,.45)','#B7A294',5);x.setLineDash([]);met('?',0,4,90,'#B7A294')})};
// ---------- 0: kanca
const HER=kb('s1',7);
function kanca(t){met('1 DAKİKADA',470,484,120,MUR);rr(60,556,960,122,18,FEL);met('FELSEFE SINAVI',540,625,104,'#fff');
 bust(186,900,.63,t,Math.sin(t*2.5)*.8);const c_=sol(t,HER-.3,.2);
 if(c_<1)saydam(1-c_,()=>{const S=['NEDEN?','GERÇEK Mİ?','NASIL?'],i=Math.min(2,Math.floor(t/.85)),l=t-i*.85;bulut(690,792,500,128,'#fff',MUR,7,-1);grup(690,792,0,i?asma(l/.22,1):1,()=>met(S[i],0,4,88,[MAN,KIR,DIL][i]))});
 [['FELSEFE',FEL,470,746],['DİL',DIL,680,746],['MANTIK',MAN,896,746],['VARLIK',VAR_,500,846],['BİLGİ',BIL,778,846]].forEach(([m,f,cx,cy],i)=>hap(m,cx,cy,50,f,gel(t,HER-.2+i*.08,.25,1.2)))}
// ---------- 1: bilgelik sevgisi
function felsefe(t){baslik('1','FELSEFE',FEL,t,kb('s2',0));
 const a=gel(t,kb('s2',2)),b=gel(t,kb('s2',3));
 if(b>0)grup(226,614,0,b,()=>{kart(-166,-104,332,208);x.save();x.translate(0,-28);const u=1+.06*Math.sin(t*6);kalp(1.1*u);x.restore();met('SEVGİ',0,50,46,KIR);met('philia',0,84,30,SOL,700)});
 if(b>0)met('+',432,614,90,MUR);
 if(a>0)grup(638,614,0,a,()=>{kart(-166,-104,332,208);x.save();x.translate(0,-34);x.scale(.9,.9);baykus(t);x.restore();met('BİLGELİK',0,50,46,'#8A552F');met('sophia',0,84,30,SOL,700)});
 const s=gel(t,kb('s2',3)+.3);if(s>0)grup(918,614,0,s,()=>{met('=',-78,0,80,MUR);met('felsefe',24,-2,40,FEL)});
 [['MERAK',kb('s2',5),166],['ŞÜPHE',kb('s2',6)-.05,444],['SORGULAMA',kb('s2',7)+.05,788]].forEach(([m,an,cx],i)=>{const e=gel(t,an);hap(m,cx,808,48,[DIL,BIL,FEL][i],e,'#fff',50);if(i&&e>.9)ok([0,282,560][i],808,[0,326,606][i],808,11,MUR)})}
// ---------- 2: beş meşale, batıdan doğuya
function yol(t){baslik('1','FELSEFE',FEL,t,0);hap('MÖ 6-4. YÜZYIL',660,456,44,HAR,gel(t,G[1]+.3),MUR);
 [['AKDENİZ',kb('s3',1),706],['MEZOPOTAMYA',kb('s3',2),690],['İRAN',kb('s3',3),674],['HİNDİSTAN',kb('s3',4),690],['ÇİN',kb('s3',0),706]].forEach(([m,an,y],i)=>{const cx=140+i*200,y0=i%2?812:770;rr(cx-36,y-24,72,20,5,MRM,MUR,5);di(cx-25,y-4,50,y0-y-20,MRM);for(let j=0;j<3;j++)di(cx-18+j*15,y-4,5,y0-y-20,MRG);ciz(cx-25,y-4,cx-25,y0-24,5,MUR);ciz(cx+25,y-4,cx+25,y0-24,5,MUR);rr(cx-34,y0-26,68,16,4,MRM,MUR,5);
  x.beginPath();x.moveTo(cx-34,y-46);x.lineTo(cx+34,y-46);x.lineTo(cx+16,y-22);x.lineTo(cx-16,y-22);x.closePath();x.fillStyle='#8A552F';x.fill();x.strokeStyle=MUR;x.lineWidth=5;x.stroke();
  const e=gel(t,an,.35,1.4),w=Math.sin(t*11+i*2)*6;if(e>0){isik(cx,y-84,110,'255,170,50',.7*cl(e));x.save();x.translate(cx,y-44);x.scale(e,e);x.beginPath();x.moveTo(-28,0);x.bezierCurveTo(-44,-34,-10,-50,w,-94);x.bezierCurveTo(12,-56,42,-36,28,0);x.closePath();x.fillStyle='#F2622B';x.fill();x.strokeStyle=MUR;x.lineWidth=5;x.stroke();x.beginPath();x.moveTo(-14,-2);x.bezierCurveTo(-20,-22,-4,-30,w*.6,-54);x.bezierCurveTo(8,-30,20,-20,14,-2);x.closePath();x.fillStyle=HAR;x.fill();x.restore()}
  saydam(.45+.55*cl(e),()=>met(m,cx,y0+14,i==1?36:38,MUR))});
 }
// ---------- 3: dil ve düşünme
function dil(t){baslik('2','DİL VE DÜŞÜNME',DIL,t,kb('s4',0));
 [[kb('s4',6),'AYNI ŞEY'],[kb('s4',10),'DİL ARAÇ'],[kb('s4',14),'ETKİLEŞİR']].forEach(([an,m],i)=>{const cx=210+i*330,e0=gel(t,G[2]+.3+i*.1),s=sol(t,an-.3);if(e0<=0)return;grup(cx,706,0,e0,()=>{kart(-148,-182,296,360,s>.5?'#fff':'#FBF0DF',s>.5?DIL:'#B9A9A0',s>.5?8:5);
  const yk=Math.sin(t*3+i)*4;bulut(0,-112+yk,168,74,'#E7EAFB',MUR,5);met('düşünme',0,-110+yk,40,MAN,800);balon(0,40,190,70,'#D5F0EA',MUR,4);met('dil',0,42,46,DIL,900);
  const q=gel(t,an-.25);if(q>0){if(i==0)grup(0,-34,0,q,()=>met('=',0,0,84,KIR));if(i==1)ok(0,-60,0,-60+52*q,14,KIR);if(i==2){ok(-26,-60,-26,-60+52*q,13,KIR);ok(26,-6,26,-6-52*q,13,KIR)}}
  const d=gel(t,an,.28,1.3);if(d>0)grup(0,134,0,d,()=>{rr(-132,-34,264,68,16,DIL);met(m,0,3,45,'#fff')})})})}
// ---------- 4: önerme ve argüman
const ONC=kb('s5',7),SNC=kb('s5',9),ARG=kb('s5',10);
function mantik(t){baslik('3','MANTIK',MAN,t,kb('s5',0));const g=eio((t-ONC+.3)/.35);
 if(g<1)saydam(1-g,()=>{const e=gel(t,kb('s5',2)-.25);if(e>0){grup(540,622,0,e,()=>{kart(-400,-82,800,164,'#fff',MAN,7);met('ÖNERME',-368,-50,30,SOL,800,'left');met('“Serçe bir kuştur.”',-60,14,64,MUR);x.save();x.translate(318,4);serce(t,.72,-1);x.restore()})}
  [['DOĞRU',kb('s5',4),300,YES],['YANLIŞ',kb('s5',6),780,KIR]].forEach(([m,an,cx,f],i)=>{const d=gel(t,an,.28,1.4);if(d>0)grup(cx,806,i?.03:-.03,d,()=>{rr(-190,-56,380,112,20,'#fff',f,9);met(m,0,4,78,f)})});const v=gel(t,kb('s5',5)-.2);if(v>0)grup(540,806,0,v,()=>met('ya da',0,0,46,SOL))});
 if(g>0)saydam(g,()=>{[['1. ÖNCÜL','Bütün kuşlar kanatlıdır.',ONC-.1,584],['2. ÖNCÜL','Serçe bir kuştur.',ONC+.25,694],['SONUÇ','Serçe kanatlıdır.',SNC,834]].forEach(([e_,m,an,y],i)=>{const e=gel(t,an),r=i==2;if(e>0)grup(420,y,0,e,()=>{kart(-360,-46,720,92,r?MAN:'#fff',r?MUR:MAN,6,18);met(e_,-334,2,34,r?HAR:MAN,900,'left');met(m,-160,3,44,r?'#fff':MUR,800,'left')})});
  const o=gel(t,SNC-.15);if(o>0)ok(420,746,420,746+38*o,16,KIR);const q=gel(t,ARG,.3,1.3);if(q>0){x.lineCap='round';x.beginPath();x.moveTo(800,540);x.lineTo(822,540);x.lineTo(822,878);x.lineTo(800,878);x.strokeStyle=MUR;x.lineWidth=8;x.stroke();x.lineCap='butt';grup(930,800,0,q,()=>{met('ARGÜMAN',0,0,36,KIR)});}
  x.save();x.translate(934,670+Math.sin(t*5)*12);serce(t,.9,-1);x.restore()})}
// ---------- 5: akıl yürütme türleri
function turler(t){baslik('3','AKIL YÜRÜTME',MAN,t,0);
 [['TÜMDENGELİM','genelden özele',kb('s6',0),kb('s6',2)],['TÜMEVARIM','özelden genele',kb('s6',3),kb('s6',5)],['ANALOJİ','benzerlik kurma',kb('s6',6),kb('s6',8)]].forEach(([m,al,an,ad],i)=>{soruK(210+i*330,706,296,356,t,G[4]+.25+i*.06,an-.1);const e=gel(t,an-.1);if(e<=0)return;grup(210+i*330,706,0,e,()=>{kart(-152,-182,304,360,'#fff',MAN,6);const u=eio((t-an-.05)/.6),N=[-84,-28,28,84];
  if(i==0){da(0,-106,58,'#C9D0F4');da(0,-106,44,MAN);met('GENEL',0,-104,25,'#fff');ok(0,-40,0,-40+50*u,13,KIR);if(u>.6)grup(0,38,0,asma((u-.6)/.4),()=>{da(0,0,20,HAR);x.beginPath();x.arc(0,0,20,0,7);x.strokeStyle=MUR;x.lineWidth=5;x.stroke()});if(u>.8)met('özel',48,40,32,MUR,800,'left')}
  if(i==1){N.forEach((q,j)=>{const s=gel(t,an+j*.1,.2);if(s>0){da(q,-142,17*s,HAR);x.beginPath();x.arc(q,-142,17*s,0,7);x.strokeStyle=MUR;x.lineWidth=5;x.stroke()}});met('özel',0,-100,32,MUR,800);ok(0,-76,0,-76+44*u,13,KIR);if(u>.6)grup(0,18,0,asma((u-.6)/.4),()=>{da(0,0,56,'#C9D0F4');da(0,0,42,MAN);met('GENEL',0,2,25,'#fff')})}
  if(i==2){x.save();x.translate(-66,-90);x.scale(1.02,1.02);serce(t,.66);x.restore();x.save();x.translate(58,10);serce(t+.2,.66,-1);x.restore();grup(-78,6,0,u,()=>met('≈',0,0,88,KIR))}
  const d=gel(t,ad,.28,1.2);met(al,0,148,33,SOL,700);if(d>0)grup(0,94,0,d,()=>{rr(-142,-28,284,58,14,MAN);met(m,0,3,37,'#fff')})})})}
// ---------- 6: safsata, herkes yapıyor
const SAF=kb('s7',4);
function safsata(t){baslik('3','SAFSATA',MAN,t,G[5]+.2);hap('mantık hatası',640,456,42,KIR,gel(t,SAF+.25));
 const R=[['#C4461F','#33202A'],['#0F746E','#6B4226'],['#EDB13C','#1F1A24'],['#8E2C72','#33202A'],['#50781F','#8A552F']];const v=46,l=t-G[5];
 R.forEach(([u,s],i)=>{const px=100+i*172+l*v;FIGUR.ciz(px,896,226,{...FIGUR.yuru(l*v/26+i*.9,.45),gor:'yan',yon:1,ust:u,alt:'#2B2F55',sac:s,ten:['#E8AE85','#C98B5E','#F0C39B','#B97A50','#E8AE85'][i],kol:'uzun',ayakkabi:'#fff',sacTur:i%2?'uzun':'kisa'})});
 const e=gel(t,kb('s7',0));if(e>0)grup(540,578,0,e,()=>{balon(0,0,900,122,'#fff',MUR,6,-1);met('“Herkes yapıyor, o hâlde doğru.”',0,4,54,MUR,800)});
 const d=cl((t-SAF+.05)/.16);if(d>0)grup(600,730,-.09,mix(2.1,1,eo(d)),()=>{x.globalAlpha*=d;rr(-300,-80,600,160,22,'rgba(255,246,230,.94)',KIR,12);met('SAFSATA',0,5,128,KIR)})}
// ---------- iki karşıt görüş: [akım, cevap, temsilci, renk, çizim, akım anı, cevap anı]
function ikili(t,P){P.forEach(([m,c_,kim,f,ikon,a1,a2],i)=>{if(i)soruK(790,706,452,360,t,P[0][5]-.1,a1-.1);const e=gel(t,a1-.1);if(e<=0)return;grup(290+i*500,706,0,e,()=>{kart(-230,-182,460,366,'#fff',f,7);met(m,0,-136,54,f);x.save();x.translate(-106,0);ikon(t);x.restore();const d=gel(t,a2,.28,1.5);if(d>0)grup(104,0,0,d,()=>{rr(-102,-58,204,116,20,f);met(c_,0,4,c_.length>4?54:c_.length>3?64:76,'#fff')});met(kim,0,138,36,SOL,700)})})}
function varMi(t){baslik('4','VARLIK',VAR_,t,kb('s8',0));const q=sol(t,kb('s8',4)-.2,.2);
 if(q<1)saydam(1-q,()=>{const e=gel(t,G[6]+.3);if(e>0)grup(236,730+Math.sin(t*3)*6,0,e*1.6,()=>elma(1,Math.sin((t-G[6])*6)<-.2));const s=gel(t,kb('s8',2));if(s>0)grup(690,720,0,s,()=>{met('VAR MI?',0,0,138,MUR)})});
 if(q>0)ikili(t,[['NİHİLİZM','YOK','Gorgias',KIR,()=>{elma(1,1)},kb('s8',4),kb('s8',5)],['REALİZM','VAR','Aristoteles',VAR_,()=>{elma(1)},kb('s8',6),kb('s8',7)]])}
// ---------- 8: varlık nedir
const dalga=(t)=>{x.save();x.beginPath();x.roundRect(-62,-50,124,100,18);x.clip();di(-62,-50,124,100,'#BFE4F2');for(let j=0;j<4;j++){x.beginPath();for(let q=-70;q<=70;q+=7)x[q==-70?'moveTo':'lineTo'](q,-26+j*25+Math.sin(q*.08+t*6+j)*7);x.strokeStyle=j%2?'#1C7FA8':MAN;x.lineWidth=9;x.stroke()}x.restore();rr(-62,-50,124,100,18,null,MUR,6)};
const ideaIk=t=>{x.scale(.84,.84);bulut(0,0,108,92,'#E7EAFB',MUR,5);x.save();x.rotate(Math.sin(t*2)*.12);po([[0,-28],[28,20],[-28,20]],HAR,MUR,5);x.restore()};
function neDir(t){baslik('4','VARLIK NE?',VAR_,t,0);[['İDEALİZM','idea','Platon',ideaIk,kb('s9',3),kb('s9',4)],['MATERYALİZM','madde','Demokritos',t=>atom(56,t),kb('s9',5),kb('s9',6)],['DÜALİZM','ruh + beden','Descartes',t=>{x.save();x.translate(-26,-18);x.scale(.62,.62);ideaIk(t);x.restore();x.save();x.translate(30,22);atom(36,t);x.restore()},kb('s9',7),kb('s9',8)],['OLUŞ FELSEFESİ','değişim','Herakleitos',dalga,kb('s9',10),kb('s9',12)]].forEach(([m,c_,kim,ik,a1,a2],i)=>{soruK(294+(i%2)*492,604+(i>>1)*188,460,160,t,G[7]+.25+i*.06,a1-.1);const e=gel(t,a1-.1);if(e<=0)return;grup(294+(i%2)*492,604+(i>>1)*188,0,e,()=>{kart(-234,-84,468,168,'#fff',VAR_,6);x.save();x.translate(-152,0);ik(t);x.restore();met(m,-68,-46,35,VAR_,900,'left');const d=sol(t,a2);saydam(d,()=>met(c_,-68+14*(1-d),6,c_.length>8?48:60,MUR,900,'left'));met(kim,-68,54,32,SOL,700,'left')})})}
// ---------- 9: bilgi mümkün mü
const kilit=(ac,f)=>{x.beginPath();x.save();x.translate(ac?34:0,ac?-10:0);x.rotate(ac?.35:0);x.arc(0,-28,34,Math.PI,0);x.lineTo(34,10);x.moveTo(-34,-28);x.lineTo(-34,ac?-14:10);x.strokeStyle=MUR;x.lineWidth=18;x.stroke();x.restore();rr(-56,0,112,84,16,f,MUR,7);da(0,34,12,MUR);di(-5,36,10,28,MUR)};
function mumkun(t){baslik('5','BİLGİ',BIL,t,kb('s10',0));const q=sol(t,kb('s10',4)-.2,.2);
 if(q<1)saydam(1-q,()=>{const e=gel(t,G[8]+.3);if(e>0)grup(300,680,0,e*1.5,()=>kilit(0,HAR));const s=gel(t,kb('s10',2));if(s>0)grup(700,710,0,s,()=>{met('MÜMKÜN',0,-48,112,MUR);met('MÜ?',0,62,112,BIL)})});
 if(q>0)ikili(t,[['SEPTİSİZM','HAYIR','Pyrrhon, Gorgias',KIR,()=>{x.translate(0,-22);kilit(0,'#C9BFCB')},kb('s10',4),kb('s10',5)],['DOGMATİZM','EVET','Sokrates, Descartes',BIL,()=>{x.translate(-8,-22);kilit(1,HAR)},kb('s10',6),kb('s10',7)]])}
// ---------- 10: bilginin kaynağı, dört kaynak tek ampulü yakar
const KAY=[['RASYONALİZM','akıl','Platon, Descartes',kb('s11',2),kb('s11',3)],['EMPİRİZM','deney','John Locke',kb('s11',4),kb('s11',5)],['KRİTİSİZM','akıl + deney','Kant',kb('s11',6),kb('s11',7)],['ENTÜİSYONİZM','sezgi','Bergson, Gazali',kb('s11',9),kb('s11',10)]];
function kaynak(t){baslik('5','BİLGİNİN KAYNAĞI',BIL,t,0);const n=KAY.reduce((a,k)=>a+sol(t,k[4]),0);
 KAY.forEach((k,i)=>{const u=eio((t-k[4]+.05)/.3),a=i%2?700:380,y=604+(i>>1)*188,b=i%2?600:480;if(u>0){x.lineCap='round';ciz(a,y,mix(a,b,u),mix(y,690,u),12,HAR);x.lineCap='butt'}});
 isik(540,680,70+n*36,'255,200,60',.25+n*.16);da(540,670,66,rk('#E6DACB','#FFCE4A',n/4));x.beginPath();x.arc(540,670,66,0,7);x.strokeStyle=MUR;x.lineWidth=7;x.stroke();rr(511,732,58,42,8,'#8C7F95',MUR,6);met('BİLGİ',540,673,38,MUR);
 KAY.forEach(([m,c_,kim,a1,a2],i)=>{soruK(i%2?845:235,604+(i>>1)*188,348,160,t,G[9]+.25+i*.06,a1-.1);const e=gel(t,a1-.1);if(e<=0)return;grup(i%2?845:235,604+(i>>1)*188,0,e,()=>{kart(-178,-84,356,168,'#fff',BIL,6);met(m,0,-46,m.length>11?38:42,BIL);const d=sol(t,a2);saydam(d,()=>met(c_,0,10,c_.length>8?50:64,MUR));met(kim,0,58,31,SOL,700)})})}
// ---------- 11: doğruluk
const DGR=kb('s14',3);
function dogru(t){baslik('5','DOĞRULUK',BIL,t,G[10]+.15);const a=gel(t,G[10]+.2),b=gel(t,G[10]+.3);
 if(a>0)grup(270,610,0,a,()=>{balon(0,0,400,140,'#fff',MUR,6);met('“Deniz mavidir.”',0,4,50,MUR,800)});
 if(b>0)grup(820,616,0,b,()=>{x.save();x.beginPath();x.roundRect(-190,-92,380,184,20);x.clip();di(-190,-92,380,90,'#CDEBF8');da(110,-50,26,HAR);di(-190,-8,380,110,'#1E78C8');for(let j=0;j<3;j++){x.beginPath();for(let q=-190;q<=190;q+=10)x[q==-190?'moveTo':'lineTo'](q,14+j*28+Math.sin(q*.05+t*4+j*2)*5);x.strokeStyle='#7FC0EE';x.lineWidth=6;x.stroke()}x.restore();rr(-190,-92,380,184,20,null,MUR,7)});
 const u=gel(t,kb('s14',1));if(u>0){ok(540,610,540+70*u,610,13,BIL);ok(540,610,540-50*u,610,13,BIL)}
 const d=gel(t,DGR,.28,1.5);if(d>0)grup(540,776,0,d,()=>{rr(-300,-46,600,92,46,YES);met('UYUŞUYOR: DOĞRU',0,4,56,'#fff')});
 const e=sol(t,G[10]+.5);saydam(e,()=>met('Ölçütler: uygunluk, tutarlılık, tümel uzlaşım, apaçıklık, yarar',540,860,32,MUR,700))}
// ---------- 12: soru ve gönderme
const SIR=kb('s12',4);
function soru(t){const e=gel(t,G[11]+.25);if(e>0)grup(470,486,0,e,()=>met('VARLIK VAR MI?',0,0,100,MUR));const s=gel(t,SIR-.05);if(s>0){const u=eio((t-SIR)/.9),px=mix(120,1000,u),py=780-Math.sin(u*Math.PI)*230;x.save();x.translate(px,py);x.rotate(mix(-.5,.6,u));x.scale(.62,.62);po([[-90,-10],[110,-50],[10,66]],'#fff',MUR,8);po([[-90,-10],[110,-50],[-20,22]],MAN,MUR,7);x.restore()}bust(540,810,.8,t,Math.sin(t*3));
 const a=gel(t,kb('s12',2)),b=gel(t,kb('s12',3));if(a>0)grup(216,676,-.04,a,()=>{rr(-146,-74,292,148,26,VAR_,'#fff',8);met('VAR',0,5,112,'#fff')});if(b>0)grup(864,676,.04,b,()=>{rr(-146,-74,292,148,26,KIR,'#fff',8);met('YOK',0,5,112,'#fff')});
 hap('SIRA ARKADAŞINA SOR',540,848,52,HAR,s,MUR)}
function takip(t){const e=asma((t-G[12]-.12)/.3,.9);if(e>0)grup(540,670,0,e,()=>{rr(-343,-96,700,220,34,'rgba(43,26,62,.25)');rr(-350,-106,700,220,34,MER,'#fff',8);met('Takip et',0,-38,118,'#fff');met('@sabahabertr',0,62,60,KREM);bust(-210,-104,.5,t)})}
function sahne(t){const k=kam(t);zemin(k);for(let n=1;n<=G.length;n++){const a=(n-k)*1150-35;if(a>-60&&a<W+60)sutun(a)}
 [kanca,felsefe,yol,dil,mantik,turler,safsata,varMi,neDir,mumkun,kaynak,dogru,soru,takip].forEach((f,n)=>{const a=(n-k)*1150;if(Math.abs(a)>=1149)return;x.save();x.translate(a,0);f(t);x.restore()});geriSay2(t)}
// geri sayan saat (fizik videosundaki yerinde ve biçimde)
function geriSay2(t){const k=Math.max(0,KON.sure-t),o=cl(k/KON.sure),[a,b]=[966,456];da(a+4,b+6,52,'rgba(43,26,62,.18)');da(a,b,52,'#fff');x.beginPath();x.moveTo(a,b);x.arc(a,b,52,-Math.PI/2,-Math.PI/2+o*2*Math.PI);x.closePath();x.fillStyle=o>.15?HAR:'#FF8E73';x.fill();da(a,b,39,'#fff');x.beginPath();x.arc(a,b,52,0,7);x.strokeStyle=MUR;x.lineWidth=6;x.stroke();met(String(Math.max(1,Math.min(60,Math.ceil(k)))),a,b+3,42,MUR)}
Object.assign(JEST,{dort:{sag:[838,1410,.05,1,1,1,1,0]},bes:{sag:[838,1410,.05,...AVUC]}});
const D_=(a,y='anlat')=>[a,'dinlen',y];
var SAHNE={sayac:false,      // sayacı kendisi çizer (geriSay2)
 kategori:'FELSEFE 10',kaynak:'MEB felsefe ders kitabı, 10. sınıf',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'lacivert',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','sicak'],[kb('s1',4),'ikiEl','gulus'],[kb('s2',0)-.1,'bir','anlat'],D_(kb('s2',3)),[kb('s3',0),'yukari','yukari'],D_(kb('s3',5),'sicak'),[kb('s4',0)-.1,'iki','anlat'],D_(kb('s4',4)),[kb('s4',11),'yukariSol','yukariSol'],[kb('s5',0)-.1,'uc','sicak'],D_(kb('s5',3)),[kb('s5',7),'yukari','yukari'],D_(ARG+.4),[kb('s6',3),'yukariSol','yukariSol'],D_(kb('s6',6),'sicak'),[kb('s7',0),'anlat','saskin'],D_(SAF,'ciddi'),[kb('s8',0)-.1,'dort','merak'],D_(kb('s8',4)),[kb('s8',6),'yukari','yukari'],D_(kb('s9',0),'merak'),[kb('s9',5),'yukariSol','yukariSol'],D_(kb('s9',8)),[kb('s9',10),'ikiEl','anlat'],[kb('s10',0)-.1,'bes','merak'],D_(kb('s10',4)),[kb('s10',6),'anlatSol','anlat'],D_(kb('s11',0),'merak'),[kb('s11',4),'yukari','yukari'],D_(kb('s11',6),'anlat'),[kb('s11',9),'gogus','sicak'],D_(kb('s14',0)),[DGR-.2,'anlat','gulus'],D_(kb('s12',0),'merak'),[SIR-.1,'ikiEl','gulus'],[kb('s13',0)+.05,'onay','gulus']])};
