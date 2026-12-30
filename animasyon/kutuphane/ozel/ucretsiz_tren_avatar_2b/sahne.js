// 1 Ocak'ta ücretsiz trenler (30 Aralık 2026, öğle bülteni), avatarlı bölünmüş ekranın üst yarısı. Tek oyuncu: ekrandan hiç çıkmayan banliyö treni; dünya arkasından kayar.
// Olaylar söylenen kelimeye bağlıdır. Tren ve tabelalar temsilidir, gerçek hat logosu yok.
LAC='#14284B';KREM='#FFF8E8';MER='#F0522B';HAR='#FFC93C';TUR='#12A08A';
const RAY=846,PW=1250,BED=kb('s1',4),IZB=kb('s2',1),BAS=kb('s2',3),MRM=kb('s2',5),HVL=kb('s3',0),SKZ=kb('s3',4),UCR=kb('s3',7),BIR=kb('s4',2),CUM=kb('s4',4),ARK=kb('s5',3),GEZ=kb('s5',4);
const GS=[kb('s2',0)-.42,kb('s2',2)-.34,kb('s2',4)-.34,HVL-.38,SKZ-.36,kb('s4',0)-.4,kb('s5',0)-.42,kb('s6',0)-.4],G=GS;
const kam=t=>GS.reduce((a,g)=>a+eio((t-g)/.62),0),glg='rgba(10,22,46,.28)';
const dev=(m,a,y,p,e,f=KREM,r=0)=>{if(e<=0)return;grup(a,y,r,e,()=>{x.letterSpacing='-2px';x.lineJoin='round';x.font=F(900,p);x.textAlign='center';x.textBaseline='middle';x.lineWidth=p*.18;x.strokeStyle=LAC;x.strokeText(m,0,5);met(m,0,5,p,f);x.letterSpacing='0px'})};
// ---------- gökyüzü: her durakta başka renk
const GOK=[['#2F7FD0','#BFE6F7'],['#1C8FD6','#C9F1F2'],['#E98B4A','#FFE3A8'],['#7A5BC0','#FFC3B0'],['#2466B8','#BFE0FA'],['#0F8F8A','#CDF3D8'],['#D8452F','#FFC47A'],['#1F9E8C','#FFE9A8'],['#16407F','#6FC0E8']];
function gok(k){const i=Math.min(GOK.length-2,Math.floor(k)),u=cl(k-i);x.fillStyle=lg(0,390,0,850,[0,rk(GOK[i][0],GOK[i+1][0],u)],[1,rk(GOK[i][1],GOK[i+1][1],u)]);x.fillRect(0,330,W,660)}
const bulut=(a,b,s)=>grup(a,b,0,s,()=>{for(const[u,v,r]of[[-60,0,34],[-18,-20,46],[34,-10,40],[72,4,28]])da(u,v,r,'rgba(255,255,255,.8)');rr(-92,0,192,34,17,'rgba(255,255,255,.8)')});
const tepe=(c,h,k,f,y=846)=>{x.beginPath();x.moveTo(0,y);for(let a=0;a<=W;a+=30)x.lineTo(a,y-h-Math.sin((a+k)/210)*34-Math.sin((a+k)/97)*14);x.lineTo(W,y);x.fillStyle=c;x.fill()};
// ---------- hat tabelası + 0 TL etiketi
function tabela(sehir,ad,an,t,p=104,w=640){const e=asma((t-an+.14)/.3,1);if(e<=0)return;const sal=son_(t-an-.12,12,4)*.035;
 grup(540,392,sal,1,()=>{ciz(-w*.33,-20,-w*.33,34,10,'#26324A');ciz(w*.33,-20,w*.33,34,10,'#26324A');grup(0,94,0,e,()=>{rr(-w/2+8,-72+10,w,150,24,glg);rr(-w/2,-72,w,150,24,'#174EA6','#fff',7);met(sehir,0,-42,38,HAR);met(ad,0,26,p,'#fff')});
  const q=asma((t-an-.2)/.24,1.6);if(q>0)grup(w>700?w/2-30:w/2+34,206,.09+son_(t-an-.4,14,5)*.12,q,()=>{rr(-92,-42,184,84,20,HAR,LAC,7);met('0 TL',0,4,66,LAC)})})}
