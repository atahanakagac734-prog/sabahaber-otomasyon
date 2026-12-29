// Süresi biten ehliyetler (29 Aralık 2026, akşam bülteni), avatarlı bölünmüş ekranın üst yarısı. Tek oyuncu: sahneden sahneye uçan dev ehliyet kartı.
// Bütün olaylar söylenen kelimeye bağlıdır: kb('s2',5) = "567 bin"in başladığı an. Kart temsilidir: logo, isim, yüz, gerçek belge deseni yok.
LAC='#0D3238';KREM='#FFF7E6';MER='#EF4B3C';HAR='#FFC93C';TUR='#1FA08E';MASA='#6B4433';
const YR=846,SA=1180,TA=kb('s1',3),BAK=kb('s1',4),G2=kb('s2',0)-.38,BIT=kb('s2',3),BIN=kb('s2',5),YNL=kb('s2',7),G3=kb('s3',0)-.4,CEZ=kb('s3',4),G4=kb('s4',0)-.4,EDV=kb('s4',1),ALO=kb('s4',4),G5=kb('s5',0)-.4,NEZ=kb('s5',2),BIL_=kb('s5',5),G6=kb('s6',0)-.36;
const GS=[G2,G3,G4,G5,G6],kam=t=>GS.reduce((a,g)=>a+eio((t-g)/.55),0),glg='rgba(8,24,30,.30)';
// kontürlü dev yazı
const dev=(m,a,y,p,e,f=KREM,r=0)=>{if(e<=0)return;grup(a,y,r,e,()=>{x.letterSpacing='-2px';x.lineJoin='round';x.font=F(900,p);x.textAlign='center';x.textBaseline='middle';x.lineWidth=p*.18;x.strokeStyle=LAC;x.strokeText(m,0,5);met(m,0,5,p,f);x.letterSpacing='0px'})};
// ---------- ehliyet kartı, merkez (0,0), 600 x 380. o:{d tarih yazısı, i ışık 0..1, k tarih kırmızı 0..1, b damga ölçeği 0..1, s soru}
function kartOn(o){rr(-300+9,-190+12,600,380,34,glg);rr(-300,-190,600,380,34,'#F7C3CC');
 x.save();x.beginPath();x.roundRect(-300,-190,600,380,34);x.clip();x.lineWidth=3;x.strokeStyle='rgba(255,255,255,.38)';for(let i=0;i<9;i++){x.beginPath();for(let a=-300;a<=300;a+=20)x.lineTo(a,-90+i*36+Math.sin(a/70+i*.7)*16);x.stroke()}
 di(-300,-190,600,84,'#C93B62');x.restore();met('EHLİYET',-266,-145,58,'#fff',900,'left');
 grup(212,-138,0,1,()=>{po([[-34,-6],[-20,-30],[18,-30],[34,-6]],'#fff');rr(-52,-10,104,26,10,'#fff');da(-28,16,11,'#fff');da(28,16,11,'#fff');da(-28,16,5,'#C93B62');da(28,16,5,'#C93B62')});
 rr(-270,-82,168,206,16,'#fff');x.save();x.beginPath();x.roundRect(-262,-74,152,190,11);x.clip();di(-262,-74,152,190,'#BFD9E2');da(-186,2,38,'#6E8D9B');rr(-250,52,128,120,50,'#6E8D9B');x.restore();
 rr(-72,-78,300,22,11,'rgba(130,38,66,.42)');rr(-72,-42,214,22,11,'rgba(130,38,66,.30)');
 met('SON GEÇERLİLİK',-72,14,34,'#7A1F3E',900,'left');rr(-270,140,60,34,9,'#C93B62');met('B',-240,158,30,'#fff');rr(-196,146,94,20,10,'rgba(130,38,66,.30)');
 const i=o.i||0,k=o.k||0;if(i>0){isik(96,84,250,'255,226,90',.75*i)}
 rr(-80,40,352,92,18,rk('#FFFFFF','#FFE05A',i),rk(rk('#C93B62','#FF9E1B',i),'#E22B2B',k),8);
 if(o.s!=null)grup(96,88,0,o.s,()=>met('? ? ?',0,2,78,'#D22F3C'));else met('••.••.2026',96,89,60,rk('#3A1628','#D3202B',k));
 if(o.b)damgaV('SÜRESİ BİTTİ',-20,-64,o.b,70,-.13)}
