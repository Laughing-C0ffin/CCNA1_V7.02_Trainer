// =========================================================================
// 1. KONFIGURACE APLIKACE (CCNA 1: ITN 7.02)
// =========================================================================
const APP_CONFIG = {
  logoBadge: "CCNA",
  title: "CCNA 1: ITN 7.02",
  subtitle: "Introduction to Networks • Příprava na zkoušku",
  heroBadge: "Cisco Networking Academy • CCNA 1: ITN 7.02",
  heroTitlePrefix: "Interaktivní trenažér zkoušky",
  heroDescription: "Kompletní procvičování otázek ke kurzu Introduction to Networks (ITN 7.02) včetně síťových schémat, vizuálních přiřazovacích úloh a česko-anglického vysvětlení ke každé otázce.",
  chaptersLabel: "modulů",
  chaptersSectionTitle: "Moduly a kapitoly (CCNA 1: ITN 7.02)",
  passThreshold: 70,
  mockExamQuestions: 60,
  mockExamMinutes: 75,
  searchPlaceholder: "Hledat otázku, odpověď, #ID...",
  footerText: "CCNA 1: ITN 7.02 (Introduction to Networks) • Interaktivní studijní trenažér",
  themeStorageKey: "ccna1_itn702_dark_mode",
  settingsStorageKey: "ccna1_itn702_settings_v1",
  progressStorageKey: "ccna1_itn702_progress_v1"
};

const DATASET_META = {
  final: {
    label: "7.02 Final",
    shortLabel: "Final",
    description: "Otázky přímo ze závěrečného testu (Final Exam). Nahoře v liště můžeš přepnout na cvičné otázky (Practice), kombinaci obou sad nebo přidat starší sadu v5+v6."
  },
  practice: {
    label: "7.02 Practice",
    shortLabel: "Practice",
    description: "Otázky ze cvičného testu (Practice Final), které se mohou u ostré zkoušky také objevit."
  },
  combined: {
    label: "7.02 Kombinované",
    shortLabel: "Kombinované",
    description: "Kompletní databáze spojující obě aktuální sady dohromady (7.02 Final + 7.02 Practice)."
  },
  v5v6: {
    label: "v5+v6 (starší)",
    shortLabel: "v5+v6",
    description: "Starší (outdated) otázky ze verzí CCNA v5 a v6, které se v současných testech 7.02 už zpravidla nevyskytují."
  }
};

const QUESTION_TYPE_LABELS = {
  all: "Všechny otázky",
  calculations: "Počítání (subnetting, masky, IPv6)",
  exhibit: "Obrázky (Refer to the exhibit)",
  matching: "Matchovací otázky (přiřazování)",
  procedural: "Postupové úlohy (EUI-64, ARP, CLI...)"
};

// =========================================================================
// 2. NÁZVY KAPITOL / MODULŮ (CCNA 1: ITN 7.02)
// =========================================================================
const CHAPTER_NAMES = {
  "1": "Module 1: Networking Today",
  "2": "Module 2: Basic Switch and End Device Configuration",
  "3": "Module 3: Protocols and Models",
  "4": "Module 4: Physical Layer",
  "5": "Module 5: Number Systems",
  "6": "Module 6: Data Link Layer",
  "7": "Module 7: Ethernet Switching",
  "8": "Module 8: Network Layer",
  "9": "Module 9: Address Resolution",
  "10": "Module 10: Basic Router Configuration",
  "11": "Module 11: IPv4 Addressing",
  "12": "Module 12: IPv6 Addressing",
  "13": "Module 13: ICMP",
  "14": "Module 14: Transport Layer",
  "15": "Module 15: Application Layer",
  "16": "Module 16: Network Security Fundamentals",
  "17": "Module 17: Build a Small Network"
};

// =========================================================================
// 3. NAČTENÍ A NORMALIZACE DAT Z MODULÁRNÍCH SOUBORŮ
// =========================================================================
const EXHIBITS = window.EXHIBITS || {};

function detectQuestionCategories(item) {
  const cats = new Set(Array.isArray(item.categories) ? item.categories : []);

  if (item.type === "matching") {
    cats.add("matching");
  }
  if (item.image || item.exhibit || (Array.isArray(item.optionImages) && item.optionImages.some(Boolean))) {
    cats.add("exhibit");
  }

  const qLower = (item.question || "").toLowerCase();
  if (
    /subnet mask|how many (subnets|usable|host|bits)|smallest network mask|192\.168\.|172\.16\.|10\.18\.|128\.107\.|2001:db8:|\/24|\/25|\/26|\/27|\/28|\/29|\/30|\/56|\/64/.test(qLower)
  ) {
    cats.add("calculations");
  }

  if (
    /eui-64|compressed format|de-encapsulat|encapsulat|arp request|step|order|command.*mode|what will .* do (next|immediately|with the)|banner|ssh connections/.test(qLower)
  ) {
    cats.add("procedural");
  }

  return Array.from(cats);
}

function loadNormalizedQuestions() {
  const raw = Array.isArray(window.QUIZ_DATA) ? window.QUIZ_DATA : [];
  const byUid = new Map();

  raw.forEach((item, index) => {
    if (!item || typeof item !== "object") return;
    const rawSrc = String(item.source || "").toLowerCase().trim();
    let source = "final";
    if (rawSrc === "practice") {
      source = "practice";
    } else if (["v5v6", "v5+v6", "v5", "v6", "legacy", "outdated", "repository"].includes(rawSrc)) {
      source = "v5v6";
    }

    const legacyTag = item.legacyVersion || (rawSrc === "v5" ? "v5" : rawSrc === "v6" ? "v6" : "v5+v6");
    const itexamNumber = typeof item.itexamNumber === "number"
      ? item.itexamNumber
      : (typeof item.id === "number" ? item.id : index + 1);
    const uid = typeof item.id === "string" ? item.id : `${source}-${itexamNumber}`;

    let extraLeft = Array.isArray(item.extraLeft) ? item.extraLeft.filter(Boolean) : [];
    let extraChoices = [];
    if (Array.isArray(item.extraChoices)) {
      item.extraChoices.forEach(ec => {
        if (ec && typeof ec === "object" && typeof ec.left === "string") {
          extraLeft.push(ec.left);
        } else if (typeof ec === "string" && ec.trim() !== "") {
          extraChoices.push(ec);
        }
      });
    }

    byUid.set(uid, {
      ...item,
      id: uid,
      source,
      legacyTag,
      itexamNumber,
      chapter: Number(item.chapter) || 1,
      extraLeft,
      extraChoices,
      categories: detectQuestionCategories(item),
      explanation_cs: item.explanation_cs || item.explanation || "",
      explanation_en: item.explanation_en || item.explanation || ""
    });
  });

  const sourceOrder = { final: 0, practice: 1, v5v6: 2 };
  return Array.from(byUid.values()).sort((a, b) => {
    if (a.source !== b.source) return (sourceOrder[a.source] ?? 9) - (sourceOrder[b.source] ?? 9);
    return a.itexamNumber - b.itexamNumber;
  });
}

const ALL_QUESTIONS = loadNormalizedQuestions();

// =========================================================================
// BAREVNÁ PALETA PRO PŘIŘAZOVACÍ ÚLOHY
// =========================================================================
const MATCH_BADGE_STYLES = [
  { bg: 'bg-rose-200 dark:bg-rose-900/70', text: 'text-rose-950 dark:text-rose-100', border: 'border-rose-300 dark:border-rose-700', stroke: '#f43f5e' },
  { bg: 'bg-purple-200 dark:bg-purple-900/70', text: 'text-purple-950 dark:text-purple-100', border: 'border-purple-300 dark:border-purple-700', stroke: '#a855f7' },
  { bg: 'bg-sky-200 dark:bg-sky-900/70', text: 'text-sky-950 dark:text-sky-100', border: 'border-sky-300 dark:border-sky-700', stroke: '#0ea5e9' },
  { bg: 'bg-amber-200 dark:bg-amber-900/70', text: 'text-amber-950 dark:text-amber-100', border: 'border-amber-300 dark:border-amber-700', stroke: '#f59e0b' },
  { bg: 'bg-emerald-200 dark:bg-emerald-900/70', text: 'text-emerald-950 dark:text-emerald-100', border: 'border-emerald-300 dark:border-emerald-700', stroke: '#10b981' },
  { bg: 'bg-cyan-200 dark:bg-cyan-900/70', text: 'text-cyan-950 dark:text-cyan-100', border: 'border-cyan-300 dark:border-cyan-700', stroke: '#06b6d4' },
  { bg: 'bg-indigo-200 dark:bg-indigo-900/70', text: 'text-indigo-950 dark:text-indigo-100', border: 'border-indigo-300 dark:border-indigo-700', stroke: '#6366f1' }
];

// =========================================================================
// ULOŽENÁ NASTAVENÍ A STAV APLIKACE (localStorage)
// =========================================================================
function loadSettings() {
  const defaults = {
    explanationLang: "cs",         // 'cs' | 'en' (výchozí: česky)
    autoAdvanceCorrect: false,     // výchozí: false, aby se zobrazilo vysvětlení
    questionTypeFilter: "all",     // 'all' | 'calculations' | 'exhibit' | 'matching' | 'procedural'
    showStudyExplanations: false   // výchozí: false (v základu vypnuté při vyhledávání otázek)
  };
  try {
    const raw = localStorage.getItem(APP_CONFIG.settingsStorageKey);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    return {
      explanationLang: ["cs", "en"].includes(parsed.explanationLang) ? parsed.explanationLang : defaults.explanationLang,
      autoAdvanceCorrect: Boolean(parsed.autoAdvanceCorrect),
      questionTypeFilter: Object.keys(QUESTION_TYPE_LABELS).includes(parsed.questionTypeFilter) ? parsed.questionTypeFilter : defaults.questionTypeFilter,
      showStudyExplanations: Boolean(parsed.showStudyExplanations)
    };
  } catch (_) {
    return defaults;
  }
}

function loadSavedProgress() {
  try {
    const raw = localStorage.getItem(APP_CONFIG.progressStorageKey);
    return raw ? JSON.parse(raw) : {};
  } catch (_) {
    return {};
  }
}

let state = {
  settings: loadSettings(),
  // Výchozí stav po otevření stránky je vždy pouze 7.02 Final (bez v5+v6)
  baseDataset: "final",          // 'final' | 'practice' | 'combined' | null (když je aktivní jen v5+v6)
  includeLegacy: false,          // extra přepínač pro starší otázky v5+v6
  previousDatasetBeforeStudy: null,
  mode: null, // 'all' | 'chapter' | 'mock' | 'mistakes' | 'flagged' | 'study'
  modeTitle: '',
  retryChapters: null,
  activeQuestions: [],
  currentIndex: 0,
  userAnswers: {},
  confirmed: {},
  selectedChapters: new Set(),
  activeMatchLeft: null,
  activeMatchRight: null,
  timerSeconds: APP_CONFIG.mockExamMinutes * 60,
  timerInterval: null,
  startTime: null,
  elapsedSeconds: 0,
  isFinished: false,
  savedProgress: loadSavedProgress(),
  isStudyHeaderCollapsed: false,
  lastSearchInputTime: 0
};

function saveSettingsToStorage() {
  try {
    localStorage.setItem(APP_CONFIG.settingsStorageKey, JSON.stringify(state.settings));
  } catch (_) {}
}

