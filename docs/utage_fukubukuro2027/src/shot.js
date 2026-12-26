const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:540,height:800},deviceScaleFactor:2});
for(const n of ['cover','naiyo']){await p.goto('file://'+__dirname+'/'+n+'.html');await p.waitForLoadState('networkidle');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);await (await p.$('.card')).screenshot({path:n+'.png'})}
await b.close()})()
