// yazi.js - 3D karenin üstüne üst bilgi, dev kanca yazısı, altyazı ve kapanış (yazılar x 60-1020, y 250-1500 içinde)
const cy=document.createElement('canvas');cy.width=W;cy.height=H;const X=cy.getContext('2d');const KREM='#FBF1DC',KIR='#E8352B',LACI='rgba(8,18,32,.84)',SARI='#FFC23D';
const Fo=(w,s)=>`${w} ${s}px "Inter Display"`;window.yaziHazir=()=>Promise.all([[900,50],[700,30],[600,24],[800,50]].map(([w,s])=>document.fonts.load(Fo(w,s))));
const kut=(a,b,w,h,r,f)=>{X.beginPath();X.roundRect(a,b,w,h,r);X.fillStyle=f;X.fill()};
function dev(m,x,y,p,e,renk=KREM,cik=1){if(e<=0)return;X.save();X.font=Fo(900,p);X.letterSpacing='-3px';X.textAlign='center';X.textBaseline='middle';X.translate(x,y);X.scale(kar_(1.5,1,cl(e)),kar_(1.5,1,cl(e)));X.globalAlpha=cl(e*2)*cl(cik);X.shadowColor='rgba(0,0,0,.55)';X.shadowBlur=26*W/1080;X.shadowOffsetY=6*W/1080;X.fillStyle=renk;X.fillText(m,0,0);X.shadowColor='transparent';X.fillText(m,0,0);X.restore()}
function altyazi(t){const c=KON.cumle.find(q=>t>=q.b-.1&&t<q.s+.28);if(!c||c.ad=='s1')return;let i=0;while(i<c.k.length-1&&t>=c.k[i+1].b-.03)i++;const sf=c.k[i].p,k=c.k.filter(q=>q.p==sf);X.save();let p=64;X.font=Fo(800,p);const bo=()=>{const b=X.measureText(' ').width*1.25;return k.map(q=>X.measureText(q.m).width).reduce((a,v)=>a+v+b,-b)};while(bo()>860){p-=2;X.font=Fo(800,p)}
 const b=X.measureText(' ').width*1.25,g=bo(),y=1395;kut(540-g/2-34,y-58,g+68,116,26,LACI);let u=540-g/2;X.textBaseline='middle';X.textAlign='left';for(const q of k){const w=X.measureText(q.m).width;if(q===c.k[i])kut(u-13,y-43,w+26,86,14,KIR);X.fillStyle=KREM;X.fillText(q.m,u,y+3);u+=w+b}X.restore()}
function yaziCiz(t){X.setTransform(1,0,0,1,0,0);X.drawImage(cv,0,0);X.scale(W/1080,H/1920);
 // üst ve altta okunurluk için hafif karartma
 let g=X.createLinearGradient(0,150,0,420);g.addColorStop(0,'rgba(4,10,20,0)');
 kut(60,256,960,84,18,LACI);X.fillStyle=KIR;X.fillRect(60,272,9,52);X.textBaseline='middle';X.font=Fo(900,44);X.fillStyle=KREM;X.fillText('SabaHaber',90,300);X.font=Fo(600,25);X.textAlign='right';X.fillStyle='rgba(251,241,220,.86)';X.fillText('Kaynak: TUSAŞ, AA  ·  Temsili 3D animasyon',996,300);X.textAlign='left';
 const e=(a,s=.24)=>geri((t-a)/s,.6);
 if(t<Z.kay+.28){X.globalAlpha=1;const c=1-eio((t-Z.kay)/.28);X.save();X.globalAlpha=c;if(c>.02){dev("KAAN'IN",540,434,130,e(-.2),KREM,c);dev('FÜZESİ',540,612,176,e(kb('s1',1,-.1)),SARI,c);dev('YOK MU?',540,778,150,e(kb('s1',2,-.1)),KREM,c)}X.restore()}
 if(t>Z.bos-.1&&t<Z.gece+.15)dev('BOŞ',540,480,190,e(Z.bos-.1),KREM,1-cl((t-Z.gece)/.15));
 if(t>Z.kizil&&t<Z.kir+.1)dev('ELE VERİR!',540,470,150,e(Z.kizil+.1),'#FF5A48',1-cl((t-Z.kir)/.1));
 if(t>kb('s4',2,-.1)&&t<Z.e-.1)dev('KAPAKLI YUVA',540,452,122,e(kb('s4',2,-.1)),SARI,1-cl((t-Z.e+.25)/.15));
 if(t>kb('s5',1,-.1)&&t<Z.f)dev('YAKALAR MI?',540,470,136,e(kb('s5',3,-.1)),KREM,1-cl((t-Z.f+.1)/.1));
 if(t>=Z.e&&t<Z.f){X.save();X.font=Fo(700,34);const m='Uçak hâlâ testte',w=X.measureText(m).width,a=eo((t-Z.e-.35)/.3);X.globalAlpha=a;kut(540-w/2-24,1245,w+48,62,31,'rgba(251,241,220,.93)');X.fillStyle='#0B1626';X.textAlign='center';X.fillText(m,540,1278);X.restore()}
 if(t>=Z.f){dev('Takip et',540,520,190,e(Z.f+.12),KREM);const a=e(Z.f+.26);if(a>0){X.save();X.translate(540,690);X.scale(cl(a,0,1.1),cl(a,0,1.1));X.font=Fo(900,78);const w=X.measureText('@sabahabertr').width;kut(-w/2-32,-62,w+64,124,24,KIR);X.fillStyle=KREM;X.textAlign='center';X.fillText('@sabahabertr',0,4);X.restore()}}
 altyazi(t);return cy.toDataURL('image/jpeg',.95).split(',')[1]}
