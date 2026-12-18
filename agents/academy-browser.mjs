import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

// Run after the parent test has stopped its HTTP origin.
export async function verifyAcademy({p,audit,go,mobile,el,click,act}) {
 const key='mind-atlas-study-v1';
 const state=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
 const current=await state();
 const {checks,recalls,...legacy}=current;
 legacy.schema=1;legacy.version='1.0.0';
 await p.evaluate(([k,v])=>localStorage.setItem(k,JSON.stringify(v)),[key,legacy]);
 await p.reload();await go('course/memory');await audit('memory');
 await click('.hero .primary');
 await el("[data-note=predict-savings]").waitFor();
 assert.equal(await el('h1').textContent(),'What survives forgetting?');
 await el('textarea').fill('Can still relearn faster');
 assert.equal((await state()).schema,2);
 assert.deepEqual((await state()).exams,current.exams);
 await act('record');await el('[data-param=person]').selectOption('1');await act('record');
 assert.match(await el('#plot').innerText(),/Ebbinghaus/);
 await el('[data-param=mode]').selectOption('0');
 await el('[data-param=half]').waitFor();
 await click('#plot summary');await audit('manual retention');
 if(!mobile) {
   for(const action of ['figure','csv-'+((await state()).runs.length-1)]) {
     const d=p.waitForEvent('download');await act(action);
     const value=await readFile(await (await d).path(),'utf8');
     assert.match(value,action==='figure'?/xmlns=.*svg/:/series_0_Dros_1_Ebbinghaus/);
   }
 }
 for(const k of ['decay','fit','plasticity','transfer']) {
   await go('unit/'+k);await audit('lesson '+k);
   assert(!/undefined|NaN/.test(await el('main').innerText()));
 }
 await go('code/update');
 await el('#editor').fill('function solve(){return [typeof document, typeof localStorage, typeof window]}');
 await act('run-code');await p.waitForFunction(()=>document.querySelector('#output').textContent.includes('undefined'));
 assert.match(await el('#output').innerText(),/"undefined","undefined","undefined"/);
 for(const k of ['savings','decay','amplitude','update','contrast']) {
   await go('code/'+k);await el('#editor').fill(await p.evaluate(k=>StudyExercises[k][3],k));
   await act('run-code');await p.waitForFunction(()=>document.querySelector('#output').textContent.includes('passed'));
   assert(!/failed/.test(await el('#output').innerText()));
 }
 await click('details:has([data-action=custom]) summary');
 await el('[data-note=args-contrast]').fill('[[1,1],[0,1]]');await act('custom');
 await el('[data-action=cell]').waitFor();
 assert.match(await el('#custom-result').textContent(),/0.5/);
 await el('[data-note=args-contrast]').fill('[{}]');await act('custom');
 assert.match(await el('#custom-result').textContent(),/numeric/);
 await go('exam/memory');
 for(const [i,x] of ['130','12','3','.3','-.1'].entries()) await p.locator('#exam input').nth(i).fill(x);
 await click('#exam button');assert.match(await el('#exam-result').innerText(),/5 \/ 5/);
 for(const route of ['guide','atlas/savings','history','seminar/memory','assessment','check/savings','builder/fit','recall']) {
   await go(route);await audit(route);
 }
 await go('guide');await el('[data-note=focus]').selectOption('memory');await el('[data-note=goal]').selectOption('model');
 await act('plan-session');await el('a[href="#code/savings"]').waitFor();
 await go('atlas/savings');await click('.orbit a');assert.match(p.url(),/#atlas\//);
 await go('history');await click('summary');await el('textarea:visible').fill('Shared note');
 await go('seminar/memory');await el('textarea').fill('An argument <a>');await p.reload();
 assert.equal(await el('textarea').inputValue(),'An argument <a>');
 await go('check/savings');
 const submit=async (answer,confidence)=>{
   await el('[name=answer]').fill(answer);await el('[name=confidence]').fill(confidence);await click('#diagnostic button');
 };
 await el('[data-note=explain-savings]').fill('My first explanation');
 await submit('.7','90');assert.equal(await el('[data-note=explain-savings]').inputValue(),'');
 assert.equal((await state()).checks[0].explanation,'My first explanation');assert.match(await el('#feedback').innerText(),/fraction of time still needed/);
 await go('assessment');assert.match(await el('main').innerText(),/0.810/);
 const now=await p.evaluate(()=>Date.now());
 await p.clock.setFixedTime(now+8*86400000);
 await go('check/savings');await click('#tutor summary');await click('#tutor summary');await p.reload();
 await submit('.6','65');assert.equal((await state()).checks.at(-1).helped,true);
 await go('builder/fit');await el('#variable').selectOption('hold');await el('[name=second]').fill('5');
 const a=await p.evaluate(()=>Builder.read(document.querySelector('#assignment')));
 const setFile=async(selector,obj)=>el(selector).setInputFiles({name:'test.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(obj))});
 if(!mobile) {
   const d=p.waitForEvent('download');await act('assignment-file');
   assert.deepEqual(JSON.parse(await readFile(await (await d).path(),'utf8')),a);
 }
 await setFile('#assignment-load',{...a,code:'untrusted'});await p.waitForFunction(()=>document.querySelector('#load-status').textContent.includes('Invalid'));
 await setFile('#assignment-load',{...a,prompt:'</textarea><img src=x>'});await p.waitForFunction(()=>document.querySelector('#load-status').textContent.includes('Loaded'));
 assert.equal(await p.locator('main img').count(),0);
 await el('#assignment [name=prediction]').fill('Prediction');await click('#assignment .primary');await el('#paired h2').waitFor();
 assert.deepEqual((await state()).runs.slice(-2).map(r=>r.params.hold),[7,5]);
 await go('recall');await el('[name=prediction]').fill('Expect a one item difference');await click('#recall-plan button');
 for(let i=0;i<24;i++){
   if(i===16) await p.reload();
   if(await p.locator('#response').count()) await el('#response').fill('ignored');
   await click('#recall-step button');
 }
 await act('resume-recall');assert.equal(await p.locator('#response').count(),0);
 await p.clock.setFixedTime(now+8*86400000+61000);
 await act('resume-recall');
 for(let i=0;i<12;i++) {await el('#response').fill('ignored');await click('#recall-step button');}
 await audit('recall results');
 assert.match(await el('main').innerText(),/924 of 924/);
 const saved=await state();assert(!JSON.stringify(saved.recalls).includes('ignored'));
 if(!mobile) {
   const d=p.waitForEvent('download');await act('recallcsv-0');
   assert.equal((await readFile(await (await d).path(),'utf8')).split('\n').length,13);
 }
 await go('notebook');
 for(const value of [legacy,saved]) {
   await setFile('#import',value);await act('replace');await p.reload();
   assert.equal((await state()).schema,2);assert.deepEqual((await state()).exams,value.exams);
 }
 assert.deepEqual(await state(),saved);
 await p.setViewportSize({width:320,height:700});
 for(const route of ['guide','atlas/decay','course/memory','lab/retention','lab/replay','builder','assessment','check/fit','recall']) {
   await go(route);
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),route+' overflow at 320');
 }
 console.log('Academy passed migration, memory lessons, code isolation smoke check, exam, calibration, assignment exchange, recall, restore and 320px layout offline');
}
