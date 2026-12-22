// 2027 asgari ücreti belli oldu (22 Aralık 2026, elle haber). Tek çekim: cam asansör eski ücretten yenisine çıkar, kamera dikey gider.
// Kat yüksekliği D; i. kat dünyada -i*D yukarıda. Asansör boşluğu x 50..350, odalar x 350..1080. Çatı: animasyon/2b/ortak.js
LAC='#0E2F2C';KREM='#FFF4DC';MER='#E8503A';HAR='#F6B93B';TUR='#1F8A7D';KOY='#1C4A45';
const K=[0,3.0,7.1,11.0,14.6,18.0,19.6],YER=985,D=800,TEN='#D9A079';
const rr=(a,b,w,h,r,f,s,lw)=>{x.beginPath();x.roundRect(a,b,w,h,r);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw;x.stroke()}};
const met=(m,a,b,p,f,w=900,h='center')=>{x.font=F(w,p);x.fillStyle=f;x.textAlign=h;x.textBaseline='middle';x.fillText(m,a,b);x.textAlign='left';x.textBaseline='alphabetic'};
const grup=(a,b,r,s,f)=>{x.save();x.translate(a,b);x.rotate(r);x.scale(s,s);f();x.restore()};
const son_=(l,h,s)=>l>0?Math.exp(-l*s)*Math.sin(l*h):0;
const uzuv=(a,b,a1,l1,a2,l2,w,k)=>{const c1=a+Math.sin(a1)*l1,d1=b+Math.cos(a1)*l1,c2=c1+Math.sin(a2)*l2,d2=d1+Math.cos(a2)*l2;x.beginPath();x.moveTo(a,b);x.lineTo(c1,d1);x.lineTo(c2,d2);x.lineCap=x.lineJoin='round';x.lineWidth=w;x.strokeStyle=k;x.stroke();x.lineCap='butt';return[c2,d2]};
// ---------- yüzsüz figür: ayak (0,0), boy ~245. baret, yelek, atki seçilebilir
function kisi(px,py,s,o){x.save();x.translate(px,py);x.scale(s*(o.yon||1),s);const f=o.faz||0,A=o.adim||0,c_=o.cok||0,ust=o.ust||TUR,pan=o.pan||KOY,kal=-98+c_*34-Math.abs(Math.sin(f))*6*A;
 const bac=(q,k,d)=>{const a=.58*A*Math.sin(q)+c_*.9+d,e=uzuv(0,kal,a,48,a-Math.max(0,Math.cos(q))*A-c_*1.6-d*.6,48,22,k);rr(e[0]-9,e[1]-7,34,14,7,LAC)};
 bac(f+3.1416,rk(pan,'#000000',.22),-.09);bac(f,pan,.09);x.translate(0,kal+(o.omuz||0)*-4);x.rotate(o.egim||0);
 const ar=o.ar||[-.15,.1],on=o.on||[.15,.4],om=-72-(o.omuz||0)*9;
 uzuv(-2,om,ar[0],38,ar[1],36,17,rk(ust,'#000000',.2));rr(-25,-88,50,96,20,ust);
 if(o.yelek){rr(-26,-84,52,84,14,o.yelek);di(-26,-40,52,9,KREM);di(-3,-84,5,84,rk(o.yelek,'#000000',.2))}
 if(o.kravat)po([[8,-84],[18,-84],[16,-40],[12,-34],[8,-40]],o.kravat);
 rr(-8,-104,17,24,6,rk(TEN,'#000000',.12));const sac=o.sac||'#3A231C';if(o.uzunsac)rr(-26,-132,24,58,12,sac);da(2,-122,24,TEN);
 x.save();x.beginPath();x.arc(2,-123,26,0,7);x.clip();x.fillStyle=sac;x.beginPath();x.moveTo(-30,-102);x.lineTo(-10,-105);x.lineTo(-6,-128);x.lineTo(30,-136);x.lineTo(30,-155);x.lineTo(-30,-155);x.fill();x.restore();
 if(o.baret){x.beginPath();x.arc(1,-130,30,3.1416,0);x.fillStyle=o.baret;x.fill();rr(-32,-135,76,10,5,o.baret);rr(-5,-163,12,30,5,rk(o.baret,'#FFFFFF',.35))}
 if(o.atki){rr(-22,-102,46,18,9,o.atki);grup(-14,-92,.35+.15*Math.sin(T_*5),1,()=>rr(-8,0,16,52,6,rk(o.atki,'#000000',.15)))}
 const e=uzuv(0,om,on[0],38,on[1],36,17,rk(ust,'#FFFFFF',.12));da(e[0],e[1],10,TEN);x.restore()}
