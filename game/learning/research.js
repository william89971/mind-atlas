// Each lesson distinguishes the cited evidence from a new, hypothetical design problem.
(() => {
  const studies = {
    psych: {
      id:'psych-1', title:'When a worse practice score is good news', method:'Memory experiment',
      scene:'You have one more session before giving a talk. You can reread the text or close it and reconstruct the argument. Rereading feels smoother. Which method would you trust if the talk were next week?',
      observation:'Roediger and Karpicke had students study passages and either study again or recall what they had read. On a final test five minutes later, restudy had the advantage. At longer delays, the retrieval groups remembered more.',
      inference:'The act of measuring memory can change it. Trying to reconstruct an idea gives you practice finding it again. A score taken just after practice measures what is accessible at that moment. A delayed test asks what remains accessible after time has passed.',
      boundary:'The experiment varied retrieval versus restudy. It answers a different question from the opening simulation, which varies the spacing of practice sessions.',
      source:['Roediger & Karpicke (2006) · Test-enhanced learning','https://pubmed.ncbi.nlm.nih.gov/16507066/'],
      task:'Your class wants to know whether retrieval helps people explain a new concept a week later. Design a fair comparison.',
      change:['Assign learners to retrieval or rereading with equal time','Let each learner choose a favorite method'],
      measure:['Ask how familiar the notes feel immediately','Give everyone the same cue-free explanation task a week later'],
      key:[0,1], why:['Assignment helps separate practice method from who already studies effectively. Equal time removes another competing explanation.','A delayed explanation measures the ability the class wants. Familiarity with a visible page measures something different.'],
      teach:'A friend says, “I knew it last night.” Explain how that can be true even if they cannot explain it today.',
      criteria:['Distinguish immediate accessibility from later retention.','Describe one way to practice reconstructing the idea without looking.']
    },
    neuro: {
      id:'neuro-1',title:'How two quiet inputs can produce a spike',method:'Mechanism model',
      scene:'Imagine two weak excitatory inputs reaching the same neuron. Neither triggers a spike by itself. If both arrive, what else would you need to know before predicting whether the cell fires?',
      observation:'An excitatory input can cause a graded change in membrane voltage that decays with time. When another input arrives before the first response has faded, their effects can overlap. If the voltage at the spike initiation region reaches threshold, the cell can fire.',
      inference:'Timing is part of the signal. Repeated activity from one input can sum over time. Inputs from different synapses can also combine. Inhibition can alter the combined effect. Counting incoming events alone throws away information that matters.',
      boundary:'This is a textbook mechanism. In the pulse bench, voltage and time use invented units. Real synapses differ in strength, location and how they affect the membrane.',
      source:['Purves et al. · Summation of Synaptic Potentials','https://www.ncbi.nlm.nih.gov/books/NBK11104/'],
      task:'Two pulses together trigger a spike. You suspect residual voltage from the first pulse matters. How would you test that explanation?',
      change:['Make the second pulse stronger as you shorten the gap','Change the gap while keeping pulse strengths and input site fixed'],
      measure:['Record the voltage trace and whether threshold is crossed','Count how many pulses the stimulator delivered'],
      key:[1,0],why:['Holding strength and site fixed isolates the timing change. Changing strength too would leave two possible causes.','The voltage trace shows whether a residual response was present before the second input. Delivered pulse count is identical across your conditions.'],
      teach:'Explain to someone who uses a step counter why counting neural inputs can miss an important part of the signal.',
      criteria:['Describe a response that fades between inputs.','Connect overlap with the possibility of crossing threshold.']
    },
    ling: {
      id:'ling-1',title:'What your eyes reveal before a sentence ends',method:'Eye-tracking experiment',
      scene:'A listener hears an instruction to put an apple on a towel in a box. At the word “towel,” they could hear a destination or a clue about which apple to pick. Would adding a second apple change where they look, even with the same recording?',
      observation:'Tanenhaus and colleagues tracked listeners’ eyes as they followed spoken instructions among real objects. With one relevant apple, listeners often looked toward a possible destination during the ambiguous phrase. With two apples to distinguish, that tendency was reduced.',
      inference:'A listener builds an interpretation while speech unfolds. If two apples are visible, a location phrase is useful for identifying the intended one. Where the eyes move during the phrase provides evidence about an interpretation that can disappear by the time the instruction ends.',
      boundary:'A look is an indirect measure. Gaze, wording and the alternatives in the scene must be interpreted together. The final action alone can conceal an early misreading.',
      source:['Tanenhaus et al. (1995) · Visual context and spoken language','https://pubmed.ncbi.nlm.nih.gov/7777863/'],
      task:'Test whether visual context changes an early interpretation of “the mug on the tray.”',
      change:['Use the same recording with one or two candidate mugs','Use a slower recording only in the two-mug scene'],
      measure:['Count correct final placements only','Compare looks toward the possible destination during the ambiguous words'],
      key:[0,1],why:['The same recording holds pronunciation, timing and emphasis fixed. A slower recording could itself change interpretation.','Time-locked looks can reveal an early detour even when everyone eventually moves the correct mug.'],
      teach:'Why could two listeners place the mug correctly yet have understood the middle of the sentence differently?',
      criteria:['Give the phrase two possible roles.','Explain why a measure taken during the phrase reveals something the final placement can miss.']
    },
    anthro: {
      id:'anthro-2',title:'Who remembers when a cockpit remembers?',method:'Field observation',
      scene:'A crew needs a speed value calculated earlier. Someone sets a marker on an instrument. Later, another person reads it during a different task. Where was the information in the interval?',
      observation:'Hutchins traced how cockpit crews coordinated people, procedures and marks on instruments to handle speed information. A speed marker can preserve a value selected earlier and make it available when a pilot needs to act.',
      inference:'Changing the unit of analysis changes the question. Following one person asks what that individual recalls. Following the task asks how a value is calculated, represented, checked and used across people and tools. A well-arranged environment can carry part of the work across time.',
      boundary:'This was an analysis of a particular work system. It does not establish that every tool improves memory or that every crew follows the same routine.',
      source:['Hutchins (1995) · How a Cockpit Remembers Its Speeds','https://pages.ucsd.edu/~ehutchins/documents/CockpitSpeeds.pdf'],
      task:'At a café, an order survives a shift change. You want to understand how the café keeps track of it.',
      change:['Ask only the outgoing worker to recall every order from memory','Follow one order through the spoken request, ticket, handoff and pickup'],
      measure:['Record who can recover each detail, when, and from which cue','Record only whether the drink eventually arrived'],
      key:[1,0],why:['Tracing a single order keeps the handoffs and external records in view. A solo memory test changes the system under study.','A successful delivery is compatible with several explanations. Tracking access to each detail locates where the work was done.'],
      teach:'If an order is lost when the ticket printer fails, what have you learned about the café? What remains unknown about the barista?',
      criteria:['Identify a dependency between a person, a representation and a handoff.','Separate team performance from an individual’s memory capacity.']
    },
    phil: {
      id:'phil-2',title:'Two machines, one ability',method:'Philosophical argument',
      scene:'Two devices return the correct answer to every multiplication problem from a small list. One could store a table. Another could compute the product. What exactly have the matching answers established?',
      observation:'The multiple realizability thesis proposes that a mental kind can be realized by different physical kinds. The machines illustrate a narrower distinction: the same input–output function on a finite test set can be produced by different procedures.',
      inference:'An ability, a procedure and a physical implementation answer different questions. For example, a multiplication procedure can run on different hardware. Two procedures can also agree on the tested inputs. Evidence for agreement on a task leaves open how the agreement was achieved.',
      boundary:'This is a thought experiment about what follows from evidence. Two working calculators cannot settle whether a particular human mental state has multiple physical realizations.',
      source:['Stanford Encyclopedia of Philosophy · Multiple Realizability','https://plato.stanford.edu/entries/multiple-realizability/'],
      task:'Your two candidate devices are a finite lookup table and a multiplication algorithm that handles larger inputs. Which test could distinguish these specific accounts?',
      change:['Repeat the same familiar problems in a different order','Choose an input outside the proposed table but within the algorithm’s range'],
      measure:['Compare the outputs with each account’s prediction for that input','Record only how many familiar answers matched yesterday'],
      key:[1,0],why:['A new input on which the candidate accounts disagree can separate them. Reordering covered entries leaves both accounts successful.','A candidate explanation earns support through a distinguishing prediction. Agreement on yesterday’s list was already expected under both.'],
      teach:'Explain why “both devices passed” is a weaker claim than “both devices used the same procedure.”',
      criteria:['Name what the test actually measured.','Give two procedures compatible with that observation and one test on which they differ.']
    },
    ai: {
      id:'ai-1',title:'A cat’s outline with an elephant’s texture',method:'Model comparison',
      scene:'Imagine an image with the outline of a cat and the texture of elephant skin. A person and an image classifier both recognize ordinary cat photographs. Must they agree on this picture?',
      observation:'Geirhos and colleagues tested people and ImageNet-trained convolutional networks on images where shape and texture pointed to different categories. On these cue-conflict images, the tested networks often followed texture while people more often followed shape.',
      inference:'A high score on ordinary photos permits more than one explanation of recognition. When two cues usually agree, either cue can earn the correct label. A deliberately conflicting example makes the choice informative about which cue influenced that decision.',
      boundary:'The result concerns the tested models, training setups and stimuli. One conflicting picture cannot establish an exclusive rule for a person or for every vision model.',
      source:['Geirhos et al. (2019) · Shape and texture cues in image recognition','https://arxiv.org/abs/1811.12231'],
      task:'A bird classifier works well on familiar photos. Test whether it relies on the background more than the bird.',
      change:['Show birds on swapped backgrounds and matched original backgrounds','Collect more birds photographed in the same familiar locations'],
      measure:['Report one accuracy score pooling all images','Track when the prediction changes with the background for the same bird'],
      key:[0,1],why:['Crossing bird identity with background makes the cues disagree. More familiar photos can leave the two explanations tied.','Paired changes reveal reliance on the altered cue. Also check image-edit artifacts with matched controls before drawing a broader conclusion.'],
      teach:'Give an example of two systems that get the same answers for different reasons. Invent a case that would expose the difference.',
      criteria:['Identify two cues that usually agree.','Describe a case where the cues disagree and predict the two possible responses.']
    }
  };
  window.AtlasResearch = studies;
})();
