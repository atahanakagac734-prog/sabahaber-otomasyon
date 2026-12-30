// spiker.js - 3D spiker ve stüdyo. KAAN 3D'nin motorunu (kaan_fuze_3d/motor.js: doku, fbo, matris, ışıma, renk) kullanır.
// Bugün yalnızca stüdyo resmi ("bos") için kullanılır; 3D spikeri Atahan istemedi (27 Aralık 2026), 2B spiker kaldı.
// Spiker uzaklık alanıyla (SDF) kodla yontulur, ışın adımlamayla çizilir. SPIKER.ciz(poz) bir kare çizer. Ölçü: baş yaklaşık 2,2 birim, göz hizası y=0.
const SDF=`
uniform sampler2D uGur;
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
float ell(vec3 p,vec3 r){float a=length(p/r),b=length(p/(r*r));return a*(a-1.)/max(b,1e-4);}
float cap(vec3 p,vec3 a,vec3 b,float r,float q){vec3 v=b-a,w=p-a;float h=sat(dot(w,v)/dot(v,v));return length(w-v*h)-mix(r,q,h);}
float kutu(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float gur(vec2 u){return textureLod(uGur,u,0.).r-.5;}
`;
const HARITA=SDF+`uniform sampler2D uYazi;
uniform mat4 uBas;uniform vec4 uAgz,uYuz;uniform vec2 uBak;uniform vec4 uEl[40];uniform vec4 uKol[6];uniform vec4 uElS[2];uniform vec3 uNefes;uniform float uBos;
// uAgz: açıklık, genişlik, gülümseme, - | uYuz: kaş, çatık, kırpma, -
float gM,gKu;vec3 gQ;float gSk,gKs,gYs;
void ek(inout float d,float a,float m){if(a<d){d=a;gM=m;}}
// yüzde saç, sakal ve kaşın nerede olduğu (s: |x|, çene kaymasından arındırılmış uzay)
float sakalM(vec3 q){float yl=mix(.02,-.455,smoothstep(.10,.60,q.z));float a=smoothstep(.035,-.035,q.y-yl);a*=smoothstep(-.20,-.06,q.z+max(-q.y-.55,0.)*.55);
 float bi=smoothstep(.36,.27,q.x)*smoothstep(-.372,-.415,q.y+q.x*.18);a=max(a,bi*step(.3,q.z));vec2 m=vec2(q.x/.245,(q.y+.572)/.085);a*=smoothstep(.75,1.15,length(m));return a*smoothstep(-1.32,-1.12,q.y);}
float kasM(vec3 q){float x=(q.x-.115)/.44;float c=.285+.075*sin(sat(x)*2.5)-.075*x*x+uYuz.x*.07-uYuz.y*.07*(1.-sat(x*1.6));float w=mix(.052,.018,sat(x));return smoothstep(-.03,.05,x)*smoothstep(1.03,.9,x)*smoothstep(w,w*.35,abs(q.y-c))*step(.2,q.z);}
float yanM(vec3 q){float on=mix(.36,.16,smoothstep(.75,.2,q.y));return smoothstep(.03,-.05,q.z-on)*smoothstep(-.10,.05,q.y+smoothstep(.0,-.5,q.z)*.42-smoothstep(.30,.0,abs(q.z+.1))*.0);}
void goz(vec3 e,out float ust,out float alt){float x=e.x/.205,k=1.-x*x;ust=mix(.088*k+.010-e.x*.04,-.05*k,uYuz.z)-.012*uAgz.z;alt=.066*k-.004+e.x*.04-.018*uAgz.z;}
float bas(vec3 p0){vec3 p=p0;float s=length(vec2(p.x,.02));vec3 q=vec3(s,p.y,p.z);
 float ce=uAgz.x*.17*smoothstep(-.52,-.68,q.y)*smoothstep(-.35,.25,q.z);vec3 w=q;w.y+=ce;w.y=mix(w.y,q.y,step(ce,0.));
 float d=ell(q-vec3(0.,.30,-.14),vec3(.735,.80,.92));
 d=smin(d,ell(w-vec3(0.,-.27,.13),vec3(.595,.80,.655)),.22);
 d=smin(d,length(w-vec3(.345,-.60,.02))-.24,.30);d=smin(d,ell(w-vec3(0.,-.93,.44),vec3(.20,.17,.22)),.26);
 d=smin(d,ell(w-vec3(0.,-.53,.44),vec3(.33,.27,.345)),.18);
 d=smin(d,ell(q-vec3(.38,-.18,.50),vec3(.20,.17,.17)),.28);
 d=smin(d,cap(q,vec3(.06,.235,.735),vec3(.50,.24,.56),.075,.07),.16);
 vec3 e=q-vec3(.305,.035,.575);
 d=smax(d,-(length(q-vec3(.29,.06,.885))-.165),.20);
 // burun
 float b=cap(q,vec3(0.,.20,.735),vec3(0.,-.205,.925),.062,.088);b=smin(b,ell(q-vec3(0.,-.245,.945),vec3(.108,.095,.105)),.08);b=smin(b,ell(q-vec3(.112,-.272,.835),vec3(.068,.062,.09)),.06);
 d=smin(d,b,.10);d=smax(d,-ell(q-vec3(.062,-.338,.885),vec3(.034,.03,.052)),.03);
 // göz kapağı
 float ust,alt;goz(e,ust,alt);float le=length(e);float kap=le-.243;kap=max(kap,-e.z);d=smin(d,kap,.075);
 d+=.010*exp(-pow((e.y-ust-.052)/.013,2.))*smoothstep(.2,.12,abs(e.x))*step(0.,e.z)*(1.-uYuz.z);
 float ac=max(max(e.y-ust,-alt-e.y),abs(e.x)-.21);d=smax(d,-max(ac,le-.36),.022);
 // dudak ve ağız boşluğu
 float gn=1.+.14*uAgz.y+.12*uAgz.z,gu=uAgz.z*.055*pow(min(s/.2,1.3),2.);vec3 m=vec3(s/gn,q.y-gu,q.z);
 float ud=cap(m,vec3(.028,-.522,.775),vec3(.222,-.556,.650),.038,.016);float al_=uAgz.x*.165;float ad=cap(m+vec3(0.,al_*(1.-pow(min(m.x/.21,1.),2.)),0.),vec3(0.,-.603,.762),vec3(.200,-.564,.655),.048,.016);
 d=smin(d,min(ud,ad),.035);
 float bo=ell(m-vec3(0.,-.561-al_*.46,.70),vec3(.205,.006+al_*.50,.26));d=smax(d,-bo,.018);
 // kıl payı
 vec3 kq=w;gSk=sakalM(kq);gKs=kasM(q);gYs=yanM(q);
 if(d<.3){float ku=s*1.1-q.z*.9;float kl=gur(vec2(ku*1.1+q.y*.25,q.y*.35-ku*.2))*.9+gur(vec2(ku*5.+gur(q.xy*.6)*.8,q.y*.9+.3))*.40;float ka=gur(vec2(q.x*1.2-q.y*3.6,q.y*.9+q.x*.6)*2.2);
  d-=gSk*(.040+.045*smoothstep(-.6,-1.,q.y)+.034*kl)+gKs*(.026+.022*ka)+gYs*(.050+.02*kl)*smoothstep(-.1,.25,q.y);}
 return d*.93;}
float sacU(vec3 q){return q.x-.50*q.y+.30*q.z+.35*q.x*q.y;}
float sacY(vec3 p){ // alından yükselip geriye ve yana taranmış hacimli saç
 vec3 q=p;float a=ell(q-vec3(.0,.70,-.14),vec3(.745,.43,.90));vec3 w=q-vec3(.04,.93,.30);w.xy=mat2(.978,-.208,.208,.978)*w.xy;float o=ell(w,vec3(.60,.27,.47));float r=ell(q-vec3(.22,1.02,.16),vec3(.46,.27,.52));
 a=smin(smin(a,o,.20),r,.18);float alt=.60-.16*smoothstep(.35,.72,abs(q.x))-smoothstep(.45,-.6,q.z)*.75;a=smax(a,alt-q.y,.13);
 if(a<.3){float u=sacU(q),v=q.y*.8+q.x*.3-q.z*.7;float bk=gur(vec2(u*.30,v*.05+.2))*.6;float l=1.-abs(gur(vec2(u*.62+bk*.12,v*.07))*3.2);float n=gur(vec2(u*2.6+bk*.2,v*.09+.5)),n2=gur(vec2(u*7.,v*.14+.1));a-=.050*l+.030*n+.012*n2;}
 return a*.70;}
float poli(vec2 p,vec2 v[5]){float d=dot(p-v[0],p-v[0]),s=1.;for(int i=0,j=4;i<5;j=i,i++){vec2 e=v[j]-v[i],w=p-v[i],b=w-e*sat(dot(w,e)/dot(e,e));d=min(d,dot(b,b));bvec3 c=bvec3(p.y>=v[i].y,p.y<v[j].y,e.x*w.y>e.y*w.x);if(all(c)||all(not(c)))s=-s;}return s*sqrt(d);}
float elS(vec3 p,int o){float d=1e3,a=1e3;for(int i=0;i<4;i++){int k=o+i*4;vec4 A=uEl[k],B=uEl[k+1],C=uEl[k+2],E=uEl[k+3];float f=smin(cap(p,A.xyz,B.xyz,A.w,B.w),cap(p,B.xyz,C.xyz,B.w,C.w),.02);f=smin(f,cap(p,C.xyz,E.xyz,C.w,E.w),.02);d=smin(d,f,.018);a=smin(a,cap(p,uEl[o+19].xyz,A.xyz,uEl[o+19].w,A.w*1.12),.11);}
 vec4 A=uEl[o+16],B=uEl[o+17],C=uEl[o+18];float t=smin(cap(p,A.xyz,B.xyz,A.w,B.w),cap(p,B.xyz,C.xyz,B.w,C.w),.03);a=smin(a,cap(p,uEl[o+19].xyz,A.xyz,uEl[o+19].w,A.w),.12);a=smin(a,t,.07);return smin(d,a,.05);}
const vec3 NK=vec3(1.50,-3.02,1.78);vec3 isY(vec3 n){n-=vec3(0.,.185,-.005);n.yz=mat2(.927,.375,-.375,.927)*n.yz;return n;}
float map(vec3 p){float d=1e3;gM=0.;
 // masa ve fincan
 ek(d,kutu(p-vec3(0.,-3.32,.75),vec3(9.,.30,1.55),.07),8.);ek(d,kutu(p-vec3(0.,-4.6,.55),vec3(9.,1.1,1.5),.05),12.);
 vec3 f=(p-vec3(-2.40,-2.60,1.15))/1.4;float fb=length(f)-.62;if(fb>.3)ek(d,fb*1.4,9.);else{float r=length(f.xz);float g=smax(r-.245-.02*f.y,abs(f.y)-.30,.05);g=smax(g,-max(r-.212,-(f.y+.24)),.03);vec2 k=vec2(length((f.xy-vec2(.27,0.))*vec2(1.,.85))-.145,f.z);g=smin(g,length(k)-.036,.03);ek(d,g*1.4,9.);ek(d,max(r-.215,abs(f.y-.19)-.01)*1.4,13.);}
 // altın isimlik: ahşap taban ve arkaya yatık blok, üstünde altın levha
 vec3 n=p-NK;n.xz=mat2(.9962,-.0872,.0872,.9962)*n.xz;float nb=kutu(n-vec3(0.,.17,0.),vec3(.90,.24,.26),0.);if(nb>.25)ek(d,nb+.05,18.);else{ek(d,kutu(n-vec3(0.,.030,0.),vec3(.86,.030,.17),.014),18.);vec3 e=isY(n);ek(d,kutu(e,vec3(.82,.140,.036),.014),18.);ek(d,kutu(e-vec3(0.,0.,.040),vec3(.782,.108,.014),.008),17.);}
 if(uBos>.5)return d;   // yalnızca stüdyo
 // baş
 vec3 q=(uBas*vec4(p,1.)).xyz;float bb=length(q-vec3(0.,.12,0.))-1.62;
 if(bb>.25)ek(d,bb,1.);else{
  float y=bas(q);
  vec3 k=vec3(abs(q.x),q.yz)-vec3(.735,-.03,-.10);k.xz=mat2(.90,.43,-.43,.90)*k.xz;k.xy=mat2(.985,-.17,.17,.985)*k.xy;float ku=ell(k,vec3(.062,.225,.145));ku=smax(ku,-ell(k-vec3(.066,.025,.012),vec3(.052,.150,.082)),.035);ku=smin(ku,ell(k-vec3(.035,-.005,.085),vec3(.03,.05,.03)),.03);gKu=ku-y;y=smin(y,ku*.9,.05);
  ek(d,y,1.);ek(d,sacY(q),5.);
  vec3 e=vec3(abs(q.x),q.yz)-vec3(.305,.035,.575);ek(d,length(e)-.215,2.);
  float yr=length(vec2(q.x,(q.z-.40)*.92));ek(d,max(max(abs(yr-.285)-.02,abs(q.y+.548)-.052),.42-q.z)*.9,3.);ek(d,ell(q-vec3(0.,-.665-uAgz.x*.09,.50),vec3(.15,.055,.20)),4.);
  if(d>.0&&gM==1.)gQ=q;}
 // boyun ve gövde
 vec3 g=p-uNefes*smoothstep(-3.2,-2.,p.y);float s=abs(g.x);vec3 h=vec3(length(vec2(s,.03)),g.yz);
 float by=cap(g,vec3(0.,-.7,-.16),vec3(0.,-2.0,-.32),.445,.50);
 float gv=ell(h-vec3(0.,-3.25,-.28),vec3(1.38,1.62,.80));gv=smin(gv,cap(h,vec3(.0,-2.10,-.32),vec3(1.22,-2.13,-.34),.46,.40),.42);gv=smin(gv,cap(h,vec3(.15,-1.62,-.42),vec3(1.15,-1.94,-.38),.34,.28),.22);gv=smin(gv,ell(h-vec3(.55,-2.62,.18),vec3(.62,.55,.42)),.35);
 float ten=smin(by,gv+.03,.22);float on=step(-.25,g.z);
 ek(d,ten,14.);
 // gömlek: üst düğme açık
 float gy=smin(gv,by+.05,.12);float yk=.20*(g.y+2.12)/.52;float gm=smax(gy-.018,mix(-1.,yk-h.x,on),.02);gm=smax(gm,g.y+1.50,.03);gm-=.010*exp(-pow((s-.085)/.012,2.))*step(g.y,-2.1);ek(d,gm*.9,7.);
 {vec2 v[5];v[0]=vec2(.24,-1.62);v[1]=vec2(.47,-1.43);v[2]=vec2(.63,-1.62);v[3]=vec2(.47,-2.10);v[4]=vec2(.06,-2.04);float k=poli(vec2(h.x,g.y-.10*sat(-g.z)),v);float yz=smin(by-.055,gv-.045,.10);float ya=max(abs(yz)-.022,k);float ar=max(max(abs(by-.06)-.025,abs(g.y+1.52)-.13),g.z+.16);ek(d,(min(ya,ar)-.012)*.8,7.);}
 if(g.z>0.){vec3 dg=vec3(g.x,mod(g.y+2.32,.40)-.2,gv-.035);if(g.y<-2.2)ek(d,(length(dg*vec3(1.,1.,2.))-.034)*.6,11.);}
 // ceket ve yaka
 float vx=.60*(g.y+3.35)/1.85;float cv=gv-.075;
 for(int i=0;i<2;i++){int o=i*3;vec4 A=uKol[o],B=uKol[o+1],C=uKol[o+2];float kk=smin(cap(p,A.xyz,B.xyz,A.w,B.w),cap(p,B.xyz,C.xyz,B.w,C.w),.10);if(kk<.3){float l=length(p-B.xyz);kk+=.018*sin(l*13.+p.y*3.+gur(p.xy*.09)*6.)*exp(-l*l*3.2)+.03*gur(p.xy*.07+p.z*.04);}
  vec3 ax=normalize(C.xyz-B.xyz);kk=smax(kk,dot(p-C.xyz,ax),.035);float sg=dot(p-C.xyz,ax);kk=smax(kk,-max(length(p-C.xyz-ax*sg)-C.w+.04,-sg-.12),.02);cv=smin(cv,kk*.92,i==0?.13:.13);
  float mn=smax(abs(length(p-C.xyz-ax*sg)-C.w+.055)-.018,abs(sg)-.085,.02);ek(d,mn,7.);}
 cv+=.012*gur(vec2(g.x*.09+g.y*.03,g.y*.06));
 float c2=smax(cv,mix(-1.,vx-h.x,step(-.35,g.z)),.03);c2=smax(c2,-(by-.10),.04);ek(d,c2*.92,6.);
 {vec2 v[5];v[0]=vec2(.56,-1.52);v[1]=vec2(.80,-1.74);v[2]=vec2(.80,-1.98);v[3]=vec2(1.03,-2.09);v[4]=vec2(-.02,-3.38);float k=poli(vec2(h.x+.0,g.y),v);float ce=max(-(abs(dot(vec2(h.x-.80,g.y+1.98),normalize(vec2(.45,1.))))-.006),h.x>.66?-1.:-1.);float cz=length(max(abs(vec2(h.x-.76,g.y+2.0+(h.x-.76)*.28))-vec2(.085,.006),0.))-.006;k=max(k,-cz);float yk2=max(gv-.150,k);yk2=max(yk2,-(gv-.06));if(g.z>-.3)ek(d,(yk2-.012)*.8,15.);}
 // mendil
 {vec3 m=vec3(g.x-.86,g.y+2.42,gv-.085);m.xy=mat2(.97,.22,-.22,.97)*m.xy;float t=max(abs(m.x)*.9+m.y-.11,-m.y-.03);if(g.z>0.)ek(d,(max(t,abs(m.z)-.018)-.01)*.7,10.);float cp=max(max(abs(m.x)-.17,abs(m.y+.045)-.022),abs(m.z)-.016)-.006;if(g.z>0.)ek(d,cp*.7,6.);}
 // eller
 for(int i=0;i<2;i++){float b=length(p-uElS[i].xyz)-uElS[i].w;if(b>.2)ek(d,b+.05,16.);else ek(d,elS(p,i*20),16.);}
 return d;}
`;
const CEVRE=`uniform sampler2D uEnv;vec3 env(vec3 d,float l){return textureLod(uEnv,vec2(atan(d.x,d.z)/(2.*PI)+.5,asin(clamp(d.y,-1.,1.))/PI+.5),l).rgb;}
float ggx(vec3 N,vec3 V,vec3 L,float ro){vec3 H=normalize(V+L);float nh=max(dot(N,H),0.),nl=max(dot(N,L),0.),nv=max(dot(N,V),.02),a2=ro*ro*ro*ro,k=(ro+1.)*(ro+1.)/8.;return a2/(PI*pow(nh*nh*(a2-1.)+1.,2.))*nl/((nl*(1.-k)+k)*(nv*(1.-k)+k)*4.);}
float fre(float c,float f0){return f0+(1.-f0)*pow(1.-sat(c),5.);}
`;
const ISIKLAR=`const vec3 L1=normalize(vec3(-.55,.42,.80)),L2=normalize(vec3(.90,.10,.55)),L3=normalize(vec3(.80,.42,-.62)),L4=normalize(vec3(-.86,.30,-.50));
const vec3 C1=vec3(1.,.91,.82)*2.2,C2=vec3(.70,.68,.95)*.42,C3=vec3(1.,.60,.50)*2.3,C4=vec3(1.,.62,.36)*1.6;`;
// stüdyo ışıkları: büyük yumuşak kutular ve pencere, yansıma haritası olarak
P.senv=prg(`out vec2 uv;`+TAM,`in vec2 uv;out vec4 o;float kt(vec3 d,vec3 n,vec2 b){vec3 u=normalize(cross(vec3(0.,1.,0.),n)),v=cross(n,u);float z=dot(d,n);if(z<=0.)return 0.;vec2 q=abs(vec2(dot(d,u),dot(d,v))/z);vec2 s=smoothstep(b+.03,b-.03,q);return s.x*s.y;}
 void main(){float a=(uv.x-.5)*2.*PI,b=(uv.y-.5)*PI;vec3 d=vec3(sin(a)*cos(b),sin(b),cos(a)*cos(b));vec3 c=mix(vec3(.060,.040,.036),vec3(.085,.080,.115),smoothstep(-.3,.5,d.y));c=mix(c,vec3(.075,.035,.022),smoothstep(-.12,-.3,d.y));
 c+=vec3(1.,.91,.82)*3.4*kt(d,normalize(vec3(-.62,.52,.72)),vec2(.42,.34));c+=vec3(.62,.68,1.)*1.0*kt(d,normalize(vec3(.92,.18,.45)),vec2(.22,.55));float pn=smoothstep(.1,-.25,d.z)*smoothstep(-.12,0.,d.y)*smoothstep(.75,.4,d.y);c+=pn*mix(vec3(1.,.42,.28),vec3(.22,.18,.45),smoothstep(0.,.5,d.y))*.9;o=vec4(c,1.);}`,'senv');