function damgaV(m,a,b,e,p,r){grup(a,b,r,1+1.2*(1-eo(e)),()=>{x.globalAlpha*=eo(e*2);x.font=F(900,p);const w=x.measureText(m).width+56;rr(-w/2,-p*.78,w,p*1.56,16,'#D3202B','#fff',7);met(m,0,4,p,'#fff');x.globalAlpha=1})}
function kartArka(){rr(-300+9,-190+12,600,380,34,glg);rr(-300,-190,600,380,34,KREM);x.save();x.beginPath();x.roundRect(-300,-190,600,380,34);x.clip();di(-300,60,600,140,MER);x.restore();met('Takip et',0,-58,138,LAC);met('@sabahabertr',0,128,76,KREM)}
// ---------- kartın yolu: [an, x, y, ölçek, açı, süre]
const YOL=[[-1,540,716,.98,-.045],[kb('s1',1)-.1,540,697,.96,-.02,.45],[G2,540,668,.74,.045,.55],[G3,316,524,.60,-.04,.6],[G4,540,676,.58,.03,.6],[G5,540,650,.60,-.03,.6],[G6,540,634,1.12,-.02,.6]];
function kartYer(t){let v=YOL[0].slice(1,5);for(const q of YOL.slice(1)){const k=eio((t-q[0])/q[5]);if(k<=0)break;v=v.map((a,i)=>mix(a,q[i+1],k))}
 // uçarken hafif yay çizer, durunca salınır
 for(const g of GS){const u=(t-g)/.6;if(u>0&&u<1)v[1]-=Math.sin(u*Math.PI)*34;v[3]+=son_(t-g-.55,10,4)*.05}v[1]+=Math.sin(t*2.1)*4;v[3]+=Math.sin(t*1.7)*.010;return v}
function kartO(t){const p=.5+.5*Math.sin(t*7);
 if(t<G2+.1)return{i:.55+.45*p};if(t<G4+.25){const e=cl((t-BIT)/.16);return{i:.35*(1-e),k:eo((t-BIT)/.2),b:e}}
 if(t<G5+.25)return{i:.5+.3*p};return{i:.55+.45*p,s:t<NEZ-.05?1:1+.22*Math.max(0,son_(t-NEZ+.05,9,3.5))}}
function kartCiz(t,o){const[a,b,s,r]=kartYer(t),f=t<G6?1:Math.cos(Math.PI*eio((t-G6)/.55)),sal=t>BIT&&t<G3?son_(t-BIT,26,8)*.05:0;x.save();x.translate(a,b);x.rotate(r+sal);x.scale(s*Math.max(.03,Math.abs(f)),s);f>0?kartOn(o||kartO(t)):kartArka();x.restore();return[a,b,s,r]}
// ---------- zeminler
function zemin(a,b,c_){x.fillStyle=lg(0,390,0,870,[0,a],[1,b]);x.fillRect(-60,330,SA+60,660);if(c_)c_()}
const isinlar=(t,a,b,f,n=16)=>{x.save();x.globalAlpha=.10;for(let i=0;i<n;i++){const u=i*6.2832/n+t*.12,d=2.9/n;po([[a,b],[a+Math.cos(u)*900,b+Math.sin(u)*900],[a+Math.cos(u+d)*900,b+Math.sin(u+d)*900]],f)}x.restore()};
// ---------- 0: cüzdan
function cuzArka(t){zemin('#0F5A60','#17867F',()=>isinlar(t,540,680,'#fff'));isik(540,690,520,'255,232,160',.5);
 const a=eo((t-kb('s1',1)+.1)/.4),h=mix(150,212,a);grup(540,846,0,1,()=>{po([[-410,40],[-410+22*a,-h],[410-22*a,-h],[410,40]],'#5A3020');x.setLineDash([16,12]);ciz(-380+20*a,-h+16,380-20*a,-h+16,5,'#C98B52');x.setLineDash([]);
  for(const[u,k]of[[-250,'#7CC7A5'],[-120,'#9DD6B8']])rr(u,-h-24-10*a,190,80,8,k)})}
