// ==================== DATA ====================
const BOOK_PDFS = {
  FINANCIAL_ACCOUNTING:
    "https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/21/38/77/51/2021387751/2021387751.pdf",
  MICROECONOMICS:
    "https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/21/38/77/36/2021387736/2021387736.pdf",
  INTRO_BUSINESS:
    "https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/21/38/77/40/2021387740/2021387740.pdf",
  MARKETING:
    "https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/21/38/77/46/2021387746/2021387746.pdf",
  ORG_BEHAVIOR:
    "https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/21/38/77/43/2021387743/2021387743.pdf",
};

const studyData = {
  "Financial Accounting": [
    {
      id: "acc1",
      topic: "Accounting Equation",
      detail: "Assets = Liabilities + Owner's Equity concept.",
      bookName: "Meigs & Meigs / OpenStax",
      resources: [
        {
          type: "pdf",
          label: "Book PDF",
          url: BOOK_PDFS.FINANCIAL_ACCOUNTING,
          fileName: "Financial-Accounting-OpenStax.pdf",
        },
        {
          type: "notes",
          label: "Chapter",
          url: "https://openstax.org/books/principles-financial-accounting/pages/3-2-define-and-describe-the-expanded-accounting-equation-and-its-relationship-to-analyzing-transactions",
        },
        {
          type: "notes",
          label: "Guide",
          url: "https://www.accountingcoach.com/debits-and-credits/explanation",
        },
        {
          type: "video",
          label: "Video",
          url: "https://www.youtube.com/results?search_query=accounting+equation+bba+urdu",
        },
      ],
    },
    {
      id: "acc2",
      topic: "Financial Statements",
      detail: "Income Statement & Balance Sheet preparation.",
      bookName: "Meigs & Meigs / OpenStax",
      resources: [
        {
          type: "pdf",
          label: "Book PDF",
          url: BOOK_PDFS.FINANCIAL_ACCOUNTING,
          fileName: "Financial-Accounting-OpenStax.pdf",
        },
        {
          type: "notes",
          label: "Chapter",
          url: "https://openstax.org/books/principles-financial-accounting/pages/2-introduction-to-financial-statements",
        },
        {
          type: "notes",
          label: "Guide",
          url: "https://www.accountingcoach.com/financial-statements/explanation",
        },
        {
          type: "video",
          label: "Video",
          url: "https://www.youtube.com/results?search_query=financial+statements+bba+urdu",
        },
      ],
    },
    {
      id: "acc3",
      topic: "Bank Reconciliation",
      detail: "BRS: Cash book vs Pass book adjustments.",
      bookName: "Meigs & Meigs",
      resources: [
        {
          type: "pdf",
          label: "Notes PDF",
          url: "https://www.tsc.fl.edu/media/divisions/learning-commons/resources-by-subject/business/financial-accounting/Steps-in-Preparing-a-Bank-Reconciliation.pdf",
          fileName: "Bank-Reconciliation-Steps.pdf",
        },
        {
          type: "notes",
          label: "Chapter",
          url: "https://openstax.org/books/principles-financial-accounting/pages/8-6-define-the-purpose-of-a-bank-reconciliation-and-prepare-a-bank-reconciliation-and-its-associated-journal-entries",
        },
        {
          type: "notes",
          label: "Guide",
          url: "https://www.accountingcoach.com/bank-reconciliation/explanation",
        },
        {
          type: "video",
          label: "Video",
          url: "https://www.youtube.com/results?search_query=bank+reconciliation+statement+bba",
        },
      ],
    },
  ],
  "Basic Mathematics": [
    {
      id: "math1",
      topic: "Linear Equations",
      detail: "Solving X and Y variables in business.",
      bookName: "Frank S. Budnick",
      resources: [
        {
          type: "pdf",
          label: "Notes PDF",
          url: "https://math.arizona.edu/~mgilbert/Math_116/Lecture_Notes/Section_1.2.pdf",
          fileName: "Linear-Functions-Applications.pdf",
        },
        {
          type: "pdf",
          label: "Models PDF",
          url: "https://people.tamu.edu/~shatalov68/141LN_1_3_1_4.pdf",
          fileName: "Linear-Models-Business.pdf",
        },
        {
          type: "notes",
          label: "Practice",
          url: "https://tutorial.math.lamar.edu/Problems/Alg/LinearApps.aspx",
        },
        {
          type: "video",
          label: "Video",
          url: "https://www.youtube.com/results?search_query=linear+equations+business+math",
        },
      ],
    },
    {
      id: "math2",
      topic: "Matrices",
      detail: "Matrix Addition, Multiplication & Inverse.",
      bookName: "Frank S. Budnick",
      resources: [
        {
          type: "pdf",
          label: "Notes PDF",
          url: "https://sites.stat.washington.edu/adobra/classes/536/Files/week1/matrixfull.pdf",
          fileName: "Matrix-Algebra-Notes.pdf",
        },
        {
          type: "notes",
          label: "Tutorial",
          url: "https://www.baruch.cuny.edu/tutorials/PrecalculusElementsofCalculus/Chapter2/1_a15193mf.html",
        },
        {
          type: "notes",
          label: "Practice",
          url: "https://tutorial.math.lamar.edu/Classes/LinAlg/MatrixArithmetic.aspx",
        },
        {
          type: "video",
          label: "Video",
          url: "https://www.youtube.com/results?search_query=matrices+business+math",
        },
      ],
    },
  ],
  "Micro Economics": [
    {
      id: "eco1",
      topic: "Demand & Supply",
      detail: "Market Equilibrium & Shift in Curves.",
      bookName: "McConnell & Brue / OpenStax",
      resources: [
        {
          type: "pdf",
          label: "Book PDF",
          url: BOOK_PDFS.MICROECONOMICS,
          fileName: "Microeconomics-OpenStax-3e.pdf",
        },
        {
          type: "notes",
          label: "Chapter",
          url: "https://openstax.org/books/principles-microeconomics-3e/pages/3-1-demand-supply-and-equilibrium-in-markets-for-goods-and-services",
        },
        {
          type: "notes",
          label: "Guide",
          url: "https://www.khanacademy.org/economics-finance-domain/microeconomics/supply-demand-equilibrium",
        },
        {
          type: "video",
          label: "Video",
          url: "https://www.youtube.com/watch?v=OgZfZB1n7tc",
        },
      ],
    },
    {
      id: "eco2",
      topic: "Elasticity",
      detail: "Price Elasticity of Demand concepts.",
      bookName: "McConnell & Brue / OpenStax",
      resources: [
        {
          type: "pdf",
          label: "Book PDF",
          url: BOOK_PDFS.MICROECONOMICS,
          fileName: "Microeconomics-OpenStax-3e.pdf",
        },
        {
          type: "notes",
          label: "Chapter",
          url: "https://openstax.org/books/principles-microeconomics-3e/pages/5-1-price-elasticity-of-demand-and-price-elasticity-of-supply",
        },
        {
          type: "notes",
          label: "Guide",
          url: "https://www.khanacademy.org/economics-finance-domain/microeconomics/elasticity-tutorial",
        },
        {
          type: "video",
          label: "Video",
          url: "https://www.youtube.com/results?search_query=price+elasticity+of+demand+urdu",
        },
      ],
    },
  ],
  Management: [
    {
      id: "mgt1",
      topic: "P-O-L-C Framework",
      detail: "Planning, Organizing, Leading, Controlling.",
      bookName: "Robbins / OpenStax",
      resources: [
        {
          type: "pdf",
          label: "Book PDF",
          url: BOOK_PDFS.INTRO_BUSINESS,
          fileName: "Intro-to-Business-OpenStax.pdf",
        },
        {
          type: "notes",
          label: "Chapter",
          url: "https://openstax.org/books/introduction-business/pages/6-1-the-role-of-management",
        },
        {
          type: "notes",
          label: "POLC",
          url: "https://openstax.org/books/principles-management/pages/1-introduction",
        },
        {
          type: "video",
          label: "Video",
          url: "https://www.youtube.com/results?search_query=functions+of+management+POLC",
        },
      ],
    },
  ],
  Marketing: [
    {
      id: "mkt1",
      topic: "4Ps of Marketing",
      detail: "Product, Price, Place, Promotion Mix.",
      bookName: "Kotler / OpenStax",
      resources: [
        {
          type: "pdf",
          label: "Book PDF",
          url: BOOK_PDFS.MARKETING,
          fileName: "Principles-of-Marketing-OpenStax.pdf",
        },
        {
          type: "notes",
          label: "Chapter",
          url: "https://openstax.org/books/principles-marketing/pages/1-2-the-marketing-mix-and-the-4ps-of-marketing",
        },
        {
          type: "notes",
          label: "Guide",
          url: "https://corporatefinanceinstitute.com/resources/management/marketing-mix/",
        },
        {
          type: "video",
          label: "Video",
          url: "https://www.youtube.com/results?search_query=marketing+mix+4ps+explained",
        },
      ],
    },
  ],
  Communication: [
    {
      id: "comm1",
      topic: "7Cs of Communication",
      detail: "Principles of effective business comms.",
      bookName: "Herta A. Murphy / OpenStax",
      resources: [
        {
          type: "pdf",
          label: "Book PDF",
          url: BOOK_PDFS.ORG_BEHAVIOR,
          fileName: "Organizational-Behavior-OpenStax.pdf",
        },
        {
          type: "notes",
          label: "7Cs Guide",
          url: "https://www.open.edu/openlearn/money-business/hybrid-working-change-management/content-section-4.2",
        },
        {
          type: "notes",
          label: "Chapter",
          url: "https://openstax.org/books/organizational-behavior/pages/11-1-the-process-of-managerial-communication",
        },
        {
          type: "video",
          label: "Video",
          url: "https://www.youtube.com/results?search_query=7cs+of+communication+business",
        },
      ],
    },
  ],
};

