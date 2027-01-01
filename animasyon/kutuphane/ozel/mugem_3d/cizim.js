// cizim.js - bir kareyi çizer: gölge haritası > arazi/uçak/çam > hacimler > parçacık > birikim (örnek örnek) > ışıma ve renk
let D={};
function agKur(v,inst){const a=gl.createVertexArray();gl.bindVertexArray(a);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,v,gl.STATIC_DRAW);[[0,3,0],[1,3,12],[2,2,24],[3,3,32]].forEach(([i,n,o])=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,44,o)});
 if(inst){gl.bindBuffer(gl.ARRAY_BUFFER,inst);for(const[i,n,o]of[[4,4,0],[5,2,16]]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,24,o);gl.vertexAttribDivisor(i,1)}}return{a,n:v.length/11}}
window.kur=async(hb64)=>{const by=Uint8Array.from(atob(hb64),q=>q.charCodeAt(0)),hf=new Float32Array(by.buffer);
 // gürültü dokusu (2B, döşenir) ve 3B gürültü
 const gn=512,g8=new Uint8Array(gn*gn*4),gf=new Float32Array(gn*gn*4);{const pat=(per,seed)=>{const g=new Float32Array(per*per);say.k(seed);for(let i=0;i<g.length;i++)g[i]=say.r();return(x,y)=>{const X=Math.floor(x),Y=Math.floor(y),a=x-X,b=y-Y,s=a*a*(3-2*a),t=b*b*(3-2*b),q=(i,j)=>g[((Y+j)%per)*per+(X+i)%per];return(q(0,0)*(1-s)+q(1,0)*s)*(1-t)+(q(0,1)*(1-s)+q(1,1)*s)*t}};
  for(let k=0;k<4;k++){const L=[8,16,32,64,128,256].map((p,i)=>[pat(p,k*31+i*7+3),p]);for(let y=0;y<gn;y++)for(let x=0;x<gn;x++){let v=0,a=.5,s=0;for(const[f,p]of L){v+=f(x/gn*p,y/gn*p)*a;s+=a;a*=.56}g8[(y*gn+x)*4+k]=255*(gf[(y*gn+x)*4+k]=Math.min(1,Math.max(0,(v/s-.5)*1.9+.5)))}}}
 D.uGur=dok(gn,gn,gl.RGBA32F,{m:true,s:gl.REPEAT,veri:gf,ti:gl.FLOAT});
 {const n=64,b=new Uint8Array(n*n*n),kat=[4,8,16].map((p,i)=>{say.k(91+i);const g=new Float32Array(p*p*p).map(()=>say.r());return(x,y,z)=>{x*=p/n;y*=p/n;z*=p/n;const X=x|0,Y=y|0,Z=z|0,f=t=>t*t*(3-2*t),a=f(x-X),b=f(y-Y),c=f(z-Z),q=(i,j,k)=>g[((Z+k)%p*p+(Y+j)%p)*p+(X+i)%p],L=(u,v,t)=>u+(v-u)*t;return L(L(L(q(0,0,0),q(1,0,0),a),L(q(0,1,0),q(1,1,0),a),b),L(L(q(0,0,1),q(1,0,1),a),L(q(0,1,1),q(1,1,1),a),b),c)}});
  for(let z=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++){const v=kat[0](x,y,z)*.55+kat[1](x,y,z)*.3+kat[2](x,y,z)*.15;b[(z*n+y)*n+x]=Math.min(255,Math.max(0,((v-.5)*1.7+.5)*255))}
  const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_3D,t);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage3D(gl.TEXTURE_3D,0,gl.R8,n,n,n,0,gl.RED,gl.UNSIGNED_BYTE,b);gl.texParameteri(gl.TEXTURE_3D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_3D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);D.uG3={t,hd:gl.TEXTURE_3D}}
 // arazi
 const H0=dok(1024,1024,gl.R32F,{veri:hf,fo:gl.RED,ti:gl.FLOAT});D.uH=dok(HN,HN,gl.R32F);const fh=fbo([D.uH]);gl.disable(gl.DEPTH_TEST);hedef(fh);const du=SAHNE.duzluk;kul(P.yukari,{uH:H0,uGur:D.uGur,uDuz:[du[0],du[1],du[3],du[4]],uDuzY:[du[2],0]});tam();
 const yk=D.yk=new Float32Array(HN*HN);{const b=new Float32Array(HN*HN*4);gl.readPixels(0,0,HN,HN,gl.RGBA,gl.FLOAT,b);for(let i=0;i<yk.length;i++)yk[i]=b[i*4]}
 window.yer_=(x,z)=>{const u=Math.min(HN-2,Math.max(0,(x/ALAN+.5)*HN-.5)),v=Math.min(HN-2,Math.max(0,(z/ALAN+.5)*HN-.5)),i=u|0,j=v|0,a=u-i,b=v-j;return(yk[j*HN+i]*(1-a)+yk[j*HN+i+1]*a)*(1-b)+(yk[(j+1)*HN+i]*(1-a)+yk[(j+1)*HN+i+1]*a)*b};
 // çamlar: eğim ve yükseklik uygunsa dikilir
 say.k(77);const ag=[],T=new Uint8Array(1024*1024*4),HT=new Float32Array(yk);for(let i=0;i<620000;i++){const x=(say.r()-.5)*5600,z=(say.r()-.5)*5600,h=yer_(x,z),e=3,ny=1/Math.hypot(1,(yer_(x+e,z)-yer_(x-e,z))/6,(yer_(x,z+e)-yer_(x,z-e))/6),q=g8[((((z/420%1)+1)%1*gn|0)*gn+(((x/420%1)+1)%1*gn|0))*4]/255;
  const s=say.r();if(ny<.69||h>190+q*200||q+s*.35<.50+Math.max(0,h-120)/700)continue;if(Math.hypot(x-du[0],z-du[1])<du[3]*.9)continue;const b=(7+9*say.r()*say.r()+4*q);ag.push(x,h-.3,z,b,say.r()*6.28,say.r());const k=((z/ALAN+.5)*1024|0)*1024+((x/ALAN+.5)*1024|0);T[k*4]=Math.min(255,T[k*4]+110);const m=((z/ALAN+.5)*HN|0)*HN+((x/ALAN+.5)*HN|0);HT[m]=Math.max(HT[m],h+b*.62)}
 for(const[x,z,b]of SAHNE.camlar||[])ag.push(x,yer_(x,z)-.3,z,b,x*7%6.28,(z*3.7%1+1)%1);
 D.ag=new Float32Array(ag);D.agac=ag.length/6;D.uAg=dok(1024,1024,gl.RGBA8,{m:true,veri:T,ti:gl.UNSIGNED_BYTE});D.HT=dok(HN,HN,gl.R32F,{veri:HT,fo:gl.RED,ti:gl.FLOAT});
 D.uN=dok(HN,HN,gl.RGBA16F,{m:true});hedef(fbo([D.uN]));kul(P.normal,{uH:D.uH});tam();gl.bindTexture(gl.TEXTURE_2D,D.uN.t);gl.generateMipmap(gl.TEXTURE_2D);
 D.uTavan=dok(1024,1024,gl.R16F);D.ftav=fbo([D.uTavan]);D.uEnv=dok(256,128,gl.RGBA16F,{m:true,s:gl.REPEAT});D.fenv=fbo([D.uEnv]);
 // arazi ızgaraları (4 ayrıntı düzeyi) + etek
 D.kar=[];for(let i=0;i<16;i++)for(let j=0;j<16;j++){let a=1e9,b=-1e9;for(let y=0;y<=128;y+=4)for(let x=0;x<=128;x+=4){const h=yk[Math.min(HN-1,j*128+y)*HN+Math.min(HN-1,i*128+x)];a=Math.min(a,h);b=Math.max(b,h)}D.kar.push([i*128,j*128,a-4,b+4])}
 D.izg=[128,64,32,16].map(n=>{const v=[],ix=[];for(let y=0;y<=n;y++)for(let x=0;x<=n;x++)v.push(x,y,0);const e=[];for(let i=0;i<n;i++)e.push([i,0]);for(let i=0;i<n;i++)e.push([n,i]);for(let i=n;i>0;i--)e.push([i,n]);for(let i=n;i>0;i--)e.push([0,i]);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const k=y*(n+1)+x;ix.push(k,k+1,k+n+2,k,k+n+2,k+n+1)}const b=v.length/3;e.forEach(([x,y])=>v.push(x,y,1));e.forEach(([x,y],i)=>{const j=(i+1)%e.length,[x2,y2]=e[j],a=y*(n+1)+x,c=y2*(n+1)+x2;ix.push(a,c,b+j,a,b+j,b+i)});
  const a=gl.createVertexArray();gl.bindVertexArray(a);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(ix),gl.STATIC_DRAW);return{a,n:ix.length}});
 // modeller
 D.b0=gl.createBuffer();D.b1=gl.createBuffer();D.m={kaan:agKur(aoPisir(kizil(1.6))),kokpit:agKur(kokpit()),teker:agKur(aoPisir(kizil(1.6,true))),kanca:agKur(kanca()),cubuk:agKur(cubuk()),gemi:agKur(gemi()),kucuk:agKur(aoPisir(kizil(.45,true),8.2,200,24)),saha:[0,1,2].map(k=>agKur(saha(k))),pist:agKur(pist()),tersane:agKur(tersane()),camy:agKur(cam_(true),D.b0),camu:agKur(cam_(false),D.b1)};D.bos=gl.createVertexArray();
 D.kap={...kaplama(),uGv:guverteDoku()};
 // hedefler
 D.hdr=dok(W,H,gl.RGBA16F);D.z=dok(W,H,gl.DEPTH_COMPONENT24,{f:gl.NEAREST});D.fhdr=fbo([D.hdr],D.z);D.top=dok(W,H,gl.RGBA16F);D.ftop=fbo([D.top]);D.ftopz=fbo([D.top],D.z);const hb=Q.hacim||2.5;D.ha=dok(W/hb|0,H/hb|0,gl.RGBA16F);D.hz=dok(W/hb|0,H/hb|0,gl.R32F,{f:gl.NEAREST});D.fha=fbo([D.ha,D.hz]);
 D.sh=dok(2048,2048,gl.DEPTH_COMPONENT24);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL);D.fsh=fbo([],D.sh);
 D.bl=[];for(let i=1;i<=6;i++){const t=dok(W>>i,H>>i,gl.RGBA16F);D.bl.push({t,f:fbo([t])})}
 return{agac:D.agac,ucgen:Object.values(D.m).flat().reduce((a,b)=>a+b.n/3,0)|0}};
