# Mind Atlas · Field Station

For the 0.15 development build serve `game/` from a local HTTP server, for example `python3 -m http.server 3000 --directory game`. The root opens the Academy. Use `/?field` for the original Field Station. Open `/study/#downloads` to save optional materials. Return through the same origin and browser profile so the worker can find local work. A private preview address and localhost have different storage. Export before moving.

Mind Atlas is an English-language cognitive science campaign with 18 seeded investigations across the classic Cognitive Hexagon and a three-shift finale. Model hypotheses, probability tables, outcomes, and the offline save live on the device. The station, event rates, and deployment outcomes are fictional.

## Run

Serve the contents of `game/` from a static HTTPS host. The root opens the Academy. Choose Field Station or append `?field` to enter the campaign. A standalone file retains the field entry. Open the URL in Safari on iPhone, use **Share → Add to Home Screen**, turn on **Open as Web App** if shown, and add it. Launch the app once while online so it can cache the campaign. Progress saves on that device.

From the Game-Anything checkout, run `node harness/cli/ga.mjs serve /absolute/path/to/mind-atlas-field` for local play. This package uses Game-Anything's browser and headless kernel from commit `7c16186727f937c0a5867d16f800a1b27e39d1a5`.

## Modify the campaign

Edit the implementation or experiment tables under `game/data/`, then run `node game/data/build-rules.mjs`. The builder's `--check` option verifies that the published browser and headless rules exactly match the authored tables. Run `ga spec-check <package> --lint` for the source contract, `ga verify <package> --only launch,render,spec` for browser checks and `ga validate <package> --only env --trusted-package` to evaluate the headless environment.

The app uses the MIT-licensed Game-Anything kernel, Instrument Serif under the SIL Open Font License, and the original Mind Atlas image generated with OpenAI ImageGen.

## Learning atlas

The opening memory exhibit leads from a prediction to a two-condition study in two taps. Each concept belongs to one of three question-led routes and links to a concept in another discipline. The bench compares the actual sample with the three candidate accounts. A likelihood ratio below three between the top two is presented as weak separation in this teaching model. The threefold cutoff and the “about equal” display band are instructional conventions.

Foundation cases allow a guided revision when a report has insufficient public evidence and progress is still possible. The learner keeps the observed counts. Applied and advanced cases require independent decisions. Real mechanisms can coexist. The simulated rates illustrate what competing explanations predict in these exercises.

Study history, notebook writing, unfinished experiments, and review sessions persist on the device. The app reuses the previous campaign and review storage keys. It imports legacy findings and records the detail available in the older save. The notebook distinguishes an observed experiment, an independent application, and a successful delayed check on a different example. Notes are self-assessed against the supplied rubric.

Review Lab uses two authored transfer scenarios per concept. The schedule advances through 1, 3, 7, 14, and 30 days. A miss returns in ten minutes. A correct early practice following a pass preserves the existing due time. These intervals are design choices. [Research on retrieval with varied examples](https://pubmed.ncbi.nlm.nih.gov/29265856/)

## Release checks

From the extracted source folder, run the following commands.

```sh
node game/data/build-rules.mjs --check
node game/learning/check.mjs
node agents/evaluate.mjs
ga verify . --only launch,render,spec,env --trusted-package
```

The Game-Anything launch, render, eight requirements, and environment suites passed. Twelve environment tasks covered three difficulties, the difficulty-window and hidden-state checks passed, and the browser and headless engines matched for 40 steps. The separate evidence-aware policy cleared 532 of 540 trials. A random policy cleared 123. Scrambling the experimental signal reduced the informed policy to 173 clears. These are simulation checks.

With Playwright installed and a local Chrome or Playwright WebKit available, run `node agents/browser-check.mjs` and `node agents/browser-check.mjs --webkit`. The script serves only on loopback. Set `ATLAS_CHROMIUM` to a Chromium executable path to use it in place of Google Chrome. The Chromium suite uses offline emulation. The WebKit suite stops the test server and checks that the service worker handles the reload. Optionally set `ATLAS_STATIC` to an extracted web-app package, `ATLAS_HTML` to the standalone file, and `ATLAS_PLAYWRIGHT` to a Playwright module path. Set `ATLAS_SHOTS` to an existing directory to save screenshots. The suite covers actual controls, all study protocols and sample sizes, both transfer scenarios per concept, interrupted work, legacy saves, offline use, and the finale.

## Inside the research

The atlas includes six source-led readings. Learners predict, inspect a published observation, mechanism or argument, and design a follow-up by choosing a comparison and a measurement. Each decision gets separate feedback. Written predictions, designs and explanations persist locally with the notebook. Every investigation introduces its cognitive concept alongside its first sample. The browser suite checks all four design combinations for each reading and restores the responses offline.
