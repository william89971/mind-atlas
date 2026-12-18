(function installTeaching() {
  // Deferred scripts can fail independently. Let the entry point retry the
  // missing source before enumerating lessons or restoring any saved state.
  if (!window.AtlasResearch) {
    window.AtlasInstallTeaching = installTeaching;
    return;
  }
  // Short, case-specific lessons shown beside the learner's first observations.
  const ideas = {
    'psych-1':'Seeing the answer can make it feel available. Remembering later requires producing it when the page, the teacher or the familiar cue is gone. That is why this bench tests both crews after a delay.',
    'psych-2':'Two kinds of mental work can slow the same response. Switching means changing which rule is active. Conflict means two cues call for competing answers even under a single rule. Design a trial that changes only one of these demands.',
    'psych-3':'Experts can treat a familiar arrangement as one meaningful unit, or chunk. A chess player might encode a defensive formation where a novice sees separate pieces. Scrambling the relationships tests how much that structure helped.',
    'neuro-1':'A neuron receives many small changes in voltage. A change can linger long enough to overlap with the next one. Timing, location and inhibition help determine whether the combined response reaches the level that triggers a spike.',
    'neuro-2':'Removing one pathway asks whether the system needs it under these conditions. If a second pathway can do the same job, removing either alone may produce little change. Compare single and joint interruptions.',
    'neuro-3':'Detecting a weak signal involves both sensory information and a decision about when to say yes. Someone who says yes more readily can gain hits and false alarms together. Blank trials make that tradeoff visible.',
    'ling-1':'Words form groups inside a sentence. In “I saw the guide with binoculars,” the last phrase can describe how I saw, or which guide I saw. Try paraphrasing both scenes before you inspect the counts.',
    'ling-2':'The order in which words like “every” and “a” apply changes what would make a sentence true. If every reader chose a book, they might all share one or each have a different one. Draw the reader-to-book links.',
    'ling-3':'A listener uses the words and a guess about why the speaker chose them. “Some passed” often suggests that others failed. Adding “perhaps all” shows that the original words leave room for that possibility.',
    'anthro-1':'A signal acquires practical meaning through a group’s routines. To learn what a light means here, watch what people do when it appears and ask them to demonstrate a normal handoff.',
    'anthro-2':'A task can be organized across people, tools and time. A written mark can hold a decision until another person acts. Trace the information through the handoff to locate the work each part contributes.',
    'anthro-3':'A count depends on the rule people use to put events into categories. Two teams can report ten finished jobs while disagreeing about whether a job awaiting inspection counts. Have both classify the same borderline cases.',
    'phil-1':'Evidence underdetermines an explanation when several accounts predict the same observation. A sign follower and a map reader both reach a goal beside a correct sign. Move the goal while holding the sign fixed to separate them.',
    'phil-2':'A function describes what a system does. A procedure describes how it does it, and a physical implementation tells us what carries out the steps. Matching outputs on one task leaves several possible procedures and implementations open.',
    'phil-3':'Calibration asks whether stated confidence agrees with the observed frequency of success across comparable cases. If someone calls many answers 80% certain, inspect that group. The fate of one answer cannot settle the question.',
    'ai-1':'Learning selects a rule that fits the examples. If every circle is red, color and shape may work equally well during training. A blue circle forces those rules to predict different labels.',
    'ai-2':'A classifier can turn a graded score into a decision by setting a cutoff. Lowering it admits additional cases of both kinds. Compare missed events and false alarms using the relevant group totals and the cost of each error.',
    'ai-3':'Performance depends on which cases arrive. A model can keep the same daytime and nighttime accuracy and still score worse overall when more cases arrive at night. Check each group and its share of the total.'
  };
  const lessons = window.AtlasResearch;
  const disciplines = Object.fromEntries(window.AtlasChapters.map(c=>[c.id,c.name]));
  const keys = Object.keys(lessons);
  const encode = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch]);
  const button = (key,value,label,style='secondary',extra='') =>
    '<button type="button" class="button '+style+'" data-'+key+'="'+value+'" '+extra+'>'+label+'</button>';

  // Each plate uses the same ink as its discipline. Draw once, even on repeated visits.
  const repeat = (n,draw) => Array.from({length:n},(_,i)=>draw(i)).join('');
  function plate(key) {
    const line = (path,alpha=1,width=1) =>
      `<path d="${path}" opacity="${alpha}" stroke-width="${width}"/>`;
    const dot = (x,y,r=1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor" stroke="none"/>`;
    const arc = (x,y,w,h,angle) =>
      `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" transform="rotate(${angle} ${x} ${y})"/>`;
    let ink='';
    switch (key) {
      case 'psych':
        ink=repeat(27,i=>line(`M-8 ${89+i} Q52 ${103-2*i} 110 ${60+i}
          C188 ${-34+6*i} 196 ${140-i} 261 ${65-i}
          S371 ${34+4*i} 410 ${41+1.7*i}`,.84-i*.019,.9));
        ink+=line('M110 60V120M261 65V120M110 60H261',.35)+dot(110,60,3)+dot(261,65,3);
        break;
      case 'neuro': {
        // Reproducible branching dendrites with a taper towards the tips.
        const branch=(x,y,a,length,depth)=>{
          const u=Math.round(x+length*Math.cos(a)), v=Math.round(y+length*.64*Math.sin(a));
          const path=line(`M${x} ${y} Q${u} ${y} ${u} ${v}`,.45+depth*.09,.5+depth*depth*.13);
          if (!depth) return path+dot(u,v,.9);
          const turn=.38+.3*Math.sin(u+v);
          return path+branch(u,v,a+turn,length*.67,depth-1)+branch(u,v,a-turn,length*.79,depth-1);
        };
        ink=repeat(8,i=>branch(220,64,i*.785+.28,52+12*Math.sin(i*3),4))+
          dot(220,64,8)+arc(220,64,13,11,34)+arc(220,64,63,63,0);
        break;
      }
      case 'ling':
        ink=repeat(99,i=>{
          const h=2+Math.pow(Math.sin(i*.14),2)*(12+36*Math.pow(Math.sin(i*.05),2))*Math.abs(Math.cos(i*1.61));
          return line(`M${i*4+4} ${67-h}v${h*2}`,.8,1.6);
        })+repeat(6,i=>line(`M0 67Q65 ${75+i} 96 67C160 ${-45+i*20} 190 ${188-i*22} 245 67S326 ${92-i*8} 400 67`,.55));
        break;
      case 'anthro':
        ink=repeat(22,i=>arc(130+i*4,69,49+i*3,24+i*1.5,i*7-45));
        break;
      case 'phil':
        ink=repeat(24,i=>arc(200,63,92,14+i*.95,i*7.5));
        break;
      case 'ai':
        ink=repeat(4,i=>repeat(5,j=>repeat(5,k=>
          line(`M${54+i*73} ${17+j*23}l73 ${(k-j)*23}`,.28))+
          dot(54+i*73,17+j*23,3)+dot(346,17+j*23,3)));
        break;
    }
    return '<svg class="plate" viewBox="0 0 400 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none" stroke="currentColor">'+ink+'</svg>';
  }

  const plates=Object.fromEntries(keys.map(key=>[key,plate(key)]));
  function library(records) {
    return '<section class="paper-library" id="research-library"><div class="section-heading"><h2>Inside the research</h2>'+
      '<a href="#pathways">Explore the atlas ↓</a></div><div class="paper-grid">'+keys.map(key=>{
      const lesson=lessons[key], record=records[key];
      const color=window.AtlasChapters.find(ch=>ch.id===key).color;
      const status=record?.checked?'Review design':record?.revealed?'Continue reading':lesson.method;
      return button('reading',key,plates[key]+'<small>'+disciplines[key]+'</small><strong>'+lesson.title+
        '</strong><span>'+status+' <b aria-hidden="true">→</b></span>','paper-tile','style="--lens:'+color+'"');
    }).join('')+'</div></section>';
  }

  function designChoice(record,field,heading,options) {
    return '<fieldset class="design-choice"><legend>'+heading+'</legend>'+options.map((option,i)=>
      button('design',field+'-'+i,option,'choice','aria-pressed="'+(record[field]===i)+'"')).join('')+'</fieldset>';
  }

  function reader(key, record) {
    const lesson=lessons[key];
    const intro='<article class="reader"><header><div class="case-top">'+button('ui','home','← Atlas','text-button')+
      '<span>'+disciplines[key]+'</span></div><span class="kicker">'+lesson.method+'</span><h1>'+lesson.title+'</h1></header>';
    if (!record.revealed) {
      return intro+'<section class="panel reading-page"><h2>Before you see the evidence</h2><p>'+lesson.scene+
        '</p><label class="note-label">What do you expect, and why? <small>(write or think it through)</small><textarea data-reading-note="prediction" maxlength="1200">'+encode(record.prediction)+'</textarea></label>'+
        button('reading-action','reveal','Explore the reasoning →','primary')+'</section></article>';
    }
    const ready=Number.isInteger(record.change)&&Number.isInteger(record.measure);
    const design='<section class="panel reading-page"><span class="kicker">Your follow-up investigation</span><h2>'+lesson.task+'</h2>'+
      designChoice(record,'change','What will you compare?',lesson.change)+designChoice(record,'measure','What will you record?',lesson.measure)+
      button('reading-action','check','Check my design','primary',ready?'':'disabled')+'</section>';
    const source='<a href="'+lesson.source[1]+'" target="_blank" rel="noopener noreferrer">'+lesson.source[0]+' ↗</a>';
    const body='<section class="panel reading-page"><h2>'+(key==='phil'?'Work through the argument':key==='neuro'?'Follow the mechanism':'What the researchers found')+'</h2><p>'+lesson.observation+
      '</p><h3>What explains it?</h3><p>'+lesson.inference+'</p><h3>How far does the evidence go?</h3><p>'+lesson.boundary+'</p><p>'+source+'</p>'+
      (record.prediction?'<details><summary>Revisit my prediction</summary><blockquote>'+encode(record.prediction)+'</blockquote></details>':'')+'</section>';
    let feedback='';
    if (record.checked && ready) {
      const changeOK=record.change===lesson.key[0], measureOK=record.measure===lesson.key[1];
      feedback='<section class="panel reading-page design-feedback" tabindex="-1"><span class="kicker">Design feedback</span><h2>'+(changeOK&&measureOK?'Your design can distinguish the accounts.':'There is another explanation to rule out.')+'</h2>'+
        '<h3>'+(changeOK?'Comparison works':'Reconsider the comparison')+'</h3><p>'+lesson.why[0]+'</p><h3>'+(measureOK?'Measurement works':'Reconsider the measurement')+'</h3><p>'+lesson.why[1]+'</p></section>';
    }
    const finish=record.checked && ready ? '<section class="panel reading-page"><h2>Explain it to someone else</h2><p>'+lesson.teach+'</p>'+
      '<label class="note-label">My explanation<textarea data-reading-note="explanation" maxlength="1600">'+encode(record.explanation)+'</textarea></label>'+
      '<details><summary>Compare my explanation with the key ideas</summary><ul>'+lesson.criteria.map(c=>'<li>'+c+'</li>').join('')+'</ul></details>'+
      '<div class="actions">'+button('open',lesson.id,'Try the related experiment →','primary')+button('ui','journal','Open notebook')+'</div></section>':'';
    return intro+body+design+feedback+finish+'</article>';
  }

  function notebook(records,idFilter) {
    const entries=keys.filter(key=>records[key] && (!idFilter || lessons[key].id===idFilter));
    if (!entries.length) return '';
    return '<section class="paper-library"><div class="section-heading"><h2>Research readings</h2></div>'+entries.map(key=>{
      const r=records[key], lesson=lessons[key];
      const design=r.lastDesign;
      return '<article class="panel reading-entry"><span class="kicker">'+disciplines[key]+'</span><h3>'+lesson.title+'</h3>'+
        (r.prediction?'<p><b>My prediction</b> · '+encode(r.prediction)+'</p>':'')+
        (design?'<p><b>Last design checked</b> · '+lesson.change[design[0]]+'. '+lesson.measure[design[1]]+'.</p>':'')+
        (r.explanation?'<p><b>My explanation</b> · '+encode(r.explanation)+'</p>':'')+button('reading',key,'Reopen reading →')+'</article>';
    }).join('')+'</section>';
  }
  window.AtlasTeaching={ideas,library,reader,notebook};
})();
