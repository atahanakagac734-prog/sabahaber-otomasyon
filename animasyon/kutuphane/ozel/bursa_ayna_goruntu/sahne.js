// Foreshadowing hook: ilk ~1 sn sessiz çarpma anı, sonra görüntü baştan. FILM: hazirla.py'nin ara kareli görüntüsü (x 300-1000, y 0-560), kare no n = FBAS + i/FKAT.
LAC='#12304A';MER='#F0522B';
const kontur=(m,a,b,p,f,e=1)=>{if(e<=0)return;grup(a,b,0,e,()=>{x.font=F(900,p);x.letterSpacing='-2px';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=p*.2;x.strokeStyle=LAC;x.strokeText(m,0,0);x.fillStyle=f;x.fillText(m,0,0);x.textAlign='left';x.textBaseline='alphabetic';x.letterSpacing='0px'})};
const golge=(m,a,b,p,r)=>{x.save();x.font=F(700,p);x.textBaseline='middle';x.shadowColor='#000';x.shadowBlur=9;x.fillStyle=r;x.fillText(m,a,b);x.fillText(m,a,b);x.restore()};
const gir=(t,a)=>eio(cl((t-a)/.22));
const SON=KON.sure,ILK=1.05,once=a=>kb(a,0)-.12,UST=310;   // UST: görüntünün başladığı satır (olay karenin en üstünde, üst bant onu telefonun yazılarından korur)
// [video sn, kaynak kare no]: söz görüntüyle aynı ana düşer. Kesmeler: ILK ve s6
const BOLUM=[
 [[0,78],[ILK,99]],
 [[ILK,28],[once('s2'),54],[kb('s2',4),61],[once('s3'),67],[kb('s3',2)-.1,76],[kb('s3',2)+.3,83],[kb('s4',1),86],[kb('s4',2)+.1,91],[once('s5'),103],[kb('s5',2),126],[kb('s5',3),142],[once('s6'),156]],
 [[once('s6'),40],[SON,78]]];
const ara=(L,t)=>{let i=0;while(i<L.length-2&&t>=L[i+1][0])i++;const a=L[i],b=L[i+1],q=cl((t-a[0])/(b[0]-a[0]));return a.slice(1).map((v,j)=>v+(b[j+1]-v)*q)};
const bolum=t=>t<ILK?0:t<once('s6')?1:2;
// kadraj [kare no, sol, üst, genişlik] (kaynak pikseli): TRT ve yarım kalan "Bursa" etiketi dışarıda kalır, DHA logosu yarım durmaz
const KADRAJ=[[28,347,0,481],[72,347,0,481],[80,347,8,481],[88,348,30,480],[94,430,28,520],[100,452,60,545],[112,452,110,545],[126,520,175,478],[142,545,192,453],[158,552,196,446]];
var RESIM=null,NO=0,AN=0;
function sahne(t){AN=t;const [sol,ust,w]=ara(KADRAJ,NO),b=bolum(t),h=w*(990-UST)/1080;
 x.save();x.filter='blur(26px) brightness(.5)';x.drawImage(RESIM,sol-300,ust,w,h*.5,-60,-60,1200,UST+120);x.restore();
 x.drawImage(RESIM,sol-300,ust,w,h,0,UST,1080,990-UST);di(0,UST-6,1080,6,MER);
 const g=x.createLinearGradient(0,740,0,990);g.addColorStop(0,'rgba(8,16,30,0)');g.addColorStop(1,'rgba(8,16,30,.55)');x.fillStyle=g;x.fillRect(0,740,1080,250);
 const y=862;
 if(SAHNE.kapak){kontur('ÇARPACAĞINI ANLADI',540,752,92,KREM);kontur('PEKİ NE YAPTI?',540,880,122,HAR);return}
 if(b==0){const f=t-(ILK-.12);if(f>0){x.fillStyle=`rgba(255,255,255,${.75*cl(f/.12)})`;x.fillRect(0,0,1080,990)}return}
 if(b==1&&t<ILK+.2){x.fillStyle=`rgba(255,255,255,${.75*(1-(t-ILK)/.2)})`;x.fillRect(0,0,1080,990)}
 if(b==2)t<kb('s6',6)-.08?kontur('YAPABİLİR MİYDİ?',540,y,104,HAR,gir(t,kb('s6',3)-.05)):kontur('TAKİP ET',540,y,120,HAR,gir(t,kb('s6',6)-.08));
 else if(t>=once('s5'))t<kb('s5',3)-.08?kontur('AYNAYA TUTUNDU',540,y,104,HAR,gir(t,kb('s5',1)-.05)):kontur('HAFİF YARALANDI',540,y,100,KREM,gir(t,kb('s5',3)-.08));
 else if(t>=once('s4')){const v=t-kb('s4',2);t<kb('s4',3)-.08?kontur('CAMA ÇARPTI',540,y,116,HAR,gir(t,kb('s4',1)-.05)*(v<0?1:1+.07*Math.exp(-v*7))):kontur('AMA SAVRULMADI',540,y,104,KREM,gir(t,kb('s4',3)-.08))}
 else if(t>=once('s3'))kontur('SIÇRADI!',540,y,120,HAR,gir(t,kb('s3',2)-.05));
 else if(t>=once('s2'))kontur('BURSA, 6 EKİM 2026',540,y,90,KREM,gir(t,once('s2')));
}
ustbilgi=function(){x.save();x.textBaseline='middle';rr(60,238,270,54,14,MER);x.font=F(900,38);x.fillStyle='#fff';x.fillText('SabaHaber',90,266);x.restore();golge((bolum(AN)==2?'Tekrar  ·  ':'')+'Görüntü: DHA  ·  6 Ekim 2026',356,266,30,'#fff')};
var SAHNE={kategori:'YAŞAM',kaynak:'DHA',kes:[0,SON],yazi:[],ciz:sahne,kiyafet:'yesil',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','saskin'],[kb('s1',0),'dinlen','anlat'],[kb('s1',3)-.05,'yukari','yukari'],[once('s2')+.1,'dinlen','anlat'],[kb('s2',4)-.05,'anlatSol','ciddi'],[once('s3')+.1,'dinlen','merak'],[kb('s3',2)-.1,'ikiEl','saskin'],[once('s4')+.15,'dinlen','ciddi'],[kb('s4',3),'bir','merak'],[once('s5')+.1,'dinlen','anlat'],[kb('s5',2)-.05,'anlatSol','anlat'],[once('s6')+.1,'dinlen','sicak'],[kb('s6',3)-.05,'anlat','merak'],[kb('s6',6),'dinlen','gulus']])};
(()=>{const eski=window.render;window.render=async t=>{NO=ara(BOLUM[bolum(t)],t)[0];const r=new Image();r.src='data:image/jpeg;base64,'+FILM[Math.max(0,Math.min(FILM.length-1,Math.round((NO-FBAS)*FKAT)))];await r.decode();RESIM=r;return eski(t)}})();
