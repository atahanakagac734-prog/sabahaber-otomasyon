// Yeni KAAN'ın ilk uçuşu (24 Aralık 2026 akşam bülteni), avatarlı bölünmüş ekran.
// Uçaklar jet() ile her açıdan çizilen düz renkli katı modeldir (KAAN benzeri çift motorlu uçak ve F-16 benzeri tek motorlu uçak).
LAC='#171C46';KREM='#FFF4DF';MER='#E8472F';HAR='#FFC24B';TUR='#2E8FA6';
// ---------- uçak modeli: X ileri, Y izleyiciye (yaw 0 iken), Z yukarı; birim ~ metre
const v3=(a,b)=>a.map((q,i)=>q-b[i]),nok=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],car=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],ort=P=>[0,1,2].map(i=>P.reduce((s,p)=>s+p[i],0)/P.length),birim=a=>{const l=Math.hypot(...a)||1;return a.map(q=>q/l)};
function model(b){const Y=[],yuz=(p,k,ic,o={})=>{if(ic){const n=car(v3(p[1],p[0]),v3(p.at(-1),p[0]));if(nok(n,v3(ort(p),ic))<0)p=p.slice().reverse()}Y.push({p,k,kapali:!!ic,...o})};
 const halka=(S,hal,k)=>{for(let i=0;i<S.length-1;i++){const A=hal(S[i]),B=hal(S[i+1]),m=ort([...A,...B]);for(let j=0;j<A.length;j++){const n=(j+1)%A.length,P=[A[j],A[n],B[n],B[j]],Q=P.filter((p,q)=>!P.slice(0,q).some(r=>Math.hypot(...v3(p,r))<.01));if(Q.length>2)yuz(Q,typeof k=='function'?k(i,j):k,m)}}};
 // gövde kesiti: [x, yan genişlik, yan z, üst genişlik, üst z, alt genişlik, alt z]
 halka(b.govde,([X_,w,z,tw,tz,bw,bz])=>[[X_,tw,tz],[X_,w,z],[X_,bw,bz],[X_,-bw,bz],[X_,-w,z],[X_,-tw,tz]],b.gk);
 halka(b.kanopi,([X_,w,z,h])=>[[X_,w,z],[X_,w*.62,z+h*.72],[X_,0,z+h],[X_,-w*.62,z+h*.72],[X_,-w,z]],'cam');
 for(const y of b.motor){const c8=([X_,r])=>Array.from({length:10},(_,i)=>[X_,y+Math.cos(i*.6283)*r,Math.sin(i*.6283)*r+b.mz]);halka(b.nozul,c8,(i,j)=>i==b.nozul.length-2?'nozul2':'nozul');const e=b.nozul.at(-1);yuz(c8([e[0]+.02,e[1]*.86]),'kor',[e[0]+2,y,b.mz])}
 for(const s of[-1,1]){for(const[P,k]of b.kanat)yuz(P.map(([a,c,d=0])=>[a,s*c,d]),k,null)}
 for(const s of b.dik.length>1?[-1,1]:[1])for(const[P,k,o]of b.dik)yuz(P.map(([a,c,d])=>[a,s*c,d]),k,null,o);
 return{...b,yuz:Y}}
const KN5=model({gk:(i,j)=>i==3&&(j==1||j==4)?'agiz':i==3&&(j==0||j==5)?'govde':'govde',mz:.05,motor:[-.98,.98],
 govde:[[10.6,.03,-.1,.02,-.06,.02,-.14],[8.8,.66,-.1,.30,.36,.30,-.46],[6.6,1.08,-.02,.52,.70,.55,-.72],[4.0,1.42,.05,.72,.92,.85,-.86],[3.2,2.32,.12,1.0,1.0,1.75,-1.0],[0,2.5,.12,1.45,1.06,1.95,-1.0],[-4.6,2.4,.1,1.5,.98,1.8,-.86],[-8.3,2.05,.05,1.35,.70,1.4,-.60]],
 kanopi:[[7.7,.02,.52,.03],[6.7,.42,.62,.55],[5.4,.56,.76,.82],[4.0,.52,.88,.66],[2.4,.2,.98,.16],[1.6,.02,1.0,.02]],
 nozul:[[-7.6,.96],[-9.0,.9],[-10.3,.68]],
 kanat:[[[[3.4,2.3,.12],[1.55,3.9,.1],[-4.0,3.9,.1],[-4.4,2.3,.12]],'kanat'],[[[1.55,3.9,.1],[-1.0,6.1,.06],[-3.35,6.1,.06],[-4.0,3.9,.1]],'kanat'],[[[-1.0,6.1,.06],[-2.0,7.0,.04],[-3.1,7.0,.04],[-3.35,6.1,.06]],'uc'],[[[-4.4,2.3,.12],[-4.0,3.9,.1],[-4.95,3.95,.1],[-5.4,2.3,.12]],'flap'],[[[-4.0,3.95,.1],[-3.35,6.1,.06],[-4.15,6.15,.06],[-4.95,3.95,.1]],'flap'],
  [[[-6.2,2.0,0],[-9.1,4.9,-.05],[-10.4,4.7,-.05],[-9.8,2.0,0]],'kanat']],
 dik:[[[[-4.0,1.75,.75],[-6.9,3.35,3.65],[-8.5,3.35,3.65],[-8.0,1.75,.65]],'dik',{bayrak:1}],[[[-8.0,1.75,.65],[-8.5,3.35,3.65],[-8.95,3.3,3.5],[-8.85,1.78,.7]],'flap']],
 teker:[[6.3,0,-.7],[-1.6,1.9,-.9],[-1.6,-1.9,-.9]]});
