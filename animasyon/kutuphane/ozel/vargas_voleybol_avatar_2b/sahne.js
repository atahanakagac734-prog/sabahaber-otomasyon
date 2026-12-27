// Vargas dünyanın en iyisi (27 Aralık 2026, akşam), avatarlı bölünmüş ekranın üst yarısı. Dev voleybol topu sahneleri bağlar.
// Figürler FIGUR (animasyon/2b/insan.js). Olaylar kelimeye bağlı. İkinci isim s4'ten önce görünmez.
LAC='#0D3344';KREM='#FFF7E8';MER='#E3262E';HAR='#FFC62E';TUR='#1C8C98';
const KOY2='#08222E',golge='rgba(5,25,35,.35)',YR=846,SA=1180;
const Fc=FIGUR.ciz,Fg=FIGUR.gec,DU=FIGUR.DUR;
const FT={ust:'#E3262E',serit:'#FFFFFF',alt:'#B5161F',kol:'kisa',altBoy:'kisa',ayakkabi:'#FFFFFF',corap:'#FFFFFF',sacTur:'topuz',yazi:'TÜRKİYE',yaziP:22,yaziH:130};
const FV={...FT,ten:'#B9794F',sac:'#23161B'},FZ={...FT,ten:'#E9B58E',sac:'#4A2C22'},FR={...FT,yazi:'',ten:'#D9A077',sac:'#2B1A1E',ust:'#FFD43B',serit:'#1E8A4C',alt:'#1E8A4C',ayakkabi:'#F4F4F4'};
const G2=kb('s2',0)-.3,G3=kb('s3',0)-.35,G4=kb('s4',0)-.35,G5=kb('s5',0)-.4,G6=kb('s6',0)-.3;
const VA=kb('s1',3)-.04,PE=kb('s1',4),IK=kb('s1',5),VW=kb('s2',1),AC=kb('s2',2),BR=kb('s3',1)+.05,TM=kb('s3',2),OT=kb('s3',3),SY=kb('s3',4),BZ=kb('s4',2),ZE=kb('s4',3),GU=kb('s4',4),SU=kb('s5',1),KI=kb('s5',4);
const E=(...K)=>egri(K),enYaz=(m,p)=>{x.font=F(900,p);return x.measureText(m).width};
const etiket=(m,a,b,e,f=HAR,y=LAC,p=48,r=0)=>{if(e<=0)return;const w=enYaz(m,p)+44;grup(a,b,r,e,()=>{rr(-w/2+5,-p*.68+7,w,p*1.36,14,golge);rr(-w/2,-p*.68,w,p*1.36,14,f);met(m,0,3,p,y)})};
const kontur=(m,a,b,p,f,q=1,h='left')=>{x.save();x.translate(a,b);x.scale(q,q);x.lineJoin='round';x.textBaseline='middle';x.textAlign=h;x.font=F(900,p);x.letterSpacing='-2px';x.lineWidth=p*.22;x.strokeStyle=KOY2;x.strokeText(m,0,0);x.fillStyle=f;x.fillText(m,0,0);x.restore()};
function kart(a,b,w,ad,S,e,vr=MER,p=38){if(e<=0)return;grup(a,b,0,e,()=>{const h=64+S.length*34;rr(-w/2+5,-h/2+7,w,h,16,golge);rr(-w/2,-h/2,w,h,16,LAC);rr(-w/2,-h/2,11,h,[16,0,0,16],vr);met(ad,-w/2+26,-h/2+33,p,KREM,900,'left');S.forEach((m,i)=>{x.font='italic 600 27px "Inter Display","Inter"';x.fillStyle=HAR;x.textBaseline='middle';x.fillText(m,-w/2+26,-h/2+73+i*32);x.textBaseline='alphabetic'})})}
// önden görünüşte topuz (insan.js bunu sadece yandan çizer)
const topuz=sac=>H=>da(H.bas[0],H.tepe+2*H.s,19*H.s,sac);
const on=o=>({...o,gor:'on',arka:topuz(o.sac)});
// ---------- voleybol topu: üç yönlü kıvrık paneller
function topu(a,b,r,u=0){x.save();x.translate(a,b);da(0,0,r+Math.max(2.5,r*.04),KOY2);da(0,0,r,'#FFFFFF');x.beginPath();x.arc(0,0,r,0,7);x.clip();x.save();x.rotate(u);
 const kol=(q,a0)=>{const v=a0+q*.95-.2;return[Math.cos(v)*q*r*1.04,Math.sin(v)*q*r*1.04]},lw=Math.max(1.6,r*.045);
 for(let i=0;i<3;i++){const a0=i*2.0944,a1=a0+2.0944;x.save();x.beginPath();x.moveTo(0,0);for(let j=1;j<=12;j++)x.lineTo(...kol(j/12,a0));x.arc(0,0,r*1.04,a0+.75,a1+.75);for(let j=11;j>=0;j--)x.lineTo(...kol(j/12,a1));x.closePath();x.clip();
  const n=[Math.cos(a0+.35+1.571),Math.sin(a0+.35+1.571)],serit=(d0,d1,f)=>{x.beginPath();for(let j=-3;j<=14;j++){const p=kol(j/12,a0);x.lineTo(p[0]+n[0]*d0*r,p[1]+n[1]*d0*r)}for(let j=14;j>=-3;j--){const p=kol(j/12,a0);x.lineTo(p[0]+n[0]*d1*r,p[1]+n[1]*d1*r)}x.closePath();x.fillStyle=f;x.fill();x.strokeStyle='#143E66';x.lineWidth=lw;x.stroke()};
  serit(-.3,.36,'#2F7FE0');serit(.36,.7,'#FFD02E');serit(.7,1.9,'#FFFFFF');x.restore();
  x.beginPath();x.moveTo(0,0);for(let j=1;j<=12;j++)x.lineTo(...kol(j/12,a0));x.strokeStyle='#143E66';x.lineWidth=lw*1.3;x.stroke()}
 x.restore();const g=x.createRadialGradient(-r*.35,-r*.4,r*.1,0,0,r*1.05);g.addColorStop(0,'rgba(255,255,255,.35)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(5,20,50,.38)');x.fillStyle=g;x.fillRect(-r,-r,2*r,2*r);x.restore()}
