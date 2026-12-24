// Asgari ücret 3. toplantı (22 Aralık 2026). Dünya piksel, kamera teleferik hattı boyunca sağa kayar. Çatı: animasyon/2b/ortak.js
LAC='#2F1B17';KREM='#FFF6E3';MER='#C5352B';HAR='#F4B740';TUR='#2F7F79';KOY='#5A3327';
const K=[0,3.2,7.2,11.3,15.0,18.6,20.2],YER=975,HAT=392,TEN='#D9A079',D=1240;
const rr=(a,b,w,h,r,f,s,lw)=>{x.beginPath();x.roundRect(a,b,w,h,r);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw;x.stroke()}};
const met=(m,a,b,p,f,w=900,h='center')=>{x.font=F(w,p);x.fillStyle=f;x.textAlign=h;x.textBaseline='middle';x.fillText(m,a,b);x.textAlign='left';x.textBaseline='alphabetic'};
const grup=(a,b,r,s,f)=>{x.save();x.translate(a,b);x.rotate(r);x.scale(s,s);f();x.restore()};
const son_=(l,h,s)=>l>0?Math.exp(-l*s)*Math.sin(l*h):0;
const uzuv=(a,b,a1,l1,a2,l2,w,k)=>{const c1=a+Math.sin(a1)*l1,d1=b+Math.cos(a1)*l1,c2=c1+Math.sin(a2)*l2,d2=d1+Math.cos(a2)*l2;x.beginPath();x.moveTo(a,b);x.lineTo(c1,d1);x.lineTo(c2,d2);x.lineCap=x.lineJoin='round';x.lineWidth=w;x.strokeStyle=k;x.stroke();x.lineCap='butt';return[c2,d2]};
const isik=(a,b,r,k,g=.6)=>{const q=x.createRadialGradient(a,b,20,a,b,r);q.addColorStop(0,k);q.addColorStop(1,k.replace(/[\d.]+\)$/,'0)'));x.fillStyle=q;x.fillRect(a-r,b-r,2*r,2*r)};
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
function etiket(m,w,h,p,f=KREM,r=MER){rr(-w/2,-h/2,w,h,12,r);met(m,0,3,p,f)}
function zarf(cev,t){const w=330,h=196; // (0,0) ortası; paralar üstten çıkar. cev: 0 tutar, 1 soru işareti
 rr(-w/2,-h/2-6,w,h,12,'#D9B98A');
 [[-96,-104,-.22,1],[0,-122,.03,0],[92,-104,.24,1]].forEach(([a,b,r,k],i)=>grup(a,b+4*Math.sin(t*3+i*2),r+1.57+.03*Math.sin(t*4+i),1,()=>banknot(196,k)));
 po([[-w/2,-h/2+8],[0,h*.12],[w/2,-h/2+8],[w/2,h/2-10],[-w/2,h/2-10]],KREM);rr(-w/2,0,w,h/2,12,KREM);
 x.beginPath();x.moveTo(-w/2,-h/2+8);x.lineTo(0,h*.12);x.lineTo(w/2,-h/2+8);x.lineWidth=5;x.strokeStyle='#D9B98A';x.stroke();
 const k=eio(cev);x.save();x.translate(0,34);x.scale(1,Math.max(.03,Math.abs(Math.cos(k*3.1416))));if(k<.5)etiket('28.075 TL',270,84,52);else etiket('?',256,84,74,LAC,HAR);x.restore()}