const isci=o=>({ust:TUR,yelek:'#EE7F2D',baret:KREM,...o});
// ---------- para ve zarf
function banknot(w,k=0){const h=w*.47,r=['#4E9A7C','#8F7BA8'][k%2];rr(-w/2,-h/2,w,h,7,r,rk(r,'#000000',.35),3);rr(-w/2+10,-h/2+10,w-20,h-20,4,null,KREM,2.5);da(0,0,h*.29,KREM);met('₺',0,2,h*.46,rk(r,'#000000',.45))}
// ---------- yapraklı pano: üst yarısı düşerek yeni güne döner
function pano(px,py,w,h,eski,yeni,k){const y2=(f,ust)=>{x.save();x.beginPath();x.rect(-w/2,ust?-h/2:0,w,h/2);x.clip();f();x.restore()};x.save();x.translate(px,py);
 y2(yeni,1);y2(k<1?eski:yeni,0);if(k<1){const a=ei(k)*0+k*k*(3-2*k);x.save();if(a<.5){x.scale(1,Math.max(.02,Math.cos(a*3.1416)));y2(eski,1);x.globalAlpha=a*.7;di(-w/2,-h/2,w,h/2,LAC)}else{x.scale(1,Math.max(.02,-Math.cos(a*3.1416)));y2(yeni,0);x.globalAlpha=(1-a)*.7;di(-w/2,0,w,h/2,LAC)}x.restore()}
 di(-w/2,-3,w,6,LAC);for(const s of[-1,1])rr(s*(w/2-10)-7,-20,14,40,5,'#8C6B57');x.restore()}
let T_=0;
const KAT=egri([[.55,0],[.72,-.035],[2.15,3],[2.75,3],[3.55,4],[6.75,4],[7.5,5],[10.65,5],[11.4,6],[14.2,6],[15.1,7]]);
const VAR=[2.15,3.55,7.5,11.4,15.1];
const zipla=t=>VAR.reduce((a,v)=>a+son_(t-v,13,4.5)*14,0);
const oda=(i,t,f)=>{const y=(KAT(t)-i)*D;if(Math.abs(y)>D+80)return;x.save();x.translate(0,y);f();x.restore()};
const duvar=(k,k2,yer='#C98A4B')=>{di(340,YER-D+60,760,D-60,k);for(let i=0;i<5;i++)di(400+i*150,YER-D+60,70,D-60,k2);di(340,YER-26,760,26,yer);di(340,YER-34,760,8,rk(yer,'#FFFFFF',.3))};
const dosem=()=>{di(0,YER,1080,60,LAC);di(0,YER,1080,8,KOY)};
const alkis=(a,s,i,t,o)=>{const q=Math.abs(Math.sin(t*5+i*1.4));kisi(a,YER-26-q*24,s,{on:[2.2+.35*q,2.75],ar:[-2.2-.35*q,-2.75],cok:.12*(1-q),...o})};
// ---------- maaş zarfı: yazı k ile eskiden yeniye döner
function zarf(k,t){const w=300,h=176;rr(-w/2,-h/2-6,w,h,12,'#D9B98A');[[-84,-92,-.2,1],[0,-108,.03,0],[84,-92,.22,1]].forEach(([a,b,r,q],i)=>grup(a,b+4*Math.sin(t*3+i*2),r+1.57,1,()=>banknot(176,q)));
 po([[-w/2,-h/2+8],[0,h*.1],[w/2,-h/2+8],[w/2,h/2-10],[-w/2,h/2-10]],KREM);rr(-w/2,0,w,h/2,12,KREM);
 const e=eio(k);x.save();x.translate(0,28);x.scale(1,Math.max(.03,Math.abs(Math.cos(e*3.1416))));rr(-138,-42,276,84,12,e<.5?KOY:MER);met(e<.5?'28.075 TL':'36.521 TL',0,3,54,KREM);x.restore()}
