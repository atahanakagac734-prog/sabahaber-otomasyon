// Üstte DHA'nın gerçek görüntüsü (FILM: hazirla.py gömer, [{b: kaynak saniyesi, k: kareler}]), altta sunucu.
LAC='#12304A';MER='#F0522B';KIYAFET.gok=['#3F86B8','#2A6189','#68A9D6','#FFC445'];
const kontur=(m,a,b,p,f,e=1,k=LAC)=>{if(e<=0)return;grup(a,b,0,e,()=>{x.font=F(900,p);x.letterSpacing='-2px';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=p*.2;x.strokeStyle=k;x.strokeText(m,0,0);x.fillStyle=f;x.fillText(m,0,0);x.textAlign='left';x.textBaseline='alphabetic';x.letterSpacing='0px'})};
var KG=404,FK=1080/KG,G=['s2','s3','s4','s5','s6'].map(a=>kb(a,0)-.12),SON=KON.sure;
var ar=(t,a,b,x0,x1)=>mix(x0,x1,cl((t-a)/(b-a)));
// videonun saniyesi -> [parça, kaynak görüntünün saniyesi]
function kaynakAn(t){
 if(t<G[0])return[1,ar(t,0,G[0],3.64,5.4)];
 if(t<G[1])return[0,ar(t,G[0],G[1],1.32,3.3)];
 if(t<G[2])return[2,ar(t,G[1],G[2],57.45,59.95)];
 if(t<G[3])return[3,176+(t-G[2])*1.15];
 if(t<G[4])return[4,33+(t-G[3])*1.2];
 return[5,190.3+(t-G[4])*.85]}
// [yakınlık, odak x, odak y (kırpılmış kaynak), odağın ekrandaki y'si]
function kam(t){
 if(t<G[0]){const k=ar(t,0,G[0],0,1);return[1.2+.13*k,110,332,725]}
 if(t<G[1]){const k=eo((t-G[0])/(G[1]-G[0]));return[mix(1.5,1.12,k),mix(270,240,k),345,mix(720,735,k)]}
 if(t<G[2])return[1.02+.06*ar(t,G[1],G[2],0,1),210,300,650];
 if(t<G[3])return[1.02+.1*ar(t,G[2],G[3],0,1),200,240,560];
 if(t<G[4])return[1.08+.34*eio((t-G[3])/(G[4]-G[3])),225,225,610];
 return[1.06+.12*ar(t,G[4],SON,0,1),230,220,610]}
var RESIM=null;
const golge=(m,a,b,p,r,h='left')=>{x.save();x.font=F(700,p);x.textAlign=h;x.textBaseline='middle';x.shadowColor='#000';x.shadowBlur=9;x.fillStyle=r;x.fillText(m,a,b);x.fillText(m,a,b);x.restore()};
function sahne(t){const[z,ox,oy,ky]=kam(t),w=1080*z,h=w*480/KG,X=cl(540-ox*FK*z,1080-w,0),Y=cl(ky-oy*FK*z,990-h,0);
 x.drawImage(RESIM,X,Y,w,h);
 const yer=(a,b)=>[X+a*FK*z,Y+b*FK*z];
 const g=x.createLinearGradient(0,0,0,570);g.addColorStop(0,'rgba(8,16,30,.72)');g.addColorStop(.7,'rgba(8,16,30,.35)');g.addColorStop(1,'rgba(8,16,30,0)');x.fillStyle=g;x.fillRect(0,0,1080,570);
 for(const a of G){const q=(t-a)/.12;if(q>=0&&q<1){x.fillStyle=`rgba(255,250,240,${.4*(1-q)})`;x.fillRect(0,0,1080,990)}}
 if(t<G[0]){// köpeğin çevresinde nefes alan halka
  const[a,b]=yer(85,332),n=1+.03*Math.sin(t*7),q=eo((t+.12)/.35);x.save();x.lineCap='round';x.strokeStyle=HAR;x.lineWidth=13;x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=12;x.beginPath();x.ellipse(a,b,80*FK*z*n,42*FK*z*n,-.05,-2.4,-2.4+6.28*q);x.stroke();x.restore();
  kontur('KÖPEĞİ GÖRÜNCE',540,360,96,KREM);kontur('DAĞA ÇIKTILAR!',540,468,108,HAR,t<kb('s1',3)?1:1+.07*Math.exp(-(t-kb('s1',3))*7))}
 else if(t<G[1]){const p=asma((t-G[0]-.05)/.3,1);kontur('SULAK YAYLASI',540,352,88,KREM,p);kontur('TRABZON',540,446,66,HAR,p)}
 else if(t<G[2])kontur('4 ARKADAŞ',540,370,112,HAR,asma((t-G[1]-.05)/.3,1.1));
 else if(t<G[3])kontur('NEREDE?',540,370,112,KREM,asma((t-kb('s4',3))/.3,1.1));
 else if(t<G[4])kontur('KURTARDILAR!',540,362,108,HAR,asma((t-kb('s5',3))/.28,1.2));
 else if(t<kb('s6',4)-.05)kontur('SEN GİDER MİYDİN?',540,370,98,HAR,asma((t-G[4]-.05)/.28,1.1));
 else kontur('TAKİP ET',540,370,118,HAR,asma((t-kb('s6',4)+.05)/.2,1.1));
}
ustbilgi=function(t){x.save();x.textBaseline='middle';rr(60,238,270,58,14,MER);x.font=F(900,40);x.fillStyle='#fff';x.fillText('SabaHaber',86,268);x.restore();golge('Görüntü: DHA',356,268,30,'#fff')};
var SAHNE={kategori:'YAŞAM',kaynak:'DHA',kes:[0,KON.sure],yazi:[],ciz:sahne,kiyafet:'gok',vakit:'aksam',
 sunucu:oyun([[0,'dinlen','saskin'],[kb('s1',3)-.05,'yukari','yukari'],[G[0]+.1,'dinlen','ciddi'],[kb('s2',4)-.05,'gogus','ciddi'],[G[1],'dinlen','anlat'],[kb('s3',3)-.05,'anlatSol','anlat'],[G[2],'dinlen','merak'],[G[3],'dinlen','sicak'],[kb('s5',3)-.05,'ikiEl','gulus'],[G[4]+.1,'dinlen','sicak'],[kb('s6',2)-.05,'anlat','merak']])};
(()=>{const eski=window.render;window.render=async t=>{const[p,s]=kaynakAn(t),K=FILM[p].k,q=cl((s-FILM[p].b)*25,0,K.length-1),i=Math.min(K.length-2,Math.floor(q)),al=async n=>{const r=new Image();r.src='data:image/jpeg;base64,'+K[n];await r.decode();return r},[a,b]=await Promise.all([al(i),al(i+1)]),c=document.createElement('canvas');c.width=a.width;c.height=a.height;const g=c.getContext('2d');g.drawImage(a,0,0);g.globalAlpha=q-i;g.drawImage(b,0,0);RESIM=c;return eski(t)}})();