function renderResourcesHTML(resources) {
  if (!resources || !resources.length) {
    return `<span class="no-resources">No links</span>`;
  }

  return `<div class="resources-cell">${resources
    .map((res) => {
      const icon =
        res.type === "video"
          ? "fab fa-youtube"
          : res.type === "pdf"
            ? "fas fa-file-pdf"
            : "fas fa-book-open";
      const cls =
        res.type === "video"
          ? "btn-video"
          : res.type === "pdf"
            ? "btn-pdf"
            : "btn-notes";
      const downloadAttr =
        res.type === "pdf" && res.fileName
          ? ` download="${escapeAttr(res.fileName)}"`
          : "";
      const title = escapeAttr(res.label);

      return `<a href="${escapeAttr(res.url)}" target="_blank" rel="noopener noreferrer" class="${cls}" title="${title}"${downloadAttr}><i class="${icon}"></i> ${escapeHtml(res.label)}</a>`;
    })
    .join("")}</div>`;
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttr(text) {
  return escapeHtml(text).replace(/'/g, "&#39;");
}

const quizData = [
  {
    subject: "Financial Accounting",
    question: "Accounting equation kya hai?",
    options: ["Assets = Liabilities + Equity", "Assets = Revenue - Expenses", "Profit = Sales - Cost", "Cash = Bank + Petty"],
    correct: 0,
  },
  {
    subject: "Financial Accounting",
    question: "Balance Sheet kya dikhati hai?",
    options: ["Profit & Loss", "Financial position at a point in time", "Cash flow only", "Sales trend"],
    correct: 1,
  },
  {
    subject: "Basic Mathematics",
    question: "Matrix multiplication possible tab hoti hai jab?",
    options: ["Rows equal hon", "Columns of A = Rows of B", "Dono square hon", "Determinant zero ho"],
    correct: 1,
  },
  {
    subject: "Micro Economics",
    question: "Demand curve normally kis direction mein slope karti hai?",
    options: ["Upward", "Downward", "Horizontal", "Vertical"],
    correct: 1,
  },
  {
    subject: "Micro Economics",
    question: "Price Elasticity of Demand measure karti hai?",
    options: ["Total revenue", "Responsiveness of quantity to price", "Production cost", "Market share"],
    correct: 1,
  },
  {
    subject: "Management",
    question: "P-O-L-C mein 'L' stand karta hai?",
    options: ["Learning", "Leading", "Listing", "Launching"],
    correct: 1,
  },
  {
    subject: "Marketing",
    question: "4Ps mein 'P' for Place means?",
    options: ["Promotion", "Product design", "Distribution channels", "Pricing strategy"],
    correct: 2,
  },
  {
    subject: "Communication",
    question: "7Cs mein 'Clarity' ka matlab?",
    options: ["Message concise & understandable ho", "Message lamba ho", "Formal language ho", "Slang use ho"],
    correct: 0,
  },
];

// ==================== STORAGE HELPERS ====================
const STORAGE = {
  progress: "bbaProgress",
  notes: "bbaNotes",
  priority: "bbaPriority",
  settings: "bbaSettings",
};

function getStore(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : {};
  } catch {
    localStorage.removeItem(key);
    return {};
  }
}

function setStore(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    alert("Storage full — progress save nahi ho saka. Browser storage clear karein.");
  }
}

