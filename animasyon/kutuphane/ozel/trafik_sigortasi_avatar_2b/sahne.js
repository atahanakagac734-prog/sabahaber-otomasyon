// Trafik sigortası limitleri (28 Aralık 2026), avatarlı bölünmüş ekranın üst yarısı. Limit = kalkan: sarı arabanın önünde büyür, sahneler kalkanın içinden açılır.
// Bütün olaylar söylenen kelimeye bağlıdır: kb('s3',4) = "550 bin" sözünün başladığı an.
LAC='#2B174D';KREM='#FFF6E3';MER='#F0483E';HAR='#FFC22E';TUR='#0C9C78';
const YR=846,[G2,G3,G4,G5,G6]=['s2','s3','s4','s5','s6'].map(a=>kb(a,0)-.36);
const gen=(m,p,w=900)=>{x.font=F(w,p);return x.measureText(m).width};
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
// ---------- kalkan: merkez, r yarı yükseklik. ic(): r=100 ölçeğinde içerik
const kyol=(r,p=new Path2D())=>{const q=(a,b)=>[a*r,b*r];p.moveTo(...q(0,-1));p.bezierCurveTo(...q(.28,-.8),...q(.56,-.76),...q(.84,-.76));p.bezierCurveTo(...q(.9,.12),...q(.6,.74),...q(0,1.08));p.bezierCurveTo(...q(-.6,.74),...q(-.9,.12),...q(-.84,-.76));p.bezierCurveTo(...q(-.56,-.76),...q(-.28,-.8),...q(0,-1));p.closePath();return p};
function kalkan(a,b,r,ic,f=TUR){if(r<=1)return;grup(a,b,0,r/100,()=>{x.save();x.translate(6,8);x.fillStyle='rgba(30,10,50,.3)';x.fill(kyol(100));x.restore();x.fillStyle='#fff';x.fill(kyol(100));const p=kyol(87);x.fillStyle=f;x.fill(p);x.save();x.clip(p);x.fillStyle=rk(f,'#FFFFFF',.2);x.fillRect(-100,-100,100,220);x.restore();if(ic)ic()})}
const tl=(p=120)=>()=>{met('₺',3,7,p,'rgba(20,40,40,.3)');met('₺',0,2,p,'#fff')};
const tikIc=()=>{x.beginPath();x.moveTo(-36,2);x.lineTo(-9,31);x.lineTo(39,-30);x.lineWidth=21;x.lineCap=x.lineJoin='round';x.strokeStyle='#fff';x.stroke();x.lineCap='butt';x.lineJoin='miter'};
const jeton=(a,b,r,d)=>{x.save();x.translate(a,b);x.scale(Math.max(.18,Math.abs(Math.cos(d))),1);da(3,4,r,'rgba(30,10,50,.3)');da(0,0,r,'#E89A12');da(0,0,r*.86,HAR);met('₺',0,2,r*1.25,'#A8620A');x.restore()};
const kart=(a,b,w,h,f='#fff',r=24)=>{rr(a-w/2+7,b-h/2+10,w,h,r,'rgba(30,10,50,.28)');rr(a-w/2,b-h/2,w,h,r,f)};
const cizgiUst=(a,b,w,c,p)=>{if(c<=0)return;x.lineCap='round';ciz(a-w/2-8,b+p*.2,mix(a-w/2-8,a+w/2+8,c),mix(b+p*.2,b-p*.2,c),p*.17,MER);x.lineCap='butt'};
const golge=()=>{const g=x.createRadialGradient(540,620,400,540,620,820);g.addColorStop(0,'rgba(30,10,60,0)');g.addColorStop(1,'rgba(30,10,60,.36)');x.fillStyle=g;x.fillRect(0,0,W,1000)};
// ---------- cadde: d renk takımı, k yolun kayması
const SOK={batim:{g:[[0,'#4B2A86'],[.5,'#C2527F'],[1,'#FFB36B']],b1:'#6A3585',b2:'#54297A',p:'rgba(255,205,120,.75)',y:'#34265A',c:'#FFE1A8',gu:[250,690,120]},
 gun:{g:[[0,'#3FA9F0'],[1,'#D5F1FF']],b1:'#9CCBE8',b2:'#86BBDD',p:'rgba(255,255,255,.6)',y:'#4A5470',c:'#FFFFFF',gu:[930,470,60]}};