// ---------- manzaralar (merkez x=0, yer 846)
const palm=(a,b,s,t)=>grup(a,b,0,s,()=>{x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(16,-110,4,-220);x.lineWidth=18;x.strokeStyle='#8A5A34';x.stroke();for(let i=0;i<7;i++){const u=-2.95+i*.46+Math.sin(t*1.6+i)*.04;x.beginPath();x.moveTo(4,-220);x.quadraticCurveTo(4+Math.cos(u)*70,-240+Math.sin(u)*70,4+Math.cos(u)*120,-196+Math.sin(u)*80);x.lineWidth=17;x.lineCap='round';x.strokeStyle=i%2?'#1F8A4C':'#2BA85E';x.stroke();x.lineCap='butt'}});
function izmir(t){di(-620,640,PW,206,'#1787B8');for(let i=0;i<9;i++)rr(-600+i*138+Math.sin(t*1.5+i)*12,656+(i%3)*18,70,6,3,'rgba(255,255,255,.55)');
 grup(-70+Math.sin(t)*10,640,Math.sin(t*1.7)*.02,1,()=>{po([[-70,0],[70,0],[48,24],[-48,24]],'#fff');po([[4,-8],[4,-110],[66,-8]],MER);po([[-6,-8],[-6,-86],[-46,-8]],'#fff')});palm(-420,846,1.25,t);palm(400,846,1.15,t+1)}
function ankara(){po([[-620,846],[-620,700],[-520,592],[-280,592],[-170,670],[60,620],[300,540],[520,640],[630,700],[630,846]],'#B8603A');
 grup(-408,592,0,1,()=>{for(const u of[-110,-20,70]){di(u,-74,54,90,'#8C4028');for(let i=0;i<3;i++)di(u+i*20,-88,14,16,'#8C4028')}di(-110,-44,230,64,'#A04D30')});
 for(const[a,b,c]of[[250,620,'#F4C27A'],[318,590,'#E8A85C'],[386,640,'#FFE0A6'],[-150,660,'#F4C27A'],[-90,630,'#FFE0A6']]){di(a,b,60,226,c);for(let i=0;i<2;i++)for(let j=0;j<3;j++)di(a+10+i*24,b+14+j*30,14,16,'#9A4A30')}}
function istanbul(t){di(-620,690,PW,156,'#4A6FC0');x.save();x.translate(0,-70);for(const a of[-330,330]){di(a-17,540,34,306,'#3A2A6A');di(a-34,600,68,12,'#3A2A6A')}
 x.lineWidth=9;x.strokeStyle='#3A2A6A';x.beginPath();x.moveTo(-625,610);x.quadraticCurveTo(-470,660,-330,544);x.quadraticCurveTo(0,790,330,544);x.quadraticCurveTo(470,660,625,610);x.stroke();for(let a=-290;a<=290;a+=58){const u=a/330;ciz(a,544+123*(1-u*u),a,664,4,'#3A2A6A')}di(-625,660,PW,20,'#3A2A6A');for(const a of[-330,330])di(a-17,840,34,90,'#3A2A6A');x.restore()}
function havalimani(t){const l=t-HVL;po([[-620,846],[-620,660],[-560,640],[180,612],[180,846]],'#E9F1FA');for(let i=0;i<9;i++)rr(-600+i*84,672,66,120,8,'#6FA9DE');
 x.save();x.translate(-930,40);di(420,560,44,290,'#D5DFEC');po([[372,500],[512,500],[486,566],[398,566]],'#22406F');rr(384,484,116,18,8,'#fff');x.restore();
 grup(mix(300,436,eo(l/1.6)),mix(760,622,eo(l/1.6)),-.22,.68,()=>{x.beginPath();x.ellipse(0,0,150,25,0,0,7);x.fillStyle='#fff';x.fill();po([[-140,-6],[-176,-74],[-136,-74],[-92,-14]],MER);po([[-14,6],[-84,78],[-44,78],[50,8]],'#C6D3E4');for(let i=0;i<7;i++)da(-70+i*26,-6,6,'#22406F')})}
