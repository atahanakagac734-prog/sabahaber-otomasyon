// Ronaldo bir Türk'ün adını verdi (29 Aralık 2026, öğle), avatarlı bölünmüş ekranın üst yarısı. Dubai'de ödül gecesi.
// Figürler FIGUR (animasyon/2b/insan.js). Olaylar kelimeye bağlı. Cevap (Arda Güler) s4'ün 4. kelimesinden önce görünmez.
LAC='#1C1446';KREM='#FFF6E6';MER='#D9264F';HAR='#FFC94A';TUR='#17A398';
const KOY2='#100A2C',golge='rgba(10,5,35,.4)',YR=846,SA=1180,YAK=800;
const Fc=FIGUR.ciz,Fg=FIGUR.gec;
const G2=kb('s2',0)-.3,G3=kb('s3',0)-.35,G5=kb('s5',0)-.4,G6=kb('s6',0)-.3;
const TK=kb('s1',2),VE=kb('s1',4),BEN=kb('s2',2),MES=kb('s2',4),BIR=kb('s2',8),GEL=kb('s3',1),YIL=kb('s3',4),LIS=kb('s4',0),REA=kb('s4',1),ARD=kb('s4',3),VAR=kb('s4',6),KUC=kb('s5',1),ARK=kb('s5',2),NE=kb('s5',4);
const enYaz=(m,p)=>{x.font=F(900,p);return x.measureText(m).width};
const etiket=(m,a,b,e,f=HAR,y=LAC,p=48,r=0)=>{if(e<=0)return;const w=enYaz(m,p)+44;grup(a,b,r,e,()=>{rr(-w/2+5,-p*.68+7,w,p*1.36,14,golge);rr(-w/2,-p*.68,w,p*1.36,14,f);met(m,0,3,p,y)})};
const kontur=(m,a,b,p,f,q=1,h='left')=>{x.save();x.translate(a,b);x.scale(q,q);x.lineJoin='round';x.textBaseline='middle';x.textAlign=h;x.font=F(900,p);x.letterSpacing='-2px';x.lineWidth=p*.24;x.strokeStyle=KOY2;x.strokeText(m,0,0);x.fillStyle=f;x.fillText(m,0,0);x.restore()};
function kart(a,b,w,ad,S,e,vr=MER,p=44,p2=30){if(e<=0)return;grup(a,b,0,e,()=>{const h=p+34+S.length*(p2+6);rr(-w/2+5,-h/2+7,w,h,16,golge);rr(-w/2,-h/2,w,h,16,LAC);rr(-w/2,-h/2,11,h,[16,0,0,16],vr);met(ad,-w/2+28,-h/2+14+p/2,p,KREM,900,'left');S.forEach((m,i)=>{x.font=`italic 600 ${p2}px "Inter Display","Inter"`;x.fillStyle=HAR;x.textBaseline='middle';x.fillText(m,-w/2+28,-h/2+p+22+p2/2+i*(p2+6));x.textBaseline='alphabetic'})})}
const yildiz=(a,b,r,f,u=0,s,lw)=>{const P=[];for(let i=0;i<10;i++){const q=u-1.5708+i*.62832,R=i%2?r*.46:r;P.push([a+Math.cos(q)*R,b+Math.sin(q)*R])}x.lineJoin='round';po(P,f,s,lw);x.lineJoin='miter'};
// ---------- gerçek futbol topu: kesik yirmi yüzlü, 3B döner. ry kendi ekseninde, rx öne eğim, rz ekranda
const IKO=(()=>{const f=(1+Math.sqrt(5))/2,V=[];for(const a of[-1,1])for(const b of[-f,f]){V.push([0,a,b],[a,b,0],[b,0,a])}const n=Math.hypot(1,f),N=V.map(v=>v.map(q=>q/n)),K=[],E_=[],nk=v=>{const l=Math.hypot(...v);return v.map(q=>q/l)};
 N.forEach((v,i)=>{const ko=N.map((w,j)=>[w,j]).filter(([w,j])=>j!=i&&Math.hypot(v[0]-w[0],v[1]-w[1],v[2]-w[2])<1.1);const u=nk(ko[0][0].map((q,k)=>q-v[k]*(ko[0][0][0]*v[0]+ko[0][0][1]*v[1]+ko[0][0][2]*v[2]))),z=[v[1]*u[2]-v[2]*u[1],v[2]*u[0]-v[0]*u[2],v[0]*u[1]-v[1]*u[0]],d=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];ko.sort((a,b)=>Math.atan2(d(a[0],z),d(a[0],u))-Math.atan2(d(b[0],z),d(b[0],u)));
  const p=w=>nk(v.map((q,k)=>q+(w[k]-q)/3));K.push([v,ko.map(o=>p(o[0]))]);for(const[w,j]of ko)if(j>i)E_.push([p(w),nk(w.map((q,k)=>q+(v[k]-q)/3))])});return{K,E:E_}})();
