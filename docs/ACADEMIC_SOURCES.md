# Academic sources and external resources

See [curriculum and software decisions](RESEARCH-015.md), [course-specific evidence](COMPLETION-015.md), [visual search provenance](PSYCHOPHYSICS.md), [scientific exercises](COMPUTING-015.md), [speech feature rights](BRIDGES-C.md) and [the cued-recall design](CUE-STUDY.md). Distinguish observed summaries, constructed exercises, simulations and forecasts. License details and correction notices travel with redistributed material. Record units, exclusions and the level of replication. A GitHub metadata label alone is insufficient to authorize reuse.

Use this policy when teaching a claim, choosing a medium, selecting data or deciding whether to build or adopt a tool. A source must help a learner do something or let a reviewer verify a consequential decision. Maintain a short learner-facing selection and a fuller contributor record.

## Research workflow

1. **Define the need.** Name the learner, prerequisite, observable objective, likely misconception and missing evidence. For engineering, name the mechanism or capability and the integration constraints.
2. **Search before building.** Inspect the existing register and local implementation. Search university sites, open educational resources, textbooks, scholarly literature, lectures, videos and GitHub as relevant. Revisit the search during implementation when a claim, model choice or technical obstacle changes and again before release for corrections, rights, broken links and dependency changes. A copy edit needs only relevant checks.
3. **Read and verify.** Prefer the original experiment for methods, an appropriate synthesis for scope, an authoritative text for exposition and current official pages for degree requirements. Check the actual passage, equation, table, release or video segment. Compare consequential or disputed claims with independent evidence. Look for errata, retractions, failed replications and credible rival interpretations. Distinguish a metadata check, abstract, excerpt and full text. Record uncertainty and access limits.
4. **Decide and build.** Document why to use, adapt, cite, defer or reject the resource. Write an original local explanation. Build an opportunity for self-exploration such as manipulating a parameter, testing an alternative premise or predicting a withheld observation. Connect the result to a question in the lesson and provide feedback. A link alone adds no instructional coverage.
5. **Verify in context.** Check the final URL, identity after redirects, relevant section, access requirements, learner controls, accessibility, offline fallback, attribution and rights. Test what happens when the link or embed fails. Record the reviewer, date or version, evidence and next check. Correct stale entries wherever they surface.

Never fabricate a citation, quotation, finding, license, timestamp, author, identifier, access date or review. A DOI or accessible page verifies neither a causal interpretation nor the quality of a method. Leave uncertain fields explicitly unknown and withhold an unsupported claim.

## Where to look

These are search leads. Inclusion here does not imply review, endorsement or permission to reuse.

