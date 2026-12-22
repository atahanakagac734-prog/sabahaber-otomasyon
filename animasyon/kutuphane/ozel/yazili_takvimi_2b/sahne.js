// 1. dönem 2. ortak yazılı tarihleri (22 Aralık 2026, elle haber). Tek yatay çekim, kahraman: kurşun kalem. Çatı: animasyon/2b/ortak.js
LAC='#2A1B4A';KREM='#FFF6E3';MER='#EE4266';HAR='#FFC531';TUR='#2FAF9F';KOY='#4A3478';
const K=[0,3.0,7.0,11.7,16.5,20.1,21.6],YER=985,Z=[0,1180,3280,4460,5640],TAS=190;
const rr=(a,b,w,h,r,f,s,lw)=>{x.beginPath();x.roundRect(a,b,w,h,r);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw;x.stroke()}};
const met=(m,a,b,p,f,w=900,h='center')=>{x.font=F(w,p);x.fillStyle=f;x.textAlign=h;x.textBaseline='middle';x.fillText(m,a,b);x.textAlign='left';x.textBaseline='alphabetic'};
const grup=(a,b,r,s,f)=>{x.save();x.translate(a,b);x.rotate(r);x.scale(s,s);f();x.restore()};
const yay=(l,h,s)=>l>0?Math.exp(-l*s)*Math.sin(l*h):0;
const kol=(a,b,c1,d1,c2,d2,w,k)=>{x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(c1,d1,c2,d2);x.lineCap='round';x.lineWidth=w;x.strokeStyle=k;x.stroke();x.lineCap='butt'};
// ---------- kalem: ayak (0,0), boy ~330. ez: ezilme, kos: koşu fazı, kolL/kolR: kol açısı, goz: 1 normal, 1.5 şaşkın, .15 kapalı
function kalem(px,py,s,o={}){x.save();x.translate(px,py);x.scale(s,s);const e=o.ez||0,f=o.kos;x.rotate(o.egim||0);
 for(const q of[-1,1]){const a=f==null?0:Math.sin(f+(q>0?0:3.14)),y=f==null?0:Math.max(0,Math.cos(f+(q>0?0:3.14)))*22;kol(q*18,-62+e*20,q*20+a*26+e*q*22,-34,q*20+a*40,-6-y,13,LAC);rr(q*20+a*40-10,-14-y,36,16,8,MER)}
 x.translate(0,-52+e*26);x.scale(1+e*.16,1-e*.2);
 const K1=o.kolL??.5,K2=o.kolR??.5;kol(-42,-96,-84,-96+20*Math.cos(K1),-42-74*Math.sin(K1),-96+74*Math.cos(K1),13,LAC);
 rr(-45,-34,90,40,12,'#F58BA0');di(-46,-50,92,22,'#C9CED8');di(-46,-43,92,4,'#9AA0AF');di(-45,-196,90,148,HAR);di(-45,-196,26,148,'#FFD869');di(21,-196,24,148,'#EBA21F');
 po([[-45,-195],[0,-286],[45,-195]],'#F3CFA0');po([[-45,-195],[-30,-206],[-15,-195],[0,-206],[15,-195],[30,-206],[45,-195]],HAR);po([[-16,-254],[0,-286],[16,-254]],LAC);
 const g=o.goz??1,gz=(T_%2.7)<.1&&g==1?.12:g;for(const q of[-1,1]){x.beginPath();x.ellipse(q*19+4,-150,14*Math.min(1.25,Math.max(1,g)),17*gz,0,0,7);x.fillStyle='#FFF';x.fill();if(gz>.4)da(q*19+4+(o.bak||0)*5,-149,g>1.2?5:7.5,LAC);else ciz(q*19-8,-150,q*19+16,-150,5,LAC)}
 x.beginPath();if(o.agiz=='o')x.ellipse(4,-112,9,13,0,0,7);else if(o.agiz=='uz')x.arc(4,-102,13,3.4,6.0);else x.arc(4,-122,15,.2,2.94);if(o.agiz=='o'){x.fillStyle=LAC;x.fill()}else{x.strokeStyle=LAC;x.lineWidth=6;x.stroke()}
 if(o.ek)o.ek();kol(42,-96,84,-96+20*Math.cos(K2),42+74*Math.sin(K2),-96+74*Math.cos(K2),13,LAC);x.restore()}
