// Üstte AA'nın gerçek görüntüsü (FILM: hazirla.py konuya sabitler, çekim başına hazır kareler), altta sunucu. Üzücü haber: gülüş, zil, patlama yok.
LAC='#12304A';MER='#F0522B';
const kontur=(m,a,b,p,f,e=1,k=LAC)=>{if(e<=0)return;grup(a,b,0,e,()=>{x.font=F(900,p);x.letterSpacing='-2px';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=p*.2;x.strokeStyle=k;x.strokeText(m,0,0);x.fillStyle=f;x.fillText(m,0,0);x.textAlign='left';x.textBaseline='alphabetic';x.letterSpacing='0px'})};
var SON=KON.sure,once=(a,i)=>kb(a,i)-.12;
var CEKIM=[0,once('s2',0),once('s3',0),once('s4',0),once('s5',0),once('s6',0),once('s6',5)];   // FILM ile aynı sıra
var cekim=t=>{let i=0;while(i<CEKIM.length-1&&t>=CEKIM[i+1])i++;return i};
var RESIM=null,AN=0;
const golge=(m,a,b,p,r)=>{x.save();x.font=F(700,p);x.textBaseline='middle';x.shadowColor='#000';x.shadowBlur=9;x.fillStyle=r;x.fillText(m,a,b);x.fillText(m,a,b);x.restore()};
const gir=(t,a)=>eio(cl((t-a)/.22));
function sahne(t){AN=t;const i=cekim(t),c=CEKIM[i];
 x.drawImage(RESIM,0,0,1080,990);
 if(i==4){x.fillStyle='rgba(8,16,30,.22)';x.fillRect(0,0,1080,990)}
 let g=x.createLinearGradient(0,170,0,330);g.addColorStop(0,'rgba(8,16,30,0)');g.addColorStop(.5,'rgba(8,16,30,.16)');g.addColorStop(1,'rgba(8,16,30,0)');x.fillStyle=g;x.fillRect(0,170,1080,160);
 g=x.createLinearGradient(0,640,0,990);g.addColorStop(0,'rgba(8,16,30,0)');g.addColorStop(1,'rgba(8,16,30,.6)');x.fillStyle=g;x.fillRect(0,640,1080,350);
 const e=gir(t,c+.03);
 if(i==0){kontur('BEBEK ARABASI',540,750,106,KREM);const v=t-kb('s1',2);kontur('DENİZE DÜŞTÜ!',540,856,112,HAR,v<0?1:1+.06*Math.exp(-v*7))}
 else if(i==1)kontur('ANNESİ ÇIĞLIK ATTI',540,845,92,KREM,e);
 else if(i==2){kontur('KIYAFETLERİYLE',540,740,104,KREM,e);kontur('SUYA ATLADI',540,850,118,HAR,gir(t,kb('s3',1)-.05))}
 else if(i==3){kontur('KADİR ÖZKAYA',540,765,116,KREM,e);x.save();x.globalAlpha=e;x.font='italic '+F(700,46);x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=10;x.strokeStyle=LAC;x.strokeText('Bebeği denizden çıkaran genç',540,855);x.fillStyle='#9FE3F0';x.fillText('Bebeği denizden çıkaran genç',540,855);x.restore()}
 else if(i==4){kontur('BEBEK HASTANEDE',540,745,98,KREM,e);kontur('HAYATİ TEHLİKESİ SÜRÜYOR',540,845,69,HAR,gir(t,kb('s5',5)-.05))}
 else if(i==5){kontur('ARKADAŞIN',540,740,112,KREM,e);kontur('ATLAR MIYDI?',540,850,118,HAR,gir(t,kb('s6',3)-.05))}
 else kontur('TAKİP ET',540,845,126,HAR,e);
}
ustbilgi=function(){x.save();x.textBaseline='middle';rr(60,238,270,58,14,MER);x.font=F(900,40);x.fillStyle='#fff';x.fillText('SabaHaber',86,268);x.restore();golge(cekim(AN)==4?'Görüntü: AA (olay anı)':'Görüntü: AA',356,268,30,'#fff')};
var SAHNE={kategori:'YAŞAM',kaynak:'AA',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'antrasit',vakit:'gece',
 sunucu:oyun([[0,'yukari','ciddi'],[once('s2',0)+.1,'dinlen','ciddi'],[kb('s2',3)-.05,'anlatSol','ciddi'],[once('s3',0)+.1,'dinlen','merak'],[kb('s4',0),'anlat','anlat'],[once('s5',0)+.1,'dinlen','ciddi'],[kb('s6',0),'dinlen','ciddi'],[kb('s6',3)-.05,'ikiEl','merak'],[kb('s6',5),'dinlen','ciddi']])};
// Çekimin kareleri cümlenin süresine yayılır
(()=>{const eski=window.render;window.render=async t=>{const i=cekim(t),K=FILM[i],bit=i<CEKIM.length-1?CEKIM[i+1]:SON,q=cl((t-CEKIM[i])/(bit-CEKIM[i])),r=new Image();r.src='data:image/jpeg;base64,'+K[Math.round(q*(K.length-1))];await r.decode();RESIM=r;return eski(t)}})();