function cadde(t,k,ad){const S=SOK[ad];x.fillStyle=lg(0,340,0,YR,...S.g);x.fillRect(0,0,W,1000);isik(S.gu[0],S.gu[1],S.gu[2]*3.6,'255,235,180',.7);da(...S.gu,'#FFE9B5');
 const sir=(a0,say,ad_,hiz,h0,h1,f,pen)=>{const top=say*ad_;for(let i=0;i<say;i++){const a=((i*ad_-k*hiz)%top+top)%top-ad_,h=h0+rnd(i+a0)*h1;di(a,800-h,ad_-8,h+10,f);if(pen)for(let q=0;q<h/38-1;q++)for(let j=0;j<3;j++)if(rnd(i*31+q*7+j+a0)>.35)di(a+16+j*30,800-h+18+q*38,15,20,S.p)}};
 sir(3,15,92,.1,120,130,S.b1);sir(40,13,116,.24,60,130,S.b2,1);di(0,792,W,16,S.c);di(0,806,W,200,S.y);for(let i=-1;i<8;i++)di(i*200-((k%200)+200)%200,856,110,8,S.c)}
// ---------- 1 ve 2: giden sarı araba, büyüyen kalkan, sonra takvim ve poliçe
const W1=[0,1,2,3,4].map(i=>kb('s1',i));
function kanca(t){const u=eio((t-G2)/.5),ax=mix(418,262,u),as=mix(.83,.47,u);cadde(t,t*560,'batim');
 for(let i=0;i<5;i++){const q=(t*1.9+i*.23)%1;x.globalAlpha=.55*(1-q)*(1-u);rr(330-q*620,600+i*48,170,8,4,'#fff')}x.globalAlpha=1;
 araba(ax,YR+Math.sin(t*17)*1.6,as,{r:HAR,w:t*11,eg:-.012+Math.sin(t*6)*.005});
 // kalkan: jeton girdikçe adım adım büyür
 let r=104;for(const q of[W1[2],W1[3]])r+=17*asma((t-q)/.3,1.6);r-=14*eio((t-W1[4]+.24)/.18);r+=66*asma((t-W1[4]+.05)/.42,1.7);
 const kx_=mix(872,ax+20,u),ky_=mix(656,YR-62,u);
 for(let i=0;i<7;i++){const s=-.25+i*.27,l=(t-s)/.62;if(l<0||l>1||s+.62>W1[4]+.35)continue;const e=l*l;jeton(mix(960-i%3*170,872,e),mix(395+i%2*30,640,e)-Math.sin(l*3.14)*46,30*(1-.3*e),t*7+i)}
 const p=t-W1[4]-.04;if(p>0&&p<.5){const q=eo(p/.5);x.globalAlpha=1-q;x.save();x.translate(872,656);x.strokeStyle='#fff';x.lineWidth=14;x.stroke(kyol(190+130*q));x.restore();x.globalAlpha=1}
 kalkan(kx_,ky_,mix(r,44,u)*(u?1:1+.012*Math.sin(t*5)),tl());
 // dev kanca yazısı
 if(u<1){x.globalAlpha=1-eo(u*2.4);const yz=(m,b,p_,l,f=KREM)=>{const e=asma((l+.1)/.24,1);if(e<=0)return;grup(60,b,0,e,()=>{met(m,5,7,p_,'rgba(30,10,60,.55)',900,'left');met(m,0,0,p_,f,900,'left')})};
  if(t<W1[2]-.05){yz('ARABAN',444,104,t+.2);yz('VARSA',540,104,t+.2,HAR)}else{yz('SİGORTAN',447,90,t-W1[2]+.02);if(t<W1[4]-.05)yz('BEDAVAYA',538,98,t-W1[3],HAR);else yz('BÜYÜYOR!',549,mix(88,106,asma((t-W1[4])/.36,1.5)),t-W1[4]+.1,HAR)}x.globalAlpha=1}
 if(u>0){const O=kb('s2',0),e=asma((t-G2-.12)/.34,.9);if(e>0)grup(262,547,Math.sin(t*2)*.012,e,()=>{kart(0,0,310,262);rr(-155,-131,310,74,[24,24,0,0],MER);for(const a of[-90,90])rr(a-8,-150,16,42,7,LAC);met('OCAK',0,-92,58,KREM);met('1',0,28,170,LAC);met('2027',0,106,40,MER);
   // kopan yaprak: 31 Aralık
   const k=(t-O+.02)/.5;if(k<1){const q=ei(k);grup(q*-190,q*230-Math.sin(cl(k)*3.14)*46,-q*1.1,1,()=>{x.globalAlpha=1-ei(k);rr(-155,-57,310,188,[0,0,24,24],'#FFF6E3');rr(-155,-131,310,74,[24,24,0,0],'#8A7BA8');met('ARALIK',0,-92,58,KREM);met('31',0,38,150,'#8A7BA8');x.globalAlpha=1})}});
  const z=asma((t-G2-.22)/.36,.7);if(z>0){const d=kb('s2',4),l=t-d;grup(772,628+(1-cl(z))*300+son_(l-.05,26,9)*7,.02,Math.max(.4,z),()=>{kart(0,0,500,430,'#FFFDF6',20);rr(-250,-215,500,92,[20,20,0,0],TUR);met('SİGORTA POLİÇEN',0,-166,51,'#fff');for(const[i,w]of[[0,250],[1,190]])rr(-214,-92+i*34,w,15,7,'#D8D0E4');kalkan(172,-68,42,tikIc);
    const n=asma((t-kb('s2',2)+.05)/.26,.8);rr(-222,-4,444,190,18,'#F1EAF8');if(n>0)grup(0,40,0,n,()=>met('EK ÜCRET',0,0,72,LAC));
    if(l>-.1)grup(0,126,-.07,1+1.1*(1-eo((l+.1)/.17)),()=>{x.globalAlpha=eo((l+.1)/.1);rr(-128,-49,256,98,16,'#fff',MER,11);met('YOK',0,4,84,MER);x.globalAlpha=1})})}}}