const F16=model({gk:(i,j)=>i==2&&(j==2)?'agiz':'govde',mz:0,motor:[0],
 govde:[[7.6,.03,0,.02,.04,.02,-.04],[5.8,.42,0,.25,.32,.25,-.34],[3.8,.62,.05,.36,.52,.36,-.5],[2.6,.85,.1,.45,.6,.62,-1.15],[-1,1.15,.12,.62,.72,.62,-.95],[-5.2,.95,.05,.55,.62,.5,-.6]],
 kanopi:[[5.3,.02,.36,.03],[4.3,.36,.42,.62],[3.1,.42,.5,.8],[1.4,.3,.62,.42],[.2,.02,.7,.02]],
 nozul:[[-5.0,.68],[-6.4,.66],[-7.3,.5]],
 kanat:[[[[3.6,.6,.12],[1.3,1.15,.12],[-3.0,1.15,.12],[-3,.8,.12]],'kanat'],[[[1.3,1.15,.12],[-1.7,4.7,.1],[-3.0,4.7,.1],[-3.0,1.15,.12]],'kanat'],[[[-3.0,1.15,.12],[-3.0,3.4,.1],[-3.6,3.4,.1],[-3.7,1.15,.12]],'flap'],[[[-.2,4.72,.1],[-1.5,4.85,.1],[-3.4,4.85,.1],[-3.4,4.7,.1]],'uc'],[[[-4.7,.9,0],[-6.5,2.8,-.15],[-7.4,2.8,-.15],[-7.0,.9,0]],'kanat']],
 dik:[[[[-2.6,0,.65],[-5.6,0,3.5],[-7.1,0,3.5],[-6.4,0,.6]],'dik']],teker:[]});
