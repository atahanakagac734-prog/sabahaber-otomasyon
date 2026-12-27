// KAAN'ın füzesi yok mu? (elle haber, 27 Aralık 2026), avatarlı bölünmüş ekran.
// Uçak WebGL2 ile düz renk tonlarıyla (çizgi film gölgesi + kontur) çizilen katı modeldir: UCAK.ciz(poz, ayar), UCAK.iz(poz, nokta) -> piksel.
// Gövde altındaki kapak (ac 0..1) gerçekten açılır, içinde füzeler vardır; kanat altına füze takılabilir (dis 0..1).
LAC='#0C2B33';KREM='#FFF6E0';MER='#E8432E';HAR='#FFC233';TUR='#1F8A80';
KIYAFET.hardal=['#D8962B','#A56B14','#F0B552','#0C2B33'];
const LIM='#B9F56A';
const UCAK=(()=>{
 const HH=985,SS=1.6,cv=document.createElement('canvas');cv.width=W*SS;cv.height=HH*SS;
 const g=cv.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true,preserveDrawingBuffer:true});if(!g)throw Error('WebGL2 yok');
 const VS=`#version 300 es
 in vec3 p;in vec3 n;in vec3 q;in float m;uniform mat3 R;uniform vec4 V;uniform float ek;uniform vec3 of;out vec3 vn;out vec3 vq;out vec3 vv;flat out float vm;
 void main(){vec3 e=R*(p+of),N=R*n;float D=44.;float k=D/(D-e.z)*V.z;vec2 s=V.xy+vec2(e.x,-e.y)*k;vec2 d=N.xy;float l=length(d);if(l>.001)s+=vec2(d.x,-d.y)/l*ek*min(1.,l*3.);
  gl_Position=vec4(s.x/1080.*2.-1.,1.-s.y/985.*2.,-e.z/70.+(ek>0.?.004:0.),1.);vn=N;vq=q;vv=normalize(vec3(0,0,D)-e);vm=m;}`;
 const FS=`#version 300 es
 precision highp float;in vec3 vn;in vec3 vq;in vec3 vv;flat in float vm;uniform vec3 koyu,acik,ton,kon;uniform float ek,ac,dikis,al,yak;out vec4 o;
 float zig(float y){return abs(fract(y/.65)*2.-1.)-.5;}
 float ciz(float d,float w){float a=fwidth(d);return 1.-smoothstep(w,w+a*1.2,abs(d));}
 float yildiz(vec2 p,float r){float a=atan(p.y,p.x)+3.14159,s=1.2566;a=mod(a+s*.5,s)-s*.5;vec2 u=length(p)*vec2(cos(a),abs(sin(a)));vec2 A=vec2(r,0.),B=r*.382*vec2(cos(.62832),sin(.62832)),e=B-A,w=u-A;return e.x*w.y-e.y*w.x;}
 void main(){int m=int(vm+.5);vec3 N=normalize(vn);
  bool ic=abs(vq.y)<1.3&&vq.x<3.3+.22*zig(vq.y)&&vq.x>-2.4-.22*zig(vq.y);
  if(m==0&&ac>.001&&ic&&vq.z<-.1)discard;
  float yz=dot(N,normalize(vv));
  if(ek>0.){if(yz>0.)discard;o=vec4(kon*al,al);return;}
  if(m!=6&&m!=9&&yz<0.)N=-N;
  float d=dot(N,normalize(vec3(-.42,.62,.66)))*.5+.5;float n5=5.;float f=d*n5,fl=floor(f),q=(fl+smoothstep(.0,.10,f-fl))/n5;
  vec3 K=koyu,A=acik;float cz=0.;
  if(m==1){float u=dot(reflect(-normalize(vv),N),normalize(vec3(-.3,.8,.4)));o=vec4(mix(vec3(.05,.10,.14),vec3(1.,.80,.42),smoothstep(.35,.95,floor(u*5.)/5.)),1.);return;}
  if(m==2){K*=.42;A*=.62;cz=step(.72,fract(atan(vq.z,abs(vq.y)-1.)*2.8648))*.35;}
  if(m==3){o=vec4(mix(vec3(.03,.07,.09),koyu*.45,step(.1,N.y)*.5),1.);return;}
  if(m==4){K=vec3(.60,.63,.66);A=vec3(1.,.99,.95);if((vq.x>1.05&&vq.x<1.32)||(vq.x>-1.2&&vq.x<-1.0)){K=vec3(.62,.12,.07);A=vec3(.95,.27,.17);}if(vq.x>1.55){K=vec3(.18,.22,.26);A=vec3(.42,.47,.52);}}
  if(m==5){K=vec3(.62,.12,.07);A=vec3(.95,.27,.17);}
  if(m==6){float r=ciz(fract(vq.x/.9)-.5,.05);vec3 c=mix(vec3(.80,.42,.08),vec3(1.,.80,.30),clamp(.35+.65*abs(N.z)+.0*r,0.,1.));c=mix(c,vec3(.62,.30,.05),r*.7);o=vec4(c*mix(.45,1.,yak),1.);return;}
  if(m==7){vec3 c=mix(vec3(.72,.40,.10),vec3(1.,.86,.48),q);c=mix(c,vec3(.6,.32,.06),ciz(fract(vq.x/.9)-.5,.04)*.7+ciz(abs(vq.y)-.65,.03)*.7);o=vec4(c,1.);return;}
  if(m==9){float l=length(vq.yz)/.62;o=vec4(mix(vec3(1.,.97,.80),vec3(1.,.55,.15),smoothstep(.2,1.,l)),1.);return;}
  vec3 c=mix(K,A,q);
  if(m==0||m==10){float ay=abs(vq.y);
   if(m==0){cz=max(cz,ciz(vq.x-8.9,.022));cz=max(cz,ciz(vq.x+3.9-.3*zig(vq.y),.022));cz=max(cz,ciz(vq.x+6.6,.022));cz=max(cz,ciz(vq.x-6.3+ .5*zig(vq.y*.8),.018));cz=max(cz,ciz(ay-1.75,.018)*step(vq.x,2.)*step(-6.6,vq.x));if(vq.x<-6.6)cz=max(cz,ciz(ay-.02,.018));
    if(vq.x>9.35)c*=.72;
    if(dikis>0.&&vq.z<-.6&&ac<.001){float e=min(min(3.3+.22*zig(vq.y)-vq.x,vq.x+2.4+.22*zig(vq.y)),1.3-ay);float ln=max(ciz(e,.03),ic?ciz(vq.y,.025):0.);c=mix(c,vec3(1.,.76,.2),ln*dikis);}}
   else{float le=3.9-(ay-2.)*1.143;cz=max(cz,ciz(vq.x-le+.42,.02));float te=-5.+(ay-1.9)*.26;cz=max(cz,ciz(vq.x-te-1.15,.028)*step(2.5,ay)*step(ay,6.3));cz=max(cz,(ciz(ay-2.5,.022)+ciz(ay-4.5,.022)+ciz(ay-6.3,.022))*step(vq.x,te+1.15));cz=max(cz,ciz(ay-3.4,.014)*step(te+1.15,vq.x));if(vq.x>le-.42)c=mix(c,A,.45);
    // kanat altındaki kırmızı beyaz yuvarlak işaret
    float r=length(vec2(vq.x+1.35,ay-5.05));if(vq.z<9.&&r<.62){c=r<.24||r>.44?vec3(.88,.13,.13)*(.55+.45*q+.1):vec3(1.)*(.6+.4*q);cz=0.;}}}
  if(m==8){cz=max(cz,ciz(vq.x+7.95+vq.y*.19,.025));vec2 u=(vec2(-vq.x,vq.y)-vec2(5.95,1.0))/1.2;if(u.x>0.&&u.x<1.45&&u.y>0.&&u.y<1.){c=vec3(.89,.04,.09)*(.62+.42*q);cz=0.;vec3 b=vec3(1.)*(.7+.3*q);vec2 e=u-vec2(.5,.5);if(length(e)<.27&&length(e-vec2(.07,0.))>.215)c=b;if(yildiz((u-vec2(.86,.5))*vec2(-1.,1.),.14)>0.&&length(u-vec2(.86,.5))<.14)c=b;}}
  c=mix(c,c*.52,clamp(cz,0.,1.)*.75);
  float rm=smoothstep(.62,.80,1.-abs(yz));c=mix(c,ton,rm*.42);o=vec4(c*al,al);}`;
 const pr=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,FS]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(h));g.attachShader(pr,h)}
 g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))throw Error(g.getProgramInfoLog(pr));g.useProgram(pr);const U=a=>g.getUniformLocation(pr,a);
 const cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],fk=(a,b)=>a.map((v,i)=>v-b[i]),nr=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)};
 // ızgara: P[i][j] nokta, yon(p,i): dışarı yön; boya: boya koordinatı
 function izgara(B,P,m,yon,kapali,boya=p=>p){const I=P.length,J=P[0].length,N=[];for(let i=0;i<I;i++){N.push([]);for(let j=0;j<J;j++){const a=P[Math.min(I-1,i+1)][j],b=P[Math.max(0,i-1)][j],c=kapali?P[i][(j+1)%J]:P[i][Math.min(J-1,j+1)],d=kapali?P[i][(j-1+J)%J]:P[i][Math.max(0,j-1)];let n=nr(cr(fk(a,b),fk(c,d)));const y=yon(P[i][j],i);if(n[0]*y[0]+n[1]*y[1]+n[2]*y[2]<0)n=n.map(v=>-v);if(!Math.hypot(...n))n=nr(y);N[i].push(n)}}
  const at=(i,j)=>B.push(...P[i][j],...N[i][j],...boya(P[i][j],i,j),m);for(let i=0;i<I-1;i++)for(let j=0;j<(kapali?J:J-1);j++){const k=(j+1)%J;at(i,j);at(i+1,j);at(i,k);at(i,k);at(i+1,j);at(i+1,k)}}
 const kesit=(P,s=1)=>{const n=P[0].length,E=[];for(let i=1;i<n;i++)E.push(egri(P.map(r=>[-r[0],r[i]])));return v=>E.map(e=>e(-v))};
 const aralik=(a,b,n)=>Array.from({length:n+1},(_,i)=>mix(a,b,i/n)),us=(v,p)=>Math.sign(v)*Math.abs(v)**p;
 const B=[];
 // gövde: [x, yarı genişlik, kenar z, üst z, alt z, alt düzlük]
 const G=kesit([[10.6,.02,-.13,-.10,-.16,2],[9.6,.36,-.13,.12,-.40,2],[8.2,.74,-.10,.42,-.62,2.2],[6.6,1.04,-.02,.68,-.80,2.6],[5.0,1.30,.06,.86,-.93,3.6],[3.8,1.85,.12,.96,-1,6],[2.6,2.3,.14,1.02,-1,7],[-3.4,2.36,.12,1.02,-1,7],[-6.0,2.15,.08,.86,-.88,5],[-8.3,1.9,.04,.62,-.66,3.5]]);
 const NX=aralik(10.6,-8.3,64);izgara(B,NX.map(v=>{const[w,c,u,a,n]=G(v);return Array.from({length:44},(_,j)=>{const t=j/44*6.28318,C=Math.cos(t),S=Math.sin(t);return S>=0?[v,w*us(C,.95),c+(u-c)*S**1.35]:[v,w*us(C,2/n),c-(c-a)*Math.abs(S)**(2/n)]})}),0,(p,i)=>[i<6?.3:0,p[1],p[2]-G(NX[i])[1]],1);
 for(const s of[-1,1]){
  // hava alığı: üst dudak önde, dış yan geride
  const A=(v,k=1)=>Array.from({length:28},(_,j)=>{const t=j/28*6.28318,y=1.72+.74*k*us(Math.cos(t),.42),z=-.36+.62*k*us(Math.sin(t),.42),e=cl((v+1)/5.4);return[v+e*(.75*(z+.36)-.55*(y-1.72)),s*y,z]});
  izgara(B,aralik(4.4,-1,12).map(v=>A(v)),0,p=>[0,p[1]-s*1.72,p[2]+.36],1);izgara(B,[A(4.4),A(4.42,.88)],0,()=>[1,0,0],1);izgara(B,[A(4.43,.88),A(4.43,.01)],3,()=>[1,0,0],1);
  // levha: [açıklık, ön x, arka x, kalınlık]
  const levha=(L,yer,m,boya)=>{const E=kesit(L.map(r=>[-r[0],...r.slice(1)])),V=[];for(let i=0;i<L.length-1;i++)for(let j=0;j<6;j++)V.push(mix(L[i][0],L[i+1][0],j/6));V.push(L.at(-1)[0]);const lin=v=>{let i=0;while(i<L.length-2&&v>L[i+1][0])i++;const k=(v-L[i][0])/(L[i+1][0]-L[i][0]);return[1,2,3].map(q=>mix(L[i][q],L[i+1][q],k))};
   for(const d of[1,-1]){const o=yer(0,1,d*2),z=yer(0,1,0),yn=fk(o,z);izgara(B,V.map(v=>{const[a,b,T]=lin(v);return aralik(0,1,12).map(u=>{u=u*u*(3-2*u);const pr=u<.35?Math.sin(u/.35*1.5708):Math.cos((u-.35)/.65*1.5708);return yer(mix(a,b,u),v,d*T*.5*pr)})}),m,()=>yn,0,boya)}};
  levha([[1.7,4.25,-5.0,.44],[2.9,2.87,-4.75,.34],[6.55,-1.3,-3.8,.10],[7.0,-2.3,-3.72,.05]],(a,v,h)=>[a,s*v,.12-.02*(v-1.7)+h],10,p=>[p[0],p[1],p[2]]);
  levha([[.9,7.3,3.2,.07],[1.5,5.4,3.2,.12],[2.3,3.56,3.0,.2]],(a,v,h)=>[a,s*v,.13+h],0);
  levha([[1.6,-6.0,-9.9,.24],[2.2,-6.55,-10.2,.2],[4.9,-9.3,-10.9,.05]],(a,v,h)=>[a,s*v,.0+h],0,p=>[p[0]-20,p[1],p[2]]);
  const ca=.47;levha([[0,-4.0,-8.3,.26],[3.4,-7.2,-9.3,.07]],(a,v,h)=>[a,s*(1.7+v*Math.sin(ca)+h*Math.cos(ca)),.62+v*Math.cos(ca)-h*Math.sin(ca)],8,p=>[p[0],(p[2]-.62)/Math.cos(ca),0]);
  const hl=(v,r)=>Array.from({length:28},(_,j)=>[v,s*1.0+Math.cos(j/28*6.28318)*r,Math.sin(j/28*6.28318)*r]);izgara(B,[[-7.4,.94],[-8.4,.96],[-9.4,.86],[-10.3,.68]].map(q=>hl(...q)),2,p=>[0,p[1]-s,p[2]],1);izgara(B,[hl(-10.28,.66),hl(-10.28,.01)],9,()=>[-1,0,0],1,p=>[0,p[1]-s,p[2]]);
 }
 const Ka=kesit([[8.1,.02,.40,.02],[7.3,.40,.50,.42],[6.0,.56,.62,.74],[4.6,.50,.72,.62],[3.0,.24,.86,.2],[2.0,.03,.96,.03]]);izgara(B,aralik(8.1,2.0,24).map(v=>{const[w,z,h]=Ka(v);return aralik(0,1,16).map(u=>[v,w*Math.cos(u*3.1416),z+h*Math.sin(u*3.1416)])}),1,p=>[0,p[1],p[2]-.4]);
 // yuva içi
 const YI=[],xa=3.55,xb=-2.65,zt=-.14;const duv=(a,b,c,d,y)=>izgara(YI,[[a,b],[d,c]],6,()=>y);duv([xa,-1.32,zt],[xb,-1.32,zt],[xb,1.32,zt],[xa,1.32,zt],[0,0,-1]);for(const s of[-1,1])duv([xa,s*1.32,zt],[xb,s*1.32,zt],[xb,s*1.32,-1],[xa,s*1.32,-1],[0,-s,0]);duv([xa,-1.32,zt],[xa,1.32,zt],[xa,1.32,-1],[xa,-1.32,-1],[-1,0,0]);duv([xb,-1.32,zt],[xb,1.32,zt],[xb,1.32,-1],[xb,-1.32,-1],[1,0,0]);
 // füze: boy ~4.4, merkezde
 const FZ=[],r0=.2;const Fk=[[2.25,.01],[2.1,.07],[1.85,.14],[1.5,.19],[1.2,r0],[-2,r0],[-2.1,.17]];izgara(FZ,Fk.map(([a,r])=>Array.from({length:18},(_,j)=>[a,Math.cos(j/18*6.28318)*r,Math.sin(j/18*6.28318)*r])),4,p=>[0,p[1],p[2]],1);
 for(let i=0;i<4;i++){const a=.7854+i*1.5708,c=Math.cos(a),s=Math.sin(a);for(const[p,m]of[[[[.55,.18],[.15,.44],[-.1,.44],[-.1,.18]],5],[[[-1.35,.18],[-1.8,.52],[-2.1,.52],[-2.1,.18]],5]])for(const d of[1,-1]){const q=p.map(([u,v])=>[u,c*v-s*d*.012,s*v+c*d*.012]);izgara(FZ,[[q[0],q[3]],[q[1],q[2]]],m,()=>[0,-s*d,c*d])}}
 const zig=y=>{const f=y/.65-Math.floor(y/.65);return Math.abs(f*2-1)-.5};
 function kapak(ac){const K=[],th=ac*1.88;for(const s of[-1,1])for(const d of[0,1]){const P=aralik(0,1.3,16).map(q=>{const y=1.3-q;return aralik(0,1,14).map(u=>{const X_=mix(3.3+.22*zig(s*y),-2.4-.22*zig(s*y),u),o=d*.06;return[X_,s*(1.3-q*Math.cos(th)-o*Math.sin(th)),-1-q*Math.sin(th)+o*Math.cos(th)]})}),yn=d?[0,-s*Math.sin(th),Math.cos(th)]:[0,s*Math.sin(th),-Math.cos(th)];izgara(K,P,d?7:11,()=>yn,0,(p,i)=>[p[0],s*(1.3-i/16*1.3),-1])}return K}
 const yap=()=>{const v=g.createVertexArray(),b=g.createBuffer();g.bindVertexArray(v);g.bindBuffer(g.ARRAY_BUFFER,b);[['p',3,0],['n',3,12],['q',3,24],['m',1,36]].forEach(([a,n,o])=>{const l=g.getAttribLocation(pr,a);g.enableVertexAttribArray(l);g.vertexAttribPointer(l,n,g.FLOAT,false,40,o)});return{v,b,n:0}},doldur=(o,D)=>{g.bindBuffer(g.ARRAY_BUFFER,o.b);g.bufferData(g.ARRAY_BUFFER,new Float32Array(D),g.DYNAMIC_DRAW);o.n=D.length/10;return o};
 const mG=doldur(yap(),B),mY=doldur(yap(),YI),mF=doldur(yap(),FZ),mK=yap();
 // yaw 0: burun sağda, 90: burun izleyicide; el eksi: alttan bakış (derece). don: ekranda dönme
 const mat=({yaw=0,el=0,rol=0,pit=0,don=0})=>{const r=Math.PI/180,[cy,sy,ce,se,cr_,sr,cp,sp,cd,sd]=[yaw,el,rol,pit,don].flatMap(a=>[Math.cos(a*r),Math.sin(a*r)]);return[[1,0,0],[0,1,0],[0,0,1]].map(([X_,Y_,Z_])=>{const a=Y_*cr_-Z_*sr,b=Y_*sr+Z_*cr_,u=X_*cp-b*sp,d=X_*sp+b*cp,e=u*cy-a*sy,h=u*sy+a*cy,yy=d*ce-h*se,zz=h*ce+d*se;return[e*cd-yy*sd,e*sd+yy*cd,zz]})};
 const rgb=h=>hex(h).map(v=>v/255);
 return{iz(o,[a,b,d]){const M=mat(o),e=[0,1,2].map(i=>M[0][i]*a+M[1][i]*b+M[2][i]*d),k=44/(44-e[2])*o.s;return[o.px+e[0]*k,o.py-e[1]*k,k]},
  // ayar: ac kapak, dikis kapak çizgisi, dis kanat altı füzesi (kayma), pal [koyu, açık, kenar ışığı, kontur]
  ciz(o,{ac=0,dikis=0,dis=0,yak=1,pal}){g.viewport(0,0,cv.width,cv.height);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.enable(g.DEPTH_TEST);g.uniformMatrix3fv(U('R'),false,mat(o).flat());g.uniform4f(U('V'),o.px,o.py,o.s,0);g.uniform1f(U('ac'),ac);g.uniform1f(U('dikis'),dikis);g.uniform1f(U('yak'),yak);g.uniform1f(U('al'),1);['koyu','acik','ton','kon'].forEach((a,i)=>g.uniform3fv(U(a),pal[i].startsWith('rgb')?pal[i].match(/\d+/g).map(v=>v/255):rgb(pal[i])));
   const cz=(q,of=[0,0,0],ko=1)=>{g.bindVertexArray(q.v);g.uniform3fv(U('of'),of);for(const e of ko?[3.2,0]:[0]){g.uniform1f(U('ek'),e);g.drawArrays(g.TRIANGLES,0,q.n)}};
   cz(mG);if(ac>.001){cz(mY,[0,0,0],0);cz(doldur(mK,kapak(ac)),[0,0,0],0);for(const y of[-.93,-.31,.31,.93])cz(mF,[.42,y,-.5])}
   if(dis>.001)for(const s of[-1,1])for(const y of[3.45,5.0])cz(mF,[-1.0-(y-3.45)*.6-(1-dis)*16,s*y,-.36-.9*(1-dis)]);
   x.drawImage(cv,0,0,W,HH)}}})();
