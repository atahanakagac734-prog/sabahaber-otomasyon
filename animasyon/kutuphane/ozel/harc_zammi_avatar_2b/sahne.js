// Pasaport, ehliyet, kimlik harçları yılbaşında artıyor (27 Aralık 2026), avatarlı bölünmüş ekranın üst yarısı.
// Dev pasaport açılır, her cümle bir sayfa çevirir. kb('s1',3) = "bekleme!"
LAC='#1D2252';KREM='#FFF8E8';MER='#EF4B2C';HAR='#FFC53A';TUR='#1C8C86';MASA='#5B4256';
const BOR='#7C1933',KBO='#571024',ALT='#F2C766',KAG='#FBF2DC',GOL='rgba(20,14,50,.26)',B0=398,B1=856,BY=(B0+B1)/2,Fc=FIGUR.ciz;
const G=[0,2,3,4,5,6].map((n,i)=>i?kb('s'+n,0)-.3:0),BEK=kb('s1',3);
const gir=(t,a,d=.28,m=.9)=>asma((t-a+.04)/d,m);
const levha=(m,a,y,p,e,f=LAC,k=KREM,r=0)=>{if(e<=0)return;grup(a,y,r,e,()=>{x.font=F(900,p);const w=x.measureText(m).width+p*.9;rr(-w/2+5,-p*.7+6,w,p*1.4,12,GOL);rr(-w/2,-p*.7,w,p*1.4,12,f);met(m,0,p*.06,p,k)})};
// ---------- eşyalar (orta 0,0)
function kapak(w,h,s=1){rr(-w/2,-h/2,w,h,20,BOR);rr(-w/2,-h/2,w*.07,h,[20,0,0,20],KBO);rr(-w/2+w*.1,-h/2+14,w*.86,h-28,12,null,'rgba(242,199,102,.35)',3);
 met('PASAPORT',w*.03,-h*.33,w*.135,ALT);x.strokeStyle=ALT;x.lineWidth=w*.02;const r=w*.24,cx=w*.03,cy=h*.02;x.beginPath();x.arc(cx,cy,r,0,7);x.stroke();for(const q of[.45]){x.beginPath();x.ellipse(cx,cy,r*q,r,0,0,7);x.stroke()}
 for(const v of[-.5,0,.5]){const u=r*Math.sqrt(1-v*v);ciz(cx-u,cy+v*r,cx+u,cy+v*r,w*.016,ALT)}rr(cx-w*.1,h*.32,w*.2,h*.075,6,null,ALT,w*.014);da(cx,h*.3575,w*.026,ALT)}
const jeton=(a,b,r,sx=1)=>{x.save();x.translate(a,b);x.scale(Math.max(.12,Math.abs(sx)),1);da(3,4,r,'#B97A12');da(0,0,r,HAR);da(0,0,r*.76,'#F0AC22');met('₺',0,r*.06,r*1.05,'#7A4A08');x.restore()};
const yat=(a,y,r)=>{x.fillStyle='#C07F16';x.beginPath();x.ellipse(a,y,r,11,0,0,7);x.fill();di(a-r,y-15,2*r,15,'#C07F16');x.fillStyle=HAR;x.beginPath();x.ellipse(a,y-15,r,11,0,0,7);x.fill();x.fillStyle='#FFE08A';x.beginPath();x.ellipse(a,y-16,r*.66,6.5,0,0,7);x.fill()};
function yaprak(g,ad,k=MER){rr(-122,10,260,296,22,GOL);rr(-130,0,260,296,22,'#fff');rr(-130,0,260,72,[22,22,0,0],k);for(const u of[-72,72]){da(u,16,10,'#3A1520');rr(u-5,-18,10,38,5,'#E8EDE6')}met('ARALIK',0,43,42,KREM);met(g,0,150,160,k);rr(-112,232,224,50,14,HAR);met(ad,0,259,35,LAC)}
function kart(tip){const e=tip=='e',k=e?'#E58CA6':'#7FB4D6',d=e?'#A8385C':'#255C86';rr(-196,-116,408,252,24,GOL);rr(-204,-124,408,252,24,'#FDF9F2');rr(-204,-124,408,62,[24,24,0,0],k);met(e?'EHLİYET':'KİMLİK',0,-90,40,d==k?LAC:LAC);
 rr(-182,-42,116,146,12,rk(k,'#FFFFFF',.55));da(-124,4,29,d);x.save();x.beginPath();x.rect(-182,-42,116,146);x.clip();x.beginPath();x.ellipse(-124,96,50,54,0,0,7);x.fillStyle=d;x.fill();x.restore();
 for(let i=0;i<4;i++)rr(-44,-34+i*36,[210,170,196,120][i],15,7,i?'#D9D3CC':rk(k,'#FFFFFF',.2));if(!e){rr(118,34,62,50,9,HAR);ciz(118,59,180,59,3,'#B97A12');ciz(149,34,149,84,3,'#B97A12')}else{rr(86,52,96,40,10,rk(k,'#FFFFFF',.5));rr(98,68,72,14,5,d);rr(112,58,42,14,6,d);da(114,84,8,d);da(154,84,8,d)}}
