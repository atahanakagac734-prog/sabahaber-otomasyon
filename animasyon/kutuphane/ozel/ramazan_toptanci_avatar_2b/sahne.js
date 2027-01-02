// Toptancıdan ramazan sözü (2 Ocak 2027, öğle bülteni), avatarlı bölünmüş ekranın üst yarısı. Tek oyuncu: fiyat etiketi; kilitlenir, patates ve soğanda ise kilitsiz kalır.
// Etikette rakam yok (sadece ₺), market ve çarşı adı/logosu yok. Patates ve soğanda kesin zam gösterilmez: etiket "?" ile oynar.
LAC='#0D3B3A';KREM='#FFF5E0';MER='#F0522B';HAR='#FFC93C';TUR='#22A99A';
const YR=836,SOF=kb('s1',1),ZAM=kb('s1',4),YAG=kb('s2',3),PIR=kb('s2',4),MRC=kb('s2',5),SAB=kb('s2',7),RAM=kb('s3',1),IKI=kb('s3',5),UYA=kb('s3',7),PAT=kb('s4',2),SOG=kb('s4',4),PAH=kb('s4',5),KIM=kb('s5',3),ONA=kb('s5',5);
const G=[kb('s2',0)-.35,kb('s3',0)-.35,kb('s4',0)-.35,kb('s5',0)-.35,kb('s6',0)-.35],kam=t=>G.reduce((a,g)=>a+eio((t-g)/.55),0),glg='rgba(4,30,30,.35)';
const dev=(m,a,y,p,e,f=KREM)=>{if(e<=0)return;grup(a,y,0,e,()=>{x.letterSpacing='-1px';x.lineJoin='round';x.font=F(900,p);x.textAlign='center';x.textBaseline='middle';x.lineWidth=p*.22;x.strokeStyle=LAC;x.strokeText(m,0,4);met(m,0,4,p,f);x.letterSpacing='0px'})};
const levha=(m,a,y,w,h,p,e,f=HAR,r=0,yz=LAC)=>{if(e<=0)return;grup(a,y,r,e,()=>{rr(-w/2+7,-h/2+10,w,h,h*.2,glg);rr(-w/2,-h/2,w,h,h*.2,f,LAC,8);met(m,0,4,p,yz)})};
const elips=(a,b,w,h,f,s,l)=>{x.beginPath();x.ellipse(a,b,w,h,0,0,7);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=l;x.stroke()}};
// ---------- kemerli depo: pencerelerde hilalli akşam
function depo(t,k){x.fillStyle=lg(0,340,0,840,[0,'#0E5A57'],[1,'#1F8A7E']);x.fillRect(0,330,W,660);
 for(let i=-1;i<5;i++){const a=((i*420-k*170)%2100+2100)%2100-420;
  const kem=(g,f)=>{x.beginPath();x.moveTo(a+105-g,720);x.lineTo(a+105-g,520);x.quadraticCurveTo(a+105-g,430,a+210,400-g);x.quadraticCurveTo(a+315+g,430,a+315+g,520);x.lineTo(a+315+g,720);x.closePath();x.fillStyle=f;x.fill()};
  kem(16,'#0B4745');kem(0,lg(0,400,0,720,[0,'#2A2F7A'],[1,'#E58A5E']));}
 di(0,YR-8,W,200,'#7A4A2B');di(0,YR-8,W,8,'#F3B36B');for(let i=0;i<9;i++)di(((i*150-k*520)%1350+1350)%1350-100,YR,5,120,'#5F3820')}
const hilal=(a,y,r,s=1)=>grup(a,y,-.35,s,()=>{isik(0,0,r*3,'255,225,140',.55);const p=new Path2D();p.arc(0,0,r,.75,5.53);p.arc(r*.42,0,r*.78,5.2,1.08,true);p.closePath();x.fillStyle=HAR;x.fill(p)});
// ---------- mallar
const cuval=(a,y,s,f,tane,ad,r=0)=>grup(a,y,r,s,()=>{elips(0,0,120,13,glg);x.beginPath();x.moveTo(-88,-178);x.bezierCurveTo(-122,-120,-120,-30,-98,0);x.lineTo(98,0);x.bezierCurveTo(120,-30,122,-120,88,-178);x.closePath();x.fillStyle=f;x.fill();x.strokeStyle=LAC;x.lineWidth=8;x.stroke();
 x.beginPath();x.moveTo(-84,-180);x.quadraticCurveTo(0,-262,84,-180);x.closePath();x.fillStyle=tane[0];x.fill();x.stroke();for(let i=0;i<26;i++){const u=(rnd(i)-.5)*126,v=-188-rnd(i+50)*30*(1-Math.abs(u)/75);elips(u,v,6,4,tane[1+i%2])}
 rr(-98,-194,196,28,14,mixR(f),LAC,7);if(ad)levha(ad,0,-84,188,54,ad.length>6?31:42,1,KREM)});
