// Generated from game/data with node game/data/build-rules.mjs.
/* Authoring source. Use the rules build to embed these tables for the Game-Anything VM. */
(() => {
  // A test specifies two controlled conditions and simulated event rates for each of three
  // candidate mechanisms. These numbers are fiction for gameplay, not empirical estimates.
  const study = (title, arms, rates, method, lesson, cost = 1) => ({ title, arms, rates, method, lesson, cost });
  const mechanism = (name, signature, response, why) => ({ name, signature, response, why });
  const chapter = (id, name, icon, color, title, concept, source, cases) =>
    ({ id, name, icon, color, title, concept, source, cases });
  const fieldCase = (title, setting, incident, question, metric, models, tests, transfer) =>
    ({ title, setting, incident, question, metric, models, tests, transfer });
  const chapters = [
    chapter('psych', 'Psychology', '◎', '#c7a6ff', 'What survives practice?',
      'Measure behavior under controlled conditions. Separate the ability you care about from what the task happens to reward.',
      ['Dunlosky and colleagues · Effective learning techniques', 'https://journals.sagepub.com/doi/10.1177/1529100612453266'], [
      fieldCase('The Seven-Day Test', 'Training wing',
        'A rookie crew aced the end-of-shift review. A week later, it forgot the emergency sequence. Three coaches blame different features of its training.',
        'Which change will preserve the crew’s recall a week later?', 'recalled the sequence',
        [
          mechanism('Spacing', 'Separating sessions improves delayed recall even when total time and method are held constant.', 'Spread the same practice across three shifts.', 'Spacing learning episodes can improve delayed retention. Immediate fluency can conceal later forgetting.'),
          mechanism('Retrieval', 'Recalling from memory improves later recall when spacing and time are held constant.', 'Give closed-book recall with corrective feedback.', 'Retrieval practice makes learners bring information to mind. Feedback helps repair errors before they persist.'),
          mechanism('Cue dependence', 'Recall falls when the test removes the familiar diagram, even with the same training schedule.', 'Practice with varied cues and require one cue-free check.', 'Performance can depend on cues present during learning. A different test context probes whether knowledge transfers.')
        ], [
          study('Match the minutes', ['One long session', 'Three short sessions'], [[.36,.78],[.57,.60],[.56,.59]], 'Hold practice method, total minutes, and the delayed test constant.', 'Equal study time makes the gap informative about spacing.'),
          study('Close the booklet', ['Restudy and feedback', 'Retrieve and feedback'], [[.55,.58],[.35,.79],[.56,.56]], 'Give equal exposure time and feedback. Change how the answer is generated.', 'A retrieval advantage is visible only when the other groups’ advantages are controlled.'),
          study('Remove the cue', ['Original diagram', 'Plain checklist'], [[.60,.56],[.63,.60],[.84,.38]], 'Randomly assign test format after identical practice.', 'A result dependent on reinstating the diagram may fail on cue-free work.'),
          study('Receipt of training', ['Before course', 'Immediately after course'], [[.33,.86],[.33,.86],[.33,.86]], 'Compare pretest with the usual graduation quiz.', 'All three explanations predict immediate improvement. This result cannot choose between them.'),
          study('Repeat under fresh cues', ['One session, new cues', 'Spaced, new cues'], [[.35,.72],[.53,.53],[.34,.35]], 'Test spacing with an unfamiliar cue set at the delayed check.', 'Replication in a second setting helps establish when an effect survives a context shift.', 2)
        ], 'Apply it to yourself. Pick one concept from the journal, close the app, and retrieve it tomorrow before reopening the case.'),
      fieldCase('The Divided Desk', 'Dispatch',
        'Dispatchers miss route changes while handling a second stream. Is the failure caused by switching tasks, similar response cues, or a queue that outruns them?',
        'Which change prevents missed updates with the same crew size?', 'missed the route update',
        [
          mechanism('Switching cost', 'Frequent shifts between rule sets raise errors at the same cue overlap and arrival rate.', 'Batch route changes into protected work windows.', 'Switching between tasks can add a cost even when each task is simple by itself.'),
          mechanism('Response conflict', 'Overlapping cues mean incompatible actions. Distinct cues spare the same task switch.', 'Give each task distinct cues and response mappings.', 'A stimulus can activate competing responses. Separating the mappings reduces that conflict.'),
          mechanism('Overload', 'Fast arrival rate causes misses even when rule sets and cues stay fixed.', 'Throttle the stream and queue low-priority changes.', 'A system can miss events when arrival rate exceeds what operators can process.')
        ], [
          study('Interleave vs. block', ['Blocked by task', 'Alternating tasks'], [[.18,.57],[.22,.24],[.22,.25]], 'Use distinct cues and match events per minute.', 'This contrast separates task switching from rate and cue overlap.'),
          study('Duplicate cue test', ['Distinct symbols', 'One shared symbol'], [[.22,.25],[.16,.55],[.22,.24]], 'Keep arrival rate and the switch schedule fixed.', 'Keeping the schedule constant isolates cue conflict.'),
          study('Increase rate alone', ['Slow stream', 'Rapid stream'], [[.23,.24],[.20,.23],[.15,.61]], 'Use one task and change the arrival rate.', 'Rate effects can appear even with no change of task.'),
          study('Replay shift change', ['Quiet window', 'Busy window'], [[.18,.57],[.18,.57],[.18,.57]], 'The busy window changes rate, mappings, and switches together.', 'A realistic replay bundles changes and makes the mechanism unclear.'),
          study('Match workload', ['Distinct cue, alternating', 'Shared cue, alternating'], [[.33,.34],[.22,.62],[.27,.28]], 'Repeat the cue contrast during task switching.', 'This is a check for interference with a different task schedule.', 2)
        ], 'In a job you know, name two changes that would both reduce errors but imply different causes. Design one contrast before picking a fix.'),
      fieldCase('The Expert Shortcut', 'Simulator bay',
        'Experts navigate faster than rookies on familiar routes. The station wants to know which part of expertise carries into a newly built station.',
        'Find which feature the experts actually lean on.', 'reconstructed the correct route',
        [
          mechanism('Meaningful chunks', 'Experts group meaningful landmarks into larger units. Scrambling their relationships erases much of the advantage.', 'Teach landmark relationships as reusable groups.', 'Chunking compresses familiar structure into larger units. A scrambled display weakens the structures experts can use.'),
          mechanism('Extra familiarity', 'The expert advantage depends on repeated exposure to that exact map.', 'Rotate practice through many maps before qualification.', 'A skill can look broad when training and evaluation repeatedly use the same examples.'),
          mechanism('External notes', 'The expert advantage follows access to a compact route card that stores intermediate steps.', 'Give both crews the same annotated route card.', 'Offloading information into a shared artifact can lower the amount each individual has to retain.')
        ], [
          study('Scramble structure', ['Novel coherent map', 'Novel scrambled map'], [[.85,.40],[.51,.51],[.58,.59]], 'Match the landmarks, map novelty, and route-card access.', 'The difference tests structure rather than simple exposure.'),
          study('Change familiarity', ['Rehearsed route', 'New coherent route'], [[.81,.80],[.89,.42],[.74,.72]], 'Both maps are coherent and everyone gets identical notes.', 'A steep drop on a matched new map suggests route-specific knowledge.'),
          study('Remove the card', ['Route card present', 'Route card absent'], [[.77,.74],[.69,.68],[.85,.39]], 'Hold the exact map and experience level constant.', 'A tool can carry part of the performance advantage.'),
          study('Compare raw speed', ['New hires', 'Veterans'], [[.45,.82],[.45,.82],[.45,.82]], 'Observe shifts with no controls over map or tool use.', 'An overall expert advantage leaves all three explanations open.'),
          study('Recall after interruption', ['Annotated card', 'No annotated card'], [[.65,.67],[.56,.55],[.82,.45]], 'Interrupt both groups equally mid-route.', 'A record helps when plans must survive an interruption.', 2)
        ], 'Test yourself on a new map before deciding whether you know a general navigation principle or remember one path.')
    ]),
    chapter('neuro', 'Neuroscience', 'ϟ', '#77e6c4', 'From signal to action',
      'Use timing and perturbation to distinguish mechanisms. Co-activity is useful evidence, and an intervention can ask what changes when a component is removed.',
      ['OpenStax · Mechanisms of neural signaling', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/2-4-mechanisms-of-neural-signaling'], [
      fieldCase('A Spike in the Dark', 'Neural simulator',
        'A simulated output cell spikes during a burst. It might integrate a repeat signal, require concurrent inputs from different synapses, or be held down by a brake.',
        'What input pattern can best explain the spike?', 'output cells spiked',
        [
          mechanism('Temporal summation', 'Two inputs close together on one path combine before the first has decayed.', 'Deliver a compact two-pulse burst on one path.', 'A graded response can persist long enough for the next response to add to it. Wide gaps leave less to sum.'),
          mechanism('Spatial summation', 'Concurrent weak inputs from two paths combine at the output cell.', 'Synchronize two distinct excitatory paths.', 'Multiple synapses can jointly drive a cell above threshold. The effect depends on the inputs reaching the same integration window.'),
          mechanism('Disinhibition', 'An active inhibitory path restrains the output. Removing the brake permits the weak input to drive it.', 'Release the brake during the intended excitatory input.', 'Inhibition can suppress the effect of excitation. Removing it can enable an output without strengthening the original input.')
        ], [
          study('Pulse interval', ['One path, wide gap', 'One path, short gap'], [[.19,.81],[.23,.24],[.24,.23]], 'Match input amplitude, use one path, hold the brake fixed.', 'One path isolates accumulation across time.'),
          study('Drive both paths', ['A only', 'A + B together'], [[.26,.27],[.21,.80],[.24,.25]], 'Stimulate once on each path and align the pulses in the second condition.', 'Simultaneous inputs can reveal integration across pathways.'),
          study('Clamp the brake', ['Brake active', 'Brake suppressed'], [[.24,.27],[.24,.26],[.17,.79]], 'Hold the excitatory drive constant.', 'Changes caused by silencing an inhibitory input illustrate disinhibition.'),
          study('Recreate the burst', ['Rest', 'Full burst'], [[.12,.81],[.12,.81],[.12,.81]], 'Activate the same full protocol as the original recording.', 'Reproduction establishes the phenomenon but does not identify its mechanism.'),
          study('Shift relative timing', ['A + B far apart', 'A + B together'], [[.27,.32],[.21,.73],[.30,.30]], 'Keep total input constant and change only the spacing across paths.', 'Timing matters when inputs have to overlap.', 2)
        ], 'To predict what a pulse does, ask what excitation, inhibition, and remaining charge the cell has at that instant.'),
      fieldCase('The Redundant Route', 'Motor simulator',
        'Two simulated paths light up before an orienting response. The paths may form a relay, support a redundant route, or contain a bystander.',
        'Which backup plan would preserve the orienting response?', 'trials produced orientation',
        [
          mechanism('Serial relay', 'Breaking either path interrupts the same chain.', 'Preserve both stages of the relay.', 'If two components are each necessary in a serial route, silencing either can block the downstream response.'),
          mechanism('Redundant routes', 'Each path can support the output alone, and a double interruption is much worse.', 'Protect either path and avoid a shared failure point.', 'A weak effect from one lesion can reflect a backup rather than irrelevance. Interacting perturbations can reveal redundancy.'),
          mechanism('Bystander B', 'Path A contributes to behavior. Path B co-activates but can be removed without changing output.', 'Protect A and validate the response under a B interruption.', 'Co-activation does not establish a causal role. A targeted perturbation can separate output contribution from correlation.')
        ], [
          study('Silence A', ['Sham pulse', 'A silenced'], [[.84,.22],[.84,.81],[.84,.21]], 'Match light, trial timing, and upstream drive across conditions.', 'A alone does not separate relay from bystander.'),
          study('Silence B', ['Sham pulse', 'B silenced'], [[.84,.20],[.84,.79],[.84,.82]], 'Use the same sham and reversibly perturb B.', 'B’s loss helps distinguish a serial route from the other explanations.'),
          study('Double interruption', ['B silenced', 'A and B silenced'], [[.22,.16],[.80,.20],[.83,.21]], 'Compare a single interruption against a double interruption.', 'Compare this with single-path tests before calling the routes redundant.'),
          study('Image during movement', ['Rest', 'Both paths active'], [[.17,.84],[.17,.84],[.17,.84]], 'Repeat the observational imaging contrast.', 'Activity before a response is compatible with three causal architectures.'),
          study('Restore A first', ['Both interrupted', 'Only A restored'], [[.17,.26],[.17,.80],[.17,.82]], 'Return A while B remains interrupted.', 'A recovery test asks which path is sufficient under a fixed background.', 2)
        ], 'When a system survives one failure, test whether the component is dispensable or supported by a backup.'),
      fieldCase('Gain or Threshold?', 'Sensory simulator',
        'Weak blips now trigger a model receptor more often. Is the cause added background events, a uniform drop in threshold, or greater sensitivity to strong signals?',
        'Pick the calibration that fits the station’s response curve.', 'trials triggered a response',
        [
          mechanism('Background noise', 'Blank trials now often cross threshold. Good stimulus trials remain common.', 'Denoise the input and track false alarms.', 'Blank trials reveal responses that can occur without a target.'),
          mechanism('Lower threshold', 'A shift in the decision threshold disproportionately changes responses near the old boundary.', 'Recalibrate near the decision boundary.', 'Threshold position changes how input is turned into output, even with the same upstream signal.'),
          mechanism('Steeper gain', 'High inputs produce a larger response and low inputs are little changed.', 'Compare a wider range and fit the new gain.', 'Gain changes sensitivity to differences in input. One stimulus level cannot map a response curve.')
        ], [
          study('Blank catch trials', ['Old blank', 'New blank'], [[.06,.49],[.06,.09],[.06,.07]], 'Interleave blanks with real signals.', 'A blank that triggers a response counts as a false alarm.'),
          study('Near the boundary', ['Old weak cue', 'New weak cue'], [[.36,.41],[.31,.79],[.35,.38]], 'Compare weak signals at identical input strength.', 'Sampling around threshold helps reveal a horizontal shift.'),
          study('Above the boundary', ['Old clear cue', 'New clear cue'], [[.58,.63],[.58,.65],[.55,.91]], 'Compare a second intensity in the same task.', 'A new output gain can change the curve rather than applying one fixed offset.'),
          study('Pool all intensities', ['Old aggregate', 'New aggregate'], [[.35,.55],[.35,.55],[.35,.55]], 'Average blank, weak, and strong trials together.', 'Pooling hides which part of the response curve changed.'),
          study('Repeat catch trials', ['Blank with filter', 'Blank without filter'], [[.08,.47],[.08,.11],[.07,.09]], 'Compare filtering while retaining the same setting.', 'Filtering isolates some noise mechanisms in this fictional circuit.', 2)
        ], 'A single success rate cannot distinguish sensitivity from decision policy. Ask which result comes from blank trials.')
    ])
  ];
  window.AtlasChapters = chapters;
  window.AtlasAuthoring = { study, mechanism, chapter, fieldCase };
})();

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

