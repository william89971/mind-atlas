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
