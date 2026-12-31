// Akaryakıtta ocaktaki vergi zammı yok (31 Aralık 2026, öğle bülteni), avatarlı bölünmüş ekranın üst yarısı.
// Gece istasyonu: kamera sağa kayar. Tutarlar "olacaktı" diye kesik çizgili gösterilir; güncel pompa fiyatı ve indirim oku çizilmez.
LAC='#1B1F4B';KREM='#FFF8E8';MER='#F0522B';HAR='#FFC93C';TUR='#1FB58F';
const YR=846,SA=1100,YOK=kb('s1',4),IKI=kb('s2',5),ART=kb('s2',7),MAZ=kb('s3',2),LPG=kb('s3',4),YET=kb('s3',5),HAZ=kb('s4',0),VYOK=kb('s4',6),AMA=kb('s4',7),DEG=kb('s4',11),KIM=kb('s5',4);
const G=[kb('s2',0)-.4,kb('s3',0)-.36,HAZ-.4,kb('s5',0)-.4,kb('s6',0)-.32],kam=t=>G.reduce((a,g)=>a+eio((t-g)/.6),0),glg='rgba(8,8,34,.35)';
const dev=(m,a,y,p,e,f=KREM,r=0)=>{if(e<=0)return;grup(a,y,r,e,()=>{x.letterSpacing='-2px';x.lineJoin='round';x.font=F(900,p);x.textAlign='center';x.textBaseline='middle';x.lineWidth=p*.2;x.strokeStyle=LAC;x.strokeText(m,0,5);met(m,0,5,p,f);x.letterSpacing='0px'})};
const kart=(m,a,y,p,e,f,yz,r=0)=>{if(e<=0)return;grup(a,y,r,e,()=>{x.font=F(900,p);const w=x.measureText(m).width+p*.8,h=p*1.45;rr(-w/2+7,-h/2+8,w,h,p*.28,glg);rr(-w/2,-h/2,w,h,p*.28,f,'#fff',6);met(m,0,p*.05,p,yz)})};
// lira jetonu; s: dönme (en), kesik: "gelseydi" jetonu
const lira=(a,b,r,s=1,kesik=0)=>{x.save();x.translate(a,b);x.scale(Math.max(.12,Math.abs(s)),1);
 if(kesik){x.setLineDash([16,11]);x.lineWidth=7;x.strokeStyle=HAR;x.beginPath();x.arc(0,0,r-4,0,7);x.stroke();x.setLineDash([]);x.globalAlpha*=.6;met('₺',0,r*.06,r*1.15,HAR);x.globalAlpha/=.6}
 else{da(4,6,r,'rgba(8,8,34,.3)');da(0,0,r,'#C98412');da(0,-3,r-2,'#FFC93C');da(0,-3,r*.76,'#F5AE22');met('₺',0,r*.04,r*1.1,'#8A5206')}x.restore()};
// ---------- dünya
function istasyonFon(t,k){x.fillStyle=lg(0,340,0,850,[0,'#191B4D'],[.6,'#4A2F86'],[1,'#C9567A']);x.fillRect(0,330,W,660);
 for(let i=0;i<26;i++){const a=((i*173-k*60)%1140+1140)%1140-30;da(a,400+(i*67)%190,1.6+(i%3),`rgba(255,255,255,${.35+.3*Math.sin(t*2+i)})`)}
 for(let i=0;i<16;i++){const w=96,a=((i*w-k*260)%1536+1536)%1536-160,h=90+((i*53)%5)*32;di(a,YR-h,w-8,h,'#2B2568');for(let u=0;u<2;u++)for(let v=0;v<Math.floor(h/38);v++)if((i*3+u+v*2)%3)di(a+16+u*36,YR-h+14+v*36,20,18,'rgba(255,205,110,.55)')}
 di(0,YR,W,160,'#2A2A45');di(0,YR,W,7,'#77789B');for(let i=0;i<9;i++)rr(((i*170-k*SA)%1530+1530)%1530-170,YR+52,90,10,4,'#E9D9A5')}
