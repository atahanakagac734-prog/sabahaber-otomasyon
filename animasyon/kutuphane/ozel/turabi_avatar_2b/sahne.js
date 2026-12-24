// Turabi ve tişört (24 Aralık 2026, gece), avatarlı bölünmüş ekranın üst yarısı. Tek kesintisiz çekim: askıdaki dev tişört ve ışıklı ödül tabelası.
// Bütün olaylar söylenen kelimeye bağlıdır: kb('s3',4) = "Turkey" kelimesinin başladığı an.
LAC='#0B3336';KREM='#FFF6E3';MER='#E2352B';HAR='#FFC83A';TUR='#1F9A8A';
const YR=820,KOY2='#062326',PAR='#46B072',PAK='#256B49';
const G2=kb('s2',0)-.3,G3=kb('s3',0)-.25,G4=kb('s4',0)-.2,G5=kb('s5',0)-.2,G6=kb('s6',0)-.2,G7=kb('s7',0)-.28;
const T5=kb('s2',7),TD=kb('s2',9),TY=kb('s3',2),TYE=kb('s3',3),TK=kb('s3',4),DZ=kb('s4',1),IS=kb('s4',2),BU=kb('s4',7),YA=kb('s5',2),AY=kb('s5',5),B5=kb('s6',1),DO=kb('s6',3),GI=kb('s6',8);
const rh=(a,b,k)=>'#'+rk(a,b,k).match(/\d+/g).map(v=>(+v).toString(16).padStart(2,'0')).join('');   // iç içe karıştırma için onaltılık renk
const kirp_=(f,g)=>{x.save();x.beginPath();f();x.clip();g();x.restore()};
const en=(m,p)=>{x.font=F(900,p);return x.measureText(m).width};
const etiket=(m,a,b,e,f=LAC,y=KREM,p=40)=>{if(e<=0)return;const w=en(m,p)+44;grup(a,b,0,e,()=>{rr(-w/2+4,-p*.74+6,w,p*1.48,14,'rgba(0,0,0,.28)');rr(-w/2,-p*.74,w,p*1.48,14,f);met(m,0,3,p,y)})};
// ---------- tişört: merkez göğüs (0,0), 560 x 430. Ayrı tuvale çizilir, yatay dilimlerle eteği salınır
const TS=1.8,TW=700,TH=520,tvl=document.createElement('canvas');tvl.width=TW*TS;tvl.height=TH*TS;
const kalip=()=>{x.beginPath();x.moveTo(-66,-207);x.bezierCurveTo(-110,-200,-150,-190,-182,-172);x.bezierCurveTo(-222,-140,-254,-86,-274,-34);x.lineTo(-196,4);x.lineTo(-174,-46);x.bezierCurveTo(-170,40,-176,130,-180,208);x.quadraticCurveTo(0,226,180,208);x.bezierCurveTo(176,130,170,40,174,-46);x.lineTo(196,4);x.lineTo(274,-34);x.bezierCurveTo(254,-86,222,-140,182,-172);x.bezierCurveTo(150,-190,110,-200,66,-207);x.quadraticCurveTo(0,-140,-66,-207);x.closePath()};
const firca=(P,k,w,r)=>{if(k<=0)return;let L=0;const d=[];for(let i=1;i<P.length;i++){const l=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);d.push(l);L+=l}let q=L*k;x.beginPath();x.moveTo(...P[0]);for(let i=1;i<P.length&&q>0;i++){const u=Math.min(1,q/d[i-1]);x.lineTo(mix(P[i-1][0],P[i][0],u),mix(P[i-1][1],P[i][1],u));q-=d[i-1]}x.lineWidth=w;x.strokeStyle=r;x.lineCap=x.lineJoin='round';x.stroke();x.lineCap='butt'};
const HA=(m,p)=>{x.font=F(900,p);let a=-x.measureText(m).width/2;return[...m].map(h=>{const w=x.measureText(h).width,r=[h,a+w/2,w];a+=w;return r})};
// o:{tk,tky,c1,c2,ty,dus,hay,hayD,halka,sal,arka}
function tisortCiz(o){const ana=x;x=tvl.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,TW*TS,TH*TS);x.setTransform(TS,0,0,TS,TW/2*TS,TH/2*TS);
 kalip();x.lineWidth=14;x.lineJoin='round';x.strokeStyle=KOY2;x.stroke();x.fillStyle=lg(-200,-200,220,220,[0,'#FFFFFF'],[.6,'#FBF8F1'],[1,'#E3E3EA']);x.fill();
 x.save();kalip();x.clip();
 x.fillStyle='rgba(120,130,160,.24)';po([[190,-190],[300,-60],[190,30],[172,-50],[150,-150]],'rgba(110,122,155,.22)');
 x.beginPath();x.moveTo(184,-50);x.bezierCurveTo(140,60,150,140,120,230);x.lineTo(200,230);x.fill();
 x.lineCap='round';x.strokeStyle='rgba(95,108,145,.30)';x.lineWidth=7;for(const[a,b,c_,d,e,f]of[[-172,-44,-140,-20,-112,-24],[172,-44,140,-16,104,-22],[-150,205,-138,150,-146,112],[-60,212,-52,170,-66,140],[64,212,60,176,76,146]]){x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(c_,d,e,f);x.stroke()}
 // kırmızı kol ağzı ve yaka
 for(const s of[-1,1]){x.beginPath();x.moveTo(s*278,-42);x.lineTo(s*194,0);x.lineWidth=26;x.strokeStyle=MER;x.stroke()}
 x.beginPath();x.moveTo(-70,-212);x.quadraticCurveTo(0,-138,70,-212);x.lineWidth=30;x.strokeStyle=MER;x.stroke();x.lineCap='butt';x.restore();
 const ky=o.tky??-46;
 if(o.hay>0){x.save();x.translate(0,(o.hayD||0)**2*300);x.globalAlpha=o.hay*(1-cl((o.hayD||0)*1.05));x.rotate((o.hayD||0)*.35);x.font=F(900,73);x.textAlign='center';x.textBaseline='middle';x.lineWidth=5;x.strokeStyle=MER;x.fillStyle='rgba(226,53,43,.30)';x.fillText('TÜRKİYE',0,ky+4);x.strokeText('TÜRKİYE',0,ky+4);x.restore()}
 if(o.tk>0)grup(0,ky,0,o.tk,()=>{x.globalAlpha=cl(2.6-o.tk*.8);met('TURKEY',0,4,82,'#17324A');x.globalAlpha=1});
 firca([[-176,ky+16],[-60,ky-12],[60,ky+14],[178,ky-14]],o.c1||0,17,MER);firca([[172,ky+20],[40,ky+2],[-70,ky+24],[-172,ky-4]],o.c2||0,13,MER);
 if(o.ty>0){const y=66,H=HA('TÜRKİYE',73),d=o.dus||0;if(d<=0)kirp_(()=>x.rect(-190,y-80,380*o.ty+6,150),()=>grup(0,y,-.03,1,()=>met('TÜRKİYE',0,4,73,MER)));}
 if(o.halka>0){const P=[];for(let i=0;i<=44;i++){const u=-2.5+i/44*6.9;P.push([Math.cos(u)*(188-i*.25),ky+Math.sin(u)*(66+i*.2)])}firca(P,o.halka,10,MER)}
 x=ana}