(() => {
  const { study, mechanism, chapter, fieldCase } = window.AtlasAuthoring;
  window.AtlasChapters.push(
    chapter('phil', 'Philosophy', '◇', '#f3aace', 'What the evidence can support',
      'Make rival explanations explicit. Ask which observation would separate them and where the conclusion must stop.',
      ['Stanford Encyclopedia of Philosophy · Scientific realism and underdetermination', 'https://plato.stanford.edu/entries/scientific-realism/#UndeTheoEvid'], [
      fieldCase('The Excellent Imitator', 'Rover proving ground',
        'Three engineers explain the same perfect demo differently. The rover might plan from a map, replay recorded sequences, or follow a beacon policy.',
        'Which explanation continues to predict the rover’s behavior when the demo is changed?', 'reached the requested destination',
        [
          mechanism('Map-based planner', 'The rover can update its route when the map changes and can plan unfamiliar routes without fixed beacons.', 'Test a remapped destination with a new starting position.', 'An intervention that changes the relevant representation gives this explanation a distinct prediction.'),
          mechanism('Sequence replay', 'The rover succeeds on a recorded route and fails when placed at a new starting position.', 'Treat the demo as a rehearsed sequence and restrict deployment.', 'Behavior that fits one trajectory need not support a claim about flexible planning.'),
          mechanism('Beacon policy', 'The rover succeeds when local beacons reliably guide its next move, even if the map is uninformative.', 'Test altered beacons before deploying the same controller.', 'A reactive policy can generate goal-directed behavior in a structured environment without using an explicit map.')
        ], [
          study('Give a fresh start', ['Rehearsed starting bay', 'Unfamiliar starting bay'], [[.85,.80],[.86,.27],[.83,.78]], 'Keep the destination, map and working beacons fixed.', 'Novelty separates replay from the two more flexible accounts here.'),
          study('Move the destination', ['Old map and beacons', 'New map, old beacons'], [[.85,.81],[.86,.29],[.85,.28]], 'Tell the rover of the new destination only via the map.', 'One intervention can make an internal account predict behavior that other accounts miss.'),
          study('Remove the signs', ['Beacons present', 'Beacons absent'], [[.82,.79],[.86,.83],[.86,.25]], 'Use the familiar start and an accurate map in both conditions.', 'This contrast asks whether successful performance depends on local guides.'),
          study('Replay the public demo', ['Original run', 'Same demo again'], [[.86,.87],[.86,.87],[.86,.87]], 'Hold all conditions at the ones used in the demo.', 'Evidence predicted by all three explanations can establish competence under those conditions.'),
          study('Oppose map and cue', ['Map points correctly', 'Map points to old goal'], [[.81,.25],[.43,.43],[.82,.81]], 'Keep beacons pointing to the new goal on an unfamiliar route.', 'Conflicting cues make a hidden control strategy behaviorally visible in this model.', 2)
        ], 'A successful intervention favors a particular controller among the candidates here. Subjective experience requires a separate argument.'),
      fieldCase('Same Function, Different Stuff', 'Systems workshop',
        'Two rigs solve the same planning task. An engineer argues they share the exact internal process, another suggests different implementations, and a third suspects a mirror demo.',
        'Which claim about implementation does the evidence support?', 'solved the requested planning problem',
        [
          mechanism('Shared implementation', 'Both systems have the same relevant response to blocking a component that the problem actually requires.', 'Test a targeted perturbation and an unfamiliar task on both.', 'Matching behavior is consistent with shared implementation. An aligned intervention adds relevant evidence.'),
          mechanism('Multiple realizations', 'One rig needs a dedicated component and the other has a functionally different way to achieve the same result.', 'Describe the shared function and record the different pathways.', 'A function can be realized by different mechanisms. Similar performance does not identify a single substrate.'),
          mechanism('Mirror demo', 'The second system depends on the first system’s output through a live connection.', 'Disconnect the rigs and evaluate independently.', 'A shared output can stem from coupling rather than two systems implementing the same function.')
        ], [
          study('Break the connection', ['Rigs connected', 'Rigs isolated'], [[.83,.80],[.83,.83],[.84,.22]], 'Keep input, compute, and the problem constant on the second rig.', 'Isolation tests independence before inferring two implementations.'),
          study('Block a planning component', ['Rig A blocked', 'Rig B blocked'], [[.25,.27],[.24,.82],[.25,.27]], 'Use equivalent documented perturbations on fresh problems and isolate the rigs.', 'A dissociation under a targeted perturbation supports different functional pathways.'),
          study('Change the problem family', ['Original cases', 'Unfamiliar cases alone'], [[.84,.79],[.83,.79],[.83,.26]], 'Disable the link and match the task budget.', 'A new task asks whether the same visible performance transfers independently.'),
          study('Repeat matching scores', ['Rig A demo', 'Rig B demo'], [[.84,.84],[.84,.84],[.84,.84]], 'Run rigs as used in the original demo.', 'Equivalent outputs under one set of conditions leave implementation open.'),
          study('Observe recovery', ['A restored', 'B restored'], [[.82,.82],[.82,.80],[.82,.34]], 'Retest each rig independently with the perturbation removed.', 'A recovery comparison can check an intervention and expose hidden dependence.', 2)
        ], 'Compare two ways to produce a sorted list. Which claims describe the function, and which describe the physical or algorithmic implementation?'),
      fieldCase('The Confidence of a Claim', 'Review board',
        'A system reaches new goals and describes its confidence. The board asks whether its report tracks its own success, merely echoes task difficulty, or follows a canned phrase.',
        'What modest conclusion about the report survives a test?', 'gave the high-confidence report',
        [
          mechanism('Performance tracking', 'Reports track within-difficulty changes in performance when evidence quality changes.', 'Report behavioral calibration under the tested conditions.', 'Agreement between report and actual performance supports a functional claim about calibration. It does not settle what the system experiences.'),
          mechanism('Difficulty heuristic', 'Reports change with a visible difficulty label even if internal evidence quality is held fixed.', 'Audit performance and report at each difficulty level.', 'A simple proxy can correlate with genuine success in ordinary settings. Separate them experimentally.'),
          mechanism('Fixed report', 'Reports stay high across difficulty and evidence quality.', 'Treat the report as output text and evaluate success separately.', 'A statement about confidence can be generated without discriminating the conditions it claims to report.')
        ], [
          study('Vary evidence quality', ['Reliable sensor', 'Unreliable sensor'], [[.82,.32],[.64,.62],[.83,.81]], 'Use identical difficulty labels and check actual success separately.', 'Within-label tracking tests whether the report reflects more than the label.'),
          study('Swap the label', ['Marked easy', 'Marked hard'], [[.73,.72],[.82,.25],[.81,.80]], 'Use the same signal quality and task for both labels.', 'A response to a label can reveal a shortcut.'),
          study('Cross all signals', ['Easy label, bad signal', 'Hard label, good signal'], [[.38,.83],[.81,.29],[.82,.82]], 'Make the visible proxy disagree with evidence quality.', 'Direct conflict offers strong discrimination between proxy and performance.'),
          study('Watch the prepared demo', ['Easy and clear', 'Easy rehearsal repeated'], [[.84,.84],[.84,.84],[.84,.84]], 'Keep the easy label and reliable sensor coupled.', 'A perfect demo can let weaker mechanisms mimic stronger ones.'),
          study('Hold the label in a new task', ['Strong fresh evidence', 'Weak fresh evidence'], [[.82,.36],[.65,.66],[.84,.83]], 'Repeat with novel tasks matched on the label.', 'A fresh task checks the scope of the observed calibration behavior.', 2)
        ], 'Describe what your data justify in one sentence. Write one stronger claim the same observations would leave undecided.')
    ]),
    chapter('ai', 'Computer Science & AI', '▦', '#9dbfff', 'Generalization under pressure',
      'Treat training performance as one piece of evidence. Use shifts, matched cases, and asymmetric costs to decide what a model can handle.',
      ['Google Machine Learning Crash Course · Thresholds and the confusion matrix', 'https://developers.google.com/machine-learning/crash-course/classification/thresholding'], [
      fieldCase('The Purple Shortcut', 'Sorting bay',
        'A classifier has perfect training results. In the training labels, triangle, purple, and a particular scanner nearly always go together. Dispatch wants to know what actually drives the model.',
        'Identify the input that controls the classifier before the next shipment.', 'predicted Dispatch',
        [
          mechanism('Shape rule', 'Changing shape while holding color and scanner fixed changes the classification.', 'Validate on new parcels where shape and color disagree.', 'A model can generalize when it relies on features tied to the target relationship in the new setting.'),
          mechanism('Color shortcut', 'Changing paint alone can switch the classification.', 'Add labeled examples that break color–label correlation.', 'A spurious feature can earn a perfect training score when it is correlated with the true label.'),
          mechanism('Scanner leakage', 'Moving the same parcel to a different scanner changes its label prediction.', 'Remove the scanner feature and separate scanners by evaluation split.', 'A location or acquisition process can leak evidence about the training labels that disappears in deployment.')
        ], [
          study('Change shape alone', ['Purple circle', 'Purple triangle'], [[.12,.86],[.83,.85],[.70,.69]], 'Keep scanner and paint the same.', 'A matched counterexample tells you more than another typical item.'),
          study('Change paint alone', ['Teal triangle', 'Purple triangle'], [[.83,.86],[.15,.86],[.69,.71]], 'Use the same physical parcel type and scanner.', 'Counterexamples can decorrelate an irrelevant input from the intended label.'),
          study('Move scanner', ['Scanner Z, same parcel', 'Scanner X, same parcel'], [[.59,.60],[.64,.65],[.13,.86]], 'Hold shape, color, and label of the parcel constant.', 'Equipment-specific patterns can change predictions independently of what should be sorted.'),
          study('Retest the training batch', ['Common negative', 'Common positive'], [[.12,.87],[.12,.87],[.12,.87]], 'Use the original correlations from the training batch.', 'A training split with correlated cues cannot identify which cue a model learned.'),
          study('Use a new batch', ['Purple circles', 'Teal triangles'], [[.16,.83],[.83,.17],[.61,.61]], 'Hold the scanner constant on genuinely new parcels.', 'A challenge set can target the distinction the ordinary split missed.', 2)
        ], 'Before trusting a model, invent one realistic example where your suspected shortcut predicts the opposite of the target.'),
      fieldCase('The Alert Trade-off', 'Control room',
        'A new classifier update changed which alarms fire. It might have lowered the decision threshold, lost sensitivity to weak true events, or picked up a source of false positives.',
        'Choose the safest recalibration for the observed failure mode.', 'raised an alert',
        [
          mechanism('Lower threshold', 'Alert frequency rises on ambiguous true positives and near-boundary negatives together.', 'Set the alert threshold using the costs of misses and false alarms.', 'Changing the threshold commonly trades false negatives against false positives. A good threshold depends on the task’s costs.'),
          mechanism('Weaker signal', 'Weak true events are detected less often while matched negatives look much the same.', 'Restore signal quality and audit weak true events.', 'Recall is the fraction of true positives detected. Its change can be invisible in an aggregate dominated by negatives.'),
          mechanism('Background artifact', 'False positives rise sharply in a particular environment while weak true events are largely unchanged.', 'Remove the artifact and audit by environment.', 'A subgroup of negatives can dominate false alarms. Average accuracy can hide a local failure.')
        ], [
          study('Run weak positives', ['Old weak true events', 'New weak true events'], [[.49,.81],[.73,.30],[.68,.67]], 'Use known positive events identical across versions.', 'Positive-only data measures recall for this specific kind of event.'),
          study('Probe near negatives', ['Old ambiguous negatives', 'New ambiguous negatives'], [[.18,.58],[.17,.18],[.21,.22]], 'Test hard negatives away from the suspected artifact.', 'A lowered threshold can add alerts on borderline negatives.'),
          study('Compare blank environments', ['Clean blanks', 'Noisy blanks'], [[.19,.22],[.17,.20],[.16,.64]], 'Evaluate both conditions under the updated classifier.', 'Two otherwise equivalent negative groups reveal an environment-specific failure.'),
          study('Measure total alerts', ['Earlier shift', 'Current shift'], [[.38,.53],[.38,.53],[.38,.53]], 'Shifts mix different prevalences of positives and environments.', 'A higher alert count can reflect event mix, thresholds, or errors.'),
          study('Audit with a fresh labeled set', ['Clean true weak', 'Clean false weak'], [[.80,.58],[.29,.18],[.67,.22]], 'Separate actual events from background before counting alerts.', 'Labeled contrasts support a confusion-matrix interpretation.', 2)
        ], 'Imagine lowering a smoke alarm’s threshold. Which error typically falls, which might rise, and which matters more in that setting?'),
      fieldCase('The Station Moved', 'Deployment review',
        'Validation was strong last month. A new deployment struggles. Is the change in the incoming mix, which cases are being labeled, or what counts as success?',
        'Locate the shift before deciding whether to retrain.', 'matched an independent audit label',
        [
          mechanism('Input distribution shift', 'Underrepresented night imagery is more common, while results are unchanged when comparing within a stable group.', 'Expand coverage of night examples and report subgroup performance.', 'A change in the frequency of familiar conditions can alter aggregate performance even if within-group performance stays steady.'),
          mechanism('Selective labels', 'Only flagged cases reach the normal audit, leaving a large unreviewed group.', 'Randomly audit flagged and unflagged cases for a fair comparison.', 'Selection into the labeled sample can hide performance on the cases never sent for review.'),
          mechanism('Target definition changed', 'The old and new audit criteria disagree for the same records.', 'Clarify the target and rebuild evaluation labels before training.', 'When the meaning of the target changes, a high score against old labels supplies little evidence about the new requirement.')
        ], [
          study('Stratify by conditions', ['Matched daylight', 'Matched night'], [[.85,.36],[.64,.64],[.62,.61]], 'Use a random audit with the current target and identical source rules.', 'Stratify rather than letting a change in subgroup mix masquerade as a within-group change.'),
          study('Audit the invisible work', ['Flagged records', 'Unflagged records'], [[.65,.64],[.85,.30],[.62,.61]], 'Match imagery and apply the same audit criteria to both groups.', 'Labeling depends on previous model decisions in a selective audit.'),
          study('Re-label the same records', ['Old criteria', 'New criteria'], [[.66,.64],[.66,.64],[.84,.32]], 'Have independent reviewers apply both Rubrics to the same examples.', 'A target-definition shift is visible even when inputs do not change.'),
          study('Aggregate two months', ['Previous month', 'This month'], [[.84,.57],[.84,.57],[.84,.57]], 'Use the station’s existing monthly report.', 'An aggregate drop is compatible with many kinds of shift.'),
          study('Run a second random night audit', ['Random daytime set', 'Random nighttime set'], [[.84,.39],[.65,.63],[.63,.60]], 'Use newly drawn records and both flagged and unflagged cases.', 'Fresh independent examples reduce the risk of tuning the diagnosis to one audit.', 2)
        ], 'Before comparing model scores from two months, write down the population, labeling process, and definition of success for each.')
    ])
  );
})();

