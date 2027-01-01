// Aynı dakikayı bekleyen iki zam (1 Ocak 2027, akşam bülteni), avatarlı bölünmüş ekranın üst yarısı. Tek oyuncu: 09.59'da bekleyen dev saat; kira evi ve maaş zarfı ona bakar.
// Oran açıklanmadı: çizimde tahmin yok, "%?" yazar. Kesin olan tek rakam memur ve memur emeklisinin %5'i. Kurum logosu yok.
LAC='#211A4F';KREM='#FFF5E0';MER='#F0522B';HAR='#FFC93C';TUR='#22A99A';
const YR=836,KIR=kb('s1',0),MAA=kb('s1',2),DAK=kb('s1',5),ONDA=kb('s2',2),ENF=kb('s2',3),KRN=kb('s3',2),ZAM=kb('s3',3),SIN=kb('s3',4),EMK=kb('s4',3),BES=kb('s4',4),UST=kb('s4',6),FRK=kb('s4',7),ARK=kb('s5',1),YUZD=kb('s5',3);
const G=[kb('s2',0)-.35,kb('s3',0)-.35,kb('s4',0)-.35,kb('s5',0)-.35,kb('s6',0)-.35],kam=t=>G.reduce((a,g)=>a+eio((t-g)/.55),0),glg='rgba(16,10,50,.35)';
const dev=(m,a,y,p,e,f=KREM,r=0)=>{if(e<=0)return;grup(a,y,r,e,()=>{x.letterSpacing='-1px';x.lineJoin='round';x.font=F(900,p);x.textAlign='center';x.textBaseline='middle';x.lineWidth=p*.22;x.strokeStyle=LAC;x.strokeText(m,0,4);met(m,0,4,p,f);x.letterSpacing='0px'})};
const etiket=(m,a,y,w,h,p,e,f=HAR,r=0,yz=LAC)=>{if(e<=0)return;grup(a,y,r,e,()=>{rr(-w/2+7,-h/2+10,w,h,h*.2,glg);rr(-w/2,-h/2,w,h,h*.2,f,LAC,8);met(m,0,4,p,yz)})};
// ---------- gün batımında şehir
function sehir(t,k){x.fillStyle=lg(0,380,0,830,[0,'#4B3BA6'],[.55,'#B65A9E'],[1,'#FFA96B']);x.fillRect(0,330,W,660);
 for(let i=-1;i<10;i++){const a=((i*215-k*130)%2150+2150)%2150-215,h=130+rnd(i+41)*190;di(a,800-h,190,h,'#5A3E92');for(let j=0;j<3;j++)for(let q=0;q<5;q++)if(h>70+q*54&&rnd(i*17+j*5+q)>.35)di(a+26+j*54,820-h+q*52,26,30,rnd(i+j*3+q*7)>.45?'#FFD27A':'#7C5AB0')}
 di(0,790,W,46,'#3E2C78');di(0,YR-6,W,200,'#2C2160');di(0,YR-6,W,7,'#FFC98A')}
// ---------- dev saat: m dakika (59..60), sn saniye açısı
function saat(a,y,r,m,sn,sal=0){grup(a,y,sal,1,()=>{isik(0,0,r*2.1,'255,225,150',.75);da(8,12,r+16,glg);da(0,0,r+16,LAC);da(0,0,r+6,MER);da(0,0,r-10,'#FFFDF4');
 for(let i=0;i<12;i++){x.save();x.rotate(i*Math.PI/6);rr(-r*.03,-r*.86,r*.06,i%3?r*.1:r*.18,3,LAC);x.restore()}
 const kol=(ac,u,w,f)=>{x.save();x.rotate(ac);rr(-w/2,-u,w,u+r*.12,w/2,f);x.restore()};
 kol((9+m/60)*Math.PI/6,r*.5,r*.11,LAC);kol(m*Math.PI/30,r*.74,r*.075,LAC);kol(sn,r*.78,r*.03,MER);da(0,0,r*.09,MER);da(0,0,r*.04,KREM)})}
