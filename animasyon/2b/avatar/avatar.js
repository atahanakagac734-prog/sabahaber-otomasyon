// avatar.js - bölünmüş ekran: üstte SAHNE.ciz(t), altta konuşan sunucu. ortak.js'ten sonra, haberin sahne.js'inden önce yüklenir.
// KON: {cumle:[{ad,b,s,k:[{m,b,s,p}]}], agiz:[[açıklık,genişlik,diş,dil,enerji]...], sure}. Kullanım: BENIOKU.md
const BOL=985;                                             // iki yarının sınırı
const cum=a=>KON.cumle.find(q=>q.ad==a),kb=(a,i)=>cum(a).k[i].b,ks=(a,i)=>cum(a).k[i].s;   // kelimenin başı ve sonu (sn)
const rr=(a,b,w,h,r,f,s,lw)=>{x.beginPath();x.roundRect(a,b,w,h,r);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw;x.stroke()}};
const met=(m,a,b,p,f,w=900,h='center')=>{x.font=F(w,p);x.fillStyle=f;x.textAlign=h;x.textBaseline='middle';x.fillText(m,a,b);x.textAlign='left';x.textBaseline='alphabetic'};
const grup=(a,b,r,s,f)=>{x.save();x.translate(a,b);x.rotate(r);x.scale(s,s);f();x.restore()};
const son_=(l,h,s)=>l>0?Math.exp(-l*s)*Math.sin(l*h):0;     // sönen salınım
const isik=(a,b,r,k='255,247,215',o=.75)=>{const g=x.createRadialGradient(a,b,10,a,b,r);g.addColorStop(0,`rgba(${k},${o})`);g.addColorStop(1,`rgba(${k},0)`);x.fillStyle=g;x.fillRect(a-r,b-r,2*r,2*r)};
const agizAl=t=>{const A=KON.agiz,f=cl(t*30,0,A.length-1),i=Math.floor(f),j=Math.min(A.length-1,i+1);return A[i].map((v,k)=>mix(v,A[j][k],f-i))};
// tutulan duruşlar arası geçiş: K=[[an, değer(ler), geçiş süresi]]
const durus=(K,t)=>{let v=K[0][1];for(const[a,h,d=.38]of K.slice(1)){const k=eio((t-a)/d);if(k<=0)break;const u=(t-a)/d,g=u<1?0:son_(t-a-d,11,6)*.05;v=v.map((q,i)=>q+(h[i]-q)*(k+g))}return v};
// ---------- renkler ve ışık: sıcak ışık soldan önden, turuncu kenar ışığı sağ arkadan
const TEN='#EDB78F',TAC='#F8CFAC',TKO='#CB8B66',TDE='#A8674A',SAC='#26181C',SAI='#6A4742',SAO='#40292C';
const KIYAFET={lacivert:['#2C3F63','#1D2B48','#41588A','#F0522B'],turuncu:['#EE5A34','#BD3A1B','#FF8158','#12304A'],yesil:['#23655E','#154640','#3A8A80','#FFC445'],antrasit:['#474C5A','#2F333E','#666D7E','#F0522B']};
let MASA='#7A4632';
const kiy=()=>KIYAFET[SAHNE.kiyafet||'lacivert'];
const lg=(a,b,c,d,...k)=>{const g=x.createLinearGradient(a,b,c,d);k.forEach(([o,r])=>g.addColorStop(o,r));return g};
const yumusak=(px,f)=>{x.save();x.filter=`blur(${px}px)`;f();x.restore()};
// kalınlığı değişen yuvarlak uçlu şekil: P=[[x,y,yarıçap]...]
const boru=(P,f,e=0)=>{x.fillStyle=f;for(let i=0;i<P.length;i++){const[a,b,r]=P[i];x.beginPath();x.arc(a,b,r+e,0,7);x.fill();if(i){const[c,d,q]=P[i-1],u=Math.atan2(b-d,a-c),l=Math.hypot(a-c,b-d);if(l<1)continue;const v=Math.acos(cl((q-r)/l,-1,1));x.beginPath();for(const[X_,Y_,R,A]of[[c,d,q+e,u+v],[a,b,r+e,u+v],[a,b,r+e,u-v],[c,d,q+e,u-v]])x.lineTo(X_+Math.cos(A)*R,Y_+Math.sin(A)*R);x.closePath();x.fill()}}};
// ---------- el: bilek (0,0), parmaklar yukarı. ac: [işaret, orta, yüzük, serçe, başparmak] 0 kapalı..1 açık. Açı büyüyünce (el yatınca) elin sırtı görünür
const ELB=[-26,-9,9,25],ELU=[60,68,62,47],ELR=[10.5,11,10.5,9],ELA=[-.17,-.05,.07,.21];
function el(px,py,r,ac,yon,s=1){const q=eio((Math.abs(r)-.62)/.36),cv=mix(1,-1,q),sx=Math.abs(cv)<.45?(cv<0?-.45:.45):cv;x.save();x.translate(px,py);x.rotate(r);x.scale(s*yon*sx,s);
 const ten=lg(-40,0,42,0,[0,sx*yon>0?TAC:TKO],[.5,TEN],[1,sx*yon>0?TKO:TAC]),sp=mix(1,.45,q);
 const par=(P)=>{boru(P,TDE,1.8);boru(P,ten)};
 boru([[0,16,25],[0,-14,24]],ten);
 const bas_=()=>{const o=ac[4],g=mix(.55,-.85,o),l=mix(30,36,o),m=[-30+Math.sin(g)*l*.75,-38-Math.cos(g)*l*.9],u=g+mix(.5,.35,o),e=[m[0]+Math.sin(u)*30,m[1]-Math.cos(u)*30];boru([[-20,-22,17],[-29,-38,14],[...m,11.5],[...e,9]],TDE,1.8);boru([[-20,-22,17],[-29,-38,14],[...m,11.5],[...e,9]],ten);if(q>.5&&o>.3)grup(e[0],e[1],u,1,()=>rr(-5.5,-7,11,13,5,'#F9DCC6'))};
 if(q>=.5||ac[4]>=.5)bas_();
 for(let i=3;i>=0;i--){const o=ac[i];if(o>.45){const g=ELA[i]*o*sp,l=ELU[i]*o,k=g+mix(.10,.16,q)*(i<2?1:.7),m=[ELB[i]+Math.sin(g)*l*.52,-76-Math.cos(g)*l*.52],e=[m[0]+Math.sin(k)*l*.5,m[1]-Math.cos(k)*l*.5],R=ELR[i];par([[ELB[i],-70,R+.8],[...m,R],[...e,R-1.9]]);
   if(q>.5){grup(e[0],e[1],k,1,()=>rr(-R*.55,-R*.75,R*1.1,R*1.35,R*.5,'#F9DCC6'));x.strokeStyle=TKO;x.lineWidth=2;x.beginPath();x.moveTo(m[0]-5,m[1]);x.quadraticCurveTo(m[0],m[1]-3,m[0]+5,m[1]);x.stroke()}
   else{x.strokeStyle=TKO;x.lineWidth=2;for(const v of[.12,.95]){const a=mix(ELB[i],m[0],v),b=mix(-72,m[1],v);ciz(a-6,b,a+6,b,2,TKO)}}}}
 // avuç / elin sırtı
 const av=()=>{x.beginPath();x.moveTo(-23,6);x.bezierCurveTo(-28,-14,-40,-26,-38,-58);x.quadraticCurveTo(-38,-83,-24,-84);x.lineTo(20,-83);x.quadraticCurveTo(36,-81,35,-60);x.bezierCurveTo(35,-34,27,-14,23,6);x.closePath()};
 av();x.fillStyle=ten;x.fill();x.save();av();x.clip();
 if(q<.5){x.globalAlpha=.55;x.strokeStyle=TKO;x.lineWidth=2.6;x.lineCap='round';x.beginPath();x.moveTo(-34,-56);x.bezierCurveTo(-12,-54,-6,-34,-10,-8);x.stroke();x.beginPath();x.moveTo(-32,-62);x.bezierCurveTo(-8,-62,14,-54,24,-40);x.stroke();x.beginPath();x.moveTo(-10,-74);x.quadraticCurveTo(14,-60,33,-66);x.stroke()}
 else{x.globalAlpha=.45;for(let i=0;i<4;i++){x.strokeStyle=TKO;x.lineWidth=2.4;x.beginPath();x.moveTo(ELB[i]-6,-76);x.quadraticCurveTo(ELB[i],-82,ELB[i]+6,-76);x.stroke()}}
 x.restore();x.lineCap='butt';
 for(let i=0;i<4;i++)if(ac[i]<=.45){const P=q>=.5?[[ELB[i],-80,10.5],[ELB[i]+1,-58,10]]:[[ELB[i],-80,10.5],[ELB[i]+2,-52,10]];boru(P,TDE,1.8);boru(P,ten);if(q<.5)rr(ELB[i]-3,-52,10,10,5,'#F9DCC6')}
 if(q<.5&&ac[4]<.5){const P=[[-26,-34,15],[-10,-46,12],[13,-48,10]];boru(P,TDE,1.8);boru(P,ten);rr(10,-54,12,11,5,'#F9DCC6')}
 x.restore()}
