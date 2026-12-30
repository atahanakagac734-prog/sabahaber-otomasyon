// Bir ülkede 564 okul kapandı (30 Aralık 2026), avatarlı bölünmüş ekranın üst yarısı. Yer adı hiçbir karede yazmaz; tabela, bayrak, harita yok.
// Okulun arkasındaki dikenli gölgenin ne olduğu ancak s4'te "grip" kelimesinde aydınlanır.
LAC='#1D1748';KREM='#FFF6E6';MER='#FF4B55';HAR='#FFD043';TUR='#1FA08F';
const YR=838,YES='#8BE04E',GR=['#E2FFB0','#7FD63C','#2C7A2A','#4BA52E','#FFF27A'],G2=kb('s2',0)-.12,G3=kb('s3',0)-.12,G4=kb('s4',0)-.12,G5=kb('s5',0)-.12,G6=kb('s6',0)-.28;
const kirp_=(f,g)=>{x.save();x.beginPath();f();x.clip();g();x.restore()};
// ---------- grip virüsü (yüzsüz, dikenli top) ve karanlık gölgesi
function virus(a,b,R,t,e=1,k=KOR,f=0){if(e<=0)return;const n=R<24?9:14,nb=1+.03*Math.sin(t*2.8+f),d=t*.38+f;grup(a,b,0,e*nb,()=>{
 for(let i=0;i<n;i++){const u=d+i*6.2832/n+.05*Math.sin(t*3+i*2.1+f),l=R*(1.27+.05*Math.sin(t*2.4+i*1.7)+(i%2)*.06);x.save();x.rotate(u);po([[R*.8,-R*.10],[l,-R*.045],[l,R*.045],[R*.8,R*.10]],k[3]);x.beginPath();x.ellipse(l,0,R*.095,R*.17,0,0,7);x.fillStyle=k[4];x.fill();x.beginPath();x.ellipse(l-R*.045,0,R*.05,R*.15,0,0,7);x.fillStyle=k[3];x.fill();x.restore()}
 const g=x.createRadialGradient(-R*.35,-R*.4,R*.08,0,0,R);g.addColorStop(0,k[0]);g.addColorStop(.5,k[1]);g.addColorStop(1,k[2]);da(0,0,R,g);
 if(R>=24)kirp_(()=>x.arc(0,0,R,0,7),()=>{for(let i=0;i<9;i++){const u=d+i*2.4,q=R*(.2+.085*i),z=Math.sqrt(1-(q/R)**2*.8),c=R*(.10+.035*(i%3));x.save();x.translate(Math.cos(u)*q,Math.sin(u)*q);x.rotate(u);x.scale(z,1);da(R*.02,R*.03,c*1.12,k[2]);da(0,0,c,i%3==1?k[4]:k[3]);da(-c*.28,-c*.3,c*.34,'rgba(255,255,255,.45)');x.restore()}});
 x.beginPath();x.ellipse(-R*.42,-R*.5,R*.2,R*.1,-.75,0,7);x.fillStyle='rgba(255,255,255,.6)';x.fill()})}