const iz=(P,r)=>{P.forEach((p,i)=>{x.globalAlpha=.10+.12*i/P.length;da(p[0],p[1],r*(.55+.4*i/P.length),'#fff')});x.globalAlpha=1};
// file: yakın direk (a, YR), uzak direk (a-g, 800)
function file(a,g,T,sal=0){const h=104,d=26,P=(u,v)=>[a-g*u+Math.sin(v*3)*sal*14*Math.sin(u*3.14),mix(T,T+d,u)+v*mix(h,h*.86,u)];
 x.lineCap='round';ciz(a-g,T+d-8,a-g,802,10,'#B9C9CF');for(let i=0;i<=12;i++){const u=i/12;x.beginPath();for(let j=0;j<=5;j++)x.lineTo(...P(u,j/5));x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=2.6;x.stroke()}
 for(let j=0;j<=5;j++){x.beginPath();for(let i=0;i<=8;i++)x.lineTo(...P(i/8,j/5));x.strokeStyle=j%5?'rgba(255,255,255,.75)':'#fff';x.lineWidth=j?j==5?6:2.6:15;x.stroke()}
 ciz(a,T-8,a,YR-4,15,'#EAF1F3');ciz(a,YR-150,a,YR-8,24,MER);x.lineCap='butt'}
// ---------- salon
const KZ=['#FFC62E','#FF6B57','#FFFFFF','#7FD4DC','#E3262E'];
const kam=E([0,0],[G2-.05,0],[G2+.45,1],[G3-.05,1],[G3+.45,2],[G4-.05,2],[G4+.5,0]);
function salon(t,k){x.fillStyle=lg(0,340,0,780,[0,'#0F5A6B'],[1,'#1C8C98']);x.fillRect(0,120,W,900);
 for(const[a,q]of[[120,.3],[400,-.2],[680,.2],[960,-.3]]){x.save();x.translate(a,330);x.rotate(q+Math.sin(t*.7+a)*.09);const g=x.createLinearGradient(0,0,0,520);g.addColorStop(0,'rgba(255,250,220,.28)');g.addColorStop(1,'rgba(255,250,220,0)');po([[-14,0],[14,0],[130,540],[-130,540]],g);x.restore()}
 const C=(a,h,s)=>t>a?h*Math.exp(-(t-a)*s):0,cos=C(VA,1,1)+C(OT,1,1.2)+C(GU,1.2,.8);
 for(let r=0;r<4;r++)for(let i=0;i<21;i++){let a=i*62+(r%2)*31-k*(150+r*30);a=((a%1302)+1302)%1302-90;const n=i*5+r*7,b=590+r*48-Math.abs(Math.sin(t*8+n))*cos*20+Math.sin(t*1.5+n)*2,G_=rk('#146F7C',KZ[n%5],.2+.05*r),T_=rk('#126672',['#E9B58E','#B9794F','#8A5638'][n%3],.32+.05*r);
  if(cos>.2&&n%2)for(const d of[-1,1]){x.lineCap='round';ciz(a+d*21,b+30,a+d*27,b+2,9,G_);ciz(a+d*27,b+2,a+d*22,b-20,7,T_);x.lineCap='butt'}di(a-5,b+8,10,14,T_);x.beginPath();x.moveTo(a-8,b+17);x.quadraticCurveTo(a-26,b+20,a-28,b+40);x.lineTo(a-22,b+80);x.lineTo(a+22,b+80);x.lineTo(a+28,b+40);x.quadraticCurveTo(a+26,b+20,a+8,b+17);x.closePath();x.fillStyle=G_;x.fill();x.beginPath();x.ellipse(a,b-2,11.5,15,0,0,7);x.fillStyle=T_;x.fill()}
 di(0,762,W,20,KOY2);di(0,782,W,240,'#0F7F8D');po([[60,800],[1020,800],[1200,1000],[-120,1000]],'#F08A3C');x.lineWidth=7;x.strokeStyle='#fff';x.beginPath();x.moveTo(-120,1000);x.lineTo(60,800);x.lineTo(1020,800);x.lineTo(1200,1000);x.stroke()}
