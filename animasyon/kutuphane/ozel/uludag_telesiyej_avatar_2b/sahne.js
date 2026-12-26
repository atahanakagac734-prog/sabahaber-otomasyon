// Uludağ telesiyeji (26 Aralık 2026, akşam), avatarlı bölünmüş ekranın üst yarısı. Dağ boyunca yana kayan tek çekim; yüzsüz, yetişkin kayakçılar.
// koltuk(): açık telesiyej koltuğu; başlangıcı telin tuttuğu nokta, içindekiler FIGUR ile kalçadan ve dizden bükülerek oturur.
LAC='#10294A';KREM='#FFF8E8';MER='#E8413A';HAR='#FFC93C';TUR='#1F9E8F';
KIYAFET.mor=['#5B3F86','#3F2A62','#7B5CAB','#FFC93C'];
const Fc=FIGUR.ciz,Fg=FIGUR.gec,E=(...K)=>egri(K),TEL='#24344F',DEM='#3B4C6B',KIR='#D8343A';
// sıra: kanca > arıza > ekipler > kurtarma başlar > SONUÇ (s5) > soru > takip. s5'ten önce kimse inmez.
const G2=kb('s2',0)-.3,G3=kb('s3',0)-.3,G4=kb('s4',0)-.3,G5=kb('s5',0)-.08,G6=kb('s6',0)-.3,G7=kb('s7',0)-.3;
const DUR_=kb('s1',3),AR=kb('s2',6),YUZ_=kb('s4',1),SEK=kb('s4',3),IN=kb('s5',3),YOK=kb('s5',4),NE=kb('s6',4);
const enYaz=(m,p)=>{x.font=F(900,p);return x.measureText(m).width};
const etiket=(m,a,b,e,f=HAR,y=LAC,p=48,r=0)=>{if(e<=0)return;const w=enYaz(m,p)+44;grup(a,b,r,e,()=>{rr(-w/2+5,-p*.72+7,w,p*1.44,14,'rgba(10,25,50,.3)');rr(-w/2,-p*.72,w,p*1.44,14,f);met(m,0,3,p,y)})};
const kont=(m,a,b,p,f,q=1)=>{x.save();x.lineJoin='round';x.textBaseline='middle';x.font=F(900,p);x.letterSpacing='-3px';const w=x.measureText(m).width;x.translate(a+w/2,b);x.scale(q,q);x.lineWidth=p*.24;x.strokeStyle=LAC;x.strokeText(m,-w/2,0);x.fillStyle=f;x.fillText(m,-w/2,0);x.restore();return w};
// ---------- başlık: bere ya da kask. Figürün 'once' kancasında, kafaya bağlı
const bere=(f,b,tur)=>H=>{const s=H.s;x.save();x.translate(...H.bas);x.scale(s*(H.yan?H.Y:1),s);x.rotate(H.be);const on=!H.yan;
 const p=new Path2D(on?'M-43 -12 C-46 -72 46 -72 43 -12 Z':'M-47 -2 C-54 -66 36 -74 38 -24 L38 -16 Z');x.fillStyle=f;x.fill(p);
 if(tur=='kask'){x.lineCap='round';on?ciz(-44,-13,44,-13,9,b):ciz(-46,-3,47,-19,9,b);if(on)rr(-9,-44,18,16,5,'#FFF3B8');else rr(24,-44,15,15,5,'#FFF3B8')}
 else{x.lineCap='round';on?ciz(-38,-14,38,-14,17,b):ciz(-41,-4,32,-19,17,b);da(on?0:-10,-66,13,b)}x.lineCap='butt';x.restore()};
