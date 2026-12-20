// The parent fetches only vendored runtime bytes. No learner source is executed in the parent.
(() => {
  // Optional. A failure fetching this pack must never prevent the core installer.
  const pack={
    "numpy-2.2.5-cp313-cp313-pyodide_2025_0_wasm32.whl": "3db3c4f3e0448f4d62a85c262692f1260ccd8a91335442bd2442f21ffeddb558",
    "pyodide-lock.json": "f6e6f42f451f42affbbcddb00e8c9a3278dcbf399f57aab9f3f568839a7ff4a6",
    "pyodide.asm.js": "b22e5831eade9ff10e6fe2c811c68688cd91f10154377b4f80debcf5bafa1e56",
    "pyodide.asm.wasm": "5effb6a1a6cc4a1a85bec4622701aa797c031e1de923cbbaf2ad47abdc4ab325",
    "pyodide.js": "24a458425dcb4ea9836eb5ce26701d18cb769374e2b79247602ba605bf093278",
    "python_stdlib.zip": "71fee17f88a6260ec8c9c7c063533ee59c021fdc88a1ce76247378d3c4a35f4c"
};
  async function scientificFiles(signal) {
    const cache=await globalThis.caches?.open('atlas-cpython-0283').catch(()=>null);
    const files=await Promise.all(Object.entries(pack).map(async ([name,expected])=>{
      const url=new URL('../runtime/science/'+name,location.href).href;
      const cached=await cache?.match(url);
      const bytes=await (cached||await fetch(url,{signal})).arrayBuffer();
      const sha=await crypto.subtle.digest('SHA-256',bytes);
      const digest=Array.from(new Uint8Array(sha),x=>x.toString(16).padStart(2,'0')).join('');
      if(digest!==expected){await cache?.delete(url);throw Error('Invalid runtime');}
      if(!cached&&cache)await cache.put(url,new Response(bytes)).catch(()=>null);
      return [name,bytes];
    }));
    return Object.fromEntries(files);
  }
  const languages={
    science:['CPython 3.13 · NumPy 2.2.5',[
      'import numpy as np\nX = np.array([[1.,0.],[1.,1.],[1.,2.],[1.,3.]])\ny = np.array([2.,5.,7.,10.])',
      'w = np.linalg.lstsq(X, y, rcond=None)[0]\nprint(w.tolist())\nprint((X @ w).tolist())',
      'r = y - X @ w\nprint(r.tolist())\nprint(float(np.sqrt(np.mean(r**2))))']],

    python:['MicroPython 1.29.0-6',[
      'import math\ntau = 5\nh = 1\nv = -70\nsteady = -50',
      'trace = [v]\nfor i in range(12):\n    v += h * (steady - v) / tau\n    trace.append(v)\nprint(trace)',
      'exact = steady - 20 * math.exp(-12 * h / tau)\nprint(abs(trace[-1] - exact))']],
    js:['JavaScript',[
      'const tau = 5, h = 1, steady = -50;\nlet v = -70;',
      'const trace = [v];\nfor(let i=0;i<12;i++){\n  v += h*(steady-v)/tau;\n  trace.push(v);\n}\nprint(trace);',
      'const exact = steady - 20*Math.exp(-12*h/tau);\nprint(Math.abs(trace.at(-1)-exact));']]
  };
  // Dataset interchange is JSON, never a Python source interpolation.
  const topic=k=>Object.hasOwn(Workshops,k)?Workshops[k]:Degree.unit(k);
  const cases={
    recording:['Scalp EEG · Oz','Empirical • Gerwin Schalk, EEGMMIDB 1.0.0, PhysioNet doi:10.13026/C28G6P (ODC-By 1.0). S001 runs 01 and 02. Calibrated Oz [5,45) s.'],
    alarms:['Reverse a probability','Synthetic counts. Predict the failure in the final row before running cell two.'],
    updating:['Order and learning','Constructed binary outcomes. Compare two learners with the same history.']
  };
  const label=k=>cases[k]?.[0]||topic(k).name||topic(k).title;
  const analyses={
    recording:['Will the mean band power difference survive a shift in window?',
      'traces = a[:,1:].T.reshape(2,40,160)\nf = np.fft.rfft(traces,axis=-1)/160\npower = 2*(abs(f[:,:,8:13])**2).sum(axis=-1)\nprint(power[0,:10].tolist())',
      'print("Mean band power, open then closed",power.mean(axis=1))\nprint("Closed exceeds open in", int((power[1]>power[0]).sum()), "matched seconds")',
      'Read investigation 4 first. Each row has a time and two voltages. Transpose to put conditions first, then divide each into 40 windows. Index 8:13 selects integer frequencies 8 through 12 Hz. Replace the spectral calculation with direct sine and cosine sums. Compare your results on an unexamined second.'],
    alarms:['When is the fraction undefined?',
      'for hits, false_flags in a:\n    total = hits + false_flags\n    print(hits / total if total else None)',
      'def fraction(p,h,f):\n    # Replace this deliberately incomplete rule\n    return h\nprint([fraction(p,.8,.1) for p in [0,.1,1]])',
      'Each pair contains true and false flags. The conditional expression prevents division by zero. Remove the guard to inspect the consequence. Repair the function using the rule you derived. Endpoints should be 0 and 1 here. Add a test with no flags.'],
    updating:['How does order influence the last prediction?',
      'w = 0.0\ntrace = []\nfor y in a[:,0]:\n    w += 0.5*(y-w)\n    trace.append(float(w))\nprint(trace)',
      'print("Final prediction",w)\nprint("Proportion",a[:,0].mean())',
      'The colon starts a loop. An indented line runs once per outcome. += adds the right side to the old value. Reverse a[:,0] with [::-1]. Implement a running proportion without mean(), then write a function accepting any sequence and rate. Validate the empty case.']
    ,
    readout:['What changes when one preferred direction disappears?',
      'r, deg = a[:,1:3].T\nangle = np.deg2rad(deg)\nvec = r @ np.column_stack([np.cos(angle),np.sin(angle)])\nprint(r.tolist())',
      'length = np.linalg.norm(vec)\nprint("Decoded degrees", np.degrees(np.arctan2(*vec[::-1])) % 360 if length>1e-9 else "undefined")',
      'Each matrix row contains a preferred unit direction. Weight these rows by measured rates. Reverse x,y for arctan2(y,x). Subtract a common baseline from active channels only. Compare the angular error with and without that correction.'],
    shrink:['Which part of the loss can a smaller step fix?',
      'X = np.array([[1.,0.],[1.,1.]])\ny = np.array([1.,3.])\nlam = settings[-1]["penalty"]\nbeta = np.linalg.solve(X.T @ X + lam*np.eye(2), X.T @ y)\nprint(a[:,1].tolist())',
      'print("Stationary weights", beta)\nprint("Final distance", np.linalg.norm(a[-1,3:5]-beta))\nprint("Reserved error squared", (beta @ [1,2]-4)**2)',
      'The stationary gradient Xᵀ(Xβ−y)+λβ=0 gives a two-equation system. Solve it without forming an inverse. Measure distance to that solution at every update. Vary the step while keeping the penalty fixed, then reverse the comparison.'],
    reconstruct:['Can you reproduce the selected curve from six points?',
      '_, y, supplied, t, test, _ = a.T\ntrain = test == 0\nj = np.arange(1,401)[:,None]\nF = (1+t)**(-j/200) if settings[-1]["family"] else np.exp(-t*10**(-5+j/80))\nG = F[:,train]\namp = np.minimum(1,(G @ y[train])/(G**2).sum(axis=1))\npred = amp[:,None]*F\nbest = np.argmin(((pred[:,train]-y[train])**2).sum(axis=1))\nprint(pred[best].tolist())',
      'print("Maximum disagreement", abs(pred[best]-supplied).max())\nprint("Reserved absolute error", abs(pred[best]-y)[~train])',
      'Murre & Dros (2015), Table 3, CC BY 4.0. Each row of F is a shape at seven delays in nominal hours. Boolean indexing hides the reserved delay during fitting. Repeat with all seven masks and compare the mean absolute errors. Preserve the first series as one case.'],
    resampling:['What interval would you expect if copies were treated as independent?',
      'means = a[:,1]\nprint(np.histogram(means,bins=16)[0].tolist())\nprint("Percentile limits",np.quantile(means,[.025,.975]))',
      'x = np.array([-2,0,1,1,2,3,3,settings[-1]["last"]])\nprint("Bootstrap SD",means.std())\nprint("Whole-person target", x.std()/np.sqrt(len(x)))',
      'Histogram indices show bins from low to high. Compare the simulated spread with the exact conditional standard deviation for eight independent draws from the empirical distribution. Explain the change when copies are sampled separately.'],
    backdoor:['When does a pooled risk contrast match the intervention?',
      'mass, risk, joint = [col.reshape(2,2) for col in a[:,2:].T]\nprint(risk.ravel().tolist())',
      'print("Pooled contrast",np.diff(joint.sum(axis=1)/mass.sum(axis=1)))\nprint("Equal strata",np.diff(risk @ [.5,.5]))',
      'Rows index treatment, columns index strata. The plot reads across rows in order. Replace the equal weights by target prevalences .2 and .8. Defend your choice of graph before interpreting the result as an effect.'],
    habituate:['Can the same familiar response support opposite interpretations?',
      'repeat = a[:,2]\nprint((a[:,1]-repeat).tolist())',
      'print("Successive ratios",repeat[1:]/repeat[:-1])\nprint("Peak contrast",np.max(a[:,1]-repeat))',
      'Ratios between consecutive repeats identify a product. Find another factorization by swapping the two declines within their allowed ranges. Compare the change trials using arrays[0] and arrays[1] after recording both.'],
    boundaries:['Which transitions have no observed evidence?',
      'counts = np.zeros((3,3))\nnp.add.at(counts,tuple(a[:,1:3].astype(int).T),1)\nprint(counts.ravel().tolist())',
      'C = counts + settings[-1]["smooth"]\ntot = C.sum(axis=1,keepdims=True)\nprint("Conditional rows",np.divide(C,tot,out=np.full_like(C,np.nan),where=tot>0))',
      'Each adjacent pair adds one count, including repeats. Rows are ba, di and go. NaN denotes a row with no denominator. Compute probabilities in the reverse direction from the transposed counts. Can the two methods predict different boundaries?'],
    inheritance:['Does the weighted rule explain the average first step?',
      'p = a[:-1,1]\ns = settings[-1]\nq = s["vertical"]/100\ndef W(t): return p*t/(1-p+p*t)\nmu = q*W(s["fitness"])+(1-q)*W(s["prestige"])\nprint((a[1:,1]-mu).tolist())',
      'rng = np.random.default_rng(137)\nfirst = rng.binomial(20,mu[0],size=5000)/20\nprint("First generation mean",first.mean(),"expected",mu[0])\nprint("One-step check",np.max(abs(mu-a[1:,2])))',
      'Generate 5,000 independent first generations. Compare the simulated standard deviation with √(μ(1−μ)/20). Change the sampling unit from independent learners to a single shared tutor. How should the variance change?'],

    neuro:['Where is the rate error largest? Predict what halving the observation interval will do.',
      'd, exact, grid = a.T\nerror = exact - grid\nprint(error.tolist())',
      'peak = int(np.argmax(error))\nprint("Drive (mV), shortfall (Hz)", d[peak], error[peak])\nprint("Mean absolute shortfall", np.abs(error).mean())',
      'Transposing turns each column into a row for unpacking. The plotted index equals drive in mV. Compare mean absolute error above threshold with the mean over all settings. Explain the difference. Changing only the selected drive leaves this sweep unchanged.'],
    psych:['Does balancing the order remove the average drift bias? Predict the sign of the observed interaction.',
      'AN, AC, BN, BC = a[:,4:8].T\nx = (BC - BN) - (AC - AN)\nprint(x.tolist())',
      'from itertools import product\ns = np.array(list(product([-1,1], repeat=len(x))))\nprint("Mean ms", x.mean())\nprint("Two-sided p", (np.abs(s @ x) >= abs(x.sum())).mean())',
      'Array indices start at zero. Columns 4 through 7 are the four cell means. Each row of s is a sign assignment. Multiplying by x forms all null sums. Compare against column 3 and audit whether order makes sign exchangeability plausible.'],
    computation:['Will the very first step reduce loss? Check for a stationary point.',
      'print(a[:,3].tolist())\nprint("First gradient", a[0,6:8])',
      'eta = settings[-1]["step"]\npred = a[:-1,4:6] - eta*a[:-1,6:8]\nprint("Max update error", np.abs(pred-a[1:,4:6]).max())\nprint("Loss increases", int((np.diff(a[:,3]) > 0).sum()))',
      'A colon selects a range, excluding its upper endpoint. Compare the prediction from each row except the last to the next observed weights. A zero update error checks consistency. Test the supplied derivatives separately by perturbing each parameter.'],
    mind:['Does any relation satisfy the shared claim and violate the local one?',
      'local, shared = a[:,1:3].T.astype(bool)\ncounter = local & ~shared\nprint([int(local.sum()), int(shared.sum()), int(counter.sum())])',
      'print("Reverse countermodels", int((shared & ~local).sum()))\nprint("First three forward cases", a[counter,0][:3].astype(int))',
      'Each row is a possible relation. & requires both conditions, and ~ complements a Boolean array. Index 0, 1 and 2 in the plot count local, shared and local-only models. Inspect a countermodel by setting its relation number in the lab. Prove the reverse implication for arbitrary domains.'],
    language:['How much can repeated training items change evaluation accuracy?',
      'gold, lookup, rule, count = a[:,1:5].T\nknown = settings[-1]["train"]\nnew = a[:,0] > known',
      'for guess in [lookup,rule]:\n    ok = gold == guess\n    print([float(np.average(ok,weights=count)),float(ok[new].mean())])',
      'Each pair gives frequency-weighted accuracy and unseen-type accuracy. The plot shows the first pair for lookup. Change the number of known repeats, then replace frequency weighting with equal class weighting. What changes if an exceptional form is held out?'],
    culture:['How closely will simulated disagreement follow its expectation?',
      'observed, theory = a[:,1:3].T\nprint((observed-theory).tolist())',
      'print("RMS discrepancy", np.sqrt(np.mean((observed-theory)**2)))\nprint("Final fixed fraction", a[-1,5])',
      'Index is generation. Each point subtracts the recurrence from the simulation mean. Neighboring discrepancies share ancestry. Compare the error over fresh seeds before attributing a difference to the number of histories.']
  };
  for(const [id,d] of Object.entries(PythonPath)){
    cases[id]=[d.name,d.source||'Constructed practice observations in the cells.'];
    analyses[id]=[d.predict,d.code[1],d.code[2],d.assignment];
  }
  function dataset(key,runs){
    if(Object.hasOwn(PythonPath,key))return {model:key,columns:key==='grades'?['G1','G2','G3','frequency']:[],
      records:[{params:{source:cases[key][1]},at:null,rows:key==='grades'?GradeCounts:[]}]};
    if(Object.hasOwn(cases,key))return {model:key,columns:({recording:['second','open_uV','closed_uV'],alarms:['hits','false flags'],updating:['outcome']})[key],
      records:[{params:{source:cases[key][1]},at:null,rows:key==='recording'?EEGData['01'].values.map((v,i)=>[5+i/160,v,EEGData['02'].values[i]]):key==='alarms'?[[8,9],[5,0],[0,0]]:[[1],[1],[0],[0]]}]};
    const m=topic(key).lab,model=StudyModels.labs[m];
    const recent=runs.filter(r=>r.lab===m).slice(-2);
    if(!recent.length)recent.push({params:StudyModels.defaults(m),at:null});
    return {model:m,columns:model.csv.split(','),records:recent.map(({params,at})=>({params,at,rows:model.run(params).rows}))};
  }
  const intro='import numpy as np, json\nrecords = json.loads(atlas_json)["records"]\nsettings = [r["params"] for r in records]\narrays = [np.array(r["rows"]) for r in records]\na = arrays[-1]  # latest observation matrix\nprint(settings, a.shape)';
  for(const [key,[,second,third]] of Object.entries(analyses)){
    languages['science-'+key]=[languages.science[0],[PythonPath[key]?.code[0]||intro,second,third]];
  }
  function cacheStatus(){
    const panel=document.getElementById('runtime-status');
    if(!panel)return;
    (async()=>{
      const cache=await globalThis.caches?.open('atlas-cpython-0283');
      if(!cache)throw Error();
      const keys=new Set((await cache.keys()).map(x=>x.url));
      const count=Object.keys(pack).filter(k=>keys.has(new URL('../runtime/science/'+k,location.href).href)).length;
      panel.textContent=count===6?'Python pack cached · integrity checked on each run.':'Python pack · '+count+'/6 files cached. Run once online to finish setup.';
    })().catch(()=>panel.textContent='Local cache unavailable. Python needs an online connection.');
  }
  async function worker({data:{lang,source,lib,wasm,files,datasetJSON}}) {
    let output='';
    const append=x=>{output=(output+String(x)+'\n').slice(0,3000);};
    try {
      if(lang==='science') {
        const decode=k=>new TextDecoder().decode(files[k]);
        const base='https://offline.invalid/';
        self.fetch=async url=>{
          const k=String(url).slice(base.length);
          if(!String(url).startsWith(base)||!Object.hasOwn(files,k))throw Error('Unavailable package.');
          return new Response(files[k],{headers:{'Content-Type':k.endsWith('wasm')?'application/wasm':'application/octet-stream'}});
        };
        const init=Function(decode('pyodide.asm.js')+'\n;'+decode('pyodide.js')+'\n;return globalThis.loadPyodide;')();
        const py=await init({indexURL:base,packageBaseUrl:base,lockFileContents:decode('pyodide-lock.json'),stdout:append,stderr:append,stdin:()=>null});
        await py.loadPackage('numpy',{messageCallback:()=>{}});
        if(datasetJSON)py.globals.set('atlas_json',datasetJSON);
        py.runPython(source);
      } else if(lang==='python') {
        const moduleURL='data:text/javascript;charset=utf-8,'+encodeURIComponent(new TextDecoder().decode(lib));
        const {loadMicroPython}=await import(moduleURL);
        const local='https://offline.invalid/micropython.wasm';
        self.fetch=async url=>{
          if(String(url)!==local)throw Error('Network unavailable.');
          return new Response(wasm,{headers:{'Content-Type':'application/wasm'}});
        };
        const mp=await loadMicroPython({url:local,heapsize:1048576,stdout:append,stderr:append,stdin:()=>null});
        mp.runPython(source);
      } else {
        Function('print','"use strict";\n'+source)(v=>append(typeof v==='string'?v:JSON.stringify(v)));
      }
      postMessage(output||'Executed. Use print(value) for output.');
    } catch(e) {postMessage((output+'Error · '+String(e)).slice(0,3100));}
  }
  function launch(lang,source,finish,datasetJSON) {
    const frame=document.createElement('iframe');
    frame.hidden=true;frame.title='Isolated notebook';frame.sandbox='allow-scripts';
    let active=true;
    const controller=new AbortController();
    function stop(){
      active=false;controller.abort();clearTimeout(timer);window.removeEventListener('message',receive);frame.remove();
    }
    function done(s){if(active){stop();finish(s);}}
    function receive(e){if(e.source===frame.contentWindow&&typeof e.data==='string') done(e.data.slice(0,3100));}
    const seconds=lang==='science'?30:6;
    const timer=setTimeout(()=>done('Stopped after '+seconds+' seconds.'),seconds*1000);
    window.addEventListener('message',receive);
    const bridge=()=>{
      onmessage=e=>{
        if(e.source!==parent)return;
        const w=new Worker('data:text/javascript;charset=utf-8,'+encodeURIComponent(e.data.program));
        w.onmessage=m=>{if(typeof m.data==='string')parent.postMessage(m.data.slice(0,3100),'*');w.terminate();};
        w.onerror=()=>parent.postMessage('Runtime unavailable. Check support for workers and WebAssembly.','*');
        w.postMessage(e.data.input);
      };
    };
    frame.srcdoc='<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\' \'unsafe-eval\' data:; worker-src data:; connect-src \'none\'"><script>('+bridge.toString()+')()<\/script>';
    frame.onload=async()=>{
      try {
        const input={lang,source,datasetJSON};
        if(lang==='science')input.files=await scientificFiles(controller.signal);
        if(lang==='python') {
          const load=async ext=>{
            const url='../runtime/micropython.'+ext;
            const r=(await globalThis.caches?.match(url).catch(()=>null))||await fetch(url);
            if(!r.ok)throw Error();
            return r.arrayBuffer();
          };
          [input.lib,input.wasm]=await Promise.all([load('mjs'),load('wasm')]);
        }
        if(active)frame.contentWindow.postMessage({program:'onmessage='+worker.toString(),input},'*');
      } catch {done('Runtime unavailable. Reconnect to complete the offline installation.');}
    };
    document.body.append(frame);
    return stop;
  }
  function create(ui) {
    const {get,esc,tag,button,title,link,field,box,details,date,save,download,render}=ui;
    const one=k=>document.getElementById(k);
    let cancel,lang,key,science,observations;
    const history=()=>{
      try {
        const a=JSON.parse(get().notes['log-'+lang]||'[]');
        return a.filter(r=>typeof r?.out==='string'&&typeof r.source==='string'&&Number.isSafeInteger(r.at)&&[0,1,2].includes(r.i)).slice(0,5);
      }catch{return [];}
    };
    const source=()=>languages[lang][1].map((s,i)=>get().notes['cell-'+lang+i]??s);
    function result(out) {
      let graph='';
      for(const row of out.split('\n')) {
        try {
          const a=JSON.parse(row);
          if(Array.isArray(a)&&a.length>1&&a.length<=100&&a.every(v=>Number.isFinite(v)&&Math.abs(v)<1e9)) {
            graph=Instruments.plot(a.map((x,i)=>[i,x]),'index',['Output']);break;
          }
        }catch{}
      }
      return '<pre>'+esc(out)+'</pre>'+graph;
    }
    const log=()=>history().map(r=>details(date(r.at)+' · through cell '+(r.i+1),(r.settings?'<pre>'+esc(JSON.stringify(r.settings))+'</pre>':'')+'<pre>'+esc(r.source)+'</pre>'+result(r.out))).join('')||'<p>No runs yet.</p>';
    function view(k,which) {
      science=k==='science';
      key=science&&Object.hasOwn(analyses,which)?which:null;
      observations=key?dataset(key,get().runs):null;
      lang=key?'science-'+key:science?k:k==='js'?'js':'python';
      if(science)queueMicrotask(cacheStatus);
      const d=PythonPath[key], path=Object.keys(PythonPath), ix=path.indexOf(key);
      const syllabus='<div class="sources">'+path.map(i=>link('compute/science/'+i,PythonPath[i].name)).join('')+'</div>';
      const panel=d?box(d.name,tag('Scientific Python · '+(ix+1)+' of '+path.length)+
        (ix?'<p>'+link('compute/science/'+path[ix-1],'← '+PythonPath[path[ix-1]].name)+'</p>':'<p>Start here without coding experience. Use the practice cells first, then rewrite them for your own investigation.</p>')+
        (d.need?'<p>'+link('unit/'+d.need,'Prior study · '+Degree.unit(d.need).title)+'</p>':'')+
        '<p>'+esc(cases[key][1])+'</p>'+d.lesson.map(t=>'<p>'+esc(t)+'</p>').join('')+
        (d.school?'<p>'+link('school/'+d.school,'Review the school investigation')+' · '+link('specialize/'+d.school,'Continue to the advanced project')+'</p>':'')+
        readAlong(d.ref,d.focus)+(key==='grades'?readAlong('cohort14','Read the cohort checklist after drafting. Audit participants, missing values and bias. List two reporting gaps you cannot resolve from these columns.')+'<p><a href="https://creativecommons.org/licenses/by/4.0/">Data license · CC BY 4.0 ↗</a></p>':'')):key?box(label(key),
        '<p>'+esc(analyses[key][3])+'</p><p>Column order · '+esc(observations.columns.join(', '))+'</p><p>'+
        (cases[key]?cases[key][1]:observations.records[0].at===null?'Practice data from the default simulation.': 'Using your latest '+observations.records.length+' recorded setting(s), regenerated from parameters. Use arrays[0] for the earlier run when two are available.')+
        '</p>'+observations.records.map(x=>'<pre>'+esc(JSON.stringify(x.params))+'</pre>').join('')+
        (cases[key]?link('inquiry/'+({recording:4,alarms:2,updating:5})[key],'Return to investigation →'):Object.hasOwn(Workshops,key)?link('work/'+key+'/lab','Record a condition →')+' · '+link('work/'+key+'/build','Return to assignment →'):link('unit/'+key,'Return to lesson and record conditions →'))):'';

      return title('Computational Modeling Institute','Research notebook','Edit a cell, then run from the top through that cell. Each execution starts fresh. Print a short numeric list to draw a trace.')+
        '<div class="actions">'+link('compute/python','MicroPython','btn'+(lang==='python'?' primary':''))+link('compute/science','CPython + NumPy','btn'+(science?' primary':''))+link('compute/js','JavaScript','btn'+(lang==='js'?' primary':''))+link('code/ode','Graded examples →')+'</div>'+
        (d?details('Scientific Python · all assignments',syllabus):'<p>'+link('compute/science/samples','Learn scientific Python from the beginning →')+'</p>')+
        (science?'<p id="runtime-status" role="status"></p>'+details('Analyze lesson and workshop data',Object.keys(analyses).map(k=>link('compute/science/'+k,label(k))).join(' · ')):'')+
        '<div class="layout"><div>'+panel+box('01 · Question',field('question-'+lang,key?analyses[key][0]:science?'What would a constant-only predictor miss? Predict the slope.':'How will step size change the error at a fixed time? Commit a prediction.',2))+
        source().map((s,i)=>box('0'+(i+2)+' · '+(d?['Set up','Trace the steps','Check the output']:key?['Load observations','Construct the contrast','Check predictions']:science?['Build a design matrix','Fit a line','Inspect residuals']:['Set parameters','Simulate','Check error'])[i],
          '<label>'+languages[lang][0]+' · cell '+(i+1)+'<textarea spellcheck="false" autocapitalize="off" rows="'+(i===1?8:5)+'" class="script" data-note="cell-'+lang+i+'" maxlength="3000">'+esc(s)+'</textarea></label>'+
          '<div class="actions">'+button('execute-'+i,'Run through here','btn primary')+button('halt','Stop')+'</div><div id="cellout'+i+'" role="status"></div>')).join('')+
        box('05 · Interpretation',(d?'<p>'+esc(d.assignment)+'</p>'+details('Debug a smaller case','<p>'+esc(d.debug)+'</p>'):'')+field('interpret-'+lang,d?'Report your tests, observations, reasoning and limits. Self-review only.':'Which result challenges the approximation? Name an assumption, report an error and specify the next experiment.',4)+button('document','Export notebook · JSON')+(d?details('Compare after your attempt','<p>'+esc(d.check)+'</p>')+(path[ix+1]?link('compute/science/'+path[ix+1],PythonPath[path[ix+1]].name+' →'):link('work','Apply in a research workshop →')):''))+'</div><aside>'+
        box(d?'How to study this notebook':'Numerical investigation',(d?'<p>Write the prediction, run each cell and locate the first line where the result surprises you. Open Mentor for help with the latest stored error. An error can be a useful test of a rule.</p><p>Each run begins with a fresh environment. Changes to cells stay on this device. Export before replacing the example for the independent task.</p>':key?'<p>Each run starts with atlas_json, a string containing the numeric observations and settings shown here. No personal notes are sent to the worker. Export now to freeze these inputs. Model notebooks refresh with your recorded conditions. The inquiry examples and EEG excerpts have fixed inputs.</p>':science?'<p>First run downloads a separate 15 MiB CPython and NumPy pack, cached if space allows. The matrix rows are trials. The first column gives an intercept and the second gives stimulus strength. Replace the response vector with your own numbers. Least squares chooses weights to minimize the sum of squared residuals. Compare predictions against a constant mean, then reserve the last trial for testing. RMSE is the square root of mean squared residuals.</p>'+link('unit/nullspace','Interpret the design →'):'<p>Euler changes voltage by h(S − V)/τ. The reference starts at −70 mV with equilibrium −50 mV. If you alter either, update the −20 mV gap in cell 3. To halve h at fixed time, double the step count in both cells.</p>'+link('unit/euler','Read the derivation →'))+
          '<p>MicroPython is a compact Python implementation. Use built-in math and lists. Choose CPython for NumPy. Run trusted code only. No network or extra package installation. Workers stop after six seconds, or thirty for CPython. Use short outputs and avoid large allocations.</p>'+
          details('Reset this language','<p>Replace all three cells with the original example. Notes and recent runs stay.</p>'+button('factory','Restore cells')))+
        box('Recent runs','<p>Last five small runs, subject to a 16,000-character log limit. Export before replacing work.</p><div id="runlog">'+log()+'</div>')+'</aside></div>';
    }
    function stop(){cancel?.();cancel=null;}
    function action(a){
      if(a==='halt'){stop();return;}
      if(a==='factory'){source().forEach((_,i)=>delete get().notes['cell-'+lang+i]);save();render();}
      if(a==='document')download('research-'+lang+'.json',JSON.stringify({version:StudyProgram.version,runtime:languages[lang][0],dataset:observations||undefined,cells:source(),question:get().notes['question-'+lang],interpretation:get().notes['interpret-'+lang],runs:history()},null,2),'application/json');
      if(!a.startsWith('execute-'))return;
      stop();
      const i=+a.slice(-1),code=source().slice(0,i+1).join('\n'),el=one('cellout'+i);
      el.textContent=science?'Loading CPython and NumPy…':'Running…';
      const halt=launch(science?'science':lang,code,out=>{
        if(science)cacheStatus();
        cancel=null;el.innerHTML=result(out);
        const runs=[{i,at:Date.now(),source:code,out,settings:observations?.records.map(({at,params})=>({at,params}))},...history()].slice(0,5);
        while(JSON.stringify(runs).length>16000)runs.pop();
        if(!runs.length){el.append(' Too large for history.');return;}
        get().notes['log-'+lang]=JSON.stringify(runs);save();one('runlog').innerHTML=log();
      },observations?JSON.stringify(observations):undefined);
      cancel=()=>{halt();el.textContent='Execution stopped.';};
    }
    return {view,action,stop};
  }
  async function cacheScience(){
    if(!globalThis.caches)throw Error('Cache storage unavailable');
    await scientificFiles();
    const cache=await caches.open('atlas-cpython-0283');
    for(const file of Object.keys(pack))
      if(!await cache.match(new URL('../runtime/science/'+file,location.href))) throw Error('Incomplete scientific cache');
  }
  globalThis.ComputeBook={create,cacheScience};
})();
