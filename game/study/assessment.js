// Item contract: problem, target, diagnostic distractor, interpretation, worked reasoning.
// Changes to the generators require a new bank identifier to preserve historical scores.
(() => {
  const bank={
    rates:(x,b)=>['A '+(b?'bird census':'transcription service')+' flags '+x+' of 20 real targets and 4 of 80 distractors. Find the hit rate.',x/20,x/(x+4),'You may have conditioned on flags instead of targets.','Keep the 20 true targets, including misses. Divide '+x+' by 20.'],
    criterion:(x,b)=>['A '+(b?'taster':'listener')+' has z(hit) = '+x/10+' and z(false alarm) = −0.4. Find d′.',(x+4)/10,(x-4)/10,'Subtracting a negative moves right on the number line.','The separation is '+x/10+' minus negative .4. Criterion would use a sum.'],
    sampling:(x,b)=>['An independent '+(b?'survey':'trial')+' mean has standard error '+x+'. Quadruple the sample size at fixed variance. Find the new SE.',x/2,x/4,'Variance and standard error scale differently.','Use the square root of the size multiplier. Divide '+x+' by √4.'],
    bayes:(x,b)=>['A '+(b?'spam filter':'scanner')+' detects '+x+' of 20 targets and falsely flags 5 other cases. What fraction of flags are true targets?',x/(x+5),x/20,'A hit rate conditions on the actual targets. Reverse the condition here.','Group all flags. Divide '+x+' by '+(x+5)+'.'],
    learning:(x,b)=>['A logistic '+(b?'sound':'image')+' classifier predicts .5 for a positive example. Feature '+x+', rate .1 and weight 0. Find the updated weight.',x/20,.05,'Did you update the bias instead of the weight?','Multiply the error .5 by the rate .1 and feature '+x+'. Add to zero.'],
    inquiry:(x,b)=>['A group of '+(b?'judges':'forecasters')+' has variance '+x+'. Each moves halfway toward the mean. Find the new variance.',x/4,x/2,'Variance squares the deviations.','The mean stays put. Deviations halve, so multiply '+x+' by .25.'],
    savings:(x,b)=>['A '+(b?'dancer relearns steps':'learner relearns a route')+' in '+x+' minutes after an initial 20. Find the savings fraction.',1-x/20,x/20,'That is the fraction of time still needed.','Subtract '+x+' from 20 before dividing by 20.'],
    decay:(x,b)=>['A '+(b?'chemical tracer':'memory trace')+' starts at '+x+' units with a half-life of 3 hours. Find the amount after 9 hours.',x/8,x/2,'One half-life is only three hours.','Nine divided by three is three. Halve '+x+' three times.'],
    fit:(x,b)=>['Two '+(b?'forecast':'model')+' residuals are +'+x+' and −'+x+'. Compute the root mean squared error.',x,0,'A mean signed error can hide symmetric misses.','Square both, average, then take the positive square root.'],
    plasticity:(x,b)=>['A '+(b?'robot':'learner')+' predicts '+x/20+'. Target zero, rate .2. What is the new prediction?',x/25,x/100,'Distinguish the amount removed from the amount remaining.','A fifth of the old prediction is removed. Keep four fifths of '+x/20+'.'],
    transfer:(x,b)=>['A randomized '+(b?'translation':'retrieval')+' exercise has '+x+' correct out of 20 in treatment and 3 out of 10 in control. Find treatment proportion minus control proportion.',x/20-.3,(x-3)/20,'The groups have different denominators.','Divide within each group first. Subtract .3 from '+x/20+'.']
  };
  function item(id,index) {
    return bank[id](7+(index*5+id.length)%11,index%2===1);
  }
  const correct=r=>Math.abs(r.answer-item(r.id,r.index)[1])<.00051;
  const week=7*86400000;
  function record(data,id,now=Date.now()) {
    const attempts=data.checks.filter(r=>r.id===id),last=attempts.at(-1);
    const due=last?last.at+week:null;
    const seen=new Set(), errors=[];
    let repeat=false, ambiguous=false;
    for(const r of attempts) {
      const [q,y,d]=item(id,r.index);
      repeat=seen.has(q);
      ambiguous=Math.abs(y-d)<.00102;
      if(!repeat&&!ambiguous&&!correct(r)&&Math.abs(d-r.answer)<.00051) errors.push(r);
      seen.add(q);
    }
    const delayed=!!last&&correct(last)&&!repeat&&!ambiguous&&!last.helped&&attempts.length>1&&last.at-attempts.at(-2).at>=week;
    return {attempts,last,due,repeat,ambiguous,errors,ready:!!last&&now>=due,delayed,
      state:!last?'Unassessed':!correct(last)?'Revisit':last.helped?'Assisted calculation':repeat?'Repeated item':ambiguous?'Ambiguous item':delayed?'Delayed calculation passed':'Calculation passed'};
  }
  function priority(data,ordered,now=Date.now()) {
    const due=ordered.filter(u=>record(data,u.id,now).ready);
    const misses=ordered.filter(u=>{const r=record(data,u.id,now);return r.last&&(!correct(r.last)||r.last.helped);});
    const next=due[0]||misses[0]||ordered.find(u=>!record(data,u.id,now).last);
    if(!next) return null;
    const prerequisite=Campus.needs(next).find(k=>{const r=record(data,k,now);return !r.last||!correct(r.last)||r.last.helped||r.repeat||r.ambiguous;});
    return {next,prerequisite,due:!!due.length,miss:!due.length&&!!misses.length};
  }
  function validate(rows,exact,time,str) {
    const counts={};
    return Array.isArray(rows)&&rows.every(r=>{
      if(!exact(r,'id index at answer confidence helped explanation')||!str(r.explanation)||!Object.hasOwn(bank,r.id)||!time(r.at)||!Number.isFinite(r.answer)||
        !Number.isInteger(r.confidence)||r.confidence<0||r.confidence>100||typeof r.helped!=='boolean') return false;
      const i=counts[r.id]||0;
      counts[r.id]=i+1;
      return r.index===i;
    });
  }
  function calibration(rows) {
    if(!rows.length) return null;
    const mean=f=>rows.reduce((s,r)=>s+f(r),0)/rows.length;
    return {n:rows.length,confidence:mean(r=>r.confidence),accuracy:100*mean(r=>Number(correct(r))),brier:mean(r=>(r.confidence/100-Number(correct(r)))**2)};
  }
  function feedback(r) {
    const [,target,distractor,misconception,solution]=item(r.id,r.index);
    return (correct(r)?Math.abs(target-distractor)<.00102?'Correct number. Two methods coincide here. Try a fresh problem. ':'Correct. ':Math.abs(distractor-r.answer)<.00051?misconception+' ':'Check the quantities and units. ')+solution+' Target '+Number(target.toFixed(5))+'.';
  }
  globalThis.Assessment={bank,item,record,priority,validate,correct,calibration,feedback,week};
})();