// arka plan: ahşap panel, pencere, raf, kitap, bitki; dışarıda akşam şehri
P.sfon=prg(`out vec2 uv;`+TAM,SDF+CEVRE+`in vec2 uv;out vec4 o;uniform sampler2D uSehir;uniform vec3 uCam;uniform mat3 uKB;uniform vec2 uTan;float gM;void ek(inout float d,float a,float m){if(a<d){d=a;gM=m;}}
 float map(vec3 p){float d=1e3;gM=0.;float sx=p.x+2.55;ek(d,kutu(p-vec3(-6.6,0.,-3.4),vec3(4.25,9.,.2),.02),1.);float r=(fract(p.x/.26)-.5)*.26;ek(d,p.x<-2.3?kutu(vec3(r,p.y,p.z+3.12),vec3(.085,9.,.12),.025):1e3,1.);
  for(int i=0;i<3;i++)ek(d,kutu(p-vec3(-2.18+float(i)*3.05,0.,-3.35),vec3(.075,9.,.12),.02),2.);ek(d,kutu(p-vec3(2.,.98,-3.35),vec3(4.2,.045,.10),.02),2.);ek(d,kutu(p-vec3(-2.36,0.,-3.0),vec3(.025,9.,.02),.01),3.);
  ek(d,kutu(p-vec3(-3.8,-.72,-2.65),vec3(1.12,.05,.34),.02),4.);for(int i=0;i<4;i++){float f=float(i);ek(d,kutu(p-vec3(-3.94+f*.185,-.67+.36+.05*sin(f*2.6),-2.62),vec3(.075,.36+.05*sin(f*2.6),.24),.015),5.+f);}
  vec3 q=p-vec3(-2.98,-.42,-2.6);ek(d,smax(length(q.xz)-.17-.05*q.y,abs(q.y)-.24,.03),9.);if(length(q-vec3(0.,.5,0.))<.95)for(int i=0;i<9;i++){float a=float(i)*2.4,e=.35+.25*sin(float(i)*1.7);vec3 y=vec3(sin(a)*e,1.,cos(a)*e);y=normalize(y);vec3 k=q-vec3(0.,.22,0.)-y*.36;float al=dot(k,y);vec3 u=normalize(cross(y,vec3(cos(a),0.,-sin(a)))),v=cross(y,u);ek(d,ell(vec3(dot(k,u),al,dot(k,v)),vec3(.03,.36,.10))*.7,10.);}else ek(d,length(q-vec3(0.,.5,0.))-.85,10.);return d;}
 void main(){vec3 rd=normalize(uKB*vec3((uv*2.-1.)*uTan,-1.)),ro=uCam;float t=(ro.z+2.0)/-rd.z,z=0.;bool v=false;for(int i=0;i<110;i++){vec3 p=ro+rd*t;z=map(p);if(z<.002){v=true;break;}t+=z*.8;if(p.z<-3.9)break;}
 vec3 p=ro+rd*t;if(!v){vec3 q=ro+rd*((ro.z+9.)/-rd.z);vec2 u=vec2((q.x+3.6)/9.2,(q.y+5.0)/8.2);vec3 c=pow(texture(uSehir,clamp(u,.002,.998)).rgb,vec3(2.2));float l=max(c.r,max(c.g,c.b));c=mix(vec3(dot(c,vec3(.3,.5,.2))),c,.82)*vec3(.95,.92,.82);c*=.80+7.*smoothstep(.72,1.,l)*smoothstep(1.2,.0,l-c.b*1.0+.4);o=vec4(c,1.);return;}
 float m=gM;vec2 e=vec2(1.,-1.)*.003;vec3 N=normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));vec3 al=vec3(.05);float ro_=.5;vec3 em=vec3(0.);
 if(m<1.5){float w=gur(vec2(p.x*.9,p.y*.045)),w2=gur(vec2(p.x*5.,p.y*.12));al=mix(vec3(.085,.036,.024),vec3(.17,.078,.046),sat(.5+w*1.2+w2*.5));ro_=.45;}else if(m<2.5){al=vec3(.012,.014,.022);ro_=.35;}else if(m<3.5)em=vec3(1.,.55,.24)*4.5;else if(m<4.5)al=vec3(.05,.025,.02);else if(m<5.5)al=vec3(.75,.38,.05);else if(m<6.5)al=vec3(.65,.09,.035);else if(m<7.5)al=vec3(.7,.62,.48);else if(m<8.5)al=vec3(.05,.10,.16);else if(m<9.5)al=vec3(.72,.66,.55);else al=vec3(.05,.20,.07)*(1.+.8*gur(p.xy));
 vec3 V=-rd;float ao=sat(map(p+N*.12)/.12)*.7+.3;vec3 c=env(N,5.5)*al*ao*1.3;vec3 q=vec3(-2.30,p.y,-2.75)-p;float d2=dot(q,q);c+=al*vec3(1.,.55,.24)*max(dot(N,normalize(q))*.7+.3,0.)*1.5/(d2+.12)*ao;vec3 L=normalize(vec3(-3.4,3.2,-1.2)-p);c+=al*vec3(1.,.72,.46)*max(dot(N,L),0.)*1.6*ao;c+=env(reflect(rd,N),ro_*6.)*fre(dot(N,V),.04)*ao;o=vec4(c+em,1.);}`,'sfon');
