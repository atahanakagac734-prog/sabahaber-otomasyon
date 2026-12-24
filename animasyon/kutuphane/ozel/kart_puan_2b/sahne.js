// Kart puanın yanmasın (24 Aralık 2026). Kesiti görünen binada tek dikey iniş: asansördeki kişi yanan puan kartını söndürür, kat kat iner.
// Kat i'nin tepesi i*FH, yer YR. Asansör ve kişi hep kamerayla iner. Çatı: animasyon/2b/ortak.js
LAC='#23262F';KREM='#FFF9EC';MER='#EE4F1A';HAR='#FFD23F';TUR='#2F8FD8';KOY='#3A3F4D';
const K=[0,3.1,7.4,11.7,15.9,19.5,21.1],FH=1040,YR=975,TEN='#D9A079',IX=178,OL=1.4;
const rr=(a,b,w,h,r,f,s,lw)=>{x.beginPath();x.roundRect(a,b,w,h,r);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw;x.stroke()}};
const met=(m,a,b,p,f,w=900,h='center')=>{x.font=F(w,p);x.fillStyle=f;x.textAlign=h;x.textBaseline='middle';x.fillText(m,a,b);x.textAlign='left';x.textBaseline='alphabetic'};
const grup=(a,b,r,s,f)=>{x.save();x.translate(a,b);x.rotate(r);x.scale(s,s);f();x.restore()};
const son_=(l,h,s)=>l>0?Math.exp(-l*s)*Math.sin(l*h):0;
const isik=(a,b,r,k='255,247,215',o=.7)=>{const g=x.createRadialGradient(a,b,10,a,b,r);g.addColorStop(0,`rgba(${k},${o})`);g.addColorStop(1,`rgba(${k},0)`);x.fillStyle=g;x.fillRect(a-r,b-r,2*r,2*r)};
const golge=(px,w,a=.2)=>{x.fillStyle=`rgba(20,22,34,${a})`;x.beginPath();x.ellipse(px,YR+8,w,8,0,0,7);x.fill()};
const yay=(a,b,c1,d,h,u)=>[mix(a,c1,u),mix(b,d,u)-4*h*u*(1-u)];
const uzuv=(a,b,a1,l1,a2,l2,w,k)=>{const c1=a+Math.sin(a1)*l1,d1=b+Math.cos(a1)*l1,c2=c1+Math.sin(a2)*l2,d2=d1+Math.cos(a2)*l2;x.beginPath();x.moveTo(a,b);x.lineTo(c1,d1);x.lineTo(c2,d2);x.lineCap=x.lineJoin='round';x.lineWidth=w;x.strokeStyle=k;x.stroke();x.lineCap='butt';return[c2,d2]};
// yüzsüz figür: ayak (0,0), boy ~245
function kisi(px,py,s,o){x.save();x.translate(px,py);x.scale(s*(o.yon||1),s);const c_=o.cok||0,ust=o.ust||TUR,pan=o.pan||LAC,kal=-98+c_*34;
 const bac=(d,k)=>{const e=uzuv(0,kal,c_*.9+d,48,-c_*.7-d*.2,48,22,k);rr(e[0]-9,e[1]-7,34,14,7,'#15171E')};
 if(!o.yarim){bac(-.13,rk(pan,'#000000',.25));bac(.12,pan)}x.translate(0,kal);x.rotate(o.egim||0);const ar=o.ar||[-.15,.1],on=o.on||[.15,.4];
 uzuv(-2,-72,ar[0],38,ar[1],36,17,rk(ust,'#000000',.2));rr(-25,-88,50,96,20,ust);if(o.onluk)rr(-18,-56,40,64,8,o.onluk);if(o.kravat){po([[4,-84],[14,-84],[12,-40],[8,-34],[3,-40]],o.kravat)}
 rr(-8,-104,17,24,6,rk(TEN,'#000000',.12));const sac=o.sac||'#3A231C';if(o.uzunsac)rr(-26,-132,24,58,12,sac);da(2,-122,24,TEN);
 x.save();x.beginPath();x.arc(2,-123,26,0,7);x.clip();x.fillStyle=sac;x.beginPath();x.moveTo(-30,-102);x.lineTo(-10,-105);x.lineTo(-6,-128);x.lineTo(30,-136);x.lineTo(30,-155);x.lineTo(-30,-155);x.fill();x.restore();
 const e=uzuv(0,-72,on[0],38,on[1],36,17,rk(ust,'#FFFFFF',.16));da(e[0],e[1],10,TEN);x.restore()}
