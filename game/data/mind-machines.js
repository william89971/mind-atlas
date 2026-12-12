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
