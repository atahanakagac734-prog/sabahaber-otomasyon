// studyo3d.js - 2B spikerin ışıklı, dokulu hali ve 3D çizilmiş stüdyo. avatar.js'ten sonra yüklenir; STUDYO3D, studyo3d.jpg'nin data adresidir.
// Yüz aynı kişidir ve çizim kalır (gerçekçi yüze dönülmez). Her parça ayrı katmana çizilir, stüdyo ışığına göre gölgelenir ve altındakine gölge düşürür.
// Stüdyo tek kez 3D çizilir (animasyon/3d/avatar/cek.js, "bos"), burada hazır resim olarak kullanılır.
const S3={im:new Image(),arka:1743,on:1857,kay:40,h:935};S3.im.src=STUDYO3D;   // arka/on: masa üstünün kenarları, kay: spikerin aşağı kayması
const tuval=(w,h)=>{const k=document.createElement('canvas');k.width=w;k.height=h;return k};
const KA=tuval(W,S3.h),KP=tuval(W,S3.h),KY=tuval(W,S3.h),KQ=tuval(W/2,Math.ceil(S3.h/2)),OZ=c;
const katman=(k,f,sil=1)=>{const a=x;x=k.getContext('2d');x.save();if(sil)x.clearRect(0,0,k.width,k.height);f();x.restore();x=a};
// P'nin siluetini kaydırıp bulanıklaştırarak kenar tonu üretir: ters=1 siluetin DIŞINDA kalan yer boyanır
const ton=(dx,dy,b,r,ters=1)=>katman(KQ,()=>{const w=KQ.width,h=KQ.height;if(ters){x.fillStyle=r;x.fillRect(0,0,w,h);x.globalCompositeOperation='destination-out'}x.filter=`blur(${b/2}px)`;x.drawImage(KP,dx/2,dy/2,w,h);x.filter='none';if(!ters){x.globalCompositeOperation='source-in';x.fillStyle=r;x.fillRect(0,0,w,h)}x.globalCompositeOperation='source-over'});
const desen=(w,h,f)=>{const k=tuval(w,h),a=x;x=k.getContext('2d');f();x=a;return k};
const KUMAS=desen(8,8,()=>{x.lineWidth=1.5;for(const[r,o]of[['rgba(255,255,255,.07)',0],['rgba(0,20,25,.10)',2]]){x.strokeStyle=r;for(let i=-8;i<=16;i+=4){x.beginPath();x.moveTo(i+o,8);x.lineTo(i+o+8,0);x.stroke()}}});
// bir parça: f düz renkle çizer; hacim = kenar tonu genişliği, golge = altındakine düşen gölge
function parca(f,{hacim=16,koyu='rgba(60,18,40,.62)',acik='rgba(255,226,170,.50)',golge=12,doku=null,son=null,yok=null}={}){
 const sil=()=>{if(yok)katman(KQ,()=>{x.globalCompositeOperation='destination-out';x.scale(.5,.5);x.translate(0,-BOL);isikli(yok[0],yok[1],yok[2],yok[2],'rgba(0,0,0,1)');isikli(yok[0],yok[1],yok[2],yok[2],'rgba(0,0,0,1)')},0)};
 katman(KP,()=>{x.translate(0,-BOL);x.save();f();x.restore();x.globalCompositeOperation='source-atop';if(doku){x.fillStyle=x.createPattern(doku,'repeat');x.fillRect(0,BOL,W,S3.h)}if(son)son()});
 ton(-hacim*.8,-hacim*.7,hacim*1.25,koyu);sil();katman(KP,()=>{x.globalCompositeOperation='source-atop';x.drawImage(KQ,0,0,W,S3.h)},0);
 ton(hacim*.55,hacim*.6,hacim*.8,acik);sil();katman(KP,()=>{x.globalCompositeOperation='source-atop';x.drawImage(KQ,0,0,W,S3.h)},0);
 if(golge){ton(golge*.55,golge,golge*1.3,'rgba(35,8,26,.62)',0);sil();katman(KA,()=>{x.globalCompositeOperation='source-atop';x.drawImage(KQ,0,0,W,S3.h)},0)}
 katman(KA,()=>x.drawImage(KP,0,0),0)}
