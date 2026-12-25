// Evinizde nakit bulundurun (25 Aralık 2026, gece), avatarlı bölünmüş ekranın üst yarısı. Kahraman: tezgahtaki para kavanozu.
// Bütün olaylar söylenen kelimeye bağlıdır: kb('s2',6) = "durabilir" kelimesinin başladığı an.
LAC='#10243F';KREM='#FFF6E3';MER='#E5322D';HAR='#FFC93C';TUR='#2FA6A0';
const YR=842,PAR='#4DBB78',PAK='#23704A',PAA='#A9E5BF',GOL='rgba(4,10,24,.34)',KIR='#FF4B3E',YES='#46C97B';
const G2=kb('s2',0)-.32,G3=kb('s3',0)-.3,G4=kb('s4',0)-.32,G5=kb('s5',0)-.32,G6=kb('s6',0)-.32,G7=kb('s7',0)-.32;
const YD=kb('s1',3),DUR=kb('s2',6),UL=kb('s3',5),UC=kb('s3',9),NA=kb('s3',12),MAL=kb('s3',14),YET=kb('s4',8);
const gec=(t,a,d=.55)=>eio((t-a)/d);
const kam=t=>gec(t,G2)+gec(t,G3)+gec(t,G4)+gec(t,G5)+gec(t,G6)+gec(t,G7);
const kirp_=(f,g)=>{x.save();x.beginPath();f();x.clip();g();x.restore()};
const golge_=(a,b,g)=>{x.fillStyle=GOL;x.beginPath();x.ellipse(a,b,g,13,0,0,7);x.fill()};
const etiket=(m,a,b,e,f=LAC,y=KREM,p=40,r=0)=>{if(e<=0)return;grup(a,b,r,e,()=>{x.font=F(900,p);const w=x.measureText(m).width+p*1.1;rr(-w/2+5,-p*.78+7,w,p*1.56,14,GOL);rr(-w/2,-p*.78,w,p*1.56,14,f);met(m,0,3,p,y)})};
const kontur=(m,a,b,p,f,k=LAC,e=1)=>{if(e<=0)return;grup(a,b,0,e,()=>{x.font=F(900,p);x.letterSpacing='-2px';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=p*.2;x.strokeStyle=k;x.strokeText(m,0,0);x.fillStyle=f;x.fillText(m,0,0);x.textAlign='left';x.textBaseline='alphabetic';x.letterSpacing='0px'})};
// ---------- banknot: merkez (0,0) 132 x 66
const not_=(a,b,r,s=1,f=PAR)=>grup(a,b,r,s,()=>{rr(-66,-33,132,66,7,f,PAK,3);rr(-57,-24,114,48,4,null,PAA,3);da(0,0,19,PAA);met('€',0,2,29,PAK);da(-44,0,5,PAA);da(44,0,5,PAA)});
const deste=(a,b,s=1)=>grup(a,b,0,s,()=>{rr(-70,-26,140,52,7,PAK);for(let i=0;i<4;i++)di(-66,-20+i*12,132,5,PAR);di(-18,-26,36,52,KREM);met('€',0,2,30,PAK)});
// ---------- para kavanozu: tabanı (0,0), 250 x 300. d: doluluk 0..1
const KP=()=>{x.roundRect(-125,-262,250,262,[34,34,40,40])};
function kavanoz(a,b,s,d,t,r=0){grup(a,b,r,s,()=>{golge_(0,2,140);
 x.beginPath();KP();x.fillStyle='rgba(190,228,245,.24)';x.fill();
 kirp_(KP,()=>{const n=Math.round(d*20);for(let i=0;i<n;i++){const k=i%2?1:-1,y=-26-Math.floor(i/2)*22;not_(k*(34+rnd(i)*26),y,(rnd(i*3)-.5)*.7,1.02,i%3?PAR:'#63C98B')}});
 if(d>.8)for(const[u,v,q]of[[-52,-280,-1.25],[8,-296,-1.52],[62,-276,-1.95]]){kirp_(()=>x.rect(-160,-420,320,150),()=>not_(u,v,q,1.02,'#63C98B'))}
 rr(-112,-284,224,30,12,'rgba(214,238,248,.62)','rgba(255,255,255,.85)',4);
 x.beginPath();KP();x.lineWidth=7;x.strokeStyle='rgba(235,248,255,.88)';x.stroke();
 rr(-104,-232,17,150,9,'rgba(255,255,255,.62)');rr(-80,-232,8,84,4,'rgba(255,255,255,.4)');
 rr(-88,-152,176,72,10,KREM,'#D9C9A2',3);met('NAKİT',0,-114,50,LAC)})}
