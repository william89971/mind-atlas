(() => {
  const chapters = window.AtlasChapters;
  const relay = window.AtlasRelay;
  const investigations = chapters.flatMap((chapter, chapterIndex) => chapter.cases.map((entry, difficultyIndex) => ({
    ...entry, chapterIndex, difficulty: difficultyIndex + 1, id: chapter.id + '-' + (difficultyIndex + 1)
  })));
  const byId = Object.fromEntries(investigations.map(entry => [entry.id, entry]));
  const budgets = [6, 5, 4];
  const thresholds = [.70, .77, .82];
  const samples = { standard: 14, extended: 36 };
  const requiredContrasts = difficulty => difficulty === 3 ? 3 : 2;
  const idle = { id: 'idle', idle: true };
  const choices = ids => ids.map(id => ({ id }));
  const testAction = (test, size) => 'study-' + test + '-' + size;
  const samePredictions = test => test.rates.every(row => row.every((p, j) => p === test.rates[0][j]));
  const canAfford = (mission, test, size) => test.cost + Number(size === 'extended') <= mission.credits;
  const evidenceCount = (mission, entry) =>
    mission.evidence.filter(study => !samePredictions(entry.tests[study.index])).length;
  const hasSixLenses = cleared => chapters.every(chapter => chapter.cases.some((_, i) => cleared.includes(chapter.id + '-' + (i + 1))));

  function posterior(entry, evidence) {
    const likelihoods = entry.models.map((_, model) => evidence.reduce((log, result) => {
      const rates = entry.tests[result.index].rates[model];
      return log + result.counts.reduce((total, count, arm) => {
        const p = rates[arm];
        return total + count * Math.log(p) + (result.n - count) * Math.log1p(-p);
      }, 0);
    }, 0));
    const peak = Math.max(...likelihoods);
    const weights = likelihoods.map(log => Math.exp(log - peak));
    const total = weights.reduce((a, b) => a + b, 0);
    return weights.map(weight => Math.round(weight / total * 1e9) / 1e9);
  }

  function start(s, id, difficulty, hidden) {
    s.screen = 'lab';
    s.active = id;
    s.mission = {
      difficulty,
      hidden,
      credits: budgets[difficulty - 1],
      evidence: [],
      failures: 0,
      outcome: null
    };
  }

  function sampleCounts(probability, n, tools) {
    let result = 0;
    for (let i = 0; i < n; i++) result += Number(tools.rand() < probability);
    return result;
  }

  function recordStudy(s, index, size, tools) {
    const mission = s.mission;
    const entry = byId[s.active];
    const test = entry.tests[index];
    const n = samples[size];
    const previous = Math.max(...posterior(entry, mission.evidence));
    mission.credits -= test.cost + Number(size === 'extended');
    const counts = test.rates[mission.hidden].map(rate => sampleCounts(rate, n, tools));
    mission.evidence.push({ index, size, n, counts });
    if (!samePredictions(test)) {
      const gain = Math.max(...posterior(entry, mission.evidence)) - previous;
      s.reward = .13 + .1 * Math.max(0, gain) - .02 * Number(size === 'extended');
    } else s.reward = -.07;
  }

  function submit(s, chosen, tools) {
    const entry = byId[s.active];
    const mission = s.mission;
    const support = posterior(entry, mission.evidence)[chosen];
    const controls = evidenceCount(mission, entry);
    const threshold = thresholds[mission.difficulty - 1];
    const defensible = controls >= requiredContrasts(mission.difficulty) && support >= threshold;
    // A foundation case includes a revision round. Feedback depends only on public evidence.
    if (mission.difficulty===1 && !defensible && !mission.revising) {
      const moreStudies=entry.tests.some((test,i)=> !mission.evidence.some(e=>e.index===i) && canAfford(mission,test,'standard'));
      const hasSupportedChoice=controls>=requiredContrasts(1) && Math.max(...posterior(entry,mission.evidence))>=threshold;
      if (moreStudies || hasSupportedChoice) {
        mission.outcome={provisional:true,chosen,support,controls,defensible:false,cleared:false};
        s.screen='report';
        s.reward=-0.03;
        return;
      }
    }
    const matched = chosen === mission.hidden;
    // Publish a fresh field batch. This outcome is independent of the laboratory sample draws.
    const delivered = sampleCounts(matched ? .86 : .37, 20, tools);
    const cleared = matched && defensible;
    mission.outcome = { chosen, support, controls, defensible, matched, delivered, cleared };
    s.screen = 'report';
    if (cleared && !s.cleared.includes(s.active)) {
      s.cleared.push(s.active);
      s.findings[s.active] = { model: chosen, support, tests: mission.evidence.map(item => item.index), delivered };
    }
    if (s.oneCase) {
      s.terminal = cleared ? 'won' : 'lost';
      s.reward = cleared ? 1 : -1;
    }
  }

  function prepareRelay(s, tools) {
    s.screen = 'relay';
    s.active = null;
    s.mission = null;
    s.relay = {
      shift: 0, selected: [], outcome: null, wins: 0,
      faults: relay.shifts.map(shift => {
        const absent = tools.int(0, 2);
        return shift.faults.filter((_, i) => i !== absent);
      })
    };
  }

  function actions(s) {
    if (s.screen === 'map') {
      return [...choices(investigations.map(entry => 'open-' + entry.id)),
        ...(hasSixLenses(s.cleared) ? [{ id: 'open-relay' }] : []), idle];
    }
    if (s.screen === 'report') return s.mission.outcome?.provisional
      ? [...choices(['revise-report']), idle] : [...choices(['return-map', 'retry-case']), idle];
    if (s.screen === 'relay') {
      const board = s.relay;
      if (board.outcome) return [...choices(['return-map', board.outcome.ok ? 'next-shift' : 'refit-shift']), idle];
      const spent = board.selected.reduce((sum, i) => sum + relay.upgrades[i].cost, 0);
      const kits = relay.upgrades.flatMap((kit, i) => board.selected.includes(i) ||
        (board.selected.length < 2 && kit.cost + spent <= 4) ? ['kit-' + i] : []);
      return [...choices(['return-map', ...kits, ...(board.selected.length === 2 ? ['dispatch'] : [])]), idle];
    }
    if (s.screen === 'ending') return [{ id: 'return-map' }, idle];
    const entry = byId[s.active];
    const mission = s.mission;
    const studyActions = entry.tests.flatMap((test, i) => mission.evidence.some(result => result.index === i)
      ? [] : Object.keys(samples).filter(size => canAfford(mission, test, size)).map(size => testAction(i, size)));
    let reviews = mission.evidence.length
      ? entry.models.map((_, i) => 'file-' + i)
      : [];
    if (mission.revising) {
      const weights=posterior(entry,mission.evidence);
      const supported=reviews.filter((_,i)=>evidenceCount(mission,entry)>=requiredContrasts(1) && weights[i]>=thresholds[0]);
      if (supported.length || studyActions.length) reviews=supported;
    }
    return [...choices([...studyActions, ...reviews, ...(s.oneCase ? (mission.revising ? [] : ['withdraw']) : ['return-map'])]), idle];
  }

  function apply(s, action, tools) {
    const id = action.id;
    s.reward = 0;
    if (id === 'idle') {
      if (s.oneCase && s.turn >= 11) s.terminal = 'lost';
      return;
    }
    if (id === 'return-map') {
      s.screen = 'map';
      s.active = null;
      s.mission = null;
      s.relay = null;
      return;
    }
    if (id === 'revise-report') {
      s.screen='lab'; s.mission.revising=true; s.mission.outcome=null; return;
    }
    if (id === 'retry-case') {
      const previous = s.mission;
      s.screen = 'lab';
      // Retest the same mechanism with fresh draws so recovery can apply what the player learned.
      s.mission = { ...previous, revising:false, credits: budgets[previous.difficulty - 1], evidence: [], outcome: null,
        failures: previous.failures + 1 };
      return;
    }
    if (id === 'open-relay') { prepareRelay(s, tools); return; }
    if (id.startsWith('open-')) {
      const entry = byId[id.slice(5)];
      start(s, entry.id, entry.difficulty, tools.int(0, 2));
      return;
    }
    if (id.startsWith('study-')) {
      const [, index, size] = id.split('-');
      recordStudy(s, Number(index), size, tools);
      return;
    }
    if (id.startsWith('file-')) { submit(s, Number(id.at(-1)), tools); return; }
    if (id === 'withdraw') { s.terminal = 'lost'; s.reward = -1; return; }

    const board = s.relay;
    if (id.startsWith('kit-')) {
      const i = Number(id.at(-1));
      board.selected = board.selected.includes(i) ? board.selected.filter(index => index !== i) : [...board.selected, i];
    }
    if (id === 'dispatch') {
      const checked = board.faults[board.shift].map(fault => ({ ...fault, covered: board.selected.includes(fault.upgrade) }));
      board.outcome = { checked, ok: checked.every(fault => fault.covered) };
    }
    if (id === 'refit-shift') { board.selected = []; board.outcome = null; }
    if (id === 'next-shift') {
      board.wins++;
      if (board.wins === relay.shifts.length) {
        s.screen = 'ending';
        s.relayDone = true;
      } else {
        board.shift++;
        board.selected = [];
        board.outcome = null;
      }
    }
  }

  function observe(s) {
    if (!s.mission) return { screen: s.screen, cleared: [...s.cleared] };
    const entry = byId[s.active];
    return {
      screen: s.screen,
      active: s.active,
      difficulty: s.mission.difficulty,
      credits: s.mission.credits,
      target: thresholds[s.mission.difficulty - 1],
      contrastsTarget: requiredContrasts(s.mission.difficulty),
      evidenceCount: evidenceCount(s.mission, entry),
      models: entry.models.map(item => item.name),
      studies: entry.tests.map(({ title, rates, cost }) => ({ title, rates, cost })),
      evidence: s.mission.evidence.map(item => ({ ...item, counts: [...item.counts] })),
      posterior: posterior(entry, s.mission.evidence)
    };
  }

  window.AtlasField = { investigations, byId, evidenceCount, hasSixLenses, posterior, samples, thresholds, samePredictions, requiredContrasts };
  window.GAME_RULES = {
    init: () => ({ screen: 'map', active: null, mission: null, cleared: [], findings: {}, relayDone: false,
      relay: null, oneCase: false, terminal: null, reward: 0 }),
    actions,
    apply,
    status: s => s.terminal || 'playing',
    progress: s => s.oneCase ? (s.mission?.outcome?.cleared ? 1 : (6 - (s.mission?.credits ?? 6)) / 7)
      : (s.cleared.length + Number(s.relayDone)) / 19,
    phase: s => s.screen,
    tags(s, action) {
      if (action.id.startsWith('study-')) {
        const entry = byId[s.active];
        const lesson = 'K' + (entry.chapterIndex + 1);
        const index = Number(action.id.split('-')[1]);
        return samePredictions(entry.tests[index]) ? ['mistake:' + lesson] : ['rule:' + lesson, 'content:' + entry.id];
      }
      return [s.screen];
    },
    env: {
      observe,
      reward: s => s.reward,
      task({ difficulty }, random) {
        const index = Math.min(5, Math.floor(random() * chapters.length));
        return { id: chapters[index].id + '-' + difficulty, difficulty, mechanism: Math.floor(random() * 3) };
      },
      setup(s, { spec }) {
        s.oneCase = true;
        start(s, spec.id, spec.difficulty, spec.mechanism);
      },
      verify(s) {
        const outcome = s.terminal;
        return { success: outcome === 'won', outcome, score: outcome === 'won' ? 1 : 0 };
      },
      counterfactual(s) {
        const changed = { ...s, _rng: (s._rng ^ 0x193df01) >>> 0 };
        if (s.mission) changed.mission = { ...s.mission, hidden: (s.mission.hidden + 1) % 3 };
        return [changed];
      }
    }
  };
})();