// ---------- 3: karşı araca hafif tampon teması, 400 bin > 550 bin
function hasar(t){const V=kb('s3',2),Y=kb('s3',4),k=eo((t-G3)/(V-G3)),v=t-V;cadde(t,0,'gun');const ge=v>0?Math.max(0,1-Math.exp(-v*7)):0;
 araba(815+ge*16+son_(v,15,6)*5,YR,.5,{r:'#3D6BE0',eg:son_(v,14,5)*.03,w:ge*.4});araba(mix(-330,376,k)-ge*14,YR,.5,{r:HAR,w:mix(-15,0,k),eg:.02*cl(k*3)*(1-ge)+son_(v,14,5)*.03});
 if(v>0&&v<.45){const q=v/.45;x.globalAlpha=1-q;for(let i=0;i<7;i++){const a=-2.9+i*.44;ciz(594+Math.cos(a)*mix(34,64,eo(q)),795+Math.sin(a)*mix(34,64,eo(q)),594+Math.cos(a)*mix(48,104,eo(q)),795+Math.sin(a)*mix(48,104,eo(q)),9,'#fff')}x.globalAlpha=1}
 kalkan(594,744,92*asma((t-kb('s3',3)+.06)/.34,1.4),tl());
 pano(t,G3+.15,()=>{met('KARŞI ARACA HASAR  ·  ARAÇ BAŞI',0,-82,42,TUR,800);const q=eio((t-Y+.12)/.26),c=eo((t-Y+.2)/.14),p=mix(130,51,q),a=mix(0,-338,q),b=mix(24,24,q),w=gen('400 BİN ₺',p);met('400 BİN ₺',a,b,p,rk(LAC,'#8A7BA8',q));cizgiUst(a,b,w,c,p);
  const n=asma((t-Y+.04)/.3,.5);if(n>0){grup(-166,24,0,n,()=>po([[-26,-9],[2,-9],[2,-27],[32,0],[2,27],[2,9],[-26,9]],MER));grup(172,24,0,n*(1+.04*Math.max(0,son_(t-Y-.3,9,4))),()=>met('550 BİN ₺',0,0,126,TUR))}})}
