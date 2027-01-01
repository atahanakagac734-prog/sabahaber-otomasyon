// kaplama.js - KIZILELMA'nın boya/panel/yazı dokuları ve MUGEM güverte çizgileri (2D canvas). Renk: decal (alfa); çizgi: R=derz, G=ton
function yukDoku(c){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(ANI)gl.texParameteri(gl.TEXTURE_2D,ANI.TEXTURE_MAX_ANISOTROPY_EXT,8);return{t}}
const yeniC=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');if(f){x.fillStyle=f;x.fillRect(0,0,w,h)}return[c,x]};
function bayrak(k,w){const h=w/1.5;k.fillStyle='rgb(205,18,28)';k.fillRect(-w/2,-h/2,w,h);const G=h,a=-w/2+G*.5;k.fillStyle='#fff';k.beginPath();k.arc(a,0,G*.25,0,7);k.fill();k.fillStyle='rgb(205,18,28)';k.beginPath();k.arc(a+G*.0625,0,G*.2,0,7);k.fill();yildiz(k,a+G*.35,0,G*.125,Math.PI,'#fff')}
function yildiz(k,x,y,R,yon,f){k.fillStyle=f;k.beginPath();for(let i=0;i<10;i++){const g=yon+i*Math.PI/5,r=i%2?R*.382:R;k.lineTo(x+Math.cos(g)*r,y+Math.sin(g)*r)}k.fill()}
function kaplama(){const S=Q.boya||230,W2=14*S,H2=21*S,YH=Math.round(5.5*S),px=(x,z)=>[(x+7)*S,(10.5-z)*S],yp=(z,y)=>[(10.5-z)*S,(4-y)*S];
 const yol_=(k,n,p)=>{k.beginPath();n.forEach(([a,b],i)=>{const q=p(a,b);i?k.lineTo(...q):k.moveTo(...q)})};
 const cz=(k,n,w=2,p=px)=>{k.strokeStyle='rgb(60,200,0)';k.lineWidth=w*S/150;yol_(k,n,p);k.stroke()},percin=(k,n,p=px)=>{for(let i=0;i<n.length-1;i++){const[a,b]=[n[i],n[i+1]],l=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let q=.05;q<l;q+=.09){const[u,v]=p(a[0]+(b[0]-a[0])*q/l+.04,a[1]+(b[1]-a[1])*q/l);k.fillStyle='rgba(110,200,0,.5)';k.fillRect(u-1.5,v-1.5,3,3)}}};
 const test=(x0,x1,z,n,d=.16)=>[...Array(n*2+1)].map((_,i)=>[x0+(x1-x0)*i/n/2,z+(i%2?d:0)]);
 const[KU,ku]=yeniC(W2,H2),[KA,ka]=yeniC(W2,H2),[LU,lu]=yeniC(W2,H2,'rgb(255,215,0)'),[LA,la]=yeniC(W2,H2,'rgb(255,215,0)'),[KY,ky]=yeniC(H2,YH*2),[LY,ly]=yeniC(H2,YH,'rgb(255,215,0)');
 say.k(5);for(const[k,w,h]of[[lu,W2,H2],[la,W2,H2],[ly,H2,YH]])for(let i=0;i<80;i++){k.fillStyle=`rgba(255,${150+say.r()*105|0},0,.5)`;k.fillRect(say.r()*w,say.r()*h,(.4+say.r()*1.3)*S,(.4+say.r()*1.3)*S)}
 // iki tonlu kamuflaj: açık gri, kırık kenarlı alanlar
 const lek=(k,p,L)=>{k.fillStyle='rgba(104,117,128,.62)';for(const n of L){yol_(k,n,p);k.closePath();k.fill()}};
 const LU1=[[[-.3,4.9],[.5,5.2],[.9,3.9],[.5,2.6],[-.2,2.9]],[[-1.2,1.2],[.4,1.7],[1.1,.3],[.5,-1.6],[-.7,-1.1]],[[2.0,-.3],[3.0,-1.3],[3.5,-3.2],[2.6,-4.4],[1.6,-2.9]],[[-3.9,-2.3],[-2.4,-1.3],[-1.6,-2.6],[-2.2,-4.9],[-3.6,-4.2]],[[-.9,-3.3],[.8,-2.9],[.9,-5],[-.5,-5.8]]];
 lek(ku,px,LU1);lek(ka,px,[[[-1.1,2.2],[.6,2.6],[1,.4],[-.5,-.2]],[[1.6,-1],[3.8,-3],[3.2,-4.7],[1.5,-4]],[[-3.4,-2],[-1.6,-.7],[-1.2,-3.6],[-3,-4.4]]]);
 for(const k of[lu,la]){for(const z of[6.1,4.4])cz(k,test(-.9,.9,z,4),2.6);for(const s of[-1,1]){const L=(n,w,p)=>{const m=n.map(([a,b])=>[a*s,b]);cz(k,m,w);if(p)percin(k,m)};const LE=x=>.95-(x-1.3)*1.23,TE=x=>-5.35+(x-1.3)*.203;
   L([[1.9,TE(1.9)+.95],[4.5,TE(4.5)+.6]],4);for(const a of[1.9,3.2,4.5])L([[a,TE(a)],[a,TE(a)+.95-(a-1.9)*.135]],4);L([[1.7,LE(1.7)-.4],[4.8,LE(4.8)-.3]],2.4,true);for(const a of[2.3,3.2,4.1])L([[a,LE(a)-.45],[a,TE(a)+.9]],1.6,true);L([[1.6,-1.6],[4.7,-3.95]],1.6,true);L([[1.55,1],[1.55,-5]],2)}}
 for(const z of[2.6,1,-.8,-2.6,-4.3])cz(lu,test(-1.0,1.0,z,5),2);for(const s of[-1,1]){cz(lu,[[.5*s,2.5],[.55*s,-5.2]],2);percin(lu,[[.5*s,2.5],[.55*s,-5.2]])}cz(lu,[...test(-.3,.3,.7,1),[.3,-.6],[-.3,-.6],[-.3,.7]],3);
 // karın: kapaklar
 cz(la,[...test(-.62,.62,1.6,3),...test(.62,-.62,-2.6,3),[-.62,1.6]],4);cz(la,[[0,1.6],[0,-2.6]],3);for(const s of[-1,1])cz(la,[...test(.7*s,1.0*s,-1.7,1),[1.0*s,-3.7],[.7*s,-3.7],[.7*s,-1.7]],3);cz(la,[[-.25,5],[.25,5],[.25,3.3],[-.25,3.3],[-.25,5]],3);
 // kanat ucu ve hücum kenarı açık bant
 for(const k of[ku,ka])for(const s of[-1,1]){k.strokeStyle='rgba(150,156,158,.5)';k.lineWidth=.1*S;yol_(k,[[1.35*s,.86],[4.95*s,-3.57]],px);k.stroke()}
 // yan panel çizgileri
 for(const z of[6,4.9,3.4,1.2,-.6,-2.4,-4])cz(ly,[[z,1],[z+.14,.55],[z,.2],[z+.14,-.15],[z,-.5],[z+.1,-.8]],2,yp);cz(ly,[[2.3,-.3],[-5.5,-.25]],2,yp);cz(ly,[[-5.55,.35],[-6.2,2.0]],4,yp);cz(ly,[[-5.2,1.1],[-6.9,1.15]],2,yp);percin(ly,[[-4.9,.5],[-6.6,.5]],yp);
 for(const d of[0,1]){ky.save();ky.translate(0,d*YH);lek(ky,yp,[[[6.3,.3],[5.1,.7],[4.3,.2],[5,-.3]],[[1.2,.6],[-.9,.7],[-1.6,-.2],[.4,-.6]],[[-3,.5],[-4.4,.6],[-4.6,-.5],[-3.4,-.6]]]);
  const yaz=(f,z,y)=>{const[u,v]=yp(z,y);ky.save();ky.translate(u,v);if(d)ky.scale(-1,1);f();ky.restore()};
  // ayna tarafta yazı ters çıkmasın: +x tarafında burun sağda görünür, doku z'ye göre ters akar
  yaz(()=>{ky.scale(1,1);ky.font=`italic 900 ${.27*S}px "Inter Display"`;ky.textAlign='center';ky.textBaseline='middle';ky.fillStyle='rgba(235,238,240,.95)';ky.fillText('KIZILELMA',0,0)},3.95,.14);
  yaz(()=>bayrak(ky,.6*S),-6.05,1.5);
  // kuyruktaki beyaz şeritler
  ky.fillStyle='rgba(236,240,242,.95)';for(let i=0;i<3;i++){const y=1.05-i*.2;yol_(ky,[[-5.0-.1*i*0-(y-.1)*.3,y],[-6.45,y],[-6.45,y-.11],[-5.0-(y-.21)*.3,y-.11]],yp);ky.fill()}
  // ön hava alığı kenarındaki ince beyaz çizgi
  ky.fillRect(...yp(1.9,.02),.9*S,.045*S);ky.restore()}
 return{uKU:yukDoku(KU),uKA:yukDoku(KA),uKY:yukDoku(KY),uLU:yukDoku(LU),uLA:yukDoku(LA),uLY:yukDoku(LY)}}
