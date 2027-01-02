// 1 dakikada fizik sınavı (2 Ocak 2027, Atahan'ın isteği), avatarlı bölünmüş ekranın üst yarısı. 10. sınıf: FİZ.10.1.2, 10.1.3, 10.2.1, 10.2.2, 10.2.3.
// Dünya: kareli defter, sayfadan sayfaya kayar. Her büyüklüğün bir rengi var (hız mavi, ivme kırmızı, zaman hardal, yol yeşil, kuvvet/iş mor, güç pembe) ve video boyunca değişmez.
// Örnekler tutarlı: 5 s'de 0'dan 20 m/s -> a = 4 m/s², Δx = 5·20/2 = 50 m; 10 N · 5 m = 50 J; 50 J / 10 s = 5 watt, 50 J / 5 s = 10 watt.
LAC='#1B2347';KREM='#FFF9EA';MER='#E8452C';HAR='#FFC63A';
const MUR='#1D2540',HIZ='#2457D6',IVM='#DB3A22',ZAM='#AD6E0C',YOL_='#0E8457',IS='#7438C2',GUC='#C01F78',SOL='#6B7188';
const G=['s2','s5','s6','s7','s8','s9','s10','s11','s12','s13'].map(a=>kb(a,0)-.32),kam=t=>G.reduce((a,g)=>a+eio((t-g)/.5),0);
const gel=(t,a,d=.3,m=1)=>asma((t-a+.05)/d,m),sol=(t,a,d=.25)=>eo((t-a+.05)/d);
const pul=(t,a)=>1+.07*son_(t-a-.05,15,5);
const saydam=(k,f)=>{if(k<=0)return;x.save();x.globalAlpha*=cl(k);f();x.restore()};
const ok=(a,b,c_,d,w,f)=>{const u=Math.atan2(d-b,c_-a),l=Math.hypot(c_-a,d-b),h=Math.min(w*2.1,l*.6);if(l<3)return;x.save();x.translate(a,b);x.rotate(u);x.lineCap='round';if(l-h>w/2)ciz(w/2,0,l-h,0,w,f);x.lineCap='butt';po([[l-h-2,-w*1.45],[l,0],[l-h-2,w*1.45]],f);x.restore()};
// ---------- formül dizgisi: parça = [yazı, renk] ya da {u:[...], d:[...]} (kesir)
const fgen=(P,p)=>{x.font=F(900,p);return P.reduce((a,q)=>a+(q.u?Math.max(fgen(q.u,p*.82),fgen(q.d,p*.82))+p*.3:(x.font=F(900,p),x.measureText(q[0]).width)),0)};
function fciz(P,a,y,p){for(const q of P){if(q.u){const k=p*.82,u=fgen(q.u,k),d=fgen(q.d,k),w=Math.max(u,d)+p*.3;fciz(q.u,a+(w-u)/2,y-p*.56,k);fciz(q.d,a+(w-d)/2,y+p*.56,k);rr(a+p*.06,y-p*.045,w-p*.12,p*.09,p*.04,MUR);a+=w}else{met(q[0],a,y+p*.04,p,q[1]||MUR,900,'left');x.font=F(900,p);a+=x.measureText(q[0]).width}}return a}
const form=(P,cx,y,p,e=1)=>{if(e<=0)return;grup(cx,y,0,e,()=>fciz(P,-fgen(P,p)/2,0,p))};
const kart=(a,y,w,h,f='#fff',k=MUR,lw=6)=>{rr(a+7,y+9,w,h,22,'rgba(29,37,64,.16)');rr(a,y,w,h,22,f,k,lw)};
// ---------- defter
function defter(k){di(0,330,W,670,'#FBF5E4');const o=(k*700)%48;x.strokeStyle='rgba(70,120,200,.20)';x.lineWidth=2;x.beginPath();for(let a=-o;a<W+48;a+=48){x.moveTo(a,380);x.lineTo(a,990)}for(let y=406;y<990;y+=48){x.moveTo(0,y);x.lineTo(W,y)}x.stroke()}
function baslik(n,m,f,t,a){const e=gel(t,a,.28,1);if(e<=0)return;x.font=F(900,54);const w=x.measureText(m).width+128;grup(60+w/2,456,0,e,()=>{rr(-w/2+6,-42+8,w,84,42,'rgba(29,37,64,.18)');rr(-w/2,-42,w,84,42,f);da(-w/2+42,0,31,'#fff');met(n,-w/2+42,3,46,f);met(m,-w/2+92,3,54,'#fff',900,'left')})}
function sayac(t){const k=Math.max(0,KON.sure-t),o=cl(k/KON.sure),[a,b]=[966,456];da(a+4,b+6,52,'rgba(29,37,64,.18)');da(a,b,52,'#fff');x.beginPath();x.moveTo(a,b);x.arc(a,b,52,-Math.PI/2,-Math.PI/2+o*2*Math.PI);x.closePath();x.fillStyle=o>.15?HAR:'#FF8E73';x.fill();da(a,b,39,'#fff');x.beginPath();x.arc(a,b,52,0,7);x.strokeStyle=MUR;x.lineWidth=6;x.stroke();met(String(Math.min(60,Math.ceil(k))),a,b+3,42,MUR)}
// ---------- nesneler
function araba(a,y,s,don,fren=0){x.save();x.translate(a,y);x.scale(s,s);x.beginPath();x.ellipse(0,2,132,10,0,0,7);x.fillStyle='rgba(29,37,64,.25)';x.fill();
 x.beginPath();x.moveTo(-126,-28);x.quadraticCurveTo(-132,-66,-98,-70);x.lineTo(-68,-74);x.quadraticCurveTo(-46,-116,-10,-118);x.lineTo(22,-118);x.quadraticCurveTo(50,-116,74,-76);x.quadraticCurveTo(122,-70,128,-46);x.lineTo(128,-28);x.closePath();x.fillStyle='#E8452C';x.fill();x.strokeStyle=MUR;x.lineWidth=6;x.lineJoin='round';x.stroke();x.lineJoin='miter';
 po([[-50,-76],[-30,-104],[2,-105],[2,-76]],'#CFE6FF');po([[14,-76],[14,-105],[26,-104],[56,-76]],'#CFE6FF');rr(112,-60,14,14,4,HAR);rr(-126,-62,12,20,4,fren?'#FF2A12':'#8E1F12');if(fren)isik(-122,-52,70,'255,60,30',.8*fren);
 for(const q of[-72,76]){da(q,-24,28,MUR);da(q,-24,14,'#D5DAE6');for(let j=0;j<5;j++){const u=don+j*1.2566;ciz(q,-24,q+Math.cos(u)*13,-24+Math.sin(u)*13,4,MUR)}}x.restore()}