function pano(t,g,f){const e=eo((t-g)/.4);if(e<=0)return;grup(540,518-(1-e)*360,son_(t-g-.2,8,3)*.012,1,()=>{for(const a of[-330,330])ciz(a,-300,a,-110,9,LAC);kart(0,0,970,226);f()})}
// ---------- 4: herkese kendi kalkanı, 3,6 milyon > 5 milyon
const KISI=[[112,372,{ust:'#2F6FDB',alt:'#2B2550',sac:'#2A1B20',ten:'#E3A67C',ayakkabi:'#FFFFFF'}],[282,350,{ust:'#FFC22E',alt:'#3B2A6B',sac:'#4A2A1E',ten:'#F0BD96',sacTur:'uzun',ayakkabi:'#2B174D'}],[452,384,{ust:'#7A3FC4',alt:'#33405E',sac:'#8C8792',ten:'#D9976E',ayakkabi:'#FFFFFF'}]];
function kisiler(t){x.fillStyle=lg(0,340,0,YR,[0,'#F2604F'],[1,'#FFB48A']);x.fillRect(0,0,W,1000);isik(282,610,460,'255,240,200',.75);di(0,806,W,200,'#C9463F');di(0,806,W,8,'#FFD9B8');
 const M=[kb('s4',0)+.2,kb('s4',1),kb('s4',2)];KISI.forEach(([a,b,o],i)=>{const g=asma((t-G4-.14-i*.09)/.36,.6);if(g<=0)return;const l=t-M[i]+.05,s=asma(l/.32,1.5),py=YR+(1-cl(g))*420,cy=py-b*.6,k=eio(l/.25),nef=Math.sin(t*2.4+i*2)*.012;
  FIGUR.ciz(a,py,b,{...o,gor:'on',kol:'uzun',bas:nef,elTur:'tut',elA:[a+36,cy+14,k,1],elU:[a-36,cy+14,k,1]});kalkan(a,cy,70*s,tikIc)});
 const Y=kb('s4',3),e=asma((t-G4-.2)/.36,.7);if(e>0)grup(806,624,son_(t-G4-.4,8,3)*.02,e,()=>{kart(0,0,480,440);rr(-240,-220,480,84,[24,24,0,0],LAC);met('KİŞİ BAŞI LİMİT',0,-175,52,KREM);const q=eio((t-Y+.12)/.26),c=eo((t-Y+.2)/.14),p=mix(180,64,q),b=mix(-22,-84,q),m=q>.02?'3,6 MİLYON ₺':null;
  if(q<.5){x.globalAlpha=1-q*2;met('3,6',0,-20,180,LAC);met('MİLYON ₺',0,112,84,LAC);cizgiUst(0,-20,gen('3,6',180),c,180);x.globalAlpha=1}else{x.globalAlpha=q*2-1;met('3,6 MİLYON ₺',0,-92,54,'#8A7BA8');cizgiUst(0,-92,gen('3,6 MİLYON ₺',54),1,54);x.globalAlpha=1}
  const n=asma((t-Y)/.32,1.3);if(n>0){grup(0,36,0,n*(1+.04*Math.max(0,son_(t-Y-.3,9,4))),()=>met('5',0,0,226,TUR));grup(0,158,0,n,()=>met('MİLYON ₺',0,0,92,TUR))}})}
// ---------- 5: moped, kasklı sürücü ve arkadaşı. mopedCiz: yer (0,0), birim figürle aynı (700 = boy)
function teker(a,w){grup(a,-72,w,1,()=>{da(0,0,72,'#1E1B2E');da(0,0,48,'#D7DCE6');da(0,0,38,'#6B7288');for(let i=0;i<5;i++){x.rotate(1.2566);di(-5,-42,10,42,'#E9EDF3')}da(0,0,14,'#E9EDF3')})}
function mopedArka(f,w){teker(-128,w);teker(352,w);x.lineCap='round';ciz(352,-72,296,-300,20,'#C9CFDB');ciz(296,-300,262,-436,18,'#3A3550');x.lineCap='butt';
 const p=new Path2D('M-214 -236 C-196 -262 -120 -262 -70 -258 L70 -252 C96 -250 92 -210 76 -186 C66 -160 70 -118 92 -106 L230 -106 C262 -106 262 -150 268 -200 L286 -330 C292 -348 318 -346 322 -326 C330 -250 326 -170 300 -96 C290 -66 268 -62 246 -62 L-40 -62 C-50 -128 -90 -160 -140 -158 C-176 -156 -204 -146 -222 -156 C-238 -176 -230 -220 -214 -236 Z');x.fillStyle=f;x.fill(p);x.save();x.clip(p);x.fillStyle=rk(f,'#1A0C20',.22);x.fillRect(-260,-104,620,60);x.fillStyle=rk(f,'#FFFFFF',.3);x.fillRect(-200,-236,270,12);x.restore();
 rr(-196,-302,268,58,24,'#2B2340');po([[300,-306],[338,-300],[338,-262],[306,-262]],'#FFF3C4','#3A3550',4);rr(-238,-226,24,34,8,'#FF5A4A');x.beginPath();x.arc(352,-72,88,3.5,5.7);x.lineWidth=18;x.strokeStyle=f;x.stroke();
 ciz(-128,-72,-20,-86,16,'#8D93A6');rr(-196,-64,130,18,9,'#B9C0CE')}
