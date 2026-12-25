// İkinci elde kilometre şartı kalktı (25 Aralık 2026), avatarlı bölünmüş ekranın üst yarısı. Kırmızı araba tek çekimde haberin içinden geçer.
// Bütün olaylar söylenen kelimeye bağlıdır: kb('s2',9) = "4" kelimesinin başladığı an.
LAC='#0F3048';KREM='#FFF8E7';MER='#E5352B';HAR='#FFC531';TUR='#12866F';
const YR=846,GV=['s2','s3','s4','s5','s6'].map(a=>kb(a,0)-.4),[G2,G3,G4,G5,G6]=GV,KD=.8;
const kam=t=>GV.reduce((a,g)=>a+1200*eio((t-g)/KD),0);
const KAL=kb('s1',5),YER=kb('s2',5),DORT=kb('s2',9),BEK=kb('s2',11);
const kirp_=(f,g)=>{x.save();x.beginPath();f();x.clip();g();x.restore()};
const gen=(m,p,w=900)=>{x.font=F(w,p);return x.measureText(m).width};
const etiket=(m,a,b,e,f=LAC,y=KREM,p=42)=>{if(e<=0)return;const w=gen(m,p)+46;grup(a,b,0,e,()=>{rr(-w/2+4,-p*.72+6,w,p*1.44,14,'rgba(10,35,55,.25)');rr(-w/2,-p*.72,w,p*1.44,14,f);met(m,0,3,p,y)})};
const tik_=(a,b,e)=>{if(e<=0)return;grup(a,b,0,e,()=>{da(3,5,44,'rgba(10,35,55,.3)');da(0,0,44,'#fff');da(0,0,37,TUR);x.beginPath();x.moveTo(-18,1);x.lineTo(-5,15);x.lineTo(19,-14);x.lineWidth=11;x.lineCap='round';x.lineJoin='round';x.strokeStyle='#fff';x.stroke();x.lineCap='butt'})};
// ---------- araba: yerin üstünde orta nokta (0,0), 860 geniş, 318 yüksek, sağa bakar. o:{r renk, w teker açısı, yaz kapı yazısı, eg eğim, ay ayna parlaklığı}
function araba(a,b,s,o){const R=o.r||MER,K=rk(R,'#1B0E2A',.30),I=rk(R,'#FFFFFF',.38);grup(a,b,0,s,()=>{
 x.fillStyle='rgba(10,30,45,.32)';x.beginPath();x.ellipse(0,3,440,17,0,0,7);x.fill();
 grup(0,-60,o.eg||0,1,()=>{x.translate(0,60);
  const G=()=>{x.beginPath();x.moveTo(-408,-52);x.quadraticCurveTo(-432,-70,-428,-128);x.quadraticCurveTo(-426,-186,-402,-206);x.bezierCurveTo(-370,-232,-330,-302,-236,-312);x.bezierCurveTo(-130,-323,-10,-323,52,-308);x.bezierCurveTo(118,-290,168,-236,214,-207);x.bezierCurveTo(300,-198,386,-182,414,-150);x.quadraticCurveTo(434,-122,426,-66);x.quadraticCurveTo(424,-50,404,-48);x.lineTo(-396,-48);x.closePath()};
  G();x.fillStyle=lg(0,-318,0,-48,[0,I],[.34,R],[.62,R],[1,K]);x.fill();x.save();G();x.clip();
  di(-440,-78,880,40,rk(R,'#1B0E2A',.62));x.beginPath();x.moveTo(-430,-196);x.bezierCurveTo(-200,-186,120,-192,430,-168);x.lineWidth=5;x.strokeStyle=I;x.stroke();x.restore();
  // camlar
  const C=(f)=>{x.beginPath();f();x.closePath();x.fillStyle=lg(0,-300,0,-205,[0,'#1D4A66'],[1,'#8ED2E4']);x.fill();x.lineWidth=6;x.strokeStyle='#15293B';x.stroke()};
  C(()=>{x.moveTo(-342,-212);x.bezierCurveTo(-312,-250,-290,-286,-232,-293);x.lineTo(-92,-300);x.lineTo(-92,-212)});C(()=>{x.moveTo(-64,-212);x.lineTo(-64,-300);x.bezierCurveTo(10,-301,42,-296,66,-282);x.bezierCurveTo(98,-264,128,-234,158,-212)});
  po([[-250,-216],[-200,-290],[-168,-292],[-218,-216]],'rgba(255,255,255,.35)');po([[-20,-216],[30,-292],[52,-286],[4,-216]],'rgba(255,255,255,.35)');
  // kapılar, kollar, ayna
  x.lineWidth=4;x.strokeStyle=K;x.beginPath();x.moveTo(-78,-210);x.lineTo(-78,-84);x.lineTo(156,-84);x.quadraticCurveTo(176,-140,166,-208);x.moveTo(-78,-84);x.lineTo(-196,-84);x.stroke();rr(-134,-190,42,11,5,K);rr(-54,-190,42,11,5,K);x.beginPath();x.ellipse(150,-220,25,16,-.15,0,7);x.fillStyle=R;x.fill();x.lineWidth=4;x.strokeStyle=K;x.stroke();
  // farlar, tamponlar
  po([[346,-182],[408,-158],[418,-128],[372,-138]],'#FFF6CF','#15293B',4);po([[-424,-178],[-378,-190],[-372,-152],[-428,-146]],'#FF8A6B','#7E1220',4);rr(368,-92,58,18,8,'#22364A');rr(-428,-92,58,18,8,'#22364A');
  if(o.yaz){const p=o.yp||54,w=gen(o.yaz,p)+40;rr(-w/2+22,-172,w,78,10,o.yf||HAR,'#15293B',4);met(o.yaz,22,-131,p,LAC)}
  for(const u of[-262,272]){x.beginPath();x.arc(u,-64,82,3.14,0);x.lineTo(u+82,-40);x.lineTo(u-82,-40);x.closePath();x.fillStyle='#142433';x.fill()}});
 for(const u of[-262,272])grup(u,-66,o.w||0,1,()=>{da(0,0,67,'#1A2530');da(0,0,46,'#C9D5DE');da(0,0,39,'#5B6C7A');for(let i=0;i<5;i++){x.rotate(1.2566);po([[-9,0],[9,0],[13,-42],[-13,-42]],'#E8EFF4')}da(0,0,13,'#E8EFF4');da(0,0,6,'#5B6C7A')})})}