const KY=[{ust:'#F28C28',alt:'#27405F',b:['#1F9E8F','#FFF3D6']},{ust:'#1FA39A',alt:'#3A2D52',b:['#FFC93C','#D8343A']},{ust:'#C93A6B',alt:'#24324F',b:['#FFF3D6','#C93A6B']},{ust:'#3F72D9',alt:'#2A2F45',b:['#D8343A','#FFF3D6']},{ust:'#F0C132',alt:'#33465F',b:['#3F72D9','#FFF3D6']}];
const TENL=['#E3A67C','#D6946A','#EAB48E'];
const kayakci=i=>{const k=KY[i%5];return{ten:TENL[i%3],ust:k.ust,alt:k.alt,serit:'#FFF3D6',ayakkabi:'#39415A',kol:'uzun',altBoy:'uzun',sac:'#3A2420',golge:false,once:bere(...k.b)}};
// kayak: ayağın altında
const kayak=(H,l,f)=>{const s=H.s,Y=H.Y,b=[l.bil[0],l.bil[1]+36*s];x.save();x.translate(...b);x.scale(s*Y,s);x.rotate(-l.ayak);const p=new Path2D('M-105 -5 L150 -5 C176 -6 188 -16 196 -28 C200 -10 180 6 152 6 L-105 6 Z');x.fillStyle=f;x.fill(p);x.restore()};
// ---------- açık koltuk. (gx,gy): telin tuttuğu nokta, s=1'de içindekiler 430 px boyunda. aci: salınım. kim: [uzak, yakın] kayakçı no ya da null
const BO=430,KAL=298;
function koltuk(gx,gy,s,aci,kim,t,o={}){x.save();x.translate(gx,gy);x.rotate(aci);x.scale(s*(o.yon||1),s);x.lineCap=x.lineJoin='round';
 // tel tutucu ve askı kolu
 const kol=new Path2D('M0 8 L0 34 C0 66 -100 44 -100 116 L-100 306');
 // arkalık ve oturak (uzak kenar)
 po([[-88,186],[-50,174],[-50,300],[-88,312]],'#8E1F2A');po([[-92,318],[-52,302],[84,302],[50,318]],'#A92530');
 const otur=(i,dx,dy,n)=>{const f=.045*Math.sin(t*2.1+n*2+i),K=o.poz&&o.poz(n)||{};const a=1.40,d=.10+f;const py=KAL+dy+(Math.cos(a)*172+Math.cos(d)*145+33)*BO/700;
  const q={...kayakci(i),gor:'yan',yon:1,egim:-.04,bas:.10+.08*Math.sin(t*1.3+n*3),bacA:[a,d,.02],bacU:[a-.05,d+.10,.02],elA:[62+dx*.6,250+dy,1],elU:[72+dx*.6,246+dy,1],elTur:'yumruk',...K};
  q.arka=H=>{kayak(H,H.L[1],'#2B3350')};const H=Fc(-46+dx,py,BO,q);kayak(H,H.L[0],n?'#FFC93C':'#E8413A');return H};
 if(kim[0]!=null)otur(kim[0],50,-14,0);
 x.lineWidth=19;x.strokeStyle='#1C2A44';x.stroke(kol);x.lineWidth=11;x.strokeStyle='#6B7E9E';x.stroke(kol);
 rr(-108,176,24,150,10,KIR);
 let H=null;if(kim[1]!=null)H=otur(kim[1],0,0,1);if(o.bos)o.bos();
 // oturağın ön yüzü ve emniyet barı
 rr(-108,306,158,25,12,KIR);rr(-108,306,158,8,4,'#F26A62');
 if(!o.barsiz){const b=new Path2D('M-98 232 C-40 214 20 236 74 262');x.lineWidth=13;x.strokeStyle='#1C2A44';x.stroke(b);x.lineWidth=7;x.strokeStyle='#E9EEF7';x.stroke(b)}
 rr(-20,-13,40,24,9,'#1C2A44');da(-9,-1,5,'#93A5C4');da(9,-1,5,'#93A5C4');x.restore();return H}
// ---------- dünya: gök, dağ, kar
const SA=1180,KZ=['#FFC93C','#E8413A','#1F9E8F','#FFFFFF'];
const kam=E([0,0],[G2-.02,0],[G2+.5,1],[G3-.05,1],[G3+.5,2],[G4-.05,2],[G4+.5,3],[G5-.02,3],[G5+.5,4],[G6-.05,4],[G6+.55,5]);
function dag(P,f,g,kar){po(P,f);for(let i=1;i<P.length-1;i++){const[a,b]=P[i];if(b>P[i-1][1]||b>P[i+1][1])continue;const h=P[i+1];po([[a,b],h,[mix(a,h[0],.25)-20,h[1]],[a-14,mix(b,h[1],.55)],[a+16,mix(b,h[1],.3)]],g);
 if(kar){for(let j=0;j<4;j++){const u=.35+j*.15,X_=mix(a,P[i-1][0],u)+20,Y_=mix(b,P[i-1][1],u)+30;po([[X_,Y_],[X_+34,Y_+20],[X_+8,Y_+34]],g)}}}}
