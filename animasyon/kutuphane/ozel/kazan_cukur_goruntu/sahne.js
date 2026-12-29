// Foreshadowing hook: ilk ~1 sn sessiz, araba dikilip çukura kayarken kesilir (kaybolduğu an gösterilmez), sonra görüntü baştan. FILM, NOLAR (kaynak kare no): hazirla.py. Yerel y = kaynak y - 262.
LAC='#12304A';MER='#F0522B';
const kontur=(m,a,b,p,f,e=1)=>{if(e<=0)return;grup(a,b,0,e,()=>{x.font=F(900,p);x.letterSpacing='-2px';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=p*.2;x.strokeStyle=LAC;x.strokeText(m,0,0);x.fillStyle=f;x.fillText(m,0,0);x.textAlign='left';x.textBaseline='alphabetic';x.letterSpacing='0px'})};
const golge=(m,a,b,p,r)=>{x.save();x.font=F(700,p);x.textBaseline='middle';x.shadowColor='#000';x.shadowBlur=9;x.fillStyle=r;x.fillText(m,a,b);x.fillText(m,a,b);x.restore()};
const gir=(t,a)=>eio(cl((t-a)/.22));
const SON=KON.sure,ILK=1.05,once=a=>kb(a,0)-.12;
// Çekim: [parça, [[video sn, kare no, sol, üst, genişlik], ...]] (yükseklik = genişlik x 990/1080; görüntü 1032x1400)
const CEKIM=[
 ['A',[[0,343,0,40,1032],[ILK,373,0,40,1032]]],
 ['A',[[ILK,280,0,150,1032],[once('s2'),303,0,330,1032]]],
 ['A',[[once('s2'),303,0,330,1032],[kb('s2',3),322,0,450,1032],[once('s3'),332,0,400,1032]]],
 ['A',[[once('s3'),332,0,400,1032],[kb('s3',1),346,0,190,1032],[kb('s3',4),380,0,60,1032],[once('s4'),402,0,60,1032]]],
 ['B',[[once('s4'),439,100,250,932],[once('s5'),484,60,90,932]]],
 ['B',[[once('s5'),484,60,90,932],[once('s6'),503,100,270,932]]],
 ['A',[[once('s6'),280,0,200,1032],[kb('s6',3),312,0,330,1032],[SON,343,0,40,1032]]]];
