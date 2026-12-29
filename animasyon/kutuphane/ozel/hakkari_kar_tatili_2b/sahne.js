// Okullar tatil! Kar (29 Aralık 2026), avatarlı bölünmüş ekranın üst yarısı. Kara gömülü, kapısı zincirli dev okulla açılır; yer adı sadece s5'te, tabeladaki kar dökülünce görünür.
LAC='#13294B';KREM='#FFF9EE';MER='#E5383B';HAR='#FFC247';TUR='#1C8FA3';
const YR=838,G2=kb('s2',0)-.12,G3=kb('s3',0)-.08,G4=kb('s4',0)-.08,G5=kb('s5',0)-.34,G6=kb('s6',0)-.3;
const kirp_=(f,g)=>{x.save();x.beginPath();f();x.clip();g();x.restore()};
// kapıdaki çapraz zincir ve asma kilit; z: zincir 0..1, k: kilit ölçeği
function zincir(z,k,sal){if(z<=0)return;for(const s of[1,-1]){const N=11,A=-92*s,B=92*s;for(let i=0;i<N*z;i++){const u=(i+.5)/N;grup(mix(A,B,u),mix(-138,-12,u)+Math.sin(u*3.14)*7,Math.atan2(126,B-A),1,()=>{x.beginPath();i%2?x.ellipse(0,0,13,4,0,0,7):x.ellipse(0,0,13,8.5,0,0,7);x.lineWidth=9;x.strokeStyle='#2B2456';x.stroke();x.lineWidth=5;x.strokeStyle=i%2?'#AEB6D2':'#DDE3F4';x.stroke()})}da(A,-138,9,'#2B2456')}
 if(k>0)grup(0,-82,sal,k,()=>{x.beginPath();x.moveTo(-19,6);x.lineTo(-19,-14);x.arc(0,-14,19,3.1416,0);x.lineTo(19,6);x.lineWidth=15;x.strokeStyle='#2B2456';x.stroke();x.lineWidth=9;x.strokeStyle='#DDE3F4';x.stroke();rr(-36,0,72,60,11,HAR,'#2B2456',5);da(0,24,9,'#2B2456');di(-4,26,8,20,'#2B2456')})}
