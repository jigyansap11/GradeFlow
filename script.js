// =========================================================
// COMPLETE STUDY RESOURCES DATABASE (MYP 5, MYP 4 & MYP 3)
// =========================================================
const studyAssets = [
  // =========================================================
  // MYP 5 — SYLLABUS & NOTES (brilliantlearning.in)
  // =========================================================
  {
    id: 1,
    icon: "Σ",
    type: "Syllabus & Notes",
    title: "Mathematics Standard & Extended - Syllabus & Notes",
    grade: "MYP 5",
    subject: "Mathematics",
    criterion: "Criteria A-D",
    pdfUrl: "https://brilliantlearning.in/resources/hvf2gk/",
    previewTag: "MYP 5 Mathematics • Subject Guide & Topic Notes",
    previewTopics: ["Number & Algebra", "Functions & Quadratics", "Geometry & Trigonometry", "Statistics & Probability"],
    summary: "Complete MYP 5 Standard & Extended Mathematics syllabus topics, framework objectives, and structured study notes.",
    content: "Covers core MYP 5 Standard and Extended algebraic, geometric, trigonometric, and statistical concepts. Click the preview card to open the full resource."
  },
  {
    id: 2,
    icon: "⚛",
    type: "Syllabus & Notes",
    title: "Physics - Syllabus & Revision Notes",
    grade: "MYP 5",
    subject: "Physics",
    criterion: "Criteria A-D",
    pdfUrl: "https://brilliantlearning.in/resources/rbesc6/",
    previewTag: "MYP 5 Physics • Complete Syllabus & Notes",
    previewTopics: ["Kinematics, Forces & Momentum", "Thermal Energy & Gas Laws", "Waves, Optics & Electromagnetic Spectrum", "Electricity & Magnetism"],
    summary: "Full MYP 5 Physics syllabus outline, key formulas, and Criterion A–D eAssessment study notes.",
    content: "Includes motion graphs, SUVAT equations, Newton's laws, kinetic theory, latent heat, waves, and electromagnetism."
  },
  {
    id: 3,
    icon: "⚗",
    type: "Syllabus & Notes",
    title: "Chemistry - Syllabus & Revision Notes",
    grade: "MYP 5",
    subject: "Chemistry",
    criterion: "Criteria A-D",
    pdfUrl: "https://brilliantlearning.in/resources/ff27jp/",
    previewTag: "MYP 5 Chemistry • Complete Syllabus & Notes",
    previewTopics: ["Atomic Structure & Periodic Bonding", "Stoichiometry & Mole Calculations", "Acids, Bases, Redox & Energetics", "Organic Chemistry & Atmosphere"],
    summary: "Full MYP 5 Chemistry syllabus, structured notes, chemical equations, and eAssessment guides.",
    content: "Covers particle theory, ionic/covalent/metallic bonding, quantitative mole calculations, energetics, and organic chemistry."
  },
  {
    id: 4,
    icon: "🧬",
    type: "Syllabus & Notes",
    title: "Biology - Syllabus & Revision Notes",
    grade: "MYP 5",
    subject: "Biology",
    criterion: "Criteria A-D",
    pdfUrl: "https://brilliantlearning.in/resources/qyxreu/",
    previewTag: "MYP 5 Biology • Complete Syllabus & Notes",
    previewTopics: ["Cell Structure, Enzymes & Respiration", "Human Physiology & Homeostasis", "Genetics, Evolution & Ecology"],
    summary: "Complete MYP 5 Biology syllabus, key biological processes, and Criterion A–D revision notes.",
    content: "Covers cellular processes, enzyme specificity, body systems, inheritance, and ecological interactions."
  },
  {
    id: 5,
    icon: "🏛",
    type: "Syllabus & Notes",
    title: "History - Syllabus & Revision Notes",
    grade: "MYP 5",
    subject: "History",
    criterion: "Criteria A-D",
    pdfUrl: "https://brilliantlearning.in/resources/petwgz/",
    previewTag: "MYP 5 History • Complete Syllabus & Notes",
    previewTopics: ["Global Conflicts & Diplomacy (WWI, WWII, Cold War)", "Industrialization & Revolutions", "OPVL Source Evaluation Framework"],
    summary: "Full MYP 5 History syllabus, historical case studies, and Criterion A–D source analysis notes.",
    content: "Includes causal analysis frameworks, major 20th-century turning points, and Origin, Purpose, Value, and Limitation (OPVL) structures."
  },
  {
    id: 6,
    icon: "🌐",
    type: "Syllabus & Notes",
    title: "Integrated Humanities - Syllabus & Revision Notes",
    grade: "MYP 5",
    subject: "Humanities",
    criterion: "Criteria A-D",
    pdfUrl: "https://brilliantlearning.in/resources/et9292/",
    previewTag: "MYP 5 Integrated Humanities • Syllabus & Notes",
    previewTopics: ["Development & Poverty Cycle (HDI, LEDC/MEDC)", "Resource Management & Sustainability", "Peace, Conflict & International Organizations", "Demographics & Migration"],
    summary: "Complete MYP 5 Integrated Humanities syllabus, geographic/economic models, and case studies.",
    content: "Covers economic growth vs. development, SDGs, resource security, global interactions, and the Demographic Transition Model."
  },
  {
    id: 7,
    icon: "📖",
    type: "Syllabus & Notes",
    title: "English Language & Literature - Syllabus & Notes",
    grade: "MYP 5",
    subject: "English",
    criterion: "Criteria A-D",
    pdfUrl: "https://brilliantlearning.in/resources/musthu/",
    previewTag: "MYP 5 English • Subject Guide & Literary Analysis",
    previewTopics: ["Unseen Prose & Poetry Analysis", "Authorial Choices, Tone & Imagery", "Criterion A–D Essay & Creative Writing Structures"],
    summary: "Complete MYP 5 English syllabus, textual analysis techniques, and criterion-aligned eAssessment writing guides.",
    content: "Guides students through close reading, PEEL analytical paragraphs, comparative commentary, and producing literary texts."
  },
  {
    id: 8,
    icon: "🇫🇷",
    type: "Syllabus & Notes",
    title: "French Emergent - Syllabus & Revision Notes",
    grade: "MYP 5",
    subject: "French",
    subLevel: "French (Emergent)",
    criterion: "Criteria A-D",
    pdfUrl: "https://brilliantlearning.in/resources/a7f9tz/",
    previewTag: "MYP 5 French Emergent • Syllabus & Grammar Notes",
    previewTopics: ["Core Vocabulary & Everyday Themes", "Present, Passé Composé & Futur Proche", "Reading & Listening Comprehension Strategies"],
    summary: "MYP 5 French Emergent syllabus, foundational grammar rules, and Criterion A–D communication notes.",
    content: "Tailored specifically to MYP 5 French Emergent learners covering essential tenses, sentence connectors, and text conventions."
  },
  {
    id: 9,
    icon: "🇫🇷",
    type: "Syllabus & Notes",
    title: "French Capable - Syllabus & Revision Notes",
    grade: "MYP 5",
    subject: "French",
    subLevel: "French (Capable)",
    criterion: "Criteria A-D",
    pdfUrl: "https://brilliantlearning.in/resources/ga6krt/",
    previewTag: "MYP 5 French Capable • Syllabus & Advanced Notes",
    previewTopics: ["Passé Composé vs. Imparfait & Subjonctif", "Persuasive Essay & Article Writing", "Complex Listening & Visual Interpretation"],
    summary: "MYP 5 French Capable syllabus, intermediate-advanced grammar structures, and writing conventions.",
    content: "Tailored specifically to MYP 5 French Capable learners focusing on cohesive argumentation, idiomatic expressions, and varied tenses."
  },

  // =========================================================
  // MYP 5 — FORMULA BOOKLETS (brilliantlearning.in)
  // =========================================================
  {
    id: 10,
    icon: "📐",
    type: "Formula Booklet",
    title: "Mathematics Extended - Official Formula Booklet",
    grade: "MYP 5",
    subject: "Mathematics",
    subLevel: "Math Extended",
    criterion: "Criteria A-D",
    pdfUrl: "https://brilliantlearning.in/resources/w57ndd/",
    previewTag: "MYP 5 Math Extended • Reference Formula Sheet",
    previewTopics: ["Algebra, Surds & Logarithm Laws", "Quadratic Formula & Coordinate Geometry", "Trigonometry (Sine/Cosine Rules) & Mensuration", "Probability & Statistics Formulas"],
    summary: "Official MYP 5 Extended Mathematics formula booklet for on-screen eAssessments and exam revision.",
    content: "Quick-reference equations for area, volume, trigonometry, sequences, logarithms, and probability."
  },
  {
    id: 11,
    icon: "📏",
    type: "Formula Booklet",
    title: "Mathematics Standard - Official Formula Booklet",
    grade: "MYP 5",
    subject: "Mathematics",
    subLevel: "Math Standard",
    criterion: "Criteria A-D",
    pdfUrl: "https://brilliantlearning.in/resources/rfjrrw/",
    previewTag: "MYP 5 Math Standard • Reference Formula Sheet",
    previewTopics: ["Mensuration (Area & Volume)", "Linear & Quadratic Equations", "Right-Angled Trigonometry & Pythagoras", "Statistics & Probability"],
    summary: "Official MYP 5 Standard Mathematics formula booklet for eAssessments and problem-solving practice.",
    content: "Quick-reference equations covering geometry, algebra, trigonometry, and statistical measures for Standard Mathematics."
  },
  {
    id: 12,
    icon: "🔬",
    type: "Formula Booklet",
    title: "Sciences - Physics & Chemistry Data/Formula Booklet",
    grade: "MYP 5",
    subject: "Sciences",
    criterion: "Criteria A-D",
    pdfUrl: "https://brilliantlearning.in/resources/h5sw58/",
    previewTag: "MYP 5 Sciences • Periodic Table & Formula Booklet",
    previewTopics: ["Physics Equations (Motion, Forces, Energy, Waves)", "Periodic Table of Elements & Molar Masses", "Chemistry Constants & Quantitative Formulas"],
    summary: "Official MYP 5 Sciences formula and data booklet for Physics, Chemistry, and Biology eAssessments.",
    content: "Includes essential physics formulas, periodic table data, and chemical constants needed during exams."
  },

  // =========================================================
  // MYP 5 — PAST PAPERS (Links + Uploaded Math PDFs)
  // =========================================================
  {
    id: 13,
    icon: "Σ",
    type: "Past Paper",
    title: "Mathematics Standard - eAssessment Past Paper",
    grade: "MYP 5",
    subject: "Mathematics",
    subLevel: "Math Standard",
    criterion: "Criteria A-D",
    pdfUrl: "pdfs/Maths Standard 26 - past paper.pdf",
    previewTag: "25 Pages • Official IB eAssessment Paper",
    previewTopics: ["Algebra & Exponents", "Probability Pathways", "Cylinder Geometry", "Quadratics & Statistics", "Pattern Investigation (Q8)"],
    summary: "Official MYP 5 Standard Mathematics eAssessment past paper covering algebra, probability, geometry, quadratics, statistics, linear modelling, and patterns.",
    content: "Includes Questions 1–8 across Criteria A, B, C, and D. Click the preview card to open the full past paper."
  },
  {
    id: 14,
    icon: "Σ",
    type: "Past Paper",
    title: "Mathematics Extended - eAssessment Past Paper",
    grade: "MYP 5",
    subject: "Mathematics",
    subLevel: "Math Extended",
    criterion: "Criteria A-D",
    pdfUrl: "pdfs/Maths Extended 26 - past paper.pdf",
    previewTag: "26 Pages • Official IB eAssessment Paper",
    previewTopics: ["Surds & Logarithms", "Conditional Probability", "Upper Bounds & Trigonometry", "Quadratic Transformations", "Hexagon Patterns (Q8)"],
    summary: "Official MYP 5 Extended Mathematics eAssessment past paper covering inequalities, surds & logs, conditional probability, bounds, trigonometry, quadratics, statistics, and patterns.",
    content: "Includes Questions 1–8 across Criteria A, B, C, and D. Click the preview card to open the full past paper."
  },
  {
    id: 15,
    icon: "⚛",
    type: "Past Paper",
    title: "Physics - MYP 5 Past Papers & Practice",
    grade: "MYP 5",
    subject: "Physics",
    criterion: "Criteria A-D",
    pdfUrl: "https://brilliantlearning.in/resources/fe5wac/",
    previewTag: "MYP 5 Physics • eAssessment Past Paper Practice",
    previewTopics: ["Criterion A: Calculations & Conceptual Explanations", "Criterion B & C: Experimental Design & Data Graphing", "Criterion D: Real-World Physics Applications"],
    summary: "MYP 5 Physics past paper questions covering mechanics, energy, waves, and electromagnetism across Criteria A–D.",
    content: "Practice structured eAssessment questions with data tables, ray diagrams, and investigation prompts."
  },
  {
    id: 16,
    icon: "⚗",
    type: "Past Paper",
    title: "Chemistry - MYP 5 Past Papers & Practice",
    grade: "MYP 5",
    subject: "Chemistry",
    criterion: "Criteria A-D",
    pdfUrl: "https://brilliantlearning.in/resources/s53apc/",
    previewTag: "MYP 5 Chemistry • eAssessment Past Paper Practice",
    previewTopics: ["Criterion A: Bonding, Periodic Trends & Stoichiometry", "Criterion B & C: Titration & Rate Lab Analysis", "Criterion D: Environmental & Industrial Chemistry"],
    summary: "MYP 5 Chemistry past paper questions testing atomic theory, chemical calculations, and lab evaluations.",
    content: "Practice balanced equations, mole ratios, experimental error analysis, and green chemistry evaluations."
  },
  {
    id: 17,
    icon: "🧬",
    type: "Past Paper",
    title: "Biology - MYP 5 Past Papers & Practice",
    grade: "MYP 5",
    subject: "Biology",
    criterion: "Criteria A-D",
    pdfUrl: "https://brilliantlearning.in/resources/q7e589/",
    previewTag: "MYP 5 Biology • eAssessment Past Paper Practice",
    previewTopics: ["Criterion A: Cells, Enzymes & Physiological Systems", "Criterion B & C: Biological Investigation Variables & Graphs", "Criterion D: Biotechnology & Ecological Impacts"],
    summary: "MYP 5 Biology past paper questions covering cellular biology, human systems, and experimental design.",
    content: "Includes diagram interpretation, controlled experiment design, and real-world biological case evaluations."
  },
  {
    id: 18,
    icon: "🏛",
    type: "Past Paper",
    title: "History - MYP 5 Past Papers & Practice",
    grade: "MYP 5",
    subject: "History",
    criterion: "Criteria A-D",
    pdfUrl: "https://brilliantlearning.in/resources/saku6j/",
    previewTag: "MYP 5 History • eAssessment Past Paper Practice",
    previewTopics: ["Criterion A: Historical Knowledge & Causation", "Criterion B: Historical Research Questions & Action Plans", "Criterion C & D: Structured Essays & OPVL Source Analysis"],
    summary: "MYP 5 History past paper questions featuring primary sources, OPVL analysis, and extended essay prompts.",
    content: "Practice evaluating historical sources and constructing multi-perspective historical arguments."
  },
  {
    id: 19,
    icon: "🌐",
    type: "Past Paper",
    title: "Integrated Humanities - MYP 5 Past Papers & Practice",
    grade: "MYP 5",
    subject: "Humanities",
    criterion: "Criteria A-D",
    pdfUrl: "https://brilliantlearning.in/resources/ufrvyc/",
    previewTag: "MYP 5 Integrated Humanities • eAssessment Practice",
    previewTopics: ["Criterion A: Development, Resources & Demographics", "Criterion B: Humanities Investigation Design", "Criterion C & D: Data Interpretation & Stakeholder Evaluation"],
    summary: "MYP 5 Integrated Humanities past paper questions combining geography, economics, and history sources.",
    content: "Includes population pyramid analysis, development indicator comparisons, and multi-perspective evaluations."
  },
  {
    id: 20,
    icon: "📖",
    type: "Past Paper",
    title: "English Language & Literature - Past Papers",
    grade: "MYP 5",
    subject: "English",
    criterion: "Criteria A-D",
    pdfUrl: "https://brilliantlearning.in/english-la-past-papers/",
    previewTag: "MYP 5 English • eAssessment Past Paper Practice",
    previewTopics: ["Criterion A: Unseen Text Analysis & Comparison", "Criterion B: Organizing Cohesive Literary Essays", "Criterion C & D: Creative Producing & Language Precision"],
    summary: "MYP 5 English Language & Literature past papers with unseen literary/non-literary texts and writing tasks.",
    content: "Practice analyzing unseen prose, poetry, and visual texts under timed exam conditions."
  },
  {
    id: 21,
    icon: "🇪🇸",
    type: "Past Paper",
    title: "Spanish (Emergent / Capable / Proficient) - Past Papers",
    grade: "MYP 5",
    subject: "Spanish",
    criterion: "Criteria A-D",
    pdfUrl: "https://brilliantlearning.in/spanish-myp-past-papers/",
    previewTag: "MYP 5 Spanish • Language Acquisition Past Papers",
    previewTopics: ["Criterion A: Listening Comprehension", "Criterion B: Reading Comprehension", "Criterion C & D: Speaking & Written Expression"],
    summary: "MYP 5 Spanish past papers across Emergent, Capable, and Proficient phases.",
    content: "Covers reading texts, comprehension questions, and structured written prompts tailored to MYP Language Acquisition."
  },
  {
    id: 22,
    icon: "🇫🇷",
    type: "Past Paper",
    title: "French (Emergent / Capable / Proficient) - Past Papers",
    grade: "MYP 5",
    subject: "French",
    criterion: "Criteria A-D",
    pdfUrl: "https://brilliantlearning.in/french-myp-past-papers/",
    previewTag: "MYP 5 French • Language Acquisition Past Papers",
    previewTopics: ["Criterion A: Listening Comprehension", "Criterion B: Reading Comprehension", "Criterion C & D: Speaking & Written Expression"],
    summary: "MYP 5 French past papers across Emergent, Capable, and Proficient phases.",
    content: "Covers reading passages, comprehension tasks, and structured writing prompts for MYP French."
  },
  {
    id: 23,
    icon: "🇮🇳",
    type: "Past Paper",
    title: "Hindi (Emergent / Capable / Proficient) - Past Papers",
    grade: "MYP 5",
    subject: "Hindi",
    criterion: "Criteria A-D",
    pdfUrl: "https://brilliantlearning.in/hindi-myp-past-papers/",
    previewTag: "MYP 5 Hindi • Language Acquisition Past Papers",
    previewTopics: ["Criterion A: Listening Comprehension", "Criterion B: Reading Comprehension (अपठित गद्यांश)", "Criterion C & D: Essay & Letter Writing (निबंध व पत्र लेखन)"],
    summary: "MYP 5 Hindi past papers across Emergent, Capable, and Proficient phases.",
    content: "Practice unseen comprehension passages and structured writing tasks for MYP Hindi."
  },

  // =========================================================
  // MYP 4 — UPLOADED SYLLABUS & NOTES PDFs
  // =========================================================
  {
    id: 24,
    icon: "⚛",
    type: "Syllabus & Notes",
    title: "MYP 4 Physics - Complete Syllabus & Study Notes",
    grade: "MYP 4",
    subject: "Physics",
    criterion: "Criteria A-D",
    pdfUrl: "pdfs/MYP 4_ Physics - Syllabus and notes (1).pdf",
    previewTag: "13 Pages • MYP 4 Physics Syllabus & Notes PDF",
    previewTopics: ["Unit 1: Movement is Change (SI Units, SUVAT, Newton's Laws)", "Unit 2: Energy in Nature (Kinetic Theory, Gas Laws, Latent Heat)", "Unit 3: Making Waves Visible (Optics, Snell's Law, EM Spectrum)"],
    summary: "Full MYP 4 Physics course outline, revision notes, formulas, and Criterion A–D exam breakdowns across Units 1–3.",
    content: "Includes motion graphs, momentum, moments, conduction/convection/radiation, sound waves, and total internal reflection."
  },
  {
    id: 25,
    icon: "⚗",
    type: "Syllabus & Notes",
    title: "MYP 4 Chemistry - Complete Syllabus & Study Notes",
    grade: "MYP 4",
    subject: "Chemistry",
    criterion: "Criteria A-D",
    pdfUrl: "pdfs/MYP 4_ Chemistry - Syllabus and notes.pdf",
    previewTag: "20 Pages • MYP 4 Chemistry Syllabus & Notes PDF",
    previewTopics: ["Unit 1: Particulate Nature of Matter & Atomic Structure", "Unit 2: Patterns in Elements & Chemical Bonding", "Unit 3: The Atmosphere & Green Chemistry", "Unit 4: Stoichiometry & Mole Calculations"],
    summary: "Full MYP 4 Chemistry syllabus, structured revision notes, equations, and Criterion A–D assessment guides across Units 1–4.",
    content: "Covers separation techniques, isotopes, ionic/covalent/metallic lattices, acid rain, carbon/nitrogen cycles, and titrations."
  },
  {
    id: 26,
    icon: "🌐",
    type: "Syllabus & Notes",
    title: "MYP 4 Integrated Humanities - Syllabus & Study Notes",
    grade: "MYP 4",
    subject: "Humanities",
    criterion: "Criteria A-D",
    pdfUrl: "pdfs/MYP 3 - Integrated Humanities_ Syllabus and notes.pdf",
    previewTag: "14 Pages • MYP 4 Integrated Humanities Notes PDF",
    previewTopics: ["Unit 1: Development & Standards of Living (HDI, MPI, Gini)", "Unit 2: Resource Management & Industrialization (ISI vs EOI)", "Unit 3: Peace & Conflict (WWI, WWII, Cold War, UN)", "Unit 4: Demographics & Inventiveness (DTM Stages 1–5)"],
    summary: "Complete MYP 4 Integrated Humanities syllabus, key definitions, case studies, and Criterion A–D breakdowns across Units 1–4.",
    content: "Covers poverty cycle, LEDC/MEDC case studies, SDGs, supply chains, population pyramids, Malthus vs Boserup, and migration."
  },

  // =========================================================
  // MYP 3 — UPLOADED PAST PAPER PDFs
  // =========================================================
  {
    id: 27,
    icon: "🌐",
    type: "Past Paper",
    title: "MYP 3 Integrated Humanities - Past Paper",
    grade: "MYP 3",
    subject: "Humanities",
    criterion: "Criteria A-D",
    pdfUrl: "pdfs/MYP 3 - Integrated Humanities_ Past paper.pdf",
    previewTag: "4 Pages • MYP 3 Integrated Humanities Past Paper PDF",
    previewTopics: ["Criterion A: Plate Boundaries & Earthquakes", "Criterion B: Research Question on Democratic Fairness", "Criterion C: Population Change & Migration Report", "Criterion D: OPVL of Gandhi's 1942 Quit India Speech"],
    summary: "MYP 3 Integrated Humanities assessment covering plate tectonics, research design (SOI), population report writing, and OPVL source analysis.",
    content: "Full structured assessment with Source A (Tectonic Map), Source B (Earth Layers), Source C (Gandhiji's 1942 Speech), and Source D (Global Demographics)."
  },
  {
    id: 28,
    icon: "🧬",
    type: "Past Paper",
    title: "MYP 3 Sciences - Assessment Past Paper",
    grade: "MYP 3",
    subject: "Sciences",
    criterion: "Criteria A-C",
    pdfUrl: "pdfs/MYP 3_ Sciences - past paper (1).pdf",
    previewTag: "9 Pages • MYP 3 Sciences Past Paper PDF",
    previewTopics: ["Criterion A: Nutrition, Respiration & Reproduction", "Criterion A: Waves & Static Electricity Calculations", "Criterion B & C: Saltwater Wave Speed Lab Investigation"],
    summary: "MYP 3 Integrated Sciences past paper covering nutrition & cellular respiration, plant/animal reproduction, waves & static electricity, and saltwater wave speed investigation.",
    content: "Includes digestion labeling, balanced respiration equation, sexual vs asexual reproduction, and Criterion B/C experimental data evaluation."
  }
];

