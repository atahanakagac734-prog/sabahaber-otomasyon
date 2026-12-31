// Alınmayan ikramiye (31 Aralık 2026, gece bülteni), avatarlı bölünmüş ekranın üst yarısı. Tek oyuncu: sahibini bekleyen para yığını; bekler, ağ bağlar, devlet binasına gider.
// Olaylar söylenen kelimeye bağlıdır. Para ve bilet temsilidir; gerçek logo, gerçek bilet tasarımı ve bilet numarası yok.
LAC='#2B0E1F';KREM='#FFF4DE';MER='#E8502E';HAR='#FFC83A';TUR='#17A589';
const YR=846,ALM=kb('s1',5),YET=kb('s2',4),BIR=kb('s2',6),BEK=kb('s2',8),CIK=kb('s3',3),YIL=kb('s3',4),BIL=kb('s3',7),SAK=kb('s3',8),ALT=kb('s4',1),DEV=kb('s4',3),KAL=kb('s4',4),KRD=kb('s5',0),OBI=kb('s5',2),SOR=kb('s5',3);
const G=[kb('s2',0)-.4,kb('s3',0)-.35,kb('s4',0)-.35,kb('s5',0)-.35,kb('s6',0)-.35],kam=t=>G.reduce((a,g)=>a+eio((t-g)/.55),0),glg='rgba(30,6,20,.38)';
const dev=(m,a,y,p,e,f=KREM,r=0)=>{if(e<=0)return;grup(a,y,r,e,()=>{x.letterSpacing='-1px';x.lineJoin='round';x.font=F(900,p);x.textAlign='center';x.textBaseline='middle';x.lineWidth=p*.2;x.strokeStyle=LAC;x.strokeText(m,0,4);met(m,0,4,p,f);x.letterSpacing='0px'})};
const etiket=(m,a,y,w,h,p,e,f=HAR,r=0,yz=LAC)=>{if(e<=0)return;grup(a,y,r,e,()=>{rr(-w/2+7,-h/2+10,w,h,h*.22,glg);rr(-w/2,-h/2,w,h,h*.22,f,LAC,8);met(m,0,4,p,yz)})};
// ---------- kırmızı salon: panelli duvar, kar yağan pencereler, halı
function salon(t,k){x.fillStyle=lg(0,390,0,850,[0,'#6E1B36'],[.7,'#A32E45'],[1,'#8A2440']);x.fillRect(0,330,W,660);
 for(let i=-1;i<9;i++){const a=((i*330-k*700)%2640+2640)%2640-330;rr(a+20,410,150,300,[75,75,8,8],'#D99A3A');rr(a+30,420,130,280,[65,65,4,4],'#1C2C5C');x.save();x.beginPath();x.roundRect(a+30,420,130,280,[65,65,4,4]);x.clip();for(let j=0;j<12;j++)da(a+30+(rnd(j+i*9)*130+Math.sin(t+j)*8),420+(rnd(j*3+i)*280+t*(40+30*rnd(j)))%280,3+2*rnd(j*7),'rgba(255,255,255,.85)');x.restore();di(a+92,420,6,280,'#D99A3A');di(a+30,560,130,6,'#D99A3A');
  rr(a+205,430,100,270,10,null,'rgba(255,200,120,.22)',5)}
 di(0,726,W,10,'#D99A3A');di(0,736,W,96,'#6E1B36');di(0,826,W,170,'#4A1230');di(0,826,W,8,'#D99A3A')}
