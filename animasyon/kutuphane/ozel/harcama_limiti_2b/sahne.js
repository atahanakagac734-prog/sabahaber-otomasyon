// Süper Lig harcama sınırları (31 Aralık 2026, akşam bülteni), avatarlı bölünmüş ekranın üst yarısı. Oyuncular: takım renklerinde para kuleleri.
// Kazanan s4'e kadar çizimde belli olmaz (iki kule eşit boyda, tepeleri soru işaretli). Arma, logo, forma, futbolcu yok.
LAC='#0E1B3D';KREM='#FFF6E2';MER='#E8432E';HAR='#FFC83A';TUR='#17A589';
const YR=846,KIR='#D3202F',SAR='#FFC21A',MAV='#17357F',GR=[KIR,SAR],FN=[MAV,SAR],BJ=['#16181F','#FFFFFF'];
const G=[kb('s2',0)-.4,kb('s4',0)-.4,kb('s5',0)-.4,kb('s6',0)-.4],kam=t=>G.reduce((a,g)=>a+eio((t-g)/.6),0),glg='rgba(4,10,30,.4)';
const SON=kb('s1',6),YEN=kb('s2',3),BES=kb('s2',4),YED=kb('s2',5),AMA=kb('s3',0),IK=kb('s3',1),ONB=kb('s3',3),GAL=kb('s4',1),FEN=kb('s4',3),FARK=kb('s4',5),ARK=kb('s5',3),NE=kb('s5',5);
const dev=(m,a,y,p,e,f=KREM,r=0)=>{if(e<=0)return;grup(a,y,r,e,()=>{x.lineJoin='round';x.font=F(900,p);x.textAlign='center';x.textBaseline='middle';x.lineWidth=p*.2;x.strokeStyle=LAC;x.strokeText(m,0,4);met(m,0,4,p,f)})};
const etiket=(m,a,y,w,h,p,e,f=HAR,r=0,yz=LAC)=>{if(e<=0)return;grup(a,y,r,e,()=>{rr(-w/2+6,-h/2+9,w,h,h*.22,glg);rr(-w/2,-h/2,w,h,h*.22,f,LAC,7);met(m,0,4,p,yz)})};
// ---------- gece stadyumu
function stat(t,k){x.fillStyle=lg(0,390,0,850,[0,'#0B1740'],[.6,'#1D3A78'],[1,'#2E6AA0']);x.fillRect(0,330,W,660);
 x.fillStyle='#13254F';x.beginPath();x.moveTo(-40,850);x.lineTo(-40,600);x.quadraticCurveTo(540,690,1120,600);x.lineTo(1120,850);x.fill();
 for(let r=0;r<5;r++)for(let i=0;i<46;i++){const a=((i*25+r*11-k*150)%1150+1150)%1150-35,u=(a-540)/580,y=674-u*u*66+r*27+Math.abs(Math.sin(t*3+i*1.7+r))*5;da(a,y,7.5,['#3B5C9E','#4B6FB5','#2F4C88','#5C7FC0'][(i*3+r)%4])}
 for(const a of[90,990]){di(a-7,440,14,230,'#0A1330');rr(a-70,400,140,58,8,'#0A1330');for(let i=0;i<8;i++){da(a-51+(i%4)*34,416+Math.floor(i/4)*27,10,'#FFF7D6')}isik(a,428,210,'255,244,200',.4)}
 x.fillStyle=lg(0,800,0,960,[0,'#2C9A56'],[1,'#17683A']);x.fillRect(0,806,W,190);for(let i=-1;i<8;i++){const a=((i*180-k*500)%1440+1440)%1440-180;x.fillStyle='rgba(255,255,255,.07)';x.fillRect(a,806,90,190)}di(0,806,W,6,'rgba(255,255,255,.75)')}
// ---------- para kulesi: h boyu; takım renkli bantlar
function kule(cx,h,c_,w,no=0,yer=YR){if(h<=2)return;const rw=w/2,rh=36;x.beginPath();x.ellipse(cx,yer,w*.62,16,0,0,7);x.fillStyle='rgba(4,20,20,.4)';x.fill();x.save();x.beginPath();x.rect(cx-w,yer-h-60,w*2,h+60);x.clip();
 for(let r=Math.ceil(h/rh);r>=0;r--){const y=yer-h+r*rh;for(let i=0;i<2;i++){const a=cx-w/2+i*rw+(rnd(r*5+i+no)-.5)*8;rr(a,y,rw-3,rh-1,6,(r+i)%2?'#1FA37A':'#2BBE8D','#0B4A3B',4);di(a+10,y+8,18,rh-18,'rgba(255,255,255,.3)');const b=c_[(r+i)%2];di(a+rw*.32,y+1,rw*.4,rh-3,b);met('₺',a+rw*.52,y+rh/2+1,24,b=='#FFFFFF'||b==SAR?LAC:'#fff')}}x.restore()}
