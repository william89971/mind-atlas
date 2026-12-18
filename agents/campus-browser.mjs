import assert from 'node:assert/strict';
export async function campus({p,el,go,act,click,mobile,audit}){
  const state=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('mind-atlas-study-v1')));
  await p.setViewportSize(mobile?{width:375,height:795}:{width:1260,height:850});
  await go('campus');await audit('campus');assert.equal(await p.locator('.schools section').count(),6);
  await go('program');await audit('program');
  await el('[name=program]').selectOption('berkeley');
  await el('#curriculum [name=focus]').selectOption('neuralmath');
  await el('[value=decisions][type=checkbox]').check();
  await click('#curriculum button');await p.reload();
  assert.equal((await state()).notes['track-decisions'],'yes');
  await go('today');await act('time-5');assert.equal(await p.locator('.agenda').count(),1);
  await act('time-120');assert.equal(await p.locator('.agenda').count(),5);
  await go('coverage');await audit('coverage');
  await go('challenge');await audit('mixed exam');
  assert.equal(await p.locator('#mix details').count(),0);
  for(const section of await p.locator('[data-task]').all()){
    const y=await section.evaluate(e=>{const id=e.dataset.task,r=JSON.parse(localStorage.getItem('mind-atlas-study-v1'));return Assessment.item(id,r.checks.filter(x=>x.id===id).length)[1];});
    await section.locator('[name=answer]').fill(String(y));await section.locator('[name=confidence]').fill('75');
  }
  await click('#mix button');assert.match(await el('#mixresult').innerText(),/4 \/ 4/);
  await go('profile/relax');await audit('evidence dimensions');
  await go('unit/treecount');await el('[data-param=words]').focus();await p.keyboard.press('Home');for(let j=0;j<3;j++)await p.keyboard.press('ArrowRight');await el('#parse-index').focus();await p.keyboard.press('End');
  assert.equal(await el('#rank').innerText(),'14');
  assert.match(await el('#parsed p').textContent(),/w w/);
  await go('contribute');await audit('contributor page');
  await go('bench');await audit('bench'); await click('#contrast button');
  assert.match(await el('#bench-error').innerText(),/prediction/);
  await el('[name=variable]').selectOption('drift');
  await el('#contrast textarea').fill('Direction <prediction>');await click('#contrast button');
  const a=await el('#bench-out').innerText();assert.match(a,/McNemar/);await audit('trial results');
  await p.reload();await click('#bench-log button');assert.equal(await el('#bench-out').innerText(),a);
  await el('#contrast [name=metric]').selectOption('time');await click('#contrast button');assert(!/McNemar/.test(await el('#bench-out').innerText()));
  for(const lang of ['python','js']){
    await go('compute/'+lang);
    await act('execute-2');await el('#cellout2 svg').waitFor();assert.match(await el('#cellout2').innerText(),/0\.43996953/);
    await audit('computation '+lang);
    await el('.script').fill(lang==='python'?'print(4*7)':'print(4*7)');await act('execute-0');
    await p.waitForFunction(()=>document.querySelector('#cellout0').textContent.includes('28'));
    await p.reload();assert.match(await el('#runlog').textContent(),/28/);
    await el('.script').fill(lang==='python'?'while True: pass':'while(true){}');await act('execute-0');await p.waitForTimeout(150);await act('halt');assert.match(await el('#cellout0').innerText(),/stopped/);
    await click('details:has([data-action=factory]) summary');await act('factory');
    assert.match(await el('.script').inputValue(),/tau/);
  }
  if(!mobile){
    const exported=async selector=>{
      const pending=p.waitForEvent('download'); await click(selector);
      const fs=await import('node:fs/promises');return fs.readFile(await (await pending).path(),'utf8');
    };
    await go('coverage');const g=JSON.parse(await exported('[data-action=graph-export]'));assert(g.lessons.length>=68);
    await go('bench');await click('#bench-log button');
    assert.equal((await exported('[data-action^=trials-]')).trim().split('\n').length,101);
    assert.equal(JSON.parse(await exported('[data-action^=specification-]')).variable,'drift');
    await go('compute');assert.equal(JSON.parse(await exported('[data-action=document]')).cells.length,3);
  }
  await go('notebook');
  const store=await state();
  await el('#import').setInputFiles({name:'study.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(store))});
  await act('replace');await p.reload();assert.deepEqual(await state(),store);
  await p.setViewportSize({width:320,height:700});
  for(const route of ['campus','coverage','challenge','profile/paired','bench','program','compute','course/collective','unit/stability','unit/paired','unit/treecount','unit/independence']){
    await go(route);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),route);
  }
  console.log('Campus offline passed program, mixed exam, coverage, paired runs and replay, MicroPython & JS, interruption, history, import and narrow layout.');
}
