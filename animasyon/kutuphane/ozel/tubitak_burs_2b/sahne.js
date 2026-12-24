// TÜBİTAK bursları (22 Aralık 2026). Dikey tek çekim: asansör kat kat yükselir. Dünya piksel; kat i tabanı y = TB - i*KAT. Çatı: animasyon/2b/ortak.js
LAC='#2A1A4A';KREM='#FFF6EC';MER='#0B8F63';HAR='#FFD24A';TUR='#F2849E';KOY='#432C6E';
const K=[0,2.5,7.0,10.9,15.3,19.5,20.8],TB=980,KAT=760,TEN='#D99B74',LILA='#CDB9EE',AS=212;
const rr=(a,b,w,h,r,f,s,lw)=>{x.beginPath();x.roundRect(a,b,w,h,r);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw;x.stroke()}};
const met=(m,a,b,p,f,w=900,h='center')=>{x.font=F(w,p);x.fillStyle=f;x.textAlign=h;x.textBaseline='middle';x.fillText(m,a,b);x.textAlign='left';x.textBaseline='alphabetic'};
const grup=(a,b,r,s,f)=>{x.save();x.translate(a,b);x.rotate(r);x.scale(s,s);f();x.restore()};
const son_=(l,h,s)=>l>0?Math.exp(-l*s)*Math.sin(l*h):0;       // sönen salınım
const uzuv=(a,b,a1,l1,a2,l2,w,k)=>{const c1=a+Math.sin(a1)*l1,d1=b+Math.cos(a1)*l1,c2=c1+Math.sin(a2)*l2,d2=d1+Math.cos(a2)*l2;x.beginPath();x.moveTo(a,b);x.lineTo(c1,d1);x.lineTo(c2,d2);x.lineCap=x.lineJoin='round';x.lineWidth=w;x.strokeStyle=k;x.stroke();x.lineCap='butt';return[c2,d2]};
// ---------- para
function jeton(px,py,r,don=0,rot=0,iki){const e=Math.abs(Math.cos(don))*.94+.06;x.save();x.translate(px,py);x.rotate(rot);x.scale(e,1);da(r*.09/e,r*.05,r,'#B9791A');da(0,0,r,HAR);da(0,0,r*.76,iki?'#E9E6F2':'#F4B62F');met('₺',0,r*.05,r*1.12,iki?'#6B5A8E':'#8A5710');x.restore()}
function banknot(px,py,w,rot,k='#E58FA8'){const h=w*.48;grup(px,py,rot,1,()=>{rr(-w/2,-h/2,w,h,8,k);rr(-w/2+9,-h/2+9,w-18,h-18,5,null,KREM,3);da(0,0,h*.29,KREM);met('₺',0,2,h*.44,KOY)})}
const yatik=(px,py,w,h,i)=>{x.fillStyle='#B9791A';x.beginPath();x.ellipse(px,py,w/2,h*.42,0,0,7);x.fill();di(px-w/2,py-h*.7,w,h*.7,i%2?'#E3A027':'#D9931D');for(let q=-3;q<=3;q++)di(px+q*w*.14-2,py-h*.6,4,h*.75,'#B9791A');x.fillStyle=HAR;x.beginPath();x.ellipse(px,py-h*.7,w/2,h*.42,0,0,7);x.fill();x.fillStyle='#F4B62F';x.beginPath();x.ellipse(px,py-h*.7,w*.36,h*.29,0,0,7);x.fill()};
// ---------- yüzsüz figür (ayak 0,0; boy ~235)
function kisi(px,py,s,o){x.save();x.translate(px,py);x.scale(s*(o.yon||1),s);const c_=o.cok||0,ust=o.ust||TUR,pan=o.pan||KOY,sac=o.sac||'#2A1B24',kal=-98+c_*34,A=o.ac||0;
 const bac=(a,k)=>{const e=uzuv(0,kal,a+c_*.95,48,a-c_*.75,48,22,k);rr(e[0]-9,e[1]-7,34,14,7,o.ayak||KREM)};bac(-.10-A,rk(pan,'#000000',.22));bac(.12+A,pan);
 x.translate(0,kal);x.rotate(o.egim||0);const ar=o.ar||[-.15,.1],on=o.on||[.15,.45];
 if(o.canta){rr(-50,-84,36,72,14,o.canta);rr(-47,-46,24,26,7,rk(o.canta,'#000000',.18))}
 uzuv(-2,-72,ar[0],38,ar[1],36,17,rk(ust,'#000000',.2));
 rr(-25,-88,50,o.uzun?134:96,20,ust);if(o.uzun){di(-1,-60,3,100,'#CFC6DC');rr(-18,-46,14,18,3,'#E6E0EE')}
 if(o.canta)ciz(-13,-86,-10,-22,8,o.canta);
 if(o.sacu){rr(-24,-128,20,56,10,sac)}rr(-8,-104,17,24,6,rk(TEN,'#000000',.12));da(2,-122,24,TEN);x.save();x.beginPath();x.arc(2,-123,26,0,7);x.clip();x.fillStyle=sac;x.beginPath();x.moveTo(-30,-100);x.lineTo(-9,-104);x.lineTo(-5,-126);x.quadraticCurveTo(12,-128,30,-138);x.lineTo(30,-155);x.lineTo(-30,-155);x.fill();x.restore();
 if(o.kulak){x.beginPath();x.arc(1,-124,28,3.5,5.9);x.lineWidth=7;x.strokeStyle=MER;x.stroke();rr(-9,-132,16,26,8,MER)}
 if(o.kep!=null)grup(0,-143-o.kep,(o.kep||0)*.004,1,kepc);
 const e=uzuv(0,-72,on[0],38,on[1],36,17,rk(ust,'#FFFFFF',o.uzun?.0:.12));da(e[0],e[1],10,TEN);if(o.el)o.el(e);x.restore()}