// el hedefinden kol açıları
const kol=(hx,hy,s=OL,ix=IX,cok=0)=>{const a=(hx-ix)/s,b=(hy-(YR-s*(170-cok*34)))/s,d=Math.min(75,Math.hypot(a,b)),y=Math.atan2(a,b),o=Math.acos(d/76);return[y-o,y+o]};
const puan=(px,py,r,d=0)=>grup(px,py,d,1,()=>{da(r*.07,r*.08,r,'#A86A08');da(0,0,r,HAR);da(0,0,r*.78,'#F7B52C');met('P',0,r*.07,r*1.15,'#8A5208')});
const kagit_=(m,w,h,k=KREM,c1=LAC,p=30)=>{rr(-w/2+5,-h/2+6,w,h,8,'rgba(20,22,34,.22)');rr(-w/2,-h/2,w,h,8,k);met(m,0,-h*.18,p,c1);di(-w*.36,h*.1,w*.72,6,'#C9C4B8');di(-w*.36,h*.25,w*.5,6,'#C9C4B8')};
const tik=(a,b,r,l,k='#1E9E63')=>{const e=asma(l/.28,1.2);if(e<=0)return;grup(a,b,0,e,()=>{da(0,0,r,k);x.beginPath();x.moveTo(-r*.45,r*.02);x.lineTo(-r*.1,r*.38);x.lineTo(r*.48,-r*.34);x.lineWidth=r*.24;x.lineCap=x.lineJoin='round';x.strokeStyle=KREM;x.stroke();x.lineCap='butt'})};
// ---------- alev: taban (0,0), boy h
const dil=(px,py,w,h,e,k)=>{x.beginPath();x.moveTo(px-w,py);x.bezierCurveTo(px-w*1.2,py-h*.45,px-w*.1+e,py-h*.55,px+e*1.6,py-h);x.bezierCurveTo(px+w*.5+e,py-h*.6,px+w*1.3,py-h*.4,px+w,py);x.quadraticCurveTo(px,py+w*.7,px-w,py);x.fillStyle=k;x.fill()};
// ---------- 0: yanan puan kartı
const KX=350,KY=478,KW=640,KG=400,SU=3.02,VUR=3.2;
const onde=egri([[-.5,18],[0,40],[1.2,130],[2.2,215],[3.2,285],[9,287]]);
const kenar=(y,t)=>onde(t)+13*Math.sin(y*.031+t*2.6)+8*Math.sin(y*.083-t*3.7)+5*Math.sin(y*.17+1);
const pX=i=>KX+75+(i%5)*122,pY=i=>KY+185+(i>4)*125;
const ALIN=[3.55,3.62,3.69,3.76,3.83,3.9],KAL=[7,2,8,3,9,4];   // kurtulan puanlar
function yanan(t){const sn=1-eio((t-VUR)/.28),t2=Math.min(t,VUR+.2);
 isik(KX+onde(t),660,620,'255,150,60',.62*sn+.08*sn*Math.sin(t*17)+.05);
 di(KX+470,KY+KG-6,44,YR-KY-KG+6,KOY);di(KX+400,YR-20,184,20,KOY);golge(KX+490,170);
 x.save();x.beginPath();x.moveTo(KX+KW+9,KY-9);for(let y=0;y<=KG;y+=10)x.lineTo(KX+kenar(y,t2),KY+y);x.lineTo(KX+KW+9,KY+KG+9);x.closePath();x.save();x.clip();
 rr(KX,KY,KW,KG,34,TUR);x.save();x.beginPath();x.roundRect(KX,KY,KW,KG,34);x.clip();po([[KX+380,KY],[KX+KW,KY],[KX+KW,KY+KG],[KX+180,KY+KG]],'#287FC4');x.restore();
 met('PUAN KARTI',KX+KW-34,KY+66,62,KREM,900,'right');
 for(let i=0;i<10;i++){const j=KAL.indexOf(i),a=j<0?9:ALIN[j];da(pX(i),pY(i),47,'#1E67A3');if(t<a)puan(pX(i),pY(i),43)}
 // kömürleşen kenar
 for(const[w,k]of[[46,'rgba(60,28,14,.55)'],[24,'#2A1712'],[9,rk('#4A3A34','#FFB02E',sn)]]){x.beginPath();for(let y=-10;y<=KG+10;y+=10)x.lineTo(KX+kenar(y,t2)+(w==9?3:0),KY+y);x.lineWidth=w;x.strokeStyle=k;x.lineJoin='round';x.stroke()}x.restore();x.restore();
 // alevler
 if(sn>0)for(const[b,k]of[[1,MER],[.68,'#FF9A1F'],[.38,'#FFE36B']])for(let i=0;i<8;i++){const y=KG*(i+.7)/8,q=.75+.25*Math.sin(t*(11+i%3*2)+i*2.1),h=(118+50*rnd(i+3))*q*b*sn;dil(KX+kenar(y,t2)-14*b,KY+y+8,(30+8*rnd(i))*b*(.4+.6*sn),h,12*Math.sin(t*8+i*1.7)-8,k)}
 // yanan puan dumana döner; kıvılcım
 for(const i of[0,5,1,6]){let y0=t;for(let q=0;q<=t;q+=.05)if(KX+kenar(pY(i)-KY,q)>pX(i)){y0=q;break}const l=t-y0;if(l>0&&l<1.1)for(let j=0;j<4;j++){x.globalAlpha=.6*(1-l/1.1);da(pX(i)-14+j*12-20*l,pY(i)-150*eo(l/1.1)-j*12,(16+26*l)*(.7+.4*rnd(j+i)),'#9AA0B5')}}x.globalAlpha=1;
 for(let i=0;i<9;i++){const q=(t*.8+rnd(i))%1,y=KG*rnd(i+20);x.globalAlpha=(1-q)*sn;da(KX+onde(t)-30+40*Math.sin(q*5+i),KY+y-230*q,5,HAR)}x.globalAlpha=1;
 // su ve buhar
 const l=t-SU;if(l>0&&l<.75)for(let i=0;i<22;i++){const u=(l-.004*i)/.24;if(u<0)continue;const hy=KY+KG*(.05+.9*rnd(i+40)),hx=KX+290;if(u<1){const p=yay(300,735,hx,hy,60,u);da(p[0],p[1],15+14*rnd(i),i%3?'#7CC9F5':'#C8EBFF')}else{const v=(l-.004*i-.24);x.globalAlpha=cl(1-v/.4);da(hx+(rnd(i)-.6)*220*eo(v/.4),hy+420*v*v-60*v,10*(1-v),'#7CC9F5')}}x.globalAlpha=1;
 const b=t-VUR;if(b>0&&b<1.5)for(let i=0;i<11;i++){x.globalAlpha=.8*(1-b/1.5);da(KX+onde(t)+(rnd(i)-.5)*160,KY+KG*rnd(i+7)-190*eo(b/1.5),(22+52*eo(b/.9))*(.6+.6*rnd(i+2)),'#DDE3F0')}x.globalAlpha=1}