function moped(a,b,boy,t,w,eg){const s=boy/700;x.fillStyle='rgba(30,12,60,.3)';x.beginPath();x.ellipse(a+112*s,b+3,300*s,13*s*1.4,0,0,7);x.fill();grup(a,b,eg,1,()=>{const g=(u,v)=>[u*s,v*s];grup(0,0,0,s,()=>mopedArka('#12B38A',w));
 FIGUR.ciz(0,-107*s,boy,{gor:'yan',yon:1,golge:false,ust:'#F0483E',alt:'#2B2F55',ten:'#E3A67C',ayakkabi:'#FFFFFF',kol:'uzun',egim:.13,bas:-.05,elTur:'yumruk',bacA:[1.36,.06,0],bacU:[1.26,.12,0],elA:[...g(244,-432),1,1],elU:[...g(256,-436),1,1],
  once:H=>{x.save();x.translate(...H.bas);x.scale(H.s,H.s);x.rotate(H.be);const p=new Path2D('M-8 -68 C40 -68 62 -36 62 -4 C62 18 60 34 52 48 C40 56 14 56 0 50 C-22 54 -44 46 -56 26 C-74 -20 -56 -68 -8 -68 Z');x.fillStyle=KREM;x.fill(p);x.save();x.clip(p);x.fillStyle='#D9CDB8';x.fillRect(-80,26,170,40);x.fillStyle=MER;x.fillRect(-80,-50,170,15);x.restore();x.fillStyle='#2B2340';x.beginPath();x.roundRect(4,-26,62,40,[14,8,8,14]);x.fill();x.fillStyle='rgba(255,255,255,.4)';x.fillRect(38,-20,9,27);x.restore()}});
 x.lineCap='round';ciz(...g(232,-440),...g(274,-428),17*s,'#1E1B2E');x.lineCap='butt';ciz(...g(268,-440),...g(286,-498),6*s,'#3A3550');x.beginPath();x.ellipse(...g(290,-508),13*s,19*s,.2,0,7);x.fillStyle='#3A3550';x.fill()})}
function mopedSahne(t){x.fillStyle=lg(0,340,0,720,[0,'#22BFC0'],[1,'#D9F7E6']);x.fillRect(0,0,W,1000);isik(200,450,380,'255,252,215',.85);di(0,676,W,90,'#1C8FB5');for(let i=0;i<14;i++){const a=((i*97+t*26)%1200)-60;rr(a,690+i%4*17,54,5,2,'rgba(255,255,255,.55)')}di(0,760,W,46,'#FFE6A8');di(0,802,W,10,'#F2C56E');di(0,810,W,200,'#4B4A6B');for(let i=0;i<6;i++)di(i*200+20,858,110,8,'#FFF6E3');
 const D=kb('s5',2)+.05,yolX=q=>mix(-420,205,eo((q-G5)/(D-G5))),a=yolX(t),v=t-D;moped(a,YR,412,t,a/43,.018*eo((t-G5)/.5)*(1-eio((v+.25)/.3))+son_(v+.1,11,5)*.03);
 const L=kb('s5',4)-.05,f=eo((t-G5-.25)/.45);if(f>0){const k=eio((t-L)/.3),yu=f<1?FIGUR.yuru(f*7,.4*(1-f)):{};FIGUR.ciz(mix(1250,985,f),YR,392,{...yu,gor:'yan',yon:-1,ust:'#FFC22E',alt:'#3B2A6B',sac:'#2A1B20',ten:'#D9976E',ayakkabi:MER,elTur:'acik',bas:-.05-.06*k+Math.sin(t*3)*.012,kolA:[mix(-.08,.42,k),mix(.22,1.75,k)],kolU:[mix(.14,.62,k),mix(.42,1.95,k)]})}
 kalkan(598,638,136*asma((t-kb('s5',2)+.05)/.36,1.4)*(1+.05*Math.max(0,son_(t-kb('s5',3),9,4))),()=>{met('SİGORTA',0,-26,30,'#fff');met('ŞART',0,17,40,'#fff')});
 const e=asma((t-G5-.3)/.32,.7);if(e>0)grup(622,440,0,e*.84,()=>{kart(12,0,640,74,'#fff',37);da(-296,0,50,'#fff');da(-296,0,46,MER);da(-296,0,34,'#fff');met('45',-296,3,44,LAC);met("km/s'yi geçmeyenler",34,2,49,LAC,800)});
 const s=asma((t-L)/.32,1.5);if(s>0)grup(832,548,son_(t-L-.2,9,3)*.12,s,()=>{po([[30,-52],[58,-20],[86,-62]],LAC);da(0,0,58,LAC);met('?',0,4,92,HAR)})}