// telefon tutan el: q 0 masada yatık .. 1 dik. Ekranı haberin SAHNE.telefon.ekran(t) işlevi çizer (merkez 0,0; 128 x 232)
function telefonlu(px,py,r,q,t){x.save();x.translate(px,py);x.rotate(r*q);const ten=lg(-44,0,44,0,[0,TAC],[.5,TEN],[1,TKO]);boru([[0,16,25],[0,-14,25]],ten);{const v=mix(.2,1,q);boru([[-14,-24*v,24],[14,-24*v,24],[-10,-58*v,mix(20,30,q)],[14,-58*v,mix(20,28,q)]],ten)};
 x.save();x.translate(0,mix(-14,-118,q));x.scale(1,mix(.07,1,q));rr(-73,-133,146,266,25,'#5B6675');rr(-70,-130,140,260,23,'#0D1828');rr(-64,-116,128,232,14,'#EAF3EE');x.beginPath();x.roundRect(-64,-116,128,232,14);x.clip();SAHNE.telefon.ekran(t);x.globalAlpha=.10;po([[-64,-116],[10,-116],[-64,40]],'#fff');x.restore();
 for(let i=0;i<4;i++){const y=mix(-22,-46-i*25,q),P=[[-86,y+3,10.5],[-60,y-2,9.5]];boru(P,TDE,1.8);boru(P,ten);rr(-62,y-7,11,10,5,'#F9DCC6')}const u=mix(-26,-60,q),P=[[36,-8,18],[62,(u-8)/2,13],[70,u,10]];boru(P,TDE,1.8);boru(P,TEN);rr(63,u-8,11,13,5,'#F9DCC6');x.restore()}
function kol(yon,cx,cy,H,tel){const[A_,AK,AI]=kiy(),sx=cx+yon*188,sy=cy+96,[hx,hy,r,...ac]=H,L1=185,L2=170,dx=hx-sx,dy=hy-sy,d=Math.min(L1+L2-2,Math.hypot(dx,dy)),a=Math.atan2(dy,dx),b=Math.acos(cl((L1*L1+d*d-L2*L2)/(2*L1*d),-1,1));
 const e=[sx+Math.cos(a+yon*-b)*L1,sy+Math.sin(a+yon*-b)*L1],e2=[sx+Math.cos(a+yon*b)*L1,sy+Math.sin(a+yon*b)*L1],E=e[1]>e2[1]?e:e2;
 const w=[E[0]+(hx-E[0])*.84,E[1]+(hy-E[1])*.84],u=Math.atan2(hy-E[1],hx-E[0]);
 const tonu=(p,q,R,ust=AI)=>{let nx=-(q[1]-p[1]),ny=q[0]-p[0];const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;if(nx*-.55+ny*-.83<0){nx=-nx;ny=-ny}const mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2;return lg(mx+nx*R,my+ny*R,mx-nx*R,my-ny*R,[0,ust],[.3,A_],[.68,A_],[1,AK])};
 const U=[[sx-yon*2,sy,46],[mix(sx,E[0],.5),mix(sy,E[1],.5),43],[E[0],E[1],38]],O=[[E[0],E[1],38],[mix(E[0],w[0],.45),mix(E[1],w[1],.45),38],[w[0],w[1],33]];
 yumusak(9,()=>{x.globalAlpha=.32;boru(O.map(([a,b,c])=>[a+4,b+12,c]),'#0A1020')});
 boru(U,tonu(U[0],U[2],46,A_));boru(O,'rgba(8,14,30,.28)',2.5);boru(O,tonu(O[0],O[2],38));
 // dirsek kıvrımları
 x.lineCap='round';x.strokeStyle=AK;x.lineWidth=4;x.globalAlpha=.8;for(const[k,l]of[[.16,24],[.27,17]]){const a_=mix(E[0],w[0],k),b_=mix(E[1],w[1],k),n=u+1.57;x.beginPath();x.moveTo(a_+Math.cos(n)*l,b_+Math.sin(n)*l);x.quadraticCurveTo(a_+Math.cos(u)*13,b_+Math.sin(u)*13,a_-Math.cos(n)*4,b_-Math.sin(n)*4);x.stroke()}x.globalAlpha=1;x.lineCap='butt';
 if(tel)tel(hx,hy,r);else el(hx,hy,r,ac,yon<0?-1:1,1.08);
 // manşet
 grup(w[0],w[1],u,1,()=>{rr(4,-29,28,58,8,lg(0,-29,0,29,[0,'#fff'],[.6,'#EEF1F6'],[1,'#BFC8D6']));});const w0=[mix(E[0],w[0],.7),mix(E[1],w[1],.7)],w1=[w[0]+Math.cos(u)*8,w[1]+Math.sin(u)*8],ny=[-Math.sin(u)*33.5,Math.cos(u)*33.5];po([[w0[0]+ny[0]*1.04,w0[1]+ny[1]*1.04],[w1[0]+ny[0],w1[1]+ny[1]],[w1[0]-ny[0],w1[1]-ny[1]],[w0[0]-ny[0]*1.04,w0[1]-ny[1]*1.04]],tonu(O[0],O[2],38));grup(w[0],w[1],u,1,()=>{x.globalAlpha=.5;di(5,-33,3,66,AK);x.globalAlpha=1;da(-3,18,3.6,AI);da(-3,8,3.6,AI)});}
