// Foreshadowing hook: ilk ~1 sn sessiz, araba skuterliye varırken kesilir, sonra görüntü baştan. FILM, NOLAR (kaynak kare no, 60 fps): hazirla.py. Görüntü 964x920.
LAC='#12304A';MER='#F0522B';
const kontur=(m,a,b,p,f,e=1)=>{if(e<=0)return;grup(a,b,0,e,()=>{x.font=F(900,p);x.letterSpacing='-2px';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=p*.2;x.strokeStyle=LAC;x.strokeText(m,0,0);x.fillStyle=f;x.fillText(m,0,0);x.textAlign='left';x.textBaseline='alphabetic';x.letterSpacing='0px'})};
const golge=(m,a,b,p,r)=>{x.save();x.font=F(700,p);x.textBaseline='middle';x.shadowColor='#000';x.shadowBlur=9;x.fillStyle=r;x.fillText(m,a,b);x.fillText(m,a,b);x.restore()};
const gir=(t,a)=>eio(cl((t-a)/.22));
const SON=KON.sure,ILK=1.05,once=a=>kb(a,0)-.12;
// Çekim: [parça, [[video sn, kare no, sol, üst, genişlik], ...]] (yükseklik = genişlik x 990/1080)
const CEKIM=[
 ['A',[[0,70,330,0,600],[ILK,107,400,0,540]]],
 ['A',[[ILK,62,20,14,944],[kb('s1',2),71,20,14,944],[once('s2'),88,130,0,834]]],
 ['A',[[once('s2'),46,430,0,520],[once('s3'),88,450,0,500]]],
 ['A',[[once('s3'),88,450,0,500],[kb('s3',3)-.05,118,470,0,490]]],
 ['B',[[kb('s3',3)-.05,158,344,60,620],[once('s4'),174,344,60,620]]],
 ['A',[[once('s4'),92,390,0,500],[kb('s4',3)-.05,128,420,0,480]]],
 ['B',[[kb('s4',3)-.05,174,344,60,620],[once('s5'),205,344,60,620]]],
 ['B',[[once('s5'),221,364,70,600],[kb('s5',2)-.06,240,364,70,600]]],
 ['B',[[kb('s5',2)-.06,187,30,60,560],[once('s6'),225,10,60,560]]],
 ['A',[[once('s6'),46,20,14,944],[SON,70,330,0,600]]]];
