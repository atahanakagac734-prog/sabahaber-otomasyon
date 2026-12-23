// Sahte yılbaşı ilanı (23 Aralık 2026): karton otel dekoru. Birim piksel, y aşağı. Duraklar 1200 px arayla.
LAC='#123B36';MER='#D2354A';HAR='#F4BE4B';TUR='#3E8E7E';KREM='#FFF4E0';
const G=950,TEN='#E8B48C',KAR='#C99A66',MUR='#1C2F3A';
const rr=(a,b,w,h,r,f)=>{x.beginPath();x.roundRect(a,b,w,h,r);x.fillStyle=f;x.fill()};
const yz=(m,a,b,p,f,w=900,al='center')=>{x.font=F(w,p);x.fillStyle=f;x.textAlign=al;x.textBaseline='middle';x.fillText(m,a,b);x.textAlign='left';x.textBaseline='alphabetic'};
const ic=(a,b,r,sx,sy,f)=>{x.save();x.translate(a,b);x.rotate(r);x.scale(sx,sy);f();x.restore()};
const KG=[[3.42,4.25],[6.95,7.7],[11.15,11.95],[15.65,16.45]];
const kam=t=>KG.reduce((s,[a,b])=>s+1200*eio((t-a)/(b-a)),0);
const onayla=(a,b,r,e)=>{if(e<=0)return;ic(a,b,0,e,e,()=>{da(0,0,r,TUR);x.lineCap=x.lineJoin='round';x.strokeStyle=KREM;x.lineWidth=r*.28;x.beginPath();x.moveTo(-r*.45,0);x.lineTo(-r*.1,r*.36);x.lineTo(r*.48,-r*.36);x.stroke();x.lineCap='butt';x.lineJoin='miter'})};
// otel cephesi: orijin alt orta. karton: kenarı görünen dekor
function otel(t,karton){const w=300,h=430;if(karton)rr(-w/2-9,-h-9,w+18,h+9,6,KAR);
 rr(-w/2,-h,w,h,4,TUR);di(-w/2,-h,w,26,LAC);di(w/2-34,-h+26,34,h-26,'rgba(18,59,54,.22)');
 rr(-92,-h+42,184,62,10,MER);yz('OTEL',0,-h+75,46,KREM);
 for(let j=0;j<3;j++)for(let i=0;i<4;i++){const a=-126+i*66,b=-h+124+j*66;rr(a,b,50,48,[22,22,3,3],(i*3+j*5)%4?HAR:'#FFE3A0');di(a+23,b,4,48,TUR)}
 x.strokeStyle=LAC;x.lineWidth=4;x.beginPath();x.moveTo(-w/2,-h+28);for(let i=0;i<4;i++)x.quadraticCurveTo(-w/2+i*75+37,-h+58,-w/2+(i+1)*75,-h+28);x.stroke();
 for(let i=0;i<12;i++){const u=(i+.5)/12,q=(u*4)%1;x.globalAlpha=.6+.4*Math.sin(t*5+i*2);da(-w/2+u*w,-h+30+60*q*(1-q)+4,7,[MER,HAR,KREM][i%3])}x.globalAlpha=1;
 rr(-42,-96,84,96,[42,42,0,0],'#8A4A2C');di(-2,-90,4,90,'#5F2F1B');da(-11,-42,4,HAR);da(11,-42,4,HAR);for(let i=0;i<6;i++)po([[-66+i*22,-112],[-44+i*22,-112],[-44+i*22,-88],[-55+i*22,-80],[-66+i*22,-88]],i%2?KREM:MER);
 for(const s of[-1,1])po([[s*96-26,0],[s*96+26,0],[s*96,-78]],'#1F6A55')}
