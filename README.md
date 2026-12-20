# Mind Atlas

**0.15.0 development checkpoint** · [Schools and programs](game/study/index.html#schools) · [Berkeley preparation](game/study/index.html#preparation) · [Offline downloads](game/study/index.html#downloads) · [Status](docs/PROJECT_STATUS.md) · [Install and verify](docs/CHECKPOINT-015.md)

Study a [research seminar](game/study/index.html#research/signal), investigate a case in [human decision-making](game/study/index.html#pathway/decision) or explore an [economics specialization](game/study/index.html#specialize/economics). Written cases unlock a different problem after seven days. Projects require a human reader. Save a separate JSON backup of your notebook. Twelve course designs have bounded internal acceptance. Nine courses and all school expansions remain partial.

## Original study environment

Mind Atlas 0.14.0 is an offline-first environment for studying the science of mind. Start with a short investigation, trace a claim to its assumptions, implement a model and compare it with evidence. Your local research record and the original Game-Anything field campaign stay separate.

[Take a first course](game/study/index.html#course/intro), [derive rates and counts](game/study/index.html#course/calculuslab) or [learn scientific Python](game/study/index.html#compute/science/samples). The [acceptance matrix](docs/COMPLETION-014.md) defines what these routes teach and where further work is needed.

**Start at the [Academy](game/study/index.html#academy)** on a local server. Choose a [research pathway](game/study/index.html#paths) to study population coding, causal inference or development and transmission. Open Mentor for authored offline guidance. [My study](game/study/index.html#today) keeps your study plan. Use [Skills & gaps](game/study/index.html#standards) to choose a goal. Try [The missing spike](game/study/index.html#work/neuro) for a worked mathematical pathway or [Who gets counted?](game/study/index.html#work/ethics) for a first case in research ethics. [Research workshops](game/study/index.html#work) link to the surveys, experiments, editable implementations, two assessment forms and independent briefs.

- [Campus](game/study/index.html#campus) · [Program planner](game/study/index.html#program) · [Paired experiment](game/study/index.html#bench) · [Python and JavaScript notebook](game/study/index.html#compute)
- [Competencies, workload and remaining gaps](docs/CURRICULUM.md#academy-of-inquiry) · [university benchmarks](docs/CURRICULUM.md) · [scientific references and integration review](docs/REFERENCES-014.md)
- [Verification report](docs/VERIFICATION.md) · [proposed educational evaluation](docs/EVALUATION.md) · [contributor guide](CONTRIBUTING.md)
- Your work stays on this browser. Export Study from Notebook before clearing data or changing origins. The field record is separate. To apply a downloaded update, close all tabs and installed windows for this site, then reopen.
- This material is for independent study. Scientific peer review, university credit and demonstrated learning outcomes are outside the current release.
- [Scientific Python](game/study/index.html#compute/science) downloads a separate local pack on first execution. Check the cache status before going offline. Back up your notebooks, especially before switching hosts.

The served root opens the Academy. Use [Field Station](game/index.html?field) for the original campaign or try [the inquiry syllabus](game/study/index.html#inquiry). The proposed first lesson lives in `experiments/first-lesson.html` and can be opened directly. It is a separate prototype for evaluating the opening experience. The Vercel production deployment is managed separately.

## Developing Mind Atlas

Start with [project status](docs/PROJECT_STATUS.md) and the [roadmap](docs/ROADMAP.md). [Agent instructions](AGENTS.md) route small changes to the relevant guidance. Human contributors can follow [the contribution workflow](CONTRIBUTING.md).

Use the [educational standards](docs/EDUCATIONAL_STANDARDS.md) and [curriculum](docs/CURRICULUM.md) to design a learning path. Check the [source register](docs/ACADEMIC_SOURCES.md) before selecting materials and the [quality standards](docs/QUALITY_STANDARDS.md) before describing results.

## Run and check

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/game/`, `http://localhost:8000/game/study/` or `http://localhost:8000/experiments/first-lesson.html`.

Run `npm test` with Node 24 for the dependency-free checks. See the [engineering guide](docs/DEVELOPMENT.md#start-and-verify) for browser setup, seven browser suites and the upgrade fixture, and [RUN.md](RUN.md) for the Field Station and Game-Anything. The separate prototype can be checked with `node agents/first-lesson.mjs chrome` after installing Playwright and Chromium.

## License and credits

The extracted Oz EEG samples retain the [PhysioNet EEGMMIDB attribution and ODC-By 1.0 terms](docs/REFERENCES-013.md#empirical-excerpt-and-transformation). The Academy illustrations are decorative. See the [design system](docs/DESIGN_SYSTEM.md).

The separate CPython and NumPy pack includes Pyodide under MPL 2.0, CPython and NumPy under their respective terms. See [sources and component notices](docs/REFERENCES-011.md#distributed-runtime-and-source-availability).

The optional computational notebook bundles the MIT-licensed [MicroPython WebAssembly port](game/runtime/LICENSE.txt). See [developer notes](docs/DEVELOPMENT.md) for package provenance, limits and verification.

Mind Atlas is copyright © 2026 William Menjivar and is available under the [MIT License](LICENSE). Keep the copyright and permission notices with copies or substantial portions of the software.

Mind Atlas uses the [Game-Anything](https://github.com/HKUDS/Game-Anything) kernel under its [MIT license](game/GAME-ANYTHING-LICENSE.txt). The bundled Instrument Serif font uses the [SIL Open Font License 1.1](game/INSTRUMENT-SERIF-OFL.txt).

The classifier includes a transformed subset of R. Fisher (1936), [Iris, UCI Machine Learning Repository](https://doi.org/10.24432/C56C76), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See [data provenance](docs/DEVELOPMENT.md#data-provenance) for changes and checksum. Linked articles and textbooks remain with their respective rights holders.

The [grouped grade data](game/study/grades.js) adapt Paulo Cortez, [Student Performance](https://doi.org/10.24432/C5TG7T), UCI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Only Portuguese-course grade triples and frequencies are included. See [processing and limits](docs/REFERENCES-014.md#empirical-table-and-reproducibility).

The prepared memory exercise and the retention lab adapt series from Murre & Dros (2015), [Table 3](https://doi.org/10.1371/journal.pone.0120644.t003), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Delays were converted to hours and Mind Atlas added two original fitted models. Preserve attribution and the license link when sharing figures and data.


The [speech annotation table](docs/BRIDGES-C.md) transforms eight recordings from the Free Spoken Digit Dataset by Zohar Jackson and contributors. The table is separately licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Retain the attribution, license and modification description. The [visual search pack](docs/PSYCHOPHYSICS.md) adapts Table 2 of Barrett and Zobay (2014) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See the linked notes and in-app notices for provenance and changes.