const ok=(e,s=1)=>{po([[-34,60],[-34,0],[-66,0],[0,-70],[66,0],[34,0],[34,60]].map(([a,b])=>[a*s,b*s]),MER,KREM,7)};
function etiket(m,a,y,r,e,f,k,p=62){if(e<=0)return;grup(a,y,r,e,()=>{const P=[[-160,-52],[118,-52],[164,0],[118,52],[-160,52]];po(P.map(([u,v])=>[u+6,v+8]),GOL);po(P,f,KREM,6);da(128,0,9,KREM);met(m,-22,3,p,k)})}
// ---------- dünya: alacakaranlık gökyüzü
function zemin(t){x.fillStyle=lg(0,340,0,870,[0,'#1B2360'],[.5,'#5A4C9C'],[.8,'#E8836A'],[1,'#FFC27A']);x.fillRect(0,0,W,1000);isik(560,700,520,'255,214,150',.55);
 for(let i=0;i<5;i++){const a=((i*290+t*26*(1+rnd(i)))%1400)-150,y=430+rnd(i+4)*330;x.globalAlpha=.22;for(const[u,v,r]of[[0,0,34],[38,-12,42],[82,0,32]])da(a+u,y+v,r,'#FFF1DC');rr(a-30,y,148,32,16,'#FFF1DC');x.globalAlpha=1}
 di(0,846,W,160,'#3A2C62')}
// ---------- 0: dev pasaport, büyüyen jeton sütunları, fırlayan ok
function s0(t,pas=1){const h=eio((t-BEK+.34)/.2)*(1-eio((t-BEK+.08)/.12)),f=eo((t-BEK+.08)/.3);
 for(let i=0;i<4;i++){const n0=[2,4,6,8][i],n=n0+Math.round(f*[1,2,4,6][i]);for(let j=0;j<n;j++){const q=j<n0?eo((t+.35-j*.05-i*.05)/.25):eo((t-BEK+.05-(j-n0)*.035)/.16);if(q>0){x.globalAlpha=q;yat(560+i*136,842-j*17-(1-q)*70,60);x.globalAlpha=1}}}
 const p=.62+.05*Math.sin(t*5)*(1-f)+.1*eio(t/.8)-.1*h+.28*f,P=[[478,782],[640,700],[738,742]],E=[mix(738,962,p),mix(742,476,p)],an=Math.atan2(E[1]-742,E[0]-738);
 for(const[o,k,w]of[[9,GOL,50],[0,KREM,58],[0,MER,42]]){x.lineJoin='round';x.lineCap='round';x.beginPath();P.forEach(([a,b],i)=>i?x.lineTo(a+o,b+o):x.moveTo(a+o,b+o));x.lineTo(E[0]+o,E[1]+o);x.strokeStyle=k;x.lineWidth=w;x.stroke();x.save();x.translate(E[0]+o,E[1]+o);x.rotate(an);po([[-14,-62],[70,0],[-14,62]],k,k,w-42||1);x.restore()}x.lineCap='butt';
 for(let i=0;i<3;i++){const a=[520,690,840][i],y=[570,500,440][i]+Math.sin(t*3+i*2)*14;jeton(a,y,[44,36,30][i],Math.cos(t*3.2+i))}
 const sal=Math.sin(t*4.2)*.035+son_(t-BEK,13,4)*.09,z=1+.035*Math.sin(t*3.1)+.07*Math.max(0,son_(t-BEK+.03,10,5));
 if(pas)grup(252,626+Math.sin(t*3.4)*6,-.07+sal,z,()=>{rr(-148,-206,320,436,20,GOL);rr(-150,-212,316,430,18,'#EFE4C8');kapak(320,440)});
 const e=gir(t,BEK,.24,1.5);if(e>0)grup(650,640,-.07+son_(t-BEK,14,5)*.05,e,()=>{rr(-242,-62,500,140,22,GOL);rr(-250,-72,500,140,22,HAR,LAC,8);met('BEKLEME!',0,2,92,LAC)})}
