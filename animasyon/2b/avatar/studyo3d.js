// studyo3d.js - 2B spikeri 3D çizilmiş stüdyoya oturtur. avatar.js'ten sonra yüklenir; STUDYO3D, studyo3d.jpg'nin data adresidir.
// Stüdyo tek kez 3D çizilir (animasyon/3d/avatar/cek.js, "bos"), burada hazır resim olarak kullanılır; kare süresi 2B ile aynı kalır.
const S3={im:new Image(),arka:1743,on:1857,kay:40};S3.im.src=STUDYO3D;   // arka/on: masa üstünün arka ve ön kenarı, kay: spikerin aşağı kayması
const S3K=document.createElement('canvas'),S3Y=document.createElement('canvas');for(const k of[S3K,S3Y]){k.width=W;k.height=H}
const katman=(k,f)=>{const a=x;x=k.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);f();x=a};
sunucu=function(t){const S=SAHNE.sunucu,m=agizAl(t),e=agizAl(t-.06)[4],eg=(agizAl(t-.12)[4]+agizAl(t)[4]+agizAl(t+.1)[4])/3,b=durus(S.bas,t),bo=durus(S.bas,t-.1);
 const nef=Math.sin(t*1.9)*2.5,sal=Math.sin(t*.9)*.35+Math.sin(t*1.7+1)*.2,cx=540+b[0]*10+sal*3,cy=1438+nef-eg*4;
 let ki=0;for(const k of KIRP){const l=t-k;if(l>0&&l<.2)ki=l<.07?eo(l/.07):1-eio((l-.07)/.13)}
 x.drawImage(S3.im,0,BOL,W,H-BOL);isik(cx,1330,430,'255,190,140',.22);
 katman(S3K,()=>{x.save();x.beginPath();x.rect(0,0,W,S3.arka+3);x.clip();x.translate(0,S3.kay);govde(cx,cy);
  x.save();x.translate(cx+b[0]*8,cy-20+eg*3);x.rotate(b[2]+sal*.012+b[0]*.035);x.scale(.95,.95);bas({yaw:b[0]+sal*.1,pit:b[1]-(e-.5)*.16+Math.sin(t*2.3)*.04,kas:b[3]+cl(eg-.6)*.5,gul:b[4],bak:[b[5],b[6]],cat:b[7],kirp:ki,sac:(bo[0]-b[0])*1.4+(bo[1]-b[1])*.6+sal*.12},m);x.restore();x.restore();
  x.save();x.translate(0,S3.kay);kol(-1,cx,cy,[...durus(S.sol,t)]);kol(1,cx,cy,[...durus(S.sag,t)]);x.restore();
  // stüdyonun ışığı: soldaki şeritten sıcak, pencereden pembe kenar ışığı, masaya doğru hafif koyulma
  x.globalCompositeOperation='source-atop';x.fillStyle=lg(290,0,560,0,[0,'rgba(255,190,110,.24)'],[1,'rgba(255,190,110,0)']);x.fillRect(0,BOL,W,935);x.fillStyle=lg(560,0,850,0,[0,'rgba(120,40,120,0)'],[1,'rgba(130,50,130,.13)']);x.fillRect(0,BOL,W,935);
  x.fillStyle=lg(0,1560,0,1790,[0,'rgba(30,12,20,0)'],[1,'rgba(30,12,20,.26)']);x.fillRect(0,1560,W,300);x.globalCompositeOperation='source-over'});
 // ince kenar ışığı: gövdenin dışına taşmayan, kaydırılmış siluet farkı
 katman(S3Y,()=>{x.drawImage(S3K,0,0);x.globalCompositeOperation='source-in';x.fillStyle=lg(300,0,800,0,[0,'rgba(255,205,130,.85)'],[.45,'rgba(255,205,130,.25)'],[.55,'rgba(255,150,170,.25)'],[1,'rgba(255,150,170,.8)']);x.fillRect(0,0,W,H);x.globalCompositeOperation='destination-out';x.filter='blur(3px)';x.drawImage(S3K,4,5);x.drawImage(S3K,-4,5);x.filter='none';x.globalCompositeOperation='source-over'});
 // masadaki yansıma ve temas gölgesi
 x.save();x.beginPath();x.rect(0,S3.arka,W,S3.on-S3.arka);x.clip();x.save();x.globalAlpha=.20;x.filter='blur(5px)';x.translate(0,2*(S3.arka+16));x.scale(1,-1);x.drawImage(S3K,0,0);x.restore();
 x.filter='blur(13px)';x.fillStyle='rgba(12,4,4,.62)';x.beginPath();x.ellipse(cx,S3.arka+22,268,20,0,0,7);x.fill();x.filter='none';x.restore();
 x.drawImage(S3K,0,0);x.drawImage(S3Y,0,0);
 // fincanın buharı
 yumusak(4,()=>{x.lineCap='round';for(let i=0;i<2;i++){x.beginPath();x.strokeStyle=`rgba(255,255,255,${.20+.1*Math.sin(t*2+i*2)})`;x.lineWidth=8;const a=86+i*26;x.moveTo(a,1690);x.bezierCurveTo(a-16+6*Math.sin(t*2+i),1662,a+16,1646,a+6*Math.sin(t*1.7+i),1614);x.stroke()}x.lineCap='butt'})};
{const r=window.render;window.render=async t=>{await S3.im.decode();return r(t)}}