// ---------- asansör
function asansor(t){const y=(KAT(t)-KAT(t))*D+zipla(t),b=YER+y,v=(KAT(t+.03)-KAT(t-.03))/.06;
 // hız çizgileri
 if(Math.abs(v)>.7)for(let i=0;i<7;i++){const u=(rnd(i*3)+t*2.4)%1;x.globalAlpha=cl((v-.7)*.5)*.7;ciz(70+i*42,340+u*800,70+i*42,340+u*800+90,6,KREM)}x.globalAlpha=1;
 ciz(184,300,184,b-440,7,HAR);ciz(216,300,216,b-440,7,HAR);rr(120,b-462,160,34,10,MER);
 rr(62,b-436,276,436,16,'rgba(255,244,220,.16)',KREM,10);rr(70,b-14,260,20,6,HAR);
 di(78,b-424,244,14,HAR);const bas=eio((t-.18)/.2)*(1-eio((t-.62)/.3));
 // işçi: düğmeye basar, kalkışta çöker, sonra zarfı kaldırır
 const hop=t>3.6?Math.abs(Math.sin((t-3.6)*5.5))*16*(1-cl((t-5)/.8)):0,cok=.34*eio((t-.6)/.25)*(1-eio((t-1.5)/.6))+.1*Math.max(0,zipla(t)/14);
 const kal=eio((t-3.55)/.35),on=[mix(mix(1.05,1.5,bas),1.35,kal),mix(mix(1.45,1.6,bas),2.0,kal)];
 x.save();kisi(150,b-14-hop,1.4,{ust:TUR,yelek:'#F08A2C',baret:KREM,cok,egim:.03+.06*bas,on,ar:[mix(.75,1.1,kal),mix(1.2,1.75,kal)]});x.restore();
 grup(214,mix(b-196,b-226,kal)-hop+cok*34,.04*Math.sin(t*3),.62,()=>zarf((t-4.25)/.4,t));
 rr(300,b-250,22,60,6,LAC);da(311,b-232,7,bas>.6||t>.5?HAR:'#6E8C88');
 po([[84,b-420],[150,b-420],[96,b-30],[84,b-30]],'rgba(255,255,255,.10)')}
// ---------- katlar
function lobi(t){duvar('#8FB9A8','#86B09F');rr(420,430,600,250,20,LAC);met('2026 NET ÜCRET',720,490,48,HAR);met('28.075 TL',720,596,112,KREM);
 rr(880,880,130,80,14,MER);for(let i=0;i<5;i++)grup(945,882,-.8+i*.4+.03*Math.sin(t*2+i),1,()=>po([[-14,0],[0,-130],[14,0]],i%2?TUR:'#2B6E54'));
 kisi(560,YER-26,1.25,{ust:'#7C4A78',uzunsac:1,yon:-1,on:[.3,1.6+.1*Math.sin(t*5)],ar:[-.1,.1]})}
function yuzde(i,t){const R=[['#E9A23B','#E3992F'],['#E27B3C','#DA7233'],[MER,'#DE4631']][i-1];duvar(R[0],R[1]);const a=i==3?asma((t-1.75)/.4,.8):1;
 grup(i==3?690:715,i==3?600:640,0,i==3?.6+.4*a:1,()=>met('%'+i*10,0,0,i==3?262:260,KREM));
 if(i==3){const e=t*1.2;for(const s of[0,1]){const u=(e+s*.5)%1;x.globalAlpha=Math.sin(u*3.14)*.9;const q=470-60*u;po([[400,q+44],[440,q],[480,q+44],[480,q+66],[440,q+22],[400,q+66]],HAR);po([[920,q+44],[960,q],[1000,q+44],[1000,q+66],[960,q+22],[920,q+66]],HAR)}x.globalAlpha=1;
  alkis(520,.82,0,t,{ust:TUR,baret:HAR});alkis(720,.82,1,t,{ust:'#5B4B8A',uzunsac:1,sac:'#5A3420'});alkis(920,.82,2,t,{ust:LAC,yon:-1,kravat:HAR})}}