const AKSAM={koyu:'#2F3560',acik:'#DCE0EA',ton:'#FF9E6B'},GUNDUZ={koyu:'#4B5C78',acik:'#EEF1F4',ton:'#FFFFFF'},GECE={koyu:'#262E5C',acik:'#C2CBE2',ton:'#8FA9FF'};
const KT={govde:1,kanat:.95,flap:.80,uc:.70,dik:.92,nozul:.42,nozul2:.33};
const ISI=birim([.25,.42,.87]),TER=birim([-.75,.35,-.35]);
// yon: yaw (burun izleyiciye), pit (burun yukarı), rol, el (kamera ne kadar yukarıdan bakıyor). o: {alev,tek (iniş takımı 0..1),pal,off:[x,y,z]}
function jet(M,px,py,s,{yaw=0,pit=0,rol=0,el=0},o={}){const P_=o.pal||AKSAM,D=70,cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pit),sp=Math.sin(pit),cr=Math.cos(rol),sr=Math.sin(rol),ce=Math.cos(el),se=Math.sin(el),f_=o.off||[0,0,0];
 const don=([X_,Y_,Z_])=>{let a=Y_*cr-Z_*sr,b=Y_*sr+Z_*cr;let c1=X_*cp-b*sp,d=X_*sp+b*cp;c1+=f_[0];a+=f_[1];d+=f_[2];const e=c1*cy-a*sy,g=c1*sy+a*cy;return[e,g*ce+d*se,d*ce-g*se]},iz=p=>{const k=D/(D-p[1])*s;return[px+p[0]*k,py-p[2]*k]};
 const L=[];for(const f of M.yuz){const p=f.p.map(don),m=ort(p);let n=birim(car(v3(p[1],p[0]),v3(p.at(-1),p[0])));const bak=nok(n,v3([0,D,0],m));if(f.kapali){if(bak<=0)continue}else if(bak<0)n=n.map(q=>-q);L.push({d:m[1]+(f.k=='cam'?.25:0),f,p,n})}
 const ag=o.tek||0;if(ag>0)for(const[a,b,z]of M.teker){const u=don([a,b,z]),w=don([a-.1,b*1.12,z-1.5*ag]);L.push({d:u[1]-.4,bac:[u,w]})}
 const al=o.alev||0;if(al>0)for(const y of M.motor){const e=M.nozul.at(-1);const q=(r,b)=>Array.from({length:8},(_,i)=>don([b,y+Math.cos(i*.785)*r,M.mz+Math.sin(i*.785)*r]));L.push({d:don([e[0]-2,y,M.mz])[1],ates:[q(e[1]*.86,e[0]),don([e[0]-al*(5.2+.5*Math.sin((o.t||0)*47+y)),y,M.mz]),don([e[0]-al*3,y,M.mz]),q(e[1]*.5,e[0])]})}
 L.sort((a,b)=>a.d-b.d);x.save();x.lineJoin='round';for(const q of L){
  if(q.bac){const[a,b]=q.bac.map(iz);ciz(...a,...b,Math.max(2,s*.2),'#59608A');da(b[0],b[1],s*.44,'#171A33');da(b[0],b[1],s*.18,'#9AA2BE');continue}
  if(q.ates){const[h,u,c_,h2]=q.ates,ku=(A,B,f)=>{const T=iz(B),R=A.map(iz),m=[R.reduce((a,r)=>a+r[0],0)/8,R.reduce((a,r)=>a+r[1],0)/8],dx=T[0]-m[0],dy=T[1]-m[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;let e=0;for(const r of R)e=Math.max(e,Math.abs((r[0]-m[0])*nx+(r[1]-m[1])*ny));x.beginPath();x.moveTo(m[0]+nx*e,m[1]+ny*e);x.quadraticCurveTo(m[0]+nx*e*1.1+dx*.45,m[1]+ny*e*1.1+dy*.45,T[0],T[1]);x.quadraticCurveTo(m[0]-nx*e*1.1+dx*.45,m[1]-ny*e*1.1+dy*.45,m[0]-nx*e,m[1]-ny*e);x.closePath();const g=x.createLinearGradient(m[0],m[1],T[0],T[1]);f.forEach(([a,k])=>g.addColorStop(a,k));x.fillStyle=g;x.fill()};
   ku(h,u,[[0,'rgba(255,190,90,.95)'],[.5,'rgba(255,120,60,.75)'],[1,'rgba(255,90,70,0)']]);ku(h2,c_,[[0,'#FFFBE8'],[.6,'rgba(255,240,180,.95)'],[1,'rgba(255,220,130,0)']]);continue}
  const R=q.p.map(iz),k=q.f.k;let r;if(k=='cam'){const u=cl(nok(q.n,ISI));r=rk('#3A2A4E','#F7B25E',Math.round(u*u*7)/7)}else if(k=='agiz')r=rk(P_.koyu,'#0D1030',.6);else if(k=='kor')r=al>0?'#FFE6A6':'#33233F';
  else{const u=Math.round((.16+.84*cl(nok(q.n,ISI)*.62+.38))*12)/12,b=rk(P_.koyu,P_.acik,u*KT[k]),t_=cl(nok(q.n,TER)-.15)*.55,m=b.match(/\d+/g).map(Number),h=hex(P_.ton);r=`rgb(${m.map((v,i)=>Math.round(mix(v,h[i],t_))).join()})`}
  po(R,r,r,1.2);
  if(q.f.bayrak){const e=(u,v)=>{const[a,b,c1,d]=q.p,A=a.map((_,i)=>mix(a[i],d[i],u)),B=b.map((_,i)=>mix(b[i],c1[i],u));return iz(A.map((_,i)=>mix(A[i],B[i],v)))},ek=[e(.70,.34),e(.20,.34),e(.20,.80),e(.70,.80)],[a,b,,d]=ek;po(ek,'#E0202E');x.save();x.transform(b[0]-a[0],b[1]-a[1],d[0]-a[0],d[1]-a[1],a[0],a[1]);x.scale(1/1.45,1);da(.55,.5,.30,'#fff');da(.63,.5,.24,'#E0202E');x.beginPath();for(let i=0;i<10;i++){const r_=i%2?.062:.155,g=i*.6283+3.14;x.lineTo(.96+Math.cos(g)*r_,.5+Math.sin(g)*r_)}x.fillStyle='#fff';x.fill();x.restore()}}
 x.restore();return p=>iz(don(p))}
