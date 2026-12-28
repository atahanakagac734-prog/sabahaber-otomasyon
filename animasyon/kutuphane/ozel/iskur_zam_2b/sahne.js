// İŞKUR programlarında günlük ödeme zammı (28 Aralık 2026), avatarlı bölünmüş ekranın üst yarısı.
// Günlük ödeme = banknot destesi; üniversiteli destenin üstünde yükselir. Sahneler ekranı geçen dev banknotla değişir.
LAC='#0B1F63';KREM='#FFF6E0';MER='#FF4B2B';HAR='#FFC928';TUR='#0E9A63';
const YR=846,[G2,G3,G4,G5]=['s2','s3','s4','s5'].map(a=>kb(a,0)-.34),W1=[0,1,2,3].map(i=>kb('s1',i));
const golgeR='rgba(6,16,60,.32)';
// ---------- eşyalar
function nota(a,b,w,r=0,sy=1,f='#2FB477'){const h=w*.47;x.save();x.translate(a,b);x.rotate(r);x.scale(1,sy);rr(-w/2+w*.02,-h/2+w*.03,w,h,w*.035,golgeR);rr(-w/2,-h/2,w,h,w*.035,f);rr(-w*.455,-h*.4,w*.91,h*.8,w*.02,null,rk(f,'#FFFFFF',.55),w*.014);
 for(const d of[-1,1])da(d*w*.36,0,w*.05,rk(f,'#FFFFFF',.45));da(0,0,h*.34,rk(f,'#FFFFFF',.78));met('₺',0,h*.03,h*.52,rk(f,'#062A20',.45));x.restore()}
const jeton=(a,b,r,d)=>{x.save();x.translate(a,b);x.scale(Math.max(.16,Math.abs(Math.cos(d))),1);da(r*.06,r*.08,r,golgeR);da(0,0,r,'#E08F0C');da(0,0,r*.88,HAR);da(0,0,r*.72,'#FFDB62');met('₺',0,r*.05,r*1.08,'#A8620A');x.restore()};
// banknot destesi: orta a, tabanı YR, genişlik w, yükseklik h
function deste(a,w,h){x.save();x.beginPath();x.rect(a-w,300,2*w,YR-300);x.clip();const top=YR-h;po([[a-w/2,top],[a-w/2+26,top-16],[a+w/2+10,top-16],[a+w/2,top]],'#8BE0B4');
 for(let y=top,i=0;y<YR;y+=26,i++){const d=(i%3-1)*3;rr(a-w/2+d,y,w,24,4,i%2?'#23A067':'#2FB477');di(a-w/2+d+6,y+8,w-12,2,'rgba(255,255,255,.35)');di(a-w/2+d+6,y+15,w-12,2,'rgba(4,60,40,.25)')}x.restore()}
const kart=(a,b,w,h,f='#fff',r=24)=>{rr(a-w/2+7,b-h/2+10,w,h,r,golgeR);rr(a-w/2,b-h/2,w,h,r,f)};
// kep ve sırt çantası, FIGUR kancalarıyla
const kep=H=>{x.save();x.translate(...H.bas);x.scale(H.s*(H.yan?H.Y:1),H.s);x.rotate(H.be);const f='#141B47';x.beginPath();x.moveTo(-41,-10);x.quadraticCurveTo(0,H.yan?-20:-14,41,-14);x.lineTo(36,-56);x.lineTo(-36,-56);x.closePath();x.fillStyle=f;x.fill();po([[-78,-54],[0,-82],[78,-54],[0,-30]],'#26307A');po([[-78,-54],[0,-30],[78,-54],[78,-48],[0,-23],[-78,-48]],f);
 x.lineWidth=5;x.strokeStyle=HAR;x.beginPath();x.moveTo(0,-56);x.lineTo(-58,-46);x.lineTo(-60,-8);x.stroke();rr(-67,-12,14,26,5,HAR);x.restore()};