function getSettings() {
  try {
    const raw = localStorage.getItem(STORAGE.settings);
    return raw
      ? JSON.parse(raw)
      : {
          darkMode: false,
          examDate: null,
          lastSubject: null,
          streak: 0,
          lastStudyDate: null,
        };
  } catch {
    localStorage.removeItem(STORAGE.settings);
    return {
      darkMode: false,
      examDate: null,
      lastSubject: null,
      streak: 0,
      lastStudyDate: null,
    };
  }
}

function saveSettings(updates) {
  const s = { ...getSettings(), ...updates };
  setStore(STORAGE.settings, s);
  return s;
}

// ==================== DOM REFS ====================
const nav = document.getElementById("subjectNav");
const tableBody = document.getElementById("tableBody");
const subjectTitle = document.getElementById("subjectTitle");
const progressSummary = document.getElementById("progress-summary");
const globalProgressText = document.getElementById("globalProgressText");
const globalProgressBar = document.getElementById("globalProgressBar");
const streakDisplay = document.getElementById("streakDisplay");
const examCountdown = document.getElementById("examCountdown");
const searchInput = document.getElementById("searchInput");
const nextTopicBanner = document.getElementById("nextTopicBanner");
const nextTopicText = document.getElementById("nextTopicText");

let currentSubject = null;
let currentNoteTopicId = null;
let isSearchMode = false;
let navButtons = {};
let deferredPrompt = null;

