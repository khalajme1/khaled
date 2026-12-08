const {chromium}=require('playwright');
const [,,dir,mode]=process.argv;
(async()=>{
 const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1080,height:1920}});
 await pg.goto('file://'+dir+'/index.html'); await pg.evaluate(()=>document.fonts.ready); await pg.waitForTimeout(400);
 if(mode==='preview'){ for(const t of [2.2,8,15,24,38]){await pg.evaluate(t=>render(t),t);await pg.screenshot({path:`${dir}/../prev_${t}.png`,omitBackground:true});} }
 else { require('fs').mkdirSync(dir+'/../ovf',{recursive:true}); const fps=30,N=Math.ceil(await pg.evaluate(()=>DUR)*fps);
   for(let i=0;i<N;i++){await pg.evaluate(t=>render(t),i/fps);await pg.screenshot({path:`${dir}/../ovf/o${String(i).padStart(4,'0')}.png`,omitBackground:true});} console.log(N); }
 await b.close();})();