const canta=(f='#FFC928')=>({arka:H=>{x.save();const a=H.yan?H.T(-44,125):H.T(0,128),s=H.s;x.translate(...a);x.scale(s*H.Y,s);if(H.yan){rr(-66,-82,92,172,34,f);rr(-74,-2,40,74,16,rk(f,'#7A3A00',.22))}else rr(-86,-84,172,172,40,rk(f,'#7A3A00',.15));x.restore()},
 arada:H=>{const s=H.s;x.lineCap='round';if(H.yan){const p=[H.T(2,205),H.T(34,150),H.T(-10,78)];x.beginPath();x.moveTo(...p[0]);x.quadraticCurveTo(...p[1],...p[2]);x.lineWidth=15*s;x.strokeStyle=rk(f,'#7A3A00',.2);x.stroke()}else for(const d of[-1,1])ciz(...H.T(d*40,200),...H.T(d*44,95),15*s,f);x.lineCap='butt'}});
const OGR={ust:MER,alt:'#24306E',ten:'#E3A67C',sac:'#2A1B20',ayakkabi:'#FFFFFF',kol:'uzun',altBoy:'uzun'};
const ogrenci=(a,b,boy,o={})=>{const c_=canta();return FIGUR.ciz(a,b,boy,{...OGR,...c_,once:H=>{kep(H);if(o.son)o.son(H)},...o})};
// ---------- kampüs: gökyüzü, üniversite binası, çimen
function kampus(t,bx=250,bs=1,gx=540){x.fillStyle=lg(0,340,0,YR,[0,'#1535B8'],[.6,'#2F7BEE'],[1,'#8FDBFF']);x.fillRect(0,0,W,1000);
 x.save();x.translate(gx,640);x.rotate(t*.12);for(let i=0;i<12;i++){x.rotate(Math.PI/6);po([[0,0],[-105,-1100],[105,-1100]],'rgba(255,255,255,.055)')}x.restore();isik(gx,620,470,'255,240,190',.6);
 grup(bx,812,0,bs,()=>{const k='#BFD9FF',g='#93B8F2';di(-250,-26,500,30,g);di(-232,-44,464,20,k);di(-215,-190,430,150,'#7FA6E8');for(let i=0;i<6;i++){rr(-206+i*78,-186,24,144,4,k);di(-210+i*78,-192,32,10,'#D9E9FF')}di(-232,-214,464,26,k);po([[-250,-214],[0,-318],[250,-214]],g);po([[-196,-222],[0,-302],[196,-222]],k);da(0,-250,18,g)});
 di(0,808,W,200,'#1C8F5B');di(0,808,W,9,'#7BE0A5')}
