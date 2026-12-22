// SabaHaber tanıtımı (22 Aralık 2026). Piksel cinsinden, y aşağı. Dönen küçük gezegen + çay süzgeci. Çatı: animasyon/2b/ortak.js
LAC='#4A1526';KREM='#FFF5E2';MER='#E8602C';HAR='#FFC247';TUR='#1E9A98';KOY='#2E1230';
const K=[0,3.2,8.7,13.0,17.0,18.7],YER=935,TEN='#E9B48E',CAY='#B3261E',PI=Math.PI;
const rr=(a,b,w,h,r,f,s,lw)=>{x.beginPath();x.roundRect(a,b,w,h,r);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw;x.stroke()}};
const met=(m,a,b,p,f,w=900,h='center')=>{x.font=F(w,p);x.fillStyle=f;x.textAlign=h;x.textBaseline='middle';x.fillText(m,a,b);x.textAlign='left';x.textBaseline='alphabetic'};
const grup=(a,b,r,s,f)=>{x.save();x.translate(a,b);x.rotate(r);x.scale(s,s);f();x.restore()};
const hat=(p,w,k)=>{x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.lineCap=x.lineJoin='round';x.lineWidth=w;x.strokeStyle=k;x.stroke();x.lineCap='butt';x.lineJoin='miter'};
const kol=(a,b,a1,l1,a2,l2,w,k)=>{const c1=a+Math.sin(a1)*l1,d1=b+Math.cos(a1)*l1,c2=c1+Math.sin(a2)*l2,d2=d1+Math.cos(a2)*l2;hat([[a,b],[c1,d1],[c2,d2]],w,k);return[c2,d2]};
// ---------- ince belli bardak: (0,0) taban ortası, boy 230, dol 0..1
function bardakYol(){x.beginPath();x.moveTo(-78,-230);x.bezierCurveTo(-74,-160,-46,-140,-48,-105);x.bezierCurveTo(-50,-70,-72,-55,-62,-14);x.quadraticCurveTo(-58,0,-40,0);x.lineTo(40,0);x.quadraticCurveTo(58,0,62,-14);x.bezierCurveTo(72,-55,50,-70,48,-105);x.bezierCurveTo(46,-140,74,-160,78,-230);x.closePath()}
function bardak(dol,t,ic){rr(-125,-4,250,16,8,KREM);rr(-85,10,170,9,4,'#E3CFB4');
 bardakYol();x.fillStyle='rgba(255,250,240,.35)';x.fill();x.save();bardakYol();x.clip();
 if(dol>0){const y=-8-200*dol;x.fillStyle=CAY;x.beginPath();x.moveTo(-90,0);for(let i=0;i<=12;i++)x.lineTo(-90+i*15,y+3*Math.sin(t*6+i*.9));x.lineTo(90,0);x.fill();x.fillStyle='rgba(255,150,70,.35)';x.fillRect(-90,y,60,230);if(ic)ic()}
 x.restore();bardakYol();x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=6;x.stroke();hat([[-60,-205],[-46,-160]],7,'rgba(255,255,255,.75)')}
function buhar(a,b,t,s,k='rgba(255,245,226,.6)'){for(let i=0;i<3;i++){const q=(t*.55+i/3)%1;x.globalAlpha=Math.sin(q*PI)*.8;x.beginPath();for(let j=0;j<=8;j++){const v=j/8*60*s,xx=a+(i-1)*26*s+Math.sin(v*.07/s+t*3+i)*9*s,yy=b-q*70*s-v;j?x.lineTo(xx,yy):x.moveTo(xx,yy)}x.lineCap='round';x.lineWidth=9*s;x.strokeStyle=k;x.stroke();x.lineCap='butt'}x.globalAlpha=1}
// ---------- demlik: gövde merkezi (0,0), yarıçap 150, ağız solda (-262,-62)
function demlik(){x.beginPath();x.moveTo(-110,56);x.bezierCurveTo(-215,50,-185,-58,-256,-66);x.lineWidth=40;x.lineCap='round';x.strokeStyle='#C94A1C';x.stroke();x.lineCap='butt';x.beginPath();x.moveTo(110,-80);x.bezierCurveTo(270,-120,270,110,115,80);x.lineWidth=30;x.strokeStyle=KOY;x.stroke();
 da(0,0,150,MER);x.save();x.beginPath();x.arc(0,0,150,0,7);x.clip();x.fillStyle='rgba(74,21,38,.16)';x.beginPath();x.arc(0,0,150,0,2*PI);x.closePath();x.moveTo(124,-26);x.arc(-34,-26,158,0,2*PI);x.rect(-400,-400,0,0);x.fill('evenodd');x.restore();x.save();x.beginPath();x.arc(0,0,150,0,7);x.clip();hat([[-104,-20],[-92,-58],[-66,-88]],14,'rgba(255,245,226,.45)');x.restore();
 rr(-80,-158,160,24,12,'#C94A1C');rr(-22,-192,44,38,18,KOY)}
