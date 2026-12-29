// Binde 1 muz tozlu bisküviye "muzlu" yazılamayacak (29 Aralık 2026 gece), avatarlı bölünmüş ekranın üst yarısı: dev bisküvi paketi mutfakta sorguya çekilir.
// Bütün olaylar söylenen kelimeye bağlıdır: kb('s2',2) = "binde 1".
LAC='#2A1440';KREM='#FFF7E2';MER='#E8402F';HAR='#FFC928';TUR='#1E9A62';
const YR=838,G2=kb('s2',0)-.2,G3=kb('s3',0)-.25,G4=kb('s4',0)-.38,G5=kb('s5',0)-.38,G6=kb('s6',0)-.32,KD=.72;
const kam=t=>[G4,G5,G6].reduce((a,g)=>a+1200*eio((t-g)/KD),0);
const BIN=kb('s2',2),YAZ=kb('s2',7),CAR=kb('s2',7),MUZ2=kb('s2',6),YENI=kb('s3',1),DUS=kb('s4',4);
const gen=(m,p,w=900)=>{x.font=F(w,p);return x.measureText(m).width};
const sig=(m,p,en)=>{while(gen(m,p)>en)p-=2;return p};
const golge=(a,b,r,o=.35)=>{x.fillStyle=`rgba(25,8,40,${o})`;x.beginPath();x.ellipse(a,b,r,r*.055+4,0,0,7);x.fill()};
// ---------- muz: ortası (0,0), yaklaşık 200 geniş, ucu yukarı kıvrık
function muz(a,b,r,s){if(s<=0)return;grup(a,b,r,s,()=>{const G=()=>{x.beginPath();x.moveTo(-98,-44);x.bezierCurveTo(-78,24,-14,58,54,30);x.bezierCurveTo(84,18,102,-6,104,-34);x.bezierCurveTo(90,-30,72,-24,50,-20);x.bezierCurveTo(6,-12,-46,-22,-80,-58);x.closePath()};
 G();x.fillStyle='#FFD83A';x.fill();x.save();G();x.clip();x.beginPath();x.moveTo(-100,-30);x.bezierCurveTo(-60,34,20,48,106,-22);x.lineTo(110,80);x.lineTo(-110,80);x.closePath();x.fillStyle='#EDAE17';x.fill();x.restore();
 G();x.lineWidth=5;x.lineJoin='round';x.strokeStyle='#7A4310';x.stroke();po([[-101,-42],[-80,-60],[-92,-84],[-110,-76]],'#7A4310');po([[92,-24],[105,-37],[111,-28],[102,-16]],'#7A4310')})}
// ---------- yuvarlak bisküvi, isirik: 0..1
function biskuvi(a,b,R,r=0,isirik=0){grup(a,b,r,R/100,()=>{x.save();if(isirik){x.beginPath();x.rect(-130,-130,260,260);for(const[u,v,q]of[[84,-62,34],[104,-14,32],[56,-98,30]]){x.moveTo(u+q,v);x.arc(u,v,q,0,6.2832,true)}x.clip('evenodd')}
 x.fillStyle='#A85F1D';x.beginPath();for(let i=0;i<=72;i++){const z=i/72*6.2832,q=97+4*Math.cos(z*18);x.lineTo(Math.cos(z)*q,Math.sin(z)*q)}x.fill();da(-3,-4,86,'#E9A648');da(-6,-8,70,'#F3BC63');for(let i=0;i<6;i++)da(Math.cos(i*1.047)*42,Math.sin(i*1.047)*42,7,'#A85F1D');da(0,0,7,'#A85F1D');x.restore()})}
