(async function startStation() {
  // One retry per missing reading asset. Never initialize with an incomplete
  // registry, which could overwrite a saved reading with an unrelated page.
  function retry(file) {
    return new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.onload=resolve;
      script.onerror=reject;
      script.src=file+'?station-retry';
      document.head.append(script);
    });
  }
  try {
    if (!window.AtlasResearch) await retry('learning/research.js');
    if (!window.AtlasTeaching) {
      if (window.AtlasInstallTeaching) window.AtlasInstallTeaching();
      else await retry('learning/teaching.js');
    }
    if (!window.AtlasTeaching) throw Error('Incomplete reading library');
  } catch {
    const scene=document.getElementById('scene');
    scene.innerHTML='<h1>Reading library unavailable</h1><p role="alert">The station could not load its reading files. Your saved work has not been changed. Reconnect and try again.</p><button type="button" data-retry-field>Retry loading</button>';
    scene.querySelector('button').onclick=()=>location.reload();
    return;
  }
  const chapters = window.AtlasChapters;
  const relay = window.AtlasRelay;
  const { byId, investigations, evidenceCount, hasSixLenses, posterior, samples, thresholds, samePredictions, requiredContrasts } = window.AtlasField;
  const kernel = window.GAKernel(window.GAME_RULES);
  const main = document.querySelector('#scene');
  const nav = document.querySelector('.dock');
  const progress = document.querySelector('#top-progress');
  const announcement = document.querySelector('#announcement');
  const install = document.querySelector('#install');
  const key = 'mind-atlas-field-campaign-v2';
  const query = new URLSearchParams(location.search);
  const testing = query.has('seed') || query.has('fast');
  const review = window.AtlasReview.make({ testing, byId, chapters, saveError });
  const reviewCount = document.querySelector('#review-count');
  let page = 'world';
  let selectedTest = 0;
  const store = { focus:'psych-1', entries:{}, legacy:{}, paused:{}, readings:{}, reading:'psych', activeRun:null };
  let filter = '';
  function saveError() { document.querySelector('#save-warning').hidden=false; }
  const museum = window.AtlasMuseum.make({store, review, source, relayCard});
  let savedView = '';
  let offlineReady = false;
  let androidInstall;
  let actionFocus = null;

  const number = n => String(n).padStart(2, '0');
  // Rounding up to a cut-off can make an ineligible report look ready.
  const percent = n => {
    const rounded = Math.round(n * 100);
    return (thresholds.some(t => n < t && rounded === Math.round(t * 100)) ? '<' : '') + rounded + '%';
  };
  const kicker = label => '<span class="kicker">' + label + '</span>';
  const marker = (chap) => '<span class="marker" aria-hidden="true">' + chap.icon + '</span>';
  const button = (label, attrs, tone = 'secondary') =>
    '<button type="button" class="button ' + tone + '" ' + attrs + '>' + label + '</button>';
  const act = (id, label, tone = 'secondary', hasAccess = true) =>
    button(label, 'data-ga-action="' + id + '"' + (hasAccess ? '' : ' disabled'), tone);
  const ui = (id, label, tone = 'secondary') => button(label, 'data-ui="' + id + '"', tone);
  const choice = (id, label, copy, press = false, enabled = true) =>
    button('<strong>' + label + '</strong><small>' + copy + '</small>',
      'data-ga-action="' + id + '" aria-pressed="' + press + '"' + (enabled ? '' : ' disabled'), 'choice');
  const meter = (value, tone = '') => '<div class="meter ' + tone + '" aria-hidden="true"><span style="width:' +
    Math.max(0, Math.min(100, Math.round(value * 100))) + '%"></span></div>';
  const readings = {
    'psych-2': ['Stephen Monsell · Task switching', 'https://www.sciencedirect.com/science/article/pii/S1364661303000287'],
    'psych-3': ['Chase and Simon · Perception in chess', 'https://iiif.library.cmu.edu/file/Simon_box00066_fld05055_bdl0001_doc0001.pdf#page=3'],
    'ling-2': ['MIT OpenCourseWare · Quantifier scope ambiguity', 'https://ocw.mit.edu/courses/24-900-introduction-to-linguistics-spring-2022/mit24_900s22_lec18.pdf#page=52'],
    'ling-3': ['Stanford Encyclopedia of Philosophy · Implicature', 'https://plato.stanford.edu/entries/implicature/'],
    'phil-2': ['Stanford Encyclopedia of Philosophy · Multiple realizability', 'https://plato.stanford.edu/entries/multiple-realizability/'],
    'ai-1': ['Google Machine Learning Crash Course · Dividing datasets', 'https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets'],
    'ai-3': ['Google Developers · Training-serving skew', 'https://developers.google.com/machine-learning/guides/rules-of-ml#rule_29_the_best_way_to_make_sure_that_you_train_like_you_serve_is_to_save_the_set_of_features_used_at_serving_time_and_then_pipe_those_features_to_a_log_to_use_them_at_training_time']
  };
  function source(chap, entryId) {
    const [title, href] = window.AtlasCatalog.sources[entryId] ?? readings[entryId] ?? chap.source;
    return '<a href="' + href + '" rel="noopener noreferrer" target="_blank">' + title + ' <span aria-hidden="true">↗</span></a>';
  }

  function load() {
    if (testing) return null;
    try {
      const record = JSON.parse(localStorage.getItem(key));
      if (record?.version !== 2 || !Array.isArray(record.snapshot?.cleared)) return null;
      const saved=record.museum;
      if (saved && byId[saved.focus] && saved.entries && saved.paused) Object.assign(store,saved);
      else {
        Object.assign(store.legacy,record.snapshot.findings || {});
        for (const id of Object.keys(store.legacy)) store.entries[id]=[{at:Date.now(),text:'',studies:[], imported:true}];
      }
      if (Number.isInteger(record.protocol) && record.protocol>=0 && record.protocol<5) selectedTest=record.protocol;
      if (['world','home','journal','manual','review'].includes(record.page) || (record.page==='reading' && Object.hasOwn(window.AtlasResearch,store.reading) && store.readings[store.reading])) page=record.page;
      return record.snapshot;
    } catch { return null; }
  }

  function persist() {
    if (testing) return;
    try { localStorage.setItem(key, JSON.stringify({ version: 2, snapshot: kernel.api.snapshot(), museum:store, protocol:selectedTest, page })); }
    catch { saveError(); }
  }

  function relayCard(s) {
    const board = s.screen === 'relay' ? s.relay : store.paused.relay?.relay;
    const complete = chapters.filter((_,i) => s.cleared.some(id => byId[id].chapterIndex === i)).length;
    return '<section class="relay-card"><div><span class="kicker">Final operation</span><h2>Signal Relay</h2><p>' +
      (hasSixLenses(s.cleared) ? 'Three shifts. Two problems per shift. Deploy the right tools before the deadline.' :
        complete + ' / 6 disciplines cleared. Clear one investigation in each to unlock the operation.') + '</p></div>' +
      (hasSixLenses(s.cleared) ? button(board ? 'Resume shift ' + (board.shift + 1) + ' →' : s.relayDone ? 'Replay operation →' : 'Open operation →', 'data-open="relay"', 'primary') :
        '<span class="locked">Locked</span>') + '</section>';
  }

  function supportBars(entry, weights) {
    return '<div class="support">' + entry.models.map((model, i) => '<div class="support-line"><div><span>' +
      model.name + '</span><strong>' + percent(weights[i]) + '</strong></div>' + meter(weights[i]) + '</div>').join('') + '</div>';
  }

  function caseStatus(entry, mission) {
    const completed = evidenceCount(mission, entry);
    const required = requiredContrasts(mission.difficulty);
    const support = Math.max(...posterior(entry, mission.evidence));
    const threshold = thresholds[mission.difficulty - 1];
    const ready = completed >= required && support >= threshold;
    const status = (met, value, label) => '<span class="' + (met ? 'met' : '') + '"><b>' +
      (met ? '✓ ' : '') + value + '</b> ' + label + '</span>';
    return '<button type="button" data-board class="case-status">' +
      status(false,mission.credits,mission.credits === 1 ? 'credit' : 'credits') +
      status(completed >= required,completed + '/' + required,'contrasts') +
      status(support >= threshold,percent(support) + ' / ' + percent(threshold),'top support') +
      '<strong>' + (ready ? 'File report' : 'Evidence') + ' ↓</strong></button>';
  }

  function contextPanel(entry) {
    return '<div class="panel case-notes">' + kicker('Field report · ' + entry.setting) +
      '<p>' + entry.incident + '</p><h3>' + entry.question + '</h3></div>';
  }

  function header(chap, entry, suffix = '') {
    return '<header class="case-head"><div class="case-top">' + ui('home', '← Atlas', 'text-button') + '<span>' +
      (entry.difficulty ? ['Foundation', 'Applied', 'Advanced'][entry.difficulty - 1] : 'Final operation') + suffix +
      '</span></div><div class="case-title">' + marker(chap) + '<div>' + kicker(chap.name) + '<h1>' +
      entry.title + '</h1></div></div></header>';
  }

  function evidencePanel(entry, mission, legal) {
    const weights = posterior(entry, mission.evidence);
    const target = requiredContrasts(mission.difficulty);
    const remaining = Math.max(0, target - evidenceCount(mission, entry));
    const threshold = thresholds[mission.difficulty - 1];
    const enough = !remaining && Math.max(...weights) >= threshold;
    const canStudy = [...legal].some(id => id.startsWith('study-'));
    const guidance = enough ? 'Choose the response backed by at least ' + percent(threshold) + ' support. The station will test it on a fresh batch.' :
      !canStudy ? 'No more studies fit the budget. File your best conclusion to see the result and try again.' :
      remaining ? 'Run ' + remaining + ' more informative ' + (remaining === 1 ? 'study' : 'studies') + ' and reach ' + percent(threshold) + ' support for one model. Filing early risks a failed report.' :
      'No model has reached ' + percent(threshold) + ' support yet. Try a study where the leading models disagree.';
    return '<section class="panel evidence"><div class="section-top"><h2>Evidence board</h2><span>' + mission.evidence.length +
      ' / 5 studies</span></div>' + supportBars(entry, weights) +
      '<p class="hint">Bars show relative support among these three models, starting with equal weight. They update when the observed counts are more likely under one model.</p>' +
      (mission.evidence.length ? '<div class="study-log">' + mission.evidence.map(item => {
        const test = entry.tests[item.index];
        return button('<strong>' + test.title + '</strong><small>A ' + item.counts[0] + '/' + item.n +
          ' · B ' + item.counts[1] + '/' + item.n + (samePredictions(test) ? ' · nondiagnostic' : '') +
          '</small>', 'data-study-log="' + item.index + '"', 'log-item');
      }).join('') + '</div>' : '<p class="empty">Run a study to build the evidence record.</p>') +
      '<div class="report-options"><h3>Send an intervention</h3><p>' +
      guidance + '</p>' +
      (mission.revising ? '<p>Guided revision opens an intervention when two informative studies and its model weight meet the evidence requirement. If the budget runs out, file your best conclusion.</p>' : '') +
      entry.models.map((model, i) => choice('file-' + i, model.response, model.name, false, legal.has('file-' + i))).join('') +
      '</div></section>';
  }

  function lab(s) {
    const entry = byId[s.active];
    const chap = chapters[entry.chapterIndex];
    const mission = s.mission;
    const legal = new Set(kernel.api.legalActions().map(action => action.id));
    const run=currentRun();
    const picker='<label class="protocol-select">Study protocol <select id="protocol">'+entry.tests.map((t,i)=>'<option value="'+i+'"'+(i===selectedTest?' selected':'')+'>'+t.title+(mission.evidence.some(e=>e.index===i)?' · recorded':'')+'</option>').join('')+'</select></label>';
    return '<article class="case-page" style="--lens:'+chap.color+'">'+header(chap,entry)+(entry.id==='psych-1' && selectedTest===0 ? '' : '<p class="bench-question">'+entry.question+'</p>')+
      '<div class="museum-bench"><div class="worktop">'+caseStatus(entry,mission)+museum.study(entry,mission,selectedTest,run,legal)+picker+
      window.AtlasBenches.render(entry.id,run?.instrument||0)+'</div><aside class="case-sidebar">'+
      contextPanel(entry)+evidencePanel(entry,mission,legal)+museum.reference(entry.id)+'</aside></div></article>';
  }

  function report(s) {
    const entry = byId[s.active];
    const chap = chapters[entry.chapterIndex];
    const outcome = s.mission.outcome;
    if (outcome.provisional) {
      return '<article class="case-page">'+header(chap,entry)+'<section class="panel feedback-step" data-ga-world data-ga-feedback><span class="kicker">Foundation · Guided revision</span><h2>Strengthen your report.</h2><p>You proposed '+entry.models[outcome.chosen].name+'. It has '+percent(outcome.support)+' support from '+outcome.controls+' informative contrasts. This bench asks for two contrasts and at least 70% support.</p><p>Keep your observations. Run a study where the candidates disagree, or select a response that your collected evidence supports.</p><div class="actions">'+act('revise-report','Return to my evidence →','primary')+'</div></section></article>';
    }
    const supported = entry.models[s.mission.hidden];
    const quality = !outcome.defensible
      ? 'The report had ' + outcome.controls + ' informative ' + (outcome.controls === 1 ? 'contrast' : 'contrasts') +
        ' and ' + percent(outcome.support) + ' support for the filed explanation. This case requires ' + requiredContrasts(s.mission.difficulty) + ' informative contrasts and ' +
        percent(thresholds[s.mission.difficulty - 1]) + ' support.'
      : 'Your report met the evidence requirement. ' +
        (outcome.matched ? 'The response also targeted the active mechanism.' : 'Sampling noise favored a different explanation from the active mechanism.');
    return '<article class="case-page" style="--lens:' + chap.color + '">' + header(chap, entry) +
      '<div class="report-grid"><div class="panel verdict ' + (outcome.cleared ? 'clear' : 'retry') +
      '" data-ga-feedback data-ga-world>' + kicker(outcome.cleared ? 'Investigation cleared' : 'Review required') +
      '<h2>' + (outcome.cleared ? 'Your intervention held.' : 'Reopen the investigation.') + '</h2><p>' + quality +
      '</p><div class="trial-score"><strong>' + outcome.delivered + '<span>/20</span></strong><div><span>Fresh field runs met the target</span>' +
      meter(outcome.delivered / 20) + '</div></div><h3>Active mechanism · ' + supported.name + '</h3><p>' +
      supported.why + '</p><p class="filed"><strong>You filed</strong> ' + entry.models[outcome.chosen].response + '</p>' +
      '<div class="actions">' + (outcome.cleared
        ? button('Test this idea in a new situation →', 'data-transfer="' + entry.id + '"', 'primary') + act('return-map', 'Continue campaign')
        : act('retry-case', 'Rerun with fresh samples →', 'primary') + act('return-map', 'Return to campaign')) +
      '</div></div><div class="panel transfer">' + kicker('Field journal') + '<h2>Take it outside the game.</h2><p>' +
      entry.transfer + '</p><p>' + source(chap, entry.id) + '</p>' +
      (entry.id==='psych-1'?'<p><a href="study/#course/memory">Investigate memory with published data →</a></p>':
        entry.id==='neuro-3'?'<p><a href="study/#unit/criterion">Separate sensitivity from response bias →</a></p>':'') +
      (outcome.cleared ? '<p class="learn-status">' + review.stateLabel(entry.id, Date.now()) + '</p>' : '') +
      '<details><summary>Review the evidence you collected</summary>' +
      supportBars(entry, posterior(entry, s.mission.evidence)) + '</details></div></div></article>';
  }

  function relayScreen(s) {
    const board = s.relay;
    const shift = relay.shifts[board.shift];
    const options = new Set(kernel.api.legalActions().map(item => item.id));
    const credits = 4 - board.selected.reduce((sum, i) => sum + relay.upgrades[i].cost, 0);
    const chap = { name: 'Signal Relay', icon: '⎔', color: '#d6baff' };
    return '<article class="case-page" style="--lens:' + chap.color + '">' +
      header(chap, { title: shift.title }, ' · Shift ' + (board.shift + 1) + ' / 3') +
      '<div class="report-grid"><section class="panel relay-brief" data-ga-world>' + kicker('Dispatch log') +
      '<h2>Two incidents. Two kit slots.</h2><p>' + shift.brief + '</p><ul>' +
      board.faults[board.shift].map(fault => '<li>' + fault.signature + '</li>').join('') + '</ul>' +
      (board.outcome ? '<div class="dispatch-result" data-ga-feedback><h3>' + (board.outcome.ok ? 'Shift secured' : 'A fault remains active') +
        '</h3><ul>' + board.outcome.checked.map(fault => '<li>' + (fault.covered ? '✓ ' + fault.resolved : '↺ Still unresolved: ' + fault.signature) +
          '</li>').join('') + '</ul>' + (board.outcome.ok ? act('next-shift', board.shift === 2 ? 'Close the operation →' : 'Next shift →', 'primary') :
          act('refit-shift', 'Refit and try again →', 'primary')) + '</div>' : '') + '</section>' +
       '<section class="panel relay-kit"><div class="section-top"><h2>Loadout</h2><span>' + credits +
       ' / 4 credits</span></div><div class="kit-options">' + relay.upgrades.map((kit, i) =>
        choice('kit-' + i, kit.title + ' · ' + kit.cost, kit.lens + ' · ' + kit.detail,
          board.selected.includes(i), options.has('kit-' + i))).join('') + '</div>' +
       (board.outcome ? '' : act('dispatch', 'Deploy selected kits →', 'primary', options.has('dispatch'))) + '</section></div></article>';
  }

  function ending(s) {
    return '<section class="panel ending" data-ga-world><span aria-hidden="true" class="ending-mark">✳</span>' +
      kicker('Signal Relay secured') + '<h1>Three shifts.<br> Six ways to think.</h1><p>Every incident had more than one possible explanation. ' +
      'You worked out which evidence mattered and deployed changes that held up in the field.</p><div class="actions">' +
      act('return-map', 'Open the campaign →', 'primary') + ui('journal', 'Open research notebook') +
      '</div><p class="hint">' + s.cleared.length + ' / 18 investigations cleared</p></section>';
  }

  function manual() {
    return '<section class="studio-page"><header>' + kicker('Field methods') + '<h1>How to investigate</h1>' +
      '<p>Cognitive science studies perception, attention, language, reasoning, and learning across brains, minds, machines, and social systems.</p></header>' +
      '<div class="guide-grid"><article class="panel"><h2>Choose an informative contrast.</h2><p>Read the field report and compare model predictions. A study is useful when its possible outcomes make the explanations disagree. Hold other cues fixed when you want to isolate one cause.</p>' +
      '<h2>Budget for a second look.</h2><p>A standard study draws 14 trials per condition. An extended study draws 36 and costs one extra credit. Larger samples reduce random variation. They still cannot resolve a contrast that all three models predict equally well.</p>' +
      '<h2>File a defensible report.</h2><p>A defensible report requires two informative contrasts (three in advanced cases), enough model support, and an intervention that targets the active mechanism. A premature report can fail even when you picked the right response.</p></article>' +
      '<article class="panel"><h2>How support is calculated</h2><p>Every case starts with equal weight on three candidate models. For each new count, the game updates their relative weights using binomial likelihoods. These are conditional comparisons of the models in the simulation.</p>' +
      '<details><summary>Read the calculation</summary><p>If a model predicts a rate p and you observe k events in n trials, its relative likelihood for that count is proportional to p<sup>k</sup>(1−p)<sup>n−k</sup>. The game multiplies likelihoods across conditions and normalizes the three weights.</p></details>' +
      '<h2>Practice the transfer</h2><p>After a case, explain the idea from memory. Then apply it in a fresh setting and compare your reasoning with the feedback. Review Lab schedules a new check on a later day.</p>' +
      '<p>The station cases use invented rates. The journal links to the underlying concepts, and the review lab separately tracks application and delayed checks.</p>' +
      '<p><a href="study/#guide">Plan an independent study session →</a></p>' +
      '<ul class="source-list"><li><a href="https://cogsci.berkeley.edu/node/7" target="_blank" rel="noopener">UC Berkeley · The Cognitive Hexagon ↗</a></li>' +
      chapters.map(chap => '<li>' + source(chap) + '</li>').join('') +
      '<li><a href="https://github.com/HKUDS/Game-Anything" target="_blank" rel="noopener">Game-Anything · HKUDS ↗</a></li></ul></article></div></section>';
  }

  function render({ toTop = false } = {}) {
    const s = kernel.S;
    const view = page === 'world' ? s.screen : page;
    const available=[...new Set([...s.cleared,...museum.unlocked()])];
    review.sync(available);
    const reviewStats = review.counts();
    reviewCount.hidden = reviewStats.due === 0;
    reviewCount.textContent = String(reviewStats.due);
    reviewCount.setAttribute('aria-label', reviewStats.due + ' ready');
    progress.setAttribute('aria-label',available.length+' of 18 investigated');
    progress.innerHTML = '<span><b>' + number(available.length) + '</b> / 18 <span>investigated</span></span>' + meter(available.length / 18);
    nav.querySelectorAll('button').forEach(node => {
      if (node.dataset.ui === (['world','reading'].includes(page) ? 'home' : page)) node.setAttribute('aria-current', 'page');
      else node.removeAttribute('aria-current');
    });
    const views = { map: museum.atlas, home:museum.atlas, lab, report, relay: relayScreen, ending, journal: state=>museum.notes(state,filter)+window.AtlasTeaching.notebook(store.readings,filter), manual,
      reading: () => window.AtlasTeaching.reader(store.reading,store.readings[store.reading]),
      review: state => review.render(available) };
    if (announcement.textContent) announcement.textContent = '';
    main.innerHTML = views[view](s);
    if (toTop || savedView !== view) window.scrollTo(0, 0);
    if (actionFocus) {
      const focused = main.querySelector(actionFocus);
      const target = focused && !focused.disabled ? focused : main.querySelector('h1,h2');
      target?.setAttribute('tabindex', target.matches('button') ? '0' : '-1');
      target?.focus({ preventScroll: true });
    }
    savedView = view;
  }

  function currentRun(create=false) {
    const id=kernel.S.active;
    if (!byId[id]) return null;
    if (create && !store.entries[id]?.[store.activeRun]) {
      const entries=store.entries[id] ||= [];
      store.activeRun=entries.length;
      entries.push({at:Date.now(),text:'',studies:[],instrument:0});
    }
    return store.entries[id]?.[store.activeRun];
  }
  function studyLog(index) {
    const r=currentRun(true);
    let t=r.studies.find(t=>t.index===index);
    if (!t) { t={index}; r.studies.push(t); }
    return t;
  }
  function recordEvidence() {
    for (const e of kernel.S.mission?.evidence || []) Object.assign(studyLog(e.index),e);
  }
  function open(id) {
    page='world';
    if ((id==='relay' && kernel.S.screen==='relay') || (kernel.S.active===id && kernel.S.screen==='lab')) { render({toTop:true}); persist(); return; }
    if (kernel.S.mission?.outcome?.provisional) kernel.api.step('revise-report');
    if (kernel.S.screen==='lab') {
      store.paused[kernel.S.active]={mission:kernel.S.mission,rng:kernel.S._rng,run:store.activeRun,protocol:selectedTest};
    }
    if (kernel.S.screen==='relay') store.paused.relay={relay:kernel.S.relay};
    const paused=store.paused[id];
    if (kernel.S.screen!=='map') kernel.api.step('return-map');
    store.activeRun=null;
    selectedTest=0;
    if(byId[id]) store.focus=id;
    kernel.api.step('open-'+id);
    if (paused) {
      const snapshot=kernel.api.snapshot();
      if (id==='relay') snapshot.relay=paused.relay;
      else {
        snapshot.mission=paused.mission;
        snapshot._rng=paused.rng;
        store.activeRun=paused.run;
        selectedTest=paused.protocol;
      }
      delete store.paused[id];
      kernel.api.restore(snapshot);
    }
    persist();
  }
  function pick(i) { studyLog(selectedTest).pick=i; persist(); }
  function showInstall() {
    if (androidInstall) {
      androidInstall.prompt();
      return;
    }
    const status = install.querySelector('.install-state');
    status.textContent = offlineReady ? 'Offline files are ready in this browser.' : '';
    install.showModal();
  }

  function reveal(selector) {
    const target=main.querySelector(selector);
    if (!target) return;
    target.tabIndex=-1;
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'start'});
  }

  document.addEventListener('click', event => {
    const target = event.target.closest('button');
    if (!target) return;
    const { ui: view, open: entryId, test, studyLog: logIndex, predict, gaAction, transfer, review: reviewAction } = target.dataset;
    const d=target.dataset;
    if (d.board!==undefined) { reveal(d.board==='report'?'.report-options h3':'.evidence h2'); return; }
    if (d.reading && Object.hasOwn(window.AtlasResearch,d.reading)) {
      store.reading=d.reading;
      store.readings[d.reading] ||= {};
      page='reading';
      persist();
      render({toTop:true});
      const heading=main.querySelector('h1');
      heading.tabIndex=-1;
      heading.focus({preventScroll:true});
      return;
    }
    if (page==='reading' && (d.design || d.readingAction)) {
      const record=store.readings[store.reading];
      let focusSelector;
      if (d.design) {
        const [field,choice]=d.design.split('-');
        record[field]=Number(choice);
        record.checked=false;
        focusSelector='[data-design="'+d.design+'"]';
      } else if (d.readingAction==='reveal') {
        record.revealed=true;
        focusSelector='.reading-page h2';
      } else if (d.readingAction==='check' && Number.isInteger(record.change) && Number.isInteger(record.measure)) {
        record.checked=true;
        record.lastDesign=[record.change,record.measure];
        focusSelector='.design-feedback';
      }
      persist();
      render();
      const selected=main.querySelector(focusSelector);
      if (selected) { selected.tabIndex=selected.matches('button')?0:-1; selected.focus({preventScroll:!!d.design}); }
      return;
    }
    if (d.arrive!==undefined) {
      open('psych-1'); pick(Number(d.arrive)); render({toTop:true});
      main.querySelector('[data-ga-action="study-0-standard"]')?.focus({preventScroll:true});
      return;
    }
    if (d.path!==undefined || d.concept) {
      store.focus=d.concept || window.AtlasCatalog.routes[Number(d.path)][2][0];
      persist(); render();
      const selected=main.querySelector('.specimen h2');
      selected.tabIndex=-1; selected.focus({preventScroll:true});
      selected.scrollIntoView({block:'nearest'}); return;
    }
    if (d.claim!==undefined || d.instrument!==undefined) {
      if (d.claim!==undefined) studyLog(selectedTest).claim=Number(d.claim);
      else currentRun(true).instrument=Number(d.instrument);
      persist();
      render();
      const selected=d.claim!==undefined?'[data-claim="'+d.claim+'"]':'[data-instrument="'+d.instrument+'"]';
      main.querySelector(selected)?.focus({preventScroll:true});
      const feedback=main.querySelector('.reason');
      if (d.claim!==undefined && feedback?.getBoundingClientRect().top>innerHeight-150) {
        feedback.scrollIntoView({block:'center'});
      }
      return;
    }
    if (transfer || reviewAction) {
      const advance = transfer ? review.enter(transfer) : review.handle(reviewAction);
      if (transfer && !advance) return;
      page = 'review'; review.persist(); persist();
      if (event.detail === 0) actionFocus = advance ? 'h1' : '[data-review="' + reviewAction + '"]';
      render({ toTop: advance });
      actionFocus = null;
      return;
    }
    if (event.detail===0 && view && view!=='install') actionFocus='h1';
    if (event.detail === 0 && (entryId || test !== undefined || logIndex !== undefined || predict !== undefined || gaAction)) {
      actionFocus = entryId ? 'h1' : predict !== undefined ? '[data-predict="' + predict + '"]'
        : test !== undefined || logIndex !== undefined ? '[data-test="' + (test ?? logIndex) + '"]'
        : '[data-ga-action="' + gaAction + '"]';
    }
    if (entryId) open(entryId);
    if (view === 'install') showInstall();
    if (view && view !== 'install') {
      page = view === 'resume' ? 'world' : view;
      render({ toTop: true }); persist();
    }
    if (test !== undefined || logIndex !== undefined) {
      selectedTest = Number(test ?? logIndex); persist();
      render();
      reveal('.laboratory h2');
    }
    if (predict !== undefined) {
      pick(Number(predict));
      render();
    }
    if (gaAction) {
      if (gaAction === 'retry-case') { selectedTest = 0; store.activeRun=null; }
      page = 'world';
      const changed=kernel.api.step(gaAction);
      if (changed && ['dispatch','refit-shift','next-shift'].includes(gaAction)) window.scrollTo(0,0);
      if (changed && gaAction.startsWith('study-')) {
        if (main.querySelector('.laboratory')?.getBoundingClientRect().top < 0) reveal('.laboratory h2');
        const counts = Array.from(main.querySelectorAll('.count-line'), line =>
          line.querySelector('span').textContent + ', ' + line.querySelector('strong').textContent);
        announcement.textContent = 'Study recorded. ' + counts.join('. ') + '. The evidence board has updated.';
      }
    }
    actionFocus = null;
  });

  main.addEventListener('input', event => {
    if (event.target.id === 'recall-note') { review.note(event.target.value); review.persist(); }
    const {note,run,readingNote}=event.target.dataset;
    if (page==='reading' && ['prediction','explanation'].includes(readingNote)) {
      store.readings[store.reading][readingNote]=event.target.value;
      persist();
    }
    if (note && store.entries[note]?.[run]) { store.entries[note][run].text=event.target.value; persist(); }
  });

  main.addEventListener('change',event=>{
    if (event.target.id==='protocol') { selectedTest=Number(event.target.value); persist(); render({toTop:true}); main.querySelector('.laboratory h2').tabIndex=-1; main.querySelector('.laboratory h2').focus({preventScroll:true}); }
    if (event.target.id==='note-filter') {filter=event.target.value; render(); main.querySelector('#note-filter').focus();}
  });
  kernel.api.reset(Number(query.get('seed')) || (crypto.getRandomValues(new Uint32Array(1))[0] || 1));
  const existing = load();
  if (existing) { kernel.api.restore(existing); recordEvidence(); persist(); }
  kernel.on((event,action) => {
    if (event==='reset' || (event==='step' && (action.id.startsWith('open-') || action.id==='retry-case'))) { store.activeRun=null; selectedTest=0; }
    if (event === 'step' && !kernel.S.oneCase) {
      if(action.id.startsWith('study-')) recordEvidence();
      persist();
    }
    render();
  });
  window.__GA__ = kernel.api;
  render();
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    androidInstall = event;
  });
  if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) {
    document.querySelector('.top-install').hidden = true;
  }
  if ('serviceWorker' in navigator && ['http:', 'https:'].includes(location.protocol)) {
    navigator.serviceWorker.register('worker.js').then(() => navigator.serviceWorker.ready)
      .then(() => {
        offlineReady = true;
        if (install.open) install.querySelector('.install-state').textContent = 'Offline files are ready in this browser.';
      }).catch(() => { /* A web-only session can continue online. */ });
  }
})();