function tisort(px,py,s,o){tisortCiz(o);const al=o.sal||0,ro=o.rol||0,cx=o.don??1;x.save();x.translate(px,py);x.scale(s,s);x.translate(0,-300);x.rotate(ro);x.translate(0,300);
 if(o.alt)o.alt();
 x.save();x.scale(Math.abs(cx)<.04?.04:Math.abs(cx),1);
 if(o.aski>0){x.globalAlpha=o.aski;ciz(0,-520,0,-262,6,'#C9D4D2');x.beginPath();x.arc(0,-246,17,-1.6,2.6);x.lineWidth=8;x.strokeStyle='#DCE5E3';x.stroke();firca([[-150,-176],[0,-228],[150,-176]],1,17,'#B9783C');x.globalAlpha=1}
 const dl=5;for(let y=0;y<TH;y+=dl){const v=y/TH,dx=al*46*v*v+Math.sin(o.t*2.3-v*4)*4.5*v;x.drawImage(tvl,0,y*TS,TW*TS,(dl+1)*TS,-TW/2+dx,y-TH/2,TW,dl+1)}
 // dökülen harfler
 if(o.dus>0)HA('TÜRKİYE',73).forEach(([h,a],i)=>{const l=o.dus-i*.045;if(l<=0)return grup(a,66,-.03,1,()=>met(h,0,4,73,MER));grup(a+(i-3)*60*l,66-120*l+900*l*l,(i%2?1:-1)*l*4,1,()=>{x.globalAlpha=cl(2-l*2.6);met(h,0,4,73,MER);x.globalAlpha=1})});
 x.restore();if(o.ust)o.ust();x.restore()}