// ---------- kilometre sayacı: merkez (0,0), 640 x 146. c: üstünü çizen çizgi 0..1
function sayac(s,c,par=0){rr(-320+7,-73+9,640,146,24,'rgba(10,30,45,.3)');rr(-320,-73,640,146,24,'#15293B');rr(-309,-62,618,124,16,'#24425A');let a=-292;for(const m of['6','.','0','0','0']){if(m=='.'){da(a+9,38,9,HAR);a+=22;continue}rr(a,-54,94,108,10,KREM);x.save();x.beginPath();x.roundRect(a,-54,94,108,10);x.clip();x.fillStyle=lg(0,-54,0,54,[0,'rgba(10,30,45,.38)'],[.3,'rgba(10,30,45,0)'],[.7,'rgba(10,30,45,0)'],[1,'rgba(10,30,45,.38)']);x.fillRect(a,-54,94,108);x.restore();met(m,a+47,5,104,LAC);a+=101}
 met('km',a+82,6,92,rk(HAR,'#FFFFFF',par));
 if(c>0)for(const[f,w]of[['#fff',27],[MER,17]]){x.lineCap='round';ciz(-338,-62,mix(-338,338,c),mix(-62,62,c),w,f);x.lineCap='butt'}}
// ---------- dünya: gökyüzü, güneş, şehir, yol. k: kamera kayması
function dunya(t,k){x.fillStyle=lg(0,380,0,YR,[0,'#35B4C6'],[.55,'#9FDDD3'],[1,'#FFEDB5']);x.fillRect(0,0,W,1000);isik(830,520,420,'255,250,205',.9);
 for(let i=0;i<9;i++){const a=((i*330-k*.12-t*7)%2600+2600)%2600-300,b=430+rnd(i)*120;x.fillStyle='rgba(255,255,255,.75)';x.beginPath();x.ellipse(a,b,74,19,0,0,7);x.ellipse(a-26,b-14,34,21,0,0,7);x.ellipse(a+20,b-20,40,26,0,0,7);x.fill()}
 for(let i=0;i<34;i++){const a=i*92-k*.3-80;if(a<-120||a>1100)continue;const h=90+rnd(i+4)*150;di(a,800-h,84,h+10,i%2?'#7CC2BF':'#8CCDC5');for(let q=0;q<h/34-1;q++)for(let j=0;j<3;j++)di(a+13+j*22,800-h+14+q*34,12,17,'rgba(255,250,215,.55)')}
 x.fillStyle='#4FA98C';for(let i=0;i<70;i++){const a=i*66-k*.62-60;if(a<-90||a>1170)continue;x.beginPath();x.arc(a,802,34+rnd(i+8)*20,0,7);x.fill()}
 di(0,796,W,14,'#E9DDBF');di(0,808,W,190,'#46586A');di(0,808,W,5,'#2F4152');for(let i=-1;i<9;i++){const a=i*180-(k%180);di(a,856,96,8,'#FFF1C4')}}