// ---------- okul: taban ortası (0,0), gövde 660 x 270, çatı kulesi 415. o:{duvar,cati,zil,pan (pankart 0..1),yazi,kapi (0..1),bay,don,ic}
const PW=108,PH=98.5;                         // pencere: sınıf sahnesinin (1080 x 985) onda biri
function okul(t,o){const D=o.duvar||'#F2B25C',C=o.cati||'#B8433C',D2=rk(D,'#4A2A66',.28);
 x.fillStyle='rgba(43,36,86,.25)';x.beginPath();x.ellipse(0,4,372,15,0,0,7);x.fill();
 di(-330,-270,660,270,D);di(210,-270,120,270,rk(D,'#4A2A66',.10));di(-330,-24,660,24,D2);
 po([[-352,-262],[352,-262],[322,-306],[-322,-306]],C);po([[-352,-262],[352,-262],[347,-271],[-347,-271]],rk(C,'#2B2456',.35));
 // karlı çatı
 x.fillStyle='#FFFFFF';x.beginPath();x.moveTo(-326,-300);x.quadraticCurveTo(-325,-322,-296,-318);for(let i=0;i<8;i++)x.quadraticCurveTo(-262+i*80,-331+(i%2)*5,-226+i*74,-315);x.quadraticCurveTo(326,-318,326,-300);x.closePath();x.fill();
 // kule ve zil
 di(-82,-352,164,90,D);di(48,-352,34,90,rk(D,'#4A2A66',.12));po([[-104,-348],[104,-348],[0,-420]],C);x.fillStyle='#fff';x.beginPath();x.moveTo(-70,-378);x.quadraticCurveTo(-30,-398,0,-428);x.quadraticCurveTo(28,-404,48,-394);x.quadraticCurveTo(18,-396,0,-408);x.quadraticCurveTo(-28,-384,-70,-378);x.fill();
 x.beginPath();x.moveTo(-36,-274);x.lineTo(-36,-312);x.arc(0,-312,36,3.1416,0);x.lineTo(36,-274);x.closePath();x.fillStyle=rk(D,'#2B2456',.72);x.fill();
 grup(0,-340,(o.zil||0),1,()=>{x.beginPath();x.moveTo(-24,52);x.quadraticCurveTo(-18,44,-17,24);x.quadraticCurveTo(-15,6,0,5);x.quadraticCurveTo(15,6,17,24);x.quadraticCurveTo(18,44,24,52);x.closePath();x.fillStyle=HAR;x.fill();da(-(o.zil||0)*16,55,7,'#C9822B')});
 // pencereler
 [-265,-140,140,265].forEach((a,i)=>{rr(a-PW/2-8,-150-6,PW+16,PH+14,4,KREM);di(a-PW/2,-150,PW,PH,'#5B7FB0');di(a-PW/2,-150,PW,PH*.42,'#7FA3CF');ciz(a,-150,a,-150+PH,6,KREM);ciz(a-PW/2,-104,a+PW/2,-104,6,KREM);rr(a-PW/2-14,-150+PH+4,PW+28,10,4,'#fff')});
 // kapı
 const k=eo(o.kapi||0);rr(-68,-150,136,150,6,KREM);di(-58,-140,116,140,'#7A3B4A');di(-58,-140,116,140,`rgba(255,226,150,${.9*k})`);for(const s of[-1,1]){const w=58*(1-.72*k);po([[s*58,-140],[s*58-s*w,-140+k*9],[s*58-s*w,-k*-6],[s*58,0]],s<0?TUR:'#198577');da(s*58-s*w*.82,-66,5,HAR)}di(-84,-8,168,10,'#D9CFE6');zincir(o.zin||0,o.kil||0,o.kilS||0);
 // pankart
 if(o.pan>0){const h=88*o.pan,w=o.pw||292,sl=o.sal||0;kirp_(()=>x.rect(-w-30,-262,2*w+60,h+18),()=>{grup(0,-256,sl,1,()=>{rr(-w+6,6,2*w,88,8,'rgba(43,36,86,.30)');rr(-w,0,2*w,88,8,o.pk||MER);di(-w,0,2*w,8,rk(o.pk||MER,'#FFFFFF',.25));met(o.yazi,0,49,o.yp||68,KREM)})});if(o.pan<.98)rr(-w-8,-262+h-6,2*w+16,22,11,rk(o.pk||MER,'#2B2456',.3))}}