// tişörtün içindeki yüzsüz figür: sırtı dönük. k: beliriş 0..1, y: yürüyüş fazı
const TNF='#D79A72',govdeAlt=(k,y)=>()=>{const c_=Math.sin(y);for(const s of[-1,1]){const kal=Math.max(0,s*c_)*30;x.lineCap='round';ciz(s*62,150,s*64,mix(150,350-kal,k),84,'#23465A');x.lineCap='butt';if(k>.7)rr(s*64-46,338-kal,92,38,14,'#F4F0E6',KOY2,5)}
 for(const s of[-1,1]){const w=s*c_*26;x.lineCap='round';ciz(s*222,-28,mix(s*222,s*236,k),mix(-28,104+w,k),46,TNF);x.lineCap='butt';da(mix(s*222,s*236,k),mix(-28,118+w,k),27,TNF)}};
const kafa=(k,el=0)=>()=>{if(k<=0)return;grup(0,-180,0,1,()=>{x.scale(1,k);rr(-30,-46,60,66,20,'#C48862');for(const s of[-1,1]){x.beginPath();x.ellipse(s*62,-92,13,20,0,0,7);x.fillStyle=TNF;x.fill()}x.beginPath();x.ellipse(0,-100,62,72,0,0,7);x.fillStyle=TNF;x.fill();x.beginPath();x.moveTo(-61,-84);x.bezierCurveTo(-78,-200,78,-200,61,-84);x.quadraticCurveTo(48,-44,30,-40);x.lineTo(-30,-40);x.quadraticCurveTo(-48,-44,-61,-84);x.fillStyle='#2C1D22';x.fill();x.beginPath();x.moveTo(-40,-130);x.quadraticCurveTo(-10,-164,34,-148);x.lineWidth=8;x.strokeStyle='#4A343B';x.lineCap='round';x.stroke();x.lineCap='butt'})};
// ---------- para
function deste(px,py,s=1,r=0){grup(px,py,r,s,()=>{rr(-58,-20,116,40,6,PAK);rr(-58,-20,116,31,6,PAR);di(-50,-9,100,3,'#8FD9AC');di(-50,0,100,3,'#8FD9AC');di(-15,-20,30,40,KREM);di(-15,11,30,9,'#D9CDB0');met('$',0,-4,25,PAK)})}
function jeton(a,b,r,u){const k=Math.abs(Math.cos(u));x.save();x.translate(a,b);x.scale(Math.max(.12,k),1);da(3,3,r,'#B97D12');da(0,0,r,HAR);da(0,0,r*.76,'#FFDD7A');met('$',0,r*.08,r*1.15,'#B97D12');x.restore()}
const banknot=(a,b,s,u,r)=>{x.save();x.translate(a,b);x.rotate(r);x.scale(s,s*Math.max(.15,Math.abs(Math.cos(u))));rr(-44,-24,88,48,5,Math.cos(u)>0?PAR:PAK);rr(-37,-18,74,36,3,null,'#BFEBD0',3);da(0,0,12,'#BFEBD0');x.restore()};
// ---------- ampullü ödül tabelası: merkez (0,0), 430 x 262. n: yazılan sayı (metin), L: ışık 0..1
function pano(px,py,s,t,L,ciz_){grup(px,py,0,s,()=>{if(L>0)isik(0,0,430,'255,200,70',.42*L);
 for(const a of[-150,150])ciz(a,-620,a,-120,7,'#2B5C5C');rr(-215+8,-131+10,430,262,34,'rgba(0,0,0,.3)');rr(-215,-131,430,262,34,rk('#8A5A1E',HAR,L));rr(-187,-103,374,206,20,rk('#1A2C2E','#5E1420',L));
 const P=[];for(let i=0;i<11;i++){const a=-190+i*38;P.push([a,-117],[a,117])}for(let i=0;i<5;i++){const b=-78+i*39;P.push([-201,b],[201,b])}
 P.forEach(([a,b],i)=>{const y=L*(.55+.45*Math.sin(t*7+i*1.9));da(a,b,8.5,rk('#6B4A22','#FFF7D2',y))});
 ciz_(L);met('MİLYON DOLAR',0,66,43,rk('#6E7F7C',KREM,L))})}
