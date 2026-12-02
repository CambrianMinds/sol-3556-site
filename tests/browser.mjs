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
const canonical=JSON.parse(fs.readFileSync(path.join(ROOT,'public/assets/prediction.json')));
const regional=JSON.parse(fs.readFileSync(path.join(ROOT,'public/assets/regional-holdouts.json')));
const near=(a,b)=>assert.ok(Math.abs(a-b)<=1e-10,`${a} != ${b}`);

async function checkDemo(page){
 await page.locator('#demo[data-ready=true]').waitFor();
 assert.equal(await page.locator('#step-count').textContent(),'01 / 04');
 assert.equal(await page.locator('#front-layer').isVisible(),false);
 assert.equal(await page.locator('#back').isDisabled(),true);
 assert.equal(await page.locator('#image-toggle').isDisabled(),true);
 for(const [selector,count]of [['#front-layer circle',35],['#front-layer rect',26],['#anchor-layer circle',6],['#test-layer rect',18]])assert.equal(await page.locator(selector).count(),count);
 const display=await page.evaluate(()=>window.SOL3556),[x,y]=canonical.crop_xywh;
 for(const family of ['front','dorsal'])display[family].forEach((p,i)=>{near(p[0]+x,canonical[family][i][0]);near(p[1]+y,canonical[family][i][1]);});
 assert.deepEqual(display.anchors,[0,4,8,12,16,20]);
 display.rear.forEach((p,i)=>{const r=canonical.rear[i];assert.equal(p[0],r.index);near(p[1]+x,r.observed_xy[0]);near(p[2]+y,r.observed_xy[1]);near(p[3]+x,r.comparison_xy[0]);near(p[4]+y,r.comparison_xy[1]);near(p[5],r.signed_residual_px);});
 near(display.center[0]+x,canonical.registration.center_xy[0]);near(display.center[1]+y,canonical.registration.center_xy[1]);near(display.angle,canonical.shape_parameters.fixed_axis_deg);
 assert.equal(display.scores.rear,canonical.scores.rear);assert.equal(display.scores.joint,canonical.scores.joint);
 await page.getByRole('button',{name:'Step 2: Measure',exact:true}).click();
 assert.equal(await page.locator('#front-layer').isVisible(),true);assert.equal(await page.locator('#anchor-layer').isVisible(),false);
 await page.getByRole('button',{name:'Step 3: Predict',exact:true}).focus();await page.keyboard.press('Enter');
 assert.equal(await page.locator('#curve-layer').isVisible(),true);assert.equal(await page.locator('#anchor-layer').isVisible(),true);assert.equal(await page.locator('#test-layer').isVisible(),false);
 await page.locator('#next').click();
 assert.equal(await page.locator('#step-count').textContent(),'04 / 04');assert.equal(await page.locator('#test-layer').isVisible(),true);assert.equal(await page.locator('#rear-inset').isVisible(),true);
 const compareText=await page.locator('#step-content').textContent();
 assert.ok(compareText.includes('Approximately 0.061 mm')&&compareText.includes('thickness of a human hair'));
 assert.ok(compareText.includes('0.2084 original image pixels RMS')&&compareText.includes('perpendicular'));
 for(const target of ['rms','physical-scale']){
  const link=page.locator(`#step-content a[href="#${target}"]`);assert.equal(await link.count(),1);
  await link.click();assert.equal(new URL(page.url()).hash,`#${target}`);assert.equal(await page.locator(`#${target}`).isVisible(),true);
 }
 assert.equal(await page.locator('.finding-grid .technical-result').count(),2);
 assert.ok((await page.locator('#rms').textContent()).includes('cancel'));
 const observed=await page.locator('#test-layer rect').evaluateAll(es=>es.map(e=>[Number(e.getAttribute('x'))+.22,Number(e.getAttribute('y'))+.22]));
 const held=canonical.rear.filter(r=>r.membership==='withheld');observed.forEach((p,i)=>{near(p[0]+x,held[i].observed_xy[0]);near(p[1]+y,held[i].observed_xy[1]);});
 await page.locator('#image-toggle').click();assert.equal(await page.locator('#image-toggle').getAttribute('aria-pressed'),'true');assert.equal(await page.locator('#test-layer').isVisible(),false);assert.equal(await page.locator('#rear-inset').isVisible(),false);
 await page.locator('#image-toggle').focus();await page.keyboard.press('Space');assert.equal(await page.locator('#test-layer').isVisible(),true);
 await page.locator('#next').click();assert.equal(await page.locator('#step-count').textContent(),'01 / 04');assert.equal(await page.locator('[data-step][aria-current=step]').count(),1);
 await page.getByRole('button',{name:'Step 2: Measure',exact:true}).click();await page.locator('#back').click();assert.equal(await page.locator('[data-step="0"]').evaluate(e=>e===document.activeElement),true);
}

