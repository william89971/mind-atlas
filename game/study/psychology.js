(() => {
  const teach=Foundations.course('psych','Cognitive psychology','Separate what reaches the senses from what gets selected, reported and evaluated. Study development without confusing group differences with mechanisms.');
  teach({key:'selection',name:'What limits visual search?',stage:'Perception and attention',lab:'selection',code:'scan',refs:'attention integration wolfe',
    objective:'Derive predicted search time and test why a set-size effect can have several causes.',
    hook:'You can see the page. Why is finding a single rotated letter still difficult?',
    predict:'How should doubling set size affect a search when the target is absent versus always present?',
    ideas:[
      ['From input to report','Perception organizes sensory input into useful distinctions. Selective attention prioritizes some of those distinctions for action. Looking at the center of a page need not mean that every letter is selected. A miss can arise from noisy encoding, competition, premature stopping or a cautious reporting criterion.'],
      ['Build two accounts','A serial model inspects locations in a random order until a target appears. With one target among six equally likely locations, the expected position is (1+2+3+4+5+6)/6 = 3.5. An absent target requires all six checks. A parallel idealization processes all locations in one step regardless of display size. A realistic parallel process could slow as more items compete.'],
      ['Count the hidden operations','Suppose only one location contains a target, and every position in the inspection order is equally likely. A target at position k takes k inspections. For four locations count 1, 2, 3 and 4. Their mean is 2.5, which need never occur on a single trial. Pair the first and last numbers, then the second and next-to-last. Each pair averages (N+1)/2. If a middle number is left over it is exactly that average. An absent target requires N checks only if the observer finishes the search.'],
      ['Compare predictions to measurement','With 300 ms fixed time and 40 ms per inspection, the serial model predicts 440 ms on present and 540 ms on absent trials. A 420 ms budget allows three inspections, so a present target is found on half of trials. Feature-integration theory historically linked attention with binding properties. A rising search slope by itself cannot establish that mechanism.'],
      ['The deadline changes what you observe','At 40 ms per check and 300 ms overhead, 420 ms leaves room for three checks. For six locations and one target the successful trials finish at 340, 380 and 420 ms. Their mean is 380 ms. Double the number of locations with the same deadline. Those three successful times remain unchanged, but only 3 of 12 targets now qualify. A flat trend among successes can hide a large set-size cost. Report response probability and latency together.'],
      ['Construct a discriminating test','An alternative observer processes all locations simultaneously, but takes longer when distractors are hard to distinguish. Adding items might also pack them closer. To separate this from a fixed time per check, vary similarity while matching spacing and size, then vary the deadline independently. Predict both misses and times. If both accounts can adjust speed freely, a match on one mean is inconclusive. Use the personal task to identify nuisance variables such as device latency. Do not read its milliseconds as calibrated processing stages.']],
    formula:'Mean present checks = (N+1)/2. Absent checks = N. Available checks = floor((deadline − fixed time) / item time), bounded below by zero.',
    challenge:'Compare 100% and 0% target prevalence at size 20. Hold deadline fixed. Then change only the deadline. Try the separate visual search task and identify what the toy model fails to measure.',
    takeaway:'The model separates the uncensored time prediction from a conditional hit rate. A change of prevalence affects the mix of trials, while the deadline governs modeled misses.',
    status:'The personal search task records responses, with no calibrated timing. Its data cannot test a millisecond slope. No sensory impairment can be inferred.',
    write:'Design a target-present by set-size comparison. Name a display confound and predict a disagreement between two competing models.',
    rubric:'Control spacing, similarity and response mapping. Distinguish mean latency from accuracy and state what a slope cannot prove.',
    term:['Set-size effect','Change in measured performance as the number of displayed items varies.','Could changing display density mimic serial inspection?'],
    bridge:['rates','A report can fail at several stages. Use both hit and false alarm rates to constrain explanations.'],
    tasks:[['One target among 9 equally likely positions. Mean serial checks?',5,'Average the first and last position.'],['Absent target. 12 items at 25 ms plus 200 ms. Total ms?',500,'200 + 12 × 25.'],['A checklist has 20 entries and one randomly placed error. Only 8 can be checked. Probability of finding it?',.4,'8 of 20 positions.']],
    probe:(x,b)=>['A '+(b?'list':'display')+' of '+x+' items has one uniformly located target. Expected checks under serial stopping?',(x+1)/2,x,'All checks are required only when absent.','Average the possible positions.']
  });
  teach({key:'control',name:'Knowing a rule and using it',stage:'Development and executive function',lab:'replay',code:'update',refs:'switching development attention',
    objective:'Separate executive control, rule comprehension and prior learning in a developmental comparison.',
    hook:'A child can say “sort by shape” but continues putting every red card together. Which ability has failed?',
    predict:'What would distinguish a failure to understand shape from difficulty switching away from color?',
    ideas:[
      ['Make the dimensions conflict','A blue rabbit might match one card by color and another by shape. Before a switch the child sorts by color, afterward by shape. Congruent cards yield the same response under either rule. Only incongruent cards reveal which dimension guided action. A no-switch comparison and a direct test of shape sorting help separate comprehension from interference.'],
      ['Several processes can support one answer','Working memory maintains the goal. Inhibition can reduce interference from a prepotent response. Flexible selection changes which dimension matters. A single error does not isolate one component. A gradual learning model can also perseverate because old predictions decay across trials. At rate .25 an old weight of 1 becomes .75 and then .5625 after two conflicting targets.'],
      ['Development is an inference','Age groups can differ in language exposure, task familiarity or strategy. An age difference in a cross-sectional sample cannot show a sudden transition within a child. Longitudinal study tracks individuals but introduces repeated exposure and selective attrition. A smooth average could even combine abrupt changes at different ages.']],
    formula:'After n contrary examples, old scalar prediction = original × (1 − α)ⁿ.',
    challenge:'Hold new trials fixed. Compare 2 with 25 initial trials, insertions off. Test whether an apparent switch cost changes with training history. Predict what an explicit rule switch would do.',
    takeaway:'The model contains one weight and no language or executive controller. It illustrates an alternative source of persistent errors.',
    status:'The lab is not a child assessment. A scalar reversal omits two-dimensional stimuli, explicit instructions and developmental mechanisms.',
    write:'Design a fictional study with incongruent trials, a no-switch control and a comprehension check. Explain what individual data would challenge a stage interpretation.',
    rubric:'Specify the response mapping and primary contrast. Separate an age comparison from change within people and address practice effects.',
    term:['Perseveration','Persistence of a previously appropriate response after task demands change.','How can a trial agree with both the old and new rule?'],
    bridge:['plasticity','Contrast changing a scalar weight with selecting an existing rule after an instruction.'],
    tasks:[['12 cards, 5 congruent. How many discriminate between rules?',7,'Remove the five matching cases.'],['Old prediction 1, α = .5. After three zero targets?',.125,'Halve three times.'],['A group improves from .4 to .7 and control improves from .5 to .6. Find the difference in improvements.',.2,'Subtract the control gain .1 from .3.']],
    probe:(x,b)=>['On 20 '+(b?'sorting':'switch')+' trials, '+x+' give the same response under both rules. How many distinguish the rules?',20-x,x,'Agreement cannot distinguish the rules.','Remove the congruent cases.']
  });
  teach({key:'monitor',name:'When should you trust your answer?',stage:'Reasoning and metacognition',lab:'forecast',code:'brier',refs:'scoring design testing least',
    objective:'Evaluate confidence forecasts and distinguish calibration, accuracy and discrimination between easier and harder items.',
    hook:'Two learners both average 70% confidence and both answer 70% correctly. Can one still know much more about when to seek help?',
    predict:'Would giving every item the observed overall success rate distinguish strong from weak answers?',
    ideas:[
      ['Monitor a decision','A first-order judgment chooses an answer. A second-order judgment estimates its chance of being correct. A learner might use that estimate to seek evidence or allocate study. Familiarity after rereading may increase confidence even when unaided retrieval later fails. Separate the timing of the forecast from the timing of the test.'],
      ['Resolve the average','Imagine two equal groups of questions, with success rates .9 and .5. Forecasting .7 for all matches overall accuracy. Forecasting .9 and .5 respectively matches both groups and distinguishes them. Reversing those forecasts preserves the overall average but makes selective review misleading. Calibration concerns agreement within forecast levels. Resolution concerns separating cases with different success rates.'],
      ['Score a probability','For binary outcomes y, squared loss (p−y)² penalizes a confident miss heavily. A .9 forecast costs .81 if wrong and .01 if right. If success probability is q, average loss expands to (p−q)² + q(1−q). The first term is minimized at p=q. Small groups can still make estimates of q unreliable.']],
    formula:'Brier score = mean of (forecast probability − binary outcome)². Lower is better.',
    challenge:'Compare forecasts .7/.7, .9/.5 and .5/.9. Use the same outcome groups in all runs. Inspect your own unaided diagnostic forecasts afterward.',
    takeaway:'The same mean confidence and accuracy can coexist with different average squared loss. A low score alone cannot certify reasoning quality.',
    status:'Synthetic groups illustrate a scoring rule. Your own attempts are self-selected and may mix difficulty, practice and assistance.',
    write:'Choose a decision threshold for seeking help. Describe one situation where improving calibration matters more than a modest gain in accuracy.',
    rubric:'Report within-group discrepancies, include the cost of missed help and avoid inferring stable ability from a small selected sample.',
    term:['Calibration','Agreement between forecast probability and observed frequency across comparable predictions.','Could everyone give the same calibrated forecast?'],
    bridge:['inquiry','An accurate group mean can conceal poorly calibrated subgroups.'],
    tasks:[['Predict .8 and miss. Squared loss?',.64,'Square .8.'],['Predict .6 and succeed. Squared loss?',.16,'Square −.4.'],['A weather model predicts .5 every day. What is its mean binary squared loss regardless of outcomes?',.25,'Either outcome is .5 away.']],
    probe:(x,b)=>['A '+(b?'forecaster':'student')+' predicts '+x*5+'% and is wrong. Squared loss?',(x/20)**2,x/20,'Express the confidence as a fraction and square it.','The observed target is zero.']
  });
})();
