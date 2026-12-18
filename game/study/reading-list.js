globalThis.CourseReadings={
  "external15": ["Jonathan Gruber · MIT 14.01, Externalities", "https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/resources/lec-24-externalities/"],
  "auction15": ["Ben Polak · Yale ECON 159, Asymmetric Information, Auctions and the Winner’s Curse", "https://oyc.yale.edu/economics/econ-159/lecture-24"],
  "coverage15": ["Adhikari, DeNero and Wagner · Computational and Inferential Thinking §13.3", "https://inferentialthinking.com/chapters/13/3/confidence-intervals/index.html"],
  "rest14": ["John H. Byrne · Resting Potentials and Action Potentials", "https://nba.uth.tmc.edu/neuroscience/m/s1/chapter01.html"],
  "network14": ["Google · Neural networks, nodes and hidden layers", "https://developers.google.com/machine-learning/crash-course/neural-networks/nodes-hidden-layers"],
  "attention14": ["Frances Friedrich · Attention", "https://nobaproject.com/modules/attention"],
  "classical14": ["Shapiro & Kouri Kissel · Classical Logic", "https://plato.stanford.edu/entries/logic-classical/"],
  "pairs14": ["Essentials of Linguistics · §4.3 Contrastive distribution and minimal pairs", "https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/chapter/4-3-contrastive-distribution-and-minimal-pairs/"],
  "field14": ["Katie Nelson · Doing Fieldwork", "https://pressbooks.pub/perspectives/chapter/doing-fieldwork-methods-in-cultural-anthropology/"],
  "nist14": ["NIST/SEMATECH · Analysis of paired observations", "https://www.itl.nist.gov/div898/handbook/prc/section3/prc311.htm"],

  "intro14": [
    "Paul Thagard · Cognitive Science, Stanford Encyclopedia of Philosophy",
    "https://plato.stanford.edu/entries/cognitive-science/"
  ],
  "noba14": [
    "Christie Napa Scollon · Research Designs, Noba",
    "https://nobaproject.com/modules/research-designs"
  ],
  "lorenz14": [
    "Lorenz et al. (2011) · How social influence can undermine the wisdom of crowd effect",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC3107299/"
  ],
  "grad14": [
    "Grant Sanderson · The paradox of the derivative",
    "https://www.3blue1brown.com/lessons/derivatives/"
  ],
  "mitcalc14": [
    "MIT 18.01SC · Introduction to Derivatives, video and transcripts",
    "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/pages/1.-differentiation/part-a-definition-and-basic-rules/session-1-introduction-to-derivatives/"
  ],
  "calcbook14": [
    "OpenStax · Calculus Volume 1, §5.1 Approximating Areas",
    "https://openstax.org/books/calculus-volume-1/pages/5-1-approximating-areas"
  ],
  "sand14": [
    "Grant Sanderson · Integration and the fundamental theorem of calculus",
    "https://www.3blue1brown.com/lessons/integration/"
  ],
  "mit14": [
    "MIT 6.0001 · Lecture slides and code",
    "https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/pages/lecture-slides-code/"
  ],
  "py14": [
    "Python tutorial · More Control Flow Tools",
    "https://docs.python.org/3/tutorial/controlflow.html"
  ],
  "pydata14": [
    "Python tutorial · Data Structures",
    "https://docs.python.org/3/tutorial/datastructures.html"
  ],
  "npb14": [
    "NumPy · The absolute basics for beginners",
    "https://numpy.org/doc/stable/user/absolute_beginners.html"
  ],
  "np14": [
    "NumPy 2.2 · trapezoid",
    "https://numpy.org/doc/2.2/reference/generated/numpy.trapezoid.html"
  ],
  "uci14": [
    "Paulo Cortez · Student Performance, UCI",
    "https://archive.ics.uci.edu/dataset/320/student+performance"
  ],
  "cohort14": [
    "STROBE · Cohort checklist",
    "https://www.strobe-statement.org/checklists/"
  ]
};
globalThis.readAlong=(key,task)=>{
  const [title,url]=CourseReadings[key];
  return '<details><summary>Further study · '+title+'</summary><p>'+task+'</p><a href="'+url+'" target="_blank" rel="noopener noreferrer">Optional online reading · '+title+'</a></details>';
};
