// Milli Piyango büyük ikramiyesi (30 Aralık 2026, akşam bülteni), avatarlı bölünmüş ekranın üst yarısı. Tek oyuncu: ekrandan hiç çıkmayan para yığını; bütünken üçe bölünür.
// Olaylar söylenen kelimeye bağlıdır. Para, bilet ve küre temsilidir; gerçek logo ve gerçek bilet tasarımı yok.
LAC='#1D1446';KREM='#FFF6E2';MER='#E8432E';HAR='#FFC83A';TUR='#17A589';
const YR=846,MIL=kb('s1',3),YAR=kb('s2',1),GEC=kb('s2',2),TEK=kb('s2',5),GIT=kb('s2',7),SEK=kb('s3',2),UC=kb('s3',4),CEY=kb('s3',5),BIL_=kb('s3',6),HER=kb('s3',8),IKI=kb('s3',10),ILK=kb('s4',2),SIR=kb('s5',0),TUT=kb('s5',1);
const G=[kb('s2',0)-.4,kb('s3',0)-.4,kb('s4',0)-.4,kb('s6',0)-.4],kam=t=>G.reduce((a,g)=>a+eio((t-g)/.6),0),glg='rgba(8,4,30,.35)';
const dev=(m,a,y,p,e,f=KREM,r=0)=>{if(e<=0)return;grup(a,y,r,e,()=>{x.letterSpacing='-1px';x.lineJoin='round';x.font=F(900,p);x.textAlign='center';x.textBaseline='middle';x.lineWidth=p*.2;x.strokeStyle=LAC;x.strokeText(m,0,4);met(m,0,4,p,f);x.letterSpacing='0px'})};
const etiket=(m,a,y,w,h,p,e,f=HAR,r=0,yz=LAC)=>{if(e<=0)return;grup(a,y,r,e,()=>{rr(-w/2+7,-h/2+10,w,h,h*.22,glg);rr(-w/2,-h/2,w,h,h*.22,f,LAC,8);met(m,0,4,p,yz)})};
// ---------- gece: gökyüzü, ışıklı şehir, ampul dizisi, kar
function gece(t,k){x.fillStyle=lg(0,390,0,850,[0,'#24135E'],[.6,'#5A2A8C'],[1,'#B8478A']);x.fillRect(0,330,W,660);
 for(const[c_,h,q,s]of[['#43217A',150,.25,0],['#2E1762',90,.5,40]])for(let i=0;i<16;i++){const w=130,a=((i*w-k*620*q+s)%(16*w)+16*w)%(16*w)-w,hh=h+rnd(i+s)*130;di(a,YR-hh,w-8,hh,c_);for(let u=0;u<3;u++)for(let v=0;v<Math.floor(hh/44);v++)if(rnd(i*31+u*7+v*3+s)>.55)di(a+18+u*34,YR-hh+16+v*42,16,20,'rgba(255,214,120,.5)')}
 di(0,YR-14,W,160,'#F1ECFF');di(0,YR+10,W,140,'#CFC4EE')}
function ampul(t,k){x.beginPath();for(let a=-20;a<=W+20;a+=20){const u=((a+k*260)%270+270)%270/270,y=386+Math.sin(u*Math.PI)*30;a==-20?x.moveTo(a,y):x.lineTo(a,y)}x.strokeStyle='#120A33';x.lineWidth=5;x.stroke();
 for(let i=0;i<14;i++){const a=((i*90-k*260)%1260+1260)%1260-90,u=((a+k*260)%270+270)%270/270,y=398+Math.sin(u*Math.PI)*30;da(a,y,10,['#FFC83A','#FF6B5A','#6FE3C4'][i%3]);isik(a,y,34,i%3==1?'255,120,100':i%3?'110,230,200':'255,210,90',.35+.2*Math.sin(t*2+i))}}
function kar(t){for(let i=0;i<44;i++){const z=.5+rnd(i),y=((rnd(i*7)*500+t*(38+34*z))%500)+385;da(((rnd(i*3)*1100+Math.sin(t*.8+i)*16-t*10)%1100+1100)%1100-10,y,2+z*2.4,'rgba(255,255,255,.75)')}}
// ---------- para destesi ve yığın
const deste=(a,b,i)=>{rr(a-52,b-40,104,38,6,i%2?'#1FA37A':'#27B98B','#0E5A48',4);rr(a-44,b-33,20,24,3,'rgba(255,255,255,.22)');di(a-13,b-40,26,38,'#FFF1C4');di(a-3,b-34,6,26,'#E0A62A')};
const SIRA=[4,4,3,3,2,1];
function tepe(cx,s,t0,t,no){x.save();x.translate(cx,YR);x.scale(s,s);x.beginPath();x.ellipse(0,0,236,18,0,0,7);x.fillStyle='rgba(20,8,60,.35)';x.fill();
 let n=0;SIRA.forEach((w,r)=>{for(let i=0;i<w;i++,n++){const l=(t-t0-r*.09-i*.02)/.3;if(l<=0)continue;const y=-r*39-420*(1-eo(l))**2+ (l>1?0:0);deste((i-(w-1)/2)*106+(rnd(n+no*9)-.5)*8,y,n+no)}});x.restore()}
