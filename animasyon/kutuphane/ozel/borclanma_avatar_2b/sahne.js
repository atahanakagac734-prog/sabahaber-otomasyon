// Askerlik ve doğum borçlanması 1 Ocak'ta pahalanıyor (26 Aralık 2026), avatarlı bölünmüş ekranın üst yarısı.
// Asker uçan 31 Aralık yaprağının peşinde; sonra jeton ve banknot yığınları büyür. Bütün olaylar kelimeye bağlı: kb('s1',4) = "kaçırma".
LAC='#113C3E';KREM='#FFF7E4';MER='#E2452F';HAR='#FFC83D';TUR='#1E9A7C';MASA='#6E4033';
KIYAFET.bordo=['#8A2F42','#631F30','#AD4A5C','#FFC83D'];
const YR=842,SA=1200,Fc=FIGUR.ciz,Fg=FIGUR.gec,GOL='rgba(6,34,36,.30)',KOYU='#0C2C2E';
const G=[0,2,3,4,5,6,7].map((n,i)=>i?kb('s'+n,0)-.36:0),KAC=kb('s1',4);
const kam=t=>G.slice(1).reduce((a,g)=>a+eio((t-g)/.6),0);
const gir=(t,a,d=.3,m=.9)=>asma((t-a+.04)/d,m);
const baslik=(m,p,e,f=KREM,y=451,a=540,en=960)=>{if(e<=0)return;grup(a,y,0,e,()=>{x.letterSpacing='-2px';x.font=F(900,p);const w=x.measureText(m).width;if(w>en)p*=en/w;x.lineJoin='round';x.font=F(900,p);x.textAlign='center';x.textBaseline='middle';x.lineWidth=20;x.strokeStyle=KOYU;x.strokeText(m,0,0);met(m,0,0,p,f);x.letterSpacing='0px'})};
const levha=(m,a,y,p,e,f=LAC,k=KREM)=>{if(e<=0)return;grup(a,y,0,e,()=>{x.font=F(900,p);const w=x.measureText(m).width+p*.8;rr(-w/2+5,-p*.7+6,w,p*1.4,12,GOL);rr(-w/2,-p*.7,w,p*1.4,12,f);met(m,0,p*.06,p,k)})};
// ---------- eşyalar: takvim yaprağı (üst orta 0,0; 300x330), banknot, jeton, belge
function yaprak(o){const k=o.k||MER;rr(-141,12,300,330,24,GOL);rr(-150,0,300,330,24,'#fff');rr(-150,0,300,80,[24,24,0,0],k);di(-150,72,300,8,rk(k,'#2A1020',.35));
 for(const u of[-84,84]){da(u,18,11,'#3A1520');rr(u-6,-20,12,42,6,'#E8EDE6')}
 met(o.ay,0,46,50,KREM);met(o.g,0,166,184,k);rr(-128,256,256,58,16,HAR);met(o.ad,0,287,o.ad.length>8?38:48,LAC)
 const q=o.kiv||0;if(q>0){po([[150,330-70*q],[150-78*q,330],[150-70*q,330-62*q]],'#D9D3C2');po([[150,330-70*q],[151,331],[150-78*q,330]],o.zem||'#B9D9B0')}}