const DAG1=[],DAG2=[];for(let i=0;i<16;i++){DAG1.push([i*150-200,i%2?430+rnd(i)*70:640+rnd(i)*50]);DAG2.push([i*230-200,i%2?545+rnd(i+30)*60:745+rnd(i+30)*30])}
function gok(k){x.fillStyle=lg(0,340,0,860,[0,'#2F86CF'],[.6,'#9ED3F0'],[1,'#E2F3FA']);x.fillRect(0,0,W,940);isik(880,420,330,'255,250,215',.8);
 const kapat=(P,f,g,d,kr)=>{x.save();x.translate(-k*d,0);dag([[P[0][0],1000],...P,[P.at(-1)[0],1000]],f,g,kr);x.restore()};
 for(const[a,b,s]of[[200,430,.9],[760,400,.7],[1250,450,1],[1800,410,.8]]){const u=a-k*90;for(const[c_,e,r]of[[-60,8,26],[-10,-6,38],[48,6,28]])da(u+c_*s,b+e*s,r*s,'rgba(255,255,255,.75)')}
 kapat(DAG1,'#DCEBF7','#A5C5E2',110);kapat(DAG2,'#F4FAFE','#BAD5EC',240,0)}
const cam=(a,b,h,kar=1)=>{for(let i=0;i<3;i++){const y=b-h*(.18+i*.25),w=h*(.30-i*.07);po([[a-w,y],[a,y-h*.42],[a+w,y]],['#17544F','#1D665D','#25786B'][i]);if(kar)po([[a-w*.5,y-h*.21],[a,y-h*.42],[a+w*.5,y-h*.21],[a+w*.15,y-h*.17],[a-w*.12,y-h*.25]],'#F7FCFF')}di(a-h*.03,b-h*.19,h*.06,h*.19,'#5A3B2C')};
// kar zemini: y=f(a); -60..1240 arasını çizer
const zemin=(f,g='#CFE3F3')=>{const P=[];for(let a=-60;a<=1240;a+=26)P.push([a,f(a)]);po([...P,[1240,1000],[-60,1000]],'#F9FDFF');po([...P.map(([a,b])=>[a,b+24+8*Math.sin(a/90)]),[1240,1000],[-60,1000]],'#E6F1FA');x.beginPath();P.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.lineWidth=5;x.strokeStyle=g;x.stroke()};
const direk=(a,y0,y1,s=1)=>{po([[a-9*s,y0],[a+9*s,y0],[a+16*s,y1],[a-16*s,y1]],DEM);di(a-9*s,y0,6*s,y1-y0,'#667A9C');rr(a-52*s,y0-10*s,104*s,16*s,6*s,TEL);for(const d of[-36,0,36])da(a+d*s,y0-12*s,10*s,'#93A5C4')};
const kar_=t=>{for(let i=0;i<46;i++){const r=2+rnd(i+7)*4.5,b=345+((rnd(i)*560+t*(48+r*17))%560),a=((rnd(i+90)*1160+Math.sin(t*.9+i)*24-kam(t)*260*(r/5)+t*18)%1160+1160)%1160-40;da(a,b,r,'rgba(255,255,255,.9)')}};
// rüzgar: bekleyiş boyunca esen ince çizgiler, sonuçla diner
const ruz=t=>{const g=1-eio((t-G5)/.6);if(g<=0)return;x.save();x.lineCap='round';x.lineWidth=4;for(let i=0;i<9;i++){const u=(t*(.42+rnd(i)*.25)+rnd(i+20))%1,a=mix(-260,1200,u),b=410+rnd(i+40)*330+10*Math.sin(t*2+i),w=90+rnd(i+60)*130;x.globalAlpha=.5*g*Math.sin(Math.PI*u);x.strokeStyle='#fff';x.beginPath();x.moveTo(a,b);x.bezierCurveTo(a+w*.35,b-14,a+w*.65,b+12,a+w,b-4);x.stroke()}x.restore()};
const es=t=>.04*Math.sin(t*2.2)+.014*Math.sin(t*5.1+1);
// ---------- 0: kanca. Hat yaklaşır, "havada"da durur, koltuklar salınır
function yer0(t){const git=.12*(1-eo((t)/(DUR_+.02))**1),l=t-DUR_+.04,sl=l>0?son_(l,5.2,1.0)*.15+es(l)*eio(l/.8):Math.sin(t*3)*.018;
 // aşağıda uzak vadi: ormanın tepeleri yükseklik hissi verir
 po([[-60,800],[180,776],[420,812],[700,790],[960,822],[1240,790],[1240,1000],[-60,1000]],'#FBFEFF');for(let i=0;i<17;i++){const a=i*72-30;cam(a,868+rnd(i)*22,50+rnd(i+4)*26)}
 const yr=n=>{const s=1/(1+1.25*n+git);return{s,a:-38+(s-.16)*1060,b:502-104*s}},p=yr(0);
 ciz(-60,yr(60).b+3,1240,502-104*((1240+38)/1060+.16),6,TEL);
 for(let n=6;n>0;n--){const q=yr(n);koltuk(q.a,q.b,q.s,sl*(1+.12*n)*Math.cos(n*.5),[n*2+1,n*2+2],t+n)}
 isik(p.a,p.b+230,300,'255,250,215',.5);koltuk(p.a-12,p.b,p.s,sl,[1,0],t,{poz:n=>n&&l>0?{bas:mix(.10,.42,eio((l-.15)/.3)),egim:.06*eio((l-.1)/.3)}:null});
 const v=Math.max(0,son_(t-kb('s1',1),10,5)),w=Math.max(0,son_(l,10,5));kont('64 KİŞİ',46,690,148,KREM,1+.06*v);kont('HAVADA KALDI!',46,806,84,HAR,1+.10*w)}