const kepc=()=>{rr(-22,-6,46,22,6,'#1B1033');po([[-46,-8],[2,-26],[50,-8],[2,10]],LAC,KREM,2);ciz(2,-8,-34,2,4,HAR);ciz(-34,2,-34,24,4,HAR);da(-34,26,6,HAR)};
// ---------- hareket: asansör ve kamera
const FIR=1.92;
const vur=[.18,.55,.92,1.28];                      // küçük jetonların kovaya değdiği anlar
const adim=(t,g)=>eio((t-FIR-g)/1.15)+[2,3,4].reduce((s,i)=>s+eio((t-K[i]+.45+(-.08+g*.3))/1.05),0);
const kabin=t=>{let y=0;for(const v of vur)y+=16*asma((t-v)/.25,1.6);y-=20*eio((t-1.6)/.25)*(1-eio((t-FIR)/.1));let e=KAT*adim(t,0)+y*(1-eio((t-FIR)/.6));for(const b of[FIR+1.08,K[2]+.58,K[3]+.58,K[4]+.58])e+=15*son_(t-b,15,4.5);return e};
const kamY=t=>KAT*adim(t,.14);
let CY=0,T_=0;
const kat=i=>TB-i*KAT;
// ---------- gökyüzü: akşamdan geceye
function gok(){const h=CY/KAT/4,g=x.createLinearGradient(0,330,0,PAN);g.addColorStop(0,durak([[0,'#F7A8A0'],[.5,'#8A63B8'],[1,'#170E33']],h));g.addColorStop(1,durak([[0,'#FFD9B8'],[.5,'#E58FA8'],[1,'#4B2F86']],h));x.fillStyle=g;x.fillRect(0,0,W,PAN)}
// ---------- bina
function oda(i,duvar,alt){const b=kat(i);di(372,b-KAT+44,760,KAT-44,duvar);if(alt)di(372,b-200,760,200,alt);
 const g=x.createRadialGradient(720,b-420,60,720,b-420,520);g.addColorStop(0,'rgba(255,240,205,.55)');g.addColorStop(1,'rgba(42,26,74,.22)');x.fillStyle=g;x.fillRect(372,b-KAT+44,760,KAT-44)}