// ---------- kova
function kova(t,o){const L=6.55;if(o){x.beginPath();x.ellipse(0,0,42,10,0,0,7);x.fillStyle='#8F2D0C';x.fill();const n=t<SU?0:ALIN.filter(a=>t>a+.42).length*(t<5.05?1:0);if(t<SU){x.beginPath();x.ellipse(0,3,36,8,0,0,7);x.fillStyle='#7CC9F5';x.fill()}for(let i=0;i<n;i++)puan(-24+(i%3)*24,4-(i>2)*18,20,i);
  po([[-42,0],[42,0],[32,78],[-32,78]],MER);po([[12,0],[42,0],[32,78],[8,78]],'#D13F0E');di(-39,16,78,8,KREM)}
 else{x.beginPath();x.arc(0,2,42,3.1416,0);x.lineWidth=6;x.strokeStyle='#C9CDD8';x.stroke()}}
// ---------- 1: kasa
const URN=[[640,5.35],[765,5.6],[890,5.85]];
const urun=(i,px,py,r,s=1)=>grup(px,py,r,s,()=>{if(i==0){po([[-26,-40],[26,-40],[14,-62],[-14,-62]],'#E6E1D5');rr(-26,-40,52,80,4,KREM);di(-26,-8,52,26,TUR)}else if(i==1){da(-12,6,28,'#D8402A');da(12,6,28,'#D8402A');di(-3,-38,6,20,'#6B4224');x.beginPath();x.ellipse(14,-32,14,7,-.5,0,7);x.fillStyle='#4E9A3C';x.fill()}else{rr(-46,-24,92,56,26,'#C98338');for(const q of[-22,2,26])ciz(q-6,-14,q+6,6,7,'#F0C07A')}});
function market(t){const l=t-4.9;isik(700,640,560,'255,255,240',.8);
 rr(370,372,620,104,16,LAC);met('SON HAFTA',392,424,46,HAR,900,'left');for(let i=0;i<7;i++){const a=690+i*41;rr(a,404,35,40,6,KREM);const q=eo((l-.25-i*.26)/.16);if(q>0){ciz(a+7,412,a+7+21*q,412+24*q,7,MER);if(q>.5)ciz(a+28,412,a+28-21*(q-.5)*2,412+24*(q-.5)*2,7,MER)}}
 rr(560,604,440,16,5,'#B97A3D');for(const a of[590,960])di(a,620,12,20,'#8E5A2A');URN.forEach(([a,s],i)=>{if(t<s)urun(i,a,i==0?564:572,0)});
 // kasiyer, tezgah, kasa
 kisi(700,YR,1.3,{ust:'#7A5BC7',onluk:HAR,yon:1,uzunsac:1,sac:'#5A3420',on:[mix(.4,1.0,eio((t-5.2)/.3)),mix(1.0,1.75,eio((t-5.2)/.3))],egim:.06*Math.sin(cl((t-6.3)/.5)*3.14)});
 rr(350,805,650,170,10,'#4B8A5A');di(350,805,650,20,'#6DB37E');for(let i=0;i<6;i++)di(385+i*105,845,60,130,'#437D51');
 const d=t-5.2,gs=d>0&&t<6.1?3*Math.sin(t*30):0;rr(440,700+gs*.4,170,105,14,LAC);rr(458,716+gs*.4,134,48,8,'#BDF0C9');met('PUAN',525,742+gs*.4,36,LAC);rr(462,776+gs*.4,126,10,5,'#0F1117');
 tik(610,700,30,t-6.15);
 // poşet
 const p=1+.09*son_(t-URN[0][1]-.42,18,6)+.09*son_(t-URN[1][1]-.42,18,6)+.09*son_(t-URN[2][1]-.42,18,6);x.beginPath();x.arc(870,690,34,3.1416,0);x.lineWidth=9;x.strokeStyle='#A65F2A';x.stroke();
 URN.forEach(([a,s],i)=>{const u=(t-s)/.42;if(u>0&&u<1){const q=yay(a,568,870,720,95,eio(u)*.4+u*.6);urun(i,q[0],q[1],u*2.2*(i%2?1:-1),mix(1,.8,u))}});
 grup(870,805,0,1,()=>{x.scale(2-p,p);po([[-72,-118],[72,-118],[64,0],[-64,0]],'#E2A15C');po([[36,-118],[72,-118],[64,0],[34,0]],'#CC8840');if(t>6.2)grup(-14,-58,0,asma((t-6.2)/.3),()=>{x.beginPath();x.moveTo(0,26);x.bezierCurveTo(-46,-8,-28,-38,0,-16);x.bezierCurveTo(28,-38,46,-8,0,26);x.fillStyle=MER;x.fill()})})}