// ---------- mini videolar (gerçek yayınlarımız): 0 roket, 1 burs, 2 işçi alımı. (0,0) sol üst
const MV=[['#1E3A5F','Roket havada','yakalandı!','AA, BBC'],['#6B3FA0','Burslara','zam geldi!','TRT Haber'],['#12756B','8 bin 939','işçi alımı','AA']];
function mini(i,w,h,t){const[z,a,b]=MV[i],s=w/330;di(0,0,w,h,z);x.save();x.translate(w/2,h*.33);x.scale(s,s);
 if(i==0){da(80,-70,34,'#FFE9BE');const y=10*Math.sin(t*3);for(const q of[-1,1])hat([[q*150,150],[q*150,-20],[q*42,-20]],16,MER);x.translate(0,y);po([[-16,96],[16,96],[0,140+14*Math.sin(t*40)]],HAR);rr(-28,-90,56,188,26,KREM);di(0,-60,28,158,'#D9CDBB');po([[-28,60],[-54,100],[-28,98]],MER);po([[28,60],[54,100],[28,98]],MER);da(0,-30,13,z)}
 if(i==1){for(let j=0;j<5;j++){const e=.5+.5*Math.sin(t*3-j*.6);rr(-130+j*56,110-(36+j*30),44,36+j*30,6,j==4?HAR:'#A57BD6');if(j==4)grup(-108+j*56,-74-10*e,0,1,()=>{da(0,0,32,HAR);met('₺',0,2,42,LAC)})}grup(-50,-50,-.12,1,()=>{po([[-80,0],[0,-36],[80,0],[0,36]],LAC);rr(-42,8,84,40,8,LAC);hat([[66,4],[66,48]],6,HAR)})}
 if(i==2){rr(-105,-100,210,226,16,KREM);rr(-46,-122,92,38,12,HAR);for(let j=0;j<3;j++){const y=-42+j*56,e=eo(((t*1.0)%3-j*.45)/.3);rr(-82,y-17,34,34,8,'#CFE5DF');rr(-32,y-8,110-j*14,16,8,'#B8AFA0');if(e>0)hat([[-76,y],[-67,y+10],[-67+17*e,y+10-24*e]],9,MER)}}
 x.restore();met(a,w/2,h*.66,46*s,KREM);met(b,w/2,h*.66+52*s,46*s,HAR)}
// ---------- haber kağıdı
const BAS=['FLAŞ!','ŞOK!','ZAM','DUYDUN MU?','SON DAKİKA','İDDİA','KUR','TIKLA!'];
function kagitCiz(i,w=170,h=128){const g=i%5==3;rr(-w/2,-h/2,w,h,g?26:5,g?TUR:['#FFF5E2','#F4E3C6','#FFFFFF'][i%3]);if(!g){x.strokeStyle='rgba(74,21,38,.18)';x.lineWidth=3;x.stroke()}
 const m=BAS[i%8];met(m,0,-h*.24,m.length>8?22:32,g?KREM:i%4==1?MER:LAC);if(g){rr(-w*.36,8,w*.72,12,6,'rgba(255,245,226,.6)');rr(-w*.36,32,w*.45,12,6,'rgba(255,245,226,.6)')}else{di(-w*.4,0,w*.32,h*.38,i%2?'#D8BFA0':'#9CC9C4');for(let j=0;j<4;j++)di(-w*.02,2+j*13,w*(.4-.1*(j==3)),6,'rgba(74,21,38,.35)')}}
