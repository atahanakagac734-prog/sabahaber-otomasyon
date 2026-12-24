// Starship haberi (22 Aralık 2026): ilk 2B video, yeni haberler için örnek. Birim metre. Çatı: animasyon/2b/ortak.js
const TUT=12.3,AYR=8.4,YC=22;
const ALT=egri([[7.05,4],[7.6,44],[AYR,300],[9.25,430],[10.5,285],[11.5,66],[TUT,YC]]);
const ALT0=t=>YC+13+100*Math.pow(1-cl(t/3.0),1.9);    // kanca: iniş, tutmadan hemen önce kesilir
const bit=(t)=>{ // alt parçanın tabanı
 if(t<2.8)return ALT0(t);if(t<3.4)return ALT0(2.8)+260*ei((t-2.8)/.55);
 if(t<TUT)return ALT(t)-(t<7.05?1.6*eio((t-6.75)/.3)*1:1.6*(1-eo((t-7.05)/.2)));
 const q=t-TUT;return YC-2.2*Math.exp(-q*3.2)*Math.sin(q*9)};
function kamera(t){kz=4.55;kx=0;ka=0;
 if(t>=3.4&&t<7.6)kx=14*(1-eio((t-6.9)/.7));
 if(t>=6.9&&t<14.3){kz=mix(4.55,3.9,eio((t-7.4)/1.1)*(1-eio((t-10.2)/1.5)));const h=bit(t)+mix(62,34,eio((t-AYR)/.6))-(ZEM-740)/kz;ka=h>18?h-9:h<0?0:h*h/36}
 if(t>=14.3)ka=2000*eio((t-14.2)/.95)}
function alev(g,t,w=5.2,L=30){if(g<=.02)return;const d=(ww,l,f,s)=>{const o=Math.sin(t*37+s)*.7,l2=l*g*(1+.10*Math.sin(t*53+s*2));x.beginPath();x.moveTo(-ww,0);x.bezierCurveTo(-ww*1.35,-l2*.35,-ww*.5+o,-l2*.7,o*1.6,-l2);x.bezierCurveTo(ww*.5+o,-l2*.7,ww*1.35,-l2*.35,ww,0);x.closePath();x.fillStyle=f;x.fill()};
 d(w*1.12,L*1.25,MER,0);d(w*.82,L*.9,HAR,1);d(w*.46,L*.55,KREM,2)}
function itici(){for(let i=-2;i<=2;i++)po([[i*2.2-1,-2.4],[i*2.2+1,-2.4],[i*2.2+.6,0],[i*2.2-.6,0]],KOY);
 di(-6,0,12,66,CEL);di(1.8,0,4.2,66,CGO);di(-6,0,12,9,'rgba(20,33,61,.20)');di(-6,0,12,4,'rgba(20,33,61,.22)');for(let i=1;i<9;i++)di(-6,i*7.2,12,.35,'rgba(20,33,61,.22)');
 di(-7.4,1,1.6,17,CGO);di(5.8,1,1.6,17,'#99959A');di(-6,66,12,5,KOY);for(let i=0;i<5;i++)po([[-5.2+i*2.3,66.7],[-4.2+i*2.3,66.7],[-3.2+i*2.3,70.3],[-4.2+i*2.3,70.3]],CGO);
 for(const s of[-1,1]){di(s>0?6:-13,57.5,7,4.6,KOY);for(let i=0;i<4;i++)for(let j=0;j<2;j++)di((s>0?6.8:-12.4)+i*1.5,58.2+j*1.9,.95,1.3,'#7E86A3')}}
function gemi(ko=KOY){for(const i of[-1,0,1])po([[i*3-1.4,-2],[i*3+1.4,-2],[i*3+.7,0],[i*3-.7,0]],ko);
 po([[-6,1],[-11,2],[-11,10],[-6,17]],ko);po([[6,1],[11,2],[11,10],[6,17]],ko);po([[-5.6,37],[-9,38],[-8,44],[-4.6,47]],ko);po([[5.6,37],[9,38],[8,44],[4.6,47]],ko);
 const g=()=>{x.beginPath();x.moveTo(-6,0);x.lineTo(-6,34);x.bezierCurveTo(-6,44,-3,51,0,53);x.bezierCurveTo(3,51,6,44,6,34);x.lineTo(6,0);x.closePath()};g();x.fillStyle=CEL;x.fill();x.save();g();x.clip();di(1,0,6,54,ko);for(let i=1;i<6;i++)di(-6,i*7,7,.35,'rgba(20,33,61,.22)');x.restore()}