const yagis=(t,n,m,ax,ge,a0=0)=>{for(let i=0;i<n;i++){const q=(t*(.42+.16*rnd(i+m))+rnd(i*3+m)+.2)%1,a=ax+rnd(i*7+m)*ge+Math.sin(t*2.2+i*2)*24,b=mix(330,900,q);if(i%3==2)jeton(a,b,22+rnd(i)*8,t*5+i);else nota(a,b,88+rnd(i)*30,Math.sin(t*2+i)*.5,Math.cos(t*3.4+i*1.7))}};
// ---------- 1: zam gelince deste yükselir, üniversiteli sıçrar
function s1(t){kampus(t,270,.92,845);const Z=W1[2],G=W1[3];jeton(848,578,188,Math.sin(t*1.5)*.5);yagis(t,9,5,560,470);
 const u=asma((t-Z+.04)/.45,1.3),cok=eio((t-Z+.26)/.2)*(1-eio((t-Z)/.12)),h=52+84*Math.max(0,u)-8*cok,j=(t-Z-.02)/.5,z=j>0&&j<1?Math.sin(j*Math.PI)*34:0,in_=son_(t-Z-.52,10,6),ilk=Math.abs(Math.sin(t*6.2))*12*(t<Z-.26?1:0);
 deste(848,340,h);const k=eo((t-Z)/.3),sl=Math.sin(t*8)*.16,dz=.55*cok+.25*Math.max(0,in_);
 ogrenci(848,YR-h-6,252,{gor:'on',zipla:z+ilk,bacA:[.09+dz,.05-dz*.6],bacU:[.09+dz,.05-dz*.6],kolA:[mix(1.5,2.55,k)-cok+sl,mix(2.35,2.8,k)-cok*1.4+sl],kolU:[mix(1.5,2.55,k)-cok-sl,mix(2.35,2.8,k)-cok*1.4-sl],elTur:'acik',bas:sl*.3});
 yagis(t+.4,3,31,640,420);
 const yz=(m,b,p,e,f=KREM)=>{if(e>0)grup(58,b,0,e,()=>{met(m,5,7,p,'rgba(6,16,60,.55)',900,'left');met(m,0,0,p,f,900,'left')})};
 yz('ÜNİVERSİTELİYE',450,67,asma((t+.3)/.24));yz('İŞKUR ZAMMI',536,83,asma((t+.28)/.24)*(1+.05*Math.max(0,son_(t-W1[1],9,5))));
 const g=asma((t-G+.06)/.26,1.6);if(g>0)grup(262,690,-.05+son_(t-G-.1,10,5)*.03,g,()=>{rr(-198,-74,412,160,22,golgeR);rr(-205,-82,410,160,22,MER,KREM,7);met('GELDİ!',0,2,122,KREM)})}
// ---------- 2: 1375 destesinden 1790 destesine atlar (yükseklikler orantılı)
const levha=(a,b,m1,m2,f,e)=>{if(e>0)grup(a,b,0,e,()=>{rr(-174,-66,356,140,18,golgeR);rr(-180,-72,360,140,18,'#fff',f,7);met(m1,0,-38,36,f,800);met(m2,0,22,92,f)})};
function s2(t){kampus(t,290,.8,760);const A=kb('s2',3),B=kb('s2',5),H1=146,H2=190,X1=286,X2=782;
 const e1=eo((t-G2-.1)/.4),e2=asma((t-B+.3)/.4,1.1);deste(X1,400,H1*e1);
 // 2027 destesi önce boş çerçeve: ne kadar olacak?
 const c0=asma((t-kb('s2',0)+.05)/.3,1.2)*(1-eio((t-B+.3)/.2));if(c0>.01)grup(X2,YR-128,son_(t-kb('s2',1),7,1.2)*.04,c0,()=>{x.setLineDash([26,16]);rr(-200,-130,400,250,24,'rgba(11,31,99,.62)',KREM,8);x.setLineDash([]);met('2027',0,-74,92,KREM);grup(0,42,Math.sin(t*4)*.09,1+.07*Math.sin(t*5),()=>met('?',0,0,180,HAR))});
 for(let i=0;i<6;i++){const l=(t-kb('s2',1)-i*.2)/.6;if(l>0&&l<1)nota(X1+120+(i%2)*50-60*i%90,mix(390,YR-H1-14,l*l),110,(1-l)*1.2*(i%2?1:-1),mix(1,.3,l))}if(e2>0)deste(X2,400,H2*e2);
 levha(X1,770,'BUGÜN GÜNLÜK','1.375 ₺','#4A5A99',asma((t-A+.06)/.28));levha(X2,762,'2027 GÜNLÜK','1.790 ₺',TUR,asma((t-B+.02)/.3,1.4)*(1+.05*Math.max(0,son_(t-B-.3,9,4))));
 const j0=B-.28,q=cl((t-j0)/.5),v=t-j0,cok=eio((v+.24)/.18)*(1-eio(v/.1)),in_=Math.max(0,son_(v-.5,9,5)),y1=YR-H1*e1-6,y2=YR-H2-6,yu=eio(q);
 const px=mix(X1-40,X2-6,mix(q,yu,.4)),py=mix(y1,y2,yu),dik={egim:.02,bacA:[.10,.02],bacU:[-.08,-.14],kolA:[-.1,.3],kolU:[.2,.6]},c1=FIGUR.gec(dik,FIGUR.DUR.hazir,Math.max(cok,in_*.6));
 const d=q>0&&q<1?FIGUR.gec(FIGUR.DUR.hazir,FIGUR.DUR.sicra,Math.sin(q*Math.PI)*1.2):c1;if(q>=1){const k=eo((v-.5)/.3);d.kolA=[mix(d.kolA[0],1.75,k),mix(d.kolA[1],2.45,k)]}
 ogrenci(px,py,236,{gor:'yan',yon:1,...d,zipla:q>0&&q<1?Math.sin(q*Math.PI)*26:0,elTur:'acik'});
 const s=asma((t-B-.3)/.3,1.5);if(s>0)grup(286,540,-.05+son_(t-B-.5,9,3)*.05,s,()=>{const P=[[-190,-54],[-60,-54],[0,-112],[60,-54],[190,-54],[190,78],[-190,78]];po(P.map(([a,b])=>[a+7,b+9]),golgeR);po(P,MER,KREM,7);met('%30 ZAM',0,14,74,KREM)});
 if(t>B)for(let i=0;i<8;i++){const l=(t-B-.1-i*.05)/.75;if(l>0&&l<1){x.globalAlpha=1-ei(l);jeton(X2+(i-3.5)*46*(.4+l*1.2),y2-20-Math.sin(l*3)*120+l*60,20,t*8+i);x.globalAlpha=1}}}