// ---------- kurtarma ekipleri

const ekip=(ust,alt,k,b,o={})=>({ten:'#DDA078',ust,alt,serit:'#FFE98A',ayakkabi:'#2A2F3F',kol:'uzun',altBoy:'uzun',sac:'#2A1B20',once:bere(k,b,'kask'),...o});
const EK=[ekip('#2F6FB5','#22344F','#22344F','#FFFFFF'),ekip('#F07A24','#1E3F7A','#FFFFFF','#F07A24'),ekip('#2B3145','#2B3145','#D8343A','#FFC93C',{serit:'#E9F24B'}),ekip('#D8343A','#B32630','#FFFFFF','#D8343A',{serit:'#FFFFFF'})];
const YR=844;
// ---------- 4: SONUÇ; son kişi iple indirilir
function yer4(t){zemin(a=>832+6*Math.sin(a/170));cam(40,838,150);cam(1050,836,170);const TY=404;ciz(-60,TY+16,1240,TY-14,6,TEL);
 const gx=372,sl=Math.sin(t*1.7)*.018;koltuk(gx,TY+3,.44,sl,[null,null],t);isik(gx+20,700,260,'255,250,215',.6);
 const ind=E([G5,0],[G5+.35,.10],[IN+.12,1])(t),py=mix(752,YR,ind),B=250,on=t>IN+.12,sa=Math.sin(t*2.3)*(1-ind)*7,px=gx+92+sa,cek=Math.max(0,son_(t-IN-.12,9,5))*.12;
 const s=B/700,bas_=eio((t-IN-.35)/.35),gog=[px+6,py-505*s];
 // ip: koltuktan göğse
 if(bas_<1){x.globalAlpha=1-bas_;rr(px-14,TY-6,28,20,7,'#1C2A44');ciz(px+4,TY+10,gog[0],gog[1],7,'#1C2A44');ciz(px+4,TY+10,gog[0],gog[1],3.5,HAR);x.globalAlpha=1}
 // görevliler iki yanda, biri ipi tutar
 const uz=1-eio((t-IN-.3)/.4),e0={gor:'yan',egim:.06,bacA:[.22,.02],bacU:[-.16,-.26]};
 Fc(312,YR,B+6,{...EK[1],...e0,yon:1,elA:[mix(px-62,px-26,ind),Math.max(610,py-392*s),uz],elU:[mix(px-56,px-22,ind),Math.max(590,py-420*s),uz],elTur:'acik',bas:-.25*(1-ind)});
 Fc(640,YR,B+2,{...EK[0],...e0,yon:-1,elA:[mix(580,px+38,ind),Math.max(620,py-380*s),uz],elU:[mix(570,px+34,ind),Math.max(600,py-410*s),uz],elTur:'acik',bas:-.25*(1-ind)});
 const as={gor:'yan',yon:1,egim:-.04,bacA:[.42,.10],bacU:[.16,-.18],kolA:[1.7,2.7],kolU:[1.8,2.8]},ay={gor:'yan',yon:1,egim:.02+cek,bacA:[.12+cek*2,.0-cek*2],bacU:[-.12,-.2-cek],kolA:[1.7,2.7],kolU:[1.8,2.8]},sv={gor:'yan',yon:1,egim:-.03,bacA:[.12,.0],bacU:[-.12,-.2],kolA:[2.55,2.95],kolU:[2.35,2.8]};
 const p_=Fg(Fg(as,ay,eio((t-IN-.02)/.2)),sv,bas_);Fc(px,py,B,{...kayakci(0),...p_,golge:on,elTur:'yumruk',elA:[px+6,py-752*s,1-bas_],elU:[px+6,py-722*s,1-bas_],arada:H=>{if(bas_>=.5)return;const a=H.T(-34,150),b=H.T(44,150),c_=H.T(2,60);x.lineCap='round';ciz(...a,...b,7,LAC);ciz(...b,...c_,7,LAC);ciz(...a,...c_,7,LAC);x.lineCap='butt'}});
 // daha önce inenler
 const el_=Math.sin(t*7)*.18*eio((t-YOK)/.3),se=eio((t-YOK+.1)/.35);Fc(812,YR,B,{...kayakci(3),gor:'on',golge:true,kolA:[mix(.18,2.5,se),mix(.1,2.9,se)+el_],kolU:[.2,.1],elTur:'rahat'});Fc(942,YR,B-4,{...kayakci(2),gor:'on',golge:true,kolA:[.2,.1],kolU:[mix(.18,2.45,se),mix(.1,2.85,se)-el_],elTur:'rahat'});
 // sayaç
 const e=asma((t-kb('s5',1)+.1)/.28,.8);if(e>0)grup(800,452,0,e*(1+.05*Math.max(0,son_(t-IN-.12,10,5))),()=>{rr(-236+6,-56+8,472,112,20,'rgba(10,25,50,.3)');rr(-236,-56,472,112,20,LAC);met(String(Math.round(64*eio((t-kb('s5',1))/(IN+.12-kb('s5',1))))),-130,4,104,HAR);met('KİŞİ',88,-24,42,KREM);met('İNDİRİLDİ',88,24,42,KREM)});
 etiket('YARALI YOK',166,452,asma((t-YOK+.05)/.28,1),TUR,'#FFFFFF',39)}