// ---------- yapraklı pano: üst yarısı düşerek yeni güne döner
function pano(px,py,w,h,eski,yeni,k){const y2=(f,ust)=>{x.save();x.beginPath();x.rect(-w/2,ust?-h/2:0,w,h/2);x.clip();f();x.restore()};x.save();x.translate(px,py);
 y2(yeni,1);y2(k<1?eski:yeni,0);if(k<1){const a=ei(k)*0+k*k*(3-2*k);x.save();if(a<.5){x.scale(1,Math.max(.02,Math.cos(a*3.1416)));y2(eski,1);x.globalAlpha=a*.7;di(-w/2,-h/2,w,h/2,LAC)}else{x.scale(1,Math.max(.02,-Math.cos(a*3.1416)));y2(yeni,0);x.globalAlpha=(1-a)*.7;di(-w/2,0,w,h/2,LAC)}x.restore()}
 di(-w/2,-3,w,6,LAC);for(const s of[-1,1])rr(s*(w/2-10)-7,-20,14,40,5,'#8C6B57');x.restore()}
const gun=(n,ay,w,h,yil)=>()=>{const kir=ay=='OCAK';rr(-w/2,-h/2,w,h,16,kir?MER:KREM);const c=kir?KREM:LAC;met(''+n,0,yil?-h*.17:-h*.09,yil?h*.6:h*.68,c);met(yil?ay+' '+yil:ay,0,h*.335,yil?h*.175:h*.2,kir?KREM:MER)};
const GEC=[.32,.6,.84,1.05,1.23,1.39,1.53,1.67,1.81,2.12];
// ---------- kamera ve zarfın yolu
let CX=0,T_=0;
const gec=(t,k)=>eio((t-(k-.42))/.98);
const EL=[404,764],AS=[0,584];
const ZX=egri([[2.42,EL[0]],[2.62,EL[0]-26],[3.75,1780],[6.72,1780],[6.95,1758],[7.75,4260],[14.55,4260],[15.75,D*4+404]]);
const ZY=egri([[2.36,EL[1]],[2.46,EL[1]+14],[2.8,584],[16.75,584],[17.35,EL[1]]]);
const zarfYer=t=>[ZX(t),ZY(t)+(t<2.4||t>17.4?3*Math.sin(t*3.2):0)];
function hat(t){ciz(CX-20,HAT,CX+1100,HAT,7,LAC)}
function arabali(t){const[a,b]=zarfYer(t),v=ZX(t)-ZX(t-.1),r=cl(v*.0022,-.42,.42)+.16*son_(t-3.7,8,1.9)+.10*son_(t-15.7,8,2)+.05*son_(t-17.35,9,3);
 const tut=t>2.36&&t<17.45,ax=t<2.4?mix(-260,EL[0],eo((t-1.35)/.75)):t>17.45?a+1100*ei((t-17.6)/1.1):a;
 const ip=t<2.36?mix(60,b-HAT-118,eio((t-1.95)/.38)):t>17.45?mix(b-HAT-118,60,eio((t-17.45)/.3)):b-HAT-118;
 if(t>1.3||t>17.4){x.save();x.translate(ax,HAT);x.rotate(tut?-r:0);ciz(0,10,0,ip,6,KOY);rr(-34,ip-10,68,20,8,MER);for(const s of[-1,1])ciz(s*28,ip,s*22,ip+26,9,MER);x.restore();rr(ax-52,HAT-6,104,26,10,MER);for(const s of[-30,30]){da(ax+s,HAT-6,15,LAC);da(ax+s,HAT-6,6,HAR)}}
 x.save();if(tut){x.translate(a,HAT);x.rotate(-r);x.translate(0,b-HAT)}else x.translate(a,b);zarf((t-2.5)/.42,t);x.restore()}
// ---------- arka planlar
function gok(){const g=x.createLinearGradient(0,330,0,YER);g.addColorStop(0,'#F0AC3C');g.addColorStop(1,'#FCE3AE');x.fillStyle=g;x.fillRect(-400,0,2000,PAN);da(560+CX*.8,640,250,'rgba(255,246,227,.55)');
 for(let i=0;i<11;i++){const a=i*170-120+CX*.5,h=130+rnd(i*7+2)*150;di(a,YER-h,150,h,i%2?'#E39A3A':'#EBAA4C');if(i%3==0)di(a+100,YER-h-70,26,80,'#E39A3A')}
 for(let i=0;i<3;i++)for(let q=0;q<4;q++){const u=(T_*.22+q/4)%1;x.globalAlpha=.5*(1-u);da(i*510-120+113+CX*.5+u*70,YER-300-u*110,14+26*u,KREM)}x.globalAlpha=1}