try{
 let ready=false;for(let i=0;i<100;i++){if(server.exitCode!==null)throw Error(serverLog||'Preview server exited');try{if((await fetch(base)).ok){ready=true;break;}}catch{}await sleep(50);}assert.ok(ready,'Preview did not start');
 for(const[name,engine]of Object.entries({chromium,firefox})){
  const browser=await engine.launch();
  try{
   for(const[width,height]of [[1440,1000],[1024,900],[768,1024],[430,900],[390,900],[360,900],[320,900]]){
    const context=await browser.newContext({viewport:{width,height},reducedMotion:'reduce'});
    await context.route('**/*',route=>{const url=route.request().url();if(url.startsWith(base+'/')||url.startsWith('data:'))return route.continue();external.push(url);return route.abort();});
    const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
    for(const location of ['/','/review/']){
     assert.equal((await page.goto(base+location)).status(),200);
     await page.locator('img').evaluateAll(imgs=>imgs.forEach(i=>i.loading='eager'));
     await page.waitForFunction(()=>[...document.images].every(i=>i.complete&&i.naturalWidth>0));
     assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,`${name}/${width}${location}: overflow`);
     assert.equal(await page.locator('h1').count(),1);assert.equal(await page.locator('main').count(),1);assert.equal(await page.locator('a[href^="https://raw.githubusercontent.com"]').count(),0);
     if(location==='/'){
      await checkDemo(page);
      if(width<=720){const intro=await page.locator('.intro-head').boundingBox(),photo=await page.locator('.hero-visual').boundingBox(),body=await page.locator('.intro-body').boundingBox();assert.ok(photo.y>=intro.y+intro.height-1&&body.y>=photo.y+photo.height-1,'Mobile introduction/photo/body order');}
     }else{
      const scale=await page.locator('#measurement-scale').innerText();
      for(const term of ['RMS = sqrt(sum(d_i','74 microradians','3.957','13 feet','3.96','5.4 mm','0.136%','0.52%','0.111','0.061','maximum deviation','physical equivalents of image-plane residuals'])assert.ok(scale.includes(term),term);
      assert.equal(await page.locator('#measurement-scale a[href^="https://doi.org/"]').count(),2);
       assert.equal(await page.locator('#measurement-scale a[href*="people.com/nasa-identifies"]').count(),1);
       const physical=await page.locator('#physical').innerText();for(const term of ['89.478','12.748','does not resolve'])assert.ok(physical.includes(term));
      assert.equal(await page.locator('#measurement-scale .table-wrap').evaluate(e=>e.scrollWidth<=e.clientWidth+1),true,'Scale table fits narrow screens');
      const text=await page.locator('main').innerText();assert.ok(text.includes('0.3788')&&text.includes('0.2084'));assert.ok(await page.locator('a[data-resource]').count()>5);
      for(const[family,metrics]of Object.entries(regional.families))for(const key of ['rms_px','maximum_absolute_error_px'])assert.equal(await page.locator(`[data-regional="${family}-${key}"]`).textContent(),metrics[key].toFixed(4));
      assert.equal(await page.locator('a[href$="reconciliation.pdf"]').count(),0);
      assert.equal(await page.locator('a[href$="physical-reconstruction-companion.pdf"]').count(),1);
     }
     if([1440,430,390,360,320].includes(width)){
      if(location==='/'){
       await page.getByRole('button',{name:'Step 4: Compare',exact:true}).click();
       await page.locator('#demo').screenshot({path:path.join(qa,`${name}-${width}-compare.png`),style:'.header,.skip{visibility:hidden!important}'});
       await page.locator('#findings').screenshot({path:path.join(qa,`${name}-${width}-findings.png`),style:'.header,.skip{visibility:hidden!important}'});
       await page.locator('#physical-scale').screenshot({path:path.join(qa,`${name}-${width}-scale.png`),style:'.header,.skip{visibility:hidden!important}'});
       if([1440,320].includes(width))await page.locator('#physical-scale').screenshot({path:path.join(qa,`${name}-${width}-scale-grayscale.png`),style:'.header,.skip{visibility:hidden!important}.measurement-scale img{filter:grayscale(1)}'});
      }
      await page.evaluate(()=>{if(document.activeElement instanceof HTMLElement)document.activeElement.blur();window.scrollTo({top:0,behavior:'instant'});});
      await page.screenshot({path:path.join(qa,`${name}-${width}${location==='/'?'':'-review'}.png`),fullPage:true});
     }
    }
    assert.deepEqual(errors,[]);results.push({browser:name,width,height,passed:true});await context.close();
   }
   const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:430,height:900}}),staticPage=await nojs.newPage();await staticPage.goto(base);
   assert.equal(await staticPage.locator('noscript a').getAttribute('href'),'assets/correspondence-figure.png');assert.equal(await staticPage.locator('.steps').isVisible(),false);assert.equal(await staticPage.locator('.step-actions').isVisible(),false);assert.equal((await staticPage.request.get(base+'/assets/correspondence-figure.png')).status(),200);await nojs.close();
   const offline=await browser.newPage();await offline.context().setOffline(true);await offline.goto(new URL('../public/index.html',import.meta.url).href);
   await checkDemo(offline);await offline.getByRole('button',{name:'Step 4: Compare',exact:true}).click();
   assert.equal(await offline.locator('#test-layer').isVisible(),true,'Direct-file offline display');
   const arcError=await offline.evaluate(()=>{
    const d=window.SOL3556,p=document.querySelector('#curve-layer path'),length=p.getTotalLength(),theta=d.angle*Math.PI/180,c=Math.cos(theta),s=Math.sin(theta);
    let maximum=0;
    for(let i=0;i<=100;i++){
     const q=p.getPointAtLength(length*i/100),dx=q.x-d.center[0],dy=q.y-d.center[1],u=dx*c+dy*s,v=-dx*s+dy*c;
     const radius=Math.sqrt((u/d.radii[0])**2+(v/d.radii[1])**2);
     maximum=Math.max(maximum,Math.abs(1-1/radius)*Math.hypot(u,v));
    }
    return maximum;
   });
   assert.ok(arcError<.001,`Browser SVG arc deviation exceeds 0.001 native pixel: ${arcError}`);await offline.close();
   const page=await browser.newPage();
   for(const location of ['/','/review/']){
    await page.goto(base+location);
    const links=await page.locator('a[href],script[src],img[src],svg image[href],link[href]').evaluateAll(es=>es.map(e=>e.getAttribute('href')||e.getAttribute('src')));
    for(const link of links){if(!link||/^(https?:|mailto:|data:)/.test(link))continue;const url=new URL(link,base+location);const response=await page.request.get(url.href.split('#')[0]);assert.equal(response.status(),200,url.href);if(url.hash)assert.ok((await response.text()).includes(`id="${url.hash.slice(1)}"`),url.href);}
   }
   const manifest=JSON.parse(fs.readFileSync(path.join(ROOT,'integrity-manifest.json')));
   for(const row of manifest.files){const response=await page.request.get(base+'/'+row.path.replace(/^public\//,''));assert.equal(response.status(),200,row.path);const bytes=await response.body();assert.equal(bytes.length,row.bytes);assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),row.sha256,row.path);}
   for(const forbidden of ['/tools/serve.py','/source-documents/REVIEWER-BRIEF.md','/package.json','/requirements.lock','/../package.json'])assert.equal((await page.request.get(base+forbidden)).status(),404,forbidden);
   if(name==='chromium'){
    const touch=await browser.newContext({hasTouch:true,isMobile:true,viewport:{width:430,height:900}}),tp=await touch.newPage();await tp.goto(base);await tp.locator('#demo[data-ready=true]').waitFor();await tp.getByRole('button',{name:'Step 3: Predict',exact:true}).tap();await tp.locator('#next').tap();assert.equal(await tp.locator('#test-layer').isVisible(),true);await touch.close();
    await page.goto(base);await page.keyboard.press('Tab');await page.keyboard.press('Enter');assert.equal(await page.locator('main').evaluate(e=>e===document.activeElement),true,'Skip link focus');
   }
  }finally{await browser.close();}
 }
 assert.deepEqual(external,[]);
 fs.writeFileSync(path.join(qa,'browser-tests.json'),JSON.stringify({passed:true,standaloneRoot:ROOT,tests:results,externalRuntimeRequests:external,allPublicHttpHashesMatch:true,noJavaScriptFallback:true,directFileOfflineDisplay:true,svgArcToleranceNativePx:.001,keyboardAndTouch:true,canonicalOverlayCoordinates:true,fourStepReveal:true,publicDirectoryOnly:true},null,2)+'\n');
 console.log(`PASS: ${results.length} browser/viewport cases, four-step reveal, canonical overlays, local download hashes, keyboard/touch and static fallback.`);
}finally{server.kill();}
