// yazi.js - seçim karelerinin üst bilgisi ve kancası (x 60-1020, y 250-1500)
const cy=document.createElement('canvas');cy.width=W;cy.height=H;const X=cy.getContext('2d');const KREM='#FBF1DC',KIR='#E8352B',LACI='rgba(8,18,32,.84)',SARI='#FFC23D';
const Fo=(w,s)=>`${w} ${s}px "Inter Display"`;window.yaziHazir=()=>Promise.all([[900,50],[600,24]].map(([w,s])=>document.fonts.load(Fo(w,s))));
function dev(m,y,p,f){X.save();X.font=Fo(900,p);X.letterSpacing='-3px';while(X.measureText(m).width>940){p-=2;X.font=Fo(900,p)}X.textAlign='center';X.textBaseline='middle';X.shadowColor='rgba(0,0,0,.6)';X.shadowBlur=28*W/1080;X.shadowOffsetY=6*W/1080;X.fillStyle=f;X.fillText(m,540,y);X.shadowColor='transparent';X.fillText(m,540,y);X.restore()}
function yaziCiz(t){X.setTransform(1,0,0,1,0,0);X.drawImage(cv,0,0);X.scale(W/1080,H/1920);
 X.beginPath();X.roundRect(60,256,960,84,18);X.fillStyle=LACI;X.fill();X.fillStyle=KIR;X.fillRect(60,272,9,52);X.textBaseline='middle';X.textAlign='left';X.font=Fo(900,44);X.fillStyle=KREM;X.fillText('SabaHaber',90,300);X.font=Fo(600,25);X.textAlign='right';X.fillStyle='rgba(251,241,220,.86)';X.fillText('Temsili 3D animasyon',996,300);
 if(t<.5){dev('İÇİNDE PİLOT YOK',434,118,KREM);dev('KİM UÇURUYOR?',566,136,SARI)}else{dev('UÇAK GEMİMİZ',434,128,KREM);dev('NE KADAR BÜYÜK?',566,128,SARI)}
 return cy.toDataURL('image/jpeg',.95).split(',')[1]}
