// Synthetic upgrade and import checks. The server uses a disposable loopback origin.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {extname,resolve} from 'node:path';
import {createRequire} from 'node:module';
import {chromium,firefox,webkit} from 'playwright';
const root=fileURLToPath(new URL('../game/',import.meta.url));
const types={'.js':'text/javascript','.html':'text/html','.css':'text/css','.json':'application/json','.woff2':'font/woff2'};
const server=createServer(async(req,res)=>{
  try {
    const path=new URL(req.url,'http://localhost').pathname;
    const file=resolve(root,'.'+path+(path.endsWith('/')?'index.html':''));
    assert(file.startsWith(root));
    res.setHeader('Content-Type',types[extname(file)]||'application/octet-stream');
    res.end(await readFile(file));
  } catch {res.writeHead(404).end();}
});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const origin='http://127.0.0.1:'+server.address().port+'/study/';
const key='mind-atlas-study-v1', field='mind-atlas-field-campaign-v2';
const old={schema:2,version:'1.7.0',checks:[],recalls:[],notes:{'defense-memory':'Synthetic draft'},runs:[],
  results:[],exams:[{course:'memory',answers:[130,12,3,.3,-.1],at:1700000000000}],plans:[],params:{},code:{},searches:[]};
const raw=JSON.stringify(old,null,2);
const engine=process.argv[2]||'chromium';
let browser;
try {
  browser=await ({chromium,firefox,webkit})[engine].launch();
  const context=await browser.newContext({viewport:{width:390,height:844}});
  const p=await context.newPage();
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.setDefaultTimeout(10000);
  const read=()=>p.evaluate(k=>localStorage.getItem(k),key);
  const go=async route=>{
    await p.goto(origin+'#'+route);
    await p.locator('main[data-page='+route.split('/')[0]+']').waitFor();
  };
  const action=id=>p.locator('[data-action='+id+']').click();
  const upload=async row=>{
    await p.locator('#import').setInputFiles({name:'synthetic.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(row))});
    await p.waitForFunction(()=>document.getElementById('import-status').textContent.length>0);
  };
  await p.addInitScript(([k,raw,f])=>{
    if (!localStorage.getItem(k)) {
      localStorage.setItem(k,raw);
      localStorage.setItem(f,'untouched');
    }
  },[key,raw,field]);
  await go('notebook');
  assert.equal(await read(),raw);
  assert.match(await p.locator('main').textContent(),/memory exam.*5 \/ 5/);
  await p.waitForFunction(()=>navigator.serviceWorker.controller!==null);
  await new Promise(ok=>server.close(ok));
  // An interrupted upgrade has an exact rollback copy, and still has the old live key.
  await p.evaluate(k=>{
    const original=Storage.prototype.setItem;
    Storage.prototype.setItem=function(key,v){
      if(key===k) throw new DOMException('Test quota','QuotaExceededError');
      original.call(this,key,v);
    };
  },key);
  await go('exam/memory');
  await p.locator('[data-note=defense-memory]').fill('Changed');
  await p.locator('#warning').waitFor();
  assert.equal(await read(),raw);
  assert.equal(await p.evaluate(k=>localStorage.getItem(k+'-before-1.8.0'),key),raw);
  await p.reload();
  await p.locator('#exam').waitFor();
  assert.equal(await p.locator('[data-note=defense-memory]').inputValue(),'Synthetic draft');
  const defense='A defense <i>typed</i> & saved';
  await p.locator('[data-note=defense-memory]').fill(defense);
  for (const [i,answer] of old.exams[0].answers.entries()) await p.locator('#exam input').nth(i).fill(String(answer));
  await p.locator('#exam button').click();
  assert.match(await p.locator('#exam-result').innerText(),/5 \/ 5/);
  const saved=JSON.parse(await read());
  assert.equal(saved.version,'1.8.0');
  assert.equal(saved.exams[0].source,'1.7.0');
  assert.equal(saved.exams[1].writing,defense);
  assert.deepEqual(saved.exams[0].items,saved.exams[1].items);
  await go('notebook');
  await p.locator('details').filter({hasText:'Submitted writing'}).locator('summary').click();
  assert((await p.locator('main').innerText()).includes(defense));
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  if(engine==='chromium') {
    await p.addScriptTag({path:createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
    assert.deepEqual(await p.evaluate(async()=> (await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(x=>x.id)),[]);
    const file=p.waitForEvent('download');
    await action('rollback');
    assert.equal(await readFile(await (await file).path(),'utf8'),raw);
  }
  const invalid=structuredClone(saved);
  invalid.exams[1].items.reverse();
  invalid.exams[1].items[0]='bogus';
  await upload(invalid);
  assert.match(await p.locator('#import-status').innerText(),/Invalid/);
  assert.equal(await p.locator('[data-action=replace]').count(),0);
  assert.deepEqual(JSON.parse(await read()),saved);
  const earlier={...old,version:'1.3.0'};
  await upload(earlier);
  assert.match(await p.locator('#import-status').innerText(),/without a score/);
  assert.deepEqual(JSON.parse(await read()),saved);
  await action('replace');
  await p.reload();
  await go('transcript');
  assert.match(await p.locator('main').innerText(),/Unscored/);
  await go('notebook');
  await upload(saved);
  await action('replace');
  await p.reload();
  assert.deepEqual(JSON.parse(await read()),saved);
  // A stale tab must not use a pending successful validation to overwrite changes.
  await upload(earlier);
  const q=await p.context().newPage();
  await q.goto(origin+'#exam/memory');
  await q.locator('[data-note=defense-memory]').fill('New tab');
  await p.locator('#warning').waitFor();
  await action('replace');
  assert.match(await p.locator('#import-status').innerText(),/locked/);
  assert.equal(JSON.parse(await read()).notes['defense-memory'],'New tab');
  await q.close();
  await p.evaluate(k=>localStorage.setItem(k,JSON.stringify({version:'9.9.9'})),key);
  await p.reload();
  await p.locator('#warning').waitFor();
  await upload(saved);
  assert.match(await p.locator('#import-status').innerText(),/locked/);
  assert.equal(await read(),JSON.stringify({version:'9.9.9'}));
  assert.equal(await p.evaluate(k=>localStorage.getItem(k),field),'untouched');
  assert.deepEqual(errors,[]);
  console.log(engine,browser.version(),'passed offline exam migration, interrupted save, restore, unknown grading, transcript, stale tabs, protected future record and campaign isolation.');
} finally {
  await browser?.close();
  if(server.listening) server.close();
}