function eskiSehir(){for(const[a,w,h,c]of[[-620,120,200,'#E6B45C'],[-500,100,250,'#D96C4E'],[-400,130,215,'#F2D9A0'],[-270,110,270,'#57B3A0'],[230,120,255,'#F2D9A0'],[350,110,215,'#D96C4E'],[460,150,262,'#E6B45C']]){di(a,846-h,w,h,c);po([[a-6,846-h],[a+w/2,846-h-44],[a+w+6,846-h]],'#8C3B2E');for(let j=0;j<2;j++)for(let i=0;i<2;i++)rr(a+16+i*(w/2-4),846-h+20+j*62,w/2-30,36,[12,12,0,0],'#33566E')}}
function istasyon(t){di(-625,560,PW,14,'#1B3A6B');for(let i=0;i<8;i++)po([[-620+i*160,560],[-540+i*160,524],[-460+i*160,560]],i%2?'#F0522B':'#FF7A4E');for(const a of[-470,-150,170,490])di(a-9,574,18,272,'#24477E')}
// ---------- tren: önü px'te, sola doğru uzar. o:{kapi 0..1, yazi}
function tren(px,t,yol,o={}){const h=206,b=RAY-26-h;di(0,RAY-4,W,8,'#8896AD');di(0,RAY+4,W,140,'#46506A');for(let i=-1;i<13;i++)rr(((i*96-yol)%1248+1248)%1248-96,RAY+10,60,10,3,'#2B3349');
 const ti=Math.sin(yol/40)*1.6;x.save();x.translate(px,ti);
 x.fillStyle='rgba(10,16,34,.35)';x.fillRect(-1400,RAY-12-ti,1370,10);
 for(let v=0;v<3;v++){const L=v?620:640,s=v?-640-(v-1)*632:0;x.save();x.translate(s,son_(t-.75-v*.08,9,4)*3);
  if(v)rr(-4,b+30,20,h-50,6,'#1C2740');
  x.beginPath();if(!v){x.moveTo(-L,b+14);x.quadraticCurveTo(-L,b,-L+14,b);x.lineTo(-150,b);x.quadraticCurveTo(-50,b+6,-8,b+124);x.quadraticCurveTo(6,b+h,-24,b+h);x.lineTo(-L,b+h);x.closePath()}else x.roundRect(-L,b,L-6,h,14);
  x.fillStyle='#F7FAFF';x.fill();x.save();x.clip();di(-L,b,L+20,22,'#DCE5F2');di(-L,b+136,L+20,34,MER);di(-L,b+170,L+20,50,'#1B3A6B');
  if(!v)po([[-128,b+22],[-104,b+22],[-22,b+116],[-128,b+116]],'#16294A');x.restore();
  if(!v){po([[-116,b+32],[-98,b+32],[-70,b+66],[-116,b+92]],'rgba(150,215,255,.5)');rr(-54,b+142,42,20,10,'#FFF3B0');isik(-20,b+152,120,'255,243,176',.75)}
  const K_=v?[-470,-190]:[-500,-250];
  for(let i=0;i<(v?8:6);i++){const a=-L+26+i*76;if(K_.some(k=>Math.abs(a+30-k)<72))continue;rr(a,b+38,62,72,10,'#FFE7A0','#2A3D63',5)}
  for(const k of K_){const d=(o.kapi||0)*34;rr(k-46,b+30,92,h-36,8,'#FFE7A0');for(const y of[-1,1]){const a=k+(y<0?-46-d:d);x.save();x.beginPath();x.rect(k-46-d,b+30,92+2*d,h-36);x.clip();rr(a,b+30,46,h-36,6,'#CBD7E8','#2A3D63',4);rr(a+9,b+44,28,62,6,'#8CC4E8');x.restore()}}
  for(const a of[-L+90,-L+160,-170,-100]){da(a,RAY-20,21,'#232B3F');da(a,RAY-20,11,'#A9B5C8');const q=yol/21;ciz(a,RAY-20,a+Math.cos(q)*15,RAY-20+Math.sin(q)*15,4,'#fff')}
  x.restore()}
 x.restore()}