// ---------- 0: kanca. Havada smaç; "Vargas"ta vurur, top kameraya gelir
const HP=[858,476];
function kanca(t){isik(780,560,430,'255,246,205',.65);
 const cek=eio((t-VA+.42)/.26),vur=eio((t-VA+.1)/.12),in_=eio((t-VA-.12)/.3);
 file(1012,120,520,son_(t-VA,14,4));
 const zp=E([0,44],[VA-.05,92],[VA+.12,84],[VA+.45,0])(t),px=E([0,650],[VA,692],[VA+.45,704])(t);
 const a0={egim:-.05,bacA:[.05,-1.15],bacU:[-.32,-1.35],kolA:[2.5,3.9],kolU:[2.2,2.55]},a1={...a0,egim:-.17,kolA:[2.0,4.3],kolU:[2.35,2.6]},b={egim:.2,bacA:[.42,-.35],bacU:[.1,-.8],kolA:[2.75,2.9],kolU:[.6,1.2]};
 let p=Fg(Fg(a0,a1,cek),b,vur);p=Fg(p,{egim:.16,bacA:[.5,-.3],bacU:[.1,-.6],kolA:[.7,1.0],kolU:[.2,.8]},in_);
 Fc(px,YR,304,{...FV,...p,zipla:zp,bas:mix(-.25,0,in_),elTur:'acik',elA:vur>0&&in_<1?[HP[0]-80,HP[1]+8,vur*(1-in_)]:null});
 const s=1+.02*Math.sin(t*5);kontur('DÜNYANIN',66,456,88,KREM,s);kontur('EN İYİSİ',66,556,88,KREM,s);
 {const q=1+.16*Math.max(0,son_(t-VA,10,5)),w=enYaz('VARGAS!',104)+40;grup(62+w/2,672,-.02,q,()=>{rr(-w/2+6,-64+8,w,128,18,golge);rr(-w/2,-64,w,128,18,MER);met('VARGAS!',0,5,104,KREM)})}
 if(t<VA){const l=VA-t;topu(HP[0]+eio(l/1.3)*50,HP[1]-Math.sin(cl(l/1.2)*3.1416)*8,82,t*3)}}