function atom(a,y,r,t){for(let j=0;j<3;j++){x.save();x.translate(a,y);x.rotate(j*Math.PI/3);x.beginPath();x.ellipse(0,0,r,r*.36,0,0,7);x.strokeStyle=HIZ;x.lineWidth=5;x.stroke();const u=t*3+j*2;da(Math.cos(u)*r,Math.sin(u)*r*.36,7,MUR);x.restore()}da(a-6,y-3,11,IVM);da(a+7,y-2,11,HAR);da(a,y+8,11,IVM)}
const IKON={mekanik:(t)=>araba(0,34,.5,t*9),
 kimyasal:()=>{rr(-52,-24,92,50,9,'#2BA36B',MUR,6);rr(40,-11,12,24,4,MUR);met('+',16,2,40,'#fff');met('−',-28,0,40,'#fff')},
 nükleer:t=>atom(0,0,44,t),
 ısı:t=>{const w=Math.sin(t*9)*4;x.beginPath();x.moveTo(0,40);x.bezierCurveTo(-46,36,-38,-8,-14,-22);x.bezierCurveTo(-12,-8,-4,-8,-2,-16);x.bezierCurveTo(-4,-34,2+w,-44,8+w,-52);x.bezierCurveTo(10,-26,40,-14,34,14);x.bezierCurveTo(30,34,16,40,0,40);x.fillStyle='#F2622B';x.fill();x.beginPath();x.moveTo(0,38);x.bezierCurveTo(-22,34,-16,8,2,-6-w);x.bezierCurveTo(6,10,22,12,16,26);x.bezierCurveTo(12,36,8,38,0,38);x.fillStyle=HAR;x.fill()},
 ışık:()=>{isik(0,-8,74,'255,205,70',.9);da(0,-10,32,HAR);x.beginPath();x.arc(0,-10,32,0,7);x.strokeStyle=MUR;x.lineWidth=5;x.stroke();rr(-15,20,30,22,5,'#8C93A8',MUR,4)},
 ses:t=>{po([[-44,-15],[-22,-15],[2,-38],[2,38],[-22,15],[-44,15]],MUR);x.lineCap='round';for(let j=0;j<3;j++){x.globalAlpha=.35+.65*Math.abs(Math.sin(t*5-j*.8));x.beginPath();x.arc(4,0,18+j*15,-.75,.75);x.strokeStyle=HIZ;x.lineWidth=7;x.stroke()}x.globalAlpha=1;x.lineCap='butt'},
 elektrik:()=>po([[10,-50],[-28,8],[-4,8],[-12,50],[30,-12],[5,-12]],HAR,MUR,5)};