function doseme(i){const b=kat(i);di(-20,b,1120,44,KREM);di(-20,b+34,1120,10,LILA)}
function kuyu(){const top=kat(4)-600;di(60,top,304,KAT*4+640,'#3A2561');for(let q=0;q<30;q++)di(60,top+q*125,304,4,'#4A3179');for(const a of[74,342])di(a,top,8,KAT*4+640,'#8E78BC');di(364,kat(3)-KAT+20,14,KAT*4+40,KREM)}
function asansor(t){const y=TB-kabin(t),top=kat(4)-560;ciz(AS,top,AS,y-318,7,'#D9CDEE');
 const g=x.createLinearGradient(0,y-300,0,y);g.addColorStop(0,'#FFE9A8');g.addColorStop(1,'#FFC98F');rr(AS-122,y-318,244,318,16,null);x.fillStyle=g;x.fill();
 const f=T_,s=[FIR+1.02,K[2]+.5,K[3]+.5,K[4]+.5],kos=t>FIR-.05&&t<FIR+.9;let cok=.05+.02*Math.sin(t*3);for(const b of s)cok+=.45*Math.max(0,son_(t-b,9,6));cok+=.7*eio((t-1.62)/.22)*(1-eio((t-FIR-.5)/.4));for(const v of vur)cok+=.3*Math.max(0,son_(t-v,12,7));
 const u=eio((t-FIR-.35)/.3)*(1-eio((t-FIR-1.1)/.4)),z=cl(eio((t-1.55)/.2)-u),se=eio((t-K[4]-1.9)/.35),zi=se*Math.abs(Math.sin((t-K[4]-1.9)*5))*20,kl=t>K[4]-.05,lb=t>K[2]-.05&&t<K[3]-.05;
 const h1=Math.max(u,se);kisi(AS-6,y-12-zi,1.12,{ust:lb?'#FFFFFF':TUR,uzun:lb,canta:lb?0:'#5BC6A0',kulak:!kl,cok,ac:.12*z,kep:kl?46*se*Math.abs(Math.sin((t-K[4]-1.9)*5)):null,on:[mix(mix(.15,1.2,z),2.6,h1),mix(mix(.6,1.9,z),2.9,h1)],ar:[mix(mix(-.15,-1.1,z),-2.5,h1),mix(mix(.1,-1.7,z),-2.8,h1)]});
 rr(AS-130,y-334,260,30,8,MER);rr(AS-130,y-14,260,26,8,MER);for(const q of[-122,112])di(AS+q,y-310,10,300,'#7FE0B9');di(AS-122,y-104,244,8,'rgba(11,143,99,.75)')}
// ---------- 0: giriş, kova ve boru
const KX=738;
function giris(t){const b=TB;oda(0,'#F9C3B4','#EFA89F');
 let ky=640;for(const v of vur)ky+=17*asma((t-v)/.25,1.6);ky+=-14*eio((t-1.6)/.2)*(1-cl((t-FIR)/.05));if(t>FIR)ky=Math.min(b-196,ky+cl((t-FIR)/.3)**1.7*320);
 // halat: kova -> makaralar -> kuyu
 const d=ky*.012;ciz(364,392,KX+172,392,7,KOY);for(const s of[-172,172])ciz(KX+s,392,KX+s,ky+12,7,KOY);
 for(const q of[KX-172,KX+172])grup(q,398,d,1,()=>{da(0,0,30,KOY);da(0,0,20,LILA);di(-20,-3,40,6,KOY);di(-3,-20,6,40,KOY)});
 // boru
 const sis=eio((t-1.42)/.28)*(1-eio((t-1.74)/.1)),bw=118+26*sis;rr(KX-bw,300,bw*2,150-8*sis,18,LAC);rr(KX-bw-14,436-8*sis,bw*2+28,30,10,MER);met('BURS',KX,398,62,KREM);
 // düşen jetonlar (kovanın arkasında kaybolur)
 const ag=ky+6,dus=(v,r,dx,i,iki)=>{const s=.40,l=(t-v+s)/s;if(l<0||l>=1)return;jeton(KX+dx*l,mix(iki?400:455,ag-6,l*l),r,iki?.25*Math.sin(l*4):l*5+i,iki?.1*l:.3,iki)};
 for(let i=0;i<4;i++)dus(vur[i],50,[-50,55,-20,30][i],i);
 // yığın
 const n=vur.filter(v=>t>=v).length;const yer_=[[-100,8,.2],[96,6,-.3],[-34,-12,.4],[44,-14,-.2],[4,-34,.1],[-74,-30,-.4],[78,-34,.3]];
 banknot(KX-104,ag-22,150,-1.1,'#8FC7E8');banknot(KX+110,ag-24,150,1.0);for(let i=0;i<3+n;i++)jeton(KX+yer_[i][0],ag+yer_[i][1]+8,48,.3*rnd(i),yer_[i][2]);
 dus(FIR,104,0,0,1);if(t>=FIR)jeton(KX,ag-44,104,.15,.12*son_(t-FIR,14,5),1);
 // kova
 const e=1+.05*son_(t-FIR,20,6);x.save();x.translate(KX,ky);x.scale(e,2-e);po([[-176,0],[176,0],[138,196],[-138,196]],'#6E4BB0');po([[60,0],[176,0],[138,196],[60,196]],'#5D3D9A');rr(-188,-12,376,32,12,LILA);rr(-70,62,140,92,14,KREM);met('ZAM',0,111,54,MER);x.restore();
 if(t>FIR+.2){const q=t-FIR-.24;if(q>0)for(let i=0;i<10;i++){const s=i%2?1:-1;x.globalAlpha=cl(1-q/.7)*.8;da(KX+s*(140+eo(q/.6)*(60+90*rnd(i))),b-10-30*rnd(i+4)*eo(q/.5),14+26*rnd(i+8)*eo(q/.5),KREM)}x.globalAlpha=1}
 // sıçrayan jetonlar
 for(let i=0;i<5;i++){const q=t-FIR-.03;if(q<0||q>1.2)continue;jeton(KX+(i-2)*150*q*1.7,ag-40-760*q*(.7+.4*rnd(i))+1500*q*q,30,q*9+i,q)}
 doseme(0)}