function yigin(t){const g0=eio((t-G[0])/.6),g1=eio((t-G[1])/.6),g2=eio((t-G[2])/.6),g3=eio((t-G[3])/.5),b=asma((t-UC+.08)/.42,.7),bb=b*(1-g2);
 // merkez, ölçek, aralık
 const kay=eio((t-GIT+.12)/.4)*(1-g1)*46,mer=mix(mix(mix(690,560,g0),540,g1),540,g2)-kay,s=mix(mix(mix(1.12,.92,g0),.94,g1),.78,g2)*(1-.27*bb)*(1+.035*son_(t-MIL,13,5)),ar=mix(mix(150,104,g0),130,g1)*(1-b)+320*bb+(b>0?g2*150:0);
 isik(mer,690,470,'255,205,90',.55);
 for(const i of[-1,1,0])tepe(mer+i*ar,s*(i?mix(.8,1,cl(b)):1.04),i?-.42:-.55,t,i+1)}
// ---------- numara küresi
function kure(t){const e=1;grup(236,640,0,e,()=>{po([[-92,206],[-50,96],[50,96],[92,206]],'#C9932A');rr(-118,190,236,22,9,'#8E6114');da(0,0,150,'rgba(214,236,255,.30)');x.save();x.beginPath();x.arc(0,0,142,0,7);x.clip();
  for(let i=0;i<11;i++){const q=t*(2.6+rnd(i))+i*2.1,r=52+58*rnd(i*5),a=Math.cos(q)*r,b=30+Math.sin(q*1.35+i)*r*.85;da(a,b,31,['#fff','#FFC83A','#FF6B5A','#6FE3C4'][i%4]);met(String((i*7+3)%10),a,b+2,36,LAC)}x.restore();
  x.beginPath();x.arc(0,0,146,0,7);x.strokeStyle='#FFE09A';x.lineWidth=10;x.stroke();x.beginPath();x.ellipse(-58,-66,22,50,.7,0,7);x.fillStyle='rgba(255,255,255,.5)';x.fill()})}
// ---------- takvim 30 -> 31
function takvim(t){const y=eio((t-YAR+.05)/.32),d=cl((t-GEC+.03)/.18);grup(196,640,son_(t-GEC-.1,18,7)*.03,1,()=>{rr(-122,-132,260,300,26,glg);rr(-130,-142,260,300,26,'#fff');rr(-130,-142,260,76,[26,26,0,0],MER);for(const a of[-70,70])rr(a-8,-160,16,44,8,'#D7CFEE');met('ARALIK',0,-100,50,'#fff');met('31',0,42,178,LAC);
  if(y<1){x.save();x.translate(0,-64);x.scale(1,Math.max(.02,Math.cos(y*Math.PI/2)));rr(-130,0,260,222,[0,0,26,26],'#EDE8FA');met('30',0,106,178,'#8C82B4');x.restore()}
  if(d>0){x.globalAlpha=eo(d*2);etiket('YARIN GECE',16,172,290,74,44,1+1.1*(1-eo(d)),HAR,-.04);x.globalAlpha=1}})}
const A_={ust:'#F2B51D',alt:'#2B2F66',sac:'#3A2320',ten:'#E8B088',kol:'uzun',ayakkabi:'#fff'},B_={ust:'#17A589',alt:'#33254F',sac:'#1F1A24',sacTur:'uzun',ten:'#C98A5E',kol:'uzun',ayakkabi:'#E8432E'};
function tekKisi(t){const l=t-kb('s2',3),v=eo(l/.85),a=mix(1180,900,v),w=1-cl((l-.55)/.3),q=eio((t-GIT+.05)/.3);if(l<0)return;
 FIGUR.ciz(a,YR+4,300,{...FIGUR.gec(FIGUR.DUR.dik,FIGUR.yuru(-a/34,.45),w),gor:'yan',yon:-1,...A_,elTurA:'acik',kolA:w>0&&q<=0?undefined:[mix(1.25*cl((t-TEK+.2)/.3),.55,q),mix(1.5*cl((t-TEK+.2)/.3),1.5,q)]});
 etiket('?',900,478,104,104,84,asma((t-GIT+.05)/.28,1.4),MER,.08+son_(t-GIT-.2,14,5)*.15,'#fff')}
// ---------- geçen yıl: üç bilet, üç pay
function gecenYil(t){const e=asma((t-G[1]-.3)/.3,1),d=cl((t-SEK+.04)/.2);dev('GEÇEN YIL',540-236*eio(d),462,66,e);if(d>0)dev('800 MİLYON',736,462,66,1+.7*(1-eo(d)),HAR);
 [UC,CEY,BIL_].forEach((w,i)=>{const a=220+i*320,q=asma((t-w-.02)/.28,1.2),l=t-IKI-i*.1,r=asma(l/.26,1.3),up=eio((t-HER+.1)/.3);
  if(q>0)grup(a,mix(620,584,up),(i-1)*.04+son_(t-w-.2,13,6)*.08,q,()=>{rr(-118,-44,248,104,14,glg);rr(-124,-52,248,104,14,KREM,LAC,6);x.setLineDash([8,8]);ciz(66,-48,66,48,4,'#B9A7DC');x.setLineDash([]);met('ÇEYREK',-29,-14,38,MER);met('BİLET',-29,24,32,LAC);for(let j=0;j<3;j++)di(80,-28+j*20,28,9,'#B9A7DC')});
  if(r>0)etiket('266 MİLYON',a,772,296,84,42,r,HAR,son_(l-.2,14,6)*.06)})}