// ---------- gök ve bulut
const gok=(...k)=>{const g=x.createLinearGradient(0,390,0,870);k.forEach(([o,r])=>g.addColorStop(o,r));x.fillStyle=g;x.fillRect(-200,-100,1500,1200)};
const BP=[[-150,0,56],[-86,-34,72],[0,-62,96],[92,-30,76],[158,0,54],[40,4,80],[-50,6,78]];
function bulut(px,py,s,k1,k2){x.save();x.translate(px,py);x.scale(s,s);x.beginPath();x.rect(-400,-300,800,340);x.clip();for(const[a,b,r]of BP)da(a,b,r,k2);for(const[a,b,r]of BP)da(a-5,b-12,r*.86,k1);x.restore()}
const kay=(i,ar,v,t)=>((i*ar-t*v)%(ar*6)+ar*6)%(ar*6)-ar;    // sola akan, tekrarlanan konum
// bulut perdesi: eski sahne solda silinirken yenisi bulutun arkasından açılır, uçak hiç kaybolmaz
function gecis(t,a,E,Y,k1='#FFE9D2',k2='#F2B7A0'){const l=(t-a)/.7;if(l<0)return E(t);if(l>1)return Y(t);const o=mix(1420,-760,eio(l)*.6+l*.4),kn=o+180;x.save();x.beginPath();x.rect(-60,-100,kn+60,1200);x.clip();E(t);x.restore();x.save();x.beginPath();x.rect(kn,-100,1200-kn,1200);x.clip();Y(t);x.restore();
 for(let i=0;i<10;i++)bulut(o+(i%2)*340+rnd(i)*50,70+Math.floor(i/2)*205+(i%2)*60,1.75,k1,k2);for(let i=0;i<12;i++)da(kn+30*(i%2?1:-1),-20+i*85,125,k1)}
const cip=(m,px,py,e,f=HAR,k=LAC,p=36)=>{if(e<=0)return;grup(px,py,0,e,()=>{x.font=F(900,p);const w=x.measureText(m).width;rr(-w/2-22,-p*.8,w+44,p*1.6,p*.4,f);met(m,0,2,p,k)})};
const cizgiler=(t,o,k)=>{x.globalAlpha=o;for(let i=0;i<9;i++){const L=140+rnd(i)*220,a=1300-((t*(1500+rnd(i+4)*900)+i*430)%1900),b=410+rnd(i+7)*430;rr(a,b,L,3+rnd(i+2)*3,3,k)}x.globalAlpha=1};
// ---------- 1: akşam pistinden kalkış. dn: kalkış ilerlemesi 0..1 (uçak yerden kesilmiş başlar), gun: gündüz paleti
function kalkis(t,dn,gun,boy=1){const hz=mix(788,1010,eio(dn)),px=mix(505,585,eo(dn)),py=mix(612,560,eio(dn)),k=gun?['#7FA9C9','#C6D8DE','#8FA0A0','#74857F','#5C6468']:['#5A3A78','#8C4A7C','#472F66','#33285A','#262650'];
 if(gun)gok([0,'#8DBAD6'],[.7,'#D8E6E4'],[1,'#F0E9D2']);else gok([0,'#2A2566'],[.36,'#7A3F86'],[.64,'#EE6F55'],[.86,'#FFB45E'],[1,'#FFD98A']);
 if(!gun){isik(700,hz-110,520,'255,214,130',.85);da(700,hz-96,104,'#FFE7AE')}
 for(let i=0;i<4;i++)bulut(kay(i,420,60,t),470+rnd(i)*120+dn*60,.55+.3*rnd(i+2),gun?'#FFFFFF':'#F79B79',gun?'#D3E2E8':'#C96A7C');
 for(const[q,v,h,r]of[[0,50,90,k[1]],[1,110,54,k[2]]]){x.beginPath();x.moveTo(-60,hz+10);for(let a=-60;a<=1140;a+=20){const u=a+t*v;x.lineTo(a,hz-h*(.55+.45*Math.sin(u*.0052+q*2)*Math.sin(u*.0023+1))-h*.2*Math.sin(u*.013))}x.lineTo(1140,hz+10);x.fillStyle=r;x.fill()}
 // hangarlar ve kule: logosuz
 for(let i=0;i<5;i++){const a=kay(i,440,520,t);if(a>1200)continue;if(i==4){di(a+60,hz-130,26,132,k[3]);po([[a+36,hz-160],[a+110,hz-160],[a+96,hz-122],[a+50,hz-122]],k[4]);di(a+44,hz-152,58,16,gun?'#CFE6F0':'#FFD27A')}else{x.beginPath();x.moveTo(a,hz+2);x.lineTo(a,hz-52);x.quadraticCurveTo(a+130,hz-112,a+260,hz-52);x.lineTo(a+260,hz+2);x.fillStyle=k[3];x.fill();di(a+46,hz-46,168,48,k[4]);for(let j=0;j<4;j++)di(a+56+j*40,hz-38,26,8,gun?'#A9BAC0':'#FFC66E')}}
 di(-100,hz,1300,300,k[4]);di(-100,hz,1300,5,gun?'#8A979A':'#FF9E6B');di(-100,hz+22,1300,150,gun?'#4A5054':'#1C1D42');for(let i=0;i<8;i++){const a=kay(i%6,260,1500,t)+(i>5?1560:0);po([[a,hz+74],[a+130,hz+74],[a+120,hz+86],[a-14,hz+86]],KREM)}
 for(let i=0;i<6;i++){const a=kay(i,240,1500,t);da(a,hz+24,6,gun?'#fff':HAR);if(!gun)isik(a,hz+24,40,'255,194,75',.8)}
 x.fillStyle='rgba(8,8,34,.42)';x.globalAlpha=1-cl(dn*2);x.beginPath();x.ellipse(px-10,hz+44,350,17,0,0,7);x.fill();x.globalAlpha=1;
 if(!gun)cizgiler(t,.34,KREM);
 const yon={yaw:.50+.10*dn,pit:mix(.15,.30,eio(dn*1.1)),rol:-.24-.14*eio(dn*1.2)+.015*Math.sin(t*5),el:mix(.27,.30,dn)};
 return jet(KN5,px,py+Math.sin(t*7)*2,41*boy*mix(1,1.05,dn),yon,{alev:gun?.45:1,tek:1,t,pal:gun?GUNDUZ:AKSAM})}