// ---------- akış anları
const S=kb,T2=S('s2',0)-.3,BOS=S('s2',3)-.03,T3=S('s3',0)-.3,TAK=S('s3',1)+.1,DAL=S('s3',3)-.12,VUR=S('s3',4)+.1,ELE=S('s3',5),T4=S('s4',0)-.35,AC=S('s4',1)+.3,T5=S('s5',0)-.35,KAP=T5-.12,YAK=S('s5',2)-.1,T6=S('s6',0)-.28;
const POZ=[[0,{px:565,py:715,s:46,yaw:134,el:-27,rol:12,don:9}],[T2,{px:555,py:718,s:48,yaw:130,el:-30,rol:11,don:8}],[T2+.85,{px:540,py:795,s:53,yaw:90,el:-54,rol:0,don:0}],[T3,{px:540,py:795,s:54,yaw:90,el:-56,rol:0,don:0}],
 [T3+.95,{px:618,py:640,s:39,yaw:146,el:-26,rol:14,don:0}],[T4,{px:614,py:636,s:40,yaw:143,el:-27,rol:14,don:0}],[T4+.95,{px:500,py:688,s:88,yaw:116,el:-68,rol:0,don:0}],[KAP,{px:490,py:685,s:95,yaw:112,el:-70,rol:0,don:0}],
 [T5+.85,{px:618,py:645,s:39,yaw:146,el:-24,rol:12,don:0}],[T6+.5,{px:614,py:640,s:40,yaw:143,el:-25,rol:12,don:0}]];