// ---------- 2: dört ekip adı söylendikçe gelir; koltuklardakiler yukarıda bekler
function yer2(t){zemin(a=>830+6*Math.sin(a/150+1));ciz(-60,388,1240,410,5,TEL);
 for(const[a,h]of[[20,130],[1060,150]])cam(a,834,h);
 for(const[a,n]of[[28,3],[286,1],[546,2],[806,0]])koltuk(a,390+(a+60)*.017,.255,es(t+n*.7)*1.5,[n+1,n],t+n,{poz:()=>({bas:.34+.12*Math.sin(t*1.4+n)})});
 [['JANDARMA',3,'#22548F'],['AFAD',4,'#D9621A'],['İTFAİYE',5,'#2B3145'],['SAĞLIK',7,'#D8343A']].forEach(([m,w,f],i)=>{const T=kb('s3',w),a0=150+i*260,q=eo((t-T+.32)/.5),dx=(1-q)*-190,e=cl((t-T+.32)/.12);if(e<=0)return;const B=262,yk=FIGUR.yuru((a0+dx)/34,.5),du={gor:'yan',egim:0,bacA:[.10,.02],bacU:[-.08,-.14],kolA:[-.05,.25],kolU:[.14,.42],bas:-.28};
  x.globalAlpha=e;const p=Fg(yk,du,eio((q-.75)/.25));const nef=Math.sin(t*2+i)*.015;Fc(a0+dx,YR,B,{...EK[i],...p,egim:p.egim+nef,gor:'yan',yon:1});x.globalAlpha=1;etiket(m,a0,544,asma((t-T+.06)/.26,1),f,'#FFFFFF',36)})}