// ---------- eksen takımı; dönüş: veri -> piksel
function eksen(a,y,w,h,X_,Y_,fx,fy,p=40,bu=0){ok(a-8,y,a+w+26,y,7,MUR);ok(a,y+8,a,y-h-26,7,MUR);met(Y_,a-34,y-h-12-bu*36,p,fy);met(X_,bu?a+w/2:a+w+22,y+36,p,fx)}
const kes_=(a,y,w,h,f)=>{x.save();x.beginPath();x.rect(a,y,w,h);x.clip();f();x.restore()};
// ---------- 0: kanca
const HER=kb('s1',7);
function kanca(t){met('1 DAKİKADA',470,484,120,MUR);rr(60,556,960,128,18,IVM);met('FİZİK SINAVI',540,630,106,'#fff');
 // kronometre
 const a=196,b=806,y=son_(t,20,3)*.05;grup(a,b,y,1,()=>{rr(-17,-136,34,34,6,MUR);da(6,9,104,'rgba(29,37,64,.2)');da(0,0,104,'#fff');const s=.35+t*.5;x.beginPath();x.moveTo(0,0);x.arc(0,0,92,-Math.PI/2,-Math.PI/2+s);x.closePath();x.fillStyle=HAR;x.fill();x.beginPath();x.arc(0,0,104,0,7);x.strokeStyle=MUR;x.lineWidth=13;x.stroke();for(let j=0;j<12;j++){const u=j*Math.PI/6;ciz(Math.cos(u)*78,Math.sin(u)*78,Math.cos(u)*92,Math.sin(u)*92,6,MUR)}x.lineCap='round';ciz(0,0,Math.sin(s)*74,-Math.cos(s)*74,11,IVM);x.lineCap='butt';da(0,0,12,MUR)});
 // araba geçer, arkasında konular kalır
 const u=Math.max(0,t-.05),ax=520+u*u*120;if(ax<1300){di(340,884,740,7,MUR);for(let j=0;j<3;j++)ciz(ax-170-j*34-20*t,800+j*26,ax-150-j*10,800+j*26,7,'rgba(36,87,214,.5)');araba(ax,884,1.1,u*14)}
 [['İVME',IVM,456,752],['GRAFİK',HIZ,706,752],['İŞ',IS,930,752],['GÜÇ',GUC,500,856],['ENERJİ',YOL_,762,856]].forEach(([m,f,cx,cy],i)=>{const e=gel(t,HER-.25+i*.08,.25,1.2);if(e>0)grup(cx,cy,0,e,()=>{x.font=F(900,54);const w=x.measureText(m).width+56;rr(-w/2,-43,w,86,43,f,'#FBF5E4',6);met(m,0,3,54,'#fff')})})}