const mixR=f=>f=='#E8C998'?'#F6DFB8':'#E0B27C';
const PIRINC=['#FFFDF2','#E9E1C8','#FFFFFF'],MERCI=['#E8703A','#C9501F','#F7945E'];
const teneke=(a,y,s,r=0)=>grup(a,y,r,s,()=>{elips(0,0,105,12,glg);rr(-84,-214,168,214,14,HAR,LAC,8);di(-80,-60,160,14,'#E39B1E');rr(22,-246,40,36,6,MER,LAC,7);rr(-58,-240,58,28,12,null,LAC,8);x.save();x.translate(0,-148);po([[0,-46],[30,8],[-30,8]],'#E39B1E');da(0,14,32,'#E39B1E');da(-9,16,9,'#FFE7A0');x.restore();levha('YAĞ',0,-84,132,54,42,1,KREM)});
// fiyat etiketi; k: kilit 0..1, r: eğim
const fiyat=(a,y,e,r,k,m='₺')=>{if(e<=0)return;grup(a,y,r,e,()=>{po([[-46,-34],[40,-34],[74,0],[40,34],[-46,34]],'#fff',LAC,8);da(46,0,7,LAC);met(m,-8,3,50,MER);
 if(k>0)grup(-8,58-(1-k)*50,0,1,()=>{x.globalAlpha=cl(k*3);const ac=(1-cl((k-.55)/.45))*16;x.beginPath();x.moveTo(-17,0);x.lineTo(-17,-12-ac);x.arc(0,-14-ac,17,Math.PI,0);x.lineTo(17,ac>1?-8-ac:0);x.lineWidth=10;x.strokeStyle=LAC;x.stroke();rr(-32,-4,64,50,10,HAR,LAC,7);da(0,16,7,LAC);di(-3,16,6,16,LAC);x.globalAlpha=1})})};
// ---------- iftar sofrası: yere oturan masa
function sofra(a,t){grup(a,YR,0,1,()=>{elips(0,4,330,15,glg);di(-262,-120,26,122,'#8A4B22');di(236,-120,26,122,'#8A4B22');isik(0,-200,360,'255,225,150',.6);
 rr(-318,-146,636,34,14,'#B8652F',LAC,8);x.beginPath();x.moveTo(-300,-146);for(let i=0;i<8;i++)x.quadraticCurveTo(-262+i*75,-78,-225+i*75,-146);x.fillStyle=KREM;x.fill();x.strokeStyle=LAC;x.lineWidth=6;x.stroke();
 // çorba
 x.beginPath();x.moveTo(-94,-212);x.quadraticCurveTo(-84,-146,-30,-146);x.lineTo(30,-146);x.quadraticCurveTo(84,-146,94,-212);x.closePath();x.fillStyle='#fff';x.fill();x.strokeStyle=LAC;x.lineWidth=8;x.stroke();di(-84,-190,168,10,MER);elips(0,-212,94,17,'#F0852E',LAC,8);
 for(let i=0;i<3;i++){x.beginPath();const u=-38+i*38;for(let j=0;j<=10;j++)x.lineTo(u+Math.sin(j*.7+t*3+i)*8,-236-j*6);x.strokeStyle=`rgba(255,255,255,${.5+.2*Math.sin(t*2+i)})`;x.lineWidth=8;x.lineCap='round';x.stroke();x.lineCap='butt'}
 // pide
 elips(-202,-168,92,27,'#D98B3A',LAC,8);elips(-202,-176,70,15,'#F0B45C');for(let i=0;i<5;i++)ciz(-250+i*22,-186,-236+i*22,-166,4,'#B8652F');
 // hurma ve çay
 elips(176,-152,66,12,'#fff',LAC,7);[[146,-166],[176,-168],[206,-166],[162,-184],[192,-185]].forEach(([u,v])=>elips(u,v,19,12,'#6B2E1A',LAC,4));
 x.beginPath();x.moveTo(258,-214);x.quadraticCurveTo(276,-180,260,-150);x.lineTo(304,-150);x.quadraticCurveTo(288,-180,306,-214);x.closePath();x.fillStyle='#C8401F';x.fill();x.strokeStyle='#fff';x.lineWidth=6;x.stroke()})}
