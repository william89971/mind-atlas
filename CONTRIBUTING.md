# Contributing to Mind Atlas

Start with one learning objective or a reproducible problem. Check [current status](docs/PROJECT_STATUS.md) and [priorities](docs/ROADMAP.md) as needed. For teaching changes, use the [educational standards](docs/EDUCATIONAL_STANDARDS.md), [curriculum](docs/CURRICULUM.md) and [worked example](docs/DEVELOPMENT.md#worked-contribution-pattern). For software, see [engineering contracts](docs/DEVELOPMENT.md) or the [field guide](RUN.md). Record references and reuse decisions in the [source register](docs/ACADEMIC_SOURCES.md#resource-register).

## University evidence

Use the [course decisions](docs/COMPLETION-015.md) and [subject inventory](docs/subjects.json) to identify a performance that needs work. Submit one worked derivation, an error that exposes a specific misunderstanding, a repair, a changed independent problem and a delayed test. Specify what a reader must reject. Include scientific references, data rights, a reproducible check and accessibility evidence. Record prior exposure and help separately from correctness. When an item changes meaning, preserve the original scoring logic under its existing version and add a migration fixture. Cross-agent checks count as internal review. See [the checkpoint](docs/CHECKPOINT-015.md) for test and packaging commands.

## Prepare a contribution

1. Identify the population, prerequisite knowledge, target behavior and evidence of understanding. Include one plausible wrong inference. Explain what a learner should be able to do with unfamiliar evidence.
2. Place your change in a focused branch. Keep user data, generated exports, downloaded articles, dependency directories and private participant records outside Git. Submit original material under the repository license or document a compatible third-party license separately.
3. Run the applicable [quality checks](docs/QUALITY_STANDARDS.md). Include the exact commands and outcomes in your pull request. Describe accessibility tests, offline behavior, migration risks and any tests skipped. Include small and large screen captures for interface changes.
4. For an authored case, edit the files under `game/data/`, rebuild the embedded rules using `node game/data/build-rules.mjs`, and test the seed scripts. Keep `requirements.json` frozen. For a Study lesson, edit the course records.
5. For a translation, identify the locale, translate prompts and feedback together, retain original citations, check longer strings, number conventions, reading order and font coverage, and request a native speaker's review. Mark partial coverage.
6. Keep affected guides, references and tests aligned with the change. After a consequential cycle, replace the current status, update roadmap priorities and preserve versioned evidence. For documentation alone, verify links, commands and claims against the current tree and inspect the scoped diff.

## Scientific review template

Copy this section into the pull request and keep the completed decision with the release notes.

- **Claim and status** — definition, mathematical implication, historical proposal, observed result, contested interpretation, or exploratory hypothesis. State precisely which sentences are supported.
- **Source** — author, year, title, stable link, and figure, theorem, page or abstract actually inspected. Distinguish a secondary account from a primary study. Record correction notices, conflicting evidence and limits. Check the evidence beyond the DOI metadata.
- **Data** — persistent identifier, access date, citation, license, redistribution terms, participant protections, file checksum, transformations, units, missingness and exclusions. Do not collect, import or redistribute identifiable participant data. Obtain the appropriate ethics and community approvals first.
- **Model** — equations and assumptions, units, observable versus hidden variables, independent unit, intervention, stopping rule, priors and error costs. Include a hand-worked case, boundary case, reproducible seed, alternative mechanism and failure mode. Specify whether the quantity is observed, simulated or a population prediction. Do not call a teaching adaptation a replication.
- **Learning evidence** — prediction, comparison, explanation, application, misconception feedback, transfer form, marking rubric and delayed assessment. Include counterexamples. Do not equate reading, typing or running code with demonstrated understanding.
- **Review record** — request an independent subject reviewer and a methods reviewer. Record names or public handles with permission, conflicts, version, date, comments and disposition. Keep disputed claims attributed and visible. Block a verified label for missing evidence, unresolved errors, inappropriate rights or insufficient review. Correct errors with a versioned note and re-evaluate affected scores.

Reviewers can use this rubric for written reports. Score each dimension 0 (missing or contradicted), 1 (partial), or 2 (defensible with explicit evidence). Comment on the question and operationalization, design and confounds, calculation and uncertainty, rival explanations, ethics and generalization, and reproducibility. Report the profile and one revision target. This rubric has not been psychometrically validated.

## Review and governance gates

Use the [claim and evidence requirements](docs/QUALITY_STANDARDS.md#separate-the-claims) for each artifact and version. Record missing evidence as unreviewed or unknown. Link the [verification record](docs/VERIFICATION.md) and use the [evaluation protocol](docs/EVALUATION.md) for impact studies. Independent review requires a signed public decision, permission to identify reviewers, declared conflicts and an accessible correction history.

Open a correction with the artifact ID, package version, quotation or reproduction, source and anticipated learner impact. Exclude private student material. A maintainer should flag disputed evidence promptly, seek an uninvolved reviewer, preserve a public rationale and offer an appeal to another reviewer. Changes to interpretation or scoring require a versioned correction and an explicit decision about old records. A disputed accuracy claim returns to review. Governance roles are proposed. No permanent editorial board or independent certification exists.

The repository MIT license remains in place for code and existing original educational material. Document separate rights for every incoming educational work. A future independent content license requires permission from the relevant rightsholders. Dataset attribution and transformations are recorded in [the engineering guide](docs/DEVELOPMENT.md#data-provenance). Article links grant no reproduction rights. Font and kernel notices remain separate. Local learner submissions are never licensed for redistribution by this process.
