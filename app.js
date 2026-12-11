(function (root) {
  "use strict";

  var STORAGE_KEY = "hss103bt_master_bank_v1";
  var LANG_STORAGE_KEY = "hss103bt_ui_lang_v1";
  var CHAPTER_ORDER = [10, 12, 13, 14];
  var DEFAULT_CHAPTER_TOTALS = { 10: 90, 12: 85, 13: 85, 14: 80 };
  var MOCK_BLUEPRINT_DIST = { 10: 9, 12: 7, 13: 7, 14: 7 };
  var MOCK_DURATION_SECONDS = 40 * 60;

  var I18N = {
    en: {
      pageTitle: "HSS103BT Second Exam Master Bank \u2014 JUST",
      langSwitcherLabel: "Interface Language",
      institutionKicker: "Jordan University of Science and Technology (JUST) \u00b7 Department of Biotechnology & Biological Sciences",
      portalTitle: "General Biology (HSS103BT) \u2014 Second Exam Master Bank",
      headerScope: "Scope: Ch 10 (10.1\u201310.5), Ch 12, Ch 13, Ch 14 (14.1\u201314.3)",
      headerTotalLabel: "Total Verified Items:",
      readinessLabel: "30/30 Exam Readiness:",
      topMistakesLabel: "Mistakes Bank",
      breakdownBtn: "Breakdown",
      weightCoverageTitle: "70% Bank Coverage & Mastery",
      weightClearanceTitle: "20% Zero-Mistakes Clearance",
      weightMockTitle: "10% Mock Exam Proof",
      thChapter: "Chapter",
      thTotal: "Total",
      thMastered: "Mastered",
      thMistakes: "Unresolved Mistakes",
      thRemaining: "Remaining",
      thMasteryPct: "Mastery %",
      navPractice: "Mode 1: Practice Bank",
      navMock: "Mode 2: Official Mock Exams (1\u20133)",
      navMistakesLabel: "Mode 3: Unified Mistakes Bank",
      navStudy: "Study Guide (All Chapters)",
      navReview: "Rapid Review & Sniper",
      navGap60: "Campbell Gap-Filler (60)",
      navSettings: "Settings & Data Safety",
      gap60Heading: "Campbell 12th Ed Test Bank & Textbook Gap-Filler (60 Questions)",
      gap60Subtitle: "60 brand-new analytical and experimental questions (15 per chapter) covering Campbell Test Bank gaps, with instant <15s feedback and full Mistakes Bank sync.",
      optGapAll: "All Chapters (60)",
      optGap10: "Chapter 10 \u2014 Cell Respiration (15)",
      optGap12: "Chapter 12 \u2014 Mitosis & Cell Cycle (15)",
      optGap13: "Chapter 13 \u2014 Meiosis & Sexual Cycles (15)",
      optGap14: "Chapter 14 \u2014 Mendelian Genetics (15)",
      reviewHeading: "Rapid Final Review \u2014 20 Minutes Before Exam",
      reviewSubtitle: "Ultra-dense high-yield summary for Ch 10 (10.1\u201310.5), Ch 12, Ch 13, Ch 14 (14.1\u201314.3 ONLY) + Deadly 15 JUST Traps.",
      reviewJumpTrapsBtn: "Deadly 15 JUST Traps",
      reviewLaunchSniperBtn: "Launch 30-Q JUST Sniper Exam \u2192",
      reviewTabCh10: "Ch 10 Lightning",
      reviewTabCh12: "Ch 12 Lightning",
      reviewTabCh13: "Ch 13 Lightning",
      reviewTabCh14: "Ch 14 Lightning",
      reviewTabTraps: "Deadly 15 Traps",
      studyHeading: "Interactive Course Study Guide",
      studySubtitle: "Complete slide-by-slide explanations in clear Arabic with Campbell English terminology, real figures, exam traps, and live topic quizzes synced with your Mistakes Bank.",
      studySelectChapter: "Select Chapter:",
      studyCh10Btn: "Chapter 10: Cellular Respiration (10.1\u201310.5)",
      studyCh12Btn: "Chapter 12: Mitosis & Cell Cycle (12.1\u201312.3)",
      studyCh13Btn: "Chapter 13: Meiosis & Sexual Cycles (13.1\u201313.4)",
      studyCh14Btn: "Chapter 14: Mendelian Genetics (14.1\u201314.3)",
      guardMessage: "Active Mock Exam in progress \u2014 leave and discard current attempt?",
      guardConfirm: "Discard & Switch",
      guardCancel: "Stay in Exam",
      practiceHeading: "Categorized Practice Bank",
      practiceSubtitle: "Immediate academic feedback with Arabic + English explanations and <15-second shortcuts.",
      labelChapter: "Chapter:",
      optChAll: "All Chapters (340)",
      optCh10: "Chapter 10 \u2014 Cell Respiration (90)",
      optCh12: "Chapter 12 \u2014 Mitosis & Cell Cycle (85)",
      optCh13: "Chapter 13 \u2014 Meiosis & Sexual Cycles (85)",
      optCh14: "Chapter 14 \u2014 Mendelian Genetics (80)",
      labelType: "Question Type:",
      optTypeAll: "All Types",
      optTypePast: "Past JUST Exams Only",
      optTypeFigure: "Real Figure Questions Only",
      optTypeCalc: "Calculations & Genetics Problems",
      optTypeTrap: "Conceptual & Traps",
      unattemptedOnly: "Unattempted Only",
      reshuffleBtn: "Reshuffle Session",
      practiceEmptyText: "No questions match the current filters.",
      resetFiltersBtn: "Reset Filters",
      jumpToLabel: "Jump to #:",
      jumpBtn: "Go",
      prevBtn: "\u2190 Previous",
      nextBtn: "Next \u2192",
      mockHeading: "Official Full Mock Exams (Exams 1, 2, 3)",
      mockSubtitle: "Each exam contains exactly 30 questions following the JUST Second Exam blueprint: 9 Ch 10 + 7 Ch 12 + 7 Ch 13 + 7 Ch 14.",
      mockTimerToggle: "Enable official 40-minute countdown timer (auto-submits at 00:00)",
      mockSubmitBtn: "\u0625\u0646\u0647\u0627\u0621 \u0648\u062a\u0633\u0644\u064a\u0645 \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646 (Submit Exam)",
      paletteTitle: "Question Navigator (1\u201330)",
      legendCurrent: "Current",
      legendAnswered: "Answered",
      legendFlagged: "Flagged",
      backToMocksBtn: "\u2190 Back to Mock Exams",
      thScore: "Score",
      thOutOf: "Out Of",
      thAccuracy: "Accuracy %",
      reviewFilterLabel: "Review Filter:",
      reviewFilterAll: "All 30 Questions",
      reviewFilterWrong: "Wrong Answers Only",
      mistakesHeading: "Unified Mistakes Bank \u2014 Mastery Loop",
      mistakesSubtitle: "Every wrong or unanswered question from Practice Bank and Mock Exams appears here until answered correctly.",
      filterChapterLabel: "Filter Chapter:",
      optMistakesAll: "All Chapters",
      optMistakes10: "Chapter 10",
      optMistakes12: "Chapter 12",
      optMistakes13: "Chapter 13",
      optMistakes14: "Chapter 14",
      mistakesStartBtn: "Start / Reshuffle Mistakes Drill",
      mistakesZeroText: "\u062a\u0645 \u0625\u062a\u0642\u0627\u0646 \u062c\u0645\u064a\u0639 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u2014 \u0644\u0627 \u062a\u0648\u062c\u062f \u0623\u062e\u0637\u0627\u0621 \u0645\u062a\u0628\u0642\u064a\u0629 (0 Mistakes)",
      mistakesChapterEmpty: "No unresolved mistakes in this chapter.",
      showAllChaptersBtn: "Show All Chapters",
      settingsHeading: "Settings & Data Safety",
      settingsSubtitle: "Back up your mastery progress, restore from a saved JSON file, or permanently reset all local progress.",
      exportTitle: "Export Progress JSON",
      exportDesc: "Download a complete snapshot of your mastered questions, unresolved mistakes, mock best scores, and last mock reviews.",
      exportBtn: "Export Progress JSON",
      importTitle: "Import Progress JSON",
      importDescPrefix: "Restore progress from a previously exported",
      importDescSuffix: "file. All IDs and scores are validated automatically.",
      resetTitle: "Reset All Progress",
      resetDesc: "Permanently clear all mastered questions, Unified Mistakes Bank items, Mock Exam scores/reviews, and active timers from this browser.",
      resetBtn: "Reset All Progress",
      resetConfirmPrompt: "Are you sure? This will permanently erase all saved progress and reset Readiness to 0.0%.",
      resetConfirmBtn: "Confirm Permanent Reset",
      cancelBtn: "Cancel",
      footerLeft: "HSS103BT Second Exam Master Bank \u2014 Jordan University of Science and Technology (JUST)",
      footerRight: "Local Browser Persistence (No Server Required)",
      lightboxCloseLabel: "Close figure preview",
      lightboxDefaultCaption: "Figure Preview"
    },
    ar: {
      pageTitle: "\u0627\u0644\u0628\u0646\u0643 \u0627\u0644\u0634\u0627\u0645\u0644 \u0644\u0644\u0627\u0645\u062a\u062d\u0627\u0646 \u0627\u0644\u062b\u0627\u0646\u064a HSS103BT \u2014 \u062c\u0627\u0645\u0639\u0629 \u0627\u0644\u0639\u0644\u0648\u0645 \u0648\u0627\u0644\u062a\u0643\u0646\u0648\u0644\u0648\u062c\u064a\u0627",
      langSwitcherLabel: "\u0644\u063a\u0629 \u0627\u0644\u0648\u0627\u062c\u0647\u0629",
      institutionKicker: "\u062c\u0627\u0645\u0639\u0629 \u0627\u0644\u0639\u0644\u0648\u0645 \u0648\u0627\u0644\u062a\u0643\u0646\u0648\u0644\u0648\u062c\u064a\u0627 \u0627\u0644\u0623\u0631\u062f\u0646\u064a\u0629 (JUST) \u00b7 \u0642\u0633\u0645 \u0627\u0644\u062a\u0643\u0646\u0648\u0644\u0648\u062c\u064a\u0627 \u0627\u0644\u062d\u064a\u0648\u064a\u0629 \u0648\u0627\u0644\u0639\u0644\u0648\u0645 \u0627\u0644\u0628\u064a\u0648\u0644\u0648\u062c\u064a\u0629",
      portalTitle: "\u0627\u0644\u0623\u062d\u064a\u0627\u0621 \u0627\u0644\u0639\u0627\u0645\u0629 (HSS103BT) \u2014 \u0627\u0644\u0628\u0646\u0643 \u0627\u0644\u0634\u0627\u0645\u0644 \u0644\u0644\u0627\u0645\u062a\u062d\u0627\u0646 \u0627\u0644\u062b\u0627\u0646\u064a",
      headerScope: "\u0627\u0644\u0645\u0627\u062f\u0629 \u0627\u0644\u062f\u0627\u062e\u0644\u0629: \u0634\u0627\u0628\u062a\u0631 10 (10.1\u201310.5)\u060c \u0634\u0627\u0628\u062a\u0631 12\u060c \u0634\u0627\u0628\u062a\u0631 13\u060c \u0634\u0627\u0628\u062a\u0631 14 (14.1\u201314.3)",
      headerTotalLabel: "\u0645\u062c\u0645\u0648\u0639 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0645\u0639\u062a\u0645\u062f\u0629:",
      readinessLabel: "\u0627\u0644\u062c\u0627\u0647\u0632\u064a\u0629 \u0644\u0639\u0644\u0627\u0645\u0629 30/30:",
      topMistakesLabel: "\u0628\u0646\u0643 \u0627\u0644\u0623\u062e\u0637\u0627\u0621",
      breakdownBtn: "\u062a\u0641\u0627\u0635\u064a\u0644 \u0627\u0644\u062c\u0627\u0647\u0632\u064a\u0629",
      weightCoverageTitle: "70% \u062a\u063a\u0637\u064a\u0629 \u0648\u0625\u062a\u0642\u0627\u0646 \u0627\u0644\u0628\u0646\u0643",
      weightClearanceTitle: "20% \u0635\u0641\u0631\u064a\u0651\u0629 \u0627\u0644\u0623\u062e\u0637\u0627\u0621",
      weightMockTitle: "10% \u0625\u062b\u0628\u0627\u062a \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646\u0627\u062a \u0627\u0644\u062a\u062c\u0631\u064a\u0628\u064a\u0629",
      thChapter: "\u0627\u0644\u0634\u0627\u0628\u062a\u0631",
      thTotal: "\u0627\u0644\u0645\u062c\u0645\u0648\u0639",
      thMastered: "\u0627\u0644\u0645\u064f\u062a\u0642\u064e\u0646",
      thMistakes: "\u0627\u0644\u0623\u062e\u0637\u0627\u0621 \u0627\u0644\u0645\u062a\u0628\u0642\u064a\u0629",
      thRemaining: "\u0627\u0644\u0645\u062a\u0628\u0642\u064a",
      thMasteryPct: "\u0646\u0633\u0628\u0629 \u0627\u0644\u0625\u062a\u0642\u0627\u0646",
      navPractice: "\u0627\u0644\u0648\u0636\u0639 1: \u0628\u0646\u0643 \u0627\u0644\u062a\u062f\u0631\u064a\u0628",
      navMock: "\u0627\u0644\u0648\u0636\u0639 2: \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646\u0627\u062a \u0627\u0644\u062a\u062c\u0631\u064a\u0628\u064a\u0629 (1\u20133)",
      navMistakesLabel: "\u0627\u0644\u0648\u0636\u0639 3: \u0628\u0646\u0643 \u0627\u0644\u0623\u062e\u0637\u0627\u0621 \u0627\u0644\u0645\u0648\u062d\u0651\u062f",
      navStudy: "\u0634\u0631\u062d \u0627\u0644\u0645\u0627\u062f\u0629 (\u062c\u0645\u064a\u0639 \u0627\u0644\u0634\u0627\u0628\u062a\u0631\u0627\u062a)",
      navReview: "\u0627\u0644\u0645\u0631\u0627\u062c\u0639\u0629 \u0627\u0644\u0633\u0631\u064a\u0639\u0629 \u0648\u0627\u0644\u062a\u0648\u0642\u0639\u0627\u062a",
      navGap60: "\u0645\u0643\u0645\u0651\u0644 \u0627\u0644\u062a\u0633\u062a \u0628\u0627\u0646\u0643 (60)",
      navSettings: "\u0627\u0644\u0625\u0639\u062f\u0627\u062f\u0627\u062a \u0648\u062d\u0641\u0638 \u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a",
      gap60Heading: "\u0645\u0643\u0645\u0651\u0644 \u0627\u0644\u062a\u0633\u062a \u0628\u0627\u0646\u0643 \u0648\u0627\u0644\u0643\u062a\u0627\u0628 \u0627\u0644\u0645\u0639\u062a\u0645\u062f \u2014 60 \u0633\u0624\u0627\u0644\u0627\u064b \u0644\u0644\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u0643\u0627\u0645\u0644\u0629 (Campbell 12th Ed Gap-Filler)",
      gap60Subtitle: "60 \u0633\u0624\u0627\u0644\u0627\u064b \u062c\u062f\u064a\u062f\u0627\u064b \u063a\u064a\u0631 \u0645\u0643\u0631\u0631 \u062a\u063a\u0637\u064a \u0627\u0644\u0641\u062c\u0648\u0627\u062a \u0627\u0644\u062a\u062c\u0631\u064a\u0628\u064a\u0629 \u0648\u0627\u0644\u062a\u062d\u0644\u064a\u0644\u064a\u0629 \u0627\u0644\u062f\u0642\u064a\u0642\u0629 (15 \u0633\u0624\u0627\u0644\u0627\u064b \u0644\u0643\u0644 \u0634\u0627\u0628\u062a\u0631) \u0645\u0639 \u062a\u0635\u062d\u064a\u062d \u0641\u0648\u0631\u064a \u0648\u0645\u0632\u0627\u0645\u0646\u0629 \u062a\u0644\u0642\u0627\u0626\u064a\u0629 \u0645\u0639 \u0628\u0646\u0643 \u0627\u0644\u0623\u062e\u0637\u0627\u0621.",
      optGapAll: "\u062c\u0645\u064a\u0639 \u0627\u0644\u0634\u0627\u0628\u062a\u0631\u0627\u062a (60)",
      optGap10: "\u0634\u0627\u0628\u062a\u0631 10 \u2014 \u0627\u0644\u062a\u0646\u0641\u0633 \u0627\u0644\u062e\u0644\u0648\u064a (15)",
      optGap12: "\u0634\u0627\u0628\u062a\u0631 12 \u2014 \u0627\u0644\u0627\u0646\u0642\u0633\u0627\u0645 \u0627\u0644\u0645\u062a\u0633\u0627\u0648\u064a \u0648\u062f\u0648\u0631\u0629 \u0627\u0644\u062e\u0644\u064a\u0629 (15)",
      optGap13: "\u0634\u0627\u0628\u062a\u0631 13 \u2014 \u0627\u0644\u0627\u0646\u0642\u0633\u0627\u0645 \u0627\u0644\u0645\u0646\u0635\u0651\u0641 \u0648\u0627\u0644\u062f\u0648\u0631\u0627\u062a \u0627\u0644\u062c\u0646\u0633\u064a\u0629 (15)",
      optGap14: "\u0634\u0627\u0628\u062a\u0631 14 \u2014 \u0627\u0644\u0648\u0631\u0627\u062b\u0629 \u0627\u0644\u0645\u0646\u062f\u0644\u064a\u0629 (15)",
      reviewHeading: "\u0627\u0644\u0645\u0631\u0627\u062c\u0639\u0629 \u0627\u0644\u0633\u0631\u064a\u0639\u0629 \u0627\u0644\u062e\u0627\u0637\u0641\u0629 \u2014 20 \u062f\u0642\u064a\u0642\u0629 \u0642\u0628\u0644 \u0627\u0644\u0642\u0627\u0639\u0629",
      reviewSubtitle: "\u0645\u0644\u062e\u0635 \u0645\u0643\u062b\u0641 \u0641\u0627\u0626\u0642 \u0627\u0644\u0633\u0631\u0639\u0629 \u0644\u0634\u0628\u0627\u062a\u0631 \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646 \u0627\u0644\u062b\u0627\u0646\u064a: 10 (10.1\u201310.5)\u060c 12\u060c 13\u060c 14 (14.1\u201314.3 \u0641\u0642\u0637) + \u0623\u062e\u0637\u0631 15 \u0641\u062e\u0627\u064b \u0641\u064a \u0627\u0644\u062a\u0643\u0646\u0648.",
      reviewJumpTrapsBtn: "\u0631\u0627\u062f\u0627\u0631 \u0623\u062e\u0637\u0631 15 \u0641\u062e\u0627\u064b",
      reviewLaunchSniperBtn: "\u0627\u0628\u062f\u0623 \u0627\u0645\u062a\u062d\u0627\u0646 \u0627\u0644\u062a\u0648\u0642\u0639\u0627\u062a (30 \u0633\u0624\u0627\u0644\u0627\u064b) \u2190",
      reviewTabCh10: "\u0634\u0627\u0628\u062a\u0631 10: \u0627\u0644\u062a\u0646\u0641\u0633",
      reviewTabCh12: "\u0634\u0627\u0628\u062a\u0631 12: \u0627\u0644\u0645\u064a\u062a\u0648\u0632\u064a",
      reviewTabCh13: "\u0634\u0627\u0628\u062a\u0631 13: \u0627\u0644\u0645\u064a\u0648\u0632\u064a",
      reviewTabCh14: "\u0634\u0627\u0628\u062a\u0631 14: \u0627\u0644\u0645\u0646\u062f\u0644\u064a\u0629",
      reviewTabTraps: "\u0623\u062e\u0637\u0631 15 \u0641\u062e\u0627\u064b",
      studyHeading: "\u062f\u0644\u064a\u0644 \u0627\u0644\u062f\u0631\u0627\u0633\u0629 \u0627\u0644\u062a\u0641\u0627\u0639\u0644\u064a \u0644\u0644\u0645\u0627\u062f\u0629",
      studySubtitle: "\u0634\u0631\u062d \u0634\u0627\u0645\u0644 \u0633\u0644\u0627\u064a\u062f \u0628\u0633\u0644\u0627\u064a\u062f \u0628\u0627\u0644\u0639\u0631\u0628\u064a\u0629 \u0627\u0644\u0648\u0627\u0636\u062d\u0629 \u0645\u0639 \u0645\u0635\u0637\u0644\u062d\u0627\u062a \u0643\u0627\u0645\u0628\u0644 \u0627\u0644\u0625\u0646\u062c\u0644\u064a\u0632\u064a\u0629\u060c \u0627\u0644\u0635\u0648\u0631 \u0627\u0644\u0623\u0635\u0644\u064a\u0629\u060c \u0641\u062e\u0627\u062e \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646\u060c \u0648\u0623\u0633\u0626\u0644\u0629 \u062a\u0641\u0627\u0639\u0644\u064a\u0629 \u0645\u0631\u062a\u0628\u0637\u0629 \u0645\u0628\u0627\u0634\u0631\u0629 \u0628\u0628\u0646\u0643 \u0627\u0644\u0623\u062e\u0637\u0627\u0621.",
      studySelectChapter: "\u0627\u062e\u062a\u0631 \u0627\u0644\u0634\u0627\u0628\u062a\u0631:",
      studyCh10Btn: "\u0634\u0627\u0628\u062a\u0631 10: \u0627\u0644\u062a\u0646\u0641\u0633 \u0627\u0644\u062e\u0644\u0648\u064a (10.1\u201310.5)",
      studyCh12Btn: "\u0634\u0627\u0628\u062a\u0631 12: \u0627\u0644\u0627\u0646\u0642\u0633\u0627\u0645 \u0627\u0644\u0645\u062a\u0633\u0627\u0648\u064a \u0648\u062f\u0648\u0631\u0629 \u0627\u0644\u062e\u0644\u064a\u0629 (12.1\u201312.3)",
      studyCh13Btn: "\u0634\u0627\u0628\u062a\u0631 13: \u0627\u0644\u0627\u0646\u0642\u0633\u0627\u0645 \u0627\u0644\u0645\u0646\u0635\u0651\u0641 \u0648\u0627\u0644\u062f\u0648\u0631\u0627\u062a \u0627\u0644\u062c\u0646\u0633\u064a\u0629 (13.1\u201313.4)",
      studyCh14Btn: "\u0634\u0627\u0628\u062a\u0631 14: \u0627\u0644\u0648\u0631\u0627\u062b\u0629 \u0627\u0644\u0645\u0646\u062f\u0644\u064a\u0629 (14.1\u201314.3)",
      guardMessage: "\u064a\u0648\u062c\u062f \u0627\u0645\u062a\u062d\u0627\u0646 \u062a\u062c\u0631\u064a\u0628\u064a \u0642\u064a\u062f \u0627\u0644\u062a\u0642\u062f\u064a\u0645 \u062d\u0627\u0644\u064a\u0627\u064b \u2014 \u0647\u0644 \u062a\u0631\u064a\u062f \u0627\u0644\u0645\u063a\u0627\u062f\u0631\u0629 \u0648\u0625\u0644\u063a\u0627\u0621 \u0627\u0644\u0645\u062d\u0627\u0648\u0644\u0629 \u0627\u0644\u062d\u0627\u0644\u064a\u0629\u061f",
      guardConfirm: "\u0625\u0644\u063a\u0627\u0621 \u0648\u0627\u0644\u0627\u0646\u062a\u0642\u0627\u0644",
      guardCancel: "\u0627\u0644\u0628\u0642\u0627\u0621 \u0641\u064a \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646",
      practiceHeading: "\u0628\u0646\u0643 \u0627\u0644\u062a\u062f\u0631\u064a\u0628 \u0627\u0644\u0645\u0635\u0646\u0651\u0641",
      practiceSubtitle: "\u062a\u0635\u062d\u064a\u062d \u0641\u0648\u0631\u064a \u0645\u0639 \u0634\u0631\u062d \u0628\u0627\u0644\u0639\u0631\u0628\u064a\u0629 \u0648\u0627\u0644\u0645\u0635\u0637\u0644\u062d\u0627\u062a \u0627\u0644\u0625\u0646\u062c\u0644\u064a\u0632\u064a\u0629 \u0648\u0627\u062e\u062a\u0635\u0627\u0631 \u0627\u0644\u062d\u0644 \u0641\u064a \u0623\u0642\u0644 \u0645\u0646 15 \u062b\u0627\u0646\u064a\u0629.",
      labelChapter: "\u0627\u0644\u0634\u0627\u0628\u062a\u0631:",
      optChAll: "\u062c\u0645\u064a\u0639 \u0627\u0644\u0634\u0627\u0628\u062a\u0631\u0627\u062a (340)",
      optCh10: "\u0634\u0627\u0628\u062a\u0631 10 \u2014 \u0627\u0644\u062a\u0646\u0641\u0633 \u0627\u0644\u062e\u0644\u0648\u064a (90)",
      optCh12: "\u0634\u0627\u0628\u062a\u0631 12 \u2014 \u0627\u0644\u0627\u0646\u0642\u0633\u0627\u0645 \u0627\u0644\u0645\u062a\u0633\u0627\u0648\u064a \u0648\u062f\u0648\u0631\u0629 \u0627\u0644\u062e\u0644\u064a\u0629 (85)",
      optCh13: "\u0634\u0627\u0628\u062a\u0631 13 \u2014 \u0627\u0644\u0627\u0646\u0642\u0633\u0627\u0645 \u0627\u0644\u0645\u0646\u0635\u0651\u0641 \u0648\u0627\u0644\u062f\u0648\u0631\u0627\u062a \u0627\u0644\u062c\u0646\u0633\u064a\u0629 (85)",
      optCh14: "\u0634\u0627\u0628\u062a\u0631 14 \u2014 \u0627\u0644\u0648\u0631\u0627\u062b\u0629 \u0627\u0644\u0645\u0646\u062f\u0644\u064a\u0629 (80)",
      labelType: "\u0646\u0648\u0639 \u0627\u0644\u0633\u0624\u0627\u0644:",
      optTypeAll: "\u062c\u0645\u064a\u0639 \u0627\u0644\u0623\u0646\u0648\u0627\u0639",
      optTypePast: "\u0623\u0633\u0626\u0644\u0629 \u0633\u0646\u0648\u0627\u062a \u0633\u0627\u0628\u0642\u0629 (JUST) \u0641\u0642\u0637",
      optTypeFigure: "\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0635\u0648\u0631 \u0648\u0627\u0644\u0631\u0633\u0648\u0645\u0627\u062a \u0641\u0642\u0637",
      optTypeCalc: "\u0645\u0633\u0627\u0626\u0644 \u062d\u0633\u0627\u0628\u064a\u0629 \u0648\u0648\u0631\u0627\u062b\u064a\u0629",
      optTypeTrap: "\u0623\u0633\u0626\u0644\u0629 \u0645\u0641\u0627\u0647\u064a\u0645\u064a\u0629 \u0648\u0641\u062e\u0627\u062e",
      unattemptedOnly: "\u063a\u064a\u0631 \u0627\u0644\u0645\u062d\u0644\u0648\u0644\u0629 \u0641\u0642\u0637",
      reshuffleBtn: "\u0625\u0639\u0627\u062f\u0629 \u062e\u0644\u0637 \u0627\u0644\u0623\u0633\u0626\u0644\u0629",
      practiceEmptyText: "\u0644\u0627 \u062a\u0648\u062c\u062f \u0623\u0633\u0626\u0644\u0629 \u0645\u0637\u0627\u0628\u0642\u0629 \u0644\u0644\u0641\u0644\u0627\u062a\u0631 \u0627\u0644\u062d\u0627\u0644\u064a\u0629.",
      resetFiltersBtn: "\u0625\u0639\u0627\u062f\u0629 \u0636\u0628\u0637 \u0627\u0644\u0641\u0644\u0627\u062a\u0631",
      jumpToLabel: "\u0627\u0646\u062a\u0642\u0627\u0644 \u0625\u0644\u0649 \u0631\u0642\u0645:",
      jumpBtn: "\u0627\u0646\u062a\u0642\u0627\u0644",
      prevBtn: "\u0627\u0644\u0633\u0627\u0628\u0642",
      nextBtn: "\u0627\u0644\u062a\u0627\u0644\u064a",
      mockHeading: "\u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646\u0627\u062a \u0627\u0644\u062a\u062c\u0631\u064a\u0628\u064a\u0629 \u0627\u0644\u0631\u0633\u0645\u064a\u0629 (\u0627\u0644\u0646\u0645\u0627\u0630\u062c 1\u060c 2\u060c 3)",
      mockSubtitle: "\u064a\u062d\u062a\u0648\u064a \u0643\u0644 \u0627\u0645\u062a\u062d\u0627\u0646 \u0639\u0644\u0649 30 \u0633\u0624\u0627\u0644\u0627\u064b \u0628\u0627\u0644\u0636\u0628\u0637 \u0648\u0641\u0642 \u062a\u0648\u0632\u064a\u0639 \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646 \u0627\u0644\u062b\u0627\u0646\u064a \u0627\u0644\u0645\u0639\u062a\u0645\u062f \u0641\u064a JUST: 9 \u0634\u0627\u0628\u062a\u0631 10 + 7 \u0634\u0627\u0628\u062a\u0631 12 + 7 \u0634\u0627\u0628\u062a\u0631 13 + 7 \u0634\u0627\u0628\u062a\u0631 14.",
      mockTimerToggle: "\u062a\u0641\u0639\u064a\u0644 \u0627\u0644\u0645\u0624\u0642\u062a \u0627\u0644\u0631\u0633\u0645\u064a 40 \u062f\u0642\u064a\u0642\u0629 (\u062a\u0633\u0644\u064a\u0645 \u062a\u0644\u0642\u0627\u0626\u064a \u0639\u0646\u062f \u0627\u0646\u062a\u0647\u0627\u0621 \u0627\u0644\u0648\u0642\u062a 00:00)",
      mockSubmitBtn: "\u0625\u0646\u0647\u0627\u0621 \u0648\u062a\u0633\u0644\u064a\u0645 \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646",
      paletteTitle: "\u0644\u0648\u062d\u0629 \u0627\u0644\u062a\u0646\u0642\u0644 \u0628\u064a\u0646 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 (1\u201330)",
      legendCurrent: "\u0627\u0644\u0633\u0624\u0627\u0644 \u0627\u0644\u062d\u0627\u0644\u064a",
      legendAnswered: "\u062a\u0645\u062a \u0627\u0644\u0625\u062c\u0627\u0628\u0629",
      legendFlagged: "\u0645\u064f\u0639\u0644\u0651\u0645 \u0644\u0644\u0645\u0631\u0627\u062c\u0639\u0629",
      backToMocksBtn: "\u0627\u0644\u0639\u0648\u062f\u0629 \u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646\u0627\u062a",
      thScore: "\u0627\u0644\u0639\u0644\u0627\u0645\u0629",
      thOutOf: "\u0645\u0646 \u0623\u0635\u0644",
      thAccuracy: "\u0627\u0644\u062f\u0642\u0629 %",
      reviewFilterLabel: "\u062a\u0635\u0641\u064a\u0629 \u0627\u0644\u0645\u0631\u0627\u062c\u0639\u0629:",
      reviewFilterAll: "\u062c\u0645\u064a\u0639 \u0627\u0644\u0640 30 \u0633\u0624\u0627\u0644\u0627\u064b",
      reviewFilterWrong: "\u0627\u0644\u0623\u062e\u0637\u0627\u0621 \u0641\u0642\u0637",
      mistakesHeading: "\u0628\u0646\u0643 \u0627\u0644\u0623\u062e\u0637\u0627\u0621 \u0627\u0644\u0645\u0648\u062d\u0651\u062f \u2014 \u062d\u0644\u0642\u0629 \u0627\u0644\u0625\u062a\u0642\u0627\u0646",
      mistakesSubtitle: "\u0643\u0644 \u0633\u0624\u0627\u0644 \u062e\u0627\u0637\u0626 \u0623\u0648 \u063a\u064a\u0631 \u0645\u064f\u062c\u0627\u0628 \u0645\u0646 \u0628\u0646\u0643 \u0627\u0644\u062a\u062f\u0631\u064a\u0628 \u0623\u0648 \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646\u0627\u062a \u0627\u0644\u062a\u062c\u0631\u064a\u0628\u064a\u0629 \u064a\u0638\u0647\u0631 \u0647\u0646\u0627 \u062a\u0644\u0642\u0627\u0626\u064a\u0627\u064b \u062d\u062a\u0649 \u062a\u062a\u0642\u0646\u0647.",
      filterChapterLabel: "\u062a\u0635\u0641\u064a\u0629 \u0627\u0644\u0634\u0627\u0628\u062a\u0631:",
      optMistakesAll: "\u062c\u0645\u064a\u0639 \u0627\u0644\u0634\u0627\u0628\u062a\u0631\u0627\u062a",
      optMistakes10: "\u0634\u0627\u0628\u062a\u0631 10",
      optMistakes12: "\u0634\u0627\u0628\u062a\u0631 12",
      optMistakes13: "\u0634\u0627\u0628\u062a\u0631 13",
      optMistakes14: "\u0634\u0627\u0628\u062a\u0631 14",
      mistakesStartBtn: "\u0628\u062f\u0621 / \u0625\u0639\u0627\u062f\u0629 \u062e\u0644\u0637 \u062a\u062f\u0631\u064a\u0628 \u0627\u0644\u0623\u062e\u0637\u0627\u0621",
      mistakesZeroText: "\u062a\u0645 \u0625\u062a\u0642\u0627\u0646 \u062c\u0645\u064a\u0639 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u2014 \u0644\u0627 \u062a\u0648\u062c\u062f \u0623\u062e\u0637\u0627\u0621 \u0645\u062a\u0628\u0642\u064a\u0629 (0 \u0623\u062e\u0637\u0627\u0621)",
      mistakesChapterEmpty: "\u0644\u0627 \u062a\u0648\u062c\u062f \u0623\u062e\u0637\u0627\u0621 \u063a\u064a\u0631 \u0645\u064f\u062a\u0642\u064e\u0646\u0629 \u0641\u064a \u0647\u0630\u0627 \u0627\u0644\u0634\u0627\u0628\u062a\u0631.",
      showAllChaptersBtn: "\u0639\u0631\u0636 \u062c\u0645\u064a\u0639 \u0627\u0644\u0634\u0627\u0628\u062a\u0631\u0627\u062a",
      settingsHeading: "\u0627\u0644\u0625\u0639\u062f\u0627\u062f\u0627\u062a \u0648\u062d\u0641\u0638 \u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a",
      settingsSubtitle: "\u0627\u062d\u0641\u0638 \u0646\u0633\u062e\u0629 \u0627\u062d\u062a\u064a\u0627\u0637\u064a\u0629 \u0645\u0646 \u062a\u0642\u062f\u0651\u0645\u0643\u060c \u0623\u0648 \u0627\u0633\u062a\u0639\u062f \u0627\u0644\u062a\u0642\u062f\u0651\u0645 \u0645\u0646 \u0645\u0644\u0641 JSON \u0645\u062d\u0641\u0648\u0638\u060c \u0623\u0648 \u0623\u0639\u062f \u0636\u0628\u0637 \u0627\u0644\u062a\u0642\u062f\u0651\u0645 \u0627\u0644\u0645\u062d\u0644\u064a \u0628\u0627\u0644\u0643\u0627\u0645\u0644.",
      exportTitle: "\u062a\u0635\u062f\u064a\u0631 \u0645\u0644\u0641 \u0627\u0644\u062a\u0642\u062f\u0651\u0645 (JSON)",
      exportDesc: "\u062a\u0646\u0632\u064a\u0644 \u0646\u0633\u062e\u0629 \u0643\u0627\u0645\u0644\u0629 \u0645\u0646 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0645\u064f\u062a\u0642\u064e\u0646\u0629\u060c \u0648\u0628\u0646\u0643 \u0627\u0644\u0623\u062e\u0637\u0627\u0621\u060c \u0648\u0623\u0641\u0636\u0644 \u0639\u0644\u0627\u0645\u0627\u062a \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646\u0627\u062a \u0627\u0644\u062a\u062c\u0631\u064a\u0628\u064a\u0629 \u0648\u0645\u0631\u0627\u062c\u0639\u0627\u062a\u0647\u0627.",
      exportBtn: "\u062a\u0635\u062f\u064a\u0631 \u0645\u0644\u0641 \u0627\u0644\u062a\u0642\u062f\u0651\u0645 JSON",
      importTitle: "\u0627\u0633\u062a\u064a\u0631\u0627\u062f \u0645\u0644\u0641 \u0627\u0644\u062a\u0642\u062f\u0651\u0645 (JSON)",
      importDescPrefix: "\u0627\u0633\u062a\u0639\u0627\u062f\u0629 \u0627\u0644\u062a\u0642\u062f\u0651\u0645 \u0645\u0646 \u0645\u0644\u0641",
      importDescSuffix: "\u0645\u062d\u0641\u0648\u0638 \u0645\u0633\u0628\u0642\u0627\u064b. \u064a\u062a\u0645 \u0627\u0644\u062a\u062d\u0642\u0642 \u0645\u0646 \u0643\u0627\u0641\u0629 \u0627\u0644\u0645\u0639\u0631\u0651\u0641\u0627\u062a \u0648\u0627\u0644\u0639\u0644\u0627\u0645\u0627\u062a \u062a\u0644\u0642\u0627\u0626\u064a\u0627\u064b.",
      resetTitle: "\u0625\u0639\u0627\u062f\u0629 \u0636\u0628\u0637 \u062c\u0645\u064a\u0639 \u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a",
      resetDesc: "\u0645\u0633\u062d \u062c\u0645\u064a\u0639 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0645\u064f\u062a\u0642\u064e\u0646\u0629\u060c \u0648\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0623\u062e\u0637\u0627\u0621 \u0627\u0644\u0645\u0648\u062d\u062f\u0629\u060c \u0648\u0646\u062a\u0627\u0626\u062c \u0648\u0645\u0631\u0627\u062c\u0639\u0627\u062a \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646\u0627\u062a \u0627\u0644\u062a\u062c\u0631\u064a\u0628\u064a\u0629\u060c \u0648\u0627\u0644\u0645\u0624\u0642\u062a\u0627\u062a \u0646\u0647\u0627\u0626\u064a\u0627\u064b \u0645\u0646 \u0647\u0630\u0627 \u0627\u0644\u0645\u062a\u0635\u0641\u062d.",
      resetBtn: "\u0625\u0639\u0627\u062f\u0629 \u0636\u0628\u0637 \u0627\u0644\u062a\u0642\u062f\u0651\u0645",
      resetConfirmPrompt: "\u0647\u0644 \u0623\u0646\u062a \u0645\u062a\u0623\u0643\u062f\u061f \u0633\u064a\u0624\u062f\u064a \u0647\u0630\u0627 \u0625\u0644\u0649 \u0645\u0633\u062d \u062c\u0645\u064a\u0639 \u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u062a\u0642\u062f\u0651\u0645 \u0646\u0647\u0627\u0626\u064a\u0627\u064b \u0648\u0625\u0631\u062c\u0627\u0639 \u0627\u0644\u062c\u0627\u0647\u0632\u064a\u0629 \u0625\u0644\u0649 0.0%.",
      resetConfirmBtn: "\u062a\u0623\u0643\u064a\u062f \u0627\u0644\u0645\u0633\u062d \u0627\u0644\u0646\u0647\u0627\u0626\u064a",
      cancelBtn: "\u0625\u0644\u063a\u0627\u0621",
      footerLeft: "\u0627\u0644\u0628\u0646\u0643 \u0627\u0644\u0634\u0627\u0645\u0644 \u0644\u0644\u0627\u0645\u062a\u062d\u0627\u0646 \u0627\u0644\u062b\u0627\u0646\u064a HSS103BT \u2014 \u062c\u0627\u0645\u0639\u0629 \u0627\u0644\u0639\u0644\u0648\u0645 \u0648\u0627\u0644\u062a\u0643\u0646\u0648\u0644\u0648\u062c\u064a\u0627 \u0627\u0644\u0623\u0631\u062f\u0646\u064a\u0629 (JUST)",
      footerRight: "\u062d\u0641\u0638 \u0645\u062d\u0644\u064a \u0641\u064a \u0627\u0644\u0645\u062a\u0635\u0641\u062d (\u064a\u0639\u0645\u0644 \u0628\u062f\u0648\u0646 \u062e\u0627\u062f\u0645)",
      lightboxCloseLabel: "\u0625\u063a\u0644\u0627\u0642 \u0645\u0639\u0627\u064a\u0646\u0629 \u0627\u0644\u0634\u0643\u0644",
      lightboxDefaultCaption: "\u0645\u0639\u0627\u064a\u0646\u0629 \u0627\u0644\u0634\u0643\u0644"
    }
  };

  function tr(key) {
    var lang = runtime && runtime.lang === "ar" ? "ar" : "en";
    var dict = I18N[lang] || I18N.en;
    if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    return I18N.en[key] || "";
  }

  /* --------------------------------------------------------------------------
   * Pure Utility & Engine Functions (Node-testable, DOM-independent)
   * ----------------------------------------------------------------------- */

  var SNIPER_BLUEPRINT_DIST = { 10: 10, 12: 7, 13: 7, 14: 6 };

  function normalizeSniperQuestion(q) {
    if (!q || typeof q !== "object") return null;
    var cat = q.category || "conceptual_trap";
    if (q.type === "calc") cat = "calculation";
    else if (q.type === "figure") cat = "figure";
    else if (q.type === "past_exam") cat = "past_exam";
    else if (q.type === "conceptual") cat = "conceptual_trap";

    return {
      id: q.id,
      chapter: q.chapter,
      concept: q.concept || q.topic || "High-Yield",
      category: cat,
      isPastExam: Boolean(q.isPastExam || q.type === "past_exam"),
      isSniper: true,
      figureRef: q.figureRef || null,
      imagePath: q.imagePath || null,
      svgDiagram: q.svgDiagram || null,
      question: q.question,
      options: Array.isArray(q.options) ? q.options.slice() : [],
      correctAnswerText: q.correctAnswerText || q.answer,
      explanation: q.explanation || "",
      wrongReason: q.wrongReason || "",
      shortcut: q.shortcut || ""
    };
  }

  function getGlobalSniperQuestions() {
    var list = [];
    if (root && root.SNIPER_EXAM_DATA && Array.isArray(root.SNIPER_EXAM_DATA.questions)) {
      list = root.SNIPER_EXAM_DATA.questions;
    } else if (root && Array.isArray(root.SNIPER_EXAM_QUESTIONS)) {
      list = root.SNIPER_EXAM_QUESTIONS;
    }
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var n = normalizeSniperQuestion(list[i]);
      if (n && typeof n.id === "string") out.push(n);
    }
    return out;
  }

  function getGlobalGap60Questions() {
    var list = [];
    if (root && root.CAMPBELL_GAP60_DATA && Array.isArray(root.CAMPBELL_GAP60_DATA.questions)) {
      list = root.CAMPBELL_GAP60_DATA.questions;
    } else if (root && Array.isArray(root.CAMPBELL_GAP60_QUESTIONS)) {
      list = root.CAMPBELL_GAP60_QUESTIONS;
    }
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var q = list[i];
      if (q && typeof q.id === "string") {
        out.push(q);
      }
    }
    return out;
  }

  function createDefaultState() {
    return {
      version: 1,
      masteredIds: [],
      mistakesIds: [],
      mockBestScores: { "1": null, "2": null, "3": null },
      mockAttempts: { "1": null, "2": null, "3": null },
      sniperBestScore: null,
      sniperAttempt: null
    };
  }

  function buildQuestionIndex(bank) {
    var byId = Object.create(null);
    if (Array.isArray(bank)) {
      for (var i = 0; i < bank.length; i++) {
        var q = bank[i];
        if (q && typeof q.id === "string") {
          byId[q.id] = q;
        }
      }
    }
    var sniperList = getGlobalSniperQuestions();
    for (var s = 0; s < sniperList.length; s++) {
      var sq = sniperList[s];
      if (!byId[sq.id]) {
        byId[sq.id] = sq;
      }
    }
    var gapList = getGlobalGap60Questions();
    for (var g = 0; g < gapList.length; g++) {
      var gq = gapList[g];
      if (!byId[gq.id]) {
        byId[gq.id] = gq;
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

    var sniperScore = raw.sniperBestScore;
    if (typeof sniperScore === "number" && isFinite(sniperScore)) {
      var sClamped = Math.round(sniperScore);
      if (sClamped < 0) sClamped = 0;
      if (sClamped > 30) sClamped = 30;
      clean.sniperBestScore = sClamped;
    } else {
      clean.sniperBestScore = null;
    }
    clean.sniperAttempt = sanitizeMockAttempt(raw.sniperAttempt, "sniper", byId);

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
    var isExtraTrackOnly = typeof questionId === "string" &&
      (questionId.indexOf("sniper_") === 0 || questionId.indexOf("gap_") === 0);
    var nextMastered = state.masteredIds.filter(function (id) { return id !== questionId; });
    var nextMistakes = state.mistakesIds.filter(function (id) { return id !== questionId; });
    if (isCorrect) {
      if (!isExtraTrackOnly) {
        nextMastered.push(questionId);
      }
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
      },
      sniperBestScore: typeof state.sniperBestScore === "number" ? state.sniperBestScore : null,
      sniperAttempt: state.sniperAttempt || null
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
    var mainBankSet = Object.create(null);
    for (var bIdx = 0; bIdx < safeBank.length; bIdx++) {
      if (safeBank[bIdx] && typeof safeBank[bIdx].id === "string") {
        mainBankSet[safeBank[bIdx].id] = true;
      }
    }
    var masteredSet = Object.create(null);
    var mistakeSet = Object.create(null);
    var masteredCount = 0;
    for (var i = 0; i < state.masteredIds.length; i++) {
      var mId = state.masteredIds[i];
      if (!masteredSet[mId]) {
        masteredSet[mId] = true;
        if (safeBank.length === 0 || mainBankSet[mId]) {
          masteredCount += 1;
        }
      }
    }
    for (var j = 0; j < state.mistakesIds.length; j++) {
      mistakeSet[state.mistakesIds[j]] = true;
    }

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
    if (String(examId) === "sniper") {
      return getGlobalSniperQuestions();
    }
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
    var isSniper = String(examId) === "sniper";
    var numericId = isSniper ? "sniper" : Number(examId);
    var key = isSniper ? "sniper" : String(numericId);
    var distRef = isSniper ? SNIPER_BLUEPRINT_DIST : MOCK_BLUEPRINT_DIST;
    var byId = buildQuestionIndex(bank);

    var chapterBreakdown = {
      "10": { score: 0, total: distRef[10] },
      "12": { score: 0, total: distRef[12] },
      "13": { score: 0, total: distRef[13] },
      "14": { score: 0, total: distRef[14] }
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

    var attempt = {
      examId: numericId,
      score: score,
      total: gradedEntries.length,
      elapsedSeconds: typeof elapsedSeconds === "number" && elapsedSeconds >= 0 ? Math.round(elapsedSeconds) : 0,
      submittedAt: new Date().toISOString(),
      chapterBreakdown: chapterBreakdown,
      entries: gradedEntries
    };

    if (isSniper) {
      var prevSniperBest = typeof nextState.sniperBestScore === "number" ? nextState.sniperBestScore : null;
      nextState.sniperBestScore = prevSniperBest === null ? score : Math.max(prevSniperBest, score);
      nextState.sniperAttempt = attempt;
    } else {
      var prevBest = nextState.mockBestScores[key];
      var newBest = prevBest === null ? score : Math.max(prevBest, score);
      nextState.mockBestScores[key] = newBest;
      nextState.mockAttempts[key] = attempt;
    }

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
      },
      sniperBestScore: typeof state.sniperBestScore === "number" ? state.sniperBestScore : null,
      sniperAttempt: state.sniperAttempt || null
    };
  }

  function importProgressJson(jsonText, bank) {
    if (typeof jsonText !== "string" || !jsonText.trim()) {
      return { ok: false, errorCode: "empty", error: "Import failed: The selected file is empty." };
    }
    var parsed;
    try {
      parsed = JSON.parse(jsonText);
    } catch (err) {
      return { ok: false, errorCode: "syntax", errorDetail: err.message, error: "Import failed: Invalid JSON syntax (" + err.message + ")." };
    }
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { ok: false, errorCode: "root", error: "Import failed: JSON root must be an object." };
    }
    var hasExpectedFields =
      Array.isArray(parsed.masteredIds) ||
      Array.isArray(parsed.mistakesIds) ||
      (parsed.mockBestScores && typeof parsed.mockBestScores === "object");

    if (!hasExpectedFields) {
      return {
        ok: false,
        errorCode: "fields",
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

  function formatDurationWords(totalSeconds, lang) {
    var sec = Math.max(0, Math.floor(totalSeconds));
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    var sPad = s < 10 ? "0" + s : String(s);
    if (lang === "ar") {
      return m + " \u062f " + sPad + " \u062b";
    }
    return m + "m " + sPad + "s";
  }

  function formatCategoryLabel(category, lang) {
    if (lang === "ar") {
      if (category === "past_exam") return "\u0633\u0646\u0648\u0627\u062a \u0633\u0627\u0628\u0642\u0629";
      if (category === "figure") return "\u0633\u0624\u0627\u0644 \u0635\u0648\u0631\u0629";
      if (category === "calculation") return "\u0645\u0633\u0623\u0644\u0629 \u062d\u0633\u0627\u0628\u064a\u0629 / \u0648\u0631\u0627\u062b\u064a\u0629";
      if (category === "conceptual_trap") return "\u0645\u0641\u0627\u0647\u064a\u0645 / \u0641\u062e";
      return String(category || "");
    }
    if (category === "past_exam") return "Past Exam";
    if (category === "figure") return "Real Figure";
    if (category === "calculation") return "Calculation / Genetics";
    if (category === "conceptual_trap") return "Conceptual / Trap";
    return String(category || "");
  }

  function formatArabicMistakesCount(n) {
    if (n === 0) return "0 \u0623\u062e\u0637\u0627\u0621 \u063a\u064a\u0631 \u0645\u062a\u0642\u0646\u0629";
    if (n === 1) return "\u062e\u0637\u0623 \u0648\u0627\u062d\u062f \u063a\u064a\u0631 \u0645\u062a\u0642\u0646";
    if (n === 2) return "\u062e\u0637\u0622\u0646 \u063a\u064a\u0631 \u0645\u062a\u0642\u0646\u064a\u0646";
    if (n <= 10) return n + " \u0623\u062e\u0637\u0627\u0621 \u063a\u064a\u0631 \u0645\u062a\u0642\u0646\u0629";
    return n + " \u062e\u0637\u0623 \u063a\u064a\u0631 \u0645\u062a\u0642\u0646";
  }

  function formatRemainingSummary(stats, state, lang) {
    if (lang !== "ar") return stats.remainingSummary;

    var unmasteredTotal = Math.max(0, stats.totalQuestions - stats.masteredCount);
    var mistakesCount = stats.mistakesCount;
    var s1 = state.mockBestScores["1"] !== null ? state.mockBestScores["1"] : 0;
    var s2 = state.mockBestScores["2"] !== null ? state.mockBestScores["2"] : 0;
    var s3 = state.mockBestScores["3"] !== null ? state.mockBestScores["3"] : 0;
    var avgRatio = (s1 / 30 + s2 / 30 + s3 / 30) / 3;

    var incompleteMocksAr = [];
    if (state.mockBestScores["1"] === null) incompleteMocksAr.push("\u0627\u0644\u0646\u0645\u0648\u0630\u062c 1");
    else if (state.mockBestScores["1"] < 29) incompleteMocksAr.push("\u0627\u0644\u0646\u0645\u0648\u0630\u062c 1 (\u062a\u062d\u0633\u064a\u0646 " + state.mockBestScores["1"] + "/30)");
    if (state.mockBestScores["2"] === null) incompleteMocksAr.push("\u0627\u0644\u0646\u0645\u0648\u0630\u062c 2");
    else if (state.mockBestScores["2"] < 29) incompleteMocksAr.push("\u0627\u0644\u0646\u0645\u0648\u0630\u062c 2 (\u062a\u062d\u0633\u064a\u0646 " + state.mockBestScores["2"] + "/30)");
    if (state.mockBestScores["3"] === null) incompleteMocksAr.push("\u0627\u0644\u0646\u0645\u0648\u0630\u062c 3");
    else if (state.mockBestScores["3"] < 29) incompleteMocksAr.push("\u0627\u0644\u0646\u0645\u0648\u0630\u062c 3 (\u062a\u062d\u0633\u064a\u0646 " + state.mockBestScores["3"] + "/30)");

    var parts = [];
    if (unmasteredTotal > 0) {
      parts.push("\u0625\u062a\u0642\u0627\u0646 " + unmasteredTotal + " \u0633\u0624\u0627\u0644 \u0625\u0636\u0627\u0641\u064a");
    }
    if (mistakesCount > 0) {
      parts.push("\u062a\u0635\u0641\u064a\u0629 " + formatArabicMistakesCount(mistakesCount));
    }
    if (!stats.allMocksCompleted || avgRatio < 0.97) {
      if (incompleteMocksAr.length > 0) {
        parts.push("\u062a\u062d\u0642\u064a\u0642 \u0645\u0639\u062f\u0644 \u226597% (\u226529/30) \u0641\u064a \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646\u0627\u062a \u0627\u0644\u062a\u062c\u0631\u064a\u0628\u064a\u0629 \u0627\u0644\u062b\u0644\u0627\u062b\u0629 (" + incompleteMocksAr.join("\u060c ") + ")");
      } else {
        parts.push("\u0631\u0641\u0639 \u0645\u0639\u062f\u0644 \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646\u0627\u062a \u0627\u0644\u062a\u062c\u0631\u064a\u0628\u064a\u0629 \u0625\u0644\u0649 \u226597% (\u0631\u0641\u0639 \u0623\u062d\u062f \u0627\u0644\u0646\u0645\u0627\u0630\u062c \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0625\u0644\u0649 30/30)");
      }
    }

    if (parts.length === 0) {
      return "\u062a\u0645 \u062a\u062d\u0642\u064a\u0642 \u062c\u0627\u0647\u0632\u064a\u0629 100% (30/30): \u062a\u0645 \u0625\u062a\u0642\u0627\u0646 \u062c\u0645\u064a\u0639 \u0627\u0644\u0640 340 \u0633\u0624\u0627\u0644\u0627\u064b\u060c 0 \u0623\u062e\u0637\u0627\u0621 \u0645\u062a\u0628\u0642\u064a\u0629\u060c \u0648\u0625\u062a\u0645\u0627\u0645 \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646\u0627\u062a \u0627\u0644\u062a\u062c\u0631\u064a\u0628\u064a\u0629.";
    }
    return "\u0627\u0644\u0645\u062a\u0628\u0642\u064a \u0644\u0644\u0648\u0635\u0648\u0644 \u0625\u0644\u0649 100% (30/30): " + parts.join("\u061b ") + ".";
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
    lang: "en",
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
    },

    study: {
      activeChapter: 10,
      answers: Object.create(null)
    },

    review: {
      activeTab: "ch10"
    },

    gap60: {
      chapter: "all",
      queue: [],
      index: 0,
      answers: Object.create(null)
    },

    status: {
      importFeedback: null,
      resetDone: false
    }
  };

  function readSavedLang() {
    try {
      if (typeof localStorage === "undefined") return "en";
      var saved = localStorage.getItem(LANG_STORAGE_KEY);
      return saved === "ar" ? "ar" : "en";
    } catch (err) {
      return "en";
    }
  }

  function writeSavedLang(lang) {
    try {
      if (typeof localStorage === "undefined") return;
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (err) {
      // Ignore storage write errors in restricted browsing modes
    }
  }

  function applyStaticTranslations() {
    var lang = runtime.lang === "ar" ? "ar" : "en";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = tr("pageTitle");

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      var key = node.getAttribute("data-i18n");
      if (key) {
        node.textContent = tr(key);
      }
    }

    var switcher = document.querySelector(".lang-switcher");
    if (switcher) {
      switcher.setAttribute("aria-label", tr("langSwitcherLabel"));
    }
    var palettePanel = document.querySelector(".mock-palette-panel");
    if (palettePanel) {
      palettePanel.setAttribute("aria-label", tr("paletteTitle"));
    }
    var lightboxClose = el("lightbox-close-btn");
    if (lightboxClose) {
      lightboxClose.setAttribute("aria-label", tr("lightboxCloseLabel"));
    }

    var enBtn = el("lang-btn-en");
    var arBtn = el("lang-btn-ar");
    if (enBtn && arBtn) {
      if (lang === "ar") {
        enBtn.classList.remove("active");
        enBtn.setAttribute("aria-pressed", "false");
        arBtn.classList.add("active");
        arBtn.setAttribute("aria-pressed", "true");
      } else {
        arBtn.classList.remove("active");
        arBtn.setAttribute("aria-pressed", "false");
        enBtn.classList.add("active");
        enBtn.setAttribute("aria-pressed", "true");
      }
    }
  }

  function formatImportError(res, lang) {
    if (lang !== "ar") return res.error;
    if (res.errorCode === "empty") return "\u0641\u0634\u0644 \u0627\u0644\u0627\u0633\u062a\u064a\u0631\u0627\u062f: \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0645\u062d\u062f\u062f \u0641\u0627\u0631\u063a.";
    if (res.errorCode === "syntax") return "\u0641\u0634\u0644 \u0627\u0644\u0627\u0633\u062a\u064a\u0631\u0627\u062f: \u0635\u064a\u063a\u0629 JSON \u063a\u064a\u0631 \u0635\u0627\u0644\u062d\u0629 (" + (res.errorDetail || "") + ").";
    if (res.errorCode === "root") return "\u0641\u0634\u0644 \u0627\u0644\u0627\u0633\u062a\u064a\u0631\u0627\u062f: \u064a\u062c\u0628 \u0623\u0646 \u064a\u0643\u0648\u0646 \u062c\u0630\u0631 \u0645\u0644\u0641 JSON \u0643\u0627\u0626\u0646\u0627\u064b (object).";
    if (res.errorCode === "fields") return "\u0641\u0634\u0644 \u0627\u0644\u0627\u0633\u062a\u064a\u0631\u0627\u062f: \u0627\u0644\u0645\u0644\u0641 \u0644\u0627 \u064a\u062d\u062a\u0648\u064a \u0639\u0644\u0649 \u062d\u0642\u0648\u0644 \u062a\u0642\u062f\u0651\u0645 HSS103BT \u0635\u0627\u0644\u062d\u0629.";
    if (res.errorCode === "read") return "\u0641\u0634\u0644 \u0627\u0644\u0627\u0633\u062a\u064a\u0631\u0627\u062f: \u062a\u0639\u0630\u0651\u0631\u062a \u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0645\u062d\u062f\u062f.";
    return res.error;
  }

  function refreshSettingsStatusMessages() {
    var ar = runtime.lang === "ar";
    if (runtime.status.importFeedback) {
      var fb = runtime.status.importFeedback;
      if (fb.ok) {
        var msg = ar
          ? ("\u062a\u0645 \u0627\u0633\u062a\u064a\u0631\u0627\u062f \u0627\u0644\u062a\u0642\u062f\u0651\u0645 \u0628\u0646\u062c\u0627\u062d (" + fb.mastered + " \u0645\u064f\u062a\u0642\u064e\u0646\u060c " + fb.mistakes + " \u0623\u062e\u0637\u0627\u0621).")
          : ("Progress imported successfully (" + fb.mastered + " mastered, " + fb.mistakes + " mistakes).");
        setInlineStatus("settings-import-status", msg, "inline-notice-ok");
      } else {
        setInlineStatus("settings-import-status", formatImportError(fb, runtime.lang), "inline-notice-err");
      }
    }
    if (runtime.status.resetDone) {
      var rMsg = ar
        ? "\u062a\u0645 \u0645\u0633\u062d \u062c\u0645\u064a\u0639 \u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u062a\u0642\u062f\u0651\u0645 \u0646\u0647\u0627\u0626\u064a\u0627\u064b (\u0627\u0644\u062c\u0627\u0647\u0632\u064a\u0629 0.0%)."
        : "All saved progress has been permanently reset (0.0% Readiness).";
      setInlineStatus("settings-reset-status", rMsg, "inline-notice-ok");
    }
  }

  function setLanguage(lang) {
    var normalized = lang === "ar" ? "ar" : "en";
    runtime.lang = normalized;
    writeSavedLang(normalized);
    applyStaticTranslations();
    renderReadinessStrip();
    if (runtime.activeMode === "practice") {
      renderPracticeView();
    } else if (runtime.activeMode === "mock") {
      renderMockView();
    } else if (runtime.activeMode === "mistakes") {
      renderMistakesView();
    } else if (runtime.activeMode === "study") {
      renderStudyView();
    } else if (runtime.activeMode === "review") {
      renderReviewView();
    } else if (runtime.activeMode === "gap60") {
      renderGap60View();
    }
    refreshSettingsStatusMessages();
  }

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
    var ar = runtime.lang === "ar";

    var tagCh = document.createElement("span");
    tagCh.className = "meta-tag meta-tag-navy";
    tagCh.textContent = (ar ? "\u0634\u0627\u0628\u062a\u0631 " : "Ch ") + q.chapter + " (" + q.concept + ")";
    container.appendChild(tagCh);

    var tagCat = document.createElement("span");
    tagCat.className = "meta-tag";
    tagCat.textContent = formatCategoryLabel(q.category, runtime.lang);
    container.appendChild(tagCat);

    if (q.isPastExam) {
      var tagPast = document.createElement("span");
      tagPast.className = "meta-tag meta-tag-past";
      tagPast.textContent = ar ? "\u0627\u0645\u062a\u062d\u0627\u0646 JUST \u0633\u0627\u0628\u0642" : "Past JUST Exam";
      container.appendChild(tagPast);
    }

    var tagId = document.createElement("span");
    tagId.className = "meta-tag";
    tagId.textContent = (ar ? "\u0627\u0644\u0631\u0645\u0632: " : "ID: ") + q.id;
    container.appendChild(tagId);
  }

  function renderFigureBox(container, q) {
    clearNode(container);
    if (!q.imagePath && !q.svgDiagram) {
      container.classList.add("hidden");
      return;
    }

    var ar = runtime.lang === "ar";
    container.classList.remove("hidden");
    var captionText = q.figureRef
      ? ((ar ? "\u0645\u0631\u062c\u0639 \u0627\u0644\u0634\u0643\u0644: " : "Figure Ref: ") + q.figureRef)
      : (ar ? "\u0634\u0643\u0644 \u0645\u0646 \u0627\u0644\u0645\u0627\u062f\u0629" : "Course Figure");

    if (q.svgDiagram) {
      var wrap = document.createElement("div");
      wrap.className = "sniper-svg-wrap";
      wrap.innerHTML = q.svgDiagram;
      container.appendChild(wrap);

      var svgCapRow = document.createElement("div");
      svgCapRow.className = "figure-caption-row";
      var svgCapSpan = document.createElement("span");
      svgCapSpan.textContent = captionText;
      svgCapRow.appendChild(svgCapSpan);
      container.appendChild(svgCapRow);
      return;
    }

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
    zoomHint.textContent = ar ? "\u0627\u0646\u0642\u0631 \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u0644\u0644\u062a\u0643\u0628\u064a\u0631" : "Click image to enlarge";
    capRow.appendChild(zoomHint);

    container.appendChild(capRow);
  }

  function renderFeedbackPanel(panel, q, chosenText, isCorrect) {
    clearNode(panel);
    panel.classList.remove("hidden", "feedback-correct", "feedback-wrong");
    panel.classList.add(isCorrect ? "feedback-correct" : "feedback-wrong");

    var statusHeading = document.createElement("p");
    statusHeading.className = "feedback-status-heading";
    statusHeading.textContent = isCorrect ? "\u0625\u062c\u0627\u0628\u0629 \u0635\u062d\u064a\u062d\u0629 (Correct)" : "\u0625\u062c\u0627\u0628\u0629 \u062e\u0627\u0637\u0626\u0629 (Incorrect)";
    panel.appendChild(statusHeading);

    var rationale = document.createElement("p");
    rationale.className = "feedback-rationale-row";
    if (isCorrect) {
      rationale.textContent = "\u0627\u062e\u062a\u064a\u0627\u0631\u0643 \u00ab" + chosenText + "\u00bb \u0647\u0648 \u0627\u0644\u062e\u064a\u0627\u0631 \u0627\u0644\u0635\u062d\u064a\u062d.";
    } else if (chosenText === null) {
      rationale.textContent = "\u0644\u0645 \u062a\u0642\u0645 \u0628\u0627\u062e\u062a\u064a\u0627\u0631 \u0625\u062c\u0627\u0628\u0629 (Unanswered). \u0627\u0644\u0625\u062c\u0627\u0628\u0629 \u0627\u0644\u0635\u062d\u064a\u062d\u0629 \u0647\u064a: \u00ab" + q.correctAnswerText + "\u00bb.";
    } else {
      rationale.textContent = "\u062e\u064a\u0627\u0631\u0643 \u00ab" + chosenText + "\u00bb \u063a\u064a\u0631 \u0635\u062d\u064a\u062d\u060c \u0628\u064a\u0646\u0645\u0627 \u0627\u0644\u062e\u064a\u0627\u0631 \u0627\u0644\u0635\u062d\u064a\u062d \u0647\u0648: \u00ab" + q.correctAnswerText + "\u00bb.";
    }
    panel.appendChild(rationale);

    var richHtml = Boolean(q.isSniper || q.isGap60 || q.isRichHtml);
    if (!isCorrect && q.wrongReason) {
      var trapNote = document.createElement("p");
      trapNote.className = "feedback-rationale-row";
      if (richHtml) {
        trapNote.innerHTML = "<strong>\u0633\u0628\u0628 \u0627\u0644\u062e\u0637\u0623 / \u0627\u0644\u0641\u062e:</strong> " + q.wrongReason;
      } else {
        trapNote.textContent = q.wrongReason;
      }
      panel.appendChild(trapNote);
    }

    var expBody = document.createElement("p");
    expBody.className = "feedback-explanation-body";
    if (richHtml) {
      expBody.innerHTML = q.explanation || "";
    } else {
      expBody.textContent = q.explanation || "";
    }
    panel.appendChild(expBody);

    var shortcutBox = document.createElement("div");
    shortcutBox.className = "shortcut-callout";

    var shortcutTitle = document.createElement("span");
    shortcutTitle.className = "shortcut-label";
    shortcutTitle.textContent = "<15-Second Exam Shortcut>";
    shortcutBox.appendChild(shortcutTitle);

    var shortcutText = document.createElement("span");
    if (richHtml) {
      shortcutText.innerHTML = q.shortcut || "";
    } else {
      shortcutText.textContent = q.shortcut || "";
    }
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
    var fallback = tr("lightboxDefaultCaption");
    img.src = src;
    img.alt = caption || fallback;
    cap.textContent = caption || fallback;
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
    var ar = runtime.lang === "ar";

    el("readiness-percent").textContent = stats.total.toFixed(1) + "%";
    el("readiness-projected").textContent = ar
      ? ("(\u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u0645\u062a\u0648\u0642\u0639\u0629: " + stats.projectedScore.toFixed(1) + " / 30)")
      : ("(Projected: " + stats.projectedScore.toFixed(1) + " / 30)");
    el("readiness-meter-fill").style.width = stats.total.toFixed(1) + "%";

    el("top-mistakes-count").textContent = String(stats.mistakesCount);
    el("nav-mistakes-count").textContent = String(stats.mistakesCount);

    el("weight-coverage-val").textContent = stats.coverageWeight.toFixed(1) + " / 70.0";
    el("weight-coverage-sub").textContent = ar
      ? ("\u062a\u0645 \u0625\u062a\u0642\u0627\u0646 " + stats.masteredCount + " \u0645\u0646 " + stats.totalQuestions)
      : (stats.masteredCount + " of " + stats.totalQuestions + " mastered");

    el("weight-clearance-val").textContent = stats.clearanceWeight.toFixed(1) + " / 20.0";
    el("weight-clearance-sub").textContent = ar
      ? formatArabicMistakesCount(stats.mistakesCount)
      : (stats.mistakesCount + " unresolved mistake" + (stats.mistakesCount === 1 ? "" : "s"));

    el("weight-mock-val").textContent = stats.mockWeight.toFixed(1) + " / 10.0";
    el("weight-mock-sub").textContent = ar
      ? ("\u0645\u062a\u0648\u0633\u0637 \u0623\u0641\u0636\u0644 \u0627\u0644\u062a\u062c\u0631\u064a\u0628\u064a\u0629: " + stats.avgMockScore.toFixed(1) + " / 30")
      : ("Mocks best avg: " + stats.avgMockScore.toFixed(1) + " / 30");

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
        (ar ? "\u0634\u0627\u0628\u062a\u0631 " : "Chapter ") + ch.chapter,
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
      ar ? "\u0627\u0644\u0645\u062c\u0645\u0648\u0639" : "Total",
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

    el("readiness-remaining-line").textContent = formatRemainingSummary(stats, runtime.state, runtime.lang);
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

    var modes = ["practice", "mock", "mistakes", "study", "review", "gap60", "settings"];
    for (var i = 0; i < modes.length; i++) {
      var m = modes[i];
      var view = el("view-" + m);
      var tab = el("nav-tab-" + m);
      if (!view || !tab) continue;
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
    } else if (targetMode === "study") {
      renderStudyView();
    } else if (targetMode === "review") {
      renderReviewView();
    } else if (targetMode === "gap60") {
      renderGap60View();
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
    var ar = runtime.lang === "ar";
    el("practice-counter-text").textContent = ar
      ? ("\u0627\u0644\u0633\u0624\u0627\u0644 " + (runtime.practice.index + 1) + " \u0645\u0646 " + queue.length)
      : ("Question " + (runtime.practice.index + 1) + " of " + queue.length);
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
      examId: String(examId) === "sniper" ? "sniper" : Number(examId),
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
    var ar = runtime.lang === "ar";
    if (!runtime.mock.session.timed) {
      readout.textContent = ar ? "\u0628\u062f\u0648\u0646 \u0645\u0624\u0642\u062a" : "Untimed";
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
    var sniperHost = el("mock-sniper-container");
    var container = el("mock-exam-cards");
    if (sniperHost) clearNode(sniperHost);
    clearNode(container);
    var ar = runtime.lang === "ar";

    // Dedicated High-Probability 30-Question Sniper Exam Card
    var sniperBest = typeof runtime.state.sniperBestScore === "number" ? runtime.state.sniperBestScore : null;
    var sniperAttempt = runtime.state.sniperAttempt || null;
    var sniperCard = document.createElement("div");
    sniperCard.className = "mock-row-card sniper-row-card";

    var sInfo = document.createElement("div");
    var sBadgeKicker = document.createElement("span");
    sBadgeKicker.className = "sniper-badge-kicker";
    sBadgeKicker.textContent = ar ? "امتحان التوقعات عالي الدقة" : "HIGH-PROBABILITY SNIPER EXAM";
    sInfo.appendChild(sBadgeKicker);

    var sTitle = document.createElement("h3");
    sTitle.className = "sniper-row-title";
    sTitle.textContent = ar
      ? "\u0627\u0645\u062a\u062d\u0627\u0646 \u0627\u0644\u062a\u0648\u0642\u0639\u0627\u062a \u0627\u0644\u062d\u0627\u0633\u0645 \u2014 JUST Second Sniper Exam"
      : "JUST Second Exam \u2014 30-Question High-Probability Sniper Exam";
    sInfo.appendChild(sTitle);

    var sMetaLine = document.createElement("div");
    sMetaLine.className = "mock-row-meta";
    sMetaLine.textContent = ar
      ? "30 \u0633\u0624\u0627\u0644\u0627\u064b (10 \u0634\u0627\u0628\u062a\u0631 10 + 7 \u0634\u0627\u0628\u062a\u0631 12 + 7 \u0634\u0627\u0628\u062a\u0631 13 + 6 \u0634\u0627\u0628\u062a\u0631 14) | 10 \u0631\u0633\u0648\u0645\u0627\u062a \u0645\u0624\u0634\u0631\u0629"
      : "30 Questions (10 Ch 10 + 7 Ch 12 + 7 Ch 13 + 6 Ch 14) | 10 Labeled SVG Figures";
    sInfo.appendChild(sMetaLine);
    sniperCard.appendChild(sInfo);

    var sActions = document.createElement("div");
    sActions.className = "mock-row-actions";

    var sBestBadge = document.createElement("span");
    sBestBadge.className = "mock-score-badge";
    if (ar) {
      sBestBadge.textContent = sniperBest !== null ? ("\u0623\u0639\u0644\u0649 \u0639\u0644\u0627\u0645\u0629: " + sniperBest + " / 30") : "\u0623\u0639\u0644\u0649 \u0639\u0644\u0627\u0645\u0629: \u0644\u0645 \u064a\u064f\u0642\u062f\u0651\u0645 \u0628\u0639\u062f";
    } else {
      sBestBadge.textContent = sniperBest !== null ? ("Best Score: " + sniperBest + " / 30") : "Best Score: Not Taken";
    }
    sActions.appendChild(sBestBadge);

    if (sniperAttempt) {
      var sReviewBtn = document.createElement("button");
      sReviewBtn.type = "button";
      sReviewBtn.className = "btn btn-secondary";
      sReviewBtn.textContent = ar
        ? ("\u0639\u0631\u0636 \u0627\u0644\u0645\u0631\u0627\u062c\u0639\u0629 (" + sniperAttempt.score + "/30)")
        : ("View Last Review (" + sniperAttempt.score + "/30)");
      sReviewBtn.addEventListener("click", function () {
        runtime.mock.reviewExamId = "sniper";
        runtime.mock.reviewFilter = "all";
        renderMockView();
      });
      sActions.appendChild(sReviewBtn);
    }

    var sStartBtn = document.createElement("button");
    sStartBtn.type = "button";
    sStartBtn.id = "mock-sniper-start-btn";
    sStartBtn.className = "btn btn-primary";
    if (ar) {
      sStartBtn.textContent = sniperBest !== null ? "\u0625\u0639\u0627\u062f\u0629 \u0627\u0645\u062a\u062d\u0627\u0646 \u0627\u0644\u062a\u0648\u0642\u0639\u0627\u062a" : "\u0628\u062f\u0621 \u0627\u0645\u062a\u062d\u0627\u0646 \u0627\u0644\u062a\u0648\u0642\u0639\u0627\u062a (30 \u0633\u0624\u0627\u0644\u0627\u064b)";
    } else {
      sStartBtn.textContent = sniperBest !== null ? "Retake Sniper Exam" : "Start Sniper Exam (30 Qs)";
    }
    sStartBtn.addEventListener("click", function () {
      startMockExam("sniper");
    });
    sActions.appendChild(sStartBtn);

    sniperCard.appendChild(sActions);
    if (sniperHost) {
      sniperHost.appendChild(sniperCard);
    } else {
      container.appendChild(sniperCard);
    }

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
        title.textContent = (ar ? "\u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646 \u0627\u0644\u062a\u062c\u0631\u064a\u0628\u064a \u0627\u0644\u0631\u0633\u0645\u064a " : "Official Mock Exam ") + examId;
        info.appendChild(title);

        var metaLine = document.createElement("div");
        metaLine.className = "mock-row-meta";
        metaLine.textContent = ar
          ? "30 \u0633\u0624\u0627\u0644\u0627\u064b (9 \u0634\u0627\u0628\u062a\u0631 10 + 7 \u0634\u0627\u0628\u062a\u0631 12 + 7 \u0634\u0627\u0628\u062a\u0631 13 + 7 \u0634\u0627\u0628\u062a\u0631 14) | \u0627\u0644\u062a\u0648\u0632\u064a\u0639 \u0627\u0644\u0631\u0633\u0645\u064a"
          : "30 Questions (9 Ch 10 + 7 Ch 12 + 7 Ch 13 + 7 Ch 14) | Official Blueprint";
        info.appendChild(metaLine);
        card.appendChild(info);

        var actions = document.createElement("div");
        actions.className = "mock-row-actions";

        var badge = document.createElement("span");
        badge.className = "mock-score-badge";
        if (ar) {
          badge.textContent = best !== null ? ("\u0623\u0639\u0644\u0649 \u0639\u0644\u0627\u0645\u0629: " + best + " / 30") : "\u0623\u0639\u0644\u0649 \u0639\u0644\u0627\u0645\u0629: \u0644\u0645 \u064a\u064f\u0642\u062f\u0651\u0645 \u0628\u0639\u062f";
        } else {
          badge.textContent = best !== null ? ("Best Score: " + best + " / 30") : "Best Score: Not Taken";
        }
        actions.appendChild(badge);

        if (attempt) {
          var reviewBtn = document.createElement("button");
          reviewBtn.type = "button";
          reviewBtn.className = "btn btn-secondary";
          reviewBtn.textContent = ar
            ? ("\u0639\u0631\u0636 \u0627\u0644\u0645\u0631\u0627\u062c\u0639\u0629 \u0627\u0644\u0623\u062e\u064a\u0631\u0629 (" + attempt.score + "/30)")
            : ("View Last Review (" + attempt.score + "/30)");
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
        if (ar) {
          startBtn.textContent = best !== null ? ("\u0625\u0639\u0627\u062f\u0629 \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646 " + examId) : ("\u0628\u062f\u0621 \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646 " + examId);
        } else {
          startBtn.textContent = best !== null ? "Retake Exam " + examId : "Start Exam " + examId;
        }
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
    var ar = runtime.lang === "ar";

    var q = session.questions[session.currentIndex];
    if (String(session.examId) === "sniper") {
      el("mock-active-title").textContent = ar
        ? "\u0627\u0645\u062a\u062d\u0627\u0646 \u0627\u0644\u062a\u0648\u0642\u0639\u0627\u062a \u0627\u0644\u062d\u0627\u0633\u0645 \u2014 JUST Sniper Exam"
        : "JUST Second Sniper Exam (30 Questions)";
    } else {
      el("mock-active-title").textContent = (ar ? "\u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646 \u0627\u0644\u062a\u062c\u0631\u064a\u0628\u064a \u0627\u0644\u0631\u0633\u0645\u064a " : "Official Mock Exam ") + session.examId;
    }
    el("mock-active-progress").textContent = ar
      ? ("\u0627\u0644\u0633\u0624\u0627\u0644 " + (session.currentIndex + 1) + " \u0645\u0646 " + session.questions.length)
      : ("Question " + (session.currentIndex + 1) + " of " + session.questions.length);
    updateMockTimerDisplay();

    var isFlagged = Boolean(session.flaggedIds[q.id]);
    el("mock-flag-btn").textContent = ar
      ? (isFlagged ? "\u0625\u0644\u063a\u0627\u0621 \u0627\u0644\u062a\u0645\u064a\u064a\u0632" : "\u062a\u0645\u064a\u064a\u0632 \u0644\u0644\u0645\u0631\u0627\u062c\u0639\u0629")
      : (isFlagged ? "Unflag Question" : "Flag for Review");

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
    var isSniper = key === "sniper";
    var attempt = isSniper ? runtime.state.sniperAttempt : runtime.state.mockAttempts[key];
    if (!attempt) {
      runtime.mock.reviewExamId = null;
      renderMockView();
      return;
    }

    var ar = runtime.lang === "ar";
    var pct = attempt.total > 0 ? ((attempt.score / attempt.total) * 100).toFixed(1) : "0.0";
    if (isSniper) {
      el("mock-review-title").textContent = ar
        ? "\u0627\u0645\u062a\u062d\u0627\u0646 \u0627\u0644\u062a\u0648\u0642\u0639\u0627\u062a \u0627\u0644\u062d\u0627\u0633\u0645 \u2014 \u0627\u0644\u0646\u062a\u064a\u062c\u0629 \u0648\u0627\u0644\u0645\u0631\u0627\u062c\u0639\u0629"
        : "JUST Second Sniper Exam \u2014 Post-Exam Verdict & Review";
    } else {
      el("mock-review-title").textContent = ar
        ? ("\u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646 \u0627\u0644\u062a\u062c\u0631\u064a\u0628\u064a \u0627\u0644\u0631\u0633\u0645\u064a " + attempt.examId + " \u2014 \u0645\u0631\u0627\u062c\u0639\u0629 \u0645\u0627 \u0628\u0639\u062f \u0627\u0644\u062a\u0633\u0644\u064a\u0645")
        : ("Official Mock Exam " + attempt.examId + " \u2014 Post-Exam Review");
    }
    el("mock-review-summary-line").textContent = ar
      ? ("\u0627\u0644\u0639\u0644\u0627\u0645\u0629: " + attempt.score + " / " + attempt.total + " (" + pct + "%) | \u0627\u0644\u0648\u0642\u062a \u0627\u0644\u0645\u0633\u062a\u063a\u0631\u0642: " + formatDurationWords(attempt.elapsedSeconds, "ar"))
      : ("Score: " + attempt.score + " / " + attempt.total + " (" + pct + "%) | Time Taken: " + formatDurationWords(attempt.elapsedSeconds, "en"));

    var verdictBanner = el("mock-review-verdict-banner");
    if (verdictBanner) {
      if (isSniper) {
        verdictBanner.className = "verdict-banner";
        if (attempt.score >= 27) {
          verdictBanner.classList.add("verdict-banner-ready");
          verdictBanner.textContent = ar
            ? ("\u062a\u0642\u064a\u064a\u0645 \u0627\u0644\u062c\u0627\u0647\u0632\u064a\u0629: \u0645\u0645\u062a\u0627\u0632 (" + attempt.score + "/30) \u2014 \u0623\u0646\u062a \u062c\u0627\u0647\u0632 \u0644\u062d\u0635\u062f 30/30. \u0631\u0627\u062c\u0639 \u0623\u064a \u0623\u062e\u0637\u0627\u0621 \u0645\u062a\u0628\u0642\u064a\u0629 \u0641\u064a \u0628\u0646\u0643 \u0627\u0644\u0623\u062e\u0637\u0627\u0621.")
            : ("Exam Verdict: READY FOR 30/30 (" + attempt.score + "/30). Any missed questions were synced to your Mistakes Bank.");
        } else if (attempt.score >= 21) {
          verdictBanner.classList.add("verdict-banner-close");
          verdictBanner.textContent = ar
            ? ("\u062a\u0642\u064a\u064a\u0645 \u0627\u0644\u062c\u0627\u0647\u0632\u064a\u0629: \u0642\u0631\u064a\u0628 \u0645\u0646 \u0627\u0644\u0643\u0645\u0627\u0644 (" + attempt.score + "/30) \u2014 \u062a\u0645 \u062a\u0631\u062d\u064a\u0644 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u062e\u0627\u0637\u0626\u0629 \u0625\u0644\u0649 \u0628\u0646\u0643 \u0627\u0644\u0623\u062e\u0637\u0627\u0621 \u0644\u0625\u062a\u0642\u0627\u0646\u0647\u0627 \u0641\u0648\u0631\u0627\u064b.")
            : ("Exam Verdict: CLOSE TO TARGET (" + attempt.score + "/30). Review wrong answers below and drill them in Mode 3 Mistakes Bank.");
        } else {
          verdictBanner.classList.add("verdict-banner-needs");
          verdictBanner.textContent = ar
            ? ("\u062a\u0642\u064a\u064a\u0645 \u0627\u0644\u062c\u0627\u0647\u0632\u064a\u0629: \u064a\u062d\u062a\u0627\u062c \u0645\u0631\u0627\u062c\u0639\u0629 \u0641\u062e\u0627\u062e \u0627\u0644\u062a\u0643\u0646\u0648 (" + attempt.score + "/30) \u2014 \u0631\u0627\u062c\u0639 \u0642\u0627\u0626\u0645\u0629 Deadly 15 Traps \u0648\u0623\u062a\u0642\u0646 \u0627\u0644\u0623\u062e\u0637\u0627\u0621 \u0627\u0644\u0645\u0631\u062d\u0644\u0629.")
            : ("Exam Verdict: REVIEW DEADLY 15 TRAPS (" + attempt.score + "/30). All missed questions have been synced to your Mistakes Bank.");
        }
      } else {
        verdictBanner.className = "verdict-banner hidden";
        verdictBanner.textContent = "";
      }
    }

    var distRef = isSniper ? SNIPER_BLUEPRINT_DIST : MOCK_BLUEPRINT_DIST;
    var tbody = el("mock-review-chapter-tbody");
    clearNode(tbody);
    for (var c = 0; c < CHAPTER_ORDER.length; c++) {
      var ch = CHAPTER_ORDER[c];
      var b = attempt.chapterBreakdown[String(ch)] || { score: 0, total: distRef[ch] };
      var acc = b.total > 0 ? ((b.score / b.total) * 100).toFixed(1) + "%" : "0.0%";

      var tr = document.createElement("tr");
      var cells = [(ar ? "\u0634\u0627\u0628\u062a\u0631 " : "Chapter ") + ch, String(b.score), String(b.total), acc];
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
      perfectBox.textContent = ar
        ? "\u0644\u0627 \u062a\u0648\u062c\u062f \u0623\u064a \u0625\u062c\u0627\u0628\u0627\u062a \u062e\u0627\u0637\u0626\u0629 \u0623\u0648 \u0645\u062a\u0631\u0648\u0643\u0629 \u0641\u064a \u0647\u0630\u0627 \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646 \u0627\u0644\u062a\u062c\u0631\u064a\u0628\u064a (30/30)."
        : "Zero wrong or unanswered questions in this Mock Exam (30/30).";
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
      numTag.textContent = (ar ? "\u0633\u0624\u0627\u0644 #" : "Item #") + item.originalNum;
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
    } else if (
      runtime.mock.reviewExamId !== null &&
      (String(runtime.mock.reviewExamId) === "sniper"
        ? runtime.state.sniperAttempt
        : runtime.state.mockAttempts[String(runtime.mock.reviewExamId)])
    ) {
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
    var ar = runtime.lang === "ar";
    el("mistakes-total-label").textContent = (ar ? "\u0625\u062c\u0645\u0627\u0644\u064a \u0627\u0644\u0623\u062e\u0637\u0627\u0621 \u0627\u0644\u0645\u062a\u0628\u0642\u064a\u0629: " : "Total Unresolved Mistakes: ") + totalMistakes;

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
    el("mistakes-counter-text").textContent = ar
      ? ("\u0633\u0624\u0627\u0644 \u0627\u0644\u062a\u062f\u0631\u064a\u0628 " + (runtime.mistakes.index + 1) + " \u0645\u0646 " + queue.length)
      : ("Drill Item " + (runtime.mistakes.index + 1) + " of " + queue.length);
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
   * Mode 4: Interactive Study Guide (Modular Chapter Registry)
   * ----------------------------------------------------------------------- */

  function getStudyModule(chapterNum) {
    var registry = root.STUDY_MODULES || {};
    return registry[chapterNum] || registry[String(chapterNum)] || null;
  }

  function updateStudyChapterButtons() {
    var btns = document.querySelectorAll(".study-ch-btn");
    for (var i = 0; i < btns.length; i++) {
      var btn = btns[i];
      var ch = Number(btn.getAttribute("data-study-ch"));
      var hasMod = Boolean(getStudyModule(ch));
      if (ch === runtime.study.activeChapter) {
        btn.className = "btn btn-primary study-ch-btn";
      } else {
        btn.className = "btn btn-secondary study-ch-btn";
      }
      btn.disabled = !hasMod && ch !== runtime.study.activeChapter;
    }
  }

  function countMasteredInIds(idList) {
    var set = Object.create(null);
    for (var i = 0; i < runtime.state.masteredIds.length; i++) {
      set[runtime.state.masteredIds[i]] = true;
    }
    var count = 0;
    for (var j = 0; j < idList.length; j++) {
      if (set[idList[j]]) count += 1;
    }
    return count;
  }

  function renderSingleStudyQuizItem(itemEl, q, idxInSub, totalInSub, onAnswered) {
    clearNode(itemEl);
    var ar = runtime.lang === "ar";

    var metaRow = document.createElement("div");
    metaRow.className = "question-meta-row";
    buildMetaTags(metaRow, q);

    var numTag = document.createElement("span");
    numTag.className = "meta-tag";
    numTag.textContent = (ar ? "\u0633\u0624\u0627\u0644 " : "Q ") + (idxInSub + 1) + " / " + totalInSub;
    metaRow.insertBefore(numTag, metaRow.firstChild);
    itemEl.appendChild(metaRow);

    var stem = document.createElement("div");
    stem.className = "question-stem";
    stem.dir = "ltr";
    stem.textContent = q.question;
    itemEl.appendChild(stem);

    if (q.imagePath) {
      var figBox = document.createElement("div");
      figBox.className = "figure-box";
      renderFigureBox(figBox, q);
      itemEl.appendChild(figBox);
    }

    var saved = runtime.study.answers[q.id];
    if (!saved) {
      saved = {
        shuffledOptions: prepareShuffledOptions(q),
        chosenText: null,
        isCorrect: null
      };
      runtime.study.answers[q.id] = saved;
    }

    var optionsList = document.createElement("div");
    optionsList.className = "options-list";
    optionsList.dir = "ltr";
    var letters = ["A", "B", "C", "D"];
    var isLocked = saved.chosenText !== null;

    for (var i = 0; i < saved.shuffledOptions.length; i++) {
      (function (opt, optIdx) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.disabled = isLocked;

        if (isLocked) {
          if (opt.text === q.correctAnswerText) {
            btn.classList.add("option-correct");
          } else if (opt.text === saved.chosenText) {
            btn.classList.add("option-wrong");
          }
        }

        var lSpan = document.createElement("span");
        lSpan.className = "option-letter";
        lSpan.textContent = letters[optIdx] + ".";
        btn.appendChild(lSpan);

        var tSpan = document.createElement("span");
        tSpan.className = "option-text";
        tSpan.textContent = opt.text;
        btn.appendChild(tSpan);

        if (!isLocked) {
          btn.addEventListener("click", function () {
            var correct = gradeOption(q, opt.text);
            saved.chosenText = opt.text;
            saved.isCorrect = correct;
            runtime.state = applyPracticeAnswer(runtime.state, q.id, correct);
            persistCurrentState();
            renderReadinessStrip();
            renderSingleStudyQuizItem(itemEl, q, idxInSub, totalInSub, onAnswered);
            if (typeof onAnswered === "function") {
              onAnswered();
            }
          });
        }

        optionsList.appendChild(btn);
      })(saved.shuffledOptions[i], i);
    }
    itemEl.appendChild(optionsList);

    if (isLocked) {
      if (!saved.isCorrect) {
        var mNotice = document.createElement("div");
        mNotice.className = "study-mistakes-notice";
        mNotice.textContent = ar
          ? "\u062a\u0645\u062a \u0625\u0636\u0627\u0641\u0629 \u0647\u0630\u0627 \u0627\u0644\u0633\u0624\u0627\u0644 \u062a\u0644\u0642\u0627\u0626\u064a\u0627\u064b \u0625\u0644\u0649 \u0628\u0646\u0643 \u0627\u0644\u0623\u062e\u0637\u0627\u0621 \u0627\u0644\u0645\u0648\u062d\u0651\u062f."
          : "Added automatically to Unified Mistakes Bank (\u062a\u0645\u062a \u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0633\u0624\u0627\u0644 \u0644\u0628\u0646\u0643 \u0627\u0644\u0623\u062e\u0637\u0627\u0621).";
        itemEl.appendChild(mNotice);
      }
      var fb = document.createElement("div");
      fb.className = "feedback-panel";
      fb.dir = "rtl";
      renderFeedbackPanel(fb, q, saved.chosenText, saved.isCorrect);
      itemEl.appendChild(fb);
    }
  }

  function renderStudyTopicQuiz(sub) {
    var ar = runtime.lang === "ar";
    var qIds = Array.isArray(sub.questionIds) ? sub.questionIds : [];
    var resolved = [];
    for (var i = 0; i < qIds.length; i++) {
      if (runtime.byId[qIds[i]]) {
        resolved.push(runtime.byId[qIds[i]]);
      }
    }

    var box = document.createElement("div");
    box.className = "study-quiz-box";
    box.setAttribute("data-study-quiz", sub.id);

    var header = document.createElement("div");
    header.className = "study-quiz-header";

    var title = document.createElement("h4");
    title.className = "study-quiz-title";
    title.textContent = ar
      ? ("\u0627\u062e\u062a\u0628\u0631 \u0641\u0647\u0645\u0643 \u0641\u0648\u0631\u0627\u064b \u2014 \u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0628\u0646\u0643 \u0639\u0644\u0649 \u0647\u0630\u0647 \u0627\u0644\u0641\u0642\u0631\u0629 (" + resolved.length + " \u0633\u0624\u0627\u0644)")
      : ("Live Topic Check \u2014 Matching Bank MCQs (" + resolved.length + " Questions)");
    header.appendChild(title);

    var statusSpan = document.createElement("span");
    statusSpan.className = "study-quiz-status";
    function updateStatus() {
      var mastered = countMasteredInIds(qIds);
      statusSpan.textContent = ar
        ? ("\u0627\u0644\u0645\u064f\u062a\u0642\u064e\u0646: " + mastered + " / " + resolved.length)
        : ("Mastered: " + mastered + " / " + resolved.length);
    }
    updateStatus();
    header.appendChild(statusSpan);
    box.appendChild(header);

    var itemsWrap = document.createElement("div");
    itemsWrap.className = "study-quiz-items";

    for (var j = 0; j < resolved.length; j++) {
      var itemEl = document.createElement("div");
      itemEl.className = "study-quiz-item";
      itemEl.setAttribute("data-qid", resolved[j].id);
      renderSingleStudyQuizItem(itemEl, resolved[j], j, resolved.length, updateStatus);
      itemsWrap.appendChild(itemEl);
    }

    box.appendChild(itemsWrap);
    return box;
  }

  function renderStudyFigureCard(fig) {
    var ar = runtime.lang === "ar";
    var card = document.createElement("div");
    card.className = "study-figure-card";

    var figBox = document.createElement("div");
    figBox.className = "figure-box";

    var img = document.createElement("img");
    img.className = "figure-img";
    img.src = fig.imagePath;
    img.alt = fig.figureRef;
    img.addEventListener("click", function () {
      openLightbox(fig.imagePath, fig.figureRef);
    });
    figBox.appendChild(img);

    var capRow = document.createElement("div");
    capRow.className = "figure-caption-row";
    var refSpan = document.createElement("span");
    refSpan.textContent = fig.figureRef;
    capRow.appendChild(refSpan);
    var hintSpan = document.createElement("span");
    hintSpan.textContent = ar ? "\u0627\u0646\u0642\u0631 \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u0644\u0644\u062a\u0643\u0628\u064a\u0631" : "Click image to enlarge";
    capRow.appendChild(hintSpan);
    figBox.appendChild(capRow);
    card.appendChild(figBox);

    var capAr = document.createElement("p");
    capAr.className = "study-figure-caption-ar";
    capAr.innerHTML = fig.captionAr;
    card.appendChild(capAr);

    if (Array.isArray(fig.breakdownPointers) && fig.breakdownPointers.length > 0) {
      var ptrBox = document.createElement("div");
      ptrBox.className = "study-pointers-box";
      var ptrTitle = document.createElement("strong");
      ptrTitle.textContent = "\u062a\u062d\u0644\u064a\u0644 \u0627\u0644\u0634\u0643\u0644 \u0648\u0627\u0644\u0645\u0624\u0634\u0631\u0627\u062a:";
      ptrBox.appendChild(ptrTitle);

      var ul = document.createElement("ul");
      ul.className = "study-pointers-list";
      for (var p = 0; p < fig.breakdownPointers.length; p++) {
        var li = document.createElement("li");
        li.innerHTML = fig.breakdownPointers[p];
        ul.appendChild(li);
      }
      ptrBox.appendChild(ul);
      card.appendChild(ptrBox);
    }

    if (fig.trapsAndHack) {
      var trapBox = document.createElement("div");
      trapBox.className = "study-traps-box";
      trapBox.innerHTML = fig.trapsAndHack;
      card.appendChild(trapBox);
    }

    return card;
  }

  function renderStudyGoldenSummary(mod) {
    var ar = runtime.lang === "ar";
    var gs = mod.goldenSummary;
    var chNum = mod.chapter;
    var chCount = runtime.bank.filter(function (q) { return q.chapter === chNum; }).length;
    var box = document.createElement("section");
    box.className = "study-golden-summary";
    box.id = "study-golden-summary";

    var header = document.createElement("div");
    header.className = "study-golden-header";
    var h3 = document.createElement("h3");
    h3.className = "study-golden-title";
    h3.innerHTML = gs.titleAr;
    header.appendChild(h3);
    box.appendChild(header);

    var tableScroll = document.createElement("div");
    tableScroll.className = "table-scroll";
    var table = document.createElement("table");
    table.className = "academic-table";
    table.dir = "ltr";

    var useGenericTable = Array.isArray(gs.tableHeadersEn) && Array.isArray(gs.tableRows);
    var thead = document.createElement("thead");
    var headRow = document.createElement("tr");
    var headers = useGenericTable
      ? (ar && Array.isArray(gs.tableHeadersAr) ? gs.tableHeadersAr : gs.tableHeadersEn)
      : (ar
        ? ["Stage (\u0627\u0644\u0645\u0631\u062d\u0644\u0629)", "Eukaryotes", "Prokaryotes", "Direct ATP", "NADH", "FADH2", "CO2", "Indirect ATP", "Total ATP"]
        : ["Stage", "Eukaryote Location", "Prokaryote Location", "Direct ATP", "NADH", "FADH2", "CO2", "Indirect ATP", "Total ATP"]);
    for (var h = 0; h < headers.length; h++) {
      var th = document.createElement("th");
      th.textContent = headers[h];
      headRow.appendChild(th);
    }
    thead.appendChild(headRow);
    table.appendChild(thead);

    var tbody = document.createElement("tbody");
    if (useGenericTable) {
      for (var gr = 0; gr < gs.tableRows.length; gr++) {
        var gRow = gs.tableRows[gr];
        var gTr = document.createElement("tr");
        var gCells = Array.isArray(gRow) ? gRow : (gRow && Array.isArray(gRow.cells) ? gRow.cells : []);
        if (!Array.isArray(gRow) && gRow && gRow.isTotal) {
          gTr.className = "table-total-row";
        }
        for (var gc = 0; gc < gCells.length; gc++) {
          var gTd = document.createElement("td");
          gTd.textContent = gCells[gc];
          gTr.appendChild(gTd);
        }
        tbody.appendChild(gTr);
      }
    } else {
      var allRows = gs.stageTableRows.concat([gs.totalSummaryRow]);
      for (var r = 0; r < allRows.length; r++) {
        var row = allRows[r];
        var tr = document.createElement("tr");
        if (r === allRows.length - 1) tr.className = "table-total-row";
        var vals = [row.stage, row.eukLoc, row.prokLoc, row.directAtp, row.nadh, row.fadh2, row.co2, row.indirectAtp, row.totalAtp];
        for (var c = 0; c < vals.length; c++) {
          var td = document.createElement("td");
          td.textContent = vals[c];
          tr.appendChild(td);
        }
        tbody.appendChild(tr);
      }
    }
    table.appendChild(tbody);
    tableScroll.appendChild(table);
    box.appendChild(tableScroll);

    var grid = document.createElement("div");
    grid.className = "study-summary-grid";

    var ratiosPanel = document.createElement("div");
    ratiosPanel.className = "study-summary-panel";
    var rTitle = document.createElement("h4");
    rTitle.innerHTML = gs.ratiosTitleAr || "\u0627\u0644\u0646\u0651\u0650\u0633\u0628 \u0648\u0627\u0644\u0645\u0639\u0627\u062f\u0644\u0627\u062a \u0627\u0644\u062d\u0633\u0627\u0628\u064a\u0629 \u0627\u0644\u0633\u0631\u064a\u0639\u0629:";
    ratiosPanel.appendChild(rTitle);
    var rList = document.createElement("ul");
    for (var ri = 0; ri < gs.keyRatiosHtml.length; ri++) {
      var rli = document.createElement("li");
      rli.innerHTML = gs.keyRatiosHtml[ri];
      rList.appendChild(rli);
    }
    ratiosPanel.appendChild(rList);
    grid.appendChild(ratiosPanel);

    var trapsPanel = document.createElement("div");
    trapsPanel.className = "study-summary-panel";
    var tTitle = document.createElement("h4");
    tTitle.innerHTML = gs.trapsTitleAr || ("\u0623\u0634\u0647\u0631 \u0641\u062e\u0627\u062e \u0627\u0645\u062a\u062d\u0627\u0646\u0627\u062a JUST \u0641\u064a \u0634\u0627\u0628\u062a\u0631 " + chNum + ":");
    trapsPanel.appendChild(tTitle);
    var tList = document.createElement("ul");
    for (var ti = 0; ti < gs.topTrapsHtml.length; ti++) {
      var tli = document.createElement("li");
      tli.innerHTML = gs.topTrapsHtml[ti];
      tList.appendChild(tli);
    }
    trapsPanel.appendChild(tList);
    grid.appendChild(trapsPanel);

    box.appendChild(grid);

    var ctaBar = document.createElement("div");
    ctaBar.className = "study-cta-bar";
    var ctaNote = document.createElement("span");
    ctaNote.className = "meta-label";
    ctaNote.textContent = ar
      ? ("\u062c\u0627\u0647\u0632 \u0644\u0644\u062a\u062f\u0631\u064a\u0628 \u0627\u0644\u0645\u0643\u062b\u0651\u0641 \u0639\u0644\u0649 \u062c\u0645\u064a\u0639 \u0623\u0633\u0626\u0644\u0629 \u0634\u0627\u0628\u062a\u0631 " + chNum + " \u0628\u062a\u0631\u062a\u064a\u0628 \u0639\u0634\u0648\u0627\u0626\u064a\u061f")
      : ("Ready to drill all " + chCount + " Chapter " + chNum + " questions in shuffled Practice Bank mode?");
    ctaBar.appendChild(ctaNote);

    var ctaBtn = document.createElement("button");
    ctaBtn.type = "button";
    ctaBtn.id = "study-launch-practice-cta";
    ctaBtn.className = "btn btn-primary";
    ctaBtn.textContent = ar
      ? ("\u0627\u0628\u062f\u0623 \u0628\u0646\u0643 \u062a\u062f\u0631\u064a\u0628 \u0634\u0627\u0628\u062a\u0631 " + chNum + " \u0627\u0644\u0643\u0627\u0645\u0644 (" + chCount + " \u0633\u0624\u0627\u0644\u0627\u064b)")
      : ("Launch Full Chapter " + chNum + " Practice Bank (" + chCount + " Questions)");
    ctaBtn.addEventListener("click", function () {
      runtime.practice.chapter = String(mod.chapter);
      runtime.practice.type = "all";
      runtime.practice.unattemptedOnly = false;
      el("practice-chapter-filter").value = String(mod.chapter);
      el("practice-type-filter").value = "all";
      el("practice-unattempted-toggle").checked = false;
      applyModeSwitch("practice");
      rebuildPracticeSession(true);
    });
    ctaBar.appendChild(ctaBtn);
    box.appendChild(ctaBar);

    return box;
  }

  function renderStudyView() {
    updateStudyChapterButtons();
    var rootEl = el("study-content-root");
    if (!rootEl) return;
    clearNode(rootEl);

    var mod = getStudyModule(runtime.study.activeChapter);
    var ar = runtime.lang === "ar";
    if (!mod) {
      var empty = document.createElement("div");
      empty.className = "empty-state-box";
      empty.textContent = ar
        ? "\u0634\u0631\u062d \u0647\u0630\u0627 \u0627\u0644\u0634\u0627\u0628\u062a\u0631 \u0633\u064a\u064f\u0636\u0627\u0641 \u0642\u0631\u064a\u0628\u0627\u064b."
        : "This chapter study guide module will be added soon.";
      rootEl.appendChild(empty);
      return;
    }

    var modHead = document.createElement("div");
    modHead.className = "study-module-header";
    var modTitle = document.createElement("h3");
    modTitle.className = "study-module-title";
    modTitle.textContent = mod.titleAr;
    modHead.appendChild(modTitle);
    var modScope = document.createElement("p");
    modScope.className = "study-module-scope";
    modScope.innerHTML = mod.scopeAr;
    modHead.appendChild(modScope);
    rootEl.appendChild(modHead);

    var toc = document.createElement("nav");
    toc.className = "study-toc";
    toc.setAttribute("aria-label", ar ? "\u0641\u0647\u0631\u0633 \u0627\u0644\u0634\u0627\u0628\u062a\u0631" : "Chapter Table of Contents");
    var tocTitle = document.createElement("h4");
    tocTitle.className = "study-toc-title";
    tocTitle.textContent = ar
      ? "\u062e\u0631\u064a\u0637\u0629 \u0627\u0644\u0625\u062a\u0642\u0627\u0646 \u0641\u064a \u0633\u0627\u0639\u0629 \u0648\u0627\u062d\u062f\u0629 (60 \u062f\u0642\u064a\u0642\u0629):"
      : "1-Hour Mastery Outline (60 Minutes):";
    toc.appendChild(tocTitle);

    var tocList = document.createElement("ol");
    tocList.className = "study-toc-list";
    for (var c = 0; c < mod.concepts.length; c++) {
      var con = mod.concepts[c];
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.className = "study-toc-link";
      a.href = "#" + con.id;
      a.innerHTML = con.titleAr;
      li.appendChild(a);
      tocList.appendChild(li);
    }
    var chQuestionCount = runtime.bank.filter(function (q) { return q.chapter === mod.chapter; }).length;
    var gsLi = document.createElement("li");
    var gsA = document.createElement("a");
    gsA.className = "study-toc-link";
    gsA.href = "#study-golden-summary";
    gsA.textContent = "\u0627\u0644\u0645\u0644\u062e\u0635 \u0627\u0644\u0630\u0647\u0628\u064a + \u0628\u062f\u0621 \u0628\u0646\u0643 \u0627\u0644\u062a\u062f\u0631\u064a\u0628 (" + chQuestionCount + " \u0633\u0624\u0627\u0644\u0627\u064b)";
    gsLi.appendChild(gsA);
    tocList.appendChild(gsLi);
    toc.appendChild(tocList);
    rootEl.appendChild(toc);

    for (var ci = 0; ci < mod.concepts.length; ci++) {
      var concept = mod.concepts[ci];
      var block = document.createElement("article");
      block.className = "study-concept-block";
      block.id = concept.id;

      var cHead = document.createElement("div");
      cHead.className = "study-concept-header";
      var cH = document.createElement("h3");
      cH.className = "study-concept-title";
      cH.innerHTML = concept.titleAr;
      cHead.appendChild(cH);
      var cSub = document.createElement("p");
      cSub.className = "study-concept-sub";
      cSub.textContent = "Concept " + concept.conceptNumber + ": " + concept.titleEn;
      cHead.appendChild(cSub);
      block.appendChild(cHead);

      for (var si = 0; si < concept.subsections.length; si++) {
        var sub = concept.subsections[si];
        var subEl = document.createElement("div");
        subEl.className = "study-subsection";
        subEl.id = sub.id;

        var subHead = document.createElement("div");
        subHead.className = "study-sub-header";
        var subAr = document.createElement("h4");
        subAr.className = "study-sub-title-ar";
        subAr.innerHTML = sub.titleAr;
        subHead.appendChild(subAr);
        var subEn = document.createElement("p");
        subEn.className = "study-sub-title-en";
        subEn.textContent = sub.titleEn;
        subHead.appendChild(subEn);
        subEl.appendChild(subHead);

        if (sub.intuitionHtml) {
          var intBox = document.createElement("div");
          intBox.className = "study-intuition-box";
          var kicker = document.createElement("span");
          kicker.className = "study-box-kicker";
          kicker.textContent = sub.intuitionKicker || "\u0627\u0644\u0641\u0643\u0631\u0629 \u0628\u0628\u0633\u0627\u0637\u0629 (\u0644\u0645\u0627\u0630\u0627 \u064a\u062d\u062f\u062b \u0647\u0630\u0627\u061f):";
          intBox.appendChild(kicker);
          var intBody = document.createElement("div");
          intBody.innerHTML = sub.intuitionHtml;
          intBox.appendChild(intBody);
          subEl.appendChild(intBox);
        }

        if (Array.isArray(sub.bulletsHtml) && sub.bulletsHtml.length > 0) {
          if (sub.bulletsKicker) {
            var bKicker = document.createElement("div");
            bKicker.className = "study-layer-label";
            bKicker.textContent = sub.bulletsKicker;
            subEl.appendChild(bKicker);
          }
          var bulUl = document.createElement("ul");
          bulUl.className = "study-bullets";
          for (var bi = 0; bi < sub.bulletsHtml.length; bi++) {
            var bli = document.createElement("li");
            bli.innerHTML = sub.bulletsHtml[bi];
            bulUl.appendChild(bli);
          }
          subEl.appendChild(bulUl);
        }

        if (sub.ploidyHtml) {
          var ploidyBox = document.createElement("div");
          ploidyBox.className = "study-ploidy-box";
          var pKicker = document.createElement("span");
          pKicker.className = "study-box-kicker";
          pKicker.textContent = sub.ploidyKicker || "\u062e\u0631\u064a\u0637\u0629 \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0648\u0627\u0644\u0643\u0631\u0648\u0645\u0648\u0633\u0648\u0645\u0627\u062a (Quantitative & Ploidy Logic):";
          ploidyBox.appendChild(pKicker);
          var pBody = document.createElement("div");
          pBody.innerHTML = sub.ploidyHtml;
          ploidyBox.appendChild(pBody);
          subEl.appendChild(ploidyBox);
        }

        if (sub.examDnaHtml) {
          var dnaBox = document.createElement("div");
          dnaBox.className = "study-examdna-box";
          var dKicker = document.createElement("span");
          dKicker.className = "study-box-kicker";
          dKicker.textContent = "\u0641\u062e\u0627\u062e \u0627\u0644\u062a\u0643\u0646\u0648 \u0648\u062d\u0633\u0645 \u0627\u0644\u0633\u0624\u0627\u0644 \u0628\u0627\u0644\u0646\u0638\u0631 (JUST Exam DNA & <15s Hack):";
          dnaBox.appendChild(dKicker);
          var dBody = document.createElement("div");
          dBody.innerHTML = sub.examDnaHtml;
          dnaBox.appendChild(dBody);
          subEl.appendChild(dnaBox);
        }

        if (Array.isArray(sub.figures) && sub.figures.length > 0) {
          var figStack = document.createElement("div");
          figStack.className = "study-figures-stack";
          for (var fi = 0; fi < sub.figures.length; fi++) {
            figStack.appendChild(renderStudyFigureCard(sub.figures[fi]));
          }
          subEl.appendChild(figStack);
        }

        if (Array.isArray(sub.questionIds) && sub.questionIds.length > 0) {
          subEl.appendChild(renderStudyTopicQuiz(sub));
        }

        block.appendChild(subEl);
      }

      rootEl.appendChild(block);
    }

    if (mod.goldenSummary) {
      rootEl.appendChild(renderStudyGoldenSummary(mod));
    }
  }

  /* --------------------------------------------------------------------------
   * Rapid High-Speed Final Review View
   * ----------------------------------------------------------------------- */

  function renderReviewView() {
    var rootEl = el("review-content-root");
    if (!rootEl) return;
    clearNode(rootEl);

    var data = root && root.RAPID_REVIEW_DATA ? root.RAPID_REVIEW_DATA : null;
    if (!data || !Array.isArray(data.tabs) || data.tabs.length === 0) {
      var missingBox = document.createElement("div");
      missingBox.className = "empty-state-box";
      missingBox.textContent = "Rapid Review data module not loaded.";
      rootEl.appendChild(missingBox);
      return;
    }

    var activeId = runtime.review.activeTab || "ch10";
    var tabBtns = document.querySelectorAll(".review-tab-btn");
    for (var t = 0; t < tabBtns.length; t++) {
      var btn = tabBtns[t];
      var tId = btn.getAttribute("data-review-tab");
      btn.classList.remove("btn-primary", "btn-secondary");
      btn.classList.add(tId === activeId ? "btn-primary" : "btn-secondary");
    }

    var activeTab = data.tabs[0];
    for (var i = 0; i < data.tabs.length; i++) {
      if (data.tabs[i].id === activeId) {
        activeTab = data.tabs[i];
        break;
      }
    }

    var panel = document.createElement("article");
    panel.className = "review-tab-panel";

    var headline = document.createElement("h3");
    headline.className = "review-tab-headline";
    headline.innerHTML = activeTab.headlineAr || "";
    panel.appendChild(headline);

    if (activeTab.summaryNoteAr) {
      var note = document.createElement("p");
      note.className = "review-tab-note";
      note.innerHTML = activeTab.summaryNoteAr;
      panel.appendChild(note);
    }

    var blocks = Array.isArray(activeTab.blocks) ? activeTab.blocks : [];
    for (var b = 0; b < blocks.length; b++) {
      var blk = blocks[b];
      var blkWrap = document.createElement("div");
      blkWrap.className = "review-block";

      if (blk.titleAr) {
        var blkTitle = document.createElement("h4");
        blkTitle.className = "review-block-title";
        blkTitle.innerHTML = blk.titleAr;
        blkWrap.appendChild(blkTitle);
      }

      if (blk.type === "table") {
        var scroller = document.createElement("div");
        scroller.className = "table-scroll";
        var tbl = document.createElement("table");
        tbl.className = "academic-table";
        var thead = document.createElement("thead");
        var headTr = document.createElement("tr");
        for (var h = 0; h < blk.headers.length; h++) {
          var th = document.createElement("th");
          th.innerHTML = blk.headers[h];
          headTr.appendChild(th);
        }
        thead.appendChild(headTr);
        tbl.appendChild(thead);

        var tbody = document.createElement("tbody");
        for (var r = 0; r < blk.rows.length; r++) {
          var tr = document.createElement("tr");
          for (var c = 0; c < blk.rows[r].length; c++) {
            var td = document.createElement("td");
            td.innerHTML = blk.rows[r][c];
            tr.appendChild(td);
          }
          tbody.appendChild(tr);
        }
        tbl.appendChild(tbody);
        scroller.appendChild(tbl);
        blkWrap.appendChild(scroller);
      } else if (blk.type === "grid") {
        var grid = document.createElement("div");
        grid.className = "review-cards-grid";
        for (var ci = 0; ci < blk.cards.length; ci++) {
          var cd = blk.cards[ci];
          var cardEl = document.createElement("div");
          cardEl.className = "review-dense-card";
          var ch4 = document.createElement("h4");
          ch4.innerHTML = cd.headingAr || "";
          cardEl.appendChild(ch4);
          var ul = document.createElement("ul");
          for (var bi = 0; bi < cd.bullets.length; bi++) {
            var li = document.createElement("li");
            li.innerHTML = cd.bullets[bi];
            ul.appendChild(li);
          }
          cardEl.appendChild(ul);
          grid.appendChild(cardEl);
        }
        blkWrap.appendChild(grid);
      } else if (blk.type === "pointers") {
        var pList = document.createElement("ul");
        pList.className = "review-pointer-list";
        for (var pi = 0; pi < blk.items.length; pi++) {
          var pli = document.createElement("li");
          pli.innerHTML = blk.items[pi];
          pList.appendChild(pli);
        }
        blkWrap.appendChild(pList);
      } else if (blk.type === "traps") {
        var tGrid = document.createElement("div");
        tGrid.className = "review-traps-grid";
        for (var ti = 0; ti < blk.traps.length; ti++) {
          var trap = blk.traps[ti];
          var tCard = document.createElement("div");
          tCard.className = "review-trap-card";

          var tHead = document.createElement("div");
          tHead.className = "review-trap-head";
          var tNum = document.createElement("span");
          tNum.className = "review-trap-num";
          tNum.textContent = "TRAP #" + trap.num;
          tHead.appendChild(tNum);

          var tCh = document.createElement("span");
          tCh.className = "review-trap-ch";
          tCh.textContent = trap.chapter;
          tHead.appendChild(tCh);
          tCard.appendChild(tHead);

          var tEn = document.createElement("div");
          tEn.className = "review-trap-title";
          tEn.dir = "ltr";
          tEn.textContent = trap.trapEn;
          tCard.appendChild(tEn);

          var tFix = document.createElement("div");
          tFix.className = "review-trap-fix";
          tFix.innerHTML = trap.fixAr;
          tCard.appendChild(tFix);

          tGrid.appendChild(tCard);
        }
        blkWrap.appendChild(tGrid);
      }

      panel.appendChild(blkWrap);
    }

    rootEl.appendChild(panel);
  }

  /* --------------------------------------------------------------------------
   * Campbell 12th Ed Test Bank & Textbook Gap-Filler (60 Questions)
   * ----------------------------------------------------------------------- */

  function rebuildGap60Session(resetAnswers) {
    var allGap = getGlobalGap60Questions();
    var ch = runtime.gap60.chapter || "all";
    var filtered = allGap.filter(function (q) {
      return ch === "all" || String(q.chapter) === String(ch);
    });
    runtime.gap60.queue = fisherYatesShuffle(filtered);
    runtime.gap60.index = 0;
    if (resetAnswers) {
      runtime.gap60.answers = Object.create(null);
    }
    renderGap60View();
  }

  function renderGap60View() {
    var workspace = el("gap60-workspace");
    if (!workspace) return;
    var queue = runtime.gap60.queue;
    if (!queue || queue.length === 0) {
      workspace.classList.add("hidden");
      return;
    }
    workspace.classList.remove("hidden");

    if (runtime.gap60.index < 0) runtime.gap60.index = 0;
    if (runtime.gap60.index >= queue.length) runtime.gap60.index = queue.length - 1;

    var q = queue[runtime.gap60.index];
    var ar = runtime.lang === "ar";
    el("gap60-counter-text").textContent = ar
      ? ("\u0627\u0644\u0633\u0624\u0627\u0644 " + (runtime.gap60.index + 1) + " \u0645\u0646 " + queue.length)
      : ("Question " + (runtime.gap60.index + 1) + " of " + queue.length);
    el("gap60-jump-input").max = String(queue.length);
    el("gap60-jump-input").value = String(runtime.gap60.index + 1);

    el("gap60-prev-btn").disabled = runtime.gap60.index === 0;
    el("gap60-next-btn").disabled = runtime.gap60.index >= queue.length - 1;

    buildMetaTags(el("gap60-meta-row"), q);
    el("gap60-question-stem").textContent = q.question;
    renderFigureBox(el("gap60-figure-box"), q);

    var savedAnswer = runtime.gap60.answers[q.id] || null;
    if (!savedAnswer) {
      savedAnswer = {
        shuffledOptions: prepareShuffledOptions(q),
        chosenText: null,
        isCorrect: null
      };
      runtime.gap60.answers[q.id] = savedAnswer;
    }

    var optionsList = el("gap60-options-list");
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
            renderGap60View();
          });
        }

        optionsList.appendChild(btn);
      })(savedAnswer.shuffledOptions[i], i);
    }

    var fbPanel = el("gap60-feedback-panel");
    if (isLocked) {
      renderFeedbackPanel(fbPanel, q, savedAnswer.chosenText, savedAnswer.isCorrect);
    } else {
      clearNode(fbPanel);
      fbPanel.classList.add("hidden");
    }
  }

  /* --------------------------------------------------------------------------
   * Mode 5: Settings & Data Safety (Export / Import / Double-Confirm Reset)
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
        runtime.status.importFeedback = {
          ok: false,
          errorCode: res.errorCode,
          errorDetail: res.errorDetail,
          error: res.error
        };
        setInlineStatus("settings-import-status", formatImportError(res, runtime.lang), "inline-notice-err");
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
      runtime.study.answers = Object.create(null);

      runtime.state = res.state;
      persistCurrentState();
      renderReadinessStrip();
      rebuildPracticeSession(true);
      rebuildGap60Session(true);
      renderMockView();
      if (runtime.activeMode === "study") {
        renderStudyView();
      } else if (runtime.activeMode === "review") {
        renderReviewView();
      } else if (runtime.activeMode === "gap60") {
        renderGap60View();
      }

      runtime.status.importFeedback = {
        ok: true,
        mastered: runtime.state.masteredIds.length,
        mistakes: runtime.state.mistakesIds.length
      };
      refreshSettingsStatusMessages();
      input.value = "";
    };
    reader.onerror = function () {
      var readErr = {
        ok: false,
        errorCode: "read",
        error: "Import failed: Unable to read the selected file."
      };
      runtime.status.importFeedback = readErr;
      setInlineStatus("settings-import-status", formatImportError(readErr, runtime.lang), "inline-notice-err");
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
    runtime.study.answers = Object.create(null);

    runtime.gap60.chapter = "all";
    if (el("gap60-chapter-filter")) el("gap60-chapter-filter").value = "all";
    rebuildGap60Session(true);

    el("settings-reset-step2").classList.add("hidden");
    el("mode-switch-guard").classList.add("hidden");

    renderReadinessStrip();
    renderMockView();
    renderMistakesView();
    if (runtime.activeMode === "study") {
      renderStudyView();
    } else if (runtime.activeMode === "review") {
      renderReviewView();
    } else if (runtime.activeMode === "gap60") {
      renderGap60View();
    }
    runtime.status.importFeedback = null;
    setInlineStatus("settings-import-status", "");
    runtime.status.resetDone = true;
    refreshSettingsStatusMessages();
  }

  /* --------------------------------------------------------------------------
   * Event Wiring & Boot
   * ----------------------------------------------------------------------- */

  function bindDomEvents() {
    // Interface language toggle
    el("lang-btn-en").addEventListener("click", function () {
      setLanguage("en");
    });
    el("lang-btn-ar").addEventListener("click", function () {
      setLanguage("ar");
    });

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

    // Mode 4: Study Guide chapter selector
    var studyChBtns = document.querySelectorAll(".study-ch-btn");
    for (var sIdx = 0; sIdx < studyChBtns.length; sIdx++) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var ch = Number(btn.getAttribute("data-study-ch"));
          if (getStudyModule(ch)) {
            runtime.study.activeChapter = ch;
            renderStudyView();
          }
        });
      })(studyChBtns[sIdx]);
    }

    // Rapid Final Review tabs & Sniper CTA
    var reviewTabBtns = document.querySelectorAll(".review-tab-btn");
    for (var rIdx = 0; rIdx < reviewTabBtns.length; rIdx++) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var tabId = btn.getAttribute("data-review-tab");
          if (tabId) {
            runtime.review.activeTab = tabId;
            renderReviewView();
          }
        });
      })(reviewTabBtns[rIdx]);
    }
    var reviewJumpTrapsBtn = el("review-jump-traps-btn");
    if (reviewJumpTrapsBtn) {
      reviewJumpTrapsBtn.addEventListener("click", function () {
        runtime.review.activeTab = "traps";
        renderReviewView();
      });
    }
    var reviewLaunchSniperBtn = el("review-launch-sniper-btn");
    if (reviewLaunchSniperBtn) {
      reviewLaunchSniperBtn.addEventListener("click", function () {
        applyModeSwitch("mock");
        startMockExam("sniper");
      });
    }

    // Campbell Gap-Filler 60
    if (el("gap60-chapter-filter")) {
      el("gap60-chapter-filter").addEventListener("change", function (e) {
        runtime.gap60.chapter = e.target.value;
        rebuildGap60Session(false);
      });
    }
    if (el("gap60-reshuffle-btn")) {
      el("gap60-reshuffle-btn").addEventListener("click", function () {
        rebuildGap60Session(true);
      });
    }
    if (el("gap60-prev-btn")) {
      el("gap60-prev-btn").addEventListener("click", function () {
        if (runtime.gap60.index > 0) {
          runtime.gap60.index -= 1;
          renderGap60View();
        }
      });
    }
    if (el("gap60-next-btn")) {
      el("gap60-next-btn").addEventListener("click", function () {
        if (runtime.gap60.index < runtime.gap60.queue.length - 1) {
          runtime.gap60.index += 1;
          renderGap60View();
        }
      });
    }
    if (el("gap60-jump-btn")) {
      el("gap60-jump-btn").addEventListener("click", function () {
        var val = parseInt(el("gap60-jump-input").value, 10);
        if (!isNaN(val) && val >= 1 && val <= runtime.gap60.queue.length) {
          runtime.gap60.index = val - 1;
          renderGap60View();
        }
      });
    }

    // Mode 5: Settings
    el("settings-export-btn").addEventListener("click", handleExportProgress);
    el("settings-import-input").addEventListener("change", handleImportFileChange);
    el("settings-reset-step1-btn").addEventListener("click", function () {
      runtime.status.resetDone = false;
      setInlineStatus("settings-reset-status", "");
      setInlineStatus("settings-import-status", "");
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
    runtime.lang = readSavedLang();

    if (el("meta-total-count")) {
      el("meta-total-count").textContent = String(runtime.bank.length || 340);
    }

    var loaded = readStorage(runtime.bank);
    runtime.state = loaded.state;
    if (loaded.warning) {
      showStorageWarning(loaded.warning);
    }

    bindDomEvents();
    applyStaticTranslations();
    renderReadinessStrip();
    rebuildPracticeSession(true);
    rebuildGap60Session(true);
    renderMockView();
  }

  var BioMasterApp = {
    STORAGE_KEY: STORAGE_KEY,
    LANG_STORAGE_KEY: LANG_STORAGE_KEY,
    CHAPTER_ORDER: CHAPTER_ORDER,
    I18N: I18N,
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
    setLanguage: setLanguage,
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