function yer_(a,w,k,k2){di(a,YER,w,90,k);di(a,YER,w,10,k2)}
const direk=(a)=>{di(a-26,0,52,YER+80,LAC);di(a+12,0,6,YER+80,KOY)};
function meydan(t){gok();yer_(-400,1700,'#8A4B2E','#C98A52');
 di(560,640,460,YER-640,MER);for(let r=0;r<8;r++)for(let q=0;q<6;q++)if(rnd(r*9+q)>.45)rr(572+q*76+(r%2)*24,656+r*40,50,20,3,'#A92B23');rr(700,790,180,YER-790,8,LAC);rr(714,804,152,YER-804,4,'#F7CF7A');
 rr(560,424,460,252,22,LAC);let i=0;while(i<10&&t>=GEC[i])i++;const c=n=>gun(n>31?1:n,n>31?'OCAK':'ARALIK',412,212);const e=i?i-1:0,k=i?(t-GEC[e])/(e==9?.26:.12):1;pano(790,550,412,212,c(22+e),c(i?23+e:22),cl(k))}
function ofis(t){const l=t-K[1],a=1240;di(a,0,D,YER,'#F2DDB6');for(let i=0;i<9;i++)di(a+40+i*140,0,60,YER,'#EFD5A7');isik(1780,560,520,'rgba(255,250,232,.9)');di(a,YER-150,D,150,'#C98A52');yer_(a,D,'#7A4128','#A9643C');
 // konuşanlar
 const R=[['#7C3B4E',0,1],[TUR,1,1],['#4B5E8A',0,-1],['#8A6A2B',1,-1]],XX=[-395,-225,225,395];
 for(let i=0;i<4;i++){const s=Math.max(0,Math.sin(l*2.3-i*1.55)),g=.10*Math.sin(l*3+i);kisi(1780+XX[i],985-6*s,1.42,{yon:R[i][2],ust:R[i][0],uzunsac:R[i][1],sac:['#2B1A18','#5A3420','#8D8078','#2B1A18'][i],kravat:R[i][1]?0:HAR,egim:.05+.07*s,on:[mix(.9,1.5,s)+g*.5,mix(1.35,2.35,s)+g],ar:[.7,1.45]})}
 // konuşma baloncukları
 for(const[u,b0,s,m]of[[-400,.75,1,'₺'],[400,1.75,-1,'₺']]){const e=asma((l-b0)/.32,1.1)*(1-eio((l-b0-2.1)/.25));if(e>.01)grup(1780+u,590,.04*Math.sin(l*4),e,()=>{po([[-16*s,38],[16*s,38],[4*s,76]],KREM);rr(-66,-52,132,96,30,KREM);met(m,0,-2,68,MER)})}
 // masa
 rr(1290,800,980,40,20,'#A9643C');rr(1330,836,900,YER-836,10,'#8A4B2E');for(const u of[-330,-120,160,330])grup(1780+u,803,.03,1,()=>po([[-38,-3],[34,-3],[46,6],[-50,6]],KREM));
 const e=eio((l-.95)/.4),v=.12*son_(l-1.35,14,5);for(let i=0;i<2;i++){const cx=1430+i*122;da(cx,905,48,KREM);met((i+1)+'.',cx+2,908,52,KOY)}
 const w=mix(96,430,e);rr(1626,857-10*v,w,96,48,e>.02?MER:KREM);met('3.',1680,908,54,e>.4?KREM:KOY);if(e>.55){x.globalAlpha=eo((e-.55)/.4);met('TOPLANTI',1890,908,50,KREM);x.globalAlpha=1}}