function cuzOn(t){const y=826+son_(t-kb('s1',1),9,4)*14;rr(116,y+6,848,190,30,'rgba(0,0,0,.3)');rr(120,y,840,190,30,'#8A4B2C');x.setLineDash([16,12]);ciz(150,y+17,930,y+17,5,'#E0A567');x.setLineDash([]);di(120,y+30,840,5,'#6F3A21')}
function buyutec(t){const k=eio((t-TA+.22)/.42)*(1-eio((t-G2)/.3));if(k<=0)return;const p=kartYer(t),a=mix(1230,p[0]+146,k)+Math.sin(t*2.6)*4*k,b=mix(560,p[1]+80,k),R=126,z=1.3;
 x.save();x.beginPath();x.arc(a,b,R,0,7);x.clip();di(a-R,b-R,2*R,2*R,'#F7C3CC');x.translate(a,b);x.scale(z,z);x.translate(-(p[0]+146),-(p[1]+82));kartCiz(t,{i:1});x.restore();
 x.beginPath();x.arc(a,b,R,0,7);x.lineWidth=20;x.strokeStyle=LAC;x.stroke();x.lineWidth=7;x.strokeStyle=HAR;x.stroke();x.lineCap='round';ciz(a+R*.76,b-R*.76,a+R*1.45,b-R*1.45,34,LAC);ciz(a+R*.92,b-R*.92,a+R*1.4,b-R*1.4,16,HAR);x.lineCap='butt';
 x.beginPath();x.arc(a,b,R-22,3.5,4.4);x.lineWidth=9;x.strokeStyle='rgba(255,255,255,.75)';x.stroke()}
// ---------- 1: yığın
const minik=(a,b,r,s)=>grup(a,b,r,s,()=>{rr(-66+4,-42+5,132,84,10,glg);rr(-66,-42,132,84,10,'#F2B3BF');rr(-66,-42,132,20,[10,10,0,0],'#C93B62');rr(-56,-14,34,44,5,'#fff');da(-39,3,9,'#6E8D9B');rr(-12,-12,62,9,4,'rgba(130,38,66,.4)');rr(-12,8,68,22,5,'#fff','#D3202B',4)});
function yigin(t){zemin('#123B52','#1C6A78',()=>isinlar(t,540,560,'#FFC9D2'));isik(540,620,480,'255,200,190',.35);
 const N=92;for(let i=0;i<N;i++){const kat_=i/N,a=(rnd(i*3)*1.12-.06)*1080,u=(a-540)/540,ye=868-kat_*(70+190*u*u)-rnd(i+5)*16,an=mix(G2+.25,YNL-.1,kat_**.8)+rnd(i+8)*.12,l=(t-an)/.42;if(l<0)continue;const k=l<1?l*l:1,z=son_(t-an-.42,18,9)*8;minik(a+(1-k)*(rnd(i+2)-.5)*160,mix(330,ye,k)+z,(rnd(i+7)-.5)*.9+(1-k)*3*(rnd(i+4)-.5),.95)}}
function sayac(t){const l=t-BIN+.06;if(l<0)return;const n=Math.round(567*eo(l/.75)),e=asma(l/.26,1)*(1+.07*Math.max(0,son_(t-BIN-.7,10,5)));dev(n+'  BİN  KİŞİ',540,460,112,e,HAR);
 const y=asma((t-YNL+.05)/.24,1.3);if(y>0)grup(540,822,-.02,y,()=>{rr(-242,-42,484,84,18,MER,'#fff',6);met('YENİLEMEDİ',0,4,66,'#fff')})}