const G2=kb('s2',0)-.42,G3=kb('s3',0)-.42,G4=kb('s4',0)-.42,G5=kb('s5',0)-.32,G6=kb('s6',0)-.26;
const A=t=>kalkis(t,cl((t+.0)/(G2+.35)),0);
// ---------- 2: bulutların üstünde, yaprak yaprak dönen yıl panosu
function yaprak(cx,cy,w,h,a,b,q){const yari=(m,ust)=>{x.save();x.beginPath();x.rect(cx-w/2,ust?cy-h/2:cy,w,h/2);x.clip();rr(cx-w/2,cy-h/2,w,h,20,ust?'#232A66':'#1B2155');met(m,cx,cy+h*.04,h*.94,KREM);x.restore()};
 yari(q>=0?b:a,1);yari(q>=1?b:a,0);if(q>0&&q<1){const u=q<.5,s=Math.abs(Math.cos(q*3.1416));x.save();x.translate(0,cy);x.scale(1,Math.max(.01,s));x.translate(0,-cy);yari(u?a:b,u);x.restore()}di(cx-w/2,cy-2.5,w,5,'#0E1338')}
function Bb(t){gok([0,'#232A6E'],[.4,'#6B4596'],[.75,'#F07E68'],[1,'#FFC177']);isik(800,640,520,'255,200,130',.55);
 for(let i=0;i<5;i++)bulut(kay(i,360,70,t),770+rnd(i)*30,.9,'#F6A58A','#C8708A');
 const T=kb('s2',4),l=t-G2,e=asma((t-kb('s2',1)+.1)/.4,.7);
 if(e>0)grup(540,512,0,e,()=>{x.translate(-540,-512);rr(262,404,556,216,28,'#0E1338');let i=0,yl=['2026','2027','2028'],z=[T-.42,T-.04],q=0;while(i<2&&t>z[i]+.3)i++;if(i<2)q=cl((t-z[i])/.3);for(let j=0;j<4;j++){const a=yl[i][j],b=yl[Math.min(2,i+1)][j];yaprak(338+j*135,512,124,188,a,b,a==b?0:eio(q))}
  const g=asma((t-kb('s2',5))/.28,1);if(g>0)grup(870,428,.10,g,()=>{rr(-96,-36,192,72,14,MER);met('SONU',0,3,46,KREM)})});
 cizgiler(t,.25,KREM);
 const g=eo((l-.1)/.9),px=mix(80,540,g)+14*Math.sin(t*.9),py=mix(870,732,g)+7*Math.sin(t*1.7);
 jet(KN5,px,py,32.5,{yaw:.30+.12*Math.sin(t*.8),pit:mix(.32,.06,eio(l/1.2)),rol:-.34*(1-eio(l/1.4))-.12+.05*Math.sin(t*1.3),el:.34},{alev:.62,t,tek:1-eio((l-.35)/.7)});
 for(let i=0;i<4;i++)bulut(kay(i,480,330,t),882,.85,'#FFD3B4','#EE9A8C');
 cip('Teslim planı: Hava Kuvvetleri',540,828,asma((t-kb('s2',6))/.3,.8),HAR,LAC,38)}
