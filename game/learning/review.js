(() => {
  const content = window.AtlasLearning;
  const core = window.AtlasReviewCore;
  const levels = [
    ['unsure', 'Unsure'],
    ['fairly', 'Fairly sure'],
    ['very', 'Very sure']
  ];
  const key = 'mind-atlas-field-review-v1';
  const html = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
  const small = value => '<span class="kicker">' + value + '</span>';
  const button = (id, text, tone = 'secondary', enabled = true, extra = '') =>
    '<button type="button" class="button ' + tone + '" data-review="' + id + '"' +
    (enabled ? '' : ' disabled') + extra + '>' + text + '</button>';
  const formatDay = timestamp => new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' }).format(timestamp);
  const formatTime = timestamp => new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(timestamp);
  function when(timestamp, now) {
    return new Date(timestamp).toDateString() === new Date(now).toDateString() ? formatTime(timestamp) : formatDay(timestamp);
  }

  function make({ testing, byId, chapters, saveError }) {
    let records = {};
    let session;
    let draft;
    let view = 'overview';
    let allowed = [];
    if (!testing) {
      try {
        const raw=JSON.parse(localStorage.getItem(key));
        records=core.readRecords(raw);
        if(raw?.session?.queue?.every(id=>byId[id]) && ['session','summary','overview'].includes(raw.view)) {
          session=raw.session; draft=raw.draft; view=raw.view;
        }
      }
      catch { /* Use in-memory review records if storage is unavailable. */ }
    }

    function persist() {
      if (testing) return;
      try { localStorage.setItem(key, JSON.stringify({ version: 1, records, session, draft, view })); }
      catch { saveError(); }
    }

    const chapterOf = id => chapters[byId[id].chapterIndex];
    const recordOf = id => records[id];
    const counts = () => {
      const learned = allowed.filter(id => Number.isFinite(recordOf(id)?.firstCorrectAt)).length;
      const due = allowed.filter(id => ['new', 'due'].includes(core.readiness(recordOf(id), Date.now()))).length;
      return { learned, due };
    };

    function step(phase = 'recall') {
      const id = session.queue[session.position];
      const attempts = recordOf(id)?.attempts || 0;
      draft = { id, phase, variant: recordOf(id)?.lastCorrect && recordOf(id).dueAt<=Date.now() && [0,1].includes(recordOf(id).baselineVariant) ? 1-recordOf(id).baselineVariant : attempts % content[id].scenarios.length,
        order: core.orderFor(id, attempts), choice: null, confidence: null, note: '', outcome: null };
      view = 'session';
    }

    function begin(queue) {
      if (!queue.length) return false;
      session = { queue, position: 0, results: [] };
      step();
      return true;
    }

    function enter(id) {
      if (id !== 'psych-1' && !allowed.includes(id)) return false;
      return begin([id]);
    }

    function note(text) {
      if (draft?.phase === 'recall') draft.note = text.slice(0, 360);
    }

    function submit() {
      if (draft?.phase !== 'apply' || draft.choice === null || draft.confidence === null) return false;
      const next = core.record(recordOf(draft.id), {
        independent:!session.results.some(r => r.id===draft.id) && !(recordOf(draft.id)?.lastCorrect===false && recordOf(draft.id).dueAt>Date.now()), answer: draft.choice, confidence: draft.confidence, variant: draft.variant, note: draft.note
      }, Date.now());
      records[draft.id] = next;
      const result = next.history.at(-1);
      draft.outcome = result;
      session.results.push({ id: draft.id, right: result.right, confidence: result.confidence });
      draft.phase = 'feedback';
      persist();
      return true;
    }

    function handle(id) {
      if (id === 'overview') { view = 'overview'; return true; }
      if (id === 'resume-review' && draft && session) { view = 'session'; return true; }
      if (id === 'due' || id === 'mix') return begin(core.nextQueue(allowed, records, Date.now(), id));
      if (id.startsWith('concept-')) return enter(id.slice(8));
      if (view !== 'session' || !draft) return false;
      if (id === 'recall-done' && draft.phase === 'recall') { draft.phase = 'apply'; return true; }
      if (id.startsWith('choose-') && draft.phase === 'apply' && /^[012]$/.test(id.at(-1))) {
        draft.choice = Number(id.at(-1));
        return false;
      }
      if (id.startsWith('confidence-') && draft.phase === 'apply' && levels.some(([code]) => code === id.slice(11))) {
        draft.confidence = id.slice(11);
        return false;
      }
      if (id === 'submit') return submit();
      if (id === 'retry-alt' && draft.phase === 'feedback' && !draft.outcome?.right) {
        step();
        return true;
      }
      if (id === 'next' && draft.phase === 'feedback') {
        session.position++;
        if (session.position >= session.queue.length) {
          view = 'summary';
          draft = null;
        } else step();
        return true;
      }
      return false;
    }

    function stateLabel(id, now) {
      const existing = recordOf(id);
      if (!existing) return 'New transfer check';
      const status = core.readiness(existing, now);
      if (status === 'due') return 'Ready to review';
      if (status === 'retry') return 'Retry after ' + when(existing.dueAt, now) + ' or practice now';
      if (existing.delayed) return existing.delayed + ' delayed ' + (existing.delayed === 1 ? 'pass' : 'passes') +
        ' · next ' + when(existing.dueAt, now);
      return 'First transfer passed · next ' + when(existing.dueAt, now);
    }

    function overview() {
      const now = Date.now();
      const ready = counts();
      const total = allowed.length;
      const resume = draft && session;
      return '<section class="studio-page practice-page"><header>' + small('Retrieval and transfer') +
        '<h1>Review Lab</h1><p>Explain an idea from memory, use it in a different situation, and check the reasoning.</p></header>' +
        '<div class="panel review-dashboard"><div><h2>' + (total ? ready.due + ' ready to practice' : 'Try a starter check') +
        '</h2><p>' + (total ? ready.learned + ' of ' + total + ' unlocked concepts passed a transfer check.' :
          'You can practice delayed recall now. Running studies opens the rest of the review lab.') + '</p></div>' +
        '<div class="actions">' + (resume ? button('resume-review', 'Resume review →', 'primary') : '') +
        (total ? button('due', 'Practice ready concepts →', resume ? 'secondary' : 'primary', ready.due > 0) +
          button('mix', 'Mix unlocked concepts') : button('concept-psych-1', 'Try the first concept →', resume ? 'secondary' : 'primary')) +
        '</div></div>' +
        (total ? '<div class="review-queue">' + allowed.map(id => {
          const chapter = chapterOf(id);
          return '<article class="panel review-tile" style="--lens:' + chapter.color + '"><div>' + small(chapter.name) +
            '<h3>' + content[id].title + '</h3><p>' + stateLabel(id, now) + '</p></div>' +
            button('concept-' + id, 'Practice <span aria-hidden="true">→</span>') + '</article>';
        }).join('') + '</div>' : '') +
        '<details class="panel review-method"><summary>How the review schedule works</summary><p>A successful first check comes back after one day. Successful delayed checks extend the next gap to 3, 7, 14, then 30 days. A miss returns sooner and brings up a different example. Same-day practice leaves the existing due date in place after a correct answer.</p>' +
        '<p>You can always practice early. Your written explanations and results stay in this browser. You check your own explanation against the key ideas after answering.</p>' +
        '<p><a href="https://pubmed.ncbi.nlm.nih.gov/29265856/" target="_blank" rel="noopener noreferrer">Butler and colleagues · Retrieving and applying knowledge to different examples ↗</a></p></details></section>';
    }

    function header() {
      const chapter = chapterOf(draft.id);
      return '<header class="review-head"><div class="case-top">' + button('overview', '← Review Lab', 'text-button') +
        '<span>Concept ' + (session.position + 1) + ' / ' + session.queue.length + '</span></div>' +
        '<div>' + small(chapter.name) + '<h1>' + content[draft.id].title + '</h1></div></header>';
    }

    function recall(unit) {
      return '<section class="panel recall-step">' + small('Recall from memory') + '<h2>' + unit.recall + '</h2>' +
        '<p>Say your explanation aloud or jot it down before seeing the case.</p><label for="recall-note">Your explanation <span>(optional)</span></label>' +
        '<textarea id="recall-note" maxlength="360" placeholder="What is the idea in your own words?">' + html(draft.note) + '</textarea>' +
        '<div class="actions">' + button('recall-done', 'Use it in a new situation →', 'primary') + '</div></section>';
    }

    function apply(task) {
      const group = draft.order.map(i => button('choose-' + i, '<span class="option-key" aria-hidden="true">' +
        'ABC'[draft.order.indexOf(i)] + '</span><span>' + task.options[i].label + '</span>', 'review-answer', true,
        ' aria-pressed="' + (draft.choice === i) + '"')).join('');
      const ratings = levels.map(([code, label]) => button('confidence-' + code, label, 'segment', true,
        ' aria-pressed="' + (draft.confidence === code) + '"')).join('');
      return '<section class="panel apply-step">' + small('Transfer case · ' + task.setting) + '<p class="scenario-copy">' +
        task.situation + '</p><h2>' + task.question + '</h2><div class="review-answers" aria-label="Choose a response">' + group +
        '</div><div class="review-confidence"><span>How sure are you?</span><div>' + ratings + '</div></div>' +
        '<div class="actions">' + button('submit', 'Check my reasoning →', 'primary', draft.choice !== null && draft.confidence !== null) +
        '</div></section>';
    }

    function feedback(unit, task) {
      const result = draft.outcome;
      const existing = recordOf(draft.id);
      const explanation = task.options[result.answer];
      const chosen = result.right ? '' : '<div class="review-explanation"><strong>Your choice</strong><p>' + explanation.label +
        '</p><p>' + explanation.consequence + '</p></div>';
      const noteCopy = result.note ? '<blockquote>' + html(result.note) + '</blockquote>' : '';
      const calibration = result.right ? (result.confidence === 'unsure' ?
        'You got this while unsure. Check which part of your reasoning made the choice work.' : '') :
        (result.confidence === 'very' ? 'You were very sure. Name the assumption that led you to this choice before trying a different example.' :
          'Use the comparison below to revise your explanation, then try a different example.');
      const dueCopy = when(existing.dueAt, Date.now());
      return '<article class="panel feedback-step ' + (result.right ? 'right' : 'miss') + '" data-ga-feedback>' +
        small(result.right ? (result.spacedWin ? 'Delayed check passed' : 'Transfer check passed') : 'Try another example') +
        '<h2>' + (result.right ? 'That fits the evidence.' : 'This claim needs a correction.') + '</h2>' +
        (calibration ? '<p>' + calibration + '</p>' : '') + chosen +
        '<div class="review-explanation"><strong>' + (result.right ? 'Why it works' : 'A better choice') + '</strong>' +
        '<p>' + task.options[0].label + '</p><p>' + task.options[0].consequence + '</p></div>' +
        '<div class="review-explanation"><strong>Check your explanation</strong>' + noteCopy + '<p>' + unit.principle +
        '</p><ul>' + unit.checks.map(check => '<li>' + check + '</li>').join('') + '</ul></div>' +
        '<p class="review-return">Next scheduled check · ' + dueCopy + '</p><div class="actions">' +
        (result.right ? '' : button('retry-alt', 'Try a different example →', 'primary')) +
        button('next', session.position + 1 < session.queue.length ? 'Next concept →' : 'Finish review →',
          result.right ? 'primary' : 'secondary') + '</div></article>';
    }

    function active() {
      const unit = content[draft.id];
      const task = unit.scenarios[draft.variant];
      const chapter = chapterOf(draft.id);
      return '<section class="practice-page active-review" data-ga-world style="--lens:' + chapter.color + '">' + header() +
        (draft.phase === 'recall' ? recall(unit) : draft.phase === 'apply' ? apply(task) : feedback(unit, task)) + '</section>';
    }

    function summary() {
      const first = session.results.filter((result, i, all) => all.findIndex(item => item.id === result.id) === i);
      const passed = new Set(session.results.filter(result => result.right).map(item => item.id));
      const misses = first.filter(result => !result.right);
      return '<section class="studio-page practice-page"><header>' + small('Review complete') +
        '<h1>Practice record</h1><p>' + first.length + ' ' + (first.length === 1 ? 'concept' : 'concepts') + ' practiced in this session.</p></header>' +
        '<div class="panel review-dashboard"><div><h2>' + (first.length - misses.length) + ' / ' + first.length + ' on first try</h2><p>' +
        passed.size + ' ' + (passed.size === 1 ? 'concept passed' : 'concepts passed') + ' after feedback and retries.</p></div>' +
        button('overview', 'Back to Review Lab →', 'primary') + '</div>' +
        (misses.length ? '<div class="review-queue">' + misses.map(result =>
          '<article class="panel review-tile"><div><h3>' + content[result.id].title + '</h3><p>' +
          (result.confidence === 'very' ? 'High-confidence miss · ' : 'Missed on the first try · ') +
          stateLabel(result.id, Date.now()) + '</p></div>' + button('concept-' + result.id, 'Practice again') + '</article>').join('') +
          '</div>' : '') + '</section>';
    }

    function sync(cleared) {
      const unlocked=[...cleared,...Object.keys(records)];
      allowed = [...new Set(unlocked)].filter(id => Object.hasOwn(content, id));
    }

    function render(cleared) {
      sync(cleared);
      if (view === 'session') return active();
      if (view === 'summary') return summary();
      return overview();
    }

    return {
      render, handle, enter, note, counts, stateLabel, sync, recordOf, persist
    };
  }

  window.AtlasReview = { make };
})();