// ---------- baş: boyun kökü (0,0). q: {yaw,pit,kas,gul,bak:[x,y],kirp,sac,cat}. Ölçülü çene, kısa kirli sakal, yana taranmış hacimli saç
const KIL=Array.from({length:1500},(_,i)=>[(rnd(i)-.5)*230,-190+rnd(i+900)*225,rnd(i+1800)]);
// saç telleri: kılavuz eğriler arasında akar; kökler alın çizgisinde, uçlar sağ arkada
const TELK=[[-104,-236,-120,-318,-84,-380,2,-392],[-94,-262,-104,-350,-36,-398,52,-388],[-78,-288,-74,-362,4,-388,88,-366],[-58,-298,-38,-350,34,-362,108,-338],[-32,-292,-4,-328,50,-338,113,-308],[0,-284,28,-306,66,-312,112,-280],[34,-277,56,-286,84,-284,106,-250]];
const TEL=Array.from({length:640},(_,i)=>{const u=rnd(i+7)*(TELK.length-1.001),k=Math.floor(u),f=u-k,j=rnd(i+611),v=TELK[k].map((q,n)=>mix(q,TELK[k+1][n],f)),m=Math.floor(u*4.2),d=(rnd(i+1201)-.5)*7+(rnd(m+2400)-.5)*17,g=rnd(i+1801)*.45;
 // bazı teller kökten değil ortadan başlar, bazıları uca varmadan biter
 v[0]=mix(v[0],v[2],g*.6)+d*.5;v[1]=mix(v[1],v[3],g*.6)+d*.3;v[2]+=d;v[3]+=d*.7;v[4]+=d;v[5]+=d*.8;v[6]=mix(v[6],v[4],(1-j)*.4)+d*.4;v[7]=mix(v[7],v[5],(1-j)*.3)+(rnd(i+77)-.5)*9;return v});
// serbest teller: alın çizgisini ve dış kenarı yumuşatır
const SER=[[-70,-297,-62,-316,-40,-318],[-56,-296,-40,-308,-18,-306],[-36,-291,-18,-300,6,-296],[-14,-284,4,-290,30,-284],[10,-278,30,-283,54,-276],[34,-274,54,-277,78,-270],[60,-272,78,-273,97,-262],
 [-102,-300,-112,-330,-96,-354],[-90,-336,-90,-366,-62,-382],[-52,-372,-26,-398,8,-399],[0,-386,34,-402,64,-392],[44,-384,82,-390,100,-368],[74,-366,106,-360,119,-332],[98,-336,120,-320,119,-292],[-20,-384,8,-402,36,-396],[104,-300,120,-282,112,-256]];