function tabela(t){const l=t-K[1];duvar('#1E6F66','#1B675E');const g=x.createRadialGradient(715,600,30,715,600,430);g.addColorStop(0,'rgba(255,214,120,.55)');g.addColorStop(1,'rgba(255,214,120,0)');x.fillStyle=g;x.fillRect(340,YER-D+60,760,D-60);
 rr(366,400,656,326,24,LAC);met('2027 NET ASGARİ ÜCRET',694,452,45,HAR);
 const S=['3','6','.','5','2','1'],w=[108,108,30,108,108,108];let u=374;for(let i=0;i<6;i++){const m=u+w[i]/2;if(i==2)da(m,672,13,KREM);else{const son=.62+i*.13,L=Math.min(l,son),n=Math.max(0,L)*11,j=Math.floor(n),kart=(q,f)=>()=>{rr(-51,-88,102,176,12,f?KREM:'#DCE5DA');met(q,0,8,158,f?MER:KOY)};
   const bit=l>=son,r=q=>''+Math.floor(rnd(i*17+q)*10);if(bit&&l>son+.17){x.save();x.translate(m,592);kart(S[i],1)();x.restore()}else pano(m,592,102,176,kart(r(bit?99:j)),bit?kart(S[i],1):kart(r(j+1)),bit?cl((l-son)/.16):n-j)}u+=w[i]+8}
 met('TL',990,703,38,HAR);
 for(let i=0;i<4;i++)alkis(430+i*172,.68,i,t,{ust:[MER,HAR,'#5B4B8A','#D98CA0'][i],uzunsac:i%2,sac:['#2B1A18','#5A3420','#8D8078','#2B1A18'][i],baret:i==0?KREM:0});
 const p=l-1.35;if(p>0)for(let i=0;i<44;i++){const y=380+(p*(170+130*rnd(i)))-200*rnd(i*5);if(y<YER-30&&y>YER-D+60)grup(370+rnd(i*3)*690+22*Math.sin(p*3+i),y,p*4+i,1,()=>di(-9,-5*Math.cos(p*6+i),18,10*Math.cos(p*6+i),[HAR,MER,KREM,'#7FD1C0'][i%4]))}}
function fark(t){const l=t-K[2];duvar('#F3D9A4','#EFD197','#A9643C');const B=YER-34,n=12.4,yig=(a,s,k,e0)=>{for(let i=0;i<s;i++){const yeni=i>=28,e=yeni?ei((l-.75-(i-28)*.11)/.24):1;if(yeni&&l<.75+(i-28)*.11)continue;const yar=i+1>s?(s-i):1,y=B-(i+1)*n-(yeni?260*(1-e):0),o=(rnd(i+k)-.5)*10;x.fillStyle=yeni?HAR:'#3F8F70';x.fillRect(a+o,y+1.5,210,n-2.5);x.fillStyle=yeni?KREM:'#CFE6D6';x.fillRect(a+o+82,y+1.5,46,n-2.5)}};
 yig(400,28,1);yig(690,36,40);
 const tag=(a,y,m,f,k)=>{rr(a-112,y-36,224,66,12,f);met(m,a,y-1,46,k)};tag(505,B-28*n-52,'28.075 TL',KOY,KREM);
 const e=asma((l-1.72)/.3,1);if(e>0)grup(795,B-36*n-52,0,e,()=>{rr(-112,-36,224,66,12,MER);met('36.521 TL',0,-1,46,KREM)});
 const z=eo((l-1.95)/.35);if(z>0){x.globalAlpha=z;x.setLineDash([14,10]);ciz(616,B-28*n,924,B-28*n,5,MER);x.setLineDash([]);const y1=B-28*n,y2=mix(y1,B-36.5*n,z);ciz(936,y1,936,y2,9,MER);po([[916,y2+10],[956,y2+10],[936,y2-20]],MER);x.globalAlpha=1}
 const q=asma((l-2.2)/.3,1.1);if(q>0)grup(902,B-20*n,-.05+.05*son_(l-2.3,11,3),q,()=>{rr(-116,-62,232,124,20,LAC);met('her ay',0,-30,36,HAR);met('+8.445 TL',0,20,45,KREM)});
 for(const[a,m]of[[505,'2026'],[795,'2027']]){rr(a-66,B-66,132,56,10,LAC);met(m,a,B-37,44,HAR)}}