// dev top: vuruştan kameraya, sonra podyumdaki ele iner
const EL1=[728,452];
function devTop(t){const l=t-VA;if(l<0||l>.95)return;if(l<.42){const k=(l/.42)**2.4;topu(mix(HP[0],540,eio(l/.42)),mix(HP[1],620,eio(l/.42)),mix(82,860,k),t*3);
  if(l<.14){x.globalAlpha=1-l/.14;for(let i=0;i<10;i++){const u=i*.628,r0=70+l*300;ciz(HP[0]+Math.cos(u)*r0,HP[1]+Math.sin(u)*r0,HP[0]+Math.cos(u)*(r0+40),HP[1]+Math.sin(u)*(r0+40),9,HAR)}x.globalAlpha=1}}
 else{const k=eo((l-.42)/.5);topu(mix(540,EL1[0],k),mix(620,EL1[1],k),mix(860,36,k),t*3)}}
// ---------- podyum
const P1=[650,716],P2=[386,766];
const basamak=(q,w,n,f,g)=>{const h=YR-q[1];rr(q[0]-w/2+8,q[1]+8,w,h+6,8,golge);di(q[0]-w/2,q[1],w,h,f);di(q[0]-w/2,q[1],w,15,g);met(n,q[0],q[1]+15+(h-15)/2+3,Math.min(96,h*.92),KREM)};
function bayrak(a,b,G,t){const L=G*1.5,n=48,tv=bayrak.c||(()=>{const c_=document.createElement('canvas');c_.width=600;c_.height=400;const g=c_.getContext('2d'),D=(X_,Y_,r,f)=>{g.beginPath();g.arc(X_,Y_,r,0,7);g.fillStyle=f;g.fill()};g.fillStyle='#E30A17';g.fillRect(0,0,600,400);D(200,200,100,'#fff');D(225,200,80,'#E30A17');g.beginPath();for(let i=0;i<5;i++){const u=Math.PI+i*4*Math.PI/5,X_=328+Math.cos(u)*50,Y_=200+Math.sin(u)*50;i?g.lineTo(X_,Y_):g.moveTo(X_,Y_)}g.closePath();g.fillStyle='#fff';g.fill();return bayrak.c=c_})();
 for(let i=0;i<n;i++){const u=i/n,dy=Math.sin(t*3.6-u*6)*10*u;x.drawImage(tv,i*600/n,0,600/n,400,a+u*L,b+dy,L/n+1,G);x.fillStyle=`rgba(40,0,10,${.1+.1*Math.sin(t*3.6-u*6+1.2)*u})`;x.fillRect(a+u*L,b+dy,L/n+(i<n-1?0:1),G)}}