const PE={};for(const a of Object.keys(POZ[0][1]))PE[a]=egri(POZ.map(([t,p])=>[t,p[a]]));
const poz=t=>{const o={};for(const a in PE)o[a]=PE[a](t);o.py+=5*Math.sin(t*2.1);o.rol+=1.2*Math.sin(t*1.7);return o};
const GUN=['#4A6472','#EDF1EC','#FFFFFF','#0C2B33'],GEC=['#2A5359','#CFE3D8','#B9F56A','#04181C'];
// ---------- gök: yuvarlak uçlu şerit bulutlar
function serB(a,b,s,k1,k2){for(const[u,v,w]of[[0,0,300],[70,-34,190],[-50,32,210]])rr(a+(u-w/2)*s,b+(v+9)*s,w*s,40*s,20*s,k2);for(const[u,v,w]of[[0,0,300],[70,-34,190],[-50,32,210]])rr(a+(u-w/2)*s,b+v*s,w*s,38*s,19*s,k1)}
function gunduz(t){x.fillStyle=lg(0,390,0,985,[0,'#2FA6A8'],[.5,'#7CD0C4'],[1,'#FBE7B4']);x.fillRect(-20,-20,1120,1100);isik(860,470,430,'255,246,205',.7);
 for(let i=0;i<9;i++){const h=60+rnd(i)*110,s=.55+rnd(i+3)*.75,a=1300-((t*h+i*233+rnd(i+8)*90)%1700);serB(a,430+((i*137)%500),s,'rgba(255,255,255,.80)','rgba(130,200,195,.55)')}
 x.globalAlpha=.55;for(let i=0;i<8;i++){const L=120+rnd(i+20)*200,a=1300-((t*(1300+rnd(i+4)*700)+i*430)%1900);rr(a,410+rnd(i+7)*520,L,4,2,'#fff')}x.globalAlpha=1}