// ---------- sırrı duyan iki arkadaş
function sir(t){const l=t-G[2]-.15,v=eo(l/.9),w=1-cl((l-.6)/.3),a=mix(-120,466,v),b=mix(1200,600,v),fi=eio((t-ILK+.35)/.3)*(1-eio((t-SIR+.05)/.25)),sk=eio((t-TUT+.04)/.26),h=300;
 const kacis=eio((t-TUT)/.7),bx=b+kacis*210;
 FIGUR.ciz(a,YR+4,h,{...FIGUR.gec(FIGUR.DUR.dik,FIGUR.yuru(a/34,.45),w),gor:'yan',yon:1,...A_,...(l>.6?{egim:.12*fi,elTurA:'acik',kolA:[mix(-.05,.75,fi),mix(.2,2.72,fi)]}:{})});
 const kos=t>TUT&&kacis<1;
 FIGUR.ciz(bx,YR+4,h-10,{...(kos?FIGUR.yuru(bx/36,.7):FIGUR.gec(FIGUR.DUR.dik,FIGUR.yuru(-b/34,.45),w)),gor:'yan',yon:t>TUT?1:-1,...B_,...(sk>0?{elTurA:'acik',elTurU:'acik',kolA:[mix(0,2.5,sk),mix(.2,2.75+.15*Math.sin(t*11),sk)],kolU:[mix(0,2.2,sk),mix(.2,2.5+.15*Math.sin(t*11+1),sk)]}:{})});
 const c1=1-eio((t-SIR+.2)/.2);dev('İLK KİME?',540,470,104,asma((t-ILK+.08)/.28,1)*c1,HAR);
 const p=asma((t-SIR)/.24,1.2),pt=cl((t-TUT-.05)/.3);if(p>0&&pt<1){x.globalAlpha=1-ei(pt);grup(330,478,-.04,p*(1+.5*eo(pt)),()=>{rr(-150,-58,300,116,50,'#fff',LAC,8);po([[60,50],[104,92],[106,44]],'#fff');met('SIR',0,4,82,MER)});x.globalAlpha=1}
 const n=t-TUT-.12;if(n>0)[['DUYDUN MU?',500,466,-.05,330],['MİLYON!',838,470,.05,264]].forEach(([m,a_,y,r,w_],i)=>etiket(m,a_,y,w_,86,i?50:42,asma((n-i*.16)/.25,1.3),i?HAR:KREM,r+Math.sin(t*5+i)*.015))}
function sahne(t){const k=kam(t);gece(t,k);ampul(t,k);
 const bol=(n,f)=>{const a=(n-k)*1150;if(Math.abs(a)>=1150)return;x.save();x.translate(a,0);f(t);x.restore()};
 yigin(t);kar(t);
 bol(0,()=>{kure(t);const e=cl((t-MIL+.05)/.18);dev('BÜYÜK İKRAMİYE',690,464,68,1);if(e>0){x.globalAlpha=eo(e*2);etiket('1 MİLYAR TL',690,752,520,130,86,1+.8*(1-eo(e))+.03*son_(t-MIL-.15,16,6),HAR,-.03);x.globalAlpha=1}});
 bol(1,()=>{takvim(t);tekKisi(t)});bol(2,gecenYil);bol(3,sir);
 bol(4,()=>{const e=asma((t-G[3]-.2)/.3,.9);if(e>0)grup(540,560,0,e,()=>{rr(-340,-84,700,206,34,glg);rr(-350,-96,700,206,34,MER,'#fff',8);met('Takip et',0,-34,112,'#fff');met('@sabahabertr',0,62,58,KREM)})});
 x.fillStyle=(()=>{const q=x.createRadialGradient(540,650,440,540,650,860);q.addColorStop(0,'rgba(14,6,44,0)');q.addColorStop(1,'rgba(14,6,44,.5)');return q})();x.fillRect(0,0,W,990)}
var SAHNE={kategori:'EKONOMİ',kaynak:'NTV, CNN Türk, AA',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'antrasit',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','saskin'],[MIL-.1,'yukari','yukari'],[G[0]+.2,'dinlen','anlat'],[TEK-.1,'bir','anlat'],[G[1]+.2,'dinlen','anlat'],[UC-.05,'uc','anlat'],[HER,'dinlen','saskin'],[G[2]+.2,'dinlen','merak'],[ILK-.05,'anlat','merak'],[SIR,'dinlen','gulus'],[kb('s6',0)+.05,'onay','gulus']])};
