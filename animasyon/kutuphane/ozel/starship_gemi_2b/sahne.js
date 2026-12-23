// Starship gemisi yakalandı (23 Aralık 2026). Birim metre. Kule profilden; kollar derinlikte kapanır. Çatı: animasyon/2b/ortak.js
LAC='#2B1745';MER='#E23D80';HAR='#FFC24A';TUR='#3FA7B5';CEL='#EEE9F2';CGO='#B9B0C9';KOY='#3A2A5C';
const CK='#1D1030',KV=70,GV=60,TUTR=.62,TUTG=12.25,UST=2000;   // KV kol yüksekliği, GV tutulan geminin merkezi
const yay=(q,g)=>q<0?0:-g*Math.exp(-q*3.4)*Math.sin(q*9.5);
const GY=egri([[7,UST],[8.3,1350],[9.1,430],[9.9,122],[11.2,84],[TUTG,GV]]);
const GX=egri([[7,0],[8.9,-3],[9.9,25],[11.3,17],[TUTG,4]]);
const GA=egri([[2.9,-1.571],[6.7,-1.571],[7.5,-1.02],[8.7,-1.0],[8.95,-1.18],[9.75,.1],[10.3,-.03],[11.5,.02],[12.2,0]]);
const KA=egri([[2.82,24],[3.45,UST-37],[7,UST-37],[8.3,1350-35],[9.1,430-34],[9.9,122-38],[11.2,84-40],[TUTG,24],[14.7,24],[15.75,0]]);
function kamera(t){ka=t<1.3?24:KA(t);kx=0;kz=mix(9.6,9,eio((t-9)/2));
 if(t<2.82){kz=mix(8.6,9.3,eio(t/2.9));if(t>.98&&t<1.6)kx=t<1.27?150*ei((t-.98)/.29):-150*(1-eo((t-1.27)/.33))}
 const s=eio((t-14.7)/1.05);kz=mix(kz,5.15,s);kx+=mix(0,26,s)}
const kz0=()=>(kz-5.15)/4;
function alev(g,t,w,L){if(g<=.02)return;const d=(ww,l,f,s)=>{const o=Math.sin(t*37+s)*.6,l2=l*g*(1+.1*Math.sin(t*53+s*2));x.beginPath();x.moveTo(-ww,0);x.bezierCurveTo(-ww*1.3,-l2*.35,-ww*.5+o,-l2*.7,o*1.6,-l2);x.bezierCurveTo(ww*.5+o,-l2*.7,ww*1.3,-l2*.35,ww,0);x.closePath();x.fillStyle=f;x.fill()};
 d(w*1.1,L*1.2,MER,0);d(w*.8,L*.86,HAR,1);d(w*.42,L*.5,'#FFF7E0',2)}
// gemi: taban y=0, boy 52. Sağ yan karın (koyu kaplama)
function gemi(isi=0,ka2='#2A1C47'){const k=isi>0?rk(ka2,'#FF6A3D',isi*.75):ka2;
 for(const i of[-1,0,1])po([[i*2.7-1.3,-1.8],[i*2.7+1.3,-1.8],[i*2.7+.7,.4],[i*2.7-.7,.4]],'#5C4C80');
 const g=()=>{x.beginPath();x.moveTo(-5,0);x.lineTo(-5,34);x.bezierCurveTo(-5,44,-2.6,50,0,52);x.bezierCurveTo(2.6,50,5,44,5,34);x.lineTo(5,0);x.closePath()};
 g();x.fillStyle=CEL;x.fill();x.save();g();x.clip();di(-5,0,2.2,54,'#FFFFFF');di(.6,0,6,54,k);di(-6,0,12,3,'rgba(43,23,69,.28)');for(let i=1;i<7;i++)di(-6,i*5.6,6.6,.3,'rgba(43,23,69,.25)');for(let i=0;i<9;i++)di(.6,2+i*5.4,5,.28,'rgba(255,255,255,.10)');x.restore();
 const f=isi>0?rk('#4A3870','#FF8A4A',isi*.7):'#4A3870';po([[-1.4,2],[4.2,2],[5.6,5],[5.6,11],[1.8,17],[-1.4,15]],f);po([[-.8,37],[3.4,37],[4.6,39.5],[2.6,45.4],[-.4,44]],f);di(-1.4,2,.7,13,'rgba(255,255,255,.25)')}
