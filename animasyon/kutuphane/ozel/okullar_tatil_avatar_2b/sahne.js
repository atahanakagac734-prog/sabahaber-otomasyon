// Okullar tatil! Ama nerede? (24 Aralık 2026), avatarlı bölünmüş ekranın üst yarısı. Aynı okulda başlar, aynı okulda biter; "?" bayrağı sonda döner.
// Bütün olaylar söylenen kelimeye bağlıdır: kb('s6',1) = "Bulgaristan'ın" kelimesinin başladığı an.
LAC='#2B2456';KREM='#FFF5E4';MER='#E9483F';HAR='#FFC247';TUR='#1FA08F';
const YR=838,MOR='#4A3F86',G2=kb('s2',0)-.38,G3=kb('s3',0)+.34,G4=kb('s4',0)-.34,G5=kb('s5',0)-.34,G6=kb('s6',0)-.36;
const kirp_=(f,g)=>{x.save();x.beginPath();f();x.clip();g();x.restore()};
const cizgi=(m,p,o,ls=-1)=>{x.letterSpacing=ls+'px';x.font=F(900,p);const w=x.measureText(m).width;x.letterSpacing='0px';return w+(o||0)};
// ---------- bayraklar: sol üst (0,0), w x h; dikey şeritlerle dalgalanır
const yildiz=(a,b,r,d,f)=>po(Array.from({length:10},(_,i)=>{const q=i%2?r*.382:r,u=d+i*.6283;return[a+Math.cos(u)*q,b+Math.sin(u)*q]}),f);
const BAY={soru(w,h){di(0,0,w,h,MOR)},
 bg(w,h){di(0,0,w,h/3+1,'#FFFFFF');di(0,h/3,w,h/3+1,'#009B74');di(0,h*2/3,w,h/3,'#D01C1F')},
 kg(w,h){di(0,0,w,h,'#E0202B');const a=w/2,b=h/2,r=h*.2;for(let i=0;i<40;i++){const u=i*.15708;po([[a+Math.cos(u-.07)*r,b+Math.sin(u-.07)*r],[a+Math.cos(u)*r*1.62,b+Math.sin(u)*r*1.62],[a+Math.cos(u+.07)*r,b+Math.sin(u+.07)*r]],'#FFE100')}da(a,b,r*1.02,'#FFE100');x.beginPath();x.arc(a,b,r*.68,0,7);x.strokeStyle='#E0202B';x.lineWidth=r*.12;x.stroke();for(const s of[-1,1])for(const k of[-.22,0,.22]){x.beginPath();x.moveTo(a-r*.5,b+s*r*.42+k*r);x.quadraticCurveTo(a,b-s*r*.35+k*r,a+r*.5,b+s*r*.42+k*r);x.lineWidth=r*.07;x.stroke()}},
 tr(w,h){di(0,0,w,h,'#E30A17');da(h*.5,h/2,h*.25,'#fff');da(h*.5625,h/2,h*.2,'#E30A17');yildiz(h*.82,h/2,h*.125,Math.PI,'#fff')},
 it(w,h){di(0,0,w/3+1,h,'#008C45');di(w/3,0,w/3+1,h,'#F4F5F0');di(w*2/3,0,w/3,h,'#CD212A')}};
function bayrak(px,py,w,h,tip,t,don=1){const n=60;x.save();x.translate(px,py);x.scale(don,1);for(let i=0;i<n;i++){const u=i/n,dy=Math.sin(t*4.2-u*5)*h*.085*u;kirp_(()=>x.rect(u*w-.6,-h,w/n+1.2,h*3),()=>{x.translate(0,dy);BAY[tip](w,h);})}
 const D=u=>Math.sin(t*4.2-u*5)*h*.085*u,g=x.createLinearGradient(0,0,w,0),p=[];for(let i=0;i<=20;i++){const u=i/20,q=Math.cos(t*4.2-u*5)*u;g.addColorStop(u,q>0?`rgba(255,255,255,${.2*q})`:`rgba(30,15,70,${-.26*q})`);p.push([u*w,D(u)])}for(let i=20;i>=0;i--)p.push([i/20*w,h+D(i/20)]);po(p,g);if(tip=='soru')grup(w/2,h*.55+D(.5),.05*Math.sin(t*4.2-2),1,()=>met('?',0,0,h*.92,HAR));x.restore()}
