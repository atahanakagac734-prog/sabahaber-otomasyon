// Araç vergisi zammı (1 Ocak 2027, öğle bülteni), avatarlı bölünmüş ekranın üst yarısı. Tek oyuncu: kırmızı araba ve büyüyen vergi kâğıdı.
// Markasız araba, plakasız. 5.750 > 7.350 tek bir örnek araçtır, ekranda "ÖRNEK ARAÇ" yazar.
LAC='#0E2E3B';KREM='#FFF6E3';MER='#E5392F';HAR='#FFC42E';TUR='#1B9AAA';
const YR=836,VER=kb('s1',3),ART=kb('s1',4),YZD=kb('s2',2),GEC=kb('s3',1),ESK=kb('s3',3),YEN=kb('s3',9),KAC=kb('s4',0),ARK=kb('s5',3),GON=kb('s5',4);
const G=[kb('s2',0)-.35,kb('s3',0)-.35,kb('s4',0)-.35,kb('s5',0)-.35,kb('s6',0)-.35];
const ge=(t,i)=>eio((t-G[i])/.55),kam=t=>G.reduce((a,g,i)=>a+ge(t,i),0),sec=(L,t)=>L.reduce((a,v,i)=>i?mix(a,v,ge(t,i-1)):v,0),glg='rgba(8,35,45,.32)';
const acik=(t,i)=>(i?cl((t-G[i-1]-.15)/.25):1)*(i<5?1-cl((t-G[i])/.22):1);
const dev=(m,a,y,p,e,f=KREM,r=0)=>{if(e<=0)return;grup(a,y,r,e,()=>{x.letterSpacing='-1px';x.lineJoin='round';x.font=F(900,p);x.textAlign='center';x.textBaseline='middle';x.lineWidth=p*.22;x.strokeStyle=LAC;x.strokeText(m,0,4);met(m,0,4,p,f);x.letterSpacing='0px'})};
const etiket=(m,a,y,w,h,p,e,f=HAR,r=0,yz=LAC)=>{if(e<=0)return;grup(a,y,r,e,()=>{rr(-w/2+7,-h/2+10,w,h,h*.2,glg);rr(-w/2,-h/2,w,h,h*.2,f,LAC,8);met(m,0,4,p,yz)})};
// ---------- sabah sokağı
function sokak(t,k){x.fillStyle=lg(0,380,0,800,[0,'#3E9FB0'],[.55,'#8FD0CB'],[1,'#FFE0A3']);x.fillRect(0,330,W,660);
 isik(760,690,420,'255,232,160',.8);
 for(let i=-1;i<10;i++){const a=((i*210-k*150)%2100+2100)%2100-210,h=150+rnd(i+20)*150;di(a,760-h,196,h,'#4FA3AC');for(let j=0;j<3;j++)for(let q=0;q<4;q++)if(rnd(i*13+j*5+q)>.3)di(a+26+j*54,782-h+q*56,28,32,rnd(i+j*3+q*7)>.6?'#FFE3A0':'#6FBCC0')}
 for(let i=-1;i<8;i++){const a=((i*340-k*420)%2720+2720)%2720-340;di(a+100,700,14,80,'#6B4A35');da(a+107,672,52,'#2C8068');da(a+76,694,34,'#2C8068');da(a+140,696,36,'#2C8068');da(a+94,656,26,'#3F9B7E')}
 di(0,768,W,30,'#D8CDB6');di(0,796,W,200,'#2F4450');di(0,796,W,8,'#F4EAD2');
 for(let i=-1;i<9;i++)rr(((i*200-k*700)%1800+1800)%1800-200,868,110,12,5,'#F4EAD2')}