function golge(a,b,R,t,e,k='#0F0B2C',al=1){if(e<=0)return;const n=14,d=t*.38;x.save();x.globalAlpha=al;grup(a,b,0,e*(1+.03*Math.sin(t*2.8)),()=>{x.shadowColor='rgba(170,240,90,.9)';x.shadowBlur=34;da(0,0,R,k);x.shadowBlur=0;for(let i=0;i<n;i++){const u=d+i*6.2832/n+.05*Math.sin(t*3+i*2.1),l=R*(1.27+.05*Math.sin(t*2.4+i*1.7)+(i%2)*.06);x.save();x.rotate(u);po([[R*.8,-R*.10],[l,-R*.045],[l,R*.045],[R*.8,R*.10]],k);x.beginPath();x.ellipse(l,0,R*.095,R*.17,0,0,7);x.fillStyle=k;x.fill();x.restore()}da(0,0,R,k)});x.restore()}
function zincir(z,k,sal){if(z<=0)return;for(const s of[1,-1]){const N=11,A=-92*s,B=92*s;for(let i=0;i<N*z;i++){const u=(i+.5)/N;grup(mix(A,B,u),mix(-138,-12,u)+Math.sin(u*3.14)*7,Math.atan2(126,B-A),1,()=>{x.beginPath();i%2?x.ellipse(0,0,13,4,0,0,7):x.ellipse(0,0,13,8.5,0,0,7);x.lineWidth=9;x.strokeStyle='#2B2456';x.stroke();x.lineWidth=5;x.strokeStyle=i%2?'#AEB6D2':'#DDE3F4';x.stroke()})}da(A,-138,9,'#2B2456')}
 if(k>0)grup(0,-82,sal,k,()=>{x.beginPath();x.moveTo(-19,6);x.lineTo(-19,-14);x.arc(0,-14,19,3.1416,0);x.lineTo(19,6);x.lineWidth=15;x.strokeStyle='#2B2456';x.stroke();x.lineWidth=9;x.strokeStyle='#DDE3F4';x.stroke();rr(-36,0,72,60,11,HAR,'#2B2456',5);da(0,24,9,'#2B2456');di(-4,26,8,20,'#2B2456')})}
// ---------- okul: taban ortası (0,0), gövde 660 x 270, kule 415; o.isik: pencere ışığı 0..1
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
 [-265,-140,140,265].forEach((a,i)=>{rr(a-PW/2-8,-150-6,PW+16,PH+14,4,KREM);{const q=o.isik??1;di(a-PW/2,-150,PW,PH,rk('#2A2350','#FFD66B',q));di(a-PW/2,-150,PW,PH*.42,rk('#352C63','#FFEAA8',q));ciz(a,-150,a,-150+PH,6,KREM);ciz(a-PW/2,-104,a+PW/2,-104,6,KREM)}rr(a-PW/2-14,-150+PH+4,PW+28,10,4,'#fff')});
 // kapı
 const k=eo(o.kapi||0);rr(-68,-150,136,150,6,KREM);di(-58,-140,116,140,'#7A3B4A');di(-58,-140,116,140,`rgba(255,226,150,${.9*k})`);for(const s of[-1,1]){const w=58*(1-.72*k);po([[s*58,-140],[s*58-s*w,-140+k*9],[s*58-s*w,-k*-6],[s*58,0]],s<0?TUR:'#198577');da(s*58-s*w*.82,-66,5,HAR)}di(-84,-8,168,10,'#D9CFE6');zincir(o.zin||0,o.kil||0,o.kilS||0);}