// ---------- kırmızı arabanın ekrandaki yolu ve ölçeği (kamera kayarken tekerler döner)
const HX=egri([[0,540],[G2,540],[G2+KD,205],[kb('s2',7)-.05,205],[DORT+.15,405],[BEK+.1,405],[G3,560],[G3+KD,262],[G4,262],[G4+KD,248],[G5,248],[G5+KD,540],[G6,540],[G6+KD,790]]);
const HS=egri([[0,.88],[G2,.88],[G2+KD,.43],[G4,.43],[G4+KD,.47],[G5,.47],[G5+KD,.66],[G6,.66],[G6+KD,.52]]);
const hero=t=>{const v=q=>HX(q)+kam(q)/1.6,h=(v(t+.03)-v(t-.03))/.06,h2=(v(t-.05)-v(t-.11))/.06,z=son_(t-KAL-.05,17,6)*7;araba(HX(t),YR+z*.3,HS(t),{w:(kam(t)+HX(t))/42,yaz:'İKİNCİ EL',eg:cl(-(h-h2)*.00009,-.035,.035)+son_(t+.05,13,3.2)*.02+son_(t-KAL-.05,15,5)*.016})};
// ---------- 1 ve 2: sayaç ile ay yolu
const AY=i=>205+i*108,GX=t=>mix(AY(6),AY(4),eio((t-kb('s2',6)+.05)/(DORT-kb('s2',6)+.1)));
function yol(t){const g=GX(t),dn=eio((t-DORT+.12)/.3),ac=eio((t-BEK+.1)/.45),ye=dn>.5;
 for(let i=0;i<=6;i++){const a=AY(i),v=i==0||HX(t)>a-40;di(a-5,i?700:640,10,110,'#7A8894');if(i==0){etiket('İLK KAYIT',a,630,1+.12*Math.max(0,son_(t-kb('s2',6),8,4)),'#fff',LAC,36)}else{da(a,694,31,LAC);da(a,694,26,i<=4&&ye?TUR:KREM);met(String(i),a,697,36,i<=4&&ye?KREM:LAC)}}
 // bariyer ve büyük süre levhası
 const f=ye?TUR:MER,fl=Math.max(.03,Math.abs(Math.cos(dn*3.1416))),pu=1+.13*Math.max(0,son_(t-(ye?DORT+.1:kb('s2',0)),9,4));
 di(g+18,545,14,260,LAC);x.save();x.translate(g+25,500);x.scale(pu*fl,pu);rr(-128+6,-62+8,256,124,20,'rgba(10,30,45,.3)');rr(-128,-62,256,124,20,'#fff');rr(-119,-53,238,106,14,f);met(ye?'4 AY':'6 AY',0,5,94,KREM);if(!ye){const c=eo((t-YER+.02)/.2);if(c>0){x.lineCap='round';ciz(-122,54,mix(-122,122,c),mix(54,-54,c),26,LAC);ciz(-122,54,mix(-122,122,c),mix(54,-54,c),15,HAR);x.lineCap='butt'}}x.restore();
 rr(g-4,744,58,YR-744,8,'#24425A');rr(g+4,754,42,12,4,ye&&ac>.4?'#5BE3A8':'#FF7A5E');grup(g+25,762,-1.32*ac+son_(t-BEK-.35,14,6)*.08,1,()=>{const L_=150;rr(0,-10,L_,20,8,KREM);for(let i=0;i<3;i++)po([[24+i*44,-10],[46+i*44,-10],[36+i*44,10],[14+i*44,10]],MER);da(0,0,15,LAC)})}
