// Kareleri çizer (başka sayfa için SAYFA=<yol.html>). Kullanım: node cek.js <klasör> tek 1.2,4,9.5   |   node cek.js <klasör> tum [işçi=4] [fps=30]
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const [,,kl,mod,a='4',b='30']=process.argv,sayfa='file://'+path.resolve(process.env.SAYFA||path.join(__dirname,'sahne.html'));
const ac=async()=>{const br=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await br.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('HATA',e.message));p.on('console',m=>m.text().includes('GPU stall')||console.log(m.text()));
 await p.goto(sayfa);await p.evaluate(()=>Promise.all(['900 50px "Inter Display"','700 33px "Inter Display"','500 44px "Inter Display"'].map(f=>document.fonts.load(f))));return[br,p]};
(async()=>{fs.mkdirSync(kl,{recursive:true});const t0=Date.now();
 if(mod=='tek'){const[br,p]=await ac();for(const t of a.split(','))fs.writeFileSync(path.join(kl,`t${(+t).toFixed(2)}.jpg`),Buffer.from(await p.evaluate(t=>render(t),+t),'base64'));await br.close()}
 else{const fps=+b;let sira=0,n=0;await Promise.all([...Array(+a)].map(async()=>{const[br,p]=await ac();n=Math.round((await p.evaluate(()=>CFG.DUR))*fps);
  while(sira<n){const f=sira++;const h=path.join(kl,`f${String(f).padStart(4,'0')}.jpg`);if(fs.existsSync(h))continue;fs.writeFileSync(h,Buffer.from(await p.evaluate(t=>render(t),f/fps),'base64'))}await br.close()}))}
 console.log('sn',(Date.now()-t0)/1000)})();