const sapka=()=>{po([[-38,-228],[4,-330],[46,-228]],MER);for(const[a,b]of[[-8,-250],[14,-262],[2,-290]])da(a,b,7,KREM);da(4,-330,13,KREM)};
// ---------- düşerek dönen takvim yaprağı
function pano(px,py,w,h,eski,yeni,k){const yar=(f,u)=>{x.save();x.beginPath();x.rect(-w/2,u?-h/2:0,w,h/2);x.clip();f();x.restore()};x.save();x.translate(px,py);yar(yeni,1);yar(k<1?eski:yeni,0);
 if(k>0&&k<1){const a=k*k*(3-2*k),z=Math.cos(a*3.1416);x.save();x.scale(1,Math.max(.02,Math.abs(z)));a<.5?yar(eski,1):yar(yeni,0);x.restore()}di(-w/2,-3,w,6,'rgba(42,27,74,.35)');x.restore()}
const yaprak=(n,ay,k,z)=>()=>{rr(-210,-160,420,320,22,z||KREM);met(n,0,-34,210,k);met(ay,0,108,64,k)};
let T_=0;
const cam=egri([[2.7,0],[3.5,Z[1]],[4.1,Z[1]+40],[6.1,Z[1]+990],[6.6,Z[1]+1080],[7.4,Z[2]],[11.3,Z[2]+8],[12.1,Z[3]],[16.1,Z[3]+8],[16.95,Z[4]]]);
const bolge=(i,gen,f)=>{const c_=cam(T_);if(c_>Z[i]+gen+60||c_+1080<Z[i]-60)return;x.save();x.translate(Z[i],0);f();x.restore()};
const kar=(w,n,hiz,a)=>{for(let i=0;i<n;i++)da(rnd(i*3)*w+24*Math.sin(T_*1.2+i),340+(rnd(i)*700+T_*(50+70*rnd(i+50))*hiz)%700,3+4*rnd(i*7),a)};
// ---------- 0: yılbaşı gecesi, takvim 4 Ocak'a döner
function yilbasi(t){const g=x.createLinearGradient(0,340,0,1040);g.addColorStop(0,'#1D1238');g.addColorStop(1,'#6A3B8C');x.fillStyle=g;x.fillRect(-60,300,1240,760);
 for(let j=0;j<6;j++){const p=(t+.5-j*.36)/1.1;if(p>0&&p<1&&t<2.6)for(let i=0;i<14;i++){const a=i*.4488,r=130*eo(p);x.globalAlpha=1-p;const u=[150,330,960,90,420,1010][j],v=[470,400,430,620,560,900][j]+30*p*p;ciz(u+Math.cos(a)*r*.7,v+Math.sin(a)*r*.7,u+Math.cos(a)*r,v+Math.sin(a)*r,8,[HAR,'#7BE0D2',MER,KREM][j%4])}}x.globalAlpha=1;
 x.beginPath();x.moveTo(-60,372);for(let i=0;i<=6;i++)x.quadraticCurveTo(-60+i*200+100,430,-60+(i+1)*200,372);x.strokeStyle=KREM;x.lineWidth=4;x.stroke();for(let i=0;i<14;i++)da(-10+i*86,392+10*Math.sin(i*2.7),13,(Math.floor(t*4)+i)%3?[HAR,MER,'#7BE0D2'][i%3]:KREM);
 const q=x.createRadialGradient(690,640,30,690,640,460);q.addColorStop(0,'rgba(255,214,120,.5)');q.addColorStop(1,'rgba(255,214,120,0)');x.fillStyle=q;x.fillRect(180,340,980,700);
 const D=[[.35,.3],[.8,.22],[1.08,.2],[1.34,.26]],Y=[['31','ARALIK',KOY],['1','OCAK',KOY],['2','OCAK',KOY],['3','OCAK',KOY],['4','OCAK',KREM,MER]].map(a=>yaprak(...a));let i=0;while(i<3&&t>=D[i+1][0])i++;
 const k=cl((t-D[i][0])/D[i][1]),sar=yay(t-1.95,38,6)*9;x.save();x.translate(690+sar,650);x.rotate(.02*yay(t-1.95,20,4));rr(-236,-206,472,392,30,LAC);pano(0,0,420,320,Y[i],Y[i+1],k);for(const s of[-110,110])rr(s-10,-222,20,66,10,'#C9CED8');
 const d=(t-1.8)/.15;if(d>0){const z=mix(2.4,1,ei(d));x.globalAlpha=cl(d*2);grup(20,214,-.1,z,()=>{rr(-190,-58,380,116,16,HAR,LAC,9);met('YAZILI!',0,4,88,LAC)});x.globalAlpha=1}x.restore();
 di(-60,YER,1400,80,'#8A4F7D');di(-60,YER,1400,10,'#B56C93');kar(1180,34,1,'rgba(255,250,240,.75)')}