const kil=(a,b,u,l,w,r,eg=.15)=>{x.strokeStyle=r;x.lineWidth=w;x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+Math.cos(u)*l*.5,b+Math.sin(u)*l*.5,a+Math.cos(u+eg)*l,b+Math.sin(u+eg)*l);x.stroke()};
const isikli=(a,b,r1,r2,k)=>{x.save();x.translate(a,b);x.scale(1,r2/r1);const g=x.createRadialGradient(0,0,0,0,0,r1);g.addColorStop(0,k);g.addColorStop(1,k.replace(/[\d.]+\)$/,'0)'));x.fillStyle=g;x.fillRect(-r1,-r1,2*r1,2*r1);x.restore()};
const SK=['#2B181D','#38222A','#4A2E30','#5C3A36','#7E5444'],TEN2=()=>lg(-90,-330,90,20,[0,'#F3BE94'],[.5,'#E6A97F'],[1,'#D6926A']);
// ---------- baş (avatar.js'teki bas() ile aynı ölçüler)
function bas2(yr,q,m,t){const{yaw=0,pit=0,kas=0,gul=0,kirp=0,sac=0,bak=[0,0],cat=0}=q,[ac,gen,dis,dil]=m,fx=yaw*34,fy=-pit*18,cn=ac*13,hx=yaw*15,my=-56+fy+ac*4,mx=fx*1.1+hx*.1;
 const P=(f,o)=>parca(()=>{yr();x.lineCap=x.lineJoin='round';f()},{...o,son:o.son&&(()=>{x.save();yr();x.lineCap=x.lineJoin='round';o.son();x.restore()})});
 const yuzY=()=>{x.beginPath();x.moveTo(-113,-215);x.bezierCurveTo(-117,-150,-110,-100,-95+hx*.6,-50+cn*.7);x.bezierCurveTo(-86+hx*.8,-20+cn,-58+hx,12+cn,-30+hx,15+cn);x.lineTo(30+hx,15+cn);x.bezierCurveTo(58+hx,12+cn,86+hx*.8,-20+cn,95+hx*.6,-50+cn*.7);x.bezierCurveTo(110,-100,117,-150,113,-215);x.bezierCurveTo(108,-335,-108,-335,-113,-215)};
 // kulaklar
 P(()=>{for(const s of[-1,1]){const ex=s*117-yaw*19;x.fillStyle='#E3A279';x.beginPath();x.ellipse(ex,-158+fy*.3,19,34,s*.14,0,7);x.fill()}},{hacim:8,golge:6,son:()=>{for(const s of[-1,1]){const ex=s*117-yaw*19,ey=-158+fy*.3;x.strokeStyle='rgba(150,70,48,.75)';x.lineWidth=4;x.beginPath();x.ellipse(ex+s*2,ey-2,10,22,s*.14,s>0?-2.4:-3.6,s>0?1:.0+.1);x.stroke();isikli(ex-s*3,ey+6,11,16,'rgba(150,62,44,.55)')}}});
 // yan saç: yukarıdan aşağı kısalan teller
 P(()=>{x.fillStyle=SK[1];x.beginPath();x.ellipse(-yaw*10,-238,120,96,0,0,7);x.fill()},{hacim:14,golge:0,son:()=>{for(let i=0;i<160;i++){const s=i%2?1:-1;kil(s*(98+rnd(i)*24)-yaw*10,-300+rnd(i+300)*130,1.57+s*.12,9+rnd(i+7)*8,1.6,SK[1+(rnd(i+90)*3|0)])}}});
 // yüz
 P(()=>{yuzY();x.fillStyle=TEN2();x.fill()},{hacim:24,golge:16,koyu:'rgba(150,50,45,.50)',son:()=>{
  isikli(-34+fx*.6,-262+fy*.4,92,46,'rgba(255,236,200,.42)');isikli(-66+fx*.8,-116+fy,40,28,'rgba(255,225,190,.38)');
  for(const s of[-1,1])isikli(s*68+fx*.8,-112+fy,40,28,'rgba(224,92,72,.30)');isikli(fx*1.3,-108+fy,24,18,'rgba(224,92,72,.22)');
  for(const s of[-1,1])isikli(s*49+fx,-172+fy,42,30,'rgba(150,66,58,.26)');
  // burun: yumuşak yan gölge, sırtında ışık
  const nx=fx*1.35,ny=-110+fy;yumusak(3.2,()=>{x.fillStyle='rgba(160,70,48,.62)';x.beginPath();x.moveTo(fx*1.05+9,-176+fy);x.lineTo(nx+20,ny);x.quadraticCurveTo(nx+21,ny+13,nx+7,ny+13);x.lineTo(nx-14,ny+11);x.quadraticCurveTo(nx+2,ny+5,nx+5,ny-6);x.closePath();x.fill()});
  yumusak(2.5,()=>{x.strokeStyle='rgba(255,238,210,.62)';x.lineWidth=6;x.beginPath();x.moveTo(fx*1.05-1,-168+fy);x.lineTo(nx-1,ny-16);x.stroke();da(nx-3,ny-5,6.5,'rgba(255,240,215,.75)')});
  yumusak(1,()=>{x.fillStyle='rgba(96,34,28,.72)';for(const s of[-1,1]){x.beginPath();x.ellipse(nx+s*9,ny+9,5.2,2.6,s*-.25,0,7);x.fill()}});x.strokeStyle='rgba(150,66,46,.55)';x.lineWidth=2.6;for(const s of[-1,1]){x.beginPath();x.arc(nx+s*15,ny+2,8,s>0?-1:2.0,s>0?1.1:4.1);x.stroke()}}});
 // sakal: kıl kıl, bıyıkla birleşir
 const kay=(y)=>y+cn*cl((y+95)/90);
 P(()=>{x.save();yuzY();x.clip();x.fillStyle=lg(0,-240,0,20,[0,SK[1]],[.35,SK[2]],[1,SK[0]]);x.beginPath();x.moveTo(-124,-290);x.lineTo(-96+fx*.1,-272);x.quadraticCurveTo(-92+fx*.12,-226,-102+fx*.15,-190);x.bezierCurveTo(-101+fx*.2,-128,-92+fx*.4,-92+fy*.5,-66+fx*.8,-74+fy);x.bezierCurveTo(-54+mx,-88+fy,-30+mx,-90+fy,mx,-83+fy);x.bezierCurveTo(30+mx,-90+fy,54+mx,-88+fy,66+fx*.8,-74+fy);x.bezierCurveTo(92+fx*.4,-92+fy*.5,101+fx*.2,-128,102+fx*.15,-190);x.quadraticCurveTo(96+fx*.12,-226,98+fx*.1,-272);x.lineTo(124,-290);x.lineTo(124,60);x.lineTo(-124,60);x.fill();x.restore();
   // kenardan taşan ince teller
   for(let i=0;i<=150;i++){const u=i/150*2-1,a=u*92+hx*(1-Math.abs(u)*.4),b=kay(Math.abs(u)<.4?10:10-62*((Math.abs(u)-.4)/.6)**1.5);kil(a,b,1.57-u*.75,3+rnd(i)*6,1.7,SK[i%3],-u*.2)}
   for(let i=0;i<70;i++){const u=rnd(i+40)*2-1;kil(u*60+mx,-78+fy+5*Math.abs(u),-1.57+u*.5+(rnd(i)-.5)*.5,8+rnd(i+41)*4,1.4,SK[1+i%2],0)}
   x.globalCompositeOperation='destination-out';x.beginPath();x.ellipse(mx,my+4+ac*13,mix(43,48,cl(gen)),18+ac*20,0,0,7);x.fill();x.globalCompositeOperation='source-over';x.fillStyle=SK[1];x.beginPath();x.ellipse(mx,my+27+ac*37,12,10,0,0,7);x.fill()},
  {hacim:15,golge:5,koyu:'rgba(18,4,14,.70)',acik:'rgba(255,170,110,.24)',son:()=>{for(let i=0;i<760;i++){const a=(rnd(i)*2-1)*108,b0=-215+rnd(i+1000)*235,b=kay(b0),z=a/108,ust=b0<-62&&Math.abs(a)<62,u=ust?(a<mx?2.35:.8):1.57-z*.35,l=10+rnd(i+50)*9,p=rnd(i+77)-(a>20?.18:0);kil(a+hx*.7,b,u,l,1.2+rnd(i+9)*1.1,p>.93?SK[4]:p>.72?SK[3]:p>.3?SK[2]:SK[0],-z*.25)}}});
 // ağız: dudak, diş ve dil ışıklı
 katman(KA,()=>{x.translate(0,-BOL);yr();x.lineJoin=x.lineCap='round';const w=(gen<0?mix(32,20,-gen):mix(32,40,gen))+gul*5*(1-cl(ac*2)*.4),h=ac*43,k_=gul*7;
  if(h<4.5){x.beginPath();x.moveTo(mx-w,my-k_*.8);x.quadraticCurveTo(mx+4,my+k_*1.2+2,mx+w,my-k_);x.lineWidth=5;x.strokeStyle='#7E2F2C';x.stroke();yumusak(1.2,()=>{x.beginPath();x.moveTo(mx-w*.6,my+9+k_*.3);x.quadraticCurveTo(mx,my+16+k_*.6,mx+w*.6,my+9+k_*.3);x.lineWidth=8;x.strokeStyle='#CB7666';x.stroke();x.lineWidth=2.5;x.strokeStyle='rgba(255,225,205,.7)';x.beginPath();x.moveTo(mx-12,my+10+k_*.5);x.lineTo(mx+6,my+11+k_*.5);x.stroke()})}
  else{const yol=()=>{x.beginPath();x.moveTo(mx-w,my-k_*.7);x.bezierCurveTo(mx-w*.6,my-h*.32-5,mx+w*.6,my-h*.32-5,mx+w,my-k_*.7);x.bezierCurveTo(mx+w*.85,my+h*.95+3,mx-w*.85,my+h*.95+3,mx-w,my-k_*.7);x.closePath()};
   yol();x.lineWidth=9;x.strokeStyle=lg(0,my-h*.4,0,my+h,[0,'#A5483F'],[1,'#D27A69']);x.stroke();x.fillStyle=lg(0,my-10,0,my+h*.9,[0,'#2E0A12'],[1,'#6B1D28']);x.fill();x.save();yol();x.clip();
   const ty=my+h*(.86-.3*dil*cl(1.4-ac));x.fillStyle=lg(0,ty-h*.4,0,ty+h*.3,[0,'#E8776E'],[1,'#B2423F']);x.beginPath();x.ellipse(mx,ty,w*.62,h*.36+3,0,0,7);x.fill();isikli(mx-7,ty-h*.2,14,5,'rgba(255,215,205,.6)');
   if(dis>.12){const d=Math.max(5,h*.2)+dis*6,y0=my-h*.32-6;x.fillStyle=lg(0,y0,0,y0+d+7,[0,'#C9BDB4'],[.45,'#FFFCF4'],[1,'#EFE6DA']);x.beginPath();x.roundRect(mx-w,y0-6,2*w,d+12,[0,0,9,9]);x.fill();x.strokeStyle='rgba(150,120,110,.28)';x.lineWidth=1.4;for(let i=-3;i<=3;i++)if(i)ciz(mx+i*10-(i>0?5:-5),y0,mx+i*10-(i>0?5:-5),y0+d+5,1.4,'rgba(150,120,110,.16)');ciz(mx,y0,mx,y0+d+5,1.6,'rgba(150,120,110,.36)')}x.restore();
   yumusak(1.2,()=>{x.strokeStyle='rgba(255,226,206,.65)';x.lineWidth=2.6;x.beginPath();x.moveTo(mx-w*.42,my+h*.74+3);x.quadraticCurveTo(mx-4,my+h*.80+4,mx+w*.22,my+h*.75+3);x.stroke()})}
  // gözler
  for(const s of[-1,1]){const k=1-.17*yaw*s,h=(17.5+3*cl(kas))*(1-kirp)-gul*1.6,al=9+gul*1.2;x.save();x.translate(s*49+fx,-166+fy);x.scale(k*s*1.06,1.06);
   const goz=()=>{x.beginPath();x.moveTo(-25,3);x.bezierCurveTo(-15,-h*1.15,10,-h*1.25,27,-3);x.bezierCurveTo(16,al,-10,al+2,-25,3);x.closePath()};
   if(h>4){goz();x.fillStyle=lg(0,-h,0,al,[0,'#D9CBC6'],[.45,'#FFFBF4'],[1,'#F1E2DA']);x.fill();x.save();goz();x.clip();isikli(-24,3,10,8,'rgba(214,96,86,.55)');
    const ix=(bak[0]*10+yaw*3)*s,iy=-3+bak[1]*7,R=13.4;da(ix,iy,R,'#2A1410');const g=x.createRadialGradient(ix,iy+4,2,ix,iy,R);g.addColorStop(0,'#C98242');g.addColorStop(.55,'#8A4E26');g.addColorStop(1,'#3E1E12');da(ix,iy,R-1.4,g);
    for(let i=0;i<30;i++){const u=i/30*6.283+rnd(i)*.15;ciz(ix+Math.cos(u)*6,iy+Math.sin(u)*6,ix+Math.cos(u)*(9.5+rnd(i+4)*2),iy+Math.sin(u)*(9.5+rnd(i+4)*2),.9,i%2?'rgba(255,196,120,.26)':'rgba(50,20,10,.22)')}
    da(ix,iy,6.1,'#0D0708');yumusak(1.6,()=>{x.fillStyle='rgba(45,14,26,.60)';x.beginPath();x.moveTo(-30,-30);x.lineTo(30,-30);x.lineTo(30,-h*.52);x.quadraticCurveTo(0,-h*.86,-30,-h*.20);x.fill()});
    x.save();x.scale(s,1);x.fillStyle='#fff';x.beginPath();x.roundRect(ix*s-7.5,iy-8,6.6,6.6,2);x.fill();da(ix*s+5,iy+5,1.8,'rgba(255,205,190,.85)');x.restore();x.restore();
    // kapak kalınlığı, kirpik ve kıvrım
    x.lineCap='round';x.beginPath();x.moveTo(-23,5);x.bezierCurveTo(-10,al+3,16,al+1,26,-2);x.lineWidth=1.8;x.strokeStyle='rgba(140,62,52,.60)';x.stroke();
    x.beginPath();x.moveTo(-25,3);x.bezierCurveTo(-15,-h*1.15-1,10,-h*1.25-1,29,-4);x.bezierCurveTo(14,-h*1.25-5.5,-14,-h*1.12-5,-25,3);x.fillStyle='#24121A';x.fill();x.lineWidth=2;x.strokeStyle='#24121A';x.stroke();for(let i=0;i<3;i++){const u=.80+i*.07,a=mix(-25,29,u),b=-h*.94*Math.sin(Math.PI*(u*.86+.12))-2;kil(a,b,-1.15+u*.5,4.5,1.5,'#24121A',.35)}
    x.beginPath();x.moveTo(-18,-h-4);x.quadraticCurveTo(4,-h*1.3-7,25,-h*.7-6);x.lineWidth=2.6;x.strokeStyle='rgba(158,78,56,.75)';x.stroke()}
   else{x.beginPath();x.moveTo(-24,2);x.quadraticCurveTo(2,11,26,0);x.lineWidth=4.5;x.lineCap='round';x.strokeStyle='#24121A';x.stroke();}
   x.restore();
   // kaş: tel tel
   x.save();x.translate(s*50+fx,-206+fy-kas*11);x.scale(k*s,1);const c1=cat*10,ky=u=>[mix(-31,38,u),(1-u)*(3+c1)-Math.sin(u*2.6)*(11+kas*1.6)+u*u*8];x.lineJoin='round';x.beginPath();x.moveTo(-30,-2+c1);x.bezierCurveTo(-12,-8+c1*.4,10,-12-kas*2,37,5);x.bezierCurveTo(14,0,-8,3+c1*.4,-29,8+c1);x.closePath();x.fillStyle='rgba(43,24,29,.86)';x.fill();
   for(let i=0;i<64;i++){const u=rnd(i+(s>0?0:200)),[a,b]=ky(u*.94);kil(a-3,b+(rnd(i+31)-.35)*9*(1-u*.7),mix(-1.15,.28,cl(u*1.7)),8+rnd(i+8)*5,1.7,SK[rnd(i+66)>.72?2:0],.25)}x.restore()}},0);
 // üst saç: hacim ve teller
 const z=sac*14,sy=()=>{x.translate(fx*.22,-fy*.25)},KI=[[-109,-234,-122,-306,-66,-344],[-88,-288,-66,-372,44+z,-394],[-54,-316,0+z,-384,86+z,-372],[-34,-306,20+z,-348,112+z*.8,-338],[4,-296,58+z*.6,-314,120,-300],[48,-284,92,-288,117,-256]];
 const tel=u=>{const f=cl(u)*(KI.length-1.001),i=f|0;return KI[i].map((v,j)=>mix(v,KI[i+1][j],f-i))};
 P(()=>{sy();x.fillStyle=lg(-60,-400,60,-250,[0,SK[2]],[.5,SK[1]],[1,SK[0]]);x.beginPath();x.moveTo(-112,-228);x.bezierCurveTo(-128,-300,-104,-340,-70+z*.3,-352);x.bezierCurveTo(-40+z,-404,60+z,-412,104+z,-372);x.bezierCurveTo(140+z*.6,-344,132,-280,113,-226);x.bezierCurveTo(108,-252,104,-268,92,-284);x.bezierCurveTo(50,-272,-10,-272,-62,-300);x.bezierCurveTo(-84,-284,-100,-262,-112,-228);x.fill()},
  {hacim:20,golge:15,koyu:'rgba(16,4,16,.66)',acik:'rgba(255,170,110,.30)',son:()=>{sy();for(let i=0;i<210;i++){const u=(i+rnd(i))/210,p=tel(u),j=(rnd(i+500)-.5)*9,tu=Math.sin(u*38+Math.sin(u*11)*2)*.5+.5,r=tu>.93?SK[4]:tu>.74?SK[3]:tu>.36?SK[2]:SK[0];x.globalAlpha=.55+.4*rnd(i+3);x.strokeStyle=r;x.lineWidth=1.3+rnd(i+20)*2;x.beginPath();x.moveTo(p[0]+j,p[1]+j*.4);x.quadraticCurveTo(p[2]+j,p[3]+j,p[4]+j*.5,p[5]+j);x.stroke()}x.globalAlpha=1;
   yumusak(7,()=>{x.strokeStyle='rgba(255,190,140,.20)';x.lineWidth=15;x.beginPath();x.moveTo(-62,-326);x.quadraticCurveTo(-14+z,-376,66+z,-374);x.stroke()})}})}