function podyum(t){const d=t>G4-.1;isik(620,560,440,'255,246,205',.7);
 basamak(P2,252,'2','#2A6F9E','#7FC3EA');basamak(P1,268,'1','#D99A12','#FFE07A');
 if(!d){ // kanca: 2 numara boş
  const s=Math.sin(t*3)*.03;Fc(P1[0],P1[1],252,{...on(FV),egim:s,kolU:[2.35,2.7+Math.sin(t*9)*.18],elA:[EL1[0]-6,EL1[1]+30,1],elTur:'acik',zipla:Math.abs(Math.sin((t-VA)*6))*6});
  if(t>VA+.9)topu(EL1[0],EL1[1]-Math.abs(Math.sin((t-VA)*6))*3,36,t*3);
  const e=asma((t-PE+.12)/.28,1.2);if(e>0)grup(P2[0],640,Math.sin(t*5)*.07,e*(1+.18*Math.max(0,son_(t-IK,10,4))),()=>kontur('?',0,0,220,HAR,1,'center'));
  etiket('PEKİ İKİNCİ?',310,436,asma((t-PE+.06)/.26,1),LAC,KREM,60,-.015);
  kart(870,640,308,'Melissa Vargas',['Fenerbahçe ve','Milli Takım oyuncusu'],asma((t-VA-.75)/.26,.8),MER,33);return}
 // cevap
 const be=eo((t-BZ+.1)/.35);if(be>0){x.save();x.globalAlpha=be;ciz(792,mix(300,392,be),1040,mix(300,392,be),8,KOY2);bayrak(802,mix(200,394,be),148,t);x.restore()}
 const sn=t-(ZE-.32),ko=eio(sn/.42),var_=sn>0,x2=mix(60,P2[0],ko),inis=ZE+.1,ck=eio((t-GU+.12)/.22),ay=eio((t-GU-.55)/.3);
 // soru işareti titrer, "Zehra"da patlar
 const q=1-eio((t-ZE+.2)/.16);if(q>0)grup(P2[0],640,Math.sin(t*22)*.08*eio((t-BZ+.3)/.3),q*(1+.12*eio((t-BZ)/.4)),()=>kontur('?',0,0,220,HAR,1,'center'));
 const EY=520,EX=524,v=son_(t-GU-.1,16,6),s=Math.sin(t*2)*.012;
 const se=eio((t-GU-.5)/.3);
 Fc(P1[0],P1[1],252,{...on(FV),egim:s,kolA:[mix(.16,2.4,se),mix(.08,2.8+Math.sin(t*8)*.15,se)],kolU:[.2,.12],elU:ck>0?[EX+7,EY-v*5,ck]:null,elTur:'acik',bas:-.06*var_,zipla:Math.abs(Math.sin((t-GU)*6.5))*8*(t>GU+.1)});
 if(var_){const H={...FZ,sac:FZ.sac};if(t<inis)Fc(x2,mix(YR-20,P2[1],ko),256,{...H,...Fg(DU.sicra,{egim:.12,bacA:[.5,-.5],bacU:[.1,-.6],kolA:[1.6,2.0],kolU:[1.2,1.8]},eio(sn/.4)),zipla:Math.sin(cl(sn/.42)*3.1416)*46,elTur:'acik'});
  else{const c_=eio((t-inis)/.1)*(1-eio((t-inis-.1)/.18));Fc(P2[0],P2[1],256,{...on(H),egim:-s,bacA:[.07+c_*.35,.04-c_*.25],bacU:[.07+c_*.35,.04-c_*.25],kolU:[mix(.5,1.35,se),mix(.4,1.6+Math.sin(t*8+1)*.12,se)],kolA:[.4,.3],elA:ck>0?[EX-7,EY-v*5,ck]:null,elTur:'acik',bas:.06,zipla:Math.abs(Math.sin((t-GU)*6.5+.5))*8*(t>GU+.1)})}}
 {const l=t-GU-.08;if(l>0&&l<.4){const k=l/.4;x.globalAlpha=1-k;for(let i=0;i<12;i++){const u=i*.5236,r0=mix(26,66,eo(k));ciz(EX+Math.cos(u)*r0,EY+Math.sin(u)*r0,EX+Math.cos(u)*(r0+28),EY+Math.sin(u)*(r0+28),8,HAR)}x.globalAlpha=1}
  if(t>ZE)for(let i=0;i<40;i++){const a=60+rnd(i)*960,z=t-ZE-rnd(i+40)*.4;if(z<0)continue;const b=385+z*(190+rnd(i+9)*170);if(b<840)grup(a+Math.sin(z*4+i)*22,b,z*5+i,1,()=>di(-9,-5,18,10*Math.abs(Math.cos(z*6+i))+2,KZ[i%5]))}}
 etiket('ZEHRA GÜNEŞ!',330,442,asma((t-ZE+.04)/.26,1.1),MER,KREM,66,-.012);
 etiket('Milli voleybolcu',192,518,asma((t-GU-.1)/.26,.8),LAC,HAR,28)}
