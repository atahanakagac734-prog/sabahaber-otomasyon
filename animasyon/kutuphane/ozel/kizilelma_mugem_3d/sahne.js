// sahne.js - "Bu uçağı vurdu, ama içinde pilot yok!" 3D. Zamanlar seslendirmeye bağlı: kb('s3',2) = s3 cümlesinin 3. kelimesinin başı
const kb=(ad,i,o=0)=>KON.cumle.find(c=>c.ad==ad).k[i].b+o,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),eio=v=>{v=cl(v);return v*v*v*(v*(v*6-15)+10)},eo=v=>1-(1-cl(v))**3,geri=(v,m=1)=>{v=cl(v);const a=1.7*m;return 1+(a+1)*(v-1)**3+a*(v-1)**2},kar_=(a,b,k)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*k):a+(b-a)*k;
const Z={carp:.50,b:kb('s2',0,-.16),holo:kb('s2',0,.08),kir:kb('s2',3,.04),c:kb('s3',0,-.14),c2:kb('s3',5,-.12),kilit:kb('s4',0,.32),d:kb('s4',1,-.14),ates:kb('s4',2,-.06),e:kb('s4',2,.45),vur:kb('s5',2),f:kb('s6',0,-.12),g:kb('s7',0,-.12),h:kb('s8',0,-.13),fir:kb('s9',0,-.34)};
const yon=(az,el)=>{az*=Math.PI/180;el*=Math.PI/180;return[Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)]};
const yol=K=>{const n=K[0][1].length,f=[...Array(n)].map((_,i)=>yum(K.map(([t,v])=>[t,v[i]])));return t=>f.map(g=>g(t))};
const AY=Q.ayar||{},PSI=.06,HIZ=150;
const ucus=t=>[-60+Math.sin(PSI)*HIZ*t,560+Math.sin(t*1.2)*.5,-1500+Math.cos(PSI)*HIZ*t];
const tir=(t,a)=>[Math.sin(t*37)*.6+Math.sin(t*23+1)*.4,Math.sin(t*31+2)*.6+Math.sin(t*19)*.4,0].map(v=>v*a);
const GUN={uSunC:[6.9,5.9,5.0],uZen:[.040,.15,.44],uHor:[.42,.50,.64],uGlow:[.6,.38,.26],uGnd:[.46,.48,.56],uYildiz:0};

// B: burna (kokpitin olması gereken yere) yaklaşma
const aP=yol([[Z.b,[9.0,5.0,16.0]],[Z.b+.5,[6.4,4.0,12.6]],[Z.kir,[5.4,3.6,11.4]],[Z.c,[6.0,4.0,12.4]]]);
function ucusKare(t){const p=ucus(t),Y=M.mul(M.T(...p),M.RY(PSI)),s={t,gun:1,agacsiz:true,kar:[],Y,fuzeli:true};
 s.isik={...GUN,uSun:yon(80,21)};s.poz=.80;s.sis=[.00022,300,260,.8];s.bulut=[330,80,.030,.76];s.golge={o:M.nok(Y,[0,0,0]),r:10};s.iz=[5,.36,.9,.35];s.alev=1.2;s.kamHiz=M.yon(Y,[0,0,HIZ*.4]);
 s.kar=[{n:1500,kutu:30,ruz:M.yon(Y,[2,-1,-26]),renk:[.34,.36,.40]}];return[s,Y]}
const kam=(s,Y,p,h,f,rol,t,sars=.03)=>{s.kam={p:M.nok(Y,v3.a(p,tir(t,sars))),h:M.nok(Y,h),f,u:M.yon(Y,[rol,1,0])}};
// patlama: o = uçuş çerçevesinde yer, y = geçen süre, b = büyüklük. Hava akımıyla geriye kayar
function patlat(s,Y,o,y,b,kay=22){const p=[o[0],o[1]+1.2*y*y,o[2]-kay*y],R=b*(.28+.85*(1-Math.exp(-y*4.2))+.16*y);s.dumanM=M.mul(Y,M.T(...p));s.duman=[0,0,0,R];s.dumanS=[1,1.06,.94,1.3];s.dumanR=[.46/R,13/R*Math.exp(-y*.75),y*.5,0];s.dumanC=[0,0,0];s.ates=[1.25*Math.exp(-y*1.15),y*1.2,.72];s.pat=[...M.nok(Y,p),b*b*3.2*Math.exp(-y*3.2)];
 if(y<1.25)s.enkaz={m:M.zin(Y,M.T(o[0],o[1],o[2]-kay*.4*y),M.S(b*.36)),yas:y+.02,buy:b*1.1};s.beyaz=.30*Math.exp(-y*16)*(y<.2?1:0);return s}