// ---------- 1: ivme. Hız kadranı, yol ve oklar
const BES=kb('s3',4),CIK=kb('s3',7),YAV=kb('s4',2),EKS=kb('s4',3);
const hizi=egri([[G[0],0],[G[0]+.5,0],[ks('s2',6),20],[BES-.45,20],[BES-.05,0],[CIK+.3,20],[YAV,20],[ks('s4',5),5],[G[1]+.6,4]]);
const YOLU=(()=>{const o=[0];for(let i=1;i<1900;i++)o.push(o[i-1]+hizi(i/30)/30);return o})(),yolu=t=>{const f=cl(t*30,0,1898),i=Math.floor(f);return mix(YOLU[i],YOLU[i+1],f-i)};
function ivme(t){baslik('1','İVME',IVM,t,kb('s2',0));const v=hizi(t),fr=cl((t-YAV)/.15),sy=yolu(t)*34;
 // yol
 di(0,868,W,122,'#59607A');di(0,868,W,7,MUR);for(let j=0;j<9;j++)rr(((j*150-sy)%1350+1350)%1350-150,898,80,10,5,KREM);
 const ax=300+v*3;x.save();araba(ax,890,1.05,sy/29,fr);x.restore();
 if(v>1)ok(ax+150,838,ax+150+v*10,838,15,HIZ);if(v>1)met('hız',ax+160+v*5,796,42,HIZ);
 // kadran
 const[a,b]=[846,700],r=136;da(a+6,b+9,r,'rgba(29,37,64,.18)');da(a,b,r,'#fff');x.beginPath();x.arc(a,b,r,0,7);x.strokeStyle=MUR;x.lineWidth=12;x.stroke();const ac=q=>Math.PI*.8+q/20*Math.PI*1.4;x.beginPath();x.arc(a,b,r-26,ac(0),ac(v));x.strokeStyle=fr>.5?IVM:HIZ;x.lineWidth=18;x.stroke();for(let j=0;j<=4;j++){const u=ac(j*5);ciz(a+Math.cos(u)*(r-40),b+Math.sin(u)*(r-40),a+Math.cos(u)*(r-14),b+Math.sin(u)*(r-14),6,MUR)}
 const u=ac(v);x.lineCap='round';ciz(a,b,a+Math.cos(u)*84,b+Math.sin(u)*84,10,IVM);x.lineCap='butt';da(a,b,13,MUR);met(String(Math.round(v)),a,b+62,58,MUR);met('m/s',a,b+104,28,SOL);
 // formül
 const e=gel(t,kb('s3',0)),q=1-sol(t,YAV-.25,.25);
 saydam(q,()=>{form([['a = ',IVM],{u:[['Δv',HIZ]],d:[['Δt',ZAM]]}],190,600,80,e);
  saydam(sol(t,BES),()=>{const P=[['= ',MUR],{u:[['20 − 0',HIZ]],d:[['5',ZAM]]}];fciz(P,330,600,66)});
  const d=gel(t,kb('s3',9),.28,1.4);if(d>0)grup(330,716,0,d,()=>{rr(-180,-41,360,82,20,IVM);met('a = 4 m/s²',0,3,58,'#fff')})});
 if(t<kb('s3',0)){const k=gel(t,kb('s2',2));if(k>0)grup(330,636,0,k*q,()=>{met('HIZ NE KADAR',0,-34,54,HIZ);met('ÇABUK DEĞİŞİYOR?',0,34,54,IVM)})}
 // yavaşlama
 if(t>YAV-.1){const k=gel(t,YAV,.28);ok(ax+40,728,ax+40-150*k,728,15,IVM);met('ivme',ax+58,728,42,IVM,900,'left');const d=gel(t,EKS,.28,1.4);if(d>0)grup(330,610,0,d,()=>{rr(-230,-62,460,124,24,IVM);met('İVME EKSİ',0,4,78,'#fff')})}}
// ---------- 2: üç grafik
function grafikler(t){baslik('2','GRAFİKLER',HIZ,t,kb('s5',0));
 [['konum',YOL_,'x',kb('s5',4),'EĞRİ',u=>u*u],['hız',HIZ,'v',kb('s5',6),'EĞİK ÇİZGİ',u=>u],['ivme',IVM,'a',kb('s5',9),'YATAY ÇİZGİ',()=>.6]].forEach(([m,f,h,an,yz,fn],i)=>{const a=112+i*335,y=806,w=214,hh=210,e=gel(t,G[1]+.1+i*.12);if(e<=0)return;grup(a+w/2,y-90,0,e,()=>{x.translate(-a-w/2,-y+90);met(m.toLocaleUpperCase('tr'),a+w/2,548,46,f);eksen(a,y,w,hh,'t',h,ZAM,f,40);
  const g=eio((t-an+.05)/.5);if(g>0){x.beginPath();for(let j=0;j<=40;j++){const u=j/40*g;x[j?'lineTo':'moveTo'](a+u*w*.95,y-fn(u)*hh*.92)}x.strokeStyle=f;x.lineWidth=13;x.lineCap='round';x.stroke();x.lineCap='butt'}
  const k=gel(t,an+.15);if(k>0)grup(a+w/2+4,886,0,k,()=>{x.font=F(900,36);const q=x.measureText(yz).width+36;rr(-q/2,-28,q,56,14,f);met(yz,0,2,36,'#fff')})})});
 const s=gel(t,kb('s5',2));if(s>0)grup(690,456,0,s,()=>{rr(-160,-36,320,72,16,HAR,MUR,5);met('ivme sabitken',0,2,40,MUR)})}