// ---------- 3: 14 gün jetona döner, jetonlar zarfa uçar
const HC=i=>[88+(i%7)*58,646+Math.floor(i/7)*50];
function s3(t){kampus(t,800,.9,805);const A=kb('s3',1),K=kb('s3',4),P=kb('s3',5),e=asma((t-G3-.18)/.36,.7);const n=Math.round(14*cl((t-A+.12)/Math.max(.7,K-A)));
 grup(262,618,son_(t-G3-.45,8,3)*.015,Math.max(.01,e),()=>{x.translate(-262,-618);kart(262,618,416,444,'#FFFDF6');rr(54,396,416,70,[24,24,0,0],MER);for(const a of[140,384])rr(a-8,378,16,42,7,LAC);met('AYDA EN FAZLA',262,433,42,KREM);
  grup(262,545,0,1+.06*Math.max(0,son_(t-K,9,4)),()=>met('14 GÜN',0,0,100,LAC));
  for(let i=0;i<28;i++){const[a,b]=HC(i),v=i%2==0,no=i/2;rr(a-25,b-21,50,42,9,'#E6ECFA');if(v&&no<n){const l=t-(A-.12+(no+.5)/14*Math.max(.7,K-A));if(t<P-.1+no*.025)grup(a,b,0,asma(l/.2+.3,1.4),()=>jeton(0,0,20,0));else{rr(a-25,b-21,50,42,9,TUR);x.lineJoin=x.lineCap='round';x.beginPath();x.moveTo(a-10,b);x.lineTo(a-2,b+8);x.lineTo(a+11,b-8);x.lineWidth=6;x.strokeStyle='#fff';x.stroke();x.lineJoin='miter';x.lineCap='butt'}}}});
 // zarf
 const zx=812,zy=742,ac=eio((t-P+.35)/.25),v=t-P,yk=asma((v-.05)/.4,1.1),z=asma((t-G3-.28)/.36,.7);if(z>0)grup(zx,zy+(1-cl(z))*300+son_(v-.3,14,5)*6,son_(v-.3,13,4)*.02,1,()=>{
  po([[-202,-86],[0,mix(40,-190,ac)],[202,-86]],ac>.5?'#E9B24A':'#F6C765');
  if(yk>0)for(let i=0;i<5;i++)nota((i-2)*70,-70-yk*(150-Math.abs(i-2)*26)+Math.sin(t*3+i)*4,190,1.571+(i-2)*.2,1,['#2FB477','#3FA7D6','#2FB477','#E8679A','#2FB477'][i]);
  rr(-196,-78,404,186,18,golgeR);rr(-204,-88,408,190,18,'#FFD987');po([[-204,96],[0,-6],[204,96],[196,102],[-196,102]],'#F6C765');if(ac<.5)po([[-202,-86],[0,mix(40,-190,ac)],[202,-86]],'#F0BB55');
  const s=asma((v-.1)/.3,1.5);if(s>0)grup(0,8,0,s*(1+.05*Math.max(0,son_(v-.5,8,4))),()=>{rr(-206,-80,412,168,20,TUR,KREM,7);met('AYLIK EN FAZLA',0,-44,42,KREM,800);met('25.060 ₺',0,30,84,'#fff')})});
 for(let i=0;i<14;i++){const l=(v+.1-i*.025)/.42;if(l>0&&l<1){const[a,b]=HC(i*2),q=l*l*(3-2*l);jeton(mix(a,zx+(i%5-2)*30,q),mix(b,zy-70,q)-Math.sin(l*Math.PI)*170,22,t*9+i)}}
 const k=eio((v-.15)/.35),f=eo((t-G3-.25)/.4);ogrenci(541,YR+(1-f)*500,316,{gor:'on',bas:mix(-.06,.07,eio((t-K)/.3)),zipla:v>.15?Math.abs(Math.sin((v-.15)*7))*20*Math.exp(-(v-.15)*1.3):0,kolA:[mix(.14,2.75,k),mix(.1,3.05,k)],kolU:[mix(.14,2.75,k),mix(.1,3.05,k)],elTur:'acik'})}