function yigin(n,l){for(let i=0;i<n;i++){const y=YER-20-i*19,yeni=i>=15,e=yeni?asma((l-1.95-(i-15)*.16)/.24,1):1;if(e<=0)continue;const dy=yeni?-150*(1-e):0,s=(rnd(i)-.5)*12;rr(3236+s,y+dy,212,17,4,yeni?HAR:'#4E9A7C');di(3318+s,y+dy,46,17,yeni?KREM:'#CFE6D6')}}
function bordro(t){const l=t-K[2],a=2480;di(a,0,D,YER,'#D9743A');di(a,0,D,YER,'rgba(255,220,150,.18)');isik(2960,640,560,'rgba(255,214,130,.75)');for(let i=0;i<3;i++)di(a,470+i*170,D,5,'#C2622D');yer_(a,D,'#6B2F22','#9A4A30');
 // yazıcıdan çıkan bordro (kademeli)
 const u=cl((l-.05)/1.35),c=(Math.floor(u*7)+eio((u*7)%1))/7,H_=458,y=884-H_*Math.min(1,c)+1.5*Math.sin(l*60)*(u<1&&u>0?1:0);x.save();x.beginPath();x.rect(2560,350,660,534);x.clip();
 x.save();x.translate(2884,y);po([[-282,0],...Array.from({length:23},(_,i)=>[-282+i*564/22,i%2?10:0]),[282,0],[282,H_+40],[-282,H_+40]],KREM);
 met('MAAŞ BORDROSU',-246,58,42,LAC,900,'left');met('2026',246,58,42,MER,900,'right');di(-246,92,492,5,LAC);
 met('Brüt',-246,150,44,KOY,700,'left');met('33.030 TL',246,150,56,LAC,900,'right');for(let i=0;i<20;i++)di(-246+i*25,196,14,4,'#D9B98A');
 met('Net asgari ücret',-246,240,44,KOY,700,'left');const z=eio((l-1.35)/.4);x.save();x.translate(-262,274);x.fillStyle=HAR;x.fillRect(0,0,524*z,112);x.restore();met('28.075,50 TL',0,334,82,LAC);x.restore();x.restore();
 rr(2566,862,636,YER-862,20,LAC);rr(2594,878,580,14,7,'#120907');rr(2600,916,120,26,13,MER);for(let i=0;i<3;i++)da(3080+i*34,930,9,(u<1&&Math.floor(l*8+i)%3==0)?HAR:'#8C6B57');
 yigin(19,l);const e=asma((l-2.62)/.32,1.1);if(e>0)grup(3342,556,.05*son_(l-2.7,11,3),e,()=>{po([[-16,34],[16,34],[0,56]],MER);rr(-104,-52,208,90,18,MER);met('%27 artış',0,-5,42,KREM)})}