// ==================== INIT ====================
function initApp() {
  Object.keys(studyData).forEach((subject) => {
    const btn = document.createElement("button");
    btn.className = "nav-btn";
    btn.dataset.subject = subject;
    btn.innerHTML = `<i class="fas fa-book"></i> ${subject} <span class="subject-badge" id="badge-${subject.replace(/\s/g, "")}">0%</span>`;
    btn.onclick = () => {
      searchInput.value = "";
      isSearchMode = false;
      loadSubject(subject, btn);
    };
    nav.appendChild(btn);
    navButtons[subject] = btn;
  });

  updateAllBadges();
  updateGlobalProgress();
  updateStreakDisplay();
  updateExamCountdown();
  applyDarkMode(getSettings().darkMode);
  updateNextTopicBanner();
  restoreLastSubject();
  registerServiceWorker();
  bindEvents();
}

function bindEvents() {
  document.getElementById("darkModeBtn").onclick = toggleDarkMode;
  document.getElementById("exportBtn").onclick = exportProgress;
  document.getElementById("examDateBtn").onclick = setExamDate;
  document.getElementById("pomodoroToggle").onclick = () => togglePanel("pomodoroPanel");
  document.getElementById("quizToggle").onclick = () => {
    togglePanel("quizPanel");
    loadQuizQuestion();
  };
  document.getElementById("goToNextTopic").onclick = goToNextTopic;
  document.getElementById("closeNoteModal").onclick = closeNoteModal;
  document.getElementById("saveNoteBtn").onclick = saveCurrentNote;
  document.getElementById("noteModal").onclick = (e) => {
    if (e.target.id === "noteModal") closeNoteModal();
  };

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeNoteModal();
  });

  searchInput.addEventListener("input", handleSearch);

  document.querySelectorAll(".close-widget").forEach((btn) => {
    btn.onclick = () => {
      const panel = btn.dataset.close;
      if (panel) document.getElementById(panel).classList.add("hidden");
    };
  });

  initPomodoro();
  initQuiz();
  initPWA();
}

