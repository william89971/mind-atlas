(() => {
  const {labs,random}=StudyModels;
  const {table}=Retention;
  const n=x=>Number(x.toFixed(3));
  const sweep=(m,f)=>Array.from({length:m},(_,i)=>f(i));
  const svg=(alt,body)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 228" role="img" aria-label="'+alt+'"><rect width="440" height="228" fill="#111327" rx="14"/>'+body+'</svg>';
  const text=(x,y,t,color='#deddf6')=>'<text x="'+x+'" y="'+y+'" fill="'+color+'" text-anchor="middle" font-size="15">'+t+'</text>';
  const line=(x,y,a,b)=>'<path stroke="#696988" d="M'+x+' '+y+' L'+a+' '+b+'"/>';
  function trace(rows,min,max,caption) {
    const x=i=>50+354*i/(rows.length-1), y=v=>174-135*(v-min)/(max-min);
    return svg(caption,text(220,22,caption)+[min,(min+max)/2,max].map(v=>text(24,y(v)+5,n(v))+line(48,y(v),408,y(v))).join('')+
      [1,2].map(c=>'<polyline stroke="'+(c===1?'#81e2d7':'#c7acff')+'" stroke-dasharray="'+(c===1?'none':'6 5')+'" stroke-width="3" fill="none" points="'+rows.map((r,i)=>x(i)+','+y(r[c])).join(' ')+'"/>').join('')+
      [0,Math.floor(rows.length/2),rows.length-1].map(i=>text(x(i),203,rows[i][0])).join(''));
  }
  function add(key,title,pillar,ref,controls,limit,run,summary,headers,illustrate) {
    labs[key]={title,pillar,ref,controls,limit,run,summary,csv:headers.join(','),
      figure:(p,r)=>illustrate(p,r)+'<details><summary>Inspect the data</summary>'+table(headers,r.rows)+'</details>'};
  }
  const percent=(s,v)=>[s,0,100,5,v];
  add('membrane','A membrane at rest','Cellular neuroscience','rest',{
    outside:['External potassium · mM',2,20,1,4],inside:['Internal potassium · mM',80,160,10,140],
    leak:percent('Sodium share of conductance · %',15),initial:['Initial voltage · mV',-100,30,5,-45],tau:['Time constant · ms',2,25,1,10]},
    'Passive two-conductance approximation at about 37 °C. Eₖ = 61.5 log₁₀(outside / inside) mV for K⁺. Sodium reversal fixed at +60 mV. No voltage gates, pump dynamics or concentration changes.',
    p=>{
      const ek=61.5*Math.log10(p.outside/p.inside),v=ek+(60-ek)*p.leak/100;
      return {ek,v,rows:sweep(61,t=>[t,v+(p.initial-v)*Math.exp(-t/p.tau),v])};
    },r=>'K⁺ equilibrium '+n(r.ek)+' mV · steady voltage '+n(r.v)+' mV',['ms','mV','steady_mV'],
    (p,r)=>trace(r.rows,-120,60,'Voltage (mV) against time (ms)')+'<p>Solid line approaches the dashed conductance-weighted equilibrium. The remaining gap shrinks by a factor of exp(−1) in one time constant.</p>');
  add('junction','A circuit with inhibition','Synapses and circuits','central',{
    sites:['Independent release sites',1,20,1,8],prob:percent('Release probability per site · %',50),weight:['Conductance per event · nS',1,6,1,2],
    inhibit:['Inhibitory conductance · nS',0,30,1,5],reversal:['Inhibitory reversal · mV',-85,-55,5,-70],seed:['Trial seed',1,999,1,31]},
    'One excitatory input, a constant inhibitory input and a passive cell. Leak 10 nS at −70 mV. Excitatory reversal 0 mV. Each of 60 trials starts fresh. Threshold at −50 mV labels a possible spike. This steady-state approximation omits timing and feedback.',
    p=>{
      const rng=random(p.seed);
      const rows=sweep(60,j=>{
        const events=sweep(p.sites,()=>Number(rng()<p.prob/100)).reduce((a,b)=>a+b);
        const v=(-700+p.inhibit*p.reversal)/(10+p.inhibit+events*p.weight);
        return [j+1,events,v,Number(v>=-50)];
      });
      return {rows,hits:rows.filter(r=>r[3]).length,expect:p.sites*p.prob/100};
    },r=>'Expected releases '+n(r.expect)+' per trial · threshold reached '+r.hits+'/60',['trial','releases','mV','crossed'],
    (p,r)=>svg('Trials in reading order. Diamonds indicate threshold crossings.',text(220,25,'Excitation + inhibition → output')+
      r.rows.map(([i,k,v,hit])=>{const x=42+(i-1)%10*40,y=52+Math.floor((i-1)/10)*29;
        return hit?'<path fill="#81e2d7" d="M'+x+' '+(y-9)+'l9 9 -9 9 -9 -9z"/>':'<circle cx="'+x+'" cy="'+y+'" r="6" stroke="#c7acff" fill="none"/>';}).join(''))+
      '<p>Read across each row. Diamonds cross threshold. Rings fall short. Voltage is the sum of conductance × reversal potential divided by total conductance. Hold seed and site count fixed to pair trials.</p>');
  const formulas=['P → Q, P ∴ Q','P → Q, Q ∴ P','P → Q, ¬Q ∴ ¬P','P → Q, ¬P ∴ ¬Q'];
  add('logic','Find a countermodel','Philosophy · classical logic','classical',{
    argument:['Argument · 1 to 4',1,4,1,2],world:['Highlight row',1,4,1,1]},
    'P and Q take values 0 or 1. The conditional is false only for P true and Q false. A countermodel must make both premises true and the conclusion false. Change the argument to change the inference.',
    ({argument,world})=>{
      const rows=sweep(4,i=>{
        const p=i>>1,q=i%2,first=Number(!p||q),second=[p,q,1-q,1-p][argument-1],conclusion=[q,p,1-p,1-q][argument-1];
        return [p,q,first,second,conclusion,Number(first&&second&&!conclusion)];
      });
      return {rows,world,rule:formulas[argument-1],count:rows.filter(r=>r[5]).length};
    },r=>r.rule+' · '+(r.count?'invalid · countermodel exists':'valid in classical logic'),['P','Q','if','given','claim','counter'],
    (p,r)=>'<p>1 · Modus ponens. 2 · Affirming the consequent. 3 · Modus tollens. 4 · Denying the antecedent.</p>'+
      table(['Row','P','Q','If','Given','Claim','Counter'],r.rows.map((a,i)=>[i+1===p.world?'▶ '+(i+1):i+1,...a]))+
      '<p>Row '+p.world+' · '+(r.rows[p.world-1][5]?'Both premises hold while the conclusion fails.':'No refutation here. Inspect the other rows.')+' “If” denotes P implies Q. ¬ means negation and ∴ marks the conclusion.</p>');
  add('grammar','Two readings of a phrase','Linguistics · structure','trees',{
    attach:['Modifier · 0 noun / 1 verb',0,1,1,0],prior:['Prior chance of verb attachment · %',5,95,5,50],
    verb:['Cue likelihood with verb · %',5,100,5,75],noun:['Cue likelihood with noun · %',5,100,5,25]},
    'A miniature grammar licenses two attachments for “I saw the artist with binoculars”. A contextual cue is given invented likelihoods. The highlighted parse is your hypothesis. Changing the highlight alone cannot change the posterior.',
    p=>{
      const v=p.prior*p.verb,b=(100-p.prior)*p.noun,posterior=v/(v+b);
      return {posterior,rows:[[0,b/10000,1-posterior],[1,v/10000,posterior]]};
    },r=>'Probability of verb attachment given cue · '+n(r.posterior),['verb','joint','posterior'],
    p=>svg('Phrase structure of the selected interpretation',text(220,30,'Verb phrase')+line(220,37,58,77)+text(58,96,'saw')+
      line(220,37,199,77)+text(199,96,'Noun phrase')+line(199,104,168,157)+text(168,179,'the artist')+
      (p.attach?line(220,37,352,153):line(199,104,352,153))+text(352,173,'with','#81e2d7')+text(352,193,'binoculars','#81e2d7'))+
      '<p>'+(p.attach?'[saw [the artist] [with binoculars]] · I used them to see.':'[saw [the artist [with binoculars]]] · The artist had them.')+' Multiply prior by likelihood for each reading. Divide the verb product by their sum.</p>');
  add('transmit','Passing on a convention','Anthropology · cultural dynamics','evolution',{
    size:['Learners per generation',10,200,10,50],start:percent('Initial share of variant A · %',60),
    majority:percent('Chance of majority rule · %',70),flip:['Copy reversal · %',0,50,5,5],seed:['Community seed',1,999,1,72]},
    'In each generation every learner samples three independent models with replacement. Use the majority with probability m and otherwise copy the first. Flip the copied variant with probability e. Uniform access, binary variants and no individual innovation beyond flips are strong assumptions.',
    p=>{
      const rng=random(p.seed),m=p.majority/100,e=p.flip/100;
      let a=Math.round(p.size*p.start/100)/p.size,b=a;
      const rows=[[0,a,b]];
      for(let t=1;t<=30;t++){
        let count=0;
        for(let i=0;i<p.size;i++){
          const x=+(rng()<a),y=+(rng()<a),z=+(rng()<a);
          const copy=rng()<m?+(x+y+z>=2):x;
          count+=rng()<e?1-copy:copy;
        }
        a=count/p.size;
        b=e+(1-2*e)*((1-m)*b+m*(3*b*b-2*b**3));
        rows.push([t,a,b]);
      }
      return {rows,a,b};
    },r=>'Generation 30 · sample '+n(r.a)+' · deterministic '+n(r.b),['generation','sample','deterministic'],
    (p,r)=>trace(r.rows,0,1,'Share of A by generation')+'<p>Solid shows one finite population. Dashed iterates a deterministic map from the rounded starting fraction. The chance of at least two A draws is 3p² − 2p³. With nonlinear updating the dashed line need not equal the mean of repeated simulations.</p>');
  add('selection','Search under time pressure','Psychology · competing models','integration',{
    size:['Items in display',2,40,2,16],time:['Per-item inspection · ms',10,80,5,35],base:['Encoding and response · ms',150,500,10,300],
    target:percent('Displays with a target · %',50),budget:['Time available · ms',300,2500,50,650]},
    'Toy serial self-terminating search with one uniformly located target or none. Parallel comparison inspects every item in one step. Predictions exclude motor variability, perceptual mistakes and crowding. A deadline gives misses if inspection stops too soon.',
    p=>{
      const q=p.target/100,checked=Math.max(0,Math.floor((p.budget-p.base)/p.time));
      const rows=sweep(p.size,i=>[i+1,p.base+p.time*(q*(i+2)/2+(1-q)*(i+1)),p.base+p.time,Math.min(1,checked/(i+1))]);
      return {rows,last:rows.at(-1)};
    },r=>'Serial mean '+n(r.last[1])+' ms · parallel '+r.last[2]+' ms · serial target hit rate '+n(r.last[3]),['items','serial_ms','parallel_ms','hit_rate'],
    (p,r)=>trace(r.rows,0,Math.ceil(r.last[1]/100)*100,'Uncensored mean time (ms) by set size')+'<p>Solid serial · dashed parallel. Display sizes run from one to the chosen size. The deadline changes the conditional hit rate only. A present target needs (N + 1)/2 checks on average. An absent one needs N.</p>');
  add('policy','A learner explores two options','AI · reinforcement learning','rl',{
    left:percent('Reward chance A · %',35),right:percent('Reward chance B · %',65),epsilon:percent('Explore · %',10),
    rate:['Update rate · %',5,100,5,25],seed:['History seed',1,999,1,11]},
    'Two stationary Bernoulli options. Start with both estimates at zero. A tie favors A. Explore by choosing uniformly, otherwise take the larger estimate. This is a bandit without planning, state transitions or delayed rewards.',
    p=>{
      const rng=random(p.seed),q=[0,0],rows=[[0,0,0,-1,0]];
      let total=0;
      for(let i=1;i<=100;i++){
        const explore=rng()<p.epsilon/100,choice=+(rng()<.5),a=rng()<p.left/100,b=rng()<p.right/100;
        const arm=explore?choice:+(q[1]>q[0]),reward=Number(arm?b:a);
        q[arm]+=p.rate/100*(reward-q[arm]);
        total+=reward;rows.push([i,...q,arm,reward]);
      }
      return {rows,total,b:rows.filter(r=>r[3]===1).length};
    },r=>'Reward '+r.total+'/100 · B selected '+r.b+' times',['trial','estimate_A','estimate_B','arm','reward'],
    (p,r)=>trace(r.rows,0,1,'Estimated reward by trial')+'<p>Solid A (arm 0), dashed B (arm 1). Row zero is initialization. Each chosen value moves a fraction of the way to the reward. The same seed pairs potential rewards at each time across strategies.</p>');
  add('sound','From timing to category','Phonology','pairs',{
    cue:['Voice onset time · ms',0,60,1,30],boundary:['Boundary · ms',5,55,5,20],scale:['Scale · ms',1,20,1,5]},
    'A hypothetical identification curve. One acoustic dimension, two response categories. The dashed reference is chance for a balanced guess. These are assumed response probabilities.',
    ({cue,boundary,scale})=>{
      const rows=sweep(61,i=>[i,1/(1+Math.exp((boundary-i)/scale)),.5]);
      return {rows,prob:rows[cue][1],cue};
    },r=>'Long-lag label at '+r.cue+' ms · '+n(r.prob),['ms','probability','reference'],
    (p,r)=>trace(r.rows,0,1,'Probability by onset time (ms)').replace('</svg>','<circle cx="'+(50+354*p.cue/60)+'" cy="'+(174-135*r.prob)+'" r="6" fill="#ffd494"/></svg>')+
      '<p>Point shows the selected stimulus. The curve crosses .5 at the boundary. A larger scale means less change per millisecond near that boundary.</p>');
  add('coding','A contested codebook','Field methods','fieldwork',{
    a:['Coder A · 0 advice / 1 either',0,1,1,0],b:['Coder B · 0 hands-on / 1 either',0,1,1,0],
    advice:['Advice only',1,20,1,4],physical:['Hands-on only',1,20,1,3],both:['Both actions',0,20,1,2],neither:['Neither action',0,20,1,1]},
    'Four fictional episode types. A binary coding rule can be reliable and still omit the activity of interest. No code is designated ground truth.',
    p=>{
      const rows=[[1,p.advice,1,p.b],[2,p.physical,p.a,1],[3,p.both,1,1],[4,p.neither,0,0]];
      const total=rows.reduce((s,r)=>s+r[1],0);
      const agree=rows.reduce((s,r)=>s+(r[2]===r[3]?r[1]:0),0);
      return {rows,total,agree};
    },r=>'Agreement '+r.agree+' / '+r.total+' = '+n(r.agree/r.total),['type','count','A','B'],
    (p,r)=>table(['Episode','Count','A','B'],r.rows.map(([i,...rest])=>[['Advice','Hands-on','Both','Neither'][i-1],...rest]))+
      '<p>1 means the episode counts as help under this rule. Agreement includes jointly excluded episodes.</p>');
  add('forecast','Confidence under scrutiny','Metacognition','scoring',{
    easy:percent('Forecast for group A · %',70),hard:percent('Forecast for group B · %',70)},
    'Two fixed sets of ten fictitious items with 9 and 5 successes. Each forecast applies to every item in its group. Error is the mean squared difference from the individual binary outcomes.',
    ({easy,hard})=>{
      const rows=[easy,hard].map((f,i)=>{
        const q=i?.5:.9,p=f/100;
        return [i+1,p,q,q*(1-p)**2+(1-q)*p**2];
      });
      return {rows,loss:(rows[0][3]+rows[1][3])/2,confidence:(easy+hard)/200};
    },r=>'Mean forecast '+n(r.confidence)+' · accuracy .70 · Brier score '+n(r.loss),['group','forecast','success','loss'],
    (p,r)=>table(['Group','Forecast','Accuracy','Loss'],r.rows)+'<p>Check the group gaps even when the overall mean is accurate.</p>');
  add('xor','One line or two hidden units?','Computational intelligence','networkguide',{
    w:['First weight',-3,3,.5,1],v:['Second weight',-3,3,.5,1],bias:['Bias',-4,4,.5,-.5]},
    'Classify all four binary inputs with one threshold unit. Compare a fixed network with two nonlinear hidden units. Every score of zero is classified as positive.',
    p=>{
      const rows=sweep(4,i=>{
        const x=i>>1,y=i%2,a=+(x+y>=.5),b=+(1.5-x-y>=0);
        return [x,y,x^y,+(p.w*x+p.v*y+p.bias>=0),a,b,+(a+b>=1.5)];
      });
      return {rows,correct:rows.filter(a=>a[2]===a[3]).length};
    },r=>'Single unit '+r.correct+'/4 · two hidden units 4/4',['x','y','target','single','h1','h2','network'],
    (p,r)=>svg('Four input corners. Rings indicate a single-unit mistake.',r.rows.map(([x,y,t,h])=>{
      const cx=114+210*x,cy=156-104*y;
      return '<circle cx="'+cx+'" cy="'+cy+'" r="25" fill="#333653" stroke="'+(t===h?'none':'#ffd494')+'" stroke-width="3"/>'+text(cx,cy+5,h)+text(cx,cy+47,'('+x+', '+y+') → '+t);
    }).join(''))+'<p>Each circle contains the single-unit prediction. The desired mapping sits below. A ring marks a mismatch.</p>');
})();