let sonG='';
// s.iz: uçağın motor ateşi [boy, yarıçap, güç, mavi]; s.izF: füzenin ateşi [boy, yarıçap, güç, duman boyu, duman gücü]
function izler(s){const a=s.iz||[0,0,0,0],f=s.izF||[0,0,0,0,0],I=M.S(1);return{uIzM:[...(s.ucak?M.ters(s.ucak):I),...(s.fuze?M.ters(s.fuze):I)],uIz:[a[0]||1,a[1]||.3,.1,-7.2,f[0]||1,f[1]||.1,0,-1.85],uIzE:[s.ucak?a[2]:0,0,0,a[3],s.fuze?f[2]:0,f[3],s.fuze?f[4]:0,.15]}}
function nesneler(s,golge,ort){const p=golge?P.ngolge:P.nesne;gl.useProgram(p.p);_tex=0;ver(p,ort);const c=(m,Mt,e={})=>{ver(p,{uM:Mt,uM_:Mt,uKir:0,uTohum:0,uKizil:0,uHolo:0,uKes:[0,0,0],uYerTavan:0,uAcik:0,uAoV:0,uOda:0,...e});gl.bindVertexArray(m.a);gl.drawArrays(gl.TRIANGLES,0,m.n)};
 if(s.oda){c(D.m.oda,M.S(1),{uOda:1});return}
 for(const K of[s.ucak,s.ucak2])if(K){c(s.teker?D.m.teker:D.m.kaan,K,{uMi:M.ters(K),uAoV:1,uAlev:s.alev||0});if(s.kanca!=null)c(D.m.kanca,M.zin(K,M.T(...KKOK),M.RX(-s.kanca)))}
 for(const[a,b,r]of s.teller||[])c(D.m.cubuk,ikiNok(a,b,r));if(!golge||!s.sahalar||1)for(const[k,y]of s.sahalar||[])c(D.m.saha[k],M.T(0,y,0));if(s.pist!=null)c(D.m.pist,M.T(0,s.pist,0));if(s.tersane)c(D.m.tersane,M.S(1))
 if(s.bloklar){for(const[a,b,mo,y]of s.bloklar)c(D.m.gemi,M.T(0,y,0),{uKes:[a,b,mo]});return}
 if(s.gemi)for(const[gz,gy]of s.filo||[[0,0]]){if(golge&&gz>0&&s.filo.length>1)continue;c(D.m.gemi,M.T(0,gy,gz));if(!s.parksiz)for(const[x,z,g]of PARK)c(D.m.kucuk,M.zin(M.T(x,guv(z)+1.86,z),M.RY(g*Math.PI/180)),{uAoV:1})}}
