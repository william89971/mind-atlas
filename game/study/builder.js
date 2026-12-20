(() => {
  const {units,version}=StudyProgram;
  const {labs,defaults}=StudyModels;
  const find=id=>units.find(u=>u.id===id);
  const variables=u=>Object.entries(labs[u.lab].controls).filter(([k])=>u.lab!=='retention'||['person','hold'].includes(k));
  function valid(a) {
    const unit=find(a?.unit);
    if(!unit||!(a.version===version||['1.5.0','1.6.0','1.7.0'].includes(a.version)||['1.3.0','1.4.0'].includes(a.version)&&!Object.hasOwn(Pathways.courses,Degree.course(a.unit).id)||a.version==='1.2.0'&&!CollegeCatalog.ids.includes(Degree.course(a.unit).id)||a.version==='1.1.0'&&['signal','memory'].some(id=>StudyProgram.courses.find(c=>c.id===id).units.includes(a.unit)))||typeof a.prompt!=='string'||!a.prompt.trim()||a.prompt.length>1200||
      Object.keys(a).sort().join(',')!=='first,prompt,second,unit,variable,version'||a.first===a.second) return false;
    const range=variables(unit).find(([k])=>a.variable===k)?.[1];
    return !!range&&[a.first,a.second].every(x=>Number.isFinite(x)&&x>=range[1]&&x<=range[2]&&
      Math.abs((x-range[1])/range[3]-Math.round((x-range[1])/range[3]))<1e-6);
  }
  function runs(a,prediction,at=Date.now()) {
    if(!valid(a)||!prediction.trim()) throw Error('Check the assignment and prediction.');
    const lab=find(a.unit).lab;
    return [a.first,a.second].map(x=>({at,unit:a.unit,lab,params:{...defaults(lab),[a.variable]:x},prediction:a.prompt+' — '+prediction}));
  }
  function route(u) {
    const needed=new Set();
    function add(v) {if(!needed.has(v.id)) {needed.add(v.id);Campus.needs(v).map(find).forEach(add);}}
    add(u);
    return units.filter(t=>needed.has(t.id));
  }
  function render(k,ui,a) {
    const {title,esc,box,link,button,details}=ui;
    const u=find(k)||find('fit');
    const chosen=a?.unit===u.id?a:null;
    const opts=variables(u).map(([key,[label]])=>'<option value="'+key+'"'+(chosen?.variable===key?' selected':'')+'>'+esc(label)+'</option>').join('');
    return title('Teaching studio','Build a comparison','Pair a lesson with two conditions and a defense. Share the assignment JSON without grades or notes. The recipient can open it here offline.')+
      details('Choose a lesson · '+esc(u.title),'<div class="options">'+units.map(v=>link('builder/'+v.id,v.title,v===u?'selected':'')).join('')+'</div>')+
      '<div class="layout"><section>'+box(u.title,'<p>'+esc(u.objective)+'</p><form id="assignment" data-unit="'+u.id+'">'+
        '<label>Question<textarea required maxlength="1200" name="prompt">'+esc(chosen?.prompt||u.write)+'</textarea></label>'+
        '<label>Change one variable<select name="variable" id="variable">'+opts+'</select></label><div id="levels"></div>'+
        '<p>All other parameters use model defaults. Check that the contrast is scientifically meaningful before sharing.</p>'+
        button('assignment-file','Download assignment')+
        '<label>Student prediction<textarea maxlength="2000" name="prediction" required></textarea></label><button class="btn primary">Run both conditions</button></form><p id="assignment-status" role="status"></p><div id="paired"></div>')+
        '</section><aside>'+box('Open an assignment','<label>Assignment JSON<input type="file" id="assignment-load" accept=".json"></label><p id="load-status" role="status">'+(chosen?'Loaded. Inspect the settings and write a prediction.':'Supported Study versions and listed parameters only.')+'</p>')+
        box('Learning sequence','<div class="sources">'+route(u).map((v,i)=>link('unit/'+v.id,(i+1)+' · '+v.title)).join('')+
          link('paper/'+u.refs[0],'Examine the evidence →')+link('code/'+u.code,'Implement a model →')+link('check/'+u.id,'Assess this topic →')+'</div><p>'+esc(u.rubric)+'</p>')+'</aside></div>';
  }
  function levels(form,a) {
    const u=find(form.dataset.unit),key=form.elements.variable.value;
    const [,lo,hi,step,base]=labs[u.lab].controls[key];
    const use=a?.unit===u.id&&a.variable===key;
    form.querySelector('#levels').innerHTML=['first','second'].map((name,i)=>'<label>Condition '+(i?'B':'A')+' · '+lo+' to '+hi+'<input required type="number" name="'+name+'" step="'+step+'" min="'+lo+'" max="'+hi+'" value="'+(use?a[name]:i?(base===hi?lo:hi):base)+'"></label>').join('');
  }
  function read(form) {
    const {prompt,first,second,variable}=form.elements;
    return {version,unit:form.dataset.unit,prompt:prompt.value,variable:variable.value,first:first.valueAsNumber,second:second.valueAsNumber};
  }
  globalThis.Builder={render,levels,read,runs,valid,route};
})();
