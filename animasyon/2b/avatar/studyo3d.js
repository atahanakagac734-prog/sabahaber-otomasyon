// studyo3d.js - 2B spikeri 3D çizilmiş stüdyoya oturtur, stüdyonun ışığını ve gölgesini verir. avatar.js'ten sonra yüklenir; STUDYO3D={aksam,gece} stüdyo resimlerinin data adresleridir (uret.py ekler).
// Çizim avatar.js'in kendisidir, ayrıntı eklenmez: yarı gerçekçi yüz iki kez denendi, Atahan ikisinde de istemedi (24 Aralık "uncanny", 27 Aralık 2026 "çok yanlış hissettiriyor").
// Stüdyo tek kez 3D çizilir (animasyon/3d/avatar/cek.js, "bos"), burada hazır resim olarak kullanılır.
const S3={im:Object.fromEntries(Object.keys(STUDYO3D).map(k=>[k,new Image()])),arka:1743,on:1857,kay:40,h:935};for(const k in S3.im)S3.im[k].src=STUDYO3D[k];const S3G=()=>SAHNE.vakit=='gece';   // arka/on: masa üstünün kenarları, kay: spikerin aşağı kayması
const tuval=(w,h)=>{const k=document.createElement('canvas');k.width=w;k.height=h;return k};
const KA=tuval(W,S3.h),KP=tuval(W,S3.h),KY=tuval(W,S3.h),KQ=tuval(W/2,Math.ceil(S3.h/2)),OZ=c;
const katman=(k,f,sil=1)=>{const a=x;x=k.getContext('2d');x.save();if(sil)x.clearRect(0,0,k.width,k.height);f();x.restore();x=a};
// P'nin siluetini kaydırıp bulanıklaştırarak kenar tonu üretir: ters=1 siluetin DIŞINDA kalan yer boyanır
const ton=(dx,dy,b,r,ters=1)=>katman(KQ,()=>{const w=KQ.width,h=KQ.height;if(ters){x.fillStyle=r;x.fillRect(0,0,w,h);x.globalCompositeOperation='destination-out'}x.filter=`blur(${b/2}px)`;x.drawImage(KP,dx/2,dy/2,w,h);x.filter='none';if(!ters){x.globalCompositeOperation='source-in';x.fillStyle=r;x.fillRect(0,0,w,h)}x.globalCompositeOperation='source-over'});
const desen=(w,h,f)=>{const k=tuval(w,h),a=x;x=k.getContext('2d');f();x=a;return k};
// bir parça: f düz renkle çizer; hacim = kenar tonu genişliği, golge = altındakine düşen gölge
function parca(f,{hacim=16,koyu='rgba(60,18,40,.62)',acik='rgba(255,226,170,.50)',golge=12,doku=null,son=null,yok=null}={}){
 const sil=()=>{if(yok)katman(KQ,()=>{x.globalCompositeOperation='destination-out';x.scale(.5,.5);x.translate(0,-BOL);isikli(yok[0],yok[1],yok[2],yok[2],'rgba(0,0,0,1)');isikli(yok[0],yok[1],yok[2],yok[2],'rgba(0,0,0,1)')},0)};
 katman(KP,()=>{x.translate(0,-BOL);x.save();f();x.restore();x.globalCompositeOperation='source-atop';if(doku){x.fillStyle=x.createPattern(doku,'repeat');x.fillRect(0,BOL,W,S3.h)}if(son)son()});
 ton(-hacim*.8,-hacim*.7,hacim*1.25,koyu);sil();katman(KP,()=>{x.globalCompositeOperation='source-atop';x.drawImage(KQ,0,0,W,S3.h)},0);
 ton(hacim*.55,hacim*.6,hacim*.8,acik);sil();katman(KP,()=>{x.globalCompositeOperation='source-atop';x.drawImage(KQ,0,0,W,S3.h)},0);
 if(golge){ton(golge*.55,golge,golge*1.3,'rgba(35,8,26,.62)',0);sil();katman(KA,()=>{x.globalCompositeOperation='source-atop';x.drawImage(KQ,0,0,W,S3.h)},0)}
 katman(KA,()=>x.drawImage(KP,0,0),0)}
const isikli=(a,b,r1,r2,k)=>{x.save();x.translate(a,b);x.scale(1,r2/r1);const g=x.createRadialGradient(0,0,0,0,0,r1);g.addColorStop(0,k);g.addColorStop(1,k.replace(/[\d.]+\)$/,'0)'));x.fillStyle=g;x.fillRect(-r1,-r1,2*r1,2*r1);x.restore()};
const elAsil=el,YUMUSAK={hacim:14,koyu:'rgba(50,14,44,.26)',acik:'rgba(255,226,170,.22)'};
function kol2(yon,cx,cy,H,tel){const yr=()=>x.translate(0,S3.kay);
 parca(()=>{yr();tel?tel(H[0],H[1],H[2]):el(H[0],H[1],H[2],H.slice(3),yon<0?-1:1,1.2)},{...YUMUSAK,golge:9});
 parca(()=>{yr();el=()=>{};kol(yon,cx,cy,H);el=elAsil},{...YUMUSAK,yok:[cx+yon*172,cy+100+S3.kay,105],golge:10})}