const direk=(px,top,k='#8A83A8')=>{rr(px-6,top,12,-top,5,k);da(px,top-4,11,HAR);rr(px-26,-14,52,16,6,'#6B6390')};
// ---------- okul: taban ortası (0,0), gövde 660 x 270, çatı kulesi 415. o:{duvar,cati,zil,pan (pankart 0..1),yazi,kapi (0..1),bay,don,ic}
const PW=108,PH=98.5;                         // pencere: sınıf sahnesinin (1080 x 985) onda biri
function okul(t,o){const D=o.duvar||'#F2B25C',C=o.cati||'#B8433C',D2=rk(D,'#4A2A66',.28);
 if(o.bay){direk(400,-430);bayrak(407,-422,o.bw||165,(o.bw||165)*.64,o.bay,t,o.don??1)}
 x.fillStyle='rgba(43,36,86,.25)';x.beginPath();x.ellipse(0,4,372,15,0,0,7);x.fill();
 di(-330,-270,660,270,D);di(210,-270,120,270,rk(D,'#4A2A66',.10));di(-330,-24,660,24,D2);
 po([[-352,-262],[352,-262],[322,-306],[-322,-306]],C);po([[-352,-262],[352,-262],[347,-271],[-347,-271]],rk(C,'#2B2456',.35));
 // karlı çatı
 x.fillStyle='#FFFFFF';x.beginPath();x.moveTo(-326,-300);x.quadraticCurveTo(-325,-322,-296,-318);for(let i=0;i<8;i++)x.quadraticCurveTo(-262+i*80,-331+(i%2)*5,-226+i*74,-315);x.quadraticCurveTo(326,-318,326,-300);x.closePath();x.fill();
 // kule ve zil
 di(-82,-352,164,90,D);di(48,-352,34,90,rk(D,'#4A2A66',.12));po([[-104,-348],[104,-348],[0,-420]],C);x.fillStyle='#fff';x.beginPath();x.moveTo(-70,-378);x.quadraticCurveTo(-30,-398,0,-428);x.quadraticCurveTo(28,-404,48,-394);x.quadraticCurveTo(18,-396,0,-408);x.quadraticCurveTo(-28,-384,-70,-378);x.fill();
 x.beginPath();x.moveTo(-36,-274);x.lineTo(-36,-312);x.arc(0,-312,36,3.1416,0);x.lineTo(36,-274);x.closePath();x.fillStyle=rk(D,'#2B2456',.72);x.fill();
 grup(0,-340,(o.zil||0),1,()=>{x.beginPath();x.moveTo(-24,52);x.quadraticCurveTo(-18,44,-17,24);x.quadraticCurveTo(-15,6,0,5);x.quadraticCurveTo(15,6,17,24);x.quadraticCurveTo(18,44,24,52);x.closePath();x.fillStyle=HAR;x.fill();da(-(o.zil||0)*16,55,7,'#C9822B')});
 // pencereler
 [-265,-140,140,265].forEach((a,i)=>{rr(a-PW/2-8,-150-6,PW+16,PH+14,4,KREM);if(i==1&&o.ic){kirp_(()=>x.rect(a-PW/2,-150,PW,PH),()=>{x.translate(a-PW/2,-150);x.scale(.1,.1);o.ic()})}else{di(a-PW/2,-150,PW,PH,'#FFE6A3');di(a-PW/2,-150,PW,PH*.42,'#FFF1C9');ciz(a,-150,a,-150+PH,6,KREM);ciz(a-PW/2,-104,a+PW/2,-104,6,KREM)}rr(a-PW/2-14,-150+PH+4,PW+28,10,4,'#fff')});
 // kapı
 const k=eo(o.kapi||0);rr(-68,-150,136,150,6,KREM);di(-58,-140,116,140,'#7A3B4A');di(-58,-140,116,140,`rgba(255,226,150,${.9*k})`);for(const s of[-1,1]){const w=58*(1-.72*k);po([[s*58,-140],[s*58-s*w,-140+k*9],[s*58-s*w,-k*-6],[s*58,0]],s<0?TUR:'#198577');da(s*58-s*w*.82,-66,5,HAR)}di(-84,-8,168,10,'#D9CFE6');
 // pankart
 if(o.pan>0){const h=88*o.pan,w=o.pw||292,sl=o.sal||0;kirp_(()=>x.rect(-w-30,-262,2*w+60,h+18),()=>{grup(0,-256,sl,1,()=>{rr(-w+6,6,2*w,88,8,'rgba(43,36,86,.30)');rr(-w,0,2*w,88,8,MER);di(-w,0,2*w,8,rk(MER,'#FFFFFF',.25));met(o.yazi,0,49,o.yp||68,KREM)})});if(o.pan<.98)rr(-w-8,-262+h-6,2*w+16,22,11,rk(MER,'#2B2456',.3))}}