// ---------- 1: liste
function liste(t){isik(420,600,460,'255,246,205',.5);const in_=(1-asma((t-G2-.2)/.45,.6))*-420,sl=son_(t-G2-.6,7,3)*.012;
 grup(400,392+in_,sl,1,()=>{for(const a of[-240,240])ciz(a,-300,a,8,8,KOY2);rr(-340+8,10,680,446,26,golge);rr(-340,0,680,446,26,KREM);rr(-340,0,680,176,[26,26,0,0],LAC);
  met("2026'NIN EN İYİLERİ",0,46,50,HAR);met('KADIN VOLEYBOL',0,46+62,30,'rgba(255,247,232,0)');
  const e=asma((t-VW+.05)/.24,1.2);if(e>0)grup(0,120,-.012,e,()=>{const w=enYaz('Volleyball World',50)+44;rr(-w/2,-37,w,74,12,MER);met('Volleyball World',0,3,50,KREM)});
  const sat_=(y,n,m,f,a,k)=>{const q=eo((t-a)/.22);rr(-312,y,624,116,16,rk('#E7DDC8',f,q));if(q<=0){for(const d of[-40,0,40])da(d,y+58,8,'#B9AE96');return}da(-250,y+58,40,k);met(n,-250,y+62,54,LAC);x.save();x.beginPath();x.rect(-200,y,512,116*q);x.clip();met(m,50,y+62,m[0]=='?'?92:72,KREM);x.restore()};
  sat_(192,'1','VARGAS',MER,AC-.12,HAR);sat_(318,'2','? ? ?','#2A6F9E',AC+.14,'#D5E6EF')});
 const go=eio((t-AC+.15)/.3),s=Math.sin(t*2.4)*.014,tp=[978,YR-172-Math.abs(Math.sin(t*3.2))*8];
 Fc(900,YR,340,{...on(FV),egim:s,kolU:[mix(.16,1.75,go),mix(.08,1.95+Math.sin(t*7)*.08,go)],elA:[tp[0]-8,tp[1]+22,1],elTurU:'acik',elTurA:'tut',bas:-.08*go});topu(tp[0],tp[1],38,.4+Math.sin(t*2)*.2)}