// dev roket: taban y=0, boy 71
function dev(){for(let i=-2;i<=2;i++)po([[i*1.9-.9,-2],[i*1.9+.9,-2],[i*1.9+.5,.4],[i*1.9-.5,.4]],'#5C4C80');
 di(-5,0,10,66,CEL);di(-5,0,2,66,'#FFFFFF');di(1.4,0,3.6,66,CGO);di(-5,0,10,7,'rgba(43,23,69,.3)');for(let i=1;i<10;i++)di(-5,i*6.6,10,.3,'rgba(43,23,69,.22)');
 di(-1,3,2,20,'#9C92B4');di(-5,66,10,5,KOY);for(let i=0;i<4;i++)po([[-4.4+i*2.3,66.6],[-3.5+i*2.3,66.6],[-2.4+i*2.3,70.4],[-3.3+i*2.3,70.4]],CGO);
 for(const u of[-8.6,2.2]){di(u,58.5,6.4,4.4,KOY);for(let i=0;i<4;i++)for(let j=0;j<2;j++)di(u+.6+i*1.4,59.1+j*1.8,.9,1.2,'#8D80B0')}}
function kule(t){const s='#4B3A78',a=-31,b=-18;for(let y=0;y<126;y+=14){ciz(a,y,b,y+14,1,s);ciz(b,y,a,y+14,1,s);ciz(a,y+14,b,y+14,1.2,s)}di(a-1.2,0,2.6,127,'#5D4A90');di(b-1.4,0,2.6,127,'#372859');po([[a-1,127],[b+1,127],[b-2,131],[a+2,131]],s);di(-25.2,131,1.4,7,s);da(-24.5,139,1.5,Math.sin(t*5)>0?MER:'#7A2A5A')}
// kol: yak=1 bize yakın, -1 uzak. ac: 0 kapalı, 1 açık
function kol(yak,ac,dy){const th=ac*1.12+.05,L=37,ux=L*Math.cos(th),d=L*Math.sin(th),b=1+yak*d*.011,x0=-17,y0=KV+dy-yak*1.1,x1=x0+ux,y1=y0-yak*d*.36;
 const h0=3.1,h1=2.5*b*b,f=yak>0?HAR:'#B97A2E',g=yak>0?'#D9912B':'#8F5A2A';
 po([[x0,y0-h0],[x1,y1-h1],[x1+1.6*b,y1],[x1,y1+h1],[x0,y0+h0]],f);po([[x0,y0-h0],[x1,y1-h1],[x1,y1-h1*.35],[x0,y0-h0*.35]],g);
 for(let i=1;i<6;i++){const k=i/6,m=k+.045,p=q=>[mix(x0,x1,q),mix(y0,y1,q),mix(h0,h1,q)],A=p(k),B=p(m);po([[A[0],A[1]-A[2]*.3],[B[0],B[1]-B[2]*.3],[B[0]+1,B[1]+B[2]],[A[0]+1,A[1]+A[2]]],LAC)}}
function araba(dy){const y=KV+dy;di(-33,y-6,18,12,'#241339');di(-33,y+3.6,18,1.4,MER);da(-16.6,y,3.4,'#241339');da(-16.6,y,1.4,HAR)}
const bulut=(a,b,w,f)=>{x.fillStyle=f;x.beginPath();x.roundRect(a,b,w,36,18);x.roundRect(a+w*.2,b-26,w*.46,50,25);x.fill()};
function gok(t){const h=ka;const g=x.createLinearGradient(0,340,0,PAN);
 g.addColorStop(0,durak([[0,'#3A2470'],[120,'#4A2C86'],[500,'#6A2C84'],[1000,'#3C1A58'],[1800,'#150A26'],[3000,'#150A26']],h));g.addColorStop(.6,durak([[0,'#B24C94'],[120,'#A8478F'],[500,'#D3527E'],[1000,'#7C2C72'],[1800,'#1E0F36'],[3000,'#1E0F36']],h));g.addColorStop(1,durak([[0,'#FFAE7D'],[120,'#F58A7C'],[500,'#FF9A6B'],[1000,'#C44A7C'],[1800,'#2A1548'],[3000,'#2A1548']],h));x.fillStyle=g;x.fillRect(0,0,W,PAN);
 if(t<1.27){x.fillStyle='rgba(63,167,181,.42)';x.fillRect(0,0,W,PAN)}
 for(let i=0;i<80;i++){const yy=300+((rnd(i*3)*760+h*(.25+.3*rnd(i)))%760),xx=((rnd(i)*1200-(t>3?(t-3)*(14+30*rnd(i*9)):0))%1200+1200)%1200-40;x.globalAlpha=mix(.35*cl((760-yy)/300),.9,cl((h-700)/700))*(.4+.6*rnd(i*7));da(xx,yy,1.4+2.6*rnd(i*5),'#FFF3E0')}x.globalAlpha=1;
 const s=cl(1-(h-60)/200);if(s>0){da(820-kx*1.2,930+h*1.6-kz0()*60,150,'rgba(255,226,170,.35)');da(820-kx*1.2,930+h*1.6-kz0()*60,104,'#FFE3A8')}
 const bk=cl((h-(-200))/200)*cl((1500-h)/500);if(bk>0)for(let i=0;i<11;i++){const p=.55+.5*(i%3)/2,yy=250+((i*97+h*p*5)%900),w=170+rnd(i)*170,xx=rnd(i*9)*1250-170+t*(5+5*(i%3))-kx*2.4*p;x.globalAlpha=bk*(h<130?.55:.8);bulut(xx,yy,w,i%2?'#F7B7B4':'#D987AE')}x.globalAlpha=1}