function saveProgressToStorage() {
  try {
    localStorage.setItem(APP_CONFIG.progressStorageKey, JSON.stringify(state.savedProgress));
  } catch (_) {}
  updateHomeProgressSummary();
}

// =========================================================================
// POMOCNÉ FUNKCE PRO AKTIVNÍ SADU OTÁZEK (FINAL / PRACTICE / KOMBINOVANÉ / V5+V6)
// =========================================================================
function getPoolQuestions(override = null) {
  const base = override && "baseDataset" in override ? override.baseDataset : state.baseDataset;
  const legacy = override && "includeLegacy" in override ? override.includeLegacy : state.includeLegacy;

  return ALL_QUESTIONS.filter(q => {
    if (q.source === "v5v6") return Boolean(legacy);
    if (base === "final") return q.source === "final";
    if (base === "practice") return q.source === "practice";
    if (base === "combined") return q.source === "final" || q.source === "practice";
    return false;
  });
}

function getActiveDatasetMeta() {
  const base = state.baseDataset;
  const legacy = state.includeLegacy;

  if (!base && legacy) {
    return DATASET_META.v5v6;
  }

  const baseMeta = DATASET_META[base] || DATASET_META.final;
  if (!legacy) {
    return baseMeta;
  }

  return {
    label: `${baseMeta.label} + v5+v6`,
    shortLabel: `${baseMeta.shortLabel} + v5+v6`,
    description: `${baseMeta.description} Navíc jsou zapnuté i starší otázky ze sad v5 a v6 (kliknutím na aktivní tlačítko ${baseMeta.label} můžeš zobrazit pouze v5+v6).`
  };
}

function filterByQuestionCategory(list, category) {
  if (!category || category === "all") return list;
  return list.filter(q => Array.isArray(q.categories) && q.categories.includes(category));
}

function getExplanationText(q) {
  if (state.settings.explanationLang === "en") {
    return q.explanation_en || q.explanation || q.explanation_cs || "No additional explanation.";
  }
  return q.explanation_cs || q.explanation || q.explanation_en || "Bez doplňujícího vysvětlení.";
}

function formatItExamBadge(q) {
  if (q.source === "v5v6") {
    return `ITExamAnswers: ${q.legacyTag || "v5+v6"} #${q.itexamNumber}`;
  }
  const srcName = q.source === "practice" ? "Practice" : "Final";
  return `ITExamAnswers: ${srcName} #${q.itexamNumber}`;
}

function getMatchingLeftItems(q) {
  if (Array.isArray(q.leftItems) && q.leftItems.length > 0) {
    return q.leftItems;
  }
  return [
    ...(q.pairs || []).map(pair => ({ text: pair.left, expectedRight: pair.right })),
    ...(q.extraLeft || []).map(text => ({ text, expectedRight: null }))
  ];
}

// =========================================================================
// PŘEPÍNÁNÍ SADY OTÁZEK (7.02 FINAL / PRACTICE / KOMBINOVANÉ + EXTRA V5+V6)
// =========================================================================
function requestDatasetChange(newBaseDataset) {
  if (!["final", "practice", "combined"].includes(newBaseDataset)) return;

  // Pokud je zapnuté + v5+v6 a uživatel klikne na již aktivní 7.02 sadu, nechá aktivní pouze v5+v6
  const nextBase = (state.baseDataset === newBaseDataset && state.includeLegacy)
    ? null
    : newBaseDataset;

  if (nextBase === state.baseDataset) return;

  const targetMeta = nextBase ? DATASET_META[nextBase].label : DATASET_META.v5v6.label;
  const quizVisible = !document.getElementById('view-quiz').classList.contains('hidden');
  if (quizVisible && !state.isFinished) {
    openModal(
      `Přepnout na ${targetMeta}?`,
      'Změnou sady otázek ukončíte rozpracovaný test a vrátíte se do hlavního menu s novou sadou otázek.',
      () => {
        closeModal();
        applyDatasetSelection(nextBase, state.includeLegacy);
        goHome();
      }
    );
    return;
  }

  applyDatasetSelection(nextBase, state.includeLegacy);
}

function requestLegacyDatasetToggle() {
  const nextLegacy = !state.includeLegacy;
  const nextBase = (!nextLegacy && !state.baseDataset) ? "final" : state.baseDataset;

  const targetLabel = nextLegacy
    ? (nextBase ? `${DATASET_META[nextBase].label} + v5+v6` : DATASET_META.v5v6.label)
    : DATASET_META[nextBase].label;

  const quizVisible = !document.getElementById('view-quiz').classList.contains('hidden');
  if (quizVisible && !state.isFinished) {
    openModal(
      `Přepnout na ${targetLabel}?`,
      'Změnou sady otázek ukončíte rozpracovaný test a vrátíte se do hlavního menu s novou sadou otázek.',
      () => {
        closeModal();
        applyDatasetSelection(nextBase, nextLegacy);
        goHome();
      }
    );
    return;
  }

  applyDatasetSelection(nextBase, nextLegacy);
}

function applyDatasetSelection(newBaseDataset, newIncludeLegacy) {
  state.baseDataset = newBaseDataset;
  state.includeLegacy = Boolean(newIncludeLegacy);
  state.selectedChapters.clear();
  document.getElementById('btn-start-selected-chapters').classList.add('hidden');

  updateDatasetUI();
  updateHomeProgressSummary();
  renderChaptersGrid();

  const studyVisible = !document.getElementById('view-study-sheet').classList.contains('hidden');
  if (studyVisible) {
    const query = document.getElementById('study-search-input').value;
    renderStudySheet(query);
  }
}

function enableLegacyInSearch() {
  state.includeLegacy = true;
  updateDatasetUI();
  const searchInput = document.getElementById('study-search-input');
  renderStudySheet(searchInput ? searchInput.value : '');
}