const sayi=(m,p,L,dy=0)=>met(m,0,-26+dy,p,rk('#7C8C88',HAR,L));
// ---------- arena
const KZ=['#F2B84B','#4DB6A8','#E8654F','#F1E3C4','#7BA7D9','#B889C9'];
function arena(t){const s5=eio((t-G5)/.7),k=t<G3?0:eio((t-G3)/.5)*(1-s5),pn=eio((t-G2)/.6)*60-eio((t-G5)/.7)*160;
 x.fillStyle=lg(0,120,0,YR,[0,rk('#0A2F35','#3A0F1C',k*.75)],[1,rk('#17757A','#A83A34',k*.75)]);x.fillRect(-100,0,1300,900);
 // ışık köprüsü (üst şeridin üstünde)
 di(-20,150,1120,8,'#2B5C5C');di(-20,196,1120,8,'#2B5C5C');for(let i=0;i<19;i++)ciz(i*60-20,154,i*60+(i%2?-20:60)-0,200,5,'#24504F');for(let i=0;i<5;i++)rr(80+i*215,196,60,46,10,'#0E3134');
 // ışık huzmeleri
 for(let i=0;i<5;i++){const a=110+i*215+pn*.4,u=Math.sin(t*.55+i*1.7)*.26;x.save();x.translate(a,372);x.rotate(u);const g=x.createLinearGradient(0,0,0,520);g.addColorStop(0,'rgba(255,240,190,.36)');g.addColorStop(1,'rgba(255,240,190,0)');po([[-14,0],[14,0],[120,560],[-120,560]],g);x.restore()}
 // yarışmacılar: "196"da dalga dalga kalkar
 const y1=kb('s2',2)-.05,kal=t<G3+.4?1:0;for(let r=0;r<4;r++)for(let i=0;i<19;i++){const l=t-y1-i*.018-r*.09,e=kal*asma(l/.32,1.1),z=.86+r*.12,a=-20+i*62+(r%2)*31+pn*.6,b=640+r*46+(1-e)*0-(l>0?Math.abs(Math.sin(l*7+i*1.3+r))*11*Math.exp(-l*.7):0),h=.3+.7*Math.max(0,e);
  grup(a,b+(1-Math.min(1,h))*34,0,z,()=>{rr(-22,22,44,70,17,rk(rh('#0F4A4E',KZ[(i*5+r*3)%6],e>0?cl(e):0),'#5E2028',k*.85));da(0,2,17,rk(rh('#0D4246',['#E9B58E','#B9794F','#8A5638'][(i+r)%3],e>0?cl(e):0),'#4C1A22',k*.85))})}
 // sahne zemini
 di(-100,YR-26,1300,200,rk('#0B3F43','#5A1A20',k));x.fillStyle=lg(0,YR-26,0,900,[0,'rgba(255,255,255,.22)'],[1,'rgba(255,255,255,0)']);x.fillRect(-100,YR-26,1300,80);di(-100,YR-30,1300,6,HAR)}