// ---------- 6: kapanış
function kapanis(t){const l=t-G6;cadde(t,t*560,'batim');const e=asma((l-.05)/.28,.8);araba(mix(1500,700,eo(l/.5)),YR,.6,{r:HAR,w:t*11});kalkan(960,744,96*asma((l-.2)/.3,1.4),tikIc);if(e>0)grup(400,500,-.012,e,()=>{met('Takip et',5,-31,146,'rgba(30,10,60,.5)');met('Takip et',0,-37,146,KREM);rr(-290,44,580,96,20,MER);met('@sabahabertr',0,95,70,KREM)})}
// ---------- geçiş: yeni sahne büyüyen kalkanın içinden açılır
function kapi(t,g,a,b,f){if(t<g)return;const q=(t-g)/.42;if(q>=1)return f(t);const r=30+1500*ei(q)*.92+90*eo(q);x.save();x.translate(a,b);const p=kyol(r);x.clip(p);x.translate(-a,-b);f(t);x.restore();x.save();x.translate(a,b);x.lineWidth=26;x.strokeStyle='#fff';x.stroke(p);x.restore()}
function sahne(t){if(t<G3+.42)kanca(t);if(t<G4+.42)kapi(t,G3,262,YR-62,hasar);if(t<G5+.42)kapi(t,G4,594,744,kisiler);if(t<G6+.42)kapi(t,G5,282,620,mopedSahne);kapi(t,G6,612,632,kapanis);golge()}
// kanca altyazısı iki satır: kapakta kancanın tamamı okunsun
const altyaziA=altyazi;altyazi=t=>{const q=cum('s1');if(t>q.s+.12)return altyaziA(t);const k=q.k;let i=0;while(i<k.length-1&&t>=k[i+1].b-.03)i++;x.save();x.letterSpacing='-1px';x.font=F(900,60);const S=[k.slice(0,3),k.slice(3)],w=S.map(s=>s.reduce((a,z)=>a+x.measureText(z.m).width,0)+(s.length-1)*18),T=Math.max(...w);
 rr(540-T/2-32,924,T+64,138,26,LAC);x.textBaseline='middle';S.forEach((s,j)=>{let a=540-w[j]/2;const y=961+j*64;for(const z of s){const g=x.measureText(z.m).width;if(z===k[i])rr(a-9,y-32,g+18,64,12,MER);x.fillStyle=KREM;x.fillText(z.m,a,y+4);a+=g+18}});x.restore()};
var SAHNE={kategori:'EKONOMİ',kaynak:'TRT Haber',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'antrasit',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','saskin'],[W1[4]-.1,'ikiEl','saskin'],[G2+.2,'dinlen','sicak'],[kb('s2',4)-.05,'anlat','gulus'],[G3+.2,'dinlen','anlat'],[kb('s3',4)-.05,'yukari','yukari'],[G4+.2,'dinlen','ciddi'],[kb('s4',3)-.05,'yukariSol','yukariSol'],[G5+.2,'dinlen','sicak'],[kb('s5',4)-.05,'ikiEl','merak'],[G6-.05,'dinlen','sicak'],[kb('s6',0)+.05,'onay','gulus']])};