// ---------- 2: yol
function otom(px,py,s,f,w,yan_=0){grup(px,py,0,s,()=>{x.fillStyle='rgba(20,10,30,.3)';x.beginPath();x.ellipse(0,2,250,13,0,0,7);x.fill();x.rotate(yan_);
 x.beginPath();x.moveTo(-232,-44);x.lineTo(-232,-88);x.quadraticCurveTo(-228,-112,-190,-116);x.lineTo(-150,-120);x.quadraticCurveTo(-112,-184,-60,-186);x.lineTo(38,-186);x.quadraticCurveTo(84,-182,122,-122);x.lineTo(196,-108);x.quadraticCurveTo(236,-98,236,-66);x.lineTo(236,-44);x.quadraticCurveTo(234,-32,220,-32);x.lineTo(-218,-32);x.quadraticCurveTo(-232,-32,-232,-44);x.fillStyle=f;x.fill();
 x.save();x.clip();di(-240,-62,480,40,'rgba(10,20,50,.22)');x.restore();
 po([[-126,-120],[-98,-164],[-60,-172],[-22,-172],[-22,-120]],'#D8F1F5');po([[-8,-120],[-8,-172],[34,-172],[66,-160],[94,-120]],'#D8F1F5');
 x.save();x.beginPath();x.moveTo(-8,-120);x.lineTo(-8,-172);x.lineTo(34,-172);x.lineTo(66,-160);x.lineTo(94,-120);x.clip();da(24,-142,17,'#D9986E');rr(4,-126,42,30,12,'#7A3E9A');rr(5,-162,32,14,7,'#33202A');x.restore();
 rr(-58,-102,30,7,3,'rgba(255,255,255,.7)');rr(20,-102,30,7,3,'rgba(255,255,255,.7)');rr(208,-94,26,20,8,'#FFF1A8');rr(-232,-94,18,24,5,'#C4202B');
 for(const u of[-142,142]){da(u,-34,40,'#1B2028');da(u,-34,22,'#D5DAE0');for(let i=0;i<5;i++){const q=w+i*1.2566;ciz(u,-34,u+Math.cos(q)*20,-34+Math.sin(q)*20,5,'#7C8794')}da(u,-34,6,'#4A5461')}})}
function yolS(t){zemin('#F2734E','#FFD08A');const l=t-G3;isik(700,690,330,'255,245,190',.9);da(700,700,74,'#FFF0B8');
 po([[-60,790],[120,690],[300,760],[470,680],[690,770],[880,700],[1180,790],[1180,860],[-60,860]],'#C9574F');for(let i=0;i<7;i++){const a=60+i*180;di(a-4,730,8,70,'#7A3040');da(a,722,30,'#96404A')}
 di(-60,788,SA+60,200,'#4A3B52');di(-60,788,SA+60,7,'#FFE1B0');for(let i=0;i<8;i++)rr(20+i*160,856,84,7,3,'#FFE1B0');
 const v=eo((l-.1)/1.05),px=mix(-420,316,v);otom(px,YR-2,.92,'#2D7FE0',px/36,son_(l-1.0,9,4)*.018);
 const e=eio((l-.45)/.35);FIGUR.ciz(862,YR,300,{gor:'yan',yon:-1,ust:'#1D3557',alt:'#16263F',serit:'#F5D90A',kol:'uzun',altBoy:'uzun',ayakkabi:'#20242E',sac:'#2A1B20',elTurA:'acik',kolA:[mix(-.08,1.45,e),mix(.22,1.62,e),.0],kolU:[.1,.3],egim:.02,arada:H=>{x.save();const p=H.T(0,125);x.translate(p[0],p[1]);rr(-23,-26,46,58,8,'#E7F03A');di(-23,-4,46,9,'#FFFFFF');x.restore()},once:H=>{x.save();x.translate(H.bas[0],H.bas[1]);x.scale(-H.s,H.s);rr(-46,-62,84,34,[18,18,4,4],'#16263F');rr(-10,-34,66,9,4,'#0C1626');x.restore()}});
 // kart arabadakine aittir: konuşma balonu ucu
 const q=eo((l-.75)/.25);if(q>0)po([[286,628],[346,628],[330,628+46*q]],'#F7C3CC')}
