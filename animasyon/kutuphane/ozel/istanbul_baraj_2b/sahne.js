// İstanbul barajları (28 Aralık 2026, öğle), avatarlı bölünmüş ekranın üst yarısı. Tek baraj, suyun yüksekliği haberi anlatır.
// Doluluk çizgisi gerçek ölçekte: % -> y. Bugünkü rakam s4'ten önce yazılmaz, çizilmez.
LAC='#0E2C4A';KREM='#FFF8E8';MER='#F0522B';HAR='#FFC83D';TUR='#1E93C9';
const golge='rgba(6,24,48,.35)',DIP=846,YU=l=>DIP-l*3.55;            // %0 -> 846, %100 -> 491
const hq=h=>h[0]=='#'?hex(h):h.match(/\d+/g).map(Number),rq=(a,b,k)=>{a=hq(a);b=hq(b);return'#'+a.map((v,i)=>Math.round(mix(v,b[i],cl(k))).toString(16).padStart(2,'0')).join('')};   // iç içe renk karışımı
const E=(...K)=>egri(K);
const BOS=kb('s1',3),SIM=kb('s1',4),BAK=kb('s1',5),G2=kb('s2',0)-.12,BG=kb('s2',2),YZ=kb('s2',5),G3=kb('s3',0)-.25,SON10=kb('s3',3),COK=kb('s3',6),DUS=kb('s3',9),G4=kb('s4',0)-.2,YT=kb('s4',2),DO=kb('s4',3),G5=kb('s5',0)-.4,SUY=kb('s5',2),KPT=kb('s5',3),GON=kb('s5',5),G6=kb('s6',0)-.3;
const enYaz=(m,p)=>{x.font=F(900,p);return x.measureText(m).width};
const etiket=(m,a,b,e,f=HAR,y=LAC,p=48,r=0)=>{if(e<=0)return;const w=enYaz(m,p)+44;grup(a,b,r,e,()=>{rr(-w/2+5,-p*.68+7,w,p*1.36,14,golge);rr(-w/2,-p*.68,w,p*1.36,14,f);met(m,0,3,p,y)})};
const kontur=(m,a,b,p,f,q=1,h='center',k='#0A2036')=>{if(q<=0)return;x.save();x.translate(a,b);x.scale(q,q);x.lineJoin='round';x.textBaseline='middle';x.textAlign=h;x.font=F(900,p);x.letterSpacing='-2px';x.lineWidth=p*.2;x.strokeStyle=k;x.strokeText(m,0,0);x.fillStyle=f;x.fillText(m,0,0);x.restore()};
// doluluk: kancada hızla çekilir, sonra gerçek değerler
const SV=E([0,60],[BOS-.1,19],[BOS+.2,17.9],[G3+.35,17.9],[SON10,30],[DUS+.3,47],[G4+.1,49],[YT+.12,50.5],[YT+.62,74]);
const sev=t=>SV(t)+(t>YT+.62?son_(t-YT-.62,9,3)*3:0);
const kuru=t=>1-eio((t-G3-.2)/1.2),yag=t=>eio((t-G3+.05)/.5)*(1-eio((t-G4+.1)/.7));
// ---------- gökyüzü, şehir
function bulut(a,b,s,f){for(const[u,v,r]of[[-70,8,38],[-26,-14,52],[32,-6,46],[78,12,32]])da(a+u*s,b+v*s,r*s,f);rr(a-105*s,b+8*s,212*s,38*s,19*s,f)}
function sehir(f,y){di(-10,y-14,620,40,f);
 for(const[a,w,h]of[[8,30,62],[44,24,92],[74,34,54],[430,26,84],[462,30,112],[498,24,70],[528,34,96]])di(a,y-h,w,h,f);
 x.beginPath();x.arc(262,y-40,44,Math.PI,0);x.fillStyle=f;x.fill();di(206,y-42,112,44,f);for(const a of[216,308]){x.beginPath();x.arc(a,y-38,20,Math.PI,0);x.fill()}ciz(262,y-104,262,y-80,4,f);
 for(const a of[182,336]){di(a-5,y-112,10,112,f);po([[a-7,y-112],[a+7,y-112],[a,y-146]],f)}
 di(120,y-78,30,78,f);po([[114,y-78],[156,y-78],[135,y-122]],f)}
