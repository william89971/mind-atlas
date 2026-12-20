(() => {
  const content = window.AtlasLearning;
  const day = 24 * 60 * 60 * 1000;
  const retry = 10 * 60 * 1000;
  const intervals = [1, 3, 7, 14, 30];
  const confidenceLevels = ['unsure', 'fairly', 'very'];

  function blank() {
    return { attempts: 0, correct: 0, delayed: 0, overconfident: 0, interval: 0, dueAt: null,
      firstCorrectAt: null, lastCorrect: null, history: [] };
  }

  function record(previous, { answer, confidence, variant, note, independent=true }, now) {
    if (!Number.isFinite(now) || ![0, 1, 2].includes(answer) || ![0, 1].includes(variant) ||
        !confidenceLevels.includes(confidence)) throw new Error('Invalid practice result');
    const old = previous || blank();
    const right = answer === 0;
    const spacedWin = right && old.lastCorrect === true && old.dueAt <= now;
    const earlyWin = right && old.lastCorrect === true && old.dueAt > now;
    const interval = right && spacedWin ? Math.min(old.interval + 1, intervals.length - 1)
      : earlyWin ? old.interval : 0;
    const dueAt = earlyWin ? old.dueAt : now + (right ? intervals[interval] * day : retry);
    const history = [...old.history.slice(-7), {
      answer, confidence, variant, note: typeof note === 'string' ? note.trim().slice(0, 360) : '', at: now, right, spacedWin, independent
    }];
    return {
      pastApplications: old.history.length===8 ? [...(old.pastApplications || []),old.history[0]] : (old.pastApplications || []),
      attempts: old.attempts + 1, correct: old.correct + Number(right), delayed: old.delayed + Number(spacedWin),
      overconfident: old.overconfident + Number(!right && confidence === 'very'), interval, dueAt,
      appliedAt: old.appliedAt ?? (right && independent ? now : null),
      recalledAt: old.recalledAt ?? (spacedWin && independent && old.baselineVariant !== variant ? now : null),
      baselineVariant: right && !earlyWin ? variant : old.baselineVariant,
      firstCorrectAt: old.firstCorrectAt ?? (right ? now : null), lastCorrect: right, history
    };
  }

  function readiness(entry, now) {
    if (!entry) return 'new';
    if (entry.dueAt <= now) return 'due';
    return entry.lastCorrect ? 'waiting' : 'retry';
  }

  function nextVariant(entry, now) {
    // A due check contrasts with the first pass, even after early practice.
    // After a miss always switch away from the actual example just attempted.
    const previous = entry?.lastCorrect && entry.dueAt <= now
      ? entry.baselineVariant : entry?.history.at(-1)?.variant;
    return [0,1].includes(previous) ? 1 - previous : (entry?.attempts || 0) % 2;
  }

  function orderFor(id, attempts) {
    const index = Object.keys(content).indexOf(id);
    const correctPosition = (index + attempts) % 3;
    const order = (index + attempts) % 2 ? [2, 1] : [1, 2];
    order.splice(correctPosition, 0, 0);
    return order;
  }

  function nextQueue(cleared, records, now, mode) {
    const valid = [...new Set(cleared)].filter(id => Object.hasOwn(content, id));
    const due = valid.filter(id => ['new', 'due'].includes(readiness(records[id], now)));
    const pool = mode === 'due' ? due : valid;
    // One notion from each pillar before revisiting a pillar. Within a pillar prefer reviews
    // already due, then freshly unlocked material, then items seen furthest in the past.
    function priority(id) {
      const entry = records[id];
      if (!entry) return [1, 0];
      return entry.dueAt <= now ? [0, entry.dueAt] : [2, entry.history.at(-1)?.at || 0];
    }
    const sorted = [...pool].sort((a, b) => {
      const x = priority(a), y = priority(b);
      return x[0] - y[0] || x[1] - y[1];
    });
    const queue = [];
    const seen = new Set();
    for (const id of sorted) {
      const pillar = id.split('-')[0];
      if (!seen.has(pillar)) {
        seen.add(pillar);
        queue.push(id);
      }
    }
    for (const id of sorted) if (!queue.includes(id)) queue.push(id);
    return queue.slice(0, 6);
  }

  function readRecords(raw) {
    const records = {};
    if (raw?.version !== 1 || !raw.records || typeof raw.records !== 'object') return records;
    for (const id of Object.keys(content)) {
      const value = raw.records[id];
      if (!value || !Number.isSafeInteger(value.attempts) || value.attempts < 1 || !Number.isFinite(value.dueAt) ||
        !Number.isSafeInteger(value.interval) || value.interval < 0 || value.interval >= intervals.length ||
        typeof value.lastCorrect !== 'boolean' || !Array.isArray(value.history)) continue;
      if (['correct', 'delayed', 'overconfident'].some(key => !Number.isSafeInteger(value[key]) || value[key] < 0)) continue;
      const history=value.history.filter(row => row && Number.isFinite(row.at) && [0,1].includes(row.variant) && [0,1,2].includes(row.answer)).slice(-8);
      const first=history.find((r,i)=>r.right && r.independent!==false && (i===0 ? r.at===value.firstCorrectAt && value.attempts===history.length : history[i-1].right || r.at-history[i-1].at>=retry));
      const later=history.find((r,i)=>r.spacedWin && history.slice(0,i).some(p=>p.right && p.variant!==r.variant));
      records[id] = { ...value, history,
        appliedAt: 'appliedAt' in value ? value.appliedAt : first?.at ?? null,
        recalledAt: 'recalledAt' in value ? value.recalledAt : later?.at ?? null,
        baselineVariant: value.baselineVariant ?? history.filter(r=>r.right).at(-1)?.variant };
    }
    return records;
  }

  window.AtlasReviewCore = { record, readiness, nextVariant, orderFor, nextQueue, readRecords };
})();