// alın çizgisindeki kısa kökler: deriden saça doğru seyrelir
const KOK=Array.from({length:130},(_,i)=>{const u=rnd(i+3100),K=[[-90,-274],[-66,-297],[-34,-292],[-6,-284],[30,-275],[62,-270],[92,-275]],q=u*5.99,k=Math.floor(q),f=q-k;return[mix(K[k][0],K[k+1][0],f),mix(K[k][1],K[k+1][1],f)+rnd(i+3300)*6.5,rnd(i+3500)]});
const YAN=Array.from({length:170},(_,i)=>{const s=i%2?1:-1,b=-292+rnd(i+31)*78,k=rnd(i+91);return[s*(mix(82,103,cl((b+292)/50))+k*7),b,rnd(i+5)]});
function bas(q,m){const{yaw=0,pit=0,kas=0,gul=0,kirp=0,sac=0,bak=[0,0],cat=0}=q,[ac,gen,dis,dil]=m,fx=yaw*32,fy=-pit*17,cn=ac*12,hx=yaw*14;
 // kulaklar
 for(const s of[-1,1]){const ex=s*109-yaw*18;grup(ex,-160+fy*.3,s*.13,1,()=>{x.scale(s,1);x.beginPath();x.moveTo(-8,-34);x.bezierCurveTo(10,-46,24,-30,20,-6);x.bezierCurveTo(17,14,10,34,-6,32);x.closePath();x.fillStyle=lg(-10,0,22,0,[0,TKO],[1,s<0?TAC:TEN]);x.fill();x.strokeStyle=TDE;x.globalAlpha=.65;x.lineWidth=3;x.lineCap='round';x.beginPath();x.moveTo(1,-28);x.bezierCurveTo(16,-30,15,-8,8,2);x.stroke();x.beginPath();x.moveTo(0,-14);x.quadraticCurveTo(8,-6,2,10);x.stroke();x.globalAlpha=1;x.lineCap='butt'})}
 // saçın arkası (kısa yanlar)
 x.fillStyle=SAC;x.beginPath();x.ellipse(-yaw*9,-246,112,92,0,0,7);x.fill();
 const yuzY=()=>{x.beginPath();x.moveTo(-107,-215);x.bezierCurveTo(-108,-178,-109,-150,-104,-118);x.bezierCurveTo(-101+hx*.4,-92+cn*.3,-97+hx*.6,-70+cn*.6,-90+hx*.8,-46+cn);x.quadraticCurveTo(-85+hx*.8,-30+cn,-70+hx,-14+cn);x.lineTo(-40+hx,15+cn);x.quadraticCurveTo(-32+hx,21+cn,-20+hx,21+cn);x.lineTo(20+hx,21+cn);x.quadraticCurveTo(32+hx,21+cn,40+hx,15+cn);x.lineTo(70+hx,-14+cn);x.quadraticCurveTo(85+hx*.8,-30+cn,90+hx*.8,-46+cn);x.bezierCurveTo(97+hx*.6,-70+cn*.6,101+hx*.4,-92+cn*.3,104,-118);x.bezierCurveTo(109,-150,108,-178,107,-215);x.bezierCurveTo(102,-332,-102,-332,-107,-215)};
 yuzY();x.fillStyle=lg(-107,-200,107,-120,[0,TAC],[.42,TEN],[.8,'#DDA07A'],[1,TKO]);x.fill();x.save();yuzY();x.clip();
 const my=-54+fy+ac*4,mx=fx*1.08+hx*.1;
 // yüz düzlemleri: kaş kemiği, elmacık kemiği, şakak, alın
 yumusak(3.2,()=>{x.fillStyle='#A5664A';for(const s of[-1,1]){x.globalAlpha=s>0?.46:.36;x.beginPath();x.moveTo(s*18+fx,-188+fy);x.quadraticCurveTo(s*46+fx,-197+fy,s*82+fx*.9,-180+fy);x.quadraticCurveTo(s*50+fx,-180+fy,s*22+fx,-166+fy);x.fill();
   x.globalAlpha=s>0?.55:.34;x.beginPath();x.moveTo(s*112,-146+fy*.6);x.quadraticCurveTo(s*92+fx*.5,-128+fy,s*58+fx*.8,-84+fy);x.quadraticCurveTo(s*70+fx*.6,-74+fy,s*76+fx*.4,-58);x.lineTo(s*116,-60);x.fill();
   x.globalAlpha=s>0?.30:.16;x.beginPath();x.moveTo(s*116,-250);x.quadraticCurveTo(s*86+fx*.4,-214,s*94+fx*.3,-164);x.lineTo(s*116,-150);x.fill()}
  x.globalAlpha=.30;x.beginPath();x.moveTo(-9+fx,-194+fy);x.lineTo(-4+fx,-176+fy);x.lineTo(5+fx,-176+fy);x.lineTo(9+fx,-194+fy);x.fill();
  x.fillStyle='#FFE1C4';x.globalAlpha=.55;x.beginPath();x.moveTo(-88+fx*.6,-142+fy);x.quadraticCurveTo(-62+fx*.8,-134+fy,-38+fx,-120+fy);x.quadraticCurveTo(-60+fx*.8,-116+fy,-84+fx*.6,-134+fy);x.fill();x.globalAlpha=.32;x.beginPath();x.moveTo(58+fx,-128+fy);x.quadraticCurveTo(74+fx*.8,-136+fy,90+fx*.6,-144+fy);x.quadraticCurveTo(80+fx*.8,-124+fy,60+fx,-118+fy);x.fill()});
 yumusak(8,()=>{x.fillStyle=TDE;x.globalAlpha=.5;x.beginPath();x.ellipse(fx*.4+8,-300,132,34,0,0,7);x.fill();x.globalAlpha=.42;x.fillStyle='#FFE3C8';x.beginPath();x.ellipse(-26+fx*.7,-243+fy*.5,40,13,-.1,0,7);x.fill()});
 // sakal: yanlardan silikleşerek çeneye iner; üstüne ince kıllar
 const sk=()=>{x.beginPath();x.moveTo(-122,-262);x.lineTo(-97+fx*.1,-250);x.quadraticCurveTo(-96+fx*.12,-214,-100+fx*.15,-176);x.bezierCurveTo(-98+fx*.2,-122,-88+fx*.4,-88+fy*.5,-62+fx*.8,-68+fy);x.bezierCurveTo(-50+mx,-83+fy,-27+mx,-86+fy,mx,-79+fy);x.bezierCurveTo(27+mx,-86+fy,50+mx,-83+fy,62+fx*.8,-68+fy);x.bezierCurveTo(88+fx*.4,-88+fy*.5,98+fx*.2,-122,100+fx*.15,-176);x.quadraticCurveTo(96+fx*.12,-214,97+fx*.1,-250);x.lineTo(122,-262);x.lineTo(122,60);x.lineTo(-122,60);x.closePath()};
 const agzC=(b=0)=>{x.beginPath();x.ellipse(mx,my+5+ac*13,mix(36,41,cl(gen))+gul*4+b,12+ac*20+b,0,0,7)};
 yumusak(2.6,()=>{x.globalAlpha=.84;x.fillStyle=lg(0,-250,0,10,[0,SAC],[.3,'#4A3030'],[.7,'#452B2B'],[1,'#33201F']);sk();x.fill()});
 x.save();sk();x.clip();x.strokeStyle='#241518';x.lineWidth=1.3;x.globalAlpha=.36;x.beginPath();for(const[a,b,k]of KIL){const px=a+fx*.7+hx*.2,py=b+fy*.6+(b>-50?cn*.8:0);x.moveTo(px,py);x.lineTo(px+(a<0?-1.2:1.2)*(1+k),py+4+k*3)}x.stroke();x.restore();
 yumusak(2,()=>{x.globalAlpha=1;x.fillStyle=lg(mx-40,0,mx+40,0,[0,TEN],[1,'#DA9C77']);agzC(-2);x.fill();x.fillStyle='#3E2627';x.globalAlpha=.9;x.beginPath();x.ellipse(mx,my+26+ac*37,10,7,0,0,7);x.fill()});
 // sağ arkadan sıcak kenar ışığı
 yumusak(4,()=>{x.globalAlpha=.75;x.strokeStyle='#FFB070';x.lineWidth=7;x.beginPath();x.moveTo(107,-225);x.bezierCurveTo(110,-160,106,-108,93+hx*.6,-60+cn*.6);x.bezierCurveTo(88+hx*.8,-38+cn,74+hx,-12+cn,56+hx,4+cn);x.stroke()});
 x.globalAlpha=1;x.restore();
 // gözler
 for(const s of[-1,1]){const k=1-.16*yaw*s,ex=s*47+fx,ey=-164+fy;x.save();x.translate(ex,ey);x.scale(k*s,1);const h=(14.2+4*cl(kas-.35))*(1-kirp)-gul*1.6,al=8-gul*1.2;
  const ust=()=>{x.moveTo(-25,4);x.bezierCurveTo(-17,-h*1.12,9,-h*1.3,28,-3)},goz=()=>{x.beginPath();ust();x.bezierCurveTo(17,al,-9,al+2.5,-25,4);x.closePath()};
  if(h>4.5){goz();x.fillStyle='#FBF7F2';x.fill();x.save();goz();x.clip();const ix=(bak[0]*10+yaw*3)*s+1,iy=-3.5+bak[1]*7,g=x.createRadialGradient(ix,iy+4,2,ix,iy,14);g.addColorStop(0,'#A8683A');g.addColorStop(.55,'#74431F');g.addColorStop(.86,'#4A2A17');g.addColorStop(1,'#2A170F');da(ix,iy,12.6,g);da(ix,iy,5.8,'#120A0A');da(ix-4.5*s,iy-5,3.7,'#fff');da(ix+5*s,iy+4.5,1.8,'rgba(255,255,255,.75)');
   x.fillStyle=lg(0,-h,0,2,[0,'rgba(60,30,38,.55)'],[1,'rgba(60,30,38,0)']);x.fillRect(-32,-34,64,38);da(-23,3,3.4,'#E39A84');x.restore();
   x.lineCap='round';x.beginPath();x.moveTo(-25,4);x.bezierCurveTo(-17,-h*1.12,9,-h*1.3,28,-3);x.lineTo(30,-5);x.bezierCurveTo(11,-h*1.3-3.6,-15,-h*1.12-2.4,-25,4);x.fillStyle='#1E1215';x.fill();x.lineWidth=1.6;x.strokeStyle='#1E1215';x.stroke();
   x.beginPath();x.moveTo(-14,al*.75+2);x.quadraticCurveTo(8,al+2,25,0);x.lineWidth=1.8;x.strokeStyle='rgba(120,66,50,.6)';x.stroke();
   x.beginPath();x.moveTo(-19,-h*.72-6);x.quadraticCurveTo(3,-h*1.12-9,27,-h*.5-7);x.lineWidth=2.4;x.strokeStyle='rgba(150,88,64,.75)';x.stroke();
   x.beginPath();x.moveTo(-15,al+9);x.quadraticCurveTo(4,al+13+gul*2,20,al+7);x.lineWidth=2;x.strokeStyle='rgba(168,103,74,.2)';x.stroke()}
  else{x.beginPath();x.moveTo(-25,3);x.quadraticCurveTo(2,12,29,0);x.lineWidth=5;x.lineCap='round';x.strokeStyle='#1E1215';x.stroke()}
  x.lineCap='butt';x.restore();
  // kaş
  x.save();x.translate(ex,-194+fy-kas*8);x.scale(k*s,1);const c1=cat*10,Kt=()=>{x.beginPath();x.moveTo(-31,-2+c1-kas*1.5);x.bezierCurveTo(-14,-8+c1*.4,10,-13-kas*1.5,40,2);x.bezierCurveTo(17,-1-kas,-8,6+c1*.4,-29,12+c1-kas*1.5);x.quadraticCurveTo(-34,7+c1,-31,-2+c1-kas*1.5);x.closePath()};Kt();x.fillStyle='#2B1A1C';x.fill();x.lineCap='butt';x.restore()}
 // burun: düz sırt, gölgeli yan düzlem, belirgin kanatlar
 {const nx=fx*1.4,ny=-106+fy,a=fx*1.05;x.save();yumusak(1.8,()=>{x.globalAlpha=.62;x.fillStyle='#B47352';x.beginPath();x.moveTo(a+10,-184+fy);x.quadraticCurveTo(a+9,-160+fy,nx+11,-128+fy);x.lineTo(nx+24,ny+2);x.quadraticCurveTo(nx+22,ny+12,nx+6,ny+12);x.lineTo(nx+8,ny-8);x.quadraticCurveTo(a+4,-150+fy,a+4,-180+fy);x.closePath();x.fill();x.globalAlpha=.3;x.beginPath();x.moveTo(a-10,-184+fy);x.quadraticCurveTo(a-7,-164+fy,nx-9,-130+fy);x.quadraticCurveTo(a-13,-160+fy,a-16,-176+fy);x.fill();
   x.globalAlpha=.5;x.fillStyle='#FFE4CB';x.beginPath();x.moveTo(a-4,-172+fy);x.lineTo(a+2,-172+fy);x.lineTo(nx+4,ny-12);x.quadraticCurveTo(nx-1,ny-5,nx-7,ny-11);x.closePath();x.fill();x.globalAlpha=.4;x.fillStyle='#8E5038';x.beginPath();x.ellipse(nx+1,ny+17,17,4,0,0,7);x.fill()});
  x.lineCap='round';x.strokeStyle='#8C4F38';x.lineWidth=3.2;x.beginPath();x.moveTo(nx-21,ny-3);x.quadraticCurveTo(nx-26,ny+10,nx-13,ny+10);x.quadraticCurveTo(nx-4,ny+10,nx,ny+14);x.quadraticCurveTo(nx+4,ny+10,nx+13,ny+10);x.quadraticCurveTo(nx+26,ny+10,nx+22,ny-3);x.stroke();x.fillStyle='#6E3828';for(const s of[-1,1]){x.beginPath();x.ellipse(nx+s*11,ny+9.5,5.6,2.8,s*-.2,0,7);x.fill()}x.lineCap='butt';x.restore()}
 // ağız ve dudaklar
 {const w=(gen<0?mix(30,20,-gen):mix(30,37,gen))+gul*6*(1-cl(ac*2)*.4),h=ac*42,g_=gul*7,k0=my-g_*.75;x.lineJoin=x.lineCap='round';const ic=()=>{x.beginPath();x.moveTo(mx-w,k0);x.bezierCurveTo(mx-w*.55,my-h*.3-1+g_*.3,mx+w*.55,my-h*.3-1+g_*.3,mx+w,k0);x.bezierCurveTo(mx+w*.8,my+h*.92+2+g_*.5,mx-w*.8,my+h*.92+2+g_*.5,mx-w,k0);x.closePath()};
  // üst dudak (yay) ve alt dudak
  const uy=my-h*.3-1+g_*.25,ay=my+h*.72+2+g_*.4;x.beginPath();x.moveTo(mx-w-3,k0);x.bezierCurveTo(mx-w*.6,uy-5,mx-13,uy-10,mx-7,uy-8.5);x.quadraticCurveTo(mx,uy-5,mx+7,uy-8.5);x.bezierCurveTo(mx+13,uy-10,mx+w*.6,uy-5,mx+w+3,k0);x.bezierCurveTo(mx+w*.55,uy+5,mx-w*.55,uy+5,mx-w-3,k0);x.fillStyle='#B87060';x.fill();
  x.beginPath();x.moveTo(mx-w-1,k0);x.bezierCurveTo(mx-w*.7,ay+7,mx-14,ay+10,mx,ay+10);x.bezierCurveTo(mx+14,ay+10,mx+w*.7,ay+7,mx+w+1,k0);x.bezierCurveTo(mx+w*.6,ay-1,mx-w*.6,ay-1,mx-w-1,k0);x.fillStyle=lg(0,ay-2,0,ay+13,[0,'#CB8370'],[1,'#BA7360']);x.fill();x.globalAlpha=.4;x.fillStyle='#FFD8CC';x.beginPath();x.ellipse(mx-5,ay+5,w*.28,2,0,0,7);x.fill();x.globalAlpha=1;
  if(h<4.5){x.beginPath();x.moveTo(mx-w,k0);x.quadraticCurveTo(mx,my+g_*.95+2,mx+w,k0);x.lineWidth=3.6;x.strokeStyle='#6E2E2C';x.stroke()}
  else{ic();x.fillStyle='#4A141C';x.fill();x.save();ic();x.clip();x.fillStyle='#CF5C5A';x.beginPath();x.ellipse(mx,my+h*(.88-.3*dil*cl(1.4-ac)),w*.6,h*.36+3,0,0,7);x.fill();
   if(dis>.12){const dh=5+Math.max(4,h*.2)+dis*6;x.fillStyle='#FFFDF8';x.beginPath();x.roundRect(mx-w*.86,my-h*.3-8,1.72*w,dh+7,[0,0,9,9]);x.fill();}
   x.fillStyle=lg(0,my-h*.32-4,0,my-h*.32+9,[0,'rgba(50,12,20,.55)'],[1,'rgba(50,12,20,0)']);x.fillRect(mx-w,my-h*.32-6,2*w,16);x.restore()}
  // gülümseme çizgileri
  x.globalAlpha=.25+.35*cl(gul);x.strokeStyle='#8E5039';x.lineWidth=2.6;for(const s of[-1,1]){x.beginPath();x.moveTo(mx+s*(w+8),k0-7);x.quadraticCurveTo(mx+s*(w+13),k0,mx+s*(w+9),k0+6);x.stroke()}x.globalAlpha=1;x.lineCap='butt'}
 // saç: yumuşak kenarlı kütle, üstünde kökten uca akan ince teller
 x.save();x.translate(fx*.2,-fy*.25);const z=sac*14;
 const kutle=()=>{x.beginPath();x.moveTo(-106,-224);x.bezierCurveTo(-114,-258,-117,-306,-94+z*.2,-336);x.bezierCurveTo(-80+z*.5,-368,-38+z*.8,-391,14+z,-390);x.bezierCurveTo(66+z,-391,108+z*.8,-366,114+z*.6,-322);x.bezierCurveTo(117+z*.2,-286,112,-254,106,-224);x.bezierCurveTo(104,-246,99,-264,90,-276);x.bezierCurveTo(60,-268,18,-276,-8,-284);x.bezierCurveTo(-34,-292,-52,-296,-66,-296);x.bezierCurveTo(-88,-280,-100,-254,-106,-224);x.closePath()};
 yumusak(2.6,()=>{kutle();x.fillStyle=lg(-50,-392,50,-230,[0,'#54393A'],[.5,'#3B2729'],[1,'#2A1B1E']);x.fill()});
 // ışık alan bölge: geniş ve yumuşak
 x.save();kutle();x.clip();yumusak(13,()=>{x.globalAlpha=.5;x.strokeStyle='#8D6358';x.lineWidth=20;x.beginPath();x.moveTo(-74+z*.4,-322);x.bezierCurveTo(-46+z,-366,14+z,-372,72+z,-352);x.stroke();x.globalAlpha=.5;x.strokeStyle='#180E11';x.lineWidth=16;x.beginPath();x.moveTo(-60,-296);x.bezierCurveTo(-20,-292,30,-280,96,-276);x.stroke()});x.restore();
 x.lineCap='round';for(let k=0;k<5;k++){x.beginPath();for(let i=k;i<TEL.length;i+=5){const[a,b,c1,d1,c2,d2,e,f]=TEL[i];x.moveTo(a,b);x.bezierCurveTo(c1+z*.6,d1,c2+z,d2,e+z*.9,f)}x.strokeStyle=['#2A1A1D','#5E4140','#452E2F','#7E5A51','#1E1215'][k];x.globalAlpha=[.55,.5,.6,.34,.4][k];x.lineWidth=[2.6,1.7,2.4,1.4,1.8][k];x.stroke()}
 x.strokeStyle='#352325';x.globalAlpha=.75;for(let i=0;i<SER.length;i++){const[a,b,c1,d1,e,f]=SER[i];x.lineWidth=1.5+rnd(i)*1.2;x.beginPath();for(let k=0;k<4;k++){const o=k*3.4;x.moveTo(a+z*.5+o,b+k*1.2);x.quadraticCurveTo(c1+z+o*.7,d1+k*1.7,e+z+o*.25,f+k*.8)}x.stroke()}
 x.lineWidth=1.5;x.globalAlpha=.6;x.beginPath();for(const[a,b,k]of KOK){x.moveTo(a,b);x.quadraticCurveTo(a+3,b-8,a+12+k*8,b-11-k*7)}x.stroke();
 // şakakta kısalan kenar: kısa kıllar
 x.globalAlpha=.5;x.strokeStyle='#2B1B1D';x.lineWidth=1.6;x.beginPath();for(const[a,b,k]of YAN){x.moveTo(a,b);x.lineTo(a+(a<0?-2:2),b+5+k*5)}x.stroke();x.globalAlpha=1;
 x.save();kutle();x.clip();yumusak(4,()=>{x.strokeStyle='#FF9E5E';x.globalAlpha=.6;x.lineWidth=7;x.beginPath();x.moveTo(74+z,-380);x.bezierCurveTo(100+z,-366,113+z*.6,-342,112,-312);x.quadraticCurveTo(111,-262,105,-228);x.stroke()});x.restore();
 x.lineCap='butt';x.restore()}
