(() => {
  const { study, mechanism, chapter, fieldCase } = window.AtlasAuthoring;
  window.AtlasChapters.push(
    chapter('ling', 'Linguistics', '❞', '#ffbd8c', 'One message, several meanings',
      'Separate the sentence’s structure, what its words can mean, and what speakers imply. Change the context and see which readings shift.',
      ['BYU Linguistics · Structural ambiguity', 'https://linguistics.byu.edu/classes/Ling654dl/c-mg3b.pdf#page=5'], [
      fieldCase('The Binocular Report', 'Observatory',
        'The radio recording reads “I saw the guard with binoculars.” Listeners usually give the binoculars to the observer. The lead suspects scene context, phrasing, or a default interpretation.',
        'What makes listeners attach “with binoculars” to the observer’s action?', 'picked the observer as binocular user',
        [
          mechanism('Scene context', 'Showing an equipped guard shifts which person listeners think has the binoculars.', 'Include enough scene detail to identify the equipped person.', 'A prepositional phrase can attach to a verb phrase or to a noun. Context can favor one structure.'),
          mechanism('Prosody', 'The same words with a different boundary or stress pattern can bias the reading.', 'Rephrase the message so it makes the attachment explicit.', 'Speech rhythm can cue grouping. Phrasing effects can depend on language, speaker, and utterance.'),
          mechanism('Stable default', 'Listeners favor the observer’s-action reading even when these context and phrasing cues change.', 'Use “I used binoculars” to remove the structural ambiguity.', 'A default reading may be robust across tested cues. That leaves open which cue would shift it in a different setting.')
        ], [
          study('Switch the picture', ['Observer equipped', 'Guard equipped'], [[.87,.26],[.74,.70],[.74,.74]], 'Use the same audio in both conditions.', 'Manipulating the world while holding sound fixed tests context.'),
          study('Change the phrasing', ['Boundary before “with”', 'Guard + “with” grouped'], [[.73,.70],[.88,.24],[.74,.74]], 'Use the same pictured scene and words.', 'Prosody provides information in spoken language beyond the text transcript.'),
          study('Cross the cues', ['Scene supports observer', 'Scene supports guard'], [[.83,.22],[.28,.81],[.74,.74]], 'Pair each scene with audio that points to the opposite reading.', 'An opposed-cue design can show which cue dominates under a conflict.'),
          study('Plain transcript', ['First recording', 'Same recording again'], [[.74,.73],[.74,.73],[.74,.73]], 'Show no scene and use the station’s default audio.', 'A preference in one context leaves its origin open.'),
          study('Use a new speaker', ['Action prosody', 'Noun-group prosody'], [[.74,.72],[.85,.28],[.75,.73]], 'Keep words and picture matched. Swap speakers.', 'Generalization across speakers tests whether a finding depends on one voice.', 2)
        ], 'Rewrite the same report so the observer has the tool, then rewrite it so the guard has it. Both sentences should remove the guess.'),
      fieldCase('Every Pilot Read a Manual', 'Briefing room',
        'The instruction “Every pilot read a manual” was interpreted as one common manual by some staff and possibly different manuals by others.',
        'What explains the preference for a common manual?', 'selected the shared-manual scene',
        [
          mechanism('Context changes scope preference', 'Talking about a shared object biases the common-manual reading while the sentence stays fixed.', 'Name the specific manual when it must be shared.', 'On a shared reading, one manual works for all pilots. On the other, different pilots can read different manuals. Context can favor either.'),
          mechanism('Reliable shared-reading bias', 'One common manual remains the favored interpretation in both tested contexts.', 'Write “the same manual” or “different manuals” explicitly.', 'A favored reading can coexist with another grammatical interpretation. Preference and availability are separate.'),
          mechanism('Visual presentation bias', 'The same choice is more likely when the shared-manual scene appears first.', 'Counterbalance answer order in the comprehension check.', 'Choosing an option can reflect test presentation as well as sentence interpretation.')
        ], [
          study('Change the lead-in', ['One copy on the table', 'Each pilot has a kit'], [[.86,.25],[.73,.72],[.55,.55]], 'Counterbalance scene order and keep the sentence fixed.', 'A context effect survives randomization of response position.'),
          study('Swap option order', ['Shared image first', 'Shared image second'], [[.57,.54],[.75,.73],[.83,.31]], 'Use a neutral lead-in for both groups.', 'Counterbalancing can distinguish position bias from meaning preference.'),
          study('Neutral practice item', ['New neutral item', 'Another neutral item'], [[.51,.53],[.78,.77],[.50,.52]], 'Swap materials and balance left-right positions.', 'Stable preference can generalize to a different item with the same scope relation.'),
          study('Replay original slide', ['Original slide', 'Same slide again'], [[.72,.74],[.72,.74],[.72,.74]], 'Use the same context and layout again.', 'A repeat of the original slide repeats both its meaning cues and its biases.'),
          study('Field test new wording', ['Shared-context lead-in', 'Different-context lead-in'], [[.81,.31],[.73,.71],[.52,.52]], 'Use a fresh object noun and counterbalance both answer positions.', 'A new sentence checks whether the contextual cue transfers.', 2)
        ], 'Try “Everyone is carrying a bag.” What extra phrase would force the bags to be distinct? What would force a single shared object?'),
      fieldCase('Some Is Enough', 'Supply desk',
        'A clerk says “Some of the beacons passed.” A trainee infers that at least one failed. Other trainees point to a checklist layout that makes failed rows look more likely.',
        'What drives the inference that some beacons failed?', 'inferred that at least one failed',
        [
          mechanism('Pragmatic inference', 'The “not all” reading becomes stronger when the speaker could reasonably have said “all” and would be expected to say so.', 'State the exact counts when the distinction matters.', '“Some” is compatible with “all” in the modeled literal reading. In ordinary conversation a listener may infer a stronger message.'),
          mechanism('Fixed exclusive reading', 'Trainees treat “some” as exclusive even in contexts where the wording can be canceled.', 'Check whether a trainee accepts “some, possibly all” in context.', 'An apparent fixed interpretation can also be a strong learned preference. A cancellation contrast helps separate them.'),
          mechanism('Display cue', 'The inference tracks the highlighted column rather than what the speaker knows.', 'Remove the display cue and test the same statement again.', 'Interface context can influence a response without changing the sentence.')
        ], [
          study('Manipulate speaker knowledge', ['Speaker saw all scores', 'Speaker saw only part'], [[.84,.33],[.75,.72],[.54,.53]], 'Hold the display and wording fixed.', 'If a speaker could have used a stronger statement, a listener may infer why they did not.'),
          study('Cancel the inference', ['“Some passed”', '“Some passed, possibly all”'], [[.77,.19],[.82,.72],[.55,.50]], 'Use identical screens and mark whether trainees accept the possibility.', 'Explicit cancellation helps distinguish what was implied from what was literally required.'),
          study('Change what is salient', ['Failure column lit', 'Pass column lit'], [[.58,.56],[.75,.74],[.85,.31]], 'Use the same speaker and line in both conditions.', 'Presentation effects can mimic a change in meaning.'),
          study('Repeat the first brief', ['Original wording', 'Identical brief'], [[.74,.74],[.74,.74],[.74,.74]], 'Repeat all context and display cues together.', 'Replication of the overall inference leaves the competing models in play.'),
          study('Repeat with a new quantity', ['Speaker saw the list', 'Speaker saw a sample'], [[.79,.32],[.75,.72],[.54,.51]], 'Replace beacons with valves and hide all counts.', 'A fresh context probes whether the conversational inference transfers.', 2)
        ], 'Notice the difference between “some people came” and “some people came, possibly everyone.” Which part of the first interpretation gets revised?')
    ]),
    chapter('anthro', 'Anthropology', '✺', '#f6d588', 'Where thinking happens',
      'Observe practices in context, compare interpretations with the participants, and track how information travels through people and tools.',
      ['Edwin Hutchins · A New Cognitive Ethnography', 'https://paris.pias.science/article/a-new-cognitive-ethnography/'], [
      fieldCase('Amber at the Dock', 'Cargo exchange',
        'Ridge and Harbor crews treat the same amber light differently. Their work sequence, meaning of the signal, and visibility of it differ by crew.',
        'Find which change actually coordinates a joint handoff.', 'crews completed a synchronized handoff',
        [
          mechanism('Local convention', 'Workers learned opposing meanings for amber even when they can see it and have identical timing.', 'Agree on a shared cue and rehearse its interpretation.', 'A signal can mean something different within two learned practices. Participation and discussion reveal meanings a sensor log cannot.'),
          mechanism('Practice timing', 'Both interpret amber similarly. Crews are ready at different points in the workflow.', 'Synchronize the staging steps before sending the cue.', 'The same ostensible action can occupy different positions in routine activity.'),
          mechanism('Access to the cue', 'The light is obscured from one work position, so an audible cue improves coordination.', 'Move the signal into both work positions or add sound.', 'Physical access to cues matters alongside the local interpretation.')
        ], [
          study('Rehearse the same sequence', ['Old amber cue', 'New jointly agreed cue'], [[.29,.82],[.48,.50],[.47,.48]], 'Match readiness and signal visibility. Ask each group to demonstrate the cue.', 'A shared rehearsal tests a convention while holding other differences constant.'),
          study('Align the staging', ['Asynchronous staging', 'Staging synchronized'], [[.42,.44],[.28,.82],[.44,.43]], 'Use the same agreed verbal cue and control sight lines.', 'Coordinating timing tests workflow independently of meaning.'),
          study('Change the channel', ['Lamp only', 'Lamp + audible cue'], [[.47,.48],[.46,.50],[.27,.81]], 'Agree on the cue’s meaning and match staging.', 'A redundant channel tests whether access was the bottleneck.'),
          study('Count past successes', ['Before rework', 'After all changes'], [[.28,.83],[.28,.83],[.28,.83]], 'A broad redesign alters the convention, timing, and visibility together.', 'Success after many changes cannot explain which change mattered.'),
          study('Shadow the next shift', ['Unagreed cue', 'Cue rehearsed together'], [[.33,.78],[.50,.49],[.46,.49]], 'Work alongside both crews on a fresh shift with matched visibility.', 'Participant observation emphasizes how interpretations are used in practice.', 2)
        ], 'Find a cue at work or at home with a local meaning. Ask what someone from another team would be expected to infer.'),
      fieldCase('The Board Is Part of the Crew', 'Navigation bridge',
        'A shift loses its place when the handoff board is replaced. It could be the loss of external state, role overlap, or a slow channel between desks.',
        'Which change lets the next shift finish the previous shift’s plan?', 'completed the handoff plan correctly',
        [
          mechanism('External memory', 'The board carries intermediate state. A replacement with the same physical form but empty records loses that function.', 'Restore time-stamped intermediate records on a shared board.', 'Cognitive work can be distributed across people and artifacts. The object matters in terms of what it carries and how it is used.'),
          mechanism('Division of labor', 'Duplicate ownership causes workers to repeat tasks and skip shared obligations.', 'Assign clear roles and mark who hands work off to whom.', 'A social arrangement can do cognitive work by specifying who maintains and checks each part of a representation.'),
          mechanism('Communication latency', 'Intermediate state is correct but arrives after the next operator has to act.', 'Give both desks a direct, reliable update channel.', 'The timing of exchanges can determine whether distributed information becomes usable.')
        ], [
          study('Copy the state', ['Blank copy of board', 'Populated copy of board'], [[.30,.84],[.49,.50],[.49,.50]], 'Keep roles and update timing unchanged.', 'A populated replacement carries a record that a physically identical blank board lacks.'),
          study('Repair roles', ['Overlapping ownership', 'Named owners'], [[.51,.53],[.28,.82],[.46,.47]], 'Hold working notes and update delivery constant.', 'The same tools can produce different outcomes when work ownership changes.'),
          study('Shorten the channel', ['Delayed update', 'Immediate update'], [[.49,.52],[.47,.49],[.29,.84]], 'Keep record content and who prepares it fixed.', 'Two groups can have the same eventual information and different timely information.'),
          study('Redo the entire shift', ['Old process', 'All repairs together'], [[.30,.85],[.30,.85],[.30,.85]], 'Restore the board, roles, and communication together.', 'A bundled intervention shows that the repairs can work, leaving credit assignment open.'),
          study('Remove one intermediate note', ['Complete intermediate record', 'One decision missing'], [[.83,.38],[.52,.51],[.49,.49]], 'Preserve layout and timing while removing one item used at handoff.', 'Specific representation changes help reveal what the group actually uses.', 2)
        ], 'Map a recipe or shared project as a system. Point to one memory stored in a tool and one decision stored in a person’s role.'),
      fieldCase('Same Number, Different Practice', 'Survey office',
        'Two teams make different navigation choices despite logging the same “complete” status. The station needs to find what the measure is hiding.',
        'Which difference accounts for the matching survey scores and different field behavior?', 'used the route judged safe by each team',
        [
          mechanism('Different categories', '“Complete” refers to route viability on one team and checklist completion on the other.', 'Co-design status categories with both teams and check cases they treat differently.', 'A shared label may cut up the practical world differently. Elicit examples before assuming a measure is comparable.'),
          mechanism('Different incentives', 'The teams understand the same categories and follow different incentives under time pressure.', 'Align incentives with safe route choice and measure the resulting behavior.', 'People can share the same knowledge while acting differently because the situation rewards different outcomes.'),
          mechanism('Different tool representations', 'Maps display the hazard with different conventions, changing what the same category lets people infer.', 'Give both teams equivalent hazard depictions and retest.', 'Cognitive artifacts encode distinctions. The differences become visible when representations are exchanged.')
        ], [
          study('Compare borderline examples', ['Original status label', 'Explicit worked examples'], [[.37,.80],[.51,.49],[.51,.52]], 'Use the same map and reward schedule and ask each team to explain a classification.', 'Worked examples can unpack what one field label brackets together.'),
          study('Swap incentives', ['Reward speed', 'Reward verified caution'], [[.49,.51],[.33,.83],[.52,.53]], 'Keep label definitions and displays identical.', 'Behavior responding to incentives can coexist with shared categories.'),
          study('Exchange the maps', ['Original map', 'Hazard-explicit map'], [[.52,.53],[.48,.50],[.32,.81]], 'Retain the same conventions in conversation and the same incentives.', 'Matching objects does not imply equivalent displays of information.'),
          study('Audit the status count', ['Team A summary', 'Team B summary'], [[.61,.62],[.61,.62],[.61,.62]], 'Compare the existing totals without observing decisions.', 'The aggregate status measure was the shared appearance the investigation set out to explain.'),
          study('Observe in a new setting', ['Usual shorthand', 'Explicit category criteria'], [[.40,.78],[.51,.52],[.53,.53]], 'Follow both teams and compare their examples in an unfamiliar task.', 'A second setting helps you see which category distinctions travel with a practice.', 2)
        ], 'Before comparing two dashboards, ask both teams to classify an unusual example aloud. Does the label mean the same thing in use?')
    ])
  );
})();