let activeGrade = "ALL";
let activeSubject = "ALL";
let activeType = "ALL";
let searchQuery = "";
let showSavedOnly = false;

let currentUser = JSON.parse(localStorage.getItem("gradeflow_current_user") || "null");

function getStorageKey(suffix) {
  const userKey = currentUser ? currentUser.email : "guest";
  return `gradeflow_${userKey}_${suffix}`;
}

function getSavedIds() {
  return JSON.parse(localStorage.getItem(getStorageKey("saved")) || "[]");
}

function setSavedIds(ids) {
  localStorage.setItem(getStorageKey("saved"), JSON.stringify(ids));
}

function getLastLesson() {
  return JSON.parse(localStorage.getItem(getStorageKey("last_lesson")) || "null");
}

function setLastLesson(lessonObj) {
  localStorage.setItem(getStorageKey("last_lesson"), JSON.stringify(lessonObj));
}

function getAssessmentsMap() {
  return JSON.parse(localStorage.getItem(getStorageKey("assessments")) || "{}");
}

function getUserBaseSubjects() {
  if (!currentUser || !currentUser.subjects) return null;
  return currentUser.subjects.map(s => {
    if (s.startsWith("Math")) return "Mathematics";
    if (s.startsWith("Spanish")) return "Spanish";
    if (s.startsWith("French")) return "French";
    if (s.startsWith("Hindi")) return "Hindi";
    if (s === "Integrated Humanities") return "Humanities";
    if (s === "Integrated Sciences") return "Sciences";
    return s;
  });
}