// ==================== SUBJECT LOADING ====================
function loadSubject(subjectName, clickedBtn, skipSave) {
  const topics = studyData[subjectName];
  if (!topics) return;

  isSearchMode = false;
  currentSubject = subjectName;
  if (!skipSave) saveSettings({ lastSubject: subjectName });

  subjectTitle.innerHTML = `<i class="fas fa-graduation-cap"></i> ${escapeHtml(subjectName)}`;
  tableBody.innerHTML = "";

  const savedProgress = getStore(STORAGE.progress);
  const savedNotes = getStore(STORAGE.notes);
  const savedPriority = getStore(STORAGE.priority);
  let completedTopics = 0;

  topics.forEach((item) => {
    const isDone = !!savedProgress[item.id];
    if (isDone) completedTopics++;

    const priority = savedPriority[item.id] || "medium";
    const hasNote = !!savedNotes[item.id];

    const row = document.createElement("tr");
    row.dataset.topicId = item.id;
    row.dataset.searchText = `${item.topic} ${item.detail} ${subjectName}`.toLowerCase();
    if (isDone) row.classList.add("completed-row");

    row.innerHTML = `
      <td style="text-align:center;">
        <input type="checkbox" ${isDone ? "checked" : ""} data-id="${escapeAttr(item.id)}">
      </td>
      <td><strong>${escapeHtml(item.topic)}</strong></td>
      <td>${escapeHtml(item.detail)}</td>
      <td>
        <select class="priority-select priority-${priority}" data-id="${escapeAttr(item.id)}">
          <option value="high" ${priority === "high" ? "selected" : ""}>🔴 High</option>
          <option value="medium" ${priority === "medium" ? "selected" : ""}>🟡 Medium</option>
          <option value="low" ${priority === "low" ? "selected" : ""}>🟢 Low</option>
        </select>
      </td>
      <td>${renderResourcesHTML(item.resources)}</td>
      <td>
        <button class="btn-note ${hasNote ? "has-note" : ""}" data-id="${escapeAttr(item.id)}" data-topic="${escapeAttr(item.topic)}">
          <i class="fas fa-sticky-note"></i>
          ${hasNote ? '<span class="note-dot"></span>' : ""}
        </button>
      </td>
    `;
    tableBody.appendChild(row);
  });

  tableBody.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
    cb.onchange = () => toggleProgress(cb.dataset.id, subjectName);
  });

  tableBody.querySelectorAll(".priority-select").forEach((sel) => {
    sel.onchange = () => setPriority(sel.dataset.id, sel.value, sel);
  });

  tableBody.querySelectorAll(".btn-note").forEach((btn) => {
    btn.onclick = () => openNoteModal(btn.dataset.id, btn.dataset.topic);
  });

  updateSummary(completedTopics, topics.length);
  highlightNextTopic(subjectName);

  document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
  if (clickedBtn) clickedBtn.classList.add("active");
}

function restoreLastSubject() {
  const { lastSubject } = getSettings();
  if (lastSubject && studyData[lastSubject] && navButtons[lastSubject]) {
    loadSubject(lastSubject, navButtons[lastSubject], true);
  }
}

// ==================== PROGRESS ====================
function toggleProgress(topicId, subjectName) {
  const savedProgress = getStore(STORAGE.progress);

  if (savedProgress[topicId]) {
    delete savedProgress[topicId];
  } else {
    savedProgress[topicId] = true;
    recordStudyDay();
  }

  setStore(STORAGE.progress, savedProgress);

  const row = tableBody.querySelector(`tr[data-topic-id="${topicId}"]`);
  if (row) {
    const checked = !!savedProgress[topicId];
    row.classList.toggle("completed-row", checked);
  }

  const topics = studyData[subjectName];
  const done = topics.filter((t) => savedProgress[t.id]).length;
  updateSummary(done, topics.length);
  updateAllBadges();
  updateGlobalProgress();
  updateNextTopicBanner();
  highlightNextTopic(subjectName);
}

function updateSummary(done, total) {
  const percentage = total ? Math.round((done / total) * 100) : 0;
  progressSummary.innerText = `${percentage}% Completed`;
  progressSummary.classList.toggle("complete", percentage === 100);
}

function getSubjectProgress(subjectName) {
  const savedProgress = getStore(STORAGE.progress);
  const topics = studyData[subjectName];
  const done = topics.filter((t) => savedProgress[t.id]).length;
  return { done, total: topics.length, pct: topics.length ? Math.round((done / topics.length) * 100) : 0 };
}

function updateAllBadges() {
  Object.keys(studyData).forEach((subject) => {
    const { pct } = getSubjectProgress(subject);
    const badge = document.getElementById(`badge-${subject.replace(/\s/g, "")}`);
    if (badge) badge.textContent = `${pct}%`;
  });
}

function updateGlobalProgress() {
  const savedProgress = getStore(STORAGE.progress);
  let total = 0;
  let done = 0;

  Object.values(studyData).forEach((topics) => {
    total += topics.length;
    topics.forEach((t) => {
      if (savedProgress[t.id]) done++;
    });
  });

  const pct = total ? Math.round((done / total) * 100) : 0;
  globalProgressText.textContent = `${pct}% (${done}/${total} topics)`;
  globalProgressBar.style.width = `${pct}%`;
}

// ==================== STREAK ====================
function recordStudyDay() {
  const today = new Date().toDateString();
  const settings = getSettings();

  if (settings.lastStudyDate === today) return;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const wasYesterday = settings.lastStudyDate === yesterday.toDateString();

  const streak = wasYesterday ? (settings.streak || 0) + 1 : 1;
  saveSettings({ streak, lastStudyDate: today });
  updateStreakDisplay();
}