function zemin(t){if(ka>60)return;const y=Y(0);x.fillStyle='#7B3A7E';x.beginPath();x.moveTo(0,y);for(let i=0;i<=12;i++)x.lineTo(i*90,y-34-26*Math.sin(i*1.7+.4));x.lineTo(W,y);x.fill();
 for(let i=0;i<3;i++)yer(-62+i*11,0,0,1,()=>{x.beginPath();x.roundRect(0,0,9,19-i*3,4.5);x.fillStyle=i%2?'#5A3578':'#6A4088';x.fill()});
 x.fillStyle='#3B2159';x.fillRect(0,y-2,W,PAN-y+60)}
// yörünge: altta dönen Dünya, doğup batan güneş ve ay
function dunya(t){const o=(UST-37-ka)*.55;if(o>800)return;const cy=2330+o,R=1480,l=t-3;
 for(let i=0;i<3;i++){const u=(l*.62+.18-i*.5);if(u<0||u>1)continue;const a=mix(-2.02,-1.12,u),r=R+250-Math.pow(u*2-1,2)*190+o*.0,xx=540+Math.cos(a)*r*1.05,yy=cy+Math.sin(a)*r+150*Math.pow(u*2-1,2);if(i%2){da(xx,yy,56,'#E8DDF5');da(xx-16,yy-14,13,'#CBBCE0');da(xx+20,yy+10,17,'#CBBCE0');da(xx+8,yy-30,8,'#CBBCE0')}else{da(xx,yy,100,'rgba(255,194,74,.22)');da(xx,yy,68,HAR)}}
 da(540,cy,R+46,'rgba(110,200,215,.16)');da(540,cy,R+20,'rgba(140,220,230,.32)');x.save();x.beginPath();x.arc(540,cy,R,0,7);x.clip();x.fillStyle=TUR;x.fillRect(0,0,W,PAN);
 const el=(a,r,p,q,f)=>{x.save();x.translate(540,cy);x.rotate(a);x.fillStyle=f;x.beginPath();x.ellipse(0,-r,p,q,0,0,7);x.fill();x.restore()};
 for(let i=0;i<14;i++){const a=((i*.137+rnd(i)*.06-l*.2)%1.9+1.9)%1.9-.95;el(a,R-60-rnd(i*3)*150,90+80*rnd(i*5),24+24*rnd(i*7),'#F0A85E');el(a+.05,R-90-rnd(i*3)*150,60,20,'#D98650')}
 for(let i=0;i<12;i++){const a=((i*.16+rnd(i+30)*.08-l*.3)%1.9+1.9)%1.9-.95;el(a,R-30-rnd(i*3+7)*170,70+70*rnd(i*5+2),9,'#FBEFF2')}
 const g=.5-.5*Math.cos(l*3.9+.4);x.fillStyle=`rgba(24,10,48,${.62*g})`;x.fillRect(0,0,W,PAN);if(g>.4)for(let i=0;i<34;i++){const a=((i*.056+rnd(i)*.05-l*.2)%1.9+1.9)%1.9-.95;x.globalAlpha=(g-.4)*1.6;el(a,R-50-rnd(i*4)*140,5,4,HAR)}x.globalAlpha=1;x.restore()}