function kule(){const s='#3C5470',a=13,h=126;for(let y=0;y<h-1;y+=14){ciz(-a,y,a,y+14,1,s);ciz(a,y,-a,y+14,1,s);ciz(-a,y+14,a,y+14,1.2,s)}di(-a-1,0,2.4,h,s);di(a-1.4,0,2.4,h,s);di(-1,h,2,9,s);da(0,h+10,1.6,MER)}
function kollar(ac,dy){ // ac: 1 açık, 0 kapalı
 const y=YC+55+dy;di(-17,y-6,34,7.5,KOY);for(const s of[-1,1]){x.save();x.scale(s,1);di(13,y-5,15,5.4,MER);for(let i=0;i<3;i++)po([[14+i*4.6,y-4.4],[16+i*4.6,y-4.4],[18+i*4.6,y-.4],[16+i*4.6,y-.4]],'#C9432B');
  x.translate(27,y-2.4);x.rotate(-ac*1.75);po([[2,-3.2],[2,3.2],[-19,2.6],[-20.6,1],[-20.6,-1.4],[-17,-2.6]],MER);di(-20.6,1.6,14,1.5,HAR);da(0,0,3.6,KOY);da(0,0,1.4,HAR);x.restore()}}
function gok(){const a=ka+60;const u=durak([[0,'#F3A66B'],[120,'#E98F6B'],[260,'#3B8E92'],[400,'#1D4F6E'],[560,'#101A36'],[3000,'#101A36']],a+90),l=durak([[0,'#FBE3B4'],[120,'#F6C48C'],[260,'#6FB7AE'],[400,'#2F7C8C'],[560,'#1A2B52'],[3000,'#1A2B52']],a);
 const g=x.createLinearGradient(0,150,0,PAN);g.addColorStop(0,u);g.addColorStop(1,l);x.fillStyle=g;x.fillRect(0,0,W,PAN);
 if(ka<200){da(815,Y(0)*.0+800+ka*2.2,150,'#FCEBC4');da(815,800+ka*2.2,112,'#FFF6E0')}
 const s=cl((ka-230)/160);if(s>0)for(let i=0;i<70;i++){const yy=(rnd(i*3)*1300+ka*(1.0+rnd(i)))%1300-100;x.globalAlpha=s*(.45+.5*rnd(i*7));da(rnd(i)*W,yy,1.6+2.6*rnd(i*5),KREM)}x.globalAlpha=1;
 // bulutlar (paralaks)
 for(let i=0;i<13;i++){const v=70+i*24,p=.8+.35*(i%3),yy=ZEM-(v-ka*p)*5.2,xx=(rnd(i*9)*1500-200+Tt*(6+4*(i%3)));if(yy<-80||yy>PAN+60)continue;x.globalAlpha=.85;x.fillStyle=i%2?'#FFF3DA':'#FBD9AE';const w=150+rnd(i)*130;x.beginPath();x.roundRect(xx,yy,w,34,17);x.roundRect(xx+w*.22,yy-24,w*.5,44,22);x.fill();x.globalAlpha=1}}
let Tt=0;
function yerler(){if(ka>150)return;const y=Y(0);x.fillStyle='#D98A5B';x.beginPath();x.moveTo(0,y);for(let i=0;i<=12;i++)x.lineTo(i*90,y-26-22*Math.sin(i*1.3+1));x.lineTo(W,y);x.fill();
 for(let i=0;i<4;i++){const u=-86+i*11;yer(u,0,0,1,()=>{x.beginPath();x.roundRect(0,0,8.5,21-(i%2)*4,4);x.fillStyle=i%2?'#B9694A':'#C97A55';x.fill()})}
 x.fillStyle=TUR;x.fillRect(0,y-3,W,PAN-y+60);x.fillStyle='#1F6E70';x.fillRect(0,y+10,W,60)}