// ---------- oturan yüzsüz kişi (sağa bakar). (0,0) ayak hizası, kalça (0,-78)
const YEL='#1E9A98';
function oturan(o){const n=o.nefes||0;hat([[0,-78],[56,-82],[62,-14]],24,'#5B2A4A');rr(50,-14,40,15,7,KREM);x.save();x.translate(0,-78);x.rotate(o.egim||0);
 if(o.ar)kol(-2,-76,o.ar[0],40,o.ar[1],38,17,'#157573');rr(-27,-94+n,54,104,22,YEL);rr(-8,-110+n,18,26,6,'#D09A74');x.save();x.translate(3,-128+n);x.rotate(o.bas||0);da(0,0,26,TEN);x.beginPath();x.arc(0,0,27,PI*.80,PI*1.86);x.quadraticCurveTo(2,-8,-22,16);x.fillStyle='#3A1D22';x.fill();da(-6,-24,13,'#3A1D22');x.restore();
 const e=kol(0,-76+n,o.on[0],40,o.on[1],38,18,'#2BB1AE');da(e[0],e[1],10,TEN);if(o.el)o.el(e);x.restore()}
const telefonEl=(t)=>e=>{x.save();x.translate(e[0]+6,e[1]-14);x.rotate(.28);rr(-9,-26,18,52,5,KOY);x.restore();x.globalAlpha=.55+.1*Math.sin(t*9);x.beginPath();x.moveTo(e[0]-2,e[1]-30);x.lineTo(e[0]-44,e[1]-62);x.lineTo(e[0]-44,e[1]-8);x.closePath();x.fillStyle='rgba(255,240,190,.55)';x.fill();x.globalAlpha=1};
function koltuk(k,k2){rr(-88,-190,64,176,28,k);rr(-80,-92,176,72,20,k);rr(-74,-112,150,38,16,k2);di(-66,-22,16,22,KOY);di(66,-22,16,22,KOY)}
function koltukKol(k2){rr(-40,-122,112,30,15,k2)}
// ---------- gezegen
const R=1500,AR=.80,gec=(t,a,s)=>eio((t-a)/s);
const gun=t=>gec(t,3.0,1.05)+gec(t,4.85,1.0)+gec(t,6.55,1.0);
const ist=(n,d,f)=>{const a=(n-d)*AR;if(Math.abs(a)>.62)return;x.save();x.translate(540,YER+R);x.rotate(a);x.translate(0,-R);f();x.restore()};
function gok(d){const g=x.createLinearGradient(0,340,0,YER);g.addColorStop(0,durak([[0,'#2AA3A0'],[.45,'#F2C46E'],[1,'#F58F5C'],[1.4,'#F6C877'],[2,'#2FA9C4'],[2.45,'#D9577F'],[3,'#2B1440']],d));g.addColorStop(1,durak([[0,'#BFE6D6'],[1,'#FFE0A6'],[2,'#CDEFE8'],[2.45,'#FFC08A'],[3,'#9A3F6B']],d));x.fillStyle=g;x.fillRect(0,0,W,PAN);
 const n=cl(d-2.25)/.75;if(n>0)for(let i=0;i<46;i++){x.globalAlpha=cl(n)*(.4+.5*Math.abs(Math.sin(Tm*1.7+i)));da(rnd(i)*W,350+rnd(i*3)*430,2+2.6*rnd(i*5),KREM)}x.globalAlpha=1;
 for(let i=0;i<5;i++){const xx=((rnd(i*7)*1700-d*260+Tm*8)%1700+1700)%1700-300,yy=430+rnd(i*3)*240;x.globalAlpha=.75*(1-.7*cl(d-2));rr(xx,yy,190,36,18,KREM);rr(xx+45,yy-26,95,50,25,KREM)}x.globalAlpha=1}