// ---------- 2: telefon ve büyüteç
function ekran(t){rr(366,366,424,610,46,LAC);rr(384,386,388,590,30,KREM);x.save();x.beginPath();x.roundRect(384,386,388,590,30);x.clip();di(384,386,388,82,TUR);met('KARTIM',578,430,44,KREM);
 const l=t-8.2;rr(402,488,352,214,18,'#FFEFB8');met('PUAN BAKİYESİ',578,517,41,LAC);for(let i=0;i<6;i++){const e=asma((l-.05-i*.08)/.25);if(e>0)grup(444+i*53,634,0,e,()=>puan(0,0,29))}
 const v=eio((t-9.55)/.3),n=.5+.5*Math.sin(t*9);rr(402,722,352,234,18,rk('#EDE8DC','#FFD9C6',v));met('SON KULLANIM',578,750,41,LAC);
 grup(578,876,.07*Math.sin(t*15)*v*(1-eio((t-10.7)/.4)),1,()=>{rr(-72,-62,144,134,14,'#FFFFFF');rr(-72,-62,144,40,12,MER);for(const q of[-40,40])rr(q-6,-76,12,30,5,LAC);for(let i=0;i<8;i++){const a=-48+(i%4)*32,b=6+(i>3)*34;rr(a-11,b-11,22,22,4,i==7?rk('#EE4F1A','#FFD23F',n*v):'#D6D1C4')}});x.restore()}
