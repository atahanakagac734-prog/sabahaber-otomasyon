// sahne.js - "İçinde pilot yok, kim uçuruyor?" 3D. Zamanlar seslendirmeye bağlı: kb('s3',2) = s3 cümlesinin 3. kelimesinin başı
const kb=(ad,i,o=0)=>KON.cumle.find(c=>c.ad==ad).k[i].b+o,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),eio=v=>{v=cl(v);return v*v*v*(v*(v*6-15)+10)},eo=v=>1-(1-cl(v))**3,geri=(v,m=1)=>{v=cl(v);const a=1.7*m;return 1+(a+1)*(v-1)**3+a*(v-1)**2},kar_=(a,b,k)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*k):a+(b-a)*k;
const Z={b:kb('s2',0,-.25),holo:kb('s2',0,.05),kir:kb('s2',3,.04),c:kb('s3',0,-.18),yan:kb('s3',3),d:kb('s4',0,-.18),e:kb('s5',0,-.2),f:kb('s6',0,-.22),g:kb('s7',0,-.24)};
const yon=(az,el)=>{az*=Math.PI/180;el*=Math.PI/180;return[Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)]};
const yol=K=>{const n=K[0][1].length,f=[...Array(n)].map((_,i)=>yum(K.map(([t,v])=>[t,v[i]])));return t=>f.map(g=>g(t))};
const AY=Q.ayar||{},PSI=.06,HIZ=150;
const ucus=t=>[-60+Math.sin(PSI)*HIZ*t,560+Math.sin(t*1.2)*.5,-1500+Math.cos(PSI)*HIZ*t];
const tir=(t,a)=>[Math.sin(t*37)*.6+Math.sin(t*23+1)*.4,Math.sin(t*31+2)*.6+Math.sin(t*19)*.4,0].map(v=>v*a);
const GUN={uSunC:[6.9,5.9,5.0],uZen:[.040,.15,.44],uHor:[.42,.50,.64],uGlow:[.6,.38,.26],uGnd:[.46,.48,.56],uYildiz:0};
// A+B tek çekim: kahraman açısı, sonra burna (kokpitin olması gereken yere) yaklaşma
const aP=yol([[0,[6.6,1.6,16.5]],[.75,[7.8,4.6,19.4]],[Z.b-.1,[11.6,5.6,18.6]],[Z.b+.55,[6.4,4.0,12.6]],[Z.kir,[5.4,3.6,11.4]],[Z.c,[6.0,4.0,12.4]]]),aH=yol([[0,[.3,1.2,1.8]],[.75,[.3,1.5,1.5]],[Z.b-.1,[.2,1.4,1.5]],[Z.b+.55,[0,.75,3.9]],[Z.c,[0,.85,3.8]]]);
function ucusKare(t){const l=t,p=ucus(t),Y=M.mul(M.T(...p),M.RY(PSI)),s={t,gun:1,agacsiz:true,kar:[]};
 s.isik={...GUN,uSun:yon(AY.az??80,AY.el??21)};s.poz=.80;s.sis=[.00022,300,260,.8];s.bulut=[330,80,.030,.76];s.golge={o:M.nok(Y,[0,0,0]),r:10};s.iz=[3.2,0,0,.35];s.alev=.8;s.kamHiz=M.yon(Y,[0,0,HIZ*.4]);
 s.kar=[{n:1500,kutu:30,ruz:M.yon(Y,[2,-1,-26]),renk:[.34,.36,.40]}];return[s,Y]}