// ---------- açık pasaport sayfası
function sayfa(){rr(30,B0-4,1020,B1-B0+8,22,KBO);rr(38,B0,1004,B1-B0,16,KAG);x.save();x.beginPath();x.rect(38,B0,1004,B1-B0);x.clip();x.lineWidth=2.5;for(let i=0;i<13;i++){x.beginPath();for(let a=38;a<=1042;a+=14)x.lineTo(a,B0+i*38+16*Math.sin(a/70+i*.7));x.strokeStyle=i%2?'rgba(200,90,110,.15)':'rgba(70,120,190,.15)';x.stroke()}
 x.fillStyle=lg(470,0,610,0,[0,'rgba(90,50,40,0)'],[.5,'rgba(90,50,40,.32)'],[1,'rgba(90,50,40,0)']);x.fillRect(470,B0,140,B1-B0);x.restore()}
// ---------- 1: takvim 31'e gelir, gişede işlem biter
function s1(t){sayfa();const A=kb('s2',0),B=kb('s2',3),Y=kb('s2',4);const n=Math.min(4,Math.floor(cl((t-A+.12)/.62)*4.001)),u=cl((t-A+.12)/.62)*4-n,D=['PAZAR','PAZARTESİ','SALI','ÇARŞAMBA','PERŞEMBE'];
 grup(262,470,son_(t-A-.5,10,3.5)*.05,1.12+.06*Math.max(0,son_(t-A-.5,9,5)),()=>{yaprak(String(27+n),D[n],n==4?MER:'#8A86A8');if(n>0&&n<4||n==0&&u>0&&t>A-.12){x.save();x.globalAlpha=1-u;x.translate(0,0);x.scale(1,1-.9*u);yaprak(String(27+n),D[n],'#8A86A8');x.restore()}});
 const im=ei((t-B+.2)/.16)*(1-eio((t-B-.12)/.3)),bit=t>B-.04;
 rr(800,722,222,124,[12,12,0,0],'#8C5B45');rr(784,706,254,24,8,'#B27A5A');
 grup(912,664,0,1,()=>{x.save();x.scale(1,1);rr(-86,-32,180,74,8,GOL);rr(-90,-38,180,78,10,BOR);rr(-90,-38,14,78,[10,0,0,10],KBO);met('PASAPORT',6,2,27,ALT);x.restore()});
 const d=eio((t-B+.35)/.3);Fc(640,846,336,{gor:'yan',yon:1,ust:TUR,alt:LAC,kol:'uzun',altBoy:'uzun',ayakkabi:'#F3EADB',sac:'#3B2520',egim:.05*d,bacA:[.12,.03],bacU:[-.1,-.17],kolA:[.2,.5],kolU:[.1,.3],elA:[816,668,d,1],elTur:'tut'});
 const sy=mix(500,592,im);if(t<B+.5){x.globalAlpha=1-eio((t-B-.14)/.2);rr(896,sy-64,32,52,12,'#5B3A2E');rr(866,sy-18,92,34,8,MER);x.globalAlpha=1}
 if(bit){const e=gir(t,B,.2,1.4);grup(912,664,-.1,e,()=>{rr(-78,-29,156,58,10,'#fff','#1C8C5A',6);met('TAMAM',0,2,38,'#1C8C5A')})}
 etiket('13.410 ₺',893,528,son_(t-Y,9,3)*.08,.86*gir(t,Y,.28,1.2),'#1C8C5A',KREM,62);levha('BUGÜNKÜ FİYAT',884,440,33,gir(t,Y+.06))}