// ---------- 4: harçlık arayan arkadaş, boş cüzdan
function s4(t){kampus(t,300,1,560);const B=kb('s4',1),C=kb('s4',2),S=kb('s4',3),l=t-G4,f=eo((l-.1)/.4),k=eio((t-C+.1)/.3),sal=Math.sin(t*15)*eio((t-kb('s4',0))/.2)*(1-eio((t-B-.3)/.2));
 ogrenci(196,YR,364,{gor:'yan',yon:1,elTurA:'acik',kolA:[mix(-.08,1.25,k),mix(.3,1.5,k)],kolU:[.14,.42],bas:Math.sin(t*3)*.02});
 const cz=(H)=>{const[a,b]=H.elA;grup(a-26,b+14,.12+sal*.14,1,()=>{po([[-52,-34],[52,-34],[46,-4],[-46,-4]],'#6B3D22');rr(-56,-6,112,44,[0,0,10,10],'#8C5230');rr(-56,-44,112,40,[10,10,0,0],'#A9663D');rr(-50,-10,100,12,4,'#3A1E10');rr(30,-34,16,18,5,HAR)})};
 const ark=FIGUR.ciz(mix(1300,548,f),YR,352,{gor:'yan',yon:-1,ust:'#FFC928',alt:'#3A2B6E',sac:'#5A2F1C',sacTur:'uzun',ten:'#F0BD96',ayakkabi:MER,kol:'uzun',elTur:'tut',bas:.12-.2*eio((t-S+.1)/.3),kolA:[.5,1.45+sal*.12],kolU:[.42,1.35+sal*.1],once:H=>cz(H)});
 // tek jeton düşer, yuvarlanır
 const d=t-B;if(d>0){const x0=ark.elA[0]-26,y0=ark.elA[1]+40,T_=.42,q=d/T_,y=q<1?mix(y0,826,q*q):826-Math.abs(Math.sin((d-T_)*8))*46*Math.exp(-(d-T_)*3.2);jeton(x0-Math.min(60,d*50),y,22,q<1?d*8:0)}
 const e=asma((t-S+.12)/.32,1.3);if(e>0){da(660,528,11*cl(e),'#fff');da(690,508,17*cl(e),'#fff')}
 const b=asma((l-.3)/.34,.8);if(e>0)grup(846,532,son_(t-S-.2,9,3)*.05,e,()=>{rr(-150,-116,324,300,46,golgeR);rr(-158,-126,322,300,46,'#fff');nota(3,-52,220,-.05);met('GÜNDE',3,46,40,LAC,800);met('1.790 ₺',3,110,72,TUR)});
 const s=asma((t-S-.12)/.3,1.6);if(s>0)grup(960,776,.1+Math.sin(t*4)*.07,s,()=>{da(4,6,62,golgeR);da(0,0,62,MER);met('?',0,4,96,KREM)})}