const tik=t=>{const n=Math.floor(t*2);return(n+eo((t*2-n)*4))*Math.PI/30};
// ---------- para
const deste=(a,b,i)=>{rr(a-62,b-42,124,40,6,i%2?'#1FA37A':'#27B98B','#0C4A3C',4);di(a-15,b-40,30,36,'#FFF1C4');met('₺',a,b-20,28,'#B06F12')};
const kagit=(a,y,r,s=1)=>grup(a,y,r,s,()=>{rr(-70,-38,140,76,8,'#2DBE90','#0C4A3C',5);rr(-58,-27,116,54,5,null,'rgba(255,255,255,.5)',3);da(0,0,22,'#FFF1C4');met('₺',0,2,32,'#0C4A3C')});
// ---------- kiralık ev: yere 0, 300 geniş
function ev(a,s,r=0,ac=0){x.save();x.translate(a,YR);x.rotate(r);x.scale(s,s);x.beginPath();x.ellipse(0,2,180,14,0,0,7);x.fillStyle=glg;x.fill();
 rr(64,-250,40,80,4,'#B8452A',LAC,7);rr(-130,-170,260,170,6,'#FFE7BE',LAC,8);po([[-164,-164],[0,-278],[164,-164]],MER,LAC,9);
 rr(-100,-128,74,66,6,'#FFD65C',LAC,7);di(-66,-128,6,66,LAC);di(-100,-98,74,6,LAC);rr(22,-122,72,122,[10,10,0,0],ac?'#FFD65C':TUR,LAC,7);if(ac>0){x.save();x.translate(22,0);x.scale(1-.6*ac,1);rr(0,-122,72,122,[10,10,0,0],TUR,LAC,7);x.restore()}da(80,-58,6,HAR);
 etiket('KİRA',0,-196,112,48,34,1,HAR);x.restore()}
// ---------- maaş zarfı
function zarf(a,y,r,s,t){grup(a,y,r,s,()=>{rr(-146,-66,310,196,16,glg);rr(-155,-80,310,196,16,'#D9B27A',LAC,8);
 [[-84,-96,-.2],[84,-94,.2],[0,-118,0]].forEach(([p,q,z],i)=>kagit(p,q+Math.sin(t*2.2+i*2)*5,z+Math.sin(t*1.8+i)*.03,.98));
 po([[-155,-62],[-155,104],[0,20]],'#F3D5A2');po([[155,-62],[155,104],[0,20]],'#F3D5A2');po([[-151,112],[0,2],[151,112]],'#FFE7BE',LAC,6);x.lineWidth=8;x.strokeStyle=LAC;x.beginPath();x.moveTo(-155,-66);x.lineTo(0,2);x.lineTo(155,-66);x.stroke();rr(-155,-80,310,196,16,null,LAC,8);etiket('MAAŞ',0,72,150,58,42,1,HAR)})}
// ---------- 0: ev, saat, zarf
function bekle(t){const a=son_(t-KIR,11,5),b=son_(t-MAA,11,5),d=eio((t-DAK+.15)/.4);
 saat(540,712,112*(1+.05*son_(t-DAK,13,5)),59,tik(t),0);ev(200,.95+.04*a,.03*a+.05*d);zarf(878,722,-.05*d+.04*b+Math.sin(t*2)*.012,.98+.04*b,t);
 dev('KİRA DA MAAŞ DA',540,440,84,1);dev('AYNI DAKİKAYI BEKLİYOR!',540,532,74,1+.05*son_(t-DAK,14,5),HAR)}
// ---------- 1: takvim 4 Ocak'a döner, saat 10.00 olur
const GUN=['CUMA','CUMARTESİ','PAZAR','PAZARTESİ'];
function gunu(t){const l=t-G[0],f=eio((l-.15)/.75)*3,i=Math.min(3,Math.floor(f+1e-6)),u=f-i;
 grup(280,662,son_(l-.95,15,6)*.03,1,()=>{rr(-182,-162,380,344,28,glg);rr(-192,-176,380,344,28,'#fff',LAC,8);
  const yap=j=>{met(String(j+1),-2,0,168,LAC);met(GUN[j],-2,120,j==1?50:58,MER)};yap(u>0?Math.min(3,i+1):i);rr(-192,-176,380,82,[28,28,0,0],MER,LAC,8);met('OCAK',-2,-132,56,'#fff');
  if(u>0&&i<3){x.save();x.translate(u*80,u*u*-110);x.rotate(u*.5);x.globalAlpha=1-u;rr(-186,-88,368,250,14,'#FFF9EE','#E3BFA0',3);yap(i);x.restore();x.globalAlpha=1}});
 const o=eio((t-ONDA+.12)/.3),z=t>ONDA+.15?son_(t-ONDA-.15,32,3.5)*.07:0;saat(778,680,150,59+o,o<1?mix(tik(t)%(Math.PI*2),Math.PI*2,o):0,z);
 if(o>=1)for(let i=0;i<8;i++){const q=(t-ONDA-.18)/.5;if(q>0&&q<1){const an=i*Math.PI/4+.4;ciz(778+Math.cos(an)*(186+eo(q)*26),680+Math.sin(an)*(186+eo(q)*26),778+Math.cos(an)*(196+eo(q)*50),680+Math.sin(an)*(196+eo(q)*50),8*(1-q),HAR)}}
 etiket('10.00',778,808,230,76,62,asma((t-ONDA)/.28,1.3),HAR);
 const e=asma((t-ENF+.08)/.28,1);if(e>0)dev('ENFLASYON AÇIKLANACAK',540,436,68,e,HAR)}