function sayacCiz(t){const u=eio((t-G2)/KD),d=t-YER-.12,c=eo((t-KAL+.03)/.16),pu=.05*Math.max(0,son_(t-kb('s1',3),9,4))+.07*Math.max(0,son_(t-KAL,14,6))+.07*Math.max(0,son_(t-kb('s2',3),9,4));if(d>1)return;
 const a=mix(540,350,u),b=mix(482,472,u)+(d>0?d*d*1500-d*180:0),s=mix(1.06,.72,u)*(1+pu),r=son_(t+.1,6,1.6)*.035+son_(t-KAL,16,5)*.03+(d>0?-d*1.5:0);
 if(d<=0)for(const q of[-1,1])ciz(a+q*200*s,380,a+q*200*s,b-60*s,9,'#24425A');grup(a,b,r,s,()=>sayac(1,c))
 // çizginin indiği an ışınlar
 ;const l=t-KAL-.08;if(l>0&&l<.4){const q=l/.4;x.globalAlpha=1-q;for(let i=0;i<16;i++){const z=i*.3927;if(Math.sin(z)>.2)continue;const e=mix(1,1.35,eo(q));ciz(a+Math.cos(z)*350*e,b+Math.sin(z)*100*e,a+Math.cos(z)*410*e,b+Math.sin(z)*140*e,11,HAR)}x.globalAlpha=1}}
// ---------- 3: galeri ve yılda 3 ve üzeri araç satan
const RAF=[[YR-8,'#F2A900','3'],[YR-134,'#2E9E6B','5'],[YR-260,'#7A56C2','7']];
function galeri(t){const p=.05*Math.max(0,son_(t-kb('s3',1),9,4));
 grup(262,YR-36,0,1+p,()=>{rr(-236,-338,484,344,10,'rgba(10,30,45,.18)');di(-240,-330,480,330,'#F7F1E1');di(-240,-330,480,16,'#D9CFB6');rr(-222,-306,444,92,12,LAC);met('GALERİ',0,-257,74,HAR);rr(-222,-196,444,196,6,'#24425A');di(-212,-186,206,186,'#BFEBEA');di(6,-186,206,186,'#BFEBEA');for(const s of[-190,28])po([[s+40,-186],[s+86,-186],[s+6,0],[s-22,0]],'rgba(255,255,255,.45)')});
 araba(154,694+44,.21,{r:'#2C7FD0'});araba(378,694+44,.21,{r:'#F2A900'});
 // kat kat araba rafı
 const r=eo((t-kb('s3',2)+.35)/.4);if(r>0){x.save();x.translate((1-r)*520,0);for(const a of[580,884])di(a,YR-374,14,374,'#24425A');for(const[y]of RAF.slice(1))rr(574,y+4,330,13,4,'#24425A');rr(574,YR-376,330,13,4,'#24425A');
  RAF.forEach(([y,k],i)=>{const l=t-kb('s3',4)+.12-i*.2;if(l<=0)return;const e=eo(l/.24);araba(mix(1250,740,e),y+4,.315,{r:k,w:-(1-e)*10+0,eg:son_(l-.2,16,6)*.03});const q=asma((l-.15)/.22,1);if(q>0)grup(592,y-70,0,q,()=>{da(0,0,28,HAR);met(String(i+1),0,3,38,LAC)})});
  // satıcı: yüzsüz figür, elinde anahtar
  grup(985,YR+4,0,1.02,()=>{x.fillStyle='rgba(10,30,45,.3)';x.beginPath();x.ellipse(0,0,56,9,0,0,7);x.fill();rr(-30,-96,26,96,8,'#22364A');rr(5,-96,26,96,8,'#22364A');rr(-42,-206,84,122,26,TUR);da(0,-238,31,'#E8B48C');x.beginPath();x.arc(0,-244,32,3.05,6.38);x.fillStyle='#3B2620';x.fill();const s=Math.sin(t*2.6)*.08+son_(t-kb('s3',9),9,3)*.5;x.lineCap='round';ciz(34,-184,44,-120,20,'#0E6B58');grup(-34,-184,s,1,()=>{ciz(0,0,-40,-56,20,'#0E6B58');da(-42,-60,12,'#E8B48C');grup(-44,-74,-s*2,1,()=>{x.beginPath();x.arc(0,-14,13,0,7);x.lineWidth=7;x.strokeStyle=HAR;x.stroke();ciz(0,-28,0,-58,8,HAR);ciz(0,-54,12,-54,7,HAR);ciz(0,-42,10,-42,7,HAR)})});x.lineCap='butt'});
  etiket('YILDA 3 VE ÜZERİ',800,430,asma((t-kb('s3',3)+.05)/.28,.8),LAC,KREM,46);x.restore()}
 const k=asma((t-kb('s3',10)+.05)/.28,1.2);tik_(478,512,k);tik_(1010,505,k)}
