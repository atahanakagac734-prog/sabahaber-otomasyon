// sahne.js - "Bu uçak denizin ortasında nasıl duracak?" 3D. Zamanlar seslendirmeye bağlı: kb('s3',2) = s3 cümlesinin 3. kelimesinin başı
const kb=(ad,i,o=0)=>KON.cumle.find(c=>c.ad==ad).k[i].b+o,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),eio=v=>{v=cl(v);return v*v*v*(v*(v*6-15)+10)},eo=v=>1-(1-cl(v))**3,geri=(v,m=1)=>{v=cl(v);const a=1.7*m;return 1+(a+1)*(v-1)**3+a*(v-1)**2},kar_=(a,b,k)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*k):a+(b-a)*k;
const Z={deg:.42,b:2.2,c:kb('s2',1,-.12),d:kb('s3',0,-.10),saha:[kb('s3',0,-.02),kb('s3',0,.16),kb('s3',1,.10)],e:kb('s4',0,-.12),f:kb('s4',1,-.12),tek:kb('s4',1,0),tut:kb('s4',2,.02),f2:kb('s4',3,-.16),dur:kb('s4',4,.34),p:kb('s5',0,-.06),on:kb('s5',2),g:kb('s6',0,-.06),ates:kb('s6',5,-.05),h:kb('s7',0,-.10),uc:kb('s7',2,.10),t:kb('s8',0,-.14),j:kb('s9',0,-.10),fir:kb('s10',0,-.30),son:KON.sure};
const yon=(az,el)=>{az*=Math.PI/180;el*=Math.PI/180;return[Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)]};
const AY=Q.ayar||{};
const tir=(t,a)=>[Math.sin(t*37)*.6+Math.sin(t*23+1)*.4,Math.sin(t*31+2)*.6+Math.sin(t*19)*.4,0].map(v=>v*a);
// ışık: fırtına sonrası akşamüstü, sıcak alçak güneş + soğuk gök
const AKSAM={uSunC:[7.4,5.0,3.1],uZen:[.045,.13,.32],uHor:[.36,.40,.48],uGlow:[1.05,.50,.20],uGnd:[.06,.09,.12],uYildiz:0},GUN={uSunC:[6.9,5.8,4.7],uZen:[.040,.15,.42],uHor:[.42,.50,.62],uGlow:[.6,.38,.24],uGnd:[.07,.11,.14],uYildiz:0};
// açılı iniş pistinin çerçevesi: s boyuna (0 kıç, 214 uç), o iskeleye doğru yan kayma, h güverteden yükseklik
const PD=[31/214.25,212/214.25],PSI=Math.atan2(31,212),yer=(s,o=0,h=0)=>{const z=-138+PD[1]*s-PD[0]*o;return[-4+PD[0]*s+PD[1]*o,guv(z)+h,z]};
const inen=(s,h,pit=0,rol=0,o=0)=>M.zin(M.T(...yer(s,o,1.87+h)),M.RY(PSI),M.RX(-pit),M.RZ(rol));
const TEL=[51,61,71,80],HT=.10,teller=(tut)=>{const L=[];TEL.forEach((s,i)=>{const a=yer(s,-11.3,HT),b=yer(s,11.3,HT);if(i==3&&tut){L.push([a,tut,.085],[tut,b,.085])}else L.push([a,b,.075]);for(const p of[a,b])L.push([v3.a(p,[0,-.1,0]),v3.a(p,[0,.22,0]),.28])});return L};
const kancaUc=(K,a)=>M.nok(M.zin(K,M.T(...KKOK),M.RX(-a)),[0,-.02,-KBOY-.16]);
const temel=(t,I=AKSAM)=>({t,gun:.9,deniz:true,gemi:true,agacsiz:true,kar:[],isik:{...I,uSun:yon(40,22)},poz:.95,sis:[.00022,30,120,.8],bulut:[0,1,0,0],iz:[0,0,0,0],alev:.5,golge:{o:[0,18,0],r:30,u:120,k:2}});
const kam=(s,p,h,f,rol,t,sars=.02)=>{s.kam={p:v3.a(p,tir(t,sars)),h,f,u:[rol,1,0]}};
const kiv=(o,y,b,dy=PSI,s=3)=>({m:M.zin(M.T(...o),M.RY(dy),M.S(b)),y,b,r:[1,.52,.16],s});
const dumanKoy=(s,o,y,R,g)=>{s.dumanM=M.T(...o);s.duman=[0,0,0,R];s.dumanS=[1,1.5,.8,1.4];s.dumanR=[.55/R,g,y*.6,0];s.dumanC=[0,0,0]};
// gemi parçaları: [z0,z1,ada mı,yerine oturma anı (oran)]
const BLOK=[[-150,-107,0,-1],[-107,-71,0,-1],[-71,-36,0,-1],[-36,0,0,-1],[0,36,0,.16],[36,71,0,.34],[0,0,1,.55],[71,107,0,.75],[107,150,0,1.5]];
var SAHNE={duzluk:[-702,-36,416,15,60],camlar:[],durum(t){const s=temel(t);
  // A: uçak güverteye vurur, kameranın yanından geçer, önünde güverte biter. Tel gösterilmez, tam kenarda kesilir
  if(t<Z.b){const k=t/Z.b,sj=28+152*(1-(1-k)**1.5)*1.0,hy=Math.max(0,(Z.deg-t)*11),a=t-Z.deg,K=inen(sj,hy+.22*Math.max(0,Math.sin(cl(a/.35)*Math.PI))*(a>0),.10*cl(1-a*2.2)+.02,.05*Math.sin(t*5)*(1-k));
   s.orn=t>.28&&t<.85?12:5;s.ucak=K;s.teker=true;s.kanca=.62;s.parksiz=false;s.hizli=true;s.iz=[3.5,.34,.7,.4];s.alev=1;s.teller=teller();
   const g=eio((t-.15)/1.75),sc=kar_(62,157,eio((t-.05)/2.15)),oc=kar_(4.6,4.2,g);const C=yer(sc,oc,kar_(1.5,6.6,g)),H=M.nok(K,[0,.1,kar_(1.5,8,g)]);
   s.isik.uSun=yon(88,23);s.isik.uGnd=[.24,.21,.20];s.poz=1.05;s.golge={o:M.nok(K,[0,0,0]),r:26,u:120,k:2};kam(s,C,H,kar_(50,58,g),kar_(-.10,.06,g),t,.02+(a>0?.30*Math.exp(-a*5):0));
   if(a>0){const q=yer(28+152*(1-(1-Z.deg/Z.b)**1.5)-2.4,0,.15);s.kivil=[kiv(yer(sj-2.5,1.1,.1),a%.5+.03,2.0,PSI,3),kiv(yer(sj-2.5,-1.1,.1),(a+.22)%.5+.03,2.0,PSI,9),kiv(yer(sj-8.0,0,.1),(a+.1)%.42+.03,1.5,PSI,5)];if(a<1.2)dumanKoy(s,v3.a(q,[0,1,0]),a,2.2+5*a,.8*Math.exp(-a*3.2)*cl(a*14))}
   return s}
  // B: tek başına, dalgaların hemen üstünde
  if(t<Z.c){const k=(t-Z.b)/(Z.c-Z.b),z=-2600+150*(t-Z.b),K=M.zin(M.T(0,13+.4*Math.sin(t*3),z),M.RX(-.05),M.RZ(-.16+.10*k));s.gemi=false;s.ucak=K;s.hizli=true;s.iz=[7,.42,1.4,.4];s.alev=1.4;s.isik.uSun=yon(58,19);s.golge={o:[0,6,z],r:26,u:120,k:2};
   kam(s,[kar_(10,8,k),kar_(9.5,11,k),z+kar_(22,19,k)],[-.5,13.2,z-1],50,-.06,t,.05);s.duman=[0,0,0,5];s.dumanM=M.T(0,1.2,z-22);s.dumanS=[1.5,3.2,.34,3.2];s.dumanR=[.10,.10,t,0];return s}
  // C: sis yarılır, dev gemi üstümüze gelir; uçak yanında minicik
  if(t<Z.d){const k=(t-Z.c)/(Z.d-Z.c),a=eo(k);s.sis=[.016*(1-a)**2.2+.0006,30,70,.9];const zj=-60+190*k;s.ucak=M.zin(M.T(50,44-3*k,zj),M.RX(-.03),M.RZ(.16));s.iz=[7,.42,1.6,.4];s.alev=1.4;s.isik.uSun=yon(66,18);s.golge={o:[0,10,40],r:175,u:260,k:6};
   kam(s,[kar_(31,24,k),kar_(5.5,7,k),kar_(300,232,eio(k*.5+.25)*1.0)],[1,kar_(33,29,k),90],54,.03,t,.05);return s}
  // D: futbol sahaları gökten inip güverteye dizilir
  if(t<Z.e){const k=(t-Z.d)/(Z.e-Z.d);s.parksiz=true;s.sahalar=[];Z.saha.forEach((b,i)=>{const u=(t-b)/.30;if(u>-.25){const y=u<1?150*(1-cl(u))**1.0*(1-cl(u)*.5):1.3*Math.exp(-(u-1)*2.4)*Math.abs(Math.sin((u-1)*5.2));s.sahalar.push([i,y])}});s.hizli=t<Z.saha[2]+.35;
   s.isik={...GUN,uSun:yon(118,38)};s.poz=.92;s.golge={o:[0,18,0],r:175,u:260,k:6};const sa=Z.saha.reduce((m,b)=>m+(t>b+.3?1.5*Math.exp(-(t-b-.3)*9):0),0);kam(s,[kar_(86,66,eio(k)),kar_(300,308,k),kar_(-215,-200,k)],[0,18,30],63,.0,t,.1+sa);return s}
  // E: arkadan yaklaşma, güverte hızla büyür
  if(t<Z.f){const k=(t-Z.e)/(Z.f-Z.e),sj=-128+172*(k*.55+.45*k*k),h=13*(1-k)+.35;const K=inen(sj,h,.11,.07*Math.sin(t*6),.8*Math.sin(t*3));s.ucak=K;s.teker=true;s.kanca=.62;s.teller=teller();s.hizli=true;s.iz=[5,.40,1.1,.4];s.alev=1.2;s.isik.uSun=yon(58,20);s.golge={o:yer(Math.max(20,sj),0,0),r:40,u:140,k:3};
   kam(s,yer(sj-17,1.5,h+6.0),yer(sj+20,0,h-.4),kar_(56,60,k),.05*Math.sin(t*4),t,.06);return s}
  // F1: tekerlek vurur, kanca teli yakalar (yakın plan)
  if(t<Z.f2){const V=34,sT=TEL[3]+8.0,sj=sT+V*(t-Z.tut)*(t>Z.tut?.55:1),l=Z.tek+.10-t,K=inen(sj,Math.max(0,l*4),.05*cl(1+l*3)+.015,0),a=-l,KA=.62-.10*cl(a*6)*Math.abs(Math.sin(t*40))*(t<Z.tut?1:0)+.0;s.ucak=K;s.teker=true;s.kanca=t>Z.tut?.42:KA;s.hizli=true;s.orn=8;s.iz=[3,.32,.6,.4];s.alev=1;
   const uc=kancaUc(K,s.kanca);if(t>Z.tut)uc[1]=Math.max(uc[1],guv(0)+.16);s.teller=teller(t>Z.tut?uc:null);s.isik.uSun=yon(92,24);s.isik.uGnd=[.24,.21,.20];s.poz=1.05;s.golge={o:v3.a(uc,[0,0,0]),r:13,u:120,k:1};
   const kk=(t-Z.f)/(Z.f2-Z.f);kam(s,yer(kar_(69,72,eio(kk)),kar_(5.6,3.6,eio(kk)),kar_(1.5,2.3,kk)),yer(t<Z.tut?kar_(62,79,eio((t-Z.f)/(Z.tut-Z.f-.05))):80+.55*V*(t-Z.tut),.3,.55),52,.05,t,.01+(a>0?.10*Math.exp(-a*5):0)+(t>Z.tut?.16*Math.exp(-(t-Z.tut)*7):0));
   s.kivil=[];if(a>0){s.kivil.push(kiv(yer(sj-2.5,-1.1,.08),a%.4+.02,1.0,PSI,3),kiv(yer(sj-2.5,1.1,.08),(a+.17)%.4+.02,1.0,PSI,8));dumanKoy(s,yer(sj-3.5-2*a,0,.5),a,1.2+2.2*a,.55*Math.exp(-a*2.5)*cl(a*14))}if(t>Z.tut)s.kivil.push(kiv(uc,(t-Z.tut)+.02,.7,PSI,5));else if(a>-.02)s.kivil.push(kiv(uc,(t%.16)+.02,.5,PSI,6));return s}
  // F2: tel gerilir, uçak kenara birkaç metre kala durur ve hafif geri yaylanır
  if(t<Z.p){const u=cl((t-Z.f2)/(Z.dur-Z.f2)),y=t-Z.dur,sj=140+60*(1-(1-u)**2.1)-(y>0?1.1*(1-Math.exp(-y*9))*1:0),K=inen(sj,0,-.055*Math.sin(Math.PI*u)*1-(y>0?-.05*Math.exp(-y*6)*Math.cos(y*16):0),.012*Math.sin(t*9)*(1-u));s.ucak=K;s.teker=true;s.kanca=.34;const uc=kancaUc(K,.34);uc[1]=Math.max(uc[1],guv(0)+.4);s.teller=teller(uc);s.hizli=u<1;s.iz=[3,.32,.5*(1-u),.4];s.alev=1-.6*u;s.isik.uSun=yon(70,21);s.golge={o:M.nok(K,[0,0,-4]),r:22,u:120,k:1.6};
   kam(s,yer(kar_(224,217,eio(u)),kar_(13,10.5,u),kar_(9.5,6.2,u)),yer(kar_(178,201.3,eo(u)),.4,kar_(-.5,-.2,u)),kar_(54,50,eio(u)),.04,t,.03+.10*(1-u)+(y>0?.12*Math.exp(-y*7):0));if(u<1)s.kivil=[kiv(yer(sj-2.5,1.1,.08),t%.4+.02,1.1,PSI,3),kiv(yer(sj-2.5,-1.1,.08),(t+.2)%.4+.02,1.1,PSI,8)];return s}
  // G: havalimanı pisti geminin yanında uzanır, on gemi uç uca dizilir
  if(t<Z.g){const k=(t-Z.p)/(Z.g-Z.p),a=eio((t-Z.p)/.75);s.parksiz=true;s.pist=-14*(1-eo((t-Z.p)/.35));s.filo=[[0,0]];for(let i=1;i<10;i++){const b=Z.p+.30+i*.085,u=(t-b)/.16;if(u>0)s.filo.push([i*285,u<1?-40*(1-eo(u)):0])}s.isik={...GUN,uSun:yon(128,36)};s.poz=.92;s.sis=[.00006,40,160,.7];s.golge={o:[50,10,0],r:230,u:300,k:7};
   kam(s,kar_([215,120,-330],[520,900,-760],a),kar_([60,8,60],[46,0,1330],a),kar_(50,60,a),0,t,.2);return s}
  // H: uçak kalkış yerinde, önünde kısacık güverte; kalkar? derken motor yanar
  if(t<Z.h){const k=(t-Z.g)/(Z.h-Z.g),b=cl((t-Z.ates)/.35),K=M.zin(M.T(0,GY+1.87-.10*eio(b),-22-.5*eio(b)),M.RX(.02*b+.004*Math.sin(t*50)*b));s.ucak=K;s.teker=true;s.iz=[kar_(1.5,8,b),kar_(.3,.44,b),kar_(.25,1.3,b),.4];s.alev=kar_(.7,2.6,b);s.isik.uSun=yon(66,20);s.golge={o:[0,18,-5],r:40,u:140,k:2.4};
   kam(s,kar_([4.5,GY+13,-62],[2.6,GY+4.8,-44],eio(k)),kar_([.3,GY-1,50],[-.3,GY+2.0,10],eio(k)),kar_(52,46,k),.02,t,.012+.05*b);return s}
  // I: rampa. Uçak son hız gelir, yukarı kıvrılır, üstümüzden geçer
  if(t<Z.t){const T=Z.uc-Z.h,w=t-Z.h,u=w/T,zA=-20,V1=185,z=w<T?zA+(142-zA)*(.35*u+.65*u*u):142+V1*(w-T),y=w<T?guv(z)+1.87:guv(142)+1.87+.213*(z-142)+26*(w-T)**2,eg=w<T?Math.atan((gramp(z+5)-gramp(z-4))/9):.21+.25*cl((w-T)*2);
   const P_=[0,y,z],K=M.zin(M.T(...P_),M.RX(-eg),M.RZ(w>T?-.35*eio((w-T)*1.6):0));s.ucak=K;s.teker=w<T+.35;s.hizli=true;const ti=1+.1*Math.sin(t*71);s.iz=[13*ti,.5,3.2*ti,.45];s.alev=3;s.pat=[...M.nok(K,[0,-.4,-9.5]),30];s.isik.uSun=yon(52,19);s.golge={o:[0,20,118],r:46,u:140,k:2.6};
   const g=eio((w-T*.62)/(T*.5));kam(s,kar_([150,21.5,118],[40,25,196],eio((w-.35)/(Z.t-Z.h-.35))),kar_([0,24,121],v3.a(P_,[0,0,4]),g),kar_(44,48,g),.05,t,.02+.35*Math.exp(-Math.abs(z-172)/30));return s}
  // J: gemi tersanede parça parça birleşir (henüz yapılıyor)
  if(t<Z.j){const k=(t-Z.t)/(Z.j-Z.t);s.tersane=true;s.parksiz=true;s.gemi=true;s.bloklar=BLOK.map(([a,b,m,o],i)=>{const T0=Z.t+o*1.35,u=(t-T0+.42)/.42,y=o<0?0:o>1?46-16*eio(k):u<0?64-10*k:u<1?64*(1-eio(u)):.35*Math.exp(-(u-1)*3)*Math.sin((u-1)*12);return[a,b,m,1+y]});s.hizli=false;s.isik={...GUN,uSun:yon(70,30)};s.poz=.92;s.golge={o:[0,20,20],r:190,u:280,k:6};
   BLOK.forEach(([a,b,m,o])=>{const y=t-(Z.t+o*1.35);if(o>0&&y>0&&y<.6)(s.kivil=s.kivil||[]).push(kiv([m?-12:18,m?19:12,m?-10:a],y+.02,5,0,3),kiv([m?-28:-18,m?19:12,m?-10:a],y+.02,5,0,7))});
   const g=-.72+.26*eio(k);kam(s,[Math.sin(-g)*kar_(330,300,k)*.95,kar_(120,104,k),Math.cos(g)*kar_(330,300,k)],[0,22,44],55,0,t,.08);return s}
  // K: uçak yanımıza gelir, sonra büyük ateşle fırlayıp gider; gemi arkada
  const a=t-Z.fir,g=eio((t-Z.j+.30)/(Z.fir-Z.j-.05)),q=cl(a-.12,0,9),hz=42*q*q+9*q*q*q,O=[165,44,150+28*(t-Z.j)],uz=kar_(-62,-14,g)-1.4*eio((t-Z.fir+.45)/.45)*(1-cl(a*3)),up=[kar_(-16,-14.2,g),kar_(6,-4.2,g)+8*q*q,uz+hz];
  s.ucak=M.zin(M.T(...v3.a(O,up)),M.RY(.02),M.RX(-.05-.16*cl(a*2)),M.RZ(kar_(.5,.12,g)+.03*Math.sin(t*1.6)-.5*eio(a/.9)));s.golge={o:v3.a(O,up),r:12,u:120,k:1};const gu=cl(a*9),ti=1+.10*Math.sin(t*71)+.07*Math.sin(t*113);s.iz=[kar_(6,23,gu)*ti,kar_(.40,.62,gu),kar_(1.3,3.6,gu)*ti+(a>0?3.5*Math.exp(-a*7):0),kar_(.35,.75,gu)];s.alev=kar_(1.3,4,gu);s.pat=a>0?[...M.nok(s.ucak,[0,.1,-9.5]),60*Math.exp(-a*1.2)]:[0,0,0,0];s.hizli=a>-.03&&a<.9;if(s.hizli)s.orn=a>.15&&a<.6?9:5;
  s.isik.uSun=yon(150,16);const bk=v3.a(up,[0,.2+.9*(1-g)+.3*q,-6.2*eio((t-Z.fir+.45)/.5)*(1-.5*cl(a-.5))-hz*.10]);kam(s,O,v3.a(O,bk),kar_(50,35,eio(a/1.2)),0,t,.015+(a>0?.2*Math.exp(-a*2.6):0));return s}};