function gok(t){const y=yag(t),g=eio((t-G4+.15)/.7);x.fillStyle=lg(0,340,0,700,[0,rq(rq('#F2A65A','#4B6076',y),'#3FA9E8',g)],[1,rq(rq('#FFE2AE','#93A9B8',y),'#D2F0FF',g)]);x.fillRect(0,120,W,760);
 const so=1-y;if(so>0){x.save();x.globalAlpha=so;isik(770,440,250,'255,244,190',.95);x.translate(770,440);x.rotate(t*.25);for(let i=0;i<12;i++){x.rotate(.5236);po([[-9,66],[9,66],[0,96+Math.sin(t*4+i)*8]],'#FFF0A8')}da(0,0,54,'#FFF6CF');x.restore()}
 if(y>0){x.save();x.globalAlpha=y;const s=(1-eo(y))*260;for(let i=0;i<7;i++)bulut(40+i*170+Math.sin(t*.8+i)*12+(i%2?s:-s),372+(i%3)*26,1.25,['#5D7183','#4F6274','#6C8092'][i%3]);x.restore()}
 if(g>0){x.globalAlpha=.9*g;bulut(160+t*9,420,.6,'#fff');bulut(560+t*6,392,.5,'#fff');x.globalAlpha=1}
 const h=rq(rq('#C98F55','#5F7A78',y),'#5FA878',g);sehir(rq(rq('#B97A55','#5A6E80',y),'#5C9CC4',g),566);
 x.beginPath();x.moveTo(-10,560);x.bezierCurveTo(160,520,300,566,470,548);x.bezierCurveTo(640,520,760,540,900,510);x.lineTo(1100,520);x.lineTo(1100,900);x.lineTo(-10,900);x.fillStyle=h;x.fill()}
// ---------- havza: karşı kıyı (su izli basamaklar), yakın çamur yatak, vana kulesi, baraj duvarı
const YATAK=E([-20,560],[90,628],[230,712],[400,772],[560,812],[760,838],[1100,846]);
function karsi(t){const k=kuru(t);x.save();x.beginPath();x.moveTo(-10,574);x.bezierCurveTo(200,584,420,570,640,578);x.lineTo(1090,574);x.lineTo(1090,900);x.lineTo(-10,900);x.clip();
 x.fillStyle=lg(0,570,0,850,[0,rq('#9C8A66','#D9A66C',k)],[1,rq('#5F5141','#A06A3F',k)]);x.fillRect(0,540,W,360);
 for(let i=0;i<9;i++){const b=596+i*27;x.beginPath();for(let a=-10;a<=1090;a+=40){const v=b+Math.sin(a*.013+i*1.7)*7;a<0?x.moveTo(a,v):x.lineTo(a,v)}x.strokeStyle=i%2?'rgba(80,45,20,.26)':'rgba(255,228,180,.34)';x.lineWidth=i%2?5:4;x.stroke()}x.restore()}
