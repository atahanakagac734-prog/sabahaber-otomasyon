// model.js - "procedural modeling": KAAN, füze, radar kulesi ve çam ağacı kodla parça parça kurulur. Ölçüler metre.
// Uçak ekseni: +Z burun, +Y yukarı, +X sol kanat. Köşe biçimi: konum3 normal3 malzeme1 iç1 parçaMerkezi3 (11 sayı)
const MZ={boya:0,cam:1,egzoz:2,kanal:3,fuze:4,bant:5,yuva:6,beton:7,celik:8,kirmizi:9,isik:10,koyu:11,baslik:12,kapak:13};
const v3={a:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],s:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],k:(a,k)=>[a[0]*k,a[1]*k,a[2]*k],d:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],
 x:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],n:a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]},m:(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k)};
const say=(()=>{let s=7;return{k:t=>{s=t},r:()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}})();
// anahtar değerler arası yumuşak (Catmull) eğri: [[z,deger],...]
function yum(K){K=[...K].sort((a,b)=>a[0]-b[0]);const n=K.length,m=K.map((_,i)=>{const s=j=>(K[j+1][1]-K[j][1])/(K[j+1][0]-K[j][0]);return i==0?s(0):i==n-1?s(n-2):(s(i-1)+s(i))/2});
 return z=>{if(z<=K[0][0])return K[0][1];if(z>=K[n-1][0])return K[n-1][1];let i=0;while(z>K[i+1][0])i++;const h=K[i+1][0]-K[i][0],u=(z-K[i][0])/h,a=u*u*(3-2*u);return K[i][1]*(1-a)+K[i+1][1]*a+h*(m[i]*u*(1-u)**2-m[i+1]*u*u*(1-u))}}
class Ag{constructor(){this.v=[]}
 kose(p,n,m,ic=0,c=[0,0,0]){this.v.push(...p,...n,m,ic,...c)}
 uc(a,b,c,m,ic=0,q){const n=v3.n(v3.x(v3.s(b,a),v3.s(c,a)));for(const p of[a,b,c])this.kose(p,n,m,ic,q)}
 dort(a,b,c,d,m,ic=0,q){this.uc(a,b,c,m,ic,q);this.uc(a,c,d,m,ic,q)}
 // f(u,v) yüzeyi, yumuşak normal; ayna: x -> -x kopyası da eklenir
 yuzey(f,nu,nv,m,ayna=false,ic=0){const P=[];for(let j=0;j<=nv;j++){P.push([]);for(let i=0;i<=nu;i++)P[j].push(f(i/nu,j/nv))}
  const N=P.map((r,j)=>r.map((p,i)=>{let a=v3.s(P[j][Math.min(nu,i+1)],P[j][Math.max(0,i-1)]),b=v3.s(P[Math.min(nv,j+1)][i],P[Math.max(0,j-1)][i]);
   if(Math.hypot(...a)<1e-5){const j2=j<nv/2?j+1:j-1;a=v3.s(P[j2][Math.min(nu,i+1)],P[j2][Math.max(0,i-1)])}return v3.n(v3.x(a,b))}));
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++)for(const[jj,ii]of[[j,i],[j,i+1],[j+1,i+1],[j,i],[j+1,i+1],[j+1,i]]){const p=P[jj][ii],n=N[jj][ii];this.kose(p,n,m,ic)}
  if(ayna)this.yuzey((u,v)=>{const p=f(u,v);return[-p[0],p[1],p[2]]},nu,nv,m,false,ic)}
 kutu(c,h,m,ic=0,R=p=>p){const k=[];for(let i=0;i<8;i++)k.push(R([c[0]+(i&1?h[0]:-h[0]),c[1]+(i&2?h[1]:-h[1]),c[2]+(i&4?h[2]:-h[2])]));for(const q of[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]])this.dort(k[q[0]],k[q[1]],k[q[2]],k[q[3]],m,ic)}
 // iki nokta arasında boru
 boru(a,b,r0,r1,m,n=8,ic=0){const d=v3.n(v3.s(b,a)),y=Math.abs(d[1])<.9?[0,1,0]:[1,0,0],s=v3.n(v3.x(d,y)),t=v3.x(s,d);this.yuzey((u,v)=>{const g=u*2*Math.PI,r=r0+(r1-r0)*v,c=v3.m(a,b,v);return[0,1,2].map(i=>c[i]+(s[i]*Math.cos(g)+t[i]*Math.sin(g))*r)},n,1,m,false,ic)}
 // dönel yüzey (eksen z): profil [[z,r],...]
 donel(pr,m,n=24,o=[0,0,0],ic=0,yivli=0){for(let j=0;j<pr.length-1;j++)this.yuzey((u,v)=>{const g=u*2*Math.PI,z=pr[j][0]+(pr[j+1][0]-pr[j][0])*v,r=(pr[j][1]+(pr[j+1][1]-pr[j][1])*v)*(1+yivli*(Math.abs(Math.sin(g*8))**.5-.7));return[o[0]+Math.cos(g)*r,o[1]+Math.sin(g)*r,o[2]+z]},n,1,m,false,ic)}
 dizi(){return new Float32Array(this.v)}}