// ---------- hava
function gok(a='#8FA6E0',b='#F6CFC0'){x.fillStyle=lg(0,330,0,840,[0,a],[1,b]);x.fillRect(-1200,-400,3600,1500)}
function tepe(o,k,y,g){x.fillStyle=k;x.beginPath();x.moveTo(-60,YR);for(let i=0;i<=14;i++)x.lineTo(-60+i*90,y-g*(.5+.5*Math.sin(i*.9+o))-(i%3)*6);x.lineTo(1260,YR);x.fill()}
const kar=(t,n=46,yb=YR+30)=>{for(let i=0;i<n;i++){const v=46+50*rnd(i+7),r=2.5+4*rnd(i+3),y=350+((rnd(i)*560+t*v)%(yb-350)),a=rnd(i+40)*1120-20+Math.sin(t*.9+i)*18;x.globalAlpha=.85;da(a,y,r,'#fff')}x.globalAlpha=1};
const zemin=(a=-200,w=1500)=>{di(a,YR,w,260,'#EEF1FB');di(a,YR,w,7,'#FFFFFF');for(let i=0;i<7;i++){x.fillStyle='rgba(120,118,180,.13)';x.beginPath();x.ellipse(a+140+i*230,YR+38+(i%2)*26,96,8,0,0,7);x.fill()}};
const cam=(a,s)=>grup(a,YR+4,0,s,()=>{di(-7,-30,14,32,'#6B4550');for(let i=0;i<3;i++){po([[-52+i*9,-24-i*38],[52-i*9,-24-i*38],[0,-96-i*38]],i%2?'#2A6F6E':'#256261');po([[-24+i*4,-64-i*38],[0,-96-i*38],[24-i*4,-64-i*38],[8,-70-i*38],[0,-62-i*38],[-9,-71-i*38]],'#fff')}});
// ---------- 1: okulun önü
const T1=kb('s1',1),T3=kb('s1',3);
function A(t){gok();isik(300,520,460,'255,240,205',.55);tepe(1,'#B9B2DC',690,70);tepe(3,'#9C93CB',760,50);zemin();cam(1000,.9);cam(30,.9);
 const l=t-T1;grup(420,YR,0,1,()=>okul(t,{bw:195,zil:Math.sin(t*11)*.42*Math.exp(-Math.max(0,t-1.2)*1.1),pan:eo((t+.12)/.4),sal:son_(t-.28,11,4)*.03,yazi:'OKULLAR TATİL!',kapi:cl((l+.05)/.25),bay:'soru',don:t<T3-.16?.001:mix(.05,1,asma((t-T3+.16)/.3,.8)),ic:()=>B(G2)}));
 // kapıdan uçan sınav kağıtları
 for(let i=0;i<13;i++){const q=l-.02-i*.05;if(q<=0)continue;const s=i%2?1:-1,v=130+330*rnd(i+2),a=420+s*(24+v*(1-Math.exp(-q*2.4))),y=Math.min(YR+4+rnd(i+5)*16,YR-60-(30+64*rnd(i))*Math.sin(Math.min(q*2.1,3.1416))-20*q+q*q*36);grup(a,y,Math.sin(q*3+i)*1.1,cl(q*6)*1.05,()=>{x.scale(1,.55+.45*Math.abs(Math.cos(q*3.4+i)));rr(-23,-30,46,60,3,'rgba(43,36,86,.18)');rr(-25,-33,46,60,3,'#fff');for(let j=0;j<4;j++)di(-18,-22+j*11,j==3?18:32,4,['#B7B0DB',MER,'#B7B0DB','#B7B0DB'][j])})}
 kar(t)}
// ---------- dünya küresi (dik izdüşüm, kaba kıta sınırları [boylam, enlem])
const KITA=[[[-10,36],[-9,43],[-2,44],[-4,48],[2,51],[8,54],[9,57],[6,58],[5,62],[14,68],[25,71],[40,67],[44,68],[60,70],[80,73],[105,77],[140,73],[170,70],[179,66],[162,60],[156,52],[143,59],[135,54],[140,48],[130,42],[127,35],[122,40],[118,38],[121,31],[115,23],[108,20],[109,12],[103,10],[104,2],[98,9],[95,17],[88,22],[80,14],[77,8],[72,20],[66,25],[57,26],[60,22],[52,15],[43,13],[35,28],[35,36],[27,37],[27,41],[41,41],[38,46],[32,46],[28,44],[28,41],[23,37],[20,40],[13,45],[18,40],[16,38],[9,44],[3,43],[-1,37]],
 [[-6,35],[10,37],[11,33],[20,31],[32,31],[37,21],[43,11],[51,12],[40,-4],[40,-15],[33,-26],[26,-34],[18,-34],[12,-17],[13,-6],[9,4],[-8,4],[-17,14],[-16,24]],
 [[-168,66],[-156,71],[-125,70],[-95,72],[-82,68],[-94,60],[-82,54],[-78,62],[-64,59],[-56,52],[-66,45],[-75,38],[-81,31],[-80,25],[-84,30],[-97,27],[-97,20],[-90,21],[-87,16],[-83,10],[-79,8],[-86,11],[-95,15],[-105,20],[-114,30],[-124,40],[-124,48],[-135,58],[-152,60],[-165,55]],
 [[-78,8],[-62,10],[-50,1],[-35,-7],[-40,-21],[-49,-28],[-58,-38],[-66,-45],[-69,-54],[-74,-50],[-71,-30],[-71,-18],[-81,-5]],
 [[-45,60],[-22,70],[-20,80],[-45,83],[-68,77],[-53,68]],[[-6,50],[1,52],[-2,57],[-6,58],[-4,54]],[[114,-22],[131,-12],[142,-11],[153,-27],[146,-39],[130,-32],[115,-34]],[[131,33],[140,36],[142,44],[139,38]]];
