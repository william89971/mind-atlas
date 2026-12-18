// Advanced work has its own typed activities. Only the original lesson IDs enter Campus.needs.
(() => {
  const read=id=>Object.hasOwn(Advanced,id)?Advanced[id]:null;
  function create({get,save,render,link,title,box,tag,field,details,text,esc}){
    const p=s=>'<p>'+esc(s)+'</p>';
    const key=(id,i)=>'specialization-v1-'+id+'-'+i;
    function view(id){
      const module=read(id);
      if(!module)return title('Schools','Choose a specialization','This path is unavailable.')+link('schools','All schools');
      const stage=(s,i)=>{
        const name=key(id,i);
        const value=text(name);
        const numeric=s.answer!==null;
        const saved=text(name+'-saved');
        const valid=numeric&&saved&&Number.isFinite(+saved);
        const result=valid?(Math.abs(+saved-s.answer)<.00051?'Calculation within tolerance.':'Revisit the calculation.'):'For reader judgment.';
        return box((i+1)+' · '+s.title,p(s.teach)+details('Study a worked example',p(s.example))+p(s.problem)+
          `<form data-special="${id}" data-stage="${i}">${numeric?
            '<label>Answer in '+esc(s.unit||'the stated units')+'<input type="number" step="any" required name="draft" data-note="'+name+'" value="'+esc(value)+'"></label>':
            field(name,'Argument and supporting evidence',4)}
            ${details('Ask for a hint',p(s.hint))}
            <button class="btn">Check your work</button>
            <div role="status" tabindex="-1">${saved?p('Practice · '+result)+p('Last answer · '+saved)+p(s.solution):''}</div>
          </form>`);
      };
      return link('school/'+id,'← '+UniversityCatalog.schools[id].title)+title('Specialization  /  Guided practice',module.title,
        'Study the examples, try each problem and compare your reasoning. Numeric feedback uses an absolute tolerance below 0.00051. Explanations and projects require a reader.')+
        '<div class="folio"><article class="uni-text">'+module.stages.map(stage).join('')+
        box('Independent project',p(module.project)+field(key(id,'project'),'Analysis, reasoning and limits',7)+details('Project criteria',p(module.rubric))+
          link('response/school-'+id,'Submit a project and return for a defense →','btn primary'))+
        box('Further reading · online',module.sources.map(([name,url,aim])=>'<p><a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(name)+' ↗</a><br>'+esc(aim)+'</p>').join(''))+
        '</article><aside class="margin">'+tag('Preparation')+module.needs.map(unit=>link('unit/'+unit,Degree.unit(unit).title)).join('')+
        link('compute/science','Scientific notebook')+link('notebook','Back up your drafts')+'</aside></div>';
    }
    function submit(form){
      const id=form.dataset.special;
      if(!id)return false;
      const index=Number(form.dataset.stage),name=key(id,index);
      const s=read(id).stages[index];
      const answer=s.answer===null?text(name):form.elements.draft.value;
      const output=form.querySelector('[role=status]');
      if(!answer){output.textContent='Write your response before comparing.';return true;}
      get().notes[name+'-saved']=answer;
      save();render();
      const result=document.querySelectorAll('form[data-special] [role=status]')[index];
      result.focus();result.scrollIntoView({block:'center'});
      return true;
    }
    return {view,submit};
  }
  globalThis.Specialization={create,read};
})();