// ---------- turnike (ilk sahne, önde)
function turnike(t){const a=eo((t-BED+.04)/.28)*(1+.1*son_(t-BED-.2,10,5)),y=cl((t-BED)/.12);
 grup(872,846,0,1,()=>{rr(20,-52,118,30,8,'rgba(120,215,235,.85)','#fff',4);x.save();x.beginPath();x.rect(0,-190,200,190);x.restore();
  x.save();x.translate(26,-92);x.rotate(-1.25*a);rr(0,-13,132,26,13,rk('#E03131','#22B45A',y),'#fff',5);x.restore();
  rr(-46,-172,72,172,14,'#22335A');rr(-46,-172,72,46,[14,14,0,0],'#3B5590');da(-10,-84,24,rk('#E03131','#22B45A',y));isik(-10,-84,110,y>.5?'60,230,120':'255,80,80',.6);rr(150,-172,34,172,12,'#22335A')})}
// ---------- takvim
function takvim(t){const e=asma((t-G[5]-.26)/.34,.8),y=eio((t-BIR+.12)/.34),d=cl((t-CUM+.04)/.18);if(e<=0)return;
 grup(540,520,son_(t-CUM-.1,18,7)*.025,e,()=>{rr(-206+10,-120+12,412,248,26,glg);rr(-206,-120,412,248,26,'#fff');rr(-206,-120,412,62,[26,26,0,0],'#1B3A6B');for(const a of[-120,120])rr(a-9,-138,18,44,9,'#C9D3E3');met('OCAK',0,-86,50,'#fff');met('1',0,24,176,MER);
  if(y<1){x.save();x.translate(0,-58);x.scale(1,Math.max(.02,Math.cos(y*Math.PI*.5)));rr(-206,0,412,186,[0,0,26,26],'#E9EEF7');met('?',0,88,170,'#8C9BB5');x.restore()}
  if(d>0)grup(238,66,-.12,1+1.2*(1-eo(d)),()=>{x.globalAlpha*=eo(d*2);rr(-128,-52,256,104,18,HAR,LAC,8);met('CUMA',0,4,84,LAC);x.globalAlpha=1})});
 const q=asma((t-BIR)/.28,1.2);if(q>0)grup(182,520,-.05,q,()=>{dev('SADECE',0,-38,60,1);dev('1  GÜN',0,34,78,1,HAR)})}
// ---------- iki arkadaş
function arkadaslar(t){const l=t-G[6]-.2,v=eo(l/1.15),a=mix(-120,420,v),b=mix(1210,690,v),w=1-cl((l-.75)/.35),el=eio((t-GEZ+.12)/.3),d=FIGUR.DUR&&FIGUR.DUR.dik||{};
 const yr=(p)=>FIGUR.gec(d,FIGUR.yuru(p/34,.45),w);
 FIGUR.ciz(a,RAY+4,292,{...yr(a),gor:'yan',yon:1,ust:'#F2B51D',alt:'#26406F',sac:'#3A2320',sacTur:'uzun',ten:'#E8B088',ayakkabi:'#fff',kol:'uzun',elTurA:'acik',...(el>0?{kolA:[mix(.1,2.0,el),mix(.25,2.25+.25*Math.sin(t*9),el)]}:{})});
 FIGUR.ciz(b,RAY+4,306,{...yr(1210-b),gor:'yan',yon:-1,ust:'#8A3FB0',alt:'#2C3348',sac:'#1F1A24',ten:'#C98A5E',ayakkabi:'#F0522B',kol:'uzun',elTurA:'acik',...(el>0?{kolA:[mix(.1,2.05,el),mix(.25,2.3+.25*Math.sin(t*9+2),el)]}:{})});
 dev('HANGİ  ARKADAŞINLA?',540,450,82,asma((t-ARK+.1)/.28,1),HAR)}
