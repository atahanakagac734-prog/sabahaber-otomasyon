// Foreshadowing hook: ilk ~1 sn konuşmasız, tren adamlara varmadan kesilir, sonra görüntü baştan. FILM, NOLAR (kaynak kare no): hazirla.py. Yerel y = kaynak y - 676.
LAC='#12304A';MER='#F0522B';
const kontur=(m,a,b,p,f,e=1)=>{if(e<=0)return;grup(a,b,0,e,()=>{x.font=F(900,p);x.letterSpacing='-2px';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=p*.2;x.strokeStyle=LAC;x.strokeText(m,0,0);x.fillStyle=f;x.fillText(m,0,0);x.textAlign='left';x.textBaseline='alphabetic';x.letterSpacing='0px'})};
const golge=(m,a,b,p,r)=>{x.save();x.font=F(700,p);x.textBaseline='middle';x.shadowColor='#000';x.shadowBlur=9;x.fillStyle=r;x.fillText(m,a,b);x.fillText(m,a,b);x.restore()};
const gir=(t,a)=>eio(cl((t-a)/.22));
const SON=KON.sure,ILK=1.05,once=a=>kb(a,0)-.12;
// Çekim: [parça, [[video sn, kare no, sol, üst, genişlik], ...]] (yükseklik = genişlik x 990/1080). Görüntü 1014x1048; kanal filigranı y 845'ten sonra.
const CEKIM=[
 ['B',[[0,324,60,20,860],[.3,330.4,40,20,850],[ILK,336.9,20,20,820]]],
 ['A',[[ILK,26,0,119,1012],[kb('s1',1),62,0,119,1012],[kb('s1',3),80,60,100,940],[once('s2'),97,100,100,900]]],
 ['A',[[once('s2'),27.5,0,290,825],[kb('s2',4),33,0,270,845],[once('s3'),46,0,200,900]]],
 ['B',[[once('s3'),203,180,60,834],[kb('s3',4),232,180,50,834],[once('s4'),282,150,60,834]]],
 ['B',[[once('s4'),296,100,40,860],[kb('s4',2),330,60,20,860],[kb('s4',5)+.25,337,20,20,860],[once('s5'),358,0,10,900]]],
 ['B',[[once('s5'),358,0,10,900],[kb('s5',2)-.1,396,0,10,900]]],
 ['B',[[kb('s5',2)-.1,300,330,170,500],[once('s6'),326,340,160,480]]],
 ['B',[[once('s6'),215,180,60,834],[kb('s6',3)-.05,262,170,60,834]]],
 ['B',[[kb('s6',3)-.05,300,120,30,860],[SON,324,60,20,860]]]];
