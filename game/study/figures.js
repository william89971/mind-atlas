(() => {
  const {phi}=StudyModels;
  const n=x=>Number(x.toFixed(3));
  const pct=x=>n(x*100)+'%';
  const L='#c7acff', M='#6de2d2', A='#ffd494';
  const points=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join(' ');
  const path=(d,color,extra='')=>'<path d="'+d+'" stroke="'+color+'" stroke-width="2.3" fill="none" '+extra+'/>';
  const line=(x,y,a,b,c='#45475e',extra='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" stroke="'+c+'" '+extra+'/>';
  const label=(x,y,t,c='#c1c3d8',anchor='middle')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" text-anchor="'+anchor+'">'+t+'</text>';
  const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
  const svg=(alt,body,h=230)=>'<svg class="plot" role="img" aria-label="'+alt+'" viewBox="0 0 450 '+h+'">'+body+'</svg>';
  function density(p,hero=false) {
    const x=v=>20+(v+3)*410/9;
    const y=(v,m)=>192-146*Math.exp(-.5*(v-m)**2);
    const k=x(p.cut);
    let drawing=points(10,i=>line(x(i-3),20,x(i-3),193,'#ffffff14')+label(x(i-3),214,i-3))+
      points(5,i=>line(20,192-i*37,430,192-i*37,'#ffffff14'));
    for(const [m,color,word] of [[0,M,'Noise'],[p.signal,L,'Signal']]) {
      const curve=points(181,i=>n(x(i/20-3))+','+n(y(i/20-3,m)));
      const id='bell'+word;
      drawing+='<defs><linearGradient id="'+id+'" x2="0" y2="1"><stop stop-color="'+color+'" stop-opacity=".6"/><stop offset="1" stop-color="'+color+'" stop-opacity=".03"/></linearGradient></defs>'+
        '<polygon points="20,192 '+curve+' 430,192" fill="url(#'+id+')" opacity=".66"/>';
      if(hero) drawing+=points(14,j=>'<polyline points="'+curve+'" fill="none" stroke="'+color+'" opacity=".21" stroke-width=".7" transform="translate(0 '+(j*12)+') scale(1 '+(1-j/16)+')"/>');
      drawing+='<polyline points="'+curve+'" fill="none" stroke="'+color+'" stroke-width="2.4"/>';
    }
    drawing+=line(k,12,k,193,A,'stroke-width="2" stroke-dasharray="4 4"')+dot(k,192,4,A)+
      label(k,12,'k = '+p.cut,A)+label(22,34,'Noise',M,'start')+label(425,34,'Signal',L,'end');
    return svg('Two normal densities with means 0 and '+p.signal+' and unit standard deviations. Say yes to the right of '+p.cut+'.',drawing);
  }
  function roc(p,r) {
    const x=f=>50+360*f,y=h=>185-155*h;
    const curve=points(141,i=>{const k=7-i*.1;return n(x(phi(-k)))+','+n(y(phi(p.signal-k)));});
    return svg('ROC. Model hit rate '+pct(r.h)+', false alarm rate '+pct(r.f)+'. Dotted diagonal is chance.',
      points(5,i=>line(x(i/4),30,x(i/4),185)+line(50,y(i/4),410,y(i/4))+label(x(i/4),203,i/4)+label(29,y(i/4)+4,i/4))+
      line(50,185,410,30,A,'stroke-dasharray="4 5"')+'<polyline points="'+curve+'" fill="none" stroke="'+L+'" stroke-width="3"/>'+
      dot(x(r.f),y(r.h),6,M)+label(230,226,'False alarm rate')+label(30,16,'Hit rate','#e5dfff','start'));
  }
  const row=(name,...values)=>'<tr><th scope="row">'+name+'</th>'+values.map(v=>'<td>'+v+'</td>').join('')+'</tr>';
  const table=(caption,columns,rows)=>'<table><caption>'+caption+'</caption><thead><tr>'+columns.map(c=>'<th scope="col">'+c+'</th>').join('')+'</tr></thead><tbody>'+rows+'</tbody></table>';
  const ci=v=>v.map(x=>n(x)).join(' – ');
  function counts(r) {
    return table('Observed decisions',['Truth','Yes','No','Total'],row('Signal',r.hits,r.pos-r.hits,r.pos)+row('Noise',r.falseAlarms,r.neg-r.falseAlarms,r.neg))+
      table('Wilson 95% intervals · independent trials',['Rate','Estimate','Interval'],row('Hit',pct(r.H),ci(r.hitCI))+row('False alarm',pct(r.F),ci(r.falseCI)));
  }
  function summary(id,r) {
    if(StudyModels.labs[id].summary) return StudyModels.labs[id].summary(r);
    switch(id) {
      case 'detect':return 'H '+n(r.H)+' · F '+n(r.F)+' · estimated d′ '+n(r.d)+' · posterior '+n(r.ppv)+' · loss '+n(r.risk);
      case 'iris':return 'Test H '+n(r.H)+' · F '+n(r.F)+' · '+(r.pos-r.hits+r.falseAlarms)+' errors';
      case 'pulses':return r.spikes.length+' spikes'+(r.spikes.length?' at '+r.spikes.join(', ')+' ms':'');
      case 'word':return 'P(river | cue) = '+pct(r.probability);
      case 'rival':return r.agree?'Both rules agree':'The rules diverge';
      case 'crowd':return 'Spread '+n(r.before.spread)+' → '+n(r.after.spread)+' · mean error '+n(r.after.error);
    }
  }
  function figure(id,p,r) {
    if(StudyModels.labs[id].figure) return StudyModels.labs[id].figure(p,r);
    switch(id) {
      case 'detect':return density(p)+'<p>Internal evidence x · Say yes to the right of k.</p>'+
        table('Population predictions',['H','F','P(signal | yes)'],row(n(r.h),n(r.f),n(r.ppv)))+
        '<p>Expected loss '+n(r.risk)+' per decision · optimal k = '+n(r.optimal)+'. A miss costs '+p.cost+', a false alarm costs 1.</p>'+
        '<details><summary>ROC · change the decision threshold</summary>'+roc(p,r)+'<p>The dot marks this policy. The diagonal shows equal hit and false alarm rates.</p></details>'+counts(r)+
        '<p>Estimated d′ = '+n(r.d)+'. For each rate use (yes + 0.5)/(trials + 1) before taking z to avoid infinite endpoints. The table uses raw counts.</p>';
      case 'iris':return svg('Petal lengths, versicolor above and virginica below. Cutoff '+p.cut+' cm.',
        line(20,157,430,157)+points(5,i=>label(20+i*102.5,178,i+3))+
        label(20,22,'Versicolor · noise',M,'start')+label(20,100,'Virginica · signal',L,'start')+
        r.rows.map(([s,v],i)=>dot(20+(v-3)*102.5,40+76*s+i%4*9,4,s?L:M)).join('')+line(20+(p.cut-3)*102.5,25,20+(p.cut-3)*102.5,157,A),186)+
        '<p>Training · '+(r.train.pos+r.train.neg)+' rows · H '+pct(r.train.H)+' · F '+pct(r.train.F)+'. Below are held-out predictions. Intervals assume independent cases, conditional on this fixed rule.</p>'+counts(r);
      case 'word':return '<p>“We stopped by the bank near water.”</p>'+svg('River '+pct(r.probability)+', finance '+pct(1-r.probability),
        line(20,45,430,45,L,'stroke-width="30"')+line(20,45,20+410*r.probability,45,M,'stroke-width="30"')+label(20,88,'River '+pct(r.probability),M,'start')+label(430,88,'Finance '+pct(1-r.probability),L,'end'),104)+
        '<p>River weight = prior × likelihood. Divide by the sum of both weights. Try identical cue probabilities.</p>';
      case 'rival':return svg('Sign follower picks door '+p.sign+'. Goal tracker picks door '+p.goal+'.',
        points(5,i=>'<rect x="'+(i*86+20)+'" y="43" width="62" height="90" rx="4" fill="#272940"/>'+label(i*86+51,92,i+1))+
        label(p.sign*86-35,30,'Sign',M)+label(p.goal*86-35,157,'Goal',L),174)+
        '<p>Sign follower chooses '+p.sign+'. Goal tracker chooses '+p.goal+'. Test a case neither rule has seen.</p>';
      case 'pulses':return svg('Normalized voltage against time in milliseconds. '+summary(id,r),line(30,178,420,178)+line(30,98,420,98,A,'stroke-dasharray="4 4"')+
        label(30,88,'Threshold 1',A,'start')+path('M'+r.trace.map((v,i)=>(30+i*13)+','+n(178-v*80)).join(' L'),L)+
        points(4,i=>label(30+130*i,200,i*10+' ms'))+r.spikes.map(t=>dot(30+t*13,178-r.trace[t]*80,5,M)).join(''),213)+
        '<p>Pulse times 3 and '+(3+p.gap)+' ms. Peak voltage '+n(Math.max(...r.trace))+'. Samples are shown before reset.</p>';
      case 'crowd':return svg('Individual estimates before and after sharing. '+summary(id,r),
        line(225,20,225,190,A,'stroke-dasharray="3 5"')+label(225,15,'Truth 50',A)+
        r.start.map((v,i)=>line(225+9*(v-50),34+i*10,225+9*(r.end[i]-50),34+i*10,'#a9a5be')+dot(225+9*(v-50),34+i*10,3,M)+dot(225+9*(r.end[i]-50),34+i*10,3,L)).join('')+
        points(5,i=>label(45+i*90,207,30+i*10)),215)+
        table('Independent estimates → shared mean',['Stage','Mean','SD','Error'],row('Before',n(r.before.mean),n(r.before.spread),n(r.before.error))+row('After',n(r.after.mean),n(r.after.spread),n(r.after.error)));
    }
  }
  function intervals(p) {
    const {truth,draws,coverage}=StudyModels.repeatHits(p);
    const x=v=>30+390*v;
    return '<h3>'+coverage+' of 200 intervals include the true rate</h3><p>Each repetition draws '+p.n+' independent signal trials at hit probability '+n(truth)+'. The first 20 intervals are shown. Gold segments miss the vertical reference line.</p>'+
      svg('First 20 Wilson intervals. True rate '+n(truth)+'. Exact values in table below.',
        points(5,i=>line(x(i/4),10,x(i/4),265)+label(x(i/4),285,i/4))+
        line(x(truth),10,x(truth),265,'white','stroke-dasharray="4 4"')+
        draws.slice(0,20).map(({lo,hi,covered,hits},i)=>line(x(lo),18+12*i,x(hi),18+12*i,covered?M:A,'stroke-width="3"')+
        dot(x(hits/p.n),18+12*i,3,covered?M:A)).join(''),300)+
      '<details><summary>Read interval values</summary>'+table('First 20 experiments',['Trial set','Hits','95% limits','Covers'],draws.slice(0,20).map((v,i)=>row(i+1,v.hits,ci([v.lo,v.hi]),v.covered?'Yes':'No')).join(''))+'</details>'+
      '<p>Change n, then repeat. A narrower interval and good coverage are different goals. The generator uses a separate stream from the main sample.</p>';
  }
  globalThis.StudyFigures={intervals,density,counts,summary,figure};
})();
