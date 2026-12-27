// Üstte İHA'nın gerçek güvenlik kamerası görüntüsü (FILM: hazirla.py kırpar, çekim başına hazır kareler), altta sunucu.
LAC='#12304A';MER='#F0522B';
const kontur=(m,a,b,p,f,e=1,k=LAC)=>{if(e<=0)return;grup(a,b,0,e,()=>{x.font=F(900,p);x.letterSpacing='-2px';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=p*.2;x.strokeStyle=k;x.strokeText(m,0,0);x.fillStyle=f;x.fillText(m,0,0);x.textAlign='left';x.textBaseline='alphabetic';x.letterSpacing='0px'})};
var SON=KON.sure,once=(a,i)=>kb(a,i)-.12;
// Kadın 4. çekimden önce ayakta gösterilmez: sonuç kb('s5',2) anında açılır.
var CEKIM=[0,kb('s1',2),once('s2',0),once('s3',0),once('s4',0),once('s5',0),kb('s5',2)-.04,once('s6',0)];
var cekim=t=>{let i=0;while(i<CEKIM.length-1&&t>=CEKIM[i+1])i++;return i};
var RESIM=null,AN=0;
const golge=(m,a,b,p,r)=>{x.save();x.font=F(700,p);x.textBaseline='middle';x.shadowColor='#000';x.shadowBlur=9;x.fillStyle=r;x.fillText(m,a,b);x.fillText(m,a,b);x.restore()};
const gir=(t,a,s=1.1)=>asma((t-a)/.26,s);
function sahne(t){AN=t;const i=cekim(t),c=CEKIM[i],bit=i<CEKIM.length-1?CEKIM[i+1]:SON,q=cl((t-c)/(bit-c)),z=1+(i==5?.07:.035)*eio(q);
 x.imageSmoothingQuality='high';x.save();x.translate(540,495);x.scale(z,z);x.drawImage(RESIM,-540,-495,1080,990);x.restore();
 if(i==5){x.fillStyle='rgba(8,16,30,.5)';x.fillRect(0,0,1080,990)}
 let g=x.createLinearGradient(0,170,0,330);g.addColorStop(0,'rgba(8,16,30,0)');g.addColorStop(.5,'rgba(8,16,30,.35)');g.addColorStop(1,'rgba(8,16,30,0)');x.fillStyle=g;x.fillRect(0,170,1080,160);
 g=x.createLinearGradient(0,700,0,990);g.addColorStop(0,'rgba(8,16,30,0)');g.addColorStop(1,'rgba(8,16,30,.6)');x.fillStyle=g;x.fillRect(0,700,1080,290);
 if(i){const p=(t-c)/.1;if(p<1){x.fillStyle=`rgba(255,250,240,${.35*(1-p)})`;x.fillRect(0,0,1080,990)}}
 const e=gir(t,c+.03);
 // Kancada yazı solda durur: sağdaki kadını ve inen dalları kapatmaz.
 if(i<2){kontur('KOCA ÇINAR',345,560,92,KREM);kontur('ÜSTÜNE',345,706,122,KREM);const v=t-kb('s1',4);kontur('DEVRİLDİ!',345,846,112,HAR,v<0?1:1+.07*Math.exp(-v*7))}
 else if(i==2)kontur("4 ARALIK, BEŞİKTAŞ",540,882,84,KREM,e);
 else if(i==3)kontur('15 METRELİK AĞAÇ',540,882,88,HAR,gir(t,kb('s3',1)-.05));
 else if(i==4){kontur('3 KİŞİ DALLARIN ALTINDA',540,770,72,KREM,e);kontur('HAFİF YARALANDILAR',540,874,84,HAR,gir(t,kb('s4',5)-.05))}
 else if(i==5)kontur('PEKİ KADIN?',540,560,136,KREM,e);
 else if(i==6)kontur('KURTULDU!',540,872,112,HAR,gir(t,kb('s5',4)-.05,1.2));
 else if(t<kb('s6',5)-.06)kontur('O KURTULUR MUYDU?',540,882,86,HAR,e);
 else kontur('TAKİP ET',540,876,108,HAR,gir(t,kb('s6',5)-.05));
}
ustbilgi=function(){x.save();x.textBaseline='middle';rr(60,250,270,58,14,MER);x.font=F(900,40);x.fillStyle='#fff';x.fillText('SabaHaber',86,280);x.restore();golge('Görüntü: İHA  ·  4 Aralık',356,280,30,'#fff')};
var SAHNE={kategori:'YAŞAM',kaynak:'İHA',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'yesil',vakit:'aksam',
 sunucu:oyun([[0,'yukari','saskin'],[once('s2',0)+.1,'dinlen','ciddi'],[kb('s3',0),'dinlen','ciddi'],[kb('s3',4)-.05,'anlatSol','saskin'],[once('s4',0)+.1,'dinlen','ciddi'],[kb('s4',2)-.05,'uc','ciddi'],[once('s5',0)+.1,'dinlen','merak'],[kb('s5',2)-.05,'ikiEl','sicak'],[once('s6',0)+.1,'dinlen','merak'],[kb('s6',2)-.05,'anlat','merak'],[kb('s6',5),'dinlen','sicak']])};
// Çekimin kareleri kendi süresine yayılır; ağır çekim ya da gerçek hıza yakın
(()=>{const eski=window.render;window.render=async t=>{const i=cekim(t),K=FILM[i],bit=i<CEKIM.length-1?CEKIM[i+1]:SON,q=cl((t-CEKIM[i])/(bit-CEKIM[i])),r=new Image();r.src='data:image/jpeg;base64,'+K[Math.min(K.length-1,Math.floor(q*K.length))];await r.decode();RESIM=r;return eski(t)}})();