const RX=168,RY=800;         // radar çanağının ağzı
function gece(t){x.fillStyle=lg(0,390,0,985,[0,'#062026'],[.6,'#0D3B3F'],[1,'#17605A']);x.fillRect(-20,-20,1120,1100);
 for(let i=0;i<34;i++)da(rnd(i)*1080,395+rnd(i+40)*380,1.4+1.8*rnd(i+9),`rgba(220,255,225,${.25+.3*Math.sin(t*2+i)})`);
 x.strokeStyle='rgba(185,245,106,.10)';x.lineWidth=3;for(let r=150;r<1200;r+=150){x.beginPath();x.arc(RX,RY,r,0,7);x.stroke()}
 const a=-1.75+((t*.9)%1)*2.1;x.save();x.beginPath();x.moveTo(RX,RY);x.arc(RX,RY,1250,a-.42,a);x.closePath();const g=x.createConicGradient(a-.42,RX,RY);g.addColorStop(0,'rgba(185,245,106,0)');g.addColorStop(.0668,'rgba(185,245,106,.17)');g.addColorStop(.067,'rgba(185,245,106,0)');x.fillStyle=g;x.fill();x.restore();
 for(const[h,k,f]of[[78,'#0B3437',.004],[38,'#072629',.007]]){x.beginPath();x.moveTo(-10,1000);for(let u=-10;u<=1090;u+=15)x.lineTo(u,950-h*(.45+.55*Math.sin(u*f+h)*Math.sin(u*f*.47+2)));x.lineTo(1090,1000);x.fillStyle=k;x.fill()}}