const kapi=(px,ac,t,kap)=>{x.save();x.translate(px,YR+18);rr(-150,-430,300,430,[16,16,0,0],'#0A2A2E');const g=x.createLinearGradient(0,-340,0,0);g.addColorStop(0,'#FFF8DC');g.addColorStop(1,'#FFD877');x.fillStyle=g;x.fillRect(-122,-372,244,318);
 const a=ac*(1-kap);for(const s of[-1,1]){const w=122*(1-a*.93);po([[s*122,-372],[s*122-s*w,-372],[s*122-s*w,0],[s*122,0]],s<0?'#2D8C86':'#247771');if(a<.6)rr(s*122-s*w+(s<0?-22:10),-170,12,44,6,HAR)}
 rr(-84,-424,168,44,8,rk('#3A5550',MER,ac));met('ÇIKIŞ',0,-400,32,KREM);if(a>0){x.globalAlpha=a*.55;x.fillStyle='#FFE9A8';po([[-122,0],[122,0],[230,90],[-230,90]],'#FFE9A8');x.globalAlpha=1}x.restore();if(a>0)isik(px,YR-150,360,'255,232,160',.5*a)};
// kalem: ucu (0,0)
const kalem_=(a,b,r=.5)=>grup(a,b,r,1,()=>{po([[0,0],[-13,-34],[13,-34]],'#4B1210');rr(-24,-190,48,158,10,MER);rr(-24,-190,17,158,8,'#FF7466');rr(-26,-60,52,22,5,KREM);rr(-20,-222,40,40,8,'#8F1C18')});
// ---------- anahtar kareler: tişört ve tabela aynı sahnede yer değiştirir
const E=(...K)=>egri(K);
const tx=E([0,322],[G2,322],[G2+.6,196],[G3,196],[G3+.55,400],[G5,400],[G5+.7,440],[YA+.35,440],[AY+.1,330],[GI,296]),
 tyy=E([G2,628],[G2+.6,592],[G3,592],[G3+.55,630],[G5,630],[G5+.45,690],[YA+.35,690],[AY+.1,672],[GI-.1,655],[GI+.45,650]),
 tss=E([0,.97],[G2,.99],[G2+.6,.62],[G3,.62],[G3+.55,1],[TK-.15,1.02],[TK+.3,1.06],[G5,1.02],[G5+.45,.78],[YA+.35,.78],[AY+.1,.55],[GI,.49],[GI+.5,.36]),
 bx=E([0,812],[G2,812],[G2+.6,690],[G3,690],[G3+.55,872],[G5,872],[G5+.7,800],[G6,800],[G6+.5,760]),
 by=E([0,552],[G2,552],[G2+.6,545],[G3,545],[G3+.55,520],[G5,520],[G5+.7,545]),
 bs=E([0,1],[G2,1],[G2+.6,1.08],[G3,1.08],[G3+.55,.72],[G5,.72],[G5+.7,.92],[G6,.92],[G6+.5,1.12]);