function banknot(w=120){const h=w*.48;rr(-w/2,-h/2,w,h,w*.06,'#7CC49A','#2E7D5B',w*.035);rr(-w*.41,-h*.34,w*.82,h*.68,w*.03,null,'#BCE6C9',w*.02);da(0,0,h*.30,'#D9F2DE');met('₺',0,h*.03,h*.5,'#1F6B4B')}
const jeton=(a,b,r,sx=1)=>{x.save();x.translate(a,b);x.scale(Math.max(.12,Math.abs(sx)),1);da(3,4,r,'#B97A12');da(0,0,r,HAR);da(0,0,r*.76,'#F2AE22');met('₺',0,r*.06,r*1.05,'#7A4A08');x.restore()};
const yat=(a,y,r,k=HAR)=>{const g=rk(k,'#6A3608',.4);x.fillStyle=g;x.beginPath();x.ellipse(a,y,r,13,0,0,7);x.fill();di(a-r,y-15,2*r,15,g);for(let i=-4;i<5;i++)di(a+i*r*.2-1.5,y-13+13*(1-Math.sqrt(1-(i*.2)**2))*-1+10,3,8,rk(k,'#6A3608',.65));x.fillStyle=k;x.beginPath();x.ellipse(a,y-15,r,13,0,0,7);x.fill();x.fillStyle=rk(k,'#FFFFFF',.35);x.beginPath();x.ellipse(a,y-16,r*.68,7.5,0,0,7);x.fill()};
function belge(){rr(-72,-92,150,196,8,GOL);rr(-78,-100,156,200,8,'#FFFBEF','#C9B98C',5);met('TERHİS',0,-62,32,LAC);met('BELGESİ',0,-32,24,LAC);for(let i=0;i<4;i++)rr(-54,-6+i*18,i==3?60:108,7,3,'#C8CFC4');da(42,66,20,MER);da(42,66,12,'#FF8A6B')}
// uçuşan birkaç banknot (hafif)
function ucus(t,n,hiz,s=1){for(let i=0;i<n;i++){const L=1360,a=((rnd(i+3)*L-t*hiz*(.7+.6*rnd(i+8)))%L+L)%L-140,b=500+rnd(i+20)*300+Math.sin(t*2.2+i*2)*22;x.globalAlpha=.9;grup(a,b,Math.sin(t*3+i*1.7)*.5,(.6+.35*rnd(i+5))*s,()=>{x.scale(1,.55+.45*Math.cos(t*4+i));banknot()})}x.globalAlpha=1}
function yagmur(t,b,a0,a1,n=9){for(let i=0;i<n;i++){const l=t-b-i*.09;if(l<0||l>1.5)continue;const y=470+520*l*l*.6+90*l;if(y>YR-10)continue;grup(mix(a0,a1,rnd(i+31)),y,Math.sin(l*5+i)*.6,.62,()=>{x.scale(1,.5+.5*Math.abs(Math.cos(l*6+i)));banknot()})}}
// ---------- kişiler
function bere(H){x.save();x.translate(...H.bas);x.scale(H.s*H.Y,H.s);x.rotate(H.be||0);x.beginPath();x.moveTo(40,-20);x.bezierCurveTo(46,-52,14,-68,-16,-62);x.bezierCurveTo(-52,-58,-66,-34,-54,-16);x.bezierCurveTo(-48,-8,-42,-14,-40,-18);x.closePath();x.fillStyle='#2F6B45';x.fill();rr(-41,-27,82,12,5,'#1D4630');da(20,-38,8,HAR);x.restore()}
const ASK={ust:'#6C7A42',alt:'#59663A',kol:'uzun',altBoy:'uzun',ayakkabi:'#2B2320',sac:'#3A2620',serit:'#59663A',once:bere};
const ANN={ust:'#C6477E',alt:'#3C3A6E',kol:'uzun',altBoy:'uzun',ayakkabi:'#F4E9D8',sac:'#5A3324',sacTur:'uzun',ten:'#E9B08A'};
const selam=(px,py,b,q,o={})=>{const s=b/700,nef=0;return Fc(px,py,b,{...ASK,gor:'on',elTur:'acik',elA:[px+mix(108,46,q)*s,py-mix(300,668,q)*s,q,1],...o})};
// boş bebek arabası: yer (0,0) orta; tutacak (-96,-138)
function araba(don){x.lineCap='round';ciz(-46,-60,-96,-138,8,'#4A4F63');ciz(-104,-140,-84,-136,12,'#2B2F42');ciz(-44,-30,40,-66,7,'#4A4F63');ciz(44,-30,-36,-66,7,'#4A4F63');x.lineCap='butt';
 x.beginPath();x.moveTo(-70,-112);x.lineTo(72,-112);x.bezierCurveTo(72,-66,42,-54,0,-54);x.bezierCurveTo(-42,-54,-68,-66,-70,-112);x.fillStyle='#F2A03D';x.fill();di(-74,-118,150,12,'#FFF7E4');
 x.beginPath();x.moveTo(4,-116);x.arc(4,-116,72,-1.75,0);x.closePath();x.fillStyle=TUR;x.fill();for(const u of[-1.2,-.6])ciz(4,-116,4+72*Math.cos(u),-116+72*Math.sin(u),4,'#14735C');
 for(const u of[-46,46]){da(u,-22,22,'#2B2F42');da(u,-22,14,'#E9EDE4');for(let i=0;i<3;i++){const a=don+i*1.0472;ciz(u-13*Math.cos(a),-22-13*Math.sin(a),u+13*Math.cos(a),-22+-1*-13*Math.sin(a),3,'#2B2F42')}da(u,-22,5,MER)}}
