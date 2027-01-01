// gemi.js - MUGEM (285 x 72 m, su çekimi 10 m). Oranlar Deniz Kuvvetleri'nin sergilediği maketten ve ölçülü çizimden.
// Eksen: +Z pruva, +X iskele (sol), -X sancak; y=0 su hattı, güverte 18 m. Malzeme: 21 güverte, 22 tekne, 23 cam, 24 üst yapı, 25 açıklık
const GY=18,gramp=z=>z>88?5.75*((z-88)/54)**2:0,guv=z=>GY+gramp(z),ara=(K,z)=>{for(let i=0;i<K.length-1;i++)if(z<=K[i+1][0])return K[i][1]+(K[i+1][1]-K[i][1])*cl01((z-K[i][0])/(K[i+1][0]-K[i][0]));return K.at(-1)[1]};
const GP=[[-142,34],[-131,36],[-130.9,40],[66,40],[82,17],[126,16.5],[133,15.2],[138.5,12.4],[142,8]],GS=[[-142,-27],[-131,-28],[-130.9,-32],[84,-32],[88,-17],[126,-16.5],[133,-15.2],[138.5,-12.4],[142,-8]];
const SUK=[[-140,14],[-110,18.5],[-40,19.5],[40,19],[80,13.5],[110,6],[126,.3]];
function gemi(){const A=new Ag(),T=22,U=24,k=(c,h,m=U)=>A.kutu(c,h,m);
 // tekne: su hattında ince, güvertede geniş; baş bodoslama öne yatık
 const ze=y=>127+13.6*(Math.max(0,y)/GY)**1.5,zs=-140,ust=[[-140,20],[60,20],[92,18],[112,16.6],[126,15.4],[133,13.4],[138,10],[141,6.4]];
 const nok=(s,v)=>{const y0=-4+v*(GY+4),z=zs+s*(ze(y0)-zs),y=y0+(v>.5?gramp(z)*(v-.5)*2:0),zr=zs+s*(126-zs),w=cl01(y0/GY),b=ara(SUK,zr),u=ara(ust,z);return[b+(u-b)*(.38*w+.62*w**2.6),y,z]};
 A.yuzey((u,v)=>nok(1-(1-u)**1.5,v),150,26,T,true);
 A.yuzey((u,v)=>{const p=nok(1,v),g=(1-u)*Math.PI;return[p[0]*Math.cos(g),p[1]+.02,p[2]-.02+Math.sin(g)*(.25+3.0*v*v)]},20,20,T);
 A.yuzey((u,v)=>{const p=nok(0,v);return[p[0]*(1-2*u),p[1],p[2]]},10,10,T);k([0,8,-140.3],[13,3.2,.5],25);for(const x of[-9,0,9])k([x,8,-140.9],[.5,3.3,.4],T);
 // güverte levhası
 const Zs=[];for(let z=-142;z<142;z+=4)Zs.push(z);Zs.push(-131,-130.9,66,82,84,88,138,142);Zs.sort((a,b)=>a-b);
 for(let i=0;i<Zs.length-1;i++){const a=Zs[i],b=Zs[i+1];if(b-a<.01)continue;const q=(K,z,d=0)=>[ara(K,z),guv(z)-d,z];A.dort(q(GS,a),q(GS,b),q(GP,b),q(GP,a),21);
  for(const K of[GP,GS]){A.dort(q(K,a),q(K,b),q(K,b,2.6),q(K,a,2.6),T);const s=K==GP?1:-1,ic=(z,y)=>[s*Math.min(Math.abs(ara(K,z)),ara(ust,z)-.3),y,z],on=z=>{const y=guv(z)-7.5;let v=.6;for(let i=0;i<6;i++)v=(y+4-gramp(z)*(v>.5?(v-.5)*2:0))/(GY+4);const p=nok(Math.min(1,(z+140)/(ze(-4+v*(GY+4))+140)),v);return[s*(p[0]-.15),y,Math.min(z,p[2])]};if(a>59)A.dort(q(K,a,2.6),q(K,b,2.6),on(b),on(a),T);else A.dort(q(K,a,2.6),q(K,b,2.6),ic(b,9.5),ic(a,9.5),T)}}
 {const d=(z,y)=>[ara(GS,z),y,z],e=(z,y)=>[ara(GP,z),y,z];A.dort(d(-142,18),e(-142,18),e(-142,13),d(-142,13),T);A.dort(d(-142,13),e(-142,13),[20,9,-140],[-20,9,-140],T);
  A.yuzey((u,v)=>{const g=u*Math.PI;return[8*Math.cos(g)*.999,guv(142)-1.3+1.3*Math.cos(v*Math.PI),142+Math.sin(g)*1.4*Math.sin(v*Math.PI/2+.3)]},20,6,T)}
 // yan platformlar, asansör açıklıkları, filikalar, kenar korkulukları
 for(const[x,z,w,l]of[[25,84,8,8],[-24,95,7,8],[38,-137,5,5],[-31,-137,5,5]]){k([x,14.6,z],[w,.5,l],U);k([x,13.2,z],[w*.8,1,l*.8],T);k([x+Math.sign(x)*w*.35,16.4,z],[1.2,1.4,1.2],U);A.boru([x+Math.sign(x)*w*.35,17.6,z],[x+Math.sign(x)*w*.35,18.3,z+3.2],.28,.2,11,8);for(let i=0;i<=6;i++)A.boru([x+Math.sign(x)*w,15,z-l+i*l/3],[x+Math.sign(x)*w,16.2,z-l+i*l/3],.06,.06,U,4)}
 for(const s of[-1,1]){const K=s>0?GP:GS,X=z=>ara(K,z);for(const[z,l]of[[-88,11],[-20,9],[36,11]]){k([s*20.4,8.2,z],[1.4,3,l],25);k([s*21.6,11.6,z],[.5,.4,l+1],U)}
  for(let z=-126;z<62;z+=5.6)k([X(z)+s*.9,17.3,z],[.95,.09,2.5],U);for(let z=-120;z<60;z+=2.8)A.boru([X(z)+s*1.8,17.3,z],[X(z)+s*1.8,18.2,z],.05,.05,U,4);
  say.k(s+9);for(let i=0;i<46;i++){const z=-125+say.r()*215,y=4+say.r()*3.5;const p=nok((z+140)/(ze(y)+140),(y+4)/(GY+4));k([s*(p[0]+.02),y,z],[.18,.3+.3*say.r(),.35+.5*say.r()],25)}
  for(let i=0;i<5;i++){const z=-62+i*9;k([s*21.5,13.4,z+(s>0?0:20)],[1.3,.9,3.4],26)}}
 // ada: iki kule, uzun orta gövde
 const pr=(y0,y1,a,b,m=U)=>{const n=a.length;for(let i=0;i<n;i++){const j=(i+1)%n;A.dort([a[i][0],y0,a[i][1]],[a[j][0],y0,a[j][1]],[b[j][0],y1,b[j][1]],[b[i][0],y1,b[i][1]],m)}for(let i=1;i<n-1;i++)A.uc([b[0][0],y1,b[0][1]],[b[i][0],y1,b[i][1]],[b[i+1][0],y1,b[i+1][1]],m)};
 const ok=(x0,x1,z0,z1,c)=>[[x0,z0+c],[x0+c,z0],[x1-c,z0],[x1,z0+c],[x1,z1-c],[x1-c,z1],[x0+c,z1],[x0,z1-c]],gen=(o,d)=>{const cx=o.reduce((a,p)=>a+p[0],0)/8,cz=o.reduce((a,p)=>a+p[1],0)/8;return o.map(([x,z])=>[x+Math.sign(x-cx)*d,z+Math.sign(z-cz)*d])};
 const G=GY,a0=ok(-29,-12,-46,6,2);pr(G,G+11,a0,gen(a0,-.7));pr(G+11,G+14,ok(-27,-14,-40,-14,1.5),ok(-26.4,-14.6,-39,-15,1.5));
 // ön kule: kademeli köprü üstü, cam şeritler
 let t=ok(-29.5,-11,-13,8,4);const kat=(y,h,d,cam)=>{const b=gen(t,d);if(cam){pr(y,y+h*.3,t,gen(t,d*.3));pr(y+h*.3,y+h*.78,gen(t,d*.3-.12),gen(t,d*.8-.12),23);pr(y+h*.78,y+h,gen(t,d*.8+.25),gen(t,d+.25));const v=gen(t,d*.5+.02);for(let i=0;i<8;i++){const p=v[i],r=v[(i+1)%8],L=Math.hypot(r[0]-p[0],r[1]-p[1]),n=Math.round(L/1.5);for(let j=0;j<=n;j++){const f=j/n;k([p[0]+(r[0]-p[0])*f,y+h*.54,p[1]+(r[1]-p[1])*f],[.1,h*.26,.1])}}}else pr(y,y+h,t,b);t=b};
 kat(G+6,3,.5,true);kat(G+9,3.2,.6,true);kat(G+12.2,1.2,-.6);t=gen(t,-1.6);kat(G+13.4,3.4,.5,true);kat(G+16.8,1,-.8);t=gen(t,-2.2);kat(G+17.8,6,-1.8);
 for(const[x,z,rx,rz]of[[-10.9-2.6,-2.5,.25,2.3],[-20,5.6-1.4,2.3,.25]])k([x,G+21,z],[rx,2.2,rz],25);
 kat(G+23.8,1,.8);A.boru([-20.3,G+24.8,-2.5],[-20.3,G+32,-2.5],1.5,.7,U,10);A.yuzey((u,v)=>{const g=u*6.2832,w=v*Math.PI;return[-20.3+Math.cos(g)*1.7*Math.sin(w),G+33.2-1.7*Math.cos(w),-2.5+Math.sin(g)*1.7*Math.sin(w)]},18,12,26);
 for(const[y,l]of[[27,4.5],[29.5,3.4]])for(const g of[0,1.57]){A.boru([-20.3-Math.cos(g)*l,G+y,-2.5-Math.sin(g)*l],[-20.3+Math.cos(g)*l,G+y,-2.5+Math.sin(g)*l],.14,.14,U,5);for(const s of[-1,1])k([-20.3+s*Math.cos(g)*l,G+y+.6,-2.5+s*Math.sin(g)*l],[.35,.5,.35],26)}
 // arka kule, bacalar, küreler, döner radar
 t=ok(-28,-14,-45,-31,3);kat(G+11,3,.4,true);kat(G+14,5,-1.2);kat(G+19,.8,.7);A.boru([-21,G+19.8,-38],[-21,G+27,-38],.9,.35,U,8);k([-21,G+22.5,-38],[3.6,.9,.3],25);
 for(const z of[-27,-20]){pr(G+14,G+18.5,ok(-24.5,-17,z-2.6,z+2.6,1),ok(-24,-17.5,z-2.2,z+1.8,1));k([-20.7,G+18.6,z-.2],[2.6,.12,1.6],25)}
 for(const[x,y,z,r]of[[-26,15.2,-30,1.5],[-16,15.2,-30,1.5],[-25.5,12.3,-12.5,1.2]])A.yuzey((u,v)=>{const g=u*6.2832,w=v*Math.PI;return[x+Math.cos(g)*r*Math.sin(w),G+y-r*Math.cos(w),z+Math.sin(g)*r*Math.sin(w)]},16,10,26);
 for(let i=0;i<16;i++)k([-12.15,G+2.5+(i%2)*4,-43+i*2.3],[.12,i%2?.5:1,i%2?.5:.45],25);for(const z of[-44,-4,5])A.boru([-13,G+11,z],[-13,G+17,z],.07,.03,U,5);
 // güverte araçları
 for(const[x,z]of[[-10,18],[-23,-54],[-9.5,-88]]){k([x,G+.8,z],[1,.6,2.2],27);k([x,G+1.6,z-1],[.8,.4,.7],23)}
 // demir ve kenar ışıkları
 for(const s of[-1,1]){const p=nok(.955,.70);k([s*(p[0]+.25),p[1],p[2]],[.5,1.5,.8],25);k([s*(p[0]+.5),p[1]-.7,p[2]],[.25,1.1,.25],26)}
 for(let z=-126;z<126;z+=12)for(const K of[GP,GS])A.kutu([ara(K,z)-Math.sign(ara(K,z))*.5,guv(z)+.14,z],[.16,.14,.16],MZ.isik,3);
 return A.dizi()}
