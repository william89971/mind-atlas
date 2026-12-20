(() => {
  const {units,version}=StudyProgram;
  const {labs}=StudyModels;
  const day=86400000;
  const blank=()=>({schema:2,version,checks:[],recalls:[],notes:{},runs:[],results:[],exams:[],plans:[],params:{},code:{},searches:[]});
  function check(condition) {if(!condition) throw Error('Incompatible or damaged study file. Current work was kept.');}
  const plain=x=>x && typeof x==='object' && !Array.isArray(x);
  const str=x=>typeof x==='string' && x.length<=16000;
  const validId=x=>typeof x==='string'&&/^[a-z][a-z0-9-]*$/.test(x)&&!Object.hasOwn(Object.prototype,x);
  const exact=(o,keys)=>plain(o)&&Object.keys(o).sort().join('|')===keys.split(' ').sort().join('|');
  function validateCourse(program) {
    check(program.schema===1 && /^\d+\.\d+\.\d+$/.test(program.version));
    const seen=new Set();
    for(const [key,source] of Object.entries(program.papers)) {
      check(validId(key)&&source.length===7&&source.every(s=>str(s)&&s.trim())&&/^https?:\/\//.test(source[2]));
    }
    for(const u of program.units) {
      check(validId(u.id)&&!seen.has(u.id)&&u.requires.every(k=>seen.has(k)));
      check(Object.hasOwn(labs,u.lab)&&Object.hasOwn(StudyExercises,u.code)&&u.refs.length&&u.refs.every(k=>Object.hasOwn(program.papers,k)));
      check(['stage','objective','title','hook','predict','challenge','formula','takeaway','status','write','rubric'].every(k=>str(u[k])&&u[k].trim()));
      check(u.ideas.length>=2&&u.ideas.every(x=>x.length===2&&x.every(str)));
      check(u.tasks.length===3&&u.tasks.every(([q,v,h])=>str(q)&&Number.isFinite(v)&&str(h)));
      seen.add(u.id);
    }
    check(program.courses.length && new Set(program.courses.map(c=>c.id)).size===program.courses.length);
    for(const c of program.courses) {
      const order=new Set();
      check(validId(c.id)&&str(c.title)&&str(c.subtitle)&&c.units.length);
      for(const id of c.units) {
        check(seen.has(id)&&!order.has(id)&&program.units.find(u=>u.id===id).requires.every(k=>order.has(k)));
        order.add(id);
      }
    }
    for(const l of Object.values(labs)) check(Object.hasOwn(program.papers,l.ref));
    return true;
  }
  function validate(data) {
    const source=data?.version;
    const oldKeys='schema version notes runs results exams plans params code searches';
    if(data?.schema===1) {
      check(data.version==='1.0.0'&&exact(data,oldKeys));
      data={...data,schema:2,version,checks:[],recalls:[]};
    }
    if(data?.schema===2&&['1.1.0','1.2.0','1.3.0','1.4.0','1.5.0','1.6.0','1.7.0'].includes(data.version)) data={...data,version};
    check(exact(data,oldKeys+' checks recalls')&&data.schema===2&&data.version===version);
    for(const k of ['notes','params','code']) check(plain(data[k]));
    for(const [k,v] of Object.entries(data.notes)) check(validId(k)&&str(v));
    for(const [k,v] of Object.entries(data.code)) check(Object.hasOwn(StudyExercises,k)&&str(v));
    const time=t=>Number.isSafeInteger(t)&&t>=0&&t<8640000000000000;
    check(Assessment.validate(data.checks,exact,time,str,data.notes));
    check(Array.isArray(data.recalls)&&data.recalls.every((r,i)=>Recall.valid(r,exact,time,str)&&(i===data.recalls.length-1||r.end!==null)));
    const params=(id,p)=>Object.hasOwn(labs,id)&&plain(p)&&Object.keys(p).length===Object.keys(labs[id].controls).length&&
      Object.entries(labs[id].controls).every(([k,[,lo,hi,step]])=>Number.isFinite(p[k])&&p[k]>=lo&&p[k]<=hi&&Math.abs((p[k]-lo)/step-Math.round((p[k]-lo)/step))<1e-6);
    for(const [k,v] of Object.entries(data.params)) check(params(k,v));
    for(const k of ['runs','results','exams','plans']) check(Array.isArray(data[k]));
    check(Array.isArray(data.searches)&&data.searches.every(SearchStudy.validate));
    for(const r of data.runs) check(exact(r,'lab params at unit prediction')&&time(r.at)&&params(r.lab,r.params)&&str(r.prediction)&&
      typeof r.unit==='string'&&(r.unit===''||units.some(u=>u.id===r.unit&&u.lab===r.lab)||ExamForms.lessons[r.unit]?.lab===r.lab));
    for(const r of data.results) check((exact(r,'id at form value')||exact(r,'id at form value assisted')&&r.assisted===true)&&typeof r.id==='string'&&(units.some(u=>u.id===r.id)||Object.hasOwn(ExamForms.lessons,r.id))&&time(r.at)&&[0,1].includes(r.form)&&Number.isFinite(r.value));
    const exams=data.exams.map(r=>ExamForms.migrate(r,source,exact,time,str));
    for(const r of data.plans) check(exact(r,'at question prediction design start')&&time(r.at)&&str(r.question)&&str(r.prediction)&&str(r.design)&&Number.isInteger(r.start)&&r.start>=0&&r.start<=data.runs.length);
    return {...data,exams};
  }
  // One atomic setItem publishes a validated replacement. During an upgrade,
  // write an exact rollback file first. A full store must leave the old key intact.
  function openStore(storage,key) {
    const backupKey=key+'-before-1.8.0';
    let raw=storage.getItem(key);
    const saved=raw===null ? null : JSON.parse(raw);
    const initial=raw===null ? blank() : validate(saved);
    let migrating=raw!==null && saved.version!==version;
    function rollback() {return storage.getItem(backupKey);}
    function commit(data) {
      const next=JSON.stringify(data);
      if (migrating) {
        check(storage.getItem(key)===raw);
        if (rollback()===null) storage.setItem(backupKey,raw);
      }
      // A storage event may still be queued in this tab.
      check(storage.getItem(key)===raw);
      storage.setItem(key,next);
      raw=next;
      migrating=false;
    }
    function replace(candidate) {
      const accepted=validate(candidate);
      commit(accepted);
      return accepted;
    }
    return {initial,commit,replace,rollback};
  }
  const correct=(unit,index,value)=>Math.abs(unit.tasks[index][1]-value)<.00051;
  function progress(data,u,now=Date.now()) {
    const history=data.results.filter(r=>r.id===u.id);
    let due=0, level=0, form=0, last=null;
    for(const r of history) {
      last=ExamForms.practice(r).correct;
      if(r.assisted){if(!level)form=1-r.form;continue;}
      if(!last) {level=0; due=r.at+600000; form=1-r.form;}
      else if(!level || (r.at>=due && r.form===form)) {
        level=Math.min(5,level+1);
        due=r.at+[1,3,7,14,30][level-1]*day;
        form=1-r.form;
      }
    }
    const ready=due>0 && now>=due;
    const experiments=data.runs.filter(r=>r.unit===u.id);
    const compared=new Set(experiments.map(r=>JSON.stringify(Object.keys(labs[u.lab].controls).filter(k=>u.lab!=='retention'||!r.params.mode||!['amplitude','half','exponent'].includes(k)).map(k=>r.params[k])))).size>=2;
    const written=!!data.notes['reason-'+u.id]?.trim();
    const status=history.at(-1)?.assisted?'Guided practice':ready?'Review due':last===false?'Revisit':level>1?'Delayed pass':level?'Practice pass':experiments.length?'In progress':'Start';
    return {level,due,form,ready,status,compared,written,complete:!!level&&compared&&written};
  }
  function recommend(data,list,now=Date.now()) {
    const state=Object.fromEntries(list.map(u=>[u.id,progress(data,u,now)]));
    return list.filter(u=>state[u.id].ready).sort((a,b)=>state[a.id].due-state[b.id].due)[0] ||
      list.find(u=>!state[u.id].complete && u.requires.every(k=>state[k].complete)) || null;
  }
  globalThis.StudyCore={openStore,blank,validate,validateCourse,correct,progress,recommend,day};
})();