// ---------- zemin
function zemin(t,k){x.fillStyle=lg(0,340,0,YR,[0,'#0F5454'],[.5,'#2E9482'],[1,'#F7DB97']);x.fillRect(0,0,W,1000);
 const koş=kos(t);for(const[y,h,p,f]of[[742,60,.22,'#4FA383'],[796,46,.5,'#2F8268']]){x.beginPath();x.moveTo(0,YR+20);for(let a=0;a<=1080;a+=20){const u=a+k*SA*p+koş*p*.5;x.lineTo(a,y-h*(.5+.5*Math.sin(u/170))*(.7+.3*Math.sin(u/61+1)))}x.lineTo(1080,YR+20);x.fillStyle=f;x.fill()}
 di(0,YR-8,W,200,'#1F5F4C');di(0,YR-8,W,5,'#7CC79B');for(let i=0;i<9;i++){const a=((i*160-koş-k*SA)%1440+1440)%1440-160;rr(a,YR+8,86,7,3,'#4D9A7C')}}
const kos=t=>{const u=Math.min(t,KAC+.1);return u*760+Math.max(0,Math.min(t-KAC-.1,.4))*380};
// ---------- 0: asker uçan takvimin peşinde
function s0(t){isik(640,660,430,'255,244,200',.75);ucus(t,8,t<KAC+.2?420:120);
 if(t<KAC+.3)for(let i=0;i<9;i++){const a=1200-((t*1500+rnd(i)*1500)%1500);rr(a,520+rnd(i+4)*300,110+90*rnd(i+2),5,2,'rgba(255,255,255,.45)')}
 const y=eio((t-KAC+.1)/.42),bekle=cl((t-KAC-.3)/.3),v=1-y;
 for(const[a,b,c_]of[[404,560,0],[1010,800,2],[60,600,4]]){const u=cl((t-KAC-.1)/.4);x.globalAlpha=1-u;grup(a-u*200,b+Math.sin(t*5+c_)*22,Math.sin(t*4+c_)*.45-.2,1,()=>{x.scale(1,.78+.22*Math.cos(t*6+c_));banknot(132)});x.globalAlpha=1}
 grup(940,655+Math.sin(t*3.1)*14,.14+Math.sin(t*4.2)*.09,.98,belge);
 const lx=632+Math.sin(t*5)*12*v,ly=482+Math.sin(t*6.5)*9*v,lr=.075*Math.sin(t*7.3)*v+.05*v+son_(t-KAC-.3,13,4)*.05,ls=1.07*(1+.07*Math.max(0,son_(t-kb('s1',2)+.05,9,5)));
 const px=mix(214+Math.sin(t*3)*8,366,y),zp=34*Math.sin(cl((t-KAC+.1)/.42)*3.1416);
 const dur={gor:'yan',egim:.04,bacA:[.26,.08],bacU:[-.22,-.34],kolA:[1.5,1.7],kolU:[1.2,1.6]};
 let P=Fg(FIGUR.yuru(t*13+1.15,1),FIGUR.DUR.sicra,eio((t-KAC+.12)/.18));P=Fg(P,dur,eio((t-KAC-.18)/.24));
 grup(lx,ly,lr,ls,()=>yaprak({ay:'ARALIK',g:'31',ad:'SON GÜN',kiv:.55+.45*Math.sin(t*9)*v}));
 Fc(px,YR,318,{...ASK,...P,gor:'yan',yon:1,zipla:zp+(P.zipla||0),elA:[lx-150,ly+212,y,1],elU:[lx-150,ly+262,y*.9,1],elTur:'tut'});
 const q=cl((t-KAC+.08)/.1);if(q<1){x.globalAlpha=1-q;baslik('ASKERLİK YAPTIYSAN',104,.92+.08*asma(t/.25,2));x.globalAlpha=1}if(q>0)baslik('KAÇIRMA!',112,gir(t,KAC+.02,.26,1.6),HAR)}
