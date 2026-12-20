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
 p.setDefaultTimeout(14000);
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
 await p.goto(url);
 await p.waitForSelector('.cover');await p.waitForFunction(()=>navigator.serviceWorker.controller);
 await close();
 const note=k=>'[data-note="'+k+'"]';
 const mentor=async()=>{
   await click('.mast .ask');await p.waitForSelector('#mentor[open]');
 };
 const check=async(i,x)=>{
   const form='[data-part="'+i+'"]';
   await el(form+' input').fill(String(x));
   await click(form+' button');
   return el(form+' [role=status]').innerText();
 };
 const saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('mind-atlas-study-v1')));
 const routeData=await p.evaluate(()=>({lessons:Faculty.lessons,courses:Faculty.courses}));
 await go('compute/science/samples');
 await audit('notebook');
 for(const name of ['ions','selection','features','logicform','phonology','categories','paired']){await go('unit/'+name);await audit(name);}
 await go('compute/science/samples');
 await el(note('question-science-samples')).fill('Prediction before running');
 await p.evaluate(()=>{const k='mind-atlas-study-v1',s=JSON.parse(localStorage.getItem(k));s.notes['log-science-samples']=JSON.stringify([{at:Date.now(),i:0,out:'NameError: missing',source:'print(unknown)'}]);localStorage.setItem(k,JSON.stringify(s));});
 await p.reload();await mentor();await p.getByRole('button',{name:'Debug my run'}).click();
 assert.match(await el('#support').innerText(),/spelling/);await click('#close-help');
 for(const [k,d] of Object.entries(routeData.lessons)){
   await go('unit/'+k);
   await p.waitForSelector('.readiness');
   await el(note('predict-'+k)).fill('Record a prediction and compare it with the second setting.');
   assert.match(await check(-1,-17),/Recheck/);
   assert.match(await check(-2,d.entry[4]),/Correct/);
   assert.match(await check(-1,d.entry[1]),/Correct/);
   assert.match(await check(0,-18),/Recheck/);
   await mentor();await p.getByRole('button',{name:'Identify my mistake'}).click();
   assert((await el('#support').innerText()).includes(d.steps[0][2]),k);
   if(k==='slope')await audit('mentor');
   await click('#close-help');
   for(const [i,[,v]] of d.steps.entries())assert.match(await check(i,v),/Correct/);
   await el('[data-shape]').press('End');
   assert.equal(await el('[data-shape]').inputValue(),'20');
   assert(!/NaN|undefined/.test(await el('.derivation').innerText()));
   await act('record');await el('[data-param]').press('ArrowRight');await act('record');
   await el(note('solo-'+k)).fill('Compare two predictions and defend a limit for '+k);
   await audit(k);
 }
 const initial=await saved();
 assert.equal(initial.runs.length,14);
 for(const [k,d] of Object.entries(routeData.courses)){
   await go('course/'+k);await audit(k);
   await click('.course-work summary');
   await el(note('thesis-'+k)).fill('A draft on '+k);
   await click('[href="#defense/'+k+'"]');await p.waitForSelector('#oral');
   for(const [i,questions] of d.forms.entries()){
     if(i){
       await go('defense/'+k);
       assert.equal(await p.locator('#oral').count(),0);
       await p.evaluate(k=>{
         const name='mind-atlas-study-v1',s=JSON.parse(localStorage.getItem(name)),q='oral-'+k+'-0';
         const r=JSON.parse(s.notes[q]);r.at-=8*86400000;s.notes[q]=JSON.stringify(r);localStorage.setItem(name,JSON.stringify(s));
       },k);
       await p.reload();await p.waitForSelector('#oral');
     }
     await audit('assessment '+k+i);
     await mentor();assert.equal(await p.locator('#mentor .actions').count(),0);await click('#close-help');
     assert(!(await el('main').innerText()).includes(questions[0][2]));
     for(const [j,[,v]] of questions.entries()){
       await p.locator('#oral input').nth(j).fill(String(v+(i===0&&j===0?1:0)));
       await p.locator('#oral textarea').nth(j).fill('Reason <b>untrusted</b> '+j);
     }
     await p.selectOption('#oral select[name=confidence]','medium');
     await p.selectOption('#oral select[name=aid]',i?'no':'yes');
     await click('#oral button');await p.waitForSelector(note('feedback-'+k+'-'+i));
     assert.match(await el('main').innerText(),/recheck the calculation/);
     assert.equal((await el('main').innerText()).match(/within tolerance/g).length,questions.length*(i+1)-1);
     assert.equal(await p.locator('main b').filter({hasText:'untrusted'}).count(),0);
     await audit('results '+k+i);
   }
 }
 await go('today');await p.reload();await p.waitForSelector('[href="#defense/intro"]');
 assert.equal(await p.locator('[href^="#defense/"]').count(),2);
 assert(await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('mind-atlas-study-v1'));StudyCore.validate(s);return Faculty.create({get:()=>s,date:t=>new Date(t).toISOString()}).report().includes('unaided by self-report')}));
 const final=await saved();assert.deepEqual(final.checks,initial.checks);
 assert.equal(final.notes['thesis-intro'],'A draft on intro');
 assert.equal(final.notes['solo-levels'],'Compare two predictions and defend a limit for levels');
 await p.setViewportSize({width:320,height:700});
 for(const k of ['unit/functions','unit/levels','compute/science/grades','course/calculuslab','defense/intro','questions']){await go(k);await audit('narrow '+k);}
 assert.deepEqual(errors,[]);assert.deepEqual(violations,[]);
 console.log(mobile?'WebKit':'Chromium + axe','offline prerequisite repairs, guided steps, mentor, labs, independent tasks, delayed cases, storage and 320px layouts passed');
}finally{await browser?.close();if(server.listening)await close()}