function itemMatchesUser(item, userBases) {
  if (!currentUser || !userBases) return true;

  if (item.subLevel && !currentUser.subjects.includes(item.subLevel)) {
    return false;
  }

  if (userBases.includes(item.subject)) return true;

  if (
    item.subject === "Sciences" &&
    (userBases.includes("Sciences") ||
      userBases.includes("Physics") ||
      userBases.includes("Chemistry") ||
      userBases.includes("Biology"))
  ) {
    return true;
  }

  return false;
}

function populateSubjectDropdown() {
  const subjectSelect = document.getElementById("subjectSelect");
  if (!subjectSelect) return;
  const userBases = getUserBaseSubjects();
  const allSubjectNames = [
    "Mathematics",
    "English",
    "Sciences",
    "Physics",
    "Chemistry",
    "Biology",
    "Spanish",
    "French",
    "Hindi",
    "Humanities",
    "History",
    "Psychology",
    "Creative Media",
    "Business Management",
    "Design",
    "Physical Education - PE",
    "Visual Arts",
    "Dance",
    "Drama"
  ];

  const listToRender = userBases ? userBases : allSubjectNames;
  subjectSelect.innerHTML =
    `<option value="ALL">${userBases ? "All My Subjects" : "All Subjects"}</option>` +
    listToRender.map(subj => `<option value="${subj}">${subj}</option>`).join("");
}