// ---------- 1: yaprak kopar, 1 Ocak; 10 jeton 13 jeton olur (yüzde 30)
function s1(t){const O=kb('s2',2),Y=kb('s2',4),P=kb('s2',5);isik(700,680,430,'255,244,200',.65);baslik('EMEKLİLİK BORÇLANMASI',84,gir(t,kb('s2',0)));
 grup(210,508,son_(t-O-.1,9,3)*.04,.98,()=>yaprak({ay:'OCAK',g:'1',ad:'YENİ FİYAT',k:'#A8261C'}));
 const l=t-O+.08,e=cl(l/.7);if(e<1)grup(210-260*ei(e)-40*e,508+230*e*e-60*Math.sin(e*3.14),-.9*eio(e)+son_(t-G[1]-.4,9,3)*.04,.98,()=>yaprak({ay:'ARALIK',g:'31',ad:'SON GÜN',kiv:.6}));
 const n0=10,b=790;for(let i=0;i<n0;i++){const q=eo((t-G[1]-.25-i*.035)/.25);if(q>0)yat(530,b-i*17-(1-q)*200*(q<1),76)}
 for(let i=0;i<n0;i++){const q=eo((t-O-i*.02)/.25);if(q>0){x.globalAlpha=q;yat(900,b-i*17-(1-q)*120,76);x.globalAlpha=1}}
 for(let i=0;i<3;i++){const q=cl((t-Y-i*.13+.1)/.2);if(q>0)yat(900,b-(n0+i)*17-(1-ei(q))*150,76,'#FF7A4D')}
 levha('495 ₺',530,b-10*17-42,48,gir(t,G[1]+.65),KREM,LAC);levha('644 ₺',900,b-13*17-44,52,gir(t,P-.02),MER);
 levha("31 ARALIK'A KADAR",530,825,27,gir(t,G[1]+.5));levha("1 OCAK'TAN SONRA",900,825,27,gir(t,O+.1));
 if(gir(t,Y)>0)grup(716,662,-.06+son_(t-Y,11,4)*.06,gir(t,Y,.3,1.3),()=>{po([[-80,74],[-80,0],[-122,0],[0,-112],[122,0],[80,0],[80,74]].map(([a,q])=>[a+7,q+8]),GOL);po([[-80,74],[-80,0],[-122,0],[0,-112],[122,0],[80,0],[80,74]],MER,KREM,8);met('%30',0,20,66,KREM)});
 levha('Askerlik, günlük en düşük',555,516,28,gir(t,G[1]+.6),'#1B6A5C')}
// ---------- 2: 18 ay askerlik, banknot yığınları
const DN=17.2;function yigin(a,b,n,q,t,kir){for(let i=0;i<n;i++){const e=eo((q-i*.028)/.2);if(e<=0)continue;const f=kir&&i>=10?eo((t-kir)/.25):0,y=b-i*DN-(1-e)*160;x.globalAlpha=e;rr(a-88+(i%3-1)*3,y-DN,176,DN-1.5,4,rk(i%2?'#6DB98D':'#7FCB9F',MER,f));di(a-16+(i%3-1)*3,y-DN,32,DN-1.5,rk('#FFF7E4','#FFD0B8',f));x.globalAlpha=1}}
function s2(t){const f=kb('s3',3),S=kb('s3',5),A=kb('s3',2);isik(600,680,430,'255,244,200',.65);baslik('18 AY ASKERLİK',88,gir(t,kb('s3',0)));
 selam(140,YR,330,eio((t-A+.2)/.35));
 yigin(420,796,10,t-G[2]-.25,t);yigin(700,796,13,t-kb('s3',1)+.1,t,f);
 levha('267 BİN ₺',420,796-10*DN-36,40,gir(t,kb('s3',0)+.2),KREM,LAC);levha('348 BİN ₺',700,796-13*DN-36,40,gir(t,kb('s3',1)+.35),KREM,LAC);
 levha("31 ARALIK'A KADAR",420,826,25,gir(t,G[2]+.5));levha("1 OCAK'TAN SONRA",700,826,25,gir(t,G[2]+.7));
 const c_=eo((t-f)/.3);if(c_>0){x.setLineDash([14,10]);ciz(334,796-10*DN,mix(334,612,c_),796-10*DN,5,KOYU);x.setLineDash([]);x.globalAlpha=c_;const y0=796-13*DN,y1=796-10*DN;x.beginPath();x.moveTo(796,y0);x.lineTo(812,y0);x.lineTo(812,y1);x.lineTo(796,y1);x.moveTo(812,(y0+y1)/2);x.lineTo(836,(y0+y1)/2);x.lineWidth=7;x.strokeStyle=MER;x.stroke();x.globalAlpha=1}
 if(t>S)yagmur(t,S,850,1030,5);
 const g=gir(t,f+.1);if(g>0)grup(930,612,son_(t-S,12,4)*.04,g*(1+.1*Math.max(0,son_(t-S,9,5))),()=>{rr(-93,-82,196,180,20,GOL);rr(-100,-90,200,180,20,MER,KREM,7);met('FARK',0,-52,40,KREM);const w=eo((t-S+.05)/.45);met('yaklaşık',0,-13,27,'#FFE3D2',700);met(t<S-.05?'?':String(Math.round(80*w)),0,29,64,HAR);met('BİN ₺',0,70,26,KREM)});}