// ---------- hava
function gok(a,b){x.fillStyle=lg(0,330,0,840,[0,a],[1,b]);x.fillRect(-1200,-400,3600,1500)}
const yil=(t,n=34)=>{for(let i=0;i<n;i++){x.globalAlpha=.35+.4*Math.sin(t*2+i)**2;da(rnd(i+2)*1080,350+rnd(i+60)*330,1.5+2*rnd(i+5),'#fff')}x.globalAlpha=1};
function tepe(o,k,y,g){x.fillStyle=k;x.beginPath();x.moveTo(-160,YR+4);for(let i=0;i<=28;i++)x.lineTo(-160+i*52,y-g*(.5+.5*Math.sin(i*.42+o)));x.lineTo(1300,YR+4);x.fill()}
const kar=(t,n,b=1)=>{for(let i=0;i<n;i++){const v=60+70*rnd(i+7),y=330+((rnd(i)*640+t*v)%640);x.globalAlpha=.85;da(rnd(i+40)*1120-20+Math.sin(t*.9+i)*18,y,(2.5+4*rnd(i+3))*b,'#fff')}x.globalAlpha=1};
const zemin=()=>{x.fillStyle=lg(0,YR,0,YR+130,[0,'#D9DCF7'],[1,'#8E8FCB']);x.fillRect(-300,YR,1700,260)};
// yazı plakası: üstte küçük etiket, altında dev rakam ve söz
const gen=(m,p)=>{x.font=F(900,p);return x.measureText(m).width};
function hap(m,a,b,p,f,y,e=1,r=0){if(e<=0)return;const w=gen(m,p)+p*.9;grup(a,b,r,e,()=>{rr(-w/2+5,-p*.72+7,w,p*1.44,p*.36,'rgba(10,6,40,.4)');rr(-w/2,-p*.72,w,p*1.44,p*.36,f);met(m,0,p*.06,p,y)})}
function golgeli(m,a,b,p,f){x.save();x.lineJoin='round';x.font=F(900,p);x.textAlign='center';x.textBaseline='middle';x.lineWidth=p*.17;x.strokeStyle=LAC;x.strokeText(m,a,b+p*.03);x.restore();met(m,a,b,p,f)}
const bin=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,'.');
// sahne geçişi: iki kanatlı dev okul kapısı kapanır, kilitlenir, açılır (q 0..1)
function kapilar(q){if(q<=0||q>=1)return;const k=q<.45?eio(q/.45):q<.58?1:1-eio((q-.58)/.42);for(const s of[-1,1]){const a=540+s*mix(700,0,k);x.save();x.translate(a,0);x.scale(s,1);di(0,-50,700,1050,s<0?'#C43F4B':'#B03643');di(0,-50,16,1050,'#7D2233');for(const y of[84,372,660]){rr(70,y,390,240,14,'#8F2A3A');rr(84,y+14,362,212,8,s<0?'#D65762':'#C24B57')}rr(26,600,24,120,12,HAR);x.restore()}
 const z=asma((q-.36)/.12,1.4)*(q<.6?1:1-eio((q-.6)/.12));if(z>0)grup(540,700,0,2.1*z,()=>zincir(1,1,0))}
// ---------- 1: gölgenin önünde kilitlenen okul, 564'e koşan sayaç
const TK=kb('s1',4),S0=[[-20,.30,0],[118,.36,1],[968,.36,2],[1098,.30,3]];
function A(t){gok('#171449','#8A4F9E');yil(t);const l=t-TK,p=eo((t+.25)/1.6);
 isik(540,600,520,'190,240,110',.34);golge(540,mix(650,612,p),mix(210,240,p),t,1);
 tepe(1,'#3A2C74',730,70);tepe(3,'#2C2162',790,50);zemin();
 S0.forEach(([a,s,i])=>{const c0=t-mix(.35,TK-.1,i/3.6);grup(a,YR-34,0,s,()=>okul(t,{duvar:['#D77B5B','#C9A24B','#7E8FD0','#B86FA0'][i],cati:'#5A2B63',isik:1-eo(c0/.15),zin:eo((c0+.1)/.2),kil:c0>0?1.7:0}))});
 grup(540,YR+10,0,.70*(1+.012*Math.exp(-Math.max(0,l)*6)*(l>0?1:0)),()=>okul(t,{duvar:'#F2A541',cati:'#A8324A',isik:1-eo((l+.02)/.14),zil:Math.sin(t*13)*.42*Math.exp(-t*.7),kapi:1-eio((l+.28)/.2),zin:eo((l+.12)/.2),kil:l<0?0:1.25+1.3*(1-eo(l/.16)),kilS:son_(l-.04,15,5)*.35}));
 kar(t,40);
 const n=l>-.35?564:Math.min(564,mix(390,564,eo((t+.15)/(TK-.2)))),e=.94+.06*asma(t/.35,2);
 grup(540,512,0,e*(1+.07*Math.exp(-Math.max(0,l)*7)*(l>0?1:0)),()=>{const a=bin(n),b=' OKUL KAPANDI',p=90,wa=gen('564',p),wb=gen(b,p),x0=-(wa+wb)/2;golgeli(a,x0+wa/2,0,p,HAR);golgeli(b,x0+wa+wb/2,0,p,KREM)});
 hap('BİR ÜLKEDE',540,432,46,MER,'#fff',e)}
