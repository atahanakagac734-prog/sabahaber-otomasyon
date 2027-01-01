// hedef.js - jet motorlu insansız deneme hedefi, temsili füze, askı ve patlama parçaları. Eksen +Z burun. Temsili: gerçek bir aracın ölçüsü değil
function hedefUcak(){const A=new Ag(),K=MZ.kirmizi,B=MZ.fuze;
 const g=[[2.6,.01],[2.45,.11],[2.1,.21],[1.5,.29],[.4,.32],[-1.2,.31],[-2.1,.25],[-2.5,.19]],r=yum(g);
 const d=(a,b,m)=>A.yuzey((u,v)=>{const w=u*6.2832,z=a+(b-a)*v;return[Math.cos(w)*r(z),Math.sin(w)*r(z),z]},40,16,m);d(2.6,1.75,B);d(1.75,.9,K);d(.9,.55,B);d(.55,-1.5,K);d(-1.5,-1.8,B);d(-1.8,-2.5,K);
 // sırtta hava alığı, kuyrukta lüle
 A.yuzey((u,v)=>{const w=u*Math.PI,z=.2-1.9*v,k=.2*Math.sin(Math.min(1,v*3+.45)*1.57)*(1-.75*v*v);return[Math.cos(w)*k*1.05,.24+Math.sin(w)*k*1.25,z]},24,20,K);A.yuzey((u,v)=>{const w=u*Math.PI;return[Math.cos(w)*.135*v,.24+Math.sin(w)*.16*v,.19]},20,3,MZ.koyu);
 A.donel([[-2.45,.2],[-2.75,.165]],MZ.egzoz,28);A.donel([[-2.75,.155],[-2.4,.14]],MZ.koyu,28);A.donel([[-2.45,.14],[-2.44,0]],MZ.isik,20,[0,0,0],6);
 const kn=(o,p,q,s,t,n,m)=>{for(const y of[1,-1])A.yuzey((u,v)=>{const l=v3.m(o,q,v),f=v3.m(p,s,v),h=y*t*(1-.5*v)*Math.pow(4*u*(1-u),.6);return v3.a(v3.m(l,f,u),v3.k(n,h))},14,10,m);};
 for(const s of[-1,1]){kn([.27*s,-.06,.75],[.27*s,-.06,-.75],[1.75*s,-.04,-.45],[1.75*s,-.04,-1.0],.05,[0,1,0],K);kn([1.4*s,-.045,-.17],[1.4*s,-.045,-.95],[1.77*s,-.04,-.46],[1.77*s,-.04,-1.0],.052,[0,1,0],B);
  kn([.15*s,.1,-1.75],[.15*s,.1,-2.35],[.85*s,.62,-2.3],[.85*s,.62,-2.65],.03,[-.6*s,.8,0],K)}
 return A.dizi()}
function fuze(){const A=new Ag(),R=.1;A.donel([[1.9,.004],[1.84,.03],[1.7,.058],[1.5,.084],[1.3,R]],MZ.baslik,24);A.donel([[1.3,R],[.9,R]],MZ.fuze,24);A.donel([[.9,R+.001],[.82,R+.001]],MZ.bant,24);A.donel([[.82,R],[-1.8,R]],MZ.fuze,24);A.donel([[-1.8,R],[-1.86,.075]],MZ.koyu,24);A.donel([[-1.85,.075],[-1.84,0]],MZ.isik,16,[0,0,0],6);
 for(let i=0;i<4;i++){const g=Math.PI/4+i*Math.PI/2,c=Math.cos(g),s=Math.sin(g),f=(z0,z1,b,k)=>{const P=(r,z,e)=>[c*r-s*e,s*r+c*e,z],q=[[R,z0],[R+b,z0-k],[R+b,z1],[R,z1]];for(const e of[-.007,.007])A.dort(...q.map(([r,z])=>P(r,z,e)),MZ.koyu);for(let j=0;j<3;j++)A.dort(P(...q[j],-.007),P(...q[j],.007),P(...q[j+1],.007),P(...q[j+1],-.007),MZ.koyu)};f(.25,-.15,.19,.24);f(-1.3,-1.72,.22,.2)}
 return A.dizi()}
const ASKI=y=>[2.7*y,-.30,-2.3];
function pilon(){const A=new Ag();for(const y of[1,-1]){A.kutu([2.7*y,-.10,-2.6],[.035,.11,.62],MZ.koyu);A.kutu([2.7*y,-.18,-2.5],[.05,.025,.95],MZ.fuze)}return A.dizi()}
function enkaz(){const A=new Ag();say.k(23);for(let i=0;i<90;i++){const c=[(say.r()-.5)*.9,(say.r()-.5)*.5,(say.r()-.5)*1.6],b=.02+.07*say.r()**2,n=A.v.length;A.kutu(c,[b*(.5+say.r()),b*.16,b*(.5+1.2*say.r())],i%3==0?MZ.kirmizi:MZ.koyu,i%3==0?0:1);for(let q=n;q<A.v.length;q+=11){A.v[q+8]=c[0];A.v[q+9]=c[1];A.v[q+10]=c[2]}}return A.dizi()}