// ---------- 5: kapanış
function s5(t){kampus(t,250,.9,850);const l=t-G5;yagis(t,8,12,60,960);deste(868,300,92);const z=Math.abs(Math.sin(l*5.4));ogrenci(868,YR-98,258,{gor:'on',zipla:z*26,kolA:[2.4,2.75],kolU:[2.4,2.75],bacA:[.1+.2*(1-z),.02],bacU:[.1+.2*(1-z),.02],elTur:'acik'});
 const e=asma((l-.12)/.28,.8);if(e>0)grup(364,560,-.012,e,()=>{met('Takip et',5,-31,142,'rgba(6,16,60,.5)');met('Takip et',0,-37,142,KREM);rr(-296,48,592,100,20,MER,KREM,6);met('@sabahabertr',0,101,70,KREM)})}
// ---------- geçiş: dev banknot ekranı boydan boya geçer
const L=[s1,s2,s3,s4,s5],GE=[G2,G3,G4,G5],SU=.56;
function sahne(t){let n=0;while(n<4&&t>=GE[n]+SU*.5)n++;L[n](t);x.globalAlpha=1;
 GE.forEach((g,i)=>{const q=(t-g)/SU;if(q>0&&q<1){const d=i%2?-1:1;nota(540+d*mix(1720,-1720,mix(q,eio(q),.35)),640,1900,d*(-.1+.2*q),1,['#2FB477','#2A93CF','#E05B90','#2FB477'][i])}});
 const g=x.createRadialGradient(540,620,430,540,620,840);g.addColorStop(0,'rgba(6,14,60,0)');g.addColorStop(1,'rgba(6,14,60,.36)');x.fillStyle=g;x.fillRect(0,0,W,1000)}
// kanca altyazısı iki satır: ilk karede kancanın tamamı okunsun
const altyaziA=altyazi;altyazi=t=>{const q=cum('s1');if(t>q.s+.12)return altyaziA(t);const k=q.k;let i=0;while(i<k.length-1&&t>=k[i+1].b-.03)i++;x.save();x.letterSpacing='-1px';x.font=F(900,72);const S=[k.slice(0,1),k.slice(1)],w=S.map(s=>s.reduce((a,z)=>a+x.measureText(z.m).width,0)+(s.length-1)*20),T=Math.max(...w);
 rr(540-T/2-32,924,T+64,158,26,LAC);x.textBaseline='middle';S.forEach((s,j)=>{let a=540-w[j]/2;const y=966+j*74;for(const z of s){const g=x.measureText(z.m).width;if(z===k[i])rr(a-9,y-35,g+18,70,12,MER);x.fillStyle=KREM;x.fillText(z.m,a,y+4);a+=g+20}});x.restore()};
var SAHNE={kategori:'EKONOMİ',kaynak:'TRT Haber',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'yesil',vakit:'gece',
 sunucu:oyun([[0,'dinlen','saskin'],[W1[2]-.1,'ikiEl','gulus'],[G2+.2,'dinlen','sicak'],[kb('s2',5)-.05,'yukari','yukari'],[G3+.2,'dinlen','anlat'],[kb('s3',5)-.05,'anlat','saskin'],[G4+.2,'dinlen','sicak'],[kb('s4',3)-.05,'anlatSol','merak'],[G5,'dinlen','sicak'],[kb('s5',0)+.05,'onay','gulus']])};