// yüzsüz figür: orijin ayak. y: yön (1 sağ). el: [x,y] uzanan elin yeri. maske: kapkaççı görünümü
function kisi(t,o){const kos=o.kos||0,z=Math.abs(Math.sin(t*17))*16*kos,sw=Math.sin(t*17)*34*kos,cf=o.renk||MUR;x.save();x.scale(o.y||1,1);x.translate(0,-z);x.lineCap='round';
 ciz(-16,-92,-18+sw,-6,22,'#0F1D25');ciz(16,-92,18-sw,-6,22,'#0F1D25');ciz(-18+sw,-5,0+sw,-5,18,'#0F1D25');ciz(18-sw,-5,36-sw,-5,18,'#0F1D25');
 x.translate(0,-88);x.rotate(.16*kos);x.translate(0,88);
 ciz(-34,-190,-48-sw*.6,-120,24,cf);x.beginPath();x.moveTo(-50,-78);x.quadraticCurveTo(-52,-222,0,-224);x.quadraticCurveTo(52,-222,50,-78);x.closePath();x.fillStyle=cf;x.fill();
 if(o.maske){di(-3,-215,6,137,'rgba(255,255,255,.14)');rr(-40,-226,80,26,13,MER)}else rr(-34,-226,68,20,10,HAR);
 da(0,-262,40,TEN);if(o.maske){x.save();x.beginPath();x.arc(0,-262,40,0,7);x.clip();di(-42,-276,84,27,'#0F1D25');x.restore();for(const s of[-6,20])x.beginPath(),x.ellipse(s+(o.bak||0),-262,8,o.sas?9:5,0,0,7),x.fillStyle=KREM,x.fill();
  x.beginPath();x.arc(0,-272,43,Math.PI,0);x.closePath();x.fillStyle=MER;x.fill();rr(-47,-280,94,17,8,'#A92438')}
 else{x.beginPath();x.arc(0,-268,42,Math.PI*.98,Math.PI*1.9);x.closePath();x.fillStyle=o.sac||'#5A3427';x.fill()}
 const e=o.el||[44,-120];ciz(30,-192,e[0],e[1],24,cf);da(e[0],e[1],14,TEN);if(o.tel)ic(e[0]+6,e[1]-22,.08,1,1,()=>{rr(-15,-30,30,58,6,'#0B1519');rr(-11,-25,22,46,3,'#BFE3DD')});x.lineCap='butt';x.restore()}
function zarf(s=1){x.save();x.scale(s,s);for(let i=0;i<2;i++)ic(-20+i*34,-74,-.08+i*.13,1,1,()=>{rr(-62,-36,124,80,6,i?'#6FB08A':'#4F9672');da(0,-4,20,KREM);yz('₺',0,-3,28,LAC)});rr(-115,-66,230,140,10,KREM);po([[-113,-62],[113,-62],[0,14]],'#F0D9B2');rr(-84,20,168,40,8,MER);yz('KAPORA',0,41,31,KREM);x.restore()}
function cam(u,s,b=G){ic(u,b,0,s,s,()=>{di(-9,-30,18,34,'#6B4A34');for(let i=0;i<3;i++){po([[-74+i*16,-26-i*56],[74-i*16,-26-i*56],[0,-136-i*52]],i%2?'#2B7A63':'#1F6A55');po([[-20+i*3,-106-i*52],[20-i*3,-106-i*52],[0,-136-i*52]],KREM)}})}
function sokak(t,K){const g=x.createLinearGradient(0,350,0,G);g.addColorStop(0,'#8FCFC9');g.addColorStop(1,'#FCE0CC');x.fillStyle=g;x.fillRect(-60,-60,W+120,1160);
 da(800-K*.04,520,64,'#FFF3D0');
 for(let i=0;i<16;i++){const w=150+rnd(i)*70,h=150+rnd(i*3)*190,a=i*195-K*.35-60;if(a<-300||a>W+80)continue;rr(a,G-h,w,h+10,4,i%2?'#A9CFC6':'#EFC3B4');di(a-6,G-h-12,w+12,16,'#FFFDF6');for(let j=0;j<6;j++)di(a+24+(j%3)*42,G-h+34+(j/3|0)*56,20,28,'rgba(255,244,224,.75)')}
 x.fillStyle='#FFFBF2';x.beginPath();x.moveTo(-60,1100);for(let i=0;i<=30;i++){const a=-60+i*40;x.lineTo(a,G-6-8*Math.sin((a+K)*.006))}x.lineTo(W+60,1100);x.fill();di(-60,G+34,W+120,70,'#DDEBE4')}