const CAT=(()=>{const o=[];const P=(i,j)=>[-30+i*74+(j%2)*37+(rnd(i*7+j*31)-.5)*34,j*34+(rnd(i*13+j*5)-.5)*14];for(let j=0;j<7;j++)for(let i=0;i<16;i++){const a=P(i,j);o.push([a,P(i+1,j)]);o.push([a,P(i+(j%2),j+1)]);if(rnd(i+j*17)>.45)o.push([a,P(i-1+(j%2),j+1)])}return o})();
function yatak(t){const k=kuru(t);x.save();x.beginPath();x.moveTo(-20,YATAK(-20));for(let a=0;a<=1100;a+=20)x.lineTo(a,YATAK(a));x.lineTo(1100,900);x.lineTo(-20,900);x.closePath();x.fillStyle=lg(0,560,0,870,[0,rq('#6E5C45','#C98A50',k)],[1,rq('#4A3D31','#8A5530',k)]);x.fill();x.clip();
 x.globalAlpha=.25+.75*k;x.lineCap='round';for(const[a,b]of CAT)ciz(a[0],YATAK(a[0])+6+a[1],b[0],YATAK(b[0])+6+b[1],4.6,'#5E3517');for(const[a,b]of CAT)ciz(a[0]+2,YATAK(a[0])+10+a[1],b[0]+2,YATAK(b[0])+10+b[1],2,'rgba(255,214,160,.5)');x.lineCap='butt';x.globalAlpha=1;
 x.beginPath();for(let a=-20;a<=1100;a+=20)x.lineTo(a,YATAK(a)+3);x.strokeStyle=rq('#8D7A5E','#EDBB80',k);x.lineWidth=7;x.stroke();x.restore()}
function kule(){const a=690,g=x.createLinearGradient(a-46,0,a+46,0);g.addColorStop(0,'#F3EDE0');g.addColorStop(.55,'#DCD3C2');g.addColorStop(1,'#A79E90');
 di(a+40,478,240,14,'#8E99A5');for(let i=0;i<8;i++)ciz(a+56+i*28,452,a+56+i*28,480,4,'#5F6C7A');ciz(a+40,453,a+260,453,5,'#5F6C7A');
 x.fillStyle=g;x.fillRect(a-46,474,92,390);rr(a-58,460,116,22,6,'#7D8894');po([[a-58,460],[a+58,460],[a+34,424],[a-34,424]],MER);rr(a-8,408,16,18,4,'#B5381A');
 for(let l=0;l<=100;l+=5){const b=YU(l);di(a-46,b-2.5,l%25?24:46,5,l%25?'#54616F':MER)}for(const l of[25,50,75,100])met(String(l),a+20,YU(l)+(l==100?14:0),29,LAC)}
function baraj(){const g=lg(0,470,0,866,[0,'#D5DADF'],[1,'#8C98A5']);po([[884,474],[1100,474],[1100,900],[806,900]],g);po([[884,474],[912,474],[848,900],[806,900]],'#EEF1F3');
 for(let i=1;i<5;i++){const b=474+i*78;ciz(884-(b-474)*.183,b,1100,b,3,'rgba(60,75,92,.35)')}for(const a of[960,1036])ciz(a,474,a-26,900,3,'rgba(60,75,92,.35)');
 rr(868,452,240,28,5,'#5C6977');rr(868,452,240,9,4,'#8593A1');for(let i=0;i<8;i++)ciz(884+i*28,426,884+i*28,452,5,'#46525F');ciz(876,428,1090,428,6,'#46525F')}
function sandal(t,L){const a=236,yu=YU(L),yer=YATAK(a)-4,b=Math.min(yer,yu+8),su=yu+8<yer,q=su?Math.sin(t*2.6)*.045:.2,v=su?Math.sin(t*3.1)*4:0;const k=eio((yer-yu)/40);
 grup(a+(su?Math.sin(t*.9)*8:0),b+v,mix(.23,q,k),1.12,()=>{po([[-92,-40],[92,-40],[64,4],[-66,4]],'#C8401F');po([[-92,-40],[92,-40],[87,-29],[-87,-29]],'#FFF3DC');po([[-78,-14],[78,-14],[64,4],[-66,4]],'#9C2C13');rr(-50,-49,100,10,4,'#8A5530');x.lineCap='round';ciz(-20,-44,58,-86,8,'#B98550');ciz(50,-82,74,-95,18,'#D6A670');x.lineCap='butt'})}
