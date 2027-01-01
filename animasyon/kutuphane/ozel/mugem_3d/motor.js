// motor.js - küçük 3D film motoru (WebGL2, dış paket yok). Sahneyi sahne.js'teki SAHNE.durum(t) tarif eder.
const Q=window.AYAR||{};const W=Q.w||1080,H=Q.h||1920,ORNEK=Q.ornek||4,IC=Q.ic||.7,IW=Math.round(W*IC),IH=Math.round(H*IC),FPS=30,ALAN=6144,HN=2048;
const cv=document.createElement('canvas');cv.width=W;cv.height=H;const gl=cv.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true,alpha:false});
const ANI=gl.getExtension('EXT_texture_filter_anisotropic');gl.getExtension('EXT_color_buffer_float');gl.getExtension('OES_texture_float_linear');
// ---------- matris
const M={mul(a,b){const o=new Array(16).fill(0);for(let c=0;c<4;c++)for(let r=0;r<4;r++)for(let k=0;k<4;k++)o[c*4+r]+=a[k*4+r]*b[c*4+k];return o},T:(x,y,z)=>[1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1],S:(x,y=x,z=x)=>[x,0,0,0,0,y,0,0,0,0,z,0,0,0,0,1],
 RX(a){const c=Math.cos(a),s=Math.sin(a);return[1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]},RY(a){const c=Math.cos(a),s=Math.sin(a);return[c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1]},RZ(a){const c=Math.cos(a),s=Math.sin(a);return[c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1]},
 per(f,a,n,u){const t=1/Math.tan(f/2);return[t/a,0,0,0,0,t,0,0,0,0,(u+n)/(n-u),-1,0,0,2*u*n/(n-u),0]},ort:(r,n,f)=>[1/r,0,0,0,0,1/r,0,0,0,0,-2/(f-n),0,0,0,-(f+n)/(f-n),1],
 bak(e,h,u){const z=v3.n(v3.s(e,h)),x=v3.n(v3.x(u,z)),y=v3.x(z,x);return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-v3.d(x,e),-v3.d(y,e),-v3.d(z,e),1]},
 nok:(m,p)=>[0,1,2].map(i=>m[i]*p[0]+m[4+i]*p[1]+m[8+i]*p[2]+m[12+i]),yon:(m,p)=>[0,1,2].map(i=>m[i]*p[0]+m[4+i]*p[1]+m[8+i]*p[2]),
 ters(m){const r=[m[0],m[4],m[8],0,m[1],m[5],m[9],0,m[2],m[6],m[10],0],t=[m[12],m[13],m[14]];return[...r,-(m[0]*t[0]+m[1]*t[1]+m[2]*t[2]),-(m[4]*t[0]+m[5]*t[1]+m[6]*t[2]),-(m[8]*t[0]+m[9]*t[1]+m[10]*t[2]),1]}};
M.zin=(...a)=>a.reduce(M.mul);
// ---------- shader parçaları
const BAS=`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;precision highp sampler3D;precision highp sampler2DShadow;
#define sat(x) clamp(x,0.,1.)
const float ALAN=${ALAN}.;const float PI=3.14159265;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
`;
const GOK=`uniform vec3 uSun,uSunC,uZen,uHor,uGlow,uGnd;uniform float uYildiz;uniform sampler2D uGur;
vec3 gok(vec3 d,float ayrinti){float h=max(d.y,0.),s=max(dot(d,uSun),0.);vec3 c=mix(uHor,uZen,1.-exp(-h*3.6));vec2 ds=normalize(d.xz+1e-5),ss=normalize(uSun.xz);float yan=.5+.5*dot(ds,ss);
 c+=uGlow*(exp(-h*5.)*pow(yan,3.)*.55+pow(s,9.)*.35+pow(s,90.)*.9);
 if(ayrinti>.5&&d.y>.01){vec2 u=d.xz/(d.y+.22);float a=texture(uGur,u*.045+vec2(.1,.3)).r*.6+texture(uGur,u*vec2(.11,.2)).g*.3+texture(uGur,u*vec2(.35,.6)).b*.16;a=smoothstep(.52,.86,a)*smoothstep(.02,.2,d.y);c=mix(c,uHor*.95+uGlow*(.12+.9*pow(s,4.))+uSunC*.035,a*.6);
  vec2 sp=vec2(atan(d.x,d.z)*170.,d.y*230.),q=floor(sp);float st=h1(q);vec2 so=fract(sp)-.5-.3*(vec2(fract(st*77.),fract(st*991.))-.5);c+=uYildiz*step(.990,st)*exp(-dot(so,so)*130.)*(.12+1.6*pow(fract(st*917.),5.))*smoothstep(.08,.45,d.y)*(1.-a);}
 return c;}
`;
const ISIK=`uniform sampler2D uEnv,uTavan;uniform vec3 uCam;uniform sampler2DShadow uSh;uniform mat4 uLVP;uniform float uGO;
vec3 env(vec3 d,float l){return textureLod(uEnv,vec2(atan(d.x,d.z)/(2.*PI)+.5,asin(clamp(d.y,-1.,1.))/PI+.5),l).rgb;}
float tavan(vec3 p){float t=texture(uTavan,p.xz/ALAN+.5).r;return smoothstep(-6.,10.,p.y-t);}
float golge(vec3 p,vec3 n,float ks){vec3 s=(uLVP*vec4(p+n*.035*uGO,1.)).xyz*.5+.5;if(s.x<.002||s.y<.002||s.x>.998||s.y>.998)return 1.;s.z=min(s.z,.9999);float g=h1(gl_FragCoord.xy+ks)*6.28,v=0.;for(int i=0;i<6;i++){float a=g+float(i)*2.4,r=sqrt((float(i)+.5)/6.)*1.7/2048.;v+=texture(uSh,vec3(s.xy+vec2(cos(a),sin(a))*r,s.z-.0007));}return v/6.;}
// PBR: GGX güneş + gökyüzünden (IBL) yansıma ve dolgu
vec3 pbr(vec3 N,vec3 V,vec3 al,float ro,float me,float sh,float ao){vec3 F0=mix(vec3(.04),al,me);float nv=max(dot(N,V),.001),nl=max(dot(N,uSun),0.);vec3 Hh=normalize(V+uSun);float nh=max(dot(N,Hh),0.),vh=max(dot(V,Hh),0.),a=ro*ro,a2=a*a;
 float D=a2/(PI*pow(nh*nh*(a2-1.)+1.,2.)),k=(ro+1.)*(ro+1.)/8.,G=1./((nl*(1.-k)+k)*(nv*(1.-k)+k)*4.);vec3 F=F0+(1.-F0)*pow(1.-vh,5.);vec3 kd=(1.-F)*(1.-me);vec3 c=(kd*al/PI+min(D*G,40.)*F)*uSunC*nl*sh;
 vec4 r=ro*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);float a4=min(r.x*r.x,exp2(-9.28*nv))*r.x+r.y;vec2 AB=vec2(-1.04,1.04)*a4+r.zw;vec3 R=reflect(-V,N);
 c+=env(N,5.6)*al*(1.-me)*ao+env(R,ro*6.2)*(F0*AB.x+AB.y)*mix(ao,1.,.2);return c;}
uniform vec4 uDalga;uniform vec3 uDalgaP;   // radar dalgası: x yarıçap, y kalınlık, z güç
float dalga(vec3 p){float d=distance(p,uDalgaP)-uDalga.x;return uDalga.z*(exp(-d*d/(uDalga.y*uDalga.y))+.18*exp(min(d,0.)/(uDalga.y*5.))*step(d,0.));}
`;
function prg(vs,fs,ad){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const h=gl.createShader(t);gl.shaderSource(h,BAS+s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw new Error(ad+': '+gl.getShaderInfoLog(h));gl.attachShader(p,h)}
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(ad+': '+gl.getProgramInfoLog(p));const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const q=gl.getActiveUniform(p,i),a=q.name.replace('[0]','');u[a]=[gl.getUniformLocation(p,q.name),q.type,q.size]}return{p,u}}
let _tex=0;const TIP={[gl.FLOAT]:'1f',[gl.FLOAT_VEC2]:'2fv',[gl.FLOAT_VEC3]:'3fv',[gl.FLOAT_VEC4]:'4fv',[gl.INT]:'1i'};
function ver(P,o){for(const k in o){const q=P.u[k];if(!q)continue;const v=o[k];if(q[1]==gl.FLOAT_MAT4)gl.uniformMatrix4fv(q[0],false,v);else if(TIP[q[1]])gl['uniform'+(q[2]>1&&q[1]==gl.FLOAT?'1fv':TIP[q[1]])](q[0],v);else{gl.activeTexture(gl.TEXTURE0+_tex);gl.bindTexture(v.hd||gl.TEXTURE_2D,v.t);gl.uniform1i(q[0],_tex);_tex=(_tex+1)%16}}}
function kul(P,...os){gl.useProgram(P.p);_tex=0;for(const o of os)ver(P,o)}
const TAM=`void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=p;gl_Position=vec4(p*2.-1.,1.,1.);}`,tam=()=>gl.drawArrays(gl.TRIANGLES,0,3);
function dok(w,h,ic,{f=gl.LINEAR,m=false,s=gl.CLAMP_TO_EDGE,veri=null,fo=gl.RGBA,ti=gl.HALF_FLOAT}={}){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);const L=m?Math.floor(Math.log2(Math.max(w,h)))+1:1;gl.texStorage2D(gl.TEXTURE_2D,L,ic,w,h);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,m?gl.LINEAR_MIPMAP_LINEAR:f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,s);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,s==gl.REPEAT?s:gl.CLAMP_TO_EDGE);
 if(veri){gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,w,h,fo,ti,veri);if(m)gl.generateMipmap(gl.TEXTURE_2D)}return{t,w,h}}