const lx=egri([[7.7,330],[8.35,610],[9.3,560],[9.75,590],[11.3,585]]),ly=egri([[7.7,740],[8.35,640],[9.25,638],[9.7,876],[11.3,872]]);
function kontrol(t){isik(580,680,560,'255,255,255',.7);ekran(t);
 // saklama kutusu
 golge(905,100);rr(820,800,176,30,6,'#8A5A2C');[2,1,0].forEach(i=>{const[m,s]=[['KOŞULLAR',9.9],['MESAJ',10.25],['E-POSTA',10.6]][i];const u=ei((t-s)/.5);if(t>s)grup(908+(i-1)*10,mix(300,[776,706,636][i],u),mix(.5*(i-1.1),[-.12,.09,-.03][i],u)+.05*son_(t-s-.5,16,6),1,()=>kagit_(m,150,130,[KREM,'#D7F0FF','#FFE3D6'][i],LAC,28))});
 rr(816,815,184,160,10,'#C98A48');rr(816,815,184,34,8,'#DDA462');met('SAKLA',908,908,46,KREM);
}
function mercek(t){const a=lx(t),b=ly(t),h=el1(t),r=95*asma((t-7.7)/.35,.5);if(r<=0)return;const y=Math.atan2(b-h[1],a-h[0]);ciz(h[0],h[1],a-Math.cos(y)*r,b-Math.sin(y)*r,20,MER);ciz(h[0],h[1],mix(h[0],a,.25),mix(h[1],b,.25),26,LAC);
 x.save();x.beginPath();x.arc(a,b,r,0,7);x.clip();x.translate(a,b);x.scale(1.32,1.32);x.translate(-a,-b);ekran(t);x.restore();x.beginPath();x.arc(a,b,r,0,7);x.lineWidth=17;x.strokeStyle=MER;x.stroke();x.beginPath();x.arc(a,b,r-20,3.6,4.5);x.lineWidth=9;x.strokeStyle='rgba(255,255,255,.85)';x.stroke()}
// ---------- 3: gişe ve 20 gün
const AT=12.72,GEL=13.12,G0=13.25,G1=14.75,CV=14.95;
function gise(t){isik(700,660,560,'255,255,245',.75);
 rr(350,520,300,455,14,'#5B4FB0');rr(334,470,332,80,14,LAC);met('BANKA · MAĞAZA',500,511,35,HAR);rr(376,574,248,200,12,'#D9F2FF');
 x.save();x.beginPath();x.rect(376,574,248,200);x.clip();const o=t-GEL,s=o>0&&t<CV?Math.max(0,Math.sin(o*8)):0;kisi(515,930,1.3,{yarim:1,ust:KREM,kravat:MER,yon:-1,sac:'#8D8078',on:[.5+.7*s,1.5+.5*s],egim:.05*s});x.restore();
 rr(350,774,300,30,6,'#7A6DD0');rr(405,834,190,24,12,'#171922');
 }
