// ortak.js - 2B haber videosu çatısı (Atahan, 22 Aralık 2026: "bundan sonra videoları Opus 5.6 kullanarak 2D şeklinde yap").
// Haberin sahne.js dosyası `var SAHNE = {...}` tanımlar; buradaki yardımcılar orada doğrudan kullanılır. Kullanım: BENIOKU.md
const W=1080,H=1920,PAN=1040,ZEM=1016;   // PAN: yazı panelinin üst kenarı, ZEM: yerin ekrandaki y'si. Çizim alanı y 350..PAN
const c=document.getElementById('cikti');let x=c.getContext('2d');
let LAC='#14213D',KREM='#FBF1DC',MER='#EF5B3F',HAR='#F5B83D',TUR='#2A8C8C',CEL='#E9E4DA',CGO='#BDB8B4',KOY='#2B3350';
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,k)=>a+(b-a)*k,eo=v=>1-(1-cl(v))**3,ei=v=>cl(v)**3,eio=v=>{v=cl(v);return v*v*v*(v*(v*6-15)+10)};
const asma=(v,m=1)=>{v=cl(v);const a=1.7*m;return 1+(a+1)*(v-1)**3+a*(v-1)**2},rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),rk=(a,b,k)=>{a=hex(a);b=hex(b);return`rgb(${a.map((v,i)=>Math.round(mix(v,b[i],cl(k)))).join()})`};
const durak=(d,v)=>{let i=0;while(i<d.length-2&&v>d[i+1][0])i++;return rk(d[i][1],d[i+1][1],(v-d[i][0])/(d[i+1][0]-d[i][0]))};
// anahtar kareler arası monoton kübik
const egri=K=>{const n=K.length,m=K.map((_,i)=>{const s=j=>(K[j+1][1]-K[j][1])/(K[j+1][0]-K[j][0]);if(i==0||i==n-1)return 0;const a=s(i-1),b=s(i);return a*b<=0?0:2*a*b/(a+b)});
 return t=>{if(t<=K[0][0])return K[0][1];if(t>=K[n-1][0])return K[n-1][1];let i=0;while(t>K[i+1][0])i++;const h=K[i+1][0]-K[i][0],u=(t-K[i][0])/h,a=u*u*(3-2*u);return K[i][1]*(1-a)+K[i+1][1]*a+h*(m[i]*u*(1-u)**2-m[i+1]*u*u*(1-u))}};
// ---------- kamera (dünya birimi, y yukarı): kz px/birim, ka/kx kamera kayması
let kz=4.8,ka=0,kx=0;
const X=u=>540+(u-kx)*kz,Y=v=>ZEM-(v-ka)*kz;
// ---------- çizim yardımcıları: po çokgen, di dikdörtgen, da daire, ciz çizgi, yer (konum, açı, ölçek ile çiz)
const po=(p,f,s,lw)=>{x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw;x.stroke()}};
const di=(a,b,w,h,f)=>{x.fillStyle=f;x.fillRect(a,b,w,h)},da=(a,b,r,f)=>{x.beginPath();x.arc(a,b,Math.max(0,r),0,7);x.fillStyle=f;x.fill()};
const ciz=(a,b,d,e,w,s)=>{x.beginPath();x.moveTo(a,b);x.lineTo(d,e);x.strokeStyle=s;x.lineWidth=w;x.stroke()};
const yer=(u,v,r,s,f)=>{x.save();x.translate(X(u),Y(v));x.scale(kz*s,-kz*s);x.rotate(r);f();x.restore()};
function puf(u,v,r,k){da(X(u),Y(v),r*kz,k)}
function duman(t,b,s,n,hiz,buy,k1,k2){const l=[];for(let i=0;i<n;i++){const y=t-mix(b,s,i/n);if(y<0||y>2.6)continue;const yo=i%2?1:-1,m=hiz*(.4+rnd(i))*(1-Math.exp(-y*1.6));l.push([yo*(5+m),2+rnd(i*3)*7+y*2,(3+buy*(1-Math.exp(-y*2.2)))*(.6+.6*rnd(i*5))*(1-ei(y/2.6))])}
 for(const p of l)puf(p[0],p[1]-1,p[2],k2);for(const p of l)puf(p[0]-.8,p[1]+1.2,p[2]*.86,k1)}
