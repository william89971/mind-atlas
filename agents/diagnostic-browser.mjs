// Exercise real single and mixed diagnostics using a disposable offline origin.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname} from 'node:path';
import {createRequire} from 'node:module';
import {chromium,firefox,webkit} from 'playwright';
const root=new URL('../game/',import.meta.url);
const types={'.js':'text/javascript','.css':'text/css','.woff2':'font/woff2','.html':'text/html','.json':'application/json'};
const server=createServer(async(req,res)=>{
  try {
    const url=new URL('.'+new URL(req.url,'http://localhost').pathname,root);
    if(url.pathname.endsWith('/'))url.pathname+='index.html';
    assert(url.href.startsWith(root.href));
    res.setHeader('Content-Type',types[extname(url.pathname)]||'application/octet-stream');
    res.end(await readFile(url));
  }catch{res.writeHead(404).end();}
});
await new Promise(done=>server.listen(0,'127.0.0.1',done));
const start='http://127.0.0.1:'+server.address().port+'/study/';
const stores='mind-atlas-study-v1';
const engine=process.argv[2]||'chromium';
const runner=({chromium,firefox,webkit})[engine];
let browser;
try{
  browser=await runner.launch();
  const context=await browser.newContext({viewport:{width:engine==='chromium'?1180:390,height:850}});
  const page=await context.newPage(),errors=[];
  const find=s=>page.locator(s);
  const state=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)),stores);
  const route=async path=>{
    await page.goto(start+'#'+path);
    await find('main[data-page="'+path.split('/')[0]+'"] h1').waitFor();
  };
  async function audit(){
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    if(engine!=='chromium')return;
    if(!await page.evaluate(()=>!!window.axe))
      await page.addScriptTag({path:createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
    assert.deepEqual(await page.evaluate(async()=>(await axe.run(document,{runOnly:{type:'tag',
      values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>v.id)),[]);
  }
  page.on('pageerror',e=>{errors.push(e.message);console.error(e.message);});
  page.setDefaultTimeout(10000);
  await route('assessment');
  await page.waitForFunction(()=>navigator.serviceWorker.controller!==null);
  // Populate the full old cycle. No real learner data is read.
  await page.evaluate(key=>{
    const d=StudyCore.blank();
    for(let index=0;index<22;index++){
      const ans=Assessment.item('rates',index)[1];
      d.checks.push({id:'rates',index,answer:ans,confidence:70,at:Date.now()-2*Assessment.week+index,helped:false,explanation:'v1'});
    }
    localStorage.setItem(key,JSON.stringify(d));
  },stores);
  await new Promise(done=>server.close(done));
  await page.reload();
  await route('check/rates');
  const question=await find('#diagnostic > p').first().textContent();
  assert(!question.includes('flags '));
  await audit();
  const answer=await page.evaluate(key=>Assessment.next(JSON.parse(localStorage.getItem(key)),'rates').item[1],stores);
  await find('#diagnostic [name=answer]').fill(String(answer));
  await find('#diagnostic [name=confidence]').fill('75');
  await find('#diagnostic button').click();
  assert.match(await find('#feedback').innerText(),/Delayed calculation passed/);
  assert(!('exposure-rates' in (await state()).notes));
  await find('[data-action="next-diagnostic"]').click();
  await find('#diagnostic [name=answer]').fill('2');
  await find('#diagnostic [name=confidence]').fill('80');
  await find('#diagnostic textarea').fill('restored <draft>');
  await find('#diagnostic [name=aided]').check();
  await find('#tutor summary').first().click();
  await page.reload();
  assert(await find('#diagnostic [name=aided]').isChecked());
  assert.equal(await find('#diagnostic [name=answer]').inputValue(),'2');
  assert.equal(await find('#diagnostic [name=confidence]').inputValue(),'80');
  assert.equal(await find('#diagnostic textarea').inputValue(),'restored <draft>');
  await find('#diagnostic button').click();
  const after=await state();
  assert(after.checks.at(-1).resumed && after.checks.at(-1).helped);
  assert.equal(after.checks.at(-1).explanation,'restored <draft>');
  await route('challenge');
  const tasks=find('[data-task]');
  assert.equal(await tasks.count(),4);
  for(const task of await tasks.all()){
    const y=await task.evaluate((e,k)=>Assessment.next(JSON.parse(localStorage.getItem(k)),e.dataset.task).item[1],stores);
    await task.locator('[name=answer]').fill(String(y));
    await task.locator('[name=confidence]').fill('90');
  }
  await tasks.first().locator('[name=aided]').check();
  await find('#mix button').click();
  assert.match(await find('#mixresult').innerText(),/4 \/ 4/);
  assert((await state()).checks.at(-4).helped);
  await page.evaluate(key=>{
    const d=JSON.parse(localStorage.getItem(key));
    while(Assessment.next(d,'rates').available){
      const v=Assessment.open(d,'rates');
      Assessment.submit(d,'rates',v.item[1],60);
    }
    localStorage.setItem(key,JSON.stringify(StudyCore.validate(d)));
  },stores);
  await page.reload();
  await page.setViewportSize({width:320,height:760});
  await route('check/rates');
  await find('[data-note="review-diagnostic-rates"]').fill('Proposal');
  await audit();
  await page.reload();
  assert.equal(await find('[data-note="review-diagnostic-rates"]').inputValue(),'Proposal');
  assert.deepEqual(errors,[]);
  console.log(engine,'offline V1 upgrade, delayed V2, interruption, mixed set, exhausted bank, human-review draft and narrow layout passed'+(engine==='chromium'?' with targeted axe checks':''));
}finally{
  await browser?.close();
  if(server.listening)server.close();
}