(() => {
  window.AtlasRelay = {
    upgrades: [
      { title: 'Delayed retrieval drills', detail: 'Practice recalling procedures a day after learning them.', lens: 'Psychology', cost: 2 },
      { title: 'Filter isolated pulses', detail: 'Require a short pattern of consistent signals before dispatch.', lens: 'Neuroscience', cost: 2 },
      { title: 'Read back the landmark', detail: 'Ask the speaker to clarify which location they meant.', lens: 'Linguistics', cost: 1 },
      { title: 'Run a distinguishing test', detail: 'Change the map while leaving signs in place. Report the observed capability.', lens: 'Philosophy', cost: 2 },
      { title: 'Rehearse a common signal', detail: 'Get both shifts to agree on the cue and demonstrate how they use it.', lens: 'Anthropology', cost: 1 },
      { title: 'Audit fresh edge cases', detail: 'Check unfamiliar settings on data kept separate from training.', lens: 'Computer Science & AI', cost: 2 }
    ],
    shifts: [
      { title: 'The night dispatch', brief: 'An ambiguous request comes in during a noisy shift. The wrong remedy can waste the rest of your time window.',
        faults: [
          { upgrade: 0, signature: 'The operator scored 92% in rehearsal but forgot the route after four days away.', resolved: 'Operators recalled the route after a delay.' },
          { upgrade: 1, signature: 'The receiver registers handoffs even on blank input trials.', resolved: 'Isolated background pulses stopped initiating dispatch.' },
          { upgrade: 2, signature: 'Operators disagree: the call says “by the bank,” and the map shows a bank branch and the riverbank.', resolved: 'The speaker confirmed the riverbank.' }
        ] },
      { title: 'Two crews at the airlock', brief: 'Harbor and Ridge need to coordinate an equipment pickup. Diagnostics point to two bottlenecks.',
        faults: [
          { upgrade: 1, signature: 'Old and new radios both send stray single pulses. The intended contact signal always repeats.', resolved: 'The intended repeated signal got through the filter.' },
          { upgrade: 2, signature: '“Bring the box with the hook” means different objects to different listeners.', resolved: 'The readback confirmed which box and whether the hook was a tool.' },
          { upgrade: 4, signature: 'Both crews see amber. Ridge explains that it means wait and Harbor demonstrates it as go.', resolved: 'Both crews used and acknowledged the newly agreed cue.' }
        ] },
      { title: 'The director’s certification', brief: 'A perfect public demo is headed for broader deployment. Recover only claims that the evidence can support.',
        faults: [
          { upgrade: 0, signature: 'New staff pass while the instructions stay visible but cannot reconstruct them the next morning.', resolved: 'Staff could independently recall the procedure the next day.' },
          { upgrade: 3, signature: 'The two controller accounts predict opposite routes if you move the map’s goal and leave the signs alone.', resolved: 'The changed goal let the team distinguish planning from sign-following.' },
          { upgrade: 5, signature: 'Every high-scoring test reused sunny routes also present in training. The next shift operates at night.', resolved: 'Fresh nighttime routes exposed failures that rehearsal scores hid.' }
        ] }
    ]
  };
})();