// ---------- 2: Brezilya maçı, 33 top
const YIG=(()=>{const o=[];[7,6,6,5,4,3,2].forEach((n,r)=>{for(let i=0;i<n;i++)o.push([904+(i-(n-1)/2)*36+(r==2?6:0),YR-18-r*31])});return o})();
function mac(t){isik(540,520,430,'255,246,205',.6);const Hx=478,Hy=470,T0=BR,T1=OT+.02;
 const sic=a=>{const l=t-a;return{z:Math.sin(cl((l+.34)/.72)*3.1416),c:eio((l+.62)/.22)*(1-eio((l+.36)/.12)),h:eio((l+.36)/.18),v:eio((l+.06)/.1),i:eio((l-.14)/.24)}};
 const j=t<(T0+T1)/2?sic(T0):sic(T1),px=E([G3,200],[T0-.36,330],[T0,392],[T0+.38,398],[T1-.5,378],[T1,392])(t);
 let p={...FIGUR.yuru((px-200)/34,.7)};p=t>T0-.6?Fg(p,{egim:.05,bacA:[.12,0],bacU:[-.1,-.2],kolA:[.1,.6],kolU:[.2,.7]},eio((t-T0+.6)/.2)):p;
 p=Fg(p,{egim:.3,bacA:[.75,-.45],bacU:[.3,-.75],kolA:[-.7,-.2],kolU:[-.5,0]},j.c);p=Fg(p,{egim:-.14,bacA:[.05,-1.1],bacU:[-.3,-1.3],kolA:[2.1,4.2],kolU:[2.3,2.6]},j.h);p=Fg(p,{egim:.2,bacA:[.4,-.35],bacU:[.1,-.8],kolA:[2.7,2.9],kolU:[.6,1.2]},j.v);p=Fg(p,{egim:.06,bacA:[.14,0],bacU:[-.12,-.22],kolA:[.3,.8],kolU:[.2,.7]},j.i);
 Fc(px,YR,274,{...FV,...p,zipla:j.z*72,elTur:'acik',elA:j.v>0&&j.i<1?[Hx-22,Hy+10,j.v*(1-j.i)]:null});
 // toplar: ilki T0'da, kalanı "tam"dan "33"e; hepsi yığına iner
 const atla=[T0],n=33;for(let i=1;i<n;i++)atla.push(mix(TM-.05,OT+.12,(i-1)/(n-2)));
 let say=0;const uc=[];atla.forEach((a,i)=>{const l=(t-a)/.36,h=YIG[i];if(l<0)return;if(l>=1){say++;const v=son_(t-a-.36,18,9)*10;uc.push([0,h[0],h[1]-Math.max(0,v),i])}else uc.push([1,mix(Hx,h[0],l),mix(Hy,h[1],l*l)-Math.sin(l*3.1416)*(i?88:0),i,l])});
 // rakip blok
 const bl=Math.sin(cl((t-T0+.3)/.7)*3.1416),bk=eio((t-T0-.35)/.3);for(const[a,b,g]of[[735,244,.05],[650,250,0]]){const q=Fg({egim:.05,bacA:[.3,-.15],bacU:[-.05,-.45],kolA:[1.9,2.6],kolU:[1.8,2.4]},{egim:-.02,bacA:[.1,-.2],bacU:[-.1,-.4],kolA:[2.7,3.0],kolU:[2.5,2.85]},eio((t-T0+.35-g)/.2));const r=Fg(q,{egim:.1,bacA:[.12,0],bacU:[-.12,-.2],kolA:[.1,.3],kolU:[.15,.4]},bk);Fc(a,YR,b,{...FR,...r,yon:bk>.5?1:-1,bas:bk*.15,zipla:bl*34,elTur:'acik'})}
 for(const u of uc)if(!u[0])topu(u[1],u[2],18,u[3]*1.7);
 file(566,54,536,son_(t-T0,14,4)*.5);
 if(t<T0&&t>T0-.75)topu(Hx-(T0-t)*60,Hy-Math.sin(cl((T0-t)/.75)*3.1416*.5)*-10-(1-((T0-t)/.75-.5)**2*4)*62,25,t*5);
 for(const u of uc)if(u[0]){iz([.12,.08,.04].map(d=>{const l=Math.max(0,u[4]-d*1.6),h=YIG[u[3]];return[mix(Hx,h[0],l),mix(Hy,h[1],l*l)-Math.sin(l*3.1416)*(u[3]?88:0)]}),18);topu(u[1],u[2],20,t*9+u[3])}
 etiket('BREZİLYA',900,434,asma((t-BR+.02)/.24,1),'#FFD43B','#14603A',50);
 const e=asma((t-BR-.1)/.24,.9);if(e>0)grup(182,494,-.01,e*(1+.16*Math.max(0,son_(t-OT-.35,10,5))),()=>{rr(-122+6,-92+8,244,184,24,golge);rr(-122,-92,244,184,24,MER);met(String(say),0,-20,128,KREM);met('SAYI',0,62,40,HAR)})}
// ---------- 3: takım, soru
function takim(t){x.fillStyle=lg(0,340,0,860,[0,'#7A0F22'],[1,'#C9202C']);x.fillRect(0,120,W,900);di(0,790,W,230,'#5A0B1A');
 const K=[[140,'#E9B58E','#4A2C22',250],[340,'#C98B60','#2B1A1E',262],[540,'#F0C3A0','#7A4A28',256],[740,'#B9794F','#23161B',260],[940,'#DDA57C','#3A2420',252]];
 const sr=cl((t-G5-.3)/Math.max(.4,KI-G5-.2))*4,is=t<KI?sr:4-((t-KI)*5)%8;const od=140+200*Math.abs(is);
 const g=x.createLinearGradient(0,340,0,850);g.addColorStop(0,'rgba(255,240,190,.75)');g.addColorStop(1,'rgba(255,240,190,.12)');po([[od-26,330],[od+26,330],[od+118,850],[od-118,850]],g);x.beginPath();x.ellipse(od,850,120,20,0,0,7);x.fillStyle='rgba(255,240,190,.5)';x.fill();
 K.forEach(([a,ten,sac,B],i)=>{const y=cl(1-Math.abs(od-a)/150),u=eio(y),e=asma((t-G5-.25-i*.06)/.35,.6),z=Math.max(0,Math.sin(t*7))*8*u;Fc(a,YR+(1-e)*0,B,{...on({...FT,ten,sac}),zipla:z,egim:Math.sin(t*2+i)*.012,kolA:[mix(.2,2.45,u),mix(.12,2.85,u)],kolU:[mix(.2,2.45,u),mix(.12,2.85,u)],elTur:u>.4?'acik':'rahat'})});
 {const e=asma((t-SU+.1)/.28,.8);if(e>0)grup(540,450,0,e,()=>{const w=enYaz('EN İYİ SULTAN KİM?',80)+56;rr(-w/2+7,-52+8,w,104,20,golge);rr(-w/2,-52,w,104,20,LAC);met('EN İYİ SULTAN KİM?',0,4,80,HAR)})}
 etiket('Yorumlara yaz',540,536,asma((t-KI-.05)/.26,.9),KREM,MER,38)}