function tiyatro(t){const l=t-K[3],a=3720;di(a,0,D,YER,'#4A241D');for(let i=0;i<8;i++)di(a+i*160,0,80,YER,'#522A21');yer_(a,D,'#24120E','#7A4128');const m=4330;
 di(m-330,440,660,YER-440,'#6B2F22');const ac=eio((l-1.12)/.6)-.0,sp=ac;x.save();x.beginPath();x.rect(m-330,440,660,YER-440);x.clip();isik(m,680,430,`rgba(255,226,150,${.25+.65*sp})`);
 // karolar
 rr(m-292,560,584,230,24,LAC);for(let i=0;i<3;i++){const dur_=2.05+i*.22,L=Math.min(l,dur_),n=L*9+i*.37,j=Math.floor(n),S=['₺','?','TL','?','₺'],kar=q=>()=>{const y=q=='son';rr(-84,-92,168,184,14,y?HAR:KREM);met(y?'?':q,0,6,y?150:q=='TL'?84:118,y?LAC:KOY)};
  const son=l>=dur_,k=son?cl((l-dur_)/.2):n-j;pano(m-186+i*186,675,168,184,kar(S[j%5]),son?kar('son'):kar(S[(j+1)%5]),k)}
 di(m-330,YER-120,660,120,'#8A4B2E');di(m-330,YER-120,660,10,'#C98A52');
 for(const s of[-1,1]){const w=mix(340,74,ac)+10*son_(l-1.7,10,3);x.save();x.translate(m+s*330,440);x.scale(-s,1);const N=6;for(let q=0;q<N;q++)di(q*w/N,0,w/N+1,YER-440-12+6*Math.sin(l*4+q),q%2?'#A92B23':MER);x.restore()}x.restore();
 rr(m-366,398,732,70,14,LAC);for(let i=0;i<9;i++)da(m-320+i*80,433,11,(Math.floor(l*3)+i)%2?HAR:'#8C6B57');for(const s of[-1,1])rr(m+s*348-18,440,36,YER-440,6,LAC);
 // ip ve işçi
 const cek=eio((l-.86)/.3)*(1-eio((l-1.5)/.5)),gel=eo((l+.35)/1.0),sil=eio((l-2.5)/.22)*(1-eio((l-3.5)/.2)),uz=eio((l-.42)/.32)*(1-eio((l-1.6)/.35)),ix=3912;ciz(ix,HAT,ix,640+70*cek,6,HAR);da(ix,650+70*cek,15,HAR);
 kisi(mix(3640,3856,gel),YER+8,1.42,isci({faz:l*11,adim:.8*(1-eio((l-.3)/.3)),cok:.42*cek,omuz:sil,on:[mix(mix(.15,2.35,uz)-.55*cek,.75,sil),mix(mix(.4,2.75,uz)-.5*cek,2.0,sil)],ar:[mix(mix(-.15,2.1,uz)-.55*cek,-.75,sil),mix(mix(.1,2.6,uz)-.5*cek,-2.0,sil)]}));}
function gece(t){const l=t-K[4],a=4960,B=5760;const g=x.createLinearGradient(0,330,0,YER);g.addColorStop(0,'#33203F');g.addColorStop(1,'#A4503F');x.fillStyle=g;x.fillRect(a,0,1500,PAN);
 for(let i=0;i<9;i++){const h=150+rnd(i*5+1)*190,q=a+i*165;di(q,YER-h,150,h,i%2?'#4A2A3E':'#573041');rr(q-4,YER-h-10,158,16,8,KREM);for(let r=0;r<4;r++)for(let c_=0;c_<3;c_++)if(YER-h+34+r*46<YER-40)di(q+22+c_*42,YER-h+30+r*46,22,24,rnd(i*31+r*5+c_)>.45?HAR:'#3A2233')}
 isik(B,560,430,'rgba(255,205,110,.5)');yer_(a,1500,KREM,'#FFFFFF');for(const s of[-140,140])di(B+s-11,680,22,YER-680,LAC);
 rr(B-238,414,476,306,22,LAC);rr(B-246,402,492,20,10,KREM);const k=cl((l-1.18)/.34);pano(B,567,428,262,gun(31,'ARALIK',428,262,2026),gun(l<1.18?31:1,l<1.18?'ARALIK':'OCAK',428,262,l<1.18?2026:2027),l<1.18?1:k);
 // 1 Ocak anında kısa kıvılcım
 const p=l-1.5;if(p>0&&p<.7)for(let i=0;i<14;i++){const q=i*.449,r=170+170*eo(p/.7);x.globalAlpha=1-p/.7;ciz(B+Math.cos(q)*(r+50),567+Math.sin(q)*r*.8,B+Math.cos(q)*(r+82),567+Math.sin(q)*(r+32)*.8,8,i%2?HAR:KREM)}x.globalAlpha=1}