// yer kontrol odasındaki ekran: uçağın canlı görüntüsü
function canli(t){const[s,Y]=ucusKare(t),k=cl((t-Z.g)/3);s.fuzeli=false;s.ucak=M.zin(Y,M.RX(-.05),M.RZ(.30-.62*eio(k)));s.isik.uSun=yon(-60,24);const g=-2.6+.62*k,R=28+2*k;kam(s,Y,[Math.sin(g)*R*.95,10+5*k,Math.cos(g)*R],[0,.2,-.2],44,-.80-.25*k,t);s.iz=[8,.42,1.2,.4];return s}
const HEDEF=[-1,7,50],hsal=t=>[.25*Math.sin(t*2.1),.18*Math.sin(t*2.9+1),0];
var SAHNE={duzluk:[-702,-36,416,15,60],camlar:[],canli,
 durum(t){const[s,Y]=ucusKare(t);
  // A: füze hedefe arkadan çarpar, KIZILELMA alevin içinden kameraya çıkar (tek çekim, kamera önde geriye bakar)
  if(t<Z.b){const V=Z.carp,l=V-t,a=t-V,k=cl(a/(Z.b-V)),h=[-.4,2.2,1];s.fuzeli=false;s.golge={o:M.nok(Y,h),r:14};s.isik.uSun=yon(62,24);s.iz=[8,.42,1.4,.3];
   if(l>0){const u=cl(l/V);s.hedef=M.zin(Y,M.T(...v3.a(h,[0,0,-1.2*u])),M.RZ(-.30+.25*u),M.RX(.03),M.S(1.9));const q=u*1.05+.16,fp=[h[0]-8*q,h[1]-4.5*q,h[2]-6*q];s.fuze=M.zin(Y,M.T(...fp),M.RY(.927),M.RX(-.423),M.RZ(t*3),M.S(1.35));s.fuzeAlev=2;s.izF=[4.5,.2,2.4,0,0]}
   else patlat(s,Y,h,a,8.5,16);
   const g=eo((a-.10)/(Z.b-V-.1));s.ucak=a>.04?M.zin(Y,M.T(kar_(-5,.5,g),kar_(3.2,.1,g)+.15*Math.sin(t*2),kar_(-34,3.0,g)),M.RY(.05),M.RX(-.06),M.RZ(-.75+.66*eio(k*1.1))):null;
   s.hizli=true;kam(s,Y,kar_([8.0,1.0,19],[7.2,2.6,23.5],eio(k)),kar_([-.6,1.2,0],[.2,1.7,-.5],eio(k*1.5)),kar_(44,46,k),kar_(-.14,-.04,k),t,.02+(a>0?.28*Math.exp(-a*5):0));return s}
  if(t<Z.c){s.ucak=M.zin(Y,M.RX(-.05),M.RZ(.10+.02*Math.sin(t*1.5)));s.hizli=t>Z.kir&&t<Z.kir+.35;kam(s,Y,aP(t),[0,.8,3.85],40,-.06,t,.02);
   if(t>Z.holo){const a=eo((t-Z.holo)/.3);s.holo=a*(.85+.12*Math.sin(t*30))*(t-Z.holo<.3?(Math.sin(t*95)>-.3?1:.25):1);if(t>Z.kir){s.kir=t-Z.kir+.001;s.holo=Math.max(0,1.3*(1-s.kir/.85));s.duman=[0,.9,3.4-5*s.kir,1.0+1.8*(1-Math.exp(-s.kir*4))];s.dumanR=[.3,.35*Math.exp(-s.kir*3.4)*cl(s.kir*12),s.kir*6,0];s.dumanC=[.05,.12,.2]}}return s}
  // C: uçağın arkasından, ileride hedef
  if(t<Z.c2){const k=(t-Z.c)/(Z.c2-Z.c);s.ucak=M.zin(Y,M.RX(-.06),M.RZ(.22-.20*eio(k)));s.hedef=M.zin(Y,M.T(...v3.a(HEDEF,hsal(t))),M.RZ(.15*Math.sin(t*1.7)),M.S(1.9));s.isik.uSun=yon(118,24);kam(s,Y,kar_([4.4,5.0,-23],[2.6,4.6,-20.5],eio(k)),[-.2,1.7,8],kar_(47,43,k),.05,t,.03);s.iz=[9,.44,1.7,.45];s.alev=1.6;return s}
  // C2: hedef yakında, KIZILELMA arkasında; kilit işareti yazi.js'te
  if(t<Z.d){const k=(t-Z.c2)/(Z.d-Z.c2),h=v3.a(HEDEF,hsal(t));s.ucak=M.zin(Y,M.T(-20,3.4,12),M.RX(-.04),M.RZ(-.16+.1*Math.sin(t*1.3)));s.hedef=M.zin(Y,M.T(...h),M.RZ(-.20+.12*Math.sin(t*1.7)),M.S(1.5));s.golge={o:M.nok(Y,h),r:8};s.isik.uSun=yon(52,26);kam(s,Y,v3.a(HEDEF,kar_([7.4,3.0,13.5],[5.8,2.6,11.8],eio(k))),v3.a(HEDEF,[.1,.3,-.6]),46,.05,t,.02);return s}
  // D: füze ayrılır, motoru yanar, ileri fırlar
  if(t<Z.e){const k=(t-Z.d)/(Z.e-Z.d),y=t-Z.d-.10,a=t-Z.ates,A=ASKI(1);s.fuzeli=y<0;s.ucak=M.zin(Y,M.RX(-.05),M.RZ(-.08-.10*eio(k)));
   if(y>=0){const z=a>0?110*a*a:0,d=Math.min(y*y*5.5,1.9);s.fuze=M.zin(Y,M.T(A[0]+.25*y,A[1]+.20-d-(a>0?0:.0),A[2]-1.2*Math.min(y,.4)+z),M.RX(.05-.05*cl(a*4)));if(a>0){const g=cl(a*14)*(.9+.2*Math.sin(t*90));s.fuzeAlev=2*g;s.izF=[5.2,.17,2.6*g,22*cl(a*3),.9*cl(a*5)];s.pat=[...M.nok(s.fuze,[0,0,-3]),14*g*Math.exp(-a*3)]}}
   s.isik.uSun=yon(118,24);s.hizli=a>0;const f=eio((t-Z.ates+.05)/.5);kam(s,Y,kar_([8.2,-2.7,-15.5],[6.6,-2.3,-17],k),kar_([-.2,-.4,-1.4],[.6,.2,9],f),kar_(46,50,f),.04,t,.02+.10*cl(a*8)*Math.exp(-cl(a,0,9)*3));s.iz=[7,.42,1.4,.4];s.alev=1.5;return s}
  // E: kamera füzenin peşinde, çarpma ve patlama
  if(t<Z.f){const h=v3.a(HEDEF,hsal(Math.min(t,Z.vur))),l=Z.vur-t,u=cl(l/(Z.vur-Z.e)),fz=h[2]-2.5-62*(.35*u+.65*u*u);s.ucak=null;s.golge={o:M.nok(Y,h),r:12};s.isik.uSun=yon(118,24);
   const kz=Math.min(fz-7.6,h[2]-19)-2.5*cl(-l,0,1),fp=[h[0]+1.1*u,h[1]-1.6*u*u,fz];s.hizli=true;
   if(l>0){s.hedef=M.zin(Y,M.T(...h),M.RZ(.35*(1-u)),M.S(1.9));s.fuze=M.zin(Y,M.T(...fp),M.RZ(t*3),M.S(1));s.fuzeAlev=2;s.izF=[3.4,.14,2.0+.3*Math.sin(t*80),0,0]}else patlat(s,Y,h,-l,7.5,9);
   kam(s,Y,[fp[0]+.25+1.0*(1-u),fp[1]+1.0+.4*(1-u),kz],[h[0]+.3*u,h[1]+.25*(1-u)-.095*(h[2]-kz),h[2]],46,.10*u,t,l>0?.03:.02+.30*Math.exp(l*5));return s}
  // F: boş burun, çok yakın
  if(t<Z.g){const k=(t-Z.f)/(Z.g-Z.f);s.fuzeli=false;s.ucak=M.zin(Y,M.RX(-.05),M.RZ(.16-.06*k));s.isik.uSun=yon(66,26);kam(s,Y,kar_([4.9,3.3,11.6],[3.7,2.7,9.9],eo(k)),[.1,.62,3.9],40,-.05,t,.015);return s}
  if(t<Z.h){const l=t-Z.g,k=l/(Z.h-Z.g),s={t,oda:true,gun:0,agacsiz:true,kar:[],hizli:false};s.ucak=null;s.isik={uSun:[0,1,0],uSunC:[0,0,0],uZen:[0,0,0],uHor:[0,0,0],uGlow:[0,0,0],uGnd:[0,0,0],uYildiz:0};s.poz=1.15;s.golge={o:[0,1,0],r:3};s.sis=[0,0,1,0];s.bulut=[0,1,0,0];s.iz=[0,0,0,0];
   const y=eio((k-.62)/.38),p=kar_([.55-.35*k,1.78,-2.15+.38*k],[0,1.80,.12],y),h=kar_([0,1.50,1.2],[0,1.80,1.42],y);s.kam={p:v3.a(p,tir(t,.0015)),h,f:54};return s}
  // H: yanımıza gelir, süzülür, art yakıcıyı açıp fırlar. Kamera çerçevede sabit, uçağı gözüyle izler
  const a=t-Z.fir,g=eio((t-Z.h+.35)/(Z.fir-Z.h-.1)),q=cl(a-.14,0,9),hz=q<.0?0:40*q*q+9*q*q*q;
  const uz=kar_(-52,-14,g)-1.3*eio((t-Z.fir+.45)/.45)*(1-cl(a*3)),up=[kar_(-20,-14.5,g),kar_(3,-4.6,g)+7*q*q,uz+hz];s.fuzeli=false;
  s.ucak=M.zin(Y,M.T(...up),M.RY(.02),M.RX(-.05-.16*cl(a*2)),M.RZ(kar_(.55,.12,g)+.03*Math.sin(t*1.6)-.55*eio(a/.9)));s.golge={o:M.nok(Y,up),r:10};
  const gu=a>0?cl(a*9):.0,ti=1+.10*Math.sin(t*71)+.07*Math.sin(t*113);s.iz=[kar_(6,23,gu)*ti,kar_(.40,.62,gu),kar_(1.3,3.6,gu)*ti+(a>0?3.5*Math.exp(-a*7):0),kar_(.35,.75,gu)];s.alev=kar_(1.3,4,gu);s.pat=a>0?[...M.nok(s.ucak,[0,.1,-9.5]),60*Math.exp(-a*1.2)]:[0,0,0,0];s.hizli=a>-.03&&a<.9;
  s.isik.uSun=yon(150,17);s.isik.uSunC=[7.2,5.4,4.0];const bk=v3.a(up,[0,.2+.9*(1-g)+.3*q,-6.2*eio((t-Z.fir+.45)/.5)*(1-.5*cl(a-.5))-hz*.10]);kam(s,Y,[0,0,0],bk,kar_(50,33,eio(a/1.3)),0,t,.015*Math.hypot(...up)/12+(a>0?.22*Math.exp(-a*2.6):0));return s}};