function updateAuthUI() {
  populateSubjectDropdown();

  const welcomeSubtitle = document.getElementById("welcomeSubtitle");
  const authActions = document.getElementById("authActions");
  const guestYearBox = document.getElementById("guestYearBox");
  const profileStrip = document.getElementById("profileStrip");

  if (currentUser) {
    if (welcomeSubtitle) {
      welcomeSubtitle.textContent = `Welcome back, ${currentUser.name} (${currentUser.year}) • Target MYP Grade: Level ${currentUser.targetGrade || 7}`;
    }
    if (authActions) {
      authActions.innerHTML = `
        <a href="onboarding.html#edit" class="user-chip" style="text-decoration:none;" title="Edit Account & Subjects">👤 ${currentUser.name} • ${currentUser.year}</a>
        <button class="nav-pill-btn outline" id="logoutBtn">LOG OUT</button>
      `;
      const logoutBtn = document.getElementById("logoutBtn");
      if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
          currentUser = null;
          localStorage.removeItem("gradeflow_current_user");
          activeGrade = "ALL";
          activeSubject = "ALL";
          if (guestYearBox) guestYearBox.style.display = "flex";
          if (profileStrip) profileStrip.classList.add("hidden");
          updateAuthUI();
          renderGradeTrackerBar();
          renderContinueBar();
          updateSavedCounter();
          renderAssets();
        });
      }
    }

    if (guestYearBox) guestYearBox.style.display = "none";

    if (profileStrip && currentUser.subjects && currentUser.subjects.length > 0) {
      profileStrip.classList.remove("hidden");
      const gradesMap = currentUser.subjectGrades || {};
      profileStrip.innerHTML = `
        <strong style="font-size:0.82rem; margin-right:0.35rem;">Your MYP Subjects &amp; Current Levels:</strong>
        ${currentUser.subjects
          .map(s => {
            const lvl = gradesMap[s] ? ` • Lvl ${gradesMap[s]}` : "";
            return `<span class="subject-tag">${s}${lvl}</span>`;
          })
          .join("")}
      `;
    }

    activeGrade = currentUser.year;
  } else {
    if (welcomeSubtitle) {
      welcomeSubtitle.textContent = "Welcome, Guest • Click Sign Up to personalize your MYP subjects & grades";
    }
    if (authActions) {
      authActions.innerHTML = `
        <a href="onboarding.html#login" class="nav-pill-btn outline">LOG IN</a>
        <a href="onboarding.html" class="nav-pill-btn">SIGN UP</a>
      `;
    }
    if (guestYearBox) guestYearBox.style.display = "flex";
    if (profileStrip) profileStrip.classList.add("hidden");
  }
}