const dal=(a,t,h=6)=>Math.sin(a*.017+t*3.4)*h+Math.sin(a*.031-t*2.3)*h*.55;
function su(t,L,ark){const y=YU(L),h=5+9*Math.exp(-Math.abs(t-YT-.5)*2.2)+4*yag(t)+7*(1-eio((t-BOS)/.4));
 if(ark){x.beginPath();x.moveTo(-10,y-26);for(let a=-10;a<=1090;a+=30)x.lineTo(a,y-27+dal(a+200,t,h*.4));x.lineTo(1090,y+14);x.lineTo(-10,y+14);x.closePath();x.fillStyle='#8FDBF5';x.fill();for(let i=0;i<9;i++){const a=(i*131+t*22)%1080;rr(a,y-17+(i%3)*6,56,4,2,'rgba(255,255,255,.75)')}return}
 x.beginPath();x.moveTo(-10,y);for(let a=-10;a<=1090;a+=18)x.lineTo(a,y+dal(a,t,h));x.lineTo(1090,900);x.lineTo(-10,900);x.closePath();x.save();x.clip();x.fillStyle=lg(0,y,0,870,[0,'rgba(38,164,222,.80)'],[1,'rgba(8,72,140,.93)']);x.fillRect(0,y-40,W,600);
 for(let i=0;i<5;i++){const a=120+i*190+Math.sin(t*.7+i)*30;po([[a,y-10],[a+46,y-10],[a-60,900],[a-150,900]],'rgba(255,255,255,.055)')}
 const f=eio((L-44)/14);if(f>0){x.globalAlpha=f;for(let i=0;i<4;i++){const z=t*(46+i*9)+i*230,yo=i%2?1:-1,a=yo>0?(z%760)-60:700-(z%760),b=690+i*28+Math.sin(t*2+i)*7;grup(a,b,0,1,()=>{x.scale(yo,1);x.beginPath();x.ellipse(0,0,23,11,0,0,7);x.fillStyle=i%2?HAR:'#FF8A5C';x.fill();const k=Math.sin(t*11+i)*6;po([[-18,0],[-38,-12+k],[-38,12+k]],i%2?'#F0A81E':'#E8653A');da(12,-3,2.6,LAC)})}x.globalAlpha=1}
 x.restore();x.beginPath();for(let a=-10;a<=1090;a+=18)x.lineTo(a,y+dal(a,t,h));x.strokeStyle='#EAFBFF';x.lineWidth=8;x.stroke()}
function yagmur(t){const y=yag(t);if(y<=0)return;x.save();x.globalAlpha=y;x.lineCap='round';for(let i=0;i<150;i++){const h=900+rnd(i)*500,b=380+((rnd(i+7)*620+t*h)%440),a=((rnd(i+3)*1180-(b-380)*.16)%1100),z=26+rnd(i)*26;ciz(a,b,a-z*.16,b+z,i%4?3:5,i%4?'rgba(225,243,255,.6)':'rgba(255,255,255,.85)')}
 const yy=YU(sev(t));for(let i=0;i<16;i++){const p=(t*2.6+rnd(i))%1,a=60+((i*137+Math.floor(t*2.6+rnd(i))*71)%720);x.beginPath();x.ellipse(a,yy-8,p*26,p*6,0,0,7);x.strokeStyle=`rgba(255,255,255,${.8*(1-p)})`;x.lineWidth=3;x.stroke()}x.restore();
 const l=t-SON10+.05;if(l>0&&l<.5){const k=l<.08||(l>.16&&l<.26)?.65:Math.max(0,.35-l);x.fillStyle=`rgba(255,255,255,${k*.7})`;x.fillRect(0,340,W,560);if(l<.34){x.save();x.shadowColor='#fff';x.shadowBlur=24;po([[560,392],[520,470],[552,470],[506,566],[602,452],[566,452],[606,392]],'#FFF4B0');x.restore()}}}
// ---------- yazılar
function kanca(t){const s=1+.012*Math.sin(t*5);kontur('İSTANBUL’UN BARAJLARI',540,452,80,KREM,s*asma((t+.3)/.3,.6));
 const e=asma((t-kb('s1',2)+.12)/.26,.9);if(e>0){const q=e*(1+.14*Math.max(0,son_(t-BOS,10,5))),w=enYaz('NEREDEYSE BOŞTU!',86)+44;grup(540,564,-.02,q,()=>{rr(-w/2+6,-52,w,118,18,golge);rr(-w/2,-60,w,118,18,MER);met('NEREDEYSE BOŞTU!',0,3,86,KREM)})}}