// ---------- KAAN
const YUVA={x:1.0,z0:-2.7,z1:2.0,y:-1.15,ust:-.3};       // gövde altındaki kapaklı yuva
function kaan(){const A=new Ag();
 // ön gövde: çeneli (chine) kesit
 const xc=yum([[10,.015],[9.5,.2],[9,.34],[8,.57],[7,.76],[6,.91],[5,1.02],[4,1.09],[3,1.14],[2,1.17],[1,1.15]]);
 const yc=yum([[10,-.12],[8,-.1],[6,-.02],[4,.12],[2,.24],[1,.26]]);
 const yt=yum([[10,-.105],[9.5,.0],[9,.1],[8,.28],[7,.44],[6,.58],[5,.72],[4,.93],[3.2,1.13],[2.4,1.24],[1,1.17],[-1,1.0],[-3.5,.84],[-6,.55],[-8.3,.12]]);
 const yb=yum([[10,-.135],[9.5,-.26],[9,-.36],[8,-.54],[7,-.7],[6,-.85],[5,-.98],[4,-1.07],[3,-1.12],[2,-1.13],[1,-1.13]]);
 const ust=(zz,X,Yc,e)=>(u,v)=>{const z=zz(v),a=u*Math.PI/2,s=Math.sin(a),c=Math.cos(a);return[X(z)*s,Yc(z)+(yt(z)-Yc(z))*Math.pow(Math.max(c,0),e(z)),z]};
 const zo=v=>10-v*8.6;
 A.yuzey(ust(zo,xc,yc,z=>1.12),14,56,MZ.boya,true);
 A.yuzey((u,v)=>{const z=zo(v),a=u*Math.PI/2,s=Math.sin(a),c=Math.cos(a),k=1.25+.45*cl01((8-z)/5);return[xc(z)*Math.pow(c,1/k*1.0),yc(z)+(yb(z)-yc(z))*Math.pow(s,k*.72),z]},14,56,MZ.boya,true);
 // arka gövde + hava alıkları (paralelkenar kesit), alık ağzı eğik
 const X=yum([[3.3,2.12],[2,2.22],[0,2.3],[-3,2.26],[-5.5,2.05],[-8.3,1.72]]),YC=yum([[3.3,.24],[1,.2],[-3,.13],[-8.3,.05]]);
 const XB=yum([[3.3,1.5],[1,1.55],[-2.8,1.55],[-5,1.5],[-8.3,1.3]]),YB=yum([[3.3,-1.13],[2.2,-1.15],[-2.9,-1.15],[-3.6,-1.1],[-5,-.8],[-7,-.35],[-8.3,-.1]]);
 const egik=(x,y,z)=>{const s=cl01((z-.6)/2.6);return z+s*s*((y-.2)*.62-(x-2.1)*.5-.35)};
 const zb=v=>3.3-v*11.6,yt2=z=>z>1.6?yt(z)-.42*cl01((z-1.6)/1.7)-.02:yt(z);
 A.yuzey((u,v)=>{const z=zb(v),a=u*Math.PI/2,s=Math.sin(a),c=Math.cos(a),x=X(z)*s,y=YC(z)+(yt2(z)-YC(z))*Math.pow(Math.max(c,0),2.1);return[x,y,egik(x,y,z)]},20,64,MZ.boya,true);
 // yan + yuvarlatılmış alt köşe + düz karın
 const alt=(u,z,pay=0)=>{const x0=X(z)-pay,y0=YC(z)-pay*.4,x1=XB(z)-pay*.6,y1=YB(z)+pay,r=.16;let p;const L=[x0+(x1-x0)*(1-r),y0+(y1-y0)*(1-r)],R=[x1-(x1)*r*1.1,y1];
  if(u<.4){const k=u/.4;p=[x0+(L[0]-x0)*k+.05*Math.sin(k*Math.PI),y0+(L[1]-y0)*k]}else if(u<.65){const k=(u-.4)/.25,a=(1-k)**2,b=2*k*(1-k),c=k*k;p=[a*L[0]+b*x1+c*R[0],a*L[1]+b*y1+c*y1]}else{const k=(u-.65)/.35;p=[R[0]*(1-k),y1]}return p};
 A.yuzey((u,v)=>{const z=zb(v),[x,y]=alt(u,z);return[x,y,egik(x,y,z)]},40,70,MZ.boya,true);
 // alık içi: aynı kesitin küçülerek içeri giden kopyası
 const ZI=v=>3.3-v*4.2,pay=v=>.045+.5*v*v;
 A.yuzey((u,v)=>{const z=ZI(v),[x,y]=alt(u,z,pay(v));return[Math.max(x,.4),y,egik(x,y,z)]},30,14,MZ.kanal,true);
 A.yuzey((u,v)=>{const z=ZI(v),a=u*Math.PI/2,s=Math.sin(a),c=Math.cos(a),x=(X(z)-pay(v))*s,y=YC(z)-pay(v)*.4+(yt2(z)-pay(v)-YC(z))*Math.pow(Math.max(c,0),2.1);return[x,y,egik(x,y,z)]},16,14,MZ.kanal,true);
 A.yuzey((u,v)=>{const p=v*.045,[x,y]=alt(u,3.3,p);return[x,y,egik(x,y,3.3)+Math.sin(v*Math.PI)*.02]},40,3,MZ.boya,true);
 A.yuzey((u,v)=>{const a=u*Math.PI/2,s=Math.sin(a),c=Math.cos(a),p=v*.045,x=(X(3.3)-p)*s,y=YC(3.3)-p*.4+(yt2(3.3)-p-YC(3.3))*Math.pow(c,2.1);return[x,y,egik(x,y,3.3)]},16,3,MZ.boya,true);
 // motor gövdeleri ve lüleler
 const nr=yum([[-3.0,.4],[-3.8,.74],[-5,.82],[-7,.8],[-8.3,.7]]),ny=yum([[-3.0,-.45],[-4,-.4],[-6,-.28],[-8.3,-.2]]);
 for(const s of[-1,1]){A.yuzey((u,v)=>{const z=-3.0-v*5.3,g=u*2*Math.PI;return[s*.98+Math.cos(g)*nr(z)*1.06,ny(z)+Math.sin(g)*nr(z),z]},32,26,MZ.boya);
  const o=[s*.98,-.2,0];A.donel([[-8.25,.66],[-8.7,.68],[-9.05,.62],[-9.45,.52]],MZ.egzoz,64,o,0,.05);A.donel([[-9.45,.5],[-8.9,.44],[-8.3,.5],[-7.6,.52]],MZ.egzoz,32,o,1);A.donel([[-7.62,.52],[-7.6,0]],MZ.isik,24,o,1)}
 // kuyruk iğnesi
 A.yuzey((u,v)=>{const g=u*2*Math.PI,k=1-v*.75;return[Math.cos(g)*.3*k,-.05+Math.sin(g)*.17*k,-7.8-v*1.7]},16,6,MZ.boya);
 // kanat, yatay ve dikey kuyruk: P(s) -> hücum/firar kenarı; mercek kesit
 const kanat=(f,ns,nc,t,ayna=true)=>{for(const yon of[1,-1])A.yuzey((u,v)=>{const{l,f:q,n,k}=f(v),c=u,h=yon*t*k*Math.pow(4*c*(1-c),.62)*(1.25-.5*c),p=v3.m(l,q,c);return v3.a(p,v3.k(n,h))},nc,ns,MZ.boya,ayna);
  A.yuzey((u,v)=>{const{l,f:q,n,k}=f(1),h=(v*2-1)*t*k*Math.pow(4*u*(1-u),.62)*(1.25-.5*u);return v3.a(v3.m(l,q,u),v3.k(n,h))},nc,2,MZ.boya,ayna)};
 const LE=x=>x<2.75?2.5-(x-1.9)/.85*1.75:.75-(x-2.75)*1.02,TE=x=>-6.1+(x-1.9)*.30;
 kanat(v=>{const x=1.9+(v<.18?v/.18*.85:.85+(v-.18)/.82*3.95),y=.14-(x-1.9)*.03;return{l:[x,y,LE(x)],f:[x,y,TE(x)],n:[0,1,0],k:1-.72*v}},22,18,.15);
 kanat(v=>({l:[1.75+3.05*v,.02-.05*v,-6.5-2.35*v],f:[1.75+3.05*v,.02-.05*v,-9.5-.55*v],n:[0,1,0],k:1-.6*v}),6,14,.075);
 const ct=27*Math.PI/180;kanat(v=>({l:[1.62+Math.sin(ct)*3.15*v,.12+Math.cos(ct)*3.15*v,-4.1-2.65*v],f:[1.62+Math.sin(ct)*3.15*v,.12+Math.cos(ct)*3.15*v,-7.95-.75*v],n:[Math.cos(ct),-Math.sin(ct),0],k:1-.55*v}),8,14,.09);
 // kanopi (altın-duman cam) + çerçeve
 const ch=yum([[6.15,.56],[5.7,.83],[5.1,1.14],[4.4,1.38],[3.8,1.46],[3.1,1.38],[2.4,1.23]]),cw=yum([[6.15,.02],[5.8,.27],[5.2,.44],[4.4,.54],[3.4,.54],[2.7,.42],[2.4,.3]]);
 A.yuzey((u,v)=>{const z=6.15-v*3.75,a=u*Math.PI/2,b=Math.min(yt(z)-.12,ch(z)-.05);return[cw(z)*Math.pow(Math.sin(a),.85),b+(ch(z)-b)*Math.cos(a),z]},16,36,MZ.cam,true);
 // burun probu, alt sensör, antenler
 A.donel([[9.9,.03],[10.5,.018],[11,.006]],MZ.celik,10,[0,-.12,0]);A.boru([0,1.16,.6],[0,1.42,.42],.03,.012,MZ.boya,6);
 A.yuzey((u,v)=>{const g=u*Math.PI,q=v*Math.PI;return[Math.cos(g)*.17*Math.sin(q),-.66-Math.sin(g)*.17*Math.sin(q),7.2+Math.cos(q)*.34]},14,12,MZ.cam);
 // yuva içi: kutu, kirişler, borular
 const b=YUVA,d=.02;A.dort([-b.x,b.ust,b.z0],[b.x,b.ust,b.z0],[b.x,b.ust,b.z1],[-b.x,b.ust,b.z1],MZ.yuva,1);
 for(const s of[-1,1])A.dort([s*b.x,b.y,b.z0],[s*b.x,b.y,b.z1],[s*b.x,b.ust,b.z1],[s*b.x,b.ust,b.z0],MZ.yuva,1);
 for(const z of[b.z0,b.z1])A.dort([-b.x,b.y,z],[b.x,b.y,z],[b.x,b.ust,z],[-b.x,b.ust,z],MZ.yuva,1);
 for(let i=0;i<9;i++){const z=b.z0+.3+i*.52;A.kutu([0,b.ust-.03,z],[b.x-d,.035,.035],MZ.yuva,1);for(const s of[-1,1])A.kutu([s*(b.x-.04),(b.y+b.ust)/2,z],[.03,.4,.03],MZ.yuva,1)}
 for(const s of[-1,1]){A.boru([s*.93,-.42,b.z0],[s*.93,-.42,b.z1],.03,.03,MZ.celik,8,1);A.boru([s*.93,-.52,b.z0],[s*.93,-.52,b.z1],.02,.02,MZ.kirmizi,8,1);for(let i=0;i<4;i++)A.kutu([s*.96,b.ust-.02,-2.1+i*1.2],[.02,.02,.16],MZ.isik,2)}
 return A.dizi()}
