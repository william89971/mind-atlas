(() => {
  const {pulseTrace, classify, threshold} = window.AtlasInstruments;
  const modes = (labels, value) => '<div class="modes">' + labels.map((label,i) =>
    '<button type="button" class="button segment" data-instrument="'+i+'" aria-pressed="'+(i===value)+'">'+label+'</button>').join('')+'</div>';
  const svg = (label, shapes) => '<svg class="instrument-plot" role="img" aria-label="'+label+'" viewBox="0 0 300 75">'+shapes+'</svg>';
  const line = (x,y,x2,y2) => '<line x1="'+x+'" y1="'+y+'" x2="'+x2+'" y2="'+y2+'" stroke="currentColor" stroke-dasharray="3 4"/>';
  function neural(v) {
    const trace = pulseTrace([1,3,1][v],v===2);
    const points = trace.map((t,i) => (15+i*43)+','+(63-t.value*9)).join(' ');
    const status = trace.some(t => t.spike) ? 'Threshold crossed. The model fires and resets.' : 'The response stays below threshold.';
    return modes(['Close pulses','Wide gap','Add inhibition'],v)+svg(status,line(10,18,286,18)+'<polyline fill="none" stroke="currentColor" stroke-width="3" points="'+points+'"/>'+trace.map((t,i) => t.input ? '<circle cx="'+(15+i*43)+'" cy="'+(63-t.value*9)+'" r="4" fill="currentColor"/>' : '').join(''))+
      '<p>'+status+' Two +3 inputs, a leak of 1 per tick and a threshold of 5. The dotted line marks threshold.</p>';
  }
  function attachment(v) {
    return modes(['Attach to the action','Attach to the guide'],v)+'<div class="syntax"><span>I saw</span><span>the guide</span><strong>with the telescope</strong></div>'+
      svg(v ? 'The telescope phrase attaches to the guide.' : 'The telescope phrase attaches to saw.','<path d="M 240 8 Q 190 96 '+(v?147:49)+' 8" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="'+(v?147:49)+'" cy="8" r="4" fill="currentColor"/>')+
      '<p>'+(v?'The guide carries the telescope. The phrase describes the person.':'The observer uses the telescope. The phrase describes how the seeing happens.')+'</p>';
  }
  function classifier(v) {
    const r = classify(v);
    return modes(['Original examples','Add blue circle'],v)+'<div class="readouts"><span>Learned rule<b>'+r.rule+'</b></span><span>Training<b>'+r.training+' / '+r.n+'</b></span><span>Audit set<b>'+r.test+' / 4</b></span></div><p>'+
      (v ? 'A positive blue circle contradicts the color rule. Shape now fits the most training labels.' : 'All red examples are circles and all blue examples are squares. Both rules fit. The tie-break selects color.')+
      ' The audit includes both color–shape mismatches. Keep a fresh set for a final evaluation after revising the rule.</p>';
  }
  function decision(v) {
    const level = [2,3,4][v], r=threshold(level);
    return modes(['Permissive','Middle','Strict'],v)+'<div class="readouts"><span>Hits<b>'+r.hits+'/6</b></span><span>False alarms<b>'+r.falseAlarms+'/6</b></span><span>Misses<b>'+r.misses+'/6</b></span></div><p>Call “signal” at scores of '+level+' or more. The six signal scores (2, 3, 3, 4, 4, 5) and six blank scores (0, 1, 1, 2, 2, 3) stay fixed.</p>';
  }
  function rovers(v) {
    return modes(['Original goal','Move goal east'],v)+'<div class="readouts"><span>Sign follower<b>← West</b></span><span>Map planner<b>'+(v?'East →':'← West')+'</b></span></div><p>'+
      (v?'Only the map planner changes route. Holding the sign fixed made the predictions diverge.':'The goal and the sign both point west. Watching this successful run cannot separate the two rules.')+'</p>';
  }
  function fieldwork(v) {
    return modes(['Watch Harbor','Ask Ridge','Pilot readback'],v)+'<blockquote>'+['The lamp flashes amber. The Harbor operator advances the crate.','“Amber means hold here. We wait for a spoken go.” — Ridge signal lead','Both crews repeat “hold until go” and demonstrate the agreed handoff.'][v]+'</blockquote><p>'+['You have one observation of one crew. Find out what the other crew takes the signal to mean.','The same cue participates in two local routines. Compare demonstrations before proposing a shared rule.','The repair worked in this fictional rehearsal. Observe it during an ordinary shift before generalizing.'][v]+'</p>';
  }
  function interference(v) {
    return modes(['Matching cue','Conflicting cue'],v)+'<div class="readouts"><span>Word on card<b>'+(v?'GOLD':'MINT')+'</b></span><span>Ink on card<b style="color:#77e6c4">Mint</b></span></div><p>Say the ink color aloud. '+
      (v?'Reading the word activates a different response while the rule still asks for mint.':'Reading the word and naming the ink both cue the same answer.')+
      ' The required response stays constant. To study switching, change the rule on some trials while matching cue conflict.</p>';
  }
  const benches = {'psych-2':['Response conflict cards',interference],'neuro-1':['Pulse interval bench',neural], 'ling-1':['Sentence assembly',attachment], 'ai-1':['Two-rule classifier',classifier],
    'neuro-3':['Detection threshold',decision], 'ai-2':['Detection threshold',decision], 'phil-1':['Rover test track',rovers], 'anthro-1':['Handoff field notes',fieldwork]};
  window.AtlasBenches = { render(id,value=0) {
    if (!benches[id]) return '';
    const [title,draw]=benches[id];
    return '<section class="panel instrument"><span class="kicker">Hands-on instrument</span><h2>'+title+'</h2>'+draw(value)+'</section>';
  }};
})();