function gecen(t){if(t<G2||t>G3+.35)return;const c_=1-eio((t-G3-.05)/.25);etiket('28 ARALIK 2025',300,440,asma((t-BG+.25)/.28,.9)*c_,KREM,LAC,60,-.012);
 const e=asma((t-YZ+.06)/.28,1.1)*c_;if(e>0){const b=YU(17.87);kontur('%17,87',496,640,98,HAR,e*(1+.08*Math.max(0,son_(t-YZ-.2,10,5))));x.save();x.globalAlpha=cl(e);x.setLineDash([18,12]);ciz(420,b-6,630,b-6,7,MER);x.setLineDash([]);const o=Math.sin(t*7)*6;po([[470,b-58+o],[522,b-58+o],[496,b-22+o]],MER);x.restore()}}
function yagis(t){const e=asma((t-SON10+.05)/.3,.8)*(1-eio((t-G4)/.22));if(e<=0)return;grup(330,560,0,e,()=>{rr(-262+7,-146+9,524,280,24,golge);rr(-262,-146,524,280,24,KREM);met('BARAJLARA DÜŞEN YAĞIŞ',0,-112,36,LAC);
 const k2=eio((t-SON10-.1)/.3)*.512,k3=eio((t-COK+.1)/.55),sat_=(b,yil,k,f,m,c2)=>{met(yil,-244,b,38,LAC,900,'left');rr(-134,b-36,374,72,12,'#E4DAC5');const w=Math.max(24,374*k);rr(-134,b-36,w,72,12,f);if(k>.3)met(m,-134+w-14,b+3,k>.55?52:40,c2,900,'right')};
 sat_(-46,'2025',k2,'#8FA3B5','620 kg',LAC);sat_(42,'2026',k3,TUR,'1.212 kg','#fff');met('metrekareye, yaklaşık',0,107,28,'#5A6B7D',700)});
 etiket('SON 10 YILIN EN YÜKSEĞİ',330,748,asma((t-COK-.12)/.26,.9)*(1-eio((t-G4)/.22)),MER,KREM,42,-.012)}
function bugun(t){const e=asma((t-YT-.05)/.34,1.1);if(e>0){const q=eio((t-YT-.05)/.34),b=mix(800,712,eo((t-YT-.05)/.45));kontur('%'+Math.round(mix(18,74,q)),380,b,196,KREM,e*(1+.09*Math.max(0,son_(t-DO,10,5))),'center','#0A3D70')}
 etiket('DOLU!',566,802,asma((t-DO+.05)/.24,1.2),HAR,LAC,60,.03);
 // fıskiye damlaları
 const l=t-YT-.25;if(l>0&&l<1.3)for(let i=0;i<34;i++){const vx=(rnd(i)-.5)*640,vy=-380-rnd(i+50)*420,a=440+vx*l,b=580+vy*l+900*l*l;if(b<600)da(a,b,5+rnd(i+9)*9,i%3?'#C9F1FF':'#6CCBF0')}
 etiket('28 ARALIK 2026',300,440,asma((t-kb('s4',1)+.1)/.28,.9),KREM,LAC,60,-.012)}
function barajSahne(t){const L=sev(t);gok(t);karsi(t);su(t,L,1);kule();sandal(t,L);yatak(t);su(t,L,0);baraj();yagmur(t);
 const q=x.createRadialGradient(480,610,380,520,620,820);q.addColorStop(0,'rgba(8,24,50,0)');q.addColorStop(1,'rgba(8,24,50,.34)');x.fillStyle=q;x.fillRect(0,0,W,990);
 if(t<G2)kanca(t);gecen(t);yagis(t);if(t>G4)bugun(t)}
