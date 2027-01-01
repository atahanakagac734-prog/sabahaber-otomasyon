// yazi.js - üst bilgi, dev yazılar, altyazı ve kapanış (x 60-1020, y 250-1500)
const cy=document.createElement('canvas');cy.width=W;cy.height=H;const X=cy.getContext('2d');const KREM='#FBF1DC',KIR='#E8352B',LACI='rgba(8,18,32,.84)',SARI='#FFC23D';
const Fo=(w,s)=>`${w} ${s}px "Inter Display"`;window.yaziHazir=()=>Promise.all([[900,50],[700,30],[600,24],[800,50]].map(([w,s])=>document.fonts.load(Fo(w,s))));
const kut=(a,b,w,h,r,f)=>{X.beginPath();X.roundRect(a,b,w,h,r);X.fillStyle=f;X.fill()};
function dev(m,y,p,e,renk=KREM,cik=1){if(e<=0||cik<=0)return;X.save();X.font=Fo(900,p);X.letterSpacing='-3px';while(X.measureText(m).width>930){p-=2;X.font=Fo(900,p)}X.textAlign='center';X.textBaseline='middle';X.translate(540,y);const o=Math.min(kar_(1.45,1,cl(e)),960/X.measureText(m).width);X.scale(o,o);X.globalAlpha=cl(e*2)*cl(cik);X.shadowColor='rgba(0,0,0,.6)';X.shadowBlur=28*W/1080;X.shadowOffsetY=6*W/1080;X.fillStyle=renk;X.fillText(m,0,0);X.shadowColor='transparent';X.fillText(m,0,0);X.restore()}
function altyazi(t){const c=KON.cumle.find(q=>t>=q.b-.1&&t<q.s+.16);if(!c||c.ad=='s1')return;let i=0;while(i<c.k.length-1&&t>=c.k[i+1].b-.03)i++;const sf=c.k[i].p,k=c.k.filter(q=>q.p==sf);X.save();let p=64;X.font=Fo(800,p);const bo=()=>{const b=X.measureText(' ').width*1.25;return k.map(q=>X.measureText(q.m).width).reduce((a,v)=>a+v+b,-b)};while(bo()>860){p-=2;X.font=Fo(800,p)}
 const b=X.measureText(' ').width*1.25,g=bo(),y=1395;kut(540-g/2-34,y-58,g+68,116,26,LACI);let u=540-g/2;X.textBaseline='middle';X.textAlign='left';for(const q of k){const w=X.measureText(q.m).width;if(q===c.k[i])kut(u-13,y-43,w+26,86,14,KIR);X.fillStyle=KREM;X.fillText(q.m,u,y+3);u+=w+b}X.restore()}
// hedefin üstündeki kilit işareti: köşeler daralır, kilitlenince kırmızı olur
function hedefIm(t){const s=SAHNE.durum(t);if(!s.hedef)return;const c=s.kam,V=M.bak(c.p,c.h,c.u),q=M.nok(V,[s.hedef[12],s.hedef[13],s.hedef[14]]),f=1/Math.tan(c.f*Math.PI/360),x=540+q[0]/-q[2]*f*960,y=960-q[1]/-q[2]*f*960,k=t>=Z.kilit,yak=t>=Z.c2,m=4.4*f*960/-q[2],a=eio((t-(yak?Z.c2:Z.c+.1))/(yak?Z.kilit-Z.c2:.6)),r=Math.min(430,m*(yak?kar_(1.7,1.0,a):kar_(2.6,1.15,a))*(k?1+.05*Math.sin((t-Z.kilit)*22)*Math.exp(-(t-Z.kilit)*4):1)),L=r*.34;
 X.save();X.translate(x,y);X.rotate(k?0:(1-a)*.5);X.strokeStyle=k?KIR:SARI;X.shadowColor='rgba(0,0,0,.45)';X.shadowBlur=10;X.lineWidth=k?13:9;for(const[i,j]of[[1,1],[1,-1],[-1,1],[-1,-1]]){X.beginPath();X.moveTo(i*r,j*(r-L));X.lineTo(i*r,j*r);X.lineTo(i*(r-L),j*r);X.stroke()}X.restore()}
function yaziCiz(t){X.setTransform(1,0,0,1,0,0);X.drawImage(cv,0,0);X.scale(W/1080,H/1920);
 kut(60,256,960,84,18,LACI);X.fillStyle=KIR;X.fillRect(60,272,9,52);X.textBaseline='middle';X.textAlign='left';X.font=Fo(900,44);X.fillStyle=KREM;X.fillText('SabaHaber',90,300);X.font=Fo(600,25);X.textAlign='right';X.fillStyle='rgba(251,241,220,.86)';X.fillText('Kaynak: NTV, TRT Haber  ·  Temsili 3D',996,300);X.textAlign='left';
 const e=(a,s=.24)=>geri((t-a)/s,.6),so=(z,d=.15)=>1-cl((t-z+d)/d);
 if(t<Z.b-.02){const c=so(Z.b-.02,.12);dev('BU UÇAĞI VURDU',430,122,1,KREM,c);dev('AMA PİLOTU YOK!',556,128,e(kb('s1',3,-.05)),SARI,c)}
 if(t>=Z.kir-.02&&t<Z.c)dev('KOKPİT YOK',470,160,e(Z.kir-.02),KREM,so(Z.c,.1));
 if(t>=Z.c+.1&&t<Z.d)hedefIm(t);
 if(t>=Z.kilit&&t<Z.d)dev('KİLİTLENDİ',470,160,e(Z.kilit),KREM,so(Z.d,.08));
 if(t>=Z.vur+.03&&t<Z.f)dev('VURDU!',470,190,e(Z.vur+.03),SARI,so(Z.f,.1));
 if(t>=Z.f&&t<Z.g)dev('KİM UÇURUYOR?',470,136,e(Z.f+.08),SARI,so(Z.g,.1));
 if(t>=Z.g&&t<Z.h-.3)dev('YERDE!',470,190,e(kb('s7',1,-.05)),SARI,so(Z.h-.3,.15));
 if(t>=Z.h&&t<Z.fir)dev('UÇURABİLİR Mİ?',470,132,e(kb('s8',4,-.05)),KREM,so(Z.fir,.1));
 if(t>=Z.fir){dev('Takip et',500,190,e(Z.fir+.3),KREM);const a=e(Z.fir+.42);if(a>0){X.save();X.translate(540,670);X.scale(cl(a,0,1.1),cl(a,0,1.1));X.font=Fo(900,78);const w=X.measureText('@sabahabertr').width;kut(-w/2-32,-62,w+64,124,24,KIR);X.fillStyle=KREM;X.textAlign='center';X.textBaseline='middle';X.fillText('@sabahabertr',0,4);X.restore()}}
 altyazi(t);return cy.toDataURL('image/jpeg',.95).split(',')[1]}