// ---------- 4: fiyat etiketi sıfırın çizgisini geçemez
const CZ=520,PAH=kb('s4',6),YAS=kb('s4',9),TEM=kb('s4',11);
function fiyat(a,b,m,k,e=1,r=0,s=1){if(e<=0)return;grup(a,b,r,e*s,()=>{x.beginPath();x.moveTo(-104,-44);x.lineTo(78,-44);x.lineTo(116,0);x.lineTo(78,44);x.lineTo(-104,44);x.closePath();x.save();x.translate(5,7);x.fillStyle='rgba(10,30,45,.28)';x.fill();x.restore();x.fillStyle=k;x.fill();x.lineWidth=5;x.strokeStyle='#fff';x.stroke();da(84,0,10,'#fff');met(m,-14,4,m.length>2?42:70,KREM)})}
function sinir(t){const e=asma((t-G4-.35)/.4,.4);
 araba(812,YR,.47,{r:'#F4F7FA',yaz:'SIFIR',yf:'#8FE3CF'});for(let i=0;i<3;i++){const q=(t*.7+i*.37)%1,s=Math.sin(q*3.14)*18;grup(690+i*120,724+(i%2)*40,0,1,()=>po([[0,-s],[s*.2,-s*.2],[s,0],[s*.2,s*.2],[0,s],[-s*.2,s*.2],[-s,0],[-s*.2,-s*.2]],'#fff'))}
 // tavsiye fiyat çizgisi
 const c=eio((t-kb('s4',3)+.1)/.6),kir=t>PAH?1:0,s=son_(t-PAH-.28,24,7)*9;if(c>0){const L0=1050-1020*c;x.save();x.beginPath();x.rect(L0,380,1050-L0,300);x.clip();for(let i=0;i<34;i++)po([[30+i*32,CZ-9+s],[46+i*32,CZ-9+s],[38+i*32,CZ+9+s],[22+i*32,CZ+9+s]],kir?MER:LAC);x.restore()}
 ciz(812,CZ+10+s,812,YR-140,6,'rgba(15,48,72,.55)');fiyat(812,604,'₺',TUR,e);
 etiket('SIFIRIN TAVSİYE FİYATI',705,CZ-62,asma((t-kb('s4',4)+.05)/.3,.7),TUR,KREM,42)
 // ikinci elin etiketi: yükselir, çizgiye çarpar, iner
 ;const l=t-PAH,y=l<0?mix(640,618,eio((l+1.2)/1.2)):l<.28?mix(618,CZ+56,ei(l/.28)):CZ+56+(618-CZ-56)*(1-Math.exp(-(l-.28)*5))+0;ciz(248,y+30,248,YR-145,6,'rgba(15,48,72,.55)');fiyat(248,y,'₺',MER,e,son_(l-.28,15,4)*.16);
 // yasak damgası
 const d=t-YAS;if(d>-.1)grup(248,456,-.10,1+.9*(1-eo((d+.1)/.18)),()=>{x.globalAlpha=eo((d+.1)/.12);rr(-146,-48,292,96,14,'#fff',MER,10);met('YASAK',0,4,74,MER);x.globalAlpha=1});
 // takvim yaprağı
 const g=t-TEM+.15;if(g>0){const q=asma(g/.34,.9);grup(530,638-(1-eo(g/.3))*240,son_(g-.25,10,4)*.10,.86*q,()=>{rr(-118+7,-104+9,236,214,18,'rgba(10,30,45,.32)');rr(-118,-104,236,214,18,'#fff');rr(-118,-104,236,62,[18,18,0,0],MER);for(const u of[-62,62]){rr(u-7,-120,14,34,6,LAC)}met('TEMMUZ',0,-70,44,KREM);met('1',0,8,98,LAC);const v=Math.max(0,son_(t-kb('s4',13),9,4))*.25;grup(0,80,0,1+v,()=>met('2027',0,0,54,MER))})}}