// ---------- stüdyo: pencereden akşam şehri (bir kez çizilir, bulanık), ahşap panel, raf. SAHNE.vakit: 'aksam' | 'gece'
let fon=null;
function fonYap(){const k=document.createElement('canvas');k.width=W;k.height=940;const ana=x,g=k.getContext('2d');x=g;x.save();x.translate(0,-BOL);const gece=SAHNE.vakit=='gece';
 x.filter='blur(5px)';di(-20,BOL-20,W+40,980,gece?'#161E38':'#22304F');
 // gökyüzü
 x.fillStyle=lg(0,BOL,0,1640,...(gece?[[0,'#101A3A'],[.55,'#243564'],[1,'#5B5F94']]:[[0,'#2A3C70'],[.4,'#6B5C91'],[.72,'#D77E70'],[1,'#FFC083']]));x.fillRect(180,BOL-20,W-180,700);if(gece)for(let i=0;i<40;i++)da(200+rnd(i)*860,BOL+rnd(i+50)*330,1.5+rnd(i+9)*2,'rgba(255,255,255,.8)');else isik(860,1560,330,'255,214,150',.8);
 // tepe silueti: kubbeler, minareler, kule, binalar
 const s1=gece?'#1E2A52':'#8A5F86',s2=gece?'#141D3E':'#4B3F6B';
 x.fillStyle=s1;for(let i=0;i<16;i++)di(180+i*58,1470-rnd(i+4)*80,62,300,s1);
 const cami=(a,b,s)=>{x.fillStyle=s1;x.beginPath();x.arc(a,b,58*s,3.14,0);x.fill();di(a-90*s,b-2,180*s,200,s1);for(const u of[-34,34]){x.beginPath();x.arc(a+u*s*1.7,b+4,26*s,3.14,0);x.fill()}for(const u of[-104,104]){di(a+u*s-4,b-120*s,8,320,s1);po([[a+u*s-6,b-120*s],[a+u*s+6,b-120*s],[a+u*s,b-160*s]],s1)}};cami(330,1420,.95);
 di(838,1330,56,300,s1);po([[830,1332],[902,1332],[866,1240]],s1);di(826,1346,80,12,s1);
 for(let i=0;i<14;i++)di(180+i*70,1560-rnd(i+31)*96,64,300,s2);
 for(let i=0;i<150;i++){const a=190+rnd(i)*880,b=1490+rnd(i+77)*190;x.globalAlpha=.35+.6*rnd(i+5);da(a,b,2.6+3*rnd(i+3),['#FFD98A','#FFB55E','#FFF1C9'][i%3])}x.globalAlpha=1;
 x.filter='blur(3px)';for(const a of[176,640,1062])di(a,BOL-20,16,960,'#141C30');di(176,1118,W,9,'#141C30');
 // sol ahşap panel, ışık şeridi, raf
 di(-20,BOL-20,196,980,'#4A2E2A');for(let i=0;i<8;i++)di(i*24-8,BOL-20,14,980,i%2?'#6B4238':'#5C3830');isik(182,1300,250,'255,170,100',.55);di(172,BOL-20,6,980,'#FFC58A');
 rr(-20,1330,176,14,4,'#2A1A1C');for(const[a,w,h,q]of[[10,22,92,HAR],[35,28,112,'#F0522B'],[66,22,82,KREM]])rr(a,1330-h,w,h,3,q);x.fillStyle='#4FA878';for(let i=0;i<7;i++){x.save();x.translate(124,1290);x.rotate((i-3)*.42);x.beginPath();x.ellipse(0,-34,10,36,0,0,7);x.fill();x.restore()}po([[104,1290],[144,1290],[138,1330],[110,1330]],KREM);
 x.filter='none';x.fillStyle=lg(0,BOL,0,1240,[0,'rgba(10,14,30,.55)'],[1,'rgba(10,14,30,0)']);x.fillRect(0,BOL,W,300);
 x.restore();x=ana;fon=k}
