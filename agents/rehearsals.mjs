// Exercise original laboratories and paired practice outcomes in an offline Chromium session.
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
  const count=await page.evaluate(async key=>{
    const main=document.querySelector('main'), el=s=>main.querySelector(s);
    function check(b,m){if(!b)throw Error(location.hash+' '+m);}
    async function visit(hash){
      const ready=new Promise(done=>window.addEventListener('hashchange',done,{once:true}));
      location.hash=hash;await ready;
      check(main.dataset.page===hash.split('/')[0],'route');
    }
    function input(target,v){
      check(target,'missing field');
      target.value=v;target.dispatchEvent(new Event('input',{bubbles:true}));
    }
    function record(){el('[data-action=record]').click();}
    for(const c of StudyProgram.courses)for(const id of c.units){
      const u=Degree.unit(id),s=University.section(id);
      await visit('reading/'+id);
      const repair=[...main.querySelectorAll('details')].find(d=>d.textContent.includes(s.repair));
      check(repair&&!repair.open,'repair missing');
      repair.querySelector('summary').click();
      check(repair.open,'cannot reveal repair');
      for(const dep of Campus.needs(u)){
        check(el('a[href="#unit/'+dep+'"]'),'prerequisite missing '+dep);
      }
      const href=el('a[href$="/experiment"]').hash;
      await visit(href.slice(1));
      record();
      check(el('#record-status').textContent.includes('prediction first'),'prediction guard');
      input(el('[data-note=predict-'+id+']'),'Synthetic prediction for '+id);
      record();
      const control=el('#controls input[data-param], #controls select[data-param]');
      check(control,'model control');
      const initial=control.value;
      if(control.tagName==='SELECT')input(control,[...control.options].find(o=>o.value!==initial).value);
      else input(control,initial===control.max?control.min:control.max);
      check(initial!==control.value,'no contrast');
      record();
      check(!/NaN|Infinity/.test(el('#record-status').textContent),'invalid output');
      input(el('[data-note=reason-'+id+']'),'Synthetic contrasting conditions');
      for(const pass of [false,true]){
        const q=el('#quiz'), expected=u.tasks[+q.dataset.form];
        input(q.elements.value,String(pass?expected[1]:expected[1]+Math.max(1,Math.abs(expected[1]))));
        q.requestSubmit();
        const msg=el('#practice [role=status]');
        check(msg&&msg.textContent.includes(pass?'calculation holds':'Revisit the calculation'),'feedback');
        check(msg.textContent.includes(expected[2]),'explanation');
        if(!pass)el('[data-action=practice]').click();
      }
      const data=JSON.parse(localStorage.getItem(key));
      const [a,b]=data.runs.slice(-2);
      const model=StudyModels.labs[b.lab].run(b.params);
      const shown=el('#plot .readout').textContent;
      check(shown===StudyFigures.summary(b.lab,model),'stale model summary');
      const table=el('#plot table');
      if(table)check(table.rows.length>1&&!/NaN|Infinity/.test(table.textContent),'table output');
      check(el('#plot svg')||table,'missing graphic or table');
      check(a.unit===id&&b.unit===id&&JSON.stringify(a.params)!==JSON.stringify(b.params),'saved contrast');
    }
    return StudyProgram.units.length;
  },key);
  assert.equal(count,82);
  await page.reload();
  const totals=await page.evaluate(key=>{
    const data=StudyCore.validate(JSON.parse(localStorage.getItem(key)));
    return [data.results.length,data.runs.length];
  },key);
  assert.deepEqual(totals,[164,164]);
  assert.deepEqual(errors,[]);
  console.log('Chromium',browser.version(),'offline. All 82 repairs, predictions, lab contrasts, mistakes, corrected practice, persistence and reload passed in',Math.round(performance.now()-started),'ms.');
}finally{
  if(server.listening)server.close();
  await browser?.close();
}
