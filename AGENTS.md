# Working on Mind Atlas

## Current university branch

Read [the register](docs/completion.json), [latest checkpoints](docs/execution.jsonl) and [current review](docs/COMPLETION-015.md) before continuing. Preserve the frozen handoff and its evidence. Regenerate indexes only after reviewing changed tasks and judgments. A passing structural test does not approve instructional content. Changes to timings, distributions, assistance rules or denominators require new reference checks. Preserve existing responses and the meaning of past forms.

These instructions apply across this repository. Mind Atlas is an open-source cognitive science education and research platform. The Game-Anything field investigations are one way into that work.

## Non-negotiables

- Prioritize scientific accuracy, instructional depth and evidence of actual learning over counts of features, lessons or visits. Aim for the breadth and rigor of leading university programs. Keep independent study, institutional credit and verified outcomes distinct.
- Start from what a complete beginner can do. Teach each prerequisite or give a precise route to acquire it before advanced work. Define terms, units and assumptions. Increase the difficulty of the reasoning as support fades. Keep advanced routes open.
- Integrate Socratic inquiry into lessons, labs and projects. Ask learners to predict, explore, justify and revise when they have the tools to reason through a problem. Teach missing foundations directly.
- Provide accessible help throughout learning and honor requests for direct explanation during practice. Preserve assessment integrity. Never credit substantially assisted work as independent mastery.
- Investigate relevant scholarship, official curricula, open resources and maintained GitHub projects throughout substantive work. Check evidence, limitations, licenses and security before relying on them. Never invent findings, references, data or reviews.
- Protect working features, offline access, local ownership, exports, stable IDs and existing learner records. Test migrations with disposable copies. Keep personal work and secrets out of Git.
- Implement and exercise the actual behavior before calling it complete. Report the commands, evidence, limitations and outstanding risks. A passing test establishes only the behavior it checks.
- Keep affected documentation current in the same change. Update the status after consequential cycles and move superseded details into release records.

## Read for the task

For orientation, use [current status](docs/PROJECT_STATUS.md) and verify consequential claims in the source. For a small edit, read only the affected section and its immediate dependencies.

| Task | Start here |
| --- | --- |
| Teach, scaffold or assess | [Teaching philosophy](docs/TEACHING_PHILOSOPHY.md), [educational standards](docs/EDUCATIONAL_STANDARDS.md) and [curriculum](docs/CURRICULUM.md) |
| Design help or record evidence of independence | [Adaptive assistance](docs/TEACHING_PHILOSOPHY.md#adaptive-instructional-assistance) and [assessment safeguards](docs/QUALITY_STANDARDS.md#help-and-accessibility) |
| Cite, adapt, use data or adopt a library | [Academic sources and register](docs/ACADEMIC_SOURCES.md) |
| Redesign an environment | [Design system and release review](docs/DESIGN_SYSTEM.md) |
| Claim academic completeness | [Acceptance criteria](docs/EDUCATIONAL_STANDARDS.md#acceptance-criteria-for-academic-completeness) and [verification](docs/VERIFICATION.md) |
| Change a model, interface, runtime or save format | [Quality standards](docs/QUALITY_STANDARDS.md) and [engineering guide](docs/DEVELOPMENT.md) |
| Change the campaign | [Field Station guide](RUN.md). Edit authored tables and rebuild generated rules. Preserve the frozen requirements. |
| Review a claim or evaluate learning | [Review template](CONTRIBUTING.md#scientific-review-template) and [evaluation protocol](docs/EVALUATION.md) |
| Choose future work | [Roadmap](docs/ROADMAP.md) |

## Before handoff

Inspect Git status first and isolate your changes from prior work. For documentation, check links, examples and claims against the current tree. For implementation changes, start with `npm test` on Node 24 and run the relevant [browser and recovery checks](docs/DEVELOPMENT.md#start-and-verify). Inspect rendered interactions when the interface changes. Describe what you could not verify. Keep publication and production deployment separate from local preparation.