// ---------- 1: gün taşları 4..12
const GUN=['Pzt','Sal','Çar','Per','Cum','Cmt','Paz','Pzt','Sal'],zam=i=>3.72+i*.285,tasX=i=>Z[1]+190+i*TAS,tasY=i=>i==5||i==6?862:[800,770,790,755,775,0,0,770,730][i];
function yol(t){const g=x.createLinearGradient(0,340,0,1040);g.addColorStop(0,'#FF9E7A');g.addColorStop(1,'#FFD9A0');x.fillStyle=g;x.fillRect(-60,300,2220,760);da(1500-cam(t)*.0,560,120,'#FFF0C4');
 for(let i=0;i<9;i++){const u=i*270-60+(cam(t)-Z[1])*.35;po([[u-240,1040],[u,690+rnd(i)*90],[u+240,1040]],i%2?'#E9856F':'#DE7768')}
 for(let i=0;i<9;i++){const a=190+i*TAS,hs=i==5||i==6,l=t-zam(i),y=tasY(i)+(l>0?16*yay(l,16,5):0),on=l>0&&!hs,c_=hs?'#B98A9A':on?MER:KOY;rr(a-86,y,172,320,18,c_);rr(a-86,y,172,16,8,'rgba(255,255,255,.25)');met(''+(4+i),a,y+74,hs?70:104,KREM);met(GUN[i],a,y+(hs?122:146),38,on?HAR:'#E9DDF5',700)}
 const l=t-zam(8),b=asma(l/.35,1);const f=190+8*TAS+62;ciz(f,tasY(8),f,tasY(8)-250*cl(b+.001),9,LAC);if(b>0)po([[f,tasY(8)-250],[f-130+8*Math.sin(t*6),tasY(8)-206],[f,tasY(8)-162]],MER)}
