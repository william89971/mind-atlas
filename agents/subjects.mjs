// node agents/subjects.mjs [--write] from project root.
// Left column records positions in a frozen directive. The check below prevents silent renumbering.
import assert from 'node:assert/strict';
import {readFileSync, writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
for (const f of ['models','iris','program','terms','code','search','retention','memory','recall','assessment','sources','foundation-labs','projects','foundations','introduction','neuroscience','language','philosophy','culture','psychology','intelligence','primer','practicum','instruments','college','implementations','quantitative','computational','inference','collective','standards','research-sources','research-models','research-code','path-models','pathways','decoding','causes','origins','workshops','ethics','depth','degree','exam-forms','core','campus','bench','academy','builder']) {
  await import('../game/study/'+f+'.js');
}
for(const f of ['schools','seminars-a','seminars-b','seminars-c','seminars-d','reading-list','python-path','advanced-a','advanced-b','advanced-c','advanced-d'])
  await import('../game/study/'+f+'.js');

const directive=readFileSync('HANDOFF.md','utf8').replaceAll('\r\n','\n').split('## 5. Complete Cognitive Science\n').at(-1).split('## 13. Establish major interdisciplinary programs')[0];
const topics=new Map();
let section=5, i=0, strand='';
for(const line of directive.split('\n')){
  if(line.startsWith('## ')){section=parseInt(line.slice(3)); i=0; strand=''}
  if(line.startsWith('### '))strand=line.slice(4);
  const names=section===5&&line.startsWith('Teach ')&&!line.startsWith('Teach learners')
    ? line.slice(6,-1).split(/, | and /)
    :line.startsWith('- ')?[line.slice(2,-1)]:[];
  for(const name of names)topics.set(section+'.'+(++i),{strand,name});
}
const digest=createHash('sha256').update(JSON.stringify([...topics])).digest('hex');
assert.equal(digest,'664081795f7c5947be3b5db696ebbd31e7f6d107a563ea567eaa7da67cc14b05');
const schoolIds=['cognition','psychology','economics','strategy','communication','ethics','mathematics','computing'];
assert.deepEqual([...schoolIds].sort(),Object.keys(UniversityCatalog.schools).sort());
const evidence={}, subjects=[];
const routes=readFileSync('game/study/study.js','utf8');
const index=readFileSync('game/study/index.html','utf8');
for(const id of ['schools','seminars-a','seminars-b','seminars-c','seminars-d','python-path','advanced-a','advanced-b','advanced-c','advanced-d'])
  assert(index.includes(id+'.js'),'Missing study asset '+id);
function add(id,x){
  assert(!evidence[id]);
  for(const field of ['lesson','title','assignment','example','assessment','reference'])assert(x[field],id+' '+field);
  for(const pre of x.prerequisites)assert(Degree.unit(pre),pre);
  for(const c of x.relatedCourses||[])assert(Object.hasOwn(Seminars,c),c);
  for(const v of [x.lesson,x.assignment,x.assessment,...(x.synthesis||[])]){
    if(v.startsWith('#'))assert(routes.includes(v.slice(1).split('/')[0]+':'),v);
  }
  for(const v of [x.reference].flat()){
    if(v.startsWith('#paper/'))assert(StudyProgram.papers[v.slice(7)],v);
    else assert(['http:','https:'].includes(new URL(v).protocol),v);
  }
  evidence[id]=x;
}
for(const [course,seminar] of Object.entries(Seminars)){
  for(const s of seminar.sections){
    const u=Degree.unit(s.unit);
    assert.equal(Degree.course(u.id).id,course);
    assert(seminar.preparation&&u.objective);
    for(const k of ['teach','worked','independent','solution','delayed','standard'])assert(s[k],u.id+' '+k);
    assert(u.refs.length && u.refs.every(k=>StudyProgram.papers[k]?.[2]));
    add(u.id,{lesson:'#reading/'+u.id,title:s.title,lessonBeforeCase:'#unit/'+u.id+'/'+course,performance:u.objective,prerequisites:Campus.needs(u),
      preparation:'Seminars.'+course+'.preparation',example:s.worked,assignment:'#response/'+u.id,
      assessment:'#response/'+u.id+'/delayed',criteria:s.standard,
      reference:u.refs.map(k=>'#paper/'+k)});
  }
}
for(const [id,s] of Object.entries(UniversityCatalog.schools)){
  assert(s.concept&&s.task&&s.key&&s.source[1]);
  add('@'+id,{lesson:'#school/'+id,title:s.lesson,performance:s.question,prerequisites:[],relatedCourses:s.courses.split(' '),
    example:s.worked,assignment:s.task,assessment:'Written objection and revision against UniversityCatalog.schools.'+id+'.key',reference:s.source[1]});
}
assert.deepEqual(Object.keys(Advanced).sort(),[...schoolIds].sort());
for(const [school,c] of Object.entries(Advanced)){
  assert(c.sources.length&&c.sources.every(r=>r[1])&&c.defense&&c.rubric&&c.standard&&c.project);
  for(const [i,s] of c.stages.entries()){
    const pointer='Advanced.'+school;
    assert(s.teach&&s.problem&&s.solution);
    add(school+'/'+(i+1),{lesson:'#specialize/'+school,stage:i+1,title:s.title,prerequisites:c.needs,
      example:s.example,assignment:s.problem,assessment:pointer+'.stages['+i+'].solution',
      synthesis:['#response/school-'+school,'#response/school-'+school+'/delayed'],reference:c.sources.map(r=>r[1]),verification:'Source inspected. This mapping makes no independent review claim.'});
  }
}
for(const [id,s] of Object.entries(PythonPath)){
  add('py/'+id,{lesson:'#compute/science/'+id,title:s.name,performance:s.predict,prerequisites:s.need?[s.need]:[],
    example:s.code[0],assignment:s.assignment,assessment:s.check,reference:CourseReadings[s.ref][1]});
}
add('js/rate',{title:StudyExercises.rate[0],lesson:'#code/rate',assignment:StudyExercises.rate[1],example:StudyExercises.rate[3],assessment:'StudyExercises.rate[4] public input/output examples',prerequisites:['rates'],reference:'#paper/heeger',limit:'Task domain only'});

// + denotes strong, bounded evidence. ~ denotes partial. - gives proposed preparation only.
// Each final field is an unmet performance requirement. It must never confer credit.
const alignment=`
5
1,4 + ions impulses|Fit a membrane trace and test the predicted reversal under a blocked channel.
2 ~ ions vesicles|Connect receptor binding kinetics to a measured current under an antagonist.
3,10,12 ~ localize|Register two anatomical maps and test a localization claim against a lesion dissociation.
5 + circuits stability|Predict and verify the response of a recurrent excitatory and inhibitory circuit to a pulse.
6,14 ~ circuits hebb|Distinguish timing-dependent potentiation from a rate rule using a held-out stimulation schedule.
7,9,13 ~ circuits readout|Trace a sensory pathway through named regions and test a network lesion prediction.
8 ~ readout|Predict movement errors from a perturbation of a motor feedback loop.
11 + relax euler stability readout|Validate spike trains against a second simulator and held-out recordings.
15 ~ plasticity|Compare hippocampal and cortical consolidation accounts using dissociations across delays.
16 ~ awareness localize|Design a neural contrast that separates conscious access from reporting.
17 + rates criterion @cognition|Test competing psychometric fits under unequal variance and changing priors.
18 ~ selection|Discriminate resource limits from serial search with trial distributions.
19,20 + savings decay plasticity transfer|Test a preregistered retention prediction across contexts and delays.
21,22 ~ monitor witnesses|Separate base-rate neglect from noisy updating on matched judgments.
23 + drift bounds identify valuation|Fit competing decision rules to accuracy and reaction time jointly.
24,27 ~ control habituate psychology/4|Distinguish developmental change from cohort and task effects with repeated measures.
25 - monitor|Evaluate a factor model and test invariance across groups.
26 ~ symbols levels|Compare two representational formats on novel transfer trials.
28 + monitor|Test calibration drift with confidence uncertainty on a new task.
29 + drift censoring identify cognition/4|Recover competing latent mechanisms from held-out response distributions.
30 ~ logicform constituent|Implement an inference engine and exhibit a rule whose converse fails.
31 + inverse bayes cognition/1 cognition/2|Compare posterior sensitivity to rival priors under repeated evidence.
32 + features optimize pathslope|Check gradients through several hidden layers on a new task.
33 ~ explore|Derive and evaluate temporal difference updates in a multi-state environment.
34 - levels|Implement working memory and production rules and predict interference.
35 ~ features explore|Compare symbolic search and learned policies on a common benchmark.
36 ~ witnesses ethics/2|Defend rival accounts of warrant under dependent testimony.
37 + logicform|Prove a quantified argument by natural deduction and refute an invalid variant.
38 ~ rolesmind preempt|Reconstruct rival theories of identity through change and test a counterexample.
39 ~ inquiry identify|Defend a model comparison under empirical underdetermination.
40 + rolesmind awareness|Defend an account of mind against two primary-text objections.
41,43 ~ rolesmind symbols|Contrast causal and inferential accounts of misrepresentation.
42 + awareness|Test a rival argument about experience against a changed reporting assumption.
44 ~ rolesmind|Compare behavioral criteria of intelligence with an understanding objection.
45 ~ phonology|Transcribe unfamiliar speech and estimate a boundary from acoustic measurements.
46 + phonology|Analyze complementary distribution and challenge a competing feature rule.
47 ~ structure boundaries|Test rival analyses of derivational morphology in a second language with held-out words.
48,54 + constituent treecount chartwork|Build a parser that returns competing trees and benchmark ambiguous inputs.
49,50 ~ meaning|Derive truth conditions and implicatures under changed quantifier scope.
51,52 ~ boundaries habituate|Contrast segmentation and online parsing accounts with independent time-course evidence.
53 - localize structure|Compare aphasia profiles while controlling task and lesion severity.
55 ~ inheritance|Evaluate competing hypotheses with dated hominin evidence and sampling limits.
56 - habituate|Design a matched cross-species comparison controlling sensory access.
57,63 ~ categories cognition/5|Test translation, measurement invariance and consent in a multisite protocol.
58,60 + conventions copyroutes cognition/3|Disentangle prestige and frequency effects with independent transmission records.
59 + artifacts|Test system boundaries by removing a shared artifact and measuring recovery.
61 ~ @strategy|Compare reciprocity and reputation predictions with ethnographic evidence.
62 + witnesses conserve|Estimate correlated group error from unseen deliberations.
6
1,3 ~ crossroads selection savings|Contrast biological, social and cognitive explanations of one replicated behavior.
2 - crossroads|Reconstruct rival historical experiments and explain incompatible interpretations.
4 ~ localize impulses|Link a biological perturbation to behavior while ruling out a sensory confound.
5 ~ conventions edges communication/2|Design a conformity study separating social information from pressure.
6 ~ habituate control psychology/4 psychology/5|Test a longitudinal developmental claim against maturation and selection.
18 ~ psychology/1 psychology/2 psychology/3 psychology/4|Estimate scale reliability and fit an overidentified multi-item factor model on held-out data.
7,12 - monitor|Estimate reliability and latent structure before interpreting between-person differences.
8,9 ~ plasticity transfer|Distinguish operant and classical conditioning with extinction and renewal trials.
10 ~ criterion @cognition|Estimate sensory thresholds across modalities with a response-bias control.
11 - control|Compare arousal and incentive accounts with independent physiological measures.
13 + drift identify valuation monitor|Compare predicted choices with confidence under time pressure.
14 ~ transfer @psychology|Evaluate classroom generalization with cluster assignment and delayed tests.
15 - assignment|Separate selection from training effects in a workplace study with privacy protections.
16,17 - assignment|Critique diagnostic reliability and treatment evidence in fictional cases without personal advice.
19,20 + assignment paired resampling @psychology|Independently replicate a preregistered contrast and quantify sensitivity to missingness.
7
1,2,3,4,5 ~ @economics economics/1 economics/2|Derive opportunity costs from a finite production frontier and predict a changed marginal choice.
6 - functions|Compute mutually beneficial trade intervals under reversed opportunity costs.
7,8,10,17,28,36,38,39 ~ @economics economics/4 economics/6|Solve a nonlinear market with a tax, compute surplus and defend a welfare criterion.
9 - slope|Estimate point and arc elasticities and explain tax incidence under changed elasticities.
11,12 ~ equivalent independence economics/1 economics/2|Test utility representation and monotonicity on consumption bundles.
13,14,15,16 ~ economics/1 economics/2 economics/3|Derive expenditure and demand functions for another preference class and compare compensated choices.
18 - equivalent economics/1|Recover preference restrictions from budget observations and test consistency across three prices.
19,20 + valuation equivalent independence|Calibrate risk preferences and test a withheld lottery choice.
23,25,26,27 ~ economics/4 economics/5|Predict entry and output from a technology with capacity constraints.
21,22,24 - slope @economics|Derive costs from a two-input technology and solve shutdown and output choices.
31,34,48 ~ economics/5 economics/6|Estimate a markup under heterogeneous costs and discriminate two strategic mechanisms.
29,30,32,33,35 - @economics @strategy|Compare monopoly and oligopoly price predictions, discrimination and merger harms.
37 - @economics|Identify Pareto improvements in an exchange economy and show the distributional limits.
40,41 - @strategy|Compare voluntary contributions and common resource depletion against efficient provision.
42,47 ~ strategy/1 strategy/4|Quantify the value of a new signal and separate hidden information from moral hazard.
43,44,45,50 - valuation inverse|Separate hidden action from hidden type and solve participation and incentive constraints.
46 ~ independence|Compare behavioral alternatives against expected utility using held-out choices.
49,51,52 ~ strategy/1 strategy/2 strategy/3|Design an allocation rule and test truthful bidding with asymmetric values.
54 ~ strategy/2 economics/5 py/incidence py/equilibrium|Implement a market solver, report convergence and compare predictions to a closed form.
53 - assignment @economics|Simulate a market and predefine a randomized behavioral test of its prediction.
55,56 - selection @economics|Model attention scarcity and innovation incentives under changed platform pricing.
8
1,2,3,4,5,6,7,13,14,16,17 ~ @strategy|Solve a larger game with ties and check deviations after a noisy public signal.
8 - @strategy|Derive a minimax strategy and certify the value with a matching bound.
9,10,11,12 ~ communication/4|Draw a full extensive tree including off-path subgames and test a noncredible threat.
23,24 ~ strategy/1 strategy/2 strategy/4|Derive type-contingent best responses under dependent signals.
15,21,22 - @strategy inverse|Solve pooling and separating behavior with explicit beliefs and off-path deviations.
18,19 ~ communication/3 communication/4|Derive a bargaining solution under private outside options and defend a fair alternative.
20,28 ~ strategy/1 strategy/2 strategy/3 strategy/4 py/equilibrium|Test incentive compatibility and efficiency of two private-value auction rules.
25,26 - conventions stability|Derive a replicator equation and test invasion near an interior equilibrium.
27,29 - witnesses|Compare coalition values and voting outcomes under a strategic report.
30 - explore @strategy|Test two learning agents against fixed opponents and diagnose nonstationarity.
9
1,2 - @communication|Compare two classical speeches and annotate the work done by each rhetorical appeal.
3,4,5,6,7,16,25,26 ~ @communication communication/1 communication/5|Present absolute risks to a second audience and test whether consent and comprehension survive revision.
8 - @communication|Deliver two versions of a public briefing and respond to an unscripted objection.
9,10,17,18 ~ communication/3 communication/4 communication/5|Deliver a brief, paraphrase a hostile objection faithfully and mediate a disagreement.
11 ~ edges conventions communication/2|Test competing mechanisms of conformity with consent and a private response.
12,13,15,19 - assignment @communication|Compare attitude and behavioral outcomes in an ethical test of rival processing accounts.
14 ~ monitor criterion|Distinguish biased belief from asymmetric costs in a changed framing task.
20,21 - @communication|Audit a narrative advertisement for unsupported causal claims and write a fair correction.
22,23 ~ communication/1 communication/2 communication/5|Audit a correction using independently checked evidence and measure delayed recall.
24 - witnesses @communication|Trace a public claim through dependent sources and test a correction without amplifying harm.
10
1,2 ~ ethics/4 ethics/5|Contrast ancient and modern primary texts in context and defend an interpretation against a historical objection.
3 - logicform|Reconstruct a recent philosophical debate from primary articles and defend a substantive objection.
4,7 + logicform|Derive a quantified proof with explicit scope restrictions and check a counterinterpretation.
5,6 ~ logicform @ethics ethics/1|Formalize an argument with suppressed premises and evaluate its soundness independently.
8 ~ witnesses ethics/2|Compare rival accounts of justified testimony in a case of shared evidence.
9 ~ preempt rolesmind|Test accounts of causation and identity against counterfactual changes.
10 ~ inquiry identify|Critique an underdetermined scientific inference with two rival explanations.
11 + rolesmind awareness|Defend a primary-text interpretation against a materialist objection.
12 ~ meaning|Compare theories of reference under substitution in belief reports.
13,21,23 - @ethics|Compare distributive rules through a contractual objection from the worst-off party.
14,16,17,18,19,20,22,24,25,27,28 ~ @ethics ethics/3 ethics/4 ethics/5|Defend a consent rule against duty, welfare and third-party objections in a changed technology study.
15 - @ethics|Contrast realist and expressivist accounts of moral disagreement and justify a test case.
26,29 - @ethics @computing|Defend accountability for a flawed hiring classifier from the positions of affected parties.
30 ~ @communication communication/5 ethics/4|Evaluate a changed persuasive appeal against a substantive autonomy objection.
11
1,2,5 ~ rates functions|Diagnose fraction, sign and unit errors before solving a symbolic system unaided.
3 + functions|Compose and invert restricted-domain models and explain identifiability.
4 - functions|Derive sine and cosine projections from a unit circle and resolve a phase ambiguity.
6,7,9 ~ logicform conserve|Compare direct, contradiction and induction proofs and repair an invalid inductive step.
8 - logicform|Construct an equivalence relation, partition the set and prove both directions.
10,11 + slope tangent mathematics/1|Prove differentiability of a piecewise function at a join with explicit one-sided error bounds.
12 + integral py/areas|Justify convergence of bounds and integrate a transformed variable.
13 - integral|Prove a series convergence test and construct a divergent boundary example.
14 ~ tangent|Bound a higher-order remainder over a specified interval.
15 ~ slices pathslope|Test differentiability via directional behavior and a uniform remainder bound.
16,17 + gradient slices|Verify a vector gradient by directional finite differences on unseen inputs.
18,19 ~ mathematics/2 mathematics/3|Compute a Jacobian and Hessian and classify stationary points with a degenerate case.
20 ~ @mathematics mathematics/4 mathematics/5|Handle multiple active inequalities and prove global optimality under stated regularity conditions.
21,22,24 + dotread columns|Prove a basis-change identity and check composition numerically.
23,25,26 ~ nullspace columns|Prove rank-nullity and construct bases for a rectangular transformation.
27,29,30 - dotread columns|Construct orthogonal projections and quantify error under singular-value truncation.
28 ~ period stability|Diagonalize a matrix when possible and exhibit a defective counterexample.
31 ~ partition drift|Normalize continuous densities and verify transformed distributions.
32,33 + partition inverse bayes|Derive a multi-hypothesis posterior and check calibration on simulated draws.
34 + valuation surprise|Prove linearity under dependence and compute a conditional expectation.
35,37,38 + sampling paired resampling mathematics/6 py/coverage|Simulate interval coverage under skew, clustering and small samples.
36 ~ @mathematics mathematics/5|Derive a covariance matrix and verify positive semidefiniteness.
39,41 - sampling paired|Compute rejection rates under a null and alternative, then justify a sample size.
40 ~ fit shrink|Fit multiple regression, diagnose leverage and justify prediction intervals.
42 ~ mixture standardize paired|Compare standardized and raw estimands and quantify their uncertainty.
43,44 - inverse fit|Derive a likelihood estimate and contrast a posterior interval under rival priors.
45 + assignment backdoor collide|Estimate a prespecified effect under positivity violations and report sensitivity.
46 ~ py/grades psychology/3|Compare individual change and between-person effects under informative dropout.
47,48 + relax stability hebb|Analyze nonlinear phase portraits and compare local stability with numerical trajectories.
49 + euler stability py/areas|Estimate global error order and explain instability in a stiff system.
50,51 ~ edges period treecount|Prove a reachability invariant and test graph algorithms on disconnected inputs.
52 ~ gradient stepbound shrink|Compare convergence guarantees under a changed curvature bound.
53 - gradient|Prove convexity and derive a dual bound with an explicit optimality certificate.
54 + surprise mutual|Derive entropy bounds and test conditional independence on a new channel.
55 ~ @strategy|Prove equilibrium existence in a specified game class and check degenerate payoffs.
56 + drift identify reconstruct|Calibrate competing models and compare out-of-sample residuals under shift.
12
1,3,4,5,6,9,10 ~ py/samples py/selectrt py/contracts py/tally|Build a tested data pipeline from a fresh specification with malformed records.
2 ~ js/rate|Write a modular event-driven application and test asynchronous failures.
7,8,12,13 - py/contracts|Refactor state into objects and pure functions, compare interfaces and test an extension.
11 - py/contracts|Resolve divergent edits with version control and reproduce an earlier release.
14 - js/rate|Build and keyboard-test an accessible document with validated local state.
15,16,17 ~ treecount chartwork|Prove correctness and compare time and space growth against measured runs.
18,19 - logicform|Trace a Boolean circuit through registers and a small instruction cycle.
20,21,23 - py/contracts|Trace scheduling and message failures and test a concurrent service against lost updates.
22 - py/tally|Normalize a relational schema and test transaction integrity under conflicting writes.
24 - py/contracts|Justify least privilege, validate input and test a defensive access policy.
25,26 - constituent|Construct automata and prove a language boundary or undecidability result.
27 - explore|Implement a search planner, prove admissibility and compare expanded states.
28,29 ~ symbols constituent|Encode a rule base and prove or refute queries with explicit semantics.
30 + partition inverse bayes|Implement exact inference on a larger graph and check against enumeration.
31,32 ~ learning hebb optimize py/arrays|Contrast supervised and unsupervised objectives with blinded validation.
33,34,35 + features optimize pathslope|Implement a multilayer backward pass and independently check every gradient.
36 ~ pathslope|Train a deep model and diagnose optimization and generalization failures.
37 - pathslope|Implement convolution and test translation behavior at a boundary.
38,39,40,41 - pathslope|Compare recurrent and attention models, implement causal masking and measure next-token error.
42 ~ explore|Implement a temporal difference algorithm and test policy value in unseen states.
43 ~ edges @strategy|Simulate strategic agents with different policies and compare equilibrium predictions.
44 - levels symbols|Implement a cognitive architecture and test a changed working-memory constraint.
45,46 + learning shrink @computing computing/1 computing/2 computing/4|Audit a new benchmark for leakage, subgroup errors and deployment mismatch.
47 ~ @computing computing/3|Quantify sensitivity under feature corruption and population shift.
48 - @ethics @computing|Test proxy objective failures and defend a monitored deployment or abstention rule.
`;
const labels={'+':'strong','~':'partial','-':'missing'};
const seen=new Set();
for(const line of alignment.trim().split('\n')){
  if(/^\d+$/.test(line)){section=Number(line);continue}
  const [indices,depth,...links]=line.split('|')[0].split(' ');
  const nextGate=line.split('|')[1];
  assert(nextGate?.endsWith('.')&&labels[depth]&&links.length,line);
  for(const id of links)assert(Object.hasOwn(evidence,id),id);
  if(depth==='+')assert(links.some(id=>evidence[id].criteria),'Missing independent and delayed case '+line);
  for(const n of indices.split(',')){
    const key=section+'.'+n;
    assert(!seen.has(key)&&topics.has(key),key);
    seen.add(key);
    const {strand,name}=topics.get(key);
    const school=schoolIds[section-5];
    const id=[school,strand,name].filter(Boolean).join('-').toLowerCase().replace(/[^a-z0-9]+/g,'-');
    subjects.push({id,directive:key,school,strand,name,depth:labels[depth],evidence:depth==='-'?[]:links,
      ...(depth==='-'?{suggestedPreparation:links}:{}),nextGate});
  }
}
const used=new Set(subjects.flatMap(s=>[...s.evidence,...(s.suggestedPreparation||[])]));
assert.deepEqual([...used].sort(),Object.keys(evidence).sort(),'Unmapped evidence');
assert.equal(seen.size,topics.size,JSON.stringify([...topics.keys()].filter(key=>!seen.has(key))));
assert.equal(new Set(subjects.map(x=>x.id)).size,subjects.length);
subjects.sort((a,b)=>a.directive.localeCompare(b.directive,'en',{numeric:true}));
const scope={
  source:'HANDOFF.md Appendix B sections 5–12. Directive numbers use the position within each section. Stable IDs retain repeated topics across disciplines.',
  method:'Manual alignment of original lessons, seminars, introductory school investigations and selected code exercises. Advanced stages are linked as source evidence only and do not raise any rating to strong. Rebuild with node agents/subjects.mjs --write. Reassess mappings after new courses or substantive revisions.',
  strong:'Direct evidence for a bounded skill with an example, independent response and changed delayed case. Wider coverage and assessment validity remain open.',
  partial:'A component, context or adjacent skill only. Check the performance and task before using this evidence. A related task can leave the named topic untested.',
  missing:'No sufficient instruction identified in this review. Suggested preparation is a proposal only. Teaching, examples, readings and assessments for the topic remain open.',
  verification:'The validator checks inventory, evidence fields and local reference IDs. Source pointers belong to the linked lesson or its enclosing course. They do not establish agreement with every mapped claim. No live URL validation, external assessment review or learner performance study is implied.',
  assessment:'Unvalidated. Seminar answers require independent reader review against criteria. School cases and programming checks provide formative feedback. No assignment establishes subject mastery.',
  nextGate:'Unmet performance to teach and independently assess. A shared gate can require several topics together. No coverage rating confers academic acceptance.',
  paths:'Hash routes are relative to game/study/index.html. Named objects are in game/study source scripts. For programming and advanced stages the named assignment specifies the performance. Advanced stage numbers start at one. School cases specify related courses without formal prerequisites.'
};
const file='docs/subjects.json';
if(process.argv.includes('--write')){
  const entries=Object.entries(evidence).map(([k,v])=>'    '+JSON.stringify(k)+': '+JSON.stringify(v)).join(',\n');
  const rows=subjects.map(s=>'    '+JSON.stringify(s)).join(',\n');
  writeFileSync(file,'{\n  "scope": '+JSON.stringify(scope,null,2).replaceAll('\n','\n  ')+',\n  "evidence": {\n'+entries+'\n  },\n  "subjects": [\n'+rows+'\n  ]\n}\n');
}
const saved=JSON.parse(readFileSync(file,'utf8'));
assert.deepEqual(Object.keys(saved).sort(),['evidence','scope','subjects']);
assert.deepEqual(saved.scope,scope);
assert.deepEqual(Object.keys(saved.evidence).sort(),Object.keys(evidence).sort());
for(const [id,row] of Object.entries(evidence))
  assert.deepEqual(saved.evidence[id],row,'Review updated evidence for '+id+' before regenerating');
assert.equal(saved.subjects.length,topics.size,'Subject count mismatch');
for(const [j,s] of subjects.entries())assert.deepEqual(saved.subjects[j],s,'Subject mismatch at '+s.id);
console.log(subjects.length,'subjects',Object.fromEntries(Object.values(labels).map(d=>[d,subjects.filter(s=>s.depth===d).length])));