function stüdyo(t){if(!fon)fonYap();x.drawImage(fon,0,BOL);
 // uzakta yanıp sönen birkaç ışık
 for(let i=0;i<7;i++){x.globalAlpha=.25+.35*Math.sin(t*(1+rnd(i))+i*2);isik(230+rnd(i+20)*800,1500+rnd(i+40)*110,26,'255,220,150',.9)}x.globalAlpha=1}
// ---------- sunucu. SAHNE.sunucu: {bas:[[an,[yaw,pit,rol,kas,gul,bakx,baky,çat]]], sol:[[an,[x,y,açı,5 parmak]]], sag:[...]}
const KIRP=[1.7,3.9,6.3,6.62,9.4,12.7,15.6,18.2,20.2,22.6,25.1,27.4];
function govde(cx,cy){const[A_,AK,AI,ME]=kiy();x.save();x.translate(cx-540,cy-1438);
 // boyun
 x.beginPath();x.moveTo(480,1350);x.lineTo(600,1350);x.bezierCurveTo(600,1420,606,1440,628,1470);x.lineTo(452,1470);x.bezierCurveTo(474,1440,480,1420,480,1350);x.fillStyle=lg(480,0,600,0,[0,TEN],[.55,'#DB9E78'],[1,TKO]);x.fill();
 yumusak(8,()=>{x.globalAlpha=.6;x.fillStyle='#8A4F38';x.beginPath();x.moveTo(484,1370);x.lineTo(596,1370);x.lineTo(598,1412);x.quadraticCurveTo(545,1448,486,1408);x.fill()});
 // gövde
 const G=()=>{x.beginPath();x.moveTo(474,1440);x.bezierCurveTo(436,1462,372,1470,334,1486);x.bezierCurveTo(302,1500,300,1540,308,1590);x.bezierCurveTo(318,1650,322,1700,322,1760);x.lineTo(758,1760);x.bezierCurveTo(758,1700,762,1650,772,1590);x.bezierCurveTo(780,1540,778,1500,746,1486);x.bezierCurveTo(708,1470,644,1462,606,1440);x.closePath()};
 G();x.fillStyle=lg(310,1460,780,1600,[0,A_],[.72,A_],[1,AK]);x.fill();x.save();G();x.clip();
 // gömlek: açık yaka
 po([[468,1436],[612,1436],[584,1780],[506,1780]],lg(480,0,610,0,[0,'#fff'],[.6,'#F1F4F9'],[1,'#CBD4E2']));x.beginPath();x.moveTo(484,1430);x.lineTo(596,1430);x.lineTo(545,1532);x.closePath();x.fillStyle=lg(490,1430,590,1500,[0,TEN],[1,'#CF9068']);x.fill();yumusak(7,()=>{x.globalAlpha=.45;x.fillStyle='#8A4F38';x.fillRect(484,1424,112,24)});
 ciz(546,1532,547,1780,3,'#C3CCDA');da(546,1570,4.5,'#AEB9CA');da(547,1634,4.5,'#AEB9CA');
 x.restore();
 // gömlek yakası
 for(const s of[-1,1]){const p=[[540+s*62,1424],[540+s*70,1452],[540+s*50,1520],[545+s*2,1530],[540+s*46,1446]];x.save();x.shadowColor='rgba(20,30,60,.35)';x.shadowBlur=8;x.shadowOffsetY=4;po(p,s<0?'#fff':'#E6ECF5');x.restore()}
 // ceket yakaları
 for(const s of[-1,1]){const L=()=>{x.beginPath();x.moveTo(540+s*68,1430);x.quadraticCurveTo(540+s*104,1452,540+s*128,1486);x.lineTo(540+s*100,1520);x.lineTo(540+s*126,1536);x.quadraticCurveTo(540+s*96,1650,540+s*18,1770);x.lineTo(540+s*30,1660);x.quadraticCurveTo(540+s*62,1540,540+s*68,1430);x.closePath()};x.save();x.shadowColor='rgba(5,10,25,.5)';x.shadowBlur=14;x.shadowOffsetX=s*2;x.shadowOffsetY=5;L();x.fillStyle=s<0?lg(420,0,520,0,[0,AI],[1,A_]):lg(560,0,670,0,[0,A_],[1,AK]);x.fill();x.restore();L();x.lineWidth=2;x.globalAlpha=.6;x.strokeStyle=AI;x.stroke();x.globalAlpha=1;ciz(540+s*100,1520,540+s*74,1512,3,AK)}
 // mendil ve yaka mikrofonu
 po([[676,1590],[690,1566],[702,1584],[716,1562],[732,1590]],ME);rr(668,1588,72,8,3,AK);grup(478,1604,.12,1,()=>{rr(-6,-20,12,28,6,'#10141F');rr(-6,-20,12,10,5,'#4A5266');di(-9,4,18,5,'#8891A5')});
 // omuz kıvrımları ve kenar ışığı
 x.lineCap='round';x.globalAlpha=.5;x.strokeStyle=AK;x.lineWidth=4;for(const s of[-1,1]){x.beginPath();x.moveTo(540+s*206,1500);x.quadraticCurveTo(540+s*188,1540,540+s*196,1610);x.stroke()}x.globalAlpha=1;G();x.clip();yumusak(4,()=>{x.strokeStyle='#FFB070';x.globalAlpha=.45;x.lineWidth=7;x.beginPath();x.moveTo(622,1449);x.bezierCurveTo(660,1464,708,1470,744,1486);x.quadraticCurveTo(768,1498,774,1530);x.stroke()});x.lineCap='butt';x.restore()}