const catı=()=>{di(-520,392,1060,26,'#fff');di(-520,418,1060,14,MER);for(const a of[-300,60,400]){rr(a-46,430,92,9,4,'#FFF6CF');po([[a-44,438],[a+44,438],[a+150,846],[a-150,846]],'rgba(255,240,180,.07)')}};
// ---------- pompa: taban orta (0,0); boy ~370
function pompa(a,s,t,ekran,o={}){grup(a,YR,0,s,()=>{rr(-122,-8,244,12,5,'#50516F');rr(-100+9,-372+10,200,366,24,glg);rr(-100,-372,200,366,24,MER);rr(-100,-372,34,366,[24,0,0,24],'#C63C1A');rr(-78,-346,156,96,14,'#10193A','#FFD9C8',6);isik(0,-298,150,'255,214,120',.35);ekran();
  // cam hazne: içi jeton dolu
  rr(-70,-226,140,164,16,'#7A2712');x.save();x.beginPath();x.roundRect(-70,-226,140,164,16);x.clip();for(let i=0;i<15;i++)lira(-52+(i%4)*36+((i>>2)%2)*12,-82-(i>>2)*30+Math.sin(t*3+i)*1.5,21);x.restore();rr(-70,-226,140,164,16,null,'#FFD9C8',5);po([[-54,-214],[-30,-214],[-56,-150],[-60,-150]],'rgba(255,255,255,.4)')})}
const ekranDamla=t=>()=>{const y=Math.sin(t*2.4)*3;x.save();x.translate(0,-298+y);x.beginPath();x.moveTo(0,-36);x.bezierCurveTo(34,4,28,34,0,34);x.bezierCurveTo(-28,34,-34,4,0,-36);x.fillStyle=HAR;x.fill();rr(-13,2,7,16,4,'rgba(255,255,255,.7)');x.restore()};
// ---------- araba (önü sağa), taban orta
function araba(a,s,yol,renk='#28B5C9',yon=1,y=YR+22){x.save();x.translate(a,y);x.scale(s*yon,s);x.beginPath();x.ellipse(0,2,190,13,0,0,7);x.fillStyle='rgba(8,8,34,.4)';x.fill();const z=Math.sin(yol/30)*1.5;x.translate(0,z);
 x.beginPath();x.moveTo(-180,-34);x.lineTo(-178,-84);x.quadraticCurveTo(-174,-100,-146,-104);x.lineTo(-104,-108);x.quadraticCurveTo(-74,-166,-34,-168);x.lineTo(36,-168);x.quadraticCurveTo(62,-166,100,-106);x.quadraticCurveTo(170,-98,180,-72);x.lineTo(184,-34);x.closePath();x.fillStyle=renk;x.fill();
 di(-180,-50,362,16,'rgba(8,8,34,.22)');po([[-86,-108],[-60,-150],[-8,-150],[-8,-108]],'#CDEFFF');po([[6,-108],[6,-150],[36,-150],[76,-108]],'#CDEFFF');ciz(-1,-104,-1,-44,4,'rgba(8,8,34,.3)');rr(-34,-92,24,7,3,'rgba(8,8,34,.45)');rr(156,-84,22,16,7,'#FFF3B0');rr(-181,-84,12,20,4,'#FF5A4A');da(-128,-78,11,'rgba(8,8,34,.4)');
 for(const b of[-108,108]){da(b,-32-z,35,'#1A1B30');da(b,-32-z,19,'#C9CEDF');const q=yol/35;for(let i=0;i<3;i++)ciz(b,-32-z,b+Math.cos(q+i*2.09)*16,-32-z+Math.sin(q+i*2.09)*16,4,'#6D7190')}x.restore()}