function disli(a,b,r,k,d){x.save();x.translate(a,b);x.rotate(d);for(let i=0;i<10;i++){x.rotate(.6283);di(-r*.13,-r*1.17,r*.26,r*.3,k)}da(0,0,r,k);x.restore();da(a,b,r*.42,'#B9D6CB')}
function isyeri(t){const l=t-K[3];duvar('#B9D6CB','#B0CFC3','#8A5A3A');disli(470,520,74,'#97BDB0',t*.7);disli(588,592,54,'#97BDB0',-t*.96+.2);
 // tezgah ve makine
 rr(396,820,330,YER-26-820,12,KOY);rr(384,800,354,30,10,HAR);const v=Math.sin(t*9)*5;rr(430,700+v*.4,120,100,14,TUR);di(470,680+v,18,40,LAC);di(476,770+v,6,32,KREM);rr(420,790,190,12,5,KREM);
 kisi(660,YER-26,1.12,{ust:'#7C4A78',uzunsac:1,yon:-1,baret:0,egim:.12,on:[1.0,1.5+.12*Math.sin(t*9)],ar:[.7,1.4]});rr(396,830,330,YER-26-830,12,KOY);met('İŞ YERİ',561,892,58,KREM);
 // boru hattından gelen destek kapsülü
 x.lineCap='round';const boru=(w,k)=>{x.beginPath();x.moveTo(1120,440);x.lineTo(960,440);x.quadraticCurveTo(890,440,890,510);x.lineTo(890,560);x.strokeStyle=k;x.lineWidth=w;x.stroke()};boru(92,LAC);boru(72,'#DCEFE8');x.lineCap='butt';rr(836,548,108,26,8,MER);
 const p=(l-.45)/.95;if(p>0){let a,b;if(p<.45){a=mix(1130,890,ei(p/.45*.8+.2));b=p<.36?440:mix(440,520,(p-.36)/.09)}else{a=890;b=mix(520,664,ei((p-.45)/.55))}b+=20*son_(l-1.4,14,5);const g=asma((l-1.4)/.35,1);x.save();if(p<.45){x.beginPath();x.arc(890,440,34,0,7);x.rect(890,406,240,68);x.rect(856,440,68,130);x.clip()}grup(a,b,0,p>=1?mix(.5,.9,g):.5,()=>{rr(-150,-62,300,124,30,HAR,LAC,8);met('2.270 TL',0,-14,62,LAC);met('aylık destek',0,34,32,LAC,700)});x.restore()}
 const tut=eio((l-.9)/.35);kisi(970,YER-26,.98,{ust:LAC,kravat:MER,yon:-1,sac:'#8D8078',on:[mix(.2,2.0,tut),mix(.5,2.5,tut)],ar:[mix(-.1,1.7,tut),mix(.1,2.3,tut)],cok:.1+.25*son_(l-1.4,9,5)})}