const no=t=>{let i=0;while(i<CEKIM.length-1&&t>=CEKIM[i+1][1][0][0])i++;return i};
const ara=(L,t)=>{let i=0;while(i<L.length-2&&t>=L[i+1][0])i++;const a=L[i],b=L[i+1],q=cl((t-a[0])/(b[0]-a[0]));return a.slice(1).map((v,j)=>v+(b[j+1]-v)*q)};
const sira=(ad,n)=>{const L=NOLAR[ad];let e=0;for(let i=1;i<L.length;i++)if(Math.abs(L[i]-n)<Math.abs(L[e]-n))e=i;return e};
var RESIM=null,AN=0;
function sahne(t){AN=t;const i=no(t),bas=CEKIM[i][1][0][0],[,sol,ust,w]=ara(CEKIM[i][1],t);
 x.imageSmoothingQuality='high';x.drawImage(RESIM,sol,ust,w,w*990/1080,0,0,1080,990);
 let g=x.createLinearGradient(0,180,0,350);g.addColorStop(0,'rgba(8,16,30,0)');g.addColorStop(.5,'rgba(8,16,30,.35)');g.addColorStop(1,'rgba(8,16,30,0)');x.fillStyle=g;x.fillRect(0,180,1080,170);
 g=x.createLinearGradient(0,740,0,990);g.addColorStop(0,'rgba(8,16,30,0)');g.addColorStop(1,'rgba(8,16,30,.5)');x.fillStyle=g;x.fillRect(0,740,1080,250);
 const y=868,u=392;
 if(SAHNE.kapak){kontur('RAYLARA DÜŞTÜ',540,770,104,KREM);kontur('TREN GELİYORDU!',540,888,112,HAR);return}
 if(i==0){const f=t-(ILK-.12);if(f>0){x.fillStyle=`rgba(255,255,255,${.75*cl(f/.12)})`;x.fillRect(0,0,1080,990)}return}
 if(t<bas+.2&&i!=5&&i!=8){x.fillStyle=`rgba(255,255,255,${(i==1?.75:.35)*(1-(t-bas)/.2)})`;x.fillRect(0,0,1080,990)}
 if(i==1)t<kb('s1',3)-.08?kontur('RAYLARA DÜŞTÜ',540,y,108,KREM,gir(t,kb('s1',1)-.05)):kontur('TREN GELİYORDU!',540,y,112,HAR,gir(t,kb('s1',3)-.08));
 else if(i==2)t<kb('s2',4)-.08?kontur('GÜNEŞ GÖZÜNÜ ALDI',540,u,88,KREM,gir(t,kb('s2',1)-.05)):kontur('BARİYERE ÇARPTI',540,y,104,HAR,gir(t,kb('s2',4)-.08));
 else if(i==3)t<kb('s3',4)-.08?kontur('TORUNUYLA GEÇİYORDU',540,y,80,KREM,gir(t,bas)):kontur('GÖRÜP KOŞTU',540,y,112,HAR,gir(t,kb('s3',4)-.08));
 else if(i==4){const v=t-kb('s4',2);if(v>-.08)kontur('1 SANİYE KALA',540,y,120,HAR,gir(t,kb('s4',2)-.08)*(v<0?1:1+.07*Math.exp(-v*7)))}
 else if(i==5)kontur('KURTULDU!',540,y,120,KREM,gir(t,bas+.1));
 else if(i==6)kontur('ESKİ ARKADAŞI!',540,y,118,HAR,gir(t,kb('s5',2)-.05));
 else t<kb('s6',5)-.08?kontur('KİM KOŞARDI?',540,y,118,HAR,gir(t,kb('s6',2)-.05)):kontur('TAKİP ET',540,y,120,HAR,gir(t,kb('s6',5)-.08));
}
ustbilgi=function(){const i=no(AN);x.save();x.textBaseline='middle';rr(60,238,270,54,14,MER);x.font=F(900,38);x.fillStyle='#fff';x.fillText('SabaHaber',90,266);x.restore();golge((i>=6?'Tekrar  ·  ':i==2?'Ağır çekim  ·  ':'')+'Görüntü: TRT Haber',356,266,30,'#fff')};
var SAHNE={kategori:'DÜNYA',kaynak:'VnExpress',kes:[0,SON],yazi:[],ciz:sahne,kiyafet:'yesil',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','saskin'],[kb('s1',0),'dinlen','anlat'],[kb('s1',3)-.05,'yukari','saskin'],[once('s2')+.1,'dinlen','anlat'],[kb('s2',4)-.05,'anlatSol','ciddi'],[once('s3')+.1,'dinlen','merak'],[kb('s3',4)-.1,'yukariSol','yukariSol'],[once('s4')+.1,'dinlen','ciddi'],[kb('s4',2)-.05,'bir','saskin'],[once('s5')+.1,'dinlen','merak'],[kb('s5',2)-.05,'gogus','sicak'],[once('s6')+.1,'dinlen','sicak'],[kb('s6',3)-.05,'ikiEl','merak'],[kb('s6',5),'dinlen','gulus']])};
(()=>{const eski=window.render;window.render=async t=>{const c=CEKIM[no(t)],K=FILM[c[0]],r=new Image();r.src='data:image/jpeg;base64,'+K[sira(c[0],ara(c[1],t)[0])];await r.decode();RESIM=r;return eski(t)}})();