let Tm=0;
function saat(t,d){const s=asma((t-3.25)/.4,.9);if(s<=0)return;const n=cl(d-2.2)/.8;x.save();x.translate(540,515);x.scale(s,s);
 const p=rk('#FFC247','#EFE6FF',n);for(let i=0;i<12;i++){x.save();x.rotate(i*PI/6+t*.25);x.globalAlpha=1-n;po([[-15,-142],[15,-142],[0,-176]],HAR);x.restore()}x.globalAlpha=.22;da(0,0,150+20*n,p);x.globalAlpha=1;da(0,0,130,p);da(0,0,108,KREM);
 for(let i=0;i<12;i++){x.save();x.rotate(i*PI/6);rr(-4,-100,8,i%3?12:22,4,LAC);x.restore()}
 const h=d<1?8.5:d<2?8.5+5*(d-1):13.5+6*(d-2),a=h/12*2*PI,m=h*2*PI;x.save();x.rotate(a);rr(-7,-60,14,72,7,LAC);x.restore();x.save();x.rotate(m);rr(-5,-88,10,102,5,MER);x.restore();da(0,0,12,LAC);x.restore()}
function balon(i,t,t0,px,py){const s=asma((t-t0)/.35,1);if(s<=0)return;const q=cl((t-t0-.15)/1.35);x.save();x.translate(px,py);x.scale(s,s);x.rotate(.05*Math.sin(t*2));po([[-60,120],[-20,128],[-118,176]],KREM);rr(-100,-160,200,304,26,KREM);x.beginPath();x.roundRect(-88,-148,176,280,18);x.save();x.clip();x.translate(-88,-148);mini(i,176,280,t);di(0,266,176,14,'rgba(255,245,226,.35)');di(0,266,176*q,14,HAR);x.restore();
 const e=asma((t-t0-.2)/.3);if(e>0){x.translate(84,-146);x.scale(e,e);rr(-66,-32,132,64,32,MER);met('20 sn',0,2,38,KREM)}x.restore()}
function agac(a,s,k){grup(a,0,0,s,()=>{di(-10,-120,20,122,'#7A4A32');da(0,-170,72,k);da(-46,-130,46,k);da(48,-132,48,k);da(-18,-186,30,'rgba(255,255,255,.14)')})}
function ev(a,w,h,k,n){di(a,-h,w,h+14,k);po([[a-12,-h],[a+w/2,-h-54],[a+w+12,-h]],LAC);for(let i=0;i<2;i++)for(let j=0;j<2;j++)rr(a+w*(.16+.42*i),-h+26+j*62,w*.26,36,5,n?HAR:KREM)}
function gezegen(t,d){const yk=durak([[0,'#2C8A6A'],[1,'#5FA85A'],[2,'#3FA06B'],[3,'#3B2A5E']],d);const n=d>2.4;
 for(const[p,f]of[[.5,()=>{ev(-190,130,210,'#E98A5C');ev(-40,150,280,'#F2B877');agac(180,1,'#2F8F63')}],[1.5,()=>{agac(-190,.95,'#2F8F63');ev(-80,140,250,'#D9694A');ev(80,130,190,'#F2B877')}],[2.5,()=>{ev(-170,130,230,'#5A3A78',1);ev(-20,150,310,'#6E4689',1);agac(200,.9,'#2D4F63')}]])ist(p,d,f);
 da(540,YER+R,R+4,yk);x.beginPath();x.arc(540,YER+R,R-34,0,7);x.lineWidth=60;x.strokeStyle='rgba(0,0,0,.10)';x.stroke();
 for(let i=0;i<40;i++){const a=(i*.1-d*AR)-.6;if(Math.abs(a)>.5)continue;x.save();x.translate(540,YER+R);x.rotate(a);x.translate(0,-R);hat([[-8,2],[-12,-14]],5,yk);hat([[0,2],[2,-19]],5,yk);x.restore()}
 const el=telefonEl(t),nef=1.5*Math.sin(t*3);
 ist(1,d,()=>x.scale(1.32,1.32)||(agac(-275,1.05,'#3E9A5B'),kahvalti(t,el,nef)));
 ist(2,d,()=>x.scale(1.32,1.32)||(ogle(t,el,nef)));
 ist(3,d,()=>x.scale(1.32,1.32)||(aksam(t,el,nef)));
 ist(1,d,()=>balon(0,t,4.0,305,-345));ist(2,d,()=>balon(1,t,5.8,305,-345));ist(3,d,()=>balon(2,t,7.45,-335,-335))}