function sahne(t){arena(t);
 const s4k=kb('s1',4);
 // odak ışığı
 {const o=t>T5-.4&&t<G3?1:0;isik(tx(t),620,470,'255,250,225',.5-.25*o)}
 // kapı (s5'te kamera kayınca soldan gelir)
 const kk=eio((t-G5)/.7);if(kk>0)kapi(mix(-260,300,kk),eo((t-AY+.12)/.4),t,eo((t-GI-.45)/.25));
 // tabelanın ışığı: "bıraktı"da söner, "5"te yanar, ayrılınca söner, "500"de yanar
 let L=1-eo((t-s4k-.12)/.25);const fl=l=>l<0?0:l<.28?(Math.sin(l*70)>0?.9:.25):1;L=Math.max(L,fl(t-T5));if(t>AY)L=1-eo((t-AY-.05)/.3);if(t>B5-.05)L=Math.max(L,fl(t-B5+.05));
 const X_=bx(t),Y2=by(t),S_=bs(t);
 // para desteleri: tabelanın altındaki yığın
 const yer_=(i,n)=>{let r=0,k=i;while(k>=n-r){k-=n-r;r++}return[(k-(n-r-1)/2)*120,-20-r*40]};
 if(t>G6){for(let r=6;r>=0;r--)for(let k=0;k<9-r;k++){const q=asma((t-B5-.1-r*.09-rnd(r*9+k)*.12)/.34,.8);if(q<=0||790+(k-(8-r)/2)*108<480)continue;deste(790+(k-(8-r)/2)*108,YR+38-r*38-(1-q)*460*(q<1?1:0),.94,(rnd(r*7+k)-.5)*.1)}}
 if(t<B5+.45){const sn=t<G2+.3;for(let i=0;i<10;i++){const[a,b]=yer_(i,4),l=t-TD+.12-i*.035,q=sn?1-eio((t-G2+.05)/.3):t<TD-.2?0:1;if(q<=0)continue;const d=sn?0:-(1-eo(l/.28))*520,zp=!sn&&l>.28?-Math.abs(son_(l-.28,16,8))*16:0;if(!sn&&l<=0)continue;const ks_=S_*(sn?.9:.92);if(!sn||i<7){x.globalAlpha=q;deste(X_+a*ks_,YR+(sn?-36:26)+(b+zp)*ks_+d,ks_,(rnd(i)-.5)*.05);x.globalAlpha=1}}}
 // para yağmuru: "500 milyon dolar"
 if(t>B5&&t<G7+.5)kirp_(()=>x.rect(0,0,W,867),()=>{for(let i=0;i<20;i++){const l=t-B5-rnd(i)*1.1;if(l<0)continue;const u=(l*.62+rnd(i+30)*.2)%1.15,a=500+rnd(i+11)*560+Math.sin(l*2+i)*26,b=340+u*560;i%3?banknot(a,b,.62+.3*rnd(i+4),l*4+i,Math.sin(l*2+i)*.6):jeton(a,b,23,l*5+i)}})
 pano(X_,Y2,S_,t,L,L_=>{
  if(t<T5-.42||t>=T5&&t<B5-.12)sayi('5',150,L_);
  else if(t<T5){const u=(t-T5+.42)/.42,v=eo(u)*8,n=Math.floor(v),q=v-n;kirp_(()=>x.rect(-187,-103,374,140),()=>{sayi(String((n+7)%10),160,.6,-q*150);sayi(String((n+8)%10),160,.6,(1-q)*150)})}
  else{const H=[['5',-112,B5-.12],['0',0,B5],['0',112,B5+.2]],k=eio((t-B5+.12)/.16);H.forEach(([h,a,z],i)=>{const e=i?asma((t-z)/.22,1.2):1,o=i?cl((t-z)/.06):1;if(o<=0)return;grup(i?a:a*k,-26,0,i?mix(2.2,1,cl(e)):1,()=>{x.globalAlpha=o;met(h,0,0,150,rk('#7C8C88',HAR,L_));x.globalAlpha=1})})}});
 // 196 ülke
 if(t<G3+.3)etiket('196 ÜLKE',172,828,asma((t-kb('s2',2))/.28,.9)*(1-eo((t-G3+.05)/.2)),HAR,KOY2,44);
 // tişörtün durumu
 const o={t,aski:1-eo((t-G5)/.25),tky:-46,tk:1,c1:1,c2:0,ty:1};
 o.rol=.05*Math.sin(t*2.1)*(1-kk)+(t<G2?.085*Math.exp(-t*1.8)*Math.cos(t*6.5):0);
 {const D=.12,r=q=>tx(q)-tx(q-D);o.sal=cl(-r(t)/60,-1.2,1.2)+.18*Math.sin(t*2.1-.7)*(1-kk)}
 const T1=kb('s1',1);o.rol+=son_(t-T1,20,5)*.05+son_(t-TK-.05,24,6)*.045;o.c2=eo((t-T1)/.35);
 // dönüş: s3 başında temiz yüzü gelir
 const dn=eio((t-G3-.02)/.6);if(t>G3&&dn<1)o.don=Math.cos(dn*Math.PI*2);
 if(t>G3+.17&&t<DZ){const b=eio((t-DZ+.35)/.35);o.tky=mix(-6,-46,b);o.c1=o.c2=o.ty=0;o.tk=t<TK-.02?0:mix(2.4,1,eo((t-TK+.02)/.13));o.hay=eo((t-TY)/.2)*(t<TK+.1?1:0);o.hayD=cl((t-TYE)/Math.max(.25,TK-TYE+.05));o.halka=eo((t-kb('s3',5))/.5)*(t<DZ-.3?1:1-eo((t-DZ+.3)/.2));}
 if(t>=DZ){o.halka=0;o.c1=eio((t-DZ)/.3);o.c2=eio((t-DZ-.28)/.25);o.ty=eio((t-IS+.18)/.62);
  o.dus=Math.max(0,t-BU-.02);if(o.dus>0){const g=1-eo((t-BU-.1)/.3);o.c1=g;o.c2=g}}
 if(t>=G5){o.ty=0;o.dus=0;o.c1=o.c2=0}
 // tişörtün içinden çıkan figür
 if(kk>0){const k=asma((t-G5-.05)/.4,.7),yf=t<YA?0:Math.min(t,GI+.5)*8.2;o.alt=govdeAlt(cl(k,0,1.05),yf);o.ust=kafa(Math.max(0,k));const d=eio((t-YA+.05)/.5);if(d<1&&d>0)o.don=Math.cos(d*Math.PI*2);o.rol+=t>YA?Math.sin(t*8.2)*.022:0;o.sal*=.4;o.tky=-20;
  x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(tx(t),tyy(t)+372*tss(t),190*tss(t),17*tss(t),0,0,7);x.fill()}
 const gt=eo((t-GI-.1)/.4);x.globalAlpha=1;
 if(gt<1)kirp_(()=>x.rect(0,0,W,kk>0?867:BOL),()=>tisort(tx(t),tyy(t),tss(t),o));
 // kalem
 if(t>DZ-.35&&t<BU+.3){const SX=tss(t),g=eo((t-DZ+.35)/.3),c_=eo((t-BU+.05)/.3);let a,b;if(t<DZ+.3){const u=eio((t-DZ)/.3);a=mix(-176,178,u);b=-46+Math.sin(u*6)*12}else if(t<IS-.18){const u=eio((t-DZ-.28)/.25);a=mix(172,-172,u);b=-30}else{const u=eio((t-IS+.18)/.62);a=mix(-175,185,u);b=66+Math.sin(u*40)*20*(1-u)}
  kalem_(tx(t)+a*SX+(1-g)*500+c_*560,630+b*SX-(1-g)*200+c_*150,.55)}
 // damga anında ışınlar
 {const l=t-TK;if(l>0&&l<.4){const q=l/.4;x.globalAlpha=1-q;for(let i=0;i<14;i++){const u=i*.4488,r0=mix(200,330,eo(q));ciz(tx(t)+Math.cos(u)*r0,625+Math.sin(u)*r0*.62,tx(t)+Math.cos(u)*(r0+60),625+Math.sin(u)*(r0+60)*.62,10,HAR)}x.globalAlpha=1}}
 // etiketler
 {const e=1-eo((t-G2)/.2);if(e>0)grup(812,806,0,e*(.9+.1*asma(t/.3,1)),()=>{rr(-222+4,-52+6,444,110,16,'rgba(0,0,0,.3)');rr(-222,-52,444,110,16,LAC);di(-222,-36,9,78,MER);met('TURABİ ÇAMKIRAN',4,-19,44,KREM);x.font='italic 600 29px "Inter Display","Inter"';x.fillStyle=HAR;x.textAlign='center';x.textBaseline='middle';x.fillText('iki kez Survivor şampiyonu',4,27);x.textAlign='left';x.textBaseline='alphabetic'})}
 etiket("Turabi'nin anlatımı",868,775,asma((t-kb('s4',4))/.26,.8)*(1-eo((t-G5)/.2)),LAC,KREM,36);
 // vinyet
 x.fillStyle=(()=>{const g=x.createRadialGradient(540,620,330,540,620,760);g.addColorStop(0,'rgba(3,18,20,0)');g.addColorStop(1,'rgba(3,18,20,.5)');return g})();x.fillRect(0,0,1080,990);
 kapanis(t)}