// ---------- bayraklar
const YAP=[[0,-1],[.18,-.66],[.42,-.78],[.33,-.3],[.6,-.55],[.68,-.4],[.98,-.45],[.87,-.15],[1,-.05],[.55,.32],[.6,.5],[.06,.43],[.08,.95]],yaprak_=(a,b,s,f)=>{const P=YAP.concat(YAP.slice(1).reverse().map(([u,v])=>[-u,v]));po(P.map(([u,v])=>[a+u*s,b+v*s]),f)};
const kus=(w,h,z,k,ic)=>{di(-w/2,-h/2,w,h,z);const c1=(q,f)=>{di(-w/2,-q/2,w,q,f);di(-w*.16-q/2,-h/2,q,h,f)};c1(h*.24,k);if(ic)c1(h*.12,ic)};
const ser=(w,h,...k)=>k.forEach((f,i)=>di(-w/2,-h/2+i*h/k.length,w,h/k.length+1,f));
const B={ALMANYA:(w,h)=>ser(w,h,'#1B1B1F','#D8232A','#FFCE2E'),HOLLANDA:(w,h)=>ser(w,h,'#C8202F','#FFFFFF','#23468F'),POLONYA:(w,h)=>ser(w,h,'#FFFFFF','#DC2440'),
 KANADA:(w,h)=>{di(-w/2,-h/2,w,h,'#fff');di(-w/2,-h/2,w/4,h,'#E0241F');di(w/4,-h/2,w/4+1,h,'#E0241F');yaprak_(0,0,h*.36,'#E0241F')},
 İSVEÇ:(w,h)=>kus(w,h,'#1F63AE','#FFCB1F'),FİNLANDİYA:(w,h)=>kus(w,h,'#FFFFFF','#1C4A94'),NORVEÇ:(w,h)=>kus(w,h,'#CF2434','#FFFFFF','#1C3370')};
const AD=['ALMANYA','HOLLANDA','KANADA','POLONYA','İSVEÇ','NORVEÇ','FİNLANDİYA'];
function bayrak(ad,a,b,w,e,r=0,p=0){if(e<=0)return;const h=w*.64;grup(a,b,r,e,()=>{rr(-w/2+5,-h/2+8,w,h,10,GOL);kirp_(()=>x.roundRect(-w/2,-h/2,w,h,10),()=>{B[ad](w,h);x.fillStyle=lg(-w/2,0,w/2,0,[0,'rgba(255,255,255,.16)'],[.4,'rgba(0,0,0,.10)'],[.7,'rgba(255,255,255,.12)'],[1,'rgba(0,0,0,.12)']);x.fillRect(-w/2,-h/2,w,h)});rr(-w/2,-h/2,w,h,10,null,'#fff',5);if(p)etiket(ad,0,h/2+p*.75,1,LAC,KREM,p)})}
// ---------- alarm lambası: tabanı (0,0)
function alarm(a,b,s,t){grup(a,b,0,s,()=>{golge_(0,2,80);const q=Math.sin(t*7),u=.55+.45*q;isik(0,-70,240,'255,60,45',.55*u);rr(-70,-26,140,28,8,'#27364F');x.beginPath();x.moveTo(-54,-26);x.lineTo(-54,-74);x.arc(0,-74,54,Math.PI,0);x.lineTo(54,-26);x.closePath();x.fillStyle=rk('#A81D1B','#FF5B49',u);x.fill();const w=Math.cos(t*3.5)*30;x.beginPath();x.ellipse(w,-70,17,30,0,0,7);x.fillStyle='rgba(255,240,205,.92)';x.fill();rr(-42,-92,9,46,5,'rgba(255,255,255,.5)')})}
// ---------- kart terminali: tabanı (0,0), 250 x 390. k: 0 çalışıyor, 1 bağlantı yok
function terminal(a,b,s,k,t,yazi1='HAZIR',yazi2='BAĞLANTI'){grup(a,b,0,s,()=>{golge_(0,2,150);rr(-125,-390,250,390,34,'#2C3B57');rr(-125,-390,250,376,34,'#3E5072');rr(-100,-364,200,142,14,rk('#BFF0D0','#4A0F16',k));
 if(k<.5){met(yazi1,0,-306,40,'#17573A');rr(-60,-272,120,12,6,'#5DBE86')}else{const y=.65+.35*Math.sin(t*13);x.globalAlpha=y;met(yazi2,0,-318,33,'#FF8A7C');met('YOK',0,-268,56,'#FFFFFF');x.globalAlpha=1}
 for(let i=0;i<9;i++)rr(-90+(i%3)*66,-196+Math.floor(i/3)*46,48,33,9,'#DCE5F2');rr(-90,-56,48,28,9,KIR);rr(-24,-56,48,28,9,HAR);rr(42,-56,48,28,9,YES)})}