function gecis(t){const l=(t-G5)/.6;if(l<=0)return;if(l>=1)return takim(t);const R=620,a=mix(-R-40,1080+R*1.9,l*.55+eio(l)*.45);x.save();x.beginPath();x.rect(0,0,Math.max(0,a),1000);x.clip();takim(t);x.restore();topu(a,600,R,a/R)}
function kapanis(t){const l=t-G6;if(l<=0)return;x.save();x.beginPath();x.arc(850,620,eio(l/.38)*1250,0,7);x.clip();x.fillStyle=lg(0,340,0,900,[0,'#0D3344'],[1,'#1C8C98']);x.fillRect(0,0,W,1000);x.save();x.translate(850,610);x.rotate(t*.06);for(let i=0;i<14;i++){x.rotate(6.2832/14);po([[0,0],[1300,-120],[1300,120]],'rgba(255,240,190,.10)')}x.restore();
 topu(846,625-Math.abs(son_(l-.28,6,2.2))*60,176*Math.max(.05,asma((l+.1)/.32,.9)),t*1.6);
 const e=asma((l-.1)/.26,.8);if(e>0)grup(352,622,-.012,e,()=>{met('Takip et',-4,-64,142,KREM);rr(-292,40,584,108,20,MER);met('@sabahabertr',0,97,72,KREM)});x.restore()}
function sahne(t){if(t<G5+.62){const ilk=t<VA+.42,k=kam(t);salon(t,k);if(ilk)kanca(t);else[podyum,liste,mac].forEach((f,n)=>{const a=(n-k)*SA;if(Math.abs(a)<1150){x.save();x.translate(a,0);f(t);x.restore()}});devTop(t);
  const q=x.createRadialGradient(540,620,420,540,620,840);q.addColorStop(0,'rgba(5,25,35,0)');q.addColorStop(1,'rgba(5,25,35,.4)');x.fillStyle=q;x.fillRect(0,0,1080,990)}
 gecis(t);kapanis(t)}
// kanca altyazısı iki satır: kapakta kancanın tamamı okunsun
const altyaziA=altyazi;altyazi=t=>{const q=cum('s1');if(t>q.s+.25)return altyaziA(t);const k=q.k;let i=0;while(i<k.length-1&&t>=k[i+1].b-.03)i++;x.save();x.letterSpacing='-1px';x.font=F(900,58);const S=[k.slice(0,4),k.slice(4)],w=S.map(s=>s.reduce((a,z)=>a+x.measureText(z.m).width,0)+(s.length-1)*17),T=Math.max(...w);
 rr(540-T/2-32,924,T+64,138,26,LAC);x.textBaseline='middle';S.forEach((s,j)=>{let a=540-w[j]/2;const y=961+j*64;for(const z of s){const g=x.measureText(z.m).width;if(z===k[i])rr(a-9,y-31,g+18,62,12,MER);x.fillStyle=KREM;x.fillText(z.m,a,y+4);a+=g+17}});x.restore()};
var SAHNE={kategori:'SPOR',kaynak:'AA',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'lacivert',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','saskin'],[PE-.05,'anlat','merak'],[G2+.2,'dinlen','sicak'],[AC-.1,'yukariSol','yukariSol'],[G3+.15,'dinlen','anlat'],[OT-.1,'yukari','saskin'],[G4+.1,'dinlen','sicak'],[ZE-.05,'ikiEl','gulus'],[G5+.1,'dinlen','merak'],[KI-.1,'anlatSol','merak'],[G6-.1,'dinlen','sicak'],[kb('s6',0)+.05,'onay','gulus']])};