function updateStreakDisplay() {
  const { streak } = getSettings();
  streakDisplay.innerHTML = `<i class="fas fa-fire"></i> Streak: ${streak || 0} day${streak !== 1 ? "s" : ""}`;
}

// ==================== EXAM COUNTDOWN ====================
function setExamDate() {
  const settings = getSettings();
  const current = settings.examDate || "";
  const input = prompt("Exam date enter karein (YYYY-MM-DD):", current);
  if (!input) return;

  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.trim())) {
    alert("Invalid date! Format: 2026-06-20");
    return;
  }

  const [year, month, day] = input.trim().split("-").map(Number);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    alert("Invalid date! Format: 2026-06-20");
    return;
  }

  saveSettings({ examDate: input.trim() });
  updateExamCountdown();
}

function parseExamDate(dateStr) {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function updateExamCountdown() {
  const { examDate } = getSettings();
  if (!examDate) {
    examCountdown.innerHTML = `<i class="fas fa-calendar-alt"></i> Set exam date`;
    return;
  }

  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const exam = parseExamDate(examDate);
  exam.setHours(0, 0, 0, 0);
  const diff = Math.ceil((exam - now) / (1000 * 60 * 60 * 24));

  if (diff < 0) {
    examCountdown.innerHTML = `<i class="fas fa-calendar-check"></i> Exams done! 🎉`;
  } else if (diff === 0) {
    examCountdown.innerHTML = `<i class="fas fa-exclamation-circle"></i> Exam TODAY! 📖`;
  } else {
    examCountdown.innerHTML = `<i class="fas fa-calendar-alt"></i> Exams in ${diff} day${diff !== 1 ? "s" : ""}`;
  }
}

// ==================== NEXT TOPIC ====================
function findNextTopic() {
  const savedProgress = getStore(STORAGE.progress);
  const savedPriority = getStore(STORAGE.priority);

  const incomplete = [];
  Object.entries(studyData).forEach(([subject, topics]) => {
    topics.forEach((t) => {
      if (!savedProgress[t.id]) {
        incomplete.push({
          ...t,
          subject,
          priority: savedPriority[t.id] || "medium",
        });
      }
    });
  });

  if (!incomplete.length) return null;

  const priorityOrder = { high: 0, medium: 1, low: 2 };
  incomplete.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
  return incomplete[0];
}

function updateNextTopicBanner() {
  const next = findNextTopic();
  if (!next) {
    nextTopicBanner.classList.add("hidden");
    return;
  }

  nextTopicBanner.classList.remove("hidden");
  nextTopicText.textContent = `Aaj parho: ${next.topic} (${next.subject})`;
  nextTopicBanner.dataset.subject = next.subject;
  nextTopicBanner.dataset.topicId = next.id;
}

function goToNextTopic() {
  const subject = nextTopicBanner.dataset.subject;
  if (subject && navButtons[subject]) {
    searchInput.value = "";
    isSearchMode = false;
    loadSubject(subject, navButtons[subject]);
  }
}

function highlightNextTopic(subjectName) {
  tableBody.querySelectorAll("tr").forEach((r) => r.classList.remove("next-topic-row"));
  const next = findNextTopic();
  if (next && next.subject === subjectName) {
    const row = tableBody.querySelector(`tr[data-topic-id="${next.id}"]`);
    if (row) row.classList.add("next-topic-row");
  }
}

// ==================== SEARCH ====================
function resetToStart() {
  isSearchMode = false;
  currentSubject = null;
  subjectTitle.innerHTML = `<i class="fas fa-layer-group"></i> Select a Subject`;
  progressSummary.innerText = "0% Completed";
  progressSummary.classList.remove("complete");
  document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
  tableBody.innerHTML =
    `<tr><td colspan="6" class="start-msg">Subject select karein aur parhai shuru karein! 🚀</td></tr>`;
}

function handleSearch() {
  const query = searchInput.value.trim().toLowerCase();

  if (!query) {
    isSearchMode = false;
    if (currentSubject) {
      loadSubject(currentSubject, navButtons[currentSubject], true);
    } else {
      resetToStart();
    }
    return;
  }

  showSearchResults(query);
}

function showSearchResults(query) {
  isSearchMode = true;
  const savedProgress = getStore(STORAGE.progress);
  tableBody.innerHTML = "";
  let found = 0;

  document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));

  Object.entries(studyData).forEach(([subject, topics]) => {
    topics.forEach((item) => {
      const text = `${item.topic} ${item.detail} ${subject}`.toLowerCase();
      if (!text.includes(query)) return;

      found++;
      const isDone = !!savedProgress[item.id];

      const row = document.createElement("tr");
      row.innerHTML = `
        <td style="text-align:center;"><input type="checkbox" ${isDone ? "checked" : ""} disabled></td>
        <td><strong>${escapeHtml(item.topic)}</strong> <span class="search-result-subject">${escapeHtml(subject)}</span></td>
        <td>${escapeHtml(item.detail)}</td>
        <td>—</td>
        <td>${renderResourcesHTML(item.resources)}</td>
        <td>
          <button class="tool-btn open-subject-btn" data-subject="${escapeAttr(subject)}">Open</button>
        </td>
      `;
      tableBody.appendChild(row);
    });
  });

  tableBody.querySelectorAll(".open-subject-btn").forEach((btn) => {
    btn.onclick = () => {
      const subject = btn.dataset.subject;
      searchInput.value = "";
      isSearchMode = false;
      if (subject && navButtons[subject]) {
        loadSubject(subject, navButtons[subject]);
      }
    };
  });

  if (!found) {
    tableBody.innerHTML = `<tr><td colspan="6" class="start-msg">Koi topic nahi mila "${escapeHtml(query)}" ke liye 🔍</td></tr>`;
  }

  subjectTitle.innerHTML = `<i class="fas fa-search"></i> Search Results`;
  progressSummary.innerText = `${found} found`;
  progressSummary.classList.remove("complete");
}