function sahne(t){const k=kam(t),yol=k*1900+mix(-420,0,eo(t/1.0));gok(k);isik(540,600,520,'255,250,220',.45);
 for(let i=0;i<5;i++)bulut((((i*330-k*300-t*9)%1650)+1650)%1650-200,430+(i%3)*46,.8+.2*(i%2));
 tepe('rgba(255,255,255,.22)',190,k*420,'rgba(255,255,255,.22)');
 const bol=(n,f)=>{const a=(n-k)*PW;if(Math.abs(a)>=PW)return;x.save();x.translate(a,0);f(t);x.restore()},bo=(n,f)=>bol(n,q=>{x.save();x.translate(540,0);f(q);x.restore()});
 bo(0,istasyon);bo(1,izmir);bo(2,ankara);bo(3,istanbul);bo(4,havalimani);bo(5,eskiSehir);bo(7,istasyon);
 // trenin önü: ilk sahnede turnikeye yer açar, sonra öne geçer; arkadaşlar sahnesinde kapılar ortaya gelir
 const px=mix(mix(mix(300,770,eo((t+.25)/1.05)),930,eio((t-G[0])/.6)),1010,eio((t-G[6])/.6))+Math.sin(k*Math.PI)*0;
 tren(px,t,yol,{kapi:t<G[6]?eio((t-BED+.02)/.25)*(1-eio((t-G[0]+.12)/.14)):eio((t-G[6]-.7)/.3)*(1-eio((t-G[7])/.2))});
 bol(0,q=>{dev("1  OCAK'TA",340,452,92,(.95+.05*asma(q/.25,2)));const e=cl((q-BED+.05)/.16);if(e>0){const z=1+1.1*(1-eo(e))+.05*son_(q-BED-.1,16,6);x.globalAlpha=eo(e*2);grup(828,500,-.06,z,()=>{rr(-160+8,-78+10,320,156,30,glg);rr(-160,-78,320,156,30,HAR,LAC,9);met('0 TL',0,6,124,LAC)});x.globalAlpha=1}turnike(q)});
 bol(1,q=>tabela('İZMİR','İZBAN',IZB,q,112,480));bol(2,q=>tabela('ANKARA','Başkentray',BAS,q,94,620));bol(3,q=>tabela('İSTANBUL','Marmaray',MRM,q,96,580));
 bol(4,q=>tabela('İSTANBUL','Havalimanı metrosu',HVL+.15,q,76,780));bol(5,q=>tabela('İSTANBUL','Sirkeci-Kazlıçeşme',SKZ,q,76,780));
 bol(6,takvim);bol(7,arkadaslar);
 bol(8,q=>{const e=asma((q-G[7]-.2)/.3,.9);if(e>0)grup(540,500,0,e,()=>{rr(-350+10,-96+12,700,206,34,glg);rr(-350,-96,700,206,34,MER,'#fff',8);met('Takip et',0,-34,112,'#fff');met('@sabahabertr',0,62,58,KREM)})});
 x.fillStyle=(()=>{const q=x.createRadialGradient(540,640,460,540,640,860);q.addColorStop(0,'rgba(8,18,44,0)');q.addColorStop(1,'rgba(8,18,44,.42)');return q})();x.fillRect(0,0,W,990)}
var SAHNE={kategori:'ULAŞIM',kaynak:'TRT Haber',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'yesil',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','saskin'],[BED-.1,'yukari','yukari'],[G[0]+.2,'dinlen','sicak'],[MRM-.1,'yukariSol','yukariSol'],[G[3]+.2,'dinlen','anlat'],[UCR-.1,'ikiEl','gulus'],[G[5]+.15,'dinlen','ciddi'],[BIR-.05,'bir','anlat'],[G[6]+.1,'dinlen','merak'],[ARK-.1,'anlat','merak'],[G[7]+.05,'dinlen','sicak'],[kb('s6',0)+.05,'onay','gulus']])};