P.bula=prg(`out vec2 uv;`+TAM,`in vec2 uv;out vec4 o;uniform sampler2D uR;uniform float uC;void main(){vec2 d=1./vec2(textureSize(uR,0));vec3 c=vec3(0.);float g=h1(gl_FragCoord.xy)*6.28;for(int i=0;i<96;i++){float a=float(i)*2.39996+g*.25,r=sqrt((float(i)+.5)/96.)*uC;c+=min(textureLod(uR,uv+vec2(cos(a),sin(a))*r*d,0.).rgb,vec3(9.));}o=vec4(c/96.,1.);}`,'bula');
P.spiker=prg(`out vec2 uv;`+TAM,HARITA+CEVRE+ISIKLAR+`in vec2 uv;out vec4 o;uniform sampler2D uFon;uniform float uMaske;uniform vec3 uCam;uniform mat3 uKB,uBas3;uniform vec2 uTan,uJit;uniform vec2 uKare;uniform float uAg;
 float yur(vec3 ro,vec3 rd,float t,float tb,int n){for(int i=0;i<n;i++){float d=map(ro+rd*t);if(d<.0008*t*.12+.0004)return t;t+=d*.88;if(t>tb)return -1.;}return t;}
 float golge(vec3 p,vec3 l,float k,int n,float tb){float r=1.,t=.03;for(int i=0;i<n;i++){float d=map(p+l*t);r=min(r,k*d/t);t+=clamp(d,.025,.30);if(r<-.2||t>tb)break;}r=max(r,-.2);r=sat((r+.2)/1.2);return r*r*(3.-2.*r);}
 vec3 nor(vec3 p,float e){vec3 n=vec3(0.);for(int i=0;i<4;i++){vec3 s=.5773*(2.*vec3(float(((i+3)>>1)&1),float((i>>1)&1),float(i&1))-1.);n+=s*map(p+s*e);}return normalize(n);}
 vec3 golgele(vec3 p,vec3 rd,float ke){
  map(p);float m=gM;vec3 q=(uBas*vec4(p,1.)).xyz;vec3 N=nor(p,m==5.?.004:.0022);vec3 V=-rd;
  float ao=0.,sc=1.;for(int i=0;i<5;i++){float h=.02+.11*float(i);ao+=(h-map(p+N*h))*sc;sc*=.72;}ao=sat(1.-1.15*ao);ao=mix(ao,ao*ao,.3);
  float s1=golge(p+N*.012,L1,7.,ke>.5?34:16,4.),s3=golge(p+N*.012,L3,9.,14,1.6),s4=golge(p+N*.012,L4,9.,12,1.4);
  float yz=0.,alt_=0.;vec3 al=vec3(.5),sss=vec3(0.),em=vec3(0.);float r=.5,f0=.04,kil=0.,kum=0.,sp=1.;vec3 T=vec3(0.,1.,0.);
  float gt=gur(p.xy*1.7+p.z)+gur(p.xy*5.1-p.z*2.)*.5;
  if(m==1.||m==14.||m==16.){ // ten
   al=vec3(.60,.330,.215);sss=vec3(.42,.13,.06);r=.47;
   if(m==1.){vec3 a=vec3(abs(q.x),q.yz);float kul=gKu;bas(q);float sk=gSk,ks=gKs,ys=gYs;
    float al1=exp(-dot((a-vec3(.42,-.19,.62))*vec3(3.4,4.2,3.),(a-vec3(.42,-.19,.62))*vec3(3.4,4.2,3.)))*.55+exp(-dot((a-vec3(0.,-.25,.95))*6.5,(a-vec3(0.,-.25,.95))*6.5))*.45+smoothstep(.70,.82,a.x)*step(a.y,.25)*.5;al=mix(al,vec3(.78,.27,.17),al1*.42);
    vec3 e=a-vec3(.305,.035,.575);al=mix(al,al*vec3(.72,.60,.62),exp(-dot(e.xy*vec2(3.6,5.5),e.xy*vec2(3.6,5.5)))*.22*step(.2,e.z+.2));
    float ust,alt;goz(e,ust,alt);float yan=step(abs(e.x),.215)*step(length(e),.29)*step(0.,e.z);float kr=smoothstep(.026,.012,abs(e.y-ust-.006))*yan;al=mix(al,vec3(.018,.010,.010),kr);al=mix(al,vec3(.60,.25,.19),smoothstep(.02,.0,abs(e.y+alt+.004))*yan*.7);
    // dudak
    float gn=1.+.14*uAgz.y+.12*uAgz.z;vec3 dm=vec3(a.x/gn,q.y-uAgz.z*.055*pow(min(a.x/.2,1.3),2.),q.z);float la=uAgz.x*.165*(1.-pow(min(dm.x/.21,1.),2.));float dd=min(cap(dm,vec3(.028,-.522,.775),vec3(.222,-.556,.650),.038,.016),cap(dm+vec3(0.,la,0.),vec3(0.,-.603,.762),vec3(.200,-.564,.655),.048,.016));float du=smoothstep(.034,.012,dd)*step(q.z,2.);al=mix(al,vec3(.56,.17,.145),du*.85);r=mix(r,.30,du);sk*=1.-du;
    float ic=smoothstep(.70,.60,q.z)*step(abs(q.x),.2)*step(q.y,-.48)*step(-.86,q.y)*step(length(vec2(q.x,q.z-.3)),.36);al=mix(al,vec3(.10,.012,.012),ic);sk*=1.-ic;
    al*=1.+.10*gt;kil=max(max(sk,ks),ys)*smoothstep(.03,.09,kul);float si=gur(vec2((a.x-a.z)*7.,a.y*1.3));kil=smoothstep(.30,.62,kil+si*.35);T=normalize(uBas3*mix(vec3(q.x*.5,-1.,.25),vec3(sign(q.x),.25,-.2),ks));}
   else if(m==16.){float tr=0.;for(int e=0;e<2;e++)for(int i=0;i<4;i++){vec4 A=uEl[e*20+i*4+2],B=uEl[e*20+i*4+3];vec3 y=normalize(B.xyz-A.xyz),av=normalize(uEl[e*20+16].xyz-uEl[e*20+19].xyz);vec3 w=p-B.xyz;vec3 sr=normalize(cross(uEl[e*20+4].xyz-uEl[e*20].xyz,uEl[e*20].xyz-uEl[e*20+19].xyz));float ar=dot(sr,normalize(cross(y,cross(sr,y))));if(dot(sr,av)>0.)sr=-sr;vec3 yn=normalize(cross(sr,y));vec3 ust=normalize(cross(y,yn));if(i<9){vec2 k=vec2(dot(w,normalize(uEl[e*20+4].xyz-uEl[e*20].xyz))/.040,(dot(w,y)-.012)/.052);float yz=dot(w,cross(normalize(uEl[e*20+4].xyz-uEl[e*20].xyz),y))*(e==0?-1.:1.);tr=max(tr,smoothstep(1.1,.85,pow(pow(abs(k.x),3.)+pow(abs(k.y),3.),.333))*step(.028,yz));}}al=mix(al,vec3(.78,.46,.37),tr);r=mix(r,.22,tr);al=mix(al,vec3(.76,.33,.22),.20);al*=1.+.06*gt;}
   N=normalize(N+(vec3(gur(p.xy*9.),gur(p.yz*9.+.3),gur(p.zx*9.+.6)))*.045*(1.-kil));}
  else if(m==5.){kil=1.;T=uBas3*vec3(.42,.80,-.42);T=normalize(T-N*dot(T,N));}
  if(m==2.){vec3 e=q-vec3(sign(q.x)*.305,.035,.575);vec3 n=normalize(e),g=normalize(vec3(uBak.x-sign(q.x)*.022,uBak.y,1.));float an=acos(clamp(dot(n,g),-1.,1.));vec3 yy=n-g*dot(n,g);float ac=atan(yy.y,yy.x);
   al=mix(vec3(.80,.76,.73),vec3(.72,.42,.38),smoothstep(.55,1.05,an)*.35);float fi=gur(vec2(ac*.9,an*.25))+.5*gur(vec2(ac*2.7,.4));vec3 ir=mix(vec3(.085,.034,.013),vec3(.27,.115,.040),sat(.45+fi*1.1+(-yy.y)*1.3));ir*=mix(1.,.25,smoothstep(.43,.54,an));al=mix(al,ir,smoothstep(.565,.525,an));al=mix(al,vec3(.004),smoothstep(.265,.235,an));
   N=normalize(uBas3*n);r=.09;f0=.045;sss=vec3(.05,.02,.02);ao=mix(ao,1.,.25);}
  else if(m==3.){al=vec3(.80,.75,.67);float a=atan(q.x,q.z-.40);al*=.88+.12*smoothstep(.0,.07,abs(fract(a*2.6)-.5)*2.);r=.22;sss=vec3(.10,.08,.07);ao=mix(ao,1.,.62);s1=mix(s1,1.,.45);}
  else if(m==4.){al=vec3(.58,.14,.13);r=.35;sss=vec3(.2,.03,.03);}
  else if(m==6.||m==15.){al=vec3(.014,.150,.108);r=.72;kum=1.;float w=sin((p.x+p.y+p.z*.5)*150.)*.5+.5;float mel=gur(p.xy*6.)+gur(p.yx*13.);al*=.90+.10*w+.14*mel;if(m==15.){al*=1.28;}N=normalize(N+vec3(gur(p.xy*7.),gur(p.yx*7.+.4),0.)*.07);}
  else if(m==7.){al=vec3(.80,.77,.71);r=.62;kum=.35;sss=vec3(.05);al*=.97+.05*sin(p.y*190.)*.5;}
  else if(m==8.||m==12.){float w=gur(vec2(p.x*.05,p.z*.8+p.y*.7)),w2=gur(vec2(p.x*.16,p.z*4.+p.y*3.));al=mix(vec3(.070,.024,.014),vec3(.17,.065,.034),sat(.5+w*1.3+w2*.6));if(m==12.)al*=.35;r=.34;sp=.35;}
  else if(m==9.){vec3 f=(p-vec3(-2.40,-2.60,1.15))/1.4;al=vec3(.80,.77,.72);if(abs(f.y+.02)<.115&&length(f.xz)>.225&&f.x<.262){al=vec3(.75,.085,.030);vec2 k=vec2((atan(f.x,f.z)-.16)/1.86+.5,(f.y+.02)/.23+.5);if(k.x>0.&&k.x<1.&&f.z>0.)al=mix(al,vec3(.86,.83,.78),textureGrad(uYazi,vec2(k.x,.5+k.y*.5),vec2(.004,0.),vec2(0.,.004)).r);}r=.16;sss=vec3(.03);}
  else if(m==17.||m==18.){vec3 n=p-NK;n.xz=mat2(.9962,-.0872,.0872,.9962)*n.xz;vec3 e=isY(n);if(m==18.){float w=gur(vec2(n.x*.12,e.y*1.6+e.z));al=mix(vec3(.045,.013,.007),vec3(.12,.040,.018),sat(.5+w*1.4));r=.22;}
   else{vec2 k=vec2(e.x/1.564+.5,e.y/.216+.5);yz=textureGrad(uYazi,vec2(k.x,k.y*.5),vec2(.0012,0.),vec2(0.,.002)).r;float cz=max(abs(e.x)-.755,abs(e.y)-.083);yz=max(yz,smoothstep(.0045,.0015,abs(cz)));al=mix(vec3(.80,.46,.10),vec3(.05,.018,.004),yz);r=.30;N=normalize(N+vec3(0.,gur(vec2(e.x*.10,e.y*7.))*.10,0.));alt_=.62+1.25*exp(-pow((e.x+.42-e.y*.9)/.15,2.))+.45*exp(-pow((e.x+.10-e.y*.9)/.05,2.))+.7*exp(-pow((e.x-.52-e.y*.9)/.12,2.));}}
  else if(m==13.){al=vec3(.05,.018,.008);r=.08;}
  else if(m==10.){al=vec3(.88,.52,.08);r=.55;kum=.5;}
  else if(m==11.){al=vec3(.72,.68,.60);r=.25;}
  float nv=max(dot(N,V),0.);vec3 c=vec3(0.);
  // ten altı saçılma: gölge sınırı kırmızıya döner
  vec3 w=sss*.95;float n1=dot(N,L1),n2=dot(N,L2),n3=dot(N,L3),n4=dot(N,L4);vec3 sh1=pow(vec3(s1),1./(1.+sss*3.));
  vec3 d1=clamp((n1+w)/((1.+w)*(1.+w)),0.,1.)*sh1,d2=clamp((n2+w)/((1.+w)*(1.+w)),0.,1.)*ao,d3=clamp((n3+w*.6)/(1.+w),0.,1.)*s3,d4=clamp((n4+w*.6)/(1.+w),0.,1.)*s4;
  vec3 aoR=pow(vec3(ao),1./(1.+sss*2.5));
  vec3 kd=al/PI*(d1*C1+d2*C2+d3*C3+d4*C4)+al*env(N,5.4)*aoR;
  vec3 R=reflect(-V,N);float F=fre(nv,f0);float yo=smoothstep(-.25,.35,1.-(1.-ao)*1.6);
  vec3 ks=(ggx(N,V,L1,r)*s1*C1+ggx(N,V,L2,r)*ao*C2+ggx(N,V,L3,max(r,.3))*s3*C3+ggx(N,V,L4,max(r,.3))*s4*C4)*F;
  float ya=ao;if(m==2.)ya=mix(.35,1.,s1)*ao;ks+=env(R,r*6.2)*F*(1.-r*.45)*ya*yo;
  if(m==1.||m==16.)ks=ks*1.0+.35*ggx(N,V,L1,.62)*s1*C1*f0*1.5;
  if(kum>0.){float fz=pow(1.-nv,3.);ks+=kum*al*fz*(env(N,4.5)*1.6*ao+C1*max(n1,0.)*s1*.10+C3*max(n3+.2,0.)*s3*.14)+kum*fz*.025*ao;}
  c=kd+ks*sp;
  if(alt_>.5){vec3 g=vec3(1.,.66,.22);float e=ggx(N,V,L1,.42)*s1;vec3 m1=g*(env(R,2.6)*.44+env(R,4.8)*.20+e*C1*.11+ggx(N,V,L4,.45)*s4*C4*.4+ggx(N,V,L3,.45)*s3*C3*.4)*mix(.6,1.,ao)*alt_;c=mix(kd*.30+m1,kd+ks*.4,yz);}
  if(kil>0.){ // kıl: teğet boyunca uzayan çift parlama
   vec3 hc=vec3(.030,.0145,.012);float u=m==5.?sacU(q):abs(q.x)*1.1-q.z*.9;if(m!=5.)u+=gur(q.xy*.5)*.10;float si=gur(vec2(u*9.,(m==5.?q.x+q.y:q.y*7.)*.10))*.7+.7*gur(vec2(u*21.,(m==5.?q.x-q.z:q.y*7.)*.14+.4));hc*=1.+.75*si;T=normalize(T+N*(si*.35));
   vec3 k=vec3(0.);for(int i=0;i<4;i++){vec3 l=i==0?L1:i==1?L2:i==2?L3:L4,cc=i==0?C1*s1:i==1?C2*ao:i==2?C3*s3:C4*s4;vec3 H=normalize(l+V);float a=dot(T,H),b=dot(normalize(T+N*.22),H);float nl=sat(dot(N,l)*.75+.25);float tl=dot(T,l);k+=cc*(hc*.55*sqrt(max(1.-tl*tl,0.))*nl+(m==5.?1.:.22)*(.030*pow(max(1.-a*a,0.),55.)+hc*1.1*pow(max(1.-b*b,0.),16.))*nl*(.55+.9*sat(si+.5)));}
   k+=hc*env(N,5.)*ao*1.5+env(R,3.6)*.022*ao;c=mix(c,k,kil);}
  return c+em;}
 void main(){vec2 u=(gl_FragCoord.xy+uJit)/uKare;vec3 rd=normalize(uKB*vec3((u*2.-1.)*uTan,-1.)),ro=uCam;vec3 fon=texture(uFon,u).rgb;float ta=(ro.z-2.45)/-rd.z,tb=(ro.z+1.75)/-rd.z;float t=yur(ro,rd,ta,tb,110);vec3 c=fon;
  if(t>0.){vec3 p=ro+rd*t;c=golgele(p,rd,1.);map(p);
   if(gM==8.){vec3 N=normalize(nor(p,.003)+vec3(gur(p.xz*.9)*.006,0.,gur(p.zx*1.1)*.01));vec3 R=reflect(rd,N);float F=fre(dot(N,-rd),.035);float tr=yur(p+N*.02,R,.02,4.,36);vec3 y=env(R,1.2)*.6;if(tr>0.&&tr<4.){vec3 pp=p+N*.02+R*tr;map(pp);float mm=gM;vec3 aa=mm==6.||mm==15.?vec3(.02,.17,.13):mm==17.?vec3(.8,.5,.15):mm==7.||mm==9.?vec3(.7,.66,.6):mm==16.||mm==1.?vec3(.62,.34,.22):vec3(.1);y=aa*(.45+.6*sat(dot(nor(pp,.004),L1)));}c+=y*F*1.0;}}
  if(uMaske>.5){float mm=0.;if(t>0.){map(ro+rd*t);mm=gM;}c=vec3(mm==9.||mm==13.||mm>16.5?4.:0.);}
  o=vec4(min(c,vec3(12.))*uAg,1.);}`,'spiker');