// ---------- 2b: eğim ve alan
const EGM=kb('s6',2),ALN=kb('s6',5),ELL=kb('s6',10);
function egim(t){baslik('2','GRAFİKLER',HIZ,t,0);const a=140,y=850,w=330,h=270,e=gel(t,G[2]+.25);if(e<=0)return;
 const g=eio((t-ALN)/.5);if(g>0)kes_(a,y-h-10,w*g,h+10,()=>po([[a,y],[a+w,y],[a+w,y-h]],'#9ADDBE'));
 eksen(a,y,w,h,'t (s)','v',ZAM,HIZ,42,1);x.setLineDash([10,9]);ciz(a,y-h,a+w,y-h,4,SOL);ciz(a+w,y,a+w,y-h,4,SOL);x.setLineDash([]);met('20',a-40,y-h+2,44,HIZ);met('5',a+w,y+36,44,ZAM);
 const c_=eio((t-G[2]-.3)/.6);x.lineCap='round';ciz(a,y,a+w*c_,y-h*c_,14,HIZ);x.lineCap='butt';
 const k=eio((t-EGM+.05)/.35)*(1-sol(t,ALN-.1));if(k>0)saydam(k,()=>{const p=[a+w*.3,y-h*.3],q=[a+w*.75,y-h*.3],r=[a+w*.75,y-h*.75];ciz(...p,...q,8,ZAM);ciz(...q,...r,8,HIZ);met('Δt',(p[0]+q[0])/2,p[1]+34,38,ZAM);met('Δv',q[0]+38,(q[1]+r[1])/2+8,38,HIZ)});
 if(g>.5)saydam(g*2-1,()=>met('ALAN',a+w*.68,y-62,52,YOL_));
 const c1=gel(t,EGM,.3),c2=gel(t,ALN,.3),c3=gel(t,ELL,.3,1.4);
 if(c1>0)grup(786,580,0,c1,()=>{kart(-234,-58,468,110,'#fff',IVM);met('EĞİM = İVME',0,0,58,IVM)});
 if(c2>0)grup(786,712,0,c2,()=>{kart(-234,-58,468,110,'#fff',YOL_);met('ALAN = Δx',0,0,58,YOL_)});
 if(c3>0)grup(786,848,0,c3,()=>{kart(-234,-62,468,124,YOL_,MUR);fciz([{u:[['5 · 20',KREM]],d:[['2',KREM]]},[' = 50 m',KREM]],-fgen([{u:[['5 · 20']],d:[['2']]},[' = 50 m']],58)/2,0,58)})}
// ---------- 3: üç formül
const ZMN=kb('s7',6),UCN=kb('s7',8);
function formuller(t){baslik('2','İVME SABİTSE',HIZ,t,0);const sn=sol(t,ZMN,.3);
 [[[['v',HIZ],[' = '],['v₀',HIZ],[' + '],['a',IVM],['·'],['t',ZAM]],kb('s7',0)+.15],[[['Δx',YOL_],[' = '],['v₀',HIZ],['·'],['t',ZAM],[' + ½·'],['a',IVM],['·'],['t²',ZAM]],kb('s7',1)],[[['v²',HIZ],[' = '],['v₀²',HIZ],[' + 2·'],['a',IVM],['·'],['Δx',YOL_]],kb('s7',2)+.1]].forEach(([P,an],i)=>{const e=gel(t,an-.15,.3),y=574+i*122,o=i==2;if(e<=0)return;const z=o?1+.05*sol(t,UCN)+.04*son_(t-UCN,15,5):1;saydam(o?1:1-.62*sn,()=>grup(540,y,0,e*z,()=>{const r=o&&sn>.5;kart(-470,-53,940,106,r?'#FFE9A8':'#fff',r?IVM:MUR,r?9:6);da(-414,0,32,r?IVM:MUR);met(String(i+1),-414,3,42,'#fff');fciz(P,-350,0,66);
  if(r){rr(226,-35,226,70,16,IVM);met('t YOKSA',339,3,46,'#fff')}else met(['hız','yer değiştirme','zamansız'][i],440,3,38,SOL,700,'right')}))})}