function saat(t){const l=t-3.45,k=asma(l/.35)*(1-ei((t-6.8)/.25));if(k<=.01)return;const n=22.5*eio((l-.1)/2.5);x.save();x.translate(540,436);x.scale(k,k);x.fillStyle=LAC;x.beginPath();x.roundRect(-205,-56,410,112,56);x.fill();x.lineWidth=9;x.strokeStyle='rgba(251,241,220,.25)';x.beginPath();x.arc(-146,0,34,0,7);x.stroke();x.lineCap='round';
 for(const[r,q,w]of[[24,n/12*6.283,7],[15,n*6.283/48,7]]){x.beginPath();x.moveTo(-146,0);x.lineTo(-146+r*Math.sin(q),-r*Math.cos(q));x.strokeStyle=HAR;x.lineWidth=w;x.stroke()}x.lineCap='butt';
 x.textBaseline='middle';x.textAlign='left';x.fillStyle=KREM;x.font=F(900,70);x.fillText(n.toFixed(1).replace('.',','),-88,3);x.font=F(700,44);x.textAlign='right';x.fillStyle=HAR;x.fillText('saat',172,8);x.restore()}
function isi(t){return eio((t-7.35)/.6)*(1-eio((t-8.4)/.6))}
function kor(g,t){if(g<=.02)return;for(const[k,f]of[[1,'rgba(226,61,128,.75)'],[.72,'#FF7A45'],[.46,HAR],[.24,'#FFF4D6']]){const s=k*g,z=1+.06*Math.sin(t*41+k*9);x.beginPath();x.moveTo(0,54+4*s);x.bezierCurveTo(8*s*z+5,46,9*s*z+5,8,3,-4-4*s);x.bezierCurveTo(-8,-6*s-4,-20*s*z,-2+6*Math.sin(t*33+k*5),-40*s*z,6);x.bezierCurveTo(-20*s,16,-20*s,30,-46*s*z,40+4*Math.sin(t*29+k*7));x.bezierCurveTo(-22*s,52,-8,57,0,54+4*s);x.fillStyle=f;x.fill()}}
function hiz(t){const v=Math.abs(KA(t+.03)-KA(t-.03))/.06,k=cl((v-120)/700)*(t>2.7?1:0);if(k<=0)return;for(let i=0;i<16;i++){const yy=300+((rnd(i)*900-ka*9*(ka<1e4?-1:1)*(1+rnd(i)))%900+900)%900;x.globalAlpha=k*.3;di(rnd(i*7)*W,yy,4,90+120*rnd(i*3),'#FFF3E0')}x.globalAlpha=1}
function patla(u,v,q){if(q<0||q>.6)return;x.lineCap='round';for(let i=0;i<14;i++){const a=i/14*6.283+.2,r=15+26*eo(q/.45),r1=r+8*(1-q/.6);ciz(X(u+Math.cos(a)*r),Y(v+Math.sin(a)*r),X(u+Math.cos(a)*r1),Y(v+Math.sin(a)*r1),11*(1-q/.6),i%2?'#FFF3DA':HAR)}x.lineCap='butt'}
const havuz=(u,v,r,k)=>{const g=x.createRadialGradient(X(u),Y(v),10,X(u),Y(v),r*kz);g.addColorStop(0,`rgba(255,232,190,${k})`);g.addColorStop(1,'rgba(255,232,190,0)');x.fillStyle=g;x.fillRect(0,0,W,PAN)};
function onay(u,v,l){const e=asma(l/.32,1.4);if(e<=.01)return;x.save();x.translate(X(u),Y(v));x.scale(e,e);da(0,0,56,KREM);da(0,0,47,'#1E8F7A');x.beginPath();x.moveTo(-23,1);x.lineTo(-6,19);x.lineTo(25,-17);x.lineWidth=13;x.lineCap=x.lineJoin='round';x.strokeStyle='#fff';x.stroke();x.restore()}
function sahne(t){kamera(t);gok(t);dunya(t);zemin(t);hiz(t);
 const yk=ka<230,son=t>=14.6;let ac,dy=0;
 if(t<1.27){ac=t<TUTR?1.0*(1-eio((t-.02)/(TUTR-.02))):0;dy=yay(t-TUTR,2.6)}
 else if(t<3.6){ac=1+.12*Math.sin(3.14*cl((t-1.9)/.4))-.62*eio((t-2.25)/.75)}
 else{ac=1+.14*Math.sin(3.14*cl((t-11.05)/.35))-eio((t-11.35)/(TUTG-11.35));dy=yay(t-TUTG,3)}
 if(yk){havuz(4,62,62,t<1.27?.45:.5);yer(0,0,0,1,()=>{kule(t);kol(-1,ac,dy)})}
 if(t<1.27){const v=KV-63+(t<TUTR?17*Math.pow(1-t/TUTR,1.6):0)+dy;yer(4,v,0,1,()=>{alev(1-cl((t-TUTR)/.15),t,5,24);dev()});}
 else if(t<3.6){const q=cl((t-1.3)/1.65),v=GV+44*Math.pow(1-q,1.7)+1.5;if(yk)yer(4+12*(1-eio(q)),v,-.05*(1-q),1,()=>{x.translate(0,-26);alev(1,t,4.4,25);gemi()})}
 if(t>=3.12){const gi=-105*Math.pow(1-cl((t-3.12)/1.0),3),b=t<7?1.1*Math.sin((t-3)*1.7):1.1*Math.sin(6.8)*(1-cl((t-7)/.4)),A=isi(t);
  const u=t<7?gi:GX(t),v=(t<7?UST:GY(t))+b+(t>=TUTG?dy:0),sz=A*.25,sal=t>TUTG?.025*Math.exp(-(t-TUTG)*2)*Math.sin((t-TUTG)*8):0;
  yer(u+Math.sin(t*61)*sz,v+Math.sin(t*73)*sz,GA(t)+sal,1,()=>{x.translate(0,-26);kor(A,t);alev(t<7?0:eo((t-9.35)/.3)*(1-cl((t-TUTG)/.2)),t,4.4,26);gemi(A)})}
 if(yk){if(son||t>14.5)yer(66,0,0,1,()=>{po([[-10,0],[10,0],[7,6],[-7,6]],'#241339');x.translate(0,8);dev()});
  yer(0,0,0,1,()=>{araba(dy);kol(1,ac,dy)});if(t<1.27)patla(4,KV,t-TUTR);patla(4,KV,t-TUTG)}
 if(t>14.8){for(let i=0;i<5;i++)insan(24+i*7.5,i,t,1);
  const e=eio((t-17.0)/1.1);if(e>0){x.save();x.beginPath();x.rect(0,342,W,PAN);x.clip();x.setLineDash([22,20]);x.lineWidth=9;x.lineCap='round';x.strokeStyle=KREM;x.beginPath();const f=k=>[X(66+16*k*k),Y(86+42*k)];x.moveTo(...f(0));for(let k=0;k<=e;k+=.04)x.lineTo(...f(k));x.stroke();x.setLineDash([]);const[p,q]=f(e),[r,s]=f(e-.05);x.translate(p,q);x.rotate(Math.atan2(q-s,p-r));po([[30,0],[-14,-25],[-14,25]],HAR);x.restore()}
  onay(22,44,t-15.75);onay(48,44,t-16.2)}
 saat(t)}