// "Şimdi bak!": dev dalga soldan ekranı kaplar, geçen yıla açılır
function dalga(t){const a0=SIM-.22;if(t<a0||t>G2+.75)return;const on_=mix(-160,1300,eio((t-a0)/.42)),ar=mix(-260,1320,eio((t-G2+.02)/.62));const kn=(b,p)=>Math.sin(b*.012+t*5+p)*34+Math.sin((b-340)/560*3.14)*90;
 x.save();x.beginPath();x.moveTo(ar+kn(330,2),330);x.lineTo(on_+kn(330,0),330);for(let b=330;b<=900;b+=20)x.lineTo(on_+kn(b,0),b);for(let b=900;b>=330;b-=20)x.lineTo(ar+kn(b,2),b);x.closePath();x.fillStyle=lg(0,340,0,880,[0,'#2CAFE6'],[1,'#0B4F94']);x.fill();x.save();x.clip();
 for(let i=0;i<7;i++){x.beginPath();for(let a=-20;a<=1100;a+=24)x.lineTo(a,400+i*76+Math.sin(a*.013+t*6+i*1.4)*18);x.strokeStyle=`rgba(255,255,255,${.12+.05*(i%3)})`;x.lineWidth=12;x.stroke()}
 const e=asma((t-SIM-.02)/.26,1);if(e>0){kontur('ŞİMDİ',540,560,190,KREM,e,'center','#083A6E');kontur('BAK!',540,744,190,HAR,asma((t-BAK+.05)/.24,1.2),'center','#083A6E')}x.restore();
 for(let i=0;i<30;i++){const b=335+i*19;for(const[p,z,s]of[[on_,0,1],[ar,2,-1]]){if(p<-200||p>1250)continue;da(p+kn(b,z)-6*s+Math.sin(t*9+i)*8,b,17+rnd(i)*17,i%3?'#fff':'#D8F4FF');const o=(t*3+rnd(i))%1;da(p+kn(b,z)+s*(20+o*90),b-o*50+o*o*90,(1-o)*11,'#EAFBFF')}}x.restore()}