function zarfOn(t){
 const u=(t-AT)/(GEL-AT);if(t>12&&u<1.25){const h=el1(t),q=u<=0?[h[0]+24,h[1]-12]:yay(h[0]+24,h[1]-12,500,846,190,Math.min(1,u)),k=u>1?1-(u-1)/.25:1;x.save();x.beginPath();x.rect(0,0,1080,u>.7?846:1040);x.clip();grup(q[0],q[1]+(1-k)*60,u<0?-.1:-.1+.5*Math.sin(u*3.14),asma((t-12)/.3),()=>{rr(-68,-44,136,88,8,KREM);x.beginPath();x.moveTo(-66,-42);x.lineTo(0,4);x.lineTo(66,-42);x.lineWidth=6;x.strokeStyle='#CFC8B6';x.stroke();met('İTİRAZ',0,20,33,MER)});x.restore()}
}
function pano(t){
 rr(686,372,318,480,18,LAC);met('EN GEÇ',845,402,32,KREM,800);const p=1+.12*son_(t-G1-.02,14,5);grup(845,472,0,p,()=>met('20 GÜN',0,0,72,HAR));
 for(let i=0;i<20;i++){const a=708+(i%5)*56,b=520+Math.floor(i/5)*78,l=t-(G0+(G1-G0)*eio((i+1)/20*.86+.07));rr(a,b,48,66,8,KOY);if(l>0)grup(a+24,b+33,0,asma(l/.18,1.2),()=>{rr(-24,-33,48,66,8,i==19?MER:KREM);met(i+1,0,3,30,i==19?KREM:LAC)})}
}
function cevapOn(t){
 const v=t-CV;if(v>0){const e=eio(v/.5),w=eio((v-.12)/.45),a=mix(500,396,w),b=mix(846,700,e);x.save();x.beginPath();x.rect(0,0,1080,v<.22?846:1040);x.clip();grup(a,b,-.06+.12*Math.sin(w*3),mix(.8,1.05,e),()=>{rr(-107,-79,224,170,8,'rgba(20,22,34,.25)');rr(-112,-85,224,170,8,'#FFFFFF');met('GEREKÇELİ',0,-46,36,LAC);met('CEVAP',0,-4,44,MER);di(-80,32,160,7,'#CFC8B6');di(-80,52,110,7,'#CFC8B6')});x.restore()}}
