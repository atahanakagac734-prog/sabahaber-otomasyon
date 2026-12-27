// sahne.js - "KAAN'ın füzesi yok mu?" 3D. Zamanlar seslendirmeye bağlı: kb('s3',2) = s3 cümlesinin 3. kelimesinin başı
const kb=(ad,i,o=0)=>KON.cumle.find(c=>c.ad==ad).k[i].b+o,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),eio=v=>{v=cl(v);return v*v*v*(v*(v*6-15)+10)},eo=v=>1-(1-cl(v))**3,geri=(v,m=1)=>{v=cl(v);const a=1.7*m;return 1+(a+1)*(v-1)**3+a*(v-1)**2},kar_=(a,b,k)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*k):a+(b-a)*k;
const Z={kay:kb('s2',0,-.38),holo:kb('s2',1),bos:kb('s2',3,.05),gece:kb('s3',0,-.45),tak:kb('s3',1,.0),dalga:kb('s3',3,-.05),kizil:kb('s3',4,.05),kir:kb('s3',6,.52),in:kb('s3',6,.80),ac:kb('s4',0,-.1),kapan:kb('s4',4,.40),e:kb('s5',0,-.32),f:kb('s6',0,-.30)};
const GUN={uSunC:[7.4,4.9,2.9],uZen:[.085,.20,.46],uHor:[.62,.56,.53],uGlow:[1.25,.66,.28],uGnd:[.62,.56,.56]},GECE={uSunC:[2.3,1.05,.62],uZen:[.010,.029,.078],uHor:[.095,.155,.26],uGlow:[.62,.24,.12],uGnd:[.15,.20,.29]};
const yon=(az,el)=>{az*=Math.PI/180;el*=Math.PI/180;return[Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)]};
const isik=(g,az,el)=>{const o={uSun:yon(az,el),uYildiz:(1-g)*.8};for(const k in GUN)o[k]=kar_(GECE[k],GUN[k],g);return o};
// yumuşak anahtar kare yolu (vektör)
const yol=K=>{const n=K[0][1].length,f=[...Array(n)].map((_,i)=>yum(K.map(([t,v])=>[t,v[i]])));return t=>f.map(g=>g(t))};
const PSI=.06,HIZ=135,BASL=[-60,-1500];                                                     // uçuş yönü, hız (m/sn), başlangıç
const ucus=t=>{const x=BASL[0]+Math.sin(PSI)*HIZ*t,z=BASL[1]+Math.cos(PSI)*HIZ*t;return[x,SAHNE.irtifa+Math.sin(t*1.3)*.5,z]};
const tir=(t,a)=>[Math.sin(t*37)*.6+Math.sin(t*23+1)*.4,Math.sin(t*31+2)*.6+Math.sin(t*19)*.4,0].map(v=>v*a);   // el kamerası titremesi
const kamP=yol([[0,[13,5.6,27]],[Z.kay,[17,3.2,28]],[Z.kay+.75,[7,-17,8]],[Z.bos+.2,[-4,-20,-5]],[Z.gece+.55,[-15,-15,20]],[Z.tak+.7,[-20,-12.5,27]],[Z.kir,[-18.5,-12,25]],[Z.in,[-9,-11,12]],[Z.ac+.55,[-1.5,-9.2,1.5]],[Z.kapan-.2,[1.2,-7.2,-.6]],[Z.e,[2.4,-8.2,-2]]]);
const kamH=yol([[0,[-.6,1.7,0]],[Z.kay,[0,1.2,0]],[Z.kay+.75,[0,0,-.8]],[Z.bos+.2,[0,0,-1]],[Z.gece+.55,[0,1.4,-1.5]],[Z.kir,[0,1.0,-1.8]],[Z.in,[-.5,0,-.4]],[Z.ac+.55,[0,-1,-.2]],[Z.e,[0,-1,-.4]]]);
const kamF=yum([[0,38],[Z.kay,40],[Z.kay+.75,50],[Z.bos+.2,54],[Z.gece+.55,44],[Z.kir,42],[Z.in,44],[Z.ac+.55,48],[Z.e,46]]);
const ustK=yum([[Z.kay,0],[Z.kay+.75,1],[Z.bos+.2,1],[Z.gece+.45,0],[Z.kir+.1,0],[Z.ac+.4,1],[Z.e,1]]);    // 1: ekranın üstü burun yönü (alttan bakış)
var SAHNE={duzluk:[-702,-36,416,15,60],irtifa:215,camlar:[],
 durum(t){const s={t,kar:[]};
  if(t<Z.e){const p=ucus(t),g=1-eio((t-Z.gece)/.9),yat=-.10+.16*eio((t-Z.kay)/1)-.12*eio((t-Z.gece)/1.1)+.06*eio((t-Z.in)/.8)+Math.sin(t*1.7)*.018,Y=M.mul(M.T(...p),M.RY(PSI));s.gun=g;s.hizli=(t>Z.kay&&t<Z.kay+.75)||(t>Z.gece-.05&&t<Z.gece+.6)||(t>Z.kir&&t<Z.ac+.3);
   s.ucak=M.zin(Y,M.RX(-.05-.012*Math.sin(t*1.1)),M.RZ(yat));s.isik=isik(g,kar_(118,236,1-g),kar_(5,15,g));s.poz=kar_(1.7,.86,g);
   const u=cl(ustK(t)),kp=v3.a(kamP(t),tir(t,.05)),kh=kamH(t);s.kam={p:M.nok(Y,kp),h:M.nok(Y,kh),f:kamF(t),u:v3.n(M.yon(Y,[0,1-u*.999,u]))};
   s.golge={o:M.nok(Y,[0,0,0]),r:12.5};s.alev=.75;s.iz=[5,0,0,.55];s.sis=[kar_(.00034,.00020,g),150,kar_(210,190,g),kar_(.7,1.3,g)];s.bulut=[SAHNE.irtifa-150,38,.020,.68];s.kamHiz=M.yon(Y,[0,0,HIZ*.35]);
   const ry=M.yon(Y,[3,-2,-22]);s.kar=[{n:2600,kutu:34,ruz:ry,renk:kar_([.10,.13,.18],[.55,.45,.36],g)}];
   // boş füze yerleri: kırmızı hayalet siluet, "boş" derken söner
   if(t>Z.holo-.1&&t<Z.gece+.1){s.dis=1;s.disK=()=>0;s.holo=eo((t-Z.holo+.1)/.2)*(t<Z.bos?.75+.25*Math.sin((t-Z.holo)*22):Math.max(0,1-(t-Z.bos)/.3)*(Math.sin(t*90)>-.2?1.5:.2))}
   if(t>=Z.tak){s.dis=1;s.holo=0;s.disK=i=>geri((t-Z.tak-i*.07)/.32,.9);s.kizil=eo((t-Z.kizil)/.3)*(.72+.28*Math.sin((t-Z.kizil)*17));if(t>Z.kir){s.kir=t-Z.kir+.001;s.kizil*=Math.max(0,1-s.kir*2);if(s.kir>1.5)s.dis=0}}
   // radar dalgası uçağa çarpar
   if(t>Z.dalga-.1&&t<Z.kir+.2){const d=t-Z.dalga,k=(d%.62)/.62;s.dalgaP=M.nok(Y,[-60,-70,90]);s.dalga=[95+k*62,.8,.55*Math.sin(Math.PI*cl(k))*(1-cl((t-Z.kir)/.2)),0]}
   if(s.kir>0){const k=s.kir;s.duman=[4.2+.6*k,-.6-.9*k,-2.1-3*k-9*k*k,1.0+2.0*(1-Math.exp(-k*4))];s.dumanR=[.21,2.0*Math.exp(-k*2.6)*cl(k*12),k*6,0];s.dumanC=v3.k([1,.36,.10],3.2*Math.exp(-k*9))}
   // kapaklı yuva
   const a=geri((t-Z.ac)/.75,.5)*(t>Z.ac?1:0),kp2=eio((t-Z.kapan)/.55);s.kapak=t>Z.ac?Math.max(0,a*(1-kp2)):0;if(s.kapak>.001){s.yuvaFuze=true;s.ic=[-2.2,-.42,1.85,.24*eo((t-Z.ac-.1)/.5)*(1-kp2)]}
   return s}
  if(t<Z.f){const l=t-Z.e,d=Z.f-Z.e,k=l/d,R=SAHNE.duzluk,ky=R[2];s.gun=0;s.isik=isik(0,236,5);s.poz=1.7;const m=M.zin(M.T(R[0],ky,R[1]),M.RY(.5));
   const p=[R[0]-10+l*7,ky+26.5+l*1.1,R[1]+13+l*2];s.ucak=M.zin(M.T(...p),M.RY(1.36),M.RX(-.09),M.RZ(-.42+.12*k));
   const c=[R[0]-9+l*1.1,ky+3.4+l*.35,R[1]-35+l*1.2];s.kam={p:v3.a(c,tir(t,.03)),h:[R[0]-2.5+l*.6,ky+16.2+l*.2,R[1]],f:50};s.golge={o:[R[0],ky+7,R[1]],r:21};s.agacGolge=60;s.agacYakin=130;
   const bas=M.nok(m,[0,13.05,0]),hd=v3.n(v3.s(p,bas)),az=Math.atan2(hd[0],hd[2]),sal=Math.sin(l*3.1-.9)*.5;const by=[Math.sin(az+sal)*Math.cos(.52),Math.sin(.52),Math.cos(az+sal)*Math.cos(.52)];
   s.radar={m,aci:az+sal-.5,egim:.52};s.ikaz=Math.sin(l*7)>.2?1:.08;s.huz=[.055,260,2.6,.030];s.huzP=v3.a(bas,v3.k(by,2.2));s.huzY=by;s.huzC=[.10,1.,.45];s.dalgaP=bas;s.dalga=[10+((l%.8)/.8)*90,2.2,.9*(1-(l%.8)/.8),0];
   s.alev=1;s.iz=[6,0,0,.8];s.sis=[.0007,ky-60,140,.8];s.bulut=[ky-170,75,.012,.66];s.kar=[{n:5200,kutu:26,ruz:[9,-2.6,5],renk:[.22,.27,.36]},{n:3800,kutu:64,ruz:[12,-3,6],renk:[.20,.25,.34]}];return s}
  const l=t-Z.f,p=ucus(t+7),Y=M.mul(M.T(p[0],p[1]+40+l*9,p[2]),M.RY(PSI));s.gun=1;s.isik=isik(1,28,12);s.poz=.6;s.ucak=M.zin(Y,M.RX(-.2),M.RZ(.55-.75*eio(l/1.2)));
  s.kam={p:M.nok(Y,v3.a([7-2.5*l,-6-1.5*l,-29-4*l],tir(t,.06))),h:M.nok(Y,[0,3.2,4]),f:44};s.golge={o:M.nok(Y,[0,0,0]),r:12.5};s.alev=1.5;s.iz=[9,0,0,1.3];s.sis=[.0002,100,150,.5];s.bulut=[SAHNE.irtifa-150,38,.020,.68];s.kar=[{n:2200,kutu:34,ruz:M.yon(Y,[0,-2,-26]),renk:[.5,.4,.3]}];s.kamHiz=M.yon(Y,[0,0,30]);return s}};