const izd=(lo,la,L0,B0,R)=>{const r=Math.PI/180,p=la*r,l=(lo-L0)*r,b=B0*r;return[R*Math.cos(p)*Math.sin(l),-R*(Math.cos(b)*Math.sin(p)-Math.sin(b)*Math.cos(p)*Math.cos(l)),Math.sin(b)*Math.sin(p)+Math.cos(b)*Math.cos(p)*Math.cos(l)]};
function kure(R,L0,B0){const ko=R*1.13;x.save();x.rotate(.0);
 x.beginPath();x.arc(0,0,ko,-1.15,2.05);x.lineWidth=R*.075;x.strokeStyle='#C9822B';x.lineCap='round';x.stroke();x.lineCap='butt';rr(-R*.07,R*1.05,R*.14,R*.34,4,'#C9822B');x.beginPath();x.ellipse(0,R*1.42,R*.55,R*.10,0,0,7);x.fillStyle='#9A5A2A';x.fill();x.beginPath();x.ellipse(0,R*1.39,R*.52,R*.08,0,0,7);x.fillStyle='#D8923A';x.fill();
 da(0,0,R,lg(-R,-R,R,R,[0,'#8FD0F2'],[.6,'#4C9BD8'],[1,'#2F63AE']));
 kirp_(()=>x.arc(0,0,R,0,7),()=>{x.strokeStyle='rgba(255,255,255,.22)';x.lineWidth=2;for(let la=-60;la<=60;la+=30){x.beginPath();let on=0;for(let lo=-180;lo<=180;lo+=6){const q=izd(lo,la,L0,B0,R);if(q[2]>0){on?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]);on=1}else on=0}x.stroke()}
  for(const P of KITA){const D=[];let g=0;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];for(let k=0;k<5;k++){const q=izd(mix(a[0],b[0],k/5),mix(a[1],b[1],k/5),L0,B0,R);if(q[2]>0){g=1;D.push([q[0],q[1]])}else{const h=Math.hypot(q[0],q[1])||1;D.push([q[0]/h*R*1.02,q[1]/h*R*1.02])}}}if(g){x.lineJoin='round';po(D,'#FFE0A0','#E9B457',5)}}
  x.fillStyle=x.createRadialGradient(-R*.35,-R*.4,R*.2,0,0,R*1.05);const g=x.createRadialGradient(-R*.35,-R*.4,R*.25,0,0,R*1.08);g.addColorStop(0,'rgba(255,255,255,.22)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(30,20,80,.42)');x.fillStyle=g;x.fillRect(-R,-R,2*R,2*R)});x.restore()}
