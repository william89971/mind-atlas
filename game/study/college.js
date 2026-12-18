// Course packs supply the prose and item functions. Only the adapter knows the survey schema.
(() => {
  const ids=[],stages=[],dependencies={},projects={},packs={};
  function source(id,name,who,url,kind,question,comment,critique) {
    if(Object.hasOwn(StudyProgram.papers,id)) throw Error(id);
    StudyProgram.papers[id]=[name,who,url,kind,question,comment,critique];
  }
  const epfl='https://neuronaldynamics.epfl.ch/online/';
  source('calculus','Single Variable Calculus','MIT OpenCourseWare · 18.01SC','https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/pages/syllabus/','Syllabus and course','How can a rate recover a total?','Use the differentiation and integration units to relate a tangent to accumulated area. Our event-rate example is synthetic.','Check dimensions on both sides of the fundamental theorem.');
  source('linear','Linear Algebra','Gilbert Strang · MIT OpenCourseWare 18.06SC','https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/syllabus/','Syllabus and course','Can distinct weights fit one measurement?','Read the null space and least squares units together. A direction perpendicular to all training rows is invisible to the loss.','Find a test row that reveals an invisible direction.');
  source('information','Information Theory, Inference, and Learning Algorithms','David J. C. MacKay · Cambridge University Press','https://www.inference.org.uk/itprnn/book.html','Textbook','How informative is a reliable inversion?','Consult the chapters on probability, entropy and noisy channels. Uncertainty about a symbol can vanish after an observation even when the observed label always differs.','Reconstruct a joint table and reverse every output label.');
  source('probability','CS109 · Probability for Computer Scientists','Stanford University','https://web.stanford.edu/class/cs109/','Course resources','How does conditioning change a sample space?','Compare the counting and conditional probability materials. Equally likely elementary outcomes can produce very unequal counts after grouping.','Derive a posterior by conditioning on the output column.');
  source('passive','Integrate-and-Fire Models','Gerstner, Kistler, Naud & Paninski · Neuronal Dynamics §1.3',epfl+'Ch1.S3.html','Computational textbook','Which part of a spike is modeled by a reset?','Separate passive integration from the event rule. Subthreshold voltage solves a differential equation. A threshold supplies a distinct modeling commitment.','Where would an explicit refractory interval enter the update?');
  source('hebbian','Models of Hebbian learning','Gerstner, Kistler, Naud & Paninski · Neuronal Dynamics §19.2',epfl+'Ch19.S2.html','Computational textbook','How can coactivation avoid runaway growth?','Compare multiplicative, decay and normalization mechanisms. The online Oja update includes a correction proportional to the squared output.','Derive the first-order change of the squared weight norm.');
  source('diffusionpaper','The Diffusion Decision Model: Theory and Data for Two-Choice Decision Tasks','Ratcliff & McKoon · Neural Computation (2008) · doi 10.1162/neco.2008.12-06-420','https://pmc.ncbi.nlm.nih.gov/articles/PMC2474742/','Model and empirical review','What can distinguish cautious decisions from poor evidence?','Read the accuracy and reaction-time distribution predictions together. Our fixed-start simulation omits important sources of variability and nondecision time in the paper.','Which omitted parameter might shift the leading edge of both time distributions?');
  source('networks','Networks, Crowds, and Markets','David Easley & Jon Kleinberg · Cambridge University Press','https://www.cs.cornell.edu/home/kleinber/networks-book/','Textbook','Can agreement reveal a transmission path?','Use the chapters on graph structure, homophily and diffusion to distinguish selection into ties from subsequent influence. The ring here fixes ties by design.','Draw two causal histories compatible with the same final graph.');
  source('parsing','Analyzing Sentence Structure','Bird, Klein & Loper · NLTK book ch. 8','https://www.nltk.org/book/ch08.html','Computational textbook','Which subproblems are shared by competing trees?','Compare recursive descent with chart parsing. A chart stores constituents by span. Our grammar tracks counts instead of all backpointers.','Construct a tree pair that shares the same bottom constituent.');
  source('rational','Decision Theory','Stanford Encyclopedia of Philosophy','https://plato.stanford.edu/entries/decision-theory/','Philosophical overview','When should a preference count as irrational?','Distinguish preferences, representations and decision rules. A representation theorem has substantive premises about the preference relation.','Challenge one axiom while preserving a coherent comparison of simple choices.');
  source('juries','Jury Theorems','Stanford Encyclopedia of Philosophy','https://plato.stanford.edu/entries/jury-theorems/','Philosophical overview','Does adding voters always help?','Check competence and independence conditions before interpreting a majority. Shared dependence can make a very large panel behave like one source.','Compare a panel of independent witnesses with a cascade of copies.');

  function course(id,title,subtitle,stage,lab,code,refs,needs,practicum,project) {
    const register=Foundations.course(id,title,subtitle);
    ids.push(id);stages.push(stage);Practicum.cases[id]=practicum;projects[id]=project;
    let first=true;
    return (key,name,objective,hook,predict,mechanism,worked,limit,formula,challenge,write,rubric,concept,definition,bridge,connection,practice,alternate,exam,probe,localLab=lab,localCode=code)=>{
      if(first) dependencies[key]=needs?needs.split(' '):[];
      first=false;
      const [problem,answer,,,hint]=probe(5,false);
      const [newCase,newAnswer,,,reason]=probe(6,true);
      packs[key]=id;
      register({key,name,objective,stage,lab:localLab,code:localCode,refs,hook,predict,
        ideas:[[concept,mechanism],['Work a case',worked],['Test the boundary',limit]],
        formula,challenge,takeaway:connection,status:StudyModels.labs[localLab].limit,write,rubric,
        tasks:[practice,alternate,exam],term:[concept,definition,predict],bridge:[bridge,connection],probe,
        derive:[['Set up the relation',predict,formula],['Check a worked step',problem,hint+' Result: '+answer],['Change the assumptions',newCase,reason+' Result: '+newAnswer]]});
    };
  }
  function project(id,name,goal,args,body,tests) {
    StudyExercises[id]=[name,goal,'function solve('+args+') {\n  // Write your implementation and add a boundary case.\n  return null;\n}', 'function solve('+args+') {\n  '+body+'\n}',tests];
  }
  globalThis.CollegeCatalog={ids,stages,dependencies,course,project,projects,packs};
})();