// ---------- ev: "suyu kapat" diyen
const MU=[800,498];
const ANNE={ust:'#D64545',alt:'#38456B',ten:'#E9B58E',sac:'#5A3A2C',sacTur:'topuz',kol:'uzun',altBoy:'uzun',ayakkabi:'#F6EBD8'},OGUL={ust:'#2E9C8B',alt:'#2A3550',ten:'#DDA57C',sac:'#2B1A1E',sacTur:'kisa',kol:'kisa',altBoy:'uzun',ayakkabi:'#FFFFFF'};
function ev(t){x.fillStyle=lg(0,340,0,800,[0,'#FFE9C2'],[1,'#FFD79A']);x.fillRect(0,120,W,900);for(let i=0;i<9;i++)for(let j=0;j<4;j++)rr(610+i*62,520+j*44,56,38,5,(i+j)%2?'#BFE6EE':'#DDF3F6');
 di(0,812,W,200,'#B9764A');for(let i=0;i<7;i++)ciz(i*190-30,866,i*190+20,812,4,'#9A5D37');di(0,806,W,10,'#8F5532');
 // pencere: dolu baraj
 rr(642,382,250,0,0);const kap=eio((t-KPT-.12)/.16),ak=1-kap;
 // tezgah ve evye
 rr(640,668,460,150,0,'#F4F1EA');rr(622,640,480,34,8,'#7C8894');rr(664,690,150,118,10,'#DCE4EA');rr(832,690,150,118,10,'#DCE4EA');da(800,750,7,'#7C8894');da(846,750,7,'#7C8894');
 rr(660,646,280,62,[6,6,30,30],'#E8EEF2');rr(674,640,252,14,7,'#9FB0BD');
 // musluk
 x.lineCap='round';x.lineJoin='round';const M=(w,s)=>{x.beginPath();x.moveTo(930,640);x.lineTo(930,520);x.quadraticCurveTo(930,452,866,452);x.quadraticCurveTo(MU[0],452,MU[0],MU[1]);x.strokeStyle=s;x.lineWidth=w;x.stroke()};M(46,'#5B6B7A');M(34,'#AEBDC9');M(10,'#EDF4F8');rr(MU[0]-27,MU[1]-6,54,22,6,'#5B6B7A');rr(896,620,68,26,8,'#5B6B7A');
 if(ak>0){const w=30*ak+4;x.beginPath();x.moveTo(MU[0]-w/2,MU[1]+16);for(let b=MU[1]+16;b<=646;b+=10)x.lineTo(MU[0]-w/2+Math.sin(b*.09-t*26)*3,b);for(let b=646;b>=MU[1]+16;b-=10)x.lineTo(MU[0]+w/2+Math.sin(b*.08-t*24)*3,b);x.closePath();x.fillStyle='#4DB9EA';x.fill();ciz(MU[0]-3,MU[1]+18,MU[0]-3,644,6,'rgba(255,255,255,.75)');for(let i=0;i<9;i++){const o=(t*3.4+rnd(i))%1;da(MU[0]+(rnd(i+4)-.5)*150*o,644-Math.sin(o*3.14)*44,6*(1-o)+2,'#8FDBF5')}}
 else{const o=((t-KPT)*1.5)%1;da(MU[0],mix(MU[1]+18,640,o*o),9,'#4DB9EA')}
 // vana kolu
 const kv=[930,602];grup(kv[0],kv[1],mix(-.9,.0,kap),1,()=>{rr(-54,-10,108,20,10,MER);da(0,0,17,'#B5381A')});
 // figürler
 const gi=eo((t-G5-.1)/.4),isa=eio((t-SUY+.2)/.25),uz=eio((t-KPT+.12)/.22),s=Math.sin(t*2.2)*.012,sal=Math.sin(t*13)*.07*isa*(1-kap);
 FIGUR.ciz(738,DIP,336,{...OGUL,gor:'yan',yon:1,egim:.05+.10*uz,bas:-.05-.2*isa*(1-uz),bacA:[.10,-.05],bacU:[-.10,-.08],kolA:[.5,1.0],kolU:[.5,1.1],elA:[mix(806,884,uz),mix(606,600,uz),1],elU:[mix(800,806,uz),mix(618,622,uz),1],elTur:'tut'});
 const p=FIGUR.gec({egim:s,bacA:[.10,0],bacU:[-.12,-.08],kolA:[.1,.3],kolU:[.05,.3]},{egim:.10,bacA:[.24,-.05],bacU:[-.16,-.12],kolA:[1.45+sal,1.6+sal],kolU:[-.35,1.2]},isa);
 FIGUR.ciz(mix(-80,196,gi),DIP,328,{...ANNE,gor:'yan',yon:1,...p,bas:.04*isa+sal*.5,elTur:'acik'});
 const e=asma((t-SUY+.08)/.26,1);if(e>0)grup(330,452,-.02+son_(t-KPT,14,5)*.03,e,()=>{rr(-232+6,-52+8,464,108,26,golge);po([[-120,44],[-70,44],[-112,92]],'#fff');rr(-232,-52,464,108,26,'#fff');met('SUYU KAPAT!',0,5,64,MER)});
 // gönder
 const g=t-GON+.1;if(g>0){const k=eo(g/.7),a=mix(360,1010,k),b=mix(640,420,eio(g/.7))-Math.sin(k*3.14)*40;etiket('ONA GÖNDER',462,724,asma(g/.26,1),HAR,LAC,60,-.015);x.save();x.setLineDash([14,14]);x.beginPath();x.moveTo(360,640);x.quadraticCurveTo(700,560,a,b+10);x.strokeStyle='rgba(14,44,74,.35)';x.lineWidth=5;x.stroke();x.setLineDash([]);x.restore();grup(a,b,-.3,1.25,()=>{po([[-50,-30],[56,0],[-50,32],[-30,2]],'#fff',LAC,5);po([[-30,2],[56,0],[-50,32]],'#CFE3F2')})}}