const nabizH=(a,b,l,R=1)=>{if(l<=0)return;for(let i=0;i<3;i++){const q=((l*.8+i/3)%1);x.globalAlpha=(1-q)*cl(l*4);x.beginPath();x.arc(a,b,(12+62*q)*R,0,7);x.lineWidth=7;x.strokeStyle=MER;x.stroke()}x.globalAlpha=1;da(a,b,13*eo(l/.2)*R,MER);da(a,b,5*eo(l/.2)*R,KREM)};
const etiket=(m,a,b,e,f=LAC,y=KREM,p=42)=>{if(e<=0)return;const w=cizgi(m,p,46);grup(a,b,0,e,()=>{rr(-w/2+4,-p*.72+6,w,p*1.44,14,'rgba(43,36,86,.25)');rr(-w/2,-p*.72,w,p*1.44,14,f);met(m,0,3,p,y)})};
// hızlı test kaseti: merkez (0,0) 96 x 214; q: T çizgisinin koyuluğu
function kaset(q){rr(-48+7,-107+9,96,214,20,'rgba(43,36,86,.22)');rr(-48,-107,96,214,20,'#FFFFFF');rr(-48,60,96,47,[0,0,20,20],'#E4E2F2');rr(-25,-78,50,104,12,'#EDEBF7');di(-19,-52,38,8,MER);x.globalAlpha=q;di(-19,-14,38,10,MER);x.globalAlpha=1;x.beginPath();x.ellipse(0,64,15,18,0,0,7);x.fillStyle='#CFCBE6';x.fill()}
// ---------- 2: sınıfta küre
const AV=kb('s2',4),AM=kb('s2',6),TE=kb('s2',9),AR=kb('s2',12),TRP=kb('s3',0);
const LON=egri([[AV-.9,60],[AV,14],[AM-.25,12],[AM+.25,-82],[kb('s2',8),-84],[TRP-.65,-60],[TRP-.02,33]]),LAT=egri([[AV,42],[AM-.2,42],[AM+.3,18],[TRP-.65,20],[TRP-.02,34]]);
function B(t){di(-400,-100,1900,1200,'#F7D9A8');di(-400,730,1900,300,'#E8B878');for(let i=0;i<12;i++)di(-300+i*150,730,5,300,'#D9A364');
 rr(70,352,940,360,16,'#9A5A2A');rr(88,340,904,354,8,'#24584F');x.fillStyle='rgba(255,255,255,.05)';po([[88,694],[420,340],[640,340],[300,694]],'rgba(255,255,255,.05)');rr(700,700,120,12,4,'#fff');
 const kay=eio((t-TE+.1)/.5),don=eio((t-TRP+.7)/.6),k=kay*(1-don),R=mix(172,150,k),cx=mix(540,250,k),cy=mix(628,640,k);
 const w=eio((t-G2-.3)/.75);kirp_(()=>x.rect(88,340,904*w,130),()=>{x.globalAlpha=.95;met('DÜNYA SAĞLIK ÖRGÜTÜ',540,416,50,'#E8F2E4',800);x.globalAlpha=1});
 rr(-300,YR+16,1700,200,8,'#B66A35');rr(-300,YR+6,1700,24,8,'#D98C4B');
 isik(cx,cy,330,'255,246,205',.42);
 // yükselen test basamakları
 if(k>0)[[0,86],[1,150],[2,214],[3,278]].forEach(([i,h])=>{const a=TE+[.0,.42,.84,1.26][i]*(AR+.1-TE)/1.26,e=eo((t-a+.1)/.36)*(1-don);if(e<=0)return;const px=516+i*142,H=h*e;grup(px,0,0,1,()=>{kirp_(()=>x.rect(-70,300,140,YR+10-300),()=>{x.translate(0,YR+8-H);rr(-52,0,104,h+20,[12,12,0,0],[MOR,'#6A57B0','#8E6BC4',MER][i]);x.save();x.translate(0,-92+(1-e)*40);x.scale(.86,.86);kaset(.25+.25*i);x.restore()})})});
 grup(cx,cy,0,1,()=>{kure(R,LON(t),LAT(t));
  const n=(lo,la,l)=>{const q=izd(lo,la,LON(t),LAT(t),R);if(q[2]>.15)nabizH(q[0],q[1],l,.8)};if(t<AM-.05)n(5,50,t-AV);n(-98,42,t-AM-.12);n(-60,-12,t-AM-.3);
  // Türkiye iğnesi
  const p=t-TRP+.12;if(p>0){const q=izd(35,39,LON(t),LAT(t),R),d=(1-eo(p/.18))*-120;grup(q[0],q[1]+d,0,1,()=>{po([[-15,-34],[15,-34],[0,0]],MER);da(0,-46,24,MER);da(0,-46,9,KREM)})}});
 const c_=1-eio((t-TE+.1)/.3);etiket('AVRUPA',235,560,asma((t-AV)/.26,.8)*c_*(t<TE+.3));etiket('AMERİKA',845,560,asma((t-AM)/.26,.8)*c_*(t<TE+.3));etiket('bazı ülkelerde',845,632,asma((t-kb('s2',7))/.26,.8)*c_*(t<TE+.3),HAR,LAC,34)}