// ---------- para
const deste=(a,b,i)=>{rr(a-52,b-40,104,38,6,i%2?'#1FA37A':'#27B98B','#0C4A3C',4);rr(a-44,b-33,20,24,3,'rgba(255,255,255,.22)');di(a-13,b-40,26,38,'#FFF1C4');di(a-3,b-34,6,26,'#E0A62A')};
const SIRA=[4,4,3,3,2,1];
function yigin(cx,s,t,toz){isik(cx,700,400,'255,205,110',.6*(1-.55*toz));x.save();x.translate(cx,YR);x.scale(s,s);x.beginPath();x.ellipse(0,0,236,16,0,0,7);x.fillStyle='rgba(30,6,20,.4)';x.fill();
 let n=0;SIRA.forEach((w,r)=>{for(let i=0;i<w;i++,n++)deste((i-(w-1)/2)*106+(rnd(n)-.5)*8,-r*39,n)});
 // parıltı kayması
 if(toz<.2)for(let i=0;i<4;i++){const u=(t*.8+i*.27)%1,a=[-130,60,-30,140][i],b=[-60,-210,-150,-90][i],z=Math.sin(u*Math.PI)*17;po([[a,b-z],[a+z*.25,b-z*.25],[a+z,b],[a+z*.25,b+z*.25],[a,b+z],[a-z*.25,b+z*.25],[a-z,b],[a-z*.25,b-z*.25]],'#fff')}
 // bekledikçe toz ve ağ
 if(toz>0){x.globalAlpha=toz;SIRA.forEach((w,r)=>{const u=SIRA[r+1]||0;if(w>u)for(const y of[-1,1]){const a=y*((w-1)/2*106+22);rr(a-34,-r*39-46,68,10,5,'#D9CDD2')}});rr(-46,-243,92,10,5,'#D9CDD2');
  x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=3;for(const y of[-1,1]){const p=[y*60,-236],q=[y*214,-2],o=[y*230,-190];const uc=[p,[y*100,-150],[y*160,-80],q];uc.forEach(u=>{x.beginPath();x.moveTo(...o);x.lineTo(...u);x.stroke()});for(const f of[.35,.6,.85]){x.beginPath();uc.forEach((u,i)=>{const a=mix(o[0],u[0],f),b=mix(o[1],u[1],f);i?x.lineTo(a,b):x.moveTo(a,b)});x.stroke()}}
  const oy=-190+eio(toz)*70;x.beginPath();x.moveTo(230,-190);x.lineTo(230,oy);x.stroke();da(230,oy+10,13,LAC);x.lineWidth=4;x.strokeStyle=LAC;for(const y of[-1,1])for(let j=0;j<3;j++){x.beginPath();x.moveTo(230,oy+8);x.quadraticCurveTo(230+y*20,oy-6+j*10,230+y*26,oy+12+j*10);x.stroke()}
  x.globalAlpha=1}x.restore()}
// ---------- bilet
function bilet(a,y,r,s,alt='BİLET'){grup(a,y,r,s,()=>{rr(-196,-92,410,204,20,glg);rr(-206,-104,410,204,20,KREM,LAC,8);rr(-190,-88,270,50,8,MER);met('ÇEKİLİŞ',-55,-61,36,'#fff');met(alt,-55,14,72,LAC);for(let j=0;j<9;j++)di(-176+j*28,66,18,12,'#E3BFA0');x.setLineDash([12,10]);ciz(104,-92,104,90,5,'#C98F6A');x.setLineDash([]);for(let j=0;j<6;j++)di(128,-74+j*27,52,j%2?10:16,LAC);da(-206,-2,20,LAC);da(204,-2,20,LAC)})}
// ---------- 0: kazanan bilet para yanında, sonra uçup gider
function acilis(t){const g=eio((t-ALM+.1)/.8),h=Math.sin(cl((t-ALM+.35)/.35)*Math.PI)*22;if(g<1)bilet(258-g*700+h,716-g*90+Math.sin(t*2.2)*6,-.09+Math.sin(t*2.2)*.025-g*.7,.98);
 // kadife ip: kimse geçmiyor
 const o=1-cl((t-ALM)/.25);dev('BÜYÜK İKRAMİYEYİ KAZANDI',540,448,63,1);dev('PARAYI HİÇ ALMADI!',540,534,90,1+.07*son_(t-ALM,14,5),HAR);
 if(o<1)etiket('?',240,716,130,130,104,asma((t-ALM-.12)/.28,1.4),MER,son_(t-ALM-.3,13,4)*.2,'#fff')}
// ---------- 1: takvim bir yıl akar, para ağ bağlar
const AY=['ARALIK','OCAK','ŞUBAT','MART','NİSAN','MAYIS','HAZİRAN','TEMMUZ','AĞUSTOS','EYLÜL','EKİM','KASIM','ARALIK'];
const GUN=[31,31,28,31,30,31,30,31,31,30,31,30,31];
const ayi=t=>eio((t-BIR+.1)/Math.max(.9,ks('s2',8)-BIR))*12;
function takvim(t){const f=ayi(t),i=Math.min(12,Math.floor(f)),u=f-i,yil=i>0?'2019':'2018';grup(270,650,son_(t-BEK-.4,16,6)*.03,1,()=>{rr(-172,-176,360,370,28,glg);rr(-182,-188,360,370,28,'#fff');
  const yap=(m,y)=>{rr(-182,-188,360,96,[28,28,0,0],MER);met(y,0-2,-138,70,'#fff');met(String(GUN[i]),-2,14,170,LAC);met(m,-2,132,54,MER)};yap(AY[i],yil);
  for(const a of[-100,100])rr(a-10,-208,18,50,9,'#E9D3C0');
  if(u>0&&i<12){x.save();x.translate(u*70,-u*u*130);x.rotate(u*.5);x.globalAlpha=1-u;rr(-178,-86,352,262,14,'#FFF9EE','#E3BFA0',3);met(AY[i],-2,132,54,MER);x.globalAlpha=1;x.restore()}})}