const cl01=x=>Math.min(1,Math.max(0,x));
// kapak kanadı: menteşesi x=0'da, +x yönüne w kadar uzanır (testere uçlar shader'da kesilir)
function kapak(){const A=new Ag(),b=YUVA,w=b.x-.006,zc=(b.z0+b.z1)/2,L=(b.z1-b.z0)/2+.14;A.kutu([w/2,.016,zc],[w/2,.016,L],MZ.kapak);
 for(let i=0;i<7;i++)A.kutu([w/2,.05,b.z0+.45+i*.63],[w/2-.08,.02,.025],MZ.yuva,1);A.kutu([w*.35,.05,zc],[.02,.025,L-.25],MZ.yuva,1);A.kutu([w*.8,.05,zc],[.02,.025,L-.25],MZ.yuva,1);
 for(let i=0;i<4;i++)A.boru([.03,.05,b.z0+.7+i*1.1],[w*.55,.07,b.z0+.85+i*1.1],.02,.02,MZ.celik,6,1);return A.dizi()}
// ---------- füze (temsili): gövde + kanatçıklar. R yarıçap, boy 3.7
const FR=.105,FP=[[1.85,.004],[1.78,.03],[1.62,.062],[1.4,.09],[1.15,FR],[-1.75,FR],[-1.85,.085]];
function kanatcik(A,g,z,b,ck,ct,m,mer){const c=Math.cos(g),s=Math.sin(g),q=(r,zz,h)=>[c*r-s*h,s*r+c*h,zz],h=.008;const k=[[FR*.9,z+ck/2],[FR+b,z-ck/2+ct],[FR+b,z-ck/2],[FR*.9,z-ck/2]];
 const a=k.map(([r,zz])=>q(r,zz,h)),d=k.map(([r,zz])=>q(r,zz,-h));A.dort(a[0],a[1],a[2],a[3],m,0,mer);A.dort(d[3],d[2],d[1],d[0],m,0,mer);for(let i=0;i<4;i++){const j=(i+1)%4;A.dort(a[i],d[i],d[j],a[j],m,0,mer)}}