// ---------- 4: iş
const DIK=kb('s8',6),SIF=kb('s8',9),YDG=kb('s8',4);
function is(t){baslik('3','İŞ',IS,t,kb('s8',0));const ZY=896,d=eio((t-DIK+.1)/.25);
 const w0=gel(t,kb('s8',2));form([['W',IS],[' = '],['F',IVM],[' · '],['Δx',YOL_]],540,566,104,w0*(1-sol(t,DIK,.25)));
 di(0,ZY,W,90,'#D9CBAA');di(0,ZY,W,7,MUR);
 if(d<1)saydam(1-d,()=>{const a0=eio((t-G[4]-.3)/(DIK-G[4]-.3)),px=170+a0*190,bx=px+148;rr(bx-62,ZY-126,126,126,10,'#C98436',MUR,7);ciz(bx-62,ZY-126,bx+64,ZY,5,'#8E5A22');ciz(bx+64,ZY-126,bx-62,ZY,5,'#8E5A22');
   FIGUR.ciz(px,ZY+3,270,{...FIGUR.yuru((px-170)/32,.5),gor:'yan',yon:1,ust:'#2C8FD6',alt:'#2B2F55',sac:'#33202A',ten:'#E8AE85',kol:'uzun',ayakkabi:'#fff',elTur:'acik',egim:.34,bas:-.1,elA:[bx-66,ZY-98,1,1],elU:[bx-66,ZY-82,1,1]});
   ok(bx+78,ZY-98,bx+248,ZY-98,20,IVM);met('F',bx+282,ZY-98,66,IVM);
   const o=gel(t,YDG);if(o>0){ok(bx+78,ZY-34,bx+78+170*o,ZY-34,16,YOL_);met('Δx',bx+296,ZY-34,54,YOL_)}});
 if(d>0)saydam(d,()=>{const a0=cl((t-DIK)/(G[5]+.4-DIK)),px=360+a0*90,el_=[px+66,ZY-158];
   FIGUR.ciz(px,ZY+3,270,{...FIGUR.yuru((px-360)/32,.45),gor:'yan',yon:1,ust:'#2C8FD6',alt:'#2B2F55',sac:'#33202A',ten:'#E8AE85',kol:'uzun',ayakkabi:'#fff',elTur:'acik',elA:[el_[0]+6,el_[1]+4,1,1],elU:[el_[0]+22,el_[1]+4,1,1]});rr(px+44,ZY-262,104,104,9,'#C98436',MUR,6);
   ok(px+96,ZY-272,px+96,ZY-372,18,IVM);met('F',px+140,ZY-338,58,IVM);ok(px+172,ZY-208,px+312,ZY-208,16,YOL_);met('Δx',px+236,ZY-162,50,YOL_);
   const o=gel(t,SIF,.28,1.5);if(o>0)grup(852,592,-.04,o,()=>{rr(-172,-66,344,132,24,IS,'#fff',8);met('W = 0',0,4,98,'#fff')})})}
// ---------- 5: kuvvet-yol grafiği
const ON_=kb('s9',4),BSM=kb('s9',6),JUL=kb('s9',8);
function isGrafik(t){baslik('3','İŞ',IS,t,0);const a=150,y=846,w=330,h=250,hh=210,e=gel(t,G[5]+.25);if(e<=0)return;const g=eio((t-kb('s9',2)+.05)/.6);
 if(g>0){di(a,y-hh,w*g,hh,'#D3BDF3');}eksen(a,y,w,h,'Δx (m)','F',YOL_,IVM,42,1);ciz(a,y-hh,a+w,y-hh,14,IVM);x.setLineDash([10,9]);ciz(a+w,y,a+w,y-hh,4,SOL);x.setLineDash([]);met('10',a-42,y-hh+2,44*pul(t,ON_),IVM);met('5',a+w,y+36,44*pul(t,BSM),YOL_);
 if(g>.6)saydam((g-.6)*3,()=>met('ALAN = İŞ',a+w/2,y-hh/2,56,IS));
 const p=gel(t,ON_),q=gel(t,BSM),r=gel(t,JUL,.3,1.4);form([['10 N',IVM]],670,620,76,p);form([['·',MUR]],786,620,76,q);form([['5 m',YOL_]],892,620,76,q);
 if(r>0)grup(786,752,0,r,()=>{kart(-210,-72,420,144,IS,MUR);met('50 J',0,4,112,'#fff')});
 const m=gel(t,JUL+.25);if(m>0)met('iş = aktarılan enerji',786,872,40,MUR,800)}
