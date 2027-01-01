// oda.js - yer kontrol odası: ekranların önünde, arkadan görünen pilot. Metre; pilot +Z'ye (ekranlara) bakar. Yüz gösterilmez.
function oda(){const A=new Ag(),k=(c,h,m,R)=>A.kutu(c,h,m,0,R);
 const el=(c,r,m,nu=28,nv=20)=>A.yuzey((u,v)=>{const g=u*6.2832,w=v*Math.PI;return[c[0]+Math.cos(g)*r[0]*Math.sin(w),c[1]-Math.cos(w)*r[1],c[2]+Math.sin(g)*r[2]*Math.sin(w)]},nu,nv,m);
 // duvar, zemin, tavan
 const d=(a,b,c,e,m=35)=>A.dort(a,b,c,e,m);d([-2.3,0,-3],[2.3,0,-3],[2.3,0,2],[-2.3,0,2]);d([-2.3,2.9,-3],[2.3,2.9,-3],[2.3,2.9,2],[-2.3,2.9,2]);d([-2.3,0,2],[2.3,0,2],[2.3,2.9,2],[-2.3,2.9,2]);for(const s of[-1,1])d([s*2.3,0,-3],[s*2.3,0,2],[s*2.3,2.9,2],[s*2.3,2.9,-3]);
 for(let i=-4;i<=4;i++)k([i*.5,1.45,1.97],[.012,1.45,.02],37);for(const y of[.9,2.62])k([0,y,1.97],[2.3,.012,.02],37);
 // ekran: eğimli düzlem; aC.xy = doku koordinatı
 const ek=(c,w,h,ry,rx,uv)=>{const R=p=>{let[x,y,z]=p;const a=Math.cos(rx),b=Math.sin(rx),e=Math.cos(ry),f=Math.sin(ry);[y,z]=[y*a-z*b,y*b+z*a];[x,z]=[x*e+z*f,-x*f+z*e];return[c[0]+x,c[1]+y,c[2]+z]};const q=[[-w,-h],[w,-h],[w,h],[-w,h]],P=q.map(([x,y])=>R([x,y,-.022])),T=[[uv[2],uv[3]],[uv[0],uv[3]],[uv[0],uv[1]],[uv[2],uv[1]]],n=v3.n(v3.s(R([0,0,-1]),R([0,0,0])));
  for(const i of[0,1,2,0,2,3])A.kose(P[i],n,30,0,[T[i][0],T[i][1],0]);for(const[o,l]of[[[0,0,.012],[w+.022,h+.022,.02]],[[0,h+.012,-.01],[w+.022,.012,.03]],[[0,-h-.012,-.01],[w+.022,.012,.03]],[[w+.012,0,-.01],[.012,h+.022,.03]],[[-w-.012,0,-.01],[.012,h+.022,.03]]])k(o,l,31,R)};
 const U=(a,b,c,e)=>[a/1536,b/1280,c/1536,e/1280];
 ek([0,1.80,1.42],.50,.625,0,0,U(0,0,1024,1280));for(const s of[-1,1]){ek([s*.98,1.98,1.22],.40,.30,s*.50,0,s>0?U(1024,0,1536,384):U(1024,384,1536,768));ek([s*.98,1.33,1.22],.40,.30,s*.50,0,s>0?U(1024,768,1536,1152):U(1024,0,1536,384))}
 for(const x of[-.52,0,.52])ek([x,.985,.98],.23,.14,0,-.75,U(1024,x<0?768:x>0?384:0,1536,x<0?1088:x>0?704:320));
 // masa, konsol, tuşlar
 k([0,.80,.92],[1.5,.03,.34],31);k([0,.40,1.15],[1.4,.4,.06],35);say.k(3);for(const s of[-1,1]){k([s*.62,.83,.55],[.2,.02,.26],31);for(let i=0;i<5;i++)for(let j=0;j<4;j++){const n=A.v.length;k([s*(.50+j*.07),.855,.40+i*.075],[.018,.008,.02],say.r()>.6?36:37);const g=.3+.7*say.r();for(let q=n;q<A.v.length;q+=11)A.v[q+8]=g}}
 // yanlarda sunucu dolapları ve ışıkları
 for(const s of[-1,1])for(let i=0;i<3;i++){k([s*2.05,1.1,1.5-i*.8],[.24,1.1,.36],31);for(let j=0;j<24;j++){const n=A.v.length;k([s*1.805,.35+.075*j,1.5-i*.8+(say.r()-.5)*.55],[.004,.007,.014],36);const g=say.r()**2;for(let q=n;q<A.v.length;q+=11)A.v[q+8]=g}}
 // koltuk
 A.yuzey((u,v)=>{const y=.62+.66*v,w=(.235-.05*v**3),a=(u*2-1);return[a*w,y,-.17-.05*v+.05*a*a]},16,14,31);A.yuzey((u,v)=>{const y=.62+.66*v,w=(.235-.05*v**3),a=(u*2-1);return[a*w,y,-.235-.05*v+.035*a*a]},16,14,31);
 for(let i=0;i<28;i++){const f=t=>{const g=t/28*6.2832,c=Math.cos(g),s=Math.sin(g),w=.225-.03*Math.max(0,s);return[Math.sign(c)*Math.abs(c)**.6*w,.95+Math.sign(s)*Math.abs(s)**.6*.33,-.205-.05*(s*.5+.5)]};A.boru(f(i),f(i+1),.035,.035,31,10)}
 k([0,.55,.05],[.25,.05,.27],31);A.boru([0,.1,0],[0,.52,0],.04,.04,37,12);for(const s of[-1,1]){k([s*.33,.78,.12],[.035,.018,.19],31);A.boru([s*.33,.5,.05],[s*.33,.77,.08],.02,.02,37,8)}for(const s of[-1,1])A.boru([s*.07,1.26,-.25],[s*.07,1.36,-.23],.012,.012,37,8);
 A.yuzey((u,v)=>{const g=u*6.2832,w=v*Math.PI;const f=x=>Math.sign(x)*Math.abs(x)**.7;return[f(Math.cos(g))*.125*Math.sin(w)**.6,1.385-f(Math.cos(w))*.055,-.225+f(Math.sin(g))*.035*Math.sin(w)**.6]},24,12,31);
 // pilot: gövde kesitten yükselir (omuz yuvarlak), boyun, baş, kulaklık, kollar
 const gw=yum([[.55,.17],[.75,.165],[.95,.195],[1.10,.225],[1.18,.222],[1.235,.17],[1.27,.085],[1.30,.056],[1.36,.053]]),gd=yum([[.55,.12],[.9,.115],[1.10,.118],[1.2,.095],[1.27,.065],[1.36,.056]]);
 const gy=(y0,y1,m)=>A.yuzey((u,v)=>{const y=y0+(y1-y0)*v,g=u*6.2832,f=x=>Math.sign(x)*Math.abs(x)**.85;return[f(Math.cos(g))*gw(y),y,.0+f(Math.sin(g))*gd(y)+(y-1)*.06]},40,26,m);gy(.55,1.285,32);gy(1.283,1.40,34);A.yuzey((u,v)=>{const g=u*6.2832,r=.066+.006*Math.sin(v*Math.PI);return[Math.cos(g)*r,1.272+.045*v,.016+Math.sin(g)*r]},24,6,32);
 el([0,1.505,.035],[.079,.118,.098],34);el([0,1.522,.022],[.0845,.113,.100],33);for(const s of[-1,1]){el([s*.083,1.487,.03],[.012,.032,.02],34,14,10);A.boru([s*.080,1.495,.028],[s*.122,1.495,.028],.047,.043,31,24);el([s*.122,1.495,.028],[.008,.043,.043],37,20,10)}
 for(let i=0;i<20;i++){const f=t=>{const g=t/20*Math.PI;return[Math.cos(g)*.104,1.50+Math.sin(g)*.148,.022]};A.boru(f(i),f(i+1),.012,.012,31,8)}A.boru([.115,1.47,.05],[.07,1.41,.15],.005,.005,31,6);
 for(const s of[-1,1]){const o=[s*.205,1.165,.01],d=[s*.285,.93,.08],b=[s*.255,.90,.34];const ko=(a,c,r0,r1)=>{A.boru(a,c,r0,r1,32,18);el(c,[r1*1.02,r1*1.02,r1*1.02],32,16,12)};el(o,[.072,.072,.072],32);ko(o,d,.064,.050);ko(d,b,.050,.036);el([b[0]-s*.005,.895,.40],[.032,.026,.055],34,16,12);A.boru([s*.25,.82,.43],[s*.25,.93,.41],.016,.02,31,10)}
 return A.dizi()}