function sunucu(t){const S=SAHNE.sunucu,m=agizAl(t),e=agizAl(t-.06)[4],eg=(agizAl(t-.12)[4]+agizAl(t)[4]+agizAl(t+.1)[4])/3,b=durus(S.bas,t),bo=durus(S.bas,t-.1);
 const nef=Math.sin(t*1.9)*2.5,sal=Math.sin(t*.9)*.35+Math.sin(t*1.7+1)*.2,cx=540+b[0]*10+sal*3,cy=1438+nef-eg*4;
 let ki=0;for(const k of KIRP){const l=t-k;if(l>0&&l<.2)ki=l<.07?eo(l/.07):1-eio((l-.07)/.13)}
 stüdyo(t);yumusak(26,()=>{x.globalAlpha=.42;x.fillStyle='#070B18';x.beginPath();x.ellipse(cx+14,cy+200,270,250,0,0,7);x.fill()});govde(cx,cy);
 x.save();x.translate(cx+b[0]*8,cy-18+eg*3);x.rotate(b[2]+sal*.012+b[0]*.035);x.scale(.925,.925);bas({yaw:b[0]+sal*.1,pit:b[1]-(e-.5)*.16+Math.sin(t*2.3)*.04,kas:b[3]+cl(eg-.6)*.5,gul:b[4],bak:[b[5],b[6]],cat:b[7],kirp:ki,sac:(bo[0]-b[0])*1.4+(bo[1]-b[1])*.6+sal*.12},m);x.restore();
 // masa: cilalı yüzey, hafif yansıma
 x.fillStyle=lg(0,1712,0,1800,[0,'#A2694C'],[.12,'#80492F'],[1,'#5B3223']);x.fillRect(0,1712,W,88);di(0,1712,W,4,'#E0A57C');di(0,1800,W,120,'#3B2019');x.fillStyle=lg(0,1800,0,1830,[0,'rgba(0,0,0,.45)'],[1,'rgba(0,0,0,0)']);x.fillRect(0,1800,W,30);
 yumusak(12,()=>{x.globalAlpha=.4;x.fillStyle='#1A0D0A';x.beginPath();x.ellipse(cx,1732,270,17,0,0,7);x.fill();x.beginPath();x.ellipse(124,1728,66,9,0,0,7);x.fill()});x.globalAlpha=1;
 grup(118,1722,0,1,()=>{x.beginPath();x.arc(40,-46,21,-1.5,1.5);x.lineWidth=11;x.strokeStyle='#D9D3C6';x.stroke();rr(-44,-88,84,88,[8,8,20,20],lg(-44,0,40,0,[0,'#fff'],[.5,'#F3EDE0'],[1,'#C4BBAA']));di(-44,-58,84,18,lg(-44,0,40,0,[0,'#FF7048'],[1,'#BD3A1B']));x.beginPath();x.ellipse(-2,-88,42,6,0,0,7);x.fillStyle='#4A2A20';x.fill();x.lineWidth=3;x.strokeStyle='#fff';x.stroke();
  yumusak(3,()=>{x.lineCap='round';for(let i=0;i<2;i++){x.beginPath();x.strokeStyle=`rgba(255,255,255,${.3+.15*Math.sin(t*2+i*2)})`;x.lineWidth=7;x.moveTo(-16+i*26,-100);x.bezierCurveTo(-32+i*26+6*Math.sin(t*2+i),-124,i*26,-138,-16+i*26+6*Math.sin(t*1.7+i),-164);x.stroke()}x.lineCap='butt'})});
 // eller tutulduğu yerde sakin durur (Atahan, 23 Aralık 2026: "elleri sürekli hareket ediyor")
 const v=k=>[...durus(k,t)];
 const T=SAHNE.telefon;let tel=null;if(T){const el_=t>=T.al&&t<T.birak;if(el_)tel=(a,b,r)=>telefonlu(a,b,r,eio((1690-b)/150),t);else{rr(T.x-74,1702,148,20,8,'#0D1828');rr(T.x-66,1702,132,4,3,'#6D7F95')}}
 kol(-1,cx,cy,v(S.sol),tel);kol(1,cx,cy,v(S.sag))}