(() => {
  const chapters = window.AtlasChapters;
  const relay = window.AtlasRelay;
  const investigations = chapters.flatMap((chapter, chapterIndex) => chapter.cases.map((entry, difficultyIndex) => ({
    ...entry, chapterIndex, difficulty: difficultyIndex + 1, id: chapter.id + '-' + (difficultyIndex + 1)
  })));
  const byId = Object.fromEntries(investigations.map(entry => [entry.id, entry]));
  const budgets = [6, 5, 4];
  const thresholds = [.70, .77, .82];
  const samples = { standard: 14, extended: 36 };
  const requiredContrasts = difficulty => difficulty === 3 ? 3 : 2;
  const idle = { id: 'idle', idle: true };
  const choices = ids => ids.map(id => ({ id }));
  const testAction = (test, size) => 'study-' + test + '-' + size;
  const samePredictions = test => test.rates.every(row => row.every((p, j) => p === test.rates[0][j]));
  const canAfford = (mission, test, size) => test.cost + Number(size === 'extended') <= mission.credits;
  const evidenceCount = (mission, entry) =>
    mission.evidence.filter(study => !samePredictions(entry.tests[study.index])).length;
  const hasSixLenses = cleared => chapters.every(chapter => chapter.cases.some((_, i) => cleared.includes(chapter.id + '-' + (i + 1))));

  function posterior(entry, evidence) {
    const likelihoods = entry.models.map((_, model) => evidence.reduce((log, result) => {
      const rates = entry.tests[result.index].rates[model];
      return log + result.counts.reduce((total, count, arm) => {
        const p = rates[arm];
        return total + count * Math.log(p) + (result.n - count) * Math.log1p(-p);
      }, 0);
    }, 0));
    const peak = Math.max(...likelihoods);
    const weights = likelihoods.map(log => Math.exp(log - peak));
    const total = weights.reduce((a, b) => a + b, 0);
    return weights.map(weight => Math.round(weight / total * 1e9) / 1e9);
  }

  function start(s, id, difficulty, hidden) {
    s.screen = 'lab';
    s.active = id;
    s.mission = {
      difficulty,
      hidden,
      credits: budgets[difficulty - 1],
      evidence: [],
      failures: 0,
      outcome: null
    };
  }

  function sampleCounts(probability, n, tools) {
    let result = 0;
    for (let i = 0; i < n; i++) result += Number(tools.rand() < probability);
    return result;
  }

  function recordStudy(s, index, size, tools) {
    const mission = s.mission;
    const entry = byId[s.active];
    const test = entry.tests[index];
    const n = samples[size];
    const previous = Math.max(...posterior(entry, mission.evidence));
    mission.credits -= test.cost + Number(size === 'extended');
    const counts = test.rates[mission.hidden].map(rate => sampleCounts(rate, n, tools));
    mission.evidence.push({ index, size, n, counts });
    if (!samePredictions(test)) {
      const gain = Math.max(...posterior(entry, mission.evidence)) - previous;
      s.reward = .13 + .1 * Math.max(0, gain) - .02 * Number(size === 'extended');
    } else s.reward = -.07;
  }

  function submit(s, chosen, tools) {
    const entry = byId[s.active];
    const mission = s.mission;
    const support = posterior(entry, mission.evidence)[chosen];
    const controls = evidenceCount(mission, entry);
    const threshold = thresholds[mission.difficulty - 1];
    const defensible = controls >= requiredContrasts(mission.difficulty) && support >= threshold;
    // A foundation case includes a revision round. Feedback depends only on public evidence.
    if (mission.difficulty===1 && !defensible && !mission.revising) {
      const moreStudies=entry.tests.some((test,i)=> !mission.evidence.some(e=>e.index===i) && canAfford(mission,test,'standard'));
      const hasSupportedChoice=controls>=requiredContrasts(1) && Math.max(...posterior(entry,mission.evidence))>=threshold;
      if (moreStudies || hasSupportedChoice) {
        mission.outcome={provisional:true,chosen,support,controls,defensible:false,cleared:false};
        s.screen='report';
        s.reward=-0.03;
        return;
      }
    }
    const matched = chosen === mission.hidden;
    // Publish a fresh field batch. This outcome is independent of the laboratory sample draws.
    const delivered = sampleCounts(matched ? .86 : .37, 20, tools);
    const cleared = matched && defensible;
    mission.outcome = { chosen, support, controls, defensible, matched, delivered, cleared };
    s.screen = 'report';
    if (cleared && !s.cleared.includes(s.active)) {
      s.cleared.push(s.active);
      s.findings[s.active] = { model: chosen, support, tests: mission.evidence.map(item => item.index), delivered };
    }
    if (s.oneCase) {
      s.terminal = cleared ? 'won' : 'lost';
      s.reward = cleared ? 1 : -1;
    }
  }

  function prepareRelay(s, tools) {
    s.screen = 'relay';
    s.active = null;
    s.mission = null;
    s.relay = {
      shift: 0, selected: [], outcome: null, wins: 0,
      faults: relay.shifts.map(shift => {
        const absent = tools.int(0, 2);
        return shift.faults.filter((_, i) => i !== absent);
      })
    };
  }

  function actions(s) {
    if (s.screen === 'map') {
      return [...choices(investigations.map(entry => 'open-' + entry.id)),
        ...(hasSixLenses(s.cleared) ? [{ id: 'open-relay' }] : []), idle];
    }
    if (s.screen === 'report') return s.mission.outcome?.provisional
      ? [...choices(['revise-report']), idle] : [...choices(['return-map', 'retry-case']), idle];
    if (s.screen === 'relay') {
      const board = s.relay;
      if (board.outcome) return [...choices(['return-map', board.outcome.ok ? 'next-shift' : 'refit-shift']), idle];
      const spent = board.selected.reduce((sum, i) => sum + relay.upgrades[i].cost, 0);
      const kits = relay.upgrades.flatMap((kit, i) => board.selected.includes(i) ||
        (board.selected.length < 2 && kit.cost + spent <= 4) ? ['kit-' + i] : []);
      return [...choices(['return-map', ...kits, ...(board.selected.length === 2 ? ['dispatch'] : [])]), idle];
    }
    if (s.screen === 'ending') return [{ id: 'return-map' }, idle];
    const entry = byId[s.active];
    const mission = s.mission;
    const studyActions = entry.tests.flatMap((test, i) => mission.evidence.some(result => result.index === i)
      ? [] : Object.keys(samples).filter(size => canAfford(mission, test, size)).map(size => testAction(i, size)));
    let reviews = mission.evidence.length
      ? entry.models.map((_, i) => 'file-' + i)
      : [];
    if (mission.revising) {
      const weights=posterior(entry,mission.evidence);
      const supported=reviews.filter((_,i)=>evidenceCount(mission,entry)>=requiredContrasts(1) && weights[i]>=thresholds[0]);
      if (supported.length || studyActions.length) reviews=supported;
    }
    return [...choices([...studyActions, ...reviews, ...(s.oneCase ? (mission.revising ? [] : ['withdraw']) : ['return-map'])]), idle];
  }

  function apply(s, action, tools) {
    const id = action.id;
    s.reward = 0;
    if (id === 'idle') {
      if (s.oneCase && s.turn >= 11) s.terminal = 'lost';
      return;
    }
    if (id === 'return-map') {
      s.screen = 'map';
      s.active = null;
      s.mission = null;
      s.relay = null;
      return;
    }
    if (id === 'revise-report') {
      s.screen='lab'; s.mission.revising=true; s.mission.outcome=null; return;
    }
    if (id === 'retry-case') {
      const previous = s.mission;
      s.screen = 'lab';
      // Retest the same mechanism with fresh draws so recovery can apply what the player learned.
      s.mission = { ...previous, revising:false, credits: budgets[previous.difficulty - 1], evidence: [], outcome: null,
        failures: previous.failures + 1 };
      return;
    }
    if (id === 'open-relay') { prepareRelay(s, tools); return; }
    if (id.startsWith('open-')) {
      const entry = byId[id.slice(5)];
      start(s, entry.id, entry.difficulty, tools.int(0, 2));
      return;
    }
    if (id.startsWith('study-')) {
      const [, index, size] = id.split('-');
      recordStudy(s, Number(index), size, tools);
      return;
    }
    if (id.startsWith('file-')) { submit(s, Number(id.at(-1)), tools); return; }
    if (id === 'withdraw') { s.terminal = 'lost'; s.reward = -1; return; }

    const board = s.relay;
    if (id.startsWith('kit-')) {
      const i = Number(id.at(-1));
      board.selected = board.selected.includes(i) ? board.selected.filter(index => index !== i) : [...board.selected, i];
    }
    if (id === 'dispatch') {
      const checked = board.faults[board.shift].map(fault => ({ ...fault, covered: board.selected.includes(fault.upgrade) }));
      board.outcome = { checked, ok: checked.every(fault => fault.covered) };
    }
    if (id === 'refit-shift') { board.selected = []; board.outcome = null; }
    if (id === 'next-shift') {
      board.wins++;
      if (board.wins === relay.shifts.length) {
        s.screen = 'ending';
        s.relayDone = true;
      } else {
        board.shift++;
        board.selected = [];
        board.outcome = null;
      }
    }
  }

  function observe(s) {
    if (!s.mission) return { screen: s.screen, cleared: [...s.cleared] };
    const entry = byId[s.active];
    return {
      screen: s.screen,
      active: s.active,
      difficulty: s.mission.difficulty,
      credits: s.mission.credits,
      target: thresholds[s.mission.difficulty - 1],
      contrastsTarget: requiredContrasts(s.mission.difficulty),
      evidenceCount: evidenceCount(s.mission, entry),
      models: entry.models.map(item => item.name),
      studies: entry.tests.map(({ title, rates, cost }) => ({ title, rates, cost })),
      evidence: s.mission.evidence.map(item => ({ ...item, counts: [...item.counts] })),
      posterior: posterior(entry, s.mission.evidence)
    };
  }

  window.AtlasField = { investigations, byId, evidenceCount, hasSixLenses, posterior, samples, thresholds, samePredictions, requiredContrasts };
  window.GAME_RULES = {
    init: () => ({ screen: 'map', active: null, mission: null, cleared: [], findings: {}, relayDone: false,
      relay: null, oneCase: false, terminal: null, reward: 0 }),
    actions,
    apply,
    status: s => s.terminal || 'playing',
    progress: s => s.oneCase ? (s.mission?.outcome?.cleared ? 1 : (6 - (s.mission?.credits ?? 6)) / 7)
      : (s.cleared.length + Number(s.relayDone)) / 19,
    phase: s => s.screen,
    tags(s, action) {
      if (action.id.startsWith('study-')) {
        const entry = byId[s.active];
        const lesson = 'K' + (entry.chapterIndex + 1);
        const index = Number(action.id.split('-')[1]);
        return samePredictions(entry.tests[index]) ? ['mistake:' + lesson] : ['rule:' + lesson, 'content:' + entry.id];
      }
      return [s.screen];
    },
    env: {
      observe,
      reward: s => s.reward,
      task({ difficulty }, random) {
        const index = Math.min(5, Math.floor(random() * chapters.length));
        return { id: chapters[index].id + '-' + difficulty, difficulty, mechanism: Math.floor(random() * 3) };
      },
      setup(s, { spec }) {
        s.oneCase = true;
        start(s, spec.id, spec.difficulty, spec.mechanism);
      },
      verify(s) {
        const outcome = s.terminal;
        return { success: outcome === 'won', outcome, score: outcome === 'won' ? 1 : 0 };
      },
      counterfactual(s) {
        const changed = { ...s, _rng: (s._rng ^ 0x193df01) >>> 0 };
        if (s.mission) changed.mission = { ...s.mission, hidden: (s.mission.hidden + 1) % 3 };
        return [changed];
      }
    }
  };
})();