function bayrak(cx,y,c_,t,e=1){if(e<=0)return;grup(cx,y,0,e,()=>{rr(-5,-92,10,94,4,'#E9EEF8',LAC,3);const d=i=>Math.sin(t*5-i*.9)*5*i/3;for(let j=0;j<2;j++){x.beginPath();x.moveTo(4,-88+j*28);for(let i=1;i<=6;i++)x.lineTo(4+i*15,-88+j*28+d(i));for(let i=6;i>=0;i--)x.lineTo(4+i*15,-60+j*28+d(i));x.closePath();x.fillStyle=c_[j];x.fill();x.lineWidth=3;x.strokeStyle='rgba(255,255,255,.55)';x.stroke()}})}
function top_(a,y,r,d){grup(a,y,d,r/100,()=>{da(6,10,100,glg);da(0,0,100,'#fff');x.save();x.beginPath();x.arc(0,0,98,0,7);x.clip();const b=(q,u,s)=>{x.beginPath();for(let i=0;i<5;i++){const z=i*Math.PI*.4+q;x.lineTo(Math.cos(z)*s+u[0],Math.sin(z)*s+u[1])}x.closePath();x.fillStyle=LAC;x.fill()};b(-1.57,[0,0],36);for(let i=0;i<5;i++){const z=i*Math.PI*.4-1.57;ciz(Math.cos(z)*34,Math.sin(z)*34,Math.cos(z)*78,Math.sin(z)*78,7,LAC);b(z+3.14,[Math.cos(z)*98,Math.sin(z)*98],32)}x.restore();x.beginPath();x.arc(0,0,98,0,7);x.lineWidth=7;x.strokeStyle=LAC;x.stroke()})}
function jeton(a,y,r,q){grup(a,y,0,1,()=>{x.scale(Math.max(.12,Math.abs(Math.cos(q))),1);da(0,0,r,'#C98A12');da(0,0,r*.84,'#FFD04A');met('₺',0,2,r*1.15,'#8A5A08')})}
// ---------- s1: iki eşit kule, ortada top
function kim(t){const s=1-cl((t-SON+.35)/.3),f=26*Math.sin(t*6)*s*cl(t/.2),h=290+16*eo(t/.5);
 isik(540,620,420,'255,230,150',.45);
 kule(245,h+f,GR,300,1);kule(835,h+f,FN,300,7);bayrak(245,YR-h-f,GR,t);bayrak(835,YR-h-f,FN,t+.4);
 for(let i=0;i<8;i++){const u=(t*.62+rnd(i))%1,a=[190,300,785,890][i%4]+(rnd(i*3)-.5)*90,y=400+u*150;x.globalAlpha=Math.min(1,(1-u)*4);jeton(a,y,20,t*6+i);x.globalAlpha=1}
 const z=Math.abs(Math.sin(t*3.6));top_(540,YR-78-z*62,74,t*1.2);
 etiket('CİMBOM',245,770,264,82,54,1+.14*son_(t-kb('s1',0),12,6),KIR,-.03,SAR);etiket('FENER',835,770,264,82,54,1+.14*son_(t-kb('s1',2),12,6),MAV,.03,SAR);
 dev('?',540,520,190+0,1+.18*son_(t-SON,13,5),HAR,Math.sin(t*3)*.06)}