// ---------- 2: bir boş sınıftan binlerce sınıfa geri çekilen kamera; ışıklar söner
const TB=kb('s2',4);
function oda(i,j,q,ay){const W_=236,H_=170;rr(4,4,W_-8,H_-8,8,rk('#322A78',['#FFD97A','#FFCB66','#FFE39A'][(i*7+j*3+99)%3],q));if(!ay)return;const K=(a,b)=>rk(a,b,q);
 rr(64,20,108,52,4,K('#1F1958','#2B6B58'));di(70,74,96,4,K('#2C2560','#A9662F'));for(let k=0;k<3;k++){const a=34+k*64;rr(a,104,42,9,3,K('#51459F','#B9702F'));di(a+5,113,5,34,K('#51459F','#8A4F22'));di(a+32,113,5,34,K('#51459F','#8A4F22'));rr(a+10,124,22,6,2,K('#5E51B0','#E9483F'));di(a+13,130,4,18,K('#51459F','#8E2A2A'))}di(4,148,W_-8,18,K('#282163','#E0A651'))}
function B(t){di(-400,0,1900,1200,'#120E38');const s=mix(3.1,.86,eio((t-G2-.05)/(TB-G2+.1)))*mix(1,.93,eo((t-TB)/1.4));x.save();x.translate(540,680);x.scale(s,s);x.translate(-118,-85);const nx=Math.ceil(560/236/s)+1,ny=Math.ceil(360/170/s)+1;
 for(let i=-nx;i<=nx;i++)for(let j=-ny;j<=ny;j++){const d=Math.hypot(i,j)*.075+rnd(i*13+j*7)*.12;x.save();x.translate(i*236,j*170);oda(i,j,1-eo((t-TB-d+.05)/.13),1);x.restore()}x.restore();
 // sınıfların üstünden geçen dikenli gölge
 golge(mix(-300,860,eio((t-G2)/2.6)),690,140,t,1);
 x.fillStyle=lg(0,330,0,600,[0,'rgba(15,10,45,.95)'],[.62,'rgba(15,10,45,.85)'],[1,'rgba(15,10,45,0)']);x.fillRect(-200,-50,1500,650);
 const e=asma((t-kb('s2',0)+.08)/.32,.9),n=10865*eo((t-kb('s2',0)+.05)/(kb('s2',3)-kb('s2',0)+.1));if(e>0)grup(540,462,0,e,()=>{const p=116,wa=gen('10.865',p),wb=gen(' SINIF',p),x0=-(wa+wb)/2;{const m=bin(Math.max(1,n));golgeli(m,x0+wa-gen(m,p)/2,0,p,HAR)};golgeli(' SINIF',x0+wa+wb/2,0,p,KREM)});
 const f=asma((t-TB+.02)/.28,1.2);if(f>0)hap('BOŞ KALDI',540,770,78,MER,'#fff',f,-.03)}
// ---------- 3: kar değil; beş sıradan biri boş
const DG=kb('s3',2),BE=kb('s3',3),BI=kb('s3',5),GL=kb('s3',6),DU=kb('s3',8);
function pul(a,b,R,d,k){grup(a,b,d,1,()=>{x.lineCap='round';x.strokeStyle=k;x.lineWidth=R*.13;x.beginPath();for(let i=0;i<6;i++){const u=i*1.0472,C=Math.cos(u),S=Math.sin(u);x.moveTo(0,0);x.lineTo(C*R,S*R);for(const[q,l]of[[.45,.3],[.72,.24]])for(const s of[-1,1]){x.moveTo(C*R*q,S*R*q);x.lineTo(C*R*q+Math.cos(u+s*.85)*R*l,S*R*q+Math.sin(u+s*.85)*R*l)}}x.stroke();x.lineCap='butt'})}
const CK=['#FF6B5E','#36B3A8','#FFB52E','#5B8DEF','#B06AD9'];
function canta(k,kes){if(kes){x.setLineDash([13,10]);x.lineWidth=5;x.strokeStyle='#FFF6E6';x.beginPath();x.roundRect(-44,-112,88,112,[34,34,14,14]);x.stroke();x.setLineDash([]);return}x.beginPath();x.arc(0,-112,17,3.14,0);x.lineWidth=9;x.strokeStyle=rk(k,'#1D1748',.4);x.stroke();rr(-44,-112,88,112,[34,34,14,14],k);rr(-44,-112,20,112,[34,0,0,14],rk(k,'#1D1748',.2));rr(-31,-54,62,42,10,rk(k,'#FFFFFF',.22));ciz(-31,-40,31,-40,4,rk(k,'#1D1748',.4));da(12,-36,5,HAR);ciz(-30,-76,30,-76,5,rk(k,'#1D1748',.35))}
function sira(k,o){// ayak ucu (0,0); masa üstü -128
 di(-74,-120,12,120,'#6B4A86');di(62,-120,12,120,'#6B4A86');rr(-88,-136,176,20,7,'#E9A24E');di(-82,-118,164,9,'#B86F33');rr(-46,-78,92,14,6,rk(k,'#1D1748',.15));di(-38,-64,9,64,'#54397A');di(29,-64,9,64,'#54397A')}