const fmat=z=>z>1.12?MZ.baslik:(z>.72&&z<.86)||(z<-1.05&&z>-1.2)?MZ.kirmizi:MZ.fuze;
function fuze(){const A=new Ag(),pr=[...FP.slice(0,5),[1.12,FR],[.86,FR],[.72,FR],[-1.05,FR],[-1.2,FR],...FP.slice(5)];
 for(let j=0;j<pr.length-1;j++)A.donel([pr[j],pr[j+1]],fmat((pr[j][0]+pr[j+1][0])/2),24);A.donel([[-1.85,.085],[-1.84,0]],MZ.koyu,16);
 for(let i=0;i<4;i++){const g=Math.PI/4+i*Math.PI/2;kanatcik(A,g,.15,.2,.52,.06,MZ.koyu);kanatcik(A,g,-1.6,.2,.34,.14,MZ.koyu)}return A.dizi()}
function pilon(){const A=new Ag(),k=(z,y)=>[z,y];const P=[k(.75,.34),k(-.7,.34),k(-.55,.02),k(.45,.02)],h=.045;const a=P.map(([z,y])=>[h,y,z]),b=P.map(([z,y])=>[-h,y,z]);A.dort(a[0],a[1],a[2],a[3],MZ.boya);A.dort(b[3],b[2],b[1],b[0],MZ.boya);for(let i=0;i<4;i++){const j=(i+1)%4;A.dort(a[i],b[i],b[j],a[j],MZ.boya)}A.kutu([0,0,0],[.04,.03,.9],MZ.celik);return A.dizi()}
// "procedural destruction": füze gövdesi Voronoi hücreleriyle gerçek kapalı parçalara bölünür
function fuzeParca(tohum,n=44){say.k(tohum);const A=new Ag(),yan=14,yuz=[];const halka=FP.map(([z,r])=>[...Array(yan)].map((_,i)=>{const g=i/yan*2*Math.PI;return[Math.cos(g)*r,Math.sin(g)*r,z]}));
 for(let j=0;j<halka.length-1;j++)for(let i=0;i<yan;i++){const k=(i+1)%yan;yuz.push({p:[halka[j][i],halka[j][k],halka[j+1][k],halka[j+1][i]],ic:0})}yuz.push({p:[...halka[0]],ic:0},{p:[...halka.at(-1)],ic:0});
 const T=[...Array(n)].map(()=>{const g=say.r()*6.28,r=Math.sqrt(say.r())*FR;return[Math.cos(g)*r,Math.sin(g)*r,-1.8+3.6*say.r()]});
 const kes=(F,o,nn)=>{const cik=[],kap=[];for(const f of F){const q=[],P=f.p;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],da=v3.d(v3.s(a,o),nn),db=v3.d(v3.s(b,o),nn);if(da<=0)q.push(a);if(da*db<0){const m=v3.m(a,b,da/(da-db));q.push(m);kap.push(m)}}if(q.length>2)cik.push({p:q,ic:f.ic})}
  if(kap.length>2){const c=v3.k(kap.reduce(v3.a),1/kap.length),y=Math.abs(nn[1])<.9?[0,1,0]:[1,0,0],s=v3.n(v3.x(nn,y)),t=v3.x(nn,s);kap.sort((a,b)=>Math.atan2(v3.d(v3.s(a,c),t),v3.d(v3.s(a,c),s))-Math.atan2(v3.d(v3.s(b,c),t),v3.d(v3.s(b,c),s)));cik.push({p:kap,ic:1})}return cik};
 T.forEach((c,i)=>{let F=yuz;T.forEach((d,j)=>{if(i!=j&&F.length)F=kes(F,v3.m(c,d,.5),v3.n(v3.s(d,c)))});if(!F.length)return;const N=F.flatMap(f=>f.p),m=v3.k(N.reduce(v3.a),1/N.length);for(const f of F)for(let k=1;k<f.p.length-1;k++){const z=(f.p[0][2]+f.p[k][2])/2;A.uc(f.p[0],f.p[k],f.p[k+1],f.ic?MZ.koyu:fmat(z),f.ic,m)}});
 for(let i=0;i<4;i++){const g=Math.PI/4+i*Math.PI/2;for(const[z,ck,ct]of[[.15,.52,.06],[-1.6,.34,.14]])kanatcik(A,g,z,.2,ck,ct,MZ.koyu,[Math.cos(g)*.2,Math.sin(g)*.2,z])}return A.dizi()}