function fbo(r,d){const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);r.forEach((q,i)=>gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0+i,gl.TEXTURE_2D,q.t,0));if(d)gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,d.t,0);gl.drawBuffers(r.length?r.map((_,i)=>gl.COLOR_ATTACHMENT0+i):[gl.NONE]);const s=gl.checkFramebufferStatus(gl.FRAMEBUFFER);if(s!=gl.FRAMEBUFFER_COMPLETE)throw new Error('fbo '+s);return{f,w:(r[0]||d).w,h:(r[0]||d).h}}
const hedef=f=>{gl.bindFramebuffer(gl.FRAMEBUFFER,f?f.f:null);gl.viewport(0,0,f?f.w:W,f?f.h:H)};
// ---------- programlar
const P={};
P.yukari=prg(`out vec2 uv;`+TAM,`in vec2 uv;out vec4 o;uniform sampler2D uH;uniform sampler2D uGur;   // 1024 -> 2048: bikübik + ince sırt gürültüsü
 float cub(vec2 u){vec2 s=vec2(1024.),p=u*s-.5,f=fract(p),i=floor(p)+.5;vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w12=w1+w2,a=(i-1.)/s,b=(i+w2/w12)/s,c=(i+2.)/s;
  return texture(uH,vec2(b.x,a.y)).r*w12.x*w0.y+texture(uH,vec2(a.x,b.y)).r*w0.x*w12.y+texture(uH,b).r*w12.x*w12.y+texture(uH,vec2(c.x,b.y)).r*w3.x*w12.y+texture(uH,vec2(b.x,c.y)).r*w12.x*w3.y;}
 uniform vec4 uDuz;uniform vec2 uDuzY;
 void main(){float h=0.,w=0.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){float g=(i==0?2.:1.)*(j==0?2.:1.);h+=cub(uv+vec2(i,j)/1024.)*g;w+=g;}float k=cub(uv);h=mix(k,h/w,.8);vec2 q=(uv-.5)*ALAN;float d=length(vec2(cub(uv+vec2(.002,0.))-k,cub(uv+vec2(0.,.002))-k))/12.3;
  float n=(1.-abs(texture(uGur,q/310.).r*2.-1.))*.6+(1.-abs(texture(uGur,q/120.+.3).g*2.-1.))*.28;h+=(n-.45)*16.*smoothstep(.3,1.1,d);h*=.56;
  float r=length((q-uDuz.xy)*vec2(1.,1.));h=mix(h,uDuzY.x,smoothstep(uDuz.w,uDuz.z,r));o=vec4(h);}`,'yukari');
P.normal=prg(`out vec2 uv;`+TAM,`in vec2 uv;out vec4 o;uniform sampler2D uH;void main(){float e=1./${HN}.,m=ALAN/${HN}.;float a=texture(uH,uv+vec2(e,0)).r-texture(uH,uv-vec2(e,0)).r,b=texture(uH,uv+vec2(0,e)).r-texture(uH,uv-vec2(0,e)).r;vec3 n=normalize(vec3(-a,2.*m,-b));
 float h=texture(uH,uv).r,ao=0.;for(int i=0;i<12;i++){float g=float(i)*2.4,r=(6.+float(i)*float(i)*1.6);ao+=max(0.,texture(uH,uv+vec2(cos(g),sin(g))*r/ALAN).r-h)/r;}o=vec4(n,exp(-ao/12.*1.5));}`,'normal');
// güneş gölgesinin tavanı: bir noktanın güneş görmesi için aşması gereken yükseklik (arazi, çamlar ve sis ortak kullanır)
P.tavan=prg(`out vec2 uv;`+TAM,`in vec2 uv;out vec4 o;uniform sampler2D uH;uniform vec3 uSun;void main(){vec2 d=normalize(uSun.xz);float te=uSun.y/length(uSun.xz),c=-1e4,t=4.;for(int i=0;i<110;i++){vec2 q=uv+d*t/ALAN;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)break;c=max(c,textureLod(uH,q,0.).r-t*te);t*=1.045;t+=2.;}o=vec4(c);}`,'tavan');
P.env=prg(`out vec2 uv;`+TAM,GOK+`in vec2 uv;out vec4 o;void main(){float a=(uv.x-.5)*2.*PI,b=(uv.y-.5)*PI;vec3 d=vec3(sin(a)*cos(b),sin(b),cos(a)*cos(b));vec3 c=gok(d,1.);
 float dag=texture(uGur,vec2(uv.x*2.,.2)).r*.16+texture(uGur,vec2(uv.x*7.,.7)).g*.05-.04;vec3 yer=uGnd*(.75+.5*texture(uGur,d.xz/(abs(d.y)+.15)*.12).r)*(.7+.3*dot(normalize(d.xz+1e-4),-normalize(uSun.xz)));o=vec4(mix(c,yer,smoothstep(dag+.01,dag-.02,d.y)),1.);o=min(o,vec4(30.));}`,'env');