function canak(t,hx,hy,alarm){const a=Math.atan2(hy-RY,hx-RX);
 po([[RX-66,985],[RX-26,868],[RX+20,868],[RX+58,985]],'#D7E4DB');po([[RX+4,985],[RX+4,868],[RX+20,868],[RX+58,985]],'#8FB0A8');rr(RX-44,846,84,34,10,'#F4F7EC');rr(RX-3,846,43,34,10,'#B5CCC2');
 grup(RX-8,826,a+.03*Math.sin(t*2),1,()=>{x.beginPath();x.moveTo(26,-104);x.quadraticCurveTo(-74,0,26,104);x.closePath();x.fillStyle='#7FA39B';x.fill();x.beginPath();x.ellipse(26,0,24,104,0,0,7);x.fillStyle='#F4F7EC';x.fill();x.beginPath();x.ellipse(29,0,17,88,0,0,7);x.fillStyle='#C3D8CC';x.fill();ciz(30,-74,96,0,5,'#5F837D');ciz(30,74,96,0,5,'#5F837D');da(96,0,13,alarm?MER:LIM);if(alarm)isik(96,0,80,'255,80,50',.8)});}
const dalga=(cx,cy,r,a,g,k,w,o)=>{if(r<=8||o<=0)return;x.globalAlpha=o;x.beginPath();x.arc(cx,cy,r,a-g,a+g);x.strokeStyle=k;x.lineWidth=w;x.lineCap='round';x.stroke();x.lineCap='butt';x.globalAlpha=1};
const yaziD=(m,a,b,p,k,e,r=0,ko=LAC)=>{if(e<=0)return;grup(a,b,r,e,()=>{x.font=F(900,p);x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=p*.2;x.strokeStyle=ko;x.strokeText(m,0,0);x.fillStyle=k;x.fillText(m,0,0);x.textAlign='left';x.textBaseline='alphabetic'})};
const cip=(m,a,b,e,f,k,p=38,r=0)=>{if(e<=0)return;grup(a,b,r,e,()=>{x.font=F(900,p);const w=x.measureText(m).width;rr(-w/2-24,-p*.8,w+48,p*1.6,p*.42,f);met(m,0,3,p,k)})};
// boş füze yeri: kesik çizgili siluet, iki nokta arasına
function bosFuze(A,B,k,o,t){const d=Math.atan2(B[1]-A[1],B[0]-A[0]),l=Math.hypot(B[0]-A[0],B[1]-A[1]),h=(A[2]+B[2])/2*.34;if(o<=0)return;x.save();x.globalAlpha=o;x.translate(A[0],A[1]);x.rotate(d);x.beginPath();x.moveTo(0,-h);x.lineTo(-h*.4,-h*2.6);x.lineTo(l*.09,-h*2.6);x.lineTo(l*.2,-h);x.lineTo(l*.78,-h);x.quadraticCurveTo(l*.92,-h,l,0);x.quadraticCurveTo(l*.92,h,l*.78,h);x.lineTo(l*.2,h);x.lineTo(l*.09,h*2.6);x.lineTo(-h*.4,h*2.6);x.lineTo(0,h);x.closePath();x.fillStyle='rgba(232,67,46,.30)';x.fill();x.lineJoin='round';x.setLineDash([17,11]);x.lineDashOffset=-t*46;x.lineWidth=11;x.strokeStyle=LAC;x.stroke();x.lineWidth=6;x.strokeStyle=k;x.stroke();x.setLineDash([]);x.restore()}
const alev=(o,t,g)=>{for(const y of[-1,1]){const a=UCAK.iz(o,[-10,y,0]),b=UCAK.iz(o,[-10-(5+.6*Math.sin(t*46+y))*g,y,0]),d=Math.atan2(b[1]-a[1],b[0]-a[0]),l=Math.hypot(b[0]-a[0],b[1]-a[1]),h=a[2]*.62;x.save();x.translate(a[0],a[1]);x.rotate(d);x.beginPath();x.moveTo(-4,-h);x.quadraticCurveTo(l*.5,-h*.9,l,0);x.quadraticCurveTo(l*.5,h*.9,-4,h);x.closePath();x.fillStyle=lg(0,0,l,0,[0,'#FFF3C4'],[.35,'rgba(255,190,70,.95)'],[1,'rgba(255,100,40,0)']);x.fill();x.restore()}};
function nisan(a,b,r,k,e,d,t,h=r*.52){if(e<=0)return;grup(a,b,0,mix(1.5,1,cl(e)),()=>{x.globalAlpha=cl(e);x.lineWidth=9;x.strokeStyle=k;x.lineCap='round';if(d)x.setLineDash([16,15]);for(const u of[-1,1])for(const v of[-1,1]){x.beginPath();x.moveTo(u*r,v*(h-70));x.lineTo(u*r,v*h);x.lineTo(u*(r-80),v*h);x.stroke()}x.setLineDash([]);x.lineCap='butt';x.globalAlpha=1})}
function kapanis(t){const l=t-T6;if(l<=0)return;x.save();x.beginPath();x.arc(655,620,eio(l/.4)*1250,0,7);x.clip();x.fillStyle=lg(0,390,0,985,[0,'#F2A51E'],[1,'#FFD468']);x.fillRect(0,0,W,1000);for(let i=0;i<9;i++){grup(760,600,i*.698+t*.12,1,()=>po([[0,0],[1400,-130],[1400,130]],'rgba(255,255,255,.16)'))}
 const u=eo((l-.05)/.75);UCAK.ciz({px:mix(1200,775,u),py:mix(500,575,u),s:31,yaw:134,el:-27,rol:12,don:9},{pal:GUN});
 const e=asma((l-.1)/.26,.8);if(e>0)grup(392,730,-.012,Math.max(.01,e),()=>{x.lineJoin='round';met('Takip et',-16,-40,140,LAC);rr(-318,40,604,104,20,MER);met('@sabahabertr',-16,95,76,KREM)});x.restore()}