// güvertede duran KIZILELMA'lar: [x,z,yön(derece)]
const PARK=[[-26,16,52],[-26,27,52],[-26,38,52],[-26,49,52],[-26,60,52],[-26,71,52],[34,-112,-118],[34,-99,-118],[34,-86,-118],[-25,-62,60],[-25,-74,60],[-25,-86,60],[-25,-98,60],[-25,-110,60]];

// karşılaştırma ve tersane parçaları. Malzeme 40 çim (aC: saha içi x,z), 41 havalimanı pisti
const YK=105,YE=68;
function saha(k){const A=new Ag(),z0=-142+k*YK,L=k==2?YK/2:YK,n=Math.round(L/3.5),P=(x,i,d=0)=>[x,guv(z0+i*L/n)+1.15-d,z0+i*L/n],c=(p,ic=0)=>A.kose(p,[0,1,0],40,ic,[p[0],0,p[2]-z0]);
 for(let i=0;i<n;i++){const a=P(-34,i),b=P(34,i),d=P(-34,i+1),e=P(34,i+1);for(const p of[a,d,e,a,e,b])c(p);for(const x of[-34,34])A.dort(P(x,i),P(x,i+1),P(x,i+1,.9),P(x,i,.9),7)}
 for(const i of[0,n])A.dort(P(-34,i),P(34,i),P(34,i,.9),P(-34,i,.9),7);
 // kaleler
 const gol=(z,s)=>{const y=guv(z)+1.15;for(const x of[-3.66,3.66]){A.boru([x,y,z],[x,y+2.44,z],.12,.12,26,8);A.boru([x,y+2.44,z],[x,y,z+s*2],.06,.06,26,6)}A.boru([-3.66,y+2.44,z],[3.66,y+2.44,z],.12,.12,26,8)};gol(z0+.3,1);if(k<2)gol(z0+L-.3,-1);return A.dizi()}