const kart=(a,b,r,s,kr=0)=>grup(a,b,r,s,()=>{rr(-130+6,-82+9,260,164,20,GOL);rr(-130,-82,260,164,20,lg(-130,-82,130,82,[0,'#FF9A3D'],[1,'#E2432F']));di(-130,-52,260,30,'#23304A');rr(-104,2,50,38,7,'#FFE39A');for(let i=0;i<4;i++)rr(-104+i*54,54,40,10,5,'rgba(255,255,255,.8)');if(kr>0){x.lineCap='round';ciz(-100,-66,mix(-100,100,cl(kr*2)),mix(-66,66,cl(kr*2)),24,'#fff');if(kr>.5)ciz(100,-66,mix(100,-100,kr*2-1),mix(-66,66,kr*2-1),24,'#fff');ciz(-100,-66,mix(-100,100,cl(kr*2)),mix(-66,66,cl(kr*2)),14,MER);if(kr>.5)ciz(100,-66,mix(100,-100,kr*2-1),mix(-66,66,kr*2-1),14,MER);x.lineCap='butt'}});
// ---------- mutfak: duvar, pencere, raf, tezgah. al: alarm ışığı 0..1
function mutfak(k,t,al){x.fillStyle=lg(0,380,0,YR,[0,'#16335C'],[1,'#2B5A86']);x.fillRect(0,0,W,1000);
 for(let i=-1;i<9;i++){const a=i*170-(k*190)%170;di(a,380,3,470,'rgba(255,255,255,.05)')}for(let j=0;j<4;j++)di(0,470+j*110,W,3,'rgba(255,255,255,.05)');
 if(al>0){for(const s of[1,-1]){const u=Math.sin(t*2.6+(s>0?0:2.2))*.55;x.save();x.translate(540,900);x.rotate(u);const g=x.createLinearGradient(0,0,0,-620);g.addColorStop(0,`rgba(255,70,50,${.42*al})`);g.addColorStop(1,'rgba(255,70,50,0)');po([[-30,0],[30,0],[200,-640],[-200,-640]],g);x.restore()}}
 di(0,YR-14,W,200,'#C98B52');di(0,YR-14,W,9,'#E9B77F');di(0,YR+22,W,8,'#9C6536')}
const insan_=(a,b,s,f,ten,sac,yr=0)=>grup(a,b,0,s,()=>{golge_(0,2,54);const c_=Math.sin(yr);for(const q of[-1,1]){const v=Math.max(0,q*c_)*12;rr(q*20-15,-84-v,30,84,9,'#22304C')}rr(-46,-196,92,126,30,f);x.lineCap='round';for(const q of[-1,1])ciz(q*44,-172,q*52+q*c_*7,-104,21,f);x.lineCap='butt';da(0,-228,34,ten);x.beginPath();x.arc(0,-233,35,Math.PI*.95,Math.PI*2.05);x.quadraticCurveTo(0,-222,-34,-228);x.fillStyle=sac;x.fill()});
// ---------- 0: kanca
function kanca(t){const m=gec(t,YD-.22,.45),jx=mix(540,190,m),js=mix(.88,.82,m);isik(jx,680,400,'255,226,140',.42);
 for(const s of[-1,1])alarm(540+s*(395+m*420),YR,1.12,t+(s>0?.45:0));
 kavanoz(jx,YR,js*(1+.03*son_(t-YD,14,6)),1,t,.02*Math.sin(t*3)*(1-m)+son_(t-YD,14,6)*.05);
 for(let i=0;i<8;i++){const l=(t+.55-i*.2);if(l<0||t>YD-.05)continue;const q=(l%1.25)/.62;if(q>1)continue;{const y=i%2?1:-1;not_(jx+y*470*(1-eio(q)),700-120*q-Math.sin(q*3.14)*45,y*2.6*(1-q),.95)}}
 AD.forEach((n,i)=>{const c_=i<4?0:1,j=c_?i-4:i,a=(c_?486:418)+j*165+(c_?18:0),b=646+c_*118;const e=asma((t-YD-.03-i*.055)/.26,1.1);bayrak(n,a,b-(1-cl(e))*60,138,e,Math.sin(t*2.6+i)*.028)});
 const p=1+.05*Math.max(0,son_(t-kb('s1',1),12,6));kontur('EVİNİZDE NAKİT',540,457,96*p,KREM);kontur('BULUNDURUN!',540,547,104*(1+.06*Math.max(0,son_(t-kb('s1',2),12,6))),HAR)}
