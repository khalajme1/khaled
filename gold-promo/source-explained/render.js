const {chromium}=require('playwright');
const [,,dir,mode,...ts]=process.argv;
(async()=>{
 const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1080,height:1920}});
 pg.on('pageerror',e=>console.log('ERR',e.message));
 await pg.goto('file://'+dir+'/index.html'); await pg.evaluate(()=>document.fonts.ready); await pg.waitForTimeout(400);
 if(mode==='preview'){ for(const t of ts){await pg.evaluate(t=>render(+t),t);await pg.screenshot({path:`${dir}/pv_${t}.jpg`,quality:70});} }
 else { require('fs').mkdirSync(dir+'/frames',{recursive:true}); const fps=30,N=Math.round(await pg.evaluate(()=>DUR)*fps);
   for(let i=0;i<N;i++){await pg.evaluate(t=>render(t),i/fps);await pg.screenshot({path:`${dir}/frames/f${String(i).padStart(4,'0')}.jpg`,quality:92});} console.log(N); }
 await b.close();})();