function cati(t){const l=t-K[4],g=x.createLinearGradient(0,YER-D,0,YER);g.addColorStop(0,'#1B1F4B');g.addColorStop(1,'#C65B5A');x.fillStyle=g;x.fillRect(0,YER-D-400,1080,D+400);
 for(let i=0;i<30;i++)da(rnd(i)*1080,YER-D+rnd(i*7)*420,2+2*rnd(i*3),'rgba(255,244,220,.8)');
 for(let i=0;i<9;i++){const h=110+rnd(i*5+1)*170;di(330+i*96,YER-h,90,h,i%2?'#3B2A55':'#4A3160');for(let r=0;r<3;r++)for(let q=0;q<2;q++)di(346+i*96+q*34,YER-h+22+r*38,18,20,rnd(i*31+r*5+q)>.4?HAR:'#2C2145')}
 for(let j=0;j<4;j++){const p=l-1.25-j*.42;if(p>0&&p<1.1)for(let i=0;i<16;i++){const a=i*.3927,r=135*eo(p/1.0);x.globalAlpha=1-p/1.1;ciz([400,1010,420,990][j]+Math.cos(a)*r,[440,470,620,600][j]+Math.sin(a)*r+30*p*p,[400,1010,420,990][j]+Math.cos(a)*(r+26),[440,470,620,600][j]+Math.sin(a)*(r+26)+30*p*p,7,[HAR,KREM,'#7FD1C0',MER][j])}}x.globalAlpha=1;
 di(340,YER-20,760,20,KREM);for(const s of[-110,110])di(715+s-9,740,18,YER-760,LAC);rr(495,412,440,352,22,LAC);const kg=(n,ay,yil,kir)=>()=>{rr(-200,-154,400,308,16,kir?MER:KREM);met(n,0,-42,190,kir?KREM:LAC);met(ay+' '+yil,0,100,58,kir?KREM:MER)};
 pano(715,588,400,308,kg('31','ARALIK','2026'),kg('1','OCAK','2027',1),cl((l-.85)/.4));
 for(let i=0;i<36;i++)da((rnd(i*3)*1080+26*Math.sin(t*1.3+i)),YER-D+(rnd(i)*D+t*(60+60*rnd(i+50)))%D,3+4*rnd(i*7),'rgba(255,250,240,.85)')}
function sahne(t){T_=t;di(0,0,1080,1100,KOY);
 oda(0,t,()=>lobi(t));for(const i of[1,2,3])oda(i,t,()=>yuzde(i,t));oda(4,t,()=>tabela(t));oda(5,t,()=>fark(t));oda(6,t,()=>isyeri(t));
 // boşluk
 const ust=(KAT(t)-7)*D+YER;di(40,Math.max(0,ust),310,1100,'#143D39');for(let i=0;i<16;i++){const y=((KAT(t)*D+i*80)%1280)-100;if(y>ust){di(40,y,18,40,LAC);di(332,y,18,40,LAC)}}
 oda(7,t,()=>cati(t));for(let i=0;i<8;i++)oda(i,t,()=>{if(i)di(350,YER-0,730,60,LAC);else dosem()});oda(7,t,()=>{di(0,YER,42,60,LAC)});
 asansor(t)}
var SAHNE={kategori:'EKONOMİ',kaynak:'TRT Haber, BBC Türkçe',kes:K,ciz:sahne,
 yazi:[{b:'Milyonların maaşına %30 zam!',v:['%30','zam!']},
 {b:'2027 asgari ücreti net 36 bin 521 lira oldu',v:['36','bin','521','lira']},
 {b:'Maaşlar ayda 8 bin 445 lira artıyor',v:['8','bin','445','lira'],a:'Şu anki net ücret 28 bin 75 lira 50 kuruş. Artış oranı yaklaşık yüzde 30.'},
 {b:'İşverene ayda 2 bin 270 lira destek',v:['2','bin','270','lira'],a:'Asgari ücret desteği 2027 yılında bu tutarla uygulanacak.'},
 {b:"Yeni ücret 1 Ocak 2027'de başlıyor",v:['1','Ocak',"2027'de"],a:'O güne kadar geçerli tutar 28 bin 75 lira 50 kuruş.'}],
 kapanis(l){const e=asma((l-.25)/.4,.7),h=Math.abs(Math.sin(l*5))*18;x.save();x.translate(800,1440+560*(1-e)-h);kisi(0,0,1.15,{ust:TUR,yelek:HAR,baret:KREM,on:[2.3,2.8],ar:[-2.3,-2.8]});x.translate(4,-312);x.rotate(.04*Math.sin(l*6));x.scale(.8,.8);zarf(1,l+3);x.restore()}};
SAHNE.yazi[1].a="Kararı bugün üçüncü toplantının ardından Çalışma Bakanı Vedat Işıkhan duyurdu.";