// akşam şehri (arka planda bulanıklaşır)
function sehir(){const k=document.createElement('canvas');k.width=1600;k.height=1426;const g=k.getContext('2d');let z=7;const r=()=>(z=(z*16807)%2147483647)/2147483647;const G=g.createLinearGradient(0,0,0,1426);(window.GECE?[[0,'#0b1230'],[.35,'#17234f'],[.55,'#2c3a72'],[.68,'#4a5590']]:[[0,'#1c2350'],[.32,'#4a3f7c'],[.50,'#a3587c'],[.60,'#e8825f'],[.68,'#ffb877']]).forEach(([a,c])=>G.addColorStop(a,c));g.fillStyle=G;g.fillRect(0,0,1600,1426);
 for(let i=0;i<26;i++){const y=330+r()*480,w=200+r()*500;g.fillStyle=`rgba(${window.GECE?'90,110,170':r()<.5?'255,150,120':'120,80,140'},${.05+.08*r()})`;g.beginPath();g.ellipse(r()*1600,y,w,8+r()*16,0,0,7);g.fill()}
 const kat=[[window.GECE?'#3a4675':'#a2627f',880,120,60,.0],[window.GECE?'#283258':'#6d4a78',930,190,80,.25],[window.GECE?'#1c2446':'#3b2f5c',1000,250,100,.6],['#1f1c3f',1090,240,120,1]];
 kat.forEach(([c,y0,h,w,p],n)=>{g.fillStyle=c;if(n==1){const cm=(x,y,s)=>{g.beginPath();g.arc(x,y,70*s,Math.PI,0);g.fill();g.fillRect(x-120*s,y-2,240*s,300);for(const d of[-1,1]){g.beginPath();g.arc(x+d*78*s,y+14*s,36*s,Math.PI,0);g.fill();for(const e of[128,170]){g.fillRect(x+d*e*s-5*s,y-150*s,10*s,400);g.beginPath();g.moveTo(x+d*e*s-7*s,y-150*s);g.lineTo(x+d*e*s+7*s,y-150*s);g.lineTo(x+d*e*s,y-205*s);g.fill()}}};cm(430,850,1);g.fillRect(1175,690,76,400);g.beginPath();g.moveTo(1164,692);g.lineTo(1262,692);g.lineTo(1213,590);g.fill();g.fillRect(1160,712,106,12)}
  for(let x=-20;x<1620;){const b=w*(.55+r()*.8),t=y0-r()*h;g.fillStyle=c;g.fillRect(x,t,b,1426-t);if(p)for(let yy=t+14;yy<1400;yy+=19)for(let xx=x+9;xx<x+b-12;xx+=17)if(r()<.20*p){g.fillStyle=['#ffd58a','#ffb45c','#fff0cc','#ffc870'][r()*4|0];g.globalAlpha=.5+.5*r();g.fillRect(xx,yy,8,10);g.globalAlpha=1}x+=b+r()*8}});
 return k}