function insan(u,i,t,co){const z=co?Math.abs(Math.sin(t*6+i*1.9))*2.4:0;yer(u,z,0,1,()=>{const k=[MER,LAC,TUR,HAR][i%4];di(-1,0,.8,2.4,LAC);di(.3,0,.8,2.4,LAC);x.beginPath();x.roundRect(-1.3,2,2.7,3.8,1);x.fillStyle=k;x.fill();da(0,7.1,1.25,'#E8B48C');const a=co?1.3+.4*Math.sin(t*11+i):-1.1;for(const s of[-1,1])ciz(s*1.1,5,s*(1.1+2.4*Math.cos(a)),5+2.6*Math.sin(a),.75,k)})}
const gren=(()=>{const g=document.createElement('canvas');g.width=g.height=256;const q=g.getContext('2d'),d=q.createImageData(256,256);for(let i=0;i<65536;i++){const v=rnd(i)*255;d.data.set([v,v,v,26],i*4)}q.putImageData(d,0,0);return g})();
// ---------- yazılar
const F=(w,s)=>`${w} ${s}px "Inter Display","Inter"`;
const sat=(m,g,ara=1)=>{const o=[];let s=[],w=0;const b=x.measureText(' ').width*ara;for(const k of m.split(' ')){const q=x.measureText(k).width;if(s.length&&w+q>g){o.push(s);s=[];w=0}s.push([k,w,q]);w+=q+b}o.push(s);return o};
function yazi(i,l,sn){const Y_=SAHNE.yazi[i],p_=Y_.p||(i?76:87),ck=1-ei((l-(sn-.14))/.14);x.save();x.textBaseline='alphabetic';let y=PAN+(i?98:112),n=0;x.font=F(900,p_);x.letterSpacing='-1.5px';
 for(const s of sat(Y_.b,950,1.35)){for(const[k,w,q]of s){const e=asma((l-(i?.1:0)-n*(i?.07:.11)-(Y_.bek&&n>=Y_.bn?Y_.bek:0))/.26,.7);if(e>0){x.save();x.globalAlpha=ck*cl(e*1.6);x.translate(62+w+q/2,y-p_*.35);x.scale(e,e);if((Y_.v||[]).includes(k)){x.fillStyle=MER;x.fillRect(-q/2-11,-p_*.56,q+22,p_*1.12)}x.fillStyle=KREM;x.fillText(k,-q/2,p_*.35);x.restore()}n++}y+=p_*1.2}
 if(Y_.a){x.letterSpacing='0px';x.font=F(500,44);y-=8;let j=0;for(const s of sat(Y_.a,940)){x.globalAlpha=ck*eo((l-.6-j*.1)/.35);x.fillStyle='#DCE3F2';x.fillText(s.map(q=>q[0]).join(' '),62,y);y+=57;j++}}x.restore()}
// geri sayan saat (Atahan, 2 Ocak 2027, deneme): üst şeridin sağ ucunda, kalan saniye. Kapatmak: GERI_SAY=false; tek videoda SAHNE.sayac=false. Görüntülü olay videosundaki eşi: araclar/sayac.py
const GERI_SAY=true,sayVar=()=>GERI_SAY&&SAHNE.sayac!==false&&!SAHNE.kapak;
function geriSay(t,a,b,r){if(!sayVar())return;const S=SAHNE.kes.at(-1),k=Math.max(0,S-t),o=cl(k/S);x.save();x.globalAlpha=1;da(a,b,r,'#fff');x.beginPath();x.moveTo(a,b);x.arc(a,b,r,-Math.PI/2,-Math.PI/2+o*2*Math.PI);x.closePath();x.fillStyle=o>.2?'#FFC63A':'#FF7A5C';x.fill();da(a,b,r*.76,'#fff');x.beginPath();x.arc(a,b,r,0,7);x.strokeStyle='#1D2540';x.lineWidth=r*.1;x.stroke();x.font=F(900,r*.86);x.fillStyle='#1D2540';x.textAlign='center';x.textBaseline='middle';x.fillText(String(Math.max(1,Math.ceil(k-.001))),a,b+r*.05);x.restore()}
function serit(){x.fillStyle=LAC;x.fillRect(60,250,960,92);x.fillStyle=MER;x.fillRect(60,250,12,92);x.save();x.textBaseline='middle';x.font=F(900,50);x.fillStyle=KREM;x.fillText('SabaHaber',98,298);x.font=F(700,33);x.fillStyle=HAR;x.textAlign='right';x.fillText(SAHNE.kategori||'HABER',sayVar()?896:996,298);x.restore()}
function son(l){const r=eio(l/.38)*2100;x.save();x.beginPath();x.arc(540,735,r,0,7);x.clip();x.fillStyle=MER;x.fillRect(0,0,W,H);if(SAHNE.kapanis)SAHNE.kapanis(l);x.restore();
 x.save();x.textBaseline='middle';const e=asma((l-.18)/.3,.8);if(e>0){x.translate(62,700);x.scale(e,e);x.fillStyle=KREM;x.font=F(900,170);x.fillText('Takip et',0,0);x.font=F(900,82);const w=x.measureText('@sabahabertr').width;x.fillStyle=LAC;x.fillRect(0,118,w+60,128);x.fillStyle=KREM;x.fillText('@sabahabertr',30,185)}x.restore()}