// ---------- 1: siber saldırı, kart ve terminal
function saldiri(t){const k=eo((t-DUR+.1)/.12),sv=kb('s2',2);isik(680,640,420,k>.5?'255,70,55':'170,235,200',.36);
 terminal(690+son_(t-DUR,46,7)*13,YR+6,.95,k,t);
 // kart terminale uzanır, durunca geri sıçrar
 const g=eio((t-kb('s2',3)+.25)/.45),q=eo((t-DUR)/.4);kart(mix(200,430,g)-q*95,mix(590,566,g)-Math.sin(q*3.14)*50+q*10,mix(-.2,.06,g)-q*.22+son_(t-DUR,22,6)*.1,1.08,eo((t-DUR-.1)/.35));
 // saldırı: kırmızı bloklar sağdan yayılır
 for(let i=0;i<34;i++){const l=t-sv-rnd(i*5)*.7;if(l<0)continue;const e=asma(l/.2,1),a=1060-rnd(i)*rnd(i*2+1)*330,b=410+rnd(i*3)*400,w=26+rnd(i*9)*46;x.globalAlpha=(.55+.45*Math.sin(t*9+i*2))*cl(e);rr(a-w/2,b-w/2,w*e,w*e,6,i%4?KIR:'#7A1320');x.globalAlpha=1}
 etiket('SİBER SALDIRI',780,430,asma((t-sv)/.28,1),MER,KREM,48,-.03);
 kavanoz(150,YR,.62,1,t)}
// ---------- 2: 7 ülke, en az 3 gün
function ulkeler(t){const m=gec(t,kb('s3',7)-.12,.5),an=[kb('s3',0),kb('s3',1),kb('s3',3)];isik(540,640,460,'255,232,170',.3);
 AD.forEach((n,i)=>{const bas=i<3?an[i]:UL+(i-3)*.09,e=asma((t-bas+.05)/.28,1.1);if(e<=0)return;const a0=i<3?190+i*350:150+(i-3)*260,b0=i<3?506:718,w0=i<3?290:200,a1=120+i*140;bayrak(n,mix(a0,a1,m),mix(b0,432,m),mix(w0,118,m),e,Math.sin(t*2.3+i)*.025*(1-m*.5),mix(i<3?38:26,0,cl(m*1.6))>12?(i<3?38:26):0)});
 if(m>0){const e=asma((t-UC+.05)/.3,1);if(e>0)grup(540,540,-.015,e,()=>{rr(-330+7,-62+9,660,124,24,GOL);rr(-330,-62,660,124,24,MER,KREM,7);met('EN AZ 3 GÜN',0,6,96,KREM)});
  kavanoz(215,YR+6+(1-asma((t-NA+.12)/.32,.8))*420,.74,1,t);
  const y=i=>(1-asma((t-MAL+.12-i*.1)/.32,.9))*420;
  // su şişeleri
  for(const[i,a]of[[0,425],[0,505]])grup(a,YR+6+y(i),0,.92,()=>{golge_(0,2,44);rr(-36,-176,72,176,16,'#7CC8EE');rr(-36,-110,72,46,0,'#fff');met('SU',0,-86,32,'#2A6FA8');po([[-34,-168],[34,-168],[15,-202],[-15,-202]],'#7CC8EE');rr(-17,-222,34,24,6,'#2A6FA8');rr(-27,-160,9,44,5,'rgba(255,255,255,.65)')});
  // konserveler
  grup(660,YR+6+y(1),0,.95,()=>{for(const[a,b]of[[-50,0],[50,0],[0,-104]]){rr(a-46,b-100,92,100,8,'#C9D2DC');di(a-46,b-82,92,64,b?'#F0903A':'#D8433B');met('GIDA',a,b-48,27,KREM);di(a-46,b-100,92,7,'#EDF2F6')}});
  // el feneri
  grup(880,YR+6+y(2),0,1,()=>{const l=eo((t-MAL-.35)/.2);if(l>0){x.globalAlpha=l*.7;po([[-46,-196],[46,-196],[130,-330],[-130,-330]],lg(0,-190,0,-330,[0,'rgba(255,238,150,.95)'],[1,'rgba(255,238,150,0)']));x.globalAlpha=1}golge_(0,2,52);rr(-28,-130,56,130,12,'#F2B632');di(-28,-34,56,10,'#B97F14');rr(-12,-104,24,34,10,'#3A2A12');po([[-28,-128],[28,-128],[50,-172],[-50,-172]],'#E0A021');rr(-52,-200,104,32,8,'#3A4A66')})}}