const SPIKER={w:0,h:0,kur(w,h,kare=[0,0,w,h]){const D=this.D={};this.w=w;this.h=h;this.kare=kare;gl.disable(gl.DEPTH_TEST);D.bos=gl.createVertexArray();gl.bindVertexArray(D.bos);
  const gn=512,g8=new Uint8Array(gn*gn*4);let z=11;const R=()=>(z=(z*16807)%2147483647)/2147483647;for(let k=0;k<4;k++){const L=[8,16,32,64,128,256].map(p=>{const g=new Float32Array(p*p).map(R);return[(x,y)=>{const X=x|0,Y=y|0,a=x-X,b=y-Y,s=a*a*(3-2*a),t=b*b*(3-2*b),q=(i,j)=>g[((Y+j)%p)*p+(X+i)%p];return(q(0,0)*(1-s)+q(1,0)*s)*(1-t)+(q(0,1)*(1-s)+q(1,1)*s)*t},p]});for(let y=0;y<gn;y++)for(let x=0;x<gn;x++){let v=0,a=.5,s=0;for(const[f,p]of L){v+=f(x/gn*p,y/gn*p)*a;s+=a;a*=.56}g8[(y*gn+x)*4+k]=Math.min(255,Math.max(0,((v/s-.5)*1.9+.5)*255))}}
  D.uGur=dok(gn,gn,gl.RGBA8,{m:true,s:gl.REPEAT,veri:g8,ti:gl.UNSIGNED_BYTE});D.uEnv=dok(512,256,gl.RGBA16F,{m:true,s:gl.REPEAT});hedef(fbo([D.uEnv]));kul(P.senv);tam();gl.bindTexture(gl.TEXTURE_2D,D.uEnv.t);gl.generateMipmap(gl.TEXTURE_2D);
  {const c=sehir(),t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.generateMipmap(gl.TEXTURE_2D);D.uSehir={t}}
  {const k=document.createElement('canvas');k.width=2048;k.height=1024;const g=k.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,2048,1024);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';
   const y=(m,cy,w,h)=>{g.save();g.font='900 200px Inter Display';const o=g.measureText(m),bh=o.actualBoundingBoxAscent+o.actualBoundingBoxDescent;g.translate(1024,cy);g.scale(w/o.width,h/bh);g.fillText(m,0,(o.actualBoundingBoxAscent-o.actualBoundingBoxDescent)/2);g.restore()};
   y('SabaHaber',256,1840,250);y('MEHMET SALİH GÖREN',768,1720,270);const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,k);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.generateMipmap(gl.TEXTURE_2D);D.uYazi={t}}
  const c=this.kam={p:[0,-.45,12.6],h:[0,-1.10,0],f:25.2},f=c.f*Math.PI/180,K=M.ters(M.bak(c.p,c.h,[0,1,0]));this.o={uCam:c.p,uKB:[K[0],K[1],K[2],K[4],K[5],K[6],K[8],K[9],K[10]],uTan:[Math.tan(f/2)*kare[2]/kare[3],Math.tan(f/2)],uGur:D.uGur,uEnv:D.uEnv,uYazi:D.uYazi};
  const a=dok(w*2,h*2,gl.RGBA16F),b=dok(w,h,gl.RGBA16F);hedef(fbo([a]));this.kul(P.sfon,this.o,{uSehir:D.uSehir});this.parca(w*2,h*2);hedef(fbo([b]));kul(P.bula,{uR:a,uC:w/1080*2*11});tam();D.fon=b;
  D.top=dok(w,h,gl.RGBA16F);D.ftop=fbo([D.top]);D.bl=[];for(let i=1;i<=6;i++){const t=dok(Math.max(1,w>>i),Math.max(1,h>>i),gl.RGBA16F);D.bl.push({t,f:fbo([t])})}},
 kul(p,...o){gl.useProgram(p.p);for(const q of o)for(const k in q){const u=p.u[k];if(u&&u[1]==gl.FLOAT_MAT3){gl.uniformMatrix3fv(u[0],false,q[k]);}}kul(p,...o.map(q=>Object.fromEntries(Object.entries(q).filter(([k])=>!p.u[k]||p.u[k][1]!=gl.FLOAT_MAT3))))},
 parca(w,h){gl.enable(gl.SCISSOR_TEST);const n=6,b=new Float32Array(4);for(let j=0;j<n;j++){const y=h*j/n|0;gl.scissor(0,y,w,(h*(j+1)/n|0)-y);tam();gl.finish()}gl.disable(gl.SCISSOR_TEST)},
 // el iskeleti: çerçeve (bilek, parmak yönü, avuç yönü), kıvrım [işaret,orta,yüzük,serçe,baş], yon: sağ el 1, sol el -1
 el(b,yn,av,kv,yon,ac=1){const y=v3.n(yn),z=v3.n(v3.s(av,v3.k(y,v3.d(av,y)))),x=v3.k(v3.x(y,z),yon),N=(a,c,e)=>v3.a(b,v3.a(v3.k(x,a),v3.a(v3.k(y,c),v3.k(z,e)))),o=[];const X=[-.165,-.055,.055,.155],Y=[.52,.55,.52,.46],L=[.43,.48,.44,.34],Q=[.072,.074,.071,.062],A=[-.10,-.02,.06,.15];
  for(let i=0;i<4;i++){let p=[X[i],Y[i],0],a=0;o.push(N(...p),Q[i]*1.12);[.46,.30,.24].forEach((l,k)=>{a+=kv[i]*[1.35,1.65,1.0][k];const u=L[i]*l,s=Math.sin(A[i]*ac*(1-kv[i]))*u;p=[p[0]+s,p[1]+Math.cos(a)*u,p[2]+Math.sin(a)*u];o.push(N(...p),Q[i]*[1.0,.94,.84][k])})}
  const t=kv[4],p0=[-.17,.17,.07],p1=[p0[0]-.17*(1-t*.9),p0[1]+.20,p0[2]+.06+.14*t],p2=[p1[0]-.10*(1-t*2.6),p1[1]+.20-.05*t,p1[2]+.03+.05*t];o.push(N(...p0),.105,N(...p1),.082,N(...p2),.068,N(0,.02,0),.135);const mr=N(0,.45,.1);return{u:o.flat(),s:[...mr,.86]}},
 ciz(q,n=4){const D=this.D,w=this.w,h=this.h;const[yaw,pit,rol]=q.bas||[0,0,0],pv=[0,-.85,-.2];const B=M.zin(M.T(...v3.a(pv,q.kay||[0,0,0])),M.RY(yaw),M.RX(-pit),M.RZ(rol),M.T(...v3.k(pv,-1))),I=M.ters(B);
  const s0=this.el(...q.sol),s1=this.el(...q.sag),kl=k=>k.flat();const o={uBas:I,uBas3:[B[0],B[1],B[2],B[4],B[5],B[6],B[8],B[9],B[10]],uAgz:[...q.agiz,0],uYuz:[...q.yuz,0],uBak:q.bak||[0,0],uEl:[...s0.u,...s1.u],uElS:[...s0.s,...s1.s],uKol:[...kl(q.kolSol),...kl(q.kolSag)],uNefes:q.nefes||[0,0,0],uBos:q.bos?1:0,uMaske:q.maske?1:0};
  gl.bindVertexArray(D.bos);gl.disable(gl.DEPTH_TEST);hedef(D.ftop);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);const J=[[-.125,-.375],[.375,-.125],[-.375,.125],[.125,.375]];
  for(let k=0;k<n;k++){const j=n==1?[0,0]:n==4?J[k]:[(k%3-1)/3,((k/3|0)-1)/3];gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);this.kul(P.spiker,this.o,o,{uFon:D.fon,uKare:this.kare.slice(2),uJit:[j[0]+this.kare[0],j[1]+this.kare[1]],uAg:1/n});this.parca(w,h)}gl.disable(gl.BLEND);
  let a=D.top;D.bl.forEach((b,i)=>{hedef(b.f);kul(P.kucult,{uR:a,uE:i?0:1.1});tam();a=b.t});gl.enable(gl.BLEND);for(let i=D.bl.length-1;i>0;i--){hedef(D.bl[i-1].f);kul(P.buyut,{uR:D.bl[i].t,uK:.9});tam()}gl.disable(gl.BLEND);
  hedef(null);gl.viewport(0,0,w,h);kul(P.son,{uR:D.top,uB:D.bl[0].t,uPoz:.92,uKs:(q.no||0)%89,uSoguk:.35,uBeyaz:0});tam()}};