const hortum=(P,w=15)=>{x.beginPath();x.moveTo(P[0],P[1]);x.bezierCurveTo(...P.slice(2));x.lineWidth=w;x.lineCap='round';x.strokeStyle='#15162F';x.stroke();x.lineCap='butt'};
// ---------- 0: pompaya inen vergi zammı etiketi
function kanca(t){catı2(t);const DMG=-.07,v=cl((t-DMG+.02)/.13),l=t-DMG,vr=t-YOK,in_=eo((t+.35)/1.0),sal=Math.sin(t*3.1)*.045;
 // yukarıdan dökülen jetonlar
 for(let i=0;i<7;i++){const q=((t*.55+i*.157)%1);lira(40+i*58+(i%2)*20,380+q*470,22,Math.cos(t*6+i),0)}
 pompa(-300,1.02,t,ekranDamla(t));hortum([-200,620,-90,700,-120,850,60,778]);
 araba(210,1.0,0);
  grup(150,mix(610,585,in_)-8*eo((l-.02)/.25),sal+.05*Math.sin(t*9)*Math.exp(-t*2)+son_(l-.02,17,5)*.12-(v>0?.05*eo(l/.2):0),1,()=>{for(const a of[-170,170])ciz(a,-60,a,-300,7,'#D9DDF0');
  rr(-300+9,-62+11,600,124,22,glg);rr(-300,-62,600,124,22,rk('#E32C3B','#8D8FA8',cl(l/.25)),'#fff',7);met('VERGİ ZAMMI',0,5,84,'#fff')});
 dev('BENZİNE  OCAKTA',150,466,60,1);
 if(v>0){const z=1+1.3*(1-eo(v))+.05*son_(l-.12,18,6)+.16*son_(vr+.04,13,6);x.globalAlpha=eo(v*2);grup(150,728,-.05,z,()=>{rr(-190+9,-78+11,380,156,28,glg);rr(-190,-78,380,156,28,HAR,LAC,10);met('YOK!',0,7,140,LAC)});x.globalAlpha=1}}
const catı2=()=>catı();
// ---------- litrelik ölçü kabı
function kap(a,s,dol,renk,ad,t){grup(a,YR-6,0,s,()=>{x.beginPath();x.ellipse(0,4,130,13,0,0,7);x.fillStyle=glg;x.fill();x.lineWidth=20;x.strokeStyle='#DDF3FF';x.beginPath();x.arc(112,-150,52,-1.5,1.5);x.stroke();
 const P=()=>{x.beginPath();x.moveTo(-124,-272);x.lineTo(112,-272);x.lineTo(98,-14);x.quadraticCurveTo(96,0,82,0);x.lineTo(-82,0);x.quadraticCurveTo(-96,0,-98,-14);x.lineTo(-112,-240);x.closePath()};P();x.fillStyle='rgba(225,245,255,.28)';x.fill();x.save();P();x.clip();const y=-232*dol;x.beginPath();x.moveTo(-140,10);for(let i=-140;i<=140;i+=14)x.lineTo(i,y+Math.sin(i/26+t*5)*4);x.lineTo(140,10);x.fillStyle=renk;x.fill();di(-140,y+0,280,8,'rgba(255,255,255,.25)');x.restore();P();x.lineWidth=8;x.strokeStyle='#F2FBFF';x.stroke();
 for(let i=1;i<6;i++)ciz(-84,-i*39,-84+(i%2?14:22),-i*39,5,'#fff');rr(-56,-130,148,64,12,LAC);met(ad,18,-96,35,'#fff')})}
// ---------- 1: 1 litre benzin, yanına konacak olan iki lira
function litre(t){const l=t-G[0],dol=eio((l-.25)/1.3);
 hortum([-560,420,-420,400,-380,380,-330,424]);grup(-306,446,.5,1,()=>{rr(-46,-20,86,38,10,'#22233F');rr(30,-9,60,16,6,'#C9CEDF')});if(dol>0&&dol<1)rr(-262,476,13,360-232*dol,6,HAR);
 kap(-250,1.18,.12+.88*dol,'#FFA51F','1 LİTRE',t);
 for(const i of[0,1]){const u=(t-IKI+.12-i*.13)/.32;if(u<=0)continue;const y=mix(330,630,Math.min(1,u*u))-(u>1?Math.abs(son_((u-1)*.32,13,7))*40:0),q=cl((t-ART)/.2);x.globalAlpha=1-q;if(q<1)lira(120+i*184,y,84,u<1?Math.cos(u*7):1);x.globalAlpha=q;if(q>0)lira(120+i*184,630,84,1,1);x.globalAlpha=1}
 kart('ZAM  GELSEYDİ',210,446,58,asma((l-.32)/.3,.9),'#E32C3B','#fff');
 dev('+ YAKLAŞIK  2 TL',236,782,64,asma((t-IKI+.02)/.26,1),HAR)}