function piyasa(t){const m=window.PIYASA;if(!m)return;x.save();x.fillStyle='#0B1429';x.fillRect(60,1450,960,52);x.beginPath();x.rect(230,1450,790,52);x.clip();x.font=F(700,31);x.textAlign='left';x.textBaseline='middle';x.fillStyle=KREM;
 const w=x.measureText(m).width;for(let u=250-(t*95)%w;u<1020;u+=w)x.fillText(m,u,1477);x.restore();x.save();x.fillStyle=MER;x.fillRect(60,1450,170,52);x.fillStyle=KREM;x.font=F(900,32);x.textAlign='center';x.textBaseline='middle';x.fillText('PİYASA',145,1477);x.restore()}
window.render=t=>{const S=SAHNE,n=S.yazi.length;let i=0;while(i<n&&t>=S.kes[i+1])i++;const l=t-S.kes[i],sn=S.kes[i+1]-S.kes[i];x.globalAlpha=1;x.clearRect(0,0,W,H);
 x.save();x.beginPath();x.rect(0,0,W,PAN);x.clip();S.ciz(Math.min(t,S.kes[n]+.4));x.restore();x.globalAlpha=1;x.fillStyle=LAC;x.fillRect(0,PAN,W,H-PAN);x.fillStyle=MER;x.fillRect(0,PAN,W,9);
 if(i<n){yazi(i,l,sn);x.globalAlpha=1;x.font=F(500,30);x.fillStyle='rgba(251,241,220,.72)';x.textAlign='left';x.textBaseline='alphabetic';if(S.altlik){S.altlik(t);x.globalAlpha=1}else x.fillText('Kaynak: '+S.kaynak+'  ·  Temsili çizim',62,window.PIYASA?1431:1470);piyasa(t)}else{son(l);piyasa(t)}serit();geriSay(t,968,296,40);
 const g=Math.floor(t*10);x.globalCompositeOperation='overlay';x.fillStyle=x.createPattern(gren,'repeat');x.save();const ox=rnd(g)*256,oy=rnd(g+9)*256;x.translate(-ox,-oy);x.fillRect(0,0,W+256,H+256);x.restore();x.globalCompositeOperation='source-over';
 return c.toDataURL('image/jpeg',.95).split(',')[1]};
// yazı sığma denetimi: uret.py çağırır
window.denetle=()=>{const S=SAHNE,h=[];if(S.kes.length!==S.yazi.length+2)h.push('kes uzunluğu yazi + 2 olmalı (son iki değer: kapanış başı, video sonu)');
 S.yazi.forEach((y,i)=>{x.save();x.letterSpacing='-1.5px';x.font=F(900,y.p||(i?76:87));const b=sat(y.b,950,1.35);if(b.length>2)h.push(`yazi[${i}] başlık ${b.length} satır (en fazla 2)`);if(b.some(s=>s.at(-1)[1]+s.at(-1)[2]>965))h.push(`yazi[${i}] başlık taşıyor`);
  x.letterSpacing='0px';x.font=F(500,44);if(y.a&&sat(y.a,940).length>2)h.push(`yazi[${i}] alt cümle ${sat(y.a,940).length} satır (en fazla 2)`);x.restore();
  for(const k of y.v||[])if(!y.b.split(' ').includes(k))h.push(`yazi[${i}] vurgu kelimesi başlıkta yok: ${k}`)});return h};
