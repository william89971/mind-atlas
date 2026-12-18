import {campus} from "./campus-browser.mjs";
import {foundations} from "./foundations-browser.mjs";
import {verifyAcademy} from "./academy-browser.mjs";
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {extname,resolve} from 'node:path';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {chromium,webkit}=await import(process.env.ATLAS_PLAYWRIGHT||'playwright');
const mobile=process.argv.includes('--webkit');
const axe=process.env.ATLAS_AXE||createRequire(import.meta.url).resolve('axe-core/axe.min.js');
const root=fileURLToPath(new URL('../game/',import.meta.url));
const server=createServer(async(req,res)=>{
  let path=new URL(req.url,'http://localhost').pathname;
  const file=resolve(root,'.'+path+(path.endsWith('/')?'index.html':''));
  try {
    if(!file.startsWith(root)) throw Error();
    const buf=await readFile(file);
    res.setHeader('Content-Type',({'.html':'text/html','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.png':'image/png','.woff2':'font/woff2','.json':'application/json','.webmanifest':'application/manifest+json'})[extname(file)]||'application/octet-stream');
    res.end(buf);
  } catch {res.writeHead(404).end();}
});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const url='http://127.0.0.1:'+server.address().port+'/';
let browser;
const close=()=>new Promise(done=>server.close(done));
try {
 browser=mobile?await webkit.launch():await chromium.launch(process.env.ATLAS_CHROMIUM?{executablePath:process.env.ATLAS_CHROMIUM}:{});
 const p=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1280,height:840},reducedMotion:'reduce'});
 p.setDefaultTimeout(7000);
 const errors=[],violations=[];
 p.on('pageerror',e=>{errors.push(e.message);console.log('page error',e.message)});
 const el=s=>p.locator(s).first(), click=s=>el(s).click(), act=s=>click('[data-action="'+s+'"]');
 const go=async route=>{
   await p.goto(url+'study/#'+route);
   await p.waitForFunction(()=>document.querySelector('main h1'));
   await p.waitForTimeout(80);
 };
 const audit=async name=>{
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' overflow');
   if(mobile) return;
   if(!await p.evaluate(()=>!!window.axe))await p.addScriptTag({path:axe});
   const result=await p.evaluate(async()=> (await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>[v.id,v.nodes.slice(0,2).map(n=>[n.target,n.failureSummary])]));
   if(result.length) {console.log(name,JSON.stringify(result));violations.push(name);}
 };
 await p.goto(url+'?field');
 await audit('field');
 await click('.study-link');
 await p.waitForSelector('.hero');
 await audit('daily');
 await go('course/signal');
 await audit('course');
 await click('.hero .primary');
 await audit('rates');
 await act('record');
 assert.match(await el('#record-status').innerText(),/prediction first/);
 await el('textarea').fill('More of both <notes>');
 await act('record');
 await el('[data-param=cut]').focus();
 await p.keyboard.press('ArrowLeft');
 await act('record');
 assert.equal(await p.locator('.run').count(),2);
 await el('[data-note=reason-rates]').fill('Both conditional probabilities can rise.');
 await el('[name=value]').fill('.8');await click('#quiz button');
 assert.match(await el('#practice').textContent(),/holds/);
 await p.reload();
 assert.equal(await el('textarea').inputValue(),'More of both <notes>');
 await go('course'); assert.match(await el('.hero .primary').textContent(),/sensitivity/);
 await p.clock.setFixedTime(Date.now()+86400000*2);
 await p.reload();assert.match(await el('.hero .primary').textContent(),/Review/);
 await click('.hero .primary');await el('[name=value]').fill('.15');await click('#quiz button');
 assert.match(await el('#practice').textContent(),/Delayed pass/);
 console.log('Practice, paired runs and delayed transfer passed');
 await p.evaluate(()=>navigator.serviceWorker.ready.then(()=>true));
 await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await close();
 const response=await p.reload();assert(response.fromServiceWorker());
 for(const k of ['criterion','sampling','bayes','learning','inquiry']) {
   await go('unit/'+k);await el('textarea').fill('I predict a change.');await act('record');
   assert(!/undefined|NaN/.test(await el('main').innerText()),k);
 }
 for(const k of ['detect','pulses','iris','word','rival','crowd']) {
   await go('lab/'+k);
   const ctl=el('[data-param]');await ctl.focus();await p.keyboard.press('ArrowRight');
   await el('textarea').fill('Check '+k);await act('record');
   await audit('lab '+k);
 }
 await go('lab/detect');
 await act('replicate');
 assert.match(await el('#repetitions').textContent(),/of 200/);
 await click('#repetitions summary');
 assert.equal(await p.locator('#repetitions tbody tr').count(),20);
 await audit('intervals');
 await el('#data-file').setInputFiles({name:'test.csv',mimeType:'text/csv',buffer:Buffer.from('signal,score\n0,0.2\n1,.8')});
 await act('analyze');await el('#analysis table').waitFor();assert.match(await el('#analysis').textContent(),/100%/);
 await go('library');await audit('library');
 await el('#search').fill('discriminability');
 assert(await p.locator('#terms details:visible').count()>0);
 await el('#search').fill('Wolfe');await click('#books a:visible');await audit('paper');
 await el('textarea').fill('more misses');await click('summary');
 await go('search');await el('select[name=n]').selectOption('10');await el('textarea').fill('misses rise');await click('form button');
 await audit('search');
 await p.keyboard.press('y');await p.reload();assert.match(await el('#round').innerText(),/Trial 2 /);
 for(let i=1;i<20;i++) await act(i%2?'no':'yes');
 assert.equal(await p.locator('#search-records table').count(),4);
 await go('code');await audit('code');
 for(const k of ['rate','bayes','network','layers','accumulate','reward']) {
   await go('code/'+k);
   await el('#editor').fill(await p.evaluate(k=>StudyExercises[k][3],k));
   await act('run-code');
   await p.waitForFunction(()=>!document.querySelector('#output').textContent.startsWith('Running'));
   const result=await el('#output').innerText();
   assert(result.includes('passed')&&!result.includes('failed'),k+' '+result);
 }
 console.log('Offline forms, all labs, visual search, CSV and six code exercises passed');
 await el('#editor').fill('function solve(){ while(true){} }');
 await act('run-code');
 await p.waitForFunction(()=>document.querySelector('#output').textContent.includes('Stopped'));
 await act('starter');
 await go('exam');await audit('exam');
 const answers=['.75','.3','.04','.35','-.13','7'];
 for(const [i,a] of answers.entries())await p.locator('#exam input').nth(i).fill(a);
 await click('#exam button');assert.match(await el('#exam-result').innerText(),/6 \/ 6/);
 await go('project');await audit('project');
 for(const key of ['question','prediction','design'])await el('[data-note='+key+']').fill(key+' demo');
 await act('commit');await p.reload();assert.match(await el('aside').textContent(),/design demo/);
 await go('notebook');await audit('notebook');
 const raw=await p.evaluate(()=>localStorage.getItem('mind-atlas-study-v1'));
 if(!mobile) {
   for(const action of ['portfolio','backup']) {
     const download=p.waitForEvent('download');await act(action);
     const value=await readFile(await (await download).path(),'utf8');
     if(action==='backup') assert.deepEqual(JSON.parse(value),JSON.parse(raw));else assert(value.includes('design demo'));
   }
 }
 const upload=v=>el('#import').setInputFiles({name:'data.json',mimeType:'application/json',buffer:Buffer.from(v)});
 await upload('{}');await p.waitForFunction(()=>document.querySelector('#import-status').textContent.includes('Invalid'));
 await p.evaluate(()=>localStorage.removeItem('mind-atlas-study-v1'));
 await p.reload();
 assert(!await el('main').textContent().then(s=>s.includes('Delayed pass')));
 await upload(raw);await act('replace');await p.reload();assert.match(await el('main').textContent(),/Delayed pass/);
 await click('details:has([data-action=restore-0]) summary');await act('restore-0');await el('#plot').waitFor();
 assert.equal(await el('[data-param=cut]').inputValue(),'1');
 await p.goto(url+'?field');await p.waitForSelector('[data-arrive]');await click('[data-arrive="2"]');
 await click('[data-ga-action="study-0-standard"]');await audit('field lab');
 await click('.study-link');await p.waitForSelector('.daily');
 await verifyAcademy({p,audit,go,mobile,el,click,act});
 await foundations({p,audit,go,mobile,el,click,act});
 await campus({p,audit,go,mobile,el,click,act});
 assert.deepEqual(errors,[]);assert.deepEqual(violations,[]);
 console.log(mobile?'WebKit':'Chromium','passed exam, project, persistence, import, offline cross-navigation and layout',mobile?'':'plus axe audits and downloads');
} finally {await browser?.close();if(server.listening)await close();}