// ---------- 3: geniş plan, sekiz kurtarma noktası; ipler koltuklara uzanır, herkes hâlâ koltukta
const eg3=a=>800-a*.185;
function yer3(t){zemin(eg3);const TL=a=>598-a*.185,sy=Math.round(100*eo((t-YUZ_+.05)/.55));
 direk(-20,TL(-20),eg3(-20),.8);direk(1112,TL(1112),eg3(1112),.8);ciz(-60,TL(-60),1240,TL(1240),5,TEL);
 for(let i=0;i<8;i++){const a=92+i*128,T=SEK-.05+i*.085,ya=asma((t-T)/.24,1),y=eg3(a),s=.2,ip=eio((t-T-.1)/.55),sl=es(t+i*.6)*1.3,ty=TL(a)+2;
  koltuk(a,ty,s,sl,[i+1,i],t+i,{poz:()=>({bas:.36+.1*Math.sin(t*1.5+i)})});
  const el=[a-26,y-88],uc=[a-20-sl*60,ty+62];
  Fc(a-46,y+12,BO*.225,{...EK[i%4],gor:'yan',yon:1,bas:-.3,elA:[...el,1],elU:[el[0]+3,el[1]+12,1],elTur:'yumruk',bacA:[.18,.02],bacU:[-.14,-.22]});
  if(ip>0){const c=[mix(el[0],uc[0],ip),mix(el[1],uc[1],ip)];ciz(...el,...c,5.5,'#1C2A44');ciz(...el,...c,2.5,HAR);da(...c,5,HAR)}
  if(ya>0){grup(a-4,y+42,0,ya,()=>{da(3,4,25,'rgba(10,25,50,.25)');da(0,0,25,MER);met(String(i+1),0,2,36,'#fff')})}}
 const e=asma((t-YUZ_+.12)/.28,.8);if(e>0)grup(238,452,0,e,()=>{rr(-206+6,-56+8,412,112,20,'rgba(10,25,50,.3)');rr(-206,-56,412,112,20,LAC);met('YAKLAŞIK',-98,-33,28,HAR);met(String(sy),-98,16,76,KREM);met('GÖREVLİ',88,4,42,KREM)});
 etiket('8 KURTARMA NOKTASI',796,820,asma((t-SEK-.05)/.3,.9),HAR,LAC,42)}