// ---------- radar istasyonu: kule (sabit) ve çanak (döner)
function kule(){const A=new Ag();A.kutu([0,1.2,0],[3.2,3.2,2.6],MZ.beton);A.kutu([0,4.5,0],[3.5,.16,2.9],MZ.beton);A.kutu([4.6,.6,-.6],[1.5,2.2,1.7],MZ.beton);A.kutu([4.6,2.9,-.6],[1.7,.12,1.9],MZ.beton);
 for(let i=0;i<3;i++){A.kutu([-1.9+i*1.9,2.7,2.61],[.55,.42,.03],MZ.isik,3);A.kutu([-1.9+i*1.9,2.2,2.66],[.68,.05,.1],MZ.celik)}A.kutu([4.6,.9,1.12],[.5,1,.04],MZ.koyu);
 for(const x of[-3.3,3.3])for(let i=0;i<=5;i++)A.boru([x,4.6,-2.7+i*1.08],[x,5.6,-2.7+i*1.08],.03,.03,MZ.celik,6);for(const z of[-2.7,2.7])for(let i=0;i<=6;i++)A.boru([-3.3+i*1.1,4.6,z],[-3.3+i*1.1,5.6,z],.03,.03,MZ.celik,6);
 for(const y of[5.1,5.6]){for(const x of[-3.3,3.3])A.boru([x,y,-2.7],[x,y,2.7],.03,.03,MZ.celik,6);for(const z of[-2.7,2.7])A.boru([-3.3,y,z],[3.3,y,z],.03,.03,MZ.celik,6)}
 // kafes kule
 const w=y=>1.5-.075*(y-4.6);for(let k=0;k<4;k++){const y0=4.6+k*1.5,y1=y0+1.5,q=(y,i)=>[[1,1],[1,-1],[-1,-1],[-1,1]].map(([a,b])=>[a*w(y),y,b*w(y)])[i%4];for(let i=0;i<4;i++){A.boru(q(y0,i),q(y1,i),.09,.09,MZ.celik,8);A.boru(q(y0,i),q(y1,i+1),.045,.045,MZ.celik,6);A.boru(q(y1,i),q(y0,i+1),.045,.045,MZ.celik,6);A.boru(q(y1,i),q(y1,i+1),.06,.06,MZ.celik,6)}}
 A.kutu([0,10.75,0],[1.35,.15,1.35],MZ.celik);A.yuzey((u,v)=>{const g=u*6.2832,r=.85-.2*v;return[Math.cos(g)*r,10.9+v*.9,Math.sin(g)*r]},24,1,MZ.celik);
 A.boru([-2.6,4.6,-2],[-2.6,12.5,-2],.05,.025,MZ.kirmizi,8);A.kutu([-2.6,12.55,-2],[.1,.12,.1],MZ.isik,4);for(let i=0;i<3;i++)A.boru([-3.3,8+i*1.3,-2],[-1.9,8+i*1.3,-2],.02,.02,MZ.celik,6);return A.dizi()}