// ---------- 2: ortaokul tahtası
const ORT=[['4','Pzt','Matematik','5, 6, 7'],['6','Çar','Din Kültürü','5, 6, 7'],['7','Per','Fen Bilimleri','5, 6, 7'],['8','Cum','Türkçe','5 ve 6'],['11','Pzt','İngilizce','5 ve 6'],['12','Sal','Sosyal Bilgiler','5, 6, 7']];
const satT=i=>K[2]+.5+i*.27,satY=i=>498+i*89;
function tahta(t){di(-60,300,1240,760,'#F2D8B8');for(let i=0;i<8;i++)di(-40+i*160,300,78,760,'#EED0AC');di(-60,YER+20,1240,60,'#A9643C');
 rr(196,366,844,664,18,'#A9643C');rr(212,382,812,632,8,'#1F5B4E');met('ORTAOKUL',240,424,50,HAR,900,'left');met('sınıf',996,428,32,'#BFE3D6',700,'right');di(238,456,760,4,'rgba(255,246,227,.5)');
 ORT.forEach(([g,h,d,s],i)=>{const k=cl((t-satT(i))/.28);if(!k)return;const y=satY(i)+2;x.save();x.beginPath();x.rect(222,y-46,800*eo(k),92);x.clip();if(i==0){x.globalAlpha=eo((t-satT(0)-.2)/.3);rr(228,y-41,780,80,12,MER);x.globalAlpha=1}
  met(g,284,y,64,HAR);met('Ocak '+h,336,y+2,32,i?'#BFE3D6':KREM,700,'left');met(d,508,y,50,KREM,900,'left');met(s,996,y+1,36,i?'#BFE3D6':KREM,700,'right');x.restore();if(i<5)di(238,y+44,760,2,'rgba(255,246,227,.18)')});
 for(const s of[48,150])di(s,360,12,680,'#8A4F2D');for(let i=0;i<8;i++)di(48,396+i*89,114,11,'#8A4F2D')}
// ---------- 3: lise, gün kartlarına düşen sınav kağıtları
const LIS=[['4','Pazartesi','Fizik','Felsefe'],['5','Salı','Biyoloji','Tarih'],['7','Perşembe','Kimya','Coğrafya'],['8','Cuma','Din Kültürü','Edebiyat'],['11','Pazartesi','İngilizce',0,'9 ve 10. sınıf'],['12','Salı','Matematik',0,'10 ve 11. sınıf']],kagT=(i,j)=>K[3]+.5+i*.3+j*.13;
function lise(t){di(-60,300,1240,760,'#2FAF9F');for(let i=0;i<9;i++)po([[-200+i*170,1060],[-120+i*170,1060],[180+i*170,300],[100+i*170,300]],'#2BA494');
 LIS.forEach(([g,h,a,b,s],i)=>{const u=50+(i%3)*334,v=372+(i>2)*330,l=t-kagT(i,0);grup(u+156,v+155+5*yay(l-.18,24,7),0,1,()=>{rr(-156,-150,312,312,20,'rgba(20,10,50,.25)');rr(-156,-155,312,310,20,LAC);met(g,-134,-102,84,HAR,900,'left');x.font=F(900,84);const w=x.measureText(g).width;met('OCAK',-122+w,-116,32,KREM,900,'left');met(h,-122+w,-82,30,'#CDBDEB',700,'left');
  [a,b].forEach((d,j)=>{if(!d)return;const m=t-kagT(i,j),e=ei(m/.2);if(m<=0)return;const r=(j?.02:-.02)+.05*yay(m-.2,22,7);grup(0,mix(-420,j?98:2,e)+0,mix(.4,r,e),1,()=>{rr(-138,-42,276,84,8,j?'#FFE3A6':KREM);met(d,0,2,45,LAC)})});
  if(s){x.globalAlpha=eo((t-kagT(i,0)-.3)/.3);met(s,0,96,35,KREM,700);x.globalAlpha=1}})})}