function kapanis(t){const l=t-G7;if(l<=0)return;x.save();x.beginPath();x.arc(300,640,eio(l/.42)*1250,0,7);x.clip();x.fillStyle=lg(0,340,0,900,[0,'#C4231F'],[1,'#F0583A']);x.fillRect(0,0,W,1000);
 x.save();x.translate(850,620);x.rotate(t*.06);for(let i=0;i<14;i++){x.rotate(6.2832/14);po([[0,0],[1300,-120],[1300,120]],'rgba(255,220,130,.13)')}x.restore();
 const e=asma((l-.12)/.3,.8);if(e>0)grup(350,630,-.012,e,()=>{met('Takip et',-6,-66,146,KREM);rr(-298,42,596,108,20,LAC);met('@sabahabertr',0,99,74,KREM)});
 const g=asma((l-.05)/.4,.9);tisort(840,640+(1-g)*300,.7,{t,aski:1,tk:1,tky:-46,c1:1,c2:1,ty:1,rol:.06*Math.sin(t*2.4)+son_(l-.3,7,3)*.1,sal:.25*Math.sin(t*2.4-.8)});
 for(const[a,b,i]of[[640,440,1],[1010,810,2],[90,800,3]])jeton(a,b+Math.sin(t*2+i)*8,32*cl(g),t*2.2+i);x.restore()}