// ---------- 0: sofra kurulu, toptancı çuvalla gelir
function acilis(t){hilal(762,622,40);const q=eio(t/1.15),px=mix(1010,886,q),w=1-cl((t-.95)/.25);sofra(374,t);
 FIGUR.ciz(px,YR+6,272,{...FIGUR.gec(FIGUR.DUR.dik,FIGUR.yuru((1010-px)/30,.35),w),gor:'yan',yon:-1,ust:MER,alt:'#24324F',sac:'#2A1B20',kol:'uzun',ayakkabi:'#fff',elTur:'tut',elA:[px-62,YR-118,1,1],elU:[px-66,YR-104,1,1],arada:()=>cuval(px-62,YR-74,.46,'#E8C998',PIRINC,'')});
 dev('RAMAZAN SOFRAN İÇİN',540,436,76,1);dev('TOPTANCIDAN ZAM YOK SÖZÜ!',540,522,62,1+.05*son_(t-ZAM,14,5),HAR)}
// ---------- 1: üç mal, etiketlere kilit
function mallar(t){isik(540,690,420,'255,225,150',.5);const k=i=>cl((t-SAB+.16-i*.07)/.26),in_=(z)=>asma((t-z+.1)/.3,1.2),sar=son_(t-SAB-.15,18,6);
 const g=[[210,YAG,0],[540,PIR,1],[870,MRC,2]];for(const[a,z,i]of g){const e=mix(.86,1,in_(z)),y=YR;if(i==0)teneke(a,y,e*1.02);else cuval(a,y,e*1.02,i==1?'#E8C998':'#CF9A62',i==1?PIRINC:MERCI,i==1?'PİRİNÇ':'MERCİMEK');
  fiyat(a+86,562,in_(z+.08),(.1*Math.sin(t*3+i))*(1-k(i))+sar*.06,k(i))}
 if(t<SAB-.1)dev('GIDA TOPTANCILARI',540,436,78,asma((t-G[0]-.3)/.3,1));else dev('TOPTANCIDA FİYAT SABİT',540,436,76,mix(.8,1,asma((t-SAB+.1)/.28,1)),HAR)}
// ---------- 2: takvim ramazan sonuna döner, iki kapalı kasa sallanır
const kasa=(a,y,s,r,ic)=>grup(a,y,r,s,()=>{elips(0,0,150,14,glg);if(ic)ic();for(let i=0;i<3;i++)rr(-140,-132+i*44,280,38,6,i%2?'#C98748':'#DB9A58',LAC,7);di(-128,-130,18,126,'#A5662F');di(110,-130,18,126,'#A5662F')});
function sure_(t){const l=t-G[1],c=eio((t-RAM)/.6),ii=asma((t-IKI+.1)/.3,1.2),sl=t>IKI?Math.sin((t-IKI)*26)*Math.exp(-(t-IKI)*1.6)*.07:0,u=asma((t-UYA+.08)/.28,1.3);
 grup(250,668,son_(l-.55,14,6)*.03,1,()=>{rr(-182,-158,384,330,28,glg);rr(-192,-170,384,330,28,'#fff',LAC,8);met('SONUNA',0,62,70,LAC);met('KADAR',0,124,58,MER);
  hilal(0,-30,36);if(c<1){x.save();x.translate(c*90,-c*c*120);x.rotate(c*.5);x.globalAlpha=1-c;rr(-186,-84,372,238,14,'#FFF9EE','#E3BFA0',3);met('2 OCAK',0,40,92,LAC);x.restore();x.globalAlpha=1}
  rr(-192,-170,384,80,[28,28,0,0],MER,LAC,8);met('RAMAZAN',0,-126,54,'#fff')});
 const gi=eio((t-IKI+.32)/.32);if(gi<1){x.save();x.translate(gi*700,0);isik(770,700,300,'255,225,150',.5);teneke(590,YR,.8);cuval(772,YR,.8,'#E8C998',PIRINC,'PİRİNÇ');cuval(965,YR,.8,'#CF9A62',MERCI,'MERCİMEK');[640,836,1000].forEach((a,i)=>fiyat(a,i==2?594:600,.8,son_(l-.6-i*.06,16,5)*.06,1));x.restore();dev('TOPTANCININ SÖZÜ',540,436,80,asma((l-.3)/.3,1)*(1-gi))}
 if(ii>0){isik(770,740,300,'255,225,150',.55*ii);[[630,0],[900,1]].forEach(([a,i])=>{kasa(a,YR,.84*ii,sl*(i?-1:1),()=>{rr(-148,-160,296,34,8,'#F0B45C',LAC,7)});met('?',a,YR-54*ii,92*ii,KREM)})}
 if(u>0)grup(765,594,son_(t-UYA-.15,15,5)*.08,u,()=>{po([[0,-62],[70,56],[-70,56]],HAR,LAC,10);rr(-7,-24,14,44,6,LAC);da(0,37,8,LAC)});
 dev('2 ÜRÜNDE UYARI',540,436,80,asma((t-IKI+.05)/.28,1),HAR)}