// ---------- 1: otel ve hattın istasyonu; çark durur
function otel(a,b,w,h,f,g,m){di(a,b-h,w,h,f);di(a+w*.72,b-h,w*.28,h,g);po([[a-18,b-h],[a+w/2,b-h-74],[a+w+18,b-h]],'#6B3B2E');po([[a-24,b-h-8],[a+w/2,b-h-96],[a+w+24,b-h-8],[a+w+4,b-h-6],[a+w/2,b-h-66],[a-4,b-h-6]],'#FFFFFF');const n=Math.floor(w/58),r=Math.floor((h-60)/58);for(let i=0;i<n;i++)for(let j=0;j<r;j++){rr(a+18+i*56,b-h+(m?62:20)+j*56,34,36,4,(i*3+j)%4?'#FFE3A0':'#9CC3DE');di(a+15+i*56,b-h+(m?98:56)+j*56,40,5,'#fff')}if(m){rr(a+w/2-78,b-h+8,156,46,8,LAC);met(m,a+w/2,b-h+33,34,HAR)}rr(a+w/2-20,b-54,40,54,4,'#5A3B2C')}
function yer1(t){zemin(a=>828+5*Math.sin(a/140));otel(24,836,196,150,'#D9A066','#BD8450');otel(196,840,290,214,'#E9C08C','#CC9E68','OTEL');cam(20,846,110);cam(500,846,120);
 // yol = çarkın ve koltukların gidişi; "arızalanınca"da durur
 const yol=E([G2-.5,0],[AR-.1,(AR-G2+.4)*175],[AR+.22,(AR-G2+.4)*175+26])(t),l=t-AR-.08,sl=l>0?son_(l,5.5,1.2)*.17+es(l)*eio(l/.8):Math.sin(t*3)*.02,CX=905,CY=562,R=86,ti=l>0?Math.exp(-l*5)*Math.sin(l*60)*5:0;
 // istasyon: platform, sütun, çatı, yatık çark
 rr(CX-24,CY,48,284,6,DEM);di(CX-24,CY,14,284,'#667A9C');rr(CX-128,806,256,40,8,'#50627F');
 for(const d of[-124,112])rr(CX+d,CY-122,14,366,4,'#667A9C');const TY=CY-R;ciz(480,TY-22,CX,TY,6,TEL);ciz(-60,TY-70,480,TY-22,6,TEL);ciz(480,CY+R-26,CX,CY+R,6,TEL);
 x.save();x.translate(CX+ti,CY);da(0,0,R+8,'#1C2A44');da(0,0,R-6,'#E9EEF7');x.save();x.rotate(yol/R);for(let i=0;i<6;i++){x.rotate(Math.PI/3);rr(-8,-R+8,16,R-8,5,KIR)}x.restore();da(0,0,27,'#1C2A44');da(0,0,12,'#93A5C4');x.restore();
 po([[CX-150,CY-118],[CX+140,CY-118],[CX+116,CY-154],[CX-122,CY-154]],'#C23038');rr(CX-128,CY-168,250,18,9,'#fff');
 // çalışan hatta koltuklar
 for(let i=0;i<4;i++){const a=((yol+i*245)%980)-140;if(a>752)continue;const y=a<480?mix(TY-70,TY-22,(a+60)/540):mix(TY-22,TY,(a-480)/(CX-480));koltuk(a,y+3,.33,sl*(1+.1*i),[i+1,i+3],t+i)}
 // uyarı lambası
 const y=l>0,yn=y?.55+.45*Math.sin(l*13):0;if(y)isik(CX+150,CY-60,130,'255,70,50',.8*yn);rr(CX+128,CY-40,44,18,5,'#1C2A44');x.beginPath();x.arc(CX+150,CY-40,20,3.1416,6.2832);x.fillStyle=y?rk('#8E1F2A','#FF5A45',yn):'#7C8AA3';x.fill();
 const e=asma((t-AR+.06)/.28,1);if(e>0)grup(706,730,-.02,e,()=>{const w=enYaz('TELESİYEJ',44);rr(-190+6,-66+8,380,132,20,'rgba(10,25,50,.3)');rr(-190,-66,380,132,20,MER);met('TELESİYEJ',0,-30,48,KREM);met('ARIZALANDI',0,28,56,'#fff')})}
// ---------- 5: soru; koltuktaki boş yer "SİZ"
function yer5(t){po([[-60,806],[240,784],[520,816],[800,792],[1240,812],[1240,1000],[-60,1000]],'#FBFEFF');for(let i=0;i<17;i++)cam(i*72-20,870+rnd(i+50)*20,48+rnd(i+14)*26);
 ciz(-60,414,1240,392,7,TEL);const sl=Math.sin((t-G6)*1.9)*.045,gx=236,gy=409;isik(gx+20,620,320,'255,250,215',.6);
 koltuk(900,398,.15,-sl,[null,null],t);koltuk(gx,gy,.94,sl,[null,null],t,{poz:n=>({bas:-.02+.16*Math.sin(t*1.2)}),bos:()=>{
  // boş yer: kesik çizgili oturan siluet
  const e=eio((t-kb('s6',0))/.3);x.save();x.globalAlpha=.55+.45*e;const H=FIGUR.hesap(-46,KAL+(Math.cos(1.4)*172+Math.cos(.1)*145+33)*BO/700,BO,{gor:'yan',yon:1,egim:-.04,bacA:[1.4,.1,0],bacU:[1.4,.1,0],elA:[62,250,1],elU:[62,250,1]});
  const p=new Path2D();p.arc(H.bas[0],H.bas[1],32,0,7);const g=new Path2D('M-72 172 C-74 150 -34 148 -22 166 L-14 238 L40 250 C64 256 70 270 70 286 L78 378 L112 392 L112 404 L46 404 L36 316 L-60 316 C-78 312 -76 220 -72 172 Z');x.fillStyle='rgba(255,201,60,.9)';x.fill(p);x.fill(g);x.setLineDash([15,10]);x.lineWidth=6;x.strokeStyle=LAC;x.stroke(p);x.stroke(g);x.setLineDash([]);x.restore();
  }});
 {const e=asma((t-kb('s6',0)+.05)/.3,1);if(e>0)grup(322,500,0,e,()=>{po([[-52,-20],[-52,20],[-84,0]],HAR);rr(-56,-36,112,72,14,HAR);met('SİZ',0,3,50,LAC)})}
 const e=asma((t-kb('s6',2)+.05)/.3,.7);if(e>0)grup(730,578,0,e,()=>{rr(-300+7,-100+9,600,200,24,'rgba(10,25,50,.3)');rr(-300,-100,600,200,24,LAC);met('SİZ O KOLTUKTA OLSANIZ',0,-56,42,KREM);met('NE YAPARDINIZ?',0,26,66,HAR)});
 etiket('Yorumlara yaz',730,752,asma((t-NE-.25)/.28,.9),MER,KREM,46)}