function kar(t,K,on){for(let i=0;i<34;i++){const v=60+70*rnd(i*3);x.globalAlpha=.9;da(((rnd(i)*1300+Math.sin(t+i)*30-K*.7)%1300+1300)%1300-100,(rnd(i*7)*700+t*v)%700+345,3+5*rnd(i*5),'#FFFFFF')}x.globalAlpha=1}
// ---------- duraklar
const devir=egri([[1.55,0],[2.0,.07],[2.75,.33],[3.2,.12]]);
function d1(t){const ti=t>1.15&&t<1.75?Math.sin(t*46)*.012:0;const f=t<2.75?1:1-.9*ei((t-2.75)/.42)+.07*Math.exp(-(t-3.17)*9)*Math.max(0,Math.sin((t-3.17)*22))*(t>3.17);
 cam(120,1.15);
 if(t<4.3){const k=eio((t-3.5)/.78);ic(mix(458,1965,k),G,0,1,1,()=>kisi(t,{maske:1,kos:k>0&&k<1?1:0,sas:t>2.3&&t<3.6,el:t<3.45?[56,-168]:[60,-150],tel:1,bak:t<3.4?-4:0}))}
 if(t<3.2){x.lineCap='round';ciz(640,G,600,G-260*f,14,'#9A6E43');x.lineCap='butt'}
 ic(690,G+(t>2.75?20*ei((t-2.75)/.42):0),0,1,f,()=>{x.rotate(devir(t)+ti);x.translate(-150,0);otel(t,1)});
 if(t>3.15&&t<3.9)for(let i=0;i<14;i++){const q=t-3.15,s=i%2?1:-1;da(540+s*(90+rnd(i)*120+230*eo(q/.6)),G+10-rnd(i*3)*70*eo(q/.4),26*(1-ei(q/.75))*(.5+rnd(i*5)),'#FFFFFF')}}
const kart=(t)=>{rr(-100,-122,200,244,10,'#FFFFFF');rr(-88,-110,176,186,4,'#8FCFC9');ic(0,76,0,.4,.4,()=>otel(t));rr(-60,88,120,18,6,'#C9D8D2')};
function d2(t){if(t<3.4||t>7.8)return;const q=t-4.72;cam(1330,1.1);ic(1575,G,0,1.12,1.12,()=>otel(t));
 if(t>4.25)ic(1965,G,0,1,1,()=>kisi(t,{y:-1,maske:1,tel:1,el:[mix(60,86,eo((t-4.25)/.25)),mix(-150,-214,asma((t-4.25)/.3))]}));
 if(q>-.12&&q<.35){const a=q<0?1+q/.12:1-ei(q/.35);x.globalAlpha=.75*a;po([[1868,722],[1370,440],[1370,970]],'#FFFFFF');x.globalAlpha=a;for(let i=0;i<8;i++)ic(1868,722,i*.785,1,1,()=>po([[-9,0],[9,0],[0,-95*a]],HAR));x.globalAlpha=1}
 const e=asma((t-5.0)/.4,.9);if(e>0){const y=eio((t-5.0)/.45);ic(mix(1868,2112,y),mix(722,498,y),.09+.03*Math.sin(t*2.5),e,e,()=>kart(t))}
 for(let i=0;i<3;i++){const s=5.55+i*.36,p=eio((t-s)/1.0);if(p<=0||p>=1)continue;const g=cl((t-s)/.2);ic(mix(2060,1190,p),540-Math.sin(p*3.14)*70+i*100*p-10,-.12+.2*Math.sin(t*5+i),g,g,()=>{if(i%2){rr(-92,-56,184,112,26,MER);po([[40,50],[80,50],[84,92]],MER);for(let j=0;j<3;j++)da(-44+j*44,0,12,KREM)}else{rr(-92,-58,184,116,8,KREM);x.lineWidth=7;x.strokeStyle=TUR;x.strokeRect(-86,-52,172,104);x.beginPath();x.moveTo(-86,-50);x.lineTo(0,18);x.lineTo(86,-50);x.stroke()}})}}