const kar=(t)=>{if(CX<3800)return;for(let i=0;i<46;i++){const y=(rnd(i)*760+t*(60+70*rnd(i+50)))%760+330,u=4960+(rnd(i*3)*1130+30*Math.sin(t*1.3+i))%1130;da(u,y,3+5*rnd(i*7),'rgba(255,250,240,.9)')}};
function sahne(t){T_=t;CX=D*(gec(t,K[1])+gec(t,K[2])+gec(t,K[3])+gec(t,K[4]))+8*Math.sin(t*.6);x.save();x.translate(-CX,0);const g=i=>Math.abs(CX-D*i)<D+30;
 if(g(0))meydan(t);if(g(1))ofis(t);if(g(2))bordro(t);if(g(3))tiyatro(t);if(g(4))gece(t);for(let i=1;i<5;i++)direk(D*i);
 if(t<7.7&&CX<2600||CX>3750)hat(t);
 // işçi: zarfı tutar, kanca alınca uzanır; sonda geri alır
 if(g(0)){const u=eio((t-2.42)/.22),z=52*Math.max(0,1-((t-2.78)/.22)**2),b=eio((t-1.7)/.3)*(1-u);kisi(188+34*u,YER+8-z,1.55,isci({egim:.03+.12*u-.05*b,cok:.05+.25*eio((t-2.3)/.14)*(1-eio((t-2.5)/.1)),on:[mix(1.05,2.3,u),mix(1.5,2.6,u)],ar:[mix(.85,2.0,u),mix(1.35,2.4,u)]}))}
 if(g(4)){const u=eio((t-16.55)/.45),v=eio((t-17.2)/.25),h=t>17.5?Math.abs(Math.sin((t-17.5)*5.2))*12*(1-cl((t-18.3)/.6)):0;kisi(D*4+188,YER+14-h,1.55,isci({atki:MER,on:[mix(mix(.2,1.75,u),1.05,v),mix(mix(.5,2.1,u),1.5,v)],ar:[mix(mix(-.1,1.5,u),.85,v),mix(mix(.15,1.9,u),1.35,v)],cok:.05+.2*son_(t-17.3,9,5)}))}
 if((t<8&&CX<2520)||(CX>3760&&t>14.5&&ZX(t)>4900)){x.save();if(t>8){x.beginPath();x.rect(4960,0,1400,PAN);x.clip()}else if(t>5){x.beginPath();x.rect(0,0,2480,PAN);x.clip()}arabali(t);x.restore()}
 kar(t);x.restore()}
var SAHNE={kategori:'EKONOMİ',kaynak:'AA',kes:K,ciz:sahne,
 yazi:[{b:"Asgari ücretliysen 1  Ocak'ta maaşın değişiyor.",p:70,v:['maaşın','değişiyor.']},
 {b:'Asgari ücret için bugün 3. toplantı yapıldı',v:['3. toplantı'],a:'Asgari Ücret Tespit Komisyonu, 2027 yılında geçerli olacak ücreti görüşüyor.'},
 {b:'Şu an net asgari ücret 28 bin 75 lira',v:['28 bin 75 lira'],a:'Brüt tutar 33 bin 30 lira. 2026 için artış oranı yüzde 27 olmuştu.'},
 {b:'Yeni rakam henüz açıklanmadı',v:['henüz açıklanmadı'],a:"Komisyon üçüncü kez toplandı, 2027'nin tutarı daha belli değil."},
 {b:"Yeni ücret 1 Ocak 2027'de başlıyor",v:['1','Ocak',"2027'de"],a:'Belirlenecek tutar, yılın ilk gününden itibaren geçerli olacak.'}],
 kapanis(l){const e=asma((l-.3)/.4,.7),h=Math.abs(Math.sin(l*5))*18*(1-cl((l-.9)/.4));T_=l;x.save();x.translate(800,1440+560*(1-e)-h);kisi(0,0,1.15,isci({yelek:HAR,on:[2.3,2.8],ar:[-2.3,-2.8]}));x.save();x.translate(4,-318);x.rotate(.04*Math.sin(l*6));x.scale(.72,.72);zarf(1,l+3);x.restore();x.restore()}};
