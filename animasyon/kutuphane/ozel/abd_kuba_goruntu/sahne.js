// Üstte gerçek güvenlik kamerası görüntüsü (FILM, ZAMAN: hazirla.py), altta sunucu. Görüntü 1920x1092 (kaynağın 3 katı).
// Foreshadowing: ilk ~1 sn konuşmasız dev parlama (başlık 0. karede), sonra görüntü baştan.
LAC='#14213D';MER='#D7263D';
const kontur=(m,a,b,p,f,e=1)=>{if(e<=0)return;grup(a,b,0,e,()=>{x.font=F(900,p);x.letterSpacing='-2px';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=p*.2;x.strokeStyle=LAC;x.strokeText(m,0,0);x.fillStyle=f;x.fillText(m,0,0);x.textAlign='left';x.textBaseline='alphabetic';x.letterSpacing='0px'})};
const golge=(m,a,b,p,r)=>{x.save();x.font=F(700,p);x.textBaseline='middle';x.shadowColor='#000';x.shadowBlur=10;x.fillStyle=r;for(let i=0;i<3;i++)x.fillText(m,a,b);x.restore()};
const gir=(t,a,s=1.1)=>asma((t-a)/.26,s);
const SON=KON.sure,ILK=.98,once=a=>kb(a,0)-.12;
// Çekim: [video sn, kaynak sn, sol, üst, genişlik] başı ve sonu (yükseklik = genişlik x 990/1080). üst>=84: tarih yazısı kadraj dışı
const CEKIM=[
 [[0,18.3,690,84,1100],[ILK,18.62,740,84,1010]],
 [[ILK,3.62,330,90,1080],[kb('s1',2),3.92,360,90,1040],[once('s2'),4.12,380,90,1000]],
 [[once('s2'),5.2,330,90,1090],[kb('s2',3),5.42,345,90,1060],[kb('s2',5),6.0,360,90,1040],[once('s3'),6.85,390,90,1000]],
 [[once('s3'),18.5,720,84,1080],[kb('s3',2)-.1,19.0,760,84,1000]],
 [[kb('s3',2)-.1,21.95,800,90,1090],[once('s4'),22.75,830,90,1040]],
 [[once('s4'),25.3,820,90,1080],[kb('s4',4)-.08,25.5,840,90,1050]],
 [[kb('s4',4)-.08,25.5,560,90,1080],[once('s5'),26.3,600,90,1020]],
 [[once('s5'),6.15,380,90,1080],[kb('s5',6)-.08,6.75,420,90,1000]],
 [[kb('s5',6)-.08,18.4,740,84,1010],[SON,18.3,690,84,1100]]];
const no=t=>{let i=0;while(i<CEKIM.length-1&&t>=CEKIM[i+1][0][0])i++;return i};
const ara=(L,t)=>{let i=0;while(i<L.length-2&&t>=L[i+1][0])i++;const a=L[i],b=L[i+1],q=cl((t-a[0])/(b[0]-a[0]));return a.slice(1).map((v,j)=>v+(b[j+1]-v)*q)};
const yildiz=(g,a,b,r,k=5)=>{g.beginPath();for(let i=0;i<k*2;i++){const u=-Math.PI/2+i*Math.PI/k,q=i%2?r*.382:r;g.lineTo(a+Math.cos(u)*q,b+Math.sin(u)*q)}g.fill()};
const bezTuval=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return c};
const ABD=bezTuval(570,300,g=>{for(let i=0;i<13;i++){g.fillStyle=i%2?'#fff':'#B22234';g.fillRect(0,i*300/13,570,300/13+1)}g.fillStyle='#3C3B6E';g.fillRect(0,0,228,300*7/13);g.fillStyle='#fff';
 for(let r=0;r<9;r++)for(let k=0;k<(r%2?5:6);k++)yildiz(g,19+k*38+(r%2?19:0),16.2+r*16.2,9)});
const KUBA=bezTuval(600,300,g=>{for(let i=0;i<5;i++){g.fillStyle=i%2?'#fff':'#002A8F';g.fillRect(0,i*60,600,61)}g.fillStyle='#CB1515';g.beginPath();g.moveTo(0,0);g.lineTo(260,150);g.lineTo(0,300);g.fill();g.fillStyle='#fff';yildiz(g,87,150,50)});
// Dalgalanan bayrak: dikey dilimler kayar, kıvrımda gölge olur. a,b orta nokta, w genişlik
function bayrak(B,a,b,w,t,e=1){if(e<=0)return;const h=w*B.height/B.width,n=Math.round(w/5);grup(a,b,0,e,()=>{x.save();x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=22;x.fillStyle='#223';x.fillRect(-w/2+4,-h/2+4,w-8,h-8);x.restore();
 for(let i=0;i<n;i++){const q=i/n,u=q*8-t*4.5,d=Math.sin(u)*h*.045*(.25+q);x.drawImage(B,q*B.width,0,B.width/n,B.height,-w/2+q*w,-h/2+d,w/n,h);x.fillStyle=`rgba(0,0,20,${.12+.12*Math.cos(u)})`;x.fillRect(-w/2+q*w,-h/2+d,w/n,h)}})}