// ---------- 6: güç. Aynı iş, iki süre
const BOL_=kb('s10',5),YAR=kb('s10',7),IKI=kb('s10',11);
function guc(t){baslik('4','GÜÇ',GUC,t,kb('s10',0));form([['P = ',GUC],{u:[['W',IS]],d:[['t',ZAM]]}],560,474,60,gel(t,kb('s10',2)));
 const b0=kb('s10',2)-.1,tam=(ks('s10',13)-b0)*1.02;
 [[690,1,'10 s','5 watt','#2C8FD6'],[906,2,'5 s','10 watt',GUC]].forEach(([ZY,hz,s,wt,f],i)=>{rr(40,ZY,610,9,4,MUR);ciz(596,ZY-118,596,ZY,7,YOL_);po([[596,ZY-118],[646,ZY-100],[596,ZY-82]],YOL_);
  const k=cl((t-b0)/tam*hz),p=k<1?k:1,px=84+p*392,bx=px+84;rr(bx-34,ZY-72,70,72,7,'#C98436',MUR,5);met('50 J',bx+1,ZY-35,24,'#fff');
  FIGUR.ciz(px,ZY+2,158,{...(p>0&&p<1?FIGUR.yuru((px-84)/(18+4*i),.45+.3*i):FIGUR.DUR.dik),gor:'yan',yon:1,ust:f,alt:'#2B2F55',sac:'#33202A',ten:'#E8AE85',kol:'uzun',ayakkabi:'#fff',elTur:'acik',egim:.3,bas:-.1,elA:[bx-36,ZY-58,1,1],elU:[bx-36,ZY-48,1,1]});
  const e=gel(t,i?YAR:BOL_),q=gel(t,i?IKI:BOL_+.3,.28,i?1.5:1);if(e>0)grup(850,ZY-132,0,e,()=>fciz([{u:[['50 J',IS]],d:[[s,ZAM]]}],-fgen([{u:[['50 J']],d:[[s]]}],50)/2,0,50));if(q>0)grup(850,ZY-32,0,q,()=>{rr(-130,-36,260,72,16,f);met(wt,0,2,52,'#fff')})})}
// ---------- 7: enerji biçimleri
const YOK=kb('s11',9),BIC=kb('s11',12);
function enerji(t){baslik('5','ENERJİ BİÇİMLERİ',YOL_,t,kb('s11',0));const c_=eio((t-YOK+.15)/.35);
 if(c_<1)saydam(1-c_,()=>[['mekanik','hareket, konum'],['kimyasal','pil, besin'],['nükleer','atom çekirdeği'],['ısı','ateş'],['ışık','ampul'],['ses','hoparlör'],['elektrik','priz']].forEach(([m,al],i)=>{const u=i<3,w=u?306:228,cx=u?60+w/2+i*327:60+w/2+(i-3)*244,cy=u?614:816,an=kb('s11',2+i),e=gel(t,an,.26,.5);if(e<1)grup(cx,cy,0,gel(t,G[7]+.05*i),()=>{x.setLineDash([16,12]);rr(-w/2,-92,w,184,22,'rgba(255,255,255,.55)','#A9B0C4',5);x.setLineDash([]);met('?',0,4,90,'#A9B0C4')});if(e<=0)return;grup(cx,cy,0,e,()=>{kart(-w/2,-92,w,184,'#fff',YOL_);x.save();x.translate(0,-38);IKON[m](t);x.restore();met(m.toLocaleUpperCase('tr'),0,38,u?44:40,MUR);met(al,0,71,29,SOL,700)})}));
 if(c_>0)saydam(c_,()=>{met('ENERJİ YOK OLMAZ',540,576,84,MUR);const L=[['kimyasal','PİL'],['elektrik','KABLO'],['ışık','AMPUL']];[0,1,2].forEach(i=>{const cx=190+i*350,e=gel(t,YOK+.12+i*.32);if(e<=0)return;if(i)ok(cx-218,734,cx-218+86*cl(e),734,18,IVM);grup(cx,734,0,e,()=>{kart(-122,-92,244,184,'#fff',YOL_);x.save();x.translate(0,-34);IKON[L[i][0]](t);x.restore();met(i==2?'IŞIK + ISI':L[i][0].toLocaleUpperCase('tr'),0,48,i==2?40:42,MUR)})});const q=gel(t,BIC);if(q>0)grup(540,882,0,q,()=>{rr(-270,-36,540,72,18,YOL_);met('BİÇİM DEĞİŞTİRİR',0,3,54,'#fff')})})}
