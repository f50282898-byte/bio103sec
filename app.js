(function (root) {
  "use strict";

  var STORAGE_KEY = "hss103bt_master_bank_v1";
  var CHAPTER_ORDER = [10, 12, 13, 14];
  var DEFAULT_CHAPTER_TOTALS = { 10: 90, 12: 85, 13: 85, 14: 80 };
  var MOCK_BLUEPRINT_DIST = { 10: 9, 12: 7, 13: 7, 14: 7 };
  var MOCK_DURATION_SECONDS = 40 * 60;

  /* --------------------------------------------------------------------------
   * Pure Utility & Engine Functions (Node-testable, DOM-independent)
   * ----------------------------------------------------------------------- */

  function createDefaultState() {
    return {
      version: 1,
      masteredIds: [],
      mistakesIds: [],
      mockBestScores: { "1": null, "2": null, "3": null },
      mockAttempts: { "1": null, "2": null, "3": null }
    };
  }

  function buildQuestionIndex(bank) {
    var byId = Object.create(null);
    if (!Array.isArray(bank)) return byId;
    for (var i = 0; i < bank.length; i++) {
      var q = bank[i];
      if (q && typeof q.id === "string") {
        byId[q.id] = q;
      }
    }
    return byId;
  }

  function uniqueValidIds(arr, byId) {
    var seen = Object.create(null);
    var out = [];
    if (!Array.isArray(arr)) return out;
    for (var i = 0; i < arr.length; i++) {
      var id = arr[i];
      if (typeof id === "string" && byId[id] && !seen[id]) {
        seen[id] = true;
        out.push(id);
      }
    }
    return out;
  }

  function sanitizeMockAttempt(rawAttempt, expectedExamId, byId) {
    if (!rawAttempt || typeof rawAttempt !== "object" || Array.isArray(rawAttempt)) {
      return null;
    }
    if (!Array.isArray(rawAttempt.entries) || rawAttempt.entries.length === 0) {
      return null;
    }

    var cleanEntries = [];
    var recomputedScore = 0;
    var chapterBreakdown = {
      "10": { score: 0, total: 0 },
      "12": { score: 0, total: 0 },
      "13": { score: 0, total: 0 },
      "14": { score: 0, total: 0 }
    };

    for (var i = 0; i < rawAttempt.entries.length; i++) {
      var e = rawAttempt.entries[i];
      if (!e || typeof e !== "object") return null;
      var q = typeof e.questionId === "string" ? byId[e.questionId] : null;
      if (!q) return null;

      var opts = Array.isArray(e.options) && e.options.length === 4
        ? e.options.map(function (x) { return String(x); })
        : q.options.slice();
      var chosenText = typeof e.chosenText === "string" ? e.chosenText : null;
      var isCorrect = chosenText !== null && chosenText === q.correctAnswerText;
      if (isCorrect) recomputedScore += 1;

      var chKey = String(q.chapter);
      if (chapterBreakdown[chKey]) {
        chapterBreakdown[chKey].total += 1;
        if (isCorrect) chapterBreakdown[chKey].score += 1;
      }

      cleanEntries.push({
        questionId: q.id,
        options: opts,
        chosenText: chosenText,
        correctAnswerText: q.correctAnswerText,
        isCorrect: isCorrect
      });
    }

    var elapsed = typeof rawAttempt.elapsedSeconds === "number" && isFinite(rawAttempt.elapsedSeconds) && rawAttempt.elapsedSeconds >= 0
      ? Math.round(rawAttempt.elapsedSeconds)
      : 0;

    return {
      examId: expectedExamId,
      score: recomputedScore,
      total: cleanEntries.length,
      elapsedSeconds: elapsed,
      submittedAt: typeof rawAttempt.submittedAt === "string" ? rawAttempt.submittedAt : "",
      chapterBreakdown: chapterBreakdown,
      entries: cleanEntries
    };
  }

  function sanitizeState(raw, bank) {
    var clean = createDefaultState();
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      return clean;
    }

    var byId = buildQuestionIndex(bank);
    var validMistakes = uniqueValidIds(raw.mistakesIds, byId);
    var mistakeSet = Object.create(null);
    for (var m = 0; m < validMistakes.length; m++) {
      mistakeSet[validMistakes[m]] = true;
    }

    var validMasteredRaw = uniqueValidIds(raw.masteredIds, byId);
    var validMastered = [];
    for (var k = 0; k < validMasteredRaw.length; k++) {
      if (!mistakeSet[validMasteredRaw[k]]) {
        validMastered.push(validMasteredRaw[k]);
      }
    }

    clean.mistakesIds = validMistakes;
    clean.masteredIds = validMastered;

    var examKeys = ["1", "2", "3"];
    for (var idx = 0; idx < examKeys.length; idx++) {
      var key = examKeys[idx];
      var scoreVal = raw.mockBestScores && Object.prototype.hasOwnProperty.call(raw.mockBestScores, key)
        ? raw.mockBestScores[key]
        : null;
      if (typeof scoreVal === "number" && isFinite(scoreVal)) {
        var clamped = Math.round(scoreVal);
        if (clamped < 0) clamped = 0;
        if (clamped > 30) clamped = 30;
        clean.mockBestScores[key] = clamped;
      } else {
        clean.mockBestScores[key] = null;
      }

      var rawAttempt = raw.mockAttempts && Object.prototype.hasOwnProperty.call(raw.mockAttempts, key)
        ? raw.mockAttempts[key]
        : null;
      clean.mockAttempts[key] = sanitizeMockAttempt(rawAttempt, Number(key), byId);
    }

    return clean;
  }

  function fisherYatesShuffle(arr, rng) {
    var rand = typeof rng === "function" ? rng : Math.random;
    var copy = Array.isArray(arr) ? arr.slice() : [];
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function prepareShuffledOptions(q, rng) {
    var shuffled = fisherYatesShuffle(q.options, rng);
    return shuffled.map(function (text) {
      return {
        text: text,
        isCorrect: text === q.correctAnswerText
      };
    });
  }

  function gradeOption(q, chosenText) {
    if (!q || typeof chosenText !== "string") return false;
    return chosenText === q.correctAnswerText;
  }

  function recordQuestionOutcome(state, questionId, isCorrect) {
    var nextMastered = state.masteredIds.filter(function (id) { return id !== questionId; });
    var nextMistakes = state.mistakesIds.filter(function (id) { return id !== questionId; });
    if (isCorrect) {
      nextMastered.push(questionId);
    } else {
      nextMistakes.push(questionId);
    }
    return {
      version: 1,
      masteredIds: nextMastered,
      mistakesIds: nextMistakes,
      mockBestScores: {
        "1": state.mockBestScores["1"],
        "2": state.mockBestScores["2"],
        "3": state.mockBestScores["3"]
      },
      mockAttempts: {
        "1": state.mockAttempts["1"],
        "2": state.mockAttempts["2"],
        "3": state.mockAttempts["3"]
      }
    };
  }

  function applyPracticeAnswer(state, questionId, isCorrect) {
    return recordQuestionOutcome(state, questionId, isCorrect);
  }

  function applyMistakeDrillAnswer(state, questionId, isCorrect) {
    return recordQuestionOutcome(state, questionId, isCorrect);
  }

  function computeReadiness(state, bank, meta) {
    var safeBank = Array.isArray(bank) ? bank : [];
    var totalBankQuestions = (meta && typeof meta.totalQuestions === "number" && meta.totalQuestions > 0)
      ? meta.totalQuestions
      : (safeBank.length > 0 ? safeBank.length : 340);

    var byId = buildQuestionIndex(safeBank);
    var masteredSet = Object.create(null);
    var mistakeSet = Object.create(null);
    for (var i = 0; i < state.masteredIds.length; i++) {
      masteredSet[state.masteredIds[i]] = true;
    }
    for (var j = 0; j < state.mistakesIds.length; j++) {
      mistakeSet[state.mistakesIds[j]] = true;
    }

    var masteredCount = state.masteredIds.length;
    var mistakesCount = state.mistakesIds.length;
    var attemptedCount = masteredCount + mistakesCount;

    var coverageWeight = (masteredCount / totalBankQuestions) * 70;
    var clearanceWeight = attemptedCount === 0 ? 0 : (masteredCount / attemptedCount) * 20;

    var s1 = state.mockBestScores["1"] !== null ? state.mockBestScores["1"] : 0;
    var s2 = state.mockBestScores["2"] !== null ? state.mockBestScores["2"] : 0;
    var s3 = state.mockBestScores["3"] !== null ? state.mockBestScores["3"] : 0;
    var avgScore = (s1 + s2 + s3) / 3;
    var avgRatio = (s1 / 30 + s2 / 30 + s3 / 30) / 3;
    var allCompleted = state.mockBestScores["1"] !== null &&
      state.mockBestScores["2"] !== null &&
      state.mockBestScores["3"] !== null;

    var mockWeight = (allCompleted && avgRatio >= 0.97) ? 10.0 : avgRatio * 10.0;
    var total = Math.min(100, coverageWeight + clearanceWeight + mockWeight);
    var projectedScore = (total / 100) * 30;

    var chapterStats = {};
    for (var c = 0; c < CHAPTER_ORDER.length; c++) {
      var ch = CHAPTER_ORDER[c];
      var expectedTotal = (meta && meta.chapterTotals && meta.chapterTotals[ch]) || DEFAULT_CHAPTER_TOTALS[ch];
      chapterStats[ch] = {
        chapter: ch,
        total: 0,
        expectedTotal: expectedTotal,
        mastered: 0,
        mistakes: 0,
        remaining: 0,
        masteryPercent: 0
      };
    }

    for (var qIdx = 0; qIdx < safeBank.length; qIdx++) {
      var q = safeBank[qIdx];
      var bucket = chapterStats[q.chapter];
      if (!bucket) continue;
      bucket.total += 1;
      if (masteredSet[q.id]) {
        bucket.mastered += 1;
      } else if (mistakeSet[q.id]) {
        bucket.mistakes += 1;
      }
    }

    var chapters = [];
    for (var c2 = 0; c2 < CHAPTER_ORDER.length; c2++) {
      var ch2 = CHAPTER_ORDER[c2];
      var st = chapterStats[ch2];
      var effectiveTotal = st.total > 0 ? st.total : st.expectedTotal;
      st.total = effectiveTotal;
      st.remaining = Math.max(0, effectiveTotal - st.mastered);
      st.masteryPercent = effectiveTotal > 0 ? (st.mastered / effectiveTotal) * 100 : 0;
      chapters.push(st);
    }

    var unmasteredTotal = Math.max(0, totalBankQuestions - masteredCount);
    var incompleteMocks = [];
    if (state.mockBestScores["1"] === null) incompleteMocks.push("Exam 1");
    else if (state.mockBestScores["1"] < 29) incompleteMocks.push("Exam 1 (improve " + state.mockBestScores["1"] + "/30)");
    if (state.mockBestScores["2"] === null) incompleteMocks.push("Exam 2");
    else if (state.mockBestScores["2"] < 29) incompleteMocks.push("Exam 2 (improve " + state.mockBestScores["2"] + "/30)");
    if (state.mockBestScores["3"] === null) incompleteMocks.push("Exam 3");
    else if (state.mockBestScores["3"] < 29) incompleteMocks.push("Exam 3 (improve " + state.mockBestScores["3"] + "/30)");

    var remainingParts = [];
    if (unmasteredTotal > 0) {
      remainingParts.push("Master " + unmasteredTotal + " more question" + (unmasteredTotal === 1 ? "" : "s"));
    }
    if (mistakesCount > 0) {
      remainingParts.push("clear " + mistakesCount + " unresolved mistake" + (mistakesCount === 1 ? "" : "s"));
    }
    if (!allCompleted || avgRatio < 0.97) {
      if (incompleteMocks.length > 0) {
        remainingParts.push("reach >=97% average (>=29/30) across all 3 Mock Exams (" + incompleteMocks.join(", ") + ")");
      } else {
        remainingParts.push("reach >=97% average across all 3 Mock Exams (currently 29/30 average; raise at least one mock to 30/30)");
      }
    }
    var remainingSummary = remainingParts.length === 0
      ? "100% (30/30) Mastery Achieved: All 340 questions mastered, 0 unresolved mistakes, and Mock Exam proof complete."
      : "What Remains for 100% (30/30): " + remainingParts.join("; ") + ".";

    return {
      total: total,
      projectedScore: projectedScore,
      coverageWeight: coverageWeight,
      clearanceWeight: clearanceWeight,
      mockWeight: mockWeight,
      masteredCount: masteredCount,
      mistakesCount: mistakesCount,
      attemptedCount: attemptedCount,
      totalQuestions: totalBankQuestions,
      avgMockScore: avgScore,
      allMocksCompleted: allCompleted,
      chapters: chapters,
      remainingSummary: remainingSummary,
      byIdKnownCount: Object.keys(byId).length
    };
  }

  function filterPracticeQuestions(bank, filters, state) {
    var safeBank = Array.isArray(bank) ? bank : [];
    var f = filters || {};
    var chapter = f.chapter || "all";
    var type = f.type || "all";
    var unattemptedOnly = Boolean(f.unattemptedOnly);

    var attemptedSet = Object.create(null);
    if (unattemptedOnly && state) {
      for (var i = 0; i < state.masteredIds.length; i++) attemptedSet[state.masteredIds[i]] = true;
      for (var j = 0; j < state.mistakesIds.length; j++) attemptedSet[state.mistakesIds[j]] = true;
    }

    return safeBank.filter(function (q) {
      if (chapter !== "all" && String(q.chapter) !== String(chapter)) {
        return false;
      }
      if (type === "past_exam" && q.isPastExam !== true) {
        return false;
      } else if (type === "figure" && q.category !== "figure") {
        return false;
      } else if (type === "calculation" && q.category !== "calculation") {
        return false;
      } else if (type === "conceptual_trap" && q.category !== "conceptual_trap") {
        return false;
      }
      if (unattemptedOnly && attemptedSet[q.id]) {
        return false;
      }
      return true;
    });
  }

  function getMockExamQuestions(examId, bank, meta) {
    var numericId = Number(examId);
    var safeBank = Array.isArray(bank) ? bank : [];
    var byId = buildQuestionIndex(safeBank);
    var idList = meta && meta.mockExams && Array.isArray(meta.mockExams[numericId])
      ? meta.mockExams[numericId]
      : null;

    if (idList && idList.length > 0) {
      var list = [];
      for (var i = 0; i < idList.length; i++) {
        if (byId[idList[i]]) list.push(byId[idList[i]]);
      }
      return list;
    }

    return safeBank.filter(function (q) {
      return q.mockExam === numericId;
    });
  }

  function gradeMockExam(state, examId, sessionEntries, elapsedSeconds, bank, meta) {
    var numericId = Number(examId);
    var key = String(numericId);
    var byId = buildQuestionIndex(bank);

    var chapterBreakdown = {
      "10": { score: 0, total: MOCK_BLUEPRINT_DIST[10] },
      "12": { score: 0, total: MOCK_BLUEPRINT_DIST[12] },
      "13": { score: 0, total: MOCK_BLUEPRINT_DIST[13] },
      "14": { score: 0, total: MOCK_BLUEPRINT_DIST[14] }
    };

    // Reset totals from actual entries in case custom/partial test arrays are passed
    var actualTotals = { "10": 0, "12": 0, "13": 0, "14": 0 };
    var nextState = state;
    var score = 0;
    var gradedEntries = [];

    for (var i = 0; i < sessionEntries.length; i++) {
      var entry = sessionEntries[i];
      var q = byId[entry.questionId];
      if (!q) continue;
      var chosenText = typeof entry.chosenText === "string" ? entry.chosenText : null;
      var isCorrect = gradeOption(q, chosenText);
      if (isCorrect) score += 1;

      var chKey = String(q.chapter);
      if (actualTotals[chKey] !== undefined) {
        actualTotals[chKey] += 1;
        if (isCorrect) {
          chapterBreakdown[chKey].score += 1;
        }
      }

      nextState = recordQuestionOutcome(nextState, q.id, isCorrect);

      gradedEntries.push({
        questionId: q.id,
        options: Array.isArray(entry.options) ? entry.options.slice() : q.options.slice(),
        chosenText: chosenText,
        correctAnswerText: q.correctAnswerText,
        isCorrect: isCorrect
      });
    }

    for (var c = 0; c < CHAPTER_ORDER.length; c++) {
      var ck = String(CHAPTER_ORDER[c]);
      if (actualTotals[ck] > 0) {
        chapterBreakdown[ck].total = actualTotals[ck];
      }
    }

    var prevBest = nextState.mockBestScores[key];
    var newBest = prevBest === null ? score : Math.max(prevBest, score);
    nextState.mockBestScores[key] = newBest;

    var attempt = {
      examId: numericId,
      score: score,
      total: gradedEntries.length,
      elapsedSeconds: typeof elapsedSeconds === "number" && elapsedSeconds >= 0 ? Math.round(elapsedSeconds) : 0,
      submittedAt: new Date().toISOString(),
      chapterBreakdown: chapterBreakdown,
      entries: gradedEntries
    };
    nextState.mockAttempts[key] = attempt;

    return {
      state: nextState,
      attempt: attempt,
      metaUsed: Boolean(meta)
    };
  }

  function createMistakesDrillQueue(state, bank, chapterFilter, rng) {
    var byId = buildQuestionIndex(bank);
    var chFilter = chapterFilter || "all";
    var matching = [];
    for (var i = 0; i < state.mistakesIds.length; i++) {
      var q = byId[state.mistakesIds[i]];
      if (!q) continue;
      if (chFilter !== "all" && String(q.chapter) !== String(chFilter)) continue;
      matching.push(q);
    }
    return fisherYatesShuffle(matching, rng);
  }

  function exportProgressPayload(state) {
    return {
      app: "HSS103BT_Master_Bank",
      version: 1,
      exportedAt: new Date().toISOString(),
      masteredIds: state.masteredIds.slice(),
      mistakesIds: state.mistakesIds.slice(),
      mockBestScores: {
        "1": state.mockBestScores["1"],
        "2": state.mockBestScores["2"],
        "3": state.mockBestScores["3"]
      },
      mockAttempts: {
        "1": state.mockAttempts["1"],
        "2": state.mockAttempts["2"],
        "3": state.mockAttempts["3"]
      }
    };
  }

  function importProgressJson(jsonText, bank) {
    if (typeof jsonText !== "string" || !jsonText.trim()) {
      return { ok: false, error: "Import failed: The selected file is empty." };
    }
    var parsed;
    try {
      parsed = JSON.parse(jsonText);
    } catch (err) {
      return { ok: false, error: "Import failed: Invalid JSON syntax (" + err.message + ")." };
    }
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { ok: false, error: "Import failed: JSON root must be an object." };
    }
    var hasExpectedFields =
      Array.isArray(parsed.masteredIds) ||
      Array.isArray(parsed.mistakesIds) ||
      (parsed.mockBestScores && typeof parsed.mockBestScores === "object");

    if (!hasExpectedFields) {
      return {
        ok: false,
        error: "Import failed: File does not contain valid HSS103BT progress fields (masteredIds, mistakesIds, or mockBestScores)."
      };
    }

    var sanitized = sanitizeState(parsed, bank);
    return { ok: true, state: sanitized };
  }

  /* --------------------------------------------------------------------------
   * Storage Wrapper (Safe against restricted file:// or private browsing modes)
   * ----------------------------------------------------------------------- */

  function readStorage(bank) {
    try {
      if (typeof localStorage === "undefined") {
        return { state: createDefaultState(), warning: "Browser localStorage is unavailable; progress is held in memory for this session." };
      }
      var rawText = localStorage.getItem(STORAGE_KEY);
      if (!rawText) {
        return { state: createDefaultState(), warning: null };
      }
      var parsed = JSON.parse(rawText);
      return { state: sanitizeState(parsed, bank), warning: null };
    } catch (err) {
      return {
        state: createDefaultState(),
        warning: "Could not read localStorage (" + err.message + "). Running in session-only mode."
      };
    }
  }

  function writeStorage(state) {
    try {
      if (typeof localStorage === "undefined") {
        return { ok: false, error: "localStorage is unavailable." };
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return { ok: true, error: null };
    } catch (err) {
      return { ok: false, error: "Could not save progress to localStorage (" + err.message + ")." };
    }
  }

  function removeStorage() {
    try {
      if (typeof localStorage === "undefined") {
        return { ok: false, error: "localStorage is unavailable." };
      }
      localStorage.removeItem(STORAGE_KEY);
      return { ok: true, error: null };
    } catch (err) {
      return { ok: false, error: "Could not clear localStorage (" + err.message + ")." };
    }
  }

  /* --------------------------------------------------------------------------
   * Formatting Helpers
   * ----------------------------------------------------------------------- */

  function formatTimer(totalSeconds) {
    var sec = Math.max(0, Math.floor(totalSeconds));
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return (m < 10 ? "0" + m : String(m)) + ":" + (s < 10 ? "0" + s : String(s));
  }

  function formatDurationWords(totalSeconds) {
    var sec = Math.max(0, Math.floor(totalSeconds));
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return m + "m " + (s < 10 ? "0" + s : s) + "s";
  }

  function formatCategoryLabel(category) {
    if (category === "past_exam") return "Past Exam";
    if (category === "figure") return "Real Figure";
    if (category === "calculation") return "Calculation / Genetics";
    if (category === "conceptual_trap") return "Conceptual / Trap";
    return String(category || "");
  }

  function formatDateStamp() {
    var d = new Date();
    var yyyy = d.getFullYear();
    var mm = String(d.getMonth() + 1).padStart(2, "0");
    var dd = String(d.getDate()).padStart(2, "0");
    return yyyy + "-" + mm + "-" + dd;
  }

  /* --------------------------------------------------------------------------
   * Interactive Browser Controller
   * ----------------------------------------------------------------------- */

  var runtime = {
    bank: [],
    meta: null,
    byId: Object.create(null),
    state: createDefaultState(),
    activeMode: "practice",
    pendingModeSwitch: null,

    practice: {
      chapter: "all",
      type: "all",
      unattemptedOnly: false,
      queue: [],
      index: 0,
      answers: Object.create(null)
    },

    mock: {
      session: null,      // active unsubmitted exam session
      timerId: null,
      reviewExamId: null,
      reviewFilter: "all" // "all" | "wrong"
    },

    mistakes: {
      chapter: "all",
      queue: [],
      index: 0,
      answers: Object.create(null)
    }
  };

  function el(id) {
    return document.getElementById(id);
  }

  function clearNode(node) {
    if (!node) return;
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function showStorageWarning(msg) {
    var banner = el("storage-warning-banner");
    if (!banner) return;
    if (!msg) {
      banner.textContent = "";
      banner.classList.add("hidden");
    } else {
      banner.textContent = msg;
      banner.classList.remove("hidden");
    }
  }

  function persistCurrentState() {
    var res = writeStorage(runtime.state);
    if (!res.ok) {
      showStorageWarning(res.error);
    }
  }

  function buildMetaTags(container, q) {
    clearNode(container);

    var tagCh = document.createElement("span");
    tagCh.className = "meta-tag meta-tag-navy";
    tagCh.textContent = "Ch " + q.chapter + " (" + q.concept + ")";
    container.appendChild(tagCh);

    var tagCat = document.createElement("span");
    tagCat.className = "meta-tag";
    tagCat.textContent = formatCategoryLabel(q.category);
    container.appendChild(tagCat);

    if (q.isPastExam) {
      var tagPast = document.createElement("span");
      tagPast.className = "meta-tag meta-tag-past";
      tagPast.textContent = "Past JUST Exam";
      container.appendChild(tagPast);
    }

    var tagId = document.createElement("span");
    tagId.className = "meta-tag";
    tagId.textContent = "ID: " + q.id;
    container.appendChild(tagId);
  }

  function renderFigureBox(container, q) {
    clearNode(container);
    if (!q.imagePath) {
      container.classList.add("hidden");
      return;
    }

    container.classList.remove("hidden");
    var captionText = q.figureRef ? ("Figure Ref: " + q.figureRef) : "Course Figure";

    var img = document.createElement("img");
    img.className = "figure-img";
    img.src = q.imagePath;
    img.alt = captionText;
    img.addEventListener("click", function () {
      openLightbox(q.imagePath, captionText);
    });
    container.appendChild(img);

    var capRow = document.createElement("div");
    capRow.className = "figure-caption-row";

    var capSpan = document.createElement("span");
    capSpan.textContent = captionText;
    capRow.appendChild(capSpan);

    var zoomHint = document.createElement("span");
    zoomHint.textContent = "Click image to enlarge";
    capRow.appendChild(zoomHint);

    container.appendChild(capRow);
  }

  function renderFeedbackPanel(panel, q, chosenText, isCorrect) {
    clearNode(panel);
    panel.classList.remove("hidden", "feedback-correct", "feedback-wrong");
    panel.classList.add(isCorrect ? "feedback-correct" : "feedback-wrong");

    var statusHeading = document.createElement("p");
    statusHeading.className = "feedback-status-heading";
    statusHeading.textContent = isCorrect ? "إجابة صحيحة (Correct)" : "إجابة خاطئة (Incorrect)";
    panel.appendChild(statusHeading);

    var rationale = document.createElement("p");
    rationale.className = "feedback-rationale-row";
    if (isCorrect) {
      rationale.textContent = "اختيارك «" + chosenText + "» هو الخيار الصحيح.";
    } else if (chosenText === null) {
      rationale.textContent = "لم تقم باختيار إجابة (Unanswered). الإجابة الصحيحة هي: «" + q.correctAnswerText + "».";
    } else {
      rationale.textContent = "خيارك «" + chosenText + "» غير صحيح، بينما الخيار الصحيح هو: «" + q.correctAnswerText + "».";
    }
    panel.appendChild(rationale);

    var expBody = document.createElement("p");
    expBody.className = "feedback-explanation-body";
    expBody.textContent = q.explanation || "";
    panel.appendChild(expBody);

    var shortcutBox = document.createElement("div");
    shortcutBox.className = "shortcut-callout";

    var shortcutTitle = document.createElement("span");
    shortcutTitle.className = "shortcut-label";
    shortcutTitle.textContent = "<15-Second Exam Shortcut>";
    shortcutBox.appendChild(shortcutTitle);

    var shortcutText = document.createElement("span");
    shortcutText.textContent = q.shortcut || "";
    shortcutBox.appendChild(shortcutText);

    panel.appendChild(shortcutBox);
  }

  /* --------------------------------------------------------------------------
   * Lightbox Modal
   * ----------------------------------------------------------------------- */

  function openLightbox(src, caption) {
    var modal = el("lightbox-modal");
    var img = el("lightbox-img");
    var cap = el("lightbox-caption");
    if (!modal || !img || !cap) return;
    img.src = src;
    img.alt = caption || "Full resolution figure";
    cap.textContent = caption || "Figure Preview";
    modal.classList.remove("hidden");
  }

  function closeLightbox() {
    var modal = el("lightbox-modal");
    var img = el("lightbox-img");
    if (!modal) return;
    modal.classList.add("hidden");
    if (img) img.src = "";
  }

  /* --------------------------------------------------------------------------
   * Readiness Strip & Breakdown Table Rendering
   * ----------------------------------------------------------------------- */

  function renderReadinessStrip() {
    var stats = computeReadiness(runtime.state, runtime.bank, runtime.meta);

    el("readiness-percent").textContent = stats.total.toFixed(1) + "%";
    el("readiness-projected").textContent = "(Projected: " + stats.projectedScore.toFixed(1) + " / 30)";
    el("readiness-meter-fill").style.width = stats.total.toFixed(1) + "%";

    el("top-mistakes-count").textContent = String(stats.mistakesCount);
    el("nav-mistakes-count").textContent = String(stats.mistakesCount);

    el("weight-coverage-val").textContent = stats.coverageWeight.toFixed(1) + " / 70.0";
    el("weight-coverage-sub").textContent = stats.masteredCount + " of " + stats.totalQuestions + " mastered";

    el("weight-clearance-val").textContent = stats.clearanceWeight.toFixed(1) + " / 20.0";
    el("weight-clearance-sub").textContent = stats.mistakesCount + " unresolved mistake" + (stats.mistakesCount === 1 ? "" : "s");

    el("weight-mock-val").textContent = stats.mockWeight.toFixed(1) + " / 10.0";
    el("weight-mock-sub").textContent = "Mocks best avg: " + stats.avgMockScore.toFixed(1) + " / 30";

    var tbody = el("readiness-chapter-tbody");
    clearNode(tbody);

    var totalMistakes = 0;
    var totalRemaining = 0;

    for (var i = 0; i < stats.chapters.length; i++) {
      var ch = stats.chapters[i];
      totalMistakes += ch.mistakes;
      totalRemaining += ch.remaining;

      var tr = document.createElement("tr");
      var cells = [
        "Chapter " + ch.chapter,
        String(ch.total),
        String(ch.mastered),
        String(ch.mistakes),
        String(ch.remaining),
        ch.masteryPercent.toFixed(1) + "%"
      ];
      for (var c = 0; c < cells.length; c++) {
        var td = document.createElement("td");
        td.textContent = cells[c];
        tr.appendChild(td);
      }
      tbody.appendChild(tr);
    }

    var totalRow = document.createElement("tr");
    totalRow.className = "table-total-row";
    var totalPct = stats.totalQuestions > 0 ? (stats.masteredCount / stats.totalQuestions) * 100 : 0;
    var totalCells = [
      "Total",
      String(stats.totalQuestions),
      String(stats.masteredCount),
      String(totalMistakes),
      String(totalRemaining),
      totalPct.toFixed(1) + "%"
    ];
    for (var t = 0; t < totalCells.length; t++) {
      var ttd = document.createElement("td");
      ttd.textContent = totalCells[t];
      totalRow.appendChild(ttd);
    }
    tbody.appendChild(totalRow);

    el("readiness-remaining-line").textContent = stats.remainingSummary;
  }

  /* --------------------------------------------------------------------------
   * Mode Navigation & Active Mock Exam Guard
   * ----------------------------------------------------------------------- */

  function clearMockTimer() {
    if (runtime.mock.timerId !== null) {
      clearInterval(runtime.mock.timerId);
      runtime.mock.timerId = null;
    }
  }

  function applyModeSwitch(targetMode) {
    runtime.activeMode = targetMode;
    runtime.pendingModeSwitch = null;
    el("mode-switch-guard").classList.add("hidden");

    var modes = ["practice", "mock", "mistakes", "settings"];
    for (var i = 0; i < modes.length; i++) {
      var m = modes[i];
      var view = el("view-" + m);
      var tab = el("nav-tab-" + m);
      if (m === targetMode) {
        view.classList.remove("hidden");
        tab.classList.add("active");
      } else {
        view.classList.add("hidden");
        tab.classList.remove("active");
      }
    }

    if (targetMode === "practice") {
      renderPracticeView();
    } else if (targetMode === "mock") {
      renderMockView();
    } else if (targetMode === "mistakes") {
      runtime.mistakes.queue = [];
      runtime.mistakes.index = 0;
      runtime.mistakes.answers = Object.create(null);
      renderMistakesView();
    }
  }

  function requestModeSwitch(targetMode) {
    if (targetMode === runtime.activeMode) return;
    if (runtime.mock.session !== null) {
      runtime.pendingModeSwitch = targetMode;
      el("mode-switch-guard").classList.remove("hidden");
      return;
    }
    applyModeSwitch(targetMode);
  }

  /* --------------------------------------------------------------------------
   * Mode 1: Categorized Practice Bank
   * ----------------------------------------------------------------------- */

  function rebuildPracticeSession(resetAnswers) {
    var filtered = filterPracticeQuestions(runtime.bank, {
      chapter: runtime.practice.chapter,
      type: runtime.practice.type,
      unattemptedOnly: runtime.practice.unattemptedOnly
    }, runtime.state);

    runtime.practice.queue = fisherYatesShuffle(filtered);
    runtime.practice.index = 0;
    if (resetAnswers) {
      runtime.practice.answers = Object.create(null);
    }
    renderPracticeView();
  }

  function renderPracticeView() {
    var queue = runtime.practice.queue;
    var emptyBox = el("practice-empty-state");
    var workspace = el("practice-question-workspace");

    if (!queue || queue.length === 0) {
      emptyBox.classList.remove("hidden");
      workspace.classList.add("hidden");
      return;
    }

    emptyBox.classList.add("hidden");
    workspace.classList.remove("hidden");

    if (runtime.practice.index < 0) runtime.practice.index = 0;
    if (runtime.practice.index >= queue.length) runtime.practice.index = queue.length - 1;

    var q = queue[runtime.practice.index];
    el("practice-counter-text").textContent = "Question " + (runtime.practice.index + 1) + " of " + queue.length;
    el("practice-jump-input").max = String(queue.length);
    el("practice-jump-input").value = String(runtime.practice.index + 1);

    el("practice-prev-btn").disabled = runtime.practice.index === 0;
    el("practice-next-btn").disabled = runtime.practice.index >= queue.length - 1;

    buildMetaTags(el("practice-meta-row"), q);
    el("practice-question-stem").textContent = q.question;
    renderFigureBox(el("practice-figure-box"), q);

    var savedAnswer = runtime.practice.answers[q.id] || null;
    if (!savedAnswer) {
      savedAnswer = {
        shuffledOptions: prepareShuffledOptions(q),
        chosenText: null,
        isCorrect: null
      };
      runtime.practice.answers[q.id] = savedAnswer;
    }

    var optionsList = el("practice-options-list");
    clearNode(optionsList);
    var letters = ["A", "B", "C", "D"];
    var isLocked = savedAnswer.chosenText !== null;

    for (var i = 0; i < savedAnswer.shuffledOptions.length; i++) {
      (function (opt, idx) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.disabled = isLocked;

        if (isLocked) {
          if (opt.text === q.correctAnswerText) {
            btn.classList.add("option-correct");
          } else if (opt.text === savedAnswer.chosenText) {
            btn.classList.add("option-wrong");
          }
        }

        var letterSpan = document.createElement("span");
        letterSpan.className = "option-letter";
        letterSpan.textContent = letters[idx] + ".";
        btn.appendChild(letterSpan);

        var textSpan = document.createElement("span");
        textSpan.className = "option-text";
        textSpan.textContent = opt.text;
        btn.appendChild(textSpan);

        if (!isLocked) {
          btn.addEventListener("click", function () {
            var correct = gradeOption(q, opt.text);
            savedAnswer.chosenText = opt.text;
            savedAnswer.isCorrect = correct;
            runtime.state = applyPracticeAnswer(runtime.state, q.id, correct);
            persistCurrentState();
            renderReadinessStrip();
            renderPracticeView();
          });
        }

        optionsList.appendChild(btn);
      })(savedAnswer.shuffledOptions[i], i);
    }

    var fbPanel = el("practice-feedback-panel");
    if (isLocked) {
      renderFeedbackPanel(fbPanel, q, savedAnswer.chosenText, savedAnswer.isCorrect);
    } else {
      clearNode(fbPanel);
      fbPanel.classList.add("hidden");
    }
  }

  /* --------------------------------------------------------------------------
   * Mode 2: Official Full Mock Exams (1-3)
   * ----------------------------------------------------------------------- */

  function startMockExam(examId) {
    clearMockTimer();

    var questions = getMockExamQuestions(examId, runtime.bank, runtime.meta);
    var shuffledQuestions = fisherYatesShuffle(questions);
    var shuffledOptionsById = Object.create(null);

    for (var i = 0; i < shuffledQuestions.length; i++) {
      var q = shuffledQuestions[i];
      shuffledOptionsById[q.id] = prepareShuffledOptions(q);
    }

    var timed = el("mock-timer-toggle").checked;
    runtime.mock.reviewExamId = null;
    runtime.mock.session = {
      examId: Number(examId),
      questions: shuffledQuestions,
      shuffledOptionsById: shuffledOptionsById,
      chosenById: Object.create(null),
      flaggedIds: Object.create(null),
      currentIndex: 0,
      timed: timed,
      secondsRemaining: MOCK_DURATION_SECONDS,
      startedAtMs: Date.now()
    };

    if (timed) {
      runtime.mock.timerId = setInterval(function () {
        if (!runtime.mock.session) {
          clearMockTimer();
          return;
        }
        runtime.mock.session.secondsRemaining -= 1;
        updateMockTimerDisplay();
        if (runtime.mock.session.secondsRemaining <= 0) {
          submitActiveMockExam();
        }
      }, 1000);
    }

    renderMockView();
  }

  function updateMockTimerDisplay() {
    var readout = el("mock-timer-display");
    if (!readout || !runtime.mock.session) return;
    if (!runtime.mock.session.timed) {
      readout.textContent = "Untimed";
      readout.classList.remove("timer-low");
      return;
    }
    var rem = runtime.mock.session.secondsRemaining;
    readout.textContent = formatTimer(rem);
    if (rem <= 300) {
      readout.classList.add("timer-low");
    } else {
      readout.classList.remove("timer-low");
    }
  }

  function submitActiveMockExam() {
    var session = runtime.mock.session;
    if (!session) return;

    clearMockTimer();

    var elapsedSeconds = session.timed
      ? Math.min(MOCK_DURATION_SECONDS, MOCK_DURATION_SECONDS - Math.max(0, session.secondsRemaining))
      : Math.max(0, Math.round((Date.now() - session.startedAtMs) / 1000));

    var entries = [];
    for (var i = 0; i < session.questions.length; i++) {
      var q = session.questions[i];
      var opts = session.shuffledOptionsById[q.id] || [];
      entries.push({
        questionId: q.id,
        options: opts.map(function (o) { return o.text; }),
        chosenText: Object.prototype.hasOwnProperty.call(session.chosenById, q.id)
          ? session.chosenById[q.id]
          : null
      });
    }

    var graded = gradeMockExam(runtime.state, session.examId, entries, elapsedSeconds, runtime.bank, runtime.meta);
    runtime.state = graded.state;
    runtime.mock.session = null;
    runtime.mock.reviewExamId = session.examId;
    runtime.mock.reviewFilter = "all";

    persistCurrentState();
    renderReadinessStrip();
    renderMockView();
  }

  function renderMockSelector() {
    var container = el("mock-exam-cards");
    clearNode(container);

    var examIds = [1, 2, 3];
    for (var i = 0; i < examIds.length; i++) {
      (function (examId) {
        var key = String(examId);
        var best = runtime.state.mockBestScores[key];
        var attempt = runtime.state.mockAttempts[key];

        var card = document.createElement("div");
        card.className = "mock-row-card";

        var info = document.createElement("div");
        var title = document.createElement("h3");
        title.className = "mock-row-title";
        title.textContent = "Official Mock Exam " + examId;
        info.appendChild(title);

        var metaLine = document.createElement("div");
        metaLine.className = "mock-row-meta";
        metaLine.textContent = "30 Questions (9 Ch 10 + 7 Ch 12 + 7 Ch 13 + 7 Ch 14) | Official Blueprint";
        info.appendChild(metaLine);
        card.appendChild(info);

        var actions = document.createElement("div");
        actions.className = "mock-row-actions";

        var badge = document.createElement("span");
        badge.className = "mock-score-badge";
        badge.textContent = best !== null ? ("Best Score: " + best + " / 30") : "Best Score: Not Taken";
        actions.appendChild(badge);

        if (attempt) {
          var reviewBtn = document.createElement("button");
          reviewBtn.type = "button";
          reviewBtn.className = "btn btn-secondary";
          reviewBtn.textContent = "View Last Review (" + attempt.score + "/30)";
          reviewBtn.addEventListener("click", function () {
            runtime.mock.reviewExamId = examId;
            runtime.mock.reviewFilter = "all";
            renderMockView();
          });
          actions.appendChild(reviewBtn);
        }

        var startBtn = document.createElement("button");
        startBtn.type = "button";
        startBtn.className = "btn btn-primary";
        startBtn.textContent = best !== null ? "Retake Exam " + examId : "Start Exam " + examId;
        startBtn.addEventListener("click", function () {
          startMockExam(examId);
        });
        actions.appendChild(startBtn);

        card.appendChild(actions);
        container.appendChild(card);
      })(examIds[i]);
    }
  }

  function renderMockActive() {
    var session = runtime.mock.session;
    if (!session) return;

    var q = session.questions[session.currentIndex];
    el("mock-active-title").textContent = "Official Mock Exam " + session.examId;
    el("mock-active-progress").textContent = "Question " + (session.currentIndex + 1) + " of " + session.questions.length;
    updateMockTimerDisplay();

    var isFlagged = Boolean(session.flaggedIds[q.id]);
    el("mock-flag-btn").textContent = isFlagged ? "Unflag Question" : "Flag for Review";

    el("mock-prev-btn").disabled = session.currentIndex === 0;
    el("mock-next-btn").disabled = session.currentIndex >= session.questions.length - 1;

    // 1-30 Palette
    var palette = el("mock-palette-grid");
    clearNode(palette);
    for (var i = 0; i < session.questions.length; i++) {
      (function (idx, item) {
        var pBtn = document.createElement("button");
        pBtn.type = "button";
        pBtn.className = "palette-btn";
        pBtn.textContent = String(idx + 1);

        if (idx === session.currentIndex) {
          pBtn.classList.add("palette-current");
        } else if (session.flaggedIds[item.id]) {
          pBtn.classList.add("palette-flagged");
        } else if (Object.prototype.hasOwnProperty.call(session.chosenById, item.id)) {
          pBtn.classList.add("palette-answered");
        }

        pBtn.addEventListener("click", function () {
          session.currentIndex = idx;
          renderMockActive();
        });
        palette.appendChild(pBtn);
      })(i, session.questions[i]);
    }

    buildMetaTags(el("mock-meta-row"), q);
    el("mock-question-stem").textContent = q.question;
    renderFigureBox(el("mock-figure-box"), q);

    // Strict Exam Mode: NO green/red, NO explanations
    var optionsList = el("mock-options-list");
    clearNode(optionsList);
    var opts = session.shuffledOptionsById[q.id] || [];
    var chosenText = Object.prototype.hasOwnProperty.call(session.chosenById, q.id)
      ? session.chosenById[q.id]
      : null;
    var letters = ["A", "B", "C", "D"];

    for (var j = 0; j < opts.length; j++) {
      (function (opt, idx) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        if (chosenText === opt.text) {
          btn.classList.add("option-selected");
        }

        var letterSpan = document.createElement("span");
        letterSpan.className = "option-letter";
        letterSpan.textContent = letters[idx] + ".";
        btn.appendChild(letterSpan);

        var textSpan = document.createElement("span");
        textSpan.className = "option-text";
        textSpan.textContent = opt.text;
        btn.appendChild(textSpan);

        btn.addEventListener("click", function () {
          session.chosenById[q.id] = opt.text;
          renderMockActive();
        });

        optionsList.appendChild(btn);
      })(opts[j], j);
    }
  }

  function renderMockReview() {
    var key = String(runtime.mock.reviewExamId);
    var attempt = runtime.state.mockAttempts[key];
    if (!attempt) {
      runtime.mock.reviewExamId = null;
      renderMockView();
      return;
    }

    var pct = attempt.total > 0 ? ((attempt.score / attempt.total) * 100).toFixed(1) : "0.0";
    el("mock-review-title").textContent = "Official Mock Exam " + attempt.examId + " — Post-Exam Review";
    el("mock-review-summary-line").textContent =
      "Score: " + attempt.score + " / " + attempt.total + " (" + pct + "%) | Time Taken: " + formatDurationWords(attempt.elapsedSeconds);

    var tbody = el("mock-review-chapter-tbody");
    clearNode(tbody);
    for (var c = 0; c < CHAPTER_ORDER.length; c++) {
      var ch = CHAPTER_ORDER[c];
      var b = attempt.chapterBreakdown[String(ch)] || { score: 0, total: MOCK_BLUEPRINT_DIST[ch] };
      var acc = b.total > 0 ? ((b.score / b.total) * 100).toFixed(1) + "%" : "0.0%";

      var tr = document.createElement("tr");
      var cells = ["Chapter " + ch, String(b.score), String(b.total), acc];
      for (var k = 0; k < cells.length; k++) {
        var td = document.createElement("td");
        td.textContent = cells[k];
        tr.appendChild(td);
      }
      tbody.appendChild(tr);
    }

    var allBtn = el("mock-review-filter-all");
    var wrongBtn = el("mock-review-filter-wrong");
    if (runtime.mock.reviewFilter === "wrong") {
      allBtn.className = "btn btn-secondary";
      wrongBtn.className = "btn btn-primary";
    } else {
      allBtn.className = "btn btn-primary";
      wrongBtn.className = "btn btn-secondary";
    }

    var list = el("mock-review-list");
    clearNode(list);

    var filteredEntries = [];
    for (var i = 0; i < attempt.entries.length; i++) {
      var entry = attempt.entries[i];
      if (runtime.mock.reviewFilter === "wrong" && entry.isCorrect) continue;
      filteredEntries.push({ entry: entry, originalNum: i + 1 });
    }

    if (filteredEntries.length === 0) {
      var perfectBox = document.createElement("div");
      perfectBox.className = "empty-state-box empty-state-success";
      perfectBox.textContent = "Zero wrong or unanswered questions in this Mock Exam (30/30).";
      list.appendChild(perfectBox);
      return;
    }

    var letters = ["A", "B", "C", "D"];
    for (var idx = 0; idx < filteredEntries.length; idx++) {
      var item = filteredEntries[idx];
      var e = item.entry;
      var q = runtime.byId[e.questionId];
      if (!q) continue;

      var card = document.createElement("article");
      card.className = "question-card";

      var metaRow = document.createElement("div");
      metaRow.className = "question-meta-row";
      buildMetaTags(metaRow, q);

      var numTag = document.createElement("span");
      numTag.className = "meta-tag";
      numTag.textContent = "Item #" + item.originalNum;
      metaRow.insertBefore(numTag, metaRow.firstChild);
      card.appendChild(metaRow);

      var stem = document.createElement("div");
      stem.className = "question-stem";
      stem.dir = "ltr";
      stem.textContent = q.question;
      card.appendChild(stem);

      var figBox = document.createElement("div");
      figBox.className = "figure-box hidden";
      renderFigureBox(figBox, q);
      card.appendChild(figBox);

      var optsDiv = document.createElement("div");
      optsDiv.className = "options-list";
      optsDiv.dir = "ltr";

      for (var o = 0; o < e.options.length; o++) {
        var optText = e.options[o];
        var optBtn = document.createElement("button");
        optBtn.type = "button";
        optBtn.className = "option-btn";
        optBtn.disabled = true;

        if (optText === q.correctAnswerText) {
          optBtn.classList.add("option-correct");
        } else if (e.chosenText !== null && optText === e.chosenText) {
          optBtn.classList.add("option-wrong");
        }

        var lSpan = document.createElement("span");
        lSpan.className = "option-letter";
        lSpan.textContent = letters[o] + ".";
        optBtn.appendChild(lSpan);

        var tSpan = document.createElement("span");
        tSpan.className = "option-text";
        tSpan.textContent = optText;
        optBtn.appendChild(tSpan);

        optsDiv.appendChild(optBtn);
      }
      card.appendChild(optsDiv);

      var fb = document.createElement("div");
      fb.className = "feedback-panel";
      fb.dir = "rtl";
      renderFeedbackPanel(fb, q, e.chosenText, e.isCorrect);
      card.appendChild(fb);

      list.appendChild(card);
    }
  }

  function renderMockView() {
    var selectorView = el("mock-selector-subview");
    var activeView = el("mock-active-subview");
    var reviewView = el("mock-review-subview");

    if (runtime.mock.session !== null) {
      selectorView.classList.add("hidden");
      reviewView.classList.add("hidden");
      activeView.classList.remove("hidden");
      renderMockActive();
    } else if (runtime.mock.reviewExamId !== null && runtime.state.mockAttempts[String(runtime.mock.reviewExamId)]) {
      selectorView.classList.add("hidden");
      activeView.classList.add("hidden");
      reviewView.classList.remove("hidden");
      renderMockReview();
    } else {
      activeView.classList.add("hidden");
      reviewView.classList.add("hidden");
      selectorView.classList.remove("hidden");
      renderMockSelector();
    }
  }

  /* --------------------------------------------------------------------------
   * Mode 3: Unified Mistakes Bank (The Mastery Loop)
   * ----------------------------------------------------------------------- */

  function startMistakesDrill() {
    runtime.mistakes.queue = createMistakesDrillQueue(runtime.state, runtime.bank, runtime.mistakes.chapter);
    runtime.mistakes.index = 0;
    runtime.mistakes.answers = Object.create(null);
    renderMistakesView();
  }

  function renderMistakesView() {
    var totalMistakes = runtime.state.mistakesIds.length;
    el("mistakes-total-label").textContent = "Total Unresolved Mistakes: " + totalMistakes;

    var zeroBox = el("mistakes-zero-state");
    var chapterEmptyBox = el("mistakes-chapter-empty-state");
    var workspace = el("mistakes-drill-workspace");
    var banner = el("mistakes-mastered-banner");

    var queue = runtime.mistakes.queue;
    var hasActiveQueue = queue && queue.length > 0;

    if (totalMistakes === 0) {
      zeroBox.classList.remove("hidden");
      chapterEmptyBox.classList.add("hidden");

      // If user just answered the final question in an active drill, keep feedback visible below the zero-state box
      var currentItem = hasActiveQueue ? queue[runtime.mistakes.index] : null;
      var currentAnswer = currentItem ? runtime.mistakes.answers[currentItem.id] : null;
      if (currentItem && currentAnswer && currentAnswer.chosenText !== null) {
        workspace.classList.remove("hidden");
      } else {
        workspace.classList.add("hidden");
        return;
      }
    } else {
      zeroBox.classList.add("hidden");
      if (!hasActiveQueue) {
        // Auto-initialize queue if mistakes exist
        runtime.mistakes.queue = createMistakesDrillQueue(runtime.state, runtime.bank, runtime.mistakes.chapter);
        runtime.mistakes.index = 0;
        runtime.mistakes.answers = Object.create(null);
        queue = runtime.mistakes.queue;
      }

      if (!queue || queue.length === 0) {
        chapterEmptyBox.classList.remove("hidden");
        workspace.classList.add("hidden");
        return;
      }

      chapterEmptyBox.classList.add("hidden");
      workspace.classList.remove("hidden");
    }

    if (runtime.mistakes.index < 0) runtime.mistakes.index = 0;
    if (runtime.mistakes.index >= queue.length) runtime.mistakes.index = queue.length - 1;

    var q = queue[runtime.mistakes.index];
    el("mistakes-counter-text").textContent = "Drill Item " + (runtime.mistakes.index + 1) + " of " + queue.length;
    el("mistakes-prev-btn").disabled = runtime.mistakes.index === 0;
    el("mistakes-next-btn").disabled = runtime.mistakes.index >= queue.length - 1;

    var savedAnswer = runtime.mistakes.answers[q.id] || null;
    if (!savedAnswer) {
      savedAnswer = {
        shuffledOptions: prepareShuffledOptions(q),
        chosenText: null,
        isCorrect: null,
        masteredNow: false
      };
      runtime.mistakes.answers[q.id] = savedAnswer;
    }

    if (savedAnswer.masteredNow) {
      banner.textContent = "تم إتقان السؤال وحذفه من قائمة الأخطاء";
      banner.classList.remove("hidden");
    } else {
      banner.textContent = "";
      banner.classList.add("hidden");
    }

    buildMetaTags(el("mistakes-meta-row"), q);
    el("mistakes-question-stem").textContent = q.question;
    renderFigureBox(el("mistakes-figure-box"), q);

    var optionsList = el("mistakes-options-list");
    clearNode(optionsList);
    var letters = ["A", "B", "C", "D"];
    var isLocked = savedAnswer.chosenText !== null;

    for (var i = 0; i < savedAnswer.shuffledOptions.length; i++) {
      (function (opt, idx) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.disabled = isLocked;

        if (isLocked) {
          if (opt.text === q.correctAnswerText) {
            btn.classList.add("option-correct");
          } else if (opt.text === savedAnswer.chosenText) {
            btn.classList.add("option-wrong");
          }
        }

        var letterSpan = document.createElement("span");
        letterSpan.className = "option-letter";
        letterSpan.textContent = letters[idx] + ".";
        btn.appendChild(letterSpan);

        var textSpan = document.createElement("span");
        textSpan.className = "option-text";
        textSpan.textContent = opt.text;
        btn.appendChild(textSpan);

        if (!isLocked) {
          btn.addEventListener("click", function () {
            var correct = gradeOption(q, opt.text);
            savedAnswer.chosenText = opt.text;
            savedAnswer.isCorrect = correct;
            savedAnswer.masteredNow = correct;

            runtime.state = applyMistakeDrillAnswer(runtime.state, q.id, correct);
            persistCurrentState();
            renderReadinessStrip();
            renderMistakesView();
          });
        }

        optionsList.appendChild(btn);
      })(savedAnswer.shuffledOptions[i], i);
    }

    var fbPanel = el("mistakes-feedback-panel");
    if (isLocked) {
      renderFeedbackPanel(fbPanel, q, savedAnswer.chosenText, savedAnswer.isCorrect);
    } else {
      clearNode(fbPanel);
      fbPanel.classList.add("hidden");
    }
  }

  /* --------------------------------------------------------------------------
   * Mode 4: Settings & Data Safety (Export / Import / Double-Confirm Reset)
   * ----------------------------------------------------------------------- */

  function setInlineStatus(targetId, message, variantClass) {
    var box = el(targetId);
    if (!box) return;
    box.className = "inline-notice";
    if (!message) {
      box.textContent = "";
      box.classList.add("hidden");
      return;
    }
    if (variantClass) box.classList.add(variantClass);
    box.textContent = message;
    box.classList.remove("hidden");
  }

  function handleExportProgress() {
    var payload = exportProgressPayload(runtime.state);
    var json = JSON.stringify(payload, null, 2);
    var blob = new Blob([json], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "hss103bt_progress_" + formatDateStamp() + ".json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function handleImportFileChange(evt) {
    var input = evt.target;
    var file = input.files && input.files[0];
    if (!file) return;

    var reader = new FileReader();
    reader.onload = function () {
      var res = importProgressJson(String(reader.result || ""), runtime.bank);
      if (!res.ok) {
        setInlineStatus("settings-import-status", res.error, "inline-notice-err");
        input.value = "";
        return;
      }

      clearMockTimer();
      runtime.mock.session = null;
      runtime.mock.reviewExamId = null;
      runtime.practice.answers = Object.create(null);
      runtime.mistakes.queue = [];
      runtime.mistakes.index = 0;
      runtime.mistakes.answers = Object.create(null);

      runtime.state = res.state;
      persistCurrentState();
      renderReadinessStrip();
      rebuildPracticeSession(true);
      renderMockView();

      setInlineStatus(
        "settings-import-status",
        "Progress imported successfully (" + runtime.state.masteredIds.length + " mastered, " + runtime.state.mistakesIds.length + " mistakes).",
        "inline-notice-ok"
      );
      input.value = "";
    };
    reader.onerror = function () {
      setInlineStatus("settings-import-status", "Import failed: Unable to read the selected file.", "inline-notice-err");
      input.value = "";
    };
    reader.readAsText(file);
  }

  function executePermanentReset() {
    clearMockTimer();
    runtime.mock.session = null;
    runtime.mock.reviewExamId = null;
    runtime.pendingModeSwitch = null;

    runtime.state = createDefaultState();
    var rm = removeStorage();
    if (!rm.ok) {
      // Fallback: overwrite with empty state or warn
      writeStorage(runtime.state);
    }

    runtime.practice.chapter = "all";
    runtime.practice.type = "all";
    runtime.practice.unattemptedOnly = false;
    el("practice-chapter-filter").value = "all";
    el("practice-type-filter").value = "all";
    el("practice-unattempted-toggle").checked = false;
    rebuildPracticeSession(true);

    runtime.mistakes.chapter = "all";
    el("mistakes-chapter-filter").value = "all";
    runtime.mistakes.queue = [];
    runtime.mistakes.index = 0;
    runtime.mistakes.answers = Object.create(null);

    el("settings-reset-step2").classList.add("hidden");
    el("mode-switch-guard").classList.add("hidden");

    renderReadinessStrip();
    renderMockView();
    renderMistakesView();
    setInlineStatus("settings-reset-status", "All saved progress has been permanently reset (0.0% Readiness).", "inline-notice-ok");
  }

  /* --------------------------------------------------------------------------
   * Event Wiring & Boot
   * ----------------------------------------------------------------------- */

  function bindDomEvents() {
    // Breakdown toggle
    el("toggle-breakdown-btn").addEventListener("click", function () {
      var panel = el("readiness-breakdown-panel");
      var btn = el("toggle-breakdown-btn");
      var isHidden = panel.classList.contains("hidden");
      if (isHidden) {
        panel.classList.remove("hidden");
        btn.setAttribute("aria-expanded", "true");
      } else {
        panel.classList.add("hidden");
        btn.setAttribute("aria-expanded", "false");
      }
    });

    el("top-mistakes-jump-btn").addEventListener("click", function () {
      requestModeSwitch("mistakes");
    });

    // Mode tabs
    var tabs = document.querySelectorAll(".mode-tab");
    for (var i = 0; i < tabs.length; i++) {
      (function (tab) {
        tab.addEventListener("click", function () {
          requestModeSwitch(tab.getAttribute("data-mode"));
        });
      })(tabs[i]);
    }

    // Mode switch guard
    el("guard-confirm-btn").addEventListener("click", function () {
      var target = runtime.pendingModeSwitch || "practice";
      clearMockTimer();
      runtime.mock.session = null;
      applyModeSwitch(target);
    });

    el("guard-cancel-btn").addEventListener("click", function () {
      runtime.pendingModeSwitch = null;
      el("mode-switch-guard").classList.add("hidden");
    });

    // Mode 1: Practice
    el("practice-chapter-filter").addEventListener("change", function (e) {
      runtime.practice.chapter = e.target.value;
      rebuildPracticeSession(false);
    });
    el("practice-type-filter").addEventListener("change", function (e) {
      runtime.practice.type = e.target.value;
      rebuildPracticeSession(false);
    });
    el("practice-unattempted-toggle").addEventListener("change", function (e) {
      runtime.practice.unattemptedOnly = e.target.checked;
      rebuildPracticeSession(false);
    });
    el("practice-reshuffle-btn").addEventListener("click", function () {
      rebuildPracticeSession(true);
    });
    el("practice-reset-filters-btn").addEventListener("click", function () {
      runtime.practice.chapter = "all";
      runtime.practice.type = "all";
      runtime.practice.unattemptedOnly = false;
      el("practice-chapter-filter").value = "all";
      el("practice-type-filter").value = "all";
      el("practice-unattempted-toggle").checked = false;
      rebuildPracticeSession(false);
    });
    el("practice-prev-btn").addEventListener("click", function () {
      if (runtime.practice.index > 0) {
        runtime.practice.index -= 1;
        renderPracticeView();
      }
    });
    el("practice-next-btn").addEventListener("click", function () {
      if (runtime.practice.index < runtime.practice.queue.length - 1) {
        runtime.practice.index += 1;
        renderPracticeView();
      }
    });
    el("practice-jump-btn").addEventListener("click", function () {
      var val = parseInt(el("practice-jump-input").value, 10);
      if (!isNaN(val) && val >= 1 && val <= runtime.practice.queue.length) {
        runtime.practice.index = val - 1;
        renderPracticeView();
      }
    });

    // Mode 2: Mock Exams
    el("mock-prev-btn").addEventListener("click", function () {
      if (runtime.mock.session && runtime.mock.session.currentIndex > 0) {
        runtime.mock.session.currentIndex -= 1;
        renderMockActive();
      }
    });
    el("mock-next-btn").addEventListener("click", function () {
      if (runtime.mock.session && runtime.mock.session.currentIndex < runtime.mock.session.questions.length - 1) {
        runtime.mock.session.currentIndex += 1;
        renderMockActive();
      }
    });
    el("mock-flag-btn").addEventListener("click", function () {
      var session = runtime.mock.session;
      if (!session) return;
      var q = session.questions[session.currentIndex];
      if (session.flaggedIds[q.id]) {
        delete session.flaggedIds[q.id];
      } else {
        session.flaggedIds[q.id] = true;
      }
      renderMockActive();
    });
    el("mock-submit-btn").addEventListener("click", function () {
      submitActiveMockExam();
    });
    el("mock-back-to-list-btn").addEventListener("click", function () {
      runtime.mock.reviewExamId = null;
      renderMockView();
    });
    el("mock-review-filter-all").addEventListener("click", function () {
      runtime.mock.reviewFilter = "all";
      renderMockReview();
    });
    el("mock-review-filter-wrong").addEventListener("click", function () {
      runtime.mock.reviewFilter = "wrong";
      renderMockReview();
    });

    // Mode 3: Mistakes Bank
    el("mistakes-chapter-filter").addEventListener("change", function (e) {
      runtime.mistakes.chapter = e.target.value;
      startMistakesDrill();
    });
    el("mistakes-start-btn").addEventListener("click", function () {
      startMistakesDrill();
    });
    el("mistakes-show-all-btn").addEventListener("click", function () {
      runtime.mistakes.chapter = "all";
      el("mistakes-chapter-filter").value = "all";
      startMistakesDrill();
    });
    el("mistakes-prev-btn").addEventListener("click", function () {
      if (runtime.mistakes.index > 0) {
        runtime.mistakes.index -= 1;
        renderMistakesView();
      }
    });
    el("mistakes-next-btn").addEventListener("click", function () {
      if (runtime.mistakes.index < runtime.mistakes.queue.length - 1) {
        runtime.mistakes.index += 1;
        renderMistakesView();
      }
    });

    // Mode 4: Settings
    el("settings-export-btn").addEventListener("click", handleExportProgress);
    el("settings-import-input").addEventListener("change", handleImportFileChange);
    el("settings-reset-step1-btn").addEventListener("click", function () {
      setInlineStatus("settings-reset-status", "");
      el("settings-reset-step2").classList.remove("hidden");
    });
    el("settings-reset-cancel-btn").addEventListener("click", function () {
      el("settings-reset-step2").classList.add("hidden");
    });
    el("settings-reset-confirm-btn").addEventListener("click", executePermanentReset);

    // Lightbox
    el("lightbox-close-btn").addEventListener("click", closeLightbox);
    el("lightbox-backdrop").addEventListener("click", closeLightbox);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeLightbox();
      }
    });
  }

  function boot() {
    runtime.bank = Array.isArray(root.QUESTIONS_BANK) ? root.QUESTIONS_BANK : [];
    runtime.meta = root.BANK_META || null;
    runtime.byId = buildQuestionIndex(runtime.bank);

    if (el("meta-total-count")) {
      el("meta-total-count").textContent = String(runtime.bank.length || 340);
    }

    var loaded = readStorage(runtime.bank);
    runtime.state = loaded.state;
    if (loaded.warning) {
      showStorageWarning(loaded.warning);
    }

    bindDomEvents();
    renderReadinessStrip();
    rebuildPracticeSession(true);
    renderMockView();
  }

  var BioMasterApp = {
    STORAGE_KEY: STORAGE_KEY,
    CHAPTER_ORDER: CHAPTER_ORDER,
    createDefaultState: createDefaultState,
    sanitizeState: sanitizeState,
    fisherYatesShuffle: fisherYatesShuffle,
    prepareShuffledOptions: prepareShuffledOptions,
    gradeOption: gradeOption,
    applyPracticeAnswer: applyPracticeAnswer,
    applyMistakeDrillAnswer: applyMistakeDrillAnswer,
    computeReadiness: computeReadiness,
    filterPracticeQuestions: filterPracticeQuestions,
    getMockExamQuestions: getMockExamQuestions,
    gradeMockExam: gradeMockExam,
    createMistakesDrillQueue: createMistakesDrillQueue,
    exportProgressPayload: exportProgressPayload,
    importProgressJson: importProgressJson,
    boot: boot
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = BioMasterApp;
  }
  if (root) {
    root.BioMasterApp = BioMasterApp;
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () {
        BioMasterApp.boot();
      });
    } else {
      BioMasterApp.boot();
    }
  }
})(typeof window !== "undefined" ? window : globalThis);