function d3(t){if(t<6.9||t>12)return;const D=9.0,q=t-D;
 cam(2520,.95);const u=t<D+.06?mix(2230,2745,Math.pow(cl((t-7.5)/1.56),1.25)):2745-46*eo((q-.06)/.3)*(1-.35*eio((q-.5)/.6));
 rr(2160,872,970,30,15,LAC);for(let i=0;i<11;i++)da(2190+i*88,888,9,HAR);for(const a of[2260,2500,2740])di(a,900,22,60,LAC);
 const uz=t<D?eo((t-8.1)/.6):1-eo((q-.02)/.22)*.75;ic(3270,G-26,0,1.12,1.12,()=>kisi(t,{y:-1,maske:1,sas:q>0&&q<1.2,bak:Math.sin(t*3)*3,el:[mix(60,205,uz),mix(-130,-172,uz)]}));
 rr(3095,826,350,150,10,KAR);di(3095,826,350,18,'#A97B4B');rr(3112,858,316,84,10,KREM);yz('KİŞİSEL HESAP',3270,901,38,LAC);
 ic(u,802,t>D?-.10*Math.exp(-q*4)*Math.cos(q*14):.03*Math.sin(t*9),1,1,()=>zarf());
 const by=t<D-.35?-420:t<D?-420+420*ei((t-D+.35)/.35):-26*Math.exp(-q*6)*Math.abs(Math.sin(q*13));
 if(by>-419){x.save();x.translate(2905,by);x.save();x.beginPath();x.roundRect(-28,430,56,450,10);x.clip();di(-28,430,56,450,KREM);for(let i=0;i<9;i++)po([[-28,440+i*66],[28,400+i*66],[28,433+i*66],[-28,473+i*66]],MER);x.restore();x.restore()}
 const e=asma((q-.12)/.32);if(e>0)ic(2905,520,0,e,e,()=>{da(0,0,92,KREM);da(0,0,80,MER);yz('!',0,6,124,KREM)});
 if(q>0&&q<.45)for(let i=0;i<8;i++){const a=2.2+i*.27,r=70+110*eo(q/.4);x.lineCap='round';ciz(2870+Math.cos(a)*r,800+Math.sin(a)*r*.9,2870+Math.cos(a)*(r+34*(1-q/.45)),800+Math.sin(a)*(r+34*(1-q/.45))*.9,9*(1-q/.45),HAR);x.lineCap='butt'}}
function salon(t){di(3570,-60,1200,1140,'#8F2640');for(let i=0;i<15;i++)di(3570+i*80,-60,40,1140,'rgba(255,244,224,.05)');
 x.strokeStyle='#5E1428';x.lineWidth=5;x.beginPath();x.moveTo(3570,380);for(let i=0;i<4;i++)x.quadraticCurveTo(3720+i*300,470,3870+i*300,380);x.stroke();
 for(let i=0;i<24;i++){const u=i/24*4,p=u%1;const a=3570+u*300,b=380+180*p*(1-p);x.globalAlpha=.25;da(a,b+8,26,HAR);x.globalAlpha=.7+.3*Math.sin(t*3+i);da(a,b+8,10,HAR)}x.globalAlpha=1}