// ---------- 3: anne ve boş bebek arabası, iki günlük fiyat, fark
function etiket(m,a,y,r,e,f,k){if(e<=0)return;grup(a,y,r,e,()=>{const P=[[-118,-46],[84,-46],[124,0],[84,46],[-118,46]];po(P.map(([u,v])=>[u+6,v+8]),GOL);po(P,f,KREM,6);da(92,0,9,KREM);met(m,-14,3,56,k)})}
function s3(t){const D=kb('s4',1),C=kb('s4',3),f=kb('s4',5),Y=kb('s4',6);isik(660,690,430,'255,244,200',.65);
 const q=eo((t-G[3]-.1)/1.25),dx=-330*(1-q),px=134+dx,ax=278+dx,s=.96;
 const dur={gor:'yan',egim:.03,bacA:[.12,.03],bacU:[-.10,-.17],kolA:[.6,1.2],kolU:[.6,1.2]},P=Fg(FIGUR.yuru(dx/36,.45),dur,eio((q-.86)/.14)),E=[ax-94*s,YR-139*s];
 Fc(px,YR,330,{...ANN,...P,gor:'yan',yon:1,elA:[...E,1,1],elU:[E[0]+6,E[1],1,1],elTur:'tut'});grup(ax,YR,0,s,()=>araba(dx/22));
 yagmur(t,Y,440,1020,9);baslik('DOĞUM BORÇLANMASI',84,gir(t,D));
 const tk=gir(t,G[3]+.3,.35,.8)*(1-eio((t-C+.25)/.25));if(tk>.01)grup(720,506,son_(t-G[3]-.5,8,2.4)*.05,tk*.98,()=>yaprak({ay:'ARALIK',g:'31',ad:'SON GÜN',kiv:.6+.3*Math.sin(t*5)}));
 etiket('352 ₺',560,568,son_(t-C,8,3)*.12,gir(t,C),KREM,LAC);etiket('458 ₺',890,568,son_(t-f,8,3)*.12,gir(t,f),MER,KREM);
 const o=eo((t-f+.12)/.25);if(o>0){x.lineCap='round';ciz(698,568,mix(698,744,o),568,12,KOYU);x.lineCap='butt';po([[738,546],[768,568],[738,590]],KOYU)}
 levha('günlük en düşük ödeme',716,648,29,gir(t,C+.15),'#1B6A5C');

 const g=gir(t,Y,.3,1.2);if(g>0)grup(716,758,-.015+son_(t-Y,11,4)*.03,g,()=>{rr(-292,-68,600,152,26,GOL);rr(-300,-76,600,152,26,LAC,HAR,7);met('76 BİNE YAKIN',0,-20,74,HAR);met('lira fark, çocuk başına (720 gün)',0,40,32,KREM,700)})}