function sahne(t){const g1=eio((t-T3)/.55),o=poz(t),e4=cl((t-T4)/.9)*(1-eio((t-T5)/.5));
 if(g1<1)gunduz(t);if(g1>0){x.globalAlpha=g1;gece(t);x.globalAlpha=1}
 const pal=GUN.map((k,i)=>rk(k,GEC[i],g1*.92));
 // radar düzeni: s3 ve s5'te görünür
 const rd=Math.max(eio((t-T3-.1)/.5)*(1-eio((t-T4)/.45)),eio((t-T5-.1)/.5)),hed=UCAK.iz(o,[-1,-4.2,-.4]),ort=UCAK.iz(o,[0,0,-.4]);
 if(e4>0)isik(ort[0],ort[1],640,'255,196,60',.34*e4);
 if(rd>0){x.save();x.translate(-420*(1-rd),0);canak(t,ort[0],ort[1],t>S('s3',6)-.05&&t<T4+.4&&Math.sin(t*22)>-.2);x.restore()}
 alev(o,t,.9);
 const aci=Math.atan2(hed[1]-RY,hed[0]-RX),uz=Math.hypot(hed[0]-RX,hed[1]-RY);
 // giden dalgalar
 const giden=(b,hx,n=4,sn=9)=>{for(let i=0;i<n;i++){const l=t-b-i*.17;if(l<0)continue;const r=110+l*hx;if(r<uz+30&&t<sn)dalga(RX,RY,r,aci,.30,LIM,11,.95*cl(l*8)*cl((uz+30-r)/60))}};
 const ac=t<AC?0:t<KAP?asma((t-AC)/.55,.35):1-eio((t-KAP)/.42),dis=t<TAK?0:t<T4?eo((t-TAK)/.5):0,at=t>=T4&&t<T4+.4?1-ei((t-T4)/.4):0;
 giden(DAL,1500,5,T4);
 UCAK.ciz(o,{ac:Math.max(0,ac),dikis:cl((t-T4-.45)/.3)*(1-cl((t-T5-.3)/.4)),dis:Math.max(dis,at),yak:eo((t-AC)/.5),pal});
 // s1: soru, boş füze yerleri
 const s1=1-eio((t-T2)/.35),bo=(1-eio((t-T3)/.3));
 if(bo>0)for(const s of[-1,1]){const y=4.2*s,u=s<0?0:.12,e=t<T2?.75+.25*Math.sin(t*7+s):1;bosFuze(UCAK.iz(o,[-3.7,y,-.4]),UCAK.iz(o,[1.1,y,-.4]),t>=BOS+u*1?MER:KREM,bo*e,t)}
 if(s1>0){x.globalAlpha=s1;for(const s of[-1]){const p=UCAK.iz(o,[-1.3,s*4.2,-.4]);yaziD('?',p[0]-95,p[1]+62,230,HAR,(1+.05*Math.sin(t*5+s))*(t<S('s1',1)-.05?.94:1+.18*Math.max(0,son_(t-S('s1',1),12,5))),.07*Math.sin(t*3+s))}
  yaziD('FÜZESİ YOK MU?',540,474,100,KREM,1+.10*Math.max(0,son_(t-S('s1',2)+.05,14,6)),-.018);x.globalAlpha=1}
 // s2: ışık taraması ve BOŞ
 if(t>T2+.25&&t<T3+.2){const q=eio((t-T2-.35)/(BOS-T2-.3)),sx=mix(60,1020,q),k=1-cl((t-BOS)/.25);x.globalAlpha=k*cl((t-T2-.25)/.15);x.fillStyle=lg(sx-110,0,sx+6,0,[0,'rgba(255,246,190,0)'],[1,'rgba(255,246,190,.62)']);x.fillRect(sx-110,390,116,600);di(sx,390,6,600,'#FFF9DA');x.globalAlpha=1;
  for(const[s,g]of[[-1,.12],[1,0]]){const p=UCAK.iz(o,[-1.3,s*4.2,-.4]);yaziD('BOŞ',p[0],p[1],108,KREM,t<BOS+g?0:mix(2.1,1,eo((t-BOS-g)/.16))*(1-eio((t-T3)/.2)),s*-.09,MER)}}
 // s3: dönen yankı uçağı ele verir
 if(t>VUR&&t<T4+.2){const k=1-eio((t-T4+.05)/.2);for(let i=0;i<5;i++){const l=t-VUR-i*.16;if(l<0)continue;const r=20+l*980;if(r<uz-40)dalga(hed[0],hed[1],r,aci+Math.PI,.40,MER,15,k*cl((uz-40-r)/80))}
  isik(hed[0],hed[1],130+25*Math.sin(t*20),'255,90,50',.42*k*cl((t-VUR)/.1));nisan(ort[0]-5,ort[1]+5,365,MER,asma((t-ELE)/.25,.6)*k,0,t);cip('RADARDA GÖRÜNDÜ!',690,436,t<S('s3',6)-.05?0:asma((t-S('s3',6)+.05)/.22,.9)*k,MER,KREM,46)}
 // s4: cevap
 if(t>T4&&t<T5+.3)cip('KAPAKLI YUVA',800,448,asma((t-S('s4',2))/.25,.8)*(1-eio((t-KAP)/.25)),HAR,LAC,50);
 // s5: dalgaların çoğu başka yöne seker, zayıf yankı ve soru
 if(t>T5+.6&&t<T6+.4){giden(S('s5',1)-.15,1300,9);const vb=S('s5',1)-.15+(uz-110)/1300;for(let i=0;i<9;i++){const l=t-vb-i*.17;if(l<0)continue;for(const[a,w]of[[-1.15,.3],[.55,.24],[-2.05,.2]])dalga(hed[0],hed[1],40+l*640,a,w,LIM,7,.7*cl(1-l/.55));dalga(hed[0],hed[1],30+l*420,aci+Math.PI,.16,'#FFE9A8',5,.55*cl(1-l/.8))}
  nisan(ort[0]-5,ort[1]+5,365,HAR,asma((t-YAK)/.25,.6),1,t);yaziD('?',ort[0]+5,ort[1]-2,215,HAR,asma((t-YAK-.05)/.28,1)*(1+.03*Math.sin(t*5)),.05*Math.sin(t*3));cip('Uçak hâlâ testte',800,900,asma((t-S('s5',0)-.4)/.25,.8),KREM,LAC,36)}
 kapanis(t)}
var SAHNE={kategori:'SAVUNMA',kaynak:'TUSAŞ, AA',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'hardal',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','saskin'],[S('s1',1)-.05,'yukari','yukari'],[S('s2',0)-.05,'dinlen','merak'],[BOS-.1,'ikiEl','anlat'],[S('s3',0)+.1,'dinlen','ciddi'],[DAL,'yukariSol','yukariSol'],[S('s4',0)-.1,'dinlen','sicak'],[S('s4',2)-.1,'yukari','yukari'],[S('s5',0)-.1,'dinlen','merak'],[YAK-.1,'anlat','merak'],[S('s6',0)-.05,'onay','gulus']])};