// ---------- paket: ortası (0,0), 660 x 400. o:{don arkaya dönüş 0..1, et eski etiketin sökülmesi 0..1, car çarpı 0..1, yeni etiketin ölçeği}
const PW=330,PH=200;
function kesik(){x.beginPath();x.moveTo(-PW,-PH+8);for(let i=0;i<=10;i++)x.lineTo(-PW+(i%2?14:0),-PH+8+i*(2*PH-16)/10);x.quadraticCurveTo(-PW+50,PH+6,-PW+90,PH);x.quadraticCurveTo(0,PH+12,PW-90,PH);x.quadraticCurveTo(PW-50,PH+6,PW,PH-8);for(let i=0;i<=10;i++)x.lineTo(PW-(i%2?14:0),PH-8-i*(2*PH-16)/10);x.quadraticCurveTo(PW-50,-PH-6,PW-90,-PH);x.quadraticCurveTo(0,-PH-12,-PW+90,-PH);x.quadraticCurveTo(-PW+50,-PH-6,-PW,-PH+8);x.closePath()}
function levha(m,k,y=0){rr(-262+5,-72+8,524,144,24,'rgba(60,25,10,.3)');rr(-262,-72,524,144,24,k,'#fff',8);met(m,0,y+6,sig(m,138,478),'#fff')}
function carpi(c){if(c<=0)return;x.lineCap='round';for(const[f,w]of[['#fff',36],[MER,23]]){const p=cl(c*2),q=cl(c*2-1);ciz(-248,-66,mix(-248,248,p),mix(-66,66,p),w,f);if(q>0)ciz(248,-66,mix(248,-248,q),mix(-66,66,q),w,f)}x.lineCap='butt'}
function paket(a,b,s,r,o={}){const c_=Math.cos((o.don||0)*Math.PI),on=c_>0;x.save();x.translate(a,b);x.rotate(r);x.scale(s*Math.max(.03,Math.abs(c_))*(o.sx||1),s*(o.sy||1));
 kesik();x.fillStyle=lg(0,-PH,0,PH,[0,'#FFE05A'],[.5,'#FFC81E'],[1,'#F2A208']);x.fill();x.save();kesik();x.clip();
 if(on){x.fillStyle='#6B2E12';x.beginPath();x.moveTo(-PW,34);x.bezierCurveTo(-160,-22,120,52,PW,6);x.lineTo(PW,230);x.lineTo(-PW,230);x.fill();x.fillStyle='rgba(255,255,255,.28)';x.beginPath();x.moveTo(-PW,-150);x.bezierCurveTo(-100,-196,120,-140,PW,-172);x.lineTo(PW,-230);x.lineTo(-PW,-230);x.fill()}
 else{rr(-258,-170,516,340,18,KREM);met('İÇİNDEKİLER',0,-128,54,'#5A2710');for(let i=0;i<3;i++)rr(-222,-84+i*34,[430,360,400][i],17,8,'#DCCBA8');rr(-236,34,472,104,14,'#FFE489');met('muz tozu',-216,87,48,'#5A2710',900,'left');met('binde 1',216,87,48,MER,900,'right')}
 for(const q of[-1,1])for(let i=0;i<4;i++)di(q*(PW-24-i*11)-2,-230,4,460,'rgba(120,60,0,.28)');
 x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.ellipse(-150,-186,120,8,0,0,7);x.fill();x.restore();kesik();x.lineWidth=6;x.strokeStyle='#8A4A0C';x.stroke();
 if(on){met('BİSKÜVİ',0,72,74,'#fff');biskuvi(-206,122,56,-.2);biskuvi(-120,152,42,.5);muz(204,148,-.12,.72);
  const e=o.et||0,y=o.yeni||0;if(e<=0)grup(0,-58,0,1,()=>{levha('MUZLU','#C2371F');carpi(o.car||0)});
  if(e>0&&y<=0)rr(-262,-130,524,144,24,'#E9AE12');
  if(y>0)grup(0,-58,-.035+(o.ys||0),y,()=>levha('MUZ AROMALI',TUR))}
 x.restore();
 // sökülen eski etiket paketin önünde düşer
 const e=o.et||0;if(on&&e>0&&e<1)grup(a,b,r,s,()=>{const g=e*e;grup(-160*e,-58+520*g-60*Math.sin(e*3.14)*(1-e),-.9*g-.12*eo(e*4),1,()=>{levha('MUZLU','#C2371F');carpi(1)})})}
// ---------- mutfak: mor fayans duvar, tezgah
function mutfak(t,k){x.fillStyle=lg(0,380,0,790,[0,'#4A2170'],[1,'#8A3F92']);x.fillRect(0,0,W,1000);const p=k*.55;x.strokeStyle='rgba(255,225,255,.09)';x.lineWidth=4;for(let j=0;j<5;j++){const y=402+j*92;x.beginPath();x.moveTo(0,y);x.lineTo(W,y);x.stroke();for(let i=-1;i<8;i++){const a=i*180+(j%2?90:0)-(p%180);ciz(a,y,a,y+92,4,'rgba(255,225,255,.09)')}}
 di(0,776,W,230,'#F3D9B4');di(0,776,W,10,'#FFF0D2');di(0,846,W,30,'#B9774A')}