P.gok=prg(`out vec2 uv;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=p*2.-1.;gl_Position=vec4(uv,.99999,1.);}`,GOK+`in vec2 uv;out vec4 o;uniform mat4 uKB;uniform vec2 uTan;void main(){vec3 d=normalize(mat3(uKB)*vec3(uv*uTan,-1.));vec3 c=gok(d,1.);float s=dot(d,uSun);c+=uSunC*smoothstep(.99985,.99993,s)*3.5+uSunC*pow(max(s,0.),1800.)*.7;o=vec4(c,1.);}`,'gok');
P.arazi=prg(`layout(location=0) in vec3 a;uniform sampler2D uH;uniform mat4 uVP;uniform vec4 uKar;uniform float uEtek;out vec3 wp;void main(){ivec2 i=ivec2(clamp(uKar.xy+a.xy*uKar.z,vec2(0.),vec2(${HN-1}.)));float h=texelFetch(uH,i,0).r-a.z*uEtek;vec2 u=(vec2(i)+.5)/${HN}.;wp=vec3((u.x-.5)*ALAN,h,(u.y-.5)*ALAN);gl_Position=uVP*vec4(wp,1.);}`,
GOK+ISIK+`in vec3 wp;out vec4 o;uniform sampler2D uN,uAg;uniform float uKs;
 void main(){vec4 n0=texture(uN,wp.xz/ALAN+.5);vec3 N=normalize(n0.xyz);float dist=distance(wp,uCam),yk=exp(-dist/260.),yy=exp(-dist/35.);
 vec4 a=texture(uGur,wp.xz/97.),b=texture(uGur,wp.xz/23.+.37),c=texture(uGur,wp.xz/5.3),e=texture(uGur,vec2(wp.x+wp.z*.6,wp.y*1.25+wp.z*.5)/47.),e2=texture(uGur,vec2(wp.x-wp.z*.7,wp.y*1.1+wp.x*.4)/13.);
 vec3 nk=normalize(N+vec3(e.g-.5,(e2.r-.5)*.5,e.b-.5)*1.05+vec3(e2.g-.5,0.,e2.b-.5)*.8*(yk+.25));                                   // kaya
 float egim=N.y+(a.r-.5)*.26+(b.g-.5)*.16*(yk+.4)+(nk.y-N.y)*.45;float kar=smoothstep(.60,.68,egim+smoothstep(100.,500.,wp.y)*.05-.02);kar=max(kar,.7*smoothstep(.36,.60,egim+(b.r-.5)*.5+(e2.g-.5)*.4)*smoothstep(.42,.62,a.b*.6+e.g*.4));                      // "slope masking": kar yalnızca eğimin izin verdiği yerde
 vec3 nkar=normalize(N+vec3(b.r-.5,0.,b.b-.5)*.30*(yk+.2)+vec3(c.r-.5,0.,c.g-.5)*.34*yy);
 float katman=texture(uGur,vec2(wp.y/70.+a.g*.9+wp.x/260.,wp.x/500.)).r;vec3 kaya=mix(vec3(.060,.060,.064),vec3(.185,.172,.16),sat(katman*1.3-.2+(e2.b-.5)*.9));kaya*=.55+.9*e.r;
 float orman=texture(uAg,wp.xz/ALAN+.5).r;vec3 al=mix(kaya,vec3(.86,.885,.92)*(.93+.1*b.r),kar);al=mix(al,vec3(.045,.05,.035),sat(orman*1.2)*.72*(.5+.5*(1.-yy)));
 vec3 n=normalize(mix(nk,nkar,kar)),V=normalize(uCam-wp);float ro=mix(.88,.62,kar),sh=tavan(wp)*golge(wp,N,uKs);
 vec3 r=pbr(n,V,al,ro,0.,sh,n0.a*(1.-.45*orman));r+=kar*uSunC*sh*al*.045*pow(sat(dot(-V,uSun)),3.);                                       // karda ışık geçişi
 r+=kar*sh*uSunC*step(.9965,h1(floor(wp.xz*14.)+floor(V.xz*60.)))*yy*.7;r+=vec3(.05,.9,.42)*dalga(wp)*(.35*al+.05);o=vec4(r,1.);}`,'arazi');
// deniz: tam ekran ışın-düzlem kesişimi; gürültüden dalga, gerçek Fresnel, gemi köpüğü ve gemi yansıması
P.deniz=prg(`out vec2 uv;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=p*2.-1.;gl_Position=vec4(uv,0.,1.);}`,GOK+ISIK+`in vec2 uv;out vec4 o;uniform mat4 uKB,uVP;uniform vec2 uTan;uniform float uKs,uZ,uGemi;uniform highp sampler2D uZk;
 float hw(float z){float a=z<-110.?mix(14.,18.5,sat((z+140.)/30.)):z<40.?19.2:z<80.?mix(19.,13.5,(z-40.)/40.):z<110.?mix(13.5,6.,(z-80.)/30.):mix(6.,.0,(z-110.)/16.);return (z<-141.||z>126.)?-1e3:a;}
 vec2 eg(vec2 p,float f,float k,vec2 v){vec2 u=p*f+v*uZ;float e=1.6/512.;vec2 dx=dFdx(u),dy=dFdy(u);float a=textureGrad(uGur,u,dx,dy).r;return vec2(textureGrad(uGur,u+vec2(e,0.),dx,dy).r-a,textureGrad(uGur,u+vec2(0.,e),dx,dy).r-a)*k;}
 void main(){vec3 d=normalize(mat3(uKB)*vec3(uv*uTan,-1.));if(d.y>-.0004)discard;float t=-uCam.y/d.y;vec3 p=uCam+d*t;if(t>8800.)discard;{vec4 e=uVP*vec4(uCam+d*t*.8,1.);if(texelFetch(uZk,ivec2(gl_FragCoord.xy),0).r<e.z/e.w*.5+.5)discard;}if(t<900.){for(int i=0;i<4;i++){vec2 a=p.xz;float hh=(textureLod(uGur,a*vec2(1.,.62)/300.+vec2(.004,.002)*uZ,0.).r-.5)*3.+(textureLod(uGur,(mat2(.8,-.6,.6,.8)*a)/95.+vec2(-.006,.008)*uZ,0.).g-.5)*1.5+(textureLod(uGur,(mat2(.36,.93,-.93,.36)*a)/33.+vec2(.012,.009)*uZ,0.).b-.5)*.5;hh*=exp(-t/300.)*sat(uCam.y/4.);t=max((hh-uCam.y)/d.y,.1);p=uCam+d*t;}}vec4 c=uVP*vec4(p,1.);gl_FragDepth=c.z/c.w*.5+.5;
 mat2 R1=mat2(.8,-.6,.6,.8),R2=mat2(.36,.93,-.93,.36);vec2 q=p.xz;
 vec2 g=eg(q*vec2(1.,.62),1./520.,1.9,vec2(.004,.002))+R1*eg(R1*q*vec2(1.,.7),1./170.,1.7,vec2(-.006,.008))+R2*eg(R2*q,1./61.,1.15,vec2(.012,.009))+eg(q.yx,1./19.,.7,vec2(-.03,.02));
 float uz=exp(-t/2600.);vec3 N=normalize(vec3(-g.x,.62,-g.y)),V=-d;float nv=max(dot(N,V),.02);float F=.02+.98*pow(1.-nv,5.);F=mix(F,F*.62,sat(t/2500.));
 vec3 Rf=reflect(d,N);Rf.y=abs(Rf.y)+.015;Rf=normalize(Rf);vec3 ref=gok(Rf,1.);
 // gemi gövdesinin sudaki yansıması (kutu kesişimi)
 if(uGemi>.5){vec3 bo=vec3(30.,20.,138.),ce=vec3(3.,10.,-2.);vec3 m=1./Rf,n=m*(p-ce),k=abs(m)*vec3(bo.x,10.,bo.z),a=-n-k,b=-n+k;float tN=max(max(a.x,a.y),a.z),tF=min(min(b.x,b.y),b.z);if(tN<tF&&tF>0.)ref=mix(ref,env(vec3(-Rf.x,.1,-Rf.z),5.)*.34,.75*exp(-length(max(abs(p.xz)-vec2(20.,138.),0.))/45.));}
 float sh=golge(p+vec3(0.,.1,0.),vec3(0.,1.,0.),uKs);vec3 Hh=normalize(V+uSun);float nh=max(dot(N,Hh),0.),ro=mix(.13,.26,sat(t/2500.)),a2=ro*ro*ro*ro;float D=a2/(PI*pow(nh*nh*(a2-1.)+1.,2.));
 float tepe=texture(uGur,q/170.+uZ*.006).r;vec3 su=mix(vec3(.004,.020,.032),vec3(.010,.060,.072),tepe)*(uHor*.8+uZen*1.6+uSunC*.12*max(uSun.y+.1,0.)*(.3+.7*sh));
 vec3 r=mix(su,ref,F)+uSunC*min(D*F*.25,6.)*sh*smoothstep(0.,.12,dot(N,uSun));
 // köpük: dalga tepeleri, gövde kenarı, baş dalgası, dümen suyu
 float n1=texture(uGur,q/31.+uZ*.01).r,n2=texture(uGur,q/8.5-uZ*.02).g,n3=texture(uGur,q/90.).b;float kp=smoothstep(.86,.98,tepe*.6+n1*.45)*smoothstep(.45,.75,n2)*.6*uz;
 if(uGemi>.5){float ax=abs(p.x),z=p.z;if(uGemi>1.5){z-=285.*clamp(floor((z+142.5)/285.),0.,uGemi-1.);}float w=hw(z),doku=.45*n1+.55*n2;if(w>-1.){float e=ax-w,ge=2.2+5.*sat((126.-z)/260.)+7.*exp(-pow((z-108.)/16.,2.));kp+=smoothstep(.34,.66,doku+.55*exp(-max(e,0.)/ge)-.14)*exp(-max(e,0.)/ge)*1.5;}
  float v=(128.-z);if(v>0.&&uGemi<1.5){float ya=v*.30+3.,wd=2.2+v*.035,e=(ax-ya)/wd;kp+=exp(-e*e)*smoothstep(.36,.68,doku+.12)*exp(-v/210.)*.95;float ic=sat((ya-ax)/ya);kp+=ic*smoothstep(.62,.80,doku)*.30*exp(-v/260.);}
  float y=-139.-z;if(y>-2.&&uGemi<1.5){float wd=15.+y*.055;float k=exp(-pow(ax/wd,4.));kp+=k*(smoothstep(.30,.70,doku+.28*exp(-y/130.)))*exp(-y/620.)*1.05;r=mix(r,r*.8+vec3(.02,.07,.08)*uHor,k*.5*exp(-y/900.));}}
 kp=sat(kp);vec3 Nk=normalize(N+vec3(n2-.5,0.,n1-.5)*.8);r=mix(r,vec3(.78,.83,.86)*(uSunC*max(dot(Nk,uSun),0.)*sh/PI+env(Nk,5.6)*.85),kp);
 r=mix(gok(normalize(vec3(d.x,.004,d.z)),0.),r,exp(-pow(t/5200.,2.)));o=vec4(r,1.);}`,'deniz');