// ---------- kar, tipi, kar tanesi, kardan adam
function gok(a,b){x.fillStyle=lg(0,330,0,840,[0,a],[1,b]);x.fillRect(-300,-400,1800,1500)}
function tepe(o,k,y,g){x.fillStyle=k;x.beginPath();x.moveTo(-160,YR);for(let i=0;i<=28;i++)x.lineTo(-160+i*52,y-g*(.5+.5*Math.sin(i*.42+o)));x.lineTo(1300,YR);x.fill()}
const kar=(t,n,ru=0,b=1)=>{for(let i=0;i<n;i++){const v=(120+130*rnd(i+7))*(1+ru*.5),r=(3+7*rnd(i+3)**2)*b,y=330+((rnd(i)*640+t*v)%640),a=((rnd(i+40)*1300-t*ru*(700+500*rnd(i+9)))%1300+1300)%1300-110+Math.sin(t*1.1+i)*20;x.globalAlpha=.9;if(ru>.3){x.save();x.translate(a,y);x.rotate(-.22);rr(0,-r*.6,r*(2+ru*7),r*1.2,r*.6,'#fff');x.restore()}else da(a,y,r,'#fff')}x.globalAlpha=1};
function pul(a,b,R,d,k='#fff',lw=.13){grup(a,b,d,1,()=>{x.lineCap='round';x.strokeStyle=k;x.lineWidth=R*lw;x.beginPath();for(let i=0;i<6;i++){const u=i*1.0472,C=Math.cos(u),S=Math.sin(u);x.moveTo(0,0);x.lineTo(C*R,S*R);for(const[q,l]of[[.45,.3],[.72,.24]])for(const s of[-1,1]){x.moveTo(C*R*q,S*R*q);x.lineTo(C*R*q+Math.cos(u+s*.85)*R*l,S*R*q+Math.sin(u+s*.85)*R*l)}}x.stroke();x.lineCap='butt'})}
const dev=(t,L,vy=70)=>L.forEach(([a,b,R],i)=>pul(a+Math.sin(t*1.2+i*2)*26,360+((b-360+t*(vy+i%3*22))%660),R,t*(.5+.2*(i%3))*(i%2?1:-1)));
// kar yığını: tabanı y=b, tepesi h yukarıda
function yigin(a,w,h,b=YR+30,k='#fff',g='#C9DBF2'){x.beginPath();x.moveTo(a-w/2,b);x.bezierCurveTo(a-w*.3,b-h*.2,a-w*.24,b-h,a,b-h);x.bezierCurveTo(a+w*.24,b-h,a+w*.3,b-h*.2,a+w/2,b);x.closePath();x.fillStyle=lg(0,b-h,0,b,[0,k],[1,g]);x.fill()}
const zemin=()=>{x.fillStyle=lg(0,YR,0,YR+130,[0,'#FFFFFF'],[1,'#C3D6F0']);x.fillRect(-200,YR,1500,260);for(let i=0;i<7;i++){x.fillStyle='rgba(90,130,190,.16)';x.beginPath();x.ellipse(-60+i*210,YR+44+(i%2)*24,96,8,0,0,7);x.fill()}};
const cam=(a,s,eg=0)=>grup(a,YR+4,eg*.3,s,()=>{di(-7,-30,14,32,'#5A4048');for(let i=0;i<3;i++)grup(eg*i*14,0,eg*.12*i,1,()=>{po([[-56+i*10,-24-i*42],[56-i*10,-24-i*42],[0,-106-i*42]],i%2?'#23646A':'#1D5159');po([[-34+i*5,-58-i*42],[0,-108-i*42],[34-i*5,-58-i*42],[12,-66-i*42],[0,-54-i*42],[-13,-66-i*42]],'#fff')})});
// üstü karlı kenar: x1..x2 arası dalgalı kar ve buz sarkıtları
function saçak(a,b,y,h,buz=1,n=7){const w=(b-a)/n;if(buz)for(let i=0;i<n*2;i++){const q=a+(i+.5)*w/2,l=16+26*rnd(i+a);po([[q-7,y-2],[q+7,y-2],[q,y+l]],'#CFE6FA')}x.fillStyle='#fff';x.beginPath();x.moveTo(a-10,y);x.quadraticCurveTo(a-14,y-h*.9,a+w*.4,y-h);for(let i=1;i<n;i++)x.quadraticCurveTo(a+i*w-w*.1,y-h*(1.12+.12*(i%2)),a+i*w+w*.4,y-h*.96);x.quadraticCurveTo(b+14,y-h*.9,b+10,y);for(let i=n-1;i>=0;i--)x.quadraticCurveTo(a+(i+.5)*w,y+12+6*(i%2),a+i*w,y);x.fill()}
function kardan(px,py,s,t,sap=1){grup(px,py,Math.sin(t*2.4)*.03,s,()=>{const top=(b,r)=>da(0,b,r,(()=>{const g=x.createRadialGradient(-r*.35,b-r*.4,r*.1,0,b,r);g.addColorStop(0,'#fff');g.addColorStop(.7,'#EEF5FF');g.addColorStop(1,'#B4CBEA');return g})());
 x.lineCap='round';for(const q of[-1,1]){const w=q>0?Math.sin(t*7)*.25:-1.05;grup(q*66,-168,w,1,()=>{ciz(0,0,q*78,-58,10,'#6B4530');ciz(q*56,-42,q*66,-78,7,'#6B4530');ciz(q*56,-42,q*92,-38,7,'#6B4530')})}x.lineCap='butt';
 x.fillStyle='rgba(20,50,100,.2)';x.beginPath();x.ellipse(0,4,118,15,0,0,7);x.fill();top(-78,96);top(-196,72);
 da(0,-178,8,LAC);da(0,-212,8,LAC);top(-296,58);
 rr(-58,-256,116,26,13,MER);grup(34,-240,.15+Math.sin(t*4)*.08,1,()=>rr(-13,0,28,72,8,'#C42A30'));
 da(-20,-308,8,LAC);da(20,-308,8,LAC);po([[-4,-298],[-4,-284],[52,-286]],'#FF8A2B');x.beginPath();x.arc(0,-290,30,.45,2.2);x.strokeStyle=LAC;x.lineWidth=5;x.stroke();
 if(sap)grup(0,-342,-.08,1,()=>{rr(-60,-6,120,15,7,LAC);rr(-38,-72,76,70,8,LAC);di(-38,-24,76,14,MER)})})}
