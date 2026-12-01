import {chromium,firefox} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawn} from 'node:child_process';
import crypto from 'node:crypto';
const ROOT=fileURLToPath(new URL('../',import.meta.url));
const port=Number(process.env.SOL3556_TEST_PORT||8767),base=`http://127.0.0.1:${port}`;
const qa=path.join(ROOT,'qa');fs.mkdirSync(qa,{recursive:true});
const server=spawn(process.env.SOL3556_PYTHON||'python',[path.join(ROOT,'tools','serve.py'),'--port',String(port)],{cwd:ROOT,windowsHide:true,stdio:['ignore','pipe','pipe']});
let serverLog='';server.stderr.on('data',b=>serverLog+=b.toString());
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const results=[],external=[];
try{
 let ready=false;for(let i=0;i<100;i++){if(server.exitCode!==null)throw Error(serverLog||'Preview server exited');try{if((await fetch(base)).ok){ready=true;break;}}catch{}await sleep(50);}assert.ok(ready,'Preview did not start');
 for(const[name,engine]of Object.entries({chromium,firefox})){
  const browser=await engine.launch();
  try{
   for(const[width,height]of [[1440,900],[1024,768],[768,1024],[430,900],[360,900],[320,900]]){
    const context=await browser.newContext({viewport:{width,height},reducedMotion:'reduce'});
    await context.route('**/*',route=>{const url=route.request().url();if(url.startsWith(base+'/')||url.startsWith('data:'))return route.continue();external.push(url);return route.abort();});
    const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
    for(const location of ['/','/review/']){
     const response=await page.goto(base+location);assert.equal(response.status(),200);
     if(location==='/')await page.locator('.experiment').waitFor();
     await page.locator('img').evaluateAll(imgs=>imgs.forEach(i=>i.loading='eager'));
     await page.waitForFunction(()=>[...document.images].every(i=>i.complete&&i.naturalWidth>0));
     assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,`${name}/${width}${location}: overflow`);
     assert.equal(await page.locator('h1').count(),1);
     assert.ok((await page.locator('.site-header').boundingBox()).height<=64);
     if(width<=760){await page.getByRole('button',{name:'Menu',exact:true}).focus();await page.keyboard.press('Enter');assert.equal(await page.locator('#site-menu').evaluate(e=>e.matches(':popover-open')),true);await page.keyboard.press('Escape');}
     if(location==='/'){
      assert.equal(await page.title(),'Sol 3556');
      if(width<=900){
       assert.equal(await page.locator('#observation .actions').isVisible(),false);
       const full=await page.locator('.context-wrap').boundingBox(),detail=await page.locator('.crop-wrap').boundingBox();assert.ok(detail.y>=full.y+full.height);
       const native=await page.locator('.mobile-native-detail').boundingBox();assert.ok(Math.abs(native.width-88)<.01&&Math.abs(native.height-78)<.01);
       if(width===360||width===430)assert.ok(native.y+native.height<height);
      }else assert.equal(await page.locator('.hero-crop').isVisible(),true);
      assert.equal(await page.locator('[data-anchor]').count(),6);assert.equal(await page.locator('[data-withheld]').count(),18);
      assert.equal(await page.locator('[data-layer=prediction]').isVisible(),false);
      await page.getByRole('button',{name:'2. Reveal prediction',exact:true}).click();assert.equal(await page.locator('[data-layer=prediction]').isVisible(),true);assert.equal(await page.locator('[data-layer=withheld]').isVisible(),false);
      await page.getByRole('button',{name:'3. Reveal observations',exact:true}).focus();await page.keyboard.press('Enter');assert.equal(await page.locator('[data-layer=withheld]').isVisible(),true);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,`${name}/${width}: residual plot overflow`);
      await page.locator('#show-overlay').uncheck();assert.equal(await page.locator('[data-layer=all]').isVisible(),false);
      await page.getByRole('button',{name:'Reset',exact:true}).click();assert.equal(await page.locator('.experiment').getAttribute('data-step'),'0');
     }else{
      assert.ok((await page.locator('a[href^="mailto:"]').getAttribute('href')).includes('justinbogner@outlook.com'));
      await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{}}}));await page.locator('#copy-checksum').click();assert.equal(await page.locator('#copy-status').textContent(),'Checksum copied.');
      await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:()=>Promise.reject(new Error('denied'))}}));await page.locator('#copy-checksum').click();await page.waitForFunction(()=>document.getElementById('copy-status').textContent.startsWith('Copy failed'));
     }
     if([1440,430,360].includes(width)){
      await page.goto(base+location);if(location==='/')await page.locator('.experiment').waitFor();
      await page.screenshot({path:path.join(qa,`${name}-${width}${location==='/'?'':'-review'}.png`)});
     }
    }
    assert.deepEqual(errors,[]);results.push({browser:name,width,height,passed:true});await context.close();
   }
   const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:430,height:900}});const page=await context.newPage();await page.goto(base);assert.equal(await page.locator('#prediction-mount figure').count(),1);await page.getByRole('button',{name:'Menu',exact:true}).click();assert.equal(await page.locator('#site-menu').evaluate(e=>e.matches(':popover-open')),true);await context.close();
   const p=await browser.newPage();for(const location of ['/','/review/']){
    await p.goto(base+location);
    const links=await p.locator('a[href],script[src],img[src],svg image[href],link[rel="stylesheet"]').evaluateAll(es=>es.map(e=>e.getAttribute('href')||e.getAttribute('src')));
    for(const link of links){if(!link||/^(https?:|mailto:|data:)/.test(link))continue;const url=new URL(link,base+location);assert.equal((await p.request.get(url.href.split('#')[0])).status(),200,url.href);if(url.hash&&url.pathname===new URL(base+location).pathname)assert.equal(await p.locator(url.hash).count(),1);}
   }
   const currentManifest=path.join(ROOT,'integrity-manifest.json');
   const manifest=JSON.parse(fs.readFileSync(fs.existsSync(currentManifest)?currentManifest:path.join(ROOT,'bundle-manifest.json')));
   for(const row of manifest.files){const response=await p.request.get(base+'/'+row.path.replace(/^public\//,''));assert.equal(response.status(),200,row.path);const bytes=await response.body();assert.equal(bytes.length,row.bytes);assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),row.sha256,row.path);}
   for(const forbidden of ['/tools/serve.py','/package.json','/requirements.lock','/../package.json'])assert.equal((await p.request.get(base+forbidden)).status(),404,forbidden);
   if(name==='chromium'){const touch=await browser.newContext({hasTouch:true,isMobile:true,viewport:{width:430,height:900}});const tp=await touch.newPage();await tp.goto(base);await tp.locator('.experiment').waitFor();await tp.getByRole('button',{name:'2. Reveal prediction',exact:true}).tap();await tp.getByRole('button',{name:'3. Reveal observations',exact:true}).tap();assert.equal(await tp.locator('[data-layer=withheld]').isVisible(),true);await touch.close();}
  }finally{await browser.close();}
 }
 assert.deepEqual(external,[]);
 const report={passed:true,standaloneRoot:ROOT,tests:results,externalRuntimeRequests:external,allPublicHttpHashesMatch:true,clipboardSuccessAndFailure:true,noJavaScriptFallback:true,keyboardAndTouch:true,publicDirectoryOnly:true};
 fs.writeFileSync(path.join(qa,'browser-tests.json'),JSON.stringify(report,null,2)+'\n');console.log(`PASS: ${results.length} browser/viewport cases, isolated HTTP downloads, no external assets, keyboard/touch and static fallback.`);
}finally{server.kill();}