// ---------- kanca altyazısı iki satır: kapakta kancanın tamamı okunsun. Öteki cümleler çatının altyazısıyla sürer
const altyaziA=altyazi;altyazi=t=>{const q=cum('s1');if(t>q.s+.22)return altyaziA(t);const k=q.k;let i=0;while(i<k.length-1&&t>=k[i+1].b-.03)i++;x.save();x.letterSpacing='-1px';const p=60;x.font=F(900,p);const S=[k.slice(0,3),k.slice(3)],w=S.map(s=>s.reduce((a,z)=>a+x.measureText(z.m).width,0)+(s.length-1)*18),T=Math.max(...w);
 rr(540-T/2-32,924,T+64,138,26,LAC);x.textBaseline='middle';S.forEach((s,j)=>{let a=540-w[j]/2;const y=961+j*64;for(const z of s){const g=x.measureText(z.m).width;if(z===k[i])rr(a-9,y-32,g+18,64,12,MER);x.fillStyle=KREM;x.fillText(z.m,a,y+4);a+=g+18}});x.restore()};
var SAHNE={kategori:'MAGAZİN',kaynak:'Hürriyet, Milliyet, CNN Türk',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'turuncu',vakit:'gece',
 sunucu:oyun([[0,'dinlen','saskin'],[kb('s1',3),'ikiEl','saskin'],[kb('s2',0)-.05,'dinlen','anlat'],[kb('s2',6),'yukari','yukari'],[kb('s2',9)+.2,'dinlen','sicak'],[kb('s3',0),'dinlen','merak'],[kb('s3',4)-.05,'yukariSol','yukariSol'],[kb('s3',5)+.3,'dinlen','ciddi'],
  [kb('s4',0),'dinlen','anlat'],[kb('s4',4),'gogus','ciddi'],[kb('s4',7)+.3,'dinlen','ciddi'],[kb('s5',3)-.05,'anlat','anlat'],[kb('s5',5)+.35,'dinlen','sicak'],[kb('s6',1)-.05,'ikiEl','saskin'],[kb('s6',6),'dinlen','anlat'],[kb('s7',0)-.05,'onay','gulus']])};