const YUVAG=`const vec4 YU=vec4(${YUVA.x.toFixed(3)},${YUVA.z0.toFixed(3)},${YUVA.z1.toFixed(3)},${YUVA.y.toFixed(3)});float dis(float x){return abs(fract(abs(x)*2.)*2.-1.)*.2;}
bool yuvada(vec3 p){return abs(p.x)<YU.x&&p.z>YU.y-.1+dis(p.x)&&p.z<YU.z-.1+dis(p.x);}`;
const NVS=`layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec2 aM;layout(location=3) in vec3 aC;uniform mat4 uM,uVP;uniform float uKir,uTohum;uniform vec3 uRuzgar;
out vec3 wp,lp,wn,ln,av;flat out float ma;out float ic;out float isi;
mat3 don(vec3 a,float g){float c=cos(g),s=sin(g),t=1.-c;return mat3(t*a.x*a.x+c,t*a.x*a.y+s*a.z,t*a.x*a.z-s*a.y,t*a.x*a.y-s*a.z,t*a.y*a.y+c,t*a.y*a.z+s*a.x,t*a.x*a.z+s*a.y,t*a.y*a.z-s*a.x,t*a.z*a.z+c);}
vec3 h3(vec3 p){return fract(sin(vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)))+uTohum)*43758.5453);}
void main(){vec3 p=aP,n=aN;ma=aM.x;ic=aM.y;isi=0.;av=aC;
 if(uKir>0.){vec3 r=h3(floor(aC*97.)),q=h3(floor(aC*61.)+7.);float t=uKir;vec3 y=normalize(vec3(aC.xy*6.+(r.xy-.5)*.9,(r.z-.5)*1.1));float ya=1.-exp(-t*2.2);mat3 D=don(normalize(q-.5),(4.+11.*r.x)*ya*1.3);
  vec3 ofs=y*(2.2+4.2*q.y)*ya*.62+vec3(0.,0.,-1.)*(1.5*t+9.*t*t)*(.5+.7*r.z)+vec3(0.,-3.2*t*t,0.);p=aC+D*(p-aC)*(1.-smoothstep(.75,1.25,t));n=D*n;p+=ofs;isi=exp(-t*3.2);}
 lp=p;ln=n;vec4 w=uM*vec4(p,1.);wp=w.xyz;wn=mat3(uM)*n;gl_Position=uVP*w;}`;