function bekle(t){takvim(t);const d=cl((t-YET+.04)/.2);if(d>0){x.globalAlpha=eo(d*2);etiket('70 MİLYON TL',760,496,500,112,72,1+.7*(1-eo(d))+.03*son_(t-YET-.15,16,6),HAR,-.03);x.globalAlpha=1}}
// ---------- 2: bu gece: kâğıt bilet, bir yıl, kutuya
function sakla(t){const e=asma((t-G[1]-.4)/.35,.8),p=eio((t-SAK+.12)/.45),ka=eio((t-SAK-.32)/.22),kt=eio((t-BIL+.15)/.35);
 dev('BU GECE ÇIKARSA',540,452,78,asma((t-G[1]-.3)/.3,1));
 const kutuY=mix(1260,YR,kt);isik(540,690,430,'255,205,110',.45);
 // kutunun arka kapağı
 x.save();x.translate(540,kutuY-190);x.fillStyle='#8E5A22';const ky=mix(-86,-30,ka);if(ka<1)rr(-250,ky,500,-ky+10,[18,18,0,0],'#8E5A22',LAC,8);x.restore();
 const by=mix(642,YR-70,ei(p))-Math.sin(cl((t-SAK+.3)/.3)*Math.PI)*18-kt*(1-p)*30;
 x.save();x.beginPath();x.rect(0,380,W,p>.02?YR-500:YR);x.clip();if(p<1)bilet(540-(1-kt)*0,by,-.05*(1-p)+son_(t-YIL-.1,15,6)*.05,mix(e*1.12,.92,kt));
 x.restore();
 if(kt>0){rr(282,kutuY-190,516,190,16,'#C98436',LAC,8);di(290,kutuY-130,500,8,'#8E5A22');rr(506,kutuY-160,68,74,12,HAR,LAC,6);da(540,kutuY-130,9,LAC);di(536,kutuY-128,8,24,LAC);if(ka>0){x.globalAlpha=ka;rr(270,kutuY-228-(1-ka)*50,540,50,16,'#DB9A48',LAC,8);x.globalAlpha=1}}
 const d=cl((t-YIL+.04)/.2);if(d>0){x.globalAlpha=eo(d*2);etiket('1 YIL',mix(806,880,kt),mix(720,610,kt),280,126,92,1+.8*(1-eo(d))+.03*son_(t-YIL-.15,16,6),HAR,.09);x.globalAlpha=1}}
// ---------- 3: devlet binası
function bina(t){const s=1+.02*son_(t-KAL-.1,16,5);grup(750,YR,0,s,()=>{rr(-262,-30,524,30,4,'#CDB9A6');rr(-240,-54,480,28,4,'#E8D8C4');di(-214,-250,428,200,'#B79C88');rr(-52,-190,104,140,[50,50,0,0],LAC);isik(0,-110,90,'255,205,110',.55);for(const a of[-186,-104,104,186]){rr(a-22,-246,44,196,4,'#FFF4DE');di(a-6,-240,5,186,'#DCC8B2');di(a+8,-240,5,186,'#DCC8B2');rr(a-30,-256,60,16,3,'#E8D8C4');rr(a-30,-62,60,14,3,'#E8D8C4')}rr(-244,-296,488,46,4,'#E8D8C4',LAC,0);po([[-264,-294],[0,-392],[264,-294]],'#FFF4DE');po([[-190,-306],[0,-374],[190,-306]],'#DCC8B2')});
 const e=asma((t-DEV+.05)/.28,1.2);etiket('DEVLET',750,574,250,58,42,e,MER,0,'#fff')}
function devlet(t){bina(t);const e=eio((t-DEV+.1)/.6),y=cl((t-ALT+.04)/.2);
 // desteler sırayla kapıya akar
 const q=t-DEV+.05;let n=0;const L=[];SIRA.forEach((w,r)=>{for(let i=0;i<w;i++,n++)L.push([270+((i-(w-1)/2)*106+(rnd(n)-.5)*8)*.84,YR-r*39*.84,r,n])});
 const o=t-G[2];isik(270,700,330,'255,205,110',.45*(1-cl(q)));
 L.forEach(([a,b,r,m])=>{const l=(q-(5-r)*.07-(m%4)*.03)/.55;if(l>=1)return;const v=eio(l),X_=mix(a,750,v),Y_=mix(b,YR-70,v)-Math.sin(cl(l)*Math.PI)*110,z=.84*mix(1,.42,v);x.save();x.translate(X_,Y_);x.rotate(Math.sin(cl(l)*Math.PI)*.3);x.scale(z,z);deste(0,0,m);x.restore()});
 if(y>0){x.globalAlpha=eo(y*2);etiket('70 MİLYON TL',mix(280,300,e),mix(540,640,e),430,100,60,1+.6*(1-eo(y)),HAR,-.03);x.globalAlpha=1}}