// ---------- 2: 13 banknot 17 banknot olur (her banknot bin lira)
const DN=14;function yigin(a,b,n,q){for(let i=0;i<n;i++){const e=eo((q-i*.025)/.18);if(e<=0)continue;const y=b-i*DN-(1-e)*150,k=i>=13;x.globalAlpha=e;rr(a-110+(i%3-1)*4,y-DN,220,DN-2,4,k?(i%2?MER:'#FF7350'):i%2?'#5FB488':'#79C99C');di(a-20+(i%3-1)*4,y-DN,40,DN-2,k?'#FF9C7E':'#A9DDBF');x.globalAlpha=1}}
function s2(t){sayfa();const A=kb('s3',4),B=kb('s3',6),C=kb('s3',7);levha('10 YILLIK PASAPORT HARCI',540,429,40,gir(t,kb('s3',0)),BOR,ALT);
 grup(116,706,-.08+son_(t-G[2]-.3,9,3)*.08,gir(t,G[2]+.3),()=>kapak(142,200));
 yigin(330,808,13,t-kb('s3',2));if(t>B-.35){yigin(760,808,13,t-B+.3);yigin(760,808,17,t-B-.08+.32)}
 etiket('13.410 ₺',346,574,son_(t-A,9,3)*.1,gir(t,A),'#1C8C5A',KREM);
 const o=eo((t-B+.25)/.3);if(o>0){x.lineCap='round';ciz(496,690,mix(496,578,o),690,20,LAC);x.lineCap='butt';po([[568,656],[612,690],[568,724]],LAC)}
 levha('BUGÜN',330,832,28,gir(t,A+.1));levha('1 OCAK',760,832,28,gir(t,A-.5)*(t<C-.05),MER);levha('1 OCAK, oran aynen uygulanırsa',790,832,28,gir(t,C-.05),MER);const w=gir(t,A-.5)*(1-eio((t-B+.35)/.2));if(w>.01)grup(760,680,Math.sin(t*4)*.07,w,()=>met('?',0,0,210,MER));
 const e=gir(t,B+.05,.28,1.3);etiket('17.142 ₺',770,mix(570,517,e),son_(t-B,9,3)*.1,e,MER,KREM);
 if(t>B)grup(955,700-12*Math.sin((t-B)*6)*Math.exp(-(t-B)),0,gir(t,B+.1,.3,1.4),()=>ok(1,1.15));}
// ---------- 3: ehliyet ve kimlik
function s3(t){sayfa();const A=kb('s4',0),K=kb('s4',2),P=kb('s4',4);
 [['e',A,286,-.05],['k',K,794,.05]].forEach(([k,a,px,r],i)=>{const e=eo((t-a+.12)/.32);if(e<=0)return;const v=son_(t-P-i*.1,12,4);grup(px,mix(300,600,e),r+(1-e)*.5+son_(t-a-.2,9,3.5)*.05+v*.04,1.08,()=>kart(k));
  const z=gir(t,P+i*.1,.26,1.5);if(z>0)grup(px+(i?150:150),720-10*Math.sin(t*4+i),0,z,()=>ok(1,1.05));if(z>0)grup(px-52,782,-.04,z,()=>{rr(-122,-40,256,92,16,GOL);rr(-128,-46,256,92,16,MER,KREM,6);met('ZAM',0,3,66,KREM)})});
 levha("1 OCAK'TA",540,432,40,gir(t,P-.05),LAC,HAR)}
// ---------- 4: hangisini yenilemen gerekiyor?
function s4(t){sayfa();const A=kb('s5',1),V=kb('s5',5);const d=eio((t-A)/.35);
 const H=Fc(230,846,340,{gor:'on',ust:'#E9A23B',alt:'#3C3A6E',kol:'uzun',altBoy:'uzun',ayakkabi:'#F3EADB',sac:'#4A2C22',sacTur:'uzun',kolA:[mix(.12,1.3,d),mix(.16,2.1,d)],kolU:[mix(.12,1.3,d),mix(.16,2.1,d)],elTurA:'acik',elTurU:'acik'});
 const q=gir(t,V-.3,.28,1.5);for(const[a,y,p,i]of[[110,476,90,0],[352,462,110,1]])if(q>0)grup(a,y,son_(t-V-i*.08,9,2.5)*.3+Math.sin(t*4+i)*.08,q,()=>met('?',0,0,p,MER));
 [['PASAPORT',()=>grup(0,0,0,1,()=>kapak(72,100))],['EHLİYET',()=>grup(0,0,0,.29,()=>kart('e'))],['KİMLİK',()=>grup(0,0,0,.29,()=>kart('k'))]].forEach(([m,f],i)=>{const e=gir(t,G[4]+.3+i*.13,.3,.8);if(e<=0)return;const y=478+i*149,s=1+.05*Math.sin(t*7-i*1.3)*cl((t-V)/.2);
  grup(790,y,0,e*s,()=>{rr(-226,-58,464,130,22,GOL);rr(-232,-64,464,128,22,'#fff',LAC,5);x.save();x.translate(-162,0);f();x.restore();met(m,14,3,39,LAC);rr(144,-32,64,64,14,'#FFF1EC',MER,6);const u=gir(t,V-.1+i*.08,.25,1.4);if(u>0)grup(176,0,0,u,()=>met('?',0,4,54,MER))})})}
