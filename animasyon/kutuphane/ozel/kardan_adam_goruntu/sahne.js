// Üstte sosyal medyadaki gerçek görüntü (FILM: hazirla.py gömer), altta sunucu.
LAC='#12304A';MER='#F0522B';var GOL='rgba(4,10,24,.45)';
const kirp_=(f,g)=>{x.save();x.beginPath();f();x.clip();g();x.restore()};
const etiket=(m,a,b,e,f=LAC,y=KREM,p=40,r=0)=>{if(e<=0)return;grup(a,b,r,e,()=>{x.font=F(900,p);const w=x.measureText(m).width+p*1.1;rr(-w/2+5,-p*.78+7,w,p*1.56,14,GOL);rr(-w/2,-p*.78,w,p*1.56,14,f);met(m,0,3,p,y)})};
const kontur=(m,a,b,p,f,k=LAC,e=1)=>{if(e<=0)return;grup(a,b,0,e,()=>{x.font=F(900,p);x.letterSpacing='-2px';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=p*.2;x.strokeStyle=k;x.strokeText(m,0,0);x.fillStyle=f;x.fillText(m,0,0);x.textAlign='left';x.textBaseline='alphabetic';x.letterSpacing='0px'})};
var FK=1080/560,G2=kb('s2',0)-.12,G3=kb('s3',0)-.12,DIREK=kb('s3',7),G4=kb('s4',0)-.12,G5=kb('s5',0)-.12,CARP=.6,VUR=kb('s1',3)-.1,CARP2=VUR+.45,DAL=kb('s3',3);
var ar=(t,a,b,x0,x1)=>mix(x0,x1,cl((t-a)/(b-a)));
// videonun saniyesi -> kaynak görüntünün saniyesi. Görüntü hiçbir yerde donmaz.
function kaynakAn(t){
 if(t<CARP)return ar(t,0,CARP,5.55,6.22);
 if(t<VUR)return ar(t,CARP,VUR,6.22,6.7);
 if(t<CARP2)return ar(t,VUR,CARP2,5.8,6.22);       // aynı çarpma, daha yakından
 if(t<G2)return ar(t,CARP2,G2,6.22,6.78);          // ağır çekim, direk görünmeden kesilir
 if(t<G3)return ar(t,G2,G3,.05,4.1);              // çocuklar
 if(t<DAL)return ar(t,G3,DAL,5,6.2);
 if(t<DIREK)return ar(t,DAL,DIREK,6.2,6.92);
 if(t<G4)return 6.92+(t-DIREK)*.7;
 if(t<G5)return Math.min(10.2,8+(t-G4)*.6);
 return ar(t,G5,KON.sure,.1,3.2)}                 // soruda çocuklar geri gelir
// [yakınlık, odak x (kaynak), sabit kalan y (kaynak) ve onun ekrandaki yeri]
function kam(t){
 if(t<VUR)return[1+.08*eo((t-CARP)/.25),200,215,485];
 if(t<G2)return[1.16+.1*eo((t-CARP2)/.25),195,215,490];
 if(t<G3)return[1.04+.05*ar(t,G2,G3,0,1),230,215,400];
 if(t<G4)return[1+.04*ar(t,G3,DIREK,0,1)+.14*eo((t-DIREK)/.3),215,320,590];
 if(t<G5)return[1.16+.12*eo((t-G4)/1.6),235,320,540];
 return[1.03+.05*ar(t,G5,KON.sure,0,1),230,215,460]}
var RESIM=null;
function sahne(t){let[z,ox,sy,ky]=kam(t);for(const[a,g]of[[CARP,16],[DIREK,20],[CARP2,18]]){const q=(t-a)/.4;if(q>=0&&q<1){ox+=g*(1-q)*Math.sin(t*90)/FK;ky+=g*(1-q)*Math.cos(t*77);z+=.02}}
 const w=1080*z,h=w*676/560,X=cl(540-ox*FK*z,1080-w,0),Y=ky-sy*FK*z;
 if(Y>0)x.drawImage(RESIM,0,0,RESIM.width,6,0,0,1080,Y+2);x.drawImage(RESIM,X,Y,w,h);
 const yer=(sx,sy)=>[X+sx*FK*z,Y+sy*FK*z];
 const g=x.createLinearGradient(0,0,0,560);g.addColorStop(0,'rgba(8,16,30,.6)');g.addColorStop(1,'rgba(8,16,30,0)');x.fillStyle=g;x.fillRect(0,0,1080,560)
 for(const a of[CARP,CARP2,DIREK]){const q=(t-a)/.12;if(q>=0&&q<1){x.fillStyle=`rgba(255,250,240,${.5*(1-q)})`;x.fillRect(0,0,1080,990)}}
 if(t<G2){if(t<VUR){kontur('ÇOCUKLARIN',540,358,80,KREM,LAC,1);kontur('EMEĞİNİ EZDİ',540,440,92,HAR,LAC,1)}else{const p=asma((t-VUR)/.22,1.2);kontur('BEDELİNİ',540,358,80,KREM,LAC,p);kontur('ANINDA ÖDEDİ!',540,440,92,HAR,LAC,p)}}
 if(t>DIREK+.25&&t<G4){const p=asma((t-DIREK-.25)/.3,1),[a,b]=yer(181,318),c=b-22-14*Math.abs(Math.sin(t*5));
  po([[a-34*p,c-44],[a+34*p,c-44],[a,c]],MER);etiket('DİREK',a,c-84,p,MER,'#fff',54)}
 if(t>=G5)kontur('SİZ NE DERDİNİZ?',540,380,96,HAR,LAC,asma((t-kb('s5',4)+.05)/.28,1))}
// tam genişlikte şerit görüntüyü kapatmasın diye küçük etiket
ustbilgi=function(){x.save();x.textBaseline='middle';rr(60,238,270,58,14,MER);x.font=F(900,40);x.fillStyle='#fff';x.fillText('SabaHaber',86,268);
 x.font=F(700,28);x.textAlign='right';x.shadowColor='#000';x.shadowBlur=8;x.fillText('Görüntü: sosyal medya',1020,268);x.restore()};
var SAHNE={kategori:'YAŞAM',kaynak:'Zamin.uz',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'antrasit',vakit:'gece',
 sunucu:oyun([[0,'dinlen','saskin'],[G2+.1,'dinlen','sicak'],[kb('s2',3)-.05,'gogus','sicak'],[G3,'dinlen','ciddi'],[DIREK-.05,'yukari','yukari'],[G4+.1,'dinlen','saskin'],[kb('s4',4)-.05,'anlat','gulus'],[G5,'dinlen','ciddi'],[kb('s5',4)-.05,'ikiEl','merak']])};
(()=>{const eski=window.render;window.render=async t=>{const q=cl(kaynakAn(t)*30,0,FILM.length-2),i=Math.floor(q),al=async n=>{const r=new Image();r.src='data:image/jpeg;base64,'+FILM[n];await r.decode();return r},[a,b]=await Promise.all([al(i),al(i+1)]),c=document.createElement('canvas');c.width=a.width;c.height=a.height;const g=c.getContext('2d');g.drawImage(a,0,0);g.globalAlpha=q-i;g.drawImage(b,0,0);RESIM=c;return eski(t)}})();