// ---------- 3: patates ve soğan; ihracat kamyonu arkadan geçer
const patates=(a,y,i)=>{x.save();x.translate(a,y);x.rotate(rnd(i)*2);elips(0,0,42,31,'#C99A5B',LAC,6);da(-14,-6,4,'#8E6534');da(12,7,4,'#8E6534');x.restore()};
const sogan=(a,y)=>{x.beginPath();x.moveTo(a,y-54);x.bezierCurveTo(a+10,-34+y,a+46,y-30,a+42,y+4);x.bezierCurveTo(a+36,y+36,a-36,y+36,a-42,y+4);x.bezierCurveTo(a-46,y-30,a-10,y-34,a,y-54);x.fillStyle='#D9763A';x.fill();x.strokeStyle=LAC;x.lineWidth=6;x.stroke();for(const q of[-18,0,18]){x.beginPath();x.moveTo(a,y-44);x.quadraticCurveTo(a+q*1.5,y,a+q*.5,y+26);x.strokeStyle='#A84F1E';x.lineWidth=3;x.stroke()}};
function kamyon(a,y,s){grup(a,y,0,s,()=>{rr(-230,-176,290,140,10,KREM,LAC,8);met('İHRACAT',-85,-104,58,MER);po([[66,-142],[140,-142],[186,-88],[186,-36],[66,-36]],TUR,LAC,8);po([[92,-124],[132,-124],[162,-88],[92,-88]],'#CDEFF5',LAC,5);di(-234,-42,424,16,LAC);for(const u of[-166,-96,124]){da(u,-22,30,LAC);da(u,-22,12,'#CFCBD6')}})}
function uyari(t){const l=t-G[2],kq=cl((l-.45)/Math.max(1.6,PAH-G[2]+.1)),kx_=mix(-330,1330,kq),p=cl((t-PAH+.1)/.5);if(kq>0&&kq<1)kamyon(kx_,720,.8);
 isik(540,740,420,'255,225,150',.45);const on=(a,z,f,ad,i)=>{const e=asma((t-z+.1)/.3,1.2),h=cl((t-z+.1)/.2);kasa(a,YR,1.04,0,()=>{const d=(1-eo(h))*70;[[-84,-150],[0,-154],[84,-150],[-42,-190],[44,-192]].forEach(([u,v],j)=>f(u,v+d,j))});levha(ad,a,YR-66,236,62,48,1,KREM);
  const y=mix(606,574,eio(p));fiyat(a+96,y,e,Math.sin(t*9+i)*.07*(t>PAH-.1?1:.4),0,'?');
  if(p>0){const q=.5+.5*Math.sin(t*6+i);x.globalAlpha=p*(.55+.45*q);po([[a+196,y-44-q*8],[a+226,y-6-q*8],[a+207,y-6-q*8],[a+207,y+34-q*8],[a+185,y+34-q*8],[a+185,y-6-q*8],[a+166,y-6-q*8]],MER,LAC,6);x.globalAlpha=1}};
 on(270,PAT,patates,'PATATES',0);on(760,SOG,sogan,'SOĞAN',1);
 dev('İHRACAT ARTARSA',540,436,80,asma((l-.3)/.3,1),HAR)}
