(() => {
  const pairs=[['river','hat'],['lamp','apple'],['pencil','tree'],['drum','cloud'],['owl','button'],['garden','shoe'],
    ['bell','paper'],['star','bread'],['clock','leaf'],['moon','spoon'],['gate','chair'],['brush','stone']];
  const indices=pairs.map((_,i)=>i);
  function schedule(seed) {
    const random=StudyModels.random(seed);
    function shuffle() {
      const a=indices.slice();
      for(let i=a.length-1;i>0;i--) {
        const j=Math.floor(random()*(i+1));
        [a[i],a[j]]=[a[j],a[i]];
      }
      return a;
    }
    return {study:shuffle(),practice:shuffle(),test:shuffle(),retrieve:shuffle().slice(0,6)};
  }
  // Each subset of six items appears exactly once. A two-sided test includes ties.
  function randomization(scores,assigned) {
    const total=scores.reduce((a,b)=>a+b,0);
    const first=assigned.reduce((s,i)=>s+scores[i],0);
    const distance=Math.abs(2*first-total);
    let extreme=0,count=0;
    const histogram=Array(13).fill(0);
    function enumerate(i,left,hits) {
      if(!left) {
        count++;
        histogram[6+2*hits-total]++;
        if(Math.abs(2*hits-total)>=distance) extreme++;
        return;
      }
      for(let j=i;j<=scores.length-left;j++) enumerate(j+1,left-1,hits+scores[j]);
    }
    enumerate(0,6,0);
    return {first,second:total-first,effect:(2*first-total)/6,p:extreme/count,extreme,count,histogram};
  }
  function valid(r,exact,time,str) {
    return exact(r,'at seed prediction delay studied practice start scores end')&&time(r.at)&&Number.isInteger(r.seed)&&r.seed>0&&r.seed<2**32&&
      [0,60,86400].includes(r.delay)&&str(r.prediction)&&r.prediction.trim().length>0&&Number.isInteger(r.studied)&&r.studied>=0&&r.studied<=12&&
      [r.practice,r.scores].every(a=>Array.isArray(a)&&a.length<=12)&&(!r.practice.length||r.studied===12)&&
      r.practice.every((x,j)=>schedule(r.seed).retrieve.includes(schedule(r.seed).practice[j])?[0,1].includes(x):x===null)&&
      (r.practice.length===12?time(r.start)&&r.start>=r.at:r.start===null)&&
      (!r.scores.length||r.start!==null)&&r.scores.every(x=>[0,1].includes(x))&&
      (r.scores.length===12?time(r.end)&&r.end>=r.start+1000*r.delay:r.end===null);
  }
  const score=(value,i)=>Number(value.trim().toLowerCase()===pairs[i][1]);
  function stage(r,now=Date.now()) {
    if(r.studied<12) return 'study';
    if(r.practice.length<12) return 'practice';
    if(now<r.start+1000*r.delay&&!r.scores.length) return 'wait';
    return r.scores.length<12?'test':'done';
  }
  function trial(r,now) {
    const phase=stage(r,now),plan=schedule(r.seed);
    const j=phase==='study'?r.studied:phase==='practice'?r.practice.length:r.scores.length;
    const i=plan[phase]?.[j];
    return {phase,j,i,input:phase==='test'||(phase==='practice'&&plan.retrieve.includes(i))};
  }
  function advance(r,value,now=Date.now()) {
    const {phase,i,input}=trial(r,now);
    if(phase==='study') r.studied++;
    if(phase==='practice') {
      r.practice.push(input?score(value,i):null);
      if(r.practice.length===12) r.start=now;
    }
    if(phase==='test') {
      r.scores.push(score(value,i));
      if(r.scores.length===12) r.end=now;
    }
  }
  function analyze(r) {
    const plan=schedule(r.seed);
    const rows=pairs.map(([cue,target],i)=>[cue,target,plan.retrieve.includes(i)?'retrieve':'read',plan.study.indexOf(i)+1,plan.practice.indexOf(i)+1,
      r.practice[plan.practice.indexOf(i)]??'',plan.test.indexOf(i)+1,r.scores[plan.test.indexOf(i)]]);
    return {...randomization(rows.map(row=>row[7]),plan.retrieve),rows};
  }
  function csv(r) {
    const {rows}=analyze(r);
    return ['seed,min_delay_s,practice_end_ms,end_ms,cue,target,condition,study_order,practice_order,practice_correct,test_order,correct',
      ...rows.map(row=>[r.seed,r.delay,r.start,r.end,...row].join(','))].join('\n');
  }
  function render(records,{title,link,button,box,esc,date,field,details}) {
    const r=records.at(-1);
    const phase=r&&stage(r);
    let content='';
    if(!r||phase==='done') {
      content=box(records.length?'Repeat with the same items':'Design your comparison',
        '<p>Study twelve English word pairs at your own pace. Six cues will prompt retrieval without feedback. For the other six, read the pair again. After the delay, produce every target from its cue. Spelling counts, capitalization and surrounding spaces do not. Leave an answer blank to score a miss.</p>'+
        '<p>Keep a similar pace across trials. Use only your own responses, avoid outside aids and close other tabs. Only scores, order, timing and your plan stay on this device. No raw responses are stored. Repeated sessions reuse the same words.</p>'+
        '<form id="recall-plan"><label>Prediction, rival and a meaningful difference in recall<textarea name="prediction" required maxlength="2000"></textarea></label>'+
        '<label>Minimum wait after practice<select name="delay"><option value="60">1 minute</option><option value="86400">24 hours</option><option value="0">Immediate · walkthrough</option></select></label>'+
        '<button class="btn primary">Assign items and begin</button></form>');
    } else if(phase==='wait') {
      content=box('Return for the final test','<p>Practice complete. Come back at or after '+date(r.start+r.delay*1000)+'. Avoid reviewing the pairs. Your place is saved.</p>'+
        button('resume-recall','Check time and resume')+' '+link('course/signal','Study another subject →'));
    } else {
      const {i,j,input}=trial(r);
      const [cue,target]=pairs[i];
      content=box(({study:'01 · Study',practice:'02 · Practice',test:'03 · Final test'})[phase]+' · '+(j+1)+' of 12',
        '<form id="recall-step" autocomplete="off">'+(input?'<label>Recall the target for <b>'+cue+'</b><input id="response" name="response" spellcheck="false" autocapitalize="off" autocorrect="off" autocomplete="off" maxlength="60"></label><p>Leave blank if unknown.</p>':
        '<p>'+(phase==='study'?'Learn this pair':'Read the pair again')+'</p><div class="pair">'+cue+' → '+target+'</div>')+
        '<button class="btn primary">'+(input?'Submit answer':'Next pair')+'</button></form>');
    }
    const previous=records.map((v,i)=>({v,i})).filter(({v})=>v.end!==null).reverse().map(({v,i})=>{
      const a=analyze(v);
      return box('Results · session '+(i+1),'<p>'+esc(v.prediction)+'</p><p>Minimum wait '+v.delay+' s · practice end to final submission '+((v.end-v.start)/1000).toFixed(1)+' s, including test time · seed '+v.seed+'</p>'+
        '<strong class="readout">Retrieval '+a.first+'/6 · rereading '+a.second+'/6 · difference '+a.effect.toFixed(3)+'</strong>'+
        '<p>Under a sharp null of no effect on any item and no spillover, '+a.extreme+' of '+a.count+' allocations are at least this extreme in either direction. Exact p = '+a.p.toFixed(4)+'. This is conditional on these item scores. The design is small and the possible differences are coarse.</p>'+
        details('Inspect every item',Retention.table(['Cue','Target','Practice','Study #','Practice #','Correct','Test #','Final'],a.rows))+
        details('Reconstruct the null distribution',Retention.table(['Difference in correct counts','Assignments'],a.histogram.map((n,j)=>[j-6,n])))+
        '<p>Consider cue familiarity, unequal study time, order and interference. This single-learner exercise cannot support population conclusions.</p>'+
        field('recall-'+i,'What did you learn? State an alternative explanation and the design of a replication.')+
        '<div class="actions">'+button('recallcsv-'+i,'Download trial CSV')+link('seminar/transfer','Defend a claim →')+'</div>');
    }).join('');
    return '<div class="prose">'+link('unit/transfer','← Research defense')+
      title('Personal experiment','Test or reread?','A self-paced teaching adaptation. It changes the materials and procedure of the published prose studies. No diagnosis or participant research.')+
      (phase==='done'?previous+content:content+previous)+link('paper/testing','Compare with the source study →')+'</div>';
  }
  globalThis.Recall={schedule,randomization,valid,stage,trial,advance,analyze,csv,render};
})();
