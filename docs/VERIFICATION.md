# Verification record

## 0.15.0 · University development checkpoint

Internal verification on 18 December 2026 by workspace clock. Linux, Node 24.22.3, Playwright 1.62.1, Chromium 151, WebKit 26.5, Firefox 153 and axe-core 4.10.3. Runs use isolated origins, synthetic entries and simulated elapsed time. See [the dated log](execution.jsonl) for the sequence of tests and corrections. The evidence describes tested behaviors on a development branch. No production, independent peer-review or learner-outcome claim follows.

| Check | Result and limits |
| --- | --- |
| Frozen baseline | The 181 files matched the archived manifest. The supplied diagnostic reproduced all three defects. [Historical forms](EXAM-HISTORY.md) and [misconception and exposure tests](DIAGNOSTICS.md) include before and after evidence. |
| `node agents/upgrade-015.cjs /path/to/baseline/game` | Chromium worker transition from the original 0.14 source preserved the study snapshot, run history and notes. Pre-upgrade copies and interrupted installs are separate from the academic form archive. |
| `agents/exam-browser.mjs` and `agents/diagnostic-browser.mjs` | All three engines passed the migration and diagnostic exercises. [Independent numerical references](DIAGNOSTIC-REVIEW.md) are internal checks. Remaining risks include familiarity with isomorphic prompts, shared devices and reported conditions. |
| `npm run test:studio` | Chromium passed. The concurrent WebKit run hit a navigation timeout. The separate rerun of `node agents/study-browser.mjs --webkit` passed through the final campus and persistence checks. |
| `npm run test:paths`, `test:workshops`, `test:inquiry` and `test:courses` | Chromium and WebKit passed the original pathways, experiments, teaching and transfer exercises. Chromium includes automated axe checks. |
| `npm run test:field` | Both engines passed campaign tests and the injected research script failure and recovery checks. The origin of the historic intermittent interruption remains unknown. |
| `node agents/rehearsals.mjs` | Chromium with the server stopped exercised all 82 repair disclosures, blocked empty predictions, recorded contrasts and incorrect and correct calculations, reloaded and validated 164 lab records and 164 practice attempts. |
| `node agents/written-journey.mjs` | Chromium with the server stopped exercised 97 first submissions, 97 denials one millisecond before eligibility, 97 changed submissions at seven simulated days, 194 review notes and 21 course projects. Checked visibility of 21 constructed errors and revisions, reader text export and full JSON restore after clearing the disposable study key. |
| `node agents/university-browser.mjs ENGINE` | Chromium, WebKit and Firefox reached all original cases, eight school experiments, advanced pages and seven programs offline after server shutdown. Tested damaged exercise bytes, recovery, student drafts, assistive conditions, routed navigation and 320-pixel width. Automated accessibility checks on selected Chromium views cannot establish complete conformance. |
| Numerical and scientific cross-checks | [Grouped visual search](PSYCHOPHYSICS.md), [ten model groups](REVIEW-A.md), [new notebooks](COMPUTING-015.md), and [course and school checks](COMPLETION-015.md). `npm run test:scientific` and `python3 agents/solutions-014.py` passed. The model audit isolated 30 deterministic first-crossing differences including two deadline decisions. Chromium checked earlier and corrected exports. |

All original campaign suites, the scientific reference suite and the three-engine university suite ran on the development branch. The nine preparation modules were exercised in the university suite. [The optional cued-recall study](CUE-STUDY.md) was added in the next cycle. Its browser test is now part of the university command. The last log entries record separate reruns. External source checks included the corrected PLOS table, eight speech WAV files, CMUdict and twelve PhysioNet recordings. The archive includes references and checks, with the upstream research files kept outside the distribution.

Three concurrent offline computation attempts exceeded the 30-second learner runtime limit. The timeout remains enforced. Run the full scientific suite with adequate processing capacity and without a parallel browser farm. The source archive contains the browser runtimes for study, not the Playwright automation binaries. Browser quotas, cache eviction, security isolation on hostile devices and long-term outcomes require separate investigation.

## 0.14.0 · Academic Excellence