// ---------- 3: 93 örnek, 15'i (yüzde 16) pozitif
const OR=[];[19,18,19,18,19].forEach((n,r)=>{for(let i=0;i<n;i++)OR.push([540+(i-(n-1)/2)*50,440+r*56])});
const POZ=new Set(OR.map((p,i)=>[rnd(i*7+13),i]).sort((a,b)=>a[0]-b[0]).slice(0,15).map(q=>q[1]));
function Cc(t){di(-200,-100,1500,1200,'#DCE4FA');for(let i=0;i<9;i++)di(-100+i*160,-100,3,1200,'#CBD5F3');
 rr(34,392,1024,332,26,'rgba(43,36,86,.20)');rr(28,382,1024,332,26,'#FFFFFF');rr(42,396,996,304,18,'#C6CEEE');
 const a93=kb('s3',4),pz=kb('s3',6),sx=mix(-60,1140,eio((t-pz+.12)/1.05));
 OR.forEach(([a,b],i)=>{const g=asma((t-a93+.35-(a/1080)*.45)/.24,.9),poz=POZ.has(i)&&sx>a;da(a,b,19,'#A9B4DE');if(g<=0)return;const l=(sx-a)/900,z=poz?1+.32*Math.max(0,1-l*2.2)*eo(l*9):1;grup(a,b,0,g*z,()=>{da(2,4,21,'rgba(43,36,86,.25)');da(0,0,21,poz?MER:TUR);da(0,0,14,poz?'#FF7A66':'#3FC0AE');da(-5,-6,4,'rgba(255,255,255,.75)')})});
 if(sx>-40&&sx<1120){x.fillStyle=lg(sx-110,0,sx,0,[0,'rgba(255,210,90,0)'],[1,'rgba(255,210,90,.55)']);x.fillRect(sx-110,382,110,332);rr(sx-6,368,12,360,6,HAR)}
 const e=asma((t-a93)/.28,.8);if(e>0)grup(245,790,0,e,()=>{met('93',-88,2,104,LAC);met('örnek',72,8,54,MOR,800)});
 const f=asma((t-pz-.2)/.3,.9);if(f>0)grup(740,790,0,f,()=>{rr(-270,-54,540,106,20,MER);met('%16',-150,4,92,KREM);met('koronavirüs',96,4,48,KREM,800)})}
// ---------- 4: Bakanlık ve açık okul
function Dd(t){gok('#7FA8E6','#FBE0C4');isik(760,560,420,'255,244,205',.5);tepe(2,'#B4BCE6',700,56);zemin();
 const s=eo((t-kb('s4',0)+.35)/.5);grup(262,YR+(1-s)*330,0,1,()=>{direk(0,-318,'#6B6390');bayrak(6,-314,96,64,'tr',t);x.fillStyle='rgba(43,36,86,.22)';x.beginPath();x.ellipse(0,4,232,12,0,0,7);x.fill();po([[-212,-186],[212,-186],[0,-252]],KREM);po([[-150,-194],[150,-194],[0,-240]],'#E3DCEB');di(-206,-186,412,46,LAC);met('SAĞLIK BAKANLIĞI',0,-161,33,KREM);di(-194,-140,388,140,'#D8D0E8');for(let i=0;i<6;i++)rr(-188+i*67,-134,40,126,5,KREM);rr(-32,-104,64,104,6,TUR);di(-216,-14,432,16,'#C3B9DB')});
 const b=asma((t-kb('s4',2)+.06)/.3,.9);if(b>0)grup(300,460,0,b,()=>{po([[-150,40],[-84,40],[-160,96]],'#fff');rr(-236,-56,440,108,30,'#fff');met('"Salgın yok"',-16,2,64,LAC)});
 const s2=eo((t-kb('s4',5)+.25)/.45);grup(790,YR+(1-s2)*320,0,.66,()=>okul(t,{duvar:'#F0A99A',cati:'#5A4AA0',kapi:s2,pan:0}));
 // karar kağıdı ve damga
 const l=t-kb('s4',5)+.1,k=asma(l/.32,.8),d=t-kb('s4',8);if(k>0)grup(796,486+son_(d,26,7)*8,-.03+son_(l-.2,9,5)*.05,k,()=>{rr(-196,-82,410,176,10,'rgba(43,36,86,.25)');rr(-205,-90,410,176,10,'#fff');di(-205,-90,410,14,HAR);met('Tatil kararı',0,-44,48,LAC,800);const e=1-eo((d+.12)/.14);if(d>-.12)grup(0,30,-.07,1+e*1.6,()=>{x.globalAlpha=cl((d+.12)*12);rr(-108,-40,216,78,12,null,MER,9);met('YOK',0,3,68,MER);x.globalAlpha=1})})}