function updateDatasetUI() {
  const meta = getActiveDatasetMeta();

  document.querySelectorAll('.dataset-btn').forEach(btn => {
    if (btn.dataset.dataset === state.baseDataset) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  const legacyBtn = document.getElementById('btn-dataset-legacy');
  if (legacyBtn) {
    if (state.includeLegacy) {
      legacyBtn.classList.add('active');
      legacyBtn.setAttribute('aria-pressed', 'true');
    } else {
      legacyBtn.classList.remove('active');
      legacyBtn.setAttribute('aria-pressed', 'false');
    }
  }

  document.getElementById('hero-active-dataset-name').textContent = meta.label;
  document.getElementById('hero-active-dataset-desc').textContent = meta.description;
  document.getElementById('header-active-pool-badge').textContent = meta.label;
  document.getElementById('study-active-pool-label').textContent = `Sada: ${meta.label}`;

  const pool = getPoolQuestions();
  document.getElementById('total-bank-count').textContent = pool.length;

  const effectiveMockCount = Math.min(APP_CONFIG.mockExamQuestions, pool.length);
  document.getElementById('mock-exam-desc').innerHTML =
    `Náhodný výběr <strong>${effectiveMockCount} otázek</strong> ze sady <strong>${meta.label}</strong> s pevným časovým limitem <strong>${APP_CONFIG.mockExamMinutes} minut</strong>. Po vypršení času se test automaticky ukončí.`;
  document.getElementById('btn-start-mock').textContent =
    effectiveMockCount > 0
      ? `Spustit ostrou zkoušku (${effectiveMockCount} ot. / ${APP_CONFIG.mockExamMinutes} min)`
      : 'V této sadě nejsou žádné otázky';
  document.getElementById('btn-start-mock').disabled = effectiveMockCount === 0;

  updateQuestionTypeDropdownCounts();
}

function updateQuestionTypeDropdownCounts() {
  const pool = getPoolQuestions();
  const selectEl = document.getElementById('all-mode-type-filter');
  if (!selectEl) return;

  Array.from(selectEl.options).forEach(opt => {
    const val = opt.value;
    const baseLabel = QUESTION_TYPE_LABELS[val] || val;
    const count = filterByQuestionCategory(pool, val).length;
    opt.textContent = `${baseLabel} (${count} ot.)`;
  });

  selectEl.value = state.settings.questionTypeFilter;

  const filteredCount = filterByQuestionCategory(pool, state.settings.questionTypeFilter).length;
  const startAllBtn = document.getElementById('btn-start-all');
  if (startAllBtn) {
    startAllBtn.disabled = filteredCount === 0;
    startAllBtn.textContent = filteredCount > 0
      ? `Spustit procvičování (${filteredCount} ot.)`
      : 'Žádné otázky pro tento filtr';
  }
}

function setQuestionTypeFilter(category) {
  state.settings.questionTypeFilter = category;
  saveSettingsToStorage();
  updateQuestionTypeDropdownCounts();
}

function toggleDatasetInfoPopover() {
  const banner = document.getElementById('dataset-info-banner');
  banner.classList.toggle('hidden');
  updateHeaderOffsetVar();
}

// =========================================================================
// PŘEPÍNÁNÍ JAZYKA VYSVĚTLIVEK (CZ / EN) A EXPLANATION V TAHÁKU
// =========================================================================
function setExplanationLang(lang) {
  if (!["cs", "en"].includes(lang)) return;
  state.settings.explanationLang = lang;
  saveSettingsToStorage();
  updateLanguageToggleUI();

  // Okamžitá aktualizace zobrazené vysvětlivky v kvízu
  const quizVisible = !document.getElementById('view-quiz').classList.contains('hidden');
  if (quizVisible && state.activeQuestions[state.currentIndex]) {
    const q = state.activeQuestions[state.currentIndex];
    renderExplanationBox(q, !!state.confirmed[q.id]);
  }

  // Okamžitá aktualizace taháku
  const studyVisible = !document.getElementById('view-study-sheet').classList.contains('hidden');
  if (studyVisible) {
    renderStudySheet(document.getElementById('study-search-input').value);
  }
}

function updateLanguageToggleUI() {
  const isCs = state.settings.explanationLang === "cs";
  const btnCs = document.getElementById('btn-lang-cs');
  const btnEn = document.getElementById('btn-lang-en');

  const activeCls = "px-2 py-1 rounded-lg text-[11px] sm:text-xs font-bold bg-brand-primary text-white shadow-xs transition cursor-pointer";
  const inactiveCls = "px-2 py-1 rounded-lg text-[11px] sm:text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition cursor-pointer";

  btnCs.className = isCs ? activeCls : inactiveCls;
  btnEn.className = !isCs ? activeCls : inactiveCls;
}

function toggleStudyExplanations() {
  state.settings.showStudyExplanations = !state.settings.showStudyExplanations;
  saveSettingsToStorage();
  updateStudyExplanationSwitchUI();

  const studyVisible = !document.getElementById('view-study-sheet').classList.contains('hidden');
  if (studyVisible) {
    renderStudySheet(document.getElementById('study-search-input').value);
  }
}

function updateStudyExplanationSwitchUI() {
  const isOn = Boolean(state.settings.showStudyExplanations);
  const btn = document.getElementById('btn-toggle-study-explanations');
  const track = document.getElementById('study-exp-switch-track');
  const thumb = document.getElementById('study-exp-switch-thumb');
  if (!btn || !track || !thumb) return;

  btn.setAttribute('aria-checked', isOn ? 'true' : 'false');

  if (isOn) {
    track.classList.remove('bg-slate-400/70', 'dark:bg-slate-600');
    track.classList.add('bg-brand-primary');
    thumb.classList.remove('translate-x-0.5');
    thumb.classList.add('translate-x-3.5');
    btn.classList.add('border-brand-primary/60', 'text-brand-primary', 'dark:text-brand-accent');
  } else {
    track.classList.add('bg-slate-400/70', 'dark:bg-slate-600');
    track.classList.remove('bg-brand-primary');
    thumb.classList.add('translate-x-0.5');
    thumb.classList.remove('translate-x-3.5');
    btn.classList.remove('border-brand-primary/60', 'text-brand-primary', 'dark:text-brand-accent');
  }
}

function toggleAutoAdvanceSetting(checked) {
  state.settings.autoAdvanceCorrect = Boolean(checked);
  saveSettingsToStorage();
}

function toggleSettingsPopover() {
  const pop = document.getElementById('settings-popover');
  pop.classList.toggle('hidden');
}

function closePopovers() {
  document.getElementById('settings-popover')?.classList.add('hidden');
}

document.addEventListener('click', (e) => {
  const pop = document.getElementById('settings-popover');
  const btn = document.getElementById('btn-settings-toggle');
  if (pop && !pop.classList.contains('hidden') && !pop.contains(e.target) && !btn.contains(e.target)) {
    pop.classList.add('hidden');
  }
});

// =========================================================================
// POKROK STUDIA (localStorage)
// =========================================================================
function recordQuestionOutcome(qId, isCorrect) {
  const prev = state.savedProgress[qId] || { flagged: false };
  state.savedProgress[qId] = {
    ...prev,
    status: isCorrect ? 'correct' : 'wrong'
  };
  saveProgressToStorage();
}

function updateHomeProgressSummary() {
  const pool = getPoolQuestions();
  const validIds = new Set(pool.map(q => q.id));
  let mastered = 0;
  let mistakes = 0;
  let flagged = 0;

  Object.entries(state.savedProgress).forEach(([id, entry]) => {
    if (!validIds.has(id) || !entry) return;
    if (entry.status === 'correct') mastered++;
    if (entry.status === 'wrong') mistakes++;
    if (entry.flagged) flagged++;
  });

  const hasAny = mastered > 0 || mistakes > 0 || flagged > 0;
  const quickActions = document.getElementById('home-quick-actions');
  const heroPill = document.getElementById('hero-progress-pill');

  if (hasAny) {
    quickActions.classList.remove('hidden');
  } else {
    quickActions.classList.add('hidden');
  }

  if (mastered > 0) {
    heroPill.classList.remove('hidden');
    document.getElementById('hero-mastered-count').textContent = `${mastered} / ${pool.length}`;
  } else {
    heroPill.classList.add('hidden');
  }

  const btnMistakes = document.getElementById('btn-practice-mistakes');
  if (mistakes > 0) {
    btnMistakes.classList.remove('hidden');
    document.getElementById('mistakes-count').textContent = mistakes;
  } else {
    btnMistakes.classList.add('hidden');
  }

  const btnFlagged = document.getElementById('btn-practice-flagged');
  if (flagged > 0) {
    btnFlagged.classList.remove('hidden');
    document.getElementById('flagged-count').textContent = flagged;
  } else {
    btnFlagged.classList.add('hidden');
  }
}

function resetSavedProgressPrompt() {
  openModal(
    'Resetovat studijní statistiky?',
    'Tímto vymažete přehled zvládnutých, chybných i označených otázek uložený v tomto prohlížeči.',
    () => {
      closeModal();
      state.savedProgress = {};
      saveProgressToStorage();
      renderChaptersGrid();
    }
  );
}

// =========================================================================
// INICIALIZACE APLIKACE
// =========================================================================
function applyAppConfig() {
  document.title = `${APP_CONFIG.title} – Interaktivní kvíz a simulátor zkoušky`;
  document.getElementById('header-logo-badge').textContent = APP_CONFIG.logoBadge;
  document.getElementById('header-title').textContent = APP_CONFIG.title;
  document.getElementById('header-subtitle').textContent = APP_CONFIG.subtitle;

  document.getElementById('hero-badge').textContent = APP_CONFIG.heroBadge;
  document.getElementById('hero-title-prefix').textContent = APP_CONFIG.heroTitlePrefix;
  document.getElementById('hero-title-highlight').textContent = APP_CONFIG.title;
  document.getElementById('hero-description').textContent = APP_CONFIG.heroDescription;
  document.getElementById('hero-chapters-label').textContent = APP_CONFIG.chaptersLabel;
  document.getElementById('hero-pass-threshold').textContent = `${APP_CONFIG.passThreshold} %`;

  document.getElementById('chapters-section-title').textContent = APP_CONFIG.chaptersSectionTitle;
  document.getElementById('study-search-input').placeholder = APP_CONFIG.searchPlaceholder;
  document.getElementById('app-footer').textContent = APP_CONFIG.footerText;
}

function configureStudySearchInput() {
  const searchInput = document.getElementById('study-search-input');
  if (!searchInput) return;
  // 16px zabrání automatickému přiblížení (auto-zoomu) na iOS Safari při klepnutí do pole
  searchInput.style.fontSize = '16px';
  searchInput.setAttribute('inputmode', 'search');
  searchInput.setAttribute('enterkeyhint', 'search');
  searchInput.setAttribute('autocomplete', 'off');
  searchInput.setAttribute('autocorrect', 'off');
  searchInput.setAttribute('autocapitalize', 'off');
  searchInput.setAttribute('spellcheck', 'false');
}

function setStudyFormIsolation(isStudyActive) {
  const studyView = document.getElementById('view-study-sheet');
  document.querySelectorAll('input, select, textarea').forEach(el => {
    if (studyView && studyView.contains(el)) return;
    if (isStudyActive) {
      if (!el.disabled) {
        el.dataset.studyTempDisabled = 'true';
        el.disabled = true;
      }
    } else if (el.dataset.studyTempDisabled === 'true') {
      el.disabled = false;
      delete el.dataset.studyTempDisabled;
    }
  });
}

function syncStudySearchBarViewport() {
  const container = document.getElementById('study-search-bar-container');
  const studyVisible = !document.getElementById('view-study-sheet')?.classList.contains('hidden');
  if (!container || !studyVisible) return;

  if (!document.body.classList.contains('mobile-search-focused')) {
    container.style.top = '';
    return;
  }

  const vv = window.visualViewport;
  if (vv) {
    const topOffset = Math.max(0, Math.round(vv.offsetTop));
    container.style.top = `${topOffset}px`;
  } else {
    container.style.top = '0px';
  }
}

if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', syncStudySearchBarViewport, { passive: true });
  window.visualViewport.addEventListener('scroll', syncStudySearchBarViewport, { passive: true });
}

function updateHeaderOffsetVar() {
  const header = document.getElementById('main-header');
  if (!header) return;

  if (document.body.classList.contains('mobile-search-focused')) {
    document.documentElement.style.setProperty('--header-offset', '0px');
    return;
  }

  if (!state.isStudyHeaderCollapsed) {
    const h = header.offsetHeight;
    document.documentElement.style.setProperty('--header-natural-height', `${h}px`);
    document.documentElement.style.setProperty('--header-offset', `${h}px`);
  } else {
    document.documentElement.style.setProperty('--header-offset', '0px');
  }
}

function init() {
  try {
    if (localStorage.getItem(APP_CONFIG.themeStorageKey) === 'true') {
      document.documentElement.classList.add('dark');
    }
  } catch (_) {}

  // Základní stav po otevření stránky je vždy pouze 7.02 Final
  state.baseDataset = "final";
  state.includeLegacy = false;
  state.previousDatasetBeforeStudy = null;

  applyAppConfig();
  configureStudySearchInput();

  const chkAuto = document.getElementById('chk-auto-advance');
  if (chkAuto) chkAuto.checked = state.settings.autoAdvanceCorrect;

  updateLanguageToggleUI();
  updateStudyExplanationSwitchUI();
  updateDatasetUI();

  const chapterIds = Object.keys(CHAPTER_NAMES).map(Number).sort((a, b) => a - b);
  document.getElementById('total-chapters-count').textContent = chapterIds.length;
  updateHomeProgressSummary();
  renderChaptersGrid();
  updateHeaderOffsetVar();
}

function renderChaptersGrid() {
  const grid = document.getElementById('chapters-grid');
  grid.innerHTML = '';

  const pool = getPoolQuestions();
  const chapterIds = Object.keys(CHAPTER_NAMES).map(Number).sort((a, b) => a - b);

  chapterIds.forEach(ch => {
    const chapterQuestions = pool.filter(q => q.chapter === ch);
    const count = chapterQuestions.length;
    const masteredInChapter = chapterQuestions.filter(q => state.savedProgress[q.id]?.status === 'correct').length;
    const isSelected = state.selectedChapters.has(ch);

    const card = document.createElement('div');
    card.className = `rounded-xl border p-4 transition flex flex-col justify-between gap-3 ${
      isSelected
        ? 'border-emerald-500 bg-emerald-500/10'
        : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 hover:border-brand-primary/50'
    }`;

    const badgeText = count > 0 && masteredInChapter > 0
      ? `${masteredInChapter}/${count} ok`
      : `${count} ot.`;

    card.innerHTML = `
      <div class="flex items-start justify-between gap-2">
        <label class="flex items-start gap-2.5 cursor-pointer select-none flex-1">
          <input type="checkbox" ${isSelected ? 'checked' : ''} ${count === 0 ? 'disabled' : ''} onchange="toggleChapterSelection(${ch})"
            class="mt-1 rounded border-slate-400 text-emerald-600 focus:ring-emerald-500 w-4 h-4 cursor-pointer" />
          <span class="text-sm font-semibold leading-snug">${escapeHtml(CHAPTER_NAMES[ch])}</span>
        </label>
        <span class="shrink-0 text-xs font-bold px-2 py-0.5 rounded-lg ${
          count > 0 && masteredInChapter === count
            ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400'
            : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
        }">
          ${badgeText}
        </span>
      </div>
      <button onclick="startSingleChapter(${ch})" ${count === 0 ? 'disabled' : ''}
        class="w-full py-2 px-3 rounded-lg bg-white dark:bg-slate-900 hover:bg-brand-primary hover:text-white dark:hover:bg-brand-primary disabled:opacity-40 disabled:pointer-events-none border border-slate-200 dark:border-slate-700 text-xs font-semibold transition cursor-pointer">
        Procvičit modul ${ch}
      </button>
    `;
    grid.appendChild(card);
  });
}

function toggleChapterSelection(ch) {
  if (state.selectedChapters.has(ch)) {
    state.selectedChapters.delete(ch);
  } else {
    state.selectedChapters.add(ch);
  }
  const btn = document.getElementById('btn-start-selected-chapters');
  const countSpan = document.getElementById('selected-chapters-count');
  countSpan.textContent = state.selectedChapters.size;
  if (state.selectedChapters.size > 0) {
    btn.classList.remove('hidden');
  } else {
    btn.classList.add('hidden');
  }
  renderChaptersGrid();
}

// =========================================================================
// MÍCHÁNÍ OTÁZEK A ODPOVĚDÍ PRO KAŽDÝ TEST
// =========================================================================
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function shuffleQuestionAnswers(q) {
  const cloned = {
    ...q,
    extraLeft: q.extraLeft ? [...q.extraLeft] : [],
    extraChoices: q.extraChoices ? [...q.extraChoices] : []
  };

  if (q.type === 'single' || q.type === 'multiple') {
    const indexedOptions = q.options.map((text, idx) => ({
      text,
      img: Array.isArray(q.optionImages) ? q.optionImages[idx] : null,
      isCorrect: q.correct.includes(idx)
    }));
    const shuffledOptions = shuffleArray(indexedOptions);
    cloned.options = shuffledOptions.map(item => item.text);
    if (Array.isArray(q.optionImages)) {
      cloned.optionImages = shuffledOptions.map(item => item.img);
    }
    cloned.correct = shuffledOptions
      .map((item, newIdx) => (item.isCorrect ? newIdx : -1))
      .filter(idx => idx !== -1);
  } else if (q.type === 'matching') {
    cloned.pairs = shuffleArray(q.pairs.map(pair => ({ ...pair })));
    cloned.leftItems = shuffleArray([
      ...cloned.pairs.map(pair => ({ text: pair.left, expectedRight: pair.right })),
      ...cloned.extraLeft.map(text => ({ text, expectedRight: null }))
    ]);
    cloned.choiceOrder = shuffleArray(
      Array.from(new Set([
        ...cloned.pairs.map(p => p.right),
        ...cloned.extraChoices
      ]))
    );
  }

  return cloned;
}

function prepareTestQuestions(questionList, limit = null) {
  const shuffledPool = shuffleArray(questionList);
  const selected = typeof limit === 'number' ? shuffledPool.slice(0, Math.min(limit, shuffledPool.length)) : shuffledPool;
  return selected.map(shuffleQuestionAnswers);
}

// =========================================================================
// SPUŠTĚNÍ JEDNOTLIVÝCH REŽIMŮ
// =========================================================================
function startAllQuestionsMode() {
  const pool = filterByQuestionCategory(getPoolQuestions(), state.settings.questionTypeFilter);
  if (pool.length === 0) return;
  state.retryChapters = null;
  const dsLabel = getActiveDatasetMeta().label;
  const typeLabel = QUESTION_TYPE_LABELS[state.settings.questionTypeFilter];
  const prepared = prepareTestQuestions(pool);
  launchQuiz('all', `${dsLabel} • ${typeLabel}`, prepared, false);
}

function startSingleChapter(ch) {
  const pool = getPoolQuestions().filter(q => q.chapter === ch);
  if (pool.length === 0) return;
  state.retryChapters = [ch];
  const prepared = prepareTestQuestions(pool);
  launchQuiz('chapter', CHAPTER_NAMES[ch] || `Modul ${ch}`, prepared, false);
}

function startMultiChapterMode() {
  if (state.selectedChapters.size === 0) return;
  const chapters = Array.from(state.selectedChapters).sort((a, b) => a - b);
  const pool = getPoolQuestions().filter(q => state.selectedChapters.has(q.chapter));
  if (pool.length === 0) return;
  state.retryChapters = chapters;
  const label = `Vybrané moduly (${chapters.join(', ')})`;
  const prepared = prepareTestQuestions(pool);
  launchQuiz('chapter', label, prepared, false);
}

function startMockExamMode() {
  const pool = getPoolQuestions();
  if (pool.length === 0) return;
  state.retryChapters = null;
  const dsLabel = getActiveDatasetMeta().label;
  const prepared = prepareTestQuestions(pool, APP_CONFIG.mockExamQuestions);
  launchQuiz('mock', `Zkouška nanečisto (${dsLabel})`, prepared, true);
}

function startMistakesMode() {
  const pool = getPoolQuestions().filter(q => state.savedProgress[q.id]?.status === 'wrong');
  if (pool.length === 0) return;
  state.retryChapters = null;
  const prepared = prepareTestQuestions(pool);
  launchQuiz('mistakes', 'Procvičování chybných otázek', prepared, false);
}

function startFlaggedMode() {
  const pool = getPoolQuestions().filter(q => state.savedProgress[q.id]?.flagged);
  if (pool.length === 0) return;
  state.retryChapters = null;
  const prepared = prepareTestQuestions(pool);
  launchQuiz('flagged', 'Označené otázky k zopakování', prepared, false);
}

// =========================================================================
// REŽIM 4: PŘEHLED OTÁZEK A SPRÁVNÝCH ODPOVĚDÍ + ŽIVÉ VYHLEDÁVÁNÍ
// =========================================================================
function setStudyHeaderCollapsed(collapsed) {
  state.isStudyHeaderCollapsed = Boolean(collapsed);
  const collapseIcon = document.getElementById('icon-header-collapse');
  const expandIcon = document.getElementById('icon-header-expand');
  const labelEl = document.getElementById('label-toggle-study-header');
  const btnEl = document.getElementById('btn-toggle-study-header');

  if (state.isStudyHeaderCollapsed) {
    closePopovers();
    updateHeaderOffsetVar();
    document.body.classList.add('study-header-collapsed');
    collapseIcon?.classList.add('hidden');
    expandIcon?.classList.remove('hidden');
    if (labelEl) labelEl.textContent = 'Zobrazit lištu';
    if (btnEl) btnEl.title = 'Vyjet horní lištu';
  } else {
    document.body.classList.remove('study-header-collapsed');
    collapseIcon?.classList.remove('hidden');
    expandIcon?.classList.add('hidden');
    if (labelEl) labelEl.textContent = 'Skrýt lištu';
    if (btnEl) btnEl.title = 'Zajet horní lištu';
    updateHeaderOffsetVar();
  }
}

function toggleStudyHeader() {
  setStudyHeaderCollapsed(!state.isStudyHeaderCollapsed);
}

function restoreStudySearchBarOpacity() {
  const container = document.getElementById('study-search-bar-container');
  container?.classList.remove('study-search-translucent');
}

function updateStudySearchBarScrollOpacity() {
  const studyVisible = !document.getElementById('view-study-sheet')?.classList.contains('hidden');
  const container = document.getElementById('study-search-bar-container');
  if (!studyVisible || !container) return;

  if (window.scrollY <= 30) {
    container.classList.remove('study-search-translucent');
    return;
  }

  // Ignoruj drobné posuny stránky vzniklé bezprostředně při filtrování seznamu během psaní
  if (Date.now() - state.lastSearchInputTime < 250) {
    return;
  }

  container.classList.add('study-search-translucent');
}

window.addEventListener('scroll', updateStudySearchBarScrollOpacity, { passive: true });

function startStudySheetMode() {
  clearInterval(state.timerInterval);

  // Uložíme sadu zvolenou v menu před otevřením vyhledávání a přepneme na 7.02 Kombinované
  state.previousDatasetBeforeStudy = {
    baseDataset: state.baseDataset,
    includeLegacy: state.includeLegacy
  };
  state.baseDataset = "combined";
  state.includeLegacy = false;
  updateDatasetUI();

  state.mode = 'study';
  state.modeTitle = 'Přehled otázek a správných odpovědí';
  setStudyHeaderCollapsed(false);

  document.getElementById('view-home').classList.add('hidden');
  document.getElementById('view-quiz').classList.add('hidden');
  document.getElementById('view-results').classList.add('hidden');
  document.getElementById('header-exam-controls').classList.add('hidden');

  document.getElementById('view-study-sheet').classList.remove('hidden');
  document.getElementById('btn-home-top').classList.remove('hidden');
  document.getElementById('study-explanation-toggle-wrapper')?.classList.remove('hidden');

  configureStudySearchInput();
  setStudyFormIsolation(true);
  updateStudyExplanationSwitchUI();

  const searchInput = document.getElementById('study-search-input');
  searchInput.value = '';
  document.getElementById('btn-clear-search').classList.add('hidden');
  restoreStudySearchBarOpacity();

  const container = document.getElementById('study-search-bar-container');
  if (container) container.style.top = '';

  updateHeaderOffsetVar();
  renderStudySheet('');
}

function handleStudySearchFocus(isFocused) {
  if (isFocused) {
    restoreStudySearchBarOpacity();
    document.body.classList.add('mobile-search-focused');
    updateHeaderOffsetVar();
    syncStudySearchBarViewport();
    requestAnimationFrame(syncStudySearchBarViewport);
    setTimeout(syncStudySearchBarViewport, 180);
  } else {
    setTimeout(() => {
      if (document.activeElement !== document.getElementById('study-search-input')) {
        document.body.classList.remove('mobile-search-focused');
        const container = document.getElementById('study-search-bar-container');
        if (container) container.style.top = '';
        updateHeaderOffsetVar();
      }
    }, 120);
  }
}

function clearStudySearch() {
  const searchInput = document.getElementById('study-search-input');
  searchInput.value = '';
  restoreStudySearchBarOpacity();
  filterStudySheet('');
  searchInput.focus({ preventScroll: true });
}

function filterStudySheet(query) {
  state.lastSearchInputTime = Date.now();
  restoreStudySearchBarOpacity();

  const clearBtn = document.getElementById('btn-clear-search');
  if (query.trim().length > 0) {
    clearBtn.classList.remove('hidden');
  } else {
    clearBtn.classList.add('hidden');
  }
  renderStudySheet(query);
  syncStudySearchBarViewport();
}

function highlightMatch(text, rawQuery) {
  const escapedText = escapeHtml(text);
  const trimmed = rawQuery.trim();
  if (!trimmed) return escapedText;

  const escapedQuery = trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escapedQuery})`, 'gi');
  return escapedText.replace(regex, '<mark class="bg-amber-300 dark:bg-amber-500/40 text-slate-950 dark:text-amber-100 px-0.5 rounded font-semibold">$1</mark>');
}

function buildExhibitMarkup(q, extraClass = '') {
  if (q.exhibit && EXHIBITS[q.exhibit]) {
    return `
      <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 overflow-x-auto ${extraClass}">
        ${EXHIBITS[q.exhibit]}
      </div>
    `;
  }
  if (q.image) {
    return `
      <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 overflow-x-auto ${extraClass}">
        <img src="${escapeHtml(q.image)}" alt="Příloha k otázce #${q.itexamNumber}" class="max-w-full h-auto rounded-lg mx-auto" />
      </div>
    `;
  }
  return '';
}

function renderStudySheet(query) {
  const listEl = document.getElementById('study-sheet-list');
  const normalizedQuery = query.trim().toLowerCase();

  const pool = getPoolQuestions();
  document.getElementById('study-total-count').textContent = pool.length;

  const filtered = pool.filter(q => {
    if (!normalizedQuery) return true;

    const chapterLabel = CHAPTER_NAMES[q.chapter] || `Modul ${q.chapter}`;
    const srcLabel = q.source === "v5v6"
      ? `v5 v6 v5+v6 ${q.legacyTag || "v5+v6"} repository outdated starší starsi`
      : (q.source === "practice" ? "practice" : "final");
    const qNumStr = `#${q.itexamNumber} otazka ${q.itexamNumber} id ${q.itexamNumber} ${srcLabel} ${srcLabel} #${q.itexamNumber}`;
    const topicStr = `${q.topic || ''} modul ${q.chapter} ${chapterLabel}`.toLowerCase();
    const questionStr = q.question.toLowerCase();

    let answersStr = '';
    if (q.type === 'single' || q.type === 'multiple') {
      answersStr = q.correct.map(cIdx => q.options[cIdx]).join(' ').toLowerCase();
    } else if (q.type === 'matching') {
      const extraLeftStr = Array.isArray(q.extraLeft) ? q.extraLeft.join(' ') : '';
      const extraChoicesStr = Array.isArray(q.extraChoices) ? q.extraChoices.join(' ') : '';
      answersStr = `${q.pairs.map(p => `${p.left} ${p.right}`).join(' ')} ${extraLeftStr} ${extraChoicesStr}`.toLowerCase();
    }

    return (
      questionStr.includes(normalizedQuery) ||
      answersStr.includes(normalizedQuery) ||
      topicStr.includes(normalizedQuery) ||
      qNumStr.includes(normalizedQuery)
    );
  });

  document.getElementById('study-search-count').textContent = filtered.length;

  if (filtered.length === 0) {
    const legacyButtonHtml = !state.includeLegacy
      ? `<button type="button" onclick="enableLegacyInSearch()" class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs sm:text-sm font-bold shadow-xs transition cursor-pointer">
           Hledat ve starších v5 a v6 otázkách
         </button>`
      : '';

    listEl.innerHTML = `
      <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center space-y-3">
        <div class="text-slate-400 text-sm sm:text-base font-semibold">Žádná otázka neodpovídá hledanému výrazu „${escapeHtml(query)}“.</div>
        <div class="flex flex-wrap items-center justify-center gap-2.5">
          ${legacyButtonHtml}
          <button type="button" onclick="clearStudySearch()" class="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs sm:text-sm font-semibold transition cursor-pointer">
            Vymazat vyhledávání
          </button>
        </div>
      </div>
    `;
    return;
  }

  listEl.innerHTML = '';
  const langLabel = state.settings.explanationLang.toUpperCase();
  const showExplanations = Boolean(state.settings.showStudyExplanations);

  filtered.forEach(q => {
    const chapterLabel = CHAPTER_NAMES[q.chapter] || `Modul ${q.chapter}`;
    const card = document.createElement('article');
    card.className = 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3.5 sm:p-4 shadow-sm space-y-2';

    const exhibitHtml = buildExhibitMarkup(q, 'study-exhibit');

    let correctAnswersHtml = '';
    if (q.type === 'single' || q.type === 'multiple') {
      correctAnswersHtml = `
        <div class="space-y-1 pt-0.5">
          <div class="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            ${q.correct.length > 1 ? `Správné odpovědi (${q.correct.length}):` : 'Správná odpověď:'}
          </div>
          <ul class="space-y-1">
            ${q.correct.map(cIdx => {
              const optImg = Array.isArray(q.optionImages) && q.optionImages[cIdx]
                ? `<img src="${escapeHtml(q.optionImages[cIdx])}" alt="${escapeHtml(q.options[cIdx])}" class="max-h-20 rounded-lg border border-slate-300 dark:border-slate-700 bg-white p-1 cursor-zoom-in" />`
                : '';
              return `<li class="flex items-center gap-2 px-3 py-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-950 dark:text-emerald-100 text-xs sm:text-sm font-medium leading-snug"><span class="shrink-0 text-emerald-500 font-bold">✓</span>${optImg}<span class="whitespace-pre-line">${highlightMatch(String(q.options[cIdx]).trim(), query)}</span></li>`;
            }).join('')}
          </ul>
        </div>
      `;
    } else if (q.type === 'matching') {
      correctAnswersHtml = `
        <div class="space-y-1 pt-0.5">
          <div class="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Správné přiřazení (Categories → Options):
          </div>
          <div class="space-y-1">
            ${q.pairs.map((pair, pIdx) => {
              const letter = String.fromCharCode(65 + pIdx);
              const st = MATCH_BADGE_STYLES[pIdx % MATCH_BADGE_STYLES.length];
              return `
                <div class="grid grid-cols-2 gap-1.5 items-stretch">
                  <div class="flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-200/80 dark:bg-slate-800/90 border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-medium leading-snug min-w-0">
                    <span class="break-words">${highlightMatch(pair.left, query)}</span>
                    <span class="w-5 h-5 rounded-full ${st.bg} ${st.text} border ${st.border} flex items-center justify-center font-bold text-[11px] shrink-0">${letter}</span>
                  </div>
                  <div class="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/40 text-xs sm:text-sm font-semibold text-emerald-900 dark:text-emerald-200 leading-snug min-w-0">
                    <span class="w-5 h-5 rounded-full ${st.bg} ${st.text} border ${st.border} flex items-center justify-center font-bold text-[11px] shrink-0">${letter}</span>
                    <span class="break-words">${highlightMatch(pair.right, query)}</span>
                  </div>
                </div>
              `;
            }).join('')}
            ${Array.isArray(q.extraLeft) && q.extraLeft.length > 0 ? q.extraLeft.map(extraText => `
              <div class="grid grid-cols-2 gap-1.5 items-stretch opacity-75">
                <div class="flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/50 border border-dashed border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-medium leading-snug min-w-0">
                  <span class="break-words">${highlightMatch(extraText, query)}</span>
                  <span class="px-1.5 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-bold text-[10px] shrink-0">Nepoužito</span>
                </div>
                <div class="flex items-center px-2.5 py-1.5 rounded-lg border border-dashed border-slate-200 dark:border-slate-800 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 italic leading-snug">
                  — nepřiřazuje se
                </div>
              </div>
            `).join('') : ''}
            ${Array.isArray(q.extraChoices) && q.extraChoices.length > 0 ? q.extraChoices.map(extraChoice => `
              <div class="grid grid-cols-2 gap-1.5 items-stretch opacity-75">
                <div class="flex items-center px-2.5 py-1.5 rounded-lg border border-dashed border-slate-200 dark:border-slate-800 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 italic leading-snug">
                  — nepřiřazuje se
                </div>
                <div class="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/50 border border-dashed border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-medium leading-snug min-w-0">
                  <span class="px-1.5 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-bold text-[10px] shrink-0">Nepoužito</span>
                  <span class="break-words">${highlightMatch(extraChoice, query)}</span>
                </div>
              </div>
            `).join('') : ''}
          </div>
        </div>
      `;
    }

    const expText = showExplanations ? getExplanationText(q) : '';
    const explanationHtml = expText
      ? `<div class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-950/70 border border-slate-200/70 dark:border-slate-800 rounded-xl p-2.5 leading-relaxed whitespace-pre-line"><span class="font-semibold text-slate-700 dark:text-slate-300">Vysvětlení (${langLabel}):</span> ${escapeHtml(expText.trim())}</div>`
      : '';

    let srcBadgeColor = "bg-brand-primary/15 text-brand-primary";
    if (q.source === "practice") {
      srcBadgeColor = "bg-amber-500/15 text-amber-600 dark:text-amber-400";
    } else if (q.source === "v5v6") {
      srcBadgeColor = "bg-orange-500/15 text-orange-600 dark:text-orange-400 border border-orange-500/30";
    }

    card.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-1.5 pb-1.5 border-b border-slate-100 dark:border-slate-800/80">
        <div class="flex flex-wrap items-center gap-1.5">
          <span class="px-2 py-0.5 rounded-lg ${srcBadgeColor} font-mono font-bold text-xs">
            ${highlightMatch(formatItExamBadge(q), query)}
          </span>
          <span class="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium text-xs">
            ${highlightMatch(q.topic ? `${q.topic} • Modul ${q.chapter}` : `Modul ${q.chapter}`, query)}
          </span>
        </div>
        <span class="text-xs text-slate-400 hidden sm:inline">${escapeHtml(chapterLabel)}</span>
      </div>
      <h3 class="text-sm sm:text-base font-semibold leading-snug text-slate-900 dark:text-white whitespace-pre-line">${highlightMatch(q.question.trim(), query)}</h3>
      ${exhibitHtml}
      ${correctAnswersHtml}
      ${explanationHtml}
    `;

    attachLightboxListeners(card);
    listEl.appendChild(card);
  });
}

// =========================================================================
// SPUŠTĚNÍ KVÍZU A PEVNÁ ČASOMÍRA
// =========================================================================
function launchQuiz(mode, title, questionList, isTimed) {
  clearInterval(state.timerInterval);
  document.body.classList.remove('mobile-search-focused');
  const container = document.getElementById('study-search-bar-container');
  if (container) container.style.top = '';
  setStudyFormIsolation(false);
  setStudyHeaderCollapsed(false);
  document.getElementById('study-explanation-toggle-wrapper')?.classList.add('hidden');
  state.mode = mode;
  state.modeTitle = title;
  state.activeQuestions = questionList;
  state.currentIndex = 0;
  state.userAnswers = {};
  state.confirmed = {};
  state.activeMatchLeft = null;
  state.activeMatchRight = null;
  state.isFinished = false;
  state.startTime = Date.now();
  state.elapsedSeconds = 0;

  document.getElementById('view-home').classList.add('hidden');
  document.getElementById('view-results').classList.add('hidden');
  document.getElementById('view-study-sheet').classList.add('hidden');
  document.getElementById('view-quiz').classList.remove('hidden');
  document.getElementById('header-exam-controls').classList.remove('hidden');
  document.getElementById('btn-home-top').classList.remove('hidden');
  document.getElementById('nav-mode-label').textContent = mode === 'mock' ? 'Ostrý test' : 'Procvičování';

  const timerBadge = document.getElementById('timer-badge');
  timerBadge.classList.remove('bg-rose-500/20', 'border-rose-500', 'text-rose-500');
  timerBadge.classList.add('bg-amber-500/15', 'border-amber-500/40', 'text-amber-600', 'dark:text-amber-400');

  if (isTimed) {
    state.timerSeconds = APP_CONFIG.mockExamMinutes * 60;
    timerBadge.classList.remove('hidden');
    updateTimerDisplay();
    state.timerInterval = setInterval(() => {
      state.timerSeconds--;
      updateTimerDisplay();
      if (state.timerSeconds <= 0) {
        clearInterval(state.timerInterval);
        evaluateQuiz(true);
      }
    }, 1000);
  } else {
    timerBadge.classList.add('hidden');
  }

  updateHeaderOffsetVar();
  renderCurrentQuestion();
  renderNavGrid();
}

function updateTimerDisplay() {
  const mins = Math.floor(Math.max(0, state.timerSeconds) / 60);
  const secs = Math.max(0, state.timerSeconds) % 60;
  const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  const el = document.getElementById('timer-display');
  el.textContent = formatted;

  const badge = document.getElementById('timer-badge');
  if (state.timerSeconds <= 300) {
    badge.classList.remove('bg-amber-500/15', 'border-amber-500/40', 'text-amber-600', 'dark:text-amber-400');
    badge.classList.add('bg-rose-500/20', 'border-rose-500', 'text-rose-500');
  }
}

// =========================================================================
// VYKRESLENÍ AKTUÁLNÍ OTÁZKY
// =========================================================================
function renderCurrentQuestion() {
  const q = state.activeQuestions[state.currentIndex];
  const total = state.activeQuestions.length;
  const isConfirmed = !!state.confirmed[q.id];

  document.getElementById('q-number-badge').textContent = `Otázka ${state.currentIndex + 1} z ${total}`;
  document.getElementById('q-source-id-badge').textContent = formatItExamBadge(q);
  document.getElementById('q-topic-badge').textContent = q.topic ? `${q.topic} • Modul ${q.chapter}` : `Modul ${q.chapter}`;
  document.getElementById('q-text').textContent = q.question;

  const isFlagged = !!state.savedProgress[q.id]?.flagged;
  const flagBtn = document.getElementById('btn-flag-question');
  flagBtn.textContent = isFlagged ? '★ Označeno' : '☆ Označit';
  flagBtn.className = isFlagged
    ? 'px-2.5 py-1 rounded-xl border border-amber-400 bg-amber-500/15 text-xs font-semibold text-amber-600 dark:text-amber-400 transition cursor-pointer'
    : 'px-2.5 py-1 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:border-amber-400 hover:text-amber-500 transition cursor-pointer';

  const hintEl = document.getElementById('q-type-hint');
  if (q.type === 'single') hintEl.textContent = 'Vyberte 1 správnou odpověď';
  else if (q.type === 'multiple') hintEl.textContent = `Vyberte ${q.correct.length} správné odpovědi`;
  else if (q.type === 'matching') hintEl.textContent = 'Klikněte vlevo a poté na odpovídající možnost vpravo';

  const exhibitBox = document.getElementById('q-exhibit-container');
  const exhibitContent = document.getElementById('q-exhibit-content');
  if (q.exhibit && EXHIBITS[q.exhibit]) {
    exhibitBox.classList.remove('hidden');
    exhibitContent.innerHTML = EXHIBITS[q.exhibit];
    attachLightboxListeners(exhibitContent);
  } else if (q.image) {
    exhibitBox.classList.remove('hidden');
    exhibitContent.innerHTML = `<img src="${escapeHtml(q.image)}" alt="Příloha k otázce #${q.itexamNumber}" class="max-w-full h-auto rounded-lg mx-auto" />`;
    attachLightboxListeners(exhibitContent);
  } else {
    exhibitBox.classList.add('hidden');
    exhibitContent.innerHTML = '';
  }

  const optionsContainer = document.getElementById('q-options-container');
  optionsContainer.innerHTML = '';

  if (q.type === 'single' || q.type === 'multiple') {
    const selected = state.userAnswers[q.id] || [];

    q.options.forEach((optText, idx) => {
      const isChecked = selected.includes(idx);
      const isRightOption = q.correct.includes(idx);
      const optImg = Array.isArray(q.optionImages) && q.optionImages[idx] ? q.optionImages[idx] : null;

      let cardStyle = 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 hover:border-brand-primary/60';
      let statusIcon = '';

      if (isConfirmed) {
        if (isRightOption && isChecked) {
          cardStyle = 'border-emerald-500 bg-emerald-500/15 text-emerald-950 dark:text-emerald-100';
          statusIcon = '<span class="text-xs font-bold px-2 py-0.5 rounded bg-emerald-500 text-white shrink-0">✓ Správně</span>';
        } else if (isRightOption && !isChecked) {
          cardStyle = 'border-emerald-500 border-dashed bg-emerald-500/10 text-emerald-900 dark:text-emerald-200';
          statusIcon = '<span class="text-xs font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-500 shrink-0">Správná volba</span>';
        } else if (!isRightOption && isChecked) {
          cardStyle = 'border-rose-500 bg-rose-500/15 text-rose-950 dark:text-rose-100';
          statusIcon = '<span class="text-xs font-bold px-2 py-0.5 rounded bg-rose-500 text-white shrink-0">✕ Chybně</span>';
        } else {
          cardStyle = 'border-slate-200 dark:border-slate-800 opacity-60';
        }
      } else if (isChecked) {
        cardStyle = 'border-brand-primary bg-brand-primary/10 ring-1 ring-brand-primary';
      }

      const row = document.createElement('label');
      row.className = `flex items-center justify-between gap-3 p-3.5 sm:p-4 rounded-xl border transition ${isConfirmed ? 'cursor-default' : 'cursor-pointer'} ${cardStyle}`;
      row.innerHTML = `
        <div class="flex items-center gap-3.5">
          <input type="${q.type === 'single' ? 'radio' : 'checkbox'}"
            name="q_${q.id}"
            value="${idx}"
            ${isChecked ? 'checked' : ''}
            ${isConfirmed ? 'disabled' : ''}
            onchange="handleOptionToggle('${q.id}', ${idx}, '${q.type}')"
            class="w-4 h-4 text-brand-primary border-slate-400 focus:ring-brand-primary cursor-pointer shrink-0" />
          ${optImg ? `<img src="${escapeHtml(optImg)}" alt="${escapeHtml(optText)}" class="max-h-24 sm:max-h-28 rounded-lg border border-slate-300 dark:border-slate-700 bg-white p-1 shrink-0" />` : ''}
          <span class="text-sm sm:text-base leading-snug whitespace-pre-line">${escapeHtml(optText)}</span>
        </div>
        ${statusIcon}
      `;
      optionsContainer.appendChild(row);
    });

  } else if (q.type === 'matching') {
    renderMatchingQuestion(q, optionsContainer, isConfirmed);
  }

  document.getElementById('btn-prev').disabled = state.currentIndex === 0;
  const btnConfirm = document.getElementById('btn-confirm');
  btnConfirm.disabled = isConfirmed || !hasAnySelection(q);
  btnConfirm.textContent = isConfirmed ? 'Odpověď potvrzena' : 'Potvrdit odpověď';

  const btnNext = document.getElementById('btn-next');
  if (state.currentIndex === total - 1) {
    btnNext.innerHTML = `<span>Dokončit test</span><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>`;
  } else {
    btnNext.innerHTML = `<span>Další</span><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>`;
  }

  renderExplanationBox(q, isConfirmed);
  renderNavGrid();

  if (q.type === 'matching') {
    requestAnimationFrame(() => drawMatchingLines(q, isConfirmed));
  }
}

function toggleFlagCurrentQuestion() {
  const q = state.activeQuestions[state.currentIndex];
  if (!q) return;
  const prev = state.savedProgress[q.id] || { status: null, flagged: false };
  state.savedProgress[q.id] = {
    ...prev,
    flagged: !prev.flagged
  };
  saveProgressToStorage();
  renderCurrentQuestion();
}

// =========================================================================
// VIZUÁLNÍ PŘIŘAZOVÁNÍ (CATEGORIES -> OPTIONS S BAREVNÝMI KRUHY A ČARAMI)
// =========================================================================
function renderMatchingQuestion(q, container, isConfirmed) {
  const userMap = state.userAnswers[q.id] || {};
  const leftItems = getMatchingLeftItems(q);
  const allChoices = q.choiceOrder || Array.from(new Set([
    ...q.pairs.map(p => p.right),
    ...(q.extraChoices || [])
  ]));

  const hasAnyLink = Object.values(userMap).some(v => v && v.trim() !== '');

  const toolbar = document.createElement('div');
  toolbar.className = 'flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 pb-1';
  let statusMsg = 'Klikni na kategorii vlevo (A, B, C...) a pak na možnost vpravo.';
  if (isConfirmed) {
    statusMsg = 'Vyhodnocení přiřazení: zelené čáry jsou správně, červené chybně.';
  } else if (state.activeMatchLeft !== null) {
    const activeLetter = String.fromCharCode(65 + state.activeMatchLeft);
    statusMsg = `Vybrána položka <strong>${activeLetter}</strong> — klikni na odpovídající možnost vpravo (nebo znovu na ${activeLetter} pro zrušení vazby).`;
  } else if (state.activeMatchRight !== null) {
    statusMsg = `Vybrána možnost vpravo — klikni na příslušnou kategorii vlevo (A, B, C...).`;
  }

  toolbar.innerHTML = `
    <span>${statusMsg}</span>
    ${!isConfirmed && hasAnyLink ? `
      <button type="button" onclick="clearAllMatches('${q.id}')" class="px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-800 hover:bg-rose-500/20 hover:text-rose-500 font-semibold transition cursor-pointer">
        Vymazat propojení
      </button>
    ` : ''}
  `;
  container.appendChild(toolbar);

  const board = document.createElement('div');
  board.id = 'matching-board';
  board.className = 'relative select-none';

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.id = 'matching-svg';
  svg.setAttribute('class', 'absolute inset-0 w-full h-full pointer-events-none z-10');
  board.appendChild(svg);

  const headerRow = document.createElement('div');
  headerRow.className = 'grid grid-cols-[minmax(0,1fr)_52px_minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr)_88px_minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_120px_minmax(0,1fr)] items-center mb-3';
  headerRow.innerHTML = `
    <div class="text-center font-bold text-sm sm:text-base text-slate-800 dark:text-slate-100">Categories:</div>
    <div></div>
    <div class="text-center font-bold text-sm sm:text-base text-slate-800 dark:text-slate-100">Options:</div>
  `;
  board.appendChild(headerRow);

  const colsGrid = document.createElement('div');
  colsGrid.className = 'grid grid-cols-[minmax(0,1fr)_52px_minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr)_88px_minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_120px_minmax(0,1fr)] items-start';

  const leftCol = document.createElement('div');
  leftCol.className = 'space-y-3 relative z-20';

  const centerSpacer = document.createElement('div');

  const rightCol = document.createElement('div');
  rightCol.className = 'space-y-3 relative z-20';

  leftItems.forEach((item, pIdx) => {
    const letter = String.fromCharCode(65 + pIdx);
    const st = MATCH_BADGE_STYLES[pIdx % MATCH_BADGE_STYLES.length];
    const chosenVal = userMap[pIdx] || '';
    const isSelectedLeft = !isConfirmed && state.activeMatchLeft === pIdx;
    const isDistractor = item.expectedRight === null;
    const isRightMatch = isDistractor ? !chosenVal : chosenVal === item.expectedRight;

    let cardBg = 'bg-slate-200/85 dark:bg-slate-800/90 border-slate-300 dark:border-slate-700 hover:border-brand-primary';
    if (isConfirmed) {
      cardBg = isRightMatch
        ? 'bg-emerald-500/10 border-emerald-500/70'
        : 'bg-rose-500/10 border-rose-500/70';
    } else if (isSelectedLeft) {
      cardBg = 'bg-brand-primary/15 border-brand-primary ring-2 ring-brand-primary';
    } else if (chosenVal) {
      cardBg = 'bg-slate-200 dark:bg-slate-800 border-slate-400 dark:border-slate-600';
    }

    const leftCard = document.createElement('div');
    leftCard.className = `rounded-lg border px-3 sm:px-4 py-3 min-h-[54px] flex items-center justify-between gap-2.5 transition ${isConfirmed ? 'cursor-default' : 'cursor-pointer'} ${cardBg}`;
    if (!isConfirmed) {
      leftCard.onclick = () => handleMatchLeftClick(q.id, pIdx);
    }

    let correctionHint = '';
    if (isConfirmed) {
      if (isDistractor && !chosenVal) {
        correctionHint = `<div class="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 mt-1">✓ Nepoužito (správně)</div>`;
      } else if (isDistractor && chosenVal) {
        correctionHint = `<div class="text-[11px] font-semibold text-rose-600 dark:text-rose-400 mt-1">✕ Správně: Nepřiřazovat (položka navíc)</div>`;
      } else if (!isRightMatch) {
        correctionHint = `<div class="text-[11px] font-semibold text-rose-600 dark:text-rose-400 mt-1">✕ Správně: ${escapeHtml(item.expectedRight)}</div>`;
      }
    }

    leftCard.innerHTML = `
      <div class="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-100 leading-snug">
        <div>${escapeHtml(item.text)}</div>
        ${correctionHint}
      </div>
      <span data-match-left="${pIdx}" class="w-8 h-8 rounded-full ${st.bg} ${st.text} border ${st.border} flex items-center justify-center font-bold text-sm shrink-0 shadow-xs">
        ${letter}
      </span>
    `;
    leftCol.appendChild(leftCard);
  });

  allChoices.forEach((choice, cIdx) => {
    const connectedLeftIndices = [];
    leftItems.forEach((_, pIdx) => {
      if (userMap[pIdx] === choice) {
        connectedLeftIndices.push(pIdx);
      }
    });

    const isSelectedRight = !isConfirmed && state.activeMatchRight === cIdx;
    let cardBg = 'bg-slate-200/85 dark:bg-slate-800/90 border-slate-300 dark:border-slate-700 hover:border-brand-primary';

    if (isConfirmed && connectedLeftIndices.length > 0) {
      const allCorrect = connectedLeftIndices.every(pIdx => leftItems[pIdx].expectedRight === choice);
      cardBg = allCorrect
        ? 'bg-emerald-500/10 border-emerald-500/70'
        : 'bg-rose-500/10 border-rose-500/70';
    } else if (isSelectedRight) {
      cardBg = 'bg-brand-primary/15 border-brand-primary ring-2 ring-brand-primary';
    }

    let badgeHtml = '';
    if (connectedLeftIndices.length === 0) {
      badgeHtml = `<span data-match-right="${cIdx}" class="w-8 h-8 rounded-full border-2 border-dashed border-slate-400/75 dark:border-slate-600 bg-white/80 dark:bg-slate-900/80 flex items-center justify-center text-xs font-bold text-slate-400 shrink-0"></span>`;
    } else if (connectedLeftIndices.length === 1) {
      const lIdx = connectedLeftIndices[0];
      const letter = String.fromCharCode(65 + lIdx);
      const st = MATCH_BADGE_STYLES[lIdx % MATCH_BADGE_STYLES.length];
      badgeHtml = `<span data-match-right="${cIdx}" class="w-8 h-8 rounded-full ${st.bg} ${st.text} border ${st.border} flex items-center justify-center font-bold text-sm shrink-0 shadow-xs">${letter}</span>`;
    } else {
      const letters = connectedLeftIndices.map(i => String.fromCharCode(65 + i)).join(',');
      const firstSt = MATCH_BADGE_STYLES[connectedLeftIndices[0] % MATCH_BADGE_STYLES.length];
      badgeHtml = `<span data-match-right="${cIdx}" class="min-w-[2rem] h-8 px-1.5 rounded-full ${firstSt.bg} ${firstSt.text} border ${firstSt.border} flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">${letters}</span>`;
    }

    const rightCard = document.createElement('div');
    rightCard.className = `rounded-lg border px-3 sm:px-4 py-3 min-h-[54px] flex items-center gap-2.5 sm:gap-3.5 transition ${isConfirmed ? 'cursor-default' : 'cursor-pointer'} ${cardBg}`;
    if (!isConfirmed) {
      rightCard.onclick = () => handleMatchRightClick(q.id, cIdx, choice);
    }

    rightCard.innerHTML = `
      ${badgeHtml}
      <span class="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-100 leading-snug">${escapeHtml(choice)}</span>
    `;
    rightCol.appendChild(rightCard);
  });

  colsGrid.appendChild(leftCol);
  colsGrid.appendChild(centerSpacer);
  colsGrid.appendChild(rightCol);
  board.appendChild(colsGrid);
  container.appendChild(board);
}

function drawMatchingLines(q, isConfirmed) {
  const board = document.getElementById('matching-board');
  const svg = document.getElementById('matching-svg');
  if (!board || !svg) return;

  const boardRect = board.getBoundingClientRect();
  if (boardRect.width === 0 || boardRect.height === 0) return;

  svg.setAttribute('viewBox', `0 0 ${boardRect.width} ${boardRect.height}`);
  svg.innerHTML = '';

  const userMap = state.userAnswers[q.id] || {};
  const leftItems = getMatchingLeftItems(q);
  const allChoices = q.choiceOrder || Array.from(new Set([
    ...q.pairs.map(p => p.right),
    ...(q.extraChoices || [])
  ]));

  const isDark = document.documentElement.classList.contains('dark');

  leftItems.forEach((item, pIdx) => {
    const chosenVal = userMap[pIdx];
    if (!chosenVal) return;

    const choiceIdx = allChoices.indexOf(chosenVal);
    if (choiceIdx === -1) return;

    const leftDot = board.querySelector(`[data-match-left="${pIdx}"]`);
    const rightDot = board.querySelector(`[data-match-right="${choiceIdx}"]`);
    if (!leftDot || !rightDot) return;

    const lRect = leftDot.getBoundingClientRect();
    const rRect = rightDot.getBoundingClientRect();

    const x1 = lRect.left + lRect.width / 2 - boardRect.left;
    const y1 = lRect.top + lRect.height / 2 - boardRect.top;
    const x2 = rRect.left + rRect.width / 2 - boardRect.left;
    const y2 = rRect.top + rRect.height / 2 - boardRect.top;

    let strokeColor = isDark ? '#cbd5e1' : '#1e293b';
    let strokeWidth = '2.2';

    if (isConfirmed) {
      const isMatchCorrect = chosenVal === item.expectedRight;
      strokeColor = isMatchCorrect ? '#10b981' : '#f43f5e';
      strokeWidth = '2.8';
    }

    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', x1.toFixed(1));
    line.setAttribute('y1', y1.toFixed(1));
    line.setAttribute('x2', x2.toFixed(1));
    line.setAttribute('y2', y2.toFixed(1));
    line.setAttribute('stroke', strokeColor);
    line.setAttribute('stroke-width', strokeWidth);
    line.setAttribute('stroke-linecap', 'round');
    svg.appendChild(line);
  });
}

function handleMatchLeftClick(qId, pIdx) {
  if (state.confirmed[qId]) return;
  if (!state.userAnswers[qId]) state.userAnswers[qId] = {};

  if (state.activeMatchRight !== null) {
    const q = state.activeQuestions[state.currentIndex];
    const allChoices = q.choiceOrder || Array.from(new Set([...q.pairs.map(p => p.right), ...(q.extraChoices || [])]));
    state.userAnswers[qId][pIdx] = allChoices[state.activeMatchRight];
    state.activeMatchLeft = null;
    state.activeMatchRight = null;
    renderCurrentQuestion();
    return;
  }

  if (state.activeMatchLeft === pIdx) {
    if (state.userAnswers[qId][pIdx]) {
      delete state.userAnswers[qId][pIdx];
    }
    state.activeMatchLeft = null;
  } else {
    state.activeMatchLeft = pIdx;
  }
  renderCurrentQuestion();
}

function handleMatchRightClick(qId, cIdx, choiceValue) {
  if (state.confirmed[qId]) return;
  if (!state.userAnswers[qId]) state.userAnswers[qId] = {};

  if (state.activeMatchLeft !== null) {
    state.userAnswers[qId][state.activeMatchLeft] = choiceValue;
    state.activeMatchLeft = null;
    state.activeMatchRight = null;
    renderCurrentQuestion();
    return;
  }

  state.activeMatchRight = (state.activeMatchRight === cIdx) ? null : cIdx;
  renderCurrentQuestion();
}

function clearAllMatches(qId) {
  if (state.confirmed[qId]) return;
  state.userAnswers[qId] = {};
  state.activeMatchLeft = null;
  state.activeMatchRight = null;
  renderCurrentQuestion();
}

function escapeHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function hasAnySelection(q) {
  const ans = state.userAnswers[q.id];
  if (!ans) return false;
  if (q.type === 'single' || q.type === 'multiple') return ans.length > 0;
  if (q.type === 'matching') return Object.values(ans).some(v => v && v.trim() !== '');
  return false;
}

function handleOptionToggle(qId, optIdx, type) {
  if (state.confirmed[qId]) return;
  if (type === 'single') {
    state.userAnswers[qId] = [optIdx];
  } else {
    const prev = state.userAnswers[qId] || [];
    if (prev.includes(optIdx)) {
      state.userAnswers[qId] = prev.filter(i => i !== optIdx);
    } else {
      state.userAnswers[qId] = [...prev, optIdx];
    }
  }
  renderCurrentQuestion();
}

function isQuestionCorrect(q) {
  const ans = state.userAnswers[q.id];
  if (!ans) return false;

  if (q.type === 'single' || q.type === 'multiple') {
    if (ans.length !== q.correct.length) return false;
    const sortedUser = [...ans].sort((a, b) => a - b);
    const sortedCorr = [...q.correct].sort((a, b) => a - b);
    return sortedUser.every((val, i) => val === sortedCorr[i]);
  }

  if (q.type === 'matching') {
    const leftItems = getMatchingLeftItems(q);
    return leftItems.every((item, idx) => {
      const chosen = ans[idx] || null;
      if (item.expectedRight === null) {
        return chosen === null;
      }
      return chosen === item.expectedRight;
    });
  }
  return false;
}

function confirmAnswer() {
  const q = state.activeQuestions[state.currentIndex];
  if (!hasAnySelection(q)) return;
  state.confirmed[q.id] = true;
  state.activeMatchLeft = null;
  state.activeMatchRight = null;

  const correct = isQuestionCorrect(q);
  recordQuestionOutcome(q.id, correct);

  if (correct && state.settings.autoAdvanceCorrect && state.currentIndex < state.activeQuestions.length - 1) {
    nextQuestion();
  } else {
    renderCurrentQuestion();
  }
}

function renderExplanationBox(q, isConfirmed) {
  const box = document.getElementById('q-explanation-box');
  if (!isConfirmed) {
    box.classList.add('hidden');
    return;
  }

  const correct = isQuestionCorrect(q);
  const chapterLabel = CHAPTER_NAMES[q.chapter] || `Modul ${q.chapter}`;
  box.classList.remove('hidden', 'border-emerald-500/40', 'bg-emerald-500/10', 'border-rose-500/40', 'bg-rose-500/10');

  const header = document.getElementById('q-feedback-header');
  if (correct) {
    box.classList.add('border-emerald-500/40', 'bg-emerald-500/10');
    header.innerHTML = `<span class="text-emerald-500">✓ Správná odpověď!</span>`;
  } else {
    box.classList.add('border-rose-500/40', 'bg-rose-500/10');
    header.innerHTML = `<span class="text-rose-500">✕ Nesprávná odpověď</span>`;
  }

  document.getElementById('q-explanation-lang-badge').textContent = state.settings.explanationLang.toUpperCase();
  document.getElementById('q-explanation-topic').textContent = q.topic ? `${q.topic} • ${chapterLabel}` : chapterLabel;
  document.getElementById('q-explanation-text').textContent = getExplanationText(q);
}

// =========================================================================
// NAVIGACE MEZI OTÁZKAMI A MŘÍŽKA
// =========================================================================
function prevQuestion() {
  if (state.currentIndex > 0) {
    state.currentIndex--;
    state.activeMatchLeft = null;
    state.activeMatchRight = null;
    renderCurrentQuestion();
  }
}

function nextQuestion() {
  if (state.currentIndex < state.activeQuestions.length - 1) {
    state.currentIndex++;
    state.activeMatchLeft = null;
    state.activeMatchRight = null;
    renderCurrentQuestion();
  } else {
    finishQuizPrompt();
  }
}

function jumpToQuestion(idx) {
  state.currentIndex = idx;
  state.activeMatchLeft = null;
  state.activeMatchRight = null;
  renderCurrentQuestion();
}

function renderNavGrid() {
  const grid = document.getElementById('question-nav-grid');
  grid.innerHTML = '';

  let correctCount = 0;
  let wrongCount = 0;
  let draftCount = 0;
  let unansweredCount = 0;

  state.activeQuestions.forEach((q, idx) => {
    const isCurrent = idx === state.currentIndex;
    const isConf = !!state.confirmed[q.id];
    const hasDraft = hasAnySelection(q);

    let btnClass = 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700';

    if (isConf) {
      if (isQuestionCorrect(q)) {
        correctCount++;
        btnClass = 'bg-emerald-500 text-white font-bold';
      } else {
        wrongCount++;
        btnClass = 'bg-rose-500 text-white font-bold';
      }
    } else if (hasDraft) {
      draftCount++;
      btnClass = 'bg-amber-400 text-slate-950 font-bold';
    } else {
      unansweredCount++;
    }

    if (isCurrent) {
      btnClass += ' ring-2 ring-brand-primary ring-offset-2 ring-offset-white dark:ring-offset-slate-900';
    }

    const btn = document.createElement('button');
    btn.textContent = idx + 1;
    btn.title = `Otázka ${idx + 1} (${formatItExamBadge(q)})`;
    btn.className = `h-9 rounded-lg text-xs transition cursor-pointer ${btnClass}`;
    btn.onclick = () => jumpToQuestion(idx);
    grid.appendChild(btn);
  });

  document.getElementById('stat-correct').textContent = correctCount;
  document.getElementById('stat-wrong').textContent = wrongCount;
  document.getElementById('stat-draft').textContent = draftCount;
  document.getElementById('stat-unanswered').textContent = unansweredCount;

  const answeredTotal = correctCount + wrongCount + draftCount;
  document.getElementById('header-progress-text').textContent = `${answeredTotal} / ${state.activeQuestions.length}`;
}

// =========================================================================
// UKONČENÍ A VYHODNOCENÍ TESTU
// =========================================================================
function finishQuizPrompt() {
  const unanswered = state.activeQuestions.filter(q => !hasAnySelection(q)).length;
  const msg = unanswered > 0
    ? `Máte ještě ${unanswered} nezodpovězených otázek. Opravdu chcete test ukončit a vyhodnotit?`
    : 'Všechny otázky jsou zodpovězeny. Přejete si test nyní vyhodnotit?';

  openModal('Ukončit a vyhodnotit test?', msg, () => {
    closeModal();
    evaluateQuiz(false);
  });
}

function evaluateQuiz(timeExpired = false) {
  clearInterval(state.timerInterval);
  state.isFinished = true;
  state.activeMatchLeft = null;
  state.activeMatchRight = null;
  state.elapsedSeconds = Math.floor((Date.now() - state.startTime) / 1000);

  let correctTotal = 0;
  const chapterStats = {};

  state.activeQuestions.forEach(q => {
    state.confirmed[q.id] = true;
    const isCorr = isQuestionCorrect(q);
    recordQuestionOutcome(q.id, isCorr);

    if (!chapterStats[q.chapter]) {
      chapterStats[q.chapter] = { total: 0, correct: 0 };
    }
    chapterStats[q.chapter].total++;

    if (isCorr) {
      correctTotal++;
      chapterStats[q.chapter].correct++;
    }
  });

  const totalQ = state.activeQuestions.length;
  const pct = totalQ > 0 ? Math.round((correctTotal / totalQ) * 100) : 0;
  const passed = pct >= APP_CONFIG.passThreshold;

  document.getElementById('view-quiz').classList.add('hidden');
  document.getElementById('header-exam-controls').classList.add('hidden');
  document.getElementById('view-results').classList.remove('hidden');

  const statusBadge = document.getElementById('result-status-badge');
  statusBadge.className = `inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold ${
    passed
      ? 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/30'
      : 'bg-rose-500/15 text-rose-500 border border-rose-500/30'
  }`;
  statusBadge.textContent = passed
    ? `✓ ÚSPĚŠNĚ SLOŽENO (≥ ${APP_CONFIG.passThreshold} %)`
    : `✕ NESLOŽENO (Minimum je ${APP_CONFIG.passThreshold} %)`;

  document.getElementById('result-subtitle').textContent = timeExpired
    ? `Časový limit vypršel! Režim: ${state.modeTitle}`
    : `Režim: ${state.modeTitle}`;

  document.getElementById('res-percentage').textContent = `${pct} %`;
  document.getElementById('res-correct').textContent = correctTotal;
  document.getElementById('res-wrong').textContent = totalQ - correctTotal;

  const mins = Math.floor(state.elapsedSeconds / 60);
  const secs = state.elapsedSeconds % 60;
  document.getElementById('res-time').textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  const breakdownEl = document.getElementById('res-topics-breakdown');
  breakdownEl.innerHTML = '';

  Object.keys(chapterStats).map(Number).sort((a, b) => a - b).forEach(ch => {
    const st = chapterStats[ch];
    const chPct = Math.round((st.correct / st.total) * 100);
    const barColor = chPct >= APP_CONFIG.passThreshold ? 'bg-emerald-500' : (chPct >= 50 ? 'bg-amber-500' : 'bg-rose-500');
    const chapterLabel = CHAPTER_NAMES[ch] || `Modul ${ch}`;

    const item = document.createElement('div');
    item.className = 'space-y-1.5';
    item.innerHTML = `
      <div class="flex items-center justify-between text-xs sm:text-sm">
        <span class="font-medium">${escapeHtml(chapterLabel)}</span>
        <span class="font-bold">${st.correct} / ${st.total} (${chPct} %)</span>
      </div>
      <div class="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <div class="h-full ${barColor} rounded-full transition-all duration-500" style="width: ${chPct}%"></div>
      </div>
    `;
    breakdownEl.appendChild(item);
  });
}

function reviewExam() {
  document.getElementById('view-results').classList.add('hidden');
  document.getElementById('view-quiz').classList.remove('hidden');
  state.currentIndex = 0;
  renderCurrentQuestion();
}

function retryCurrentMode() {
  if (state.mode === 'all') {
    startAllQuestionsMode();
  } else if (state.mode === 'mock') {
    startMockExamMode();
  } else if (state.mode === 'mistakes') {
    startMistakesMode();
  } else if (state.mode === 'flagged') {
    startFlaggedMode();
  } else if (state.mode === 'chapter' && Array.isArray(state.retryChapters)) {
    const pool = getPoolQuestions().filter(q => state.retryChapters.includes(q.chapter));
    launchQuiz('chapter', state.modeTitle, prepareTestQuestions(pool), false);
  } else {
    const ids = new Set(state.activeQuestions.map(q => q.id));
    const pool = getPoolQuestions().filter(q => ids.has(q.id));
    launchQuiz('chapter', state.modeTitle, prepareTestQuestions(pool), false);
  }
}

// =========================================================================
// LIGHTBOX PRO OBRÁZKY, NÁVRAT DOMŮ, MODÁLNÍ OKNO A PŘEPÍNÁNÍ MOTIVU
// =========================================================================
function attachLightboxListeners(container) {
  if (!container) return;
  container.querySelectorAll('img').forEach(img => {
    img.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openImageLightbox(img.src, img.alt);
    });
  });
}

function openImageLightbox(src, altText = 'Zvětšená příloha') {
  const modal = document.getElementById('image-lightbox');
  const img = document.getElementById('lightbox-img');
  img.src = src;
  img.alt = altText;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeImageLightbox() {
  const modal = document.getElementById('image-lightbox');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function confirmReturnHome() {
  const quizVisible = !document.getElementById('view-quiz').classList.contains('hidden');
  if (quizVisible && !state.isFinished) {
    openModal(
      'Návrat do hlavního menu',
      'Opravdu chcete opustit rozpracovaný test? Vaše dosavadní nepotvrzené odpovědi v tomto běhu nebudou vyhodnoceny.',
      () => {
        closeModal();
        goHome();
      }
    );
  } else {
    goHome();
  }
}

function goHome() {
  clearInterval(state.timerInterval);
  document.body.classList.remove('mobile-search-focused');
  const container = document.getElementById('study-search-bar-container');
  if (container) container.style.top = '';
  setStudyFormIsolation(false);
  setStudyHeaderCollapsed(false);
  restoreStudySearchBarOpacity();
  document.getElementById('study-explanation-toggle-wrapper')?.classList.add('hidden');
  document.getElementById('view-quiz').classList.add('hidden');
  document.getElementById('view-results').classList.add('hidden');
  document.getElementById('view-study-sheet').classList.add('hidden');
  document.getElementById('header-exam-controls').classList.add('hidden');
  document.getElementById('btn-home-top').classList.add('hidden');
  document.getElementById('view-home').classList.remove('hidden');

  // Pokud jsme se vrátili z vyhledávání (Taháku), obnovíme sadu zvolenou předtím v menu
  if (state.previousDatasetBeforeStudy) {
    state.baseDataset = state.previousDatasetBeforeStudy.baseDataset;
    state.includeLegacy = state.previousDatasetBeforeStudy.includeLegacy;
    state.previousDatasetBeforeStudy = null;
    state.selectedChapters.clear();
    document.getElementById('btn-start-selected-chapters').classList.add('hidden');
    updateDatasetUI();
  }

  state.mode = null;
  updateHeaderOffsetVar();
  updateHomeProgressSummary();
  renderChaptersGrid();
}

function openModal(title, body, onConfirm) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').textContent = body;
  const confirmBtn = document.getElementById('modal-confirm');
  confirmBtn.onclick = onConfirm;
  const modal = document.getElementById('custom-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeModal() {
  const modal = document.getElementById('custom-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  try {
    localStorage.setItem(APP_CONFIG.themeStorageKey, isDark ? 'true' : 'false');
  } catch (_) {}

  const quizVisible = !document.getElementById('view-quiz').classList.contains('hidden');
  if (quizVisible && state.activeQuestions[state.currentIndex]?.type === 'matching') {
    const q = state.activeQuestions[state.currentIndex];
    drawMatchingLines(q, !!state.confirmed[q.id]);
  }
}

window.addEventListener('resize', () => {
  updateHeaderOffsetVar();
  syncStudySearchBarViewport();
  const quizVisible = !document.getElementById('view-quiz').classList.contains('hidden');
  if (quizVisible && state.activeQuestions[state.currentIndex]?.type === 'matching') {
    const q = state.activeQuestions[state.currentIndex];
    drawMatchingLines(q, !!state.confirmed[q.id]);
  }
});

window.addEventListener('DOMContentLoaded', init);

document.addEventListener('keydown', (e) => {
  const lightboxVisible = !document.getElementById('image-lightbox').classList.contains('hidden');
  const modalVisible = !document.getElementById('custom-modal').classList.contains('hidden');

  if (e.key === 'Escape') {
    if (lightboxVisible) closeImageLightbox();
    if (modalVisible) closeModal();
    closePopovers();
    return;
  }

  const quizVisible = !document.getElementById('view-quiz').classList.contains('hidden');
  const tag = document.activeElement?.tagName;

  if (!quizVisible || modalVisible || lightboxVisible) return;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

  if (e.code === 'Space' || e.key === ' ') {
    const btnConfirm = document.getElementById('btn-confirm');
    if (btnConfirm && !btnConfirm.disabled) {
      e.preventDefault();
      btnConfirm.click();
    }
  } else if (e.key === 'ArrowLeft') {
    const btnPrev = document.getElementById('btn-prev');
    if (btnPrev && !btnPrev.disabled) {
      e.preventDefault();
      btnPrev.click();
    }
  } else if (e.key === 'ArrowRight') {
    const btnNext = document.getElementById('btn-next');
    if (btnNext && !btnNext.disabled) {
      e.preventDefault();
      btnNext.click();
    }
  }
});