// ---------- 2: mazot ve LPG
function diger(t){const l=t-G[1];kart('ZAM  GELSEYDİ',0,440,50,1,'#E32C3B','#fff');
 kap(-408,.82,.25+.75*eio((l-.2)/.8),'#B7C531','MAZOT',t);
 for(const i of[0,1]){const e=asma((t-MAZ+.06-i*.09)/.26,1.2);if(e>0)lira(-208+i*104,656,48*e,1,1)}dev('≈ 2 TL',-156,772,74,asma((t-MAZ)/.26,1),HAR);
 const g=asma((t-LPG+.16)/.32,.9);if(g>0)grup(172,YR-4,0,g*.94,()=>{x.beginPath();x.ellipse(0,2,96,12,0,0,7);x.fillStyle=glg;x.fill();rr(-34,-290,68,44,10,null,'#DCE3F5',11);rr(-14,-262,28,30,4,'#AEB8D4');x.fillStyle=lg(-92,0,92,0,[0,'#5FD0E6'],[.45,'#2797C9'],[1,'#17608F']);x.beginPath();x.roundRect(-92,-240,184,234,[70,70,26,26]);x.fill();rr(-92,-148,184,72,0,'#fff');met('LPG',0,-110,60,'#17608F')});
 const e=asma((t-YET+.02)/.28,1.1);if(e>0){grup(408,0,0,1,()=>{for(let i=0;i<4;i++){const q=asma((t-YET-i*.05)/.24,1);if(q>0)da(-36+i*26,672-(i%2)*30,25*q,i%2?'#E9A95A':'#D88A3A'),q>.6&&met('kr',-36+i*26,673-(i%2)*30,20,'#6E3C10',800)}});dev('78 kuruş',400,772,54,e,HAR)}}
// ---------- 3: ocaktan hazirana, sonra oynayan fiyat
const AY=['OCAK','ŞUBAT','MART','NİSAN','MAYIS','HAZİRAN'];
function aylar(t){const l=t-G[2],d=eio((t-AMA+.14)/.4);
 x.save();x.translate(0,mix(0,-14,d));ciz(-520,410,520,410,6,'#D9DDF0');AY.forEach((m,i)=>{const e=asma((l-.18-i*.05)/.3,.9),on=mix(HAZ+.05,VYOK-.1,i/5),q=asma((t-on)/.22,1.4);if(e<=0)return;grup(-425+i*170,410,Math.sin(t*2.2+i)*.025+son_(t-on,14,6)*.09,e,()=>{rr(-74+6,12+8,148,148,16,glg);rr(-74,12,148,148,16,'#fff');rr(-74,12,148,48,[16,16,0,0],MER);met(m,0,38,m.length>6?29:32,'#fff');if(q>0)grup(0,110,0,q,()=>{da(0,0,38,TUR);x.lineCap='round';ciz(-17,1,-5,14,10,'#fff');ciz(-5,14,18,-13,10,'#fff');x.lineCap='butt'})})});x.restore();
 if(d<1){x.globalAlpha=1-d;kart('VERGİ ZAMMI YOK',0,652,78,asma((t-VYOK+.1)/.26,1),HAR,LAC);x.globalAlpha=1}
 araba(mix(-900,-1,eo(l/1.5))+d*-300,.98,mix(-900,0,eo(l/1.5))-d*300,'#28B5C9');
 if(d>0){const e=asma((t-AMA+.1)/.34,.8),s=Math.sin((t-AMA)*4.6)*(1-.0*d);pompa(330,.70*Math.max(.05,e),t,()=>{met('₺',0,-294+s*6,78,HAR)});
  const o=(a,y,yon,u)=>grup(a,y,0,1+.22*Math.max(0,u),()=>po([[0,-46*yon],[44,2*yon],[18,2*yon],[18,46*yon],[-18,46*yon],[-18,2*yon],[-44,2*yon]],u>0?HAR:'rgba(255,255,255,.55)','#fff'));if(e>.5){o(196,690,1,s);o(464,690,-1,-s)}
  kart('FİYAT DEĞİŞEBİLİR',-150,640,52,asma((t-kb('s4',8)+.05)/.28,.9),KREM,LAC)}}