// ---------- gövde: gömlek, ceket, yaka ayrı parçalar
function govde2(cx,cy){const[A_,AK,AI,ME]=kiy(),yr=()=>{x.translate(cx-540,cy-1438+S3.kay)},P=(f,o={})=>parca(()=>{yr();x.lineCap=x.lineJoin='round';f()},{...o,son:o.son&&(()=>{x.save();yr();x.lineCap=x.lineJoin='round';o.son();x.restore()})});
 P(()=>{x.fillStyle='#DE9F77';x.beginPath();x.moveTo(488,1330);x.lineTo(592,1330);x.quadraticCurveTo(588,1430,606,1456);x.lineTo(541,1530);x.lineTo(474,1456);x.quadraticCurveTo(492,1430,488,1330);x.fill()},{hacim:18,golge:0,son:()=>{yumusak(6,()=>{x.fillStyle='rgba(120,42,38,.62)';x.beginPath();x.ellipse(546,1408,72,38,0,0,7);x.fill()});yumusak(2,()=>{ciz(520,1448,536,1498,3,'rgba(150,70,52,.45)');ciz(566,1448,548,1498,3,'rgba(150,70,52,.45)')})}});
 // gömlek
 P(()=>{x.fillStyle='#F4EBDC';x.beginPath();x.moveTo(486,1440);x.lineTo(541,1530);x.lineTo(596,1440);x.lineTo(640,1500);x.lineTo(610,1770);x.lineTo(470,1770);x.lineTo(440,1500);x.closePath();x.fill()},{hacim:10,golge:6,koyu:'rgba(110,80,100,.45)',son:()=>{yumusak(4,()=>{for(const[a,b,d,e]of[[512,1560,500,1700],[576,1580,590,1700],[520,1640,506,1740]])ciz(a,b,d,e,7,'rgba(140,110,125,.30)')});ciz(530,1524,530,1780,2,'rgba(150,125,115,.5)');ciz(553,1524,553,1780,2,'rgba(150,125,115,.35)');for(const y of[1572,1636,1700]){da(542.5,y+2,6.4,'rgba(90,60,70,.35)');da(541.5,y,5.8,'#E3D6C2');da(540.5,y-1,3.8,'#FBF6EC');da(540,y-.5,1,'#8d7a6c');da(543,y-.5,1,'#8d7a6c')}}});
 for(const s of[-1,1])P(()=>po([[540+s*50,1420],[540+s*70,1448],[540+s*50,1524],[540+s*4,1524],[540+s*34,1444]],'#FFFDF7'),{hacim:7,golge:7,koyu:'rgba(110,80,100,.45)',son:()=>{x.setLineDash([5,4]);ciz(540+s*62,1452,540+s*46,1514,1.3,'rgba(150,125,120,.7)');x.setLineDash([])}});
 // ceket
 P(()=>{x.fillStyle=A_;for(const s of[-1,1]){const X_=a=>540+s*a;x.beginPath();x.moveTo(X_(52),1436);x.bezierCurveTo(X_(100),1466,X_(148),1470,X_(184),1487);x.bezierCurveTo(X_(222),1502,X_(228),1540,X_(222),1590);x.lineTo(X_(208),1790);x.lineTo(X_(0),1790);x.lineTo(X_(1),1720);x.lineTo(X_(34),1600);x.closePath();x.fill()}},{hacim:26,golge:9,koyu:'rgba(6,20,36,.62)',acik:'rgba(255,232,170,.42)',doku:KUMAS,son:()=>{yumusak(7,()=>{for(const s of[-1,1]){x.lineWidth=11;x.strokeStyle='rgba(4,30,36,.38)';for(const[a,b,d,e,g,h]of[[186,1560,150,1600,128,1662],[196,1620,160,1660,120,1690],[170,1500,186,1530,190,1580]]){x.beginPath();x.moveTo(540+s*a,b);x.quadraticCurveTo(540+s*d,e,540+s*g,h);x.stroke()}}});ciz(541,1716,541,1790,2.5,'rgba(4,30,36,.6)')}});
 for(const s of[-1,1])P(()=>{x.beginPath();x.moveTo(540+s*58,1428);x.quadraticCurveTo(540+s*98,1450,540+s*120,1486);x.lineTo(540+s*94,1520);x.lineTo(540+s*118,1540);x.quadraticCurveTo(540+s*88,1652,540+s*5,1772);x.lineTo(540+s*28,1650);x.quadraticCurveTo(540+s*58,1540,540+s*58,1428);x.closePath();x.fillStyle=AI;x.fill()},{hacim:10,golge:11,koyu:'rgba(6,30,40,.58)',acik:'rgba(255,240,190,.50)',doku:KUMAS,son:()=>{x.strokeStyle=AK;x.lineWidth=2.5;x.beginPath();x.moveTo(540+s*94,1520);x.lineTo(540+s*56,1508);x.stroke();x.setLineDash([6,5]);x.lineWidth=1.5;x.strokeStyle='rgba(230,255,240,.42)';x.beginPath();x.moveTo(540+s*110,1545);x.quadraticCurveTo(540+s*82,1650,540+s*10,1755);x.stroke();x.setLineDash([])}});
 // mendil
 P(()=>po([[652,1600],[664,1572],[678,1588],[692,1568],[702,1600]],ME),{hacim:6,golge:4});P(()=>rr(646,1594,62,11,3,A_),{hacim:4,golge:4,doku:KUMAS})}