function renderGradeTrackerBar() {
  const gradeTrackerBar = document.getElementById("gradeTrackerBar");
  if (!gradeTrackerBar) return;
  const map = getAssessmentsMap();
  let totalTasks = 0;
  let latestEntry = null;

  Object.entries(map).forEach(([subj, list]) => {
    totalTasks += list.length;
    if (list.length > 0) {
      const lastInSubj = list[list.length - 1];
      if (!latestEntry || lastInSubj.id > latestEntry.id) {
        latestEntry = { ...lastInSubj, subject: subj };
      }
    }
  });

  if (!latestEntry) {
    gradeTrackerBar.innerHTML = `
      <div class="continue-info">
        <div class="subject-icon-box" style="background-color: var(--pastel-blue);">📊</div>
        <div>
          <strong style="font-size: 0.92rem;">No formative or summative grades logged yet</strong>
          <div style="font-size: 0.78rem; color: var(--text-muted);">Click here to open your Criterion A-D bar chart and log scores for each subject.</div>
        </div>
      </div>
      <button class="resume-btn" type="button">Open Grade Tracker →</button>
    `;
    return;
  }

  gradeTrackerBar.innerHTML = `
    <div class="continue-info">
      <div class="subject-icon-box" style="background-color: var(--pastel-teal);">📊</div>
      <div>
        <strong style="font-size: 0.92rem;">${latestEntry.subject}: ${latestEntry.title} (${latestEntry.score}/8)</strong>
        <div style="font-size: 0.78rem; color: var(--text-muted);">Topic: ${latestEntry.topic} • Criterion ${latestEntry.criterion} • ${totalTasks} total assessment${totalTasks === 1 ? "" : "s"} logged</div>
      </div>
    </div>
    <button class="resume-btn" type="button">View Criterion Graph →</button>
  `;
}

