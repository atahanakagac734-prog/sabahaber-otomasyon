// Foreshadowing hook: ilk ~1 sn sessiz, tekerlek değmek üzereyken kesilir, sonra görüntü baştan. FILM, NOLAR (kaynak kare no), KAT: hazirla.py. Yerel y = kaynak y - 250.
LAC='#12304A';MER='#F0522B';
const kontur=(m,a,b,p,f,e=1)=>{if(e<=0)return;grup(a,b,0,e,()=>{x.font=F(900,p);x.letterSpacing='-2px';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=p*.2;x.strokeStyle=LAC;x.strokeText(m,0,0);x.fillStyle=f;x.fillText(m,0,0);x.textAlign='left';x.textBaseline='alphabetic';x.letterSpacing='0px'})};
const golge=(m,a,b,p,r)=>{x.save();x.font=F(700,p);x.textBaseline='middle';x.shadowColor='#000';x.shadowBlur=9;x.fillStyle=r;x.fillText(m,a,b);x.fillText(m,a,b);x.restore()};
const gir=(t,a)=>eio(cl((t-a)/.22));
const SON=KON.sure,ILK=1.05,once=a=>kb(a,0)-.12;
// Çekim: [parça, [[video sn, kare no, sol, üst, genişlik], ...]] (yükseklik = genişlik x 990/1080). A: geniş görüntü pikseli (2660x1470), H: 1094x1470.
const CEKIM=[
 ['A',[[0,356,1550,712,820],[ILK,368.4,1630,712,820]]],
 ['A',[[ILK,324,60,210,1000],[kb('s1',2),340,760,500,1000],[once('s2'),356,1370,550,1000]]],
 ['A',[[once('s2'),324,0,120,1400],[once('s3'),347,640,180,1400]]],
 ['A',[[once('s3'),345,1124,550,1000],[kb('s3',1)+.2,353,1290,550,1000],[kb('s3',3)-.02,368,1445,550,1000],[once('s4'),384,1490,550,1000]]],
 ['A',[[once('s4'),384,1490,550,1000],[kb('s4',1),356,1350,550,1000],[kb('s4',3),336,700,480,1000],[once('s5'),324,150,240,900]]],
 ['H',[[once('s5'),299,190,550,900],[once('s6'),314,250,620,840]]],
 ['A',[[once('s6'),325,60,210,1000],[kb('s6',3),342,850,500,960],[SON,356,1550,712,820]]]];
