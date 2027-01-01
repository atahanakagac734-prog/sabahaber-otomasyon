// sahne.js - konu seçimi için iki kare: t=0 KIZILELMA (bulut denizinin üstünde, gün doğumu), t=1 MUGEM (açık deniz, gün batımı)
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),kar_=(a,b,k)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*k):a+(b-a)*k;
const yon=(az,el)=>{az*=Math.PI/180;el*=Math.PI/180;return[Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)]};
const AY=Q.ayar||{};
var SAHNE={duzluk:[-702,-36,416,15,60],irtifa:560,camlar:[],durum(t){
 if(t<.5){const Y=M.zin(M.T(-60,560,-900),M.RY(.25)),s={t,gun:1,hizli:false};
  s.ucak=M.zin(Y,M.RX(-.10),M.RZ(AY.yat??-.35));s.isik={uSun:yon(AY.az??92,AY.el??13),uYildiz:0,uSunC:[7.2,5.3,3.9],uZen:[.045,.16,.46],uHor:[.50,.54,.64],uGlow:[1.0,.50,.26],uGnd:[.50,.47,.56]};s.poz=.80;
  s.kam={p:M.nok(Y,AY.p||[9,6,21]),h:M.nok(Y,AY.h||[.2,1.9,1.5]),f:AY.f||41,u:M.yon(M.RY(.25),[AY.rol??-.45,1,0])};s.golge={o:M.nok(Y,[0,0,0]),r:10};s.alev=.8;s.iz=[0,0,0,0];s.sis=[.00022,300,260,.8];s.bulut=AY.b||[330,80,.030,.76];s.kar=[];return s}
 const s={t,gun:.25,deniz:true,gemi:true};s.ucak=M.zin(M.T(...(AY.u||[66,47,232])),M.RY(.35),M.RX(-.12),M.RZ(.35));
 s.isik={uSun:yon(AY.az??-124,AY.el??19),uYildiz:0,uSunC:[6.6,4.9,3.5],uZen:[.04,.13,.34],uHor:[.25,.31,.41],uGlow:[.95,.45,.2],uGnd:[.05,.08,.11]};s.poz=1;
 s.kam={p:AY.p||[78,92,318],h:AY.h||[-5,36,30],f:AY.f||44};s.golge={o:[0,10,10],r:175,u:260,k:6};s.alev=1;s.iz=[0,0,0,0];s.sis=[.00016,40,160,.8];s.bulut=[0,1,0,0];s.kar=[];return s}};
