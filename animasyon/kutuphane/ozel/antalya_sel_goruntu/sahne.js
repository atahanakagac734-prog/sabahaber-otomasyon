// Üstte DHA'nın gerçek görüntüsü (FILM: hazirla.py gömer, çekim başına kareler), altta sunucu.
LAC='#12304A';MER='#F0522B';KIYAFET.kum=['#2F8F83','#1F6A61','#58B5A9','#FFC445'];
const kontur=(m,a,b,p,f,e=1,k=LAC)=>{if(e<=0)return;grup(a,b,0,e,()=>{x.font=F(900,p);x.letterSpacing='-2px';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=p*.2;x.strokeStyle=k;x.strokeText(m,0,0);x.fillStyle=f;x.fillText(m,0,0);x.textAlign='left';x.textBaseline='alphabetic';x.letterSpacing='0px'})};
var SON=KON.sure,once=(a,i)=>kb(a,i)-.12;
// Yazı alttaki boş suyun üstünde durur, araçları kapatmaz.
// [başladığı an, sol kenar baş/son, üst kenar, yakınlık baş/son] kaynak 854x480 ölçüsünde.
// Logo sağ üstte (x>730, y<46): kadraj ya x 728'de biter ya da y 48'den başlar.
var CEKIM=[[0,200,120,0,1,1.05],[once('s2',0),110,150,0,1,1.04],[once('s3',0),95,200,0,1,1.03],[once('s3',2),120,190,0,1,1.05],
 [once('s4',0),150,200,0,1,1.05],[once('s5',0),50,290,48,1.12,1.12],[once('s5',4),310,384,48,1.12,1.15],[once('s6',0),0,120,0,1,1.03],[once('s6',6),195,200,0,1,1.05]];
var cekim=t=>{let i=0;while(i<CEKIM.length-1&&t>=CEKIM[i+1][0])i++;return i};
var RESIM=null;
const golge=(m,a,b,p,r)=>{x.save();x.font=F(700,p);x.textBaseline='middle';x.shadowColor='#000';x.shadowBlur=9;x.fillStyle=r;x.fillText(m,a,b);x.fillText(m,a,b);x.restore()};
const gir=(t,a,s=1.1)=>asma((t-a)/.26,s);
var AN=0;
function sahne(t){AN=t;const i=cekim(t),c=CEKIM[i],bit=i<CEKIM.length-1?CEKIM[i+1][0]:SON,q=eio(cl((t-c[0])/(bit-c[0]))),z=mix(c[4],c[5],q),w=1080/2.0625/z,h=480/z,X=mix(c[1],c[2],q),Y=Math.min(c[3],480-h);
 x.imageSmoothingQuality='high';x.drawImage(RESIM,X*2,Y*2,w*2,h*2,0,0,1080,990);
 let g=x.createLinearGradient(0,170,0,330);g.addColorStop(0,'rgba(8,16,30,0)');g.addColorStop(.5,'rgba(8,16,30,.3)');g.addColorStop(1,'rgba(8,16,30,0)');x.fillStyle=g;x.fillRect(0,170,1080,160);
 g=x.createLinearGradient(0,660,0,990);g.addColorStop(0,'rgba(8,16,30,0)');g.addColorStop(1,'rgba(8,16,30,.55)');x.fillStyle=g;x.fillRect(0,660,1080,330);
 if(i){const p=(t-c[0])/.1;if(p<1){x.fillStyle=`rgba(255,250,240,${.35*(1-p)})`;x.fillRect(0,0,1080,990)}}
 if(i==0){kontur("ANTALYA'DA YOL",540,735,104,KREM);const v=t-kb('s1',2);kontur('ŞELALEYE DÖNDÜ!',540,850,108,HAR,v<0?1:1+.07*Math.exp(-v*7))}
 else if(i==1)kontur('CADDE SU ALTINDA',540,840,104,KREM,gir(t,c[0]+.03));
 else if(i<4)kontur('3 ARAÇ MAHSUR',540,840,112,HAR,gir(t,CEKIM[2][0]+.03));
 else if(i==4)kontur('İÇERİDE 5 KİŞİ',540,840,126,HAR,gir(t,c[0]+.03));
 else if(i==5)kontur('EKİPLER GELDİ',540,840,112,KREM,gir(t,c[0]+.03));
 else if(i==6)kontur('KURTULDULAR!',540,840,128,HAR,gir(t,kb('s5',6)-.04,1.2));
 else if(i==7)kontur('SEN GİRER MİYDİN?',540,840,104,HAR,gir(t,c[0]+.03));
 else kontur('TAKİP ET',540,840,130,HAR,gir(t,c[0]+.03));
}
ustbilgi=function(){const i=cekim(AN);x.save();x.textBaseline='middle';rr(60,238,270,58,14,MER);x.font=F(900,40);x.fillStyle='#fff';x.fillText('SabaHaber',86,268);x.restore();golge(i>1&&i<5?'Görüntü: DHA (genel görüntü)':'Görüntü: DHA',356,268,30,'#fff')};
var SAHNE={kategori:'YAŞAM',kaynak:'DHA',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'kum',vakit:'aksam',
 sunucu:oyun([[0,'yukari','saskin'],[once('s2',0)+.1,'dinlen','ciddi'],[kb('s2',2)-.05,'anlatSol','anlat'],[once('s3',0),'uc','ciddi'],[once('s3',3),'dinlen','ciddi'],[once('s4',0)+.1,'dinlen','merak'],[once('s5',0)+.1,'dinlen','anlat'],[kb('s5',5)-.05,'ikiEl','gulus'],[once('s6',0)+.1,'dinlen','sicak'],[kb('s6',3)-.05,'anlat','merak'],[kb('s6',6),'dinlen','gulus']])};
// 25 karelik kaynak saniyede 30 kare oynar: her çıkış karesi tek bir kaynak karesidir
(()=>{const eski=window.render;window.render=async t=>{const i=cekim(t),K=FILM[i],n=Math.round((t-CEKIM[i][0])*30),r=new Image();if(n>=K.length)console.error('KARE BİTTİ',i,n);r.src='data:image/jpeg;base64,'+K[cl(n,0,K.length-1)];await r.decode();RESIM=r;return eski(t)}})();