// ---------- 4: hakem heyeti
function heyet(t){isik(700,600,580,'255,250,230',.75);
 rr(372,366,628,92,16,LAC);met('TÜKETİCİ HAKEM HEYETİ',686,414,49,HAR);
 [[665,'#2F8FD8',0,'#3A231C'],[797,'#7A5BC7',1,'#5A3420'],[929,'#3E8E5E',0,'#8D8078']].forEach(([a,k,u,s],i)=>{const b=Math.max(0,Math.sin(cl((t-17.75-i*.14)/.45)*3.14));kisi(a,YR+38,1.55,{yarim:1,ust:k,uzunsac:u,sac:s,yon:-1,kravat:u?null:KREM,egim:.10*b,on:[.6,1.7],ar:[-.3,.8]})});
 rr(596,800,408,175,12,'#9A5B34');di(596,800,408,22,'#C07A48');for(let i=0;i<3;i++)rr(616+i*127,845,108,105,8,'#87502D');
 // terazi
 const l=t-17.2,y=(l<0?.2:.2*Math.exp(-l*2.2)*Math.cos(l*8)),cx=478,cy=590,R=98;golge(cx,80);di(cx-9,cy,18,YR-cy,LAC);rr(cx-66,YR-22,132,22,8,LAC);
 grup(cx,cy,y,1,()=>{rr(-R-8,-8,2*R+16,16,8,LAC)});da(cx,cy,19,MER);
 for(const s of[-1,1]){const a=cx+s*R*Math.cos(y),b=cy+s*R*Math.sin(y);ciz(a,b,a-52,b+130,5,KOY);ciz(a,b,a+52,b+130,5,KOY);if(s>0){puan(a-24,b+106,25);puan(a+26,b+106,25);puan(a,b+68,25)}else if(l>0)grup(a,b+84,-.04,1,()=>dosya());x.beginPath();x.arc(a,b+128,56,0,3.1416);x.fillStyle=HAR;x.fill()}
}
function dosyaOn(t){if(t<17.2&&t>15.9){const h=el1(t);grup(h[0]+22,h[1]-8,.1*Math.sin(t*6),1,dosya)}}
const dosya=()=>{rr(-44,-52,88,96,7,TUR);rr(-36,-44,72,80,4,KREM);met('DOSYA',0,-22,20,LAC);di(-26,0,52,6,'#CFC8B6');di(-26,14,36,6,'#CFC8B6')};
// ---------- asansör ve kişi
const DUR=[4.95,8.0,12.3,16.55],kam=egri([[4.1,0],[4.95,FH],[7.15,FH],[8.0,2*FH],[11.45,2*FH],[12.3,3*FH],[15.7,3*FH],[16.55,4*FH],[21,4*FH]]);
const HX=egri([[0,236],[.7,250],[1.4,240],[2.45,244],[2.88,118],[3.04,282],[3.4,276],[4.9,270],[5.05,250],[5.3,276],[5.75,276],[6.1,246],[7.15,244],[7.6,262],[11.3,262],[11.9,232],[12.4,232],[12.6,150],[12.76,282],[13.2,246],[14.9,246],[15.35,276],[15.9,240],[16.6,232],[16.9,206],[17.18,282],[17.45,240],[21,240]]);
const HY=egri([[0,800],[.7,786],[1.4,802],[2.45,800],[2.88,770],[3.04,700],[3.4,770],[4.9,776],[5.05,790],[5.3,690],[5.75,690],[6.1,800],[7.15,806],[7.6,742],[11.3,742],[11.9,770],[12.4,770],[12.6,730],[12.76,690],[13.2,800],[14.9,800],[15.35,720],[15.9,760],[16.6,750],[16.9,770],[17.18,690],[17.45,800],[21,800]]);
const el1=t=>[HX(t),HY(t)];
const kR=egri([[0,0],[2.45,0],[2.88,.75],[3.05,-1.35],[3.2,-1.5],[3.45,0],[5.05,.15],[5.32,-1.95],[5.75,-1.95],[6.1,0],[21,0]]);
function kabin(){rr(52,540,258,YR-540,14,'#8E94A6');rr(66,556,230,YR-556,8,'#F3F1EA');isik(180,600,210,'255,240,190',.8);rr(120,552,120,14,7,HAR);di(66,840,230,8,'#C3C7D2')}
function asansor(t){let d=0;for(const s of DUR)d+=7*son_(t-s,16,6);x.save();x.translate(0,d);
 di(172,-1200,7,1742,'#15171E');di(188,-1200,7,1742,'#15171E');kabin();rr(46,YR,270,24,6,MER);
 const h=el1(t),kork=cl(1-(t-2.4)/.3)*(t<2.7),se=eio((t-18.1)/.25),z=se*Math.abs(Math.sin((t-18.1)*6.5))*22,c_=.1*kork*(1+.4*Math.sin(t*9))+.22*Math.sin(cl((t-2.5)/.5)*3.14)+.12*Math.max(0,DUR.reduce((a,s)=>a+son_(t-s+.06,10,5),0));
 const el=k=>{if(t<7.2)grup(h[0],h[1],kR(t),1,()=>{x.translate(0,42);kova(t,k)});else if(!k)return;else{const u=eio((t-7.2)/.35);grup(mix(h[0],108,u),mix(h[1]+42,YR-80,u),0,1,()=>{kova(9,0);kova(9,1)})}};
 el(0);if(t>=7.2)el(1);
 const kl=kol(h[0],h[1],OL,IX,c_);kisi(IX,YR-z,OL,{ust:'#E9425B',pan:'#2C3E73',sac:'#2B1A18',cok:c_,on:se>0?[mix(kl[0],2.3,se),mix(kl[1],2.8,se)]:kl,ar:se>0?[mix(-.2,-2.3,se),mix(.1,-2.8,se)]:kork>0?[mix(-.2,-2.2,kork),mix(.1,-2.75,kork)]:[-.25,.15]});
 if(t<7.2)el(1);x.restore()}