// ---------- 2: kira yığını yükselir, sınır çizgisinde durur
function sinir(t){const l=t-G[1],n=7,c=eio((t-SIN+.12)/.3),yS=590;ev(262,1.18,0,0);isik(740,700,330,'255,225,150',.55);
 // para desteleri sırayla binmeye başlar, sınırda durur
 const q=cl((t-KRN+.1)/Math.max(.35,SIN-KRN))*6;const sar=son_(t-SIN-.1,17,6);
 for(let i=0;i<6;i++){const e=i<2?1:eo((q-i+1)*1.2);if(e>0){x.globalAlpha=cl(e*2);deste(700,YR-i*38-(1-e)*60+(t>SIN?sar*3:0),i);deste(828,YR-i*38-(1-e)*60+(t>SIN?sar*3:0),i+1);x.globalAlpha=1}}
 if(c>0){const y=mix(440,yS,c)+sar*4;x.globalAlpha=cl(c*2);rr(560,y-9,410,18,9,MER,LAC,6);di(958,y,12,YR-y,LAC);x.globalAlpha=1;etiket('SINIR: %?',764,y-54,360,80,60,asma((t-SIN+.05)/.28,1),HAR,0)}
 dev('OCAKTA YENİLENEN KİRA',540,436,72,asma((l-.3)/.3,1))}
// ---------- 3: memur ve memur emeklisi; %5 üstüne fark
function memur(t){const l=t-G[2],g=asma((l-.3)/.3,.8),e2=asma((t-EMK+.1)/.28,1),w=1-cl((t-EMK-.05)/.25),px=mix(-200,150,eio((t-G[2]-.3)/Math.max(.7,EMK-G[2]-.2)));
 isik(790,690,330,'255,225,150',.55);const b=eio((t-BES)/.35),f=eio((t-FRK)/.35);
 const H1=FIGUR.ciz(440,YR+6,262,{...FIGUR.DUR.dik,gor:'yan',yon:1,ust:'#2F7FD0',alt:'#2B2552',sac:'#33202A',kol:'uzun',ayakkabi:'#fff',elTur:'tut',bas:-.1*b-.08*f});
 rr(H1.elA[0]-36,H1.elA[1]+2,72,50,8,'#8A4B22',LAC,5);rr(H1.elA[0]-14,H1.elA[1]-10,28,14,6,null,LAC,5);
 FIGUR.ciz(px,YR+6,258,{...FIGUR.gec(FIGUR.DUR.dik,FIGUR.yuru(px/30,.35),w),gor:'yan',yon:1,ust:TUR,alt:'#5B4636',sac:'#E8E6EC',ten:'#E8AE85',kol:'uzun',ayakkabi:'#fff',bas:-.1*b-.08*f});
 etiket('MEMUR',462,532,190,60,40,g,KREM);etiket('MEMUR EMEKLİSİ',186,532,338,60,36,e2,KREM);
 // alt blok %5, üst blok fark
 const dus=(t0,y)=>{const q=cl((t-t0+.12)/.3);return q<=0?null:mix(y-200,y,ei(q))+son_(t-t0-.18,16,7)*6};
 const y1=dus(BES,764);if(y1!=null){x.globalAlpha=cl((t-BES+.12)*8);rr(618,y1-64,364,136,18,'#27B98B',LAC,8);met('%5 ZAM',800,y1+6,76,'#fff');x.globalAlpha=1}
 const y2=dus(FRK,622);if(y2!=null){x.globalAlpha=cl((t-FRK+.12)*8);rr(618,y2-64,364,136,18,HAR,LAC,8);met('ENFLASYON',800,y2-26,50,LAC);met('FARKI: %?',800,y2+32,56,MER);x.globalAlpha=1}
 const a=asma((t-UST+.05)/.25,1.2)*(1-f);if(a>0)etiket('+',800,640,96,96,84,a,MER,0,'#fff');
 dev('MAAŞTA',540,436,82,g)}
