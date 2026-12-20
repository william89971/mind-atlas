// Generate the exit-task crosswalk from the actual registries. Preserve older release maps.
import './academy-check.mjs';
import {readFileSync,writeFileSync} from 'node:fs';
const path=new URL('../docs/COMPETENCIES-012.md',import.meta.url);
const remaining=[
  'Propagate unit conversions and inequalities through noisy measurements.',
  'Solve logarithmic and exponential inverse problems across unit systems.',
  'Prove product and chain rules with domain conditions. Extend to Jacobians.',
  'Normalize a continuous density and bound quadrature error.',
  'Prove rank results, solve general systems, analyze conditioning and eigenvectors.',
  'Classify equilibria and stability in coupled nonlinear systems.',
  'Develop induction, invariants and proofs of termination.',
  'Derive conditional densities and compare hierarchical probability models.',
  'Derive covariance for dependent samples and distinguish sampling distributions.',
  'Estimate entropy under sparse observations and quantify bias.',
  'Establish test reliability and measurement invariance.',
  'Design blocked and factorial assignments with attrition and carryover.',
  'Practice consent, data stewardship and community consultation under supervision.',
  'Diagnose skew, missing observations and outliers in raw records.',
  'Compare bootstrap coverage with analytical alternatives in clustered samples.',
  'Plan power and error control for multiple comparisons.',
  'Diagnose residuals and fit generalized and multilevel models.',
  'Apply d-separation, defend adjustment sets and analyze sensitivity to hidden causes.',
  'Implement nested validation and parameter recovery on unfamiliar data.',
  'Reproduce a complete pipeline from raw data with independent provenance review.',
  'Derive equilibrium potentials and compare transport, channels and glial regulation.',
  'Implement conductance dynamics against published spike traces.',
  'Fit synaptic kernels and model spatial integration.',
  'Contrast timing-dependent and rate-based learning on recordings.',
  'Identify anatomy on new images and reason about lesions and connectivity.',
  'Compare decoders on held-out population recordings and estimate uncertainty.',
  'Analyze attractors and perturb a recurrent circuit.',
  'Handle imaging artifacts and distinguish measurement modalities.',
  'Connect maturation and sleep to competing consolidation accounts.',
  'Estimate psychometric functions with lapse and response biases.',
  'Model feature and conjunction costs with trial-level variation.',
  'Dissociate retrieval, storage and interference across people.',
  'Fit rival learning models to behavioral trajectories with recovery tests.',
  'Separate executive control from speed and task familiarity.',
  'Test reasoning accounts on unfamiliar distributions and framing.',
  'Analyze longitudinal growth with attrition and cohort effects.',
  'Evaluate scale construction, latent factors and emotion measurement.',
  'Build and debug a data pipeline with functions, tests and multiple data structures.',
  'Prove complexity bounds and implement graph search and recursion.',
  'Construct automata and reason about computability.',
  'Audit data leakage, discrimination and calibration on external data.',
  'Derive batched gradients and train a multilayer network on an independent split.',
  'Compare model-based control with learned action values under exploration.',
  'Implement contextual sequence models and compare attention mechanisms.',
  'Fit competing symbolic and distributed architectures to error and timing data.',
  'Construct formal derivations with quantified premises and variable binding.',
  'Defend causal judgments under alternative structural assumptions and omissions.',
  'Sustain an argument about realization against multiple objections.',
  'Contrast phenomenal and access accounts under conflicting evidence.',
  'Analyze content, reference and misrepresentation across theories.',
  'Connect preference axioms to representation results and empirical violations.',
  'Evaluate agency, responsibility and evidence for machine understanding.',
  'Transcribe acoustic and signed language data with independent checks.',
  'Infer phonemic contrasts and alternations in an unfamiliar corpus.',
  'Analyze productivity and allomorphy in multilingual corpora.',
  'Test syntactic constraints and incremental predictions on novel structures.',
  'Derive semantic composition and pragmatic inferences across contexts.',
  'Evaluate developmental acquisition mechanisms with real listener data.',
  'Develop community-governed documentation and language comparison.',
  'Evaluate corpus models on a held-out distribution with principled baselines.',
  'Practice field notes, reflexivity and qualitative coding with oversight.',
  'Compare primate, archaeological and developmental evidence for evolutionary claims.',
  'Infer transmission networks from observed adoption and exposure.',
  'Distinguish repeated interaction, kinship and institutional accounts.',
  'Validate social cognition measures across populations.',
  'Trace information through people, artifacts and institutions in a field case.',
  'Defend transport using measurement equivalence and community-specific evidence.'
];
const entry=(route,name)=>'['+name+'](../game/study/index.html#'+route+')';
const lesson=k=>entry('unit/'+k,k);
let n=0;
const rows=AcademicStandards.map(([name,ref,targets],i)=>{
  const lines=targets.map(([goal,prior,,transfer],j)=>{
    const workshops=Depth.index().filter(w=>[w.baseline,...w.supporting].some(([a,b])=>i===a&&j===b)).map(w=>entry('work/'+w.id,w.id+' workshop'));
    if(i===1&&[0,2,7].includes(j)||i===6&&j===6||i===7&&j===6)workshops.push(entry('work/ethics','ethics case'));
    const before=[...prior.split(' ').filter(Boolean).map(lesson),...workshops].join(', ');
    return '| '+[goal,before||'—',Pathways.related(i,j).map(lesson).join(', ')||'—',transfer,remaining[n++]].join(' | ')+' |';
  });
  return ['## '+name,ref,'| Exit task | Prior entry points | Added application | Transfer prompt | Evidence still needed |\n| --- | --- | --- | --- | --- |',lines.join('\n')].join('\n\n').replace('|\n\n|','|\n|');
});
if(n!==remaining.length)throw Error('Review the remaining tasks against the current competency registry.');
const doc=['# Mind Atlas 0.12 · Competency review',
  'This is an internal curriculum comparison. See the [benchmark and study plan](CURRICULUM.md), [source review](REFERENCES-012.md) and [previous audit](COMPETENCIES-011.md). Each row is a partial or planned competency. Links indicate places to practice relevant skills. A dash means this register identifies no direct activity for that column. Transfer prompts are review targets, including tasks still to build. No row implies independent certification.',
  'Generate with `node agents/academic-map.mjs --write` after reviewing the task order. The application exports the same baseline coordinates and lesson links from Skills & gaps.',...rows].join('\n\n')+'\n';
if(process.argv.includes('--write'))writeFileSync(path,doc);
else if(readFileSync(path,'utf8')!==doc)throw Error('Stale competency map.');