function dunyaSahne(t){const l=t-14.3,q=v=>2000+v,cx=0,cy=q((ZEM-690)/4.55),R=36,O=52;
 da(X(cx),Y(cy),R*kz*1.13,'rgba(111,183,174,.22)');x.save();x.beginPath();x.arc(X(cx),Y(cy),R*kz,0,7);x.clip();x.fillStyle=TUR;x.fillRect(0,0,W,PAN);
 for(let i=0;i<13;i++){const u=((rnd(i)*150+l*7)%150)-75,v=(rnd(i*3)-.5)*62;x.fillStyle=HAR;x.beginPath();x.ellipse(X(u),Y(cy+v),(9+9*rnd(i*5))*kz,(5+5*rnd(i*7))*kz,rnd(i)*2,0,7);x.ellipse(X(u+9),Y(cy+v-5),8*kz,6*kz,1,0,7);x.fill()}
 for(let i=0;i<6;i++){const u=((rnd(i+40)*170+l*12)%170)-85,v=(rnd(i*3+40)-.5)*64;x.fillStyle=KREM;x.beginPath();x.roundRect(X(u),Y(cy+v),(14+12*rnd(i))*kz,3.4*kz,20);x.fill()}
 x.beginPath();x.arc(X(cx)-R*kz*.35,Y(cy)-R*kz*.3,R*kz*1.18,0,7);x.rect(W,0,-W,PAN);x.fillStyle='rgba(16,26,54,.45)';x.fill('evenodd');x.restore();
 x.setLineDash([14,16]);x.lineWidth=5;x.strokeStyle='rgba(251,241,220,.5)';x.beginPath();x.arc(X(cx),Y(cy),O*kz,0,7);x.stroke();x.setLineDash([]);
 const a0=2.7,a=a0-eio((l-.35)/4.6)*5.1;x.lineWidth=13;x.lineCap='round';x.strokeStyle=MER;x.beginPath();x.arc(X(cx),Y(cy),O*kz,-a0,-a);x.stroke();x.lineCap='butt';
 yer(cx+O*Math.cos(a),cy+O*Math.sin(a),a-Math.PI,.62,()=>{x.translate(0,-26);gemi('#7C88B5')});
 const e=asma((l-.8)/.4);if(e>.01){x.save();x.translate(X(cx),Y(cy));x.scale(e,e);x.textAlign='center';x.textBaseline='middle';x.fillStyle=LAC;x.beginPath();x.roundRect(-150,-78,300,156,30);x.fill();x.fillStyle=HAR;x.font=F(900,84);x.fillText('22+',0,-20);x.fillStyle=KREM;x.font=F(700,38);x.fillText('saatlik tur',0,43);x.restore()}}
function sahne(t){Tt=t;kamera(t);gok();yerler();if(t>14.9)dunyaSahne(t);if(ka<170||t<7.6){
  yer(0,0,0,1,kule);const q=t-TUT;
  const ac=t<2.8?1+.06*Math.sin(t*5):t<11.2?1:t<TUT?1+.12*Math.sin(3.14*cl((t-11.2)/.35))-1.0*eio((t-11.5)/.78):.03*Math.exp(-q*4)*Math.sin(q*20);
  const dy=q>0?bit(t)-YC:0;const A=bit(t);
  if(t>=3.4&&t<7.05||t>=7.05&&A<60&&t<AYR){} yer(0,0,0,1,()=>{po([[-15,0],[15,0],[11,3.6],[-11,3.6]],KOY)});
  if(q<=0||1)roket(t);yer(0,0,0,1,()=>kollar(ac,dy));
  if(t<3)duman(t,-.6,3.2,26,34,8,'#FFF1D6','#E9BE92');if(t>6.6&&t<9.6)duman(t,6.85,7.9,46,62,15,'#FFF1D6','#E9BE92');if(t>10.8)duman(t,11.0,12.35,34,52,12,'#FFF1D6','#E9BE92');
  if(q>0&&q<.6){x.lineCap='round';for(let i=0;i<14;i++){const a=i/14*6.283,r0=16+34*eo(q/.45),r1=r0+9*(1-q/.6);const o=YC+52;ciz(X(Math.cos(a)*r0*1.1),Y(o+Math.sin(a)*r0),X(Math.cos(a)*r1*1.1),Y(o+Math.sin(a)*r1),9*(1-q/.6),i%2?MER:KREM)}x.lineCap='butt'}
  if(t>=3.4&&t<7.6)katlar(t);
  if(t>10&&t<15.2)for(let i=0;i<10;i++)insan(i<5?-82+i*8.5:46+(i-5)*8.5,i,t,q>.12)
 }else roket(t);
 if(t>=2.8&&t<3.45)sar(t)}