var SAHNE={kategori:'BİLİM',kaynak:'AA, TRT Haber',kes:[0,3.05,7.05,11.0,15.0,19.2,20.4],ciz:sahne,
 yazi:[{b:'Önce roketi, şimdi de gemiyi yakaladılar!',p:87,v:['gemiyi']},
 {b:"Yaklaşık 22,5 saat Dünya'nın çevresinde uçtu",p:74,v:['22,5','saat'],a:"SpaceX'in uzay gemisi Starship, 16. test uçuşu için yola çıkmıştı."},
 {b:"Sonra Teksas'taki kuleye geri döndü",v:['geri','döndü'],a:'Hedef yere inmek değil, fırlatma kulesinin mekanik kollarının arasına girmekti.'},
 {b:'Kollar kapandı, gemi havada yakalandı!',v:['havada','yakalandı!'],bek:.95,bn:2,a:'Onu taşıyan dev roket de kalkıştan birkaç dakika sonra böyle tutulmuştu.'},
 {b:'İki parça ilk kez aynı görevde geri alındı',v:['ilk','kez'],a:"SpaceX'in kurucusu Elon Musk: İkisi de yeniden uçacak. Amaç, uzaya ucuza gitmek."}],
 kapanis(l){x.translate(800,1180+60*Math.exp(-l*3));x.rotate(.42);x.scale(10.5,-10.5);x.translate(0,-26);alev(1,l+3,4.4,28);gemi()}};
