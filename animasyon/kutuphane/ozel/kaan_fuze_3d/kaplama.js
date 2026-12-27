// kaplama.js - KAAN'ın boya, panel çizgisi ve yazı dokuları (2D canvas). Renk: decal (alfa), çizgi: R=derz, G=panel tonu
function kaplama(){const S=150,W2=14*S,H2=21*S,YH=Math.round(5.5*S);const yeni=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');if(f){x.fillStyle=f;x.fillRect(0,0,w,h)}return[c,x]};
 const px=(x,z)=>[(x+7)*S,(10.5-z)*S];say.k(5);
 const cz=(x,n,w=2,s='rgb(70,200,0)')=>{x.strokeStyle=s;x.lineWidth=w;x.beginPath();n.forEach(([a,b],i)=>{const[u,v]=px(a,b);i?x.lineTo(u,v):x.moveTo(u,v)});x.stroke()};
 const testere=(x0,x1,z,n,d=.2)=>{const p=[];for(let i=0;i<=n*2;i++)p.push([x0+(x1-x0)*i/n/2,z+(i%2?d:0)]);return p};
 const ton=(x,n,a,b,c,d)=>{for(let i=0;i<n;i++){const g=150+say.r()*105|0;x.fillStyle=`rgba(255,${g},0,.5)`;const[u,v]=px(a+(b-a)*say.r(),c+(d-c)*say.r());x.fillRect(u,v,(.4+say.r()*1.3)*S,(.4+say.r()*1.5)*S)}};
 const percin=(x,n)=>{for(let i=0;i<n.length-1;i++){const[a,b]=[n[i],n[i+1]],l=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let k=.05;k<l;k+=.085){const[u,v]=px(a[0]+(b[0]-a[0])*k/l+.045,a[1]+(b[1]-a[1])*k/l);x.fillStyle='rgba(120,200,0,.55)';x.fillRect(u-1,v-1,2,2)}}};
 // üst
 const[KU,ku]=yeni(W2,H2),[LU,lu]=yeni(W2,H2,'rgb(255,215,0)'),[KA,ka]=yeni(W2,H2),[LA,la]=yeni(W2,H2,'rgb(255,215,0)');ton(lu,90,-7,6,-10,10);ton(la,90,-7,6,-10,10);
 const LE=x=>x<2.75?2.5-(x-1.9)/.85*1.75:.75-(x-2.75)*1.02,TE=x=>-6.1+(x-1.9)*.30;
 for(const x of[lu,la])for(const s of[-1,1]){const L=(n,w,p)=>{const m=n.map(([a,b])=>[a*s,b]);cz(x,m,w);if(p)percin(x,m)};
  L([[2.35,TE(2.35)+1.35],[4.35,TE(4.35)+1.0]],4);L([[2.35,TE(2.35)],[2.35,TE(2.35)+1.35]],4);L([[4.35,TE(4.35)],[4.35,TE(4.35)+1]],4);L([[4.45,TE(4.45)+.98],[6.45,TE(6.45)+.62]],4);L([[4.45,TE(4.45)],[4.45,TE(4.45)+.98]],4);L([[6.45,TE(6.45)],[6.45,TE(6.45)+.62]],4);
  L([[2.8,LE(2.8)-.62],[6.5,LE(6.5)-.38]],4);L([[2.8,LE(2.8)],[2.8,LE(2.8)-.62]],3);for(const a of[3.3,4.2,5.1,5.9])L([[a,LE(a)-.6],[a,TE(a)+1.05]],1.6,true);L([[2.4,-1.4],[6.5,-3.95]],1.6,true);L([[2.4,-3.1],[6.5,-4.3]],1.6,true);
  L([[2.3,2.2],[2.3,-6]],2);L([[2.2,-7.4],[4.7,-9.1]],1.6,true);L([[3.1,-7.5],[3.1,-9.6]],1.6)}
 // burun radomu ve gövde panelleri
 for(const x of[lu,la]){cz(x,testere(-.8,.8,7.75,4,.24),3.5);cz(x,testere(-1.1,1.1,6.35,5),2);cz(x,testere(-1.2,1.2,2.55,5),2.4)}
 for(const s of[-1,1]){cz(lu,[[.62*s,2.4],[.75*s,0],[.75*s,-6]],2);percin(lu,[[.75*s,0],[.75*s,-6]]);for(const z of[.6,-1.2,-2.9,-4.6,-6.2])cz(lu,testere(.75*s,2.2*s,z,4,.18),2);for(const z of[1.4,-.4,-2.1,-3.8,-5.4])cz(lu,testere(-.72,.72,z,3,.16),2);
  lu.fillStyle='rgba(60,120,0,.9)';for(let i=0;i<7;i++){const[u,v]=px(1.25*s-.24,-3.3-i*.1);lu.fillRect(u,v,.48*S,4)}}
 // karın: yuva kapakları (testere uçlu), iniş takımı kapakları, yan yuvalar
 const Y=YUVA,ty=z=>{const p=[];for(let i=0;i<=8;i++){const x=-Y.x+i*Y.x/4;p.push([x,z-.1+Math.abs(((Math.abs(x)*2)%1)*2-1)*.2])}return p};cz(la,ty(Y.z1),5);cz(la,ty(Y.z0),5);for(const a of[-Y.x,0,Y.x])cz(la,[[a,Y.z0+.1],[a,Y.z1]],a?5:4);
 for(const s of[-1,1]){for(const a of[1.12,1.46]){cz(la,[[a*s,2.4],[a*s,-2.8]],2);percin(la,[[a*s,2.4],[a*s,-2.8]])}cz(la,[...testere(1.15*s,2.05*s,-3.2,3),[2.05*s,-5.3],...testere(2.05*s,1.15*s,-5.3,3),[1.15*s,-3.2]],3.4);for(const z of[-6.2,-7.1])cz(la,testere(.3*s,1.7*s,z,4,.15),2)}
 cz(la,[...testere(-.33,.33,6.0,2,.16),[.33,3.7],...testere(.33,-.33,3.7,2,.16),[-.33,6]],3.4);cz(la,[[0,6],[0,3.8]],2.4);
 // renk: burun radomu açık, kanat uçları, testere kenar şeritleri, kırmızı uyarı çizgileri
 for(const k of[ku,ka]){k.fillStyle='rgba(188,192,194,.75)';k.beginPath();testere(-.9,.9,7.75,4,.24).concat([[.9,10.5],[-.9,10.5]]).forEach(([a,b],i)=>{const[u,v]=px(a,b);i?k.lineTo(u,v):k.moveTo(u,v)});k.fill();
  k.strokeStyle='rgba(196,200,203,.55)';k.lineWidth=.13*S;for(const s of[-1,1]){k.beginPath();[[2.75,LE(2.75)-.05],[6.7,LE(6.7)-.05]].forEach(([a,b],i)=>{const[u,v]=px(a*s,b);i?k.lineTo(u,v):k.moveTo(u,v)});k.stroke();k.beginPath();[[1.9,TE(1.9)+.05],[6.7,TE(6.7)+.05]].forEach(([a,b],i)=>{const[u,v]=px(a*s,b);i?k.lineTo(u,v):k.moveTo(u,v)});k.stroke()}}
 // gövde altı/yanı piksel şeritleri (prototipteki gibi)
 say.k(21);const sr=(k,x0,x1,f)=>{for(let i=0;i<46;i++){k.fillStyle=`rgba(${f},${.35+.5*say.r()})`;const a=x0+(x1-x0)*say.r(),b=1.2-3.6*say.r()**1.3,[u,v]=px(a,b);k.fillRect(u,v,.05*S,(.12+.5*say.r())*S)}};for(const s of[-1,1])sr(ku,1.5*s,2.15*s,'222,226,228');
 for(const q of[-1,1]){const[u,v]=px(q*.98,.55);ku.save();ku.translate(u,v);ku.transform(0,q,q,0,0,0);ku.font=`italic 900 ${.74*S}px "Inter Display"`;ku.textAlign='center';ku.textBaseline='middle';ku.fillStyle='rgba(20,22,25,.95)';ku.fillText('KAAN',0,0);ku.restore()}
 ka.font=`700 ${.12*S}px "Inter"`;ka.fillStyle='rgba(150,30,25,.85)';ka.textAlign='center';for(const s of[-1,1])for(const z of[1.5,-2.2]){const[u,v]=px(1.29*s,z);ka.save();ka.translate(u,v);ka.rotate(Math.PI/2);ka.fillText('DİKKAT',0,0);ka.restore()}
 // yan: üst yarı +x tarafı, alt yarı -x tarafı
 const[KY,ky]=yeni(H2,YH*2),[LY,ly]=yeni(H2,YH,'rgb(255,215,0)');const yp=(z,y)=>[(10.5-z)*S,(4-y)*S];for(let i=0;i<60;i++){ly.fillStyle=`rgba(255,${150+say.r()*105|0},0,.5)`;ly.fillRect(say.r()*H2,say.r()*YH,(.4+say.r()*1.5)*S,(.2+say.r()*.6)*S)}
 const yc=(n,w=2)=>{ly.strokeStyle='rgb(70,200,0)';ly.lineWidth=w;ly.beginPath();n.forEach(([a,b],i)=>{const[u,v]=yp(a,b);i?ly.lineTo(u,v):ly.moveTo(u,v)});ly.stroke()};for(const z of[7.8,6.4,5.6,2.2,.9,-.8,-2.4,-3.9])yc([[z,1.6],[z+.18,.9],[z,.5],[z+.18,.1],[z,-.35],[z+.18,-.8],[z,-1.3]],2);yc([[3,-.55],[-3,-.5],[-7,-.3]],2);yc([[7.6,-.35],[3.4,-.5]],1.6);
 yc([[-7.05,.25],[-7.75,3]],4);yc([[-4.6,.55],[-7.4,.65]],2);yc([[-6.1,2.1],[-8.3,2.2]],2);
 for(const d of[0,1]){ky.save();ky.translate(0,d*YH);const yaz=(m,z,y,b,f,r=0)=>{const[u,v]=yp(z,y);ky.save();ky.translate(u,v);ky.rotate(r);if(!d)0;ky.font=f+` ${b*S}px "Inter Display"`;ky.textAlign='center';ky.textBaseline='middle';if(d)ky.scale(-1,1);ky.fillText(m,0,0);ky.restore()};
  // +x tarafına dışarıdan bakınca burun sağdadır; -x tarafında soldadır
  ky.fillStyle='rgba(205,18,28,1)';const[u,v]=yp(-7.25,2.35),w=.78*S,h=.52*S;ky.fillRect(u-w/2,v-h/2,w,h);ky.save();ky.translate(u,v);if(d)ky.scale(-1,1);ky.fillStyle='#fff';ky.beginPath();ky.arc(-.12*S,0,.135*S,0,7);ky.fill();ky.fillStyle='rgb(205,18,28)';ky.beginPath();ky.arc(-.086*S,0,.108*S,0,7);ky.fill();ky.fillStyle='#fff';ky.beginPath();for(let i=0;i<10;i++){const g=Math.PI+i*Math.PI/5,r=(i%2?.026:.066)*S;ky.lineTo(.075*S+Math.cos(g)*r,Math.sin(g)*r)}ky.fill();ky.restore();
  say.k(33);for(let i=0;i<70;i++){ky.fillStyle=`rgba(224,228,230,${.4+.5*say.r()})`;const z=2.2-4.2*say.r()**1.2,y=-.15-.75*say.r(),[a,b]=yp(z,Math.round(y/.09)*.09);ky.fillRect(a,b,(.14+.6*say.r())*S,.045*S)}
  ky.fillStyle='rgba(188,192,194,.7)';ky.beginPath();[[10.5,1],[7.75,1],[7.95,.5],[7.75,.25],[7.95,0],[7.75,-.25],[7.95,-.5],[7.75,-1],[10.5,-1]].forEach(([a,b],i)=>{const q=yp(a,b);i?ky.lineTo(...q):ky.moveTo(...q)});ky.fill();ky.restore()}
 const yuk=c=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);return{t}};
 return{uKU:yuk(KU),uKA:yuk(KA),uKY:yuk(KY),uLU:yuk(LU),uLA:yuk(LA),uLY:yuk(LY)}}