// kar bulutuyla sahne geçişi: q 0..1, 0.5'te ekran bembeyaz
function savur(q){if(q<=0||q>=1)return;const a=mix(1500,-1700,eio(q));x.fillStyle='#fff';x.fillRect(a,300,1300,700);for(let i=0;i<10;i++){da(a+10+(i%2)*40,330+i*72,110+30*rnd(i),'#fff');da(a+1290-(i%2)*40,330+i*72,110+30*rnd(i+5),'#fff');da(a-150-90*rnd(i),350+i*68,20+22*rnd(i+3),'#fff')}}
// ---------- 1: kara gömülü, zincirli okul
const T1=kb('s1',1);
function A(t){gok('#2F6FC4','#BFE0F8');isik(470,560,560,'255,255,255',.55);tepe(1,'#9CC1E8',690,90);tepe(3,'#7FABDC',760,56);cam(1010,1.5);zemin();kar(t,40);
 dev(t,[[70,470,54],[1010,410,46],[800,400,34]],80);const l=t-T1,e=.93+.07*asma(t/.4,2.2);
 grup(460,YR,0,1.17*e,()=>{okul(t,{duvar:'#F5A83C',cati:'#B23A3A',zil:Math.sin(t*13)*.4*Math.exp(-t*.9),pan:1,pw:346,yp:85,sal:.03*Math.exp(-t*3)*Math.cos(t*12),yazi:'OKULLAR TATİL!',zin:1,kil:l<-.12?0:1.1+1.1*(1-eo((l+.12)/.16)),kilS:son_(l-.04,15,5)*.35});
  saçak(-346,346,-268,46,0,8);[-265,-140,140,265].forEach(a=>{yigin(a,130,34,-46)});yigin(-262,330,84,20);yigin(262,320,92,20);yigin(-90,120,20,8);yigin(94,130,22,8)});
 kardan(960,YR+34,1.12*e,t);
 kirp_(()=>x.rect(-100,672,1300,400),()=>{dev(t,[[640,560,42],[60,700,50],[800,860,40]],80);kar(t+5,34,0,1.7)})}