// ekran dokusu: solda canlı uçuş görüntüsü, sağda göstergeler
function ekranCiz(x,cv,t){const M_='#7FD8FF',Y='#FFC23D';x.fillStyle='#03080E';x.fillRect(0,0,1536,1280);const h=cv.width*1.25;x.drawImage(cv,0,(cv.height-h)*.52,cv.width,h,0,0,1024,1280);
 x.fillStyle='rgba(2,10,18,.18)';x.fillRect(0,0,1024,1280);x.strokeStyle=M_;x.fillStyle=M_;x.lineWidth=4;x.font='700 30px "Inter Display"';x.textAlign='center';x.textBaseline='middle';
 x.strokeRect(36,36,952,1208);for(let i=-3;i<=3;i++){const y=640+i*120+Math.sin(t*1.3)*14;x.beginPath();x.moveTo(110,y);x.lineTo(i?170:220,y);x.moveTo(914,y);x.lineTo(i?854:804,y);x.stroke()}
 x.strokeStyle=Y;x.lineWidth=5;const b=(a,c,sx,sy)=>{x.beginPath();x.moveTo(a+60*sx,c);x.lineTo(a,c);x.lineTo(a,c+60*sy);x.stroke()};b(250,380,1,1);b(774,380,-1,1);b(250,900,1,-1);b(774,900,-1,-1);x.fillStyle='#FF4438';x.beginPath();x.arc(84,84,13,0,7);x.fill();x.fillStyle='#fff';x.textAlign='left';x.fillText('CANLI',108,86);
 const P=(y,f)=>{x.save();x.translate(1024,y);x.beginPath();x.rect(0,0,512,384);x.clip();x.fillStyle='#04121D';x.fillRect(0,0,512,384);f();x.restore()};
 P(0,()=>{x.translate(256,192);x.rotate(Math.sin(t*1.1)*.16);x.fillStyle='#123F6B';x.fillRect(-500,-500,1000,500);x.fillStyle='#3F2A17';x.fillRect(-500,0,1000,500);x.strokeStyle='#fff';x.lineWidth=5;for(let i=-3;i<=3;i++){x.beginPath();x.moveTo(-(i%2?40:80),i*42);x.lineTo(i%2?40:80,i*42);x.stroke()}x.setTransform(1,0,0,1,1280,192);x.strokeStyle=Y;x.lineWidth=9;x.beginPath();x.moveTo(-120,0);x.lineTo(-40,0);x.lineTo(0,26);x.lineTo(40,0);x.lineTo(120,0);x.stroke()});
 P(384,()=>{x.strokeStyle='rgba(127,216,255,.25)';x.lineWidth=2;for(let i=0;i<14;i++){x.beginPath();x.moveTo(i*40,0);x.lineTo(i*40,384);x.moveTo(0,i*40);x.lineTo(512,i*40);x.stroke()}x.strokeStyle=M_;x.lineWidth=4;x.beginPath();for(let i=0;i<=40;i++)x.lineTo(30+i*11.5,300-i*5+Math.sin(i*.35)*38);x.stroke();const i=18+t*.8%8;x.fillStyle=Y;x.beginPath();x.arc(30+i*11.5,300-i*5+Math.sin(i*.35)*38,12,0,7);x.fill()});
 P(768,()=>{for(let i=0;i<4;i++){const X=90+i*112,v=.55+.25*Math.sin(t*(.8+i*.3)+i);x.strokeStyle='rgba(127,216,255,.25)';x.lineWidth=16;x.beginPath();x.arc(X,110,40,2.4,7);x.stroke();x.strokeStyle=i==1?Y:M_;x.beginPath();x.arc(X,110,40,2.4,2.4+4.6*v);x.stroke()}x.fillStyle=M_;for(let i=0;i<26;i++){const H=30+90*Math.abs(Math.sin(i*1.7+t*2));x.fillRect(40+i*17,330-H,10,H)}})}