const PB=2820,PX=105;
function pist(){const A=new Ag(),y=3,z0=-142,n=60;for(let i=0;i<n;i++){const a=z0+PB*i/n,b=z0+PB*(i+1)/n;for(const[x,z]of[[-22.5,a],[-22.5,b],[22.5,b],[-22.5,a],[22.5,b],[22.5,a]])A.kose([PX+x,y,z],[0,1,0],41,0,[x,0,z-z0])}A.kutu([PX,y-1.55,z0+PB/2],[30,1.5,PB/2+8],7);return A.dizi()}
function tersane(){const A=new Ag(),Y=27,k=(c,h,m=Y)=>A.kutu(c,h,m);A.kutu([0,-2.5,0],[66,3.2,168],7);
 for(const z of[-52,46]){for(const s of[-1,1]){for(const d of[-9,9]){A.boru([s*54,0,z+d],[s*54,74,z+d*.35],1.5,1.1,Y,8);k([s*54,1.2,z+d],[2.4,1.2,2.6],8)}k([s*54,34,z],[1,1,7]);k([s*54,58,z],[1,1,5.4])}
  for(const d of[-3.4,3.4]){k([0,76,z+d],[60,2.2,.9]);for(let i=-9;i<9;i++)A.boru([i*6,74,z+d],[i*6+3,78,z+d],.25,.25,8,5)}k([14,79.5,z],[5,1.6,4.5],8)}
 say.k(9);for(let i=0;i<26;i++){const s=i%2?1:-1,z=-150+i*11.8;k([s*(46+say.r()*3),.7+1.2,z],[2.4,1.2,1.2+4*say.r()],i%3?8:9)}
 return A.dizi()}
function cubuk(){const A=new Ag();A.boru([0,0,0],[0,0,1],1,1,MZ.celik,10);return A.dizi()}
// uçağın altındaki durdurma kancası: kök (0,0,0), uç -z yönünde
const KBOY=3.1;function kanca(){const A=new Ag();A.boru([0,0,.1],[0,0,-KBOY],.075,.06,MZ.fuze,12);for(let i=0;i<4;i++)A.boru([0,0,-.5-i*.62],[0,0,-.8-i*.62],.079,.079,MZ.koyu,12);A.yuzey((u,v)=>{const g=u*6.2832,w=v*3.6,r=.16;return[Math.cos(g)*.075,-.0+r-(r+Math.sin(g)*.06)*Math.cos(w),-KBOY-(r+Math.sin(g)*.06)*Math.sin(w)]},10,12,MZ.celik);return A.dizi()}
