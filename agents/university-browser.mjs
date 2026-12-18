import {chromium,firefox,webkit} from 'playwright';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile,mkdir} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
import {createRequire} from 'node:module';

const engine=process.argv[2]||'chromium';
const shots=process.env.ATLAS_SHOTS;
if(shots)await mkdir(shots,{recursive:true});
let fault=false;
const root=resolve('game');
const server=createServer(async(req,res)=>{
  const name=new URL(req.url,'http://localhost').pathname;
  const path=resolve(root,'.'+name+(name.endsWith('/')?'index.html':''));
  try {
    assert(path.startsWith(root+'/'));
    const body=await readFile(path);
    res.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.woff2':'font/woff2','.wasm':'application/wasm'})[extname(path)]||'application/octet-stream');
    res.end(fault&&name==='/packs/observers.json'?'tampered':body);
  }catch{res.writeHead(404).end();}
});
await new Promise(done=>server.listen(0,'127.0.0.1',done));
const url='http://127.0.0.1:'+server.address().port+'/';
let browser;
try{
  browser=await ({chromium,firefox,webkit})[engine].launch();
  const ctx=await browser.newContext({viewport:{width:engine==='webkit'?390:engine==='firefox'?820:1280,height:900},reducedMotion:'reduce'});
  const page=await ctx.newPage(), errors=[];
  page.setDefaultTimeout(25000);
  page.on('pageerror',e=>{errors.push(e.message);console.error(e.message);});
  const el=s=>page.locator(s).first();
  const go=async route=>{
    await page.evaluate(r=>{location.hash=r;},route);
    await page.waitForFunction(r=>document.querySelector('main').dataset.page===r.split('/')[0]&&document.querySelector('main h1')&&location.hash==='#'+r,route);
  };
  async function audit(label){
    await page.evaluate(()=>document.fonts.ready);
    if(shots)await page.screenshot({path:shots+'/'+engine+'-'+label+'.png'});
    if(engine==='chromium'){
      if(!await page.evaluate(()=>!!window.axe))await page.addScriptTag({path:createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
      const issues=await page.evaluate(async()=> (await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(x=>[x.id,x.nodes[0].target,x.nodes[0].failureSummary]));
      assert.deepEqual(issues,[],label+' '+JSON.stringify(issues));
    }
  }
  await page.goto(url);
  await page.waitForSelector('main[data-page=academy] .cover');
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  await el('.cover a[href="#schools"]').click();
  await page.waitForSelector('.school-list');
  assert.equal(await page.locator('.school-list article').count(),8);
  await audit('schools');
  await go('downloads');
  const pack=async (id,expected)=>{
    await el('[data-pack="'+id+'"]').click();
    await page.waitForFunction(s=>document.getElementById('pack-status').textContent.includes(s),expected,{timeout:45000});
  };
  fault=true;
  await pack('observers','Could not verify');
  assert.equal(await el('#pack-reader').innerText(),'');
  fault=false;
  await pack('all','Core files present');
  // A stopped server blocks every request, including service worker traffic.
  await new Promise(done=>server.close(done));
  await page.reload();
  await pack('observers','verified and saved');
  await el('#pack-reader summary').click();
  assert.equal(await page.locator('#pack-reader tbody tr').count(),8);
  await pack('markets','verified and saved');
  await pack('psychophysics','verified and saved');
  await el('#pack-reader summary').click();
  assert.equal(await page.locator('#pack-reader tbody tr').count(),7);
  await el('[data-note=analysis-v1-psychophysics]').fill('A held-out prediction');
  await audit('evidence');
  await go('course/signal');
  await el('a[href="#research/signal"]').click();
  await page.waitForSelector('main[data-page=research]');
  await go('research/computation');
  await el('a[href="#bridge/computation"]').click();
  await el('[data-note=bridge-v1-computation]').fill('Trace a small input.');
  await el('main details').click();
  await audit('bridge');
  await go('reading/rates');
  await audit('seminar');
  await el('[data-note=forecast-v1-rates]').fill('A prediction <i>literal</i>');
  await el('.mast .ask').click();
  await page.locator('dialog button').filter({hasText:'Work an example'}).click();
  await page.keyboard.press('Escape');
  await go('response/rates');
  assert.equal(await page.locator('main textarea').count(),0);
  await el('[data-step=open] button').click();
  await el('.mast .ask').click();
  assert.match(await el('#mentor').innerText(),/content hints are unavailable/);
  await page.keyboard.press('Escape');
  const draft='[synthetic] <img src=x onerror=alert(1)>';
  await el('[data-step=submit] textarea').fill(draft);
  await page.reload();
  assert.equal(await el('[data-step=submit] textarea').inputValue(),draft);
  assert.match(await el('main').innerText(),/Resumed draft/);
  async function submit(condition){
    await el('select[name=condition]').selectOption(condition);
    await el('select[name=confidence]').selectOption('medium');
    await el('[data-step=submit] button').click();
    await el('main details').waitFor();
  }
  await submit('independent');
  assert.match(await el('main').innerText(),/Practice · reopened/);
  assert.equal(await page.locator('main img').count(),0);
  await go('response/rates/delayed');
  await page.waitForSelector('main a[href="#response/rates"]');
  assert.equal(await page.locator('[data-paper]').count(),0);
  await page.evaluate(()=>{
    const key='mind-atlas-study-v1', data=JSON.parse(localStorage.getItem(key)), id='paper-v1-rates-initial';
    const r=JSON.parse(data.notes[id]);
    r.opened-=8*86400000;r.at-=8*86400000;data.notes[id]=JSON.stringify(r);
    localStorage.setItem(key,JSON.stringify(data));
  });
  await page.reload();
  await el('[data-step=open] button').click();
  await el('[data-step=submit] textarea').fill('A changed condition.');
  await submit('assisted');
  assert.match(await el('main').innerText(),/Practice · reopened/);
  await audit('defense');
  await go('review');
  await page.waitForSelector('.uni-records');
  await audit('review');
  await go('school/economics');
  await el('[data-model] button').click();
  assert.match(await el('#observations').innerText(),/prediction/);
  await el('[data-note=propose-v1-economics]').fill('Loss will double.');
  await el('[data-model] button').click();
  await el('input[name=v2]').fill('8');
  await el('[data-model] button').click();
  assert.equal(await page.locator('.uni-output').count(),2);
  assert.match(await el('.uni-output').innerText(),/16/);
  await audit('market');
  await el('a[href="#specialize/economics"]').click();
  const first=el('form[data-special] input');
  await first.fill('9');
  await el('form[data-special] button').click();
  assert.match(await el('form[data-special] [role=status]').innerText(),/Revisit/);
  await first.fill('7.5');
  await el('form[data-special] button').click();
  assert.match(await el('form[data-special] [role=status]').innerText(),/within tolerance/);
  await el('form[data-special] textarea').fill('Test a rival.');
  await el('form[data-special]:has(textarea) button').click();
  assert.match(await el('form[data-special]:has(textarea) [role=status]').innerText(),/reader judgment/);
  await audit('specialization');
  await el('[data-note=specialization-v1-economics-project]').fill('Consumer and producer surplus.');
  await el('a[href="#response/school-economics"]').click();
  await el('[data-step=open] button').click();
  assert.equal(await el('[data-step=submit] textarea').inputValue(),'Consumer and producer surplus.');
  await submit('independent');
  assert.match(await el('main').innerText(),/Practice · reopened/);
  await go('response/school-economics/delayed');
  await page.waitForSelector('main a[href="#response/school-economics"]');
  assert.equal(await page.locator('[data-paper]').count(),0);
  await page.clock.setFixedTime(new Date(Date.now()+9*86400000));
  await go('schools');
  await el('a[href="#response/school-economics/delayed"]').click();
  await el('[data-step=open] button').click();
  await el('[data-step=submit] textarea').fill('Change the elasticity.');
  await submit('independent');
  assert.match(await el('main').innerText(),/Reported independent/);
  await go('pathway/decision');
  await page.fill('[data-note=hypothesis-v1-decision]','A rival explanation.');
  await el('#policy button').click();
  assert.match(await el('#policy-result').innerText(),/Expected savings · 145/);
  await el('#policy-0').fill('1');
  await el('#policy button').click();
  assert.match(await el('#policy-result').innerText(),/Expected savings · -51/);
  await audit('decision');
  await go('lab/diffusion');
  await el('[data-note=hyp-diffusion]').fill('A noiseless crossing exactly at the deadline.');
  await page.evaluate(()=>{
    for(const [key,v] of Object.entries({drift:.5,noise:0,bound:1.5})){
      const input=document.querySelector('[data-param="'+key+'"]');
      input.value=v;
      input.dispatchEvent(new Event('input',{bubbles:true}));
    }
  });
  await el('[data-action=record]').click();
  assert.match(await el('#record-status').innerText(),/Rounding changed/);
  for(const [id,earlier] of [['csv-0',false],['oldcsv-0',true]]){
    const pending=page.waitForEvent('download');
    await el('[data-action="'+id+'"]').click();
    const attachment=await pending;
    const csv=await readFile(await attachment.path(),'utf8');
    assert.equal(+csv.trim().split('\n').at(-1).split(',')[1]===1.5,!earlier);
  }
  await go('preparation');
  await page.setViewportSize({width:320,height:780});
  // Run all sections through real hash navigation and read the resulting text.
  const failed=await page.evaluate(async()=>{
    const failures=[];
    async function visit(route,needle){
      await new Promise(ok=>{
        window.addEventListener('hashchange',()=>setTimeout(ok,10),{once:true});
        location.hash=route;
      });
      if(!document.querySelector('main').textContent.includes(needle)||document.documentElement.scrollWidth>innerWidth+1)failures.push([route,document.documentElement.scrollWidth]);
    }
    for(const [id,c] of Object.entries(Seminars)){
      await visit('research/'+id,c.project);
      for(const s of c.sections)await visit('reading/'+s.unit,s.worked);
    }
    for(const [id,b] of Object.entries(Bridges))await visit('bridge/'+id,b.solution);
    for(const [id,s] of Object.entries(UniversityCatalog.schools))await visit('school/'+id,s.task);
    for(const [id,a] of Object.entries(Advanced))await visit('specialize/'+id,a.project);
    for(const [id,a] of Object.entries(UniversityCatalog.programs))await visit('pathway/'+id,a[3]);
    return failures;
  });
  assert.deepEqual(failed,[]);
  await page.reload();
  const data=await page.evaluate(()=>StudyCore.validate(JSON.parse(localStorage.getItem('mind-atlas-study-v1'))));
  assert.equal(data.notes['bridge-v1-computation'],'Trace a small input.');
  assert.equal(data.notes['hypothesis-v1-decision'],'A rival explanation.');
  assert.equal(JSON.parse(data.notes['observations-v1-economics']).length,2);
  assert.equal(JSON.parse(data.notes['paper-v1-rates-initial']).answer,draft);
  assert.deepEqual(errors,[]);
  console.log(engine,browser.version(),'passed independent case, delayed conditions, pack failure and offline use, all 82 readings, 21 projects, eight schools and specializations, seven pathways and 320px layout.');
}finally{await browser?.close();if(server.listening)server.close();}
