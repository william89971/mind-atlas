// Single registration point for the survey courses. Extra teaching metadata is kept outside the lesson schema.
(() => {
  const {courses,units}=StudyProgram;
  const extensions={},links=[];
  function course(id,title,subtitle) {
    const c={id,title,subtitle,units:[]};
    courses.push(c);
    return function register({key,name,stage,lab,code,refs,objective,hook,predict,ideas,formula,challenge,takeaway,status,write,rubric,tasks,term,bridge,probe,derive,requires}) {
      if(units.some(u=>u.id===key)) throw Error('Duplicate unit '+key);
      const sources=refs.split(' ');
      units.push({id:key,title:name,stage,lab,code,refs:sources,objective,hook,predict,ideas,formula,challenge,takeaway,status,write,rubric,tasks,requires:requires??c.units.slice(-1)});
      c.units.push(key);
      StudyTerms.push([...term,key,sources[0]]);
      links.push([key,...bridge]);
      Assessment.register(key,probe);
      extensions[key]={derive,course:id};
    };
  }
  globalThis.Foundations={course,links,extensions};
})();