const no=t=>{let i=0;while(i<CEKIM.length-1&&t>=CEKIM[i+1][1][0][0])i++;return i};
const ara=(L,t)=>{let i=0;while(i<L.length-2&&t>=L[i+1][0])i++;const a=L[i],b=L[i+1],q=cl((t-a[0])/(b[0]-a[0]));return a.slice(1).map((v,j)=>v+(b[j+1]-v)*q)};
// kaynak kare no -> gömülü kare (atılan tekrar kareler hesaba katılır)
const sira=(ad,n)=>{const L=NOLAR[ad];let i=0;while(i<L.length-2&&n>=L[i+1])i++;return (i+cl((n-L[i])/(L[i+1]-L[i])))*KAT};
var RESIM=null,AN=0;
function sahne(t){AN=t;const i=no(t),bas=CEKIM[i][1][0][0],[,sol,ust,w]=ara(CEKIM[i][1],t);
 x.imageSmoothingQuality='high';x.drawImage(RESIM,sol,ust,w,w*990/1080,0,0,1080,990);
 let g=x.createLinearGradient(0,180,0,350);g.addColorStop(0,'rgba(8,16,30,0)');g.addColorStop(.5,'rgba(8,16,30,.35)');g.addColorStop(1,'rgba(8,16,30,0)');x.fillStyle=g;x.fillRect(0,180,1080,170);
 g=x.createLinearGradient(0,740,0,990);g.addColorStop(0,'rgba(8,16,30,0)');g.addColorStop(1,'rgba(8,16,30,.5)');x.fillStyle=g;x.fillRect(0,740,1080,250);
 const y=868,u=392;
 if(SAHNE.kapak){kontur('ARKASINDAN',540,770,100,KREM);kontur('TEKERLEK GELDİ!',540,888,112,HAR);return}
 if(i==0){const f=t-(ILK-.12);if(f>0){x.fillStyle=`rgba(255,255,255,${.75*cl(f/.12)})`;x.fillRect(0,0,1080,990)}return}
 if(t<bas+.2){x.fillStyle=`rgba(255,255,255,${(i==1?.75:.35)*(1-(t-bas)/.2)})`;x.fillRect(0,0,1080,990)}
 if(i==1)t<kb('s1',2)-.08?kontur('KALDIRIMDA YÜRÜRKEN',540,y,82,KREM,gir(t,bas+.06)):kontur('TEKERLEK GELDİ!',540,y,108,HAR,gir(t,kb('s1',3)-.08));
 else if(i==2)t<kb('s2',4)-.08?kontur('ŞİLİ',540,y,120,KREM,gir(t,bas)):kontur('İKİ ARACA ÇARPTI',540,y,102,HAR,gir(t,kb('s2',4)-.08));
 else if(i==3){const v=t-kb('s3',3);v<-.1?kontur('KALDIRIMA SEKTİ',540,u,100,KREM,gir(t,kb('s3',1)-.05)):kontur('YERE SERDİ',540,y,118,HAR,gir(t,kb('s3',3)-.1)*(v<0?1:1+.07*Math.exp(-v*7)))}
 else if(i==4){kontur('SÜRÜCÜYE GÖRE',540,752,76,KREM,gir(t,bas+.05));kontur('TAMİRCİDEN YENİ ÇIKTI',540,y,82,HAR,gir(t,kb('s4',1)-.08))}
 else if(i==5)t<kb('s5',1)-.08?kontur('PEKİ ÖĞRENCİ?',540,u,104,KREM,gir(t,bas)):kontur('CİDDİ YARASI YOK',540,u,102,HAR,gir(t,kb('s5',1)-.08));
 else t<kb('s6',4)-.08?kontur('KARDEŞİNE İZLET',540,y,104,HAR,gir(t,kb('s6',2)-.05)):kontur('TAKİP ET',540,y,120,HAR,gir(t,kb('s6',4)-.08));
}
ustbilgi=function(){const i=no(AN);x.save();x.textBaseline='middle';rr(60,238,270,54,14,MER);x.font=F(900,38);x.fillStyle='#fff';x.fillText('SabaHaber',90,266);x.restore();golge((i==6?'Tekrar  ·  ':i==4?'Geri sarım  ·  ':'')+'Görüntü: TRT Haber',356,266,30,'#fff')};
var SAHNE={kategori:'DÜNYA',kaynak:'BioBioChile',kes:[0,SON],yazi:[],ciz:sahne,kiyafet:'antrasit',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','saskin'],[kb('s1',0),'dinlen','anlat'],[kb('s1',2)-.05,'yukari','saskin'],[once('s2')+.1,'dinlen','anlat'],[kb('s2',4)-.05,'iki','ciddi'],[once('s3')+.1,'dinlen','merak'],[kb('s3',3)-.1,'anlatSol','ciddi'],[once('s4')+.15,'dinlen','ciddi'],[kb('s4',1),'ikiEl','merak'],[once('s5')+.1,'dinlen','merak'],[kb('s5',1)-.05,'gogus','sicak'],[once('s6')+.1,'dinlen','sicak'],[kb('s6',2)-.05,'anlat','anlat'],[kb('s6',4),'dinlen','gulus']])};
(()=>{const eski=window.render;window.render=async t=>{const c=CEKIM[no(t)],K=FILM[c[0]],r=new Image();r.src='data:image/jpeg;base64,'+K[Math.max(0,Math.min(K.length-1,Math.round(sira(c[0],ara(c[1],t)[0]))))];await r.decode();RESIM=r;return eski(t)}})();
