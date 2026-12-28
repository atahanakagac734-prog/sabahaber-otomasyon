// Foreshadowing hook: ilk ~1 sn sessiz çöküş, sonra görüntü baştan. FILM: hazirla.py (yerel x = kaynak x - 106), PARCA: [ilk kare, son kare, kat].
LAC='#12304A';MER='#F0522B';
const kontur=(m,a,b,p,f,e=1)=>{if(e<=0)return;grup(a,b,0,e,()=>{x.font=F(900,p);x.letterSpacing='-2px';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=p*.2;x.strokeStyle=LAC;x.strokeText(m,0,0);x.fillStyle=f;x.fillText(m,0,0);x.textAlign='left';x.textBaseline='alphabetic';x.letterSpacing='0px'})};
const golge=(m,a,b,p,r)=>{x.save();x.font=F(700,p);x.textBaseline='middle';x.shadowColor='#000';x.shadowBlur=9;x.fillStyle=r;x.fillText(m,a,b);x.fillText(m,a,b);x.restore()};
const gir=(t,a)=>eio(cl((t-a)/.22));
const SON=KON.sure,ILK=1.05,once=a=>kb(a,0)-.12;
// Çekim: [parça, [[video sn, kare no, sol, üst, genişlik], ...]] (yükseklik = genişlik x 990/1080). Üst < 295 iken sol >= 62: kanal logosu kadraja girmez.
const CEKIM=[
 ['A',[[0,92,40,300,840],[ILK,130,120,440,700]]],
 ['A',[[ILK,8,0,623,920],[kb('s1',2)-.15,30,0,623,920],[kb('s1',2)+.3,42,62,300,858],[kb('s1',4)+.1,50,62,180,858],[once('s2'),62,62,180,858]]],
 ['B',[[once('s2'),484,62,50,858],[once('s3'),552,110,40,790]]],
 ['A',[[once('s3'),48,62,200,858],[kb('s3',2),88,50,300,860],[kb('s3',4)+.1,134,20,480,880],[once('s4'),150,0,600,920]]],
 ['C',[[once('s4'),150,0,600,920],[kb('s4',2),200,0,623,920],[once('s5'),262,0,623,920]]],
 ['C',[[once('s5'),262,30,683,850],[once('s6'),345,0,600,920]]],
 ['A',[[once('s6'),14,62,180,858],[SON,92,40,300,840]]]];
const no=t=>{let i=0;while(i<CEKIM.length-1&&t>=CEKIM[i+1][1][0][0])i++;return i};
const ara=(L,t)=>{let i=0;while(i<L.length-2&&t>=L[i+1][0])i++;const a=L[i],b=L[i+1],q=cl((t-a[0])/(b[0]-a[0]));return a.slice(1).map((v,j)=>v+(b[j+1]-v)*(j?eio(q):q))};
var RESIM=null,AN=0;
function sahne(t){AN=t;const i=no(t),bas=CEKIM[i][1][0][0],[,sol,ust,w]=ara(CEKIM[i][1],t);
 x.imageSmoothingQuality='high';x.drawImage(RESIM,sol,ust,w,w*990/1080,0,0,1080,990);
 let g=x.createLinearGradient(0,180,0,350);g.addColorStop(0,'rgba(8,16,30,0)');g.addColorStop(.5,'rgba(8,16,30,.28)');g.addColorStop(1,'rgba(8,16,30,0)');x.fillStyle=g;x.fillRect(0,180,1080,170);
 g=x.createLinearGradient(0,740,0,990);g.addColorStop(0,'rgba(8,16,30,0)');g.addColorStop(1,'rgba(8,16,30,.5)');x.fillStyle=g;x.fillRect(0,740,1080,250);
 const y=868;
 if(SAHNE.kapak){kontur('ARABALAR GEÇERKEN',540,760,86,KREM);kontur('BİNA DEVRİLDİ!',540,885,122,HAR);return}
 if(i==0){const f=t-(ILK-.12);if(f>0){x.fillStyle=`rgba(255,255,255,${.75*cl(f/.12)})`;x.fillRect(0,0,1080,990)}return}
 if(t<bas+.2&&(i==1||i==3)){x.fillStyle=`rgba(255,255,255,${(i==1?.75:.4)*(1-(t-bas)/.2)})`;x.fillRect(0,0,1080,990)}
 if(i==1)t<kb('s1',2)-.08?kontur('ARABALAR GEÇERKEN',540,430,86,KREM,gir(t,bas+.06)):kontur('YOLA DEVRİLDİ!',540,y,118,HAR,gir(t,kb('s1',4)-.08));
 else if(i==2)t<kb('s2',2)-.08?kontur('ESENYURT',540,y,104,KREM,gir(t,bas)):kontur('KONTROLLÜ YIKIM',540,y,100,HAR,gir(t,kb('s2',2)-.08));
 else if(i==3){const v=t-kb('s3',4);kontur("E-5'E DOĞRU ÇÖKTÜ!",540,y,86,HAR,gir(t,kb('s3',2)-.08)*(v<0?1:1+.07*Math.exp(-v*7)))}
 else if(i==4)t<kb('s4',2)-.08?kontur('MOLOZLAR YAYILDI',540,430,96,KREM,gir(t,kb('s4',0))):kontur('ARAÇLAR ZARAR GÖRDÜ',540,430,79,HAR,gir(t,kb('s4',2)-.08));
 else if(i==5)t<kb('s5',2)-.08?kontur('PEKİ İNSANLAR?',540,430,104,KREM,gir(t,bas)):kontur('ÖLEN, YARALANAN YOK!',540,430,79,HAR,gir(t,kb('s5',2)-.08));
 else t<kb('s6',4)-.08?kontur('ARKADAŞINA GÖNDER',540,y,88,HAR,gir(t,kb('s6',1)-.05)):kontur('TAKİP ET',540,y,120,HAR,gir(t,kb('s6',4)-.08));
}
ustbilgi=function(){x.save();x.textBaseline='middle';rr(60,238,270,54,14,MER);x.font=F(900,38);x.fillStyle='#fff';x.fillText('SabaHaber',90,266);x.restore();golge((no(AN)==6?'Tekrar  ·  ':'')+'Görüntü: BPT Haber',356,266,30,'#fff')};
var SAHNE={kategori:'GÜNDEM',kaynak:'NTV',kes:[0,SON],yazi:[],ciz:sahne,kiyafet:'lacivert',vakit:'gece',
 sunucu:oyun([[0,'dinlen','saskin'],[kb('s1',0),'dinlen','anlat'],[kb('s1',4)-.1,'yukari','saskin'],[once('s2')+.1,'dinlen','anlat'],[kb('s2',2)-.05,'anlatSol','ciddi'],[once('s3')+.1,'dinlen','merak'],[kb('s3',2)-.1,'ikiEl','saskin'],[once('s4')+.15,'dinlen','ciddi'],[kb('s4',2),'bir','ciddi'],[once('s5')+.1,'dinlen','merak'],[kb('s5',2)-.05,'gogus','sicak'],[once('s6')+.1,'dinlen','sicak'],[kb('s6',2)-.05,'anlat','anlat'],[kb('s6',4),'dinlen','gulus']])};
(()=>{const eski=window.render;window.render=async t=>{const c=CEKIM[no(t)],P=PARCA[c[0]],K=FILM[c[0]],r=new Image();r.src='data:image/jpeg;base64,'+K[Math.max(0,Math.min(K.length-1,Math.round((ara(c[1],t)[0]-P[0])*P[2])))];await r.decode();RESIM=r;return eski(t)}})();