// ---------- 5: İtalya, hastane ve sayaç
const S9=kb('s5',4)+.35;
function rakam(px,py,v,i){const n=Math.floor(v),q=v-n,h=196,w=138;const yuz=(m)=>{rr(-w/2,-h/2,w,h,16,LAC);met(m,0,8,176,KREM)};grup(px,py,0,1,()=>{rr(-w/2+6,-h/2+9,w,h,16,'rgba(43,36,86,.3)');yuz(String((n+1)%10));kirp_(()=>x.rect(-w,0,2*w,h),()=>yuz(String(n%10)));if(q>0){const y=Math.cos(q*3.1416);x.save();x.scale(1,Math.abs(y)<.02?.02:Math.abs(y));if(y>0)kirp_(()=>x.rect(-w,-h,2*w,h),()=>yuz(String(n%10)));else kirp_(()=>x.rect(-w,0,2*w,h),()=>yuz(String((n+1)%10)));x.restore()}else yuz(String(n%10));di(-w/2,-3,w,6,'#17123A')})}
function Ee(t){gok('#6E8FD8','#F9D9B8');tepe(5,'#AEB2E0',690,80);zemin();
 grup(262,YR,0,1,()=>{direk(236,-420);bayrak(243,-412,138,92,'it',t);x.fillStyle='rgba(43,36,86,.22)';x.beginPath();x.ellipse(0,4,232,13,0,0,7);x.fill();di(-205,-300,410,300,'#FBF7FF');di(120,-300,85,300,'#E6E0F2');rr(-220,-318,440,26,6,TUR);rr(-54,-402,108,92,14,TUR);rr(-11,-388,22,64,4,'#fff');rr(-32,-367,64,22,4,'#fff');
  for(let i=0;i<12;i++){const a=-168+(i%4)*96,b=-268+Math.floor(i/4)*70,y=cl((t-kb('s5',1)-[5,2,9,0,7,11,3,8,1,10,4,6][i]*.13)/.2);rr(a,b,50,46,5,rk('#9FA8D6','#FFD36B',y))}
  rr(-52,-54,104,54,6,LAC);rr(-46,-48,44,48,3,'#BFE3F0');rr(2,-48,44,48,3,'#BFE3F0')});
 isik(800,640,360,'255,246,215',.55);
 const a=asma((t-kb('s5',1)+.15)/.35,.7);if(a>0)grup(800,646,0,a,()=>{const u=1-eo((t-kb('s5',1)+.1)/(S9-kb('s5',1)+.1));[8,9,9].forEach((v,i)=>{let z=v-u*[8,19,39][i]+40;if(z-Math.floor(z)>.995)z=Math.round(z);if(u<=0)z=v;rakam((i-1)*152,0,z,i)});met('hastanedeki Kovid hastası',0,140,37,LAC,800)});
 const y=eo((t-kb('s5',5)+.05)/.35);if(y>0)grup(800,462+(1-y)*46,0,y,()=>po([[0,-26],[44,22],[17,22],[17,44],[-17,44],[-17,22],[-44,22]],MER))}
// ---------- 6: "?" bayrağı döner; iki okul
const BG=kb('s6',1),VA=kb('s6',2),KG=kb('s6',7),TA=kb('s6',10);
function kart(px,py,w,b,a,e){if(e<=0)return;grup(px,py,0,e,()=>{rr(-w/2+5,-50+7,w,104,16,'rgba(43,36,86,.28)');rr(-w/2,-50,w,104,16,LAC);let p=46;while(cizgi(b,p)>w-34)p--;met(b,0,-20,p,KREM);p=34;while(cizgi(a,p)>w-30)p--;met(a,0,25,p,HAR,800)})}
function Ff(t){gok('#8FA6E0','#F6CFC0');isik(300,520,460,'255,240,205',.5);
 const g=eio((t-KG+.36)/.5),z=eio((t-TA+.3)/.5);     // g: ikinci okula kayış, z: geri çekilip ikisini gösterme
 const kx1=mix(mix(420,-760,g),212,z),kx2=mix(mix(1650,420,g),752,z),s=mix(1,.57,z);
 tepe(1,'#B9B2DC',690,70);x.save();x.translate(mix(mix(1100,0,g),300,z),0);po([[-60,YR],[120,560],[230,660],[420,470],[600,650],[760,540],[1010,YR]],'#8F87C4');po([[72,625],[120,560],[178,613],[150,634],[122,612],[100,640]],'#fff');po([[342,547],[420,470],[498,548],[462,572],[424,540],[384,580]],'#fff');po([[700,580],[760,540],[806,592],[776,604],[752,588]],'#fff');x.restore();
 zemin();cam(mix(1000,1060,z)-1205*g*(1-z),mix(1,.6,z));
 const d=t-BG+.05,f=d<0?1:Math.max(.02,Math.abs(Math.cos(cl(d/.36)*3.1416))),zl=q=>Math.sin(t*11)*.4*Math.exp(-Math.max(0,t-q)*1.6);
 grup(kx1,YR,0,s,()=>okul(t,{bw:195,zil:zl(kb('s6',0)),pan:1,yazi:z>.5?'TATİL':'OKULLAR TATİL!',yp:z>.5?92:68,kapi:1,bay:d>.18?'bg':'soru',don:f}));
 const h=eo((t-TA+.02)/.3);grup(kx2,YR,0,s,()=>okul(t,{duvar:'#9CCFC4',cati:'#C8622F',zil:zl(TA),pan:h,sal:son_(t-TA-.25,11,4)*.03,yazi:'TATİL',yp:92,kapi:cl((t-TA)/.3),bay:'kg',don:mix(.05,1,asma((t-KG-.02)/.3,.8))}));
 kar(t,34);
 const w1=mix(620,466,z);kart(mix(mix(445,-760,g),293,z),mix(792,555-85,z),w1,'VARNA, BULGARİSTAN','21-23 Aralık · grip ve Kovid',asma((t-VA+.05)/.3,.8));kart(mix(445,787,z),mix(792,470,z),mix(560,466,z),'KIRGIZİSTAN','22-31 Aralık · grip',asma((t-KG-.12)/.3,.8))}