// ---------- 4: üç arkadaş, önlerinde büyüyen jeton kuleleri
function kim(t){const l=t-G[3];dev('YAKITA EN ÇOK KİM?',0,446,84,asma((l-.35)/.3,1),HAR);
 const od=((t-KIM)*2.2),n=[4,6,5];[[-350,'#F2B51D','#26406F','#3A2320','uzun','#E8B088',292],[-10,'#28B5C9','#2C3348','#1F1A24','kisa','#C98A5E',306],[330,'#D9477E','#22335A','#5A3420','topuz','#F0C09A',288]].forEach(([a,ust,alt,sac,st,ten,b],i)=>{const v=eo((l-.1-i*.08)/.5),u=Math.max(0,Math.sin(Math.max(0,t-KIM+.3)*3.4-i*1.5)),e=eio(u);
  if(v<=0)return;isik(a,700,190,'255,220,140',.55*u);FIGUR.ciz(a,YR,b,{...FIGUR.DUR.dik,gor:'on',ust,alt,sac,sacTur:st,ten,ayakkabi:'#fff',kol:'uzun',elTurA:'acik',zipla:0,kolU:[mix(.12,.9,e),mix(.2,2.0,e)],egim:Math.sin(t*2+i)*.01});
  for(let j=0;j<n[i];j++){const q=cl((l-.5-j*.12-i*.05)/.25);if(q<=0)continue;const y=mix(560,YR-8-j*23,q*q);x.save();x.translate(a+118,y);rr(-46,-20,92,24,10,'#B87410');rr(-46,-24,92,22,10,j%2?'#FFD25A':'#F9B92E');for(let z=-3;z<4;z++)ciz(z*12,-19,z*12,-7,2.5,'rgba(120,70,5,.45)');x.restore()}})}
function takip(t){const l=t-G[4],e=asma((l-.16)/.28,.9);pompa(-360,.96,t,ekranDamla(t));araba(mix(-500,250,eo(l/1.1)),.9,mix(-700,0,eo(l/1.1)));if(e>0)grup(90,540,0,e,()=>{rr(-330+10,-100+12,660,206,34,glg);rr(-330,-100,660,206,34,HAR,'#fff',8);met('Takip et',0,-36,112,LAC);met('@sabahabertr',0,60,56,MER)})}
function sahne(t){const k=kam(t);x.save();x.beginPath();x.rect(0,330,W,660);x.clip();istasyonFon(t,k);x.save();x.translate(540,640);const z=1.0+.012*Math.sin(t*.35);x.scale(z,z);x.translate(-540,-640);
 [kanca,litre,diger,aylar,kim,takip].forEach((f,n)=>{const a=(n-k)*SA;if(Math.abs(a)>=SA-2)return;x.save();x.translate(540+a,0);f(t);x.restore()});x.restore();
 const q=x.createRadialGradient(540,640,480,540,640,860);q.addColorStop(0,'rgba(8,6,34,0)');q.addColorStop(1,'rgba(8,6,34,.45)');x.fillStyle=q;x.fillRect(0,0,W,990);x.restore()}
var SAHNE={kategori:'EKONOMİ',kaynak:'AA',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'lacivert',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','sicak'],[YOK-.12,'ikiEl','gulus'],[G[0]+.2,'dinlen','anlat'],[IKI-.1,'iki','anlat'],[G[1]+.15,'dinlen','anlat'],[YET-.1,'yukari','yukari'],[G[2]+.2,'dinlen','sicak'],[VYOK-.1,'anlat','gulus'],[AMA+.05,'dinlen','ciddi'],[G[3]+.2,'dinlen','merak'],[KIM-.1,'anlatSol','merak'],[G[4]+.05,'dinlen','sicak'],[kb('s6',0)+.05,'onay','gulus']])};
