# Resuming the university development branch

18 December 2026 on the workspace clock. The starting point is `517ee7f64ff76dcea40bc15624a06c52bd15311b`. Follow [the original directive](../HANDOFF.md) and [branch instructions](../AGENTS.md). The handoff JSON and 181-file checksum list describe the unchanged historical baseline. The newest working state is the tip of `codex/mind-atlas-university`. Check ancestry and preserve newer work. Do not reset to the baseline.

## Install, run and verify

From an empty directory containing the source ZIP, on Linux with Node 24, npm, Python 3 and NumPy available, use the following commands. The application is static. There is no compilation or production deployment step.

```sh
mkdir mind-atlas
unzip -q Mind-Atlas-university.zip -d mind-atlas
cd mind-atlas
sha256sum --quiet -c SHA256SUMS
npm ci --ignore-scripts
npm test
python3 agents/solutions-014.py
npm run test:scientific
python3 -m http.server 3000 --bind 127.0.0.1 --directory game
```

Open [the Academy](http://127.0.0.1:3000/), [an experiment](http://127.0.0.1:3000/study/#cues), [the schools](http://127.0.0.1:3000/study/#schools) or [the Field Station](http://127.0.0.1:3000/?field). Use a consistent origin for service workers and local storage. Keep a separate JSON backup of each notebook. Use [Downloads](http://127.0.0.1:3000/study/#downloads) for the three optional exercises and the scientific runtime. Downloading never grants a right to reuse third-party content under a different license.

In a separate terminal at the project root, run these browser suites sequentially. Playwright installs test engines and may need system libraries. Each script uses temporary loopback origins. The upgrade check needs a separate untouched baseline. The Python references use the scientific environment described in [the notebook evidence](COMPUTING-015.md).

```sh
npx playwright install --with-deps chromium firefox webkit
npm run test:studio
npm run test:offline
npm run test:workshops
npm run test:paths
npm run test:inquiry
npm run test:courses
ATLAS_SHOTS=../screens npm run test:university
export ATLAS_CHROMIUM="$(node -p 'require("playwright").chromium.executablePath()')"
npm run test:field
python3 agents/source-archive.py ../reproduced.zip
cmp ../Mind-Atlas-university.zip ../reproduced.zip
```

The local Git bundle preserves history. In a new directory beside the bundle, replace the ZIP extraction step with the following for development. The example extracts the old app into its own directory for migration testing.

```sh
git clone --branch codex/mind-atlas-university ./Mind-Atlas-university.bundle mind-atlas-dev
cd mind-atlas-dev
git merge-base --is-ancestor 517ee7f64ff76dcea40bc15624a06c52bd15311b HEAD
npm ci --ignore-scripts
mkdir ../old-014
git archive 517ee7f64ff76dcea40bc15624a06c52bd15311b game | tar -x -C ../old-014
node agents/upgrade-015.cjs ../old-014/game
```

## Evidence and remaining work

- [Execution history](execution.jsonl) and [verification](VERIFICATION.md) separate individual runs and retries. See [historical records](EXAM-HISTORY.md), [finite diagnostic forms](DIAGNOSTICS.md), [independent numerical references](DIAGNOSTIC-REVIEW.md) and [academic decisions](COMPLETION-015.md).
- [The register](completion.json) joins 155 nodes, course decisions and all requirements. [The subject crosswalk](subjects.json) labels 57 bounded skills, 180 partial topics and 92 missing ones. The eight school sequences and seven interdisciplinary projects are usable pilots. The remaining advanced subjects, coherent sequences and external validation are substantial.
- [The source review](RESEARCH-015.md) identifies university benchmarks, repository screening and remaining due diligence. Redistribution notices are in [the README](../README.md), source-specific documents and the materials. No added runtime dependency or hosted inference service is required.
- Student text is escaped on display. Simulations and experiments execute locally. The runtime checks package hashes before execution. The notebook runs learner code in a disposable worker inside an opaque sandboxed frame with network restrictions, a stop control and time limits. Use trusted code only. There is no guarantee against memory pressure, deliberate cheating or device compromise. A user controlling the origin can read static keys, change the clock or edit records. Do not use this for credentials. Inspect exports before sharing.
- The [current plan for the next cycle](ROADMAP.md) starts with the Memory assessment. Obtain a governed participant-by-item dataset under a suitable license, define a cue contrast and guessing control before analysis, freeze complete participant holdouts and evaluate a rival model on untouched people. Compare with the [private exercise](CUE-STUDY.md) without pooling personal results. Record any remaining uncertainty and obtain independent reader judgments. Continue with the other eight partial reviews, the shared core and the missing subject strands. The latest register identifies requirements that remain open.
- Additional checks still needed include human screen-reader navigation, observation of novice completion and retention, inter-reader agreement, scientific review outside the implementation team, long-term cache eviction and on-device resource constraints. No human learner outcomes, official Berkeley standing, academic credit or production release are claimed.
