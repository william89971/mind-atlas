(() => {
  const option = (label, consequence) => ({ label, consequence });
  const scenario = (setting, situation, question, options) => ({ setting, situation, question, options });
  const unit = (title, recall, principle, checks, scenarios) => ({ title, recall, principle, checks, scenarios });
  // The authored first option is the best-supported choice; the practice engine changes its position.
  window.AtlasLearning = {
    'psych-1': unit('Delayed recall', 'Explain why a fluent rehearsal can give the wrong impression about what someone will remember later.',
      'Measure performance at the delay you care about. Match study time, material and feedback before attributing a difference to spacing or retrieval practice.',
      ['Named a delayed test', 'Identified an alternative cause a matched comparison would rule out'], [
        scenario('Learning a speech', 'A club has 30 minutes to learn a speech. One group practices Tuesday morning and Tuesday evening. The other uses all 30 minutes Tuesday evening. Both can read it fluently right after practice.',
          'What comparison would isolate the effect of spacing on memory for Saturday?', [
            option('Give both groups the same cue-free Saturday recall test.', 'Equal material and total practice time leave session spacing as the planned difference. Saturday measures the later performance you want to predict.'),
            option('Give the split group a cue-free test and the one-session group the text.', 'A difference could come from the testing cues. The new test formats undo your comparison of practice schedules.'),
            option('Compare rehearsal fluency on Tuesday night.', 'This can tell you about immediate performance. It gives you no direct Saturday retention measure.')
          ]),
        scenario('Vocabulary tutoring', 'Sofia rereads a deck and answers 18 of 20 immediately, then 8 of 20 a week later. Amir recalls each word before seeing feedback and answers 16 of 20 immediately, then 14 of 20 a week later. The decks and total time are matched.',
          'What is the strongest conclusion from the two sets of scores?', [
            option('Amir retained more on the later test. Compare more learners under assigned methods before attributing the gap to retrieval practice.', 'The later score addresses retention. Two people can also differ in prior knowledge, so the score difference alone cannot measure the effect of the method.'),
            option('Sofia’s method works better because her immediate score was higher.', 'The ranking reverses at the delay in question. Treating immediate performance as retention discards that evidence.'),
            option('These scores show exactly how much retrieval practice helps every learner.', 'The comparison has two individuals and one material set. It cannot establish a population-wide effect or a precise magnitude.')
          ])
      ]),
    'psych-2': unit('Task switching and response conflict', 'Describe how to test whether switching rules causes errors independently of conflicting cues.',
      'Hold event rate and cue mapping constant while varying sequence. To test cue conflict, hold the sequence constant and vary whether one cue calls for incompatible responses.',
      ['Named the factor to vary', 'Matched the other plausible causes'], [
        scenario('Box office', 'A volunteer alternates between selling tickets and checking IDs. Both screens use the same blue key for different actions. Errors rise late in the rush.',
          'Which trial isolates task switching?', [
            option('Compare blocked work with alternating work at the same event rate and with distinct keys.', 'This varies how often rules change while controlling cue overlap and arrival rate.'),
            option('Compare a quiet shift with a shift during a sellout.', 'Rates, interruptions, and staffing can all differ. A busy shift gives an overall effect without isolating switching.'),
            option('Use distinct keys only in the alternating condition.', 'Switch frequency and mapping both change. Their effects could reinforce or cancel each other.')
          ]),
        scenario('Workshop stations', 'Alternating between two instructions produces 12 errors with one shared icon, versus 3 with distinct icons. With the distinct icons, a blocked session also produces 3 errors. Arrival rates match.',
          'Which intervention has the strongest support in this setup?', [
            option('Separate the icons first. This comparison shows an icon effect while alternation stays fixed.', 'The difference is visible within alternating schedules. The separate blocked comparison gives no observed advantage under those distinct icons.'),
            option('Remove all task switching before changing any icon.', 'The measured difference follows the icon mapping. Generalizing a switching penalty here would disagree with the matched distinct-icon comparison.'),
            option('Assume workload drove the difference and slow the rate.', 'Arrival rate was held constant. You would need a rate manipulation to support that explanation.')
          ])
      ]),
    'psych-3': unit('Chunking and expertise', 'Explain what would happen to an expert’s recall advantage if the meaningful relations between familiar items were rearranged.',
      'Expert memory can rely on familiar relationships among items. Preserve the items and change their organization to distinguish structural knowledge from simple item familiarity.',
      ['Distinguished familiarity with items from familiarity with relationships', 'Predicted a change on scrambled material'], [
        scenario('Sight-reading music', 'Experienced musicians recall bars of tonal music faster than beginners. You want to know whether they are grouping familiar structures or recognizing individual notes.',
          'What should the unfamiliar comparison contain?', [
            option('The same tones and lengths, rearranged to break tonal relationships.', 'Matching notes and lengths makes a loss after scrambling informative about relationships between notes.'),
            option('Different instruments, more bars, and a faster tempo.', 'Several aspects become harder together. A score drop cannot identify structural grouping.'),
            option('Only the original bars, shown for an extra minute to beginners.', 'Changing exposure can be useful, but never tests the role of meaningful organization.')
          ]),
        scenario('Emergency maps', 'Veterans beat novices when recalling coherent maps. Their advantage shrinks on maps made by reshuffling the same landmarks. Neither group has seen any of these maps before.',
          'What interpretation fits this result best?', [
            option('Familiar relationships helped the veterans organize unfamiliar maps.', 'New maps rule out memorizing these exact layouts. The scrambling manipulation targets the relationship structure.'),
            option('Veterans simply memorized the coherent test maps in advance.', 'The brief rules out previous exposure to the particular maps in both conditions.'),
            option('Veterans remember fewer individual landmarks in every setting.', 'The coherent-map advantage shows the opposite under some conditions. The finding concerns when expertise helps.')
          ])
      ]),
    'neuro-1': unit('Summation and inhibition', 'Explain how two weak inputs can trigger a spike even though neither triggers one alone.',
      'A cell combines graded inputs. Signals on one path can sum while an earlier input persists. Inputs from multiple synapses can also sum, and inhibition can reduce the combined effect.',
      ['Mentioned threshold', 'Distinguished timing on one path from convergence across paths'], [
        scenario('Timing two pulses', 'One pulse is below threshold. You can deliver two identical pulses down the same path. The first effect fades considerably over 20 ms.',
          'What comparison would isolate temporal summation?', [
            option('Send both pulses down one path with a 5 ms gap, then compare with a 50 ms gap.', 'Pulse size and pathway stay fixed. The earlier response can still contribute at the short interval.'),
            option('Use two separate paths only on the short-interval trials.', 'Path convergence changes along with timing. A spike could reflect spatial summation.'),
            option('Double the amplitude of a single pulse and call it temporal summation.', 'One stronger event can cross threshold directly. Temporal summation requires overlapping effects from separated times.')
          ]),
        scenario('The quiet output', 'Two simultaneous excitatory inputs each supply 3 toy units. Firing requires 5 units. When inhibition is off the cell spikes. When a −2 unit input is active the cell stays quiet.',
          'Which model explains the observations using the stated units?', [
            option('The inputs combine to 6 without inhibition and 4 with it. Only 6 reaches threshold.', 'The inhibition changes the net input even though neither excitatory signal changed. This is a model of opposing inputs summing.'),
            option('The inhibitory input increased the threshold to 8 units.', 'The stated threshold stayed at 5. The toy setup subtracts from the combined input.'),
            option('Either excitatory path spikes by itself, and inhibition disables one path.', 'Three units are below threshold. The observations can be explained without removing either excitatory path.')
          ])
      ]),
    'neuro-2': unit('Causal perturbation and redundancy', 'If disabling A has little effect, what would distinguish a redundant path from a path that contributes nothing?',
      'Compare targeted single and combined perturbations at matched baselines. A system that survives either single loss and fails on a double loss has evidence for redundancy in the tested condition.',
      ['Compared both single perturbations to a double perturbation', 'Distinguished co-activity from causal contribution'], [
        scenario('Two motor pathways', 'A toy circuit orients normally while nodes A and B light up. The activity trace looks identical under a relay model and a model with two backup paths.',
          'Which study can separate those architectures?', [
            option('Silence A, B, and both in otherwise matched trials, with a sham condition.', 'A relay can fail at either interruption. Redundancy predicts better performance with either remaining path than with both interrupted.'),
            option('Record both paths during more successful turns.', 'The two models already predict co-activity during turns. More of that measurement leaves them tied.'),
            option('Silence both paths and compare only with a normal turn.', 'Both architectures can fail when neither path works. The single interruptions are the distinguishing contrasts.')
          ]),
        scenario('Restoring orientation', 'In a reversible circuit simulation the response occurs on 18/20 sham trials, 17/20 with A off, 18/20 with B off, and 3/20 with both off.',
          'Which interpretation is best supported among relay, redundancy, and neither-path-matters?', [
            option('Redundancy at this task setting. Single remaining paths usually suffice and the double loss causes a drop.', 'This is the pattern the redundant-path account predicts. It still leaves room for other architectures outside the three candidates.'),
            option('A strict serial relay. Each component is necessary on its own.', 'Either single interruption leaves performance near sham, inconsistent with both paths always being necessary here.'),
            option('Neither path contributes because the single interventions have little effect.', 'The combined intervention is the evidence this interpretation overlooks.')
          ])
      ]),
    'neuro-3': unit('Response thresholds and false alarms', 'A sensor says “signal” more often. Explain how blank trials and several signal levels help diagnose the change.',
      'The proportion of “yes” responses combines the quality of incoming signals and the decision criterion. Compare false alarms on blanks with hit rates at different signal strengths.',
      ['Included blank catch trials', 'Separated sensitivity from a willingness to respond'], [
        scenario('Listening booth', 'A listener presses a button more often after instructions change. The technician suspects a more permissive criterion, and a second technician suspects better hearing for weak tones.',
          'What data would help distinguish the two explanations?', [
            option('Interleave blank and several tone-strength trials and compare hits and false alarms at each condition.', 'Blank responses reveal false alarms. Multiple tone levels show where hit rates change. Together they are more diagnostic than total responses.'),
            option('Count only the total number of button presses.', 'Both a criterion shift and better detection could increase the count. The total collapses the needed conditions.'),
            option('Use only loud clearly audible tones.', 'Both settings may be near a ceiling on loud tones. You would miss changes near the boundary and on blanks.')
          ]),
        scenario('Low-light detector', 'The detector now reports 72/100 weak signals instead of 40/100. False alarms also rise from 5/100 to 27/100 on identical blank trials. The signal source was held fixed.',
          'Which claim should you put in the report?', [
            option('Higher hits and false alarms are consistent with a more permissive threshold. The hit rate alone cannot show improved sensitivity.', 'The detector now says yes more often even without a target. Other measurements can further distinguish threshold from noise or sensitivity changes.'),
            option('Sensitivity definitely improved because the hit rate increased.', 'The false-alarm increase undermines an inference from the hit rate alone.'),
            option('The detector never improved any weak-signal response.', 'The observed weak-signal hit rate did increase. What remains open is the mechanism and trade-off.')
          ])
      ]),
    'ling-1': unit('Structural attachment', 'Build two paraphrases of “I photographed the ranger with a drone,” one for each possible owner or user of the drone.',
      'A phrase can attach to the action or to a noun. A controlled change in context can favor one grouping while preserving the words.',
      ['Produced two genuinely different groupings', 'Explained how context can favor one reading'], [
        scenario('Museum audio', 'The recording says “I photographed the ranger with a drone.” One editor thinks the pictured scene changes which person listeners assign the drone to.',
          'Which comparison tests the pictured scene?', [
            option('Play identical audio over a picture of a drone-using photographer or a picture of a ranger holding a drone.', 'The words, speech cues, and listener task stay constant. The scene changes the plausible attachment.'),
            option('Give the first group rewritten audio and a different picture.', 'Word choice and picture both change. Either could drive the reading.'),
            option('Replay the same sentence with no picture in either condition.', 'A baseline preference will not show whether changing a picture changes it.')
          ]),
        scenario('Newsroom paraphrase', 'A reader thought “A reporter followed the pilot with a tracker” meant the pilot carried it. The journalist intended that the reporter used it.',
          'Which edit makes the intended attachment explicit?', [
            option('“Using a tracker, the reporter followed the pilot.”', 'The fronted phrase names the method of the reporter’s action. It removes the noun-attachment reading used by the reader.'),
            option('“A reporter followed a pilot with a tracking device.”', 'Swapping “tracker” for “tracking device” preserves the same attachment ambiguity.'),
            option('“A reporter followed the pilot who carried a tracker.”', 'The relative clause makes the pilot the carrier and commits the story to the other reading.')
          ])
      ]),
    'ling-2': unit('Quantifier scope', 'Explain the difference between one object shared by everyone and one object that may be different for each person.',
      'A single sentence can permit different relationships between quantifiers. One reading requires a shared object. Another permits different objects without requiring that they differ.',
      ['Distinguished a shared object from a potentially different one', 'Kept “may differ” separate from “must differ”'], [
        scenario('Art class', '“Every artist used a brush” appears on a worksheet. The picture shows three artists, each using a different brush.',
          'How does the worksheet sentence fit the picture?', [
            option('It fits the reading where each artist has some brush, and the brushes can differ.', 'Each artist’s existential choice can be made independently. The shared-brush reading would require one brush used by all three.'),
            option('It cannot fit because the words “a brush” always refer to one shared object.', 'The indefinite can fall within the scope of “every,” letting its referent vary.'),
            option('It means the brushes are required to be distinct in all contexts.', 'The per-artist reading allows distinct brushes. It also allows a single brush to happen to satisfy each artist’s need.')
          ]),
        scenario('Team reading list', 'A teacher wants every student to read the same article. Their draft says “Every student must read an article.” A few students independently choose different articles.',
          'Which revision communicates the requirement directly?', [
            option('“There is one assigned article that every student must read.”', 'This puts one shared article in the instruction and applies it to every student.'),
            option('“Each individual student must read an article.”', 'Adding emphasis to “each” still lets the article differ by student.'),
            option('“Every student must read at least one article.”', 'The minimum quantity says how many per person. It leaves which article unspecified.')
          ])
      ]),
    'ling-3': unit('Literal meaning and implicature', 'Explain why “some might be ready, possibly all” can make sense even when “some are ready” often suggests a smaller quantity.',
      'In the modeled literal reading, “some” leaves “all” possible. The conversational inference that fewer than all qualify depends on what the speaker could know, could say, and was expected to tell you.',
      ['Separated what the sentence allows from what it suggests', 'Used speaker knowledge or cancellation in the explanation'], [
        scenario('Departure board', 'An assistant who checked only three arrivals says “Some passengers are here.” A dispatcher who sees all arrivals uses the identical words.',
          'Why can the dispatcher’s statement give stronger reason to infer that others are missing?', [
            option('The dispatcher could know everyone arrived and could have said “all” if that were the relevant fact.', 'Knowing the full set makes the weaker choice informative. The assistant’s partial access makes that inference less secure.'),
            option('The words literally mean different things for different jobs.', 'The wording can have the same literal meaning while the interpretation of why it was used changes.'),
            option('Anyone who uses “some” excludes “all” by grammatical definition.', '“Some, possibly all” can be coherent. That possibility is evidence against a universal exclusive rule.')
          ]),
        scenario('Review results', 'A manager says “Some of the proposals passed, in fact all of them did.” A trainee calls the sentence a contradiction.',
          'What should you point out?', [
            option('The second clause cancels the usual conversational inference. Passing all proposals entails that some passed.', 'This separates the literal minimum from the familiar pragmatic interpretation.'),
            option('The second clause changes the number of proposals in the original group.', 'The group stayed the same. The clarification concerns how many of that same group passed.'),
            option('The first clause logically entails a failure, which the second denies.', 'That assumes the usual inference is part of the literal meaning, the very distinction this example tests.')
          ])
      ]),
    'anthro-1': unit('Local conventions', 'Describe how you would find out whether two groups attach different meanings to the same cue.',
      'Compare how people use a cue during real work and ask them to explain a concrete case. Match physical access and timing before attributing an outcome to different local conventions.',
      ['Used observation and participants’ own explanations', 'Kept meaning separate from access and timing'], [
        scenario('Shared workshop', 'Two shifts see the same green tag. Morning treats it as cleared for pickup. Evening sometimes waits. The evening tag is also farther from the loading bench.',
          'Which activity best probes the convention itself?', [
            option('Give both shifts the same view at the same workflow step. Ask each to show what action the tag calls for and explain an example.', 'Participant accounts and demonstrated actions reveal usage. Matching access and timing makes a meaning difference easier to assess.'),
            option('Move the tag closer for evening and assume any improvement means both shifts always understood it alike.', 'That intervention tests a visibility improvement. It cannot establish how each shift understands the tag under other circumstances.'),
            option('Count all delays without talking to either shift.', 'The aggregate could show a coordination problem. It would still leave access, timing, and meaning entangled.')
          ]),
        scenario('Clinic handover', 'Two teams can see an identical marker. One explains it as “reviewed by me.” The other says “cleared by the whole team.” They both demonstrate these meanings in otherwise matched rehearsals.',
          'What should the teams change first?', [
            option('Agree on a shared cue and verify its new use with both teams in a rehearsal.', 'Both teams already see the marker. The matched examples show a difference in local meaning, which a jointly rehearsed convention addresses.'),
            option('Make the same marker twice as bright.', 'Improved visibility leaves the demonstrated difference in meanings in place.'),
            option('Assume that the majority interpretation will spread without having teams explain it.', 'The intended outcome requires reliable shared use. A default imposed without observing its uptake does not demonstrate coordination.')
          ])
      ]),
    'anthro-2': unit('Distributed cognition', 'Give an example of a tool that holds part of a shared plan. Describe what someone would lose if the tool stayed physically present but its information disappeared.',
      'A group can maintain intermediate state across people, representations and procedures. To test an artifact’s contribution, preserve other parts of the system and vary information the artifact carries.',
      ['Located a specific piece of state outside an individual', 'Explained how someone else uses that state'], [
        scenario('Bakery opening shift', 'One shift leaves halfway through preparing orders. The next shift uses a tray map to see which orders are measured, mixed, or baked.',
          'Which contrast tests the map’s role as external memory?', [
            option('Compare the same tray map populated with intermediate states against a blank copy, while holding the teams and timing fixed.', 'Physical presence stays constant. The contrast isolates the information the next shift uses to reconstruct progress.'),
            option('Replace the map and give the incoming team extra staff.', 'A performance change could come from staffing, the new tool, or their interaction.'),
            option('Compare who has the best individual memory while every tray map stays populated.', 'This is about individual ability. It leaves the map’s informational contribution unchanged.')
          ]),
        scenario('Restaurant relay', 'A new board has the same layout as the previous board. Clearing just the “allergy verified” mark causes confusion on handoff. The old task owners and messaging channel remain in place.',
          'What does the result support?', [
            option('That particular mark stored a decision the next role relied on.', 'The exact edited representation changed behavior while roles and delivery stayed fixed. The finding identifies an informational role for the mark.'),
            option('The layout itself sufficed for coordination.', 'The physical layout stayed identical. Its presence did not preserve the lost state.'),
            option('The team has lower memory capacity than other teams.', 'No cross-team memory comparison was made. The perturbation targeted a shared artifact.')
          ])
      ]),
    'anthro-3': unit('Situated categories and measurement', 'How could two teams record the same status total while classifying different work as “complete”?',
      'Verify that categories mean comparable things in use. Have participants classify the same borderline examples and explain the distinctions they relied on.',
      ['Used shared borderline examples', 'Separated the aggregate from the category rule used in practice'], [
        scenario('Community garden', 'Two coordinators both count 20 “ready” beds. Some volunteers class a bed as ready after watering. Others wait until new seedlings have been checked.',
          'What comparison tests whether “ready” is comparable across teams?', [
            option('Ask both groups to classify the same borderline beds and explain their decisions.', 'Shared cases make different classification rules visible even when the overall counts happen to match.'),
            option('Ask each group for a fresh total from its own beds.', 'Matching or differing totals cannot establish whether the category rule is the same. The beds themselves also differ.'),
            option('Translate “ready” into a more precise-sounding word without observing how either team uses it.', 'A new label alone does not tell you which observations trigger the status in practice.')
          ]),
        scenario('Volunteer reports', 'Team A calls a repair “done” once the repair is attempted. Team B uses the same marker only after a second person checks it. Both completed exactly 80% on their old dashboard.',
          'What inference is warranted?', [
            option('The 80% values should not be treated as comparable repair quality. Recode a common sample under agreed criteria.', 'Equal aggregates conceal different category definitions. Applying common criteria to comparable cases is the next useful check.'),
            option('Both groups produced equal quality because the reported percentages agree.', 'The shared number summarizes different events. It cannot settle the quality comparison.'),
            option('Team B necessarily repaired more items because its label has a stricter meaning.', 'A stricter definition tells you what the label requires. Without common denominators and cases, the conclusion about volumes does not follow.')
          ])
      ]),
    'phil-1': unit('Underdetermination and distinguishing evidence', 'Why does recording the same successful demonstration again give little evidence for choosing between two explanations that both predict it?',
      'Shared predictions leave rival explanations tied on that evidence. Seek a condition in which they predict opposite results, then bound the conclusion to the tested alternatives.',
      ['Named an observation where the hypotheses disagree', 'Limited the conclusion to the evidence available'], [
        scenario('Library robot', 'One account says the robot uses a digital map. Another says it follows floor strips. In this library all strips point where the map points.',
          'What would meaningfully separate the two accounts?', [
            option('Change the destination only on the map while keeping the strips unchanged, then observe the route.', 'One account predicts the new destination. The other predicts the old strip route. An opposed prediction turns success into discriminating evidence.'),
            option('Run another hundred trips with the map and strips aligned.', 'That can estimate reliability in one setup. Both models continue predicting the same destination.'),
            option('Change the map and the strips together to point to the same new location.', 'Both accounts can predict the same move after this change, so it does not separate them.')
          ]),
        scenario('Delivery cart', 'A cart follows the updated map when strips still point to the old destination. The only two hypotheses in the exercise were strict strip following and map-based routing.',
          'What can you defend in a report?', [
            option('Its behavior favors map-based routing over strict strip following on this test.', 'The observation differentiates the specified accounts. It does not independently establish all features of the cart’s internal strategy.'),
            option('The result proves the cart understands destinations exactly as a person does.', 'The study measured route choice after a map change. It gives no direct test of the richer claim about human-like understanding.'),
            option('Both accounts fit just as well because both worked in the original demonstration.', 'The distinguishing intervention adds evidence the original demonstration did not supply.')
          ])
      ]),
    'phil-2': unit('Multiple realizability', 'Describe two genuinely different ways to implement the same function. What evidence could reveal the difference if their ordinary outputs match?',
      'Distinguish the task a system performs from the implementation that performs it. Test performance after a targeted intervention while verifying that the systems operate independently.',
      ['Separated shared function from shared mechanism', 'Checked independence or a dissociation under intervention'], [
        scenario('Two calculators', 'Two checkouts give the same correct change. A designer says the devices could run different procedures, while another says one may just repeat the other device’s answers.',
          'Which plan would best support a comparison of their implementations?', [
            option('Disconnect the devices, verify each on new examples, and test the effect of disabling a documented component in each.', 'Isolation tests whether each device can compute independently. A matched perturbation can reveal different dependencies beneath the equal outputs.'),
            option('Give both more of the same calculations while leaving them connected.', 'Shared results can survive even if one device is echoing the other.'),
            option('Infer that both use identical operations from the equal totals.', 'A function can be implemented using different mechanisms. Totals describe the result.')
          ]),
        scenario('Two route planners', 'Both systems still compute valid routes when isolated. Erasing a cached path table disables system A on new requests. System B works with the table absent.',
          'Which interpretation is supported?', [
            option('The systems perform the same route task and rely differently on the tested table.', 'The isolation test and the targeted dissociation support a shared function with a different dependency. It does not map the rest of either system.'),
            option('Both depend on the table because their ordinary routes match.', 'System B still succeeds without the table. Equal routes cannot override the intervention.'),
            option('System B is the only one that performs the route-planning function.', 'System A also computed valid routes before the intervention. The effect concerns how the function is implemented.')
          ])
      ]),
    'phil-3': unit('Calibrated claims about confidence', 'Explain how to test whether a system’s confidence reports track its performance instead of repeating a visible task label.',
      'Cross the candidate proxy with the evidence quality and measure actual correctness. Make a claim about calibration on those observations, with a separate question about subjective experience.',
      ['Made task label and evidence quality vary independently', 'Kept functional performance distinct from subjective experience'], [
        scenario('Translation kiosk', 'A kiosk says “high confidence” on messages marked easy. Easy messages also happen to be clearer. The team wants to learn what the report responds to.',
          'How would you design the next test?', [
            option('Cross the displayed difficulty label with audio clarity and score each translation independently.', 'The conflict conditions force label following and performance tracking to diverge. Actual accuracy lets you compare reports against behavior.'),
            option('Compare clear easy audio with noisy difficult audio again.', 'Both candidate signals vary together. Either can explain confidence in this contrast.'),
            option('Ask the kiosk twice whether it is sincerely confident.', 'The new replies could be produced by the same reporting shortcut. They do not validate correspondence with actual accuracy.')
          ]),
        scenario('Image assistant', 'The assistant’s reports shift with image quality even when the difficulty label stays the same. Its accuracy drops in the same conditions. Reports have not been tested on other tasks.',
          'What is the strongest conclusion?', [
            option('The report tracks accuracy across the tested quality conditions even with the label held fixed.', 'This supports a limited calibration claim. More evidence is needed about other settings or what the system experiences.'),
            option('The report proves the assistant subjectively feels doubt.', 'The experiment measured reports and correctness. A claim about subjective experience requires a separate argument.'),
            option('The assistant can now be assumed to report calibrated confidence for every task.', 'The finding has a scope: one task and the tested conditions. It cannot establish an all-task guarantee.')
          ])
      ]),
    'ai-1': unit('Shortcut learning and counterexamples', 'Design an example where a suspected shortcut and the intended feature predict opposite labels.',
      'A shortcut can score well when it correlates with the target. Compare labeled counterexamples that vary the intended feature independently of the suspected shortcut.',
      ['Identified an intended feature and a correlated shortcut', 'Proposed an example with opposing predictions'], [
        scenario('Wildlife classifier', 'All labeled wolves in the old training set stood on snow. All huskies stood on grass. The trained model gets almost every training example right.',
          'Which evaluation best detects a snow shortcut?', [
            option('Test labeled wolves on grass and labeled huskies on snow alongside familiar backgrounds.', 'The hypotheses predict opposite labels on the crossed images. Accuracy there probes dependence on the background.'),
            option('Hold out more winter wolves and grass-background huskies.', 'Fresh files preserve the original correlation. A background rule can still look successful.'),
            option('Increase the number of similar training photos and report the training score.', 'More same-pattern data can reinforce the shortcut. Training scores leave generalization open.')
          ]),
        scenario('Quality inspection', 'A model labels shapes accurately when each shape has its usual paint. On unseen purple circles it predicts triangle, and on unseen teal triangles it predicts circle. Lighting and scanner are matched.',
          'What change directly targets this failure?', [
            option('Add correctly labeled crossed-color items to training and hold out fresh crossed items for evaluation.', 'Breaking the training correlation gives the model evidence that color alone is unreliable. Independent evaluation checks whether the repair generalizes.'),
            option('Collect more purple triangles and teal circles for training.', 'This adds data that agrees with the shortcut and leaves it viable.'),
            option('Use the crossed evaluation examples for training and report their new training score as proof.', 'Reusing those exact examples removes the independent check. A new crossed set is needed for a clean evaluation.')
          ])
      ]),
    'ai-2': unit('Thresholds, error costs and denominators', 'If a threshold is lowered, explain what can happen to misses and false alarms. Which denominator gives recall?',
      'Recall divides detected positives by all actual positives. False-alarm rate divides false positives by actual negatives. Threshold choice should account for the consequences of both errors.',
      ['Used the actual-positive denominator for recall', 'Considered the two kinds of mistakes separately'], [
        scenario('Equipment monitoring', 'At a high threshold, the system catches 18 of 30 actual failures and gives 7 false alarms. At a lower threshold it catches 24 of 30 actual failures and gives 21 false alarms.',
          'How should the team compare those settings?', [
            option('The lower threshold catches 6 extra failures and produces 14 extra false alarms. Compare those consequences before choosing.', 'This treats misses and false alarms as different costs. There is no universal best threshold independent of the job.'),
            option('The lower threshold is always better because recall improved.', 'The additional alerts can carry real costs. Better recall alone does not determine the best operating point.'),
            option('The high threshold has better recall because there were fewer alerts.', 'Recall uses the 30 true failures as denominator. Eighteen detections out of 30 is below 24 out of 30.')
          ]),
        scenario('Review queue', 'There are 20 actual urgent cases and 180 routine cases. The detector flags 12 urgent cases and 18 routine cases.',
          'What is recall for urgent cases?', [
            option('12/20, or 60%.', 'Of the 20 actual positives, 12 were detected. The full urgent-case count is the denominator for recall.'),
            option('12/30, or 40%.', 'That is precision: among 30 flagged cases, 12 really were urgent.'),
            option('18/180, or 10%.', 'That is the false-positive rate among routine cases. It describes a different error.')
          ])
      ]),
    'ai-3': unit('Distribution shift and fair evaluation', 'Give two different reasons an aggregate score can change after deployment. How could you tell whether the mix changed or within-group performance changed?',
      'Inspect independently labeled matched subgroups. Compare performance within those subgroups and how often they occur. Check whether selection and target definitions changed too.',
      ['Distinguished changing prevalence from changing within-group performance', 'Used a representative audit or a stable target definition'], [
        scenario('Day and night traffic', 'A detector scores 90% on daylight and 60% at night both before and after a move. The earlier site ran mostly in daylight. The new site runs mostly at night.',
          'Why can its aggregate accuracy fall without any change to the model?', [
            option('The lower-performing night condition now contributes more weight to the total.', 'Overall accuracy is weighted by the proportions of conditions. Stable subgroup scores can yield a different total when the mix shifts.'),
            option('Its daylight performance must have deteriorated.', 'The matched daylight score stayed at 90%. The comparison explicitly measures the unchanged subgroup.'),
            option('This proves the target labels were redrawn.', 'A shift in subgroup prevalence already explains the aggregate drop. Nothing in the record establishes new labeling criteria.')
          ]),
        scenario('Audit routing', 'At deployment, only records the classifier flagged receive a human label. A manager wants to estimate how many urgent records it failed to flag.',
          'What audit would answer the manager’s question?', [
            option('Randomly sample from unflagged and flagged records, label both independently, and account for their population sizes.', 'Missed events live in the unflagged group. Sampling that group opens the blind spot in the ordinary audit.'),
            option('Double the number of already flagged records reviewed.', 'That improves precision for the flagged group. It still excludes the cases where a miss could occur.'),
            option('Treat every unreviewed case as correctly unflagged.', 'This assumes away the missed positives you are trying to estimate. Unreviewed cases need independent evidence.')
          ])
      ])
  };
})();
