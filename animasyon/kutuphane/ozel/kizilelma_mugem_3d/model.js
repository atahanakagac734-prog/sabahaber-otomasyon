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
const YUVA={x:1.0,z0:-2.7,z1:2.0,y:-1.15,ust:-.3};       // gövde altındaki kapaklı yuva
const cl01=x=>Math.min(1,Math.max(0,x));
// "procedural destruction": kapalı dışbükey yüzey Voronoi hücreleriyle gerçek parçalara bölünür
function parcala(A,yuz,T,m,mi){const kes=(F,o,nn)=>{const cik=[],kap=[];for(const f of F){const q=[],P=f.p;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],da=v3.d(v3.s(a,o),nn),db=v3.d(v3.s(b,o),nn);if(da<=0)q.push(a);if(da*db<0){const r=v3.m(a,b,da/(da-db));q.push(r);kap.push(r)}}if(q.length>2)cik.push({p:q,ic:f.ic})}
  if(kap.length>2){const c=v3.k(kap.reduce(v3.a),1/kap.length),y=Math.abs(nn[1])<.9?[0,1,0]:[1,0,0],s=v3.n(v3.x(nn,y)),t=v3.x(nn,s);kap.sort((a,b)=>Math.atan2(v3.d(v3.s(a,c),t),v3.d(v3.s(a,c),s))-Math.atan2(v3.d(v3.s(b,c),t),v3.d(v3.s(b,c),s)));cik.push({p:kap,ic:1})}return cik};
 T.forEach((c,i)=>{let F=yuz;T.forEach((d,j)=>{if(i!=j&&F.length)F=kes(F,v3.m(c,d,.5),v3.n(v3.s(d,c)))});if(!F.length)return;const N=F.flatMap(f=>f.p),o=v3.k(N.reduce(v3.a),1/N.length);for(const f of F)for(let k=1;k<f.p.length-1;k++)A.uc(f.p[0],f.p[k],f.p[k+1],f.ic?mi:m,f.ic,o)})}
// köşe başına çevresel gölge (AO): model 44 yönden derinlik haritasına çizilir, açıkta kalan oran aC.x'e yazılır
function aoPisir(v,R=8.2,n=320,yon=44){const nk=v.length/11,top=new Float32Array(nk),gor=new Float32Array(nk),z=new Float32Array(n*n),q=new Float32Array(nk*3);
 for(let d=0;d<yon;d++){const y=1-2*(d+.5)/yon,r=Math.sqrt(1-y*y),g=d*2.39996,D=[Math.cos(g)*r,y,Math.sin(g)*r],s=v3.n(v3.x(D,Math.abs(y)<.9?[0,1,0]:[1,0,0])),t=v3.x(s,D);z.fill(-1e9);
  for(let i=0;i<nk;i++){const o=i*11,p=[v[o],v[o+1],v[o+2]];q[i*3]=(v3.d(p,s)/R*.5+.5)*n;q[i*3+1]=(v3.d(p,t)/R*.5+.5)*n;q[i*3+2]=v3.d(p,D)}
  for(let i=0;i<nk;i+=3){const a=i*3,x0=q[a],y0=q[a+1],x1=q[a+3],y1=q[a+4],x2=q[a+6],y2=q[a+7],ar=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);if(Math.abs(ar)<1e-6)continue;const X0=Math.max(0,Math.ceil(Math.min(x0,x1,x2)-.5)),X1=Math.min(n-1,Math.floor(Math.max(x0,x1,x2)-.5)),Y0=Math.max(0,Math.ceil(Math.min(y0,y1,y2)-.5)),Y1=Math.min(n-1,Math.floor(Math.max(y0,y1,y2)-.5));
   for(let Y=Y0;Y<=Y1;Y++)for(let X=X0;X<=X1;X++){const px=X+.5,py=Y+.5,w1=((px-x0)*(y2-y0)-(x2-x0)*(py-y0))/ar,w2=((x1-x0)*(py-y0)-(px-x0)*(y1-y0))/ar;if(w1<0||w2<0||w1+w2>1)continue;const h=q[a+2]*(1-w1-w2)+q[a+5]*w1+q[a+8]*w2;if(h>z[Y*n+X])z[Y*n+X]=h}}
  for(let i=0;i<nk;i++){const o=i*11,w=v[o+3]*D[0]+v[o+4]*D[1]+v[o+5]*D[2];if(w<=.05)continue;const e=.05,p=[v[o]+v[o+3]*e,v[o+1]+v[o+4]*e,v[o+2]+v[o+5]*e],X=Math.min(n-1,Math.max(0,(v3.d(p,s)/R*.5+.5)*n|0)),Y=Math.min(n-1,Math.max(0,(v3.d(p,t)/R*.5+.5)*n|0));top[i]+=w;if(z[Y*n+X]<v3.d(p,D)+.06)gor[i]+=w}}
 for(let i=0;i<nk;i++)v[i*11+8]=top[i]?gor[i]/top[i]:1;return v}
// ---------- çam: uzak (az üçgen) ve yakın (dallı). Birim boy 1; ic = dal ucuna doğru 0..1
function cam_(yakin){say.k(11);const A=new Ag();const kat=yakin?15:5,yan=yakin?13:6;A.boru([0,0,0],[0,.9,0],.018,.004,MZ.koyu,yakin?7:4);
 for(let k=0;k<kat;k++){const t=k/kat,y=.1+.86*t,r=(.235*(1-t)**.85+.012)*(yakin?1:1.05),h=yakin?.115*(1-t*.5):.27*(1-t*.55),d=say.r()*6;for(let i=0;i<yan;i++){const g=d+i/yan*6.2832,w=6.2832/yan*(yakin?.78:.56),rr=r*(.72+.5*say.r()),dus=h*(.55+.35*say.r()),
   a=[0,y+h*.55,0],b=[Math.cos(g-w)*rr*.72,y-dus*.45,Math.sin(g-w)*rr*.72],c=[Math.cos(g)*rr,y-dus,Math.sin(g)*rr],e=[Math.cos(g+w)*rr*.72,y-dus*.45,Math.sin(g+w)*rr*.72];
   const n=q=>v3.n([q[0]*3+Math.cos(g)*.3,.55+.1,q[2]*3+Math.sin(g)*.3]);for(const[p,ic]of[[a,0],[b,.75],[c,1],[a,0],[c,1],[e,.75]])A.kose(p,n(p),20,ic)}}return A.dizi()}

