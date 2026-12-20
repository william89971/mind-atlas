# Diagnostic evidence and interpretation

Study program 1.8.0 · 18 December 2026 · D2 and D3

Use [all checks](../game/study/index.html#assessment), a [lesson check](../game/study/index.html#check/rates) or the [mixed set](../game/study/index.html#challenge). The calculation and anticipated-error checks are authored and run locally. An explanation must be read. Neither a high score nor a long run of correct calculations certifies transfer, an academic course, or university credit.

## What the learner encounters

Consider hit rates. The original question conditions on all real targets. A new task supplies hits, misses and false alarms, asking for the missed proportion. Another gives a hit count and fraction, asking for a reconstructed number of missed visits. In an evidence-accumulation lesson the learner must distinguish a continuous crossing time from its first recorded sample. In a social-learning case the learner has to abandon independence after drawing without replacement. Answers come with a worked rule and an anticipated error. A numerical match is only a reason to check that strategy, since an unrelated mistake can produce the same number.

Every original lesson has two additional problems with different reasoning, each with 17 parameter settings. Interleaving these with eligible original calculations gives 44–56 distinct prompts per lesson. This is a finite bank. The 2,788 additions represent 164 authored tasks. Parameter changes within a task exercise a familiar method. Some tasks intentionally keep the result fixed when irrelevant quantities change. First exposure means the exact prompt is unseen in this workspace. It cannot establish that the learner encountered an unfamiliar method or never saw the problem elsewhere. V1 lacks records of views without submissions.

A returned case is practice even if no hints were used. Help through the lesson check, substantive mentor choices and declared outside assistance are recorded. Closing help leaves the assistance flag in place. A draft can be reopened with its explanation, answer, confidence and help declaration. Use the JSON backup when moving browsers. The portfolio lists the task, response, assistance and elapsed time for modern attempts. Local dates and backups remain editable.

The seven-day delay runs from the previous submission to the **opening** of the next calculation. Submitting earlier practice restarts the interval. A clock reversal within the attempt makes it practice. Elapsed time includes idle time. Single-item feedback does not expose the next prompt until requested. The mixed assessment records exposure to all displayed problems together. Its solution key remains hidden until submission. The confidence summary separates first-exposure unaided results from a descriptive summary that includes familiar items. All submissions remain in history.

After exhaustion the lesson offers repeated calculations and a separate assignment. Obtain a new instance from a reader. Change an important assumption, defend a prediction against a rival and specify evidence that could distinguish them. The reader can record judgments, corrections, dates and their identity locally. The route provides no automatic score or independently verified reviewer identity. Nothing is sent to a reader by the application.

## Stable records

- [Assessment.item](../game/study/assessment.js) reconstructs unversioned V1 rows only. Its original 22-index cycle and tolerance are intentional. The original generator registrations are read-only. The regression test fingerprints all 1,804 historical instances, including explanations. Changing teaching content must leave these registrations intact.
- New callers use Assessment.next to inspect availability, Assessment.open to record exposure, Assessment.submit to create a row and Assessment.resolve to reconstruct either version. A V2 key contains the lesson, family and fixed input or original form index. The row index is a per-lesson sequence number. Moving a topic or retiring a task must preserve the corresponding reconstruction function. Introduce another version before changing a published prompt, key, rule, or anticipated error.
- JSON checks retain the old fields. New rows add form, opened and resumed. An unfinished case uses the exposure- prefix in notes. Numeric drafts use draftanswer- and draftchance-, declared assistance uses outside-, and internal assistance uses hint-. Old prompts and new prompts share a per-lesson exposure history. Interrupted cases cannot earn independent credit. Unknown form IDs, invalid timestamps and malformed pending records fail validation. A complete unversioned prefix may precede versioned rows for a lesson.
- V1 correctness uses absolute error strictly below 0.00051. The same numeric rule applies to V2. The bank omits duplicate prompts and calculations with less than 0.00102 separation between correct and anticipated responses. The two open intervals cannot overlap. The twelve coincident V1 answers retain their historical correctness and remain ineligible for misconception and delayed-pass claims.

## Six historical collisions

| Lesson | Zero-based indexes | Reconstruction |
| --- | --- | --- |
| rates | 3, 14 | 16 hits divided by 20 true targets equals 16 divided by 20 flags because there were four false alarms. |
| bayes | 5, 16 | 15 hits plus five false alarms makes 20 flags, the same as the number of true targets. Both ratios are .75. |
| savings | 8, 19 | Saving ten of twenty minutes leaves ten minutes. Saved and remaining fractions are both .5. |
| crossroads | 3, 14 | Agreement and disagreement each occur ten times in twenty. |
| control | 8, 19 | Ten of twenty trials distinguish the rules and ten give the same answer under both. |
| bounds | 6, 17 | A drift of one reaches a unit boundary in one time unit. Dividing one by speed and reporting speed give the same number. |

## Verification

Run these from the repository root with Node 24 and the locked browser dependencies.

```sh
node agents/diagnostic-regression.mjs
node agents/diagnostic-reference.mjs
node agents/diagnostic-browser.mjs chromium
node agents/diagnostic-browser.mjs webkit
node agents/diagnostic-browser.mjs firefox
```

The [generator regression](../agents/diagnostic-regression.mjs) initially failed on the absence of a current selector. It now checks the original cycle, separate expected target and distractor expressions, numerical separation, rounding to three decimals, signed tolerance probes, mixed records, backup validation, assistance, clock changes, interruption, delayed opportunities and exhaustion in each lesson. During development a collision sweep caught three candidate contrasts involving learning rates, matrix columns and backup routes. The new quantities were revised before registration. See the [second internal reading](DIAGNOSTIC-REVIEW.md) for additional language changes, reference calculations and limits.

The [browser journey](../agents/diagnostic-browser.mjs) uses synthetic historical data on a temporary origin. After worker installation it closes the server, submits a new delayed case after the old cycle, reloads a draft, exercises the mixed set and writes a reader assignment at 320 CSS pixels. Chromium includes targeted automated accessibility checks. These exercises verify specified behaviors. They do not demonstrate an educational effect or replace assistive-technology testing.
