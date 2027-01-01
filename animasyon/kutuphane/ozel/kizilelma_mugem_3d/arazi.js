// arazi.js - "displacement": düz zemin yükseklik haritasıyla dağa çevrilir, sonra su erozyonu yaşatılır. Node'da bir kez çalışır.
// node arazi.js <cikti.f32>  -> 1024x1024 float32 (metre), alan 6144 m
const fs=require('fs'),N=1024,L=6144,H=new Float32Array(N*N);
let s=20261227;const R=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};
const P=new Uint8Array(512),G=[];for(let i=0;i<256;i++){P[i]=i;const a=R()*6.2832;G.push([Math.cos(a),Math.sin(a)])}for(let i=255;i>0;i--){const j=R()*(i+1)|0;[P[i],P[j]]=[P[j],P[i]]}for(let i=0;i<256;i++)P[256+i]=P[i];
const gur=(x,y)=>{const X=Math.floor(x),Y=Math.floor(y),a=x-X,b=y-Y,q=(i,j)=>{const g=G[P[P[(X+i)&255]+((Y+j)&255)]];return g[0]*(a-i)+g[1]*(b-j)},f=t=>t*t*t*(t*(t*6-15)+10),u=f(a),v=f(b);const m=q(0,0)*(1-u)+q(1,0)*u,n=q(0,1)*(1-u)+q(1,1)*u;return(m*(1-v)+n*v)*1.5};
const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const vadi=z=>Math.sin(z/900)*210+Math.sin(z/390+1)*60;               // vadi ekseni x(z)
for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i/N-.5)*L,z=(j/N-.5)*L,wx=x+gur(x/700+9,z/700)*150,wz=z+gur(x/700,z/700+5)*150;
 let r=0,a=1,f=1/1150,w=1;for(let o=0;o<7;o++){let n=1-Math.abs(gur(wx*f+o*7.3,wz*f-o*3.1))*1.55;n=Math.max(0,n);n*=n*w;w=Math.min(1,n*1.9);r+=n*a;a*=.5;f*=2.07}
 const d=Math.abs(x-vadi(z)),k=ss(120,1050,d),k2=ss(700,2600,d);H[j*N+i]=r*(60+470*k+330*k2)+k*110+k2*140+gur(x/210,z/210)*14*(1-k)}
// damlacık erozyonu
const cap=N*N*.24|0,yari=2,firca=[];for(let y=-yari;y<=yari;y++)for(let x=-yari;x<=yari;x++){const w=Math.max(0,yari+.5-Math.hypot(x,y));if(w)firca.push([x,y,w])}const tw=firca.reduce((a,b)=>a+b[2],0);
const og=L/N;for(let d=0;d<cap;d++){let x=2+R()*(N-5),y=2+R()*(N-5),dx=0,dy=0,hiz=1,su=1,tor=0;for(let k=0;k<44;k++){const X=x|0,Y=y|0,u=x-X,v=y-Y,i=Y*N+X,a=H[i],b=H[i+1],c=H[i+N],e=H[i+N+1];const gx=((b-a)*(1-v)+(e-c)*v)/og,gy=((c-a)*(1-u)+(e-b)*u)/og,h=a*(1-u)*(1-v)+b*u*(1-v)+c*(1-u)*v+e*u*v;
 dx=dx*.08-gx*.92;dy=dy*.08-gy*.92;const l=Math.hypot(dx,dy);if(l<1e-5)break;dx/=l;dy/=l;x+=dx;y+=dy;if(x<2||y<2||x>N-4||y>N-4)break;const X2=x|0,Y2=y|0,u2=x-X2,v2=y-Y2,i2=Y2*N+X2,h2=H[i2]*(1-u2)*(1-v2)+H[i2+1]*u2*(1-v2)+H[i2+N]*(1-u2)*v2+H[i2+N+1]*u2*v2,dh=(h2-h)/og;
 const kap=Math.max(-dh,.015)*hiz*su*5;if(tor>kap||dh>0){const q=dh>0?Math.min(dh,tor):(tor-kap)*.25;tor-=q;const m=q*og;H[i]+=m*(1-u)*(1-v);H[i+1]+=m*u*(1-v);H[i+N]+=m*(1-u)*v;H[i+N+1]+=m*u*v}else{const q=Math.min((kap-tor)*.32,-dh);for(const[p,r,w]of firca)H[i+r*N+p]-=q*og*w/tw;tor+=q}hiz=Math.sqrt(Math.max(.01,hiz*hiz-dh*4));su*=.985}}
fs.writeFileSync(process.argv[2],Buffer.from(H.buffer));let a=1e9,b=-1e9;for(const h of H){a=Math.min(a,h);b=Math.max(b,h)}console.log('yükseklik',a|0,b|0);