// ---------- dünya
const DV=[['#2E3560','#343C6B'],['#FFE58A','#FBDC78'],['#A9DCF5','#9BD3EF'],['#A9E5C6','#9ADBB9'],['#FFCBA6','#FAC095']];
function sahne(t){const C=kam(t);x.save();x.translate(0,-C);
 [yanan,market,kontrol,t=>{gise(t);pano(t)},heyet].forEach((f,i)=>{const O=i*FH;if(Math.abs(O-C)>=FH+200)return;x.save();x.translate(0,O);di(0,-10,W,FH+20,DV[i][0]);for(let q=0;q<9;q++)di(320+q*120,0,56,YR,DV[i][1]);
  if(i==0){rr(420,60,190,170,12,'#4A5390');da(560,110,26,'#F6F0D0');rr(760,60,190,170,12,'#4A5390')}else for(const a of[480,840]){di(a-3,0,6,150,LAC);po([[a-52,196],[a+52,196],[a+26,146],[a-26,146]],LAC);da(a,198,20,HAR)}
  di(0,-10,322,FH+20,'#4A4F60');for(let q=0;q<8;q++)di(0,q*135+20,322,6,'#424757');di(0,0,46,FH,'#363A48');di(312,0,16,FH,LAC);
  f(t);di(328,YR,W,65,LAC);di(328,YR,W,12,i?'#8C6A4A':KOY);x.restore()});
 x.save();x.translate(0,C);asansor(t);
  if(t>11.8){x.save();x.translate(0,3*FH-C);zarfOn(t);cevapOn(t);x.restore()}if(t>16){x.save();x.translate(0,4*FH-C);dosyaOn(t);x.restore()}
 // kurtulan puanlar kovaya atlar
 KAL.forEach((i,j)=>{const u=(t-ALIN[j])/.45;if(u>0&&u<1){const p=yay(pX(i),pY(i),272,800,190,u);puan(p[0],p[1],mix(43,22,u),-u*6)}});
 // kasaya dökülen puanlar
 if(t>5.1&&t<6.4)for(let i=0;i<6;i++){const l=t-5.2-i*.09;if(l<0){continue}const a=l/.26;if(a<1){const p=yay(345,718,392+i*4,783,30,a);puan(p[0],p[1],23,a*5)}else{const v=eio((l-.26)/.3);if(v<1)puan(mix(392+i*4,500,v),783,23*(1-.4*v),5+v*5)}}
 if(t>7.6&&t<11.75){x.save();x.globalAlpha=1-eio((t-11.35)/.3);if(kam(t)<2*FH-1){x.translate(0,2*FH-C)}mercek(t);x.restore()}
 x.restore();x.restore()}
var SAHNE={kategori:'TÜKETİCİ',kaynak:'AA',kes:K,ciz:sahne,
 yazi:[{b:'Kart puanın yanmasın, bazılarında son hafta.',v:['yanmasın,'],p:84},
 {b:'Puanlarını tarihi geçmeden kullan',v:['tarihi','geçmeden'],a:'Yıl biterken bazı mağaza, banka ve kredi kartlarında puanlar silinebiliyor.'},
 {b:'Puan bakiyene ve son kullanım tarihine bak',v:['son','kullanım','tarihine'],a:'Gelen mesajları, e-postaları ve kampanya koşullarını da sakla.'},
 {b:'Haksız silindiyse önce yazılı başvur',v:['yazılı','başvur'],a:'Kartı çıkaran kuruluş 20 gün içinde gerekçeli cevap vermek zorunda.'},
 {b:'Tüketici hakem heyetine de başvurabilirsin',v:['hakem','heyetine'],a:'Bu yol, uyuşmazlığın türüne ve parasal sınırlara göre açık.'}],
 kapanis(l){const e=asma((l-.2)/.4,.7);for(let i=0;i<3;i++){const u=cl((l-.42-i*.09)/.35),h=Math.abs(Math.sin((l-i*.12)*5))*14;if(u>0)puan(690+i*120,mix(1240,1085-(i==1)*22,eo(u))-h*u,44,.1*Math.sin(l*5+i))}
  grup(810,1290+700*(1-e),-.07+.03*Math.sin(l*3),1,()=>{rr(-190,-112,392,250,28,'rgba(35,38,47,.35)');rr(-200,-122,392,250,28,TUR);po([[40,-122],[164,-122],[192,-94],[192,100],[164,128],[-60,128]],'#287FC4');met('PUAN KARTI',-4,-60,52,KREM);for(let i=0;i<3;i++)puan(-120+i*116,46,44)})}};