// ---------- 3: Kanada, bankamatik kuyruğu
function kanada(t){const az=cl((t-kb('s4',3))/(YET-kb('s4',3))),k=eo((t-YET+.04)/.12),sar=son_(t-YET,40,8)*8;isik(330,610,430,k>.5?'255,80,60':'255,230,160',.36);
 grup(300+sar,YR+4,0,1,()=>{golge_(0,2,210);rr(-190,-420,380,420,[26,26,8,8],'#2E6FB7');rr(-190,-420,380,74,[26,26,0,0],'#1E4F8C');met('BANKAMATİK',0,-380,46,KREM);
  rr(-154,-330,308,132,14,rk('#CBEAF8','#4A0F16',k));if(k<.5){for(let i=0;i<4;i++){const v=1-az*4+3-i>0?1:.15;x.globalAlpha=cl(4*(1-az)-i,.12,1);deste(-108+i*72,-262,.46)}x.globalAlpha=1;met('KALAN PARA',0,-222,28,LAC)}else{met('NAKİT',0,-288,52,'#FFB0A6');met('YETMEDİ',0,-234,62,'#fff')}
  rr(-120,-160,240,26,8,'#0E2440');for(let i=0;i<8;i++)rr(-70+(i%4)*38,-104+Math.floor(i/4)*36,28,24,6,'#DCE5F2')});
 for(let i=0;i<7;i++){const l=t-kb('s4',3)-i*.17;if(l<0||l>.75||t>YET+.1)continue;const q=l/.75;x.globalAlpha=cl(3-q*3);not_(300+q*250,YR-148-Math.sin(q*3.1)*110,q*2.4,.8);x.globalAlpha=1}
 const R=[['#E8743B','#E9B58E','#3A241C'],['#3FA98C','#B9794F','#1F1512'],['#8A63C9','#F0C4A0','#A9672B'],['#E2B33A','#8A5638','#15100E'],['#D94F6A','#E9B58E','#5B3A22']];
 for(let i=4;i>=0;i--){const g=eo((t-G4-.1-i*.1)/.7);insan_(560+i*112+(1-g)*700+Math.sin(t*2+i)*2,YR+8,1.06-.02*i,...R[i],g<.97?t*11+i:0)}
 bayrak('KANADA',800,470,250,asma((t-G4-.25)/.3,1),Math.sin(t*2.4)*.03);
 if(k>0)etiket('BAZI ŞUBELERDE',800,592,asma((t-kb('s4',5)+.05)/.25,1),HAR,LAC,42)}
