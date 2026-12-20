// Table 3, Dros and Ebbinghaus columns. Murre & Dros (2015), CC BY 4.0.
// https://doi.org/10.1371/journal.pone.0120644.t003 · nominal delays converted to hours.
(() => {
  const delays=[1/3,1,9,24,48,144,744];
  const series=[[.472,.373,.276,.317,.230,.168,.041],[.582,.442,.358,.337,.278,.254,.211]];
  const labels=['20m','1h','9h','1d','2d','6d','31d'];
  const n=x=>Number(x.toFixed(4));
  const sum=a=>a.reduce((x,y)=>x+y,0);
  const exp=(t,k)=>Math.exp(-t*k);
  const power=(t,b)=>(1+t)**(-b);
  // For any fixed shape the amplitude has an analytic least-squares solution.
  function estimate(shape,y,omit,manual) {
    const train=delays.map((_,i)=>i).filter(i=>i!==omit);
    let best;
    for(let j=1;j<=(manual?1:400);j++) {
      const rate=manual?manual.rate:shape===exp?10**(-5+j/80):j/200;
      const f=delays.map(t=>shape(t,rate));
      const a=manual?manual.a:Math.min(1,sum(train.map(i=>f[i]*y[i]))/sum(train.map(i=>f[i]**2)));
      const predicted=f.map(v=>v*a);
      const error=predicted.map((v,i)=>y[i]-v);
      const sse=sum(train.map(i=>error[i]**2));
      if(!best||sse<best.sse) best={rate,a,predicted,error,sse,rmse:Math.sqrt(sse/train.length),test:Math.abs(error[omit])};
    }
    return best;
  }
  function fit({person,hold,mode,amplitude,half,exponent}) {
    const y=series[person],omit=hold-1;
    const e=estimate(exp,y,omit,mode?null:{a:amplitude,rate:Math.LN2/half});
    const p=estimate(power,y,omit,mode?null:{a:amplitude,rate:exponent});
    return {y,e,p,omit,rows:delays.map((t,i)=>[person,t,+(i===omit),y[i],e.predicted[i],p.predicted[i],e.error[i],p.error[i]])};
  }
  function cross(person) {
    return [exp,power].map(shape=>sum(delays.map((_,i)=>estimate(shape,series[person],i).test))/delays.length);
  }
  const modelSummary=({e,p,omit})=>'Absolute error at '+labels[omit]+' · exponential '+n(e.test)+' · power '+n(p.test);
  const ink='#c9afff',mint='#81e2d7',gold='#ffd494';
  const txt=(x,y,v,color='#cecee4')=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+color+'" font-size="13">'+v+'</text>';
  function chart({e,p,y,omit},hero=false) {
    const x=t=>44+394*Math.log(t*3)/Math.log(744*3), sy=v=>242-210*v;
    const curve=(shape,m,color,dash)=>'<path fill="none" stroke="'+color+'" stroke-width="3" stroke-dasharray="'+dash+'" d="'+
      Array.from({length:161},(_,i)=>{const t=(744*3)**(i/160)/3;return (i?'L':'M')+x(t)+' '+sy(m.a*shape(t,m.rate));}).join(' ')+'"/>';
    return '<svg viewBox="0 0 476 303" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Savings against log delay. Points show reported savings. Square marks withheld delay. Solid exponential and dashed power predictions.">'+
      '<rect width="476" height="303" rx="16" fill="#121427"/>'+
      [0,.25,.5,.75,1].map(v=>txt(22,sy(v)+4,v)+'<path d="M44 '+sy(v)+'h394" stroke="#393851"/>').join('')+
      txt(84,19,'Savings Q')+delays.map((t,i)=>txt(x(t),263,labels[i])).join('')+
      curve(exp,e,ink,'none')+curve(power,p,mint,'8 5')+
      delays.map((t,i)=>i===omit?'<rect x="'+(x(t)-6)+'" y="'+(sy(y[i])-6)+'" width="12" height="12" fill="'+gold+'"/>':
        '<circle cx="'+x(t)+'" cy="'+sy(y[i])+'" r="5" fill="white" stroke="#11132a"/>').join('')+
      txt(125,288,'━ Exponential',ink)+txt(245,288,'┄ Power',mint)+txt(365,288,'■ Held out',gold)+'</svg>'+
      (hero?'<small>Reanalysis · Dros, 2015 · log time · 31 days held out</small>':'');
  }
  function table(head,rows) {
    return '<div class="scroll-table" tabindex="0" role="region" aria-label="Scrollable data table"><table><thead><tr>'+head.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+
      rows.map(row=>'<tr>'+row.map(v=>'<td>'+(typeof v==='number'?n(v):v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
  }
  function plot(s,r) {
    const {e,p,omit}=r;
    return chart(r)+'<p>'+(s.person?'Ebbinghaus':'Dros')+' · delay on a log scale. Each point is reported savings. '+(s.mode?'Fit uses six points. Manual controls are ignored.':'Manual settings. No optimization.')+'</p>'+
      table(['Model','A','k or b','Train RMSE'],[['Exp',e.a,e.rate,e.rmse],['Power',p.a,p.rate,p.rmse]])+
      '<details><summary>Inspect residuals and fitting method</summary>'+
      table(['Delay','Q','Exp','Power','Q − Exp','Q − Power'],r.rows.map((row,i)=>[labels[i]+(i===omit?'*':''),...row.slice(3)]))+
      '<p>* Held out. Positive residual means underprediction. Hours t, exponential A exp(−kt), power A(1+t)⁻ᵇ. The offset is one hour. RMSE is the square root of the mean squared training residual.</p>'+
      '<p>Auto fit scans j from 1 to 400 with k = 10^(−5 + j/80) per hour or b = j/200. For each shape f, use A = min(1, Σ fQ / Σ f²) over training delays. Select the lowest squared error. This finite grid may miss better settings.</p>'+
      '<p>Mean absolute error across seven separately refitted omissions, regardless of manual settings · '+cross(s.person).map(n).join(' exponential, ')+' power. Reuses the same lists of observations. These correlated folds cannot serve as seven independent replications.</p></details>'+
      '<p><small>Table 3, Murre &amp; Dros (2015) · <a href="https://doi.org/10.1371/journal.pone.0120644.t003">source</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · converted delays, original fits by Mind Atlas.</small></p>';
  }
  StudyModels.labs.retention={
    title:'The forgetting curve',pillar:'Memory  /  Published observations',ref:'murre',
    controls:{person:['Series · 0 Dros / 1 Ebbinghaus',0,1,1,0],hold:['Omit delay · 1 earliest to 7 latest',1,7,1,7],
      mode:['Fit · 0 manual / 1 automatic',0,1,1,1],amplitude:['Manual · starting savings A',.05,1,.05,.5],
      half:['Manual · half-life in hours',1,360,1,24],exponent:['Manual · power exponent b',.01,1,.01,.2]},
    run:fit,summary:modelSummary,figure:plot,csv:'series_0_Dros_1_Ebbinghaus,hours,held_out,Q,exponential,power,residual_exp,residual_power',
    limit:'Select a series and withhold one delay. Compare forecasts from two descriptive models. Each series represents one person. These are new fits to published values, not a reproduction of the authors’ fitting procedure.'
  };
  // Error-driven learning of a single binary prediction under a reversal.
  function replay({fast,slow,old,newer,rehearse}) {
    let a=0,b=0;
    const rows=[[0,0,a,b]];
    function step(target) {
      a+=fast*(target-a);
      b+=slow*(target-b);
      rows.push([rows.length,target,a,b]);
    }
    for(let i=0;i<old;i++) step(1);
    for(let i=1;i<=newer;i++) {
      if(rehearse&&i%rehearse===0) step(1);
      step(0);
    }
    return {rows,a,b};
  }
  StudyModels.labs.replay={
    title:'Learning after reversal',pillar:'Computation  /  Teaching model',ref:'systems',
    controls:{fast:['First learning rate',.05,1,.05,.65],slow:['Second learning rate',.05,1,.05,.15],
      old:['Initial trials · target 1',1,30,1,12],newer:['Reversal trials · target 0',1,30,1,6],rehearse:['Insert old target before every nth reversal · 0 off',0,8,1,0]},
    run:replay,summary:r=>'Final prediction of 1 · first '+n(r.a)+' · second '+n(r.b),csv:'update,target,first,second',
    figure:(s,r)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 450 228" role="img" aria-label="Predictions by update, first solid and second dashed. Points mark training targets.">'+
      '<rect width="450" height="228" fill="#121427" rx="14"/>'+txt(18,29,1)+txt(18,187,0)+
      [2,3].map(k=>'<polyline fill="none" stroke="'+(k===2?ink:mint)+'" stroke-dasharray="'+(k===2?'none':'7 4')+'" stroke-width="3" points="'+
      r.rows.map(row=>(35+400*row[0]/(r.rows.length-1))+','+(182-row[k]*158)).join(' ')+'"/>').join('')+
      r.rows.slice(1).map(([i,t])=>'<circle cx="'+(35+400*i/(r.rows.length-1))+'" cy="'+(182-t*158)+'" r="3" fill="'+gold+'"/>').join('')+
      txt(85,212,'━ First',ink)+txt(200,212,'┄ Second',mint)+txt(349,212,(r.rows.length-1)+' updates')+'</svg>'+
      '<p>Gold dots show each target. At every update, each estimate moves its rate times the remaining error. Initial estimates are zero. Extra old trials increase total exposure.</p>'+
      '<details><summary>Trial log</summary>'+table(['Step','Target','First','Second'],r.rows.map((a,i)=>i?a:[0,'—',0,0]))+'</details>',
    limit:'Two separate learners see the same targets. A single cue changes meaning. Compare adaptation with interference. This toy model has no anatomical mapping or interaction between learners.'
  };
  globalThis.Retention={series,delays,labels,exp,power,estimate,fit,cross,replay,chart,table};
})();