// ---------- 5: soru, 6: kapanış
function soru(t){const e=asma((t-G5-.35)/.35,.7);for(const s of[-1,1])ciz(540+s*300,380,540+s*300,430,9,'#24425A');grup(540,472,son_(t-G5-.5,9,3)*.03,Math.max(.01,e),()=>{rr(-430+6,-66+9,860,140,24,'rgba(10,30,45,.3)');rr(-430,-66,860,140,24,LAC);met('BU KARAR DOĞRU MU?',0,6,69,KREM)});
 const b=(a,y,m,f,g,yo)=>{if(g<=0)return;grup(a,y,Math.sin(t*2+a)*.02,g,()=>{po([[yo*20,40],[yo*62,40],[yo*84,88]],f);rr(-112,-52,224,104,28,f);met(m,0,4,62,KREM)})};
 b(150,640,'EVET',TUR,asma((t-kb('s5',3))/.28,.9),1);b(930,640,'HAYIR',MER,asma((t-kb('s5',4))/.28,.9),-1)}
function kapanis(t){const e=asma((t-G6-.4)/.32,.8);if(e>0)grup(400,560,-.012,e,()=>{met('Takip et',5,-83,150,'rgba(10,30,45,.25)');met('Takip et',0,-88,150,LAC);rr(-310,4,620,110,20,MER);met('@sabahabertr',0,62,78,KREM)})}
function sahne(t){const k=kam(t),bol=(n,f)=>{const a=n*1200-k;if(a>-1150&&a<1150){x.save();x.translate(a,0);f(t);x.restore()}};dunya(t,k);
 bol(1,yol);bol(2,galeri);bol(3,sinir);bol(4,soru);bol(5,kapanis);hero(t);if(t<G3)kirp_(()=>x.rect(0,0,W,866),()=>sayacCiz(t));
 x.fillStyle=(()=>{const g=x.createRadialGradient(540,640,380,540,640,800);g.addColorStop(0,'rgba(10,40,60,0)');g.addColorStop(1,'rgba(10,40,60,.38)');return g})();x.fillRect(0,0,1080,990)}
// ---------- kanca altyazısı iki satır: kapakta kancanın tamamı okunsun
const altyaziA=altyazi;altyazi=t=>{const q=cum('s1');if(t>q.s+.22)return altyaziA(t);const k=q.k;let i=0;while(i<k.length-1&&t>=k[i+1].b-.03)i++;x.save();x.letterSpacing='-1px';const p=62;x.font=F(900,p);const S=[k.slice(0,3),k.slice(3)],w=S.map(s=>s.reduce((a,z)=>a+x.measureText(z.m).width,0)+(s.length-1)*18),T=Math.max(...w);
 rr(540-T/2-32,924,T+64,138,26,LAC);x.textBaseline='middle';S.forEach((s,j)=>{let a=540-w[j]/2;const y=961+j*64;for(const z of s){const g=x.measureText(z.m).width;if(z===k[i])rr(a-9,y-32,g+18,64,12,MER);x.fillStyle=KREM;x.fillText(z.m,a,y+4);a+=g+18}});x.restore()};
var SAHNE={kategori:'EKONOMİ',kaynak:'AA, TRT Haber',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'lacivert',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','saskin'],[kb('s1',3),'ikiEl','saskin'],[kb('s2',0)-.1,'dinlen','anlat'],[kb('s2',9)-.05,'yukari','yukari'],[kb('s2',12)+.3,'dinlen','sicak'],[kb('s3',4)-.05,'uc','anlat'],[kb('s3',8)+.2,'dinlen','sicak'],
  [kb('s4',0),'dinlen','ciddi'],[kb('s4',6)-.05,'yukariSol','yukariSol'],[kb('s4',10),'dinlen','ciddi'],[kb('s5',0)-.05,'ikiEl','merak'],[kb('s5',5)+.2,'dinlen','sicak'],[kb('s6',0)-.05,'onay','gulus']])};