// ---------- 2: kara gömülen servis, sonra tipi
const TP=kb('s2',3);
function Bb(t){const f=eio((t-TP+.25)/.6),h=eio((t-G2-.1)/1.5);gok(rk('#5D93D3','#33517F',f),rk('#D5E9FA','#8FA9CB',f));tepe(5,rk('#A8C8EA','#7D98BF',f),700,80);cam(95,1.35,-f+f*Math.sin(t*9)*.12);cam(1000,1.7,-f+f*Math.sin(t*8+1)*.12);zemin();kar(t,60,f*.9,1.25);
 grup(455,YR+8,Math.sin(t*17)*.004*f,1.12,()=>{x.fillStyle='rgba(20,50,100,.25)';x.beginPath();x.ellipse(0,4,330,14,0,0,7);x.fill();
  for(const a of[-185,180]){da(a,-34,46,'#1B2436');da(a,-34,22,'#AAB6CC')}
  rr(-300,-270,600,232,[34,44,14,14],HAR);di(-300,-112,600,16,LAC);di(-300,-62,600,24,'#E09A22');for(let i=0;i<4;i++){rr(-276+i*108,-236,94,92,10,'#5C87B8');po([[-262+i*108,-144],[-232+i*108,-236],[-206+i*108,-236],[-236+i*108,-144]],'rgba(255,255,255,.28)')}
  rr(166,-240,112,186,10,'#5C87B8');ciz(222,-240,222,-54,6,HAR);da(292,-78,13,'#FFF3C0');rr(-150,-104+4,270,36,6,LAC);met('OKUL TAŞITI',-15,-81,28,KREM);
  saçak(-300,300,-262,mix(20,104,h),1,7);yigin(-200,430,mix(30,132,h),18);yigin(190,420,mix(24,112,h),18);yigin(0,420,mix(14,74,h),18)});
 // rüzgâra karşı yürüyen yetişkin
 {const px=925-(t-G2)*26*(1-.4*f);FIGUR.ciz(px,YR+6,300,{gor:'yan',yon:-1,ten:'#E0A880',sac:'#2B2A33',ust:MER,alt:'#23345A',ayakkabi:'#1B2436',kol:'uzun',altBoy:'uzun',egim:.1+.2*f,bas:.05+.12*f,...FIGUR.yuru((925-px)/34,.4)});yigin(px,170,34,YR+30)}
 if(f>0){kar(t+3,46,f*1.5,1.5);for(let i=0;i<7;i++){const q=((t*1.5+rnd(i)*3)%1.2)/1.2,y=430+i*66,a=mix(1200,-500,q);x.globalAlpha=.55*f;x.lineCap='round';x.lineWidth=9;x.strokeStyle='#fff';x.beginPath();x.moveTo(a,y);x.bezierCurveTo(a+130,y-34,a+230,y+34,a+380,y);x.stroke()}x.lineCap='butt';x.globalAlpha=1}
 dev(t,[[860,470,50],[60,640,44],[620,400,38]],110)}
// ---------- 3: anaokulundan liseye dört kapı
const KAP4=[['ANAOKULU','#F58CA8','#E8577D'],['İLKOKUL','#FFC861','#E89A1F'],['ORTAOKUL','#7FCFB4','#2F9E83'],['LİSE','#9DB2F2','#5670CF']];
function Cc(t){gok('#3E7FCB','#D8ECFB');isik(540,640,600,'255,255,255',.5);tepe(2,'#A5C6EA',650,90);zemin();kar(t,44);const a0=kb('s3',0),a1=kb('s3',1)+.12,dy=kb('s3',3);
 dev(t,[[60,420,42],[1020,430,46],[540,700,40]],80);KAP4.forEach(([m,k,d],i)=>{const e=asma((t-mix(a0,a1,i/3)+.1)/.32,1),px=147+i*262,c0=t-dy-i*.09;if(e<=0)return;grup(px,YR+6,0,e,()=>{rr(-120,-286,240,290,[14,14,0,0],k);di(84,-286,36,290,d);let p=44;while((x.font=F(900,p),x.measureText(m).width)>212)p--;rr(-120,-262,240,64,0,LAC);met(m,0,-228,p,KREM);
   rr(-74,-176,148,180,8,KREM);di(-62,-164,124,168,d);ciz(0,-164,0,0,5,KREM);da(-13,-80,6,HAR);da(13,-80,6,HAR);
   grup(0,-12,0,.92,()=>zincir(eo((c0+.12)/.25),c0>0?1+1.1*(1-eo(c0/.16)):0,son_(c0-.04,15,5)*.35));saçak(-126,126,-280,46,1,4);yigin(-98,120,50,22);yigin(98,120,44,22)})});
 const q=asma((t-dy+.04)/.28,1.1);if(q>0)grup(540,464,-.012+son_(t-dy-.2,12,5)*.04,q,()=>{rr(-332+7,-56+9,664,112,18,'rgba(19,41,75,.3)');rr(-332,-56,664,112,18,MER);met('BUGÜN DERS YOK',0,4,70,KREM)});
 kirp_(()=>x.rect(-100,650,1300,400),()=>kar(t+4,30,0,1.6))}
