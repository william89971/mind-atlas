// All original seminar forms on a new loopback origin, using synthetic responses.
// Simulated dates test the scheduling contract. No real delay or learning is measured.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname} from 'node:path';
import {chromium} from 'playwright';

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
const first=Date.UTC(2026,11,1,12),week=7*86400000;
const key='mind-atlas-study-v1';
let browser;
try {
  browser=await chromium.launch();
  const page=await browser.newPage({viewport:{width:960,height:760},reducedMotion:'reduce'});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.setDefaultTimeout(45000);
  await page.clock.setFixedTime(first);
  await page.goto(origin+'#schools');
  await page.waitForSelector('main[data-page=schools] h1');
  await page.waitForFunction(()=>navigator.serviceWorker.controller!==null);
  await new Promise(done=>server.close(done));
  await page.reload();
  await page.waitForSelector('main[data-page=schools] h1');
  assert.equal(await page.evaluate(k=>JSON.parse(localStorage.getItem(k))?.checks.length??0,key),0);

  async function batch(stage){
    return page.evaluate(async({stage,key})=>{
      const main=document.querySelector('main');
      const find=selector=>main.querySelector(selector);
      function check(ok,reason){
        if(!ok)throw Error(location.hash+' · '+reason);
      }
      async function visit(hash){
        const changed=new Promise(done=>window.addEventListener('hashchange',done,{once:true}));
        location.hash=hash;
        await changed;
        check(location.hash==='#'+hash && main.dataset.page===hash.split('/')[0],'wrong route');
      }
      function field(name,value){
        const target=find('[data-note="'+name+'"]');
        check(target,'missing field '+name);
        target.value=value;
        target.dispatchEvent(new Event('input',{bubbles:true}));
      }
      const seen=new Set(), results=[];
      for(const c of StudyProgram.courses){
        const seminar=Seminars[c.id];
        if(stage==='initial'||stage==='restore'){
          await visit('research/'+c.id);
          check(main.textContent.includes(seminar.project),'wrong project');
          for(const kind of ['proposal','research','revision']){
            const note=kind+'-v1-'+c.id, value='Synthetic <'+note+'>';
            if(stage==='initial')field(note,value);
            else check(find('[data-note="'+note+'"]').value===value,'missing project draft');
          }
        }
        for(const unit of c.units){
          const s=seminar.sections.find(section=>section.unit===unit);
          check(s&&!seen.has(unit)&&s.independent!==s.delayed,'missing or duplicate case');
          seen.add(unit);
          const base='response/'+unit, delayed=base+'/delayed';
          if(stage==='restore'){
            const link=find('a[href="#'+base+'"]');
            check(link?.textContent.includes('Both responses recorded'),'missing completion marker');
            continue;
          }
          if(stage==='early'){
            await visit(delayed);
            check(!find('[data-paper]')&&!main.textContent.includes(s.delayed)&&find('a[href="#'+base+'"]'),'early access');
            continue;
          }
          const later=stage==='delayed', paper='paper-v1-'+unit+'-'+stage;
          const problem=later?s.delayed:s.independent, guidance=later?s.standard:s.solution;
          const answer='Synthetic argument <'+paper+'>', review='Synthetic review '+paper;
          await visit(later?delayed:base);
          check(find('[data-step=open]')?.dataset.paper===paper&&!main.textContent.includes(problem),'wrong initial state');
          find('[data-step=open] button').click();
          const form=find('[data-step=submit]');
          check(form?.dataset.paper===paper && main.textContent.includes(problem),'missing case');
          check(!find('details')&&!main.textContent.includes(guidance),'early solution');
          field(paper+'-draft',answer);
          const n=seen.size+(later?1:0);
          const condition=['independent','assisted','familiar'][n%3];
          const confidence=['low','medium','high'][(n+1)%3];
          form.elements.condition.value=condition;
          form.elements.confidence.value=confidence;
          form.requestSubmit();
          check(!find('[data-paper]')&&main.textContent.includes(answer),'submission not locked');
          check(main.textContent.includes(condition==='independent'?'Reported independent · awaiting review':'Practice ·'),'condition label');
          check(find('details')?.textContent.includes(guidance),'review criteria absent');
          field(paper+'-review',review);
          const notes=JSON.parse(localStorage.getItem(key)).notes;
          const row=JSON.parse(notes[paper]);
          check(row.unit===unit&&row.version===1&&row.stage===stage&&row.answer===answer&&!row.resumed,'wrong saved record');
          check(row.condition===condition&&row.confidence===confidence&&!notes[paper+'-draft']&&notes[paper+'-review']===review,'lost evidence');
          results.push([paper,row]);
        }
      }
      check(seen.size===82&&StudyProgram.units.every(u=>seen.has(u.id))&&StudyProgram.courses.length===21,'original registry mismatch');
      return results;
    },{stage,key});
  }
  const initial=await batch('initial');
  await page.clock.setFixedTime(first+week-1);
  await batch('early');
  await page.clock.setFixedTime(first+week);
  const delayed=await batch('delayed');
  assert.equal(initial.length,82);
  assert.equal(delayed.length,82);
  await page.reload();
  await page.waitForSelector('main[data-page=response] details');
  await batch('restore');
  const state=await page.evaluate(k=>StudyCore.validate(JSON.parse(localStorage.getItem(k))),key);
  for(const [paper,row] of [...initial,...delayed]){
    assert.equal(row.opened,row.stage==='initial'?first:first+week);
    assert.equal(row.at,row.opened);
    assert.deepEqual(JSON.parse(state.notes[paper]),row);
    assert.equal(state.notes[paper+'-review'],'Synthetic review '+paper);
  }
  assert.deepEqual(errors,[]);
  console.log('Chromium',browser.version(),'offline written journey passed in',Math.round(performance.now()-started),'ms.');
  console.log('82 initial submissions, 82 early denials, 82 delayed submissions at exactly seven simulated days, 164 review notes and 21 projects restored. Synthetic records only.');
}finally{
  await browser?.close();
  if(server.listening)server.close();
}