function openLesson(id) {
  const asset = studyAssets.find(a => a.id === id);
  const lessonModal = document.getElementById("lessonModal");
  if (!asset || !lessonModal) return;

  const now = new Date();
  const timeString = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  setLastLesson({
    id: asset.id,
    title: asset.title,
    subject: asset.subject,
    grade: asset.grade,
    icon: asset.icon,
    viewedAt: `Opened today at ${timeString}`
  });

  const topicsList = (asset.previewTopics || [])
    .map(t => `<li style="margin-bottom:0.25rem;">${t}</li>`)
    .join("");

  const safeUrl = asset.pdfUrl.startsWith("http") ? asset.pdfUrl : encodeURI(asset.pdfUrl);

  const lessonBadge = document.getElementById("lessonBadge");
  const lessonTitle = document.getElementById("lessonTitle");
  const lessonBody = document.getElementById("lessonBody");

  if (lessonBadge) lessonBadge.textContent = `${asset.grade} • ${asset.subject} • ${asset.type}`;
  if (lessonTitle) lessonTitle.textContent = asset.title;
  if (lessonBody) {
    lessonBody.innerHTML = `
      <p style="color: var(--text-muted); margin-bottom: 1rem;">${asset.summary}</p>

      <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:none; color:inherit; display:block;">
        <div style="
          background: linear-gradient(135deg, #F8FAFC 0%, var(--pastel-blue) 100%);
          border: 2px solid #BAE6FD;
          border-radius: 14px;
          padding: 1.25rem;
          cursor: pointer;
          transition: transform 0.18s ease, box-shadow 0.18s ease;
        "
        onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 10px 24px rgba(37,99,235,0.12)';"
        onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='none';">
          
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.75rem; flex-wrap:wrap; gap:0.5rem;">
            <span style="background:#FFFFFF; border:1px solid #CBD5E1; padding:0.25rem 0.65rem; border-radius:999px; font-size:0.75rem; font-weight:700;">
              📄 ${asset.previewTag || "Document Preview"}
            </span>
            <span style="background:var(--btn-royal); color:#FFFFFF; padding:0.35rem 0.85rem; border-radius:999px; font-size:0.8rem; font-weight:700;">
              Click Preview to Open Resource ↗
            </span>
          </div>

          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:1rem; box-shadow: 0 2px 6px rgba(0,0,0,0.03);">
            <div style="font-size:0.78rem; font-weight:700; text-transform:uppercase; letter-spacing:0.04em; color:var(--text-muted); margin-bottom:0.45rem;">
              Document Contents Preview
            </div>
            <ul style="padding-left:1.2rem; font-size:0.88rem; color:var(--text-dark); margin-bottom:0.65rem;">
              ${topicsList}
            </ul>
            <p style="font-size:0.83rem; color:var(--text-muted); border-top:1px dashed #E2E8F0; padding-top:0.55rem;">
              ${asset.content}
            </p>
          </div>
        </div>
      </a>
    `;
  }
  lessonModal.style.display = "grid";
  lessonModal.classList.remove("hidden");
  renderContinueBar();
}