const KESG=`bool kesik(vec3 p,vec3 k){if(k.y<=k.x)return false;bool ada=p.x<-10.&&p.z>-47.&&p.z<9.&&p.y>18.1;return k.z>.5?!ada:(ada||p.z<k.x||p.z>k.y);}
`;
P.nesne=prg(NVS,GOK+ISIK+YUVAG+KESG+`in vec3 wp,lp,wn,ln,av;flat in float ma;in float ic,isi;out vec4 o;uniform float uAoV,uOda,uKir_,uAgr;uniform vec3 uHoloC;uniform sampler2D uEkr,uGv,uKU,uKA,uKY,uLU,uLA,uLY;uniform vec3 uKes;uniform float uKs,uAcik,uAlev,uKizil,uHolo,uKapakIsik,uYerTavan,uGun;uniform vec4 uIc;uniform vec3 uIcC;uniform mat4 uMi;
 void main(){vec3 N=normalize(wn),V=normalize(uCam-wp);if(dot(N,V)<0.)N=-N;vec3 al=vec3(.5),em=vec3(0.);float ro=.45,me=0.,ao=1.;int m=int(ma+.5);vec3 L=normalize(ln),Lv=mat3(uMi)*N;if(kesik(lp,uKes))discard;
 if(uHolo>0.){float f=pow(1.-abs(dot(N,V)),1.5);float ta=.62+.38*sin(lp.y*120.);if(uKir_<=0.&&ic>.5)discard;float gu=(f*1.5+.16+pow(max(dot(N,normalize(V+uSun)),0.),60.)*2.)*ta*uHolo;float al_=sat(.42+f*.5)*sat(uHolo);o=vec4((uHoloC*gu*(uKir_>0.?.42:.8)+(vec3(.0,.10,.30)-vec3(.34,.10,.0)*(1.-.45*float(uKir_>0.)))*al_)*uAgr,0.);return;}
 if(m==3&&uAcik>.001&&yuvada(lp))discard;
 if(m==0||m==13){vec2 u;vec4 k,l;vec2 tk;bool ust=abs(L.y)>.5&&!(lp.z>2.2&&lp.z<5.&&lp.y>-.08&&lp.y<.44&&abs(lp.x)<1.05);
  if(m==0&&lp.y<-.32&&uAcik>.001&&yuvada(lp))discard;
  if(ust){u=vec2((lp.x+7.)/14.,(10.5-lp.z)/21.);if(Lv.y>0.&&m==0){k=texture(uKU,u);l=texture(uLU,u);tk=vec2(textureGrad(uLU,u+vec2(.0006,0.),dFdx(u),dFdy(u)).r-l.r,textureGrad(uLU,u-vec2(0.,.0004),dFdx(u),dFdy(u)).r-l.r);}else{k=texture(uKA,u);l=texture(uLA,u);tk=vec2(textureGrad(uLA,u+vec2(.0006,0.),dFdx(u),dFdy(u)).r-l.r,textureGrad(uLA,u-vec2(0.,.0004),dFdx(u),dFdy(u)).r-l.r);}
   N=normalize(N+mat3(uM_)*vec3(-tk.x,0.,-tk.y)*.55);}
  else{u=vec2((10.5-lp.z)/21.,(4.-lp.y)/5.5);if(Lv.x>0.)k=texture(uKY,vec2(u.x,u.y*.5));else k=texture(uKY,vec2(u.x,u.y*.5+.5));l=texture(uLY,u);}
  al=mix(vec3(.070,.088,.106)*mix(.8,1.,l.g),k.rgb*k.rgb,k.a);al*=mix(.38,1.,smoothstep(.0,.75,l.r));ro=mix(.36,.50,l.g);me=.12;
  float ak=texture(uGur,vec2(lp.x*.9+lp.y*.7,lp.z*.055)).r,ak2=texture(uGur,vec2(lp.x*3.1+lp.y*2.3,lp.z*.21)).g,inc=texture(uGur,lp.xz*1.7+lp.y).b;al*=.80+.26*ak+.16*ak2;al*=.95+.1*inc;ro+=(ak2-.5)*.22+(inc-.5)*.08;al=mix(al,vec3(.035,.032,.03),.55*smoothstep(-5.2,-6.9,lp.z)*(.4+.6*ak));
  N=normalize(N+mat3(uM_)*vec3(texture(uGur,lp.xz*.33).r-.5,0.,texture(uGur,lp.xz*.33+.4).g-.5)*.035);
  float is=texture(uGur,lp.xz*.21+lp.y*.1).r;al*=.92+.16*is;ro+=(is-.5)*.16;}
 else if(m==1){al=vec3(.02,.016,.012);ro=.06;me=0.;vec3 F=vec3(.9,.62,.32);float f=pow(1.-max(dot(N,V),0.),3.);vec3 R=reflect(-V,N);float sh=golge(wp,N,uKs);float cer=smoothstep(.05,.0,abs(lp.z-5.05+lp.y*.0)-.035)*step(1.,lp.y);
  vec3 c=env(R,.4)*mix(vec3(.17,.10,.26),vec3(1.),f)*1.5+uSunC*sh*pow(max(dot(R,uSun),0.),700.)*5.+al*env(N,5.);c=mix(c,vec3(.03),cer);o=vec4(c,1.);return;}
 else if(m==40){float z=av.z,x=av.x,lw=fwidth(x)+fwidth(z);float se=step(.5,fract(z/10.5));al=mix(vec3(.035,.125,.022),vec3(.060,.190,.034),se)*(.8+.4*texture(uGur,lp.xz*.13).g);float zs=min(z,105.-z),w=.16+lw*.35,c=0.;
  #define CZ(d) c=max(c,1.-smoothstep(w,w+lw+.02,abs(d)))
  CZ(abs(x)-33.4);if(abs(x)<33.5){CZ(z-.6);CZ(z-104.4);CZ(z-52.5);}CZ(length(vec2(x,z-52.5))-9.15);if(zs<16.6)CZ(abs(x)-20.16);if(abs(x)<20.3)CZ(zs-16.5);if(zs<5.6)CZ(abs(x)-9.16);if(abs(x)<9.3)CZ(zs-5.5);if(zs>16.5)CZ(length(vec2(x,zs-11.))-9.15);al=mix(al,vec3(.86),c);ro=.9;}
 else if(m==41){float z=av.z,x=av.x,lw=fwidth(x)+fwidth(z)*.2,c=0.,zs=min(z,2820.-z);al=vec3(.085,.088,.095)*(.8+.4*texture(uGur,lp.xz*.03).r)*(1.-.25*exp(-x*x/60.));c=max(c,smoothstep(1.+lw,.6,abs(x))*step(fract((z-120.)/50.),.6)*step(110.,zs));c=max(c,smoothstep(1.2+lw,.8,abs(abs(x)-20.6)));if(zs>8.&&zs<42.)c=max(c,step(.5,fract(x/3.6))*step(abs(x),18.));if(zs>300.&&zs<350.)c=max(c,step(6.,abs(x))*step(abs(x),14.));al=mix(al,vec3(.82),c);ro=.85;}
 else if(m>=30){if(m==30){vec3 e=texture(uEkr,av.xy).rgb;em=e*e*.95;al=vec3(.01);ro=.15;}else if(m==31){al=vec3(.040,.043,.050);ro=.5;}else if(m==32){al=vec3(.13,.16,.15)*(.8+.4*texture(uGur,lp.xy*2.3+lp.z).r);ro=.85;}else if(m==33){al=vec3(.020,.014,.010)*(.6+.8*texture(uGur,vec2(atan(lp.x,lp.z+.02)*1.6,lp.y*.5)).g);ro=.8;}else if(m==34){al=vec3(.50,.30,.21);ro=.5;}else if(m==35){al=vec3(.075,.085,.10)*(.8+.3*texture(uGur,lp.xy*.4+lp.z*.3).r);ro=.6;}else if(m==36){em=vec3(.25,.7,1.)*av.x*2.4;al=vec3(.02);}else{al=vec3(.16,.17,.18);ro=.35;me=.6;}}
 else if(m==2){float y=fract(atan(lp.y-.1,lp.x)/(2.*PI)*16.);al=ic>.5?vec3(.06,.05,.045):vec3(.30,.275,.25)*mix(.55,1.,smoothstep(0.,.12,min(y,1.-y)));al*=mix(vec3(1.),vec3(.75,.62,.7),smoothstep(-6.8,-7.3,lp.z));ro=.36;me=.92;if(ic>.5)em=vec3(1.,.34,.09)*uAlev*2.2*smoothstep(-7.3,-6.2,lp.z);}
 else if(m==3){al=vec3(.17)*exp((min(lp.z,2.4)-2.4)*.9);ro=.6;ao=.25+.75*exp((min(lp.z,2.4)-2.4)*1.3);}
 else if(m==4){al=vec3(.70,.71,.72);ro=.3;me=.08;}else if(m==9){al=vec3(.62,.03,.025);ro=.35;}else if(m==12){al=vec3(.13,.14,.155);ro=.22;}
 else if(m==11){al=vec3(.10,.105,.115);ro=.45;me=.5;if(ic>.5){al=vec3(.16,.15,.14);me=.8;em=vec3(1.,.36,.08)*isi*isi*5.;}}
 else if(m==21){vec4 g=texture(uGv,vec2((36.-lp.x)/72.*.875+.0625,(144.-lp.z)/288.));float n=texture(uGur,lp.xz*.021).r,n2=texture(uGur,lp.xz*.31).g;al=vec3(.036,.050,.066)*(.72+.55*n)*(.85+.3*n2);al=mix(al,g.rgb*g.rgb*(.72+.28*n2),g.a*(.86+.14*n));float iz=texture(uGur,vec2(lp.x*.09,lp.z*.006)).b;al*=.82+.3*iz;ro=.82-.18*iz;}
 else if(m==22){float n=texture(uGur,vec2(lp.z*.02,lp.y*.05)).r,ak=texture(uGur,vec2(lp.z*.35,lp.y*.02)).g;al=vec3(.30,.325,.345)*(.86+.22*n)*(.9+.18*ak);float pl=min(abs(fract(lp.z/7.)-.5)*7.,abs(fract(lp.y/3.)-.5)*3.);al*=mix(.84,1.,smoothstep(.0,.09,.5*pl));al=mix(al,vec3(.02),smoothstep(2.2,2.,lp.y));al=mix(al,vec3(.16,.022,.018),smoothstep(1.,.8,lp.y));ro=.5;me=.05;}
 else if(m==23){al=vec3(.015,.022,.03);ro=.09;if(fract(sin(floor(lp.z/1.5)*12.9+floor(lp.x/1.5)*78.2)*437.5)>.45)em=vec3(1.,.66,.30)*.55*(1.-uGun);}
 else if(m==24){float n=texture(uGur,lp.zy*.05+lp.x*.03).r;al=vec3(.36,.385,.405)*(.88+.2*n);ro=.48;me=.05;}
 else if(m==25){al=vec3(.03,.034,.04);ro=.5;if(lp.y<12.&&abs(lp.x)>19.5)em=vec3(1.,.62,.28)*.10*(1.-uGun)*smoothstep(6.,11.,lp.y);}
 else if(m==26){al=vec3(.62,.64,.65);ro=.35;}else if(m==27){al=vec3(.62,.40,.03);ro=.4;}
 else if(m==6){al=vec3(.62,.60,.54);ro=.5;me=.1;}else if(m==7){float g=texture(uGur,lp.xy*.12+lp.z*.09).r;al=vec3(.34,.33,.32)*(.7+.55*g);ro=.85;}else if(m==8){al=vec3(.34,.36,.39);ro=.42;me=.75;}
 else if(m==10){if(ic>5.5)em=vec3(1.,.6,.25)*12.*uAlev;else if(ic<1.5){float r=length(vec2(lp.x,lp.y-.1));em=mix(vec3(1.,.42,.12),vec3(1.,.8,.55),smoothstep(.5,.0,r))*uAlev*7.;al=vec3(.02);}else if(ic<2.5)em=vec3(1.,.72,.36)*uIc.w*3.2;else if(ic<3.5)em=vec3(1.,.66,.28)*2.6*(1.-uGun);else em=(ic<4.5?vec3(1.,.05,.03):vec3(.05,1.,.35))*9.;}
 if(m>=7&&m!=12&&m!=13&&uYerTavan>.5){float k=smoothstep(.55,.8,N.y+(texture(uGur,wp.xz*.3).r-.5)*.3);if(lp.y<11.)al=mix(al,vec3(.86,.89,.93),k),ro=mix(ro,.7,k),me*=1.-k;}
 float sh=golge(wp,N,uKs);if(uYerTavan>.5)sh*=tavan(wp);if(m==6||(m==10&&ic<2.5&&ic>1.5)||(ic>.5&&ic<1.5&&m!=2&&m!=11))ao*=.35;
 if(uAoV>.5)ao*=mix(.12,1.,pow(av.x,1.25));
 vec3 r=pbr(N,V,al,ro,me,sh,ao);if(uPat.w>0.){vec3 q=uPat.xyz-wp;float d2=dot(q,q)+2.;q=normalize(q);vec3 h=normalize(q+V);r+=vec3(1.,.42,.12)*uPat.w*(al*max(dot(N,q)*.85+.15,0.)+.05*pow(max(dot(N,h),0.),24.))/d2*ao;}
 if(uOda>.5){r*=.0;for(int i=0;i<5;i++){vec3 q=i<3?vec3((float(i)-1.)*1.05,1.75,1.28-abs(float(i)-1.)*.25):i==3?vec3(0.,1.02,1.12):vec3(0.,2.62,-.6);vec3 c=i==4?vec3(1.,.58,.30)*.55:i==1?vec3(.55,.75,1.)*1.15:vec3(.25,.65,1.)*.55;vec3 d=q-wp;float d2=dot(d,d)+.05;d=normalize(d);float nl=max(dot(N,d)*.9+.1,0.);vec3 h=normalize(d+V);float a2=pow(max(ro,.12),4.);float nh=max(dot(N,h),0.);r+=c*(al*nl+(a2/(3.1416*pow(nh*nh*(a2-1.)+1.,2.)))*.05*nl)/d2;}r+=al*vec3(.03,.05,.08);if(m==30)r*=0.;}
 if(uIc.w>0.){for(int i=0;i<3;i++){vec3 q=vec3(0.,uIc.y,uIc.x+float(i)*uIc.z)-lp;float d2=dot(q,q)+.06;q=normalize(q);vec3 nl=normalize(mat3(uMi)*N);if(lp.y<.0)r+=al*uIcC*uIc.w*max(dot(nl,q)*.8+.2,0.)/d2*(m==0?.0:1.);}}
 float dg=dalga(wp);r+=vec3(.10,.62,1.)*dg*(.06+.75*pow(1.-max(dot(N,V),0.),2.))*1.1;
 if(uKizil>0.&&(m==4||m==12||m==9||m==11))r+=vec3(1.,.05,.03)*uKizil*(.35+1.7*pow(1.-max(dot(N,V),0.),1.7));
 o=vec4(r+em,1.);}`.replace('uniform mat4 uMi;','uniform mat4 uMi;uniform mat4 uM_;uniform vec4 uPat;'),'nesne');