function cezaS(t){const l=t-CEZ+.05;if(l>0)damgaV('CEZA VAR!',778,458,cl(l/.18),92,-.05+son_(l-.16,24,8)*.04)}
// ---------- 3: randevu
function randevu(t){zemin('#1C9C8C','#A9E5C4',()=>isinlar(t,540,680,'#fff'));isik(540,670,420,'255,255,225',.6);
 // yenileme okları kartın çevresinde döner
 grup(540,676,t*1.3,1,()=>{for(const d of[0,Math.PI]){x.save();x.rotate(d);x.beginPath();x.arc(0,0,176,.35,2.5);x.lineWidth=22;x.strokeStyle='#fff';x.stroke();const u=2.5;x.translate(Math.cos(u)*176,Math.sin(u)*176);x.rotate(u+Math.PI/2);po([[0,-34],[40,0],[0,34]],'#fff');x.restore()}});
 const e=asma((t-EDV+.12)/.32,1),bs=eio((t-EDV-.12)/.12)*(1-eio((t-EDV-.3)/.14)),ok=asma((t-EDV-.34)/.24,1.4);
 if(e>0)grup(196,646,-.05,e,()=>{rr(-131+8,-205+10,262,410,36,glg);rr(-131,-205,262,410,36,'#17252E');rr(-118,-190,236,380,24,'#F4FAFC');rr(-118,-190,236,74,[24,24,0,0],'#1F6FC4');met('e-Devlet',0,-151,46,'#fff');
  met('Ehliyet',0,-78,42,LAC);met('yenileme',0,-34,42,LAC);grup(0,38,0,1-.09*bs,()=>{rr(-104,-34,208,68,16,rk(MER,'#1FA05A',cl((t-EDV-.3)/.1)));met('RANDEVU',0,3,38,'#fff')});
  if(ok>0)grup(0,130,0,ok,()=>{da(0,0,38,'#1FA05A');x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(-17,1);x.lineTo(-4,15);x.lineTo(18,-14);x.lineWidth=11;x.strokeStyle='#fff';x.stroke();x.lineCap='butt'})});
 const a=asma((t-ALO+.1)/.3,1.1);if(a>0){const l=t-ALO,tt=Math.sin(t*46)*.07*Math.exp(-((l*1.1)%.9)*3);grup(878,600,tt,a,()=>{for(let i=0;i<3;i++){const q=((t*1.1+i/3)%1);x.globalAlpha=(1-q)*.8;x.beginPath();x.arc(0,0,92+q*70,0,7);x.lineWidth=9;x.strokeStyle='#fff';x.stroke()}x.globalAlpha=1;da(5,8,98,glg);da(0,0,98,'#1FA05A','#fff');x.lineWidth=8;x.strokeStyle='#fff';x.beginPath();x.arc(0,0,98,0,7);x.stroke();
   grup(0,0,-.7,1,()=>{rr(-60,-15,120,24,12,'#fff');rr(-66,-12,36,50,12,'#fff');rr(30,-12,36,50,12,'#fff')})});dev('199',878,790,132,a,KREM)}
 dev('RANDEVU',606,454,90,asma((t-G4-.34)/.28,1),HAR)}