// ---------- büyüteç: camın içinde satırın büyümüş hâli
function buyutec(a,b,r,s,yakin){grup(a,b,r,s,()=>{grup(0,0,.85,1,()=>{rr(150,-21,150,42,20,'#2A1440');rr(168,-13,122,12,6,'#6A4590')});da(6,10,166,'rgba(25,8,40,.3)');da(0,0,164,'#2A1440');da(0,0,150,'#FFFDF4');x.save();x.beginPath();x.arc(0,0,148,0,7);x.clip();x.rotate(-r);di(-160,-4,320,150,'#FFE489');met('muz tozu',0,-52,52,'#5A2710');met('binde 1',0,42,68*yakin,MER);x.restore();
 x.beginPath();x.arc(0,0,132,3.5,4.5);x.lineWidth=11;x.lineCap='round';x.strokeStyle='rgba(255,255,255,.9)';x.stroke();x.lineCap='butt'})}
function takvim(a,b,r,s){grup(a,b,r,s,()=>{rr(-122,-116,256,250,22,'rgba(25,8,40,.32)');rr(-128,-124,256,250,22,'#fff');rr(-128,-124,256,78,[22,22,0,0],MER);for(const u of[-66,66])rr(u-8,-142,16,38,7,LAC);met('OCAK',0,-81,56,'#fff');met('1',0,42,158,LAC)})}
// ---------- havadaki muzlar: süzülerek iner, takvim gelince toza dönüşür
const MZ=[[92,470,1.05,-.5],[985,505,1.0,.5],[70,735,.9,.35],[1012,760,.95,-.4],[250,432,.7,.9]];
function muzlar(t){MZ.forEach(([a,b,s,r],i)=>{const g=t-G2-i*.05,k=1-ei(g/.3);if(k>0)muz(a+Math.sin(t*1.3+i)*14,b-150*(1-eo((t+.42)/.8))+Math.sin(t*1.7+i*2)*16,r+Math.sin(t*1.5+i*1.4)*.16,s*k*(1+.25*Math.sin(cl(g/.2)*3.14)));
 if(g>.12&&g<.9)for(let q=0;q<9;q++){const z=q*.698+i,l=(g-.12)/.78;x.globalAlpha=1-l;da(a+Math.cos(z)*110*eo(l),b+Math.sin(z)*80*eo(l)+90*l*l,9*(1-l*.6),'#FFE27A');x.globalAlpha=1}})}
function bol1(t){const iz=eio((t-G2)/.6),ge=eio((t-G3)/.6),l=t-.16,ez=son_(l,15,6);
 // hazırlık yaylanması, arkaya dönüş, öne dönüş
 const d1=eio((t-BIN+.5)/.44),d2=eio((t-MUZ2+.25)/.42),don=d1-d2,yay=-.05*Math.sin(cl((t-BIN+.72)/.24)*3.14);
 const s=mix(mix(1.08,.9,iz),1.06,ge),a=mix(mix(540,344,iz),540,ge),dus=l<0?-30*(1-ei(1+l/.16)):0,b=YR-PH*s*(1-.05*ez)-6+dus-14*Math.sin(don*3.14);
 isik(a,b-20,560,'255,220,150',.62);muzlar(t);
 const y=t-YENI,ye=y>-.06?1+.7*(1-eo((y+.06)/.16)):0;golge(a,YR+4,330*s);
 paket(a,b,s,yay+son_(t-.05,8,1.6)*.03+son_(t-CAR,17,5)*.035+son_(y-.06,15,5)*.03,{don,sx:1+.05*ez,sy:1-.05*ez,car:cl((t-CAR+.02)/.36),et:cl((t-G3-.12)/.62),yeni:ye,ys:son_(y-.08,13,4)*.05});
 // kancanın soru işareti
 const q=asma((t-kb('s1',3)+.06)/.3,1.2)*(1-ei((t-G2)/.22));if(q>0)grup(936,482,.16+son_(t-kb('s1',4),9,2.6)*.22,q,()=>{da(5,9,86,'rgba(25,8,40,.35)');da(0,0,86,'#fff');da(0,0,75,MER);met('?',0,8,132,'#fff')});
 // 1 Ocak yaprağı
 const g=t-kb('s2',0)+.12;if(g>0){const v=eo(g/.34),c=ei((t-G3)/.4);takvim(874+c*420,526-(1-v)*330,son_(g-.26,9,3)*.13-.03,1)}
 // büyüteç gelir, satırın üstünde durur, gider
 const m=eo((t-BIN+.16)/.42),n=ei((t-MUZ2+.42)/.32);if(m>0&&n<1)buyutec(mix(1200,556,m)+n*760+Math.sin(t*2)*4,mix(820,672,m)+n*120,mix(.5,0,m),1.06,1+.12*Math.max(0,son_(t-kb('s2',2)-.3,10,3)));
 const k=asma((y-.28)/.28,1.2);if(k>0)grup(884,470,0,k,()=>{da(4,8,72,'rgba(25,8,40,.35)');da(0,0,72,'#fff');da(0,0,62,TUR);x.beginPath();x.moveTo(-30,2);x.lineTo(-8,25);x.lineTo(32,-23);x.lineWidth=17;x.lineCap=x.lineJoin='round';x.strokeStyle='#fff';x.stroke();x.lineCap='butt'})}
