// Üstte İHA'nın gerçek güvenlik kamerası görüntüsü (FILM: hazirla.py kırpar, çekim başına hazır kareler), altta sunucu.
LAC='#12304A';MER='#F0522B';
const kontur=(m,a,b,p,f,e=1,k=LAC)=>{if(e<=0)return;grup(a,b,0,e,()=>{x.font=F(900,p);x.letterSpacing='-2px';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=p*.2;x.strokeStyle=k;x.strokeText(m,0,0);x.fillStyle=f;x.fillText(m,0,0);x.textAlign='left';x.textBaseline='alphabetic';x.letterSpacing='0px'})};
var SON=KON.sure,once=(a,i)=>kb(a,i)-.12;
// Önizleme (foreshadowing): ONIZ sn konuşmasız devrilme, sonra geri sarma, ilk cümleyle görüntü baştan.
// Kadın 7. çekimden önce ayakta gösterilmez: sonuç kb('s4',2) anında açılır.
var ONIZ=1,CEKIM=[0,ONIZ,once('s1',0),kb('s2',0),kb('s2',4)-.05,once('s3',0),once('s4',0),kb('s4',2)-.04,once('s5',0)];
var cekim=t=>{let i=0;while(i<CEKIM.length-1&&t>=CEKIM[i+1])i++;return i};
var RESIM=null,AN=0;
const golge=(m,a,b,p,r)=>{x.save();x.font=F(700,p);x.textBaseline='middle';x.shadowColor='#000';x.shadowBlur=9;x.fillStyle=r;x.fillText(m,a,b);x.fillText(m,a,b);x.restore()};
const gir=(t,a,s=1.1)=>asma((t-a)/.26,s);
// Kaset geri sarma: yatay kayan şeritler, soluk renk, küçük çift ok
function geriSar(t,q){const g=Math.sin(Math.PI*q),f=Math.floor(t*30);x.save();x.beginPath();x.rect(0,0,1080,990);x.clip();
 for(let i=0;i<7;i++){const y=(rnd(i+f*.37)*1100+f*70)%990,h=14+rnd(i*3+f)*46,d=(rnd(i*7+f)-.5)*110*g;x.drawImage(x.canvas,0,y,1080,h,d,y,1080,h);x.fillStyle=`rgba(255,250,240,${.16*g})`;x.fillRect(0,y,1080,3)}
 x.fillStyle=`rgba(18,34,58,${.3*g})`;x.fillRect(0,0,1080,990);x.globalAlpha=cl(g*1.8)*.9;x.fillStyle='#fff';for(const a of[478,560]){x.beginPath();x.moveTo(a-38,560);x.lineTo(a+36,514);x.lineTo(a+36,606);x.fill()}x.restore()}
function sahne(t){AN=t;const i=cekim(t),c=CEKIM[i],bit=i<CEKIM.length-1?CEKIM[i+1]:SON,q=cl((t-c)/(bit-c)),z=1+(i==1?0:i==6?.07:.035)*eio(q);
 x.imageSmoothingQuality='high';x.save();x.translate(540,495);x.scale(z,z);x.drawImage(RESIM,-540,-495,1080,990);x.restore();
 if(i==1)geriSar(t,q);
 if(i==6){x.fillStyle='rgba(8,16,30,.5)';x.fillRect(0,0,1080,990)}
 let g=x.createLinearGradient(0,170,0,330);g.addColorStop(0,'rgba(8,16,30,0)');g.addColorStop(.5,'rgba(8,16,30,.35)');g.addColorStop(1,'rgba(8,16,30,0)');x.fillStyle=g;x.fillRect(0,170,1080,160);
 g=x.createLinearGradient(0,700,0,990);g.addColorStop(0,'rgba(8,16,30,0)');g.addColorStop(1,'rgba(8,16,30,.6)');x.fillStyle=g;x.fillRect(0,700,1080,290);
 if(i>3){const p=(t-c)/.1;if(p<1){x.fillStyle=`rgba(255,250,240,${.35*(1-p)})`;x.fillRect(0,0,1080,990)}}
 const e=gir(t,c+.03);
 // Önizleme, geri sarma ve yürüyüşte dev yazı yok; künye altta durur, kadının başını kapatmaz.
 if(i<3)return;
 if(i==3)kontur('15 METRELİK ÇINAR',540,888,82,HAR,gir(t,kb('s2',1)-.05));
 else if(i==4)kontur('ÜSTÜNE DEVRİLDİ!',540,882,96,HAR,e);
 else if(i==5){kontur('3 KİŞİ DALLARIN ALTINDA',540,770,72,KREM,e);kontur('HAFİF YARALANDILAR',540,874,84,HAR,gir(t,kb('s3',5)-.05))}
 else if(i==6)kontur('PEKİ KADIN?',540,560,136,KREM,e);
 else if(i==7)kontur('KURTULDU!',540,872,112,HAR,gir(t,kb('s4',4)-.05,1.2));
 else if(t<kb('s5',5)-.06)kontur('O KURTULUR MUYDU?',540,882,86,HAR,e);
 else kontur('TAKİP ET',540,876,108,HAR,gir(t,kb('s5',5)-.05));
}
ustbilgi=function(){x.save();if(cekim(AN)<3)x.translate(0,596);x.textBaseline='middle';rr(60,250,270,58,14,MER);x.font=F(900,40);x.fillStyle='#fff';x.fillText('SabaHaber',86,280);golge('Görüntü: İHA  ·  4 Aralık',356,280,30,'#fff');x.restore()};
var SAHNE={kategori:'YAŞAM',kaynak:'İHA',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'yesil',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','saskin'],[ONIZ+.1,'dinlen','merak'],[once('s1',0)+.15,'yukari','ciddi'],[kb('s2',0),'dinlen','ciddi'],[kb('s2',4)-.05,'anlatSol','saskin'],[once('s3',0)+.1,'dinlen','ciddi'],[kb('s3',2)-.05,'uc','ciddi'],[once('s4',0)+.1,'dinlen','merak'],[kb('s4',2)-.05,'ikiEl','sicak'],[once('s5',0)+.1,'dinlen','merak'],[kb('s5',2)-.05,'anlat','merak'],[kb('s5',5),'dinlen','sicak']])};
// Çekimin kareleri kendi süresine yayılır; ağır çekim ya da gerçek hıza yakın
(()=>{const eski=window.render;window.render=async t=>{const i=cekim(t),K=FILM[i],bit=i<CEKIM.length-1?CEKIM[i+1]:SON,q=cl((t-CEKIM[i])/(bit-CEKIM[i])),r=new Image();r.src='data:image/jpeg;base64,'+K[Math.min(K.length-1,Math.floor(q*K.length))];await r.decode();RESIM=r;return eski(t)}})();