// ---------- 5: kapanış
function s5(t){sayfa();const a=G[5];grup(540,520,Math.sin(t*3)*.03,.95,()=>{rr(-108,-124,232,262,16,GOL);kapak(190,240)});grup(236,524,-.1+Math.sin(t*3+1)*.03,.7,()=>kart('e'));grup(844,524,.1+Math.sin(t*3+2)*.03,.7,()=>kart('k'));
 const e=gir(t,a+.26,.3,.9);if(e>0)grup(540,738,0,e,()=>{rr(-422,-92,860,204,30,GOL);rr(-430,-102,860,204,30,LAC,HAR,7);met('Takip et',0,-44,100,KREM);rr(-330,14,660,72,18,MER);met('@sabahabertr',0,52,56,KREM)})}
// ---------- sayfa çevirme: sağ yarı kalkar, sol yarı olarak iner
const L=[s0,s1,s2,s3,s4,s5],yari=(sag,f)=>{x.save();x.beginPath();x.rect(sag?540:0,340,540,600);x.clip();f();x.restore();x.globalAlpha=1};
function cevir(t,n,k){const eski=()=>{if(n>1)L[n-1](t);else kapali(t)},yeni=()=>L[n](t);yari(0,eski);yari(1,yeni);const c_=Math.cos(k*Math.PI),s=Math.max(.01,Math.abs(c_)),g=Math.sin(k*Math.PI);
 x.save();x.translate(540,0);x.transform(s,(c_>0?-1:1)*.10*g,0,1,0,0);x.translate(-540,0);yari(c_>0,c_>0?eski:yeni);x.globalAlpha=.28*g;di(c_>0?540:30,B0-4,510,B1-B0+8,'#2A1030');x.restore();x.globalAlpha=1}
// ilk çevirmede sağ yarı pasaport kapağıdır
function kapali(t){grup(795,BY,0,1,()=>kapak(510,466))}
function sahne(t){zemin(t);let n=0;while(n<5&&t>=G[n+1])n++;const l=(t-G[n])/.36;
 if(n==0){const m=eio((t-G[1]+.24)/.24);if(m<=0)s0(t);else{x.globalAlpha=1;x.save();x.translate(0,m*520);s0(t,0);x.restore();grup(mix(252,795,m),mix(626,BY,m),-.07*(1-m),1,()=>kapak(mix(320,510,m),mix(440,466,m)))}}
 else if(l<1)cevir(t,n,eio(l));else L[n](t);
 const q=x.createRadialGradient(540,630,450,540,630,880);q.addColorStop(0,'rgba(18,10,44,0)');q.addColorStop(1,'rgba(18,10,44,.45)');x.fillStyle=q;x.fillRect(0,0,1080,990)}
// ---------- kanca altyazısı iki satır: ilk karede kancanın tamamı okunsun
const altyaziA=altyazi;altyazi=t=>{const q=cum('s1');if(t>q.s+.12)return altyaziA(t);const k=q.k;let i=0;while(i<k.length-1&&t>=k[i+1].b-.03)i++;x.save();x.letterSpacing='-1px';x.font=F(900,70);const S=[k.slice(0,2),k.slice(2)],w=S.map(s=>s.reduce((a,z)=>a+x.measureText(z.m).width,0)+(s.length-1)*20),T=Math.max(...w);
 rr(540-T/2-32,924,T+64,150,26,LAC);x.textBaseline='middle';S.forEach((s,j)=>{let a=540-w[j]/2;const y=964+j*70;for(const z of s){const g=x.measureText(z.m).width;if(z===k[i])rr(a-9,y-34,g+18,68,12,MER);x.fillStyle=KREM;x.fillText(z.m,a,y+4);a+=g+20}});x.restore()};
var SAHNE={kategori:'EKONOMİ',kaynak:'NTV, Hürriyet, AA',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'antrasit',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','saskin'],[BEK-.1,'ikiEl','saskin'],[G[1]+.2,'dinlen','sicak'],[kb('s2',4)-.05,'anlat','anlat'],[G[2]+.2,'dinlen','ciddi'],[kb('s3',6)-.05,'yukari','yukari'],[G[3]+.2,'dinlen','anlat'],[kb('s4',4)-.05,'anlatSol','saskin'],[G[4]+.2,'dinlen','merak'],[kb('s5',1)-.05,'gogus','merak'],[G[5]+.1,'dinlen','sicak'],[kb('s6',0)+.1,'onay','gulus']])};