Internal implementation checks, 16 December 2026 by workspace clock. Linux, Node 24.22.3, Chromium 156.0.8078.79, Playwright 1.62.1 WebKit and axe-core 4.10.3. [Reproduction commands](DEVELOPMENT.md#start-and-verify), [course review](COMPLETION-014.md), [external evidence](REFERENCES-014.md). The 0.13 baseline passed its Node checks before editing. Browser suites ran at integration checkpoints, with both engine scripts sometimes launched in parallel. Affected cases were repeated after fixes.

| Check | Observations |
| --- | --- |
| `npm test` | Passed campaign rules, manifest, model, graph, migration, assessment and source contracts. [Course calculations](../agents/faculty-check.mjs) independently specify the entry, repair, worked and both transfer keys, test numerical tolerance, chart boundaries, prerequisites, ordered objectives, semester-grade moments, XOR, current balance and integration errors. |
| `npm run test:courses` | Both engines passed [offline walks](../agents/faculty-browser.mjs) with the server stopped after installation. Entered an incorrect answer on all seven units, tried a repair, consulted the latest error, solved the steps, moved the figure by keyboard, recorded two lab settings and entered a draft. Submitted A with a wrong numeric answer and assistance, aged a disposable record eight days, then submitted B. Checked results, self-reported independence, escaping, reload, report, 320 px overflow and no automatic mastery changes. Selected Chromium axe scans found no violations under the tested WCAG A/AA tags. Also sampled the additional foundation pages and a stored notebook exception. |
| `npm run test:studio`, `test:workshops`, `test:paths`, `test:inquiry` | Both engines passed. Scope includes migration, labs, backups, assignment exchange, workshop work, inquiry, mentor modes and protection, transfer, narrow layouts and selected Chromium axe checks. The browser scripts supply inputs. No human learning was observed. |
| `npm run test:offline` | Both engines passed all 24 linked analyses and their graph checks after the initial runtime cache was populated. Checked the general science notebook online and offline, MicroPython, JS, stop, selected JS isolation checks and a graded worker. The first new notebook failed from a missing UI helper. A WebKit run during file assembly logged incomplete scripts. Fixed the binding, assembled the files and repeated full runs successfully. |
| `python3 agents/solutions-014.py` | Passed example solutions for the programming tasks including empty input, invalid counts, transition prediction, held-out loss, independent quadrature and two weighted grade comparisons. Starter cells run in the browser. This separate reference script runs in native Python. |
| `npm run test:field` | Chromium and WebKit passed original campaign regressions and transient and persistent asset-loss injections. Includes budget, interrupted study, reading revisions, saved state and offline navigation. |
| `node agents/upgrade-014.cjs /path/to/0.13.0/game` | Passed Chromium upgrade from the extracted previous release. Prior tab closure, new cache activation, campaign snapshot and Study notes and lab records checked offline. Other upgrade combinations remain untested. |

### Field Station failure mechanism

[Fault injection](../agents/field-recovery.cjs) blocks service workers on a disposable origin, saves a completed reading and returns HTTP 503 for the research script on reload. Against the 0.13 archive this produced an exception enumerating undefined lessons in teaching.js, an absent library in museum.js and a timeout waiting for the saved explanation. This establishes a sufficient mechanism. No network trace survives to identify the original interruption conclusively.

The [entry point](../game/field.js) now checks the reading dependencies before restoring or saving, permits a single retry of a missing script and offers explicit recovery if the library remains unavailable. A distinct request avoids reuse of a failed response. The service worker maps the retry back to the cached asset. The injected test verifies two requests, preserved saved text and unchanged stored data during persistent failure. The ordinary campaign tests separately exercise the installed worker. Arbitrary asset loss, storage eviction and total bundle corruption remain outside this guarantee.

### Scientific and visual checks

- Re-extraction of the UCI table gave byte-identical JavaScript. A weighted sum and second moment over 193 triples agree with the expanded record calculation. Mean final minus first = +0.506934 grade points, sample SD 1.820756 across 649 records. Excluding final zeros gives +0.686120 and SD 1.389726 for 634. A shift under outcome selection does not identify a causal effect.
- The exact integral of 2 + 3t² over [0,2] is 12. Endpoint averages over 2, 4, 8 and 16 panels have errors 1, .25, .0625 and .015625. The independent task changes function and interval. Learners must distinguish interpolation uncertainty from numerical error.
- Inspected desktop and mobile-width screenshots of the Academy, catalog, course, lesson, readiness, manipulable figure, mentor, assessment, laboratory, notebook, comparative briefs, Seminar and Knowledge Atlas. Extended the secant and added endpoint markers after the short line was obscured on mobile. Rechecked the figure. Removed a missing glyph and fixed the Academy document title at a line break. Three Chromium localhost navigations recorded DOMContentLoaded at 244, 191 and 223 ms on the development build. This does not establish real-device speed, installation cost or Web Vitals.
- Local Markdown files and anchors checked, and 138 distinct documented Study fragments opened in Chromium. Unit, course and workshop titles checked where applicable. Link access limits and licenses are recorded separately.

No physical device, screen reader, Firefox, comprehensive penetration test, untrusted-code guarantee, retention study, independent academic audit or assessment of an actual learner’s written work. The mentor uses authored rules. Human judgment remains necessary. Timed release uses the device clock and is not proctored.


## 0.13.0 · Academy of Inquiry

Local Linux, Node 24.22.3, Chromium 156, Playwright 1.62.1 WebKit and axe-core 4.10.3. See [setup](DEVELOPMENT.md#start-and-verify). Suites ran in development checkpoints using the individual Node commands behind the package scripts, including concurrent browser runs. Shared profile fixtures are synthetic. This work has no independent academic review, participant study or accessibility certification.

| Check | Observed result |
| --- | --- |
| `npm test` | Passed. Includes registered campaign, model, curriculum, migration and assessment contracts. [Inquiry checks](../agents/inquiry-check.mjs) cover entry keys, every allowed guided input, 19 forms per stage, wraparound, course bridges and references, order effects, known waves and invalid spectral inputs. |
| `npm run test:inquiry` | Chromium with selected axe audits and mobile-width WebKit passed with the HTTP server stopped after install. The [script](../agents/inquiry-browser.mjs) enters from the root, misses a fraction, opens targeted help, solves the repair and retries, changes all seven worked cases, submits transfer problems, varies EEG and outcome inputs, saves a project plan, edits a mapped argument, tests a protected cumulative exam, simulates elapsed time, rehearses a calculation with the mentor and restores a backup. Narrow pages tested at 320 px. |
| `npm run test:paths` | Both passed. Checked support rendering across the original lesson registry, mentor modes and protections, guided practice, saved stream changes and synthesis. Rendering checks do not rate pedagogical quality. |
| `npm run test:studio` and `npm run test:workshops` | Both engines passed Study and workshop regression journeys. Includes lab runs, code checks, recommendations, assignments, import, transcript and selected accessibility checks. |
| `npm run test:offline` | Both passed after initial runtime setup. The three new notebooks and fourteen previous NumPy analyses ran without a live connection. Numeric traces, worker interruption and isolation smoke tests passed. No claim of comprehensive sandbox security. |
| `npm run test:field` | Both passed on fresh rerun. The campaign exercised predictions, budget, evidence, finale, reading revisions, interruption, persistence and offline navigation. One intermediate Chromium run reported an undefined object and timed out retrieving an explanation after reload. Additional stack reporting enabled. The error did not recur in the full repeat or 30 consecutive offline reloads of a completed psychology design in a disposable Chromium profile. Cause unconfirmed. |
| `node agents/upgrade-013.cjs` with extracted 0.12.0 game directory | Chromium waited for the old client to close, activated the new cache, restored the campaign snapshot, museum, prediction, diagnostic and lab run offline, and accepted a new note. This exercises one version transition and a disposable record. |

### Independent calculations and observed defects

The direct positive-bin sum for a 10 Hz sine of peak 4 µV with constant offset 7 µV returns 8 µV². On S001 Oz, the independent NumPy FFT reference for 8–12 Hz mean power over 40 windows gives 280.629986 µV² open and 2501.687249 µV² closed. The JavaScript implementation matches to 0.000001 µV². The calculation concerns [two fixed excerpts](REFERENCES-013.md#empirical-excerpt-and-transformation). It does not identify a specific neural source or show that learning occurred.

The first notebook run printed NumPy scalar wrappers the graph reader could not parse. Explicit scalar conversion restored plotting. Browser journeys exposed a helper outside its scope and a form field collision with legacy practice. Both were repaired. The resource directory is outside the transcript records. Tests distinguish actual errors from a simulated return by reloading after the clock fixture changes the saved attempt.

Inspected Chromium desktop and mobile screenshots for Academy, course reading, inquiry, experiment, notebook, mentor, cumulative examination, Seminar, Knowledge Atlas and the study plan. A filled path obscured the EEG plot and a second string index truncated linked notebook headings. Fixed both, added regression assertions and inspected fresh renders. A separate Chromium width pass covered eleven routes at 320, 375, 768, 1024, 1280 and 1440 pixels without page-wide overflow. Axe checks use selected WCAG A/AA rules in Chromium. Physical touch devices, Safari, Firefox, screen-reader journeys, third-party media playback and all combinations of content and storage pressure remain unverified.

No calculation test establishes retention. Numeric transfer variants reuse a structure. Project drafts and reviews are local writing, with no automated open-ended grading. Recruitment, consent, observation and delayed learner evaluation remain separate work under the [evaluation protocol](EVALUATION.md).


## 0.12.0 · Connected pathways

Local Linux, Node 24.22.3, Chromium 156, Playwright 1.62.1 WebKit and axe-core 4.10.3. Browser checks used disposable loopback origins. The tests below ran during this cycle. The pathway suite, migration and Node checks were repeated after the last source-link edits. No production environment was changed.

| Evidence | Result and boundary |
| --- | --- |
| npm test | Passed. Campaign rules and behavior, course and graph contracts, generated competency map, supported backups, numerical and code references, delayed and assisted records. |
| npm run test:paths | Chromium and mobile-width WebKit passed after server shutdown. Checked route navigation, draft restoration after Escape, term lookup, guided practice, diagnostic help flags, playback, editable token persistence, all new lessons, all three course exams and the synthesis defense. Opened ten assistance options across the lesson registry. Text presence checks do not establish instructional quality. Selected Chromium axe checks passed. |
| npm run test:studio | Passed in both engines. Exercises the original Study tasks, registered lessons and labs, reference implementations, cumulative assessments, imports, recommendations, programming, offline navigation and narrow layout. |
| npm run test:workshops | Both engines passed after server shutdown, including chapter work, runs, code, assessment, project drafts and restore. |
| npm run test:offline | Both passed with the previously downloaded science pack. Executed all fourteen linked NumPy notebooks, including eight new analyses. Checked interrupted execution, selected worker boundaries, MicroPython, JavaScript and grading. Output markers and plotted series establish execution. Numerical checks are separate. |
| npm run test:field | Both passed campaign navigation, investigations, evidence, budget, interruptions, due review, offline notebook and responsive checks. |
| node agents/upgrade-012.cjs with the 0.11.0 game directory | Chromium upgraded from the prior cached release to 0.12.0-r1. The saved fixture retained field snapshot, runs and notes. User devices, other origins and older runtime versions were outside this test. |
| Documentation | Checked 577 local links across 23 Markdown files and loaded all 123 referenced Study routes in Chromium. This checks destinations and selected heading matches. External-source checks are listed separately. |
| Render inspection | Inspected Today, Campus, pathway list, lessons, causal graph, transformed grid, token editor, optimization and transmission plots, help, paper, project, synthesis and scientific notebook. Included 320–425 px layouts. Physical devices, screen-reader behavior, Firefox and full WCAG conformance are pending. |

### Reference checks

- [Pathway tests](../agents/path-check.mjs) compare 42 fixed answers and 308 generated answers to separate fixtures or expressions. Checked all nine ternary positions across 19,683 encodings, all sixteen alert settings, intervention and adjustment invariants, repeated-seed behavior, invalid values and parameter endpoints. These tests establish limited arithmetic and logical consistency.
- The wheel returns the programmed angle at all 24 noiseless nonzero-gain test directions and zero gain yields no defined direction. Central differences check both components at 27 objective settings. The deliberately unstable step increases the objective. The bootstrap fixture gives mean 1.5 ms and limits 0.25 and 2.625 ms. Copying observations leaves the whole-person procedure unchanged. Artificially independent copies narrow the interval in this example.
- Reran [independent Python fitting](../agents/check-retention.py) using PLOS XML, matching the 14 Table 3 values and all 28 held-out grid fits. Mean absolute errors over seven omissions were 0.063942 and 0.050007 for Dros, 0.116425 and 0.042072 for Ebbinghaus, exponential then shifted power. For the final Dros point the exponential performed better. This is an original reanalysis with nominal times and a specific grid. It cannot establish a population forgetting law.
- Fixed a model ID collision with the existing confidence lab, bounded nonnegative rates under jitter, repaired keyboard dismissal of the help dialog during term search, corrected prerequisite labels and delayed integrated rubric disclosure. Reran targeted checks. A smoke test initially mistook mathematically undefined directions and conditional probabilities for missing UI values. It now checks the empty-value markup directly.

These are implementation and internal numerical checks. Scientific validity of every model, independent academic review, realistic study time, learner accessibility and learning outcomes remain open. See [reference limits](REFERENCES-012.md) and [evaluation](EVALUATION.md).


## 0.11.0 · Independent rerun

Local Linux, Node 24.22.3, Chromium 156, Playwright 1.62.1 WebKit, axe-core 4.10.3. [Academic scope](COMPETENCIES-011.md) and [source decisions](REFERENCES-011.md). These results supersede the earlier WebKit offline limitation for the configurations below.

| Check | Outcome and boundary |
| --- | --- |
| npm test | Passed. Includes prerequisite and source links, legacy campaign contracts, parameter bounds, incompatible records, earlier models and new reference checks. The field simulations exercise decision rules and do not measure human learning. |
| npm run test:field | Passed in both engines. Original investigations, prediction and evidence workflow, budget use, responsive layout, offline notebook, interruption, resume and review. |
| npm run test:studio | Passed in both engines. Survey progression, labs, code, quiz variants, cumulative checks, project, imports, course and program navigation, field cross-navigation and layouts. Includes offline navigation with the HTTP server shut down. |
| npm run test:workshops | Passed in Chromium and mobile-width WebKit. After installation and server shutdown, traversed each workshop, entered chapter responses, recorded contrasting settings, visited linked notebooks, ran JS references, submitted both forms including an intentional mistake, wrote project drafts, reloaded and restored records. Tested search, ethics bounds and submission. Chromium additionally checked report and audit downloads and WCAG 2.0/2.1 A/AA axe rules on selected screens. No violations reported there. |
| npm run test:offline | Passed in both engines. Loaded CPython + NumPy, verified six files in cache, forced network offline with Playwright, reran the fit, ran each linked NumPy analysis including a pair of recorded psychology settings, checked MicroPython, JS, absent document and localStorage, manual interruption and a graded worker. This checks cached computation in the same context. Data eviction, full computer restart, real Safari, iOS, browser policies and low-memory devices remain unverified. |
| Upgrade | A repeated test exposed a race during immediate worker takeover. Replaced forced activation with waiting until old pages close. The corrected Chromium test passed three successive runs from the archived 0.10.0 game. Revisited the old page during the waiting phase and opened the new game offline. Compared campaign snapshot, museum, Study prediction, run and diagnostic. Use `node agents/upgrade-011.cjs /path/to/extracted-0.10.0/game`. The older 010 fixture is historical. |
| Visual inspection | Sampled desktop and narrow layouts including workshop navigation, lesson, data table, ethics and linked Python notebook. Automated layout checks cover other routes. No manual screen-reader, native touchscreen, Firefox or independent usability study. |

### Scientific verification

- Compared 36 keyed calculations with separate reference values or expressions. Perturbed answers must fail. Checked seven-day routing separately from marks. Written drafts and code originality remain ungraded. Browser journeys use reference solutions to check the software. They do not establish that a novice can learn unaided.
- Compared the iterated passive detector with the ceiling of the analytical crossing across drives and multiple time constants, sample intervals and clamp periods. Verified all 41 integer completions of the fictional missing-outcome case by the weighted average identity.
- Checked order bias with and without reversal, exact sign counts including ties, and both network derivatives by central differences at 54 input combinations. The NumPy line fit reproduces intercept 2.1, slope 2.6 and RMSE √0.05. These are synthetic fixtures.
- Checked finite relation counts by complement counting at sizes two and three, every synthetic stem label against a fixture, weighted evaluation versus new-type performance, and first-generation disagreement against an explicit binomial sum with absorbing endpoints. Verified deterministic replay and off-grid rejection.
- Software verification does not constitute independent scientific review, psychometric validation, reproduction of an empirical paper, security certification or proof of accessibility. The depth register states remaining academic gaps. The time model has no learner timing data.

## 0.10.0 release candidate

Local Linux checks, Node 24.22.3, Chromium 156, Playwright 1.62.1 WebKit and axe-core 4.10.3. See the [academic status](COVERAGE-010.md) and [pre-expansion audit](CYCLE-010.md). The baseline 0.9.0 Node and two browser suites were run again before changes.

| Check | Result and scope |
| --- | --- |
| npm test | Passed. Generated campaign rule match, eight frozen requirements, offline manifest, registration, graph traversal including cycle rejection, all worked program reference cases, course and scheduling checks. Additional 0.10 checks cover nine new exam keys by independent expressions, backup migration beyond 5,000 entries, diagnostic repeat and collision handling, interval arithmetic, seeded equivalence, stability, invalid control inputs and tree enumeration through ten tokens. |
| Field browser suite | Passed in Chromium and WebKit. Navigation, predictions, evidence, credit use, intervention, notebook, resume, offline and responsive paths. Field transition metrics are simulations of policies, not education outcomes. |
| Study browser suite | Passed in both engines with the test HTTP server shut down after installation. The suite traverses all course maps and independent cases, the 57 survey and extension lessons plus earlier pathways, exercises models and public programs, tests goals, diagnostic confidence, exam, persistence and restoration. New checks cover the program, four-question mixed form, evidence, tree inspector, paired replay, Python and JS notebook execution, stop, history and 320 px route samples. Chromium also reads back graph, trial CSV, protocol and notebook downloads. |
| Upgrade | Passed in Chromium from the actual 0.9.0 archive. Checked field snapshot and museum, Study note, diagnostic, lab record and offline cache replacement. The migration fixture is in agents/upgrade-010.cjs. |
| Accessibility | Chromium axe smoke checks on selected pages for WCAG 2.0/2.1 A and AA tags, keyboard slider operation and layout checks. This is not a WCAG conformance determination. |
| Offline caveat | Both engines ran the notebooks with the test server stopped. Chromium also executed the cached MicroPython notebook under Playwright forced offline mode. In that separate mode WebKit blocked the local worker for both JavaScript and MicroPython. The notebook reports runtime unavailability. This remains unresolved. Real Safari, iOS airplane mode and storage eviction need device tests. |

The first integrated tree browser assertion assumed the default five words after a previous saved interaction had selected six. The test now sets five by keyboard and expects 14 parses. The six-word count of 42 is checked separately. No test was removed to resolve that discrepancy.

Checks do not verify every derivation, every UI state, arbitrary user code, deadlines under memory pressure, physical device compatibility, network hosting behavior, independent scientific review, accessibility with a screen reader, accreditation, learning efficacy or long-term retention. Source links and original readings still require internet access. No production deployment or external review took place.

## 0.9.0 release candidate

The work was checked in a local Cloud workspace on Linux. See the [coverage report](COVERAGE-09.md) and [critical audit](CYCLE-09.md). No external scientific review, production deployment or measured learning gain has occurred.

| Area | Checked in this release | Limits |
| --- | --- | --- |
| Game-Anything and prior activity | Build parity, all eight frozen requirements, prior curriculum and cases, field campaign, nested study routes and recovery. Seeded policy totals remained 532/540 guided, 123/540 random and 173/540 scrambled. | Existing simulation metrics do not estimate learning. No separate upstream CLI suite. |
| Content | Lesson schema fields, objectives, prerequisite order, prior and current term IDs, references, lab and assignment IDs, interdisciplinary links, diagnostic generation, case structure and numerical reference outputs. | Structural consistency cannot establish truth, exam difficulty or novice comprehension. |
| Calculation | Passive equilibrium and conductance totals, threshold crossings, logic countermodels, ambiguity weights, category boundary, majority rule, absorbing state, policy tie, coding agreement, Brier loss and search timing. Exhausted 2,873 allowed single-unit weights and biases for XOR. Checked min, default and max parameter vectors for repeatability and finite outputs. | Tests cover named cases, not every continuous input or interaction. The neural, cultural and language examples are illustrative. |
| Empirical reuse | Reran the Python comparison against the PLOS manuscript XML. All 14 published values and 28 held-out predictions still agreed within the tolerances below. | A separate numerical implementation by the same author is not independent academic review. |
| Learning record | Plan budgets, incomplete investigation, unmet prerequisites, next-day retrieval, seven-day diagnostics, hint flag, weekly counter, exam and assignment validation, malformed records, round trips. | Device clock and editable local storage. A saved defense still requires human judgment. |
| Browsers | Playwright Linux Chromium and WebKit ran the shared Study suite offline after the test server stopped. Both traversed the nine courses, 23 new lessons, 17 distinct lab views used by those lessons, 13 new reference programs, nine prediction/reveal/revision sequences, cross-course exams, session planning, catalog search, transcript and backup restore. Prior suites cover remaining models and code. | WebKit used temporarily unpacked libraries with the Playwright host preflight skipped. No Firefox, physical iOS, production network or long-duration retention test. |
| Field station | Both engines passed navigation, saved notes, interruption, review, offline and responsive checks. Chromium exercised 180 study configurations, 36 transfer cases, 20 instrument modes and finale progression. | Automatic test inputs only. |
| Accessibility | Chromium axe-core 4.10.3 reported no violations for the selected WCAG 2.0/2.1 A and AA checks in tested states. Selected views were checked at 320 pixels in both engines. Reviewed desktop and phone screenshots. | No conformance claim. Screen readers, translation quality, contrast under user overrides and physical access methods remain to be examined. |
| Upgrade | Served archived 0.8.0 then changed to 0.9.0 at the same origin in Chromium. Verified prior campaign snapshot, museum record, prediction, run and diagnostic. With networking disabled, a new circuit lesson rendered and an edit persisted in the upgraded store. | Refresh existing tabs after worker activation. A different origin has separate storage. No downgrade support. |

### Scientific evidence boundary

The new reference guides point to UTHealth Houston, Michigan State, Noba, Essentials of Linguistics, Perspectives, Stanford Encyclopedia of Philosophy, a programming tutorial, a scoring reference and primary papers. Checked teaching pages and selected source sections, including the MIT linguistics syllabus. For several primary papers, checked DOI records and abstracts where available rather than reading every full text. Primary-source coverage is incomplete. None of the invented problem sets are observations of real participants or replications. The compact grammar has two candidate structures. The circuit is passive, the search latency is idealized and cultural transmission is a binary model. The app does not infer personal cognitive capacity.

### Reproduction

Run the commands in [DEVELOPMENT.md](DEVELOPMENT.md). The final browser checks used both invocations of the Study runner directly in parallel and the field package script. Run an upgrade rehearsal on a disposable loopback origin by serving the prior archive, saving sample work in both apps, then replacing the served files, requesting a worker update, waiting for the old cache to disappear and restarting offline. Compare the decoded field snapshot, museum, Study runs and diagnostics before and after migration. Automated workflows are present, but hosted CI was not run.

## Historical record for 0.8.0

Study content 1.1.0, storage schema 2, worker 0.8.0-r1. These are local results. No GitHub deployment, hosted CI run or independent peer review was performed.

### Implemented and checked

- Two paths with 11 lessons, 8 model labs, two optional personal experiments, 11 executable exercises, 21 reading guides and 33 glossary entries. New entry points include #course/memory, #guide, #assessment, #atlas/savings, #history, #seminar/memory, #builder/fit, #lab/retention and #recall. The original campaign and its separate progress remain available.
- `npm test` passed. The original policies again yielded 532, 123 and 173 successes out of 540 respectively. Eight frozen Game-Anything scripts passed. Added tests cover author contracts, graph references, 22 generated forms per topic, known probability forecasts, corrupted state, constrained imports, multiple seeds, balanced schedules, a perfect separation p of 2/924 and a tie p of 1. This is a finite test set.
- `python3 agents/check-retention.py` on the published XML matched all 14 Q values and 28 fitted holdout predictions. Absolute prediction differences were below 1e-7. On Dros, exponential and power mean absolute errors across omissions were .06394 and .05001. The 31-day errors were .03956 and .10015. Ebbinghaus means were .11642 and .04207. These are our descriptive fits. They do not reproduce the paper's model comparison.
- `npm run test:studio` and `npm run test:field` passed with Chromium and Playwright WebKit on Linux, with the WebKit library path and preflight caveat in the historical record. The extended offline suite covers both pathways, new reference code, a custom input, malformed input, absence of window, document and localStorage in the worker, assessment and delayed feedback using a test clock, hint persistence, portable assignments, text escaping, a resumed personal experiment, delay enforcement, JSON restore and navigation at 320 pixels. Chromium additionally checked SVG, trial CSV and assignment downloads. It swept the legacy configurations and finale. We did not run a full day in real time.
- Chromium axe checks reported no violations for the selected WCAG 2.0/2.1 A and AA rules and tested states, including new lessons, graph, evidence, planning, assignment, recall and discussion pages. Screenshots were inspected at desktop and phone widths. No automated audit establishes accessibility conformance.
- In a separate Chromium upgrade rehearsal, the archived 0.7.0 build saved a field observation, a notebook entry and a Study prediction on the same origin. After the worker updated, offline navigation retained the campaign snapshot and museum record. The old prediction was present and a subsequent edit saved schema 2. Unknown versions and malformed shapes are rejected. Export before switching browsers, origins or application versions.

### Partial capabilities and unknowns

This is a self-study release. The Atlas connects lesson topics, with a glossary and six historical episodes. The three seminars are individual writing environments. Teaching Studio assembles a bounded contrast using existing models and objectives. The code runner supports JavaScript and custom numerical cases. It lacks persistent multi-cell kernels, Python and unrestricted model publishing. Diagnostic success covers individual calculations. Responses and portfolios still require human assessment. Review the [audit](CYCLE-08.md), [official benchmark comparison](CURRICULUM.md) and [prospective evaluation](EVALUATION.md).

The data source was inspected directly. New readings use the PLOS paper, Noba, Berkeley Statistics 240, NIST, publisher records and DOI metadata including the testing-effect abstract. Full-text review of every linked source was not performed. Clinical, cross-cultural, population or educational effectiveness claims require much stronger evidence. No independent analyst, university endorsement, physical device, production deployment, full translation, screen reader, low-memory stress, Firefox or security penetration test is represented by these results.

## Historical record for 0.7.0

Local release candidate 0.7.0, study content 1.0.0, based on Git revision 91d8d9b. These are engineering checks and mathematical consistency checks. This release has not been externally peer reviewed, validated as a measure of mastery, or evaluated for transfer outcomes.

## Reproduced locally

- Node 24, Playwright 1.62.1, axe-core 4.10.3. The original build and learning checks passed. All eight frozen requirement scripts were independently replayed against the bundled Game-Anything kernel. The separate upstream Game-Anything CLI suite was not run.
- The informed policy cleared 532 of 540 seeded cases. Random choice cleared 123, and the informed policy with scrambled evidence cleared 173. These are simulation outcomes.
- Course checks validate prerequisite order, question structure, source links by key, glossary references, offline assets and the worked code examples. Calculation fixtures include normal quantiles, threshold direction, posterior probabilities, Wilson endpoints, repeated sampling, interval width, neuron decay, invariant means, iris fold sizes and deterministic search proportions. This is not a replication of published studies.
- Browser checks used Linux Chromium and Playwright WebKit. WebKit used locally unpacked dependencies and phone viewports. The Playwright dependency preflight was skipped because the libraries were loaded outside the system paths. Browsers were launched and exercised. A physical iPhone, installed Home Screen mode and real Safari remain unverified.
- The Study suite exercised two recorded settings, delayed recall under a test clock, all six lab controls, 200 repeated samples, CSV parsing, a paper critique, a reload mid-search, all six worked code examples, a timed-out loop, the cumulative exam, project commitment, backup rejection and restore into an empty store, run replay and offline navigation in both directions. The test origin was shut down after installation. Chromium also checked portfolio and JSON downloads.
- The original campaign suite covered notebook and legacy restoration, transfer scheduling, experiments, interrupted work, offline navigation and the six original research readings. Its Chromium-only sweep exercised 180 study configurations, 36 transfer cases, 20 instrument modes and a complete campaign through the three relay shifts.
- A separate manual test harness served the previous 0.6.1 workspace archive to Chromium, saved an experiment and note, switched the origin to the new files, updated the service worker and waited for activation. The campaign snapshot and museum record matched exactly. Study opened with networking disabled. A tab already open on the old version needs a refresh after activation.
- Automated Chromium axe checks for WCAG 2.0 and 2.1 A/AA tags reported no violations in the scanned states. These included the home screens, first lesson, six lab pages, intervals, library, reading, search, code, exam, project, notebook and field lab. This does not certify conformance. Screen reader sessions, translated layouts, all zoom levels and assistive-device testing remain open. The visual search itself requires vision, with a separate numerical lab available.
- Study and field navigation were inspected at desktop and phone widths. The separate first-lesson prototype was unchanged. The new browser suites target the shipped field and Study applications.

## Scope and limitations

The release contains one six-lesson sequence, six small interactive models, one optional single-person visual search, six programming exercises, 13 curated source guides and 25 indexed terms. The wider curriculum is a proposal. The experimental engine provides bounded model controls and a fixed search design. It does not provide unrestricted experimental scripting or human-participant infrastructure. The code exercises run JavaScript in a restricted browser environment. The project and debate prompts are self-directed. A local submission is not a public registration. Only the Study workspace has portable backup and restore.

No external deployment, upstream push, hosted CI run, production analytics or live user data collection was performed. See [development](DEVELOPMENT.md) for repeatable commands.