// ---------- 4: mazeret sınavı
function mazeret(t){const l=t-K[4];di(-60,300,1240,760,'#5C6FC4');for(let i=0;i<9;i++)for(let j=0;j<6;j++)da(i*140+(j%2)*70-20,360+j*120,9,'#6A7DD0');di(-60,YER,1240,80,'#3C2A66');
 rr(50,372,980,232,24,LAC);met('MAZERET SINAVI',84,424,54,HAR,900,'left');met('OCAK',996,426,48,KREM,900,'right');
 for(let i=0;i<9;i++){const hs=i==5||i==6,k=asma((l-.55-i*.09)/.25,1),a=130+i*102.5;rr(a-46,470,92,108,14,KOY);if(k>0&&!hs)grup(a,524,0,k,()=>rr(-46,-54,92,108,14,MER));met(''+(11+i),a,526,56,hs?'#8F7DB8':KREM)}
 // koltuk, battaniyeli kalem
 rr(70,740,360,250,50,'#C93A5B');rr(40,820,90,175,36,MER);rr(370,820,90,175,36,MER);kalem(250,YER+4,.95,{kolL:.3,kolR:1.2,goz:l<1.7?.6:1.2,agiz:l<1.7?'uz':'',bak:1,egim:.03*Math.sin(t*2),ek:()=>{ciz(14,-108,58,-122,8,'#FFF');da(60,-123,8,MER)}});
 x.beginPath();x.moveTo(120,1010);x.quadraticCurveTo(130,868,250,858);x.quadraticCurveTo(372,868,384,1010);x.fillStyle='#7BD3C6';x.fill();for(let i=0;i<4;i++)ciz(160+i*62,890+(i%3?-8:14),150+i*68,1010,9,'#5DBDAF');
 // kağıt uçak gelir, sınav kağıdına açılır
 const p=cl((l-.7)/1.0),ac=asma((l-1.75)/.4,.9);if(p<1||ac<=0){const u=mix(1200,760,eio(p)),v=700+90*Math.sin(p*3.6)-20;if(l>.7)grup(u,v,-.15+.35*Math.cos(p*3.6),1.2,()=>{po([[-90,0],[80,-46],[20,10]],KREM);po([[-90,0],[20,10],[60,46]],'#D9CDE8');po([[80,-46],[20,10],[60,46]],'#FFF')})}
 if(ac>0)grup(745,808,.03+.03*yay(l-1.9,12,3),ac,()=>{rr(-235,-168,470,330,12,'rgba(20,10,50,.3)');rr(-240,-175,470,330,12,KREM);da(-120,-10,92,LAC);da(-120,-10,78,'#FFF');const s=eio((l-2.0)/.8)*4.189;x.beginPath();x.moveTo(-120,-10);x.arc(-120,-10,72,-1.5708,-1.5708+s);x.fillStyle=MER;x.fill();for(let i=0;i<12;i++){const a=i*.5236;ciz(-120+Math.cos(a)*64,-10+Math.sin(a)*64,-120+Math.cos(a)*74,-10+Math.sin(a)*74,5,LAC)}ciz(-120,-10,-120+60*Math.sin(s),-10-60*Math.cos(s),8,LAC);da(-120,-10,8,LAC);
  met('40',96,-46,140,MER);met('dakika',96,46,54,LAC)})}
