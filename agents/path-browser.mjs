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
 await p.waitForFunction(()=>navigator.serviceWorker.controller);
 await go('work');await audit('workshops');
 await close();
 const state=()=>StudyCore.validate(JSON.parse(localStorage.getItem('mind-atlas-study-v1')));
 await go('today');await click('[href="#paths"]');await p.waitForSelector('.route-step');await audit('paths');
 await click('[href="#unit/columns"]');
 const draft='Prediction retained after help';
 await el('[data-note=predict-columns]').fill(draft);
 await click('[data-mentor]');
 await el('#mentor button:has-text("Definitions")').click();
 await el('#find-term').fill('basis image');
 assert.match(await el('#term-results').innerText(),/Basis image/);
 await audit('guide');
 await p.keyboard.press('Escape');
 assert.equal(await el('[data-note=predict-columns]').inputValue(),draft);
 await el('#quiz input').fill('3');await click('#quiz button');
 assert((await p.evaluate(state)).results[0].assisted);
 await p.reload();await p.waitForSelector('#quiz[data-form="1"]');
 await el('#quiz input').fill('0');await click('#quiz button');
 await go('check/columns');await click('[data-mentor]');
 await click('#mentor button:has-text("Hints")');await click('#close-help');
 await el('[name=answer]').fill('17');await el('[name=confidence]').fill('81');await click('#diagnostic button');
 assert((await p.evaluate(state)).checks.at(-1).helped);
 await go('unit/boundaries');
 await el('[data-note=predict-boundaries]').fill('Compare adjacent pairs.');
 await act('record');
 await click('.sequence button');
 await p.waitForFunction(()=>document.querySelector('.sequence input').valueAsNumber>0);
 await click('.sequence button');
 assert.equal(await el('.sequence button').innerText(),'Play steps');
 const token=el('[data-tile="0"]'),old=await token.innerText();await token.click();
 assert.notEqual(await token.innerText(),old);
 await act('record');await p.reload();
 assert.notEqual(await token.innerText(),old);
 assert.equal((await p.evaluate(state)).runs.length,2);
 for(const id of await p.evaluate(()=>Object.keys(Pathways.lessons))){
   await go('unit/'+id);await p.waitForSelector('#plot svg');
   await audit(id);
   await click('[data-mentor]');
   const options=p.locator('#mentor .actions button');
   assert.equal(await options.count(),14);assert.deepEqual(await options.allTextContents(),await p.evaluate(()=>Inquiry.modes));
   for(const option of await options.all()){
     await option.evaluate(b=>b.click());
     assert((await el('#support').innerText()).length>20,id+' '+await option.innerText());
   }
   await click('#close-help');
 }
 for(const [id,answers] of Object.entries({decode:[5,15,.5,.3,2],inferences:[.05,5,.04,1,1],origins:[8.5,2/3,.4,2/15]})){
   await go('exam/'+id);
   await click('[data-mentor]');assert.equal(await p.locator('#mentor .actions button').count(),0);await click('#close-help');
   for(const [i,n] of answers.entries())await p.locator('#exam input').nth(i).fill(String(n));
   await click('#exam button');assert((await el('#exam-result').innerText()).includes(answers.length+' / '+answers.length));
 }
 for(const path of ['compute/science/inheritance','work/mind/read/1','work/language/lab','code/looker','paper/segpaper','lab/compass','notebook','today','work/psych/assess']){
   await go(path);await click('[data-mentor]');await p.waitForSelector('#mentor[open]');
   if(path.endsWith('assess'))assert.equal(await p.locator('#mentor .actions button').count(),0);
   await click('#close-help');
 }
 await p.reload();assert.equal((await p.evaluate(state)).exams.length,3);
 // Check all registered lessons against support rendering without touching work in the long-lived profile.
 const helpFailures=await p.evaluate(()=>{
   const failures=[];
   for(const u of StudyProgram.units){
     history.replaceState(null,'','#unit/'+u.id);
     dispatchEvent(new HashChangeEvent('hashchange'));
     document.querySelector('[data-mentor]').click();
     const options=document.querySelectorAll('#mentor .actions button');
     if(options.length!==14)failures.push(u.id);
     for(const b of options){
       b.click();
       const pane=document.getElementById('support');
       if(!pane||!pane.textContent.trim()||pane.innerHTML.includes('>undefined<')||!pane.textContent.startsWith(b.textContent))failures.push([u.id,b.textContent]);
     }
     document.getElementById('mentor').close();
   }
   return failures;
 });
 assert.deepEqual(helpFailures,[]);
 await go('milestone/synthesis');
 assert(!await el('#case-rubric').isVisible());
 await el('[name=q0]').fill('5');await el('[name=q1]').fill('0.53846');
 await el('#integrated textarea').fill('The cue may predict the response without being necessary for it.');
 await click('#integrated button');
 assert(await el('#case-rubric').isVisible());
 assert((await el('#case-result').innerText()).includes('2 / 2'));
 await audit('synthesis');
 assert.deepEqual(errors,[]);assert.deepEqual(violations,[]);
 console.log('Offline routes, help, saved stream, practice and cumulative cases passed',mobile?'WebKit':'Chromium + axe');
}finally{await browser?.close();if(server.listening)await close()}
