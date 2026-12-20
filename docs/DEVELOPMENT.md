# Study workspace engineering guide

## University workflow

Use Node 24, `npm ci --ignore-scripts` and `npm test`. Keep the original browser commands below. Install all three pinned engines with `npx playwright install --with-deps chromium firefox webkit`. Run `npm run test:university` and `npm run test:offline` sequentially on limited hardware. Run the same computation checks on one engine with `npm run test:offline -- webkit` or `npm run test:offline -- chromium`. The default still requires both engines. For native scientific comparisons run `npm run test:scientific` with Python 3 and NumPy, plus `python3 agents/solutions-014.py`. Use `node agents/upgrade-015.cjs /path/to/untouched-0.14/game` with the baseline specified in [continuation.json](handoff/continuation.json).

After a subject mapping change, inspect `agents/subjects.mjs` and run `node agents/subjects.mjs --write`. Review the course decisions and update `docs/requirements.json` and the dated reviews before `node agents/university-check.mjs --write`. Default runs reject drift. Append verification evidence and a next action to [execution.jsonl](execution.jsonl). Never regenerate the original handoff manifest against the new tree. The original evidence is anchored to the handoff commit.

Stable case IDs and course memberships are part of the storage contract. Do not reorder specialization form v1. A change to prompt meaning needs an archive, a new key and migration fixtures. Keep original lab, computation and numeric tasks runnable. New stages may be written, numerical, observational or project-based. Preserve `Campus.needs` as the source of original prerequisites. Recheck worker revision and the full-download check together on release.

## Start and verify

Use [project status](PROJECT_STATUS.md) for the current snapshot and [quality standards](QUALITY_STANDARDS.md) for evidence requirements. Later sections give examples from successive course packs. Follow the current storage and runtime contracts for new work.

Serve the repository root with `python3 -m http.server 3000 --bind 127.0.0.1`. Open `http://127.0.0.1:3000/game/study/` or `/game/`. Serving just `game/` places Study at `/study/`. Use localhost or HTTPS for service workers. The runtime requires no npm install, build step, secrets or external services.

With Node 24, run the following from the repository root.

```sh
npm test
npm ci --ignore-scripts
npx playwright install --with-deps chromium webkit
npm run test:studio
npm run test:offline
npm run test:workshops
npm run test:paths
npm run test:inquiry
npm run test:courses
python3 agents/solutions-014.py
export ATLAS_CHROMIUM="$(node -p 'require("playwright").chromium.executablePath()')"
npm run test:field
```

The field runner defaults to installed Chrome. Set `ATLAS_CHROMIUM` for another Chromium executable. The Study scripts can use `ATLAS_AXE` for a local axe.min.js file. Browser checks use disposable loopback origins. See [CI](../.github/workflows/check.yml) for the release suite. Run contributed code without secrets.

For the current upgrade fixture extract a separate copy of 0.13.0. Run `node agents/upgrade-014.cjs /path/to/extracted-0.13.0/game`. Earlier numbered fixtures describe their historical transitions. Never use live learner data.

## Course work and transfer

[Faculty](../game/study/faculty.js) keys lesson records by stable unit ID. The order of each transfer form matches the course unit array. Preserve the meaning of both forms when updating the program. Version or migrate attempts before changing keys. The [checks](../agents/faculty-check.mjs) compare the graph, steps and both forms with independently supplied values. The [browser script](../agents/faculty-browser.mjs) stops the server after installation and simulates elapsed time by aging disposable records.

Schema 2 reserves `step-UNIT` for the latest guided step and `oral-COURSE-INDEX` for each submitted defense. Local timestamps, declared aid, confidence and responses survive the normal Study backup. Escape imported writing and validate the expected shape before rendering. Guided attempts and defenses do not mutate legacy mastery checks. Independent drafts use `solo-` and `thesis-`. Draft defenses stay in the form until submission. The last guided step is overwritten. New cases and evidence histories require explicit version design.