const kam=(s,Y,p,h,f,rol,t,sars=.03)=>{s.kam={p:M.nok(Y,v3.a(p,tir(t,sars))),h:M.nok(Y,h),f,u:M.yon(Y,[rol,1,0])}};
// F: güzellik çekimi; yer kontrol odasındaki ekranda da aynı görüntü canlı oynar
function sahneF(t){const[s,Y]=ucusKare(t),l=t-Z.f,k=l/(Z.g-Z.f);s.ucak=M.zin(Y,M.RX(-.05),M.RZ(.30-.62*eio((l+.1)/2.9)));s.isik.uSun=yon(-60,24);const g=-2.6+.62*k,R=28+2*k;kam(s,Y,[Math.sin(g)*R*.95,10+5*k,Math.cos(g)*R],[0,.2,-.2],44,-.80-.25*k,t);s.alev=1.4;s.iz=[5,0,0,.8];return s}
var SAHNE={duzluk:[-702,-36,416,15,60],camlar:[],canli:t=>sahneF(Math.min(t,Z.f+.5)),
 durum(t){
  if(t<Z.c){const[s,Y]=ucusKare(t),b=eio((t-Z.b)/.7);s.ucak=M.zin(Y,M.RX(-.10+.05*b),M.RZ(kar_(-.95+.61*eio((t+.25)/1.25)+.06*Math.sin(t*1.5),.10,b)));s.hizli=t>Z.b-.05&&t<Z.b+.6||t>Z.kir&&t<Z.kir+.35;
   kam(s,Y,aP(t),aH(t),kar_(41,40,b),kar_(-.42,-.06,b),t,.02);
   if(t>Z.holo){const a=eo((t-Z.holo)/.3);s.holo=a*(.85+.12*Math.sin(t*30))*(t-Z.holo<.3?(Math.sin(t*95)>-.3?1:.25):1);if(t>Z.kir){s.kir=t-Z.kir+.001;s.holo=Math.max(0,1.3*(1-s.kir/.85));s.duman=[0,.9,3.4-5*s.kir,1.0+1.8*(1-Math.exp(-s.kir*4))];s.dumanR=[.3,.35*Math.exp(-s.kir*3.4)*cl(s.kir*12),s.kir*6,0];s.dumanC=[.05,.12,.2]}}return s}
  if(t<Z.d){const[s,Y]=ucusKare(t),l=t-Z.c,k=l/(Z.d-Z.c),y=eio((t-Z.c+.15)/(Z.yan-Z.c+.45));s.ucak=M.zin(Y,M.RX(-.05),M.RZ(-.10+.05*Math.sin(t*1.4)));
   const o=kar_([-21,8,-20],[-9.2,-2.2,-7.5],y);s.ucak2=M.zin(Y,M.T(o[0],o[1]+.2*Math.sin(t*1.9),o[2]),M.RX(-.06),M.RZ(kar_(-.75,-.10,eio((t-Z.c)/(Z.yan-Z.c+.35)))+.04*Math.sin(t*1.7)));
   s.isik.uSun=yon(66,24);kam(s,Y,AY.p||kar_([14,5.5,19],[6,14.5,20.5],k),AY.h||[-3.4,-1.0,-2.6],AY.f||52,AY.rol??-.30,t);s.golge={o:M.nok(Y,[-4.5,0,-3.5]),r:15};return s}
  if(t<Z.e){const[s,Y]=ucusKare(t),l=t-Z.d,k=l/(Z.e-Z.d);s.ucak=M.zin(Y,M.RX(-.07),M.RZ(.16-.1*k));s.isik.uSun=yon(40,17);s.poz=.95;kam(s,Y,AY.p||kar_([6.6,-3.0,17.0],[4.6,-2.8,13.4],eio(k*.9+.05)),AY.h||[0,-.1,3.6],AY.f||40,AY.rol??.16,t,.02);
   const q=(l%.58)/.58;s.dalgaP=M.nok(Y,[14,-60,60]);s.dalga=[72+q*24,.26,.75*Math.sin(Math.PI*q),0];return s}
  if(t<Z.f){const l=t-Z.e,k=l/(Z.f-Z.e),s={t,oda:true,gun:0,agacsiz:true,kar:[],hizli:false};s.ucak=null;s.isik={uSun:[0,1,0],uSunC:[0,0,0],uZen:[0,0,0],uHor:[0,0,0],uGlow:[0,0,0],uGnd:[0,0,0],uYildiz:0};s.poz=1.15;s.golge={o:[0,1,0],r:3};s.sis=[0,0,1,0];s.bulut=[0,1,0,0];s.iz=[0,0,0,0];
   const y=eio((k-.62)/.38),p=kar_([.55-.35*k,1.78,-2.15+.38*k],[0,1.80,.12],y),h=kar_([0,1.50,1.2],[0,1.80,1.42],y);s.kam={p:v3.a(p,tir(t,.0015)),h,f:54};return s}
  if(t<Z.g)return sahneF(t);
  const[s,Y]=ucusKare(t),l=t-Z.g;s.ucak=M.zin(Y,M.T(0,l*3,l*9),M.RX(-.24),M.RZ(.5-.75*eio(l/1.1)));s.isik.uSun=yon(24,11);s.poz=.66;kam(s,Y,[6-2*l,-3.2-1.2*l,-20-3*l],[0,2.2,3],44,0,t,.05);s.alev=1.6;s.iz=[8,0,0,1.3];return s}};