// ---------- margarin kabı tereyağı kılığında, yanında gerçek tereyağı
function bol2(t){const l=t-DUS+.06,f=cl(l/.55),ac=l>0;isik(mix(300,300,0),640,470,'255,220,150',.6);
 const zp=son_(t-G4-KD*.8,12,4)*.02+son_(l,15,4)*.04;golge(290,YR+2,235);golge(815,YR+2,235);
 grup(290,YR,zp,1,()=>{x.beginPath();x.moveTo(-212,-236);x.lineTo(212,-236);x.lineTo(178,-14);x.quadraticCurveTo(174,0,158,0);x.lineTo(-158,0);x.quadraticCurveTo(-174,0,-178,-14);x.closePath();x.fillStyle=lg(0,-236,0,0,[0,'#FFFFFF'],[1,'#CFE3EE']);x.fill();x.lineWidth=6;x.strokeStyle='#4C6B80';x.stroke();
  rr(-230,-282,460,54,18,'#2F8FC4','#1E5E86',6);rr(-206,-272,412,12,6,'rgba(255,255,255,.4)');rr(-180,-186,360,104,16,'#2F8FC4');met('MARGARİN',0,-131,sig('MARGARİN',66,330),'#fff')});
 // kılık: altın "TEREYAĞI" etiketi ve maske birlikte düşer
 if(f<1){const g=f*f;grup(290-90*f,YR-134+g*420-50*Math.sin(f*3.14)*(1-f),zp-.75*g-.1*eo(f*5),1+.05*Math.max(0,son_(t-kb('s4',2),9,4)),()=>{rr(-196+5,-66+8,392,132,18,'rgba(25,8,40,.3)');rr(-196,-66,392,132,18,HAR,'#8A4A0C',7);met('TEREYAĞI',0,5,sig('TEREYAĞI',72,340),'#5A2710')});
  grup(290+130*f,YR-262+g*560-150*Math.sin(f*3.14)*(1-f),zp+1.3*g+.06*eo(f*5),1,()=>{x.beginPath();x.moveTo(0,-30);x.bezierCurveTo(60,-84,150,-78,196,-112);x.bezierCurveTo(196,-20,150,58,76,50);x.bezierCurveTo(36,46,20,18,0,16);x.bezierCurveTo(-20,18,-36,46,-76,50);x.bezierCurveTo(-150,58,-196,-20,-196,-112);x.bezierCurveTo(-150,-78,-60,-84,0,-30);x.closePath();for(const q of[-1,1]){x.moveTo(q*84+42,-14);x.ellipse(q*84,-14,42,23,q*-.22,0,6.2832,true)}x.fillStyle='#E8402F';x.fill('evenodd');x.lineWidth=6;x.strokeStyle='#7C1420';x.stroke();da(0,-44,11,HAR);for(const q of[-1,1]){da(q*164,-72,8,HAR);da(q*140,16,8,HAR)}})}
 // tereyağı kalıbı
 grup(815,YR,0,1+.04*Math.max(0,son_(t-kb('s4',2),9,4)),()=>{rr(-225,-26,450,26,13,'#fff','#A98BC0',5);po([[-172,-30],[120,-30],[120,-170],[-172,-170]],'#FFDE6B');po([[-172,-170],[-136,-206],[156,-206],[120,-170]],'#FFF0A8');po([[120,-170],[156,-206],[156,-66],[120,-30]],'#E9B63A');po([[-172,-30],[120,-30],[156,-66],[156,-206],[-136,-206],[-172,-170]],null,'#A46A10',6);met('TEREYAĞI',-26,-97,52,'#7A4310')});
 const u=asma((t-DUS+.02)/.3,1.2);if(u>0)grup(560,520,son_(t-DUS-.15,11,4)*.12,u,()=>{da(4,8,78,'rgba(25,8,40,.35)');da(0,0,78,'#fff');da(0,0,67,MER);for(const q of[-15,15])rr(-37,q-8,74,16,7,'#fff');x.lineCap='round';ciz(-22,40,22,-40,14,'#fff');x.lineCap='butt'})}