// ---------- 3: Ankara üstünde, iki F-16 kanatlara gelir
function Cc(t){gok([0,'#2B2F6E'],[1,'#3B3A7C']);const v=t*150;
 // aşağıda akşam ovası: tarlalar, yol, ışıklar
 for(let i=0;i<24;i++){const a=((Math.floor(i/4)*290+(i%4)*60-v)%1740+1740)%1740-300,b=385+(i%4)*128;po([[a,b],[a+268,b-14],[a+292,b+112],[a+18,b+124]],['#343A7E','#3F3F86','#2E3672','#4A3F84','#37417F'][(i*7)%5])}
 x.lineCap='round';x.beginPath();for(let a=-40;a<=1140;a+=30){const b=640+46*Math.sin((a+v)*.0042);a<0?x.moveTo(a,b):x.lineTo(a,b)}x.lineWidth=16;x.strokeStyle='#585297';x.stroke();x.lineCap='butt';
 for(let i=0;i<46;i++){const a=((rnd(i)*1500-v)%1500+1500)%1500-150,b=395+rnd(i+50)*470;da(a,b,2.4+2.4*rnd(i+9),i%4?HAR:'#FFE9BE')}
 for(let i=0;i<4;i++)bulut(kay(i,520,430,t),470+rnd(i+3)*360,.7,'rgba(180,170,225,.55)','rgba(140,130,200,.4)');
 isik(560,620,430,'255,200,150',.38);
 const l=t-G3,F_=kb('s3',6)-.12,q=eo((t-F_)/.8),q2=eo((t-F_-.16)/.8),yon={yaw:-.16+.05*Math.sin(t*.9),pit:0,rol:.10*Math.sin(t*1.1),el:1.02},ox=mix(1.5,8,eio((t-F_)/.9)),yx=560,yy=616,s=20.5;
 const y1={...yon,rol:.45*(1-q)+.04*Math.sin(t*1.4)},y2={...yon,rol:-.45*(1-q2)+.04*Math.sin(t*1.2+1)};
 const f1=t>F_-.05?jet(F16,yx,yy,s,y1,{off:[mix(-36,-11.5,q),-9.2,0],alev:.45,t,pal:GECE}):0;
 const h=jet(KN5,yx,yy,s*1.06,{...yon},{off:[mix(-16,ox,eo((l-.1)/.8)),0,0],alev:.55,t});
 const f2=t>F_+.11?jet(F16,yx,yy,s,y2,{off:[mix(-36,-11.5,q2),8.2,0],alev:.45,t,pal:GECE}):0;
 for(const[f,q_,d,k]of[[f1,q,-1,.2],[f2,q2,1,.36]])if(f){const p=f([0,0,0]);cip('F-16',p[0]-184,p[1]+d*4,asma((t-F_-k-.15)/.28,.9),KREM,LAC,34)}
 if(q<.02||1){const p=h([0,0,0]);cip('Yeni deneme uçağı',p[0]+20,p[1]+148,asma((t-kb('s3',3))/.28,.8)*(1-eio((t-F_+.1)/.25)),HAR,LAC,36)}}
// ---------- 4: takvim çizgisi ve yerli motor
function motor(px,py,t,s=1){grup(px,py,0,s,()=>{const b=[[-150,30],[-112,46],[-60,44],[-24,36],[40,40],[86,56],[150,58]];const g=lg(0,-58,0,58,[0,'#F3E9DA'],[.35,'#B9BCD0'],[.7,'#6D7199'],[1,'#3A3F6C']);x.beginPath();b.forEach(([a,r],i)=>i?x.lineTo(a,-r):x.moveTo(a,-r));b.slice().reverse().forEach(([a,r])=>x.lineTo(a,r));x.closePath();x.fillStyle=g;x.fill();
  for(const[a,r]of[[-112,46],[-60,44],[40,40],[86,56]])ciz(a,-r,a,r,4,'rgba(23,28,70,.5)');for(let i=0;i<5;i++)ciz(-48+i*18,-30,-48+i*18,30,3,'rgba(255,194,75,.75)');for(let i=0;i<4;i++)ciz(-142+i*9,-34-i*3,-142+i*9,34+i*3,2.5,'rgba(23,28,70,.45)');rr(96,-57,34,114,3,MER);x.beginPath();x.ellipse(150,0,14,58,0,0,7);x.fillStyle='#22264F';x.fill();for(let i=0;i<6;i++){const a=t*9+i*1.047;ciz(150,0,150+Math.cos(a)*12,Math.sin(a)*52,5,'#AEB4CF')}da(150,0,9,HAR)})}
