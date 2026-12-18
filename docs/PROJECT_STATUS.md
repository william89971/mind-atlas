# Mind Atlas project status

**Current development checkpoint · 0.15.0** on `codex/mind-atlas-university`. The [execution record](execution.jsonl) tracks test results and follow-up. The [register](completion.json) maps 38 directive sections, 14 refinements, six decisions, original competencies, school investigations and advanced work. The [topic audit](subjects.json) identifies 92 missing topics, 180 partial and 57 strong for bounded skills.

The original course and milestone forms now survive expanded curricula. The diagnostic selector retains historical meanings and avoids ambiguous keys. New [case studies](COMPLETION-015.md) accompany every original unit. The follow-up accepts 12 limited course designs internally, including the two original introductory scopes. Nine courses, all eight school sequences, shared foundations and seven interdisciplinary programs remain partial. No outside accreditation, independent human evaluation or measured learning gain is claimed.

[Open the school index](../game/study/index.html#schools) for projects, offline materials and preparation. The [original Field Station](../game/index.html?field) is preserved. Production and the main branch are unchanged.

The [reader review](../game/study/index.html#review) exports submitted arguments, criteria and revisions for human judgment. The [optional private cue experiment](CUE-STUDY.md) compares retrieval with and without category hints. Personal results are not general evidence about memory.

## Previous checkpoint

**Workspace release 0.14.0** · [package](../package.json) · [verification](VERIFICATION.md) · [competency review](COMPLETION-014.md) · [sources](REFERENCES-014.md). This snapshot is for independent study. It establishes no production deployment, institutional affiliation, transferable credit or independently verified learning outcomes.

## Scope of this release

[Introduction](../game/study/index.html#course/intro) and [Change, rates & accumulation](../game/study/index.html#course/calculuslab) pass the internal instructional design gates for the bounded outcomes in the [matrix](COMPLETION-014.md). The remaining courses are partial. The two short courses now connect entry repairs, participatory calculations, interactive models, independent assignments and projects to written and numeric transfer cases a week apart. They require human review. Each of the six foundation courses also has an expanded first lesson, and paired uncertainty now has an explicit derivation.

[Scientific Python](../game/study/index.html#compute/science/samples) teaches basic programming through algorithmic modeling, numerical integration and secondary analysis of [grouped grades](REFERENCES-014.md#empirical-table-and-reproducibility). Recorded grades cannot establish a learning mechanism or teaching effect. The course mentor uses authored guidance and the latest saved practice response. Notebook debugging recognizes selected error names. It can miss logical faults.

## What learners can do

The [Academy](../game/study/index.html#academy) opens on [How do minds learn from experience?](../game/study/index.html#inquiry). Entry probes, local repairs, interactive calculations, linked experiments, recorded EEG, order-sensitive learning, argument mapping and a cumulative test lead into a reproducible study brief. Estimated work is 10–20 hours plus foundations and review. [The current curriculum](CURRICULUM.md#academy-of-inquiry) records changed competencies, assessment conditions and unresolved gaps. All courses remain partial under the new acceptance criteria.

[Today](../game/study/index.html#today) starts a study session or resumes existing work. The local planner connects prerequisites, goals, delayed calculations, course investigations and workshop briefs. [Research pathways](../game/study/index.html#paths) connect the six disciplines through three sequences.

- Decode synthetic directional activity, derive a two-variable loss and a scalar reverse pass, and compare regularized predictions against reserved observations.
- Reconstruct a published memory series, bootstrap paired differences, distinguish adjustment from selection and defend a position about causal preemption.
- Compare explanations of infant looking, edit syllable transitions and distinguish biased copying from differential parental contribution.

Learners can record settings, run editable programs, critique sources, sit cumulative cases and save a written defense. The offline guide uses the current objective and local materials. The [synthesis case](../game/study/index.html#milestone/synthesis) connects evidence across routes. Assessments distinguish observed help from unaided diagnostic calculations and include delayed retrieval. Explanations, implementations beyond public examples and independent projects require review.

The registry contains 21 courses with 82 lesson records, 45 lab models, 50 programming exercises and 89 reading guides, alongside six research workshops and an ethics case. The [curriculum](CURRICULUM.md) identifies partial coverage, prior knowledge and workload assumptions. Counts describe the inventory only.

The [Field Station](../game/index.html?field) retains the original Game-Anything campaign, research budget, predictions, evidence, recommendations, review, saved investigations and finale. The campaign uses invented rates. Its outcomes are teaching examples.

## Architecture and computation

- Static web applications share a [service worker](../game/worker.js). Core assets are installed from [the manifest](../game/assets.json). Updates wait until existing tabs and installed windows close. The current cache revision is `0.14.0-r1`.
- [Study program](../game/study/program.js) version 1.7.0 uses [save schema](../game/study/core.js) 2. Study and field records are local and separate. A Study backup does not restore the campaign. Export before changing browser, origin or version.
- JavaScript exercises and three-cell notebooks run in disposable workers. Core notebooks support JavaScript and MicroPython. [Scientific Python](../game/study/index.html#compute/science) adds CPython 3.13 via Pyodide 0.28.3 and NumPy 2.2.5. Run once online to cache the optional pack of about 15 MiB. Three inquiry assignments use fixed counts, sequences and real Oz recordings. Fourteen other linked analyses use up to two recent model settings or labeled default data. Export to freeze the analysis.
- Trusted classic scripts register content at startup. Synchronous local storage, fixed workshop shapes and positional audit keys constrain expansion. See the [engineering guide](DEVELOPMENT.md) for contracts and migration rules.

## Verification and limitations

Passed Node checks, Chromium and Playwright WebKit field, Study, workshop, pathway, inquiry and offline compute suites, selected Chromium axe audits, numerical checks and a Chromium upgrade fixture. See [verification](VERIFICATION.md) for exact scope and test defects fixed during development.

- Mentor provides authored responses and numerical checks. It cannot independently evaluate free writing. Inquiry transfers rotate 19 numeric variants per stage, with the same structure. Assistance is self-declared on protected work. Seven-day timing is a scheduling heuristic. No generative model is connected.
- Two baseline recordings from one participant permit descriptive comparison only. No behavioral learning task was recorded. The [evidence register](REFERENCES-013.md) covers data, attribution and online access limits.
- Injected reading-library failures reproduced the earlier campaign crash. A bounded retry or explicit recovery screen now preserves the save. The original interruption was not captured, so other causes remain possible.
- Earlier lessons vary in explanatory depth. Some guide options reuse existing content. Text is mainly English. Screen readers, physical Safari, Firefox and full accessibility conformance remain unverified.
- Browser eviction, quota and device memory can affect local records or the optional pack. Keep separate exports. Execution timeouts and disposable workers offer limited containment with no hard memory ceiling. Use trusted code. Arbitrary packages, SciPy and AI tutoring are unavailable.
- The numerical comparisons test stipulated models. No independent scientific review, external assessment of the projects or controlled learner evaluation has been completed. Two publisher links were restricted. Their guides identify the abstract-only evidence.
- Full prerequisite coverage remains incomplete, particularly advanced programming, proof, probability distributions and matrix theory. Population recordings, longitudinal inference, broader models of language and ethnographic fieldwork remain priorities.

## Current priorities

Prioritize distributions and sampling, paired inference, independent programming and external review. Test novice readiness and retention with appropriate oversight. Extend the research routes to independent data and richer computational models. Seek disciplinary, accessibility and reproducibility review. Follow the [roadmap](ROADMAP.md) and verify claims against current code before each release.
