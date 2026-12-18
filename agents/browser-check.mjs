// Run with Playwright installed in this project or pass its module path in ATLAS_PLAYWRIGHT.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {act} from './informed.mjs';
const {chromium,webkit,devices}=await import(process.env.ATLAS_PLAYWRIGHT||'playwright');
const mobile=process.argv.includes('--webkit');
const files=process.env.ATLAS_STATIC ? resolve(process.env.ATLAS_STATIC) : fileURLToPath(new URL('../game/',import.meta.url)).replace(/\/$/,'');
const standalone=process.env.ATLAS_HTML;
const mime={'.html':'text/html','.js':'text/javascript','.json':'application/json','.webmanifest':'application/manifest+json','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2'};
const serve=async(req,res)=>{
  const pathname=new URL(req.url,'http://localhost').pathname;
  try { const file=resolve(files,'.'+(pathname==='/'?'/index.html':pathname));
    if(!file.startsWith(files+'/')) throw Error();
    res.setHeader('Content-Type',mime[extname(file)]||'application/octet-stream');res.end(await readFile(file));
  } catch {res.statusCode=404;res.end();}
};
async function listen() {
  const server=createServer(serve);
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  return server;
}
const stop=server=>new Promise(resolve=>server.close(resolve));
const origin=server=>'http://127.0.0.1:'+server.address().port+'/';
let server=await listen();
const url=origin(server);
let browser;
try {
 const desktop = process.env.ATLAS_CHROMIUM ? {executablePath:process.env.ATLAS_CHROMIUM} : {channel:'chrome'};
 browser=await (mobile?webkit:chromium).launch(mobile?{}:desktop);
 const size=mobile?{...devices['iPhone 13']}:{viewport:{width:1440,height:900}};
 const ctx=await browser.newContext(size), p=await ctx.newPage(), errors=[];
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.stack)});
 p.setDefaultTimeout(15000);
 const click=selector=>p.locator(selector).first().click();
 const nav=id=>click('nav [data-ui="'+id+'"]');
 const kernel=()=>p.evaluate(()=>({observation:GAME_RULES.env.observe(__GA__.state()),legal:__GA__.legalActions(),state:__GA__.state()}));
 const openConcept=async id=>{
   await nav('home');
   const detail=p.locator('.by-discipline');
   await detail.locator('summary').click();
   await detail.locator('[data-concept="'+id+'"]').click();
   await click('.specimen [data-open="'+id+'"]');
 };
 const mode=mobile?'webkit':'chrome';
 const screenshot=async label=>{if(process.env.ATLAS_SHOTS) await p.screenshot({path:resolve(process.env.ATLAS_SHOTS,mode+'-'+label+'.png'),animations:'disabled'});};
 const started=Date.now();
 await p.goto(url+'?field');
 await screenshot('arrival');
 await click('[data-arrive="2"]');
 const runButton=p.locator('[data-ga-action="study-0-standard"]');
 const bounds=await runButton.boundingBox();
 assert(bounds.y+bounds.height<p.viewportSize().height-48,'First run control obscured: '+JSON.stringify(bounds));
 await runButton.click();await p.locator('.data-result').waitFor();
 console.log('First observations in',Date.now()-started,'ms (automated); run control bottom',bounds.y+bounds.height);
 await click('[data-claim="2"]');assert.match(await p.locator('.reason').innerText(),/Revisit/);
 await click('[data-test]');
 const studyHeading=await p.locator('.laboratory h2').boundingBox();
 assert(studyHeading.y>=0 && studyHeading.y+studyHeading.height<p.viewportSize().height-60,'Next study scrolled off screen');
 assert.equal(await p.locator('.laboratory h2').evaluate(el=>el===document.activeElement),true);
 await click('.case-status');
 await click('[data-study-log="0"]');
 assert.equal(await p.locator('#protocol').inputValue(),'0');
 await nav('journal');const note='Matched practice time <b>and cues</b>';
 await p.locator('textarea[data-note]').fill(note);await p.reload();
 assert.equal(await p.locator('textarea[data-note]').inputValue(),note);
 assert.match(await p.locator('.book-study').innerText(),/B higher/);
 await click('[data-open="psych-1"]');await p.locator('.data-result').waitFor();
 await click('[data-transfer="psych-1"]');
 await p.locator('#recall-note').fill('Test both crews a week later.');
 await p.reload();assert.equal(await p.locator('#recall-note').inputValue(),'Test both crews a week later.');
 await click('[data-review="recall-done"]');
 await click('[data-review="choose-2"]');await click('[data-review="confidence-very"]');await click('[data-review="submit"]');
 await click('[data-review="retry-alt"]');await click('[data-review="recall-done"]');
 await click('[data-review="choose-0"]');await click('[data-review="confidence-fairly"]');await click('[data-review="submit"]');
 const record=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('mind-atlas-field-review-v1')).records['psych-1']);
 const corrected=await record();assert.equal(corrected.appliedAt,null);
 await p.clock.setFixedTime(corrected.dueAt+1);await click('[data-review="next"]');await click('[data-review="overview"]');
 await click('[data-review="due"]');await click('[data-review="recall-done"]');
 await click('[data-review="choose-0"]');await click('[data-review="confidence-fairly"]');await click('[data-review="submit"]');
 assert((await record()).recalledAt);await nav('journal');
 assert.match(await p.locator('.notebook-entry').innerText(),/Recalled later/i);
 await openConcept('neuro-1');await click('[data-instrument="1"]');assert.match(await p.locator('.instrument').innerText(),/stays below/);
 await openConcept('psych-1');assert.equal((await kernel()).state.mission.evidence.length,1);
 await openConcept('neuro-1');assert.equal(await p.locator('[data-instrument="1"]').getAttribute('aria-pressed'),'true');
 await p.selectOption('#protocol','2');await click('[data-predict="1"]');await p.reload();
 assert.equal(await p.locator('#protocol').inputValue(),'2');assert.equal(await p.locator('[data-predict="1"]').getAttribute('aria-pressed'),'true');
 await screenshot('bench');
 await nav('home');await click('[data-path="2"]');await click('.route-map [data-concept="neuro-3"]');await click('.bridge [data-concept="ai-2"]');
 assert.match(await p.locator('.specimen h2').innerText(),/Thresholds/);await screenshot('atlas');
 await nav('manual');await p.getByRole('heading',{name:'How to investigate'}).waitFor();
 await click('[data-ui="install"]');await p.locator('#install[open]').waitFor();await click('#install button');
 await p.evaluate(()=>navigator.serviceWorker.ready);
 await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
 // Linux WebKit's offline switch blocks navigation before the service worker can respond.
 // Shut down this origin and use a separate port for the fresh-browser checks.
 if (mobile) {
   const online=await listen();
   await stop(server);
   server=online;
 } else await ctx.setOffline(true);
 await p.evaluate(()=>history.replaceState(null,'','?source=home'));
 const cached=await p.reload();
 assert(cached.fromServiceWorker(),'Offline navigation must be served by the worker');
 await nav('home');await openConcept('neuro-1');
 assert.equal(await p.locator('#protocol').inputValue(),'2');
 const used=await p.evaluate(()=>caches.keys());
 assert(used.some(name=>name.startsWith('mind-atlas-field-')));
 const pocket=await browser.newPage({viewport:{width:320,height:568},reducedMotion:'reduce'});
 await pocket.goto(origin(server)+'?field');
 const fits=async selector=>pocket.locator(selector).evaluate(el=>{
   const rect=el.getBoundingClientRect();
   return document.documentElement.scrollWidth<=innerWidth && rect.top>=0 && rect.bottom<=document.querySelector('.dock').getBoundingClientRect().top;
 });
 assert(await fits('[data-arrive="2"]'),'Opening prediction obscured');
 await pocket.locator('[data-arrive="2"]').click();
 assert(await fits('[data-ga-action=study-0-standard]'),'First run obscured on a small phone');
 await pocket.locator('nav [data-ui=home]').click();
 await pocket.locator('.by-discipline summary').click();
 await pocket.locator('.by-discipline [data-concept=psych-3]').click();
 await pocket.locator('.specimen [data-open=psych-3]').click();
 await pocket.selectOption('#protocol','4');
 await pocket.locator('.bench-detail summary').click();
 assert.match(await pocket.locator('.bench-detail .caution').innerText(),/too few credits/);
 await pocket.close();
 if(!mobile) {
   // Exhaustive browser sweep, rerendering each actual case and resetting its budget between independent trials.
   const sweep=await p.evaluate(()=>{
     const ids=Object.keys(AtlasField.byId);let studies=0, transfers=0, modes=0;
     const press=selector=>{const b=document.querySelector(selector);if(!b||b.disabled)throw Error(selector+' missing or disabled');b.click();};
     const check=(v,m)=>{if(!v)throw Error(m)};
     const select=index=>{const s=document.querySelector('#protocol');s.value=String(index);s.dispatchEvent(new Event('change',{bubbles:true}));};
     for(const id of ids){
       press('nav [data-ui=home]');press('.by-discipline [data-concept="'+id+'"]');press('.specimen [data-open="'+id+'"]');
       if(__GA__.state().mission.evidence.length){__GA__.step('return-map');__GA__.step('open-'+id);}
       const start=__GA__.snapshot();
       for(const i of [0,1,2,3,4])for(const size of ['standard','extended']){
         __GA__.restore(start);select(i);press('[data-predict="0"]');
         press('[data-ga-action="study-'+i+'-'+size+'"]');check(!!document.querySelector('.data-result'),id+i+size);
         const sample=__GA__.state().mission.evidence.at(-1);
         check(sample.n===(size==='standard'?14:36),'n');
         for(const k of [0,1,2]){press('[data-claim="'+k+'"]');check(!!document.querySelector('.reason'),'no explanation');}
         studies++;
       }
       const controls=[...document.querySelectorAll('[data-instrument]')].map(e=>e.dataset.instrument);
       for(const v of controls){press('[data-instrument="'+v+'"]');check(document.querySelector('[data-instrument="'+v+'"]').getAttribute('aria-pressed')==='true','instrument');modes++;}
       for(let variant=0;variant<2;variant++){
         press('[data-transfer="'+id+'"]');press('[data-review="recall-done"]');
         check(document.querySelectorAll('.review-answer').length===3,'answer count');
         press('[data-review="choose-0"]');press('[data-review="confidence-fairly"]');press('[data-review="submit"]');
         check(!!document.querySelector('.feedback-step'),'transfer');transfers++;
         press('nav [data-ui=home]');press('[data-ui=resume]');
       }
     }
     return {studies,transfers,modes};
   });
   assert.equal(sweep.studies,180);assert.equal(sweep.transfers,36);console.log(sweep);
   // Play the campaign through visible protocol, prediction, decision, report, and finale controls.
   for(const chapter of ['psych','neuro','ling','phil','anthro','ai']){
     await openConcept(chapter+'-1');
     for(let attempt=0;attempt<5;attempt++){
       for(let step=0;step<10;step++){
         const state=await kernel(); if(state.state.screen==='report'){if(state.state.mission.outcome?.provisional){await click('[data-ga-action=revise-report]');continue;}break;}
         const move=act(state);
         if(move.startsWith('study-')){
           await p.selectOption('#protocol',move.split('-')[1]);await click('[data-predict="2"]');
           if(move.endsWith('extended'))await click('.bench-detail summary');
         }
         await click('[data-ga-action="'+move+'"]');
       }
       if((await kernel()).state.mission.outcome?.cleared)break;
       await click('[data-ga-action="retry-case"]');
     }
     assert((await kernel()).state.mission.outcome?.cleared,chapter);
     await click('[data-ga-action="return-map"]');
   }
   await click('[data-open=relay]');
   for(let i=0;i<3;i++){
     const faults=(await kernel()).state.relay.faults[i];
     if(i===0){const wrong=[0,1,2,3,4,5].find(k=>!faults.some(f=>f.upgrade===k));await click('[data-ga-action="kit-'+wrong+'"]');await click('[data-ga-action="kit-'+faults[0].upgrade+'"]');await click('[data-ga-action=dispatch]');await click('[data-ga-action=refit-shift]');}
     for(const f of faults)await click('[data-ga-action="kit-'+f.upgrade+'"]');
     const before=(await kernel()).state.relay;
     await nav('home');
     if(i===1) {await openConcept('psych-1');await p.reload();await nav('home');}
     await click('[data-open=relay]');
     assert.deepEqual((await kernel()).state.relay,before,'Reopening Signal Relay must preserve the full shift');
     await click('[data-ga-action=dispatch]');await click('[data-ga-action=next-shift]');
   }
   assert.equal((await kernel()).state.screen,'ending');await click('[data-ga-action=return-map]');
 }
 // Recover a genuine legacy-shaped campaign record, then verify a second load is idempotent.
 const migration=await browser.newContext(size), old=await migration.newPage();
 await old.goto(origin(server)+'?field');
 const oldDue=await old.evaluate(()=>{
   __GA__.step('open-neuro-1');__GA__.step('study-1-standard');
   const snapshot=__GA__.snapshot();
   snapshot.cleared=['psych-1'];snapshot.findings={'psych-1':{model:0,support:.85,tests:[0,1],delivered:17}};
   localStorage.setItem('mind-atlas-field-campaign-v2',JSON.stringify({version:2,snapshot}));
   const now=Date.now(),dueAt=now+86400000;
   const result={attempts:1,correct:1,delayed:0,overconfident:0,interval:0,dueAt,firstCorrectAt:now,lastCorrect:true,
     history:[{answer:0,variant:0,at:now,right:true,confidence:'fairly',note:'My earlier evidence.'}]};
   localStorage.setItem('mind-atlas-field-review-v1',JSON.stringify({version:1,records:{'psych-1':result}}));
   return dueAt;
 });
 await old.reload();await old.reload();
 assert.equal(await old.evaluate(()=>__GA__.state().mission.evidence[0].index),1);
 await old.locator('nav [data-ui=journal]').click();
 await old.selectOption('#note-filter','psych-1');assert.equal(await old.locator('.notebook-entry').count(),1);
 assert.match(await old.locator('.notebook-entry').innerText(),/My earlier evidence/);
 assert.equal(await old.locator('.book-run textarea').count(),1);
 assert.equal(await old.evaluate(()=>JSON.parse(localStorage.getItem('mind-atlas-field-review-v1')).records['psych-1'].dueAt),oldDue);
 await old.selectOption('#note-filter','neuro-1');assert.match(await old.locator('.book-study').innerText(),/Unrecorded in earlier version/);
 await old.locator('[data-open=neuro-1]').click();await old.locator('[data-ga-action=file-0]').click();
 await old.getByRole('heading',{name:'Strengthen your report.'}).waitFor();
 await old.locator('[data-ga-action=revise-report]').click();
 assert.equal(await old.evaluate(()=>__GA__.state().mission.evidence.length),1);
 await old.evaluate(()=>{Storage.prototype.setItem=function(){throw new DOMException('Storage full','QuotaExceededError');};});
 await old.locator('[data-predict="0"]').click();await old.locator('#save-warning:visible').waitFor();
 await migration.close();
 // Exercise the source-led lesson and revision flow with the installed cache still offline.
 for(const key of ['psych','neuro','ling','anthro','phil','ai']){
   await nav('home');await click('[data-reading="'+key+'"]');
   const original='My hypothesis about '+key+' <test>';
   await p.locator('[data-reading-note="prediction"]').fill(original);
   await click('[data-reading-action="reveal"]');
   const answer=await p.evaluate(k=>AtlasResearch[k].key,key);
   for(const [change,measure] of [[1-answer[0],1-answer[1]],[1-answer[0],answer[1]],[answer[0],1-answer[1]],answer]){
     await click('[data-design="change-'+change+'"]');await click('[data-design="measure-'+measure+'"]');
     await click('[data-reading-action="check"]');
     const feedback=await p.locator('.design-feedback').innerText();
     assert(feedback.includes(change===answer[0]?'Comparison works':'Reconsider the comparison'));
     assert(feedback.includes(measure===answer[1]?'Measurement works':'Reconsider the measurement'));
   }
   const explanation='My transfer explanation for '+key;
   await p.locator('[data-reading-note="explanation"]').fill(explanation);await p.reload();
   assert.equal(await p.locator('[data-reading-note="explanation"]').inputValue(),explanation);
   assert.equal(await p.locator('.reader blockquote').textContent(),original);
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await nav('journal');assert((await p.locator('.reading-entry').allTextContents()).some(t=>t.includes(explanation)));
 }
 console.log('6 source-led lessons, 24 design outcomes, offline notebook and resume passed.');
 assert.deepEqual(errors,[]);
 await ctx.close();
 if(standalone){
 const fileCtx=await browser.newContext({...size,offline:true,reducedMotion:'reduce'}), file=await fileCtx.newPage();
 await file.goto(pathToFileURL(resolve(standalone)).href);
 for(const [width,height] of [[320,568],[390,844],[844,390],[768,1024],[1440,900]]){
   await file.setViewportSize({width,height});await file.locator('nav [data-ui=home]').click();
   assert(await file.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),width+' home overflow');
   if(width===768) {
     await file.addStyleTag({content:'html {font-size:200%} body,button,p {font-size:1rem !important}'});
     assert(await file.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'large type home overflow');
   }
   if(await file.locator('[data-arrive]').count())await file.locator('[data-arrive]').first().click();else await file.locator('[data-ui=resume]').click();
   assert(await file.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),width+' bench overflow');
   if(width===320){const box=await file.locator('[data-ga-action=study-0-standard]').boundingBox();assert(box.y+box.height<height-50,JSON.stringify(box));}
 }
 await file.locator('[data-ga-action=study-0-standard]').focus();await file.keyboard.press('Enter');
 await file.locator('.data-result').waitFor();await file.reload();await file.locator('.data-result').waitFor();
 await fileCtx.close();
 }
 console.log(mode,'passed navigation, notebook, interruption, due review, packaged offline and responsive checks.');
} finally {await browser?.close();await stop(server);}