// ---------- 4: alışverişi yapan ve ona giden mesaj
function gonder(t){const l=t-G[3],w=1-cl((l-.85)/.25),px=mix(1180,846,eo((l-.1)/.95)),f=cl((t-ONA)/.5),sR=Math.sin(l*7)*.05*w;
 isik(820,690,320,'255,225,150',.55);
 const H=FIGUR.ciz(210,YR+6,300,{gor:'yan',yon:1,ust:TUR,alt:'#24324F',sac:'#33202A',kol:'uzun',ayakkabi:'#fff',elTur:'tut',bas:.12*(1-f),elA:[296,YR-176,1,1]});
 grup(H.elA[0]+8,H.elA[1]-22,.12,1,()=>{rr(-20,-38,40,76,8,LAC,'#fff',4);rr(-14,-30,28,56,4,'#8FE3F0')});
 const H2=FIGUR.ciz(px,YR+6,300,{...FIGUR.gec(FIGUR.DUR.dik,FIGUR.yuru((1180-px)/34,.4),w),gor:'yan',yon:-1,ust:HAR,alt:'#5A2E52',sac:'#4A2A1C',sacTur:'topuz',kol:'uzun',ayakkabi:'#fff',elTur:'yumruk',kolA:[.08,.12],kolU:[.22,.3]});
 [[H2.elU,'#FFF5E0'],[H2.elA,MER]].forEach(([e,c_],i)=>grup(e[0],e[1]+8,sR*(i?1:-1),.82,()=>{x.beginPath();x.arc(0,20,22,Math.PI,0);x.lineWidth=6;x.strokeStyle=LAC;x.stroke();if(i){rr(18,-22,20,50,8,'#E8B56A',LAC,4);da(-18,10,15,'#3FA34D')}rr(-46,20,92,92,8,c_,LAC,6)}));
 if(t>ONA-.05){const e=eio(f),u=mix(330,676,e),v=mix(640,590,e)-Math.sin(e*Math.PI)*70;if(f<1)for(let i=1;i<4;i++){const q=cl(e-i*.07);da(mix(330,676,q),mix(640,590,q)-Math.sin(q*Math.PI)*70,11-i*2,'rgba(255,255,255,.5)')}
  grup(u,v,son_(t-ONA-.5,14,5)*.08,mix(.5,1,asma((t-ONA)/.3,1)),()=>{po([[20,36],[66,36],[72,74]],'#fff',LAC,7);rr(-96,-50,192,94,24,'#fff',LAC,8);di(16,30,44,10,'#fff');hilal(-46,-3,22);met('₺',36,-1,54,MER)})}
 else{const e=asma((t-KIM+.05)/.28,1.2);if(e>0)grup(540,620,son_(t-KIM,12,4)*.1,e,()=>met('?',0,0,170,HAR))}
 dev('ALIŞVERİŞİ KİM YAPIYOR?',540,436,74,asma((l-.3)/.3,1),HAR)}
function sahne(t){const k=kam(t);depo(t,k);x.save();const z=1+.012*Math.sin(t*.35);x.translate(540,640);x.scale(z,z);x.translate(-540,-640);
 const bol=(n,f)=>{const a=(n-k)*1150;if(Math.abs(a)>=1150)return;x.save();x.translate(a,0);f(t);x.restore()};
 bol(0,acilis);bol(1,mallar);bol(2,sure_);bol(3,uyari);bol(4,gonder);
 bol(5,()=>{const e=asma((t-G[4]-.2)/.3,.9);if(e>0)grup(540,620,0,e,()=>{rr(-340,-84,700,206,34,glg);rr(-350,-96,700,206,34,MER,'#fff',8);met('Takip et',0,-34,112,'#fff');met('@sabahabertr',0,62,58,KREM)})});x.restore();
 x.fillStyle=(()=>{const q=x.createRadialGradient(540,660,450,540,660,880);q.addColorStop(0,'rgba(3,30,32,0)');q.addColorStop(1,'rgba(3,30,32,.5)');return q})();x.fillRect(0,0,W,990)}
var SAHNE={kategori:'EKONOMİ',kaynak:'TRT Haber, Habertürk',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'lacivert',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','sicak'],[ZAM-.25,'ikiEl','gulus'],[G[0]+.2,'dinlen','anlat'],[SAB-.15,'yukari','yukari'],[G[1]+.2,'dinlen','anlat'],[IKI-.1,'iki','ciddi'],[G[2]+.2,'dinlen','ciddi'],[PAH-.1,'yukariSol','yukariSol'],[G[3]+.2,'dinlen','merak'],[ONA-.05,'anlat','sicak'],[kb('s6',0)+.05,'onay','gulus']])};