// Deterministic teaching instruments. Each can be replayed without a browser.
(() => {
  function pulseTrace(gap, inhibited) {
    let potential = 0;
    return Array.from({length: 7}, (_, tick) => {
      const input = (tick === 1 ? 3 : 0) + (tick === 1 + gap ? 3 : 0);
      const inhibition = inhibited && tick === 1 + gap ? 4 : 0;
      const value = Math.max(0, Math.max(0, potential - 1) + input - inhibition);
      const spike = value >= 5;
      potential = spike ? 0 : value;
      return { value, spike, input };
    });
  }
  function classify(counterexample) {
    // As in the original sorter, ties favor color. Shape determines the labels.
    const training = [[1,1],[1,1],[0,0],[0,0]];
    if (counterexample) training.push([0,1]);
    const audit = [[1,0],[0,1],[1,1],[0,0]];
    const fit = (rows, feature) => rows.filter(row => row[feature] === row[1]).length;
    const feature = fit(training,0) >= fit(training,1) ? 0 : 1;
    return { rule: ['color','shape'][feature], training: fit(training,feature), n: training.length, test: fit(audit,feature), labels: audit.map(row => row[feature]) };
  }
  function sampleReading(entry, result) {
    const weights = window.AtlasField.posterior(entry,[result]);
    const rank = weights.map((value,index) => ({value,index})).sort((a,b) => b.value-a.value);
    const ratio = rank[0].value / Math.max(1e-12,rank[1].value);
    const same = window.AtlasField.samePredictions(entry.tests[result.index]);
    const kind = same ? 'same' : ratio < 3 ? 'uncertain' : 'leader';
    return { kind, leader: rank[0].index, runner: rank[1].index, ratio };
  }
  function threshold(level) {
    const signal = [2,3,3,4,4,5], blank = [0,1,1,2,2,3];
    const hits = signal.filter(n => n >= level).length, falseAlarms = blank.filter(n => n >= level).length;
    return { hits, falseAlarms, misses: signal.length-hits };
  }
  window.AtlasInstruments = { pulseTrace, classify, sampleReading, threshold };
})();