// ---------- 4: telefonla başvuru, sonra bir ay ödeme
function s4(t){const B=kb('s5',1)+.1,O=kb('s5',2),A=kb('s5',5);isik(300,620,330,'255,244,200',.6);isik(740,660,380,'255,244,200',.45);
 const g=gir(t,G[4]+.3,.35,.7),bas=son_(t-B,16,9);grup(230,614,son_(t-G[4]-.5,8,3)*.04,Math.max(.01,g),()=>{rr(-122,-190,260,392,34,GOL);rr(-130,-198,260,392,34,'#14282C');rr(-116,-182,232,360,22,'#F4F8F2');rr(-116,-182,232,74,[22,22,0,0],'#C8322B');met('e-Devlet',0,-144,44,'#fff');
  met('Borçlanma başvurusu',0,-84,21,LAC,700);const k=eo((t-kb('s5',0))/.5);for(let i=0;i<3;i++){rr(-92,-58+i*44,184,32,8,'#DDE6DD');rr(-92,-58+i*44,184*cl(k*3-i),32,8,'#9FD3B4')}
  const on=eo((t-B)/.15);grup(0,118,0,1-.12*Math.max(0,bas),()=>{rr(-98,-36,196,72,18,rk(MER,TUR,on));met(on>.5?'GÖNDERİLDİ':'BAŞVUR',0,3,on>.5?28:38,'#fff')});
  const h=eio((t-B+.4)/.36)*(1-eio((t-B-.3)/.3));if(h>0){x.globalAlpha=h;const u=mix(60,0,eio((t-B+.4)/.36));grup(48+u,150+u,-.35,.9,()=>{rr(-15,-30,30,100,15,TEN);rr(-34,28,78,70,24,TEN);rr(-9,-27,18,20,8,'#F7D3B8')});x.globalAlpha=1}
  if(t>B&&t<B+.5){x.globalAlpha=1-(t-B)/.5;x.beginPath();x.ellipse(0,118,110+90*(t-B),44+90*(t-B),0,0,7);x.lineWidth=7;x.strokeStyle=HAR;x.stroke();x.globalAlpha=1}});
 levha('ya da SGK müdürlüğü',230,830,26,gir(t,B+.25),'#1B6A5C');
 const o=eo((t-O+.15)/.3);if(o>0){x.lineCap='round';ciz(384,620,mix(384,430,o),620,14,KOYU);x.lineCap='butt';po([[426,594],[460,620],[426,646]],KOYU)}
 const tk=gir(t,G[4]+.4,.35,.8)*(1-eio((t-O+.3)/.25));if(tk>.01)grup(744,478,son_(t-G[4]-.6,8,2.4)*.05,tk*1.05,()=>yaprak({ay:'ARALIK',g:'31',ad:'SON GÜN',kiv:.6+.3*Math.sin(t*5)}));
 // 30 günlük ödeme takvimi
 const e=gir(t,O-.1,.35,.8);if(e>0)grup(744,640,0,e,()=>{rr(-252,-196,520,400,26,GOL);rr(-260,-204,520,400,26,'#fff');rr(-260,-204,520,80,[26,26,0,0],TUR);met('ÖDEME SÜRESİ',0,-161,48,KREM);
  const n=30*eio((t-O)/(A+.1-O));for(let i=0;i<30;i++){const a=-216+(i%10)*48,b=-80+Math.floor(i/10)*72,q=cl(n-i);rr(a-21,b-29,42,58,8,rk('#E6EBE2',HAR,q));met(String(i+1),a,b+2,24,LAC,800)}
  if(n>0&&n<30){const i=Math.min(29,Math.floor(n));jeton(-216+(i%10)*48,-100+Math.floor(i/10)*72-14*Math.abs(Math.sin(n*3.14)),24,1)}
  met('Borç yazısı gelince başlar',0,162,32,LAC,700);;
  const k=gir(t,A,.26,1.5);if(k>0)grup(0,-8,-.07,k,()=>{rr(-158,-74,330,162,24,GOL);rr(-165,-82,330,162,24,MER,KREM,8);met('1 AY',0,6,120,KREM)})})}
// ---------- 5: eksik günler
const EK=[7,12,18,21,29,33];function s5(t){const E=kb('s6',1),V=kb('s6',3);isik(540,680,420,'255,244,200',.7);baslik('EKSİK GÜNÜN VAR MI?',86,gir(t,kb('s6',0)+.05),HAR);
 const g=gir(t,G[5]+.3,.35,.7);if(g>0)grup(540,676,0,g,()=>{rr(-262,-160,540,330,24,GOL);rr(-270,-168,540,330,24,'#fff');rr(-270,-168,540,66,[24,24,0,0],LAC);met('EMEKLİLİK GÜNLERİM',0,-133,38,KREM);
  for(let i=0;i<36;i++){const a=-228+(i%9)*57,b=-66+Math.floor(i/9)*57,j=EK.indexOf(i),q=eo((t-G[5]-.3-i*.012)/.2);if(j<0){rr(a-23,b-23,46,46,9,rk('#FFFFFF','#8FD0A8',q));x.lineCap='round';ciz(a-10,b,a-3,b+8,5,'#1B6A5C');ciz(a-3,b+8,a+11,b-9,5,'#1B6A5C');x.lineCap='butt'}
   else{const u=gir(t,E+j*.05,.25,1.4),s=1+.12*Math.sin(t*8+j)*(t>E)*(u>.5);x.setLineDash([8,6]);rr(a-22,b-22,44,44,9,'#FFF1EC',MER,4);x.setLineDash([]);if(u>0)grup(a,b,son_(t-V-j*.04,12,3)*.3,u*s,()=>{rr(-25,-25,50,50,10,MER);met('?',0,3,42,KREM)})}}});
 const h=eio((t-E+.1)/.35);Fc(140,YR,325,{...ASK,gor:'on',kolA:[mix(.12,1.75,h),mix(.16,1.95,h)],elTurA:'acik'});Fc(945,YR,312,{...ANN,gor:'yan',yon:-1,elA:[826,650,eio((t-E-.05)/.35),1],elTurA:'acik'})}
