// Authoring adapter for connected courses. Each diagnostic has a different, parameterized setting.
(() => {
  const {papers}=StudyProgram;
  const resources={},courses={},lessons={};
  function source(id,title,author,url,kind,focus,question,reason,activity){
    if(Object.hasOwn(papers,id))throw Error(id);
    papers[id]=[title,author,url,kind,question,reason,activity];
    resources[id]={focus,kind};
  }
  source('geometry','Linear transformations and matrices','Grant Sanderson · 3Blue1Brown','https://www.3blue1brown.com/lessons/linear-transformations/','Supplementary','Images of basis vectors','Where does a grid square go?','The columns tell us where the basis arrows land. Scale and add them to find any output. The lesson connects this construction to a transformed grid.','Make two columns parallel and identify two distinct inputs with the same image.');
  source('rowsview','The geometry of linear equations','Gilbert Strang · MIT OpenCourseWare 18.06','https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-1-the-geometry-of-linear-equations/','Supplementary','04:20–08:39 rows · 08:39–16:41 columns · transcript available','Why can a column sum and two dot products agree?','Rows describe constraints and columns describe combinations of directions. Both compute the same linear map.','Express one measured response both ways. Try a signed input.');
  source('popcode','Neuronal population coding of movement direction','Georgopoulos, Schwartz & Kettner · Science 233 (1986)','https://doi.org/10.1126/science.3749885','Advanced','Original study · motor cortex','What information can be distributed across cells?','A population vector combines contributions weighted by activity and oriented by preferred direction. The synthetic wheel tests a mathematical consequence of ideal spacing. It is not a reconstruction of those recordings.','Identify assumptions about baseline, tuning and the set of sampled cells.');
  source('neuroview','GLMs for Encoding','Neuromatch Academy · Computational Neuroscience W1D3 tutorial 1','https://compneuro.neuromatch.io/tutorials/W1D3_GeneralizedLinearModels/student/W1D3_Tutorial1.html','Advanced','Stimulus history and retinal responses','What is the predicted quantity?','An encoding model predicts activity given a stimulus. A temporal filter allows previous inputs to matter. The classroom direction wheel has no such temporal filter.','Draw the data matrix for three time lags. Keep tutorial data at the source.');
  source('partials','Partial derivatives','MIT OpenCourseWare · 18.02SC unit 2','https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/pages/2.-partial-derivatives/','Supplementary','Gradient and directional derivatives','What changes in a slice through a surface?','A partial derivative fixes every other coordinate. The gradient combines these rates to predict local change along an arbitrary displacement.','Draw the slice at fixed v before choosing an update direction.');
  source('chainview','Backpropagation calculus','Grant Sanderson · 3Blue1Brown','https://www.3blue1brown.com/lessons/backpropagation-calculus/','Supplementary','Computational dependencies','How does an early weight affect a late loss?','Follow intermediate variables. A local derivative transports a change to the next variable. Reconcile squared loss here with the half squared loss used in our lab.','Trace one path and then draw a second path that shares the weight.');
  source('ridgefit','Linear models','scikit-learn contributors · User Guide §1.1.2','https://scikit-learn.org/stable/modules/linear_model.html','Advanced','Ridge regression','Can two predictors explain the same measurements?','A quadratic coefficient penalty favors smaller norms and changes what is optimized. The classroom model penalizes every coefficient and has no separate intercept.','Compare with a fit using fit_intercept=False. Match objective scaling before comparing predictions.');
  source('boottext','The Bootstrap','Adhikari, DeNero & Wagner · Computational and Inferential Thinking §13.2','https://inferentialthinking.com/chapters/13/2/bootstrap/index.html','Supplementary','Resampling from an observed sample','Why return a selected observation to the pool?','The empirical distribution assigns equal mass to each sampled unit. Sampling with replacement permits repeats and omissions. The method cannot supply a missing population.','Describe one plausible source of dependence between observations.');
  source('covertext','Confidence Intervals','Adhikari, DeNero & Wagner · Computational and Inferential Thinking §13.3','https://inferentialthinking.com/chapters/13/3/confidence-intervals/index.html','Supplementary','Repeated sampling interpretation','Which quantity varies across repetitions?','A confidence procedure generates a different interval for each sample. To evaluate coverage, repeat the whole sampling experiment with a known target.','Contrast this repetition with increasing the number of resamples of one dataset.');
  source('reanalysis','Replication and Analysis of Ebbinghaus’ Forgetting Curve','Murre & Dros · PLOS ONE (2015) · CC BY 4.0','https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0120644','Advanced','Table 3 · Dros and Ebbinghaus columns','What is the independent unit?','We reuse the published Q values with nominal delays converted to hours. The columns describe separate historical series. Seven delays are not seven people. Our model comparison asks a new predictive question.','Verify the first and last entries and document a difference between the studies.');
  source('dagtext','Expressing causal questions as DAGs','Barrett, D’Agostino McGowan & Gerke · Causal Inference in R, chapter 4','https://www.r-causal.org/chapters/04-dags','Supplementary','Common causes and colliders','Can an additional control introduce bias?','The direction of arrows matters for adjustment. Conditioning can close a path through a shared cause or open one through a shared effect. The picture expresses assumptions.','Construct a rival graph for exactly the same three measured variables.');
  source('countercause','Counterfactual Theories of Causation','Peter Menzies & Helen Beebee · Stanford Encyclopedia of Philosophy','https://plato.stanford.edu/entries/causation-counterfactual/','Advanced','Dependence and preemption','Does causation always require a different outcome without the event?','A backup cause could act in the absence of the actual cause. Simple dependence then misses an intuitive case of causation. Distinguish causal attribution from population effects.','State the closest alternative you are comparing and defend which features you hold fixed.');
  source('infant','Infant Visual Habituation','Colombo & Mitchell · Neurobiology of Learning and Memory (2009)','https://pmc.ncbi.nlm.nih.gov/articles/PMC2758574/','Supplementary','Procedures and interpretation','What besides learning can shorten a look?','Experimenters measure changes in looking under repeated presentation. A criterion for stopping and the choice of novel stimulus influence what a comparison means.','Compare a fixed familiarization window with an individual stopping rule.');
  source('segpaper','Statistical learning by 8-month-old infants','Saffran, Aslin & Newport · Science (1996)','https://doi.org/10.1126/science.274.5294.1926','Advanced','Abstract · segmentation from continuous speech','Must word boundaries be explicitly marked?','The paper reports evidence for learning distributional structure from a brief artificial speech exposure. Segmenting units and knowing what those units mean are different achievements. The lab uses original tokens.','Design a test controlling syllable frequency while changing conditional probabilities.');
  source('evolearn','Biased transmission','Alex Mesoudi · Simulation Models of Cultural Evolution in R, model 3','https://amesoudi-abmtutorial.share.connect.posit.cloud/model3.html','Supplementary','Content bias','Can variant frequencies shift without reproductive differences?','Preference for a particular variant can alter its chance of transmission. Distinguish content bias from a preference for an influential model. Our weighted tutor rule specifies an aggregate sampling advantage.','Identify an observation that separates model identity from content.');
  source('natselect','Natural selection','Understanding Evolution · University of California Museum of Paleontology','https://evolution.berkeley.edu/evolution-101/mechanisms-the-processes-of-evolution/natural-selection/','Supplementary','Variation and differential reproduction','Which differences can persist across generations?','A change in inherited characteristics requires a transmission route. Learning a practice from a successful adult is not evidence that its basis is genetic.','Describe a case with reproductive variation but no parent-to-offspring resemblance.');
  resources.popcode.pmid=3749885;
  resources.segpaper.pmid=8943209;
  function project(id,...args){if(Object.hasOwn(StudyExercises,id))throw Error(id); CollegeCatalog.project(id,...args);}
  project('matvec','Implement a matrix readout','Return M times x as an array. Support every nonempty rectangular matrix with a matching vector. Do not mutate either input.','M,x',
    'return M.map(row=>row.reduce((s,a,i)=>s+a*x[i],0));',[[[[[1,2],[3,4]],[2,-1]],[0,2]],[[[[0,-1,2]],[1,3,5]],[7]],[[[[2],[-2],[0]],[3]],[6,-6,0]]]);
  project('direction','Decode four channels','Input rates in order east, north, west, south. Return [horizontal,vertical,length]. Avoid assigning a direction to the zero vector.','r',
    'const x=r[0]-r[2],y=r[1]-r[3];return [x,y,Math.hypot(x,y)];',[[[[4,5,1,1]],[3,4,5]],[[[7,7,7,7]],[0,0,0]],[[[1,2,3,2]],[-2,0,2]]]);
  project('ridgeupdate','Fit an arbitrary readout','Implement one simultaneous step for half SUM squared error plus lambda times half squared norm. X contains rows, y targets, w starting coefficients. Return the updated array.','X,y,w,eta,lambda',
    'const r=X.map((a,i)=>a.reduce((s,x,j)=>s+x*w[j],-y[i]));return w.map((v,j)=>v-eta*(lambda*v+r.reduce((s,e,i)=>s+e*X[i][j],0)));',
    [[[[[1,0],[1,1]],[1,3],[0,0],.25,0],[1,.75]],[[[[1,2]],[1],[2,1],.1,1],[1.5,.3]],[[[[0]],[4],[2],.5,.5],[1.5]]]);
  project('percentile','Interpolate a quantile','Sort a copy of a numeric sample. For 0 ≤ p ≤ 1 interpolate at zero-based position (n−1)p. Return the quantile.','a,p',
    'const b=a.slice().sort((x,y)=>x-y),t=(b.length-1)*p,i=Math.floor(t);return b[i]+(t-i)*(b[Math.ceil(t)]-b[i]);',
    [[[[3,1,5,9],.25],2.5],[[[10,2,1],.75],6],[[[-1],1],-1]]);
  project('omitone','Evaluate a withheld point','Given observed y and shape values f at the same delays, withhold zero-based index j. Fit amplitude in [0,1] on the others by least squares and return [amplitude, absolute test error]. Assume a positive training denominator.','y,f,j',
    'let num=0,den=0;for(let i=0;i<y.length;i++)if(i!==j){num+=y[i]*f[i];den+=f[i]**2;}const a=Math.max(0,Math.min(1,num/den));return [a,Math.abs(y[j]-a*f[j])];',
    [[[[.6,.3,.1],[1,.5,.25],2],[.6,.05]],[[[2,3],[1,1],0],[1,1]],[[[.2,.4,0],[1,1,1],2],[.3,.3]]]);
  project('strata','Standardize a contrast','Each row is [untreated risk,treated risk,target weight]. Return the weighted risk difference, dividing by total weight. Return 0 for zero total weight as a programming convention only.','rows',
    'const mass=rows.reduce((s,r)=>s+r[2],0);return mass?rows.reduce((s,[a,b,w])=>s+(b-a)*w,0)/mass:0;',
    [[[[[.1,.3,2],[.8,.4,1]]],0],[[[[.4,.5,2],[.5,.7,2]]],.15],[[[[0,1,0]]],0]]);
  project('dependence','Recompute after intervention','Inputs a,b,gate are binary numbers. Return [answer with supplied inputs, answer after removing A] at deadline 1 or 2. Recompute both completions each time.','a,b,gate,deadline',
    'function outcome(x){const second=b&&!(x&&gate);return Number(x||(second&&deadline===2));}return [outcome(a),outcome(0)];',
    [[ [1,1,1,2],[1,1] ],[[1,1,1,1],[1,0]],[[1,0,0,2],[1,0]],[[0,0,1,2],[0,0]],[[0,1,0,2],[1,1]]]);
  project('looker','Detect a habituation criterion','Return the one-based trial ending the first consecutive pair at or below half the mean of the first two values. Start checking with the third and fourth trials. Return −1 if absent.','looks',
    'const c=(looks[0]+looks[1])/4;for(let i=3;i<looks.length;i++)if(looks[i-1]<=c&&looks[i]<=c)return i+1;return -1;',
    [[[[8,12,4,5,6]],4],[[[10,10,2,6,2,2]],6],[[[4,4,3,3]],-1]]);
  project('bigram','Estimate a syllable transition','Tokens use codes 0,1,2. Return P(b follows a) with k added to every successor count. Exclude the terminal token from opportunities. Return −1 for an undefined estimate.','tokens,a,b,k',
    'let m=0,h=0;for(let i=0;i<tokens.length-1;i++)if(tokens[i]===a){m++;if(tokens[i+1]===b)h++;}return m+3*k?(h+k)/(m+3*k):-1;',
    [[[[0,1,0,2,0],0,1,0],.5],[[[0,1,2],2,0,0],-1],[[[2,1,2],2,1,1],.5]]);
  project('channels','Separate two transmission routes','Given starting proportion p, positive relative parent and tutor weights f and t, and probability q of copying the parent, return the conditional expected next proportion.','p,f,t,q',
    'const w=s=>p*s/(1-p+p*s);return q*w(f)+(1-q)*w(t);',[[[.5,2,1,.5],7/12],[[.25,1,3,0],.5],[[0,2,2,1],0],[[1,.5,2,.4],1]]);
  function course(id,title,stage,subtitle,needs,project,caseData){
    const register=Foundations.course(id,title,subtitle);
    courses[id]={title,stage,subtitle};CollegeCatalog.ids.push(id);CollegeCatalog.stages.push(stage);
    CollegeCatalog.projects[id]=project;Practicum.cases[id]=caseData;
    let previous='';
    return function(key,name,lab,code,refs,bridge,objective,hook,predict,term,definition,intuition,mechanism,formula,worked,boundary,challenge,write,rubric,tasks,probe,derive){
      lessons[key]={course:id,lab,code,term,definition,intuition,mechanism,formula,worked,boundary,derive};
      CollegeCatalog.packs[key]=id;
      if(!previous)CollegeCatalog.dependencies[key]=needs.split(' ');
      const foundations={pathslope:'gradient features tangent',shrink:'nullspace',backdoor:'standardize',collide:'logicform',copyroutes:'mixture'};
      if(foundations[key])CollegeCatalog.dependencies[key]=foundations[key].split(' ');
      register({key,name,lab,code,refs,objective,hook,predict,stage,
        ideas:[['Build an intuition',intuition],[term,mechanism],['Work a case',worked],['Where the inference breaks',boundary]],
        formula,challenge,write,rubric,tasks,term:[term,definition,predict],bridge:[bridge,write],probe,derive,
        takeaway:objective,status:StudyModels.labs[lab].limit});
      previous=key;
    };
  }
  // Zero-based coordinates in the fixed 0.10 competency baseline. Related work is partial.
  const targets={
    columns:'0.4',readout:'0.4 2.5 2.7',slices:'0.2 4.3',pathslope:'0.2 4.4',shrink:'1.6 1.8 4.3',
    reconstruct:'1.6 1.8 1.9 3.2',resampling:'0.8 1.3 1.4',backdoor:'0.7 1.1 1.7 5.1',
    preempt:'5.0 5.1',collide:'0.7 1.7 5.0 5.1',habituate:'1.0 1.1 3.6',boundaries:'0.7 4.6 6.5 6.7',
    copyroutes:'0.8 7.2 7.5',inheritance:'5.1 7.1 7.2 7.6'
  };
  const related=(i,j)=>Object.keys(targets).filter(k=>targets[k].split(' ').includes(i+'.'+j));
  globalThis.Pathways={targets,related,course,courses,lessons,resources};
})();