function renderContinueBar() {
  const continueBar = document.getElementById("continueBar");
  if (!continueBar) return;
  const last = getLastLesson();
  if (!last) {
    continueBar.innerHTML = `
      <div class="continue-info">
        <div class="subject-icon-box">📚</div>
        <div>
          <strong style="font-size: 0.92rem;">No recent lessons yet</strong>
          <div style="font-size: 0.78rem; color: var(--text-muted);">Open any syllabus, past paper, or formula booklet and it will appear here automatically.</div>
        </div>
      </div>
      <button class="resume-btn" type="button" onclick="window.location.href='resources-hub.html'">Browse resources →</button>
    `;
    return;
  }

  continueBar.innerHTML = `
    <div class="continue-info">
      <div class="subject-icon-box">${last.icon}</div>
      <div>
        <strong style="font-size: 0.92rem;">${last.title}</strong>
        <div style="font-size: 0.78rem; color: var(--text-muted);">${last.viewedAt} • ${last.grade} (${last.subject})</div>
      </div>
    </div>
    <button class="resume-btn" type="button" onclick="openLesson(${last.id})">Resume lesson →</button>
  `;
}

function updateSavedCounter() {
  const savedCount = document.getElementById("savedCount");
  if (savedCount) savedCount.textContent = getSavedIds().length;
}

