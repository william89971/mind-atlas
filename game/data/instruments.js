// Deterministic teaching instruments. Each can be replayed without a browser.
(() => {
  function pulseTrace(gap, inhibited) {
    let potential = 0;
    return Array.from({length: 7}, (_, tick) => {
      const input = (tick === 1 ? 3 : 0) + (tick === 1 + gap ? 3 : 0);
      const inhibition = inhibited && tick === 1 + gap ? 4 : 0;
      const value = Math.max(0, Math.max(0, potential - 1) + input - inhibition);
      const spike = value >= 5;
      potential = spike ? 0 : value;
      return { value, spike, input };
    });
  }
  function classify(counterexample) {
    // As in the original sorter, ties favor color. Shape determines the labels.
    const training = [[1,1],[1,1],[0,0],[0,0]];
    if (counterexample) training.push([0,1]);
    const audit = [[1,0],[0,1],[1,1],[0,0]];
    const fit = (rows, feature) => rows.filter(row => row[feature] === row[1]).length;
    const feature = fit(training,0) >= fit(training,1) ? 0 : 1;
    return { rule: ['color','shape'][feature], training: fit(training,feature), n: training.length, test: fit(audit,feature), labels: audit.map(row => row[feature]) };
  }
  function sampleReading(entry, result) {
    const weights = window.AtlasField.posterior(entry,[result]);
    const rank = weights.map((value,index) => ({value,index})).sort((a,b) => b.value-a.value);
    const ratio = rank[0].value / Math.max(1e-12,rank[1].value);
    const same = window.AtlasField.samePredictions(entry.tests[result.index]);
    const kind = same ? 'same' : ratio < 3 ? 'uncertain' : 'leader';
    return { kind, leader: rank[0].index, runner: rank[1].index, ratio };
  }
  function threshold(level) {
    const signal = [2,3,3,4,4,5], blank = [0,1,1,2,2,3];
    const hits = signal.filter(n => n >= level).length, falseAlarms = blank.filter(n => n >= level).length;
    return { hits, falseAlarms, misses: signal.length-hits };
  }
  window.AtlasInstruments = { pulseTrace, classify, sampleReading, threshold };
})();
