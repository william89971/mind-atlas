// Academy of Inquiry. All instruction and numerical work run on device.
(() => {
  const departments=[['neuro','Neuroscience'],['psych','Psychology'],['computation','Computation & AI'],['mind','Philosophy'],['language','Linguistics'],['culture','Anthropology']];
  const shelf=[['paths','Research pathways'],['compute/science','Computational notebook'],['library','Research library'],['assessment','Assessment center'],['work','Research workshops'],['project','Design an investigation'],['notebook','Notes & backups'],['program','Plan a program'],['campus','Departments & centers']];
  const p=t=>'<p>'+t+'</p>';
  // Each stage connects an observable claim to a rival account and a changed task.
  const chapters=[
    {
      name:'What would count as learning?',area:'Measurement',unit:'rates',needs:['symbols'],refs:['methods','encoding'],
      aim:'Separate a change in performance from a change in what someone has learned.',
      lead:'A friend can recognize every face in your class photo. Then you show a photo of strangers. Your friend says yes to every one of them, too. What did the first test measure?',
      body:[
        ['Make an idea observable','Learning is a proposed change due to experience. You cannot count it directly. Specify an operation, such as correctly recognizing a previously studied face after a day. A count is an observation. Calling that count evidence of durable memory is an inference. A test can be consistent and still measure a willingness to say yes.'],
        ['Build two reference groups','Lay out ten studied faces and ten new ones, called foils. Mark each yes. For studied faces a yes is a hit and a no is a miss. For foils a yes is a false alarm. To compare groups of different sizes, divide each yes count by the number of opportunities in its own group. Four hits in ten opportunities means 4 ÷ 10 = 0.4, or 40 out of 100 at the same rate.'],
        ['Put the scale to work','Use H for the hit proportion and F for the false alarm proportion. H − F is a descriptive difference. With seven hits and two false alarms we get 0.7 − 0.2 = 0.5, a 50 percentage point gap. Always saying yes gives 1 − 1 = 0. The difference can change with response policy even with unchanged memory. Keep both original rates.'],
        ['Look beyond the picture','Practice may teach the exact photograph. Show the same person from a new angle after a delay. Match lighting and difficulty, rotate which faces receive practice across learners and use appropriate consent. An advantage on new views weakens a pixel matching account. A difference could still reflect distinctive clothing.']
      ],
      ready:['If two of four pictures were old, what fraction were old? Enter a decimal.',.5,'Divide the part by the whole. Two equal groups of two make four, so each group occupies one half, or 0.5.'],
      change:'Hits among ten old faces',range:[0,10,7],
      steps:x=>[['There are '+x+' hits in ten old faces. Find H.',x/10,'Count misses in the denominator. H = '+x+' ÷ 10.'],['Four of twenty new faces also receive yes. Find F.',.2,'Keep only new faces. F = 4 ÷ 20.'],['Now find H − F.',x/10-.2,'Subtract 0.2 from the hit rate. A negative value is possible.']],
      trap:'Did you divide by all yes responses? That answers how often a yes is right. Here we start with what the experimenter showed.',
      predict:'If rewards favor saying yes, which two counts might rise together? Give a reason.',
      job:'Use the detection lab to lower the threshold at fixed separation. Record two conditions and compare both rates. Design a third condition that tests a different explanation.',
      review:'Report both reference groups and a delay. A lower threshold admits more old and new items. More hits alone leave memory change unresolved.',
      follow:'In the methods guide, identify one assumption needed to turn rates into a sensitivity measure. Would you defend it for faces?',
      test:x=>['A listener accepts '+x+' of 30 trained voices and 3 of 15 strangers. Give the trained minus stranger acceptance rate.',x/30-.2,'Subtract 3/15 from '+x+'/30. Why could changing the reward matter?']
    },
    {
      name:'When does a signal mislead?',area:'Probability & programming',unit:'bayes',needs:['rates','partition'],refs:['probability','methods'],
      aim:'Reverse a conditional probability by counting cases and implement the calculation in Python.',
      lead:'A recognizer rarely misses a trained voice. At a busy station it keeps interrupting you about strangers. The recognizer might be working exactly as specified.',
      body:[
        ['Choose a world you can count','A conditional probability is a fraction within a named group. Write P(flag | old) as “among old voices, the fraction flagged.” The vertical bar means given. For the question “who was that?” the known event is the flag. Start from everyone flagged, including strangers.'],
        ['Derive the reversal','Suppose ten of 100 voices are old. A system flags eight of those ten and nine of the 90 others. Of the 17 flags, eight are right. The answer 8/17 is about 0.471. To generalize, let p be the fraction old before hearing a flag. Among N encounters expect NpH true flags and N(1 − p)F false ones. Divide true flags by their sum. Cancel N from top and bottom to obtain pH / [pH + (1 − p)F]. When there are no flags the conditional fraction is undefined.'],
        ['Translate the counts into a program','A variable gives a value a name. In Python, hits = 8 stores eight. A list such as [8,9] keeps values in order. Index zero retrieves the first. In the notebook below, a loop visits each pair. The indented lines run once per pair. The slash divides, and print displays a result. Predict which line will fail if both counts are zero.'],
        ['Challenge the model','We held the hit and false alarm rates fixed while changing the mix of voices. Noise at a station could change both. Even a correct reversal can mislead if the assumed rates came from a quiet lab. Estimate each rate in the environment of use.']
      ],
      ready:['Six flags are right and two are wrong. How many flags?',8,'The two disjoint groups form the denominator. Add 6 and 2.'],
      change:'Old voices per 100',range:[10,90,20,10],
      steps:x=>[['80% of '+x+' old voices are flagged. How many hits?',.8*x,'80% means 0.8 times the count.'],['10% of the remaining voices are flagged. How many false flags?',(100-x)/10,'Take one tenth of '+(100-x)+'.'],['Find the fraction of flags that are correct.',8*x/(7*x+100),'Divide hits by hits plus false flags.']],
      trap:'Sensitivity conditions on old voices. For this decision the observer knows only that the alarm sounded.',
      predict:'Keep detector performance fixed. What happens to trust in a flag as old voices become rare?',
      job:'Implement a function taking prevalence, H and F. Return None for a zero denominator. Test a population with no old voices and one with no false alarms. Record the assumptions beside the code.',
      review:'For positive flag frequency, p = 0 gives zero and F = 0 gives one. If no voice can be flagged, even perfect specificity cannot define this conditional probability.',
      follow:'Contrast the direction of conditioning in the detector guide with your program. Write a test that would catch reversed inputs.',
      test:x=>['A screen flags '+x+' genuine errors and 7 correct responses. There were 50 genuine errors. What fraction of flags identify genuine errors?',x/(x+7),'Restrict attention to flags. Divide '+x+' by '+(x+7)+'.']
    },
    {
      name:'What survives a change of cue?',area:'Development & memory',unit:'habituate',needs:['transfer','assignment'],refs:['infant','testing','spacing'],
      aim:'Use a comparison group to distinguish response recovery from evidence of discrimination.',
      lead:'An infant looks less and less at a repeating pattern. When the pattern changes, looking rebounds. What would have happened if it had stayed the same?',
      body:[
        ['From a gaze to a claim','Habituation describes a response decline with repetition under specified conditions. A shorter look could reflect familiarity, sensory adaptation or a tired observer. A recovery after a switch is informative only relative to an appropriate comparison. Colombo and Mitchell review the dependence of looking measures on procedure and development.'],
        ['Construct the comparison','Imagine assigning infants by chance to see either a new pattern or the familiar pattern after the same pause. Both groups averaged four seconds on the last familiarization trial. The first group now looks seven seconds, the second five. Recovery is +3 and +1 seconds respectively. Subtracting the second change leaves +2 seconds beyond common recovery. These are constructed numbers.'],
        ['Why two differences?','For each group subtract the last baseline from the test mean. Subtract those changes to remove an additive time effect shared by both. If the switch group alone encounters a brighter display, brightness survives subtraction too. Random assignment helps balance pre-existing differences in expectation. It cannot separate two changes deliberately delivered together.'],
        ['Connect across ages with care','For an adult recalling a word, change the retrieval cue while holding study time fixed. For an infant, change the pattern. Both tasks test sensitivity to a change. Correct recall and looking duration have different units, motivational demands and interpretations. A developmental claim needs measurements that support comparison across ages.']
      ],
      ready:['A look lasts 3 seconds before a pause and 5 after. Give the signed change in seconds.',2,'Read time forward. Subtract the earlier 3 from the later 5.'],
      change:'Switch test mean in seconds',range:[1,12,8],
      steps:x=>[['Switch baseline 5 s, test '+x+' s. Change?',x-5,'Subtract 5 from '+x+'.'],['Repeat baseline 4 s, test 6 s. Change?',2,'Use the repeat baseline, 6 − 4.'],['How many seconds of extra recovery?',x-7,'Subtract repeat change from switch change.']],
      trap:'A test-only difference retains any starting gap. Recompute each change with its own baseline.',
      predict:'Can a switch produce longer looks than baseline yet less recovery than a repeat? Construct numbers.',
      job:'In the linked lab change the recovery assumptions. Construct a case in which the naive and controlled conclusions diverge. Specify who should be blind to the condition while measuring looks.',
      review:'For example, +1 versus +3 s gives −2 s beyond repeat. Mask the coder and predefine trial exclusions. Even a positive result leaves the represented feature open.',
      follow:'Compare the habituation review with the retrieval paper. Identify the manipulated variable, measured outcome and delay for each design.',
      test:x=>['A cue change group rises from 15 to '+x+' words. A control falls from 12 to 10. Give the difference of changes, cue minus control.',x-13,'Compute ('+x+' − 15) − (10 − 12).']
    },
    {
      name:'What does a scalp signal measure?',area:'Systems neuroscience',unit:'localize',needs:['circuits','dotread'],refs:['reverse','popcode'],
      aim:'Quantify a rhythmic component of recorded EEG and bound the physiological interpretation.',
      lead:'A trace on a screen ripples ten times a second. Before calling it a signature of learning, find out what the recording actually contains.',
      body:[
        ['Many sources, one channel','Electroencephalography (EEG) measures voltage differences at the scalp. Coordinated currents in populations of similarly oriented neurons can contribute to this field. Distance, geometry and the reference electrode affect amplitude. Eye and muscle activity can also contribute. One sensor mixes sources, so a large peak cannot identify one firing neuron or localize a memory.'],
        ['Read time and voltage','One microvolt (µV) is one millionth of a volt. The recorder takes 160 samples per second, spaced 1/160 second apart. One hertz (Hz) means one cycle per second. A 10 Hz cycle spans 0.1 second, or 16 samples. Power here means a contribution to mean squared voltage in µV². A sign reversal leaves a square unchanged.'],
        ['Measure a wave without guessing its phase','Match each one-second trace to two reference waves of the same frequency, shifted a quarter cycle apart. Multiply corresponding heights and sum them. These sums measure alignment. A peak missed by one reference can be caught by the other. Combining their squares makes the estimate insensitive to where a pure whole-cycle wave starts.'],
        ['Ask what the recording can settle','Compare two ordered baseline runs from one person. Eye condition changes with run order, and there is no learning task. Adjacent windows from one recording share history. Even hundreds of windows cannot turn one participant into a population. Test sensitivity to a different time window before reporting a difference.']
      ],
      ready:['At 160 samples each second, how many samples occupy half a second?',80,'Multiply a rate by a duration. 160 samples per second × 0.5 seconds gives 80 samples.'],
      change:'Peak voltage of an ideal sine in µV',range:[1,20,6],
      steps:x=>[['A pure sine peaks at '+x+' µV. Square that amplitude.',x*x,'Multiply the peak by itself.'],['A sine squared averages one half over a cycle. Find mean square in µV².',x*x/2,'Multiply the squared peak by one half.'],['Double the peak. Predict the new mean square.',2*x*x,'Squaring a factor of two gives a factor of four.']],
      trap:'A signed average can be near zero even for a strong oscillation. Square before averaging.',
      predict:'Which baseline will have greater 8–12 Hz power? Predict whether your ranking will hold in every window.',
      job:'Report two windows and the pooled result below. Reproduce one value in NumPy. Design a counterbalanced study for a narrowly specified question that these baseline recordings cannot answer.',
      review:'Identify the sensor, band, window and units. Windows quantify within-run variability. A claim about learning needs a behavioral measure, a learning manipulation and controls for order and state.',
      follow:'Use the reverse inference guide to write the missing premise in “this signal changed, so attention increased.”',
      test:x=>['A pure 8 Hz sine completes eight cycles in one second. Its peak is '+x+' µV. What is its mean squared voltage in µV²?',x*x/2,'Square '+x+' and divide by two. The frequency does not multiply the mean square.']
    },
    {
      name:'Can a machine learn the same rule?',area:'Computation & AI',unit:'plasticity',needs:['functions','slope','columns'],refs:['systems','deep'],
      aim:'Implement an error-driven learner and find evidence that separates two equally successful models.',
      lead:'Two machines predict the next sound. One stores every pair. The other adjusts a number after each surprise. A tie on familiar examples conceals their different histories.',
      body:[
        ['Make an update by hand','Let w be the current prediction for one cue. Code an outcome y as one when the expected sound occurs and zero otherwise. The signed error y − w points toward the outcome. Move a fraction α of that distance. At w = 0.2, y = 1 and α = 0.5 the gap is 0.8, the movement is 0.4 and the new prediction is 0.6. The movement and destination differ.'],
        ['Derive a consequence','Write w′ = w + α(y − w). Subtract from y and collect the common gap to get y − w′ = (1 − α)(y − w). Each repeated identical outcome multiplies the remaining error by the same factor. At zero rate nothing changes. At one the last outcome replaces everything. A rate between zero and one keeps a prediction between its old value and the outcome.'],
        ['From a number to a representation','Represent strong and weak cues by a pair of input numbers. A linear readout multiplies each input by its own weight and adds the products. For inputs (1,2) and weights (0.2,0.1), the output is 0.4. Changing the second weight by 0.1 increases output by 0.2. A feature that never varies independently of another makes their separate weights hard to infer.'],
        ['Ask where the accounts disagree','Compare the moving prediction with a running proportion, the number of successes divided by trials so far. Reverse the order of the same outcomes. The proportion stays fixed. With constant α, recent events usually carry more weight. A successful prediction does not identify a biological synaptic mechanism. Test the order effect on held-out sequences.']
      ],
      ready:['A value of 0.3 needs to reach 1. How large is the gap?',.7,'Subtract the current position from the destination. 1 − 0.3 = 0.7.'],
      change:'Learning rate in percent',range:[0,100,25,5],
      steps:x=>[['Start at 0.4 and observe 1. How large is the error?',.6,'Target minus prediction.'],['Move '+x+'% of the gap. Give the signed movement.',.006*x,'Multiply the error by '+x+'/100.'],['Give the updated prediction.',.4+.006*x,'Add the movement to 0.4.']],
      trap:'Check a zero learning rate. The increment must vanish, but the prediction stays where it started.',
      predict:'For the same numbers of successes and misses, which order produces a higher final prediction? Identify a rate at which order cannot matter.',
      job:'Build both learners in the notebook. Run 1,1,0,0 and its reverse from zero with α = 0.5. Test a new sequence chosen before running. Explain how a shared feature could change transfer.',
      review:'The running proportion ends at 0.5 either way. The updating learner ends at 0.1875 and 0.75. State the order, initial value and rate. A behavioral match alone does not establish the algorithm.',
      follow:'In the complementary systems guide, find a problem a single rapidly changing learner may face. Design an interference test.',
      test:x=>['A robot predicts 0.8. It observes two consecutive zeros and updates after each with rate '+x+'%. Give its final prediction.',.8*(1-x/100)**2,'Each miss leaves a fraction 1 − '+x+'/100. Apply it twice.']
    },
    {
      name:'Who shapes the stream of speech?',area:'Language & culture',unit:'boundaries',needs:['phonology','copyroutes'],refs:['segpaper','evolearn','samplingframe'],
      aim:'Compute transition probabilities and distinguish exposure structure from a preference to copy.',
      lead:'A listener hears a continuous stream of sounds. A frequent pair might mark a word. It might also mark a speaker whose voice dominates the recordings.',
      body:[
        ['Count adjacent events','Write ba di ba ku ba di. Ignore the last position as a starting point because its successor is unknown. Three instances of ba have a following syllable. Two lead to di. The estimated probability of di given ba is 2/3. A low value can suggest a boundary if transitions inside words are more predictable than those across them. A boundary remains an inference.'],
        ['Vary the sampling process','Speaker A always follows ba with di. Speaker B never does. If A contributes eight of ten eligible starts, the pooled estimate is 0.8. Equal speaker weighting gives (1 + 0)/2 = 0.5. These are answers to different questions. One predicts another token from this stream. The other first samples a speaker with equal chance.'],
        ['Separate access from copying','Imagine equal numbers of two types of demonstrator. One type gets three times as many chances to be seen. Uniform copying of observed demonstrations will favor that type in expectation, even with no preference for the people. A neutral mechanism at the encounter level can produce an unequal outcome at the population level. This is a hypothetical model.'],
        ['Interrogate the evidence','Saffran, Aslin and Newport investigated sensitivity to regularities in artificial speech with infants. A response difference under those conditions does not establish the grammar a child constructs or how people in every linguistic community learn. Compare unfamiliar speakers and assess whether syllable categories were imposed by the analyst.']
      ],
      ready:['In ba di ba, how many ba tokens have a known next token?',1,'The final ba is censored. Only the first ba supplies a transition.'],
      change:'Starts contributed by A out of ten',range:[1,9,8],
      steps:x=>[['A always says ba di and B always says ba ku. A supplies '+x+' of ten starts. How many lead to di?',x,'Only A contributes this pair.'],['Predict di for a random ba in this stream.',x/10,'Use all ten eligible starts.'],['Choose a speaker uniformly first. Predict di.',.5,'One of the two always produces di.']],
      trap:'Sampling a person and sampling a token give different weights. Name the unit before dividing.',
      predict:'Can the apparent strongest transition reverse when the two speakers trade airtime? Hold their rules fixed.',
      job:'Reorder the same tokens in the boundary lab. Then model unequal exposure in the copying lab. Propose a test of preference with visibility controlled and discuss who is missing from your sample.',
      review:'Preserve counts while changing adjacency. Equalize access before attributing a residual difference to preference. A possible remaining explanation is prior familiarity with a speaker.',
      follow:'Compare the artificial speech paper with the transmission model. Identify one observation and one rule assumed by a model.',
      test:x=>['A teacher contributes '+x+' ba starts, all followed by di. A peer contributes 12 starts, 3 followed by di. Find the token-weighted fraction.',(x+3)/(x+12),'Pool counts first. The denominator is '+(x+12)+' eligible starts.']
    },
    {
      name:'What would settle the argument?',area:'Philosophy & causal inference',unit:'backdoor',needs:['logicform','standardize'],refs:['function','dagtext','roles'],
      aim:'Construct a counterexample and estimate a contrast for a specified population under explicit assumptions.',
      lead:'A student and a machine answer the same questions correctly. A researcher concludes that they understand in the same way. Which premise carries the weight of that conclusion?',
      body:[
        ['Make the inference visible','Suppose the premise is “if the mechanisms match, their answers match under these conditions.” Observing agreement does not prove the mechanisms match. An exhaustive lookup table and a rule can agree on every tested case. This counterexample attacks the inference. It does not show that the learner lacks understanding.'],
        ['Give the strongest reply','A functional account identifies a state through its causal role, including what it would do in other circumstances and how it interacts with other states. Agreement on a short test captures only a fraction of that organization. A critic can grant the functional match and ask whether it settles subjective experience. First say which question you mean.'],
        ['Decide whose improvement you want','Suppose practice raises accuracy by 0.20 among novices and by 0.05 among experts. In a target class with a novice fraction q, predict a mean increase q × 0.20 + (1 − q) × 0.05. With q = 0.6 the two contributions are 0.12 and 0.02. The total is 0.14, or 14 percentage points. Weight each group by its size in the target, even if the study recruited a different mix.'],
        ['State the missing assumptions','A within-group difference can stand in for an intervention effect only with justification. Each group needs examples of both conditions. The conditions must be well defined, and unmeasured causes of both assignment and outcomes can spoil the comparison. Transport also requires that effects apply to the corresponding target groups. A variable measured after practice may lie on the very path you want to measure.']
      ],
      ready:['If novices are 30% of the class, what fraction are experts in a two-group class?',.7,'Fractions exhaust one whole. Subtract 0.30 from one.'],
      change:'Novice share in percent',range:[0,100,40,5],
      steps:x=>[['Novices gain 20 points. What is their weighted contribution at '+x+'%?',.2*x,'Multiply 20 by their fraction of the class.'],['Experts lose 5 points. Give their signed contribution.',-5*(1-x/100),'Multiply −5 by the remaining fraction.'],['Give the overall change in percentage points.',.25*x-5,'Add the two signed contributions.']],
      trap:'A simple average assumes a half-and-half target. Check what happens when everyone is an expert.',
      predict:'Can a fixed pair of group effects support opposite policy decisions in different populations?',
      job:'In the adjustment lab, compare two causal structures. In Seminar, defend and then challenge the claim that successful generalization establishes understanding. Say what the evidence leaves undecided.',
      review:'Distinguish a valid inference from true premises. Supply a rival mechanism, a sampling assumption and a potentially discriminating test. Suspend judgment when the predictions overlap.',
      follow:'Compare the role of a counterfactual in a functional definition and in an intervention. Which can your data address?',
      test:x=>['Training adds 12 points in group A and costs 3 in B. A forms '+x+'% of a target. Estimate target change in points.',.15*x-3,'Weight 12 by '+x+'/100 and −3 by the complementary share.']
    }
  ];
  // Short local repairs precede the associated directed reading.
  const repair=[
    ['Parts and wholes','Picture a row of eight seats. Shade six. Two are empty. The shaded fraction is 6/8. Group the seats into pairs to see the equivalent fraction 3/4. One quarter is 0.25, so three quarters make 0.75 or 75%. Reversing 6 and 8 would describe more shaded seats than there are seats.','Shade 9 out of 12. Give a decimal.',.75,'Divide both counts by three. Nine shaded seats make three groups of three out of four groups.'],
    ['Turn a percentage into a count','A rate of 15% means 15 per 100. To apply it to 40 cases, multiply 40 by 15/100. You can count 10% first (4 cases) and add 5% (2 more). Percentages with different denominators cannot simply be added to get a combined rate.','A detector fires on 15% of 60 strangers. How many false flags?',9,'One tenth gives six. Another twentieth gives three. Add them.'],
    ['Compare changes on a number line','If a score falls from 6 to 4, walk two units left. The change is 4 − 6 = −2. Another score stays at 5, a change of zero. The second change exceeds the first by 0 − (−2) = +2. Subtracting a negative undoes a leftward move.','A rises by 2 units, B falls by 3. Give A change minus B change.',5,'From −3 to zero is three units. From zero to +2 adds two.'],
    ['Read an oscillation','Follow the height of a point on a turning wheel. One return to the same position and direction is a cycle. Sine gives the vertical coordinate of a point on a unit circle, cosine the horizontal coordinate. A quarter turn separates the two waves. One full turn is 2π radians. At four turns per second a quarter second covers one cycle.','A sensor takes 120 samples each second. At four cycles per second, how many samples occupy one cycle?',30,'Divide samples per second by cycles per second. Seconds cancel, leaving samples per cycle.'],
    ['Read a loop as a sequence of states','In Python, w = 0.2 stores a value. Evaluating w += 0.5 * (1 - w) means first reading the old number in both places. Work inside parentheses first. The gap is 0.8, the increment is 0.4 and the stored number becomes 0.6. Repeating the line uses the new number. A loop repeats the indented lines for each successive input.','Execute that same update again, starting from 0.6. What is stored?',.8,'Half of the remaining gap is 0.2. Add it to 0.6.'],
    ['Choose a unit of analysis','A token is one occurrence. A type groups occurrences judged the same. In the invented sequence mu mu na there are three tokens but two types. Treat each token with a successor as a starting position. The first pair is mu mu. Shift just one position to see mu na. Counts can overlap.','In mu mu mu na, how many transitions go from mu to mu?',2,'Positions one and two start matching pairs. The third starts mu na.'],
    ['Combine groups with weights','Of ten students, two gain 6 points each. Eight gain 1 point each. Total gain is 2 × 6 + 8 × 1 = 20. Divide by ten to find the mean gain of 2. Distribute the division across both terms to get .2 × 6 + .8 × 1. These fractions are the weights.','One quarter gains 8 points and the rest gain 4. What is the overall mean gain?',5,'One quarter times eight plus three quarters times four gives 2 + 3.']
  ];
  const round=x=>Number(x.toFixed(5));
  function band(values,lo=8,hi=12){
    if(values.length!==160||!values.every(Number.isFinite)||!Number.isInteger(lo)||!Number.isInteger(hi)||lo<1||hi>=80||hi<lo)throw RangeError('Use 160 finite samples and integer bins 1–79.');
    const mean=values.reduce((a,b)=>a+b,0)/160;
    let total=0;
    for(let hz=lo;hz<=hi;hz++){
      let real=0,imag=0;
      values.forEach((v,i)=>{
        const a=2*Math.PI*hz*i/160;
        real+=(v-mean)*Math.cos(a);imag+=(v-mean)*Math.sin(a);
      });
      total+=2*(real*real+imag*imag)/(160*160);
    }
    return total;
  }
  function traces(index,low,high){
    const colors=['#075f55','#954620'];
    const runs=['01','02'].map(key=>EEGData[key].values);
    const windows=runs.map(r=>r.slice(index*160,index*160+160));
    const limit=Math.ceil(Math.max(...windows.flat().map(Math.abs))/10)*10||10;
    const paths=windows.map((r,j)=>'<polyline points="'+r.map((v,i)=>(44+490*i/160)+','+(68+j*125-v*52/limit)).join(' ')+'" fill="none" stroke="'+colors[j]+'" stroke-width="1.6"/>').join('');
    const desc=windows.map((r,j)=>{
      const powers=Array.from({length:40},(_,k)=>band(runs[j].slice(160*k,160*k+160),low,high));
      return '<tr><th scope="row">'+(j?'Closed':'Open')+'</th><td>'+Math.min(...r)+' to '+Math.max(...r)+'</td><td>'+powers[index].toFixed(2)+'</td><td>'+(powers.reduce((a,b)=>a+b,0)/40).toFixed(2)+'</td></tr>';
    });
    return '<svg class="traces" role="img" aria-label="One second of open and closed eye EEG, shared scale plus or minus '+limit+' microvolts. Values in table." viewBox="0 0 558 282"><path fill="none" stroke="#c3ccc7" d="M44 12V254H534 M44 68H534 M44 193H534 M289 12V254 M534 12V254"/><g font-size="14" fill="#133e39"><text x="50" y="23">Open</text><text x="50" y="147" fill="'+colors[1]+'">Closed</text><text x="20" y="72">0</text><text x="20" y="197">0</text><text x="42" y="274">'+(index+5)+' s</text><text x="500" y="274">'+(index+6)+' s</text></g>'+paths+'</svg>'+
      '<small>Both traces span ±'+limit+' µV around zero. Each horizontal division spans 0.5 s. The table uses the selected band.</small>'+
      '<table><caption>'+low+'–'+high+' Hz · power in µV²</caption><thead><tr><th>Eyes</th><th>Range (µV)</th><th>This second</th><th>Mean of 40</th></tr></thead><tbody>'+desc.join('')+'</tbody></table>';
  }
  const match=(a,b)=>Number.isFinite(a)&&Math.abs(a-b)<=.00051;
  const studyCase=(n,i)=>chapters[n-1].test(11+(i*7+n*3)%19);
  const skill=n=>chapters[n-1];
  const valid=k=>/^[1-7]$/.test(k);
  const modes=['Teach me','Guide me · Hints','Challenge my reasoning','Identify my mistake','Test my understanding','Explain prerequisites','Explain differently','Explore alternatives','Worked example','Visualize','Investigate','More practice','Definitions','Derivation'];
  function stepForm(name,item,kind){
    return '<form data-coach="'+kind+'"><label>'+name+' · '+item[0]+'<input required type="number" name="estimate" step="any" placeholder="Decimal or integer"></label><button class="btn">Check step</button> <button type="button" data-show class="btn">Explain now</button><div role="status"></div></form>';
  }
  const notebook={2:'alarms',4:'recording',5:'updating'};
  const cross={
    intro:[1,'What observation would separate a successful action from an explanation of that action?'],
    neuro:[4,'Predict which sources can cancel at an electrode. How could a behavioral effect survive without a scalp effect?'],
    signal:[1,'Can unequal costs in two communities change response rates without changing sensory evidence?'],
    memory:[3,'Design a language change that makes retrieval harder while leaving the studied material fixed.'],
    psych:[3,'Can a change in the cost of an error mimic reduced attention? Compare errors and response times.'],
    language:[6,'Would a segmentation rule learned from one speaker transfer to another with different sound categories?'],
    culture:[6,'Which frequency distribution would a child actually hear? Distinguish population counts from encounters.'],
    computation:[5,'Give two representations that classify training items identically but disagree after a cue swap.'],
    mind:[7,'Could a neural and an algorithmic explanation both be true? Identify the bridging premise.'],
    calculuslab:[5,'Interpret slope as how much a tiny weight change alters error. When could a large step reverse that local prediction?'],
    informationlab:[6,'How much does knowing the speaker narrow the next syllable? Compare balanced speakers with balanced tokens.'],
    vectors:[4,'Construct two cortical source patterns producing the same projection. What extra measurement would discriminate them?'],
    neuralmath:[5,'A decaying membrane and an error learner can share an update rule. Which quantities have different units?'],
    decisions:[1,'Could a decision threshold explain a group difference attributed to ability? Predict what time pressure would change.'],
    estimation:[7,'Would a different distribution of prior schooling change the target contrast? Identify the population before estimating.'],
    collective:[6,'Model two learners with a shared teacher. Why might their judgments overstate independent evidence?'],
    parsinglab:[6,'A grammar allows two readings. Can frequency explain a preference without changing grammatical possibility?'],
    choice:[7,'Before attributing irrationality, propose a different utility for the same outcome. What choice could refute it?'],
    decode:[4,'If a classifier reads eye state from scalp signals, what additional evidence would support a claim about attention?'],
    inferences:[7,'Draw a case in which only fluent speakers enroll. How can conditioning on participation distort a language effect?'],
    origins:[3,'Design a test distinguishing adaptation to a familiar rhythm from a learned word boundary.']
  };

  function update(stream,alpha){
    const trace=[0];
    for(const y of stream)trace.push(trace.at(-1)*(1-alpha)+alpha*Number(y));
    return trace;
  }
  function compareOrder(stream,rate){
    if(!/^[01]{2,24}$/.test(stream)||rate<0||rate>100)return p('Use 2–24 binary digits and a rate between 0 and 100.');
    const series=[stream,[...stream].reverse()].map(seq=>update(seq,rate/100));
    const marks=series.map((a,j)=>'<polyline points="'+a.map((w,i)=>(22+i*465/stream.length)+','+(165-w*150)).join(' ')+'" stroke="'+(j?'#99491b':'#0c6156')+'" stroke-width="3" '+(j?'stroke-dasharray="6 5"':'')+' fill="none"/>').join('');
    return '<svg class="traces" role="img" aria-label="Prediction over trials. Ordered and reversed values below." viewBox="0 0 500 198"><path fill="none" stroke="#a8b8b2" d="M22 15H487 M22 15V165H487"/><g font-size="14"><text x="5" y="20">1</text><text x="5" y="165">0</text><text x="24" y="188">Start</text><text x="410" y="188">Trial '+stream.length+'</text></g>'+marks+'</svg>'+
      p('Final prediction · solid '+round(series[0].at(-1))+' · reversed (dashed) '+round(series[1].at(-1))+' · observed fraction '+round([...stream].reduce((a,v)=>a+Number(v),0)/stream.length))+
      '<details><summary>Inspect every update, starting at zero</summary>'+series.map((a,j)=>p((j?'Reverse':'Original')+' · '+a.map(round).join(' → '))).join('')+'</details>';
  }
  const create=ui=>{
    const {link,tag,title,get,save,field,text,esc,button,details,sources,date}=ui;
    const resume=()=>valid(text('iq-current'))?Number(text('iq-current')):1;
    function home(){
      return '<section class="cover"><div>'+tag('Featured pathway')+
        '<h1>How do minds learn <br><em>from experience?</em></h1>'+
        p('Explore cognitive science through six disciplines. Run experiments, build models and follow the evidence from your first question to an independent study.')+
        '<div class="actions"><a class="btn primary" href="#inquiry/'+resume()+'">'+(text('iq-current')?'Resume':'Begin')+' pathway <span aria-hidden="true">→</span></a>'+link('inquiry','View syllabus')+link('schools','Eight schools →')+'</div></div>'+
        '<figure><img alt="" src="brain.webp" width="1250" style="height:auto"><figcaption>Fig. 01 &nbsp; · &nbsp; The human brain, lateral view</figcaption></figure></section>'+
        '<section><div class="section-title"><h2>Explore by discipline</h2>'+link('catalog','All courses →')+'</div><div class="departments">'+
        departments.map(([k,name],i)=>'<a href="#course/'+k+'"><span class="plate" style="--pos:'+50*(i%3)+'% '+(i>2?100:0)+'%"></span>'+name+'</a>').join('')+
        '</div></section><section class="course-work"><h2>Start a course</h2><div class="sources">'+link('course/intro','Introduction to cognitive science →')+link('course/calculuslab','Change, rates & accumulation →')+link('compute/science/samples','Scientific Python →')+'</div></section><section><div class="section-title"><h2>Study & research</h2>'+link('today','My study plan →')+'</div><div class="shelf">'+shelf.map(([r,l])=>link(r,l)).join('')+'</div></section>';
    }
    function enhance(page,unit,course){
      const main=document.querySelector('main');
      document.querySelector('body>.directory')?.remove();
      if(page!=='academy')main.insertAdjacentHTML('afterend','<details class="wrap directory"><summary>Study tools & resources</summary><div class="shelf">'+[...shelf,['code','Programming studio'],['inquiry','Inquiry syllabus']].map(([r,l])=>link(r,l)).join('')+'</div></details>');
      if(['today','assessment','transcript'].includes(page)){
        const due=chapters.map((a,i)=>i+1).filter(n=>logs(n).length&&Date.now()>=logs(n).at(-1)[0]+Assessment.week);
        if(due.length)main.insertAdjacentHTML('afterbegin','<p class="caveat">Inquiry review due · '+due.map(n=>link('trial/'+n,skill(n).name)).join(' · ')+'</p>');
        if(page==='transcript'&&chapters.some((a,i)=>logs(i+1).length))main.insertAdjacentHTML('beforeend','<section class="block"><h2>Inquiry calculations</h2>'+chapters.map((a,i)=>p(stage(i+1)+' · '+record(i+1))).join('')+'</section>');
      }
      if(['today','catalog','campus','assessment','lab','code','project','notebook'].includes(page)){
        const choices={lab:[['inquiry/4','Explore EEG recordings'],['bench','Paired experiment'],['search','Visual search'],['recall','Recall experiment']],code:[['compute','Computational notebook'],['compute/science','NumPy lab']],project:[['builder','Experiment builder'],['work','Research workshops'],['notebook','Portfolio']],notebook:[['compute','Computational notebook'],['library','Research library'],['project','Investigations']]}[page]||[['inquiry/'+resume(),text('iq-current')?'Resume inquiry →':'Begin the inquiry pathway →'],['inquiry','Pathway & evidence'],['compute','Notebook'],['library','Library'],['notebook','Saved work']];
        main.insertAdjacentHTML('afterbegin','<div class="headlinks">'+choices.map(([r,l])=>link(r,l)).join('')+'</div>');
      }
    }
    const openUnit=k=>link('unit/'+k,Degree.unit(k).title);
    const followUps={
      1:['Noba · McDermott & Roediger, Memory (Encoding, Storage, Retrieval)','https://nobaproject.com/modules/memory-encoding-storage-retrieval','After distinguishing hits from false alarms, read the retrieval section. Predict a case where a changed cue rescues recall and specify what storage claim would remain open.'],
      4:['Buzsáki, Anastassiou & Koch (2012) · The origin of extracellular fields and currents','https://pmc.ncbi.nlm.nih.gov/articles/PMC4907333/','Advanced · After the channel comparison, inspect Figure 1. Explain why electrodes at different distances from a source need not see the same signal.'],
      5:['Gilbert Strang · MIT 18.06, Lecture 1, The geometry of linear equations','https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-1-the-geometry-of-linear-equations/','Supplementary · Video and transcript. After multiplying feature pairs, compare the row and column views. Write two equations with identical left sides but different targets. In which picture is failure easiest to see?']
    };
    function extension(n){
      if(!followUps[n])return '';
      const [label,url,task]=followUps[n];
      return details('Reading or lecture · optional, online',p('<a href="'+url+'">'+label+'</a>')+p(task)+
        (n===5?p('<a href="https://www.3blue1brown.com/lessons/linear-transformations/">Sanderson · Linear transformations and matrices</a> · Use the shear example after working with ordered pairs. Predict where (2,3) lands before revealing the grid. Explain why the origin stays fixed.'):''));
    }
    const stage=n=>link('inquiry/'+n,n+' · '+skill(n).name);
    const next=n=>n<7?link('inquiry/'+(n+1),'Next · '+skill(n+1).name+' →','btn'):link('inquiry/project','Design your study →','btn');
    const num=x=>Number.isFinite(+x)?Math.min(100,Math.max(0,+x)):0;
    function logs(n){
      try{
        const a=JSON.parse(text('iqlog-'+n));
        if(Array.isArray(a))return a.filter(r=>Array.isArray(r)&&r.length===5&&r.every(Number.isFinite)&&r[0]>=0&&r[0]<9e15&&Number.isSafeInteger(r[1])&&r[1]>=0);
      }catch{}
      return [];
    }
    function record(n){
      const a=logs(n),last=a.at(-1);
      if(!last)return 'No transfer evidence';
      const [at,i,value,help,confidence]=last;
      const ok=match(value,studyCase(n,i)[1]);
      const delayed=a.length>1&&at-a.at(-2)[0]>=Assessment.week;
      return (help?'Assisted':i>=19?'Repeated form':delayed?'Delayed · no help recorded':'No help recorded')+' · '+(ok?'calculation correct':'revisit')+' · '+confidence+'% confidence'+(Date.now()>=at+Assessment.week?' · review due':' · revisit '+date(at+Assessment.week));
    }
    const notes=(k,v)=>{get().notes[k]=String(v);save();};
    function example(n){
      const a=skill(n),[min,max,x,step=1]=a.range;
      return '<div class="example" data-lesson="'+n+'">'+tag('Interactive worked example · synthetic')+
        '<h3>'+a.change+'</h3><label>Set a case <output>'+x+'</output><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+x+'" data-case></label>'+
        p('Change the case to start over. Predict each step to three decimal places, or ask for the calculation.')+
        '<div class="steps">'+stepForm('1',a.steps(x)[0],0)+'</div></div>';
    }
    const eeg=()=>'<section id="eeg" class="example">'+tag('Recorded data · PhysioNet')+'<h3>One channel, two baselines</h3>'+
      p('Gerwin Schalk, EEG Motor Movement/Imagery Dataset v1.0.0, PhysioNet (2009). S001, Oz, runs 01 and 02. Calibrated excerpts from 5 to 45 seconds, no additional filtering. <a href="https://physionet.org/content/eegmmidb/1.0.0/">Source</a> · <a href="https://physionet.org/content/eegmmidb/view-license/1.0.0/">ODC-By 1.0</a> · online.')+
      '<label>Start time in seconds <output>5</output><input type="range" min="5" max="44" value="5" data-window></label><label>Frequency range<select data-frequency><option value="8">8–12 Hz</option><option value="3">3–7 Hz</option><option value="13">13–17 Hz</option></select></label><div id="wave">'+traces(0,8,12)+'</div>'+
      details('Derive the measurement',p('A sine and cosine each spend half their squared height on average over complete cycles. Their squared heights sum to one at every point and their averages over a cycle are equal by a quarter-turn shift. For N = 160 samples, a pure cosine of peak A aligned with the reference gives a product sum C = NA/2 and sine sum S = 0.')+
        p('Subtract the window mean first. For frequency f in hertz and sample j from 0 through 159, use angle 2πfj/160 radians. Multiply each centered voltage by the cosine of its angle and add for C. Repeat with sine for S. A phase shift rotates the pair, preserving C² + S². Thus 2(C² + S²)/N² recovers A²/2 for a pure component. Sum the selected whole bins. This rectangular one-second window spreads off-bin activity across frequencies.')+
        openUnit('dotread')+' · '+openUnit('columns'))+p('Do the same two conditions differ in every band? Mark any choice you made after looking as exploratory.')+'</section>';
    function sequence(){
      const stream=text('iq-stream')||'1100',alpha=num(text('iq-alpha')||'50');
      return '<div class="example">'+tag('Model comparison · synthetic')+'<h3>Do the last sounds matter more?</h3>'+p('Enter a sequence of outcomes, 1 for present or 0 for absent. Compare the order with its reverse. The learner starts at zero.')+
        '<label>Sequence · 2 to 24 sounds<input data-sequence maxlength="24" value="'+esc(stream)+'" inputmode="numeric"></label><label>Learning rate (%) <output>'+alpha+'</output><input type="range" min="0" max="100" step="1" value="'+alpha+'" data-rate></label>'+
        '<div id="sequence" role="status">'+compareOrder(stream,alpha)+'</div></div>';
    }
    function index(){
      return title('Featured pathway  /  Syllabus','How do minds learn from experience?','Begin with counting. Build and test explanations using simulated cases, published studies and real EEG. Each investigation includes a readiness check, a guided example and a fresh test. Move freely or follow the order.')+
        '<div class="folio"><div>'+chapters.map((a,i)=>'<section class="block">'+tag('0'+(i+1)+'  /  '+a.area)+'<h2>'+link('inquiry/'+(i+1),a.name)+'</h2>'+p(a.aim)+p(record(i+1))+
        link('trial/'+(i+1),'Take a transfer problem →')+'</section>').join('')+'</div><aside class="margin">'+tag('Independent work')+link('trial/all','Cumulative examination')+link('inquiry/project','Research project')+link('notebook','My portfolio')+p('Plan 45–90 minutes per inquiry plus project time. Estimates have not been tested with learners. Scores cover calculations only.')+'</aside></div>';
    }
    function project(){
      return '<div class="prose">'+link('inquiry','← Syllabus')+title('Independent study','Can your model generalize?','Work with simulated or public data only. Develop a novel cue or exposure manipulation and justify a test on cases withheld from fitting.')+
        p('Choose a word learner or an error-driven predictor. A starting design trains on the same events in different orders, then tests unseen transitions. Specify how a child or adult task might differ. Design the human study on paper only.')+
        field('iq-plan','Before running · name the rival mechanisms, sample unit, manipulation, control, prediction, stopping rule and outcome that would leave you undecided.',6)+
        p('Save a time-stamped plan in '+link('project','the research workspace')+'. Use '+link('compute/science/updating','the updating notebook')+' or '+link('compute/science/boundaries','the transition notebook')+'. Keep a baseline implementation and test an edge case by hand. Export the notebook with your work.')+
        field('iq-method','Methods · data license, sample selection, exclusions, parameter values, code version and how another learner can reproduce your analysis.',5)+
        field('iq-results','Evidence · report units, individual cases, aggregate contrast, uncertainty and a sensitivity analysis. Separate observed results from assumptions.',6)+
        field('iq-argument','Discussion · connect neural measurement, behavior, model, language and culture. State the philosophical inference and its weakest premise.',6)+
        field('iq-critique','Adversarial review · strongest counterargument, unresolved confound, ethics and a narrower revised claim.',4)+
        details('Self or peer review criteria',p('For each section, mark missing, partial or defensible and cite the line supporting your judgment. Require a discriminating prediction made before analysis, reproducible contrast with a hand check, defensible sampling and uncertainty, fair rival account and a stated limit on generalization. Document deviations. Simulated results alone cannot support human efficacy.')+
          p('Example of a bounded claim — With α = 0.5, reversing the four outcomes changed the last prediction while preserving the mean. That separates two specified algorithms on this trace. A human recency effect could also arise from cue-dependent recall. A new delay condition could test that account.'))+
        field('iq-review','Reviewer role, findings and next revision. No automatic grade.',4)+button('portfolio','Export written portfolio','btn primary')+' '+link('trial/all','Cumulative exam →')+'</div>';
    }
    function read(k){
      if(k==='project')return project();
      if(!valid(k))return index();
      const n=Number(k),a=skill(n);
      notes('iq-current',n);
      const foundation=(n>1?stage(n-1)+' · ':'')+a.needs.map(openUnit).join(' · ');
      return link('inquiry','← Pathway syllabus')+title('Investigation 0'+n+' / '+a.area,a.name,a.aim)+
        '<div class="folio"><article class="chapter"><p class="lead">'+a.lead+'</p>'+
        '<div class="example" data-lesson="'+n+'">'+tag('Check your starting point')+stepForm('Try first',a.ready,'ready')+details('Review · '+repair[n-1][0],p(repair[n-1][1])+stepForm('Check again',repair[n-1].slice(2),'repair'))+'Foundations · '+foundation+'</div>'+
        a.body.map(([h,t],i)=>'<h2>'+h+'</h2>'+p(t)+(i===1?example(n):'')).join('')+
        field('iq-predict-'+n,a.predict,3)+(n===4?eeg():n===5?sequence():'')+
        '<h2>Investigate independently</h2>'+p(a.job)+
        '<div class="actions">'+link('unit/'+a.unit+'/'+Degree.course(a.unit).id+'/experiment','Open the linked lab →','btn')+
        (notebook[n]?link('compute/science/'+notebook[n],'Python assignment →','btn'):'')+
        (n===6?openUnit('copyroutes'):n===7?link('seminar/understanding','Seminar →'):'')+'</div>'+
        field('iq-evidence-'+n,'Report the observation, defend or revise your prediction and identify what remains uncertain.',5)+details('Compare with a review standard',p(a.review))+
        '<h2>Read critically</h2>'+p(a.follow)+sources(a.refs)+extension(n)+
        field('iq-read-'+n,'Name a source, its evidence and one limit.')+
        '<h2>Try a changed problem</h2>'+p(record(n))+'<div class="actions">'+link('trial/'+n,'Transfer check →','btn primary')+next(n)+'</div></article>'+
        '<aside class="margin">'+tag('Pathway')+chapters.map((c,i)=>link('inquiry/'+(i+1),(i+1)+' · '+c.name,i+1===n?'current':'')).join('')+link('inquiry/project','8 · Independent study')+
        '<button class="btn" data-mentor>Ask the mentor</button><small>Authored guidance · available offline</small></aside></div>';
    }
    function trial(k){
      const ns=k==='all'?[1,2,3,4,5,6,7]:[valid(k)?Number(k):1];
      return '<div class="prose">'+link('inquiry','← Syllabus')+title('Independent work',ns.length>1?'Cumulative examination':'Transfer check','Use a fresh sheet. Enter decimals within 0.0005. The calculation is checked automatically. Your explanation needs human review. Declare any help, including outside tools.')+
      '<form id="transfer-check">'+ns.map(n=>{
        const i=(logs(n).at(-1)?.[1]??-1)+1;
        return '<section class="block" data-test="'+n+'">'+tag(skill(n).area+' / '+(i>=19?'Repeated form':'Case '+(i+1)))+'<h2>'+skill(n).name+'</h2><label>'+studyCase(n,i)[0]+'<input type="number" step="any" name="a'+n+'" required></label>'+
          field('iq-defense-'+n,'Derive your result and identify an unjustified interpretation.',3)+
          '<label>Confidence in the calculation (%)<input name="c'+n+'" required type="number" min="0" max="100"></label></section>';
      }).join('')+'<label class="elective"><input type="checkbox" name="help">I used assistance on this attempt</label><button class="btn primary">Submit for review</button></form><div id="transfer-result" tabindex="-1"></div></div>';
    }
    function submit(form){
      if(form.id!=='transfer-check')return false;
      const answers=[...form.querySelectorAll('[data-test]')],out=document.getElementById('transfer-result');
      const report=answers.map(el=>{
        const n=+el.dataset.test,a=logs(n),i=(a.at(-1)?.[1]??-1)+1;
        const v=form.elements['a'+n].valueAsNumber,confidence=form.elements['c'+n].valueAsNumber;
        const [q,target,reason]=studyCase(n,i);
        a.push([Date.now(),i,v,Number(form.elements.help.checked),confidence]);
        notes('iqlog-'+n,JSON.stringify(a.slice(-100)));
        notes('iq-response-'+n+'-'+i,text('iq-defense-'+n));notes('iq-defense-'+n,'');
        return '<h2>'+stage(n)+'</h2>'+p(q)+p(record(n))+p('You entered '+v+'. '+reason+' Reference value ≈ '+round(target)+'.')+
          (match(v,target)?'':p(skill(n).trap))+p('Review your argument for correct units, a stated assumption and a plausible rival.')+
          (answers.length===1?next(n):'');
      });
      form.remove();out.innerHTML=report.join('')+p(link('inquiry','Review evidence →')+' · '+link('inquiry/project','Research project →'));out.focus();
      return true;
    }
    function answer(form,show=false){
      const root=form.closest('[data-lesson]'),n=+root.dataset.lesson,a=skill(n);
      const i=form.dataset.coach,entry=i==='ready'||i==='repair',steps=entry?[i==='ready'?a.ready:repair[n-1].slice(2)]:a.steps(+root.querySelector('[data-case]').value);
      const idx=entry?0:+i,[,y,why]=steps[idx],input=form.elements.estimate;
      const ok=!show&&match(input.valueAsNumber,y),status=form.querySelector('[role=status]');
      const mistake=!show&&!ok;
      const key='iqaid-'+n;
      const attempt=Number(form.dataset.tries||0)+1;
      form.dataset.tries=attempt;
      if(mistake){
        notes(key,JSON.stringify([i,attempt,input.valueAsNumber,root.querySelector('[data-case]')?.value||0]));
        if(i==='ready')root.querySelector('details').open=true;
        status.textContent=attempt===1?(entry?why:a.trap)+' Try again or choose Explain now.':why+' Rebuild the result, or choose Explain now.';
        input.focus();return;
      }
      status.textContent=(ok?'Correct. ':'Worked step. ')+why+' Result ≈ '+round(y)+'.';
      input.readOnly=true;
      form.querySelectorAll('button').forEach(b=>b.remove());
      if(entry){const fresh=i==='ready'&&ok&&attempt===1&&!text(key);notes('iq-ready-'+n,fresh?'First try':'Guided');status.textContent+=fresh?' Continue to the reading.':' Review the foundations below, then try the example.';}
      if(idx+1<steps.length){
        form.insertAdjacentHTML('afterend',stepForm(String(idx+2),steps[idx+1],idx+1));
        form.nextElementSibling.elements.estimate.focus();
      }else if(!entry)status.textContent+=' Change the input and predict the result without the intermediate steps.';
    }
    document.addEventListener('submit',e=>{
      if(e.target.matches('[data-coach]')){e.preventDefault();answer(e.target);}
    });
    document.addEventListener('click',e=>{
      if(e.target.matches('[data-show]'))answer(e.target.form,true);
    });
    document.addEventListener('input',e=>{
      const el=e.target;
      if(el.matches('[data-sequence],[data-rate]')){
        const stream=document.querySelector('[data-sequence]').value,slider=document.querySelector('[data-rate]');
        slider.previousElementSibling.textContent=slider.value;
        document.getElementById('sequence').innerHTML=compareOrder(stream,+slider.value);
        notes('iq-stream',stream);notes('iq-alpha',slider.value);
      }
      if(el.matches('[data-case]')){
        el.previousElementSibling.textContent=el.value;
        const root=el.closest('[data-lesson]');
        root.querySelector('.steps').innerHTML=stepForm('1',skill(+root.dataset.lesson).steps(+el.value)[0],0);
      }
      if(el.matches('[data-window],[data-frequency]')){
        const window=document.querySelector('[data-window]'),lo=+document.querySelector('[data-frequency]').value;
        window.previousElementSibling.textContent=window.value;
        document.querySelector('#wave').innerHTML=traces(+window.value-5,lo,lo+4);
      }
    });
    function bridge(u){
      const [n,q]=cross[Degree.course(u.id).id];
      return details('Across disciplines · '+skill(n).area,p(q)+stage(n)+field('iq-bridge-'+u.id,'What prediction links these two levels?'))+
        (skill(n).unit===u.id?example(n):'');
    }
    function context(n,glossary){
      const a=skill(n),r=logs(n).at(-1);
      let error=p(a.trap);
      try{
        const [i,count,x,v]=JSON.parse(text('iqaid-'+n));
        const step=i==='ready'?a.ready:i==='repair'?repair[n-1].slice(2):a.steps(+v)[+i];
        if(step)error=p('Recent practice difficulty · '+esc(step[0])+' You tried '+esc(x)+' (attempt '+esc(count)+').')+p(esc(step[2]))+error;
      }catch{}
      if(r)error+=p('Last transfer: '+record(n))+p(esc(studyCase(n,r[1])[2]));
      const draft=text('iq-evidence-'+n)||text('iq-predict-'+n);
      const [h,b]=a.body[1];
      const lastCell=notebook[n]&&text('log-science-'+notebook[n]);
      let debug='';
      if(lastCell){
        try{
          const out=JSON.parse(lastCell)[0].out;
          const pattern=['ZeroDivisionError','IndexError','NameError','SyntaxError','ValueError','TypeError'].find(msg=>out.includes(msg));
          if(pattern)debug=p('Last run · '+pattern+'. '+({
            ZeroDivisionError:'Identify a row with zero flags. Guard the division, then distinguish undefined from a fraction of zero.',
            IndexError:'Read the printed shape. The last valid column is one less than the number of columns. Select a single row before slicing the matrix.',
            NameError:'Locate the first undefined name. An edit may have changed the assignment. Each run replays the earlier cells, so check them in order.',
            SyntaxError:'Check the line above the reported location. Balance brackets, put a colon after the loop header and indent the entire loop body.',
            ValueError:'Count the entries before reshaping. The product of the requested dimensions must equal the number of entries.',
            TypeError:'Print the type before the failed operation. Check whether a value is None or a list before doing arithmetic.'
          })[pattern]);
        }catch{}
      }
      error=debug+error;
      const values=[p(a.lead)+p(a.body[0][1])+p(b),p(a.predict)+details('Focus on the evidence',p(a.trap)+details('Walk through the mechanism',p(b))),
        (draft?p('Your words · “'+esc(draft.slice(0,300))+'”'):'')+p(a.follow)+p(a.body[3][1]),error,
        p(a.ready[0])+details('Check yourself',p(a.ready[2]))+link('trial/'+n,'Try a changed case'),
        p(repair[n-1][1])+p(a.ready[2])+a.needs.map(openUnit).join(' · '),
        p(a.body[2][1]),p(a.body[3][1])+sources(a.refs),example(n),
        n===5?p('Compare a record with its reverse. Notice how the last few events affect the final value.')+compareOrder('1100',50):n===4?p('Compare matched seconds at the same voltage scale. Look for differences before naming a mechanism.')+traces(0,8,12):p(h)+example(n),
        p(a.job)+(notebook[n]?link('compute/science/'+notebook[n],'Open assignment'):openUnit(a.unit)),
        p(a.job)+details('Review after trying',p(a.review)),glossary,p(b)+p(a.body[2][1])];
      return Object.fromEntries(modes.map((key,i)=>[key,values[i]]));
    }
    const mentorStage=(page,id,step)=>page==='inquiry'&&valid(id)?+id:page==='compute'?+Object.keys(notebook).find(k=>notebook[k]===step):0;
    function seminar(key){
      const [q,a,b,c]=Academy.disputes[key]||Academy.disputes.memory;
      return {'Clarify the claim':p(q)+p(a),'Challenge my reasoning':p(b)+p(c),'Test the inference':p('Assume the evidence is true. Could the objection still hold?')+p(b)+p('Record a premise connecting the observation to your conclusion, then try dropping it.')};
    }
    function report(){
      return chapters.map((a,i)=>[a.name,...logs(i+1).map(([at,index,v,h,c])=>[date(at),studyCase(i+1,index)[0],v,match(v,studyCase(i+1,index)[1])?'correct':'revisit',h?'assisted':'no help declared',c+'% confidence'].join(' · '))].join('\n')).join('\n');
    }
    return {home,read,trial,enhance,bridge,submit,context,mentorStage,seminar,report};
  };
  globalThis.Inquiry={create,chapters,repair,update,band,studyCase,modes,cross};
})();