// ---------- 4: kiracı arkadaş
function arkadas(t){const l=t-G[3],u=eio((t-ARK+.15)/.35),w=1-cl((l-.7)/.25),px=mix(-60,196,eo((l-.15)/.8)),r=asma((t-YUZD+.06)/.3,1.2);
 ev(540,1.02,0,0);
 const H1=FIGUR.ciz(px,YR+6,310,{...FIGUR.gec(FIGUR.DUR.dik,FIGUR.yuru(px/34,.4),w),gor:'yan',yon:1,ust:HAR,alt:'#2B2552',sac:'#1E1A22',ten:'#D99A6C',sacTur:'topuz',kol:'uzun',ayakkabi:'#fff',elTur:'acik',elA:[px+108,YR-206,u,1]});
 const H2=FIGUR.ciz(884,YR+6,310,{...FIGUR.DUR.dik,gor:'yan',yon:-1,ust:MER,alt:'#3B5A8A',sac:'#5A3320',kol:'uzun',ayakkabi:'#fff',elTur:'tut',bas:-.1*r,elA:[884-84,YR-178,1,1]});
 // elinde ev anahtarı
 const [a,b]=H2.elA;grup(a,b+6,Math.sin(t*3)*.12,1.1,()=>{x.beginPath();x.arc(0,10,13,0,7);x.lineWidth=8;x.strokeStyle=HAR;x.stroke();di(-4,22,8,36,HAR);di(4,42,12,7,HAR);di(4,52,9,6,HAR)});
 if(r>0)grup(728,556,son_(t-YUZD-.2,13,5)*.05,r,()=>{po([[66,-16],[66,20],[112,6]],'#fff',LAC,7);rr(-80,-52,160,104,26,'#fff',LAC,8);di(64,-9,12,22,'#fff');met('%?',0,4,76,MER)});
 dev('SENCE YÜZDE KAÇ?',540,436,84,asma((l-.35)/.3,1),HAR)}
function sahne(t){const k=kam(t);sehir(t,k);x.save();const z=1+.012*Math.sin(t*.35);x.translate(540,640);x.scale(z,z);x.translate(-540,-640);
 const bol=(n,f)=>{const a=(n-k)*1150;if(Math.abs(a)>=1150)return;x.save();x.translate(a,0);f(t);x.restore()};
 bol(0,bekle);bol(1,gunu);bol(2,sinir);bol(3,memur);bol(4,arkadas);
 bol(5,()=>{const e=asma((t-G[4]-.2)/.3,.9);if(e>0)grup(540,620,0,e,()=>{rr(-340,-84,700,206,34,glg);rr(-350,-96,700,206,34,MER,'#fff',8);met('Takip et',0,-34,112,'#fff');met('@sabahabertr',0,62,58,KREM)})});x.restore();
 x.fillStyle=(()=>{const q=x.createRadialGradient(540,660,450,540,660,880);q.addColorStop(0,'rgba(20,12,60,0)');q.addColorStop(1,'rgba(20,12,60,.5)');return q})();x.fillRect(0,0,W,990)}
var SAHNE={kategori:'EKONOMİ',kaynak:'AA, TRT Haber, Habertürk, CNN Türk',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'yesil',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','saskin'],[MAA-.1,'ikiEl','saskin'],[G[0]+.2,'dinlen','anlat'],[ONDA-.1,'bir','anlat'],[G[1]+.2,'dinlen','anlat'],[SIN-.1,'yukari','yukari'],[G[2]+.2,'dinlen','anlat'],[BES-.1,'yukariSol','yukariSol'],[G[3]+.2,'dinlen','merak'],[YUZD-.05,'anlat','merak'],[kb('s6',0)+.05,'onay','gulus']])};