// ---------- araba: yere 0, genişlik 620, sağa bakar. b: yaylanma (px), e: burun eğimi, d: tekerlek açısı
function araba(cx,s,b,e,d){x.save();x.translate(cx,YR);x.scale(s,s);x.beginPath();x.ellipse(0,4,322,20,0,0,7);x.fillStyle='rgba(6,20,28,.5)';x.fill();
 x.save();x.translate(0,b);x.rotate(e);
 const P=new Path2D('M-300,-62 C-312,-112 -304,-142 -268,-150 L-196,-158 C-160,-210 -128,-238 -70,-240 L44,-240 C98,-238 132,-200 168,-158 C240,-150 292,-138 302,-104 L306,-62 C306,-46 296,-40 284,-40 L-284,-40 C-296,-40 -300,-48 -300,-62Z');
 x.fillStyle=lg(0,-240,0,-40,[0,'#FF5A48'],[.55,'#E5392F'],[1,'#B3221F']);x.fill(P);x.lineWidth=9;x.strokeStyle=LAC;x.lineJoin='round';x.stroke(P);
 const C=new Path2D('M-166,-158 C-138,-198 -116,-218 -72,-220 L-22,-220 L-22,-158Z M0,-220 L42,-220 C82,-218 108,-194 136,-158 L0,-158Z');x.fillStyle=lg(0,-220,0,-158,[0,'#CDF1F2'],[1,'#7CC4CD']);x.fill(C);x.lineWidth=6;x.stroke(C);
 x.save();x.clip(C);po([[-120,-150],[-70,-226],[-44,-226],[-94,-150]],'rgba(255,255,255,.55)');po([[50,-150],[20,-226],[36,-226],[66,-150]],'rgba(255,255,255,.55)');x.restore();
 x.lineWidth=4;x.strokeStyle='rgba(14,46,59,.55)';x.stroke(new Path2D('M-11,-150 L-11,-56 M-160,-148 C-168,-110 -150,-80 -128,-56 M138,-148 L134,-90'));
 rr(-64,-136,38,10,5,LAC);rr(74,-136,38,10,5,LAC);di(-270,-128,520,5,'rgba(255,255,255,.35)');
 rr(262,-126,36,26,10,'#FFF3B8',LAC,5);rr(-303,-128,26,30,8,'#FFB02E',LAC,5);rr(120,-176,30,22,8,'#C92B25',LAC,5);rr(-312,-70,46,22,8,'#22424F');rr(270,-70,44,22,8,'#22424F');
 for(const a of[-186,186]){x.beginPath();x.arc(a,-50-b,72,Math.PI,0);x.fillStyle=LAC;x.fill()}x.restore();
 for(const a of[-186,186]){da(a,-52,56,'#14242C');da(a,-52,36,'#D9E3E4');x.save();x.translate(a,-52);x.rotate(d);for(let i=0;i<5;i++){x.rotate(Math.PI*.4);rr(-5,-33,10,26,4,'#5E7680')}x.restore();da(a,-52,10,LAC)}
 x.restore()}
// ---------- vergi kâğıdı: üstü sabit, aşağı uzar
function kagit(a,y,w,h,r,s,ust,m,p,f=LAC){if(s<=0)return;grup(a,y,r,s,()=>{const yol=(dx,dy)=>{const q=[[-w/2+dx,dy],[w/2+dx,dy]],n=10;for(let i=0;i<=n;i++)q.push([w/2-i*w/n+dx,h+(i%2?-14:0)+dy]);return q};
 po(yol(9,11),glg);po(yol(0,0),'#fff',LAC,8);di(-w/2+4,4,w-8,64,MER);met(ust,0,38,42,'#fff');
 const my=h>300?178:64+(h-76)/2;met(m,0,my,p,f);for(let i=0;h-44-i*32>my+p*.5+12;i++)for(const k of[-1,1])rr(k<0?-w/2+30:w/2-90,h-44-i*32,k<0?w*.45:60,9,4,'#C9D6D8')})}
// ---------- ikisi
function kisiler(t,k){const g=eo((t-G[3]-.2)/.6),u=eio((t-G[3]-.5)/.4),v=eio((t-ARK-.1)/.35),yu=1-cl((t-G[3]-.65)/.2);
 const A=mix(-40,190,g),B=mix(1130,890,g);
 const c=[A+74,YR-182],d=[B-74,YR-182];
 const H1=FIGUR.ciz(A,YR+8,330,{...FIGUR.gec(FIGUR.DUR.dik,FIGUR.yuru(A/34,.4),yu),gor:'yan',yon:1,ust:'#1B9AAA',alt:'#24324F',sac:'#33202A',kol:'uzun',ayakkabi:'#fff',elTur:'tut',bas:.12*u,elA:[...c,u,1]});
 const H2=FIGUR.ciz(B,YR+8,330,{...FIGUR.gec(FIGUR.DUR.dik,FIGUR.yuru(-B/34,.4),yu),gor:'yan',yon:-1,ust:'#F2A71B',alt:'#3B2F55',sac:'#1E1A22',ten:'#D99A6C',sacTur:'topuz',kol:'uzun',ayakkabi:'#fff',elTur:'tut',bas:.14*v,elA:[...d,v,1]});
 const tel=(H,e,y)=>{if(e>.3)grup(H.elA[0]+y*6,H.elA[1]-16,y*.2,1,()=>{rr(-13,-27,26,52,6,LAC);rr(-9,-22,18,40,3,'#9BE8F0')})};tel(H1,u,1);tel(H2,v,-1);
 const q=(t-GON+.15)/.55;if(q>0){const e=eio(q),X_=mix(c[0]+20,d[0]-20,e),Y_=c[1]-40-Math.sin(e*Math.PI)*46-e*10;
  grup(X_,Y_,.1*Math.sin(e*6),asma(q/.35,.8)*.95,()=>{rr(-58,-40,116,80,16,'#fff',LAC,7);po([[-14,38],[14,38],[0,60]],'#fff',LAC,0);met('VERGİ',0,-10,28,MER);rr(-38,12,76,9,4,'#C9D6D8')})}}