P.ngolge=prg(NVS,YUVAG+KESG+`in vec3 wp,lp,wn,ln;flat in float ma;in float ic,isi;uniform float uAcik;uniform vec3 uKes;void main(){if(kesik(lp,uKes))discard;if(ma<.5&&lp.y<-.32&&uAcik>.001&&yuvada(lp))discard;}`,'ngolge');
const AVS=`layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec2 aM;layout(location=4) in vec4 aI;layout(location=5) in vec2 aJ;uniform mat4 uVP;uniform float uZ;out vec3 wp,wn;out float uc_,yk;out float ton;
void main(){float c=cos(aJ.x),s=sin(aJ.x);vec3 p=aP*aI.w;p.xz*=.85+.4*aJ.y;p.x+=aP.y*aP.y*aI.w*.018*sin(uZ*2.3+aJ.x*7.);p.xz=mat2(c,s,-s,c)*p.xz;vec3 n=aN;n.xz=mat2(c,s,-s,c)*n.xz;wp=p+aI.xyz;wn=n;uc_=aM.y;yk=aP.y;ton=aJ.y;gl_Position=uVP*vec4(wp,1.);}`;
P.agac=prg(AVS,GOK+ISIK+`in vec3 wp,wn;in float uc_,yk,ton;out vec4 o;uniform float uKs;void main(){vec3 N=normalize(wn),V=normalize(uCam-wp);float n=texture(uGur,wp.xz*.35+wp.y*.17).r,n2=texture(uGur,wp.xy*1.3+wp.z).g;
 vec3 al=mix(vec3(.018,.032,.022),vec3(.045,.066,.036),uc_*.7+ton*.3);float kar=smoothstep(.42,.72,uc_*.55+n*.55+(n2-.5)*.35-.12+ton*.12);al=mix(al,vec3(.80,.83,.88),kar*.92);float sh=tavan(wp)*golge(wp,N,uKs);
 N=normalize(N+vec3(n-.5,0.,n2-.5)*.7);vec3 r=pbr(N,V,al,.85,0.,sh*(.35+.65*uc_),.25+.75*uc_*(.4+.6*yk));r+=al*uSunC*sh*.12*pow(sat(dot(-V,uSun)),2.)*uc_;o=vec4(r,1.);}`,'agac');