// ---------- tamburlu tabela
function tambur(px,py,w,h,p,es,ye,l,f,z){let a=px;for(let i=0;i<ye.length;i++){if(ye[i]=='.'){da(a+8,py+h*.79,w*.085,z);a+=16+w*.06;continue}
  const n=((+ye[i]- +es[i])%10+10)%10,v=+es[i]+(n+(i?10:0))*eo((l-i*.09)/(.75+i*.12)),k=Math.floor(v),d=v-k;rr(a,py,w-8,h,12,f);x.save();x.beginPath();x.rect(a,py,w-8,h);x.clip();for(const[q,o]of[[k,0],[k+1,1]])met(''+q%10,a+(w-8)/2,py+h/2+(o-d)*h+4,p,z);x.restore();a+=w}return a}
function etiket(px,py,m,l,p=38,w){const e=asma(l/.35,1);if(e<=0)return;grup(px,py,.05*son_(l-.2,11,3),e,()=>{x.font=F(900,p);w=w||x.measureText(m).width+48;rr(-w/2,-p*.85,w,p*1.7,p*.4,HAR);met(m,0,2,p,LAC)})}
function eski(px,py,m,l,z=KREM){const a=eo(l/.3);if(a<=0)return;x.globalAlpha=a;met(m,px,py,50,z,700);x.font=F(700,50);const w=x.measureText(m).width+26;ciz(px-w/2,py+2,px-w/2+w*eio((l-.15)/.35),py+2,7,TUR);x.globalAlpha=1}
// ---------- 1: lisans, çalışma masası
function lisans(t){const l=t-K[1],b=kat(1),d=l-1.15;oda(1,'#F3B6A6','#E79C97');
 rr(396,b-604,624,232,26,LAC);met('LİSANS  ·  AYLIK',708,b-562,40,HAR,800);const u=tambur(428,b-526,112,132,132,'6.000','7.500',d,KOY,d>.9?HAR:KREM);met('₺',u+48,b-458,118,d>.9?HAR:KREM);
 // öğrenci masada
 const he=eio((d-.9)/.3)*(1-eio((d-1.9)/.4));kisi(690,b-26-14*he*Math.abs(Math.sin(d*7)),1.36,{ust:'#5B8DEF',sac:'#5A3526',sacu:1,on:[mix(1.1,2.7,he),mix(1.7,2.9,he)],ar:[mix(1.0,-2.6,he),mix(1.6,-2.8,he)],egim:.06*(1-he)});
 rr(420,b-196,640,24,8,KREM);for(const q of[450,1010])di(q,b-172,20,172,LILA);
 po([[738,b-196],[878,b-196],[910,b-300],[770,b-300]],'#D8D0EA');po([[738,b-196],[752,b-196],[784,b-300],[770,b-300]],'#B5A6D6');rr(660,b-206,216,12,6,'#B5A6D6');
 for(let i=0;i<3;i++)rr(452+i*6,b-222-i*26,130-i*8,24,5,[MER,HAR,'#5B8DEF'][i]);
 // her jeton 1.500: 4 -> 5
 for(let i=0;i<4;i++)yatik(970,b-202-i*31,118,34,i);if(d>.55){const q=cl((d-.55)/.38);yatik(970,mix(b-640,b-202-4*31,q*q)-10*Math.max(0,son_(d-.93,16,7)),118,34,4)}
 doseme(1)}
