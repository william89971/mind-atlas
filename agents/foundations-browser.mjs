import assert from 'node:assert/strict';

// Same offline browser context as the legacy and 0.8.0 checks. No external service.
export async function foundations({p,el,act,audit,go,click,mobile}) {
  await p.setViewportSize(mobile?{width:390,height:844}:{width:1280,height:840});
  await p.evaluate(()=>localStorage.removeItem('mind-atlas-study-v1'));
  await p.reload();
  const saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('mind-atlas-study-v1')));
  await go('today');await audit('today');
  assert.match(await el('h1').innerText(),/mind at work/);
  for(const minutes of [15,30,60,90]) {
    await act('time-'+minutes);
    assert.equal((await saved()).notes.duration,String(minutes));
    assert.equal(await p.locator('.agenda').count(),[15,30,60,90].indexOf(minutes)+1);
  }
  await click('details:has(#goals) summary');
  for(const [k,v] of Object.entries({focus:'neuro',weekly:'5',level:'research',goal:'research'}))
    await el('#goals [name="'+k+'"]').selectOption(v);
  await click('#goals button');await p.reload();
  assert.match(await el('h1').innerText(),/resting cell/);
  assert.equal((await saved()).notes.weekly,'5');
  await click('.hero .primary');await el('[data-note=predict-ions]').waitFor();
  await el('[data-note=predict-ions]').fill('Less negative if outside rises.');
  await click('details:has([data-note=derive-ions-0]) summary');
  await el('[data-note=derive-ions-0]').fill('Zero driving force');
  await act('record');await el('[data-param=outside]').focus();await p.keyboard.press('ArrowRight');await act('record');
  await el('[data-note=reason-ions]').fill('A changed ratio shifts the reversal.');
  await el('#quiz input').fill('-61.5');await click('#quiz button');
  await go('today');assert.match(await el('h1').innerText(),/graded input/);
  await click('.agenda:nth-of-type(2)');await el('[data-note=predict-impulses]').waitFor();
  assert(await el('.experiment').evaluate(e=>Math.abs(e.getBoundingClientRect().top)<15));
  await go('catalog');await audit('catalog');
  await el('#catalog-search').fill('synaptic plasticity');
  assert(await p.locator('[data-topic=circuits]').isVisible());
  await el('#catalog-search').fill('no-term-like-this');assert.equal(await p.locator('.directory section:visible').count(),0);
  const {lessons,codes,paths}=await p.evaluate(()=>({lessons:Object.keys(Foundations.extensions),
    codes:Object.keys(StudyExercises).slice(11),paths:StudyProgram.courses.map(c=>c.id)}));
  for(const k of paths) {
    await go('course/'+k);
    assert(await p.locator('.node').count()>1);
  }
  const checked=new Set();
  for(const k of lessons) {
    await go('unit/'+k);
    await el('[data-note=predict-'+k+']').waitFor();
    const model=await p.evaluate(k=>Degree.unit(k).lab,k);
    assert(!/NaN|undefined|Infinity/.test(await el('#plot').innerText()),k);
    if(!checked.has(model)) {
      await el('[data-note=predict-'+k+']').fill('A new hypothesis');
      const param=el('[data-param]');
      await param.focus();
      await p.keyboard.press(await param.evaluate(e=>Number(e.value)===Number(e.max))?'ArrowLeft':'ArrowRight');
      await act('record');await el('#history .run').waitFor();
      await audit('foundation '+model);checked.add(model);
    }
  }
  for(const k of codes) {
    await go('code/'+k);
    await el('#editor').fill(await p.evaluate(k=>StudyExercises[k][3],k));
    await act('run-code');
    await p.waitForFunction(()=>!document.querySelector('#output').textContent.includes('Running'));
    assert.match(await el('#output').innerText(),/passed/);
    assert(!/failed/.test(await el('#output').innerText()),k);
  }
  for(const k of paths) {
    await go('practicum/'+k);
    await act('unseal-'+k);
    assert.match(await el('#case-message').innerText(),/reasoning/);
    await el('[data-note=caseplan-'+k+']').fill('Prior prediction <draft>');
    await act('unseal-'+k);
    await el('table').waitFor();
    await el('[data-note=attempt-'+k+']').fill('An explanation for '+k);
    await act('compare-'+k);
    await el('[data-note=revised-'+k+']').fill('I would change the comparison.');
    if(k==='language') {await p.reload();await audit('practicum');assert.match(await el('main').innerText(),/daks/);}
    assert.equal((await saved()).notes['answer-'+k],'An explanation for '+k);
  }
  await go('questions');await audit('research paths');await el('[data-note=synthesis-0]').fill('Synthesis A');
  for(const [k,answers] of [['evidence',['.6','0']],['mechanisms',['.2','.896']],['independent',['.15','.5625']]]) {
    await go('milestone/'+k);
    for(const [i,v] of answers.entries()) await el('[name=q'+i+']').fill(v);
    await click('#integrated button');assert.match(await el('#case-result').innerText(),/defense/);
    await el('#integrated textarea').fill('Independent reasoning '+k);
    await click('#integrated button');assert.match(await el('#case-result').innerText(),/2 \/ 2/);
    await audit('exam '+k);
  }
  await go('transcript');await p.reload();await audit('transcript');
  assert.equal(await p.locator('main details').count(),paths.length);
  assert.match(await el('main').innerText(),/Independent research defense/);
  const value=await saved();
  assert.equal(value.exams.length,3);assert.equal(value.notes['synthesis-0'],'Synthesis A');
  await go('notebook');
  await el('#import').setInputFiles({name:'study.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(value))});
  await act('replace');await p.reload();assert.deepEqual(await saved(),value);
  await p.setViewportSize({width:320,height:700});
  for(const route of ['today','transcript','catalog','practicum/computation','unit/structure','questions','milestone/evidence','unit/ions','code/spikes','catalog','course/intro']) {
    await go(route);
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),route);
  }
  console.log('Foundations offline passed',lessons.length,'new lessons,',checked.size,'distinct lab views,',codes.length,'new code tasks, goals, recommendations, search, cross-course exams and transcript restore.');
}
