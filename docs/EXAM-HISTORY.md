# Exam history and recovery

Study program 1.8.0 keeps save schema 2 and the existing `mind-atlas-study-v1` key. Save a JSON backup in the Research notebook before changing versions or browsers. A portfolio TXT file is readable evidence. It cannot restore the workspace.

## What travels with an exam

- The [form archive](../game/study/exam-forms.js) preserves the 21 course exams and four milestones in release commit `7157a7e`. Each definition has ordered question IDs, prompts, keys, explanations and, for milestones, the scenario and writing instructions. The two practice forms for each original unit retain their original lesson ID and numeric index. Their prompts and keys are archived separately from the cumulative exams.
- An exam issued by 1.8.0 stores the course, timestamp, form, ordered item IDs, corresponding numeric answers and a snapshot of the submitted writing. A later edit to the draft leaves that snapshot intact. Grade each answer against the registered item in that position in the saved sequence. The absolute difference must be strictly below 0.00051. A correct calculation makes no claim about the argument or the learner's independence.
- Untagged program 1.7.0 exams use the original form for that course or milestone, with the original ordering. The software checks the archived length before attaching IDs. This preserves the interpretation that 1.7.0 displayed. An earlier save converted to 1.7.0 before this change may already have lost its original program provenance. The software cannot recover that origin from the numbers.
- Schema 1 with 1.0.0 and schema 2 with 1.1.0 through 1.6.0 migrate in memory. An untagged exam from these versions has no verified historical definition in the supplied release history. Keep its answers and source under a null form, show **Unscored** and award no transfer evidence. A current file containing a bare legacy-shaped row also lacks proof of origin and is marked unknown. An explicitly tagged row must satisfy the exact registered form contract. A mismatched item list, missing answer, unrecognized course or unsupported save version blocks import.
- The notebook, transcript, portfolio and individual capability profile consult those same definitions. Original notes, including older defenses, remain available. Earlier editable drafts cannot establish what was written at submission time.

## Upgrade and restore

The [loader](../game/study/core.js) validates a candidate before publishing it. On the first write after opening older local Study data, it copies the original JSON byte for byte to `mind-atlas-study-v1-before-1.8.0` if that key is empty. Only then does it replace the live key in a single storage write. A failed write leaves the original live key intact. The snapshot consumes local quota. If the browser warns that storage failed, export current work before closing. It may exist only in memory.

Use **Download pre-upgrade JSON** in the notebook to retrieve that first snapshot. Save the current backup separately. Use the snapshot with the original software on a separate origin. The snapshot omits later changes. Downgrading the live site in place is unsupported. The snapshot is private learner data and stays in browser storage until site data are cleared. File imports use the original file as their source copy. Always back up current work before explicitly replacing it.

The UI rejects stale file reads and pauses writing after a conflicting storage event. The store compares the last observed bytes immediately before a write. Avoid simultaneous edits in multiple windows. Web Storage provides no multi-tab transaction between a read and a write. Storage eviction, a damaged record, quota exhaustion and inaccessible browser storage can still interrupt work. The Study loader never writes the Field Station campaign keys.

## Maintenance and checks

Keep old definitions intact. For changed questions add a new form, version the changed item IDs and update the issuing map. Keep the version 1.7.0 mapping fixed. Register changed practice forms with a new identifier and update their submission, validation and history readers before changing the underlying tasks. A changed lab or runtime still requires its own compatibility review.

Run from the repository root after installing locked dependencies and supported Playwright engines.

```sh
node agents/exam-history.mjs
node agents/exam-browser.mjs chromium
node agents/exam-browser.mjs webkit
node agents/exam-browser.mjs firefox
```

On 18 December 2026 the first synthetic length-change fixture failed on the handoff checkout. The corrected Node suite passed 25 forms, 90 numeric exam items, the supported legacy formats, reordered and retired content, changed keys, mixed histories, tolerance boundaries, malformed submissions, failed writes and recovery. The [browser journey](../agents/exam-browser.mjs) passed offline with the local server stopped on Chromium 151.0.7922.34, WebKit 26.5 and Firefox 153.0. It tested a failed upgrade write, a new submission, reload, deliberate imports, a rejected file, an unresolved historical form, conflicting tabs, a future version and a separate campaign sentinel. Chromium additionally exercised the rollback download and a targeted axe scan of the notebook. The original test harness required an explicit shared browser context for the second tab. Firefox content processes failed to start in the restricted filesystem environment and passed in the approved local test outside that restriction. These are software checks on synthetic records.