function canak(){const A=new Ag(),R=4.3,D=1.25,y=r=>D*(r/R)**2;                    // çanak +Z'ye bakar, mafsal orijinde
 const f=(r,g,o)=>[Math.cos(g)*r,Math.sin(g)*r*.86,.9+y(r)+o];A.yuzey((u,v)=>f(R*(.02+.98*v),u*6.2832,0),56,12,MZ.fuze);A.yuzey((u,v)=>f(R*(.02+.98*v),u*6.2832,-.07),56,12,MZ.celik);A.yuzey((u,v)=>f(R,u*6.2832,-.07+.07*v),56,1,MZ.kirmizi);
 for(let i=0;i<16;i++){const g=i/16*6.2832;for(let k=0;k<4;k++)A.boru(f(R*(.1+k*.225),g,-.14),f(R*(.325+k*.225),g,-.12),.05,.04,MZ.celik,6)}for(const r of[.4,.7,.95])for(let i=0;i<28;i++)A.boru(f(R*r,i/28*6.2832,-.14),f(R*r,(i+1)/28*6.2832,-.14),.045,.045,MZ.celik,6);
 for(let i=0;i<3;i++)A.boru(f(R*.93,i/3*6.2832+.5,0),[0,0,4.1],.045,.045,MZ.celik,6);A.donel([[3.75,.12],[4.0,.3],[4.35,.3],[4.45,.1]],MZ.kirmizi,16);
 A.boru([0,0,-.6],[0,0,1],.55,.5,MZ.celik,16);A.kutu([0,-.1,-1.1],[.8,.6,.6],MZ.beton);for(const s of[-1,1]){A.boru([s*.75,-1.1,0],[s*.75,.1,0],.14,.14,MZ.celik,10);A.boru([s*.7,-.9,-.5],f(R*.55,s>0?-.6:3.74,-.15),.07,.05,MZ.celik,6)}A.kutu([0,-1.1,0],[1,.12,.8],MZ.celik);return A.dizi()}