// ---------- 4: para yerinde, ödeme geçici aksar
function yerinde(t){const dg=kb('s5',3),gc=kb('s5',5),u=asma((t-dg+.1)/.3,.9);isik(300,640,400,'150,240,180',.4);
 grup(290,YR+4,0,1,()=>{golge_(0,2,210);rr(-200,-380,400,380,30,'#5B6F8F');rr(-176,-356,352,332,20,'#1D2B44');for(let r=0;r<3;r++)for(let i=0;i<3-r*0;i++)deste(-108+i*108,-58-r*60,.74);for(const s of[-1,1])rr(s*150-20,-6,40,14,4,'#3B4B66');
  const k=eio((t-kb('s5',1)+.1)/.5);kirp_(()=>x.roundRect(-176,-356,352,332,20),()=>{x.fillStyle='rgba(190,230,250,.20)';x.fillRect(-176,-356,352*k,332);x.fillStyle='rgba(255,255,255,.16)';po([[-120,-24],[-40,-24],[80,-356],[0,-356]],'rgba(255,255,255,.14)')});
  if(u>0)grup(0,-262,0,u,()=>{x.beginPath();x.moveTo(0,-84);x.quadraticCurveTo(40,-58,82,-58);x.quadraticCurveTo(86,34,0,82);x.quadraticCurveTo(-86,34,-82,-58);x.quadraticCurveTo(-40,-58,0,-84);x.fillStyle=YES;x.fill();x.lineWidth=9;x.strokeStyle='#fff';x.stroke();x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(-36,0);x.lineTo(-8,28);x.lineTo(40,-28);x.lineWidth=17;x.stroke();x.lineCap='butt'})});
 etiket('PARAM KAYBOLUR MU?',290,428,asma((t-G5-.25)/.28,1)*(1-eo((t-dg+.08)/.1)),HAR,LAC,36);etiket('PARANIZ YERİNDE',290,428,asma((t-dg)/.28,1),YES,'#0B2A1B',42);
 const ge=eo((t-kb('s5',6)-.4)/.15);terminal(750,YR+6,.98,1-ge,t,'TAMAM');
 const s=asma((t-kb('s5',4))/.3,1)*(1-0);if(s>0)grup(958,560,0,s*.92,()=>{da(5,8,70,GOL);da(0,0,70,'#fff');x.lineWidth=11;x.strokeStyle=HAR;x.beginPath();x.arc(0,0,64,0,7);x.stroke();const q=(t-kb('s5',4))*4.2;x.lineCap='round';ciz(0,0,Math.sin(q)*42,-Math.cos(q)*42,9,LAC);ciz(0,0,Math.sin(q/12)*28,-Math.cos(q/12)*28,11,LAC);x.lineCap='butt';da(0,0,8,MER)});
 etiket('GEÇİCİ',750,424,asma((t-gc)/.26,1),HAR,LAC,46)}
// ---------- 5: soru
function soru(t){const a=asma((t-kb('s6',0)+.05)/.3,1),b=asma((t-kb('s6',4)+.05)/.3,.9);isik(540,680,460,'255,226,140',.36);
 kavanoz(800,YR+6,.82,1,t,.02*Math.sin(t*2.2));kart(300,720,-.12+Math.sin(t*2.2)*.03,1.18,eo((t-kb('s6',3)+.05)/.35));
 kontur('KARTSIZ 3 GÜN!',540,460,96,HAR,LAC,a);kontur('NE YAPARDINIZ?',540,550,96,KREM,LAC,b)}
// ---------- 6: kapanış
function kapanis(t){isik(540,640,520,'255,205,150',.35);const e=asma((t-G7-.3)/.34,.8);kavanoz(866,YR+6,.98,1,t,.025*Math.sin(t*2.4));
 for(let i=0;i<5;i++){const q=((t*.7+rnd(i))%1);x.globalAlpha=cl(3-q*3);not_(866+(rnd(i*3)-.5)*240,540-q*150,Math.sin(t*2+i)*.6,.62);x.globalAlpha=1}
 if(e>0)grup(372,630,-.012,e,()=>{rr(-312+8,-140+10,624,280,30,GOL);rr(-312,-140,624,280,30,KREM);met('Takip et',0,-56,124,LAC);rr(-280,24,560,86,18,MER);met('@sabahabertr',0,69,66,KREM)})}
function sahne(t){const k=kam(t);mutfak(k,t,t<G3?1-.5*gec(t,G3-.3):(t<G4?.35:t<G5?.6:.0));
 [kanca,saldiri,ulkeler,kanada,yerinde,soru,kapanis].forEach((f,n)=>{const a=(n-k)*1160;if(Math.abs(a)<1150){x.save();x.translate(a,0);f(t);x.restore()}});
 x.fillStyle=(()=>{const q=x.createRadialGradient(540,640,420,540,640,840);q.addColorStop(0,'rgba(5,10,28,0)');q.addColorStop(1,'rgba(5,10,28,.45)');return q})();x.fillRect(0,0,1080,990)}
var SAHNE={kategori:'DÜNYA',kaynak:'TRT Haber, BBC, CNN Türk',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'lacivert',vakit:'gece',
 sunucu:oyun([[0,'dinlen','saskin'],[YD-.05,'yukari','yukari'],[G2+.2,'dinlen','ciddi'],[DUR-.1,'ikiEl','saskin'],[G3+.1,'dinlen','anlat'],[UC-.1,'uc','anlat'],[NA+.35,'dinlen','anlat'],[kb('s4',3)-.1,'yukariSol','yukariSol'],[YET+.25,'dinlen','saskin'],[kb('s5',3)-.1,'gogus','sicak'],[kb('s5',5)+.1,'dinlen','sicak'],[kb('s6',4)-.05,'ikiEl','merak'],[G7+.05,'dinlen','sicak'],[kb('s7',1)-.05,'onay','gulus']])};
