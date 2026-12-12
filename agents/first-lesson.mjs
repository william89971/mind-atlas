import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {chromium,webkit,devices} from 'playwright';
const url=pathToFileURL(resolve('experiments/first-lesson.html')).href;
const key='mind-atlas.first-lesson.v1', week=7*86400000;
const mode=process.argv[2];
const browser=await (mode==='webkit'?webkit:chromium).launch({});
const cases=[
 ['predict-recall','mark-part','cover','8',true],
 ['predict-read','mark-yes','reread','3',false],
 ['predict-read','mark-no','finish','',false],
 ['predict-recall','mark-yes','cover','Drawer 8',true],
];
try{
 for(const [pick,rating,method,answer,correct] of cases){
  const ctx=await browser.newContext(mode==='webkit'?devices['iPhone 13']:{viewport:{width:320,height:568}});
  const page=await ctx.newPage();
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  page.setDefaultTimeout(4000);
  await ctx.setOffline(true);
  await page.clock.setFixedTime(new Date('2026-12-11T20:00:00Z'));
  if(method==='finish')await page.addInitScript(()=>document.addEventListener('DOMContentLoaded',()=>{document.documentElement.style.fontSize='200%'}));
  await page.goto(url);
  const action=a=>page.locator('[data-action="'+a+'"]').click();
  const checkStage=async expected=>{
   const stage=await page.locator('main[data-stage]').getAttribute('data-stage');
   assert.equal(stage,expected);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,stage+' overflow');
  };
  const read=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
  await checkStage('prediction');
  assert.equal(await page.getByRole('button').count(),2);
  await action(pick);await checkStage('evidence');
  assert.deepEqual(await page.locator('tbody td').allTextContents(),['83%','40%','71%','61%']);
  await page.locator('summary').click();assert.match(await page.locator('details').innerText(),/no feedback/i);
  await page.reload();await checkStage('evidence');
  const first=(await read()).prediction;assert.equal(first,pick.slice(8));
  await action('apply');await checkStage('apply');
  await page.locator('#application').fill('   ');await action('commit');await checkStage('apply');
  const entry=method==='reread'?'nonsense': 'Try the checklist from memory, then look for <missing steps>.';
  await page.locator('#application').fill(entry);
  await page.reload(); assert.equal(await page.locator('#application').inputValue(),entry);
  await action('commit');await checkStage('selfcheck');
  await page.reload();assert.equal(await page.locator('blockquote').innerText(),entry);
  await action(rating);await checkStage('waiting');
  const {committedAt}=await read();
  await page.clock.setFixedTime(committedAt+week-1000);await page.reload();await checkStage('waiting');
  await page.clock.setFixedTime(committedAt+week);await page.reload();await checkStage('followup');
  assert.doesNotMatch(await page.locator('main').innerText(),/retrieval|recall practice|self.test|memory lesson/i);
  await action('card-read');await checkStage('practice');
  await action(method);await page.reload();
  if(method==='cover'){
   await checkStage('covered');
   if(answer==='8'){
    await page.locator('#practice-answer').fill('3');await action('check-practice');
   }else await action('check-practice-unknown');
   await checkStage('checked');await action('finish-practice');
  }
  if(method==='reread'){await checkStage('rereading');await action('finish-practice');}
  await checkStage('answer');
  await page.locator('#first-answer').fill('9'); await page.reload();
  assert.equal(await page.locator('#first-answer').inputValue(),'9');
  await page.locator('#first-answer').fill('   ');await action('submit-answer');await checkStage('answer');
  if(answer){await page.locator('#first-answer').fill(answer);await action('submit-answer');}
  else await action('submit-answer-unknown');
  await checkStage('done');
  assert.match(await page.locator('h1').innerText(),correct?/right drawer/i:/check the drawer/i);
  const saved=await read();
  assert.equal(saved.answer,answer);assert.equal(saved.method,method);assert.equal(saved.application,entry);
  assert.equal(saved.prediction,first);assert.equal(saved.rating,rating.slice(5));
  await page.reload();await checkStage('done');
  assert.deepEqual(await read(),saved);assert.deepEqual(errors,[]);
  await ctx.close();
 }
 for(const damage of ['denied','broken-json','invalid-contents']){
  const page=await browser.newPage();
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  if(damage==='denied')await page.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new Error('Unavailable')}}));
  else await page.addInitScript(([k,value])=>localStorage.setItem(k,value),[key,damage==='broken-json'?'[':'{"prediction":"outdated"}']);
  await page.goto(url);
  await page.locator('[data-action=predict-read]').click({timeout:3500});
  assert.equal(await page.locator('[data-stage=evidence]').count(),1);
  assert.deepEqual(errors,[]);
  await page.close();
 }
 console.log(mode+': 4 complete offline journeys, 3 save failure modes, 7-day boundary, both predictions, all self-checks and strategies, first-answer scoring and persistence passed.');
} finally {await browser.close();}