const elAsil=el;
function kol2(yon,cx,cy,H){const yr=()=>x.translate(0,S3.kay);
 parca(()=>{yr();el(H[0],H[1],H[2],H.slice(3),yon<0?-1:1,1.2)},{hacim:10,golge:12,koyu:'rgba(140,42,40,.52)',acik:'rgba(255,232,196,.50)'});
 parca(()=>{yr();el=()=>{};kol(yon,cx,cy,H);el=elAsil},{yok:[cx+yon*172,cy+100+S3.kay,105],hacim:20,golge:14,koyu:'rgba(6,20,36,.60)',acik:'rgba(255,232,170,.42)',doku:KUMAS})}
// ---------- havada süzülen toz
function toz(t,on){x.save();x.globalCompositeOperation='lighter';for(let i=0;i<(on?9:46);i++){const j=i+(on?400:0),a=(rnd(j)*W+t*(6+rnd(j+1)*12)+22*Math.sin(t*.5+j))%W,b=BOL+60+((rnd(j+2)*820-t*(5+rnd(j+3)*9))%820+820)%820,g=(on?.10:.34)*(.45+.55*Math.sin(t*(.8+rnd(j+4))+j*2))*cl(1.25-a/800,.3,1);if(b>S3.on)continue;{const q=on?20+rnd(j)*14:2.5+rnd(j)*4;isikli(a,b,q,q,`rgba(255,205,140,${Math.max(0,g).toFixed(3)})`)}}x.restore()}
sunucu=function(t){const S=SAHNE.sunucu,m=agizAl(t),e=agizAl(t-.06)[4],eg=(agizAl(t-.12)[4]+agizAl(t)[4]+agizAl(t+.1)[4])/3,b=durus(S.bas,t),bo=durus(S.bas,t-.1);
 const nef=Math.sin(t*1.9)*2.5,sal=Math.sin(t*.9)*.35+Math.sin(t*1.7+1)*.2,cx=540+b[0]*10+sal*3,cy=1438+nef-eg*4;
 let ki=0;for(const k of KIRP){const l=t-k;if(l>0&&l<.2)ki=l<.07?eo(l/.07):1-eio((l-.07)/.13)}
 x.drawImage(S3.im,0,BOL,W,S3.h);
 // hacimli ışık: şeritten odaya yayılan huzme
 x.save();x.globalCompositeOperation='lighter';x.fillStyle=lg(236,0,760,0,[0,'rgba(255,160,80,.20)'],[1,'rgba(255,150,90,0)']);x.fillRect(236,BOL,560,S3.arka-BOL);x.restore();toz(t,0);
 katman(KA,()=>{});govde2(cx,cy);
 bas2(()=>{x.translate(cx+b[0]*8,cy-20+eg*3+S3.kay);x.rotate(b[2]+sal*.012+b[0]*.035);x.scale(.95,.95)},{yaw:b[0]+sal*.1,pit:b[1]-(e-.5)*.16+Math.sin(t*2.3)*.04,kas:b[3]+cl(eg-.6)*.5,gul:b[4],bak:[b[5],b[6]],cat:b[7],kirp:ki,sac:(bo[0]-b[0])*1.4+(bo[1]-b[1])*.6+sal*.12},m,t);
 katman(KA,()=>x.clearRect(0,S3.arka+3-BOL,W,300),0);   // gövde masanın arkasında kalır
 kol2(-1,cx,cy,[...durus(S.sol,t)]);kol2(1,cx,cy,[...durus(S.sag,t)]);
 // kenar ışığı: solda şeridin sıcağı, sağda pencerenin pembesi
 katman(KY,()=>{x.drawImage(KA,0,0);x.globalCompositeOperation='source-in';x.fillStyle=lg(290,0,850,0,[0,'rgba(255,206,130,.95)'],[.42,'rgba(255,206,130,.25)'],[.55,'rgba(255,140,170,.25)'],[1,'rgba(255,150,180,.6)']);x.fillRect(0,0,W,S3.h);x.globalCompositeOperation='destination-out';x.filter='blur(3px)';x.drawImage(KA,4,5);x.drawImage(KA,-4,5);x.filter='none'});
 x.save();x.beginPath();x.rect(0,S3.arka,W,S3.on-S3.arka);x.clip();x.save();x.globalAlpha=.24;x.filter='blur(5px)';x.translate(0,2*(S3.arka+16)-BOL);x.scale(1,-1);x.drawImage(KA,0,0);x.restore();
 x.filter='blur(13px)';x.fillStyle='rgba(12,4,4,.62)';x.beginPath();x.ellipse(cx,S3.arka+22,268,20,0,0,7);x.fill();x.filter='none';x.restore();
 x.drawImage(KA,0,BOL);x.drawImage(KY,0,BOL);
 yumusak(4,()=>{x.lineCap='round';for(let i=0;i<2;i++){x.beginPath();x.strokeStyle=`rgba(255,255,255,${.20+.1*Math.sin(t*2+i*2)})`;x.lineWidth=8;const a=86+i*26;x.moveTo(a,1690);x.bezierCurveTo(a-16+6*Math.sin(t*2+i),1662,a+16,1646,a+6*Math.sin(t*1.7+i),1614);x.stroke()}x.lineCap='butt'});toz(t,1)};
{const r=window.render;window.render=async t=>{await S3.im.decode();const a=performance.now(),q=r(t);window.SURE_=performance.now()-a;return q}}