// ---------- hazır jestler ve yüzler: SAHNE.sunucu=oyun([[an,'jest','yüz'],...]). Her cümleye tek jest, arada 'dinlen'
const ELS=[440,1698,1.42,1,1,1,1,.35],ELG=[640,1704,-1.42,1,1,1,1,.35],AVUC=[1,1,1,1,1];
const JEST={dinlen:{},anlat:{sag:[838,1452,.42,...AVUC]},anlatSol:{sol:[242,1452,-.42,...AVUC]},ikiEl:{sol:[262,1486,-.34,...AVUC],sag:[818,1486,.34,...AVUC]},yukari:{sag:[838,1400,.06,1,.05,.05,.05,.1]},yukariSol:{sol:[242,1400,-.06,1,.05,.05,.05,.1]},bir:{sag:[838,1410,.05,1,0,0,0,0]},iki:{sag:[838,1410,.05,1,1,0,0,0]},uc:{sag:[838,1410,.05,1,1,1,0,0]},onay:{sag:[806,1462,-1,0,0,0,0,1]},gogus:{sag:[636,1606,-1.05,1,1,1,1,.7]}};
// yaw,pit,rol,kaş,gülüş,bakışx,bakışy,çatık
const YUZ={sicak:[0,.08,-.02,.5,.8,0,0,0],anlat:[.12,.08,.02,.5,.4,0,0,0],ciddi:[-.05,0,0,.1,.05,0,0,.5],saskin:[0,.18,0,1.1,.25,0,0,0],yukari:[.2,.3,.03,.8,.4,.3,-.7,0],yukariSol:[-.2,.3,-.03,.8,.4,-.3,-.7,0],merak:[-.12,.05,-.05,.8,.35,0,0,.1],gulus:[0,.1,-.03,.8,1,0,0,0]};
function oyun(L){const o={bas:[],sol:[],sag:[]};L.forEach(([a,j,y],i)=>{const J=JEST[j];if(!J)throw Error('jest yok: '+j);if(y&&!YUZ[y])throw Error('yüz yok: '+y);const once=Math.max(0,a-(i?.18:0));if(y||!i)o.bas.push([once,YUZ[y||'sicak'],.42]);for(const[k,d]of[['sol',ELS],['sag',ELG]]){const h=J[k]||d,s=o[k].at(-1);if(!s||s[1]!==h)o[k].push([once,h,.5])}});return o}
// ---------- altyazı: konuşulan kelime vurgulanır
function altyazi(t){let c_=null;for(const q of KON.cumle)if(t>=q.b-.12&&t<q.s+.2)c_=q;if(!c_)return;const k=c_.k;let i=0;while(i<k.length-1&&t>=k[i+1].b-.03)i++;
 const s=k.filter(q=>q.p==k[i].p),bas0=Math.min(...s.map(q=>q.b)),e=k[i].p==0&&c_===KON.cumle[0]?1:asma((t-bas0+.1)/.2,.8);x.save();let p=64;x.letterSpacing='-1px';x.font=F(900,p);let w=()=>s.reduce((a,q)=>a+x.measureText(q.m).width,0)+(s.length-1)*20;while(w()>880){p-=2;x.font=F(900,p)}
 const T=w();x.translate(540,BOL);x.scale(.9+.1*e,.9+.1*e);rr(-T/2-34,-52,T+68,104,26,LAC);let a=-T/2;x.textBaseline='middle';for(const q of s){const g=x.measureText(q.m).width;if(q===k[i]){const u=asma((t-q.b+.05)/.16,.7);x.save();x.translate(a+g/2,0);x.scale(mix(.85,1,u),mix(.85,1,u));rr(-g/2-10,-38,g+20,76,14,MER);x.restore()}x.fillStyle=KREM;x.fillText(q.m,a,4);a+=g+20}x.restore()}
function ustbilgi(){serit();rr(60,342,960,46,0,LAC);di(60,342,12,46,MER);x.font=F(600,27);x.fillStyle='rgba(251,241,220,.85)';x.textBaseline='middle';x.fillText('Kaynak: '+SAHNE.kaynak+'  ·  Temsili çizim',98,362);x.textBaseline='alphabetic'}
// piyasa şeridi (rutin bülten): üst yarının en altında, altyazının üstünde
function piyasaA(t){const m=window.PIYASA;if(!m)return;x.save();di(0,868,W,54,'#0B1429');di(0,866,W,3,MER);x.beginPath();x.rect(230,868,W-230,54);x.clip();x.font=F(700,31);x.textBaseline='middle';x.fillStyle=KREM;const w=x.measureText(m).width;for(let u=250-(t*95)%w;u<W;u+=w)x.fillText(m,u,896);x.restore();di(0,868,212,54,MER);met('PİYASA',132,897,31,KREM)}
window.render=t=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.clearRect(0,0,W,H);x.save();x.beginPath();x.rect(0,0,W,BOL);x.clip();SAHNE.ciz(t);x.restore();x.globalAlpha=1;
 x.save();x.beginPath();x.rect(0,BOL,W,H-BOL);x.clip();sunucu(t);x.restore();x.globalAlpha=1;di(0,BOL-5,W,10,MER);piyasaA(t);if(SAHNE.ust)SAHNE.ust(t);altyazi(t);ustbilgi();
 const g=Math.floor(t*10);x.globalCompositeOperation='overlay';x.fillStyle=x.createPattern(gren,'repeat');x.save();const ox=rnd(g)*256,oy=rnd(g+9)*256;x.translate(-ox,-oy);x.fillRect(0,0,W+256,H+256);x.restore();x.globalCompositeOperation='source-over';
 return c.toDataURL('image/jpeg',.95).split(',')[1]};
window.denetle=()=>[];