// ---------- 4 ve 5: karla kaplı tabela; yer adı ancak s5'te kar dökülünce
const HKB=kb('s5',0),YKB=kb('s5',3);
function dokul(l,yo){if(l<=0)rr(-362,yo-88,724,168,34,'#fff');for(let i=0;i<22;i++){const a=-335+(i%11)*67+rnd(i)*20,b=yo-66+Math.floor(i/11)*80,g=l-rnd(i+3)*.08;const y=b+(g>0?1300*g*g:0);da(a+(g>0?(rnd(i+8)-.5)*160*g:0),y,54*(g>0?Math.max(.25,1-g*.7):1),l<=0||i%3?'#fff':'#E3EEFC')}}
function Dd(t){const z=eio((t-G5)/.5),g=eio((t-HKB+.15)/.5);gok(rk('#1D3C74','#2F78CF',g),rk('#7FA6D8','#CBE6FB',g));isik(mix(370,540,z),600,560,g>.5?'255,255,255':'255,236,190',.5);tepe(1,rk('#5C82BC','#9CC1E8',g),680,110);tepe(4,rk('#4A70AC','#7FABDC',g),760,60);cam(60,1.2);cam(1020,1.4);zemin();kar(t,60,0,1.3);dev(t,[[70,430,40],[1010,400,46],[200,880,36],[620,600,40]],90);
 const s4=eo((t-G4-.1)/.4),sx=mix(372,540,z),sy=mix(592,602,z)+(1-s4)*60,s=mix(.9,1.36,z);
 grup(sx,sy,son_(t-HKB-.05,14,4)*.02+son_(t-YKB-.05,14,4)*.02,s,()=>{for(const a of[-220,220])di(a-11,130,22,(YR+22-sy)/s-130,'#7C8AA6');rr(-358,-152,716,304,24,'#fff');rr(-346,-140,692,280,16,'#1457B8');
  if(t>HKB-.12){met('HAKKARİ MERKEZ',0,-72,72,'#fff');if(t>YKB-.12)met('YÜKSEKOVA',0,72,96,'#fff');const v=asma((t-kb('s5',2)+.02)/.2,1);if(v>0)grup(0,2,0,v,()=>met('ve',0,0,40,HAR))}
  const a=t-HKB+.1,b=t-YKB+.1;if(b<.9)kirp_(()=>x.rect(-440,-26,880,1000),()=>dokul(b,75));if(a<.9)kirp_(()=>x.rect(-440,-400,880,a>0?1400:470),()=>dokul(a,-72));
  if(b<=0)for(let i=0;i<13;i++)po([[-330+i*54,140],[-312+i*54,140],[-321+i*54,172+26*rnd(i)]],'#DCEBFA');if(a<=0){x.lineCap='round';x.strokeStyle='#D3E3F6';x.lineWidth=7;for(const[q,w,h]of[[-250,-70,70],[230,-78,80],[-240,62,90],[250,70,60],[-120,118,50],[130,112,46]]){x.beginPath();x.moveTo(q-h,w);x.quadraticCurveTo(q,w+20,q+h,w);x.stroke()}x.lineCap='butt'}saçak(-350,350,-140,46,0,7);
  const w=asma((t-kb('s4',1)+.12)/.3,1.3)*(1-eio((t-HKB+.3)/.2));if(w>0)grup(0,0,Math.sin(t*3)*.07,w,()=>met('?',0,14,330,MER))});
 yigin(sx-220*s,260,60);yigin(sx+220*s,260,54);
 // telefon: arkadaşa mesaj
 const p=asma((t-kb('s4',2)+.05)/.4,.8)*(1-eio((t-G5+.05)/.35));if(p>0)grup(884,mix(1200,640,cl(p,0,1.05)),.05+Math.sin(t*2)*.015,1,()=>{rr(-158+8,-226+10,316,452,42,'rgba(10,25,55,.35)');rr(-158,-226,316,452,42,'#0E1A33');rr(-144,-212,288,424,30,'#E6F0FB');rr(-144,-212,288,62,[30,30,0,0],TUR);met('Arkadaşım',0,-179,34,'#fff',800);
  const m=(l,b,T,k,f,sol)=>{const e=asma(l/.26,1);if(e>0)grup(sol?-130:130,b,0,e,()=>{x.font=F(800,34);const w=x.measureText(T).width+36;rr(sol?0:-w,-34,w,68,22,k);met(T,sol?w/2:-w/2,2,34,f,800)})};
  m(t-kb('s4',2)-.2,-98,'Okullar tatil!','#1C8FA3','#fff');m(t-kb('s4',4),-14,'Sence neresi?','#1C8FA3','#fff');
  const n=asma((t-kb('s4',5)-.1)/.26,1);if(n>0)grup(-130,84,0,n,()=>{rr(0,-40,150,80,26,'#fff');for(let i=0;i<3;i++)da(42+i*33,Math.sin(t*9-i*.9)*7,10,'#7C8AA6')});pul(100,170,30,t,'#9CC1E8')});
 if(t>HKB){const e=asma((t-HKB-.35)/.3,.9);if(e>0)grup(540,872,0,e,()=>{rr(-196,-42,392,84,20,MER);met('29 ARALIK SALI',0,3,46,KREM)})}
 x.save();x.beginPath();x.rect(-50,330,86,700);x.rect(1044,330,90,700);x.clip();kar(t+6,60,0,1.6);x.restore()}