function kahvalti(t,el,nef){x.translate(-110,0);rr(-46,-190,14,190,6,'#8A4B2E');rr(-44,-84,86,13,6,'#8A4B2E');di(30,-74,11,74,'#8A4B2E');oturan({nefes:nef,on:[.95,2.0],ar:[.5,1.2],bas:.12,el});
 rr(100,-112,200,14,7,KREM);di(192,-100,14,100,'#8A4B2E');rr(160,-6,78,10,5,'#8A4B2E');grup(142,-114,0,.24,()=>bardak(.85,t));buhar(142,-172,t,.4);x.beginPath();x.arc(236,-132,20,0,7);x.lineWidth=13;x.strokeStyle='#C9793A';x.stroke();for(let i=0;i<7;i++)da(236+20*Math.cos(i*.9),-132+20*Math.sin(i*.9),2.6,KREM)}
function ogle(t,el,nef){x.translate(-110,0);agac(-120,1.15,'#2F8F63');rr(-70,-88,210,14,6,'#B5653A');rr(-70,-150,210,13,6,'#B5653A');rr(-70,-126,210,13,6,'#B5653A');di(-54,-78,11,78,KOY);di(112,-78,11,78,KOY);oturan({nefes:nef,on:[.95,2.0],ar:[.4,1.4],bas:.12,el});
 rr(84,-140,48,54,9,HAR);rr(94,-154,28,18,8,0,LAC,5);di(84,-118,48,7,'#D9962A');
 const q=t*1.4;for(let i=0;i<2;i++)grup(205+i*44,-6-Math.abs(Math.sin(q*4+i))*7,0,1,()=>{x.beginPath();x.ellipse(0,-12,17,12,0,0,7);x.fillStyle='#7C8AA5';x.fill();da(14,-24,8,'#66748F');po([[20,-25],[30,-22],[20,-20]],HAR)})}
function aksam(t,el,nef){x.translate(60,0);da(-120,-232,120,'rgba(255,205,110,.16)');da(-120,-232,74,'rgba(255,205,110,.22)');di(-124,-220,9,220,KREM);rr(-150,-5,60,9,4,KREM);po([[-152,-212],[-88,-212],[-100,-262],[-140,-262]],HAR);
 koltuk('#B23A57','#D0506C');oturan({nefes:nef,on:[.95,2.0],bas:.12,el});koltukKol('#D0506C');
 rr(118,-104,150,13,6,KREM);di(132,-92,11,92,'#8A4B2E');di(244,-92,11,92,'#8A4B2E');grup(DX,DY,0,.23,demlik);buhar(146,-164,t,.35);grup(140,-106,0,.0001,()=>{})}