// ---------- 4: bileti arayan kardeş
function ara_(t){const l=t-G[3],a0=eo((l-.1)/.8),px=mix(80,392,a0),w=1-cl((l-.65)/.25),c1=eio((t-OBI+.25)/.3),sl=Math.sin(t*10);
 isik(560,690,430,'255,205,110',.45);
 // şifonyer
 rr(566,590,360,YR-590,14,'#8A4B22',LAC,8);rr(550,572,392,30,10,'#A9632F',LAC,8);
 [622,698,772].forEach((y,i)=>{const ac=asma((t-OBI-i*.14)/.26,.6)*([64,40,20][i]),a=590-(i<3?ac:0);if(ac>4)di(a+10,y-4,300,10,LAC);rr(a,y,312,60,8,'#C97F3E',LAC,6);da(a+156,y+30,9,HAR)});
 // fırlayan eşyalar
 for(let i=0;i<7;i++){const u=t-OBI-i*.17;if(u<0||u>1.5)continue;const vx=(rnd(i*3)-.35)*300,X_=610+vx*u,Y_=600-520*u*(.8+rnd(i)*.3)+640*u*u;if(Y_>YR-10)continue;grup(X_,Y_,u*(3+rnd(i)*4)*(i%2?1:-1),1,()=>{i%3==0?rr(-34,-22,68,44,6,'#fff',LAC,5):i%3==1?(rr(-14,-32,28,46,8,TUR,LAC,5),rr(-14,6,42,24,12,TUR,LAC,5)):rr(-30,-30,60,60,10,'#6FA8E8',LAC,5)})}
 FIGUR.ciz(px,YR+4,316,{...FIGUR.gec(FIGUR.DUR.dik,FIGUR.yuru(px/34,.45),w),gor:'yan',yon:1,ust:'#2C8FD6',alt:'#2B2F55',sac:'#33202A',ten:'#E8AE85',kol:'uzun',ayakkabi:'#fff',elTur:'acik',...(c1>0?{egim:.14*c1,bas:.12*c1,elA:[548+sl*14,640+sl*10,c1,1],elU:[566-sl*14,628-sl*10,c1,1]}:{})});
 // bilet arkasında yere süzülür
 const b=cl((t-OBI)/1.3);bilet(178+Math.sin(b*7)*26*(1-b),mix(480,800,eio(b)),.12+Math.sin(b*7)*.22*(1-b),.42*asma((t-OBI+.2)/.25,1));
 dev('1 YIL SAKLAYABİLİR Mİ?',540,452,74,asma((t-SOR+.05)/.28,1),HAR)}
function sahne(t){const k=kam(t);salon(t,k);
 const bol=(n,f)=>{const a=(n-k)*1150;if(Math.abs(a)>=1150)return;x.save();x.translate(a,0);f(t);x.restore()};
 if(k<2)yigin(mix(738,776,cl(k))-Math.max(0,k-1)*1150,mix(1.02,.96,cl(k))*(1+.012*Math.sin(t*1.6)),t,cl((ayi(t)-1)/10));
 bol(0,acilis);bol(1,bekle);bol(2,sakla);bol(3,devlet);bol(4,ara_);
 bol(5,()=>{const e=asma((t-G[4]-.2)/.3,.9);if(e>0)grup(540,620,0,e,()=>{rr(-340,-84,700,206,34,glg);rr(-350,-96,700,206,34,MER,'#fff',8);met('Takip et',0,-34,112,'#fff');met('@sabahabertr',0,62,58,KREM)})});
 x.fillStyle=(()=>{const q=x.createRadialGradient(540,660,430,540,660,860);q.addColorStop(0,'rgba(30,6,20,0)');q.addColorStop(1,'rgba(30,6,20,.55)');return q})();x.fillRect(0,0,W,990)}
var SAHNE={kategori:'İŞE YARAR',kaynak:'AA, CNN Türk, NTV',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'lacivert',vakit:'gece',
 sunucu:oyun([[0,'dinlen','saskin'],[kb('s1',3)-.1,'ikiEl','saskin'],[G[0]+.2,'dinlen','anlat'],[YET-.1,'yukari','yukari'],[BIR+.1,'dinlen','anlat'],[YIL-.1,'bir','anlat'],[SAK-.1,'dinlen','sicak'],[DEV-.1,'yukariSol','yukariSol'],[G[3]+.2,'dinlen','merak'],[SOR-.05,'anlat','merak'],[kb('s6',0)+.05,'onay','gulus']])};