function d4(t){if(t<11.1||t>16.5)return;salon(t);const g=x.createRadialGradient(4140,650,40,4140,650,480);g.addColorStop(0,'rgba(255,214,130,.5)');g.addColorStop(1,'rgba(255,214,130,0)');x.fillStyle=g;x.fillRect(3600,340,1100,720);
 for(const s of[-1,1]){const a=4140+s*375;rr(a-15,730,30,140,5,KREM);rr(a-34,862,68,18,8,HAR);x.beginPath();x.ellipse(a+3*Math.sin(t*7+s),704,11,26+3*Math.sin(t*11+s),0,0,7);x.fillStyle=HAR;x.fill()}
 const e=asma((t-12.3)/.5,.6);if(e>0){ic(4140,850,0,mix(.5,1,cl(e)),e,()=>{rr(-275,-430,550,436,16,KREM);rr(-275,-430,550,14,7,HAR);
  ['Menü içeriği','Kişi başı ücret','Dahil hizmetler'].forEach((m,i)=>{const b=-338+i*122,k=eo((t-12.75-i*.5)/.3);x.globalAlpha=k;yz(m,-150+24*(1-k),b,52,LAC,800,'left');x.globalAlpha=1;x.lineWidth=5;x.strokeStyle='#CDBFA4';x.beginPath();x.arc(-208,b,33,0,7);x.stroke();if(i<2)di(-240,b+59,480,3,'#E8D9BB');onayla(-208,b,37,asma((t-13.0-i*.5)/.3))})})}
 const k=ei((t-12.2)/.5),h=t<12.2?8*eio((t-11.95)/.25):0;if(k<1)ic(4140+140*k,850+h*.6-560*k,.5*k,1+h*.004,1-h*.008,()=>{x.beginPath();x.arc(0,0,215,Math.PI,0);x.closePath();x.fillStyle='#D9DEDC';x.fill();x.beginPath();x.arc(0,0,215,Math.PI*1.62,0);x.lineTo(110,0);x.closePath();x.fillStyle='#B3BFBC';x.fill();x.lineCap='round';x.strokeStyle='#FFFFFF';x.lineWidth=16;x.beginPath();x.arc(0,0,170,Math.PI*1.12,Math.PI*1.36);x.stroke();x.lineCap='butt';da(0,-226,24,HAR);rr(-228,-16,456,20,10,'#8FA09C')});
 rr(3870,846,540,22,11,'#B3BFBC');rr(3680,868,920,230,14,KREM);for(let i=0;i<12;i++)po([[3690+i*76,890],[3750+i*76,890],[3720+i*76,935]],MER)}
function d5(t){if(t<15.6)return;di(4770,-60,1300,1140,'#E9B04E');di(4770,-60,16,1140,'#5E1428');for(let i=0;i<7;i++)ic(4870+i*190,-60,0,1,1,()=>po([[-60,0],[60,0],[0,1260]],'rgba(255,244,224,.16)'));di(4786,960,1300,140,'#A7573A');
 ic(4985,985,0,1.08,1.08,()=>kisi(t,{renk:TUR,el:t<17.1?[82,-190]:t>18.55?[84,mix(-150,-205,asma((t-18.55)/.4))]:[70,-150]}));
 ic(5690,930,0,1.08,1.08,()=>kisi(t,{y:-1,renk:LAC,sac:'#2E2A2A',el:t>17&&t<18.3?[84,-196]:[66,-150]}));
 rr(5500,800,420,300,8,'#7A3426');rr(5480,782,460,30,10,'#5E1428');ic(5800,782,0,1,1,()=>{x.beginPath();x.arc(0,0,36,Math.PI,0);x.fillStyle=KREM;x.fill();da(0,-40,8,LAC)});
 // koşullar kağıdı aşağı açılır
 const a=asma((t-16.5)/.55,.5);if(a>0){x.save();x.translate(5310,585);rr(-190,0,380,400*a,8,KREM);x.beginPath();x.rect(-190,0,380,400*a);x.clip();yz('KOŞULLAR',0,54,42,MER);di(-150,90,300,4,'#E3CFA8');
  ['İptal','İade'].forEach((m,i)=>{const b=160+i*96;yz(m,-50,b+2,58,LAC,800,'left');x.lineWidth=5;x.strokeStyle='#CDBFA4';x.beginPath();x.arc(-112,b,35,0,7);x.stroke();onayla(-112,b,39,asma((t-17.3-i*.4)/.3))});for(let i=0;i<2;i++)rr(-148,322+i*32,i?200:290,12,6,'#E3CFA8');x.restore();rr(5100,570,420,30,15,LAC)}
 // zarf gider, geri döner
 const yol=p=>[mix(5085,5575,p),705-245*Math.sin(Math.PI*mix(.08,.92,p))];const git=eio((t-16.55)/.65),don=eio((t-18.0)/.75);
 if(t>17.95){x.strokeStyle=MER;x.lineWidth=11;x.setLineDash([24,18]);x.beginPath();for(let i=0;i<=30;i++){const p=1-i/30*don,k=yol(p);i?x.lineTo(...k):x.moveTo(...k)}x.stroke();x.setLineDash([])}
 const p=t<17.5?git:1-don,[u,v]=yol(p);ic(u,v,(t<17.5?.2:-.2)*Math.sin(3.14*p),1,1,()=>zarf(.62))}
