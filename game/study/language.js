(() => {
  const teach=Foundations.course('language','Foundations of linguistics','Investigate how speakers organize sounds, build structures and infer more than a sentence literally says.');
  teach({key:'phonology',name:'When does a sound difference matter?',stage:'Phonetics and phonology',lab:'sound',code:'boundaries',refs:'pairs design',
    objective:'Use minimal pairs to argue for a contrast and distinguish a continuous acoustic cue from a classification response.',
    hook:'Hold a hand near your mouth as you say “pin” and “spin” in English. A puff of air may differ. Does it signal a different word by itself?',
    predict:'If two listeners label the same recording differently, must they hear different physical signals?',
    ideas:[
      ['From vibration to contrast','Phonetics describes production and physical or perceptual properties of speech. Phonology asks how a language organizes contrasts. In many English varieties the initial sounds of pin and bin distinguish words in the same environment. The aspirated and less aspirated p sounds in pin and spin often pattern as contextual variants, or allophones. Pin and spin themselves differ by an extra segment, so that pair alone cannot prove an allophone analysis.'],
      ['Build a miniature lexicon','In an invented lexicon [pa] means stone, [ba] means river, [pi] means leaf and [bi] means path. Brackets mark a transcription of sounds. Compare [pa] with [bi] first. Two segments differ, so the comparison alone cannot isolate either difference. Hold the vowel fixed and compare [pa] and [ba]. If the contrasts recur in comparable uses for the same speakers, replacing the first sound changes meaning. Check against the second vowel. Different spellings alone would give much weaker evidence.'],
      ['Reason from distribution','In an unfamiliar language, [pa] and [ba] with different meanings support a contrast if the rest of the forms and context are controlled. If one sound appears only after a nasal, a context rule is plausible. Failure to find a minimal pair in a small corpus is weak evidence. Seek more forms and speaker judgments before deciding.'],
      ['When the missing pair matters','Imagine that [b] instead appears only immediately after a nasal sound and [p] elsewhere. A single underlying unit with predictable variants could explain that distribution. It could also reflect accidental gaps in a tiny sample. Seek the same stem after different prefixes and predict the form before inspecting it. Even complementary environments alone do not establish that two sounds belong to one unit. Similarity and independent evidence of alternation matter.'],
      ['Measure a boundary','Voice onset time measures the delay from release of a stop to vocal-fold vibration, in milliseconds. Imagine a classifier with boundary 30 ms and scale 10 ms. At 40 ms the standardized difference is (40 − 30)/10 = 1. The long-lag odds are exp(1), about 2.718 to one. Odds count successes relative to failures. To recover a probability divide 2.718 by all 3.718 parts, about .731. At the boundary exp(0) = 1 gives .5. This curve describes identification. To test categorical discrimination, compare equally spaced pairs crossing the boundary and within a category, controlling speaker and order. A steep label change alone cannot decide that question.'],
      ['Use odds as an intermediate step','The exponential exp(z) raises a positive constant about 2.718 to the power z. A negative exponent gives the reciprocal. The formula makes the odds multiply by about 2.718 for every one-scale increase in the cue. With boundary 30 and scale 10, cues 20 and 40 produce opposite signed distances. If the latter gives about .731 long-lag responses, the former gives .269. Test those cases. A steep label curve alone cannot show that listeners are unable to hear differences within a category.']],
    formula:'P(long lag) = 1 / [1 + exp(−(cue − boundary)/scale)]. Larger positive scale gives a shallower transition.',
    challenge:'Set the cue to 30 ms. Compare boundaries at 20 and 40. Restore 30 and change only scale. Which change moves the midpoint?',
    takeaway:'The same measurement can receive different labels under different decision criteria. A discrimination task would ask whether two tokens sound different, even within one label.',
    status:'Illustrative identification model. Real stop perception uses multiple cues and differs across languages, contexts and speakers. No audio or participant sample is used.',
    write:'Give an invented minimal pair, a rival distributional account and a plan to collect evidence with consent in two sound environments.',
    rubric:'Use sound symbols consistently, match the surrounding segments, specify meaning and separate identification from discrimination.',
    term:['Phoneme','A contrastive sound category in a linguistic system.','Why is an audible difference insufficient to identify two phonemes?'],
    bridge:['criterion','Would an instruction that moves the category boundary necessarily improve auditory discrimination?'],
    tasks:[['At the category boundary, what is the probability of the long-lag label?',.5,'exp(0) is one.'],['A stop releases at 18 ms and voicing begins at 50 ms. Find the lag in ms.',32,'Subtract release time.'],['A classifier favors one label by odds of 4 to 1. What is its probability?',.8,'Divide 4 by 5.']],
    probe:(x,b)=>['A '+(b?'tone':'stop')+' starts at '+x+' ms. A second landmark is at 40 ms. What is the positive lag in ms?',40-x,40+x,'The first landmark sets the origin.','Subtract the onset from 40.']
  });
  teach({key:'structure',name:'Two trees for one sentence',stage:'Morphology and syntax',lab:'grammar',code:'parses',refs:'trees tan',
    objective:'Construct competing constituent analyses and distinguish grammatical possibility from contextual preference.',
    hook:'“I saw the artist with binoculars.” Who had the binoculars?',
    predict:'Can the preferred reading change while the sequence of words and the available parses stay fixed?',
    ideas:[
      ['Structure inside and between words','A morpheme is a minimal pairing of form with meaning or grammatical function. The final sound of English cats contributes plurality. In unlockable, [[un-lock]-able] can mean capable of being unlocked, while [un-[lock-able]] can mean incapable of being locked. Order of composition matters even when the surface string is unchanged.'],
      ['Build two analyses','Let a verb phrase consist of a verb and a noun phrase. Permit a prepositional phrase to join either the noun phrase or the verb phrase. The first attachment picks out an artist who has binoculars. The second makes the instrument part of the seeing event. To test a constituent, substitute a pronoun. “I saw her with binoculars” readily preserves the instrument reading when “the artist” is replaced. Substitution is evidence to combine with other diagnostics, not a mechanical proof.'],
      ['From possibility to preference','Suppose the verb reading has prior .25. A cue is three times as likely under it as under the noun reading. The prior odds of 1 to 3 become even. In a real comprehension study, a final paraphrase and an eye movement during the ambiguous phrase reveal different stages.']],
    formula:'Posterior odds for verb attachment = prior odds × cue likelihood ratio.',
    challenge:'Toggle the highlighted branch without changing any probability. Next set prior 25%, likelihoods 75% and 25%. Draw both trees before checking the calculated result.',
    takeaway:'A grammar specifies candidate structures. A ranking procedure can favor one without removing the other.',
    status:'The diagram shows only the relevant part of the sentence. Two preselected analyses omit lexical and discourse alternatives. The numerical weights are invented.',
    write:'Construct a new ambiguous sentence, bracket it twice and propose a context that changes preference while preserving both analyses.',
    rubric:'Show exactly where the modifier attaches. Include two distinct paraphrases, one constituent diagnostic and a way to measure an early preference.',
    term:['Constituent','A group of elements forming one structural unit within a larger expression.','Which words move together under your analysis?'],
    bridge:['symbols','Compare ambiguity about a word with ambiguity about a constituent boundary.'],
    tasks:[['Prior odds 1 to 3, cue likelihood ratio 6. Find posterior odds as a single ratio.',2,'Multiply one third by six.'],['Two independent phrases each have two allowed attachments. How many joint assignments?',4,'Multiply the choices.'],['A parser starts with weights 3 and 1. A cue halves the first and triples the second. Find normalized weight of the second.',.666667,'Divide 3 by 4.5.']],
    probe:(x,b)=>['A '+(b?'translator':'parser')+' combines '+x+' options independently with two attachments. How many pairs?',2*x,x+2,'Each option combines with both attachments.','Use the product rule.']
  });
  teach({key:'meaning',name:'What did the speaker imply?',stage:'Semantics and pragmatics',lab:'word',code:'bayes',refs:'pragmatics tan',
    objective:'Distinguish entailment from a defeasible conversational inference and predict how shared knowledge changes interpretation.',
    hook:'“Some of the exhibits are open.” Should a visitor conclude that at least one exhibit is closed?',
    predict:'Compare a guide who checked every room with a guide who checked only the entrance.',
    ideas:[
      ['Separate truth from use','On an inclusive reading, some means at least one. When all rooms are open that condition is satisfied. In contrast, “three rooms are open” entails that at least one is open under ordinary counting. An entailment survives every case in which the first statement is true. A single counterexample defeats a proposed entailment.'],
      ['Reason about alternatives','An informed cooperative speaker could have said “all” if that stronger statement were warranted. Choosing “some” can suggest that not all are open. This inference depends on what the speaker knows, what the listener expects and whether the stronger alternative is relevant. “Some, perhaps all” can cancel the inference without a logical contradiction.'],
      ['Model context carefully','The lab models a different ambiguity, the senses of bank. Suppose river and finance start equally likely. A contextual cue three times more likely in river contexts yields probability .75 for river. This is a useful template for a listener model only after specifying what speakers would say in each possible world. Raw word frequency is insufficient to supply that policy.']],
    formula:'Listener weight for world w ∝ prior probability of w × probability the speaker would choose this utterance in w.',
    challenge:'Compare a cue with equal likelihoods to one favoring the river sense three to one. Then write your own two-world likelihood table for the guide using “some”.',
    takeaway:'The equation can represent an inference given a speaker policy. Evidence for that policy must come from elsewhere.',
    status:'Scalar implicatures depend on context. A lexical interpretation model does not by itself implement reasoning about another mind.',
    write:'Design a comparison varying speaker knowledge while holding the words fixed. Include a cancellation case and a literal comprehension check.',
    rubric:'Give explicit truth conditions, a possible world defeating the alleged entailment and divergent predictions about the informed and uninformed speakers.',
    term:['Implicature','A context-sensitive inference a listener draws beyond what is literally asserted.','Can the speaker cancel it without contradiction?'],
    bridge:['logicform','Look for a situation where the statement is true and the proposed conclusion false.'],
    tasks:[['Among five rooms, how many possible counts satisfy inclusive “some”, including all?',5,'The counts are 1 through 5.'],['Equal priors. Likelihoods of “some” are .2 under all and .8 under only some. Find posterior of all.',.2,'Normalize equal-prior likelihoods.'],['Eight tokens independently can be present or absent. How many configurations contain at least one?',255,'Remove the empty case from 2⁸.']],
    probe:(x,b)=>['For '+x+' '+(b?'documents':'rooms')+', how many integer counts satisfy at least one but fewer than all?',x-1,x,'Exclude the all case as well as zero.','Count from 1 to '+(x-1)+'.']
  });
})();