// ---------- iki arkadaş: biri paketi gösterir, öteki bisküvi yer
function bol3(t){isik(540,600,500,'255,220,150',.55);const u=eio((t-G5-.45)/.5),B=kb('s5',5),c_=eo((t-B)/.3),n=Math.sin(t*2)*4;golge(250,YR+4,95);golge(850,YR+4,95);
 const ex=mix(330,392,u),ey=mix(690,588,u)+n;
 FIGUR.ciz(250,YR+4,424,{gor:'yan',yon:1,ten:'#E8B48C',sac:'#3A2018',ust:TUR,alt:'#2A1440',ayakkabi:'#fff',kol:'uzun',sacTur:'kisa',egim:.05*u,elA:[ex-52,ey+30,1,1],elU:[ex-40,ey+36,1,1],elTur:'tut'});
 paket(ex+70,ey,.43,-.06+son_(t-G5-.95,11,3)*.06,{et:1,yeni:1});
 const y=.5+.5*Math.sin(t*3.2),H=FIGUR.ciz(850,YR+4,424,{gor:'yan',yon:-1,ten:'#F0BD96',sac:'#6A3418',ust:'#FF8A3C',alt:'#33508F',ayakkabi:'#fff',kol:'uzun',sacTur:'uzun',bas:.06-.1*c_,elA:[mix(778,770,y),mix(566,542,y),1,1],elTur:'tut'});
 biskuvi(H.elA.el?H.elA.el[0]:H.elA[0],(H.elA.el?H.elA.el[1]:H.elA[1])-14,30,-1.9,1);
 const q=asma((t-B+.05)/.3,1);if(q>0)grup(690,470,son_(t-B-.1,9,3)*.08,q,()=>{po([[20,-22],[20,24],[92,-6]],'#fff');rr(-92,-58,150,108,30,'#fff');met('?',-17,2,92,MER)})}
function bol4(t){const e=asma((t-G6-.3)/.32,.8);isik(820,640,420,'255,220,150',.6);golge(830,YR+4,200);muz(960,500,.4+Math.sin(t*2)*.08,.8);muz(700,790,-.2,.62);paket(830,YR-PH*.66-4,.62,.03+son_(t-G6-.6,12,4)*.04,{et:1,yeni:1});
 if(e>0)grup(330,560,-.012,e,()=>{met('Takip et',0,-74,126,KREM);rr(-268,4,536,98,20,MER);met('@sabahabertr',0,56,sig('@sabahabertr',72,490),KREM)})}
function sahne(t){const k=kam(t);mutfak(t,k);[bol1,bol2,bol3,bol4].forEach((f,n)=>{const a=n*1200-k;if(a>-1190&&a<1150){x.save();x.translate(a,0);f(t);x.restore()}});di(0,862,W,140,'#B9774A');
 const g=x.createRadialGradient(540,640,400,540,640,820);g.addColorStop(0,'rgba(30,8,50,0)');g.addColorStop(1,'rgba(30,8,50,.5)');x.fillStyle=g;x.fillRect(0,0,1080,990)}
// ---------- kanca altyazısı iki satır ve büyük: kapakta da tamamı okunur
const altyaziA=altyazi;altyazi=t=>{const q=cum('s1');if(t>q.s+.12)return altyaziA(t);const k=q.k;let i=0;while(i<k.length-1&&t>=k[i+1].b-.03)i++;x.save();x.letterSpacing='-1px';const p=78;x.font=F(900,p);const S=[k.slice(0,2),k.slice(2)],w=S.map(s=>s.reduce((a,z)=>a+x.measureText(z.m).width,0)+(s.length-1)*20),T=Math.max(...w);
 rr(540-T/2-32,926,T+64,172,26,LAC);x.textBaseline='middle';S.forEach((s,j)=>{let a=540-w[j]/2;const y=972+j*80;for(const z of s){const g=x.measureText(z.m).width;if(z===k[i])rr(a-10,y-39,g+20,78,14,MER);x.fillStyle=KREM;x.fillText(z.m,a,y+4);a+=g+20}});x.restore()};
var SAHNE={kategori:'GÜNDEM',kaynak:'AA',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'lacivert',vakit:'gece',
 sunucu:oyun([[0,'dinlen','merak'],[kb('s1',2),'ikiEl','saskin'],[kb('s2',0)-.1,'dinlen','anlat'],[BIN-.05,'bir','saskin'],[kb('s2',5),'dinlen','ciddi'],[YENI-.1,'yukariSol','yukariSol'],[kb('s4',0)-.05,'dinlen','ciddi'],[DUS-.3,'anlat','saskin'],
  [kb('s5',0)-.05,'dinlen','sicak'],[kb('s5',4)-.05,'anlatSol','merak'],[kb('s6',0)-.1,'onay','gulus']])};