// ==================== NOTES ====================
function openNoteModal(topicId, topicName) {
  currentNoteTopicId = topicId;
  const notes = getStore(STORAGE.notes);
  document.getElementById("noteModalTitle").innerHTML =
    `<i class="fas fa-sticky-note"></i> ${escapeHtml(topicName)}`;
  document.getElementById("noteTextarea").value = notes[topicId] || "";
  document.getElementById("noteModal").classList.remove("hidden");
  document.getElementById("noteTextarea").focus();
}

function closeNoteModal() {
  document.getElementById("noteModal").classList.add("hidden");
  currentNoteTopicId = null;
}

function saveCurrentNote() {
  if (!currentNoteTopicId) return;
  const notes = getStore(STORAGE.notes);
  const text = document.getElementById("noteTextarea").value.trim();

  if (text) {
    notes[currentNoteTopicId] = text;
  } else {
    delete notes[currentNoteTopicId];
  }

  setStore(STORAGE.notes, notes);
  closeNoteModal();

  if (currentSubject) {
    loadSubject(currentSubject, navButtons[currentSubject], true);
  }
}

// ==================== PRIORITY ====================
function setPriority(topicId, value, selectEl) {
  const priorities = getStore(STORAGE.priority);
  priorities[topicId] = value;
  setStore(STORAGE.priority, priorities);

  selectEl.className = `priority-select priority-${value}`;
  updateNextTopicBanner();
  if (currentSubject) highlightNextTopic(currentSubject);
}

// ==================== DARK MODE ====================
function toggleDarkMode() {
  const settings = getSettings();
  const newMode = !settings.darkMode;
  saveSettings({ darkMode: newMode });
  applyDarkMode(newMode);
}

function applyDarkMode(enabled) {
  document.body.classList.toggle("dark-mode", enabled);
  const icon = document.querySelector("#darkModeBtn i");
  if (icon) icon.className = enabled ? "fas fa-sun" : "fas fa-moon";
}