function Cc(t){const g=t>BE-.32?1:0,dk=eo((t-DU+.02)/.14);if(!g){// kar tanesi ve çarpı
  gok('#2456B8','#9CD0FA');isik(540,650,460,'255,255,255',.5);kar(t*2.2,70,1.5);const c0=t-DG,q=asma((t-G3+.12)/.35,1);pul(540,642+son_(c0,16,5)*18,190*q,t*.35,'#fff');
  for(const[s,d]of[[1,0],[-1,.13]]){const k=eo((c0-d+.04)/.14);if(k>0){x.lineCap='round';ciz(540-s*210,440,mix(540-s*210,540+s*210,k),mix(440,846,k),62,'#fff');ciz(540-s*210,440,mix(540-s*210,540+s*210,k),mix(440,846,k),42,MER);x.lineCap='butt'}}return}
 di(-200,-50,1500,1050,rk('#4F3F9C','#17123F',dk));isik(540,560,560,'255,226,150',.45*(1-dk));di(-200,YR-8,1500,200,rk('#3A2C78','#100C31',dk));
 rr(150,372,780,206,14,'#A9662F');rr(166,386,748,178,8,rk('#2A6E5B','#12302F',dk));
 const l=t-BI,gd=eio((t-GL+.05)/.45);
 [0,1,2,3,4].forEach(i=>{const e=asma((t-BE-i*.09+.22)/.28,.9);if(e<=0)return;const px=112+i*214,b=i==3;grup(px,YR+18,0,e*1.06,()=>{if(b&&l>-.1)isik(0,-130,190,'255,80,90',.6*eo((l+.1)/.2));sira(CK[i]);if(b){if(gd<1)grup(0,-136-son_(l,14,5)*16-gd*150,gd*.5,1,()=>{x.globalAlpha=1-gd;canta(CK[i]);x.globalAlpha=1});if(gd>0){x.globalAlpha=gd;grup(0,-136,0,1,()=>canta(0,1));met('?',0,-190,76,HAR);x.globalAlpha=1}}else grup(0,-136,0,1,()=>canta(CK[i]))})});
 if(dk>0){x.fillStyle=`rgba(12,8,40,${.35*dk})`;x.fillRect(-200,-50,1500,1050)}
 const m=asma((t-BE+.1)/.3,.8);if(t<DU-.08){if(m>0){const v=l>-.05;met('5 ÖĞRENCİDEN 1’İ'.replace('’',"'"),540,486,80*m,v?HAR:KREM)}}
 else{met('DERS DURUYOR',540,486,92*asma((t-DU+.08)/.2,1.2),MER);grup(540,836,son_(t-DU-.04,15,5)*.2,1.75*(1+.9*(1-eo((t-DU+.03)/.16))),()=>zincir(1,1.25,0))}}