P.agolge=prg(AVS,`in vec3 wp,wn;in float uc_,yk,ton;void main(){}`,'agolge');
// "raymarching" (duman, bulut) + "volumetric light" (sis içinden geçen güneş, radar huzmesi): ışın boyunca adım adım toplanır
P.hacim=prg(`out vec2 uv;`+TAM,GOK+`in vec2 uv;layout(location=0) out vec4 o;layout(location=1) out vec4 oz;uniform sampler2D uD,uTavan;uniform sampler3D uG3;uniform mat4 uKB,uDM,uDMi,uIzM[2];uniform vec2 uTan;uniform vec3 uCam;uniform float uKs,uZ;
 uniform vec4 uSis,uBulut,uDuman,uDumanR,uHuz,uDumanS,uIz[2],uIzE[2];uniform vec3 uAtes;uniform vec3 uHuzP,uHuzY,uHuzC,uDumanC;uniform sampler2D uH;
 float tav(vec3 p){return smoothstep(-8.,14.,p.y-texture(uTavan,p.xz/ALAN+.5).r);}
 float fb(vec3 p){return texture(uG3,p).r*.62+texture(uG3,p*2.7+.31).r*.27+texture(uG3,p*7.1).r*.11;}
 float bul(vec3 p){float h=(p.y-uBulut.x)/uBulut.y;if(h<-1.||h>1.)return 0.;float z=1.-h*h;float n=fb(vec3(p.x,p.y*1.5,p.z)/vec3(620.)+vec3(uZ*.004,0.,0.));return sat((n-(1.-uBulut.w*z))*5.5)*uBulut.z;}
 float hg(float c,float g){return (1.-g*g)/(4.*PI*pow(1.+g*g-2.*g*c,1.5));}
 float dum(vec3 p){vec3 q=(uDMi*vec4(p,1.)).xyz;vec3 q0=q;q-=uDuman.xyz;float r=length(q*uDumanS.xyz)/uDuman.w;q=q0;if(r>1.25)return 0.;float n=fb(q*uDumanR.x+vec3(0.,-uDumanR.z*.12,uDumanR.z*.35));return sat((1.05-r)*1.5+(n-.53)*4.6-.35)*uDumanR.y;}
 void main(){float zb=texelFetch(uD,ivec2(uv*vec2(textureSize(uD,0))),0).r;float zl=2.*1.*9000./(9001.-(zb*2.-1.)*8999.);vec3 ro=uCam,v=vec3((uv*2.-1.)*uTan,-1.);float len=length(v);vec3 rd=normalize(mat3(uKB)*v);float D=min(zl*len,6500.);if(zb>.9999)D=6500.;
 float ji=fract(h1(gl_FragCoord.xy*.37+3.1)+uKs*.618);float ct=dot(rd,uSun);float fz=hg(ct,.72)*.75+hg(ct,-.15)*.25;vec3 amb=mix(uHor,uZen,.45)*.9+uGlow*.06;vec3 L=vec3(0.);float T=1.;
 // yakın hacimler: parçalanma dumanı ve lüle izi (uçak ekseninde)
 if(uDumanR.y>0.){vec3 q=ro-(uDM*vec4(0.,uDuman.yz,1.)).xyz;float R=uDuman.x+uDuman.w*uDumanS.w,b=dot(q,rd),c=dot(q,q)-R*R,d=b*b-c;if(d>0.){d=sqrt(d);float t0=max(-b-d,0.),t1=min(-b+d,D);if(t1>t0){float st=(t1-t0)/44.;for(int i=0;i<44;i++){vec3 p=ro+rd*(t0+(float(i)+ji)*st);float k=dum(p);if(k>.003){float g=0.;for(int j=1;j<=4;j++)g+=dum(p+uSun*float(j)*uDuman.w*.16);float gi=exp(-g*uDuman.w*.16*1.1);float al=1.-exp(-k*st);vec3 S=(uSunC*gi*(fz*2.+.06)*.9+amb*.75)*(1.-uAtes.z)+uDumanC;if(uAtes.x>0.){vec3 qa=(uDMi*vec4(p,1.)).xyz;float ra=length(qa)/uDuman.w,na=fb(qa*uDumanR.x*1.7+vec3(.3,-uAtes.y*.10,.7)),is=sat((na-.40)*3.2+uAtes.x*1.15-.62-ra*.35);S+=mix(vec3(1.,.11,.01),vec3(1.,.47,.12),is)*is*is*4.2;}L+=T*al*S;T*=1.-al;}}}}}
 // motor ateşi: lülenin arkasındaki silindir boyunca adım adım. uIz: boy, yarıçap, lüle y, lüle z | uIzE: ateş gücü, duman boyu, duman gücü, mavi payı
 for(int u=0;u<2;u++){vec4 I=uIz[u],E=uIzE[u];if(E.x<=0.&&E.z<=0.)continue;vec3 lo=(uIzM[u]*vec4(ro,1.)).xyz-vec3(0.,I.z,I.w),ld=mat3(uIzM[u])*rd;float du=E.z>0.?E.y:0.,Bo=max(I.x,du),CR=I.y*2.3+(du>0.?du*.045+.3:0.);
  float a=max(dot(ld.xy,ld.xy),1e-6),b=dot(lo.xy,ld.xy),c=dot(lo.xy,lo.xy)-CR*CR,d=b*b-a*c;if(d<=0.)continue;d=sqrt(d);float t0=max((-b-d)/a,0.),t1=min((-b+d)/a,D);float z0=(-lo.z)/ld.z,z1=(-Bo-lo.z)/ld.z;t0=max(t0,min(z0,z1));t1=min(t1,max(z0,z1));if(t1<=t0)continue;
  float st=(t1-t0)/26.;for(int i=0;i<26;i++){vec3 p=lo+ld*(t0+(float(i)+ji)*st);float z=-p.z,r=length(p.xy),k=z/I.x;
   if(du>0.){float ds=.18+z*.045,nn=fb(vec3(p.xy*.45,p.z*.13+uZ*2.2));float y=E.z*exp(-r*r/(ds*ds)*1.6)*sat((nn-.34)*3.5)*smoothstep(I.x*.35,I.x*.9,z)*(1.-z/du);float al=1.-exp(-y*st);L+=T*al*(uSunC*.16+amb*.9);T*=1.-al;}
   if(k<1.){float n=texture(uG3,vec3(p.xy*.35/I.y*.34,z*.13/I.y*.34-uZ*5.)).r,ra=I.y*(.95+.55*k-1.05*k*k)*(.82+.36*n);float g=exp(-r*r/(ra*ra)*1.9),oz_=exp(-r*r/(ra*ra)*7.);float el=pow(.5+.5*cos(z/I.y*2.15),5.)*exp(-k*2.2);float so=pow(1.-k,1.25);
    vec3 ren=mix(mix(vec3(1.,.15,.015),vec3(1.,.46,.13),so),vec3(.42,.52,1.),E.w*exp(-k*6.));L+=T*E.x*st/I.y*(ren*g*so*(.45+1.1*n)*1.5+vec3(1.,.82,.6)*oz_*so*(.5+3.2*el)*1.3);}}}
 // uzak hacimler: sis, vadi bulutu, ışık demetleri
 float t=2.,oran=pow(max(D,3.)/2.,1./46.);for(int i=0;i<46;i++){float tn=t*oran,st=tn-t;vec3 p=ro+rd*(t+st*ji);float sis=uSis.x*exp(-max(p.y-uSis.y,0.)/uSis.z);float b=uBulut.z>0.?bul(p):0.;float k=sis+b;float a=1.-exp(-k*st);
  float vis=tav(p);float gi=1.;if(b>.0004){float g=bul(p+uSun*28.)*28.+bul(p+uSun*80.)*60.;gi=exp(-g*.8)*.85+.15*exp(-g*.12);}vec3 S=uSunC*vis*gi*(fz*uSis.w+(b>.0004?.055:.0))+amb*(b>.0004?.62+.4*sat((p.y-uBulut.x)/uBulut.y):.72);L+=T*a*S;T*=1.-a;
  if(uHuz.w>0.){vec3 q=p-uHuzP;float z=dot(q,uHuzY);if(z>0.&&z<uHuz.y){float r=length(q-uHuzY*z)/(uHuz.z+z*uHuz.x);L+=T*uHuzC*uHuz.w*exp(-r*r*2.5)*st*(.55+.9*fb(p*.02+uZ*.1))*exp(-z/uHuz.y*2.);}}t=tn;if(T<.01)break;}
 // huzme ince olduğu için ayrıca en yakın noktada örneklenir
 o=vec4(L,T);oz=vec4(min(zl,9000.));}`,'hacim');