const no=t=>{let i=0;while(i<CEKIM.length-1&&t>=CEKIM[i+1][1][0][0])i++;return i};
const ara=(L,t)=>{let i=0;while(i<L.length-2&&t>=L[i+1][0])i++;const a=L[i],b=L[i+1],q=cl((t-a[0])/(b[0]-a[0]));return a.slice(1).map((v,j)=>v+(b[j+1]-v)*q)};
const KAPAK=['A',79,190,0,640];
// Ok: hangi arabadan / kimden söz edildiğini gösterir. [kare no, x, y] görüntü pikseli
const ARABA=[[62,70,440],[67,225,365],[72,330,340],[79,400,325],[84,490,310],[90,590,285]],MOTOR=[[92,660,212],[103,660,212],[110,675,216],[128,678,216]];
const ok=(L,n,sol,ust,w,t,e)=>{const [a,b]=ara(L,n),s=1080/w,X=(a-sol)*s,Y=(b-ust)*s-14-8*Math.abs(Math.sin(t*7));if(e<=0)return;grup(X,Y,0,e,()=>{x.beginPath();x.moveTo(0,0);x.lineTo(-36,-38);x.lineTo(-17,-38);x.lineTo(-17,-66);x.lineTo(17,-66);x.lineTo(17,-38);x.lineTo(36,-38);x.closePath();x.lineJoin='round';x.lineWidth=14;x.strokeStyle=LAC;x.stroke();x.fillStyle=HAR;x.fill()})};
var RESIM=null,AN=0;
function sahne(t){AN=t;const i=no(t),bas=CEKIM[i][1][0][0],[kn,sol,ust,w]=SAHNE.kapak?KAPAK.slice(1):ara(CEKIM[i][1],t);
 x.imageSmoothingQuality='high';x.drawImage(RESIM,sol,ust,w,w*990/1080,0,0,1080,990);
 let g=x.createLinearGradient(0,180,0,350);g.addColorStop(0,'rgba(8,16,30,0)');g.addColorStop(.5,'rgba(8,16,30,.35)');g.addColorStop(1,'rgba(8,16,30,0)');x.fillStyle=g;x.fillRect(0,180,1080,170);
 g=x.createLinearGradient(0,740,0,990);g.addColorStop(0,'rgba(8,16,30,0)');g.addColorStop(1,'rgba(8,16,30,.5)');x.fillStyle=g;x.fillRect(0,740,1080,250);
 const y=868;
 if(SAHNE.kapak){ok(ARABA,79,...KAPAK.slice(2),0,1);kontur('ARABA TERS YÖNDE!',540,775,90,HAR);kontur('SKUTERLİ NE YAPTI?',540,888,90,KREM);return}
 if(i==0){const f=t-(ILK-.12);if(f>0){x.fillStyle=`rgba(255,255,255,${.75*cl(f/.12)})`;x.fillRect(0,0,1080,990)}return}
 if(t<bas+.2&&i!=3&&i!=7){x.fillStyle=`rgba(255,255,255,${(i==1?.75:.3)*(1-(t-bas)/.2)})`;x.fillRect(0,0,1080,990)}
 if(i==1)ok(ARABA,kn,sol,ust,w,t,gir(t,bas+.05));if(i==5)ok(MOTOR,kn,sol,ust,w,t,gir(t,bas+.1));
 if(i==1)t<kb('s1',2)-.08?kontur('BU ARABA',540,y,120,KREM,gir(t,bas+.06)):kontur('TERS YÖNDE!',540,y,140,HAR,gir(t,kb('s1',2)-.08));
 else if(i==2)kontur('KARŞIYA GEÇİYORDU',540,y,96,KREM,gir(t,kb('s2',1)-.05));
 else if(i==3)kontur('SON ANDA İNDİ',540,y,116,HAR,gir(t,bas+.05));
 else if(i==4)kontur('SKUTER ALTTA KALDI',540,y,98,KREM,gir(t,bas+.05));
 else if(i==5)kontur('BİR DE MOTOSİKLETLİ',540,y,92,KREM,gir(t,bas+.05));
 else if(i==6)kontur('YOLA SAVRULDU',540,y,112,HAR,gir(t,bas+.05));
 else if(i==7)kontur('YARALANDI',540,y,116,KREM,gir(t,bas+.05));
 else if(i==8)kontur('YARA ALMADI',540,y,116,HAR,gir(t,bas+.05));
 else t<kb('s6',7)-.08?kontur('İKİ YÖNE BAKAR MI?',540,y,102,HAR,gir(t,kb('s6',3)-.05)):kontur('TAKİP ET',540,y,120,HAR,gir(t,kb('s6',7)-.08));
}
ustbilgi=function(){const i=no(AN);x.save();x.textBaseline='middle';rr(60,238,270,54,14,MER);x.font=F(900,38);x.fillStyle='#fff';x.fillText('SabaHaber',90,266);x.restore();golge((i==9?'Tekrar  ·  ':'')+'Görüntü: AA',356,266,30,'#fff')};
var SAHNE={kategori:'GÜNDEM',kaynak:'AA, DHA',kes:[0,SON],yazi:[],ciz:sahne,kiyafet:'turuncu',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','saskin'],[kb('s1',0),'dinlen','anlat'],[kb('s1',2)-.05,'yukari','saskin'],[once('s2')+.1,'dinlen','anlat'],[kb('s2',2)-.05,'anlatSol','anlat'],[once('s3')+.1,'dinlen','merak'],[kb('s3',3)-.1,'ikiEl','saskin'],[once('s4')+.15,'dinlen','ciddi'],[kb('s4',3)-.05,'yukariSol','yukariSol'],[once('s5')+.1,'dinlen','ciddi'],[kb('s5',2)-.05,'gogus','sicak'],[once('s6')+.1,'dinlen','sicak'],[kb('s6',3)-.05,'anlat','merak'],[kb('s6',7),'dinlen','sicak']])};
(()=>{const eski=window.render;window.render=async t=>{const c=CEKIM[no(t)],P=SAHNE.kapak?KAPAK[0]:c[0],K=FILM[P],N=NOLAR[P],n=SAHNE.kapak?KAPAK[1]:ara(c[1],t)[0],r=new Image();let j=0;while(j<N.length-1&&N[j+1]<=n)j++;if(j<N.length-1&&n-N[j]>N[j+1]-n)j++;r.src='data:image/jpeg;base64,'+K[j];await r.decode();RESIM=r;return eski(t)}})();