// ---------- 4: karanlıkta gölge, "grip" denince aydınlanır
const TG=kb('s4',3);
function ev(a,b,s,k,t,i){grup(a,b,0,s,()=>{di(-70,-96,140,96,k);di(30,-96,40,96,rk(k,'#1D1748',.25));po([[-88,-92],[88,-92],[0,-168]],'#4A2E72');po([[-60,-120],[60,-120],[0,-172]],'#E9EAFB');di(38,-164,20,42,'#4A2E72');rr(-46,-74,50,48,4,KREM);di(-41,-69,40,38,'#FFD66B');ciz(-21,-69,-21,-31,4,KREM);rr(18,-56,32,56,4,'#7A3B4A');for(let j=0;j<3;j++){const q=((t*.5+j/3+i*.2)%1);x.globalAlpha=.4*(1-q);da(48+q*22,-170-q*70,9+q*15,'#fff')}x.globalAlpha=1})}
function Dd(t){const l=t-TG,g=eo((l+.03)/.22);gok(rk('#0E0B2B','#173F3B',g),rk('#2B2160','#7CC36A',g));if(g<1)yil(t,26);const VX=540,VY=622;isik(VX,VY,mix(300,620,g),'225,255,150',mix(.22,.6,g));
 if(l>0){const q=eo(l/.55);x.save();x.translate(VX,VY);x.rotate(t*.05);for(let i=0;i<16;i++){x.rotate(6.2832/16);po([[0,0],[mix(200,1500,q),-mix(30,57,q)],[mix(200,1500,q),mix(30,57,q)]],'rgba(240,255,190,.16)')}x.restore()}
 tepe(2,rk('#1B1547','#2F6B52',g),790,46);
 if(l<.02)golge(VX,VY,172+8*Math.sin(t*5),t,.92+.08*eo((t-G4)/.5));else{[[96,470,40,1],[978,470,44,2],[226,612,34,3],[862,630,38,4],[330,420,24,5],[770,404,26,6]].forEach(([a,b,R,f])=>{const q=eo(l/.5);virus(mix(VX,a,q)+Math.sin(t*1.3+f)*8,mix(VY,b,q)+Math.cos(t*1.6+f)*9,R,t,mix(.4,1,q),GR,f)});virus(VX,VY-22*g+Math.sin(t*2.2)*6,168,t*1.2,.9+.1*asma(l/.35,3),GR)}
 zemin();[[78,YR+22,1.02,'#C8715A'],[262,YR+30,1.12,'#6E84CF'],[822,YR+30,1.12,'#B9853C'],[1004,YR+22,1.02,'#9A67B5']].forEach(([a,b,s,k],i)=>ev(a,b,s,k,t,i));
 const e=asma((t-kb('s4',5)+.05)/.3,.9);if(e>0)grup(540,800,0,e,()=>{rr(-322+6,-70+8,644,138,26,'rgba(10,6,40,.45)');rr(-322,-70,644,138,26,LAC);met('1,1 MİLYONDAN FAZLA',0,-26,56,HAR);met('vaka, sadece bir haftada',0,34,42,KREM,800)})}