// ---------- s2 + s3: aynı eksende üç kule
function eksen(t){const g=eio((t-AMA+.12)/.5),px=mix(40,28.5,g),bx=mix(760,540,g);
 const L=(b,m,e,f)=>{if(e<=0)return;const y=YR-b*px;x.save();x.setLineDash([22,14]);x.lineWidth=8;x.strokeStyle=f;x.beginPath();x.moveTo(mix(bx,b==7?mix(530,40,g):40,e),y);x.lineTo(mix(bx,1040,e),y);x.stroke();x.restore()};
 // belge
 const d=eio((t-AMA+.15)/.4);if(d<1)grup(290-d*640,628,-.03,1,()=>{rr(-196,-178,410,380,20,glg);rr(-205,-190,410,380,20,'#fff',LAC,7);rr(-205,-190,410,86,[20,20,0,0],MER);met('FEDERASYON',0,-144,52,'#fff');met('HARCAMA',0,-58,64,LAC);met('SINIRI',0,8,64,LAC);const q=cl((t-YEN+.05)/.17);if(q<=0)for(const y of[78,112,146])rr(-150,y-8,300-(y-78)*1.2,16,8,'#C9D2E6');else{x.globalAlpha=eo(q*2);etiket('YENİLENDİ',0,112,340,92,56,1+.9*(1-eo(q)),HAR,-.05);x.globalAlpha=1}});
 // Beşiktaş kulesi gelene kadar top ve jetonlar
 const o=eio((t-BES+.3)/.45);if(o<1){const z=Math.abs(Math.sin(t*3.6));top_(770+o*520,YR-112-z*90*(1-o),104,t*1.3+o*4);for(let i=0;i<4;i++){const v=(t*.55+rnd(i+5))%1;x.globalAlpha=Math.min(1,(1-v)*4)*(1-o);jeton([600,940,660,900][i],430+v*330,26,t*6+i);x.globalAlpha=1}}
 const b=eo((t-BES+.1)/.75),hb=7.04*px*b*(1+.03*son_(t-YED,12,6));L(7,'',eo((t-BES)/.3)*(1-g*.0),'rgba(255,255,255,.75)');kule(bx,hb,BJ,mix(280,230,g),3);
 if(b>0&&g<1)bayrak(bx,YR-hb,BJ,t,asma(b,.6)*(1-g));
 etiket('BEŞİKTAŞ',bx,782,mix(280,238,g),74,mix(50,42,g),asma((t-BES+.1)/.28,1),'#16181F',0,'#fff');
 const yl=asma((t-YED+.05)/.28,1.2);etiket('7 MİLYAR TL',bx,mix(448,YR-7*px-46,g),mix(380,232,g),mix(92,58,g),mix(60,36,g),yl,HAR,mix(-.03,0,g));
 // iki takım: eşit yükselir
 const u=eio((t-IK+.05)/(ONB+.28-IK)),hh=11.55*px*u*(1+.02*son_(t-ONB-.28,12,6));
 if(u>0){L(11,'',eo((t-IK)/.3),HAR);kule(205,hh,GR,260,1);kule(875,hh,FN,260,7);
  etiket('CİMBOM',205,782,250,74,50,asma(u*2.5,1),KIR,0,SAR);etiket('FENER',875,782,250,74,50,asma(u*2.5,1),MAV,0,SAR);
  const q=asma((t-ONB)/.3,1.2);for(const a of[205,875])etiket('?',a,YR-hh-46,84,84,72,q,KREM,Math.sin(t*4+a)*.07,MER);
  etiket('11 MİLYAR TL',540,YR-11*px-10,400,94,60,asma((t-ONB+.02)/.28,1.3),HAR,-.02)}}
// ---------- s4: iki kule yerden tepeye, gerçek oranda (31 px = 1 milyar; 11,69 ve 11,41). Fark ince sarı dilim ve okla gösterilir, büyütülmez
function zirve(t){const PX=31,g=eio((t-GAL+.12)/.3),f=eio((t-FEN+.1)/.3),hF=11.41*PX,hG=mix(hF,11.69*PX,g),yG=YR-hG,yF=YR-hF;
 isik(225,560,380,'255,220,120',.5*g);
 kule(225,hG,GR,290,1);kule(855,hF,FN,290,7);
 if(g>.3)grup(225,yG,0,asma((t-GAL)/.3,1),()=>{da(0,-36,44,LAC);da(0,-36,37,HAR);met('1',0,-33,52,LAC)});
 etiket('GALATASARAY',225,730,346,82,43,asma((t-GAL+.08)/.26,1),KIR,0,SAR);
 etiket('FENERBAHÇE',855,730,346,82,45,asma((t-FEN+.08)/.26,1),MAV,0,SAR);
 const d=eio((t-kb('s4',4)+.1)/.4);if(d>0){x.save();x.setLineDash([14,9]);ciz(372,yG,372+630*d,yG,4,'#fff');x.restore();
  const n=cl((d-.6)/.4);if(n>0){isik(855,yF-4,170,'255,214,80',.5*n);di(711,yG,289*n,yF-yG,HAR)}}
 const e=asma((t-FARK+.04)/.3,1.1);if(e>0){const o=cl((t-FARK)/.25);ciz(655,566,655+62*o,566-58*o,11,LAC);ciz(655,566,655+62*o,566-58*o,6,HAR);if(o>.9)po([[732,494],[726,526],[700,500]],HAR);
  etiket('YAKLAŞIK',540,560,220,52,36,e,KREM,0);etiket('285 MİLYON TL',540,630,326,80,41,e,HAR,0)}}