function roket(t){const A=bit(t);if(t>=3.4&&t<AYR){const d=t<3.95?70*(1-eo((t-3.4)/.4)):0,ti=t>7&&t<8.4?Math.sin(t*70)*.18:0;
  yer(ti,A+d,0,1,()=>{alev(eo((t-6.95)/.25),t,5.4,34);itici();x.translate(0,71);gemi()});return}
 if(t>=AYR&&t<10.6){const q=t-AYR;yer(3*q,A+71+4*eo(q/.3)+(ei(q/1.5)*260+q*18)+(ALT(AYR)-A)*0,-.12*eio(q/1),1,()=>{alev(eo((q-.1)/.3),t,4,24);gemi()});
  if(q<.7)for(let i=0;i<12;i++){const a=i/12*6.283;puf(Math.cos(a)*(6+22*eo(q/.6)),A+72+Math.sin(a)*(3+9*eo(q/.6)),4.5*(1-ei(q/.7)),i%2?KREM:HAR)}}
 const q=t-AYR,don=t>=AYR&&t<11.4?-Math.sin(3.1416*eio(q/2.7))*2.5:t<2.8?.03*Math.sin(t*3)*(1-t/3):t<TUT?0:.02*Math.exp(-(t-TUT)*2)*Math.sin((t-TUT)*8);
 const g=t<2.8?1:t<3.4?0:t<TUT?Math.max(1-cl(q/.15),cl((q-.95)/.2)*(1-cl((q-1.6)/.2)),cl((t-10.75)/.2)):1-cl((t-TUT)/.18);
 const xk=t>=AYR&&t<TUT?-11*Math.sin(3.1416*eio(q/3.6)):t<2.8?8*(1-eio(t/2.4)):0;
 yer(xk,A,0,1,()=>{x.translate(0,35);x.rotate(don);x.translate(0,-35);alev(g,t,5.2,t<2.8||t>10?26:30);itici()})}
function katlar(t){const n=40*eio((t-3.85)/1.55),k=1-ei((t-6.9)/.3);if(n<=0||k<=0)return;x.globalAlpha=k;for(let i=0;i<Math.ceil(n);i++){const e=asma(cl((n-i)/2.2),.8),y=4+i*3.1;yer(44,y,0,1,()=>{const w=22*e;di(-w/2,0,w,2.75,i%2?LAC:'#223560');for(let j=0;j<5;j++)di(-w/2+w*(.08+j*.18),.7,w*.11,1.35,(i*7+j*3)%5<3?HAR:'#6E7DA6')})}
 const v=Math.min(40,Math.round(n));x.textAlign='center';x.fillStyle=LAC;x.font=F(900,60);x.fillText(v+' kat',X(44),Y(4+n*3.1)-20);
 const e=eo((t-4.1)/1.3),u=-21;x.strokeStyle=MER;x.lineWidth=7;x.beginPath();x.moveTo(X(u),Y(4));x.lineTo(X(u),Y(4+124*e));for(const w of[4,4+124*e]){x.moveTo(X(u)-16,Y(w));x.lineTo(X(u)+16,Y(w))}x.stroke();x.fillStyle=MER;x.textAlign='right';x.fillText(Math.round(124*e)+' m',X(u)-26,Y(4+62*e)+20);x.textAlign='left';x.globalAlpha=1}
function sar(t){const q=t-2.8;x.save();x.beginPath();x.rect(0,0,W,PAN);x.clip();for(let i=0;i<9;i++){const y=(rnd(i+Math.floor(t*30)*3)*1000)+90;x.globalAlpha=.35;x.fillStyle=i%2?KREM:LAC;x.fillRect(0,y,W,5+rnd(i)*16)}
 x.globalAlpha=1-ei((q-.45)/.2);const k=asma(q/.18);x.translate(540,700);x.scale(k,k);da(0,0,135,LAC);for(const d of[-62,10])po([[d,0],[d+66,-52],[d+66,52]],KREM);x.restore()}
var SAHNE={kategori:'UZAY',kaynak:'AA, BBC',kes:[0,3.4,6.9,10.3,14.3,19.0,20.4],ciz:sahne,
 // b başlık, v vurgulu kelimeler, a alt cümle, p punto; bek/bn: bn. kelimeden sonrasını bek sn geciktir
 yazi:[{b:'Bu roket yere inmedi, kule onu tuttu!',p:87,v:['tuttu!']},
 {b:'Boyu 124 metre, yaklaşık 40 kat',p:76,v:['40','kat'],a:"SpaceX'in Starship roketi 21 Aralık'ta Teksas'tan 16. test uçuşuna çıktı."},
 {b:'Dakikalar sonra alt parça geri döndü',p:76,v:['geri','döndü'],a:"Bu parça geçen ayki uçuşta dağılıp Meksika Körfezi'ne düşmüştü."},
 {b:'Kule kollarını kapattı, onu havada tuttu!',p:76,v:['havada','tuttu!'],bek:1.55,bn:4,a:'Hedef, parçaları yeniden kullanıp Ay ve Mars yolculuğunu ucuzlatmak.'},
 {b:'Bu gece sıra üst parçada',p:76,v:['üst','parçada'],a:'Uzun turun ardından o da kuleye dönecek. İkisi de tutulursa bu bir ilk olacak.'}],
 kapanis(l){x.translate(790,1500);x.rotate(.35);x.scale(9,-9);x.translate(0,-10);alev(1,l+3,5.2,30);itici()}};