const KKOK=[0,-.42,-4.9],ikiNok=(a,b,r)=>{const z=v3.s(b,a),L=Math.hypot(...z)||1,d=v3.k(z,1/L),x=v3.n(v3.x(Math.abs(d[1])<.95?[0,1,0]:[1,0,0],d)),y=v3.x(d,x);return[...v3.k(x,r),0,...v3.k(y,r),0,...z,0,...a,1]};
function cizAlt(s,ks,jx,jy,agirlik){const c=s.kam,VV=M.bak(c.p,c.h,c.u||[0,1,0]),f=c.f*Math.PI/180,Pr=M.per(f,W/H,s.oda?.15:1,s.oda?60:9000);Pr[8]+=jx*2/W;Pr[9]+=jy*2/H;const yakin=c.yakin||1;const Pn=yakin==1?Pr:Pr;const VP=M.mul(Pn,VV),KB=M.ters(VV),tan=[Math.tan(f/2)*W/H,Math.tan(f/2)];
 const og=s.golge,og_=og.u||60,Lv=M.bak(v3.a(og.o,v3.k(s.isik.uSun,og_)),og.o,[0,1,.01]),LVP=M.mul(M.ort(og.r,5,og_*2+10),Lv);const ort={...s.isik,uCam:c.p,uVP:VP,uLVP:LVP,uKs:ks,uGur:D.uGur,uEnv:D.uEnv,uTavan:D.uTavan,uSh:D.sh,uEkr:D.ekr||D.uGur,uGO:og.k||1,uGemi:s.gemi&&!s.tersane?(s.filo?s.filo.length:1):0,uZ:s.t,uDalga:s.dalga||[0,1,0,0],uDalgaP:s.dalgaP||[0,0,0]};
 // gölge haritası
 gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.disable(gl.BLEND);hedef(D.fsh);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,3);nesneler(s,true,{uVP:LVP});if(D.ny&&!s.deniz&&!s.oda){kul(P.agolge,{uVP:LVP,uZ:s.t});gl.bindVertexArray(D.m.camy.a);gl.drawArraysInstanced(gl.TRIANGLES,0,D.m.camy.n,Math.min(D.ny,s.agacGolge||0))}gl.disable(gl.POLYGON_OFFSET_FILL);
 // opak
 hedef(D.fhdr);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 nesneler(s,false,{...ort,...D.kap,uAlev:s.alev||0,uIc:s.ic||[0,0,0,0],uIcC:[1,.70,.36],uKapakIsik:s.ikaz||0,uPat:s.pat||[0,0,0,0],uGun:s.gun});
 if(s.oda){gl.bindVertexArray(D.bos)}else if(s.deniz){gl.bindVertexArray(D.bos);kul(P.deniz,ort,{uKB:KB,uTan:tan});tam()}
 else{for(const[m,n]of[[D.m.camy,D.ny],[D.m.camu,D.nu]])if(n){kul(P.agac,ort);gl.bindVertexArray(m.a);gl.drawArraysInstanced(gl.TRIANGLES,0,m.n,n)}
 kul(P.arazi,ort,{uH:D.uH,uN:D.uN,uAg:D.uAg});for(const k of D.gor){ver(P.arazi,{uKar:[k[0],k[1],1<<k[2],0],uEtek:4*(1<<k[2])+2});const g=D.izg[k[2]];gl.bindVertexArray(g.a);gl.drawElements(gl.TRIANGLES,g.n,gl.UNSIGNED_INT,0)}}
 gl.bindVertexArray(D.bos);if(!s.oda){gl.depthFunc(gl.LEQUAL);kul(P.gok,ort,{uKB:KB,uTan:tan});tam();gl.depthFunc(gl.LESS)}
 gl.depthMask(false);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);
 gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.bindVertexArray(D.bos);
 // hacimler
 const dm=s.dumanM||s.ucak||M.S(1);hedef(D.fha);kul(P.hacim,ort,{uD:D.z,uG3:D.uG3,uKB:KB,uTan:tan,uSis:s.sis,uBulut:s.bulut||[0,1,0,0],uDuman:s.duman||[0,0,0,1],uDumanR:s.dumanR||[0,0,0,0],uDumanC:s.dumanC||[0,0,0],uHuz:s.huz||[0,0,0,0],uHuzP:s.huzP||[0,0,0],uHuzY:s.huzY||[0,0,1],uHuzC:s.huzC||[0,0,0],...izler(s),uDM:dm,uDMi:M.ters(dm),uDumanS:s.dumanS||[1,1.2,.5,2.1],uAtes:s.ates||[0,0,0]});tam();
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);hedef(D.ftop);kul(P.birles,{uR:D.hdr,uD:D.z,uHa:D.ha,uHz:D.hz,uAg_:agirlik});tam();
 // parçacıklar
 gl.enable(gl.DEPTH_TEST);hedef(D.ftopz);for(const k of s.kar||[]){kul(P.kar,{uV:VV,uPr:Pr,uCam:c.p,uRuz:k.ruz,uKamHiz:s.kamHiz||[0,0,0],uZ:s.t,uKutu:k.kutu,uSag:1,uSure:1/60,uRenk:v3.k(k.renk,agirlik)});gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,k.n)}
 if(s.holo>0){gl.useProgram(P.nesne.p);_tex=0;ver(P.nesne,ort);const mt=M.zin(s.ucak,M.T(...KOKPIT));ver(P.nesne,{uM:mt,uM_:mt,uKir:s.kir||0,uKir_:s.kir||0,uTohum:2,uHolo:s.holo,uAgr:agirlik,uHoloC:[.22,.66,1.]});gl.bindVertexArray(D.m.kokpit.a);gl.drawArrays(gl.TRIANGLES,0,D.m.kokpit.n)}
 for(const kv of s.kivil||[]){gl.blendFunc(gl.CONSTANT_ALPHA,gl.ONE);gl.blendColor(0,0,0,agirlik);kul(P.kiv,{uV:VV,uPr:Pr,uM:kv.m,uKir:kv.y,uTohum:kv.s||3,uBuy:kv.b,uRenk:kv.r});gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,300)}
 gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.depthMask(true)}