const DX=205,DY=-142;
// ---------- kanca: yığın
const NK=96,KG=[...Array(NK)].map((_,i)=>{const o=i/NK,yk=430*Math.pow(o,.8),gen=430*(1-.80*o)+30;return{x:(rnd(i*3+1)*2-1)*gen,y:-22-yk*(.80+.2*rnd(i*5)),a:(rnd(i*7)-.5)*1.1,t:-.35+2.35*Math.pow(o,.85),r:(rnd(i*11)-.5)*7}});
function kanca(t,d){ist(0,d,()=>{const ez=eio((t-2.35)/.32)*(1-eo((t-2.67)/.08)),p=t-2.7,yuk=eo(t/2.05);
 x.save();x.scale(1.5,1.5);x.translate(-20,0);koltuk('#B23A57','#D0506C');const uz=p>0?1-eio(p/.3):eio((t-.35)/1.1);
 // eli bardakla yukarı uzanır
 oturan({nefes:1.5*Math.sin(t*5),egim:-.04*yuk,bas:p>0?.05:-.25*Math.sin(Math.min(1,t)*PI)*1,on:p>0?[.95,2.0]:[mix(1.0,1.5,uz),mix(2.1,2.2,uz)],el:p>.12?telefonEl(t):0});koltukKol('#D0506C');x.restore();
 const by=mix(-255,-480,uz),bx=mix(80,14,uz)+10*Math.sin(t*9)*uz;
 hat([[-26,-235],[mix(40,30,uz),mix(-200,-330,uz)],[bx,by]],26,'#2BB1AE');
 const kg=(o,i)=>{let l=(t-o.t)/.42;if(l<0)return;let X_=o.x,Y_=o.y,A=o.a;if(l<1){const q=1-l;Y_=o.y-820*q*(1+.4*q);X_+=60*Math.sin(l*7+i)*q;A+=o.r*q*.5}else{const s=.06*Math.exp(-(l-1)*3)*Math.sin((l-1)*14);Y_*=1-s*.3}
  X_*=1-.14*ez;Y_*=1-.13*ez;if(ez>0){X_+=5*Math.sin(t*90+i)}
  let s=1;if(p>0){const v=1300+900*rnd(i*13),a=Math.atan2(o.y+90,o.x*1.15);const u=1-Math.exp(-p*2.6);X_+=Math.cos(a)*v*u*1.05;Y_+=Math.sin(a)*v*u*.85-60*u+500*p*p;A+=o.r*p*2.2;s=1+.5*u}
  grup(X_,Y_,A,s,()=>kagitCiz(i))};
 KG.forEach(kg);
 da(bx,by,17,TEN);grup(bx,by+22,.10*Math.sin(t*9),.52,()=>bardak(.75+.05*Math.sin(t*9),t));for(let i=0;i<3;i++)rr(bx-40+i*0,by-18+i*13,34,11,5,TEN);buhar(bx,by-120,t,.55);
 if(p>-.02&&p<.45){for(let i=0;i<16;i++){const a=i/16*2*PI,r0=120+700*eo(p/.45),r1=r0+130*(1-p/.45);hat([[Math.cos(a)*r0,-230+Math.sin(a)*r0],[Math.cos(a)*r1,-230+Math.sin(a)*r1]],18*(1-p/.45)+.1,i%2?HAR:KREM)}}
})}
// ---------- süzgeç ve kaynak sahnesi
function mutfak(cx){di(0,0,W,PAN,'#1C8583');for(let i=-1;i<11;i++)for(let j=0;j<7;j++){const u=((i*130-cx*.7)%1430+1430)%1430-130,v=340+j*98-6;rr(u+4,v+4,122,90,10,(i+j)%2?'#23918E':'#1F8B88');if((i+j+20)%4==0)grup(u+65,v+49,PI/4,1,()=>{rr(-17,-17,34,34,6,'rgba(255,245,226,.22)');da(0,0,8,'rgba(255,194,71,.5)')})}
 const g=x.createRadialGradient(500,720,80,500,720,720);g.addColorStop(0,'rgba(255,235,180,.30)');g.addColorStop(1,'rgba(30,10,40,.42)');x.fillStyle=g;x.fillRect(0,0,W,PAN);
 di(0,975,W,80,KREM);for(let i=-1;i<18;i++){const u=((i*76-cx)%1368+1368)%1368-76;di(u,975,38,70,MER)}di(0,968,W,9,'#D9BFA0')}