P.birles=prg(`out vec2 uv;`+TAM,`in vec2 uv;out vec4 o;uniform sampler2D uR,uD,uHa,uHz;uniform float uAg_;void main(){float zb=texture(uD,uv).r,zl=2.*9000./(9001.-(zb*2.-1.)*8999.);vec2 s=vec2(textureSize(uHa,0)),p=uv*s-.5,f=fract(p);ivec2 i=ivec2(floor(p));vec4 a=vec4(0.);float w=0.;for(int y=0;y<2;y++)for(int x=0;x<2;x++){ivec2 q=clamp(i+ivec2(x,y),ivec2(0),ivec2(s)-1);float g=(x==0?1.-f.x:f.x)*(y==0?1.-f.y:f.y)+.002;float z=texelFetch(uHz,q,0).r;g*=1./(.02+abs(z-zl)/zl);a+=texelFetch(uHa,q,0)*g;w+=g;}a/=w;o=vec4(texture(uR,uv).rgb*a.a+a.rgb,1.)*uAg_;}`,'birles');
// "GPU particles": konumlar tamamen köşe shader'ında hesaplanır (kar tipisi ve kıvılcım)
P.kar=prg(`uniform mat4 uV,uPr;uniform vec3 uCam,uRuz,uKamHiz;uniform float uZ,uKutu,uSag,uSure;out vec2 q;out float al;
 void main(){int i=gl_InstanceID,k=gl_VertexID;float f=float(i);vec3 r=fract(sin(vec3(f*12.9898,f*78.233,f*37.719))*43758.5453);vec3 b=vec3(uKutu,uKutu*1.3,uKutu);vec3 p=r*b+uRuz*(uZ*(.7+.6*r.z))+vec3(sin(uZ*2.+f),cos(uZ*1.7+f*1.3),sin(uZ*1.3+f*.7))*.35;p=mod(p-uCam+b*.5,b)-b*.5;
 vec4 v=uV*vec4(p+uCam,1.);vec3 hiz=mat3(uV)*((uRuz*(.7+.6*r.z)-uKamHiz)*uSure);vec4 v2=v+vec4(hiz,0.);float z=max(-v.z,.01);vec2 a=v.xy/z,c=v2.xy/max(-v2.z,.01),d=a-c;float l=length(d);vec2 y=l>1e-5?d/l:vec2(0.,1.),n=vec2(-y.y,y.x);float bo=.010+.020*r.x*r.x;vec2 e=vec2((k&1)==0?-1.:1.,(k&2)==0?-1.:1.);q=e;
 vec2 yer=mix(c,a,e.y*.5+.5)+(n*e.x+y*e.y)*bo/z;al=uSag*smoothstep(.8,2.5,z)*smoothstep(uKutu*.5,uKutu*.3,z)*min(1.,.02/(l+.02)*1.6);if(-v2.z<.6||z<.6)al=0.;gl_Position=uPr*vec4(yer*z,-z,1.);if(al<=0.)gl_Position=vec4(2.);}`,`in vec2 q;in float al;out vec4 o;uniform vec3 uRenk;void main(){float g=exp(-dot(q,q)*2.6)-.07;o=vec4(uRenk*max(g,0.)*al,0.);}`,'kar');
P.kiv=prg(`uniform mat4 uV,uPr,uM;uniform float uKir,uTohum,uBuy;out vec2 q;out float al;vec3 yo(float f,float t,vec3 r,vec3 s){vec3 y=normalize(s-vec3(.5,.35,.5));float a=1.-exp(-t*2.6);return vec3((r.x-.5)*.8,r.y*.6,(r.z-.5)*2.4)+y*(2.+9.*r.x*r.y)*a*.7+vec3(0.,-3.*t*t,-(2.*t+11.*t*t)*(.4+.8*s.x));}
 void main(){int k=gl_VertexID;float f=float(gl_InstanceID)+uTohum*31.;vec3 r=fract(sin(vec3(f*12.9898,f*78.233,f*37.719))*43758.5453),s=fract(r*91.7+r.yzx*37.3);float om=.35+.8*s.z;vec4 v=uV*uM*vec4(yo(f,uKir,r,s),1.),v2=uV*uM*vec4(yo(f,max(uKir-.022,0.),r,s),1.);float z=max(-v.z,.01);vec2 a=v.xy/z,c=v2.xy/max(-v2.z,.01),d=a-c;float l=length(d);vec2 y=l>1e-5?d/l:vec2(0.,1.),n=vec2(-y.y,y.x),e=vec2((k&1)==0?-1.:1.,(k&2)==0?-1.:1.);q=e;al=pow(sat(1.-uKir/om),1.4)*step(.0001,uKir);vec2 p=mix(c,a,e.y*.5+.5)+(n*e.x+y*e.y)*min((.008+.012*s.y)*uBuy/z,.0035+.0035*s.y);gl_Position=uPr*vec4(p*z,-z,1.);if(al<=0.||z<.9)gl_Position=vec4(2.);}`,`in vec2 q;in float al;out vec4 o;uniform vec3 uRenk;void main(){o=vec4(uRenk*exp(-dot(q,q)*2.2)*(1.-q.x*q.x)*(1.-q.y*q.y)*al*6.5,0.);}`,'kiv');
P.kucult=prg(`out vec2 uv;`+TAM,`in vec2 uv;out vec4 o;uniform sampler2D uR;uniform float uE;void main(){vec2 d=1./vec2(textureSize(uR,0));vec3 c=(texture(uR,uv+d*vec2(-1,-1)).rgb+texture(uR,uv+d*vec2(1,-1)).rgb+texture(uR,uv+d*vec2(-1,1)).rgb+texture(uR,uv+d*vec2(1,1)).rgb)*.25;if(uE>0.){float l=max(c.r,max(c.g,c.b));c=min(c,vec3(12.))*smoothstep(uE,uE*2.4,l);}o=vec4(c,1.);}`,'kucult');
P.buyut=prg(`out vec2 uv;`+TAM,`in vec2 uv;out vec4 o;uniform sampler2D uR;uniform float uK;void main(){vec2 d=1./vec2(textureSize(uR,0));vec3 c=texture(uR,uv).rgb*4.;for(int i=0;i<4;i++){float a=float(i)*PI/2.;vec2 e=vec2(cos(a),sin(a));c+=texture(uR,uv+e*d*1.2).rgb*2.+texture(uR,uv+(e+e.yx*vec2(-1,1))*d*1.2).rgb;}o=vec4(c/16.*uK,1.);}`,'buyut');
P.son=prg(`out vec2 uv;`+TAM,`in vec2 uv;out vec4 o;uniform sampler2D uR,uB;uniform float uPoz,uKs,uSoguk,uBeyaz;vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
 void main(){vec2 d=uv-.5;vec3 c=max(texture(uR,uv).rgb,0.)+max(texture(uB,uv).rgb,0.)*.11;c*=uPoz*(1.-dot(d*vec2(.9,.75),d*vec2(.9,.75))*1.15);c+=uBeyaz;c=aces(c);c=pow(c,vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.12);c=mix(c,c*c*(3.-2.*c),.35);c+=mix(vec3(.012,.0,-.012),vec3(-.012,.004,.02),uSoguk)*(1.-l);c+=(h1(gl_FragCoord.xy+uKs*17.)-.5)*.022;o=vec4(c,1.);}`,'son');