| Need | Starting points |
| --- | --- |
| Coverage and objectives | Official UC Berkeley, Stanford and Carnegie Mellon materials, MIT OpenCourseWare, published syllabi, learning outcomes, problem sets and university lecture recordings. See the [curriculum crosswalk](CURRICULUM.md#official-evidence-consulted). |
| Foundations and alternative explanations | OpenStax, LibreTexts, Noba Psychology, Neuroscience Online, Neuromatch Academy and reputable scientific textbooks. Check the particular chapter, edition, references and illustrations. |
| Reasoning and interpretation | Stanford Encyclopedia of Philosophy, Internet Encyclopedia of Philosophy and Open Logic Project alongside primary arguments, replies and competing positions. |
| Visual or spoken instruction | University archives and official YouTube channels, Khan Academy, 3Blue1Brown and StatQuest. Compare notation and simplifications with a technical source. |
| Original evidence and replication | Peer-reviewed studies, systematic reviews, registered reports, supplementary methods, open scientific datasets, institutional repositories, OSF, Zenodo and linked code releases. Confirm provenance, terms and representativeness. |

### Video selection

When motion, demonstration or a second explanation serves the objective, search YouTube and the institution's archive for the topic and author. Verify channel ownership, date and version. Review the relevant section and surrounding qualifications for scientific accuracy, pacing, assumptions and relevance. Check captions against technical terms, mathematical notation, descriptions of visual steps, transcript availability, keyboard controls, paywalls and regional restrictions. Popularity is no evidence of accuracy. Record precise sections or verified timestamps for that edition. Flag unverified playback. Offer a text or diagram alternative.

### Rights, access and attribution

Check the license for each article, recording, figure, dataset, notebook, corpus, dependency and bundled asset. Code licensing may exclude examples, third-party images or data. Separate rights to link, quote, copy, adapt, translate, embed, redistribute and cache offline. Follow platform and embedding restrictions. With unclear rights, limit use to a permitted citation or link and author an original alternative. Record required credits, modifications, version and source availability. Preserve notices with distributed copies. Follow the [contribution terms](../CONTRIBUTING.md#review-and-governance-gates).

Label network, sign-in, paid and download requirements before a learner leaves the page. Avoid automatic third-party requests and tracking. Keep essential explanations and a usable activity local. Check dataset consent, disclosure risks, community authority, provenance, missingness, transformations and permitted use before acquiring or redistributing material. Research authorization and reuse rights are distinct.

## GitHub and scientific software

Before implementing an existing method, search GitHub by paper, model, authors, ecosystem and example. Compare a maintained implementation, an independent reference where available and the local need. Read the actual source and tests at a recorded tag or commit. Inspect documentation, issues, recent maintenance, advisories, release practices, dependencies, provenance and licenses. Never execute unreviewed installation scripts or notebooks on learner data.

Check equations, parameter definitions, units, boundary conditions, randomness, numerical solver, error tolerance, comparison data and scientific scope. Use an independent hand case or reference solution. Agreement between ports that share a bug is weak evidence. Evaluate browser support, bundle cost, interruption, memory, sandboxing, network requests, privacy, offline updates, export compatibility and long-term maintenance. Record alternatives considered and why adoption, a local implementation, a link or deferral serves learners. Benchmark again after version changes.

## Resource register

Keep the register in the following linked records. Give each entry a stable key. Edit one authoritative entry and reference it from lessons, reviews and release notes. Preserve older decisions with their version. Add new candidates and decisions here or in a linked subject or release record, including rejected options that materially influenced a design.

| Record | Scope and relationship |
| --- | --- |
| [Curriculum benchmarks](CURRICULUM.md#official-evidence-consulted) | Institutional objectives, textbook connections, preparation decisions and limits. |
| [Teaching evidence](EDUCATIONAL_STANDARDS.md#evidence-informed-decisions) and [evaluation](EVALUATION.md) | Instructional rationale, evidence boundaries and proposed outcome measures. |
| [Study program](../game/study/program.js) and [workshop guides](../game/study/research-sources.js) | The assembled `StudyProgram.papers` registry contains seven-field learner guides across packs. Lesson `refs`, model `ref` and workshop `refs` point to stable keys. Maintain contributor-only review fields here or in a linked register. |
| [0.14 course and data register](REFERENCES-014.md) | Lesson-level reading prompts, numerical programming, grade provenance and NumPy/SciPy decision |
| [0.13 source and software decisions](REFERENCES-013.md) | University cross-checks, readings, lecture access, EEG provenance and processing, MNE and WebLLM decisions |
| [0.12 source and software review](REFERENCES-012.md) and [course guides](../game/study/pathways.js) | Prior benchmark, authors, focused references, offline substitutes, access checks, licensing, software and deferral decisions. |
| [Academic evidence and GitHub decisions](REFERENCES-011.md) | Source checks and decisions on Neuromatch, Brian 2, jsPsych, Pyodide, JupyterLite, AllenSDK, PhET, Open Logic, NLTK, Mesa, scikit-learn and NumPy. Recheck terms and versions before fresh reuse. |
| [Data provenance](DEVELOPMENT.md#data-provenance) and [runtime notices](REFERENCES-011.md#distributed-runtime-and-source-availability) | Adapted Iris and retention data, transformations, component licenses and source availability. See also [project credits](../README.md#license-and-credits). |

### Entry format

| Field | Record |
| --- | --- |
| Identity | Stable key, decision and version, title, author or institution, year or edition, stable URL or DOI and precise section, timestamps or commit. |
| Learning fit | Course and lesson ID, objective, required knowledge, why this helps, what to predict beforehand, action afterwards and local alternative. |
| Evidence | Exact claim or use supported, source type, portion inspected, conflicts, limitations and cross-check. For software include maintenance, security and validation notes. |
| Access and rights | Network and account requirements, accessibility, license and evidence for the intended use, attribution, changes and embedding or copying limits. |
| Review | Check date or release, reviewer or pending status, link outcome, unresolved items and trigger for rechecking. Unknown rights prevent distribution. |

### Current examples

**passive · referenced in 0.11.0.** Gerstner, Kistler, Naud and Paninski, *Neuronal Dynamics*, [§1.3, Integrate-And-Fire Models](https://neuronaldynamics.epfl.ch/online/Ch1.S3.html). For [The missing spike](../game/study/index.html#work/neuro), prepare voltage units, exponential relaxation and stepwise updates. Predict the effect of doubling the time constant. Compare the passive equation to the local detector, halve the step size and explain the discrepancy. The section connects circuit assumptions with the model. A reset does not explain channel recovery. The text and model run locally. The linked book needs internet. Section and URL checked during this documentation pass. Link and original commentary only. Recheck if the chapter or solver changes.

**rowsview · integrated in [matrix transformations](../game/study/index.html#unit/columns), independent review pending.** Gilbert Strang, MIT OpenCourseWare, [Lecture 1, The geometry of linear equations](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-1-the-geometry-of-linear-equations/), 18.06 Spring 2010 course page, recording from 1999. Prepare simultaneous equations and ordered pairs. Connect [signed dot products](../game/study/index.html#unit/dotread) to matrix multiplication. Compare the row picture at 04:20–08:39 with the column picture starting at 08:39 through 16:41. The [MIT caption file](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/d292ec07b3ed5124ae1409dc520e61fe_J7DzL2_Na80.vtt) and lecture description establish the topic and boundaries. MIT provides a transcript link. Direct YouTube playback and accessibility of every visual remain unchecked. Internet required. No embedding or media redistribution proposed.

For an additional exercise, first predict whether two views of the same product can disagree. Offline, take rows (1, 2) and (3, 4) and input (2, −1). Row dot products give (0, 2). Combining columns gives twice (1, 3) minus (2, 4), also (0, 2). Change the second input to +1 and compare both routes again. Both should give (4, 10). Explain how a mistaken transpose would change the dimensions or values.
