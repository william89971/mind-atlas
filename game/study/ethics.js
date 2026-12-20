// No human observations. The only variable is an unobserved count in a fictional cohort.
globalThis.ResearchEthics=(()=>{
  const proportion=k=>{
    if(!Number.isInteger(k)||k<0||k>40)throw RangeError('Unknown successes');
    return (48+k)/100;
  };
  function update(node){
    const k=node.valueAsNumber;
    document.getElementById('cohort').textContent=k+' of 40 hypothetical successes → '+Math.round(proportion(k)*100)+'% overall';
    document.getElementById('cohort-bar').value=48+k;
  }
  function view({link,title,box,field,text,details,button,sources,esc}){
    const review=text('ethics-commit');
    return link('work','← Research workshops')+title('Research methods  /  Case conference','Who gets counted?','Review a fictional language study before anyone is recruited. Identify an ethical conflict, bound a claim under missingness and redesign the investigation.')+
    '<div class="layout"><article class="reading">'+
    box('A request from the lab','<p>An instructor proposes testing whether students recognize a local expression in a recorded story. The entire class would receive an email promising a course point for taking part. Students would log in with their names and repeat the expression aloud. The instructor plans to post the recordings, hometowns and responses under a permissive license. A community partner has agreed to discuss classroom use of the story.</p><p>Write a preliminary decision before reading the rest. Work entirely with invented examples. Keep names and real recordings out of your notes.</p>'+
      field('ethics-first','Which decision would you pause first? Who could be affected and how?',4))+
    '<h2>Separate three decisions</h2><p>Respect for persons asks whether the invitation can genuinely be declined. An instructor controls grades. Even a small incentive may seem compulsory when there is no equivalent alternative. A signed form does little to change that relationship. An independent recruiter, comparable nonresearch credit, accessible information in a familiar language and time to decide can change it.</p>'+
    '<p>Beneficence requires weighing foreseeable harms and benefits and reducing avoidable risk. A voice can identify its speaker. A rare hometown combined with a distinctive phrase can identify a family. If the question concerns recognition, an accessible private response could replace a recording. If the question concerns pronunciation, that substitution changes the construct. Explain why the retained measure still answers your question.</p>'+
    '<p>Justice asks who carries the risk and who enjoys the benefit. A convenient class excludes many speakers. Choosing only proficient readers might make instructions easier while narrowing what can be inferred about spoken language. Provide alternatives and specify a defensible target population. An inaccessible task can produce a precise estimate of the wrong quantity.</p>'+
    box('Stress test the conclusion','<p>Imagine a revised invitation reaches 100 eligible students. Of the 60 who respond, 48 recognize the phrase. A comparison claims that more than 75% of the whole class would recognize it under identical conditions. What follows from 48/60 = 80%?</p>'+
      field('ethics-pred','Predict the smallest and largest whole-class percentages.',2)+
      '<p>For this calculation alone, assume a definite binary result for every student under that protocol. Let k be the number of successes among the 40 missing outcomes. Split total successes into the observed 48 and the unknown k. Divide by the whole class size.</p>'+
      '<div class="formula">p = (48 + k) / 100 = 0.60 × 0.80 + 0.40 × (k / 40)</div>'+
      '<label>Assumed successes among nonrespondents<input type="range" min="0" max="40" step="1" value="20" id="unknown-count"></label>'+
      '<output id="cohort" for="unknown-count">20 of 40 hypothetical successes → 68% overall</output><progress id="cohort-bar" value="68" max="100" aria-label="Hypothetical whole-class percentage"></progress>'+
      field('ethics-threshold','How many missing successes are needed to exceed 75%? Which assumption gives exactly 80% overall?',3)+
      details('Check the bounds','<p>All possible totals range from 48 to 88 inclusive. Since 48 + k must exceed 75, k must be at least 28. Getting 80 requires 32, exactly the observed success fraction applied to the missing group. The observed data alone do not pick a value. These are bounds on the possible totals, with no assigned probabilities or confidence level. If some students cannot access the task, even the assumed binary outcome needs rethinking.</p>'))+
    '<h2>Who can authorize reuse?</h2><p>Permission to discuss a story does not settle permission to distribute it. Participants decide about their own involvement. A community can also have rights and interests in language materials. The CARE framework specifically concerns Indigenous data governance. It asks about collective benefit, authority to control, responsibility and ethics. In a relevant partnership, determine the appropriate governance process with the community before selecting material. Never assume a single speaker can authorize collective reuse.</p>'+
    '<p>For any proposed release, draw the data path from collection to deletion. Identify who can see the link between identifiers and outcomes. Explain when a withdrawal can still remove records, including copies. An unrestricted download may be impossible to recall. A public analysis script and invented example can teach the method while keeping the original records private.</p>'+
    box('Make a decision','<p>A teammate proposes compelling everyone to answer to narrow the bounds. Write a response. Include your population, what is identified, a consent and withdrawal procedure, a release decision, a competing view and the oversight needed. Describe a useful study possible with synthetic data alone.</p>'+
      field('ethics-memo','Review memo · invented case only',7)+
      (review?details('Read your submitted memo','<pre>'+esc(review)+'</pre>'):button('depth-ethics','Save memo & compare','btn primary')+'<p id="memo-status" role="status"></p>')+
      (review?'<h3>Example decision</h3><p>Pause recruitment and public release. A census might reduce uncertainty about this class, but compulsory participation violates the proposed voluntary terms and can change the behavior measured. Report 80% only among respondents and 48–88% as the possible class range under a common task. No community-wide claim follows.</p><p>Offer a comparable alternative through an independent coordinator. Agree on permitted materials with the appropriate rights holders. Minimize records, separate any withdrawal codes, set a deletion date and state when linkage ends. Seek the applicable institutional determination before recruitment. Publish the bounds calculation with imaginary counts. That tests the logic without estimating any population’s ability.</p><p>Evaluate your own memo on voluntary choice, harm reduction, fairness, authority and inference. For each quote supporting text or mark it missing. State what evidence would change your recommendation.</p>'+field('ethics-revision','Revise the weakest part of the memo.',5):''))+
    '</article><aside>'+box('Evidence & scope',sources(['belmont','governance','humanresearch'])+'<p>This exercise gives practice in reasoning. Institutional review, legal obligations and specific community protocols require appropriate local guidance.</p>')+
    box('Apply the review',link('work/language','Novel word judgments')+' · '+link('work/culture','Coding cultural variation')+' · '+link('unit/standardize','Population composition')+' · '+link('notebook','Back up your work'))+'</aside></div>';
  }
  return {view,update,proportion};
})();