// ---------- 8: gönder ve sor
const GON=kb('s12',3),SNC=kb('s12',4);
function soru(t){const g=cl((t-SNC+.15)/.3),b=sol(t,G[8]+.3);
 if(g<1)saydam((1-g)*b,()=>{x.translate(540,715);x.scale(1.2,1.2);x.translate(-600,-725);kart(310,560,300,330,'#fff',MUR,8);met('SINAV',460,620,56,IVM);for(let j=0;j<4;j++){const k=sol(t,G[8]+.45+j*.16);rr(390,668+j*50,180,14,7,'#C9CFDF');x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(338,674+j*50);x.lineTo(350,674+j*50+12*k);x.lineTo(350+22*k,674+j*50+12-26*k);x.strokeStyle=YOL_;x.lineWidth=8;if(k>0)x.stroke();x.lineCap='butt';x.lineJoin='miter'}
  const u=ei((t-GON+.25)/.8),px=780+u*420,py=720-u*330,w=-Math.sin(cl((t-GON+.4)/.3)*Math.PI)*26;x.save();x.translate(px+w,py-w*.5+Math.sin(t*3)*5);x.rotate(-.35-u*.3);po([[-90,-10],[110,-50],[10,66]],'#fff',MUR,7);po([[-90,-10],[110,-50],[-20,22]],HIZ,MUR,6);x.restore()});
 const e=gel(t,SNC);if(e>0){grup(470,478,0,e,()=>met('EN ZORU HANGİSİ?',0,0,86,MUR));[['İVME',IVM],['GRAFİK',HIZ],['İŞ',IS],['GÜÇ',GUC],['ENERJİ',YOL_]].forEach(([m,f],i)=>{const k=gel(t,SNC+.12+i*.1),u=i<2,w=u?440:300;if(k<=0)return;const cx=u?310+i*460:210+(i-2)*330,cy=u?612:736;grup(cx,cy,0,k,()=>{rr(-w/2+5,-48+7,w,96,48,'rgba(29,37,64,.18)');rr(-w/2,-48,w,96,48,f);da(-w/2+48,0,35,'#fff');met(String(i+1),-w/2+48,3,50,f);met(m,-w/2+98,3,u?60:46,'#fff',900,'left')})});
  const q=gel(t,SNC+.7);if(q>0)grup(540,860,0,q,()=>{rr(-330,-38,660,76,18,HAR,MUR,5);met('Numarasını yoruma yaz',0,2,52,MUR)})}}
function takip(t){const e=asma((t-G[9]-.15)/.3,.9);if(e>0)grup(540,670,0,e,()=>{rr(-343,-96,700,220,34,'rgba(29,37,64,.25)');rr(-350,-106,700,220,34,MER,'#fff',8);met('Takip et',0,-38,118,'#fff');met('@sabahabertr',0,62,60,KREM)})}
function sahne(t){const k=kam(t);defter(k);[kanca,ivme,grafikler,egim,formuller,is,isGrafik,guc,enerji,soru,takip].forEach((f,n)=>{const a=(n-k)*1150;if(Math.abs(a)>=1149)return;x.save();x.translate(a,0);f(t);x.restore()});sayac(t)}
Object.assign(JEST,{dort:{sag:[838,1410,.05,1,1,1,1,0]},bes:{sag:[838,1410,.05,...AVUC]}});
const D_=(a,y='anlat')=>[a,'dinlen',y];
var SAHNE={sayac:false,      // sayacı kendisi çizer (sayac())
 kategori:'FİZİK 10',kaynak:'MEB fizik dersi öğretim programı',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'yesil',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','sicak'],[kb('s1',4),'ikiEl','gulus'],[kb('s2',0)-.1,'bir','anlat'],D_(kb('s2',3)),[kb('s3',0),'yukariSol','yukariSol'],D_(BES),[EKS-.3,'anlat','ciddi'],[kb('s5',0)-.1,'iki','sicak'],D_(kb('s5',3)),[EGM-.2,'yukari','yukari'],D_(ALN+.9,'sicak'),[ELL-.2,'anlatSol','saskin'],D_(kb('s7',0)),[kb('s7',2),'yukariSol','yukariSol'],D_(ZMN,'merak'),[UCN-.1,'uc','gulus'],D_(kb('s7',9)+.15),[kb('s8',0),'uc','anlat'],D_(kb('s8',2)),[SIF-.3,'ikiEl','saskin'],D_(kb('s9',0)),[kb('s9',2),'yukariSol','yukariSol'],D_(JUL,'sicak'),[kb('s10',0)-.1,'dort','anlat'],D_(kb('s10',3)),[YAR,'yukari','yukari'],D_(ks('s10',13)-.1,'gulus'),[kb('s11',0)-.1,'bes','sicak'],D_(kb('s11',2)),[kb('s11',5),'anlatSol','anlat'],D_(kb('s11',8)),[YOK,'ikiEl','ciddi'],D_(BIC+.5,'sicak'),[GON-.3,'anlat','gulus'],D_(SNC-.1,'merak'),[kb('s13',0)+.05,'onay','gulus']])};
