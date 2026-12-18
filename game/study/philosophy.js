(() => {
  const teach=Foundations.course('mind','Philosophy of mind','Test the validity of an inference, argue about mental states and examine what a model of experience would leave open.');
  teach({key:'logicform',name:'What follows from the evidence?',stage:'Logic and explanation',lab:'logic',code:'counter',refs:'classical sep reverse',
    objective:'Translate a verbal argument into a logical form and construct a countermodel when the conclusion does not follow.',
    hook:'If a reader recognizes a word, a response occurs. The response occurred. Must recognition have occurred?',
    predict:'Give an alternative cause of the response. Would its mere possibility affect logical validity?',
    ideas:[
      ['Test the relation','Validity asks whether true premises guarantee the conclusion. Soundness additionally requires that the premises are true. An argument can fail to be sound even when its inference pattern is valid. Logical consequence sets a stronger standard than evidence that merely raises a probability.'],
      ['Build the possible cases','Think of a valuation as a temporary assignment of true or false to every simple sentence. With P and Q the ordered possibilities are true/true, true/false, false/true and false/false. The classical conditional P → Q excludes the second. Add P as another premise and only the first remains. Its conclusion Q is forced. This is modus ponens. Replace the second premise with Q. Both the first and third survive. One has P false. A single surviving case with a false conclusion defeats validity.'],
      ['Write a countermodel','Let P mean that a participant recognized a face and Q that they pressed yes. The material conditional “if P then Q” rules out only recognition followed by no. Grant the conditional and observe Q. A guesser with P false and Q true satisfies both premises while defeating the conclusion P. One possible case suffices to refute this form, affirming the consequent. Reverse the exercise. Grant the conditional and observe no. Recognition would now yield the excluded combination. This is modus tollens. Its validity does not establish the behavioral premise. A cautious observer might recognize the face and withhold a response.'],
      ['Return to science','A failed prediction challenges a conjunction of hypothesis, measurement assumptions and background conditions. If the instrument was insensitive, the theory alone may survive. Conversely, a positive result can favor a theory over a rival when it is more probable under the theory, even though it does not deductively prove the theory.'],
      ['Distinguish an objection to form from an objection to evidence','Suppose a theory plus a working instrument entails a response. No response occurs. What is ruled out? The conjunction. If the instrument failed, the theory might still be true. To target the theory, defend the auxiliary claim about measurement independently. Conversely, if a response does occur, inferring the theory requires excluding live rivals or a weaker probabilistic argument. A high probability is a different claim from logical necessity.'],
      ['Steelman the reverse inference','A defender may say the observed marker is much more common with recognition than without it. Give them a 90% hit rate and a 10% false-alarm rate. Among 100 cases with 10 recognitions, expect 9 true and 9 false alarms. Recognition given the marker is then one half, an increase over one tenth. This is genuine evidential support under those assumptions. It still permits false positives. Which additional premise would make the deduction valid, and what would it cost empirically?']],
    formula:'Valid consequence requires zero valuations with all premises true and conclusion false.',
    challenge:'Compare arguments 2 and 3. In each, inspect the row P = 0, Q = 1. Explain the different roles of the second premise.',
    takeaway:'A countermodel is a logical possibility. Determining how probable it is demands a separate model and observations.',
    status:'Classical propositional logic is the stipulated framework. Material implication does not encode causal structure or ordinary conversational relevance.',
    write:'Formalize a claim from brain imaging. Give a countermodel, then repair the argument and assess whether the added premise is scientifically defensible.',
    rubric:'State the propositions and truth assignment, check both premises and distinguish a valid repair from evidence that the repair is true.',
    term:['Countermodel','An interpretation satisfying every premise and falsifying the conclusion.','Would a false premise ever refute validity?'],
    bridge:['localize','Activation might support an inference without deductively entailing it.'],
    tasks:[['For two independent Boolean variables how many truth assignments exist?',4,'Two choices per variable.'],['How many assignments make P implies Q false?',1,'Only P true and Q false.'],['A valid argument uses three atomic propositions. How many countermodels does it admit?',0,'Validity excludes them regardless of table size.']],
    probe:(x,b)=>['How many '+(b?'binary states':'truth assignments')+' for '+x+' independent binary variables?',2**x,2*x,'Each added variable doubles the possibilities.','Raise two to the number of variables.']
  });
  teach({key:'rolesmind',name:'Can different materials realize a mind?',stage:'Functional organization',lab:'rival',code:'accumulate',refs:'function turing marr',
    objective:'Compare material identity, functionalism and behavioral equivalence using counterfactual interventions.',
    hook:'A printed route card and a navigator answer ten questions identically. Are they in the same mental state?',
    predict:'What change would reveal whether a system updates a goal or merely repeats an instruction?',
    ideas:[
      ['What makes a state the state it is?','A type identity proposal identifies a kind of mental state with a kind of physical state. Functionalism characterizes a mental state through its causal role, including relations to sensory inputs, other internal states and behavior. An argument from multiple realization asks whether different physical systems could play the same role. Matching a label such as memory leaves the required grain of organization unspecified.'],
      ['Vary the unobserved cases','A sign follower and a goal tracker return the same door whenever the sign is reliable. Across five signs and five destinations there are 25 combinations. Five agree and twenty separate the rules. Observing only familiar matching pairs gives a weak basis for claiming equivalence under interventions.'],
      ['Choose a level of description','At the level of returning an exit on familiar trials the systems may be equivalent. At the level of updating after a goal change they can differ. Even exhaustive output agreement over these 25 inputs could hide different internal transitions. A stronger comparison asks how states depend on their previous states as well as the current input.']],
    formula:'Finite behavioral disagreement = tests with different predicted outputs / all paired tests.',
    challenge:'Record a matched case and a mismatch. Then write a small state-transition table for a third agent that remembers the last reliable sign.',
    takeaway:'A role can involve dispositions in situations never encountered. The intervention set determines which dispositions a test can reveal.',
    status:'Multiple realization and functionalism are philosophical proposals. The toy agents illustrate evidential limits and carry no claim to mentality.',
    write:'Defend or challenge the move from matching causal roles to mental identity. State which role relations must be preserved and why.',
    rubric:'Distinguish actual behavior, counterfactual behavior, internal causal structure and physical composition. Address the strongest competing criterion.',
    term:['Multiple realization','The proposal that a single higher-level kind can be realized by different physical kinds.','What makes two realizations instances of the same kind?'],
    bridge:['levels','Compare matching a task goal with matching the algorithm that achieves it.'],
    tasks:[['Five possible signs and five goals. How many ordered pairs make the two rules disagree?',20,'Remove five matching pairs from 25.'],['With four equally likely signs and four independent goals, find agreement probability.',.25,'Four matches among sixteen pairs.'],['Two machines match on 30 old inputs and disagree on all 10 novel ones. What fraction of all tested inputs disagrees?',.25,'Divide 10 by 40.']],
    probe:(x,b)=>['For '+x+' possible '+(b?'destinations':'outputs')+' and equally many sign values, how many mismatched pairs?',x*(x-1),x*x,'Remove all matches.','Each sign has one match and '+(x-1)+' mismatches.']
  });
  teach({key:'awareness',name:'Does report exhaust experience?',stage:'Consciousness',lab:'logic',code:'counter',refs:'experience function sep',
    objective:'Separate phenomenal experience from access and report. Evaluate the premises of a consciousness argument.',
    hook:'A person cannot report a briefly presented image. Is that enough to conclude that they experienced nothing?',
    predict:'Which extra premise turns the absence of a report into a deductive argument for absence of experience?',
    ideas:[
      ['Name the target','Phenomenal character concerns what an experience is like. Access concerns information being available for reasoning or action. An overt response additionally requires an understood instruction and a means to respond. One may theorize that these dimensions are closely linked while keeping their measurements distinct.'],
      ['Test a bridge premise','Let P mean experience occurred and Q mean a report occurred. P implies Q together with no Q entails no P. But the bridge might fail under distraction, forgetting or response impairment. Reversing the bridge to Q implies P makes the same negative inference invalid. The relation between a measure and its target carries the philosophical burden.'],
      ['An argument about knowledge','Imagine someone who knows an exhaustive physical description of color vision before seeing a new color. Does the first experience teach a new fact? One reply says the person gains a new ability or way of accessing a fact already known. The dispute concerns the nature of knowledge and explanation. A response threshold experiment alone cannot decide it.']],
    formula:'P → Q and ¬Q entail ¬P. Q → P and ¬Q leave P unsettled.',
    challenge:'Use argument 3 with experience as P. Then use argument 4 after swapping the meanings of P and Q. State the countermodel in ordinary language.',
    takeaway:'A strong inference can fail because its premises are unsupported even when the logical form is beyond dispute.',
    status:'Competing philosophical positions. The truth table checks inference within a formal system and is not a consciousness test.',
    write:'Develop a knowledge argument, give the best ability-based objection and explain what a behavioral experiment would and would not resolve.',
    rubric:'Distinguish a new fact from a new capacity. State the bridge premise explicitly and name a plausible measurement failure.',
    term:['Phenomenal character','What it is like for a subject to undergo an experience.','What does a correct classification establish about experience?'],
    bridge:['selection','Could a failure to find a target reflect access, response or perceptual encoding?'],
    tasks:[['Given only ¬Q, how many truth values remain possible for independent P?',2,'P may be true or false.'],['Given P → Q and ¬Q, how many assignments remain for the pair?',1,'Both must be false.'],['A purported universal bridge has 17 supporting cases and one genuine counterexample. How many of those cases suffice to refute the universal?',1,'One verified exception defeats a universal.']],
    probe:(x,b)=>['Of '+x+' '+(b?'reports':'judgments')+', two contradict a proposed universal. How many match it?',x-2,x,'Count observations separately from logical status.','Subtract two. Any genuine exception still defeats the universal.']
  });
})();