// ---------- çam: uzak (az üçgen) ve yakın (dallı). Birim boy 1; ic = dal ucuna doğru 0..1
function cam_(yakin){say.k(11);const A=new Ag();const kat=yakin?15:5,yan=yakin?13:6;A.boru([0,0,0],[0,.9,0],.018,.004,MZ.koyu,yakin?7:4);
 for(let k=0;k<kat;k++){const t=k/kat,y=.1+.86*t,r=(.235*(1-t)**.85+.012)*(yakin?1:1.05),h=yakin?.115*(1-t*.5):.27*(1-t*.55),d=say.r()*6;for(let i=0;i<yan;i++){const g=d+i/yan*6.2832,w=6.2832/yan*(yakin?.78:.56),rr=r*(.72+.5*say.r()),dus=h*(.55+.35*say.r()),
   a=[0,y+h*.55,0],b=[Math.cos(g-w)*rr*.72,y-dus*.45,Math.sin(g-w)*rr*.72],c=[Math.cos(g)*rr,y-dus,Math.sin(g)*rr],e=[Math.cos(g+w)*rr*.72,y-dus*.45,Math.sin(g+w)*rr*.72];
   const n=q=>v3.n([q[0]*3+Math.cos(g)*.3,.55+.1,q[2]*3+Math.sin(g)*.3]);for(const[p,ic]of[[a,0],[b,.75],[c,1],[a,0],[c,1],[e,.75]])A.kose(p,n(p),20,ic)}}return A.dizi()}
if(typeof module!='undefined')module.exports={kaan,kapak,fuze,fuzeParca,kule,canak,cam_,pilon};
