// Exercise private cue assignment and recovery in an offline Chromium session.
// Simulated dates test the scheduling contract. No real delay or learning is measured.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname} from 'node:path';
import {chromium,firefox,webkit} from 'playwright';

const started=performance.now();
const root=new URL('../game/',import.meta.url);
const types={'.js':'text/javascript','.css':'text/css','.woff2':'font/woff2','.html':'text/html','.json':'application/json'};
const server=createServer(async(req,res)=>{
  try {
    const file=new URL('.'+new URL(req.url,'http://localhost').pathname,root);
    if(file.pathname.endsWith('/'))file.pathname+='index.html';
    assert(file.href.startsWith(root.href));
    res.setHeader('Content-Type',types[extname(file.pathname)]||'application/octet-stream');
    res.end(await readFile(file));
  }catch{res.writeHead(404).end();}
});
await new Promise(done=>server.listen(0,'127.0.0.1',done));
const origin='http://127.0.0.1:'+server.address().port+'/study/';
const first=Date.UTC(2026,11,1,12);
const key='mind-atlas-study-v1';
import {createRequire} from 'node:module';
const engine=process.argv[2]||'chromium';
let browser;
try{
  browser=await ({chromium,webkit,firefox})[engine].launch();
  const page=await browser.newPage({viewport:{width:320,height:820},reducedMotion:'reduce'});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.clock.setFixedTime(first);
  await page.goto(origin+'#research/memory');
  await page.waitForSelector('main a[href="#cues"]');
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  await new Promise(done=>server.close(done));
  await page.locator('main a[href="#cues"]').first().click();
  await page.waitForSelector('form[data-cue=start]');
  const step=async s=>page.locator('form[data-cue='+s+'] button').click();
  const state=()=>page.evaluate(k=>JSON.parse(StudyCore.validate(JSON.parse(localStorage.getItem(k))).notes['cue-study-v1']),key);
  const audit=async label=>{
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),label);
    if(process.env.ATLAS_SHOTS)await page.screenshot({path:process.env.ATLAS_SHOTS+'/'+engine+'-cues-'+label+'.png'});
    if(engine!=='chromium')return;
    if(!await page.evaluate(()=>!!window.axe))await page.addScriptTag({path:createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
    const issues=await page.evaluate(async()=> (await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(x=>[x.id,x.nodes[0].target]));
    assert.deepEqual(issues,[]);
  };
  await page.fill('[name=prediction]','A hint helps guessing.');
  await page.selectOption('[name=delay]','86400000');
  await audit('start');
  await step('start');
  const targets={};
  for(let i=0;i<12;i++){
    if(i===5)await page.reload();
    const pair=await page.locator('form[data-cue=study] p').first().innerText();
    const [prompt,answer]=pair.split(' → ');
    targets[prompt]=answer;
    await step('study');
  }
  assert.equal(Object.keys(targets).length,12);
  const r=await state();
  assert.equal(r.study.length,12);
  await page.clock.setFixedTime(first+86400000-1);
  await step('wait');
  assert.equal(await page.locator('[name=response]').count(),0);
  await page.clock.setFixedTime(first+86400000);
  await step('wait');
  let count=0;
  for(let j=0;j<12;j++){
    if(j===5)await page.reload();
    const form=page.locator('form[data-cue=test]');
    const prompt=(await form.locator('p').first().innerText()).split(' · ')[1];
    const given=(await form.innerText()).includes('Category ·');
    assert(targets[prompt]);
    if(given)count++;
    await page.fill('[name=response]',given?' '+targets[prompt].toUpperCase()+' ':j===0?'':'discard-me');
    await step('test');
    assert(!JSON.stringify(await state()).includes('discard-me'));
  }
  assert.equal(count,6);
  assert.match(await page.locator('main').innerText(),/2 of 64/);
  await page.reload();
  await page.waitForSelector('form[data-cue=export]');
  await audit('result');
  const download=page.waitForEvent('download');
  await step('export');
  const exported=JSON.parse(await readFile(await (await download).path(),'utf8'));
  assert.equal(exported.analysis.p,2/64);
  assert.deepEqual(exported.design,await state());
  assert.deepEqual(exported.design.order,r.order);
  assert.equal(exported.design.mask,r.mask);
  assert.deepEqual(errors,[]);
  console.log(engine,browser.version(),'offline study, interruption in both phases, minimum-day delay, synthetic exact scoring, JSON export, 320 px passed.');
}finally{if(server.listening)server.close();await browser?.close();}