let ORN=ORNEK;const ekC=document.createElement('canvas');ekC.width=1536;ekC.height=1280;const ekX=ekC.getContext('2d');
function kareCiz(t){const o=SAHNE.durum(t);if(o.oda){const e=ORN;ORN=1;kareIc(t,SAHNE.canli);ORN=e;ekranCiz(ekX,cv,t);if(D.ekr)gl.deleteTexture(D.ekr.t);D.ekr=yukDoku(ekC)}return kareIc(t,SAHNE.durum)}
function kareIc(t,DURUM){gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.bindVertexArray(D.bos);const s0=DURUM(t),i=s0.isik;const an=i.uSun.map(v=>v.toFixed(3)).join()+(s0.deniz?'d':'');if(an!=sonG){sonG=an;hedef(D.ftav);if(s0.deniz){gl.clearColor(-9999,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT)}else{kul(P.tavan,{uH:D.HT,uSun:i.uSun});tam()}}
 hedef(D.fenv);kul(P.env,i,{uGur:D.uGur});tam();gl.bindTexture(gl.TEXTURE_2D,D.uEnv.t);gl.generateMipmap(gl.TEXTURE_2D);
 // görünen arazi parçaları ve çamlar
 const c=s0.kam,yon=v3.n(v3.s(c.h,c.p)),f=c.f*Math.PI/180,cose=Math.cos(Math.atan(Math.hypot(Math.tan(f/2),Math.tan(f/2)*W/H))+.05),gor=(p,r)=>{const d=v3.s(p,c.p),l=Math.hypot(...d);if(l<r*1.3)return true;const a=Math.acos(Math.min(1,Math.max(-1,v3.d(d,yon)/l)));return a-Math.asin(Math.min(1,r/l))<Math.acos(cose)};
 D.gor=D.kar.map(k=>{const y0=k[2],y1=k[3],p=[((k[0]+64)/HN-.5)*ALAN,(y0+y1)/2,((k[1]+64)/HN-.5)*ALAN],r=Math.hypot(272,(y1-y0)/2),d=Math.max(0,Math.hypot(p[0]-c.p[0],p[2]-c.p[2])-200);return gor(p,r)?[k[0],k[1],d<420?0:d<1100?1:d<2300?2:3,d]:0}).filter(Boolean).sort((a,b)=>a[3]-b[3]);
 const Y=[],U=[],A=s0.agacsiz?[]:D.ag,ym=s0.agacYakin||95;for(let k=0;k<A.length;k+=6){const d=Math.hypot(A[k]-c.p[0],A[k+1]-c.p[1],A[k+2]-c.p[2]);if(d>2600||(d>1300&&k%12))continue;if(!gor([A[k],A[k+1]+6,A[k+2]],9))continue;(d<ym?Y:U).push([d,k])}Y.sort((a,b)=>a[0]-b[0]);const yz=(L,b)=>{const v=new Float32Array(L.length*6);L.forEach(([,k],i)=>v.set(A.subarray(k,k+6),i*6));gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,v,gl.DYNAMIC_DRAW);return L.length};U.sort((a,b)=>a[0]-b[0]);D.ny=yz(Y,D.b0);D.nu=yz(U,D.b1);
 hedef(D.ftop);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);const n=ORN>1&&(s0.orn||s0.hizli)?Math.ceil(ORN*(s0.orn||4)/3):ORN,no=Math.round(t*FPS);for(let k=0;k<n;k++){const J=[[-.125,-.375],[.375,-.125],[-.375,.125],[.125,.375],[0,-.2],[.2,.1],[-.2,0],[.1,.3]][n==1?4:k%8];cizAlt(n==1?s0:DURUM(t+(k+.5)/n*(.38/FPS)),(no*n+k)%997,J[0],J[1],1/n)}
 gl.bindVertexArray(D.bos);let o=D.top;D.bl.forEach((b,i)=>{hedef(b.f);kul(P.kucult,{uR:o,uE:i?0:1.1});tam();o=b.t});gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);for(let i=D.bl.length-1;i>0;i--){hedef(D.bl[i-1].f);kul(P.buyut,{uR:D.bl[i].t,uK:.9});tam()}gl.disable(gl.BLEND);
 hedef(null);kul(P.son,{uR:D.top,uB:D.bl[0].t,uPoz:s0.poz||1,uKs:no%89,uSoguk:1-s0.gun,uBeyaz:s0.beyaz||0});tam();return s0}