const DOK=[['ZAM',1],['ŞOK!',0],['MAAŞ',1],['SÖYLENTİ',0],['BURS',1],['TIKLA!',0]].map((o,i)=>({m:o[0],iyi:o[1],t:9.55+i*.33}));
const SX=440,SY=690;
function etiket(m,k,z,s=1){x.font=F(900,32);const w=x.measureText(m).width+34;x.save();x.scale(s,s);rr(-w/2,-27,w,54,12,z);met(m,0,2,32,k);x.restore()}
function suzgec(t,cx){x.save();x.translate(-cx,0);
 const eg=eio((t-9.1)/.45)*(1-eio((t-11.75)/.5))*1.0-.10*Math.sin(cl((t-8.95)/.25)*PI);const TX=815,TY=555;
 const uc=(()=>{const a=-.62*eg,u=-262,v=-62,s=.86;return[TX+(u*Math.cos(a)-v*Math.sin(a))*s,TY+(u*Math.sin(a)+v*Math.cos(a))*s]})();
 const sl=t>11.95&&t<12.6?Math.sin((t-11.95)*26)*16*Math.sin(cl((t-11.95)/.6)*PI):0,sv=sl*.5;
 const dol=.98*eio((t-9.8)/2.1);
 // demlikten süzgece ve bardağa akan çay
 const ak=cl((t-9.45)/.2)*(1-cl((t-11.8)/.15));
 if(ak>0){x.beginPath();x.moveTo(uc[0]+4,uc[1]-8);x.quadraticCurveTo(SX+40,uc[1]-10,SX+20,mix(uc[1],SY+10,ak));x.lineWidth=26+3*Math.sin(t*30);x.strokeStyle=CAY;x.lineCap='round';x.stroke();x.lineCap='butt'}
 const ak2=cl((t-9.7)/.15)*(1-cl((t-12.0)/.2));if(ak2>0)di(SX-9,SY+48,18+2*Math.sin(t*40),250*ak2,CAY);
 // takılan söylentiler (süzgecin arkasında)
 let n=0;for(const o of DOK){const l=t-o.t;if(l<0)continue;const du=cl(l/.42),bx=mix(uc[0]-10,SX,eo(du)),by=mix(uc[1]-20,SY-12,ei(du)*.75+du*.25);
  if(!o.iyi){const j=n++;let X_=mix(bx,SX+[-52,40,-4][j],du),Y_=mix(by,SY-[14,20,62][j],du)-(du>=1?26*Math.exp(-(l-.42)*5)*Math.abs(Math.sin((l-.42)*11)):0),A=mix(2,[-.22,.18,-.06][j],du);
   const q=t-12.12-j*.05;if(q>0){X_-=q*(520+j*90);Y_+=-620*q+1500*q*q;A-=q*6}else{X_+=sl;Y_+=sv}grup(X_,Y_,A,.92,()=>etiket(o.m,'#5E5560','#C9C2C4'))}
  else if(du<1)grup(bx,by,mix(-2,0,du),1,()=>etiket(o.m,LAC,HAR))}
 // süzgeç
 x.save();x.translate(sl,sv);hat([[SX-128,SY],[SX-330,SY-26]],22,KOY);x.beginPath();x.moveTo(SX-120,SY);x.bezierCurveTo(SX-104,SY+76,SX+104,SY+76,SX+120,SY);x.closePath();x.fillStyle='rgba(214,226,226,.80)';x.fill();x.save();x.clip();for(let i=-9;i<20;i++){ciz(SX-120+i*22,SY,SX-60+i*22,SY+70,3,'rgba(46,18,48,.35)');ciz(SX-60+i*22,SY,SX-120+i*22,SY+70,3,'rgba(46,18,48,.35)')}x.restore();rr(SX-130,SY-9,260,18,9,'#EEF3F2');x.restore();
 // bardak ve içindeki işe yarayanlar
 grup(SX,972,0,.96,()=>bardak(dol,t,()=>{let j=0;for(const o of DOK)if(o.iyi){const l=t-o.t-.55,k=j++;if(l<0)continue;const s=asma(l/.35);const yy=-40-k*66,u=eo(l/.5);grup((k%2?6:-5)+3*Math.sin(t*2.4+k),mix(-215,yy,u)+3*Math.sin(t*3+k*2),.07*Math.sin(t*2+k),.86*s*(k==1?.80:1),()=>etiket(o.m,LAC,HAR))}}));
 if(t>12)buhar(SX,735,t,.9);
 grup(TX,TY,-.62*eg,.86,demlik);if(t<9.4)buhar(uc[0],uc[1]-20,t,.8);
 // ---- kaynak: telefon ve büyüteç
 const O=1240,te=t-13;
 if(cx>200){const kay=eio((t-14.25)/.42)+eio((t-15.45)/.42),i0=Math.floor(kay+1e-6),fr=kay-i0;
  grup(O+300,690,-.05+.012*Math.sin(t*2),1,()=>{rr(-172,-290,344,580,44,KOY);x.save();x.beginPath();x.roundRect(-156,-274,312,548,32);x.clip();
   for(let k=0;k<3;k++){const y=-274+(k-kay)*548;if(y>280||y<-830)continue;x.save();x.translate(-156,y);mini(k,312,548,t);rr(16,466,280,54,12,'rgba(255,245,226,.95)');x.font=F(700,27);met('Kaynak: '+MV[k][3],156,494,27,LAC,800);x.restore()}x.restore();
   for(const s of[14.25,15.45]){const q=(t-s+.12)/.5;if(q>0&&q<1){x.globalAlpha=Math.sin(q*PI)*.75;da(90,150-250*eio(q),34,KREM);x.globalAlpha=1}}});
  const g=asma((te-.35)/.45,.8);if(g>0){const LX=O+745,LY=665+6*Math.sin(t*2.2);x.globalAlpha=.30*cl(g);po([[O+175,870],[O+440,855],[LX+60,LY+205],[LX-190,LY-90]],HAR);x.globalAlpha=1;
   x.save();x.translate(LX,LY);x.scale(g,g);x.rotate(.7);rr(205,-26,190,52,24,KOY);x.rotate(-.7);da(0,0,226,KOY);da(0,0,204,KREM);x.save();x.beginPath();x.arc(0,0,204,0,7);x.clip();
   for(let k=0;k<3;k++){const y=(k-kay)*420;if(Math.abs(y)>415)continue;met('Kaynak:',0,y-72,52,'#8A5A5F',700);const m=MV[k][3];met(m,0,y-4,m.length>8?66:84,LAC);
    const e=asma((t-[13.9,14.72,15.92][k])/.3,1.2);if(e>0)grup(0,y+98,0,e,()=>{da(0,0,46,TUR);hat([[-20,2],[-5,18],[22,-16]],13,KREM)})}
   x.restore();x.beginPath();x.arc(0,0,176,PI*1.08,PI*1.36);x.lineWidth=12;x.lineCap='round';x.strokeStyle='rgba(255,255,255,.95)';x.stroke();x.lineCap='butt';x.restore()}}
 x.restore()}
