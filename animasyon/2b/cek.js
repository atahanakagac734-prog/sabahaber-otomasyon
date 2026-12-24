// uret.py çağırır: node cek.js <sahne.js> <kare klasörü> <tek 1.2,3|tum> [piyasa metni dosyası] [işçi]
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const [,,sahne,kl,mod,piy='',isci='4']=process.argv,FPS=30;let hatali=false;
const ac=async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:1080,height:1920}});
 p.on('pageerror',e=>{hatali=true;console.log('HATA',e.message)});p.on('console',m=>console.log(m.text()));
 await p.goto('file://'+path.join(__dirname,'sayfa.html'));if(piy&&fs.existsSync(piy))await p.evaluate(m=>{window.PIYASA=m},fs.readFileSync(piy,'utf8'));
 await p.addScriptTag({path:path.resolve(sahne)});await p.evaluate(()=>Promise.all(['900 50px "Inter Display"','700 33px "Inter Display"','500 44px "Inter Display"'].map(f=>document.fonts.load(f))));return[br,p]};
const yaz=async(p,t,h)=>fs.writeFileSync(h,Buffer.from(await p.evaluate(t=>render(t),t),'base64'));
(async()=>{fs.mkdirSync(kl,{recursive:true});const[b0,p0]=await ac();const d=await p0.evaluate(()=>({h:denetle(),kes:SAHNE.kes}));
 for(const h of d.h){hatali=true;console.log('HATA',h)}fs.writeFileSync(path.join(kl,'bilgi.json'),JSON.stringify(d));
 if(!hatali){if(mod!='tum'){for(const t of mod.split(','))await yaz(p0,+t,path.join(kl,`t${(+t).toFixed(2)}.jpg`))}
  else{const n=Math.round(d.kes.at(-1)*FPS);let s=0;const is=async p=>{while(s<n&&!hatali){const f=s++;await yaz(p,f/FPS,path.join(kl,`f${String(f).padStart(4,'0')}.jpg`))}};
   await Promise.all([is(p0),...[...Array(+isci-1)].map(async()=>{const[b,p]=await ac();await is(p);await b.close()})])}}
 await b0.close();process.exit(hatali?1:0)})().catch(e=>{console.log('HATA',e.message);process.exit(1)});
