const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,mode,out,fps,from,to]=process.argv;
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.route('**/*',r=>{const u=r.request().url();if(u.includes('gsap'))return r.fulfill({body:fs.readFileSync('/tmp/vid/gsap.min.js'),contentType:'application/javascript'});if(u.startsWith('http'))return r.fulfill({body:'',contentType:'application/javascript'});return r.continue();});
const errs=[];p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+(process.env.SRC||'/tmp/vid/index-v2.html'));
let ts;if(mode==='check')ts=(process.env.TS||"3.5,8,13.5,18.2,26,32,37,42,47.5,52.5,58.5").split(",").map(Number).map((t,i)=>[i,t]);else{ts=[];for(let i=+from;i<+to;i++)ts.push([i,i/fps]);}
for(const [i,t] of ts){await p.evaluate(t=>{window.__timelines.main.seek(t,false)},t);await p.screenshot({path:`${out}/f${String(i).padStart(5,'0')}.png`,type:mode==='check'?'png':'png'});}
await b.close();process.exit(0)})();