function sahne(t){const k=kam(t);sokak(t,k);
 // araba yolu: giriş freni, etiket çarpınca çökme
 const gir=eo((t+.25)/.9),fren=son_(t-.55,9,4),in_=YZD-.02,car=son_(t-in_,15,4.5);
 const cx=sec([mix(300,372,gir),540,290,290,540,540],t),s=sec([1.08,.94,.82,.86,.78,.6],t);
 const b=(t>in_&&t<G[1]+.5?car*26:0)+fren*3+Math.sin(t*9)*.8;
 isik(cx,710,400,'255,240,190',.4);
 araba(cx,s,b,(1-gir)*-.02+fren*.012,cx/56+k*3);
 // vergi kâğıdı tek parça: küçük > dev > örnek tutar > soru
 const a0=acik(t,0),b1=eio((t-VER+.1)/.35);
 if(a0>0){const z=mix(.74,1,b1)*(1+.05*son_(t-ART,15,5));kagit(856,590,300,mix(190,246,b1),.05+Math.sin(t*2.4)*.02,z*a0,'VERGİ','TL',mix(80,110,b1),MER);
  const o=asma((t-ART+.06)/.3,1.3)*a0;if(o>0)grup(966,800,0,o,()=>{da(4,7,54,glg);da(0,0,54,HAR);x.beginPath();x.arc(0,0,54,0,7);x.lineWidth=8;x.strokeStyle=LAC;x.stroke();po([[0,-34],[30,0],[12,0],[12,32],[-12,32],[-12,0],[-30,0]],MER)});
  dev('ARABAN VARSA',540,440,82,a0);dev('BUGÜN VERGİN ARTTI!',540,530,86,a0*(1+.05*son_(t-ART,14,5)),HAR)}
 const a1=acik(t,1);if(a1>0){dev('ARAÇ VERGİSİNE',540,436,70,a1);const q=cl((t-in_+.2)/.2),ye=548;if(q>0){x.globalAlpha=cl(q*3);grup(540,ye+car*18*(t>in_),0,a1,()=>etiket("%28'E YAKIN ZAM",0,0,720,108,72,mix(1.7,1,ei(q))+.03*car,HAR));x.globalAlpha=1}}
 const a2=acik(t,2),a3=acik(t,3),kg=Math.max(cl((t-G[1]-.15)/.25)*(1-cl((t-G[3])/.22)),0);
 if(kg>0){const c=eio((t-YEN+.15)/.45),so=eio((t-KAC+.12)/.3),e=eo((t-GEC+.15)/.3),h=mix(236,404,c);
  const m=t<ESK-.06?'TL':t<KAC?(c<=0?'5.750 TL':c>=1?'7.350 TL':(Math.round((5750+1600*c)/10)*10).toLocaleString('tr-TR')+' TL'):'? TL';
  if(t>GEC-.15)kagit(778,418,430,h,.015*Math.sin(t*2)+son_(t-YEN-.3,13,5)*.02,kg*mix(.85,1,e)*(1+.06*son_(t-ESK,15,6)+.05*son_(t-KAC,15,6)),t>=KAC?'SENİN VERGİN':c>.5?'BU YIL':'GEÇEN YIL',m,t<KAC?mix(82,96,c):150,c>.5?MER:LAC);}
 if(a2>0){etiket('ÖRNEK ARAÇ',300,560,350,80,50,a2,KREM)}
 if(a3>0){dev('SENİN',300,452,84,a3);dev('ARABAN?',300,538,84,a3,HAR)}
 const a4=acik(t,4);if(a4>0){kisiler(t,k);dev('ARKADAŞINA GÖNDER',540,448,84,asma((t-ARK+.1)/.28,1)*a4,HAR)}
 const e=asma((t-G[4]-.2)/.3,.9);if(e>0)grup(540,560,0,e,()=>{rr(-340,-94,700,206,34,glg);rr(-350,-106,700,206,34,MER,'#fff',8);met('Takip et',0,-44,112,'#fff');met('@sabahabertr',0,52,58,KREM)});
 x.fillStyle=(()=>{const q=x.createRadialGradient(540,660,450,540,660,880);q.addColorStop(0,'rgba(6,28,38,0)');q.addColorStop(1,'rgba(6,28,38,.5)');return q})();x.fillRect(0,0,W,990)}
var SAHNE={kategori:'EKONOMİ',kaynak:'AA',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'antrasit',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','saskin'],[VER-.1,'anlat','saskin'],[G[0]+.2,'dinlen','anlat'],[YZD-.1,'yukari','yukari'],[G[1]+.2,'dinlen','anlat'],[YEN-.1,'yukariSol','yukariSol'],[G[2]+.2,'dinlen','merak'],[kb('s4',2)-.05,'ikiEl','merak'],[G[3]+.2,'dinlen','sicak'],[ARK-.1,'anlatSol','sicak'],[kb('s6',0)+.05,'onay','gulus']])};
