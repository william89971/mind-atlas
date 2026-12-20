// A private self-experiment. Form 1 stores the allocation, timing and exact scores, never typed answers.
(() => {
  const items=[
    ['arch','pear','fruit'],['coast','violin','instrument'],['path','robin','bird'],['tower','hammer','tool'],
    ['pocket','tulip','flower'],['island','copper','metal'],['feather','chess','game'],['bridge','jacket','clothing'],
    ['station','carrot','vegetable'],['flag','shark','fish'],['mirror','sofa','furniture'],['sunset','van','vehicle']
  ];
  const key='cue-study-v1',minute=60000;
  const validTime=t=>Number.isSafeInteger(t)&&t>0&&t<8640000000000000-86400000;
  const valid=r=>r&&r.version===1&&validTime(r.start)&&[minute,86400000].includes(r.delay)&&
    typeof r.prediction==='string'&&!!r.prediction.trim()&&r.prediction.length<=1200&&
    Number.isInteger(r.mask)&&r.mask>=0&&r.mask<64&&
    Array.isArray(r.order)&&r.order.length===12&&new Set(r.order).size===12&&r.order.every(i=>Number.isInteger(i)&&i>=0&&i<12)&&
    Array.isArray(r.study)&&r.study.length<=12&&r.study.every((t,i)=>validTime(t)&&t>=(r.study[i-1]??r.start))&&
    Array.isArray(r.test)&&r.test.length<=12&&r.test.every((s,i)=>r.study.length===12&&Array.isArray(s)&&s.length===2&&
      [0,1].includes(s[0])&&validTime(s[1])&&s[1]>=(r.test[i-1]?.[1]??r.study[11]+r.delay));
  const hinted=(i,mask)=>(i%2)===((mask>>Math.floor(i/2))&1);
  function analyze(r){
    if(!valid(r)||r.test.length!==12)throw Error('Incomplete cue study');
    const rows=items.map(([prompt,target,category],i)=>{
      const j=r.order.indexOf(i);
      return {block:1+Math.floor(i/2),prompt,target,category,studyOrder:i+1,testOrder:j+1,
        hint:hinted(i,r.mask),correct:r.test[j][0],studiedAt:r.study[i],answeredAt:r.test[j][1]};
    });
    const difference=mask=>rows.reduce((n,x,i)=>n+(hinted(i,mask)?1:-1)*x.correct,0);
    const gap=difference(r.mask);
    const distribution=Array.from({length:64},(_,mask)=>difference(mask));
    const extreme=distribution.filter(d=>Math.abs(d)>=Math.abs(gap)).length;
    const yes=rows.filter(row=>row.hint&&row.correct).length;
    return {rows,yes,no:yes-gap,effect:gap/6,extreme,p:extreme/64,distribution};
  }
  function randomBelow(n){
    const a=new Uint32Array(1),cut=Math.floor(2**32/n)*n;
    do{crypto.getRandomValues(a);}while(a[0]>=cut);
    return a[0]%n;
  }
  function create({text,esc,box,link,title,field,details,date,get,save,render,download}){
    function current(){
      if(!text(key))return null;
      try{
        const r=JSON.parse(text(key));
        if(valid(r))return r;
      }catch{}
      return false;
    }
    const action=(step,body,label)=>'<form data-cue="'+step+'">'+body+'<button class="btn primary">'+label+'</button><p role="alert"></p></form>';
    const p=s=>'<p>'+esc(s)+'</p>';
    function body(r){
      if(r===false)return p('The saved record has an unrecognized format. It has been preserved. Export a backup before recovery.');
      if(!r)return box('Commit a prediction',
        p('You will see twelve pairs of English words once. Study each pair before continuing. Later, every prompt returns in a shuffled order. Half have a category hint. Type the exact partner word or leave it blank for a miss. Capitalization and outer spaces do not count. You can stop by leaving this page and resume later.')+
        p('This is optional individual practice. Your browser saves your prediction, assignment, times and scores locally. It discards the typed responses. One run per notebook avoids passing off a practiced list as new. No one receives your data automatically.')+
        action('start','<label>Predict the change in the proportion correct. Give a mechanism and a rival.<textarea name="prediction" maxlength="1200" required data-note="cue-prediction" rows="4">'+esc(text('cue-prediction'))+'</textarea></label>'+
          '<label>Minimum delay after study<select name="delay"><option value="60000">One minute</option><option value="86400000">One day</option></select></label>','Start a private study'));
      if(r.study.length<12){
        const [cue,target]=items[r.study.length];
        return box('Study · '+(r.study.length+1)+' of 12',action('study',p(cue+' → '+target),'I have studied this pair'));
      }
      const due=r.study[11]+r.delay;
      if(Date.now()<due)return box('Wait until '+date(due),p('Do another activity without rehearsing. Returning later increases the observed interval.')+
        action('wait','','Check time')+link('schools','Study another subject →'));
      if(r.test.length<12){
        const i=r.order[r.test.length],[cue,,category]=items[i];
        return box('Recall · '+(r.test.length+1)+' of 12',action('test',p('Prompt · '+cue)+(hinted(i,r.mask)?p('Category · '+category):p('No category hint'))+
          '<label>Partner word or blank for a miss<input name="response" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="80"></label>','Record and continue'));
      }
      const a=analyze(r);
      return box('Your randomized comparison',p(r.prediction)+
        p('With a hint · '+a.yes+'/6. Without a hint · '+a.no+'/6. Difference · '+(a.effect*100).toFixed(1)+' percentage points.')+
        p('The first answer arrived '+Math.round((r.test[0][1]-r.study[11])/1000)+' seconds after the last study acknowledgment. This includes response time.')+
        p('Under the sharp null that no assignment would change any score, '+a.extreme+' of 64 allocations give an absolute gap at least as large. Two-sided randomization p = '+a.p+'. This is not the probability that the null is true.')+
        details('Reconstruct the result',a.rows.map(x=>p('Block '+x.block+' · '+x.prompt+' → '+x.target+' · '+(x.hint?x.category:'unhinted')+' · test position '+x.testOrder+' · '+(x.correct?'match':'miss'))).join(''))+
        action('export','','Export scores and design · JSON'))+
        box('Challenge the interpretation',p('Pair neighboring study positions. In each pair one fair coin assigned the hint, giving 2⁶ equally likely allocations. Holding the test order fixed, swap labels within each pair and recompute the gap. Ties count. With six favorable discordant pairs the most extreme two-sided result is 2/64. If every pair ties, all allocations give zero.')+
        p('A hint can improve guessing even without recovery of a memory. Prior hints may also affect later responses. With one person and one list, the units of randomization are item pairs. You have no estimate of variation across people.')+
        field('cue-interpretation','Explain the observed gap, interruptions, prior exposure, response dependence and a control for guessing.',5)+
        field('cue-next','Design a replication with new learners, counterbalanced lists and a prospective uncertainty rule.',4)+
        link('research/memory','Defend the generalization in the seminar →'));
    }
    function view(){
      return link('research/memory','← Memory seminar')+title('Private investigation  /  Cued recall','Does a hint restore access?',
        'Compare the same retrieval task with and without a category cue. A correct word could be a recovered association or a good guess.')+
        '<div class="prose">'+body(current())+'</div>';
    }
    function submit(form){
      const step=form.dataset.cue;
      if(!step)return false;
      const now=Date.now(),r=current(),f=form.elements;
      let next;
      if(step==='start'&&r===null){
        const order=items.map((_,i)=>i);
        for(let i=11;i>0;i--){const j=randomBelow(i+1);[order[i],order[j]]=[order[j],order[i]];}
        next={version:1,start:now,prediction:f.prediction.value.trim(),delay:Number(f.delay.value),mask:randomBelow(64),order,study:[],test:[]};
      }else if(r&&step==='study'&&r.study.length<12){
        r.study.push(now);next=r;
      }else if(r&&step==='test'&&r.study.length===12&&r.test.length<12){
        const target=items[r.order[r.test.length]][1];
        r.test.push([Number(f.response.value.trim().toLowerCase()===target),now]);next=r;
      }else if(r&&step==='export'&&r.test.length===12){
        download('cue-study-v1.json',JSON.stringify({design:r,analysis:analyze(r)},null,2),'application/json');
        return true;
      }else if(step==='wait'){render();return true;}
      if(!valid(next)){
        form.querySelector('[role=alert]').textContent='Check the forecast and device clock. The previous record remains saved.';return true;
      }
      get().notes[key]=JSON.stringify(next);
      save();render();
      return true;
    }
    return {view,submit};
  }
  globalThis.CueStudy={create,valid,analyze};
})();