// ---------- 2: yüksek lisans, laboratuvar
function lab(t){const l=t-K[2],b=kat(2),d=l-1.0;oda(2,'#CBB7F0','#B39BE2');const cx=790,al=b-70,H_=440,k=eio(d/1.15),sv=mix(22.5,28,k),yk=s=>al-(s/28)*300;
 // raf ve deney tüpleri
 rr(420,b-70,640,26,8,KREM);di(450,b-44,18,44,LILA);di(1012,b-44,18,44,LILA);
 // balon
 const gv=()=>{x.beginPath();x.moveTo(cx-52,al-H_-60);x.lineTo(cx-52,al-352);x.lineTo(cx-226,al-46);x.quadraticCurveTo(cx-252,al,cx-200,al);x.lineTo(cx+200,al);x.quadraticCurveTo(cx+252,al,cx+226,al-46);x.lineTo(cx+52,al-352);x.lineTo(cx+52,al-H_-60);x.closePath()};
 gv();x.fillStyle='rgba(255,255,255,.55)';x.fill();x.save();gv();x.clip();const y0=yk(sv);x.fillStyle=MER;x.beginPath();x.moveTo(cx-320,al+5);for(let q=-320;q<=320;q+=20)x.lineTo(cx+q,y0+(5+9*k*(1-cl((d-1.2)/1)))*Math.sin(q*.03+t*5));x.lineTo(cx+320,al+5);x.fill();
 for(let i=0;i<7;i++){const q=(t*.42+rnd(i))%1,yy=mix(al-10,y0+24,q);x.globalAlpha=.9*Math.sin(q*3.14);da(cx-190+i*62+10*Math.sin(t*3+i),yy,7+6*rnd(i+3),'#7FE0B9')}x.globalAlpha=1;x.restore();
 gv();x.lineWidth=11;x.strokeStyle=KREM;x.stroke();rr(cx-72,al-H_-76,144,26,12,KREM);
 // eski seviye çizgisi
 const m=Math.round(sv*2)/2;met((m*1000).toLocaleString('tr-TR').replace(/\s/g,'.')+' ₺',cx,al-66,80,k>.98?HAR:KREM);met('AYLIK',cx,al-130,32,KREM,800);
 // jeton damlaları
 for(let i=0;i<5;i++){const q=(d+.28-i*.21)/.42;if(q<0||q>1)continue;jeton(mix(cx-160,cx+4,eo(q)),mix(al-H_-96,y0,q*q),25,q*5+i,0)}
 // araştırmacı taburede, tüpü eğer
 const eg=eio((d+.5)/.35)*(1-eio((d-1.35)/.4)),py=b-150;rr(396,py+4,150,20,8,MER);for(const q of[412,514])di(q,py+24,16,126,'#0A7551');
 kisi(486,py+4,1.32,{ust:'#FFFFFF',uzun:1,sac:'#1E1528',pan:'#5B8DEF',on:[1.95+.1*eg,2.15],ar:[-.1,.3],egim:.05+.05*eg,el:e=>grup(e[0]+4,e[1]-6,mix(-.15,1.75,eg),1,()=>{rr(-13,-62,26,82,13,'rgba(255,255,255,.75)',KOY,4);rr(-9,-24+30*eg*cl(d),18,40-30*eg*cl(d),9,HAR)})});
 etiket(545,b-575,'YÜKSEK LİSANS',l-.1,38);
 doseme(2)}