// ---------- 5: hapşıran sıra
const TH=kb('s5',2),TS=kb('s5',4);
function Ee(t){const l=t-TH,pr=eio((l+.35)/.3)*(l<0?1:0);di(-200,-50,1500,1050,'#2C8C86');isik(540,640,560,'255,250,200',.5);di(-200,YR-8,1500,200,'#1B5F63');
 rr(70,366,940,196,12,'#A9662F');rr(84,380,912,168,6,'#1F4F4A');
 // hapşırık ışınları
 if(l>0){const q=eo(l/.4);x.save();x.translate(540,640);for(let i=0;i<18;i++){x.rotate(6.2832/18);po([[60,0],[mix(80,1200,q),-46],[mix(80,1200,q),46]],`rgba(255,255,255,${.28*(1-cl((l-.6)/.8))})`)}x.restore()}
 for(const[a,k]of[[128,0],[952,3]])grup(a,YR+20,son_(l,18,4)*.05,1.05,()=>{sira(CK[k]);grup(0,-136,son_(l-.05,16,4)*.16,1,()=>canta(CK[k]))});
 // ortadaki sıra ve mendil kutusu
 grup(540,YR+34,0,1.5,()=>{sira(MER);grup(0,-136+pr*10,son_(l,20,5)*.1,1+pr*.05,()=>{rr(-62,-64,124,64,10,'#FF7FA8');rr(-62,-64,124,16,[10,10,0,0],'#E35B88');x.beginPath();x.ellipse(0,-56,34,7,0,0,7);x.fillStyle='#8E2A55';x.fill();const h=l<0?mix(46,30,pr):46*eo((l-.45)/.3);po([[-26,-56],[-34,-56-h*.8],[-8,-56-h*.62],[4,-56-h*1.15],[18,-56-h*.6],[34,-56-h*.85],[26,-56]],'#fff')})});
 // uçan mendiller ve virüsler
 if(l>0)for(let i=0;i<9;i++){const u=-1.57+(i-4)*.33,v=640+240*rnd(i+4),q=1-Math.exp(-l*2.6),a=540+Math.cos(u)*v*q*.78,b=590+Math.sin(u)*v*q*.42+l*l*46;if(i%3==1)virus(a,b,26+8*rnd(i),t,1,GR,i);else grup(a,b,l*(2+3*rnd(i))*(i%2?1:-1),1,()=>{po([[-42,-26],[-6,-36],[40,-24],[34,8],[42,32],[2,26],[-34,36],[-30,4]],'#fff');po([[-6,-36],[40,-24],[34,8],[2,-4]],'#DDE6F4')})}
 const e=asma((l+.02)/.22,2)*(1-eio((t-TS+.18)/.16));if(e>0)grup(540,476,-.04+son_(l,22,5)*.05,e,()=>golgeli('HAPŞUUU!',0,0,150,HAR));
 const s=asma((t-TS+.02)/.28,1.3);if(s>0){grup(540,476,Math.sin(t*3)*.05,s,()=>golgeli('KİMDİ?',0,8,124,KREM))}}
// ---------- 6: kapanış
function kapanis(t){const l=t-G6;if(l<=0)return;x.save();x.beginPath();x.arc(540,BOL,eio(l/.4)*1250,0,7);x.clip();gok('#171449','#7A3F96');yil(t);golge(930,770,96,t,1);zemin();grup(112,YR+6,0,.36,()=>okul(t,{duvar:'#F2A541',cati:'#A8324A',isik:0,zin:1,kil:1.3}));kar(t,30);const e=asma((l-.12)/.3,.8);
 if(e>0)grup(600,560,-.015,e,()=>{golgeli('Takip et',0,-90,170,'#fff');rr(-370,30,740,132,22,MER);met('@sabahabertr',0,98,90,KREM)});x.restore()}
function sahne(t){const f=t<G2?A:t<G3?B:t<G4?Cc:t<G5?Dd:Ee,z=t<G2?1+.035*eio(t/2.4):1;x.save();x.translate(540,640);x.scale(z,z);x.translate(-540,-640);f(t);x.restore();for(const a of[G2,G3,G4,G5])kapilar((t-a+.25)/.5);kapanis(t)}
var SAHNE={kategori:'DÜNYA',kaynak:'RBC',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'yesil',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','saskin'],[kb('s1',2),'ikiEl','saskin'],[kb('s2',0),'dinlen','anlat'],[kb('s2',4)-.05,'yukari','yukari'],[kb('s3',0),'dinlen','anlat'],[kb('s3',2)-.1,'anlat','ciddi'],[kb('s3',5)-.05,'bir','anlat'],[kb('s3',7),'dinlen','ciddi'],[kb('s4',0),'dinlen','merak'],[kb('s4',3)-.05,'yukariSol','yukariSol'],[kb('s5',0)-.1,'dinlen','sicak'],[kb('s5',2),'anlatSol','gulus'],[kb('s6',0),'onay','gulus']])};