// ---------- kalemin yolculuğu (dünya koordinatı)
function kahraman(t){if(t<2.62){const don=t>1.86,c=Math.abs(Math.sin(t*7));const l=t-1.86,h=don?Math.max(0,60*Math.sin(cl(l/.28)*3.14)):c*34,cok=eio((t-2.4)/.2);kalem(215,YER+4-h,1.02,{ez:don?.5*Math.max(0,yay(l-.28,16,6))+cok*.6:(1-c)*.35,kolL:don?2.5:2.2+.5*Math.sin(t*14),kolR:don?2.5:2.2-.5*Math.sin(t*14),egim:don?0:.1*Math.sin(t*7),goz:don?1.5:1,agiz:don?'o':'',bak:1,ek:don?0:sapka});
  if(don){const p=l*1.1;grup(215+60*p,680-330*p+700*p*p,p*5,1,()=>{x.translate(0,280);sapka()})}return}
 if(t<zam(0)){const k=cl((t-2.62)/(zam(0)-2.62)),a=mix(215,tasX(0),eio(k*.94+.06*k)),y=k<.72?YER+4:mix(YER+4,tasY(0),eo((k-.72)/.28))-120*Math.sin((k-.72)/.28*3.14);kalem(a,y,mix(1.02,.9,k),{kos:t*24,egim:.16,kolL:1.2*Math.sin(t*24),kolR:-1.2*Math.sin(t*24)+.6,goz:1.2,agiz:'o',bak:1});return}
 if(t<6.35){let i=0;while(i<8&&t>=zam(i+1))i++;const u=cl((t-zam(i)-.06)/.225),l=t-zam(i),son=i==8,a=son?tasX(8):mix(tasX(i),tasX(i+1),u),y=son?tasY(8):mix(tasY(i),tasY(i+1),u)-Math.sin(u*3.14)*105;kalem(a-(son?18:0),y+(l<.06||son?16*yay(l,16,5):0),.9,{ez:son?.5*Math.max(0,yay(l+.05,14,5)):u==0?.55:u>.94?.3:-.12,egim:son?0:.12*Math.sin(u*3.14),kolL:son?2.6+.2*Math.sin(t*9):1+1.4*u,kolR:son?1.2:1+1.4*u,bak:1,goz:1.1});return}
 if(t<K[3]+.6){let i=0;while(i<5&&t>=satT(i+1))i++;const g=cl((t-6.35)/(satT(0)-6.35));let a=Z[2]+105,y;if(g<1){a=mix(tasX(8)-18,a,eio(g));y=mix(tasY(8),satY(0)+66,g)-160*Math.sin(g*3.14)}else{const u=i<5?cl((t-satT(i)-.1)/.17):0;y=satY(i)+66+u*89-26*Math.sin(u*3.14)}
  kalem(a,y,mix(.9,.52,g),{ez:g<1?-.1:.2*Math.max(0,yay(t-satT(i),14,6)),kolR:g<1?2:1.55+.25*Math.sin(t*22)*(t<satT(5)+.3),kolL:.6,bak:1,egim:g<1?g*6.283:0});return}}
function sahne(t){T_=t;di(0,0,1080,1100,LAC);x.save();x.beginPath();x.rect(0,342,1080,760);x.clip();x.translate(-cam(t),0);bolge(0,1130,()=>yilbasi(t));bolge(1,2060,()=>yol(t));bolge(2,1140,()=>tahta(t));bolge(3,1140,()=>lise(t));bolge(4,1140,()=>mazeret(t));kahraman(t);x.restore()}
var SAHNE={kategori:'EĞİTİM',kaynak:'Millî Eğitim Bakanlığı, TRT Haber',kes:K,ciz:sahne,
 yazi:[{b:'Yılbaşından 3 gün sonra yazılı var!',v:['3','gün','yazılı']},
 {b:'Yazılılar 4 Ocak\'ta başlıyor, 12 Ocak\'ta bitiyor',v:['4','12'],a:'Millî Eğitim Bakanlığı, ortaokul ve liselerde ikinci yazılıların tarihlerini açıkladı.'},
 {b:'Ortaokulda ilk yazılı matematik',v:['matematik'],a:'7. sınıfların Türkçe yazılısı ayrı, 5 Ocak Salı günü yapılacak.'},
 {b:'Lisede aynı güne 2 yazılı geliyor',v:['2','yazılı'],a:'9. sınıfların matematik yazılısı ayrı, 6 Ocak Çarşamba günü yapılacak.'},
 {b:'Kaçıranlara mazeret sınavı 11-19 Ocak\'ta',v:['11-19','Ocak\'ta'],a:'Mazeret sınavının gününü okul belirler. Her yazılı 40 dakika sürer.'}],
 kapanis(l){T_=9+l;grup(850,1000-30*Math.abs(Math.sin(l*6)),.08,1.25,()=>kalem(0,0,1,{kolR:2.5+.4*Math.sin(l*14),kolL:.5,goz:1}))}};