// güverte: u = iskeleden sancağa, v = pruvadan kıça (makete göre: ay yıldız, üç beyaz pist çizgisi, sarı kesik çizgiler)
function guverteDoku(){const S=14,[C,k]=yeniC(Math.round(72/.875*S),288*S),X=x=>(36-x)*S+72*S*.0714286,Y=z=>(144-z)*S;const be='rgba(236,238,236,1)',sa='rgba(240,190,40,1)';
 const ci=(n,w,f=be,d=[])=>{k.strokeStyle=f;k.lineWidth=w*S;k.setLineDash(d.map(v=>v*S));k.beginPath();n.forEach(([x,z],i)=>i?k.lineTo(X(x),Y(z)):k.moveTo(X(x),Y(z)));k.stroke();k.setLineDash([])};
 // ay yıldız (ay ucu pruvaya açık)
 k.fillStyle=be;k.beginPath();k.arc(X(3),Y(-99),33.5*S,0,7);k.fill();k.globalCompositeOperation='destination-out';k.beginPath();k.arc(X(3),Y(-91),27*S,0,7);k.fill();k.globalCompositeOperation='source-over';yildiz(k,X(3),Y(-51),12.5*S,Math.PI/2,be);
 // açılı iniş pisti
 const A=[-4,-138],B=[27,74],d=[B[0]-A[0],B[1]-A[1]],l=Math.hypot(...d),nn=[d[1]/l,-d[0]/l],kay=(o,a=0,b=1)=>[a,b].map(t=>[A[0]+d[0]*t+nn[0]*o,A[1]+d[1]*t+nn[1]*o]);
 ci(kay(0),.9);for(const o of[-11.5,11.5]){ci(kay(o),.9);ci(kay(o*1.14),.9,be,[7,4])}ci([kay(-13.5)[1],kay(13.5)[1]],1);
 for(let i=0;i<4;i++){const t=.24+i*.045;ci(kay(-11,t,t).map((p,j)=>j?[p[0]+nn[0]*22,p[1]+nn[1]*22]:p),.5,'rgba(20,20,22,.7)')}
 say.k(31);for(let i=0;i<26;i++){const o=(say.r()-.5)*9,a=.16+say.r()*.14;for(const e of[-1.15,1.15])ci(kay(o+e,a,a+.08+say.r()*.22),.3,'rgba(8,9,10,.28)')}
 // kalkış çizgileri
 ci([[0,138],[0,-40]],.8,sa,[5,3]);ci([[0,138],[33,-112]],.8,sa,[5,3]);for(const s of[-1,1])ci([[s*8,140.5],[s*11.6,137.5],[s*14.2,132.5],[s*15.4,126],[s*15.8,88]],.5,be);ci([[-8,140.6],[8,140.6]],.9,sa);
 ci([[-15.5,82],[-20,76],[-9,62],[-9,-52],[-20,-66],[-20,-128]],.7,sa);for(const z of[72,38,4])ci([[5.5,z-7],[-4,z],[5.5,z]],.5);
 // asansör çerçeveleri ve numaralar
 for(const[x,z]of[[-24.5,24],[33,-60]]){ci([[x-6,z-9],[x+6,z-9],[x+6,z+9],[x-6,z+9],[x-6,z-9]],.5,be,[1.5,1]);}
 // bağlama noktaları
 k.fillStyle='rgba(20,22,24,.55)';for(let z=-136;z<136;z+=5)for(let x=-29;x<38;x+=5)k.fillRect(X(x)-2,Y(z)-2,4,4);
 return yukDoku(C)}