// ==================== EXPORT ====================
function exportProgress() {
  const savedProgress = getStore(STORAGE.progress);
  const savedNotes = getStore(STORAGE.notes);
  const savedPriority = getStore(STORAGE.priority);
  const settings = getSettings();

  let report = "📚 BBA 5th Semester — Progress Report\n";
  report += `Generated: ${new Date().toLocaleString()}\n`;
  report += `Streak: ${settings.streak || 0} days\n`;
  report += "═".repeat(40) + "\n\n";

  Object.entries(studyData).forEach(([subject, topics]) => {
    const { done, total, pct } = getSubjectProgress(subject);
    report += `📖 ${subject}: ${pct}% (${done}/${total})\n`;

    topics.forEach((t) => {
      const status = savedProgress[t.id] ? "✅" : "⬜";
      const pri = savedPriority[t.id] || "medium";
      report += `  ${status} [${pri.toUpperCase()}] ${t.topic}\n`;
      if (savedNotes[t.id]) report += `     📝 Note: ${savedNotes[t.id]}\n`;
    });
    report += "\n";
  });

  const blob = new Blob([report], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `BBA-5th-Sem-Progress-${new Date().toISOString().slice(0, 10)}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

// ==================== POMODORO ====================
let pomodoroInterval = null;
let pomodoroSeconds = 25 * 60;
let pomodoroRunning = false;
let isBreak = false;

function initPomodoro() {
  document.getElementById("pomodoroStart").onclick = startPomodoro;
  document.getElementById("pomodoroPause").onclick = pausePomodoro;
  document.getElementById("pomodoroReset").onclick = resetPomodoro;
  updatePomodoroDisplay();
}

function updatePomodoroDisplay() {
  const mins = Math.floor(pomodoroSeconds / 60);
  const secs = pomodoroSeconds % 60;
  document.getElementById("pomodoroTime").textContent =
    `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function startPomodoro() {
  if (pomodoroRunning) return;
  pomodoroRunning = true;
  document.getElementById("pomodoroStart").classList.add("hidden");
  document.getElementById("pomodoroPause").classList.remove("hidden");

  pomodoroInterval = setInterval(() => {
    pomodoroSeconds--;
    updatePomodoroDisplay();

    if (pomodoroSeconds <= 0) {
      clearInterval(pomodoroInterval);
      pomodoroRunning = false;
      document.getElementById("pomodoroStart").classList.remove("hidden");
      document.getElementById("pomodoroPause").classList.add("hidden");

      if (!isBreak) {
        alert("🎉 Focus session complete! 5 minute break lo.");
        isBreak = true;
        pomodoroSeconds = 5 * 60;
      } else {
        alert("Break over! Wapas padhai shuru karo 💪");
        isBreak = false;
        pomodoroSeconds = 25 * 60;
      }
      updatePomodoroDisplay();
    }
  }, 1000);
}

function pausePomodoro() {
  clearInterval(pomodoroInterval);
  pomodoroRunning = false;
  document.getElementById("pomodoroStart").classList.remove("hidden");
  document.getElementById("pomodoroPause").classList.add("hidden");
}

function resetPomodoro() {
  pausePomodoro();
  isBreak = false;
  pomodoroSeconds = 25 * 60;
  updatePomodoroDisplay();
}

// ==================== QUIZ ====================
let currentQuizIndex = -1;

function initQuiz() {
  document.getElementById("quizNext").onclick = loadQuizQuestion;
}

function loadQuizQuestion() {
  let nextIndex;
  do {
    nextIndex = Math.floor(Math.random() * quizData.length);
  } while (quizData.length > 1 && nextIndex === currentQuizIndex);

  currentQuizIndex = nextIndex;
  const q = quizData[currentQuizIndex];

  document.getElementById("quizSubject").textContent = q.subject;
  document.getElementById("quizQuestion").textContent = q.question;

  const optionsEl = document.getElementById("quizOptions");
  optionsEl.innerHTML = "";

  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "quiz-option";
    btn.textContent = opt;
    btn.onclick = () => answerQuiz(i, q.correct);
    optionsEl.appendChild(btn);
  });

  const feedback = document.getElementById("quizFeedback");
  feedback.textContent = "";
  feedback.className = "quiz-feedback hidden";
}

function answerQuiz(selected, correct) {
  const options = document.querySelectorAll(".quiz-option");
  options.forEach((btn, i) => {
    btn.disabled = true;
    if (i === correct) btn.classList.add("correct");
    else if (i === selected) btn.classList.add("wrong");
  });

  const feedback = document.getElementById("quizFeedback");
  feedback.classList.remove("hidden");
  if (selected === correct) {
    feedback.textContent = "✅ Sahi jawab! Great job!";
    feedback.className = "quiz-feedback correct-fb";
  } else {
    feedback.textContent = "❌ Galat — dobara try karo next question par!";
    feedback.className = "quiz-feedback wrong-fb";
  }
}

// ==================== PWA ====================
function initPWA() {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    document.getElementById("installBtn").classList.remove("hidden");
  });

  document.getElementById("installBtn").onclick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    document.getElementById("installBtn").classList.add("hidden");
  };
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
}

// ==================== UTILS ====================
function togglePanel(id) {
  const panel = document.getElementById(id);
  panel.classList.toggle("hidden");
}

initApp();