// su yükselip ekranı kaplar, evde çekilir; kapanışta yine yükselir
function suPerde(t,G,ici,iki){const l=t-G;if(l<=0)return;const kap=eio(l/.34);if(l<.36){x.save();const y=mix(940,300,kap);x.beginPath();for(let a=-20;a<=1100;a+=20)x.lineTo(a,y+dal(a,t*1.6,16));x.lineTo(1100,1000);x.lineTo(-20,1000);x.closePath();x.clip();ici(t);x.restore();x.beginPath();for(let a=-20;a<=1100;a+=20)x.lineTo(a,y+dal(a,t*1.6,16));x.strokeStyle='#EAFBFF';x.lineWidth=16;x.stroke()}else ici(t)}
function kapanis(t){const l=t-G6;x.fillStyle=lg(0,340,0,870,[0,'#35B4E8'],[1,'#0A4C92']);x.fillRect(0,0,W,1000);for(let i=0;i<8;i++){x.beginPath();for(let a=-20;a<=1100;a+=24)x.lineTo(a,410+i*66+Math.sin(a*.012+t*3+i*1.3)*14);x.strokeStyle=`rgba(255,255,255,${.10+.05*(i%2)})`;x.lineWidth=9;x.stroke()}
 const q=Math.max(.05,asma((l-.02)/.34,.9))*(1+son_(l-.36,9,3)*.05);grup(866,628,Math.sin(t*2)*.03,q,()=>{x.beginPath();x.moveTo(0,-190);x.bezierCurveTo(40,-110,138,-20,138,60);x.arc(0,60,138,0,Math.PI);x.bezierCurveTo(-138,-20,-40,-110,0,-190);x.closePath();x.fillStyle=lg(0,-190,0,200,[0,'#DFF7FF'],[1,'#5CC6F2']);x.fill();x.lineWidth=12;x.strokeStyle='#fff';x.stroke();x.beginPath();x.arc(0,60,100,2.1,3.0);x.lineCap='round';x.lineWidth=18;x.strokeStyle='#fff';x.stroke();x.lineCap='butt'});
 const e=asma((l-.08)/.26,.8);if(e>0)grup(352,622,-.012,e,()=>{met('Takip et',-4,-64,142,KREM);rr(-292,40,584,108,20,MER);met('@sabahabertr',0,97,72,KREM)})}
function sahne(t){if(t<G5+.36){barajSahne(t);dalga(t)}if(t>G5&&t<G6+.36)suPerde(t,G5,ev);if(t>G6)suPerde(t,G6,kapanis)}
// kanca altyazısı iki satır: kapakta kancanın tamamı okunsun
const altyaziA=altyazi;altyazi=t=>{const q=cum('s1');if(t>q.s+.12)return altyaziA(t);const k=q.k;let i=0;while(i<k.length-1&&t>=k[i+1].b-.03)i++;x.save();x.letterSpacing='-1px';x.font=F(900,56);const S=[k.slice(0,2),k.slice(2)],w=S.map(s=>s.reduce((a,z)=>a+x.measureText(z.m).width,0)+(s.length-1)*17),T=Math.max(...w);
 rr(540-T/2-32,924,T+64,138,26,LAC);x.textBaseline='middle';S.forEach((s,j)=>{let a=540-w[j]/2;const y=961+j*64;for(const z of s){const g=x.measureText(z.m).width;if(z===k[i])rr(a-9,y-31,g+18,62,12,MER);x.fillStyle=KREM;x.fillText(z.m,a,y+4);a+=g+17}});x.restore()};
var SAHNE={kategori:'İSTANBUL',kaynak:'AA (İSKİ verisi)',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'turuncu',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','saskin'],[SIM-.05,'yukari','yukari'],[G2+.2,'dinlen','sicak'],[YZ-.1,'anlatSol','ciddi'],[G3+.2,'dinlen','anlat'],[COK-.1,'anlat','saskin'],[G4+.15,'dinlen','sicak'],[YT-.05,'ikiEl','gulus'],[G5+.1,'dinlen','merak'],[KPT-.1,'yukariSol','gulus'],[G6-.05,'dinlen','sicak'],[kb('s6',0)+.05,'onay','gulus']])};