[PythonPath](../game/study/python-path.js) supplies three starter cells per assignment via the existing notebook. New IDs must avoid lesson and workshop collisions. Add a recognizable numerical output and a short printed vector to [offline checks](../agents/offline-compute.cjs). See the [extraction procedure](REFERENCES-014.md#empirical-table-and-reproducibility) and [independent examples](../agents/solutions-014.py). Do not interpolate dataset or user text into worker code.

## Academy entry and inquiry

The served bare root replaces the current URL with `study/#academy`. Use `?field` for the campaign. Legacy direct study entry still opens Today. The station, root and study entry remain under one service worker. The optional Python pack has a separate cache.

[Inquiry](../game/study/inquiry.js) defines the guided sequence, local repairs, links, worked steps, numerical models and evidence UI. Chapter positions and transfer generator indices are persistent. Append or version them before changing their meaning. Keep example, repair, resource, course bridge and mentor associations synchronized. Update [numeric checks](../agents/inquiry-check.mjs) and [browser journeys](../agents/inquiry-browser.mjs) with the content. The emitter in [extract-eeg.py](../agents/extract-eeg.py) is optional for maintainers. Run from the repository root with Python 3 and network access, compare the two EDF hashes before accepting any change, then verify the generated file and numerical references.

Schema 2 note keys store the current chapter, written work, recent difficulty and up to 100 calculation rows per chapter. A row holds time in milliseconds, variant index, answer, declared assistance and confidence. No notes are sent to a model. The portfolio combines these summaries and written responses. The study JSON preserves the underlying data. Export notebooks separately to freeze observations. Authored guidance uses local evidence and matching error patterns. Keep explanatory material out of assessment dialogs.

## Research pathways

- Register sources, assignment IDs and competency coordinates in [pathways.js](../game/study/pathways.js). See [decoding.js](../game/study/decoding.js) for the chapter contract. Each call registers a course lesson, local predecessor, cross-course skills, reading guides, glossary, derivation, bridge, three fixed calculations and a diagnostic generator. Add the course to the program and department lists. Preserve older IDs. Additional chapters change the length of saved exam arrays and require migration.
- Add numerical contracts and labeled traces in [path-models.js](../game/study/path-models.js). Scripts are trusted and load after research-code. Mirror that order in both check entry points. Include new assets in the offline manifest. Keep rows finite and rectangular. Apply separate reference checks in [path-check.mjs](../agents/path-check.mjs). Disclose synthetic data, algorithm assumptions, rights and measurement units.
- [Mentor](../game/study/mentor.js) reads local context on demand. Use authored practice for each new lesson. Keep exams procedural. Mark diagnostic help before showing content. Guided lesson attempts use an optional literal assisted=true field. Older records remain readable. Help does not measure book use, previously seen solutions or assistance outside the app.
- For scientific notebooks, use a key distinct from workshop IDs in computebook.js and a matching lesson in mentor.js. Start each analysis by parsing JSON and using the documented column order. Add a forced-offline execution test. Notebook inputs are regenerated from saved settings, so include the exported document and version when sharing results.
- The baseline coordinates are zero-based group and row indices in standards.js. Preserve order to protect saved records. Review remaining evidence in [academic-map.mjs](../agents/academic-map.mjs), then run `node agents/academic-map.mjs --write`. The default test compares the entire generated map against the checked-in document.

## Boundaries

- The original `game/` is a static classic-script application. `ga-kernel.js` owns seeded transitions. `rules.js` is generated. The field adapter and review system own the campaign and notebook. See [RUN.md](../RUN.md) for Game-Anything commands.
- `game/study/index.html` is a sibling application with a small hash router. The course, lab, library, project and review pages share a single local state. Browser back and forward operate on routes. `#unit/bayes/signal`, `#lab/iris`, `#paper/wolfe`, `#code/network`, `#search`, `#exam/signal` and `#notebook` are examples.
- Trusted author files register names on the page global. A program is data, not a downloaded plug-in. No remote code is loaded by the application. Changing the program does not require a framework build. Calculation and validation modules can be loaded in Node without a DOM.
- `study.js` owns document events and rendering. `models.js` computes outcomes from settings. `figures.js` produces plots, text and tables. `core.js` validates records and derives recommendations from the attempt log. `search.js` constructs reproducible target arrays. `code.js` contains learning tasks. Learner JavaScript runs only on explicit request in a disposable worker inside a sandboxed opaque-origin frame with restricted network access. The host tears it down after three seconds. Use learner-authored code only. This is not a multiuser execution service or a resource-proof security boundary.
- Navigation and selected controls have an English fallback in `locale.js`. Open `?ui=es#course` to preview partial Spanish chrome. The lessons, navigation descriptions and marking text are English. No full translation is claimed.

## Authoring contracts

Use `StudyCore.validateCourse` and `agents/study-check.mjs` as the executable contract. IDs use lowercase ASCII letters, digits and hyphens, starting with a letter. Preserve them across translations. Keep course material original and cite the paper that supports each claim.

| Change | Authoring location and required data |
| --- | --- |
| Reading | Add a unique key to `papers` in `program.js`. Use seven strings in order — title, attribution, URL, evidence status, prediction, original synthesis and challenge. A reading is automatically searchable and receives a persistent critique. |
| Lesson | Append an object to `units` with id, title, stage, requires (earlier unit IDs), lab, refs (paper IDs), code, objective, hook, predict, challenge, ideas (heading and text pairs), formula, takeaway, status, write, rubric and tasks. Start with `rates` as a working example. The renderer and notebook use the same ID. |
| Assessment | Supply three ordered triples `[question, numericAnswer, workedFeedback]` for practice, an alternate and a cumulative problem. The tolerance is about 0.0005. Use one unambiguous unit. Verify each by hand and include a transfer problem with a different surface context. The learner can view the source, so these are formative checks only. |
| Course | Add `{id, title, subtitle, units: ['rates','criterion']}` to `courses` with all prerequisites present and in order. When multiple courses exist a selector appears. Shared IDs deliberately share progress. Use distinct IDs for different learning evidence. The current SVG map is designed for short pathways. Inspect larger graphs at phone width. |
| Concept | Add `[term, definition, diagnosticQuestion, unitId, sourceId]` in `terms.js`. Link to the most relevant course unit. The library indexes all fields and the unit shows its own glossary. |
| Computational exercise | Add `[name, instructions, starter, workedSolution, tests]` to `StudyExercises`. Implement solve. Tests are arrays of `[arguments, expected]` with finite numbers or nested numeric arrays and absolute tolerance 1e-6. Include a failure case and test the starter as well as the reference. |
| Lab | Add a pure function to `models.js` and register `{title, pillar, ref, controls, run, limit}`. Each numeric control is `[label, minimum, maximum, step, default]`. Include a seed for stochastic work. Add its summary and accessible renderer in `figures.js`. Optional `rows` are pairs of binary truth and numeric score for CSV export. Settings, replay and validation use the registry automatically. A new response modality such as visual search needs its own adapter. |

## Storage, updates and limits

Study uses `mind-atlas-study-v1`. The field keys and snapshots remain untouched and are not imported with Study. Backup JSON includes the course version, setting records, predictions, dated project commitments, local visual search choices, numeric attempts, exam answers and text drafts. Data analysis CSVs stay in memory. TXT is human-readable and JSON is for restoring. Import validates supported versions and schemas, rejects files over 20 MB and requires confirmation before replacement. A conflicting storage event stops autosave in the stale tab. Private browsing, quota and browser eviction can cause loss. Export before changing origin or browser.

Keep release, program, save schema and worker cache versions distinct. Bump the program version when scoring or model meaning changes. The [loader](../game/study/core.js) accepts schema 1 with program 1.0.0 and schema 2 with 1.1.0, 1.2.0, 1.3.0, 1.4.0, 1.5.0, 1.6.0 or the current program 1.7.0. It migrates supported backups in memory before validation. Check [assignment compatibility](../game/study/builder.js) separately. Preserve older backups, item meanings and source versions. Never restore arbitrary kernel objects or reinterpret earlier scores silently.

Add required runtime files to `game/assets.json` and bump the cache revision in `game/worker.js` for shipped asset changes. Keep the optional science pack separate. The worker installs the complete core bundle and waits for existing tabs and installed windows to close. Reopen to activate the update. Test both entry routes on fresh and previously installed origins.

## Data provenance

R. Fisher (1936), [Iris, UCI Machine Learning Repository](https://doi.org/10.24432/C56C76), [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/). The local adaptation is in `game/study/iris.js`. Source [ZIP](https://archive.ics.uci.edu/static/public/53/iris.zip), member `iris.data`, SHA-256 `6f608b71a7317216319b4d27b4d9bc84e6abd734eda7872b71a458569e2656c0`. Keep rows 51 through 150 in order, take the third column in cm, encode versicolor as 0 and virginica as 1. The lab selects a test fold by zero-based index modulo five. The other four folds form the training group. The app never estimates psychology from flower measurements.

The normal CDF uses the Abramowitz and Stegun 26.2.17 approximation. Inverse values use bisection. Observed proportions use raw counts, the displayed finite d′ uses a half-count correction in each cell, and Wilson bounds use the two-sided 95% normal critical value. Separate rates do not give a confidence interval on their difference. Repeated-sample plots use 200 Bernoulli samples from a separately initialized stream. Search trials have fixed numbers of targets within randomized blocks. Participant records are not uploaded or pooled. See [review guidance](../CONTRIBUTING.md) before making empirical claims.

### Retention data and independent check

J. M. J. Murre and J. Dros (2015), [Replication and Analysis of Ebbinghaus’ Forgetting Curve](https://doi.org/10.1371/journal.pone.0120644), PLOS ONE 10(7), e0120644, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). We selected the Dros and Ebbinghaus columns of [Table 3](https://doi.org/10.1371/journal.pone.0120644.t003), in that order. Nominal delays in hours are 1/3, 1, 9, 24, 48, 144 and 744. Positive savings means less time relearning. No smoothing, pooling or interpolation of the published Q values. The teaching fits, grid, residuals and plot are original analyses. Keep this attribution with exported data. The XML checked on 2026-12-11 had SHA-256 bd02628ee0accad296b71400abc6a7e2c244f2d81b2bdb0421ca574a6b6ccf04.

Optional independent verification requires Python 3, Node and the specific [PLOS XML document](https://journals.plos.org/plosone/article/file?id=10.1371/journal.pone.0120644&type=manuscript). Run the following outside the browser. No network download is part of CI.

```sh
python3 agents/check-retention.py /path/to/manuscript.xml
```

For each holdout, the JS model minimizes training squared error over the stated 400-point rate grid, solving the amplitude analytically. Python contracts the interval [0,1] at each rate. The implementations share the grid and input. This checks code, transcription and arithmetic. It does not validate assumptions of constant error variance, independence, transport to other learners or superiority over untested models.

### Adding to the academy

1. Start with [the lesson schema](../schemas/lesson.json) and the package in `game/study/memory.js`. Load classic scripts in dependency order in Study HTML and both Node runners. Include runtime files in the asset manifest. Register the new course before Core captures its version. Use trusted, reviewed code only.
2. Add a pure lab operation, controls and source to the model registry. Optional `figure(params,result)`, `summary(result)` and `csv` header let a package supply its own plots, text and row export. The forgetting and reversal labs demonstrate the interface. Never pass untrusted strings into plot markup. Use units in the control labels and a table alternative. Check exact defaults and replay with previous recordings.
3. Define a deterministic item generator in `assessment.js`. Preserve the meaning of historic indexes. A changed bank needs explicit migration or a new package version. Add a misconception and worked rule. Link the topic across disciplines in `Academy.connections`. Index concepts and cite appropriate sources for methods as well as observed effects. Add known-answer checks and a representative full interaction.
4. The teaching exchange uses [assignment JSON](../schemas/assignment.json). `Builder.valid` enforces shape, current IDs, exact bounds, step and distinct values. Shape alone cannot check these registry relationships. The UI assembles the transitive prerequisites, paired model inputs, selected reading, implementation and check. The file contains no responses. Import is limited to 20 KB and changes no runs until the student explicitly submits a prediction. Other controls use model defaults. Reproduction requires the same version. Adding novel model code still requires source review.
5. Use the review gates in CONTRIBUTING. Schemas are editor contracts. The Node suite checks field coverage and reference integrity, plus the running validators, without a third-party JSON Schema engine.

### Persistence and execution details

Schema 2 adds `checks` and `recalls` to the existing Study key. Prior scores, settings, field keys and prediction text are preserved. Earlier data are converted in memory before validation and written on the next save. Keep an old backup before switching versions. Downgrades are unsupported. Never load two application versions against the same store at once. The former per-log 5,000-row check was removed in 0.10 to preserve larger histories. Backup import remains limited to 20 MB. Device quota may be much lower. Large archives still need paged storage and retention controls. Keep a small backup and export regularly.

A recall schedule uses a deterministic pseudorandom shuffle from a local seed. Practice entries are 1 or 0 for recall and null for reading. The final score array follows test order. CSV joins use item index. Waits use the local clock, which can be changed. The end time includes final responses. This is not instrument-grade timing. Under the ideal balanced assignment model, all 924 allocations receive equal weight. A finite pseudorandom seed approximates the allocation mechanism. The exact reference distribution is conditional on fixed binary outcomes and no spillovers. The design does not eliminate order, guessing, typing, accessibility or carryover effects.

A custom computation is a single exported function case. Enter an array of arguments such as `[[1,1,0],0.5]` for the update exercise. Only numeric arrays are accepted for custom inputs. The JSON export records source, arguments, displayed output, time and version. It is separate from the backup. The Studio never automatically executes files or connects to remote grading services. Untrusted scripts may fabricate output, hang or exhaust resources. A disposable frame and deadline limit ordinary failures. Do not treat these protections as a general sandbox for malicious code.

Keep expensive rendering scoped to the active view. The local item, hint, feedback and recommendation functions should remain usable without sharing a whole notebook.

## Survey courses and extensions

Migration preserves existing IDs, settings, score keys and item generators. New case results reuse the exam log and the notes store. The transcript interprets editable local records and cannot be authenticated.

### Worked contribution pattern

Use the actual **conventions** lesson as a small reference contribution.

1. Read the source guide `evolution` in `game/study/sources.js`. It specifies the linked article, type of work, prediction, interpretation and challenge. Attach sources to each individual claim where a lesson combines bodies of evidence. Record the chapter, evidence limitations and licensing in the contribution. Keep copyrighted reading material at its source.
2. Open `game/study/culture.js`. The course call sets the course ID, title and guiding question. Each teach call registers a lesson, one linked term, a diagnostic generator and an interdisciplinary connection. By default the preceding lesson is the prerequisite. Explicitly supply requires for a different graph. A key, name and reference list become the id, title and refs in the [lesson contract](../schemas/lesson.json). The three tasks are original practice, alternate and cumulative problems. Keep the prompt, correct numerical value and worked solution together. The diagnostic probe receives an integer from 7 through 17 and a context flag. Return question, number, distractor, misconception feedback and worked advice.
3. In `foundation-labs.js`, trace the pure `transmit` operation from controls to the seeded simulation, deterministic expectation, text, figure and tabular export. Keep variables and units explicit. Include an example with an analytically known result. At p = .6 and majority-only copying with no reversals, the next deterministic share is .648. In a stochastic run do not require the sample to equal that number.
4. See `projects.js` for the corresponding `diffusion` programming assignment. Supply test cases, solve implementation, transfer prompt and an expected failure mode. A learner should be able to compare results with the lab. Use only numeric inputs in the custom worker. Results are formative. Avoid a claim of secure grading.
5. New courses also need a sequence position and strand in `degree.js`, an independent case in `practicum.js`, relevant topic links, and review of the compact six-pillar navigation. The six survey positions and their illustration are intentionally fixed. Add elective courses outside those positions. Set author script order in Study HTML and both Node runners. List all runtime files in the offline manifest. Keep every new case fictional unless provenance, rights and protections support real data.
6. Run `npm test` and the applicable browser suites above. The Study runner imports the foundations browser scenarios. Extend these with your own unknown-input checks, small-screen test, offline run, exported evidence and migration cases. The actual contribution checklist is in [CONTRIBUTING.md](../CONTRIBUTING.md).

### Study plan and limitations

`Degree.plan` considers due checks from all courses, then misses or assisted attempts, unfinished work in the prioritized course and the next investigation in sequence. It traces unprepared prerequisite calculations back through the selected course. Recommendations never prevent access. The tutorial and time budgets are suggestions. A scheduled lesson practice and a seven-day diagnostic are different instruments. The planner uses dates on the current device. The weekly display counts distinct local days with one of the specified saved activities since Monday. It is neither attendance verification nor an estimate of learning time.

Before expanding any runtime, measure cold and offline startup on mobile, interruption, quota failure, network boundaries, package integrity and reproducibility against the same assignments.

Data are loaded eagerly. Runtime rendering is scoped to the active route. A successful initial load is required to install offline assets.

## Course and laboratory packs

Use this pattern for quantitative courses. For workshops, see [adding a workshop](#add-a-workshop).

1. Register readings in a course pack with the seven-field source layout in `study/college.js`. Include stable links, author, status, a prediction, an original commentary and a critique. Keep literal quotation and data rights separate.
2. For a new model use `instruments.js`. Supply named parameter tuples (label, lower bound, upper bound, increment, default), assumptions, headers, a pure computation returning rows, summary and accessible diagram. Provide a documented seed if random. Every numeric output must be finite. Add a hand-derived fixture, an independent boundary test and accessible text or table. The paired lab currently supports the diffusion engine only.
3. Register code using `CollegeCatalog.project` as in `implementations.js`. Supply a problem, argument list, executable reference and nested arrays of arguments and expected answers. Test failures and edge conditions. Never run imported learner code in the host.
4. Use the course adapter in `college.js` or the named-field survey adapter in `foundations.js`. See `quantitative.js` for a complete course, including the case, capstone and diagnostic function. The quantitative adapter calls the item function with 5 and 6 for scaffolds. Its diagnostics use 7 through 17. A second context is optional. The practice pair and exam are separate. Preserve item meaning across upgrades or migrate historical answers explicitly.
5. Keep prerequisite IDs unique. Local edges follow course order. Cross-course edges are on entry lessons. `Campus.visit` traverses both, rejecting missing vertices and cycles. `Campus.graph` exports learning targets and evidence. Add an elective to the institutional and Berkeley maps deliberately. Update the deferred script list, assets, Node import lists and worker revision when splitting packs. The current loaders still have manual ordering.
6. Use the [current commands](#start-and-verify) and test version replacement when storage, asset loading or scoring changes.

### Notebook and storage boundaries

The notebook in `computebook.js` recomputes the selected prefix of three cells in a fresh worker. The full Study backup retains current cells and recent runs. Individual notebook exports and protocols are inspection artifacts. Check them for personal information before sharing. The MicroPython heap is 1 MiB. See [runtime and trust boundaries](#runtime-and-trust-boundaries) for execution limits.

The interpreter is the unchanged base WASM and JS loader from `@micropython/micropython-webassembly-pyscript@1.29.0-6` (MIT, see `game/runtime/LICENSE.txt`). SHA-256 for micropython.mjs is `26cc7a99064a16518ab9a695e848efb248bfce504aee56ae73b2af35f3dcbf8b`. For micropython.wasm it is `d5913c9327072e71d3e7a2e9384ea326f7d784bcc2f50a01b602c52bd2bdcafd`. This small runtime supports Python syntax and built-in modules, not full CPython or scientific package installation. JavaScript remains the assignment language. The separate CPython pack supplies NumPy.

The program settings, last run hints, editable work, notebook logs and experiment specifications use reserved keys in the existing notes dictionary. They are learner-controlled strings. Parse metadata defensively. Malformed optional logs are ignored, and they never execute on import. Data export is local. Cloud previews are temporary origins. Back up before moving to another server.

## Research workshops and numerical notebooks

Use localhost or HTTPS, retain all runtime files, preserve original bytes and serve appropriate MIME types for JavaScript, JSON and WebAssembly. Follow [storage and updates](#storage-updates-and-limits) for compatibility.

### Add a workshop

1. Define a stable key in the workshop registry. In standards.js preserve existing row positions because note keys include them. Add dependencies in depth.js using a primary row and supporting objectives. When inserting or reordering, migrate note keys or use a stable identifier first. The searchable audit deliberately distinguishes the 0.10 baseline from subsequent teaching. Update the external register with the same evidence.
2. Register a seven-field reading guide in research-sources.js. Use a stable key, title, bibliographic attribution, URL, evidence class, reading question, original explanation and transfer question. For new language packs preserve keys and mathematical conventions. New workshop prose is English only.
3. In research-models.js declare bounded numeric controls, units, a default seed when random, a limitation statement, column names, a rectangular numeric result, a textual summary and an accessible figure. Retain the table and CSV order. Supply boundary cases and a separate oracle. New scripts must appear in Study HTML, the asset manifest and Node loader lists.
4. In research-code.js register the JS assignment through CollegeCatalog.project with a signature, specification, reference and public examples. Use the corresponding model and program IDs in workshops.js. Each chapter holds a heading, two teaching passages, equation or proposition, interpretation, prompt and worked feedback. Include a protocol, three paired numeric items with explanations, a written problem and model reasoning, and four deliverables. The current renderer is specialized to these dimensions.
5. Add an analysis to computebook.js with prediction, two Python cells and interpretation. The first cell parses JSON through Pyodide globals. Only the last two matching parameter sets, timestamps and deterministic numeric rows are passed. With no saved condition the labeled practice sample comes from defaults. Language plus workshop IDs namespace independent code and log histories. Export the notebook at analysis time to freeze data. Later runs regenerate observations using the installed model version. Large output and long histories are truncated. Archive CSV, notebook JSON, Study backup and versioned source together.
6. Extend agents/depth-check.mjs, depth-browser.mjs and offline-compute.cjs. Cover both forms, changed inputs and the saved-report route. See the [test record](VERIFICATION.md). Use a second reviewer for empirical claims, numerical references, cultural interpretation and rubric quality. Record disagreements and leave scientific review open until resolved.

### Runtime and trust boundaries

MicroPython belongs to the core offline installation. Optional CPython uses six locally hosted files checked by SHA-256 against the pack in computebook.js. Keep the wheel digest aligned with the Pyodide lock. Bump the pack cache namespace on upgrades. The UI reports file presence. Each execution rechecks bytes. Corrupt entries are evicted on mismatch. Reconnect to repair incomplete installations. The cache is browser-managed and may be evicted.

A disposable data URL worker runs in an opaque sandboxed iframe with network connections denied by CSP. The parent passes source as a value. Python loaders read packaged bytes from memory. Limits are six seconds for lightweight notebooks and thirty seconds including startup for scientific Python. This is intended for trusted study code. There is no hard memory ceiling, assurance against resource exhaustion, or independent sandbox audit. No remote package installer, persistent Python filesystem, SciPy, pandas, Matplotlib or Jupyter kernel is provided. See [runtime notices](REFERENCES-011.md).

Before expanding to thousands of modules, introduce lazy pack loading with versioned prerequisites, stable row IDs, typed assessment logs, indexed search and larger transactional local storage. Client-side answer keys cannot secure high-stakes exams.

## Reproduce the source snapshot

From a clean extraction, verify `sha256sum -c SHA256SUMS`, run `npm test` with Node 24 and serve `game/` as described above. Run `python3 agents/source-archive.py ../repeat.zip` with a new output path. The script uses the released file list, sorted paths, fixed permissions, compression and dates. Compare with the distributed ZIP using the same Python and zlib versions for byte equality. Compare the file checksums across compression environments.

In a Git checkout the default is the tracked file list. When preparing a release from a worktree with new files, inspect every additional file and pass a reviewed path list with `--files`. Check the resulting archive independently. Exclude private work, learner records and development dependencies.