// ---------- 6: kapanış
function s6(t){isik(540,650,480,'255,244,200',.7);yagmur(t,G[6]+.35,80,1000,9);
 grup(190,440,Math.sin(t*2)*.03,.62,()=>yaprak({ay:'ARALIK',g:'31',ad:'SON GÜN'}));selam(915,636,222,eio((t-G[6]-.5)/.35),{golge:false});for(let i=0;i<3;i++)jeton(430+i*110,560-Math.abs(Math.sin(t*3+i))*26,42,Math.cos(t*3+i));
 const e=gir(t,G[6]+.32,.34,.8);if(e>0)grup(540,740,0,e,()=>{rr(-422,-96,860,212,30,GOL);rr(-430,-106,860,212,30,KREM);met('Takip et',0,-46,104,LAC);rr(-330,14,660,76,18,MER);met('@sabahabertr',0,54,60,KREM)})}
function sahne(t){const k=kam(t);zemin(t,k);[s0,s1,s2,s3,s4,s5,s6].forEach((f,n)=>{const a=(n-k)*SA;if(Math.abs(a)<1150){x.save();x.translate(a,0);f(t);x.restore();x.globalAlpha=1}});
 const q=x.createRadialGradient(540,640,430,540,640,860);q.addColorStop(0,'rgba(5,30,34,0)');q.addColorStop(1,'rgba(5,30,34,.42)');x.fillStyle=q;x.fillRect(0,0,1080,990)}
// ---------- kanca altyazısı iki satır: ilk karede kancanın tamamı okunsun
const altyaziA=altyazi;altyazi=t=>{const q=cum('s1');if(t>q.s+.12)return altyaziA(t);const k=q.k;let i=0;while(i<k.length-1&&t>=k[i+1].b-.03)i++;x.save();x.letterSpacing='-1px';x.font=F(900,64);const S=[k.slice(0,2),k.slice(2)],w=S.map(s=>s.reduce((a,z)=>a+x.measureText(z.m).width,0)+(s.length-1)*18),T=Math.max(...w);
 rr(540-T/2-32,924,T+64,138,26,LAC);x.textBaseline='middle';S.forEach((s,j)=>{let a=540-w[j]/2;const y=961+j*64;for(const z of s){const g=x.measureText(z.m).width;if(z===k[i])rr(a-9,y-32,g+18,64,12,MER);x.fillStyle=KREM;x.fillText(z.m,a,y+4);a+=g+18}});x.restore()};
var SAHNE={kategori:'EMEKLİLİK',kaynak:'Habertürk, CNN Türk',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'bordo',vakit:'gece',
 sunucu:oyun([[0,'dinlen','saskin'],[KAC-.1,'ikiEl','saskin'],[G[1]+.2,'dinlen','ciddi'],[kb('s2',4)-.05,'yukari','yukari'],[G[2]+.2,'dinlen','anlat'],[kb('s3',5)-.05,'anlatSol','saskin'],[G[3]+.2,'dinlen','sicak'],[kb('s4',6)-.05,'anlat','saskin'],[G[4]+.2,'dinlen','anlat'],[kb('s5',5)-.05,'bir','sicak'],[G[5]+.2,'dinlen','merak'],[kb('s6',1)-.05,'gogus','merak'],[G[6]+.1,'dinlen','sicak'],[kb('s7',1)-.05,'onay','gulus']])};