// ---------- s5: iki arkadaş
const atki=c_=>H=>{const s=H.s,[a,b]=H.boyun,Y=H.Y;x.save();x.translate(a,b);x.scale(s*Y,s);x.lineJoin='round';rr(-38,-20,76,34,15,c_[0]);di(-14,-20,16,34,c_[1]);di(16,-20,12,34,c_[1]);for(let i=0;i<5;i++)di(4,10+i*24,34,24,c_[i%2]);x.restore()};
function dost(t){const l=t-G[2]-.1,v=eo(l/.8),w=1-cl((l-.5)/.3),a=mix(-120,330,v),b=mix(1200,750,v),h=318,g=eio((t-ARK+.25)/.35),n=eio((t-NE+.2)/.3);
 isik(540,640,380,'255,235,170',.4);
 FIGUR.ciz(a,YR,h,{...FIGUR.gec(FIGUR.DUR.dik,FIGUR.yuru(a/34,.45),w),gor:'yan',yon:1,ust:'#2F8F6B',alt:'#2B2F55',sac:'#33211C',ten:'#E8B088',kol:'uzun',ayakkabi:'#fff',elTurA:'tut',...(w<=0?{kolA:[mix(-.08,1.15,g),mix(.22,1.65,g)]}:{}),once:H=>{atki(GR)(H);if(g>.05)grup(H.elA[0]+4,H.elA[1]-26,.12,g,()=>{rr(-15,-30,30,58,6,LAC);rr(-11,-25,22,46,3,'#9FE8FF')})}});
 FIGUR.ciz(b,YR,h,{...FIGUR.gec(FIGUR.DUR.dik,FIGUR.yuru(-b/34,.45),w),gor:'yan',yon:-1,ust:'#E58A2B',alt:'#3A3F4F',sac:'#1D1A22',ten:'#C98A5E',kol:'uzun',ayakkabi:'#fff',elTurA:'acik',elTurU:'acik',...(w<=0?{bas:-.05*n,kolA:[mix(-.08,.35,n),mix(.22,1.75,n)],kolU:[mix(.14,.55,n),mix(.42,1.95,n)]}:{}),once:atki(FN)});
 const q=asma((t-ARK)/.28,1.1);if(q>0)grup(540,466,0,q,()=>{rr(-150,-62,300,118,46,'#fff',LAC,8);met(t<NE-.05?'BAK!':'NE DERSİN?',0,0,t<NE-.05?80:46,MER)});
 top_(540,YR-34,34,t)}
function sahne(t){const k=kam(t);stat(t,k);
 const bol=(n,f)=>{const a=(n-k)*1150;if(Math.abs(a)>=1150)return;x.save();x.translate(a,0);f(t);x.restore()};
 bol(0,kim);bol(1,eksen);bol(2,zirve);bol(3,dost);
 bol(4,()=>{const e=asma((t-G[3]-.2)/.3,.9);if(e>0)grup(540,600,0,e,()=>{rr(-340,-84,700,206,34,glg);rr(-350,-96,700,206,34,MER,'#fff',8);met('Takip et',0,-34,112,'#fff');met('@sabahabertr',0,62,58,KREM)})});
 x.fillStyle=(()=>{const q=x.createRadialGradient(540,640,460,540,640,880);q.addColorStop(0,'rgba(4,8,30,0)');q.addColorStop(1,'rgba(4,8,30,.5)');return q})();x.fillRect(0,0,W,990)}
var SAHNE={kategori:'SPOR',kaynak:'AA, CNN Türk',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'yesil',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','merak'],[kb('s1',2),'ikiEl','merak'],[G[0]+.2,'dinlen','anlat'],[BES,'yukari','yukari'],[AMA,'dinlen','anlat'],[IK,'iki','saskin'],[G[1]+.2,'dinlen','anlat'],[GAL-.05,'yukariSol','yukariSol'],[FARK+.1,'dinlen','saskin'],[ARK,'anlat','gulus'],[kb('s6',0)-.15,'dinlen','gulus'],[kb('s6',0)+.05,'onay','gulus']])};