// ---------- 4: baba
function baba(t){zemin('#F6B65E','#FBD9A0');di(-60,800,SA+60,200,'#A8583F');di(-60,800,SA+60,8,'#8B4431');
 rr(40,520,170,200,12,'#fff');x.fillStyle=lg(0,530,0,710,[0,'#2C3F7C'],[1,'#E9796A']);x.fillRect(52,532,146,176);di(121,532,8,176,'#fff');da(86,566,15,'#FFF1B8');
 ciz(984,588,984,YR,9,'#6B3526');po([[930,590],[1038,590],[1014,516],[954,516]],'#FFF0B0');isik(984,590,230,'255,244,180',.7);isik(540,650,360,'255,250,215',.6);
 const l=t-BIL_,s=eio((l+.1)/.3),g=eio((t-NEZ+.1)/.35);
 FIGUR.ciz(820,YR,338,{gor:'on',yazi:'BABA',ust:'#2C6E63',alt:'#3A3F58',sac:'#8D8A92',ten:'#DDA07A',ayakkabi:'#4A2E28',kol:'uzun',elTur:'acik',bas:.10*s*Math.sin(t*2.6),kolA:[mix(.16,.42,s),mix(.08,1.95,s)],kolU:[mix(.16,.42,s),mix(.08,1.95,s)]});
 FIGUR.ciz(256,YR,316,{gor:'yan',yon:1,ust:'#E2503F',alt:'#2A3D66',sac:'#3A2320',sacTur:'topuz',ten:'#E8B088',ayakkabi:'#fff',elTurA:'rahat',kolA:[mix(-.08,1.25,g),mix(.22,1.75,g)],kolU:[.12,.35],bas:-.05*g});
 dev('BABANINKİ  NE  ZAMAN?',540,450,78,asma((t-G5-.3)/.28,.9),KREM)}
// ---------- 5: kapanış
function kapanisS(t){zemin('#0F5A60','#17867F',()=>isinlar(t*2,540,634,'#fff'));isik(540,634,560,'255,232,160',.55)}
function sahne(t){const k=kam(t),bol=(n,f)=>{const a=(n-k)*SA;if(Math.abs(a)>=SA)return;x.save();x.translate(a,0);x.beginPath();x.rect(-50,330,SA,700);x.clip();f(t);x.restore()};
 bol(0,cuzArka);bol(1,yigin);bol(2,yolS);bol(3,randevu);bol(4,baba);bol(5,kapanisS);
 kartCiz(t);bol(0,q=>{cuzOn(q)});if(t<G2+.35){buyutec(t);x.save();x.globalAlpha=1-eo((t-G2)/.2);dev('TARİHİNE  BAK!',540,456,112,(.94+.06*asma(t/.25,2))*(1+.07*Math.max(0,son_(t-TA,10,5))),HAR);x.restore()}
 bol(1,sayac);bol(2,cezaS);
 x.fillStyle=(()=>{const q=x.createRadialGradient(540,650,430,540,650,840);q.addColorStop(0,'rgba(6,20,26,0)');q.addColorStop(1,'rgba(6,20,26,.42)');return q})();x.fillRect(0,0,W,990)}
// kanca altyazısı iki satır: kapakta kancanın tamamı okunsun
const altyaziA=altyazi;altyazi=t=>{const q=cum('s1');if(t>q.s+.12)return altyaziA(t);const k=q.k;let i=0;while(i<k.length-1&&t>=k[i+1].b-.03)i++;x.save();x.letterSpacing='-1px';x.font=F(900,62);const S=[k.slice(0,2),k.slice(2)],w=S.map(s=>s.reduce((a,z)=>a+x.measureText(z.m).width,0)+(s.length-1)*18),T=Math.max(...w);
 rr(540-T/2-32,924,T+64,138,26,LAC);x.textBaseline='middle';S.forEach((s,j)=>{let a=540-w[j]/2;const y=961+j*64;for(const z of s){const g=x.measureText(z.m).width;if(z===k[i])rr(a-9,y-32,g+18,64,12,MER);x.fillStyle=KREM;x.fillText(z.m,a,y+4);a+=g+18}});x.restore()};
var SAHNE={kategori:'GÜNDEM',kaynak:'AA',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'antrasit',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','saskin'],[TA-.1,'yukari','yukari'],[G2+.2,'dinlen','anlat'],[BIN-.05,'ikiEl','saskin'],[G3+.2,'dinlen','ciddi'],[CEZ-.1,'bir','ciddi'],[G4+.2,'dinlen','sicak'],[EDV-.05,'yukariSol','yukariSol'],[G5+.1,'dinlen','merak'],[BIL_-.1,'ikiEl','merak'],[G6-.02,'dinlen','sicak'],[kb('s6',0)+.05,'onay','gulus']])};