const no=t=>{let i=0;while(i<CEKIM.length-1&&t>=CEKIM[i+1][1][0][0])i++;return i};
const ara=(L,t)=>{let i=0;while(i<L.length-2&&t>=L[i+1][0])i++;const a=L[i],b=L[i+1],q=cl((t-a[0])/(b[0]-a[0]));return a.slice(1).map((v,j)=>v+(b[j+1]-v)*q)};
const KAPAK=[334,0,60,1032];          // kapakta araba tek bakışta seçilen kare
var RESIM=null,AN=0;
function sahne(t){AN=t;const i=no(t),bas=CEKIM[i][1][0][0],[,sol,ust,w]=SAHNE.kapak?KAPAK:ara(CEKIM[i][1],t);
 x.imageSmoothingQuality='high';x.drawImage(RESIM,sol,ust,w,w*990/1080,0,0,1080,990);
 let g=x.createLinearGradient(0,180,0,350);g.addColorStop(0,'rgba(8,16,30,0)');g.addColorStop(.5,'rgba(8,16,30,.35)');g.addColorStop(1,'rgba(8,16,30,0)');x.fillStyle=g;x.fillRect(0,180,1080,170);
 g=x.createLinearGradient(0,740,0,990);g.addColorStop(0,'rgba(8,16,30,0)');g.addColorStop(1,'rgba(8,16,30,.5)');x.fillStyle=g;x.fillRect(0,740,1080,250);
 const y=868;
 if(SAHNE.kapak){kontur('ARABANIN ALTINDAKİ',540,748,92,KREM);kontur('YOL ÇÖKTÜ!',540,888,146,HAR);return}
 if(i==0){const f=t-(ILK-.12);if(f>0){x.fillStyle=`rgba(255,255,255,${.75*cl(f/.12)})`;x.fillRect(0,0,1080,990)}return}
 if(t<bas+.2&&(i==1||i==4||i==6)){x.fillStyle=`rgba(255,255,255,${(i==1?.75:.35)*(1-(t-bas)/.2)})`;x.fillRect(0,0,1080,990)}
 if(i==1)t<kb('s1',2)-.08?kontur('ARABANIN ALTINDAKİ',540,y,92,KREM,gir(t,bas+.06)):kontur('YOL ÇÖKTÜ!',540,y,140,HAR,gir(t,kb('s1',2)-.08));
 else if(i==2)t<kb('s2',3)-.08?kontur('KAZAN, RUSYA',540,y,100,KREM,gir(t,bas)):kontur('DEV ÇUKUR',540,392,130,HAR,gir(t,kb('s2',3)-.08));
 else if(i==3)t<kb('s3',3)-.08?kontur('ÖNCE BURNU',540,y,120,KREM,gir(t,bas+.05)):kontur('SONRA TAMAMI',540,y,116,HAR,gir(t,kb('s3',3)-.08));
 else if(i==4)t<kb('s4',3)-.08?kontur('TERS DÖNDÜ',540,y,120,KREM,gir(t,kb('s4',1)-.08)):kontur('PEKİ YA SÜRÜCÜ?',540,y,108,HAR,gir(t,kb('s4',3)-.08));
 else if(i==5)t<kb('s5',2)-.08?kontur('ONU ÇIKARDILAR',540,y,108,KREM,gir(t,kb('s5',0))):kontur('YARALANAN YOK',540,y,112,HAR,gir(t,kb('s5',2)-.08));
 else t<kb('s6',7)-.08?kontur('BABAN NE DERDİ?',540,y,108,HAR,gir(t,kb('s6',2)-.05)):kontur('TAKİP ET',540,y,120,HAR,gir(t,kb('s6',7)-.08));
}
ustbilgi=function(){const i=no(AN);x.save();x.textBaseline='middle';rr(60,238,270,54,14,MER);x.font=F(900,38);x.fillStyle='#fff';x.fillText('SabaHaber',90,266);x.restore();golge((i==6?'Tekrar  ·  ':'')+'Görüntü: TRT Haber',356,266,30,'#fff')};
var SAHNE={kategori:'DÜNYA',kaynak:'RIA Novosti',kes:[0,SON],yazi:[],ciz:sahne,kiyafet:'lacivert',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','saskin'],[kb('s1',0),'dinlen','anlat'],[kb('s1',2)-.05,'yukari','saskin'],[once('s2')+.1,'dinlen','anlat'],[kb('s2',3)-.05,'ikiEl','saskin'],[once('s3')+.1,'dinlen','merak'],[kb('s3',3)-.1,'yukariSol','yukariSol'],[once('s4')+.15,'dinlen','ciddi'],[kb('s4',3)-.05,'anlat','merak'],[once('s5')+.1,'dinlen','anlat'],[kb('s5',2)-.05,'gogus','sicak'],[once('s6')+.1,'dinlen','sicak'],[kb('s6',3)-.05,'anlatSol','merak'],[kb('s6',7),'dinlen','gulus']])};
(()=>{const eski=window.render;window.render=async t=>{const c=CEKIM[no(t)],K=FILM[c[0]],N=NOLAR[c[0]],n=SAHNE.kapak?KAPAK[0]:ara(c[1],t)[0],r=new Image();let j=0;while(j<N.length-1&&N[j+1]<=n)j++;if(j<N.length-1&&n-N[j]>N[j+1]-n)j++;r.src='data:image/jpeg;base64,'+K[j];await r.decode();RESIM=r;return eski(t)}})();