// ---------- havada süzülen toz
function toz(t,on){x.save();x.globalCompositeOperation='lighter';for(let i=0;i<(on?9:46);i++){const j=i+(on?400:0),a=(rnd(j)*W+t*(6+rnd(j+1)*12)+22*Math.sin(t*.5+j))%W,b=BOL+60+((rnd(j+2)*820-t*(5+rnd(j+3)*9))%820+820)%820,g=(on?.10:.34)*(.45+.55*Math.sin(t*(.8+rnd(j+4))+j*2))*cl(1.25-a/800,.3,1);if(b>S3.on)continue;{const q=on?20+rnd(j)*14:2.5+rnd(j)*4;isikli(a,b,q,q,`rgba(255,205,140,${Math.max(0,g).toFixed(3)})`)}}x.restore()}
sunucu=function(t){const S=SAHNE.sunucu,m=agizAl(t),e=agizAl(t-.06)[4],eg=(agizAl(t-.12)[4]+agizAl(t)[4]+agizAl(t+.1)[4])/3,b=durus(S.bas,t),bo=durus(S.bas,t-.1);
 const nef=Math.sin(t*1.9)*2.5,sal=Math.sin(t*.9)*.35+Math.sin(t*1.7+1)*.2,cx=540+b[0]*10+sal*3,cy=1438+nef-eg*4;
 let ki=0;for(const k of KIRP){const l=t-k;if(l>0&&l<.2)ki=l<.07?eo(l/.07):1-eio((l-.07)/.13)}
 x.drawImage(S3G()?S3.im.gece:S3.im.aksam,0,BOL,W,S3.h);
 // hacimli ışık: şeritten odaya yayılan huzme
 x.save();x.globalCompositeOperation='lighter';x.fillStyle=lg(236,0,760,0,[0,'rgba(255,160,80,.20)'],[1,'rgba(255,150,90,0)']);x.fillRect(236,BOL,560,S3.arka-BOL);x.restore();toz(t,0);
 katman(KA,()=>{});parca(()=>{x.translate(0,S3.kay);govde(cx,cy)},{...YUMUSAK,golge:0});
 parca(()=>{x.translate(cx+b[0]*8,cy-20+eg*3+S3.kay);x.rotate(b[2]+sal*.012+b[0]*.035);x.scale(.95,.95);bas({yaw:b[0]+sal*.1,pit:b[1]-(e-.5)*.16+Math.sin(t*2.3)*.04,kas:b[3]+cl(eg-.6)*.5,gul:b[4],bak:[b[5],b[6]],cat:b[7],kirp:ki,sac:(bo[0]-b[0])*1.4+(bo[1]-b[1])*.6+sal*.12},m)},{...YUMUSAK,golge:14});
 katman(KA,()=>x.clearRect(0,S3.arka+3-BOL,W,300),0);   // gövde masanın arkasında kalır
 // masadan alınan telefon (SAHNE.telefon)
 const T=SAHNE.telefon;let tel=null;if(T){if(t>=T.al&&t<T.birak)tel=(a,b,r)=>telefonlu(a,b,r,eio((1700-b)/70),t);else katman(KA,()=>{x.translate(0,S3.kay-BOL);rr(T.x-74,1702,148,20,8,'#0D1828');rr(T.x-66,1702,132,4,3,'#6D7F95')},0)}
 kol2(-1,cx,cy,[...durus(S.sol,t)],tel);kol2(1,cx,cy,[...durus(S.sag,t)]);
 // kenar ışığı: solda şeridin sıcağı, sağda pencerenin pembesi
 katman(KY,()=>{x.drawImage(KA,0,0);x.globalCompositeOperation='source-in';x.fillStyle=lg(290,0,850,0,[0,'rgba(255,206,130,.95)'],[.42,'rgba(255,206,130,.25)'],[.55,S3G()?'rgba(150,180,255,.22)':'rgba(255,140,170,.25)'],[1,S3G()?'rgba(150,185,255,.55)':'rgba(255,150,180,.6)']);x.fillRect(0,0,W,S3.h);x.globalCompositeOperation='destination-out';x.filter='blur(3px)';x.drawImage(KA,4,5);x.drawImage(KA,-4,5);x.filter='none'});
 x.save();x.beginPath();x.rect(0,S3.arka,W,S3.on-S3.arka);x.clip();x.save();x.globalAlpha=.24;x.filter='blur(5px)';x.translate(0,2*(S3.arka+16)-BOL);x.scale(1,-1);x.drawImage(KA,0,0);x.restore();
 x.filter='blur(13px)';x.fillStyle='rgba(12,4,4,.62)';x.beginPath();x.ellipse(cx,S3.arka+22,268,20,0,0,7);x.fill();x.filter='none';x.restore();
 x.drawImage(KA,0,BOL);x.drawImage(KY,0,BOL);
 yumusak(4,()=>{x.lineCap='round';for(let i=0;i<2;i++){x.beginPath();x.strokeStyle=`rgba(255,255,255,${.20+.1*Math.sin(t*2+i*2)})`;x.lineWidth=8;const a=86+i*26;x.moveTo(a,1690);x.bezierCurveTo(a-16+6*Math.sin(t*2+i),1662,a+16,1646,a+6*Math.sin(t*1.7+i),1614);x.stroke()}x.lineCap='butt'});toz(t,1)};
{const r=window.render;window.render=async t=>{await Promise.all(Object.values(S3.im).map(i=>i.decode()));return r(t)}}
