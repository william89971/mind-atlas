# Academy design system

## Academic pathways

Keep the original editorial measure for explanations and the two-column folio for evidence and preparation. School routes collapse to one column on small screens. Labels carry units. Use explicit status text for conditions, recommendations and unknown values. Numeric results pair each name with a value. Always retain a text alternative to a model display. An open answer area includes its own instructions and review state. Test long user text at 320 CSS pixels and keyboard focus after feedback, downloads and dialog close.

## Purpose and visual hierarchy

Lead with a question and one clear next action. Use the space of an academic publication for reasoning and the precision of an instrument panel for measurements. A first visit should reveal what to study, how to start, how to get help and where to find the original Field Station. On return show the actual resume destination and distinguish a draft, practice result, delayed calculation and reviewed work.

## Shared visual language

[Study styles](../game/study/study.css) supply native controls, layout and semantic variables. [Journal styles](../game/study/journal.css) define the Academy presentation and responsive overrides. Keep the campaign's separate [dark field palette](../game/field.css) legible. Preserve campaign selectors, state and keyboard controls.

| Element | Standard |
| --- | --- |
| Surface | Warm paper `--base #faf9f3`, writing areas `--panel #fffef9`, single rules `--line #d2d7cb`. Use whitespace and headings to group ideas. Reserve tinted areas for calculations and experiments. |
| Text | Deep ink `--paper #192e2a`, quieter `--muted #455751`. Historical token names are retained for compatibility. Teal `--ink #0a6258` for action and emphasis. Ochre `--accent #8b4d2c` for a competing trace or objection. Pair color with labels and line style. |
| Type | Local Atlas Serif wordmark, Georgia or Times reading face, system sans for actions and shorter instructions, monospace for code and trace values. Chapter text 19–20 px with generous leading. Keep the reading measure near 60–75 characters. Define symbols in prose next to the formula. |
| Rhythm | Prefer 8–16 px between related controls, 24–36 px between groups. Maximum shell 1216 px and article around 740 px. Separate the margin index with a rule. Avoid nested boxes and tall decorative headers. |
| Imagery | The generated brain and subject engravings are ornamental, with empty alternatives. Never use their contours as anatomical evidence. Draw measurements from data and disclose scale, sample, source and processing. |

## Interaction patterns

- Academy features a question, syllabus and departmental entrances. The masthead opens courses, labs, Knowledge Atlas, Seminar and My study. The secondary directory follows the reading. Keep legacy fragment routes stable and respect browser history.
- Lessons introduce a puzzle, entry probe and local repair. Number steps, show intermediate reasoning on request, let learners change inputs and distinguish guided work from a fresh test. Keep action labels explicit. Use ordinary headings, figures, tables and native disclosures.
- Labs place a prediction near the apparatus. Include units, allowed values, reset or reproducible defaults and contrasting observations. For each visualization supply an accessible description plus a numeric or textual account. A graph must distinguish assumptions, stipulated examples and empirical samples. Show uncertainty and missing values honestly. Label controls and ensure arrow keys work.
- In computational notebooks keep load status, editable source, errors and trace adjacent. Explain execution order and data provenance. Preserve source on failure. Warn when a runtime or prior cache is required.
- Atlas links should explain the connection in words alongside the diagram. The Seminar distinguishes premises, observations, objections and revisions. The map should take the reader to the matching editable statement.
- Mentor uses a named dialog with Close, Escape and focus return. Offer direct instruction and graduated hints, disclose local authorship and limits and withhold substantive hints in examinations. Give feedback near the action in a status region. Never hide failure by presenting zero as a result.
- Assessments separate confidence and declared support from correctness. Empty evidence means unassessed. Explain tolerances and provide review criteria for arguments. Give a next action after an error, a missing prerequisite or an unavailable resource.

## Release review

Use keyboard, reduced motion, narrow layout and enlarged text. Prefer targets of 44 CSS pixels and meet WCAG 2.2 AA target spacing, focus, contrast and reflow requirements. On small screens stack the reading and margin, preserve the action sequence and contain wide data locally. Motion may clarify a transformation or change of state. Provide a static equivalent and respect reduced motion. Decorative transitions must be dispensable.

Inspect actual renders of the Academy, lesson, lab, notebook, Mentor, exam, Seminar, Atlas and personal workspace. Include fresh, restored, failed and assisted states where applicable. Compare 320–390 px, a tablet width and large desktop. Verify diagram labels, tap spacing, accessible alternatives and scroll position after feedback. Save representative screenshots outside the runtime bundle. Record which checks ran, defects and exceptions in [verification](VERIFICATION.md). Automated checks cannot establish usability or accessibility conformance.
