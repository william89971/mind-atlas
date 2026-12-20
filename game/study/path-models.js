// All classroom parameters are synthetic except the named retention series.
// A lab consumes a complete, validated parameter set and returns a rectangular numeric trace.
(() => {
  const {labs,random}=StudyModels,{plot,mean}=Instruments;
  const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)), n=x=>+x.toFixed(4);
  const seed=['Random seed',1,1000,1,37];
  const svg=(label,s)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 270" role="img" aria-label="'+label+'"><rect width="448" height="270" rx="14" fill="#101424"/>'+s+'</svg>';
  const line=(a,b,c,d,col='#37405d',w=1)=>'<path d="M'+a+' '+b+'L'+c+' '+d+'" fill="none" stroke="'+col+'" stroke-width="'+w+'"/>';
  const txt=(x,y,t,c='#e9ebff')=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="sans-serif" font-size="15" fill="'+c+'">'+t+'</text>';
  const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
  const mint='#83e7d6',gold='#ffc78b',violet='#c6a7ff';
  function add(id,title,pillar,ref,controls,limit,columns,compute,summary,draw){
    if(Object.hasOwn(labs,id))throw Error(id);
    const run=p=>{
      for(const [k,[,min,max,step]] of Object.entries(controls)){
        const a=p[k],v=(a-min)/step;
        if(!Number.isFinite(a)||a<min||a>max||Math.abs(Math.round(v)-v)>1e-7)throw RangeError(k);
      }
      const r=compute(p);
      if(!r.rows.length||r.rows.some(row=>row.length!==columns.length||!row.every(Number.isFinite)))throw Error('Check output '+id);
      return r;
    };
    labs[id]={title,pillar,ref,controls,limit,csv:columns.join(','),plot:true,run,summary,
      figure:(p,r)=>draw(p,r)+'<details><summary>Observations & units</summary>'+Retention.table(columns,r.rows)+'</details>'};
  }
  const coeff=(k,d)=>[k,-2,2,.5,d];
  add('lattice','Transform the plane','Linear algebra','geometry',
    {a:coeff('First column · horizontal',1),c:coeff('First column · vertical',.5),b:coeff('Second column · horizontal',1),d:coeff('Second column · vertical',1.5),x:coeff('Input x',2),y:coeff('Input y',-1)},
    'A linear map has no offset. The square has unit area before transformation. Coordinates are dimensionless. Each grid line is the image of a straight line.',
    ['point','input_x','input_y','output_x','output_y'],({a,b,c,d,x,y})=>{
      const rows=[[1,0],[0,1],[1,1],[x,y]].map(([i,j],k)=>[k+1,i,j,a*i+b*j,c*i+d*j]);
      return {rows,det:a*d-b*c,out:rows[3].slice(3)};
    },r=>'Output ('+r.out.join(', ')+') · signed area factor '+r.det+(r.det?' · invertible':' · rank below two'),
    ({a,b,c,d,x,y},r)=>{
      const s=104/Math.max(3,...r.out.map(Math.abs),Math.abs(a)+Math.abs(b),Math.abs(c)+Math.abs(d));
      const X=u=>224+s*u,Y=v=>131-s*v;
      const point=(i,j)=>X(a*i+b*j)+','+Y(c*i+d*j);
      return svg('Transformed grid with basis columns and output. Coordinate table follows.',
        '<defs><clipPath id="map-frame"><rect x="8" y="6" width="432" height="236"/></clipPath></defs><g clip-path="url(#map-frame)">'+
        seq(13,i=>'<polyline points="'+point(i-6,-6)+' '+point(i-6,6)+'" stroke="#3d5377"/><polyline points="'+point(-6,i-6)+' '+point(6,i-6)+'" stroke="#3d5377"/>').join('')+
        line(10,131,438,131,'#8793b2')+line(224,6,224,240,'#8793b2')+
        '<polygon points="224,131 '+point(1,0)+' '+point(1,1)+' '+point(0,1)+'" fill="#b9a9ff" fill-opacity=".22" stroke="'+violet+'"/>'+
        line(224,131,X(a),Y(c),mint,4)+line(224,131,X(b),Y(d),gold,4)+dot(X(a),Y(c),5,mint)+dot(X(b),Y(d),5,gold)+
        line(224,131,X(r.out[0]),Y(r.out[1]),'white',2)+dot(X(r.out[0]),Y(r.out[1]),6,'white')+'</g>'+
        txt(75,261,'Column 1',mint)+txt(217,261,'Column 2',gold)+txt(365,261,'Output'))+
        '<p>Rows of M · ['+a+', '+b+'] and ['+c+', '+d+']. Multiply by ('+x+', '+y+'). Both axes rescale together.</p>';
    });
  const rad=d=>d*Math.PI/180;
  add('compass','Read a direction from a population','Systems neuroscience','popcode',
    {angle:['Stimulus angle · degrees',0,345,15,45],gain:['Tuning amplitude · Hz',0,20,1,12],lesion:['Silence channel · 0 keeps all',0,8,1,0],noise:['Uniform rate jitter · ±Hz',0,5,1,0],seed},
    'Eight synthetic tuning curves spaced by 45°. Each active channel contributes its full rate along its preferred direction. Baseline 25 Hz. Jitter is a rate perturbation, not spike count noise.',
    ['channel','rate_Hz','preferred_deg','horizontal_Hz','vertical_Hz'],p=>{
      const rng=random(p.seed);
      const rows=seq(8,i=>{
        const phi=45*i,j=p.noise*(2*rng()-1);
        const r=i+1===p.lesion?0:25+p.gain*Math.cos(rad(phi-p.angle))+j;
        return [i+1,r,phi,r*Math.cos(rad(phi)),r*Math.sin(rad(phi))];
      });
      const sum=k=>rows.reduce((s,a)=>s+a[k],0),x=sum(3),y=sum(4),v=Math.hypot(x,y);
      return {rows,x,y,v,estimate:v<1e-9?null:(Math.atan2(y,x)*180/Math.PI+360)%360};
    },r=>'Sum ('+n(r.x)+', '+n(r.y)+') Hz · '+(r.estimate===null?'direction undefined':n(r.estimate)%360+'° decoded'),
    (p,r)=>svg('Direction wheel. Dots show preferred channels sized by rate. Lines show input and population estimate.',
      seq(3,i=>'<circle cx="224" cy="125" r="'+(32+32*i)+'" fill="none" stroke="#37405d"/>').join('')+
      r.rows.map(([i,q,a])=>{const x=Math.cos(rad(a)),y=-Math.sin(rad(a));return line(224,125,224+96*x,125+96*y)+dot(224+96*x,125+96*y,2+q/4,q?violet:'#777')+txt(224+116*x,130+116*y,i);}).join('')+
      line(224,125,224+87*Math.cos(rad(p.angle)),125-87*Math.sin(rad(p.angle)),gold,5)+
      (r.estimate===null?'':line(224,125,224+68*r.x/r.v,125-68*r.y/r.v,mint,3))+
      txt(79,254,'Input · long',gold)+txt(357,254,'Readout · short',mint))+
      '<p>Channel 1 points right. Angles increase counterclockwise. The two lines have fixed lengths for visibility.</p>');
  // Two training rows [1,0], [1,1] and targets 1,3. Both weights are penalized.
  function loss(w,v,l=0){return ((w-1)**2+(w+v-3)**2+l*(w*w+v*v))/2;}
  function gradient(w,v,l=0){return [2*w+v-4+l*w,w+v-3+l*v];}
  add('basin','Trace the loss surface','Multivariable calculus & AI','ridgefit',
    {w:['Starting w',-2,3,.25,0],v:['Starting v',-2,3,.25,0],penalty:['Penalty λ',0,1,.1,0],eta:['Step η',0,.9,.05,.3],epochs:['Updates',1,35,1,12]},
    'Two training rows (1,0) and (1,1), labels 1 and 3. Half the sum of squared residuals plus λ(w² + v²)/2. The reserved row (1,2) with label 4 is illustrative. Both weights shrink.',
    ['step','loss','heldout_squared_error','w','v','partial_w','partial_v'],({w,v,penalty:l,eta,epochs})=>({
      rows:seq(epochs+1,i=>{
        const [a,b]=gradient(w,v,l),row=[i,loss(w,v,l),(w+2*v-4)**2,w,v,a,b];
        w-=eta*a;v-=eta*b;return row;
      })
    }),r=>'Initial gradient ('+r.rows[0].slice(5).map(n).join(', ')+') · final objective '+n(r.rows.at(-1)[1])+' · test error² '+n(r.rows.at(-1)[2]),
    (p,r)=>{
      const X=w=>202+39*w,Y=v=>146-35*v;
      const heat=seq(25,j=>seq(25,i=>{
        const w=-2.5+i*.25,v=-2.5+j*.25;
        return '<rect x="'+(X(w)-5)+'" y="'+(Y(v)-4.5)+'" width="10.2" height="9.2" fill="#ae93ff" opacity="'+(.07+.8/(1+loss(w,v,p.penalty)/2))+'"/>';
      }).join('')).join('');
      const inside=a=>a[3]>=-2.5&&a[3]<=3.5&&a[4]>=-2.5&&a[4]<=3.5;
      return svg('Objective landscape for w and v. Bright regions have lower loss. The path connects simultaneous updates.',
        heat+line(X(-2.5),146,X(3.5),146,'#9185b0')+line(202,Y(-2.5),202,Y(3.5),'#9185b0')+
        [-2,0,2,3].map(i=>txt(X(i),258,i)+txt(84,Y(i)+4,i)).join('')+txt(364,152,'w')+txt(202,15,'v')+
        r.rows.map((a,i)=>!inside(a)?'':(i&&inside(r.rows[i-1])?line(X(r.rows[i-1][3]),Y(r.rows[i-1][4]),X(a[3]),Y(a[4]),mint,2):'')+dot(X(a[3]),Y(a[4]),i?3:6,i?mint:gold)).join(''))+
        '<p>Bright = lower loss. Orange = start. '+(r.rows.some(a=>!inside(a))?'Some steps leave the window. See the table.':'All steps visible.')+'</p>'+
        plot(r.rows,'Step',['Objective','Test error²']);
    });
  function quantile(sorted,p){
    const h=(sorted.length-1)*p,i=Math.floor(h);
    return sorted[i]+(h-i)*(sorted[Math.ceil(h)]-sorted[i]);
  }
  const sample=[-2,0,1,1,2,3,3,4];
  add('resample','Resample the right unit','Statistics','boottext',
    {last:['Replace last difference · ms',-10,20,1,4],copies:['Copies per person',1,5,1,1],naive:['Sample rows instead of people · 1 yes',0,1,1,0],seed},
    'Eight invented paired differences. Duplicates are identical copies. Resample with replacement 1,000 times and interpolate the empirical 2.5th and 97.5th percentiles. This small-sample interval can miss its nominal coverage.',
    ['draw','bootstrap_mean_ms','observed_mean_ms'],p=>{
      const a=[...sample.slice(0,-1),p.last],rng=random(p.seed),size=8*(p.naive?p.copies:1),seen=mean(a);
      const draws=seq(1000,()=>mean(seq(size,()=>a[Math.floor(rng()*8)]))),s=draws.slice().sort((a,b)=>a-b);
      return {rows:draws.map((v,i)=>[i+1,v,seen]),sample:a,ci:[quantile(s,.025),quantile(s,.975)],seen};
    },r=>'Mean '+n(r.seen)+' ms · percentile interval ['+r.ci.map(n).join(', ')+'] ms',
    (p,r)=>{
      const a=Math.min(...r.sample),b=Math.max(...r.sample),X=x=>28+392*(x-a)/(b-a),bins=seq(28,()=>0);
      r.rows.forEach(([,v])=>bins[Math.min(27,Math.floor((v-a)/(b-a)*28))]++);
      const m=Math.max(...bins);
      return svg('Bootstrap means. Histogram counts with percentile boundaries.',
        bins.map((v,i)=>'<rect x="'+(28+14*i)+'" y="'+(218-v/m*162)+'" width="12" height="'+v/m*162+'" fill="'+violet+'"/>').join('')+
        r.ci.map(q=>line(X(q),48,X(q),219,gold,2)).join('')+line(X(r.seen),46,X(r.seen),220,mint,3)+txt(224,26,'Draws per bin · peak '+m)+txt(28,245,a)+txt(224,245,'Mean difference · ms')+txt(420,245,b))+
        '<p>Original differences · '+r.sample.join(', ')+' ms. Orange lines bound the middle 95% and teal marks the sample mean.</p>';
    });
  add('holdcurve','Reconstruct a published series','Research methods','reanalysis',
    {series:['0 Dros · 1 Ebbinghaus',0,1,1,0],hold:['Omit observation',1,7,1,7],family:['0 exponential · 1 shifted power',0,1,1,0]},
    'Murre & Dros (2015), Table 3, CC BY 4.0. Nominal hours and reported savings. The curve comparison is our reanalysis. A held-out delay is not an independent person.',
    ['index','observed_Q','prediction_Q','hours','is_test','residual'],p=>{
      const y=Retention.series[p.series],j=p.hold-1;
      const f=Retention.estimate(p.family?Retention.power:Retention.exp,y,j);
      return {rows:y.map((v,i)=>[i+1,v,f.predicted[i],Retention.delays[i],Number(i===j),v-f.predicted[i]]),fit:f};
    },r=>'Amplitude '+n(r.fit.a)+' · rate or exponent '+(+r.fit.rate.toPrecision(4))+' · training RMSE '+n(r.fit.rmse)+' · held-out absolute error '+n(r.fit.test),
    (p,r)=>plot(r.rows,'Delay index',['Reported Q','Fitted Q'])+'<p>Delay '+p.hold+' ('+Retention.labels[p.hold-1]+') was excluded. Equal index steps represent unequal times.</p>');
  // Fork graph P(Z)=.5, P(A=1|Z)=q or 1-q. Collider graph uses a different factorization.
  add('fork','Select a causal graph','Causal inference','dagtext',
    {graph:['0 common cause · 1 common effect',0,1,1,0],strength:['Sorting or selection · %',50,95,5,80],effect:['Effect of A on outcome · points',-10,10,1,5]},
    'Exact synthetic probabilities. Common cause Z changes both exposure A and success Y. Common effect Z is more likely when either A or Y occurs. Compare the observed difference, adjustment to a 50:50 Z mix and the known intervention.',
    ['A','Z','P_AZ','P_Y1_given_AZ','P_AZ_Y1'],p=>{
      const q=p.strength/100,t=p.effect/100,rows=[];
      for(const a of [0,1])for(const z of [0,1]){
        let mass=0,success=0;
        for(const y of [0,1]){
          const prob=(p.graph ? .4 : z ? .7 : .2)+a*t;
          const selected=a||y?q:1-q;
          const joint=.5*(y?prob:1-prob)*(p.graph?(z?selected:1-selected):(a===z?q:1-q));
          mass+=joint;success+=joint*y;
        }
        rows.push([a,z,mass,success/mass,success]);
      }
      const risk=a=>rows.filter(x=>x[0]===a).reduce((s,x)=>s+x[4],0)/.5;
      return {rows,raw:risk(1)-risk(0),adjusted:(rows[2][3]+rows[3][3]-rows[0][3]-rows[1][3])/2,t};
    },r=>'Observed '+n(r.raw)+' · adjusted '+n(r.adjusted)+' · intervention '+n(r.t),
    (p,r)=>svg('Causal graph and three risk differences. '+(p.graph?'A and Y cause Z.':'Z causes A and Y.')+' A can affect Y.',
      [[224,35,96,120],[224,35,352,120],[96,120,352,120]].map(([x,y,u,v],i)=>{
        if(i<2&&p.graph){[x,u]=[u,x];[y,v]=[v,y];}
        const a=Math.atan2(v-y,u-x),b=v-25*Math.sin(a),c=u-25*Math.cos(a);
        return line(x,y,c,b,violet,2)+[.48,-.48].map(d=>line(c,b,c-12*Math.cos(a+d),b-12*Math.sin(a+d),violet,3)).join('');
      }).join('')+[[224,35,'Z'],[96,120,'A'],[352,120,'Y']].map(([x,y,l])=>dot(x,y,22,'#503e80')+txt(x,y+5,l)).join('')+
      [r.raw,r.adjusted,r.t].map((a,i)=>txt(65,181+i*32,['Observed','Adjusted','Intervention'][i])+line(244,162,244,255)+line(244,176+i*32,244+240*a,176+i*32,[gold,violet,mint][i],9)+txt(402,181+i*32,n(a))).join(''))+
      '<p>'+(p.graph?'A and Y both point to Z. For A or Y equal to one, selection probability is q. Otherwise it is 1−q. A is assigned at random. Baseline success is .4.':'Z points to A and Y. For Z = 1, exposure probability is q and baseline success .7. For Z = 0, use 1−q and .2.')+' Here q = '+n(p.strength/100)+'. A changes success by '+n(r.t)+'.</p>');
  add('relay','Two paths to an answer','Philosophy of causation','countercause',
    {early:['A available at time 1',0,1,1,1],late:['B available at time 2',0,1,1,1],gate:['A blocks B · 1 yes',0,1,1,1],deadline:['Answer by time',1,2,1,2]},
    'Logical countermodel. A row is a possible setting under fixed rules. Removal changes availability and recomputes downstream events. Completion is shown through time 2 even when testing the earlier deadline.',
    ['case','A','B','A_completes','B_completes','answer_by_deadline'],p=>{
      const rows=[[p.early,p.late],[0,p.late],[p.early,0],[0,0]].map(([a,b],i)=>{
        const second=Number(b&&!(p.gate&&a));
        return [i,a,b,a,second,Number(a||(p.deadline===2&&second))];
      });
      return {rows,depends:rows[0][5]!==rows[1][5]};
    },r=>'Answer '+r.rows[0][5]+' · after removing A '+r.rows[1][5]+' · dependence on A '+(r.depends?'yes':'no'),
    (p,r)=>svg('Completed paths and answer before and after removal. The table includes availability.',
      txt(184,31,'Path A')+txt(286,31,'Path B')+txt(392,31,'Answer')+
      r.rows.map(([i,,,a,b,y])=>txt(68,73+i*53,['Original','Remove A','Remove B','Neither'][i])+
        [a,b,y].map((v,j)=>dot([184,286,392][j],68+i*53,18,v?'#276659':'#37344c')+txt([184,286,392][j],73+i*53,v)).join('')).join(''))+
      '<p>1 = yes. Read each row as a separate world. Answer deadline is time '+p.deadline+'.</p>');
  add('looking','When attention returns','Developmental psychology','infant',
    {novel:['First changed trial',3,10,1,7],adapt:['Familiarity loss per repetition · %',0,70,5,30],fatigue:['General decline per trial · %',0,50,5,10],recovery:['Recovery at change · %',0,100,5,80]},
    'Illustrative expected looking times. Compare a changed sequence to an otherwise identical repeated sequence. No infant measurements. A recovery could also reflect salience.',
    ['trial','change_s','repeat_s','difference_s'],p=>{
      const a=1-p.adapt/100,b=1-p.fatigue/100;
      return {rows:seq(12,i=>{
        const repeat=10*(a*b)**i;
        const extra=i+1<p.novel?0:10*b**i*p.recovery/100*(1-a**(p.novel-1))*a**(i+1-p.novel);
        return [i+1,repeat+extra,repeat,extra];
      })};
    },r=>'Largest change vs repeat '+n(Math.max(...r.rows.map(x=>x[3])))+' seconds',
    (_,r)=>plot(r.rows,'Trial',['Change · s','Repeat · s']));
  const syllables=['ba','di','go'];
  // 9 ternary digits preserve the exact order of a learner-edited stream.
  const unpack=stream=>seq(9,i=>Math.floor(stream/3**i)%3);
  const pack=xs=>xs.reduce((s,v,i)=>s+v*3**i,0);
  add('segment','Build a syllable stream','Language acquisition','segpaper',
    {stream:['Sequence code · edit tiles below',0,19682,1,pack([0,1,0,1,2,0,1,2,0])],smooth:['Added count per possible successor',0,2,1,0]},
    'Invented tokens. The final syllable has no successor. Estimate each forward transition from this stream, then examine whether a low value is convincing evidence for a boundary.',
    ['position','from','to','forward_probability','pair_count','opportunities'],p=>{
      const a=unpack(p.stream),pairs=a.slice(0,-1);
      return {a,rows:pairs.map((x,i)=>{
        const total=pairs.filter(v=>v===x).length,count=pairs.filter((v,j)=>v===x&&a[j+1]===a[i+1]).length;
        return [i+1,x,a[i+1],(count+p.smooth)/(total+3*p.smooth),count,total];
      })};
    },r=>'Smallest observed transition '+n(Math.min(...r.rows.map(a=>a[3])))+' · codes 0 ba, 1 di, 2 go',
    (p,r)=>'<div class="tiles">'+r.a.map((v,i)=>'<button type="button" data-tile="'+i+'" aria-label="Position '+(i+1)+', '+syllables[v]+'. Cycle syllable">'+syllables[v]+'</button>').join('')+'</div><p>Select a syllable to cycle ba → di → go. Numbers indicate the gap after each position.</p>'+
      svg('Transition probabilities by position',r.rows.map(([i,x,y,q])=>'<rect x="'+(i*52-39)+'" y="'+(199-q*148)+'" width="42" height="'+q*148+'" rx="4" fill="'+(q<.5?gold:mint)+'"/>'+txt(i*52-18,187-q*148,n(q).toFixed(2))+txt(i*52-18,222,syllables[x]+'·'+syllables[y])+txt(i*52-18,247,i)).join('')));
  add('lineages','Follow learners and parents','Evolution & culture','evolearn',
    {start:['Initial A agents out of 20',0,20,1,8],fitness:['Relative parent weight for A',.5,2,.1,1],vertical:['Copy own parent · %',0,100,5,60],prestige:['Relative public tutor weight for A',.5,2,.1,1.5],seed},
    'Twenty agents per generation. Each samples a parent with replacement. A learner either copies that parent or samples a public tutor from the previous generation. Weights affect sampling only. The convention is learned. No genetic data or human fitness estimates.',
    ['generation','share_A','expected_from_previous','parent_A','copied_parent','variant_bits'],p=>{
      const rng=random(p.seed),w=p.vertical/100;
      const weighted=(q,f)=>q*f/(1-q+q*f);
      let a=seq(20,i=>Number(i<p.start)),q=mean(a);
      const bits=a=>a.reduce((s,x,i)=>s+(x<<i),0);
      const rows=[[0,q,q,0,0,bits(a)]];
      for(let t=1;t<=16;t++){
        const pick=f=>{let u=rng()*20*(q*f+1-q);for(const x of a){u-=x?f:1;if(u<=0)return x;}return a.at(-1);};
        const expected=w*weighted(q,p.fitness)+(1-w)*weighted(q,p.prestige);
        let parents=0,direct=0;
        const next=seq(20,()=>{const parent=pick(p.fitness);parents+=parent;if(rng()<w){direct++;return parent;}return pick(p.prestige);});
        a=next;q=mean(a);rows.push([t,q,expected,parents,direct,bits(a)]);
      }
      return {rows};
    },r=>'Expected first share '+n(r.rows[1][2])+' · realized '+r.rows[1][1]+' · final share '+r.rows.at(-1)[1],
    (_,r)=>svg('Generations from top to bottom. Filled circles mark A, short dashes B. Columns are agent slots, not ancestry.',
      txt(228,20,'20 learners per generation')+r.rows.map(([t,,,,,mask])=>txt(20,42+t*13,t)+seq(20,i=>(mask>>i)&1?dot(50+20*i,37+t*13,4.6,mint):line(46+20*i,37+t*13,54+20*i,37+t*13,'#b399e8',2)).join('')).join(''))+
      '<p>Dot = A, dash = B. Rows are generations. Columns do not imply a parent link.</p>'+plot(r.rows,'Generation',['Observed A','One-step mean']));
  globalThis.PathModels={pack,unpack,loss,gradient,quantile};
})();