// ---------- ana
const ZG=8.62;
function sahne(t){Tm=t;if(t<ZG){const d=gun(t),z=ei((t-8.02)/(ZG-8.02)),s=Math.exp(Math.log(17)*z);
  const px=540+(60+DX)*1.32,py=YER+DY*1.32;x.save();x.translate(mix(px,540,eio(z*1.3)),mix(py,690,eio(z*1.3)));x.scale(s,s);x.translate(-px,-py);gok(d);saat(t,d);gezegen(t,d);kanca(t,d);x.restore();return}
 const z=1-eo((t-ZG)/.75),s=1+4.6*z*z,cx=1240*eio((t-12.62)/.85);x.save();const px=815,py=555;x.translate(mix(px,540,z),mix(py,690,z));x.scale(s,s);x.translate(-px,-py);mutfak(cx);suzgec(t,cx);x.restore()}
function saatler(t){const a=eo((t-3.25)/.4);if(a<=0)return;const M=['08.30','13.30','19.30'],V=[4.0,5.75,7.4];x.globalAlpha=a;for(let i=0;i<3;i++){const u=60+i*330,k=eo((t-V[i])/.25),e=1+.07*Math.sin(cl((t-V[i])/.35)*PI);grup(u+150,1441,0,e,()=>{rr(-150,-36,300,72,36,0,'rgba(255,245,226,.45)',4);if(k>0){x.save();x.beginPath();x.roundRect(-150,-36,300,72,36);x.clip();di(-150,-36,300*k,72,HAR);x.restore()}met(M[i],0,3,44,k>.5?LAC:KREM)})}}
var SAHNE={kategori:'@sabahabertr',kaynak:'',altlik:saatler,kes:K,ciz:sahne,
 yazi:[{b:'Gündem için günde 1 dakika yeter!',v:['1 dakika']},
 {b:'Sabah, öğle, akşam: 3 kısa haber',v:['3 kısa haber'],a:'Her biri yaklaşık 20 saniye. Hepsini izleyene kadar çayın bile soğumaz.'},
 {b:'Haberi çay gibi süzüyoruz',v:['süzüyoruz'],a:'Zam, maaş, burs, gündem: işine yarayan sana geliyor, söylenti süzgeçte kalıyor.'},
 {b:'Kaynağı her videoda yazıyor',v:['Kaynağı'],a:'AA, TRT Haber, BBC, resmi kurumlar. Nereden aldığımızı hep görürsün.'}],
 kapanis(l){x.save();x.translate(800,1545);const e=asma((l-.25)/.4,.8);if(e>0){x.scale(1.9*e,1.9*e);bardak(.9,l+2);buhar(0,-240,l+2,.8)}x.restore()}};