function Dd(t){gok([0,'#1A2160'],[.5,'#4C4596'],[.85,'#C76A8E'],[1,'#F59A7A']);for(let i=0;i<5;i++)bulut(kay(i,360,80,t),846+rnd(i)*20,.8,'#C982A6','#8F5C98');
 const l=t-G4,M=kb('s4',7)-.35,DOK=kb('s4',8)+.25,YAK=kb('s4',9),u=eio((t-M+.25)/.6);
 // zaman çizgisi
 const NX=[180,520,860],ys=[l>.3?0:9,kb('s4',1),kb('s4',4)],e0=eo((l-.25)/.4),il=mix(NX[0],NX[1],eio((t-ys[1]+.35)/.5))+(NX[2]-NX[1])*eio((t-ys[2]+.35)/.5);
 rr(NX[0],474,(NX[2]-NX[0])*e0,12,6,'rgba(255,244,223,.28)');rr(NX[0],474,Math.max(0,il-NX[0]),12,6,HAR);
 [['2026','bugünkü uçuş',l-.35],['2028','testler biter: hedef',t-ys[1]],["2030'lar",'yerli motor: hedef',t-ys[2]]].forEach(([a,b,q],i)=>{const e=asma(q/.3,1);da(NX[i],480,11*e0,'#FFF4DF');if(e>0){da(NX[i],480,17*e,i?HAR:MER);da(NX[i],480,7*e,LAC);grup(NX[i],480,0,Math.min(1,e),()=>{met(a,0,-46,56,KREM);met(b,0,42,30,i?HAR:KREM,700)})}});
 isik(mix(560,360,u),700,430,'255,214,160',.42);cizgiler(t,.2,KREM);
 const px=mix(mix(-300,550,eo(l/.9)),665,u),py=702+6*Math.sin(t*1.8),yon={yaw:mix(.16,.04,u),pit:.03,rol:-.10*(1-u)+.02*Math.sin(t*2),el:mix(.24,.20,u)},s=33;
 const d=eio((t-M)/(DOK-M)),mx=mix(-260,px-10.3*s+85,d)-22*Math.sin(cl((t-M)/.25)*3.14)*0,ok=t>DOK;
 if(t>M&&t<DOK+.3)motor(mx,py+4,t,mix(1,.5,eio((d-.72)/.28)));
 jet(KN5,px+son_(t-DOK,22,6)*9,py,s,yon,{alev:t<M-.2?.5:ok?.95*eo((t-YAK+.1)/.35):.5*(1-eo((t-M+.2)/.3)),t});
 if(ok&&t<DOK+.4){const q=(t-DOK)/.4;x.globalAlpha=1-q;x.beginPath();x.arc(px-8.6*s,py,40+130*eo(q),0,7);x.lineWidth=14*(1-q)+2;x.strokeStyle=HAR;x.stroke();x.globalAlpha=1}
 cip('YERLİ MOTOR',ok?px-6*s:Math.max(170,mx+10),py+122,asma((t-kb('s4',6))/.3,.9),MER,KREM,38)}