function toggleBookmark(id) {
  let savedIds = getSavedIds();
  if (savedIds.includes(id)) {
    savedIds = savedIds.filter(item => item !== id);
  } else {
    savedIds.push(id);
  }
  setSavedIds(savedIds);
  updateSavedCounter();
  renderAssets();
}

function renderAssets() {
  const grid = document.getElementById("resourcesGrid");
  const resultsCount = document.getElementById("resultsCount");
  if (!grid) return;

  const pageCategory = (document.body && document.body.dataset.pageCategory) || "ALL";
  const savedIds = getSavedIds();
  const userBases = getUserBaseSubjects();

  const filtered = studyAssets.filter(item => {
    if (pageCategory === "SYLLABUS_AND_FORMULA" && item.type === "Past Paper") return false;
    if (pageCategory === "PAST_PAPERS" && item.type !== "Past Paper") return false;

    const matchesUserSubjects = itemMatchesUser(item, userBases);
    const matchesGrade = currentUser ? item.grade === currentUser.year : (activeGrade === "ALL" || item.grade === activeGrade);
    const matchesSubject =
      activeSubject === "ALL" ||
      item.subject === activeSubject ||
      (item.subject === "Sciences" && ["Physics", "Chemistry", "Biology", "Sciences"].includes(activeSubject));
    const matchesType = activeType === "ALL" || item.type === activeType;
    const matchesSaved = !showSavedOnly || savedIds.includes(item.id);
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      item.title.toLowerCase().includes(q) ||
      item.subject.toLowerCase().includes(q) ||
      item.type.toLowerCase().includes(q) ||
      item.criterion.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q);

    return matchesUserSubjects && matchesGrade && matchesSubject && matchesType && matchesSaved && matchesSearch;
  });

  if (resultsCount) {
    resultsCount.textContent = `Showing ${filtered.length} personalized resource${filtered.length === 1 ? "" : "s"}`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3>Resources yet to be added</h3>
        <p>Resources for ${currentUser ? currentUser.year : (activeGrade === "ALL" ? "this selection" : activeGrade)} in this subject have not been added yet.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered
    .map(item => {
      const isSaved = savedIds.includes(item.id);
      return `
        <article class="resource-card">
          <div>
            <div class="card-top">
              <span class="badge">${item.grade} • ${item.type} • ${item.subject}</span>
              <button 
                class="bookmark-btn ${isSaved ? "saved" : ""}" 
                onclick="toggleBookmark(${item.id})"
                title="${isSaved ? "Remove bookmark" : "Save resource"}"
              >
                ${isSaved ? "★" : "☆"}
              </button>
            </div>
            <h3 style="margin-top: 0.75rem;">${item.title}</h3>
            <p style="margin-top: 0.4rem;">${item.summary}</p>
          </div>
          <div class="card-footer">
            <span><strong>${item.criterion}</strong></span>
            <button class="open-lesson-btn" onclick="openLesson(${item.id})">Preview &amp; Open →</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function initApp() {
  const gradeButtons = document.querySelectorAll("#gradeFilters .filter-btn");
  const subjectSelect = document.getElementById("subjectSelect");
  const typeSelect = document.getElementById("typeSelect");
  const searchInput = document.getElementById("searchInput");
  const savedToggle = document.getElementById("savedToggle");
  const closeLessonBtn = document.getElementById("closeLessonModal");
  const lessonModal = document.getElementById("lessonModal");

  gradeButtons.forEach(btn => {
    btn.addEventListener("click", function () {
      gradeButtons.forEach(b => b.classList.remove("active"));
      this.classList.add("active");
      activeGrade = this.dataset.grade;
      activeSubject = "ALL";
      if (subjectSelect) subjectSelect.value = "ALL";
      renderAssets();
    });
  });

  if (subjectSelect) {
    subjectSelect.addEventListener("change", e => {
      activeSubject = e.target.value;
      renderAssets();
    });
  }

  if (typeSelect) {
    typeSelect.addEventListener("change", e => {
      activeType = e.target.value;
      renderAssets();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", e => {
      searchQuery = e.target.value.trim();
      renderAssets();
    });
  }

  if (savedToggle) {
    savedToggle.addEventListener("click", () => {
      showSavedOnly = !showSavedOnly;
      savedToggle.classList.toggle("active", showSavedOnly);
      savedToggle.setAttribute("aria-pressed", showSavedOnly);
      renderAssets();
    });
  }

  if (closeLessonBtn && lessonModal) {
    closeLessonBtn.addEventListener("click", () => {
      lessonModal.style.display = "none";
      lessonModal.classList.add("hidden");
    });
  }

  updateAuthUI();
  renderGradeTrackerBar();
  renderContinueBar();
  updateSavedCounter();
  renderAssets();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}