// ---------- 3: doktora, kütüphane
function flama(px,py,w,h,ac,m,ust,k,z,sal){x.save();x.translate(px,py);x.rotate(sal);const u=h*ac;x.beginPath();x.rect(-w,-10,2*w,u+10);x.clip();po([[-w/2,0],[w/2,0],[w/2,h],[0,h-46],[-w/2,h]],k);met(ust,0,54,38,z,800);met(m,0,146,94,z);x.restore();if(ac<1&&ac>.02){x.save();x.translate(px,py);rr(-w/2-10,h*ac-16,w+20,36,18,rk(k,'#000000',.25));x.restore()}}
function kutup(t){const l=t-K[3],b=kat(3),d=l-1.15;oda(3,'#8E6BC9');
 const R=[MER,TUR,HAR,'#5B8DEF',KREM,'#C75B7A'];for(let r=0;r<4;r++){const y=b-14-r*165;let a=392,i=0;while(a<1080){const w=20+rnd(r*31+i)*22,h=92+rnd(r*17+i*3)*44;x.globalAlpha=.72;di(a,y-h,w,h,rk(R[Math.floor(rnd(r*7+i*5)*6)],'#6B4AA8',.45));x.globalAlpha=1;a+=w+3;i++}di(378,y,760,14,'#5D3D9A')}
 // askı çubuğu
 const px=790;rr(px-262,b-618,524,18,9,HAR);
 const kop=cl(d/.75);if(d<.75){x.save();x.globalAlpha=1;const s=d>0?kop*kop:0;x.translate(px-230,b-600);x.rotate(d>0?.9*kop*kop:0);x.translate(230,s*760);flama(0,0,460,262,1,'32.500 ₺','DOKTORA  ·  AYLIK','#C9BCE4',LAC,.012*Math.sin(t*2));x.restore()}
 const ac=eo((d-.18)/.65);if(d>.18)flama(px,b-600,460,262,ac,'40.000 ₺','DOKTORA  ·  AYLIK',MER,KREM,.03*son_(d-.7,8,2));
 // performans etiketi iplerle iner
 const e=d-1.35;if(e>0){const y=mix(-330,0,asma(e/.45,.9));x.save();x.beginPath();x.rect(372,b-360,760,360);x.clip();x.translate(px,b-352);x.rotate(.07*son_(e-.2,9,2.4));for(const s of[-170,170])ciz(s,0,s,40+y,6,HAR);rr(-225,36+y,450,150,20,KREM);met("+13.500 ₺'ye kadar",0,88+y,46,MER);met('performans ödemesi',0,142+y,38,LAC,700);x.restore()}
 // merdiven ve ipi çeken kişi
 const cek=eio((d+.3)/.28)*(1-eio((d-.5)/.5)),mx=478;for(const s of[-42,42])ciz(mx+s*1.15,b,mx+s*.8,b-250,12,KREM);for(let i=0;i<5;i++)ciz(mx-44+i,b-30-i*50,mx+44-i,b-30-i*50,10,KREM);
 ciz(px-256,b-612,mx+44,b-470+70*cek,5,KREM);ciz(mx+44,b-470+70*cek,mx+40,b-330+70*cek,5,KREM);da(mx+40,b-326+70*cek,12,HAR);
 kisi(mx-8,b-126,1.22,{ust:HAR,sac:'#6B3E26',sacu:1,cok:.55*cek+.05,on:[mix(2.2,1.25,cek),mix(2.6,1.9,cek)],ar:[mix(-.1,1.0,cek),mix(.4,1.7,cek)],egim:-.10*cek});
 doseme(3)}
// ---------- 4: çatı, gözlemevi
function cati(t){const l=t-K[4],b=kat(4),d=l-1.15;
 for(let i=0;i<46;i++){const g=.5+.5*Math.sin(t*2+i*2);x.globalAlpha=cl(l+.8)*(.35+.6*g);da(380+rnd(i)*700,b-640+rnd(i*3)*600,1.6+3*rnd(i*5),KREM)}x.globalAlpha=1;
 for(const v of[1.9,2.9]){const q=(l-v)/.6;if(q>0&&q<1){x.globalAlpha=Math.sin(q*3.14);ciz(1060-q*330,b-600+q*120,1060-q*330+110,b-600+q*120-40,5,KREM);x.globalAlpha=1}}
 // ay
 const k=eio(d/1.1),mx=705,my=b-430,r=mix(43.5,54,k)*3.7,gl=x.createRadialGradient(mx,my,r*.8,mx,my,r*2);gl.addColorStop(0,`rgba(255,210,74,${.25+.3*k})`);gl.addColorStop(1,'rgba(255,210,74,0)');x.fillStyle=gl;x.fillRect(mx-r*2,my-r*2,r*4,r*4);
 da(mx,my,r,rk('#D9D0EC',HAR,k));x.save();x.beginPath();x.arc(mx,my,r,0,7);x.clip();x.globalAlpha=.16;da(mx-r*.55,my-r*.62,r*.2,LAC);da(mx+r*.62,my+r*.55,r*.24,LAC);da(mx+r*.35,my-r*.74,r*.12,LAC);x.globalAlpha=1;x.restore();
 met('DOKTORA SONRASI',mx,my-62,mix(27,33,k),LAC,900);met((Math.round(mix(43.5,54,k)*2)/2*1000).toLocaleString('tr-TR')+' ₺',mx,my+8,mix(62,80,k),LAC);met('AYLIK',mx,my+70,32,LAC,800);
 // performans uydusu
 const e=l-2.55;if(e>0){const q=asma(e/.6,.7);grup(mix(1200,908,q),mix(b-640,b-218,q),0,1,()=>{da(0,0,108,KREM);met("16.500 ₺'ye",0,-28,35,MER);met('kadar ek',0,12,34,MER,800);met('performans',0,52,30,LAC,700)})}
 // kubbe ve teleskop
 const kx_=690,ky=b-6,ac=eio((l-.15)/.8),don=mix(.75,-.02,eio((l-.35)/.9));
 grup(kx_,ky-62,don,1,()=>{rr(-34,-160,68,200,12,KREM);rr(-44,-182,88,40,10,MER);di(-34,-60,68,16,HAR)});
 for(const s of[-1,1]){x.save();x.translate(kx_,ky-40);x.rotate(s*.62*ac);x.beginPath();x.moveTo(0,0);x.arc(0,0,150,s<0?3.1416:-1.5708,s<0?4.7124:0);x.closePath();x.fillStyle=s<0?'#A58BDA':'#8E6BC9';x.fill();x.restore()}
 rr(kx_-165,ky-52,330,54,10,'#6E4BB0');rr(kx_-165,ky-52,330,12,6,LILA);
 di(-20,b,1120,60,KREM);di(-20,b+34,1120,10,LILA);
 // kuyunun tepesi
 grup(AS,b-572,CY*.02,1,()=>{da(0,0,44,HAR);da(0,0,28,LAC);for(let i=0;i<3;i++)grup(0,0,i*1.047,1,()=>di(-30,-4,60,8,HAR))})}
function sahne(t){T_=t;CY=kamY(t);gok();x.save();x.translate(0,CY+3*son_(t-FIR-.27,40,7)*3);const g=i=>Math.abs(CY-i*KAT)<730;
 if(g(4))cati(t);kuyu();if(g(0))giris(t);if(g(1))lisans(t);if(g(2))lab(t);if(g(3))kutup(t);if(g(4)){di(60,kat(4)-600,304,26,KREM);grup(AS,kat(4)-540,CY*.02,1,()=>{da(0,0,40,HAR);da(0,0,26,LAC);for(let i=0;i<3;i++)grup(0,0,i*1.047,1,()=>di(-28,-4,56,8,HAR))})}
 asansor(t);x.restore()}
var SAHNE={kategori:'EĞİTİM',kaynak:'TRT Haber',kes:K,ciz:sahne,
 yazi:[{b:'TÜBİTAK bursuna zam geldi!',v:['zam','geldi!']},
 {b:'Lisans bursu 7 bin 500 liraya çıkıyor',v:['7','bin','500'],bek:.75,bn:2,a:"Sanayi ve Teknoloji Bakanı Kacır, 2027'de geçerli aylık tutarları açıkladı."},
 {b:'Yüksek lisans 28 bin liraya çıkıyor',v:['28','bin'],bek:.6,bn:2,a:'Aylık tutar 22 bin 500 liradan yükseliyor.'},
 {b:'Doktora bursu 40 bin liraya çıkıyor',v:['40','bin'],bek:.6,bn:2,a:'Bu temel burs. Ayrıca 13 bin 500 liraya kadar performans ödemesi var.'},
 {b:'Doktora sonrası temel burs 54 bin lira',v:['54','bin'],bek:.6,bn:4,a:'Ek performans ödemesi 16 bin 500 liraya kadar çıkabilecek.'}],
 kapanis(l){const e=asma((l-.25)/.4,.7),z=Math.abs(Math.sin(l*4.5))*24*(1-cl((l-.9)/.4));x.save();x.translate(800,1436+560*(1-e)-z);kisi(0,0,1.45,{ust:TUR,canta:HAR,kep:0,on:[2.35,3.0],ar:[-2.35,-3.0],cok:.05});jeton(22,-446,88,.35*Math.sin(l*4),.1,0);x.restore()}};