// ---------- 7: kapanış, yazı tahtası
function kapanis(t){const l=t-kb('s7',0)+.26;if(l<=0)return;x.save();x.beginPath();x.arc(540,BOL,eio(l/.42)*1250,0,7);x.clip();di(0,0,W,BOL,'#B66A35');rr(34,352,1012,570,10,'#24584F');po([[34,922],[520,352],[760,352],[280,922]],'rgba(255,255,255,.05)');
 const e=asma((l-.14)/.3,.8);if(e>0)grup(540,650,-.015,e,()=>{met('Takip et',0,-120,176,KREM);rr(-370,6,740,132,22,MER);met('@sabahabertr',0,75,90,KREM)});
 const u=eio((l-.45)/.45);if(u>0){x.lineCap='round';x.beginPath();for(let i=0;i<=40*u;i++){const a=250+i*14.5,b=618+Math.sin(i*.5)*5;i?x.lineTo(a,b):x.moveTo(a,b)}x.lineWidth=9;x.strokeStyle=HAR;x.stroke();x.lineCap='butt'}x.restore()}
// ---------- kamera
function sahne(t){
 if(t<G2+.6){const z=eio((t-G2)/.58),hz=1+.035*eio(t/2.2),s=hz*Math.pow(10/hz,z),wx=420-140,wy=YR-150+PH/2;     // pencereden içeri
  x.save();const ox=mix(540,540,z),oy=mix(620,492.5,z),fx=mix(540,wx,eo(z*1.25)),fy=mix(620,wy,eo(z*1.25));x.translate(ox,oy);x.scale(s,s);x.translate(-fx,-fy);A(t);x.restore();if(z>.985)B(t)}
 else if(t<G3+.55){const l=t-TRP+.05,zm=1+.16*eio(l/.5);x.save();x.translate(540,600);x.scale(zm,zm);x.translate(-540,-600);B(t);x.restore();const q=eio((t-G3)/.5);if(q>0){const p=izd(35,39,33,34,172);kirp_(()=>x.arc(540+p[0],628+p[1]-46,q*900,0,7),()=>Cc(t))}}
 else if(t<G5){const k=eio((t-G4)/.55)*BOL;if(k<BOL-1){x.save();x.translate(0,-k);Cc(t);x.restore()}if(k>0)kirp_(()=>x.rect(0,BOL-k,W,BOL),()=>{x.translate(0,BOL-k);Dd(t)})}
 else{const q=t<G6?eio((t-G5)/.5)*1080:1080+eio((t-G6)/.5)*1080;[Dd,Ee,Ff].forEach((f,i)=>{const a=i*1080-q;if(Math.abs(a)<1080)kirp_(()=>x.rect(a,0,1080,BOL),()=>{x.translate(a,0);f(t)})})}
 kapanis(t)}
var SAHNE={kategori:'DÜNYA',kaynak:'AA, TRT Haber, Habertürk (DSÖ raporu)',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'yesil',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','saskin'],[kb('s1',2)-.1,'ikiEl','merak'],[kb('s2',0),'dinlen','anlat'],[kb('s2',4),'yukari','yukari'],[kb('s2',9),'dinlen','ciddi'],[kb('s3',0),'dinlen','anlat'],[kb('s3',4),'yukariSol','yukariSol'],[kb('s3',7),'dinlen','ciddi'],
  [kb('s4',2),'anlat','anlat'],[kb('s4',5),'dinlen','ciddi'],[kb('s5',0),'dinlen','anlat'],[kb('s5',2),'anlatSol','ciddi'],[kb('s6',0)-.1,'dinlen','merak'],[kb('s6',1),'bir','yukari'],[kb('s6',5),'dinlen','anlat'],[kb('s6',7),'iki','anlat'],[kb('s6',10),'dinlen','ciddi'],[kb('s7',0),'onay','sicak']])};