function telefon(t){if(t>3.35)return;const k=1+3.2*ei((t-2.72)/.6);x.save();x.translate(540,700);x.scale(k,k);x.rotate(-.05*(1-eo(t/.6)));x.translate(-540,-700);
 x.beginPath();x.rect(-900,-600,2880,2700);x.roundRect(272,384,536,900,34);x.fillStyle=HAR;x.fill('evenodd');
 for(let i=0;i<10;i++)for(const s of[0,1]){const a=s?870+(i%2)*110:60+(i%2)*110;x.globalAlpha=.5;ic(a,390+i*72,t*.5+i,1,1,()=>{for(let j=0;j<3;j++){x.rotate(1.047);di(-20,-3,40,6,KREM)}});x.globalAlpha=1}
 x.beginPath();x.roundRect(248,360,584,940,56);x.roundRect(272,384,536,900,34);x.fillStyle='#0F1D25';x.fill('evenodd');
 rr(296,404,488,74,18,MER);yz('Yılbaşı fırsatı',540,443,54,KREM);
 rr(330,966,420,92,24,MER);yz('Hemen ayırt',540,1004,44,KREM);
 const b=eio((t-.5)/1.3)*(1-.5*eio((t-2.0)/.4));x.lineCap='round';const px=mix(960,720,b),py=mix(1130,985,b);ciz(px+230,py+190,px,py,92,'#C98F68');ciz(px+226,py+186,px,py,78,TEN);ciz(px-12,py-12,px+4,py+4,44,'#F6D3B8');x.lineCap='butt';x.restore()}
function sahne(t){const K=kam(t);const g=[0,4.25,7.7,11.95,16.45,21].findIndex(v=>v>t),l=t-[0,4.25,7.7,11.95,16.45][Math.max(0,g-1)],z=1+.035*eio(cl(l/3.4))*(1-(KG[g-1]?eio((t-KG[g-1][0]+.3)/.6):0));
 x.save();x.translate(540,760);x.scale(z,z);x.translate(-540,-760);sokak(t,K);x.save();x.translate(-K,0);d2(t);if(t<4.6)d1(t);d3(t);d4(t);d5(t);x.restore();if(t<12)kar(t,K);x.restore();telefon(t)}
var SAHNE={kategori:'YAŞAM',kaynak:'AA',kes:[0,2.75,7.1,11.3,15.8,20.2,21.75],ciz:sahne,
 yazi:[{b:'Gördüğün yılbaşı ilanı sahte olabilir.',p:87,v:['sahte']},
 {b:'Otelin adını ve fotoğrafını kopyalıyorlar',p:76,v:['kopyalıyorlar'],a:'Restoranlar da hedefte. Cazip teklif e-posta ya da kısa mesajla geliyor.'},
 {b:'Kişisel hesaba kapora isteniyorsa temkinli ol',p:76,v:['temkinli','ol'],a:'Rezervasyondan önce işletmenin güvenilir olup olmadığını araştır.'},
 {b:'Menüyü ve kişi başı ücreti önceden öğren',p:76,v:['önceden','öğren'],a:"Öneriler, Tüketici Hakları Derneği Genel Başkanı Ergün Kılıç'tan."},
 {b:'İptal ve iade koşullarını baştan sor',p:76,v:['baştan','sor'],a:'Fiyata hangi hizmetlerin dahil olduğunu da rezervasyondan önce sor.'}],
 kapanis(l){ic(800,1385,.14+.03*Math.sin(l*5)*Math.exp(-l*2),1.0,1.0,()=>otel(l+3,1))}};