// ---------- kapanış: hat yeniden yürür
function kapanis(t){const l=t-G7;if(l<=0)return;x.save();x.beginPath();x.arc(840,600,eio(l/.42)*1250,0,7);x.clip();x.fillStyle=lg(0,340,0,880,[0,'#3B2A6B'],[1,'#E8413A']);x.fillRect(0,0,W,1000);po([[-60,900],[180,650],[330,760],[600,560],[820,740],[1000,620],[1240,800],[1240,1000],[-60,1000]],'rgba(255,248,232,.16)');
 ciz(-60,420,1240,392,7,LAC);const a=mix(640,806,eo(l/1.1)),sl=son_(l-.4,4.5,1.2)*.08;isik(a,620,320,'255,240,200',.5);
 koltuk(a+20,402,.93,sl,[2,0],t,{poz:n=>n?{elA:[74+Math.sin(l*9)*12,72,eio((l-.35)/.3)],elTurA:'acik'}:null});
 const e=asma((l-.12)/.3,.8);if(e>0)grup(334,620,-.012,e,()=>{met('Takip et',0,-60,136,KREM);rr(-280,40,560,104,20,LAC);met('@sabahabertr',0,95,70,KREM)});x.restore()}
function sahne(t){if(t<G7+.5){const k=kam(t);gok(k);kar_(t);ruz(t);[yer0,yer1,yer2,yer3,yer4,yer5].forEach((f,n)=>{const a=(n-k)*SA;if(Math.abs(a)<1160){x.save();x.beginPath();x.rect(a-50,0,SA+2,1000);x.clip();x.translate(a,0);f(t);x.restore()}})}kapanis(t)}
// ---------- kanca altyazısı iki satır: kapakta kancanın tamamı okunsun
const altyaziA=altyazi;altyazi=t=>{const q=cum('s1');if(t>q.s+.25)return altyaziA(t);const k=q.k;let i=0;while(i<k.length-1&&t>=k[i+1].b-.03)i++;x.save();x.letterSpacing='-1px';x.font=F(900,64);const S=[k.slice(0,3),k.slice(3)],w=S.map(s=>s.reduce((a,z)=>a+x.measureText(z.m).width,0)+(s.length-1)*18),T=Math.max(...w);
 rr(540-T/2-32,924,T+64,138,26,LAC);x.textBaseline='middle';S.forEach((s,j)=>{let a=540-w[j]/2;const y=961+j*64;for(const z of s){const g=x.measureText(z.m).width;if(z===k[i])rr(a-9,y-32,g+18,64,12,MER);x.fillStyle=KREM;x.fillText(z.m,a,y+4);a+=g+18}});x.restore()};
var SAHNE={kategori:'GÜNDEM',kaynak:'TRT Haber, Euronews Türkçe',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'mor',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','saskin'],[DUR_-.1,'yukariSol','yukariSol'],[G2+.2,'dinlen','ciddi'],[AR-.05,'anlat','ciddi'],[G3+.2,'dinlen','merak'],[kb('s3',3)-.05,'yukari','yukari'],[G4+.05,'dinlen','ciddi'],[SEK-.05,'anlatSol','ciddi'],[G5-.05,'dinlen','merak'],[IN-.05,'ikiEl','gulus'],[G6+.1,'dinlen','merak'],[NE-.05,'gogus','merak'],[G7-.1,'dinlen','sicak'],[kb('s7',1)-.05,'onay','gulus']])};