var IKI=[],AN=0;
function baslik(t,y=0){kontur("AMERİKA KÜBA'YI",540,742+y,104,KREM);kontur('BOMBALADI!',540,872+y,132,HAR)}
function sahne(t){AN=t;const i=no(t),[,sol,ust,w]=ara(CEKIM[i],t),y=868;
 x.imageSmoothingQuality='high';x.save();x.globalAlpha=1;x.drawImage(IKI[0],sol,ust,w,w*990/1080,0,0,1080,990);if(IKI[2]>0){x.globalAlpha=IKI[2];x.drawImage(IKI[1],sol,ust,w,w*990/1080,0,0,1080,990)}x.restore();
 const kar=i==3?.35:i>3&&i<7?.3:0;if(kar){x.fillStyle=`rgba(8,14,30,${kar})`;x.fillRect(0,0,1080,990)}
 let g=x.createLinearGradient(0,640,0,990);g.addColorStop(0,'rgba(8,14,30,0)');g.addColorStop(1,'rgba(8,14,30,.65)');x.fillStyle=g;x.fillRect(0,640,1080,350);
 if(i<2){baslik(t);bayrak(ABD,190,600,200,t);bayrak(KUBA,890,600,200,t);return}
 const b=CEKIM[i][0][0];
 if(i==2){t<kb('s2',3)-.08?kontur('PAZARTESİ SABAHA KARŞI',540,y,74,KREM,gir(t,b+.05)):t<kb('s2',5)-.08?kontur('SAVAŞ UÇAKLARI',540,y,106,HAR,gir(t,kb('s2',3)-.08)):kontur('ASKERİ HEDEFLERİ VURDU',540,y,75,KREM,gir(t,kb('s2',5)-.08))}
 else if(i==3)kontur('PEKİ NEDEN?',540,600,140,HAR,gir(t,b+.03));
 else if(i==4){bayrak(ABD,540,535,500,t,gir(t,b+.03));kontur("AMERİKA'YA GÖRE",540,748,72,KREM,gir(t,b+.08));kontur('SALDIRI DRONU',540,y,118,HAR,gir(t,kb('s3',5)-.08))}
 else if(i==5){bayrak(KUBA,540,535,520,t,gir(t,b+.03));kontur('KÜBA: “YALAN!”',540,y-10,116,HAR,gir(t,kb('s4',2)-.08))}
 else if(i==6){const e=gir(t,b+.02),a=eio(cl((t-kb('s4',5)+.05)/.35));bayrak(ABD,290-a*30,535,360,t,e);bayrak(KUBA,790+a*30,535,370,t,e);
  if(a>0){x.save();x.lineCap='round';x.lineJoin='round';for(const[r,k]of[[LAC,30],[HAR,14]]){x.strokeStyle=r;x.lineWidth=k;x.beginPath();const P=[[560,400],[522,470],[562,530],[520,600],[546,672]],n=a*4;x.moveTo(...P[0]);for(let j=1;j<=4;j++){const q=cl(n-j+1);if(q<=0)break;x.lineTo(P[j-1][0]+(P[j][0]-P[j-1][0])*q,P[j-1][1]+(P[j][1]-P[j-1][1])*q)}x.stroke()}x.restore()}
  kontur('İLİŞKİLERİ KESTİ',540,y,108,HAR,gir(t,kb('s4',5)-.08))}
 else if(i==7){kontur('ARKADAŞIN',540,752,92,KREM,gir(t,kb('s5',2)-.08));kontur('DUYDU MU?',540,y,126,HAR,gir(t,kb('s5',4)-.08))}
 else kontur('TAKİP ET',540,y,126,HAR,gir(t,b+.02));
}
ustbilgi=function(){x.save();x.textBaseline='middle';rr(60,238,900,54,14,'rgba(8,14,30,.72)');rr(60,238,250,54,14,MER);x.font=F(900,36);x.fillStyle='#fff';x.fillText('SabaHaber',88,266);x.restore();golge('Görüntü: güvenlik kamerası / @yaneliblog (X)',332,266,29,'#fff')};
var SAHNE={kategori:'DÜNYA',kaynak:'Al Jazeera, PBS',kes:[0,SON],yazi:[],ciz:sahne,kiyafet:'antrasit',vakit:'gece',
 sunucu:oyun([[0,'dinlen','saskin'],[kb('s1',0),'dinlen','ciddi'],[kb('s1',1),'yukari','saskin'],[once('s2')+.1,'dinlen','ciddi'],[kb('s2',4),'anlat','ciddi'],[once('s3')+.05,'dinlen','merak'],[kb('s3',4),'anlatSol','ciddi'],[once('s4')+.1,'dinlen','ciddi'],[kb('s4',4),'ikiEl','ciddi'],[once('s5')+.1,'dinlen','merak'],[kb('s5',2),'anlat','merak'],[kb('s5',6),'dinlen','sicak']])};
// Kaynak saniyesine denk gelen iki kare, araları karıştırılarak akar
(()=>{const eski=window.render,H={},al=async j=>{if(!H[j]){for(const k in H)if(Math.abs(k-j)>3)delete H[k];const r=new Image();r.src='data:image/jpeg;base64,'+FILM[j];await r.decode();H[j]=r}return H[j]};
window.render=async t=>{const s=ara(CEKIM[no(t)],t)[0];let j=0;while(j<ZAMAN.length-1&&ZAMAN[j+1]<=s)j++;const k=Math.min(j+1,ZAMAN.length-1),q=ZAMAN[k]-ZAMAN[j];IKI=[await al(j),await al(k),q>0&&q<.6?cl((s-ZAMAN[j])/q):0];return eski(t)}})();