// ---------- 5: 2024'teki ilk uçuş: fotoğraf ve geriye giden takvim
function Ee(t){gok([0,'#4A2B52'],[1,'#6B3A57']);for(let i=0;i<8;i++)di(i*150-20,-100,75,1100,'rgba(255,255,255,.035)');isik(690,620,560,'255,206,150',.42);const l=t-G5;
 const e=asma((l-.12)/.45,.6);grup(698,622,.03+.10*(1-cl(e))+son_(l-.5,9,3)*.02,Math.max(.01,e),()=>{rr(-332,-206,684,434,10,'rgba(20,8,28,.4)');rr(-342,-218,684,434,10,KREM);x.save();x.beginPath();x.rect(-318,-196,636,366);x.clip();x.scale(.66,.66);x.translate(-540,-605);kalkis(t*.7,.10+.5*eio((t-kb('s5',6)-.1)/1.7),1);x.restore();met('İlk deneme uçağı',0,195,34,LAC,800);rr(-60,-238,120,38,4,'rgba(255,194,75,.85)')});
 // takvim yaprakları
 const T=[kb('s5',4)-.35,kb('s5',4)+.1],sf=[['ARALIK','24','2026'],['HAZİRAN','','2025'],['ŞUBAT','21','2024']],yp=([a,b,c_])=>{rr(-132,-168,264,336,16,'#FFFDF6');x.save();x.beginPath();x.roundRect(-132,-168,264,336,16);x.clip();di(-132,-168,264,78,MER);x.restore();met(a,0,-120,42,KREM);if(b)met(b,0,2,176,LAC);else for(let i=0;i<12;i++)di(-96+(i%4)*52,-58+Math.floor(i/4)*50,36,32,'#D9D4C8');met(c_,0,128,56,MER)};
 const g=asma((l-.05)/.35,.7);grup(200,628,-.04,Math.max(.01,g),()=>{rr(-124,-156,264,336,16,'rgba(20,8,28,.4)');yp(sf[2]);for(const i of[1,0]){const q=(t-T[i])/.45;if(q>=1)continue;const u=ei(Math.max(0,q)*.9)+.27*eo(Math.max(0,q));grup(-420*u,-190*u*(1-u*.5),-1.1*u,1,()=>yp(sf[i]))}for(const s of[-60,60])rr(s-7,-190,14,34,7,'#C8CBDD')})}
// ---------- 6: kapanış
function kapanis(t){const l=t-G6;if(l<=0)return;x.save();x.beginPath();x.arc(540,640,eio(l/.42)*1250,0,7);x.clip();gok([0,'#C93327'],[.6,'#F0603A'],[1,'#FF9A4E']);isik(540,620,600,'255,214,130',.5);for(let i=0;i<4;i++)bulut(kay(i,420,90,t),850,.85,'#FFB27A','#F0774C');
 const u=eio((l-.1)/1.25),px=mix(-330,800,u),py=mix(560,478,u);x.lineCap='round';for(const s of[-1,1]){const g=x.createLinearGradient(-200,0,px-150,0);g.addColorStop(0,'rgba(255,244,223,0)');g.addColorStop(1,'rgba(255,244,223,.85)');x.beginPath();x.moveTo(-200,620+s*9);x.quadraticCurveTo(px*.5-60,600+s*9,px-185,py+36+s*8);x.lineWidth=9;x.strokeStyle=g;x.stroke()}x.lineCap='butt';
 const e=asma((l-.12)/.3,.8);if(e>0)grup(540,690,-.012,e,()=>{met('Takip et',-190,-34,122,KREM);rr(-440,38,880,122,22,LAC);met('@sabahabertr',0,101,92,KREM)});
 jet(KN5,px,py,25,{yaw:.42,pit:.17,rol:-.32+.05*Math.sin(t*2),el:.22},{alev:.8,t});x.restore()}
// ---------- akış
function sahne(t){const z=1.0+.012*Math.sin(t*.5)+.012;x.save();x.translate(540,625);x.scale(z,z);x.translate(-540,-625);
 if(t<G3-.1)gecis(t,G2,A,Bb);else if(t<G4-.1)gecis(t,G3,Bb,Cc,'#D9CDEB','#A79AD0');else if(t<G5)gecis(t,G4,Cc,Dd,'#CFC4EA','#9C8FCB');else{Dd(t);const q=eio((t-G5)/.45);x.save();x.beginPath();x.rect(1100-1160*q,-100,1300,1200);x.clip();Ee(t);x.restore();if(q<1)di(1100-1160*q-14,-100,14,1200,KREM)}
 x.restore();kapanis(t)}
var SAHNE={kategori:'TEKNOLOJİ',kaynak:'TRT Haber, NTV',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'antrasit',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','saskin'],[kb('s1',2)-.1,'yukari','yukari'],[kb('s2',0)-.05,'dinlen','sicak'],[kb('s2',4)-.1,'anlat','anlat'],[kb('s2',8),'dinlen','sicak'],[kb('s3',0),'dinlen','anlat'],[kb('s3',6)-.05,'iki','yukari'],[kb('s3',8),'dinlen','sicak'],
  [kb('s4',0),'dinlen','ciddi'],[kb('s4',1)-.05,'anlatSol','anlat'],[kb('s4',4)+.2,'dinlen','merak'],[kb('s4',6),'yukariSol','yukariSol'],[kb('s4',9)-.1,'dinlen','sicak'],[kb('s5',0),'dinlen','merak'],[kb('s5',4)-.05,'gogus','anlat'],[kb('s5',7),'dinlen','sicak'],[kb('s6',0)-.05,'onay','gulus']])};