function top_(a,b,r,ry,rx=.35,rz=0,altin=0){const D=v=>{let[p,q,s]=v,c1=Math.cos(ry),s1=Math.sin(ry);[p,s]=[p*c1+s*s1,-p*s1+s*c1];const c2=Math.cos(rx),s2=Math.sin(rx);[q,s]=[q*c2-s*s2,q*s2+s*c2];const c3=Math.cos(rz),s3=Math.sin(rz);return[(p*c3-q*s3)*r,(p*s3+q*c3)*r,s]};
 x.save();x.translate(a,b);da(0,0,r+Math.max(2.5,r*.03),altin?'#6B3E06':KOY2);const g0=x.createRadialGradient(-r*.35,-r*.4,r*.05,0,0,r*1.05);if(altin){g0.addColorStop(0,'#FFF3B8');g0.addColorStop(.35,'#FFD257');g0.addColorStop(.75,'#EFA11E');g0.addColorStop(1,'#A9640A')}else{g0.addColorStop(0,'#fff');g0.addColorStop(.6,'#F1EEF8');g0.addColorStop(1,'#A79FC4')}da(0,0,r,g0);
 x.beginPath();x.arc(0,0,r,0,7);x.clip();x.strokeStyle=altin?'#9A5B08':'#3A3358';x.lineWidth=Math.max(1.6,r*.028);x.lineCap='round';
 for(const[p,q]of IKO.E){const A=D(p),B=D(q);if(A[2]+B[2]<.05)continue;const m=[(A[0]+B[0])/2,(A[1]+B[1])/2];x.beginPath();x.moveTo(A[0],A[1]);x.quadraticCurveTo(m[0]*1.05,m[1]*1.05,B[0],B[1]);x.stroke()}
 for(const[v,P]of IKO.K){if(D(v)[2]<-.2)continue;const Q=P.map(D);if(Q.some(q=>q[2]<-.08))continue;x.lineJoin='round';po(Q,altin?'#B8730F':'#261D49',altin?'#9A5B08':'#261D49',Math.max(1.6,r*.03))}
 x.lineCap='butt';x.lineJoin='miter';const g=x.createRadialGradient(-r*.4,-r*.45,r*.02,-r*.4,-r*.45,r*.5);g.addColorStop(0,'rgba(255,255,255,.6)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(-r,-r,2*r,2*r);x.restore()}
// ödül: kaide üstünde altın top. (0,0) elin tuttuğu yer
const odul=(a,b,s,t,r=0)=>grup(a,b,r,s,()=>{rr(-20,8,40,22,5,'#2A1C5E');rr(-20,8,40,6,3,'#4A379A');po([[-9,8],[9,8],[5,-26],[-5,-26]],'#E79A1C');po([[-9,8],[-2,8],[-2,-26],[-5,-26]],'#FFD866');top_(0,-46,24,t*1.4,.4,0,1)});
// tek renk silüet, ışık kenarlı
const SC=document.createElement('canvas');SC.width=520;SC.height=620;
function siluet(px,py,boy,o,f=KOY2,kenar=HAR){const ana=x,g=SC.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,520,620);x=g;Fc(260,590,boy,{...o,golge:false});g.globalCompositeOperation='source-in';const s=(k,dx,dy)=>{g.fillStyle=k;g.fillRect(0,0,520,620);ana.drawImage(SC,px-260+dx,py-590+dy)};if(kenar)for(const[u,v]of[[-3,0],[3,0],[0,-3],[-2,-2],[2,-2]])s(kenar,u,v);s(f,0,0);g.globalCompositeOperation='source-over';x=ana}
const RON={ten:'#D9A077',sac:'#2B1A1E',ust:'#F7F0E2',serit:'#1B1440',alt:'#241A55',kol:'uzun',altBoy:'uzun',ayakkabi:'#120C30'};
const FOR={ten:'#EDBE97',sac:'#3A241E',ust:'#E1202C',serit:'#FFFFFF',alt:'#FFFFFF',kol:'kisa',altBoy:'kisa',corap:'#E1202C',ayakkabi:'#FFC94A',yazi:'TÜRKİYE',yaziP:23,yaziH:130};
// ---------- Dubai gecesi
const KZ=['#FFC94A','#FF6B7F','#FFFFFF','#66D9D0','#B79BFF'];
const kam=egri([[0,0],[G2-.05,0],[G2+.45,1],[G3-.05,1],[G3+.5,2]]);
function palmiye(a,b,s,t){x.save();x.translate(a,b);x.scale(s,s);x.strokeStyle='#170E3C';x.lineCap='round';x.lineWidth=15;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(-10,-120,10,-236);x.stroke();const v=Math.sin(t*1.1+a)*.05;x.fillStyle='#170E3C';for(let i=0;i<9;i++){const u=-3.5+i*.48+v,L=118;x.beginPath();x.moveTo(10,-236);const ex=10+Math.cos(u)*L,ey=-236+Math.sin(u)*L*.6+34,mx=10+Math.cos(u)*L*.55,my=-236+Math.sin(u)*L*.75-30;x.quadraticCurveTo(mx,my,ex,ey);x.quadraticCurveTo(mx,my+30,10,-228);x.fill()}x.restore()}
function gece(t,k){x.fillStyle=lg(0,340,0,790,[0,'#170F45'],[.45,'#3B1F78'],[.8,'#9A3B8E'],[1,'#F0846A']);x.fillRect(0,0,W,1000);
 for(let i=0;i<46;i++){x.globalAlpha=.35+.5*Math.abs(Math.sin(t*(1+rnd(i))+i));da(((rnd(i)*1180-k*40)%1180+1180)%1180-40,385+rnd(i+60)*170,1.5+rnd(i+9)*2,'#fff')}x.globalAlpha=1;
 const q=i=>-k*230+i;const S1='#4A2780',S2='#2C1761';
 for(let i=0;i<34;i++){const h=60+rnd(i+3)*130;di(-60+i*62-k*150,770-h,56,h+20,S1)}
 for(const d of[700,2000-330]){const a=q(d);for(const[w,y]of[[74,640],[54,560],[36,490],[20,440],[8,396]])di(a-w/2,y,w,780-y,S2);}
 {const a=q(255);x.fillStyle=S2;x.beginPath();x.moveTo(a-6,480);x.quadraticCurveTo(a+120,610,a+90,780);x.lineTo(a-6,780);x.fill();di(a-10,450,7,330,S2)}
 for(let i=0;i<20;i++){const h=40+rnd(i+31)*100;di(-60+i*110-k*230,775-h,84,h+10,S2)}
 for(let i=0;i<90;i++){x.globalAlpha=.3+.5*rnd(i+5);di(-40+rnd(i)*1900-k*230,650+rnd(i+77)*115,5,7,'#FFD98A')}x.globalAlpha=1;
 for(const[a,s]of[[40,1.35],[1050,1.3],[1500,1.4],[2150,1.35]])palmiye(a-k*560,785,s,t);
 di(0,778,W,8,HAR);x.fillStyle=lg(0,786,0,880,[0,'#3A2280'],[1,'#1B1147']);x.fillRect(0,786,W,220);
 for(let i=0;i<24;i++){const a=((i*96-k*SA)%2304+2304)%2304-200;da(a,782,6.5,i%2?'#FFF3C4':'#FFB43C')}}
const huzme=(ax,ay,bx,by,w,o)=>{if(o<=0)return;const g=x.createLinearGradient(ax,ay,bx,by);g.addColorStop(0,`rgba(255,244,205,${.75*o})`);g.addColorStop(1,`rgba(255,244,205,${.14*o})`);po([[ax-14,ay],[ax+14,ay],[bx+w,by],[bx-w,by]],g);x.beginPath();x.ellipse(bx,by,w,w*.17,0,0,7);x.fillStyle=`rgba(255,240,190,${.45*o})`;x.fill()};
const konfeti=(t,a0,n=40)=>{for(let i=0;i<n;i++){const z=t-a0-rnd(i+40)*.5;if(z<0)continue;const a=30+rnd(i)*1020,b=385+z*(170+rnd(i+9)*170);if(b<835)grup(a+Math.sin(z*4+i)*22,b,z*5+i,1,()=>di(-9,-5,18,10*Math.abs(Math.cos(z*6+i))+2,KZ[i%5]))}};
// ---------- 0: kanca
function kanca(t){const bx=835,by=618,r=214;x.save();x.translate(bx,by);x.rotate(t*.12);for(let i=0;i<14;i++){x.rotate(6.2832/14);po([[0,0],[1500,-138],[1500,138]],'rgba(255,214,110,.13)')}x.restore();isik(bx,by,400,'255,222,130',.75);
 top_(bx,by,r,.3+t*.75,.32,.1,1);konfeti(t+2.2,0,26);
 const go=eio((t-.05)/.3),v=Math.sin(t*7)*.05,b=1+.12*Math.max(0,son_(t-VE,10,4))+.12*Math.max(0,son_(t-TK,10,4));
 siluet(958,YR,322,{gor:'on',sacTur:'kisa',altBoy:'kisa',kolA:[.22,.12],kolU:[.22,.12],egim:Math.sin(t*2.6)*.015},'#160D3B','#FFF3C4');
 kontur('?',958,690+Math.sin(t*4)*4,150,HAR,b,'center');
 Fc(708,YR,340,{...RON,gor:'yan',yon:1,egim:.03+.03*go,bas:-.03,kolA:[mix(1.0,1.42,go)+v,mix(1.3,1.62,go)+v],kolU:[.12,.5],elTurA:'acik',bacA:[.16,.04],bacU:[-.14,-.2]});
 const s=1+.015*Math.sin(t*5),p=82;kontur('RONALDO',58,452,104,HAR,s);
 {const e=1+.12*Math.max(0,son_(t-TK,10,5)),w=enYaz("BİR TÜRK'ÜN",p)+36;grup(62+w/2,560,-.015,e,()=>{rr(-w/2+6,-50+8,w,100,16,golge);rr(-w/2,-50,w,100,16,MER);met("BİR TÜRK'ÜN",0,5,p,KREM)})}
 kontur('ADINI VERDİ!',58,666,p,KREM,s*(1+.08*Math.max(0,son_(t-VE,10,5))));
 kart(296,784,476,'Cristiano Ronaldo',['Dünya futbolunun efsanesi'],1,HAR,42,30)}
// ---------- 1: kramponlar direğe asılır
function krampon(f,f2){x.fillStyle='#F5F0FF';for(const a of[-50,-26,30,52,74])po([[a-6,34],[a+6,34],[a+4,49],[a-4,49]],'#D9D2EE');x.fillStyle=f;x.fill(new Path2D('M-66 -40 C-46 -30 -26 -30 -10 -42 C4 -22 36 -8 70 -2 C98 4 102 24 94 34 L-62 34 C-74 20 -74 -16 -66 -40 Z'));x.fillStyle=f2;x.fill(new Path2D('M-70 18 L98 18 C99 26 97 32 94 34 L-62 34 C-67 30 -69 24 -70 18 Z'));x.lineCap='round';for(let i=0;i<4;i++)ciz(2+i*13,-24+i*7,14+i*13,-34+i*8,5,'#fff');x.lineCap='butt';po([[-52,8],[-36,-18],[-24,-18],[-40,8]],f2)}
function cift(a,b,t,t0,f,f2){const l=t-t0;if(l<-.22)return;const d=ei((l+.22)/.22),y=mix(-260,0,d),sw=son_(l,6,1.5)*.28+Math.sin(t*1.6+a)*.02;x.save();x.translate(a,b+y);x.rotate(sw);
 x.strokeStyle='#fff';x.lineWidth=5;x.lineCap='round';for(const[u,v]of[[-34,72],[34,104]]){x.beginPath();x.moveTo(0,-9);x.quadraticCurveTo(u*.2,40,u,v);x.stroke()}x.lineCap='butt';
 grup(-38,112,-.42+sw*.6,.94,()=>krampon(f,f2));grup(40,142,.24-sw*.5,.98,()=>krampon(f,f2));x.restore()}
function kale(t){const L=360,R=1030,T=446,k=eio((t-BIR+.1)/.5);isik(690,600,430,'255,232,180',.55*(1-k*.5));
 x.strokeStyle='rgba(255,255,255,.28)';x.lineWidth=3;x.beginPath();for(let a=L+40;a<R;a+=42){x.moveTo(a,T);x.lineTo(mix(a,695,.08),800)}for(let b=T+38;b<805;b+=38){x.moveTo(L,b);x.lineTo(R,b)}x.stroke();
 x.lineCap='round';ciz(L,T,L,YR-6,20,'#F4F0FF');ciz(R,T,R,YR-6,20,'#F4F0FF');ciz(L,T,R,T,20,'#fff');x.lineCap='butt';
 {const l=t-G2-.3;if(l>0&&l<2.6){const u=cl(l/.4),d=l-.4,bx=d<0?mix(150,790,u):790+d*170,by=d<0?mix(800,560,eo(u)):Math.min(812,560+d*d*1500);x.save();x.beginPath();x.rect(0,300,1300,560);x.clip();top_(bx,d>.41?812-Math.abs(son_(d-.41,8,3))*50:by,34,l*6,.4,0,0);x.restore()}}
 x.save();x.beginPath();x.rect(-300,370,1700,500);x.clip();cift(532,T,t,BEN,'#E8372F','#8E1626');cift(858,T,t,MES,'#3E9BEA','#1B5AA8');x.restore();
 etiket('RONALDO',532,690,asma((t-BEN-.05)/.26,.9),HAR,LAC,42);
 const e=asma((t-MES-.05)/.26,.9);etiket('MESSİ',858,690,e,HAR,LAC,42);if(e>0)etiket('Arjantinli yıldız',858,741,e*.999,LAC,KREM,26);
 etiket('FUTBOLU BIRAKACAKLAR',695,806,asma((t-BIR+.05)/.28,.9),MER,KREM,46);
 // konuşan Ronaldo ve mikrofon
 const j=eio((t-BEN+.15)/.25)*(1-eio((t-MES+.1)/.3)),m=eio((t-MES+.05)/.3),z=[170,YR-262];ciz(262,YR-4,262,YR-276,8,'#B9A8F0');x.beginPath();x.ellipse(262,YR-3,40,8,0,0,7);x.fillStyle='#8C78D0';x.fill();grup(252,YR-290,-.5,1,()=>{rr(-9,-4,18,34,7,'#7C68C8');da(0,-10,15,'#E9E4FF');da(-4,-14,5,'#fff')});
 Fc(150,YR,364,{...RON,gor:'yan',yon:1,egim:.04+Math.sin(t*3)*.012,bas:Math.sin(t*6)*.03,kolU:[mix(.2,1.35,m),mix(.6,1.75,m)],elTurU:'acik',elTurA:'acik',elA:j>0?[z[0]+18,z[1]+18,j]:null,bacA:[.12,.03],bacU:[-.1,-.16]})}
// ---------- 2: dört silüet, biri açılır
const YX=[146,404,662,920];
function kaide(a,b,w,h,isikli){rr(a-w/2+7,b+7,w,h,8,golge);di(a-w/2,b,w,h,isikli?'#E79A1C':'#4B3599');di(a-w/2,b,w,10,isikli?'#FFE58F':'#7A62D0')}
function siralar(t){const ac=eio((t-ARD+.06)/.16),kay=eio((t-ARD+.02)/.45),odak=egri([[LIS-.1,920],[mix(LIS,REA,.55),146],[REA+.05,404]])(t);
 const od=t<LIS-.1?0:1,ax=mix(404,292,kay);
 if(ac>0){isik(ax,640,430,'255,228,150',.8*ac);x.save();x.translate(ax,620);x.rotate(t*.15);for(let i=0;i<12;i++){x.rotate(6.2832/12);po([[0,0],[1500,-120],[1500,120]],`rgba(255,220,130,${.14*ac})`)}x.restore()}
 YX.forEach((a,i)=>{const e=asma((t-G3-.12-i*.12)/.36,.7),bi=i==1,ck=bi?0:kay;const y=mix(YR+360,0,cl(e))+ck*430;if(t<G3+.05||y>400)return;const X_=bi?ax:a;
  const uz=Math.abs(odak-a),ya=od?cl(1-uz/140):.0;if(!bi||ac<1)huzme(X_,350,X_,YAK+y,88,bi?ya*(1-ac):ya*(1-kay));
  x.save();x.beginPath();x.rect(0,300,W,YR-300);x.clip();kaide(X_,YAK+y,bi?mix(172,214,kay):172,60,bi&&ac>.5);
  if(!bi||ac<1){const q=bi?1-ac:1,by=YAK+y;siluet(X_,by,282,{gor:'on',altBoy:'kisa',kolA:[.2,.1],kolU:[.2,.1],sacTur:'kisa',egim:Math.sin(t*2.2+i*1.7)*.014},rk('#160D3B','#33227A',ya*.5),'#FFE9A8');
   const s_=eio((t-YIL+.08-i*.05)/.2);if(s_>0){const u=by-326;yildiz(X_,u,40*asma(s_,1.4)*(1+.08*Math.sin(t*6+i)),HAR,Math.sin(t*2+i)*.15,'#8A4B06',4)}
   kontur('?',X_,by-150,104*q+1,HAR,1+.08*Math.sin(t*5+i),'center')}
  x.restore()});
 if(ac>0){const l=t-ARD,kal=eio((t-VAR+.12)/.26),B=mix(282,338,kay),zp=Math.max(0,Math.sin(cl((t-VAR+.05)/.42)*3.1416))*24,ex=B*.30,ey=mix(YAK-B*.52,YAK-B*.93-zp,kal);x.globalAlpha=cl(ac*1.5);
  Fc(ax,YAK,B,{...FOR,gor:'on',egim:Math.sin(t*2.4)*.015,zipla:zp,elA:[ax+ex,ey,1],elU:[ax-ex,ey,1],elTur:'tut',bas:Math.sin(t*3)*.03,once:H=>{odul(H.elA[0],H.elA[1],1.02,t,.1);odul(H.elU[0],H.elU[1],1.02,t+1,-.1)}});x.globalAlpha=1;
  if(l<.45&&l>0){const k=l/.45;x.globalAlpha=1-k;for(let i=0;i<14;i++){const u=i*.4488,r0=mix(60,230,eo(k));ciz(ax+Math.cos(u)*r0,640+Math.sin(u)*r0,ax+Math.cos(u)*(r0+60),640+Math.sin(u)*(r0+60),10,HAR)}x.globalAlpha=1}
  konfeti(t,ARD,44);
  const e1=asma((l+.02)/.26,.9),e2=asma((t-kb('s4',4)+.04)/.26,.9);if(e1>0)grup(770,476,-.012,e1,()=>kontur('ARDA',0,0,150,KREM,1,'center'));
  if(e2>0)grup(770,614,-.012,e2,()=>{const w=enYaz('GÜLER!',132)+52;rr(-w/2+7,-73+9,w,146,20,golge);rr(-w/2,-73,w,146,20,MER);met('GÜLER!',0,7,132,KREM)});
  kart(770,766,500,'Arda Güler',["Real Madrid'in 21 yaşındaki","milli futbolcusu"],asma((l-.34)/.26,.8),HAR,38,30)}}
// ---------- 3: arkadaşın telefonu
function arkadas(t){x.fillStyle=lg(0,340,0,860,[0,'#0E6E74'],[1,'#1FB0A0']);x.fillRect(0,0,W,1000);isik(760,600,520,'255,244,200',.45);
 di(0,790,W,230,'#0B4A55');di(0,790,W,7,'#58D3C4');
 // duvarda altın top afişi
 grup(136,590,-.05,1,()=>{rr(-72,-88,144,176,10,'#0B4A55');rr(-64,-80,128,160,6,'#FFF0C8');top_(0,-6,46,t*.6,.4,0,1);rr(-36,52,72,12,4,MER)});
 // telefon
 const tx=790,ty=628,tw=420,th=462;rr(tx-tw/2+10,ty-th/2+12,tw,th,40,golge);rr(tx-tw/2,ty-th/2,tw,th,40,'#14102E');rr(tx-tw/2+14,ty-th/2+14,tw-28,th-28,28,'#EFEAF7');rr(tx-tw/2+14,ty-th/2+14,tw-28,72,[28,28,0,0],LAC);da(tx-150,ty-181,24,HAR);da(tx-150,ty-188,9,LAC);x.beginPath();x.arc(tx-150,ty-163,15,3.14,0);x.fillStyle=LAC;x.fill();met('Arkadaşın',tx-112,ty-179,36,KREM,900,'left');
 const bal=(m,y,sol,e,p=36)=>{if(e<=0)return;const w=enYaz(m,p)+44,X_=sol?tx-180+w/2:tx+180-w/2;grup(X_,y,0,e,()=>{po(sol?[[-w/2+4,8],[-w/2+30,30],[-w/2-10,42]]:[[w/2-4,8],[w/2-30,30],[w/2+10,42]],sol?'#fff':'#29B06B');rr(-w/2,-36,w,72,22,sol?'#fff':'#29B06B');met(m,0,3,p,sol?LAC:'#fff')})};
 bal('Arda mı? Abartma!',ty-92,1,asma((t-KUC+.05)/.24,.8),35);bal('Ronaldo bile saydı!',ty+8,0,asma((t-ARK+.02)/.24,.8),35);
 {const e=asma((t-NE+.1)/.24,.9);if(e>0)grup(tx-104,ty+112,0,e,()=>{po([[-70,8],[-46,32],[-86,44]],'#fff');rr(-76,-38,152,76,26,'#fff');for(let i=0;i<3;i++)da(-38+i*38,-Math.max(0,Math.sin(t*9-i*.9))*13+4,11,MER)})}
 // arkadaş: telefona bakar, sonra eli başına gider
 const s=eio((t-ARK-.25)/.35),q=eio((t-NE+.05)/.3),B=344,px=318;
 const f=Fc(px,YR,B,{gor:'yan',yon:1,ten:'#D9A077',sac:'#2B1A1E',ust:'#FF8A3D',serit:'#C95A16',alt:'#2B2A5E',kol:'kisa',ayakkabi:'#fff',egim:mix(.06,-.05,s),bas:mix(.16,-.05,s)+Math.sin(t*5)*.02*q,elU:[px+92,YR-B*.66,1],elTurU:'tut',elA:[px+mix(24,22,s),mix(YR-B*.47,YR-B*.955,s),1,1],elTurA:s>.5?'acik':'rahat',bacA:[.12,.02],bacU:[-.1,-.16]});
 grup(f.elU[0]+4,f.elU[1]-18,.28,1,()=>{rr(-17,-32,34,62,7,'#14102E');rr(-13,-27,26,50,4,'#BDEBFF')});
 top_(150,YR-34,34,t*.8,.4,0,0);
 etiket('ŞİMDİ NE DİYECEK?',314,440,asma((t-kb('s5',3)+.05)/.26,.9),HAR,LAC,44,-.01)}
function gecis(t){const l=(t-G5)/.6;if(l<=0)return;if(l>=1)return arkadas(t);const R=560,a=mix(-R-40,1080+R*2,l*.55+eio(l)*.45);x.save();x.beginPath();x.rect(0,0,Math.max(0,a),1000);x.clip();arkadas(t);x.restore();top_(a,620,R,a/R,.2,0,1)}
function kapanis(t){const l=t-G6;if(l<=0)return;x.save();x.beginPath();x.arc(850,620,eio(l/.38)*1250,0,7);x.clip();x.fillStyle=lg(0,340,0,900,[0,'#1C1446'],[1,'#6A2A8C']);x.fillRect(0,0,W,1000);x.save();x.translate(850,610);x.rotate(t*.1);for(let i=0;i<14;i++){x.rotate(6.2832/14);po([[0,0],[1300,-120],[1300,120]],'rgba(255,214,110,.13)')}x.restore();
 top_(852,625-Math.abs(son_(l-.28,6,2.2))*60,172*Math.max(.05,asma((l+.1)/.32,.9)),t*1.3,.32,0,1);
 const e=asma((l-.1)/.26,.8);if(e>0)grup(350,622,-.012,e,()=>{met('Takip et',-4,-64,140,KREM);rr(-292,40,584,108,20,MER);met('@sabahabertr',0,97,72,KREM)});x.restore()}
function sahne(t){if(t<G5+.62){const k=kam(t);gece(t,k);[kanca,kale,siralar].forEach((f,n)=>{const a=(n-k)*SA;if(Math.abs(a)<1150){x.save();x.translate(a,0);f(t);x.restore()}});
  const q=x.createRadialGradient(540,620,430,540,620,850);q.addColorStop(0,'rgba(10,5,35,0)');q.addColorStop(1,'rgba(10,5,35,.4)');x.fillStyle=q;x.fillRect(0,0,1080,990)}
 gecis(t);kapanis(t)}
var SAHNE={kategori:'SPOR',kaynak:'AA, TRT Haber, NTV',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'turuncu',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','saskin'],[TK-.05,'anlat','saskin'],[G2+.15,'dinlen','anlat'],[BIR-.15,'gogus','ciddi'],[G3+.15,'dinlen','merak'],[YIL-.1,'yukari','yukari'],[LIS-.05,'dinlen','merak'],[ARD-.05,'ikiEl','gulus'],[G5+.1,'dinlen','sicak'],[NE-.15,'anlatSol','merak'],[G6-.05,'dinlen','sicak'],[kb('s6',0)+.05,'onay','gulus']])};