// ---------- 6: kapanış
function kapanis(t){const l=t-G6;if(l<=0)return;x.save();x.beginPath();x.arc(540,BOL,eio(l/.4)*1250,0,7);x.clip();gok('#1C63BE','#A9D3F6');zemin();kar(t,46);kardan(930,YR+40,1.0,t);dev(t,[[60,420,42],[1030,400,38],[300,900,40]],90);const e=asma((l-.12)/.3,.8);
 if(e>0)grup(430,620,-.015,e,()=>{met('Takip et',0,-90,170,'#fff');rr(-370,30,740,132,22,MER);met('@sabahabertr',0,98,90,KREM);saçak(-366,366,34,26,0,7)});x.restore()}
function sahne(t){const g=[[G2,A,Bb],[G3,Bb,Cc],[G4,Cc,Dd]];let f=t<G2?A:t<G3?Bb:t<G4?Cc:Dd;const z=t<G2?1+.04*eio(t/2):1;
 x.save();x.translate(540,620);x.scale(z,z);x.translate(-540,-620);f(t);x.restore();for(const[a]of g)savur((t-a+.22)/.44);kapanis(t)}
var SAHNE={kategori:'EĞİTİM',kaynak:'AA',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'turuncu',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','saskin'],[kb('s1',1)-.15,'ikiEl','gulus'],[kb('s2',0),'dinlen','anlat'],[kb('s2',3)-.05,'yukari','yukari'],[kb('s3',0),'dinlen','anlat'],[kb('s3',3)-.05,'anlat','saskin'],[kb('s4',0)-.1,'dinlen','merak'],[kb('s4',4)-.05,'anlatSol','sicak'],[G5,'dinlen','merak'],[kb('s5',0),'yukariSol','yukariSol'],[kb('s6',0),'onay','gulus']])};
