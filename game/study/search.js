// A local, single-observer exercise inspired by prevalence studies. No data transmission.
(() => {
  const shuffle=(a,rng)=>{
    for(let i=a.length-1;i>0;i--) {
      const j=Math.floor(rng()*(i+1));
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  };
  function trials({size,n,rare,seed}) {
    const rng=StudyModels.random(seed);
    return shuffle([rare,50],rng).flatMap((rate,block)=>{
      const targets=shuffle(Array.from({length:n},(_,i)=>i<n*rate/100),rng);
      return targets.map(present=>({
        block:block+1,rate,target:present?Math.floor(rng()*size):-1,
        rotation:Array.from({length:size},()=>Math.floor(rng()*4)*90)
      }));
    });
  }
  function validate(r) {
    return r && Object.keys(r).sort().join(',')==='answers,at,n,prediction,rare,seed,size'&&
      Number.isSafeInteger(r.at)&&r.at>0&&r.at<8640000000000000&&[12,24,36].includes(r.size)&&[10,20,40].includes(r.n)&&
      [10,20,30].includes(r.rare)&&Number.isInteger(r.seed)&&r.seed>0&&r.seed<=4294967295&&
      typeof r.prediction==='string'&&r.prediction.length<=16000&&Array.isArray(r.answers)&&r.answers.length<=r.n*2&&r.answers.every(x=>x===0||x===1);
  }
  function results(r) {
    const draws=trials(r);
    return [1,2].map(block=>{
      const rows=draws.map((t,i)=>[t,r.answers[i]]).filter(([t])=>t.block===block);
      return {block,rate:rows[0][0].rate,...StudyModels.confusion(rows.map(([t,a])=>[Number(t.target>=0),a]),.5)};
    });
  }
  function csv(r) {
    return 'seed,trial,block,prevalence_percent,array_size,target_position_zero_based,signal,yes,rotation_degrees\n'+
      trials(r).map((t,i)=>[r.seed,i+1,t.block,t.rate,r.size,t.target,Number(t.target>=0),r.answers[i],t.rotation.join(' ')].join(',')).join('\n');
  }
  function render(records,buttons,esc) {
    const prev=records.at(-1), active=prev&&prev.answers.length<2*prev.n;
    const select=(k,label,opts)=>'<label>'+label+'<select name="'+k+'">'+opts.map(x=>'<option>'+x+'</option>').join('')+'</select></label>';
    const config='<form id="configure"><div class="controls">'+select('n','Trials per block',[20,40,10])+select('size','Letters per trial',[24,12,36])+select('rare','Rare block prevalence (%)',[10,20,30])+
      '</div><label>Predict how rarity might affect misses and false alarms<textarea name="prediction" required maxlength="1600"></textarea></label><button class="btn primary">Start on this device</button></form>';
    return '<a href="#paper/wolfe">← Source guide</a><div class="prose"><header class="intro"><span class="eyebrow">Optional · single observer</span><h1>Find the T</h1>'+
      '<p>Is there a T among the rotated Ls? Compare a lower-prevalence block with a 50% block. The order and locations are randomized. Take your time. Use Y for present or N for absent, or tap below.</p></header>'+
      '<section class="block"><p>This visual exercise records only your local choices and settings. You can leave at any time and resume later. No names or reaction times. For a nonvisual alternative, use the <a href="#lab/detect">signal lab and tables</a>.</p>'+
      (active?'<div id="round"></div>':config)+'</section><div id="search-records">'+
      records.map((r,i)=>r.answers.length!==2*r.n?'':'<section class="block"><h2>Session '+(i+1)+'</h2><p>'+esc(r.prediction)+'</p>'+
        results(r).map(s=>'<h3>Block '+s.block+' · '+s.rate+'% present</h3>'+StudyFigures.counts(s)).join('')+
        '<p>Compare 1 − H across blocks and inspect F. The intervals assume independent trials and are descriptive here. Few targets, fatigue, practice, a fixed target count and one observer limit inference. A miss alone cannot identify a mechanism.</p>'+
        buttons('searchcsv-'+i,'Download trials')+'</section>').reverse().join('')+
      '</div><p class="caveat">Conceptual adaptation of Wolfe et al. (2005). These stimuli, proportions and instructions differ from the published experiment. A short self-test cannot replicate or refute a population effect.</p></div>';
  }
  function round(r) {
    const i=r.answers.length;
    const t=trials(r)[i];
    const letters=t.rotation.map((angle,j)=>'<svg aria-hidden="true" viewBox="0 0 36 36"><path transform="rotate('+angle+' 18 18)" stroke="currentColor" stroke-width="4" fill="none" d="'+(j===t.target?'M7 7H29M18 7V29':'M8 7V29H30')+'"/></svg>').join('');
    return '<p role="status">Block '+t.block+' of 2 · Trial '+(i%r.n+1)+' of '+r.n+'</p><div class="letters" role="img" aria-label="Letter array for visual search">'+letters+'</div>'+
      '<div class="actions"><button class="btn" data-action="yes">Yes · T present</button><button class="btn" data-action="no">No · absent</button></div>';
  }
  globalThis.SearchStudy={trials,validate,results,csv,render,round};
})();
