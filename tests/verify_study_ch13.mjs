#!/usr/bin/env node
/**
 * Verification suite for Chapter 13 Interactive Study Guide (study_ch13.js + live 4-layer UI integration).
 *
 * Run:
 *   node tests/verify_study_ch13.mjs
 */

import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

const INDEX_HTML = path.join(ROOT, "index.html");
const STUDY_CH13_JS = path.join(ROOT, "study_ch13.js");
const QUESTIONS_JS = path.join(ROOT, "questions.js");

function findBrowserExecutable() {
  const candidates = [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  ];
  return candidates.find((p) => fs.existsSync(p)) || null;
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.events = [];
  }
  async connect() {
    await new Promise((resolve, reject) => {
      this.ws.addEventListener("open", resolve, { once: true });
      this.ws.addEventListener("error", reject, { once: true });
    });
    this.ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(ev.data.toString());
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
        else resolve(msg.result);
      } else if (msg.method) {
        this.events.push(msg);
      }
    });
  }
  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async evalJS(expression) {
    const res = await this.send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res.exceptionDetails) {
      throw new Error(
        "Browser JS Exception: " +
          (res.exceptionDetails.exception?.description || res.exceptionDetails.text)
      );
    }
    return res.result ? res.result.value : undefined;
  }
  close() {
    try { this.ws.close(); } catch {}
  }
}

// ============================================================================
// 1. Static Completeness & 4-Layer Pedagogical Checks (study_ch13.js)
// ============================================================================

const { QUESTIONS_BANK } = require(QUESTIONS_JS);
const STUDY_CH13 = require(STUDY_CH13_JS);

assert.equal(STUDY_CH13.chapter, 13, "STUDY_CH13.chapter must be 13");
assert.deepEqual(
  STUDY_CH13.concepts.map((c) => c.conceptNumber),
  ["13.1", "13.2", "13.3", "13.4"],
  "Chapter 13 study guide must cover all Concepts 13.1, 13.2, 13.3, 13.4"
);

const studySource = fs.readFileSync(STUDY_CH13_JS, "utf8");
assert.equal(/<\s*svg\b/i.test(studySource), false, "study_ch13.js must contain zero <svg> tags");
assert.ok(
  studySource.includes('<span class="ltr-term" dir="ltr">'),
  "study_ch13.js must isolate embedded English terms with .ltr-term dir='ltr'"
);

// Verify all 85 Chapter 13 questions are mapped without duplicates or omissions
const ch13BankIds = QUESTIONS_BANK.filter((q) => q.chapter === 13).map((q) => q.id);
assert.equal(ch13BankIds.length, 85, "Expected 85 Ch 13 questions in QUESTIONS_BANK");

const mappedIds = [];
const allFigurePaths = [];
let subsectionCount = 0;

for (const concept of STUDY_CH13.concepts) {
  assert.ok(Array.isArray(concept.subsections) && concept.subsections.length > 0);
  for (const sub of concept.subsections) {
    subsectionCount += 1;
    assert.ok(sub.intuitionHtml && sub.intuitionHtml.length > 50, `Missing Layer 1 intuition in ${sub.id}`);
    assert.ok(Array.isArray(sub.bulletsHtml) && sub.bulletsHtml.length >= 3, `Sparse Layer 2 bullets in ${sub.id}`);
    assert.ok(sub.ploidyHtml && sub.ploidyHtml.length > 40, `Missing Layer 3 ploidy logic in ${sub.id}`);
    assert.ok(sub.examDnaHtml && sub.examDnaHtml.length > 40, `Missing Layer 4 JUST Exam DNA in ${sub.id}`);
    assert.ok(Array.isArray(sub.figures) && sub.figures.length >= 1, `Missing figure in ${sub.id}`);
    for (const fig of sub.figures) {
      allFigurePaths.push(fig.imagePath);
      const diskFile = path.join(ROOT, fig.imagePath);
      assert.ok(fs.existsSync(diskFile), `Missing figure file on disk: ${fig.imagePath}`);
      assert.ok(fs.statSync(diskFile).size > 5000, `Suspiciously small figure PNG: ${fig.imagePath}`);
      assert.ok(Array.isArray(fig.breakdownPointers) && fig.breakdownPointers.length >= 2);
      assert.ok(fig.trapsAndHack && fig.trapsAndHack.length > 20);
    }
    for (const qid of sub.questionIds) {
      mappedIds.push(qid);
    }
  }
}

assert.equal(subsectionCount, 7, "Expected 7 masterclass subsections across Concepts 13.1-13.4");
assert.equal(mappedIds.length, 85, `Expected 85 mapped Ch 13 MCQs, got ${mappedIds.length}`);
assert.equal(new Set(mappedIds).size, 85, "Duplicate question IDs mapped in study_ch13.js");
for (const id of ch13BankIds) {
  assert.ok(mappedIds.includes(id), `Chapter 13 question ${id} missing from study_ch13.js`);
}
assert.ok(allFigurePaths.length >= 11, `Expected >= 11 figure cards across Ch 13, got ${allFigurePaths.length}`);
assert.ok(
  STUDY_CH13.goldenSummary &&
    Array.isArray(STUDY_CH13.goldenSummary.tableRows) &&
    STUDY_CH13.goldenSummary.tableRows.length >= 7 &&
    Array.isArray(STUDY_CH13.goldenSummary.topTrapsHtml) &&
    STUDY_CH13.goldenSummary.topTrapsHtml.length >= 8,
  "Golden Summary must contain full ploidy/chromatid tracker table (>=7 rows) and top 8 JUST traps"
);
console.log(
  `[PASS] study_ch13.js passes 4-layer audit across ${subsectionCount} subsections, all 85 unique Ch 13 questions, and ${allFigurePaths.length} verified figure cards.`
);

// ============================================================================
// 2. Live Headless Browser file:// Integration Checks
// ============================================================================

const browserExe = findBrowserExecutable();
if (!browserExe) {
  console.log("[SKIP] No Chrome/Edge executable found.");
  process.exit(0);
}

const userDir = fs.mkdtempSync(path.join(os.tmpdir(), "hss103bt-study13-"));
const proc = spawn(
  browserExe,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--allow-file-access-from-files",
    "--remote-debugging-port=0",
    `--user-data-dir=${userDir}`,
    "about:blank",
  ],
  { stdio: ["ignore", "pipe", "pipe"] }
);

let cdp;
try {
  const wsBrowserUrl = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("Timed out launching browser")), 10000);
    proc.stderr.on("data", (chunk) => {
      const m = chunk.toString().match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) { clearTimeout(timer); resolve(m[1]); }
    });
    proc.once("exit", (code) => { clearTimeout(timer); reject(new Error(`Exited ${code}`)); });
  });

  const port = new URL(wsBrowserUrl).port;
  const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const pageTarget = targets.find((t) => t.type === "page") || targets[0];
  cdp = new CDPClient(pageTarget.webSocketDebuggerUrl);
  await cdp.connect();
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  await cdp.send("Page.navigate", { url: pathToFileURL(INDEX_HTML).href });
  await new Promise((r) => setTimeout(r, 700));
  await cdp.evalJS("localStorage.clear(); location.reload();");
  await new Promise((r) => setTimeout(r, 700));

  const studyRes = await cdp.evalJS(`(async () => {
    const studyTab = document.getElementById('nav-tab-study');
    if (!studyTab) throw new Error('Study tab not found');
    studyTab.click();
    await new Promise(r => setTimeout(r, 300));

    const ch13Btn = document.getElementById('study-ch-btn-13');
    if (!ch13Btn || ch13Btn.disabled) throw new Error('Chapter 13 study button missing or disabled');
    ch13Btn.click();
    await new Promise(r => setTimeout(r, 450));

    const view = document.getElementById('view-study');
    if (view.classList.contains('hidden')) throw new Error('view-study remained hidden');

    // Verify all 4 layers rendered in DOM for all 7 subsections
    const ploidyBoxCount = view.querySelectorAll('.study-ploidy-box').length;
    const examDnaBoxCount = view.querySelectorAll('.study-examdna-box').length;

    // Wait for all study images to finish loading
    const imgs = [...view.querySelectorAll('img.figure-img')];
    for (const img of imgs) {
      if (!img.complete) {
        await new Promise(r => { img.onload = r; img.onerror = r; });
      }
    }
    const brokenImgs = imgs.filter(i => !i.complete || i.naturalWidth === 0).map(i => i.getAttribute('src'));

    // Lightbox check on first study figure
    imgs[0].click();
    await new Promise(r => setTimeout(r, 120));
    const modal = document.getElementById('lightbox-modal');
    const lightboxOpened = !modal.classList.contains('hidden');
    document.getElementById('lightbox-close-btn').click();
    await new Promise(r => setTimeout(r, 120));
    const lightboxClosed = modal.classList.contains('hidden');

    // Embedded topic quiz checks: answer item 0 WRONG, item 1 RIGHT
    const quizItems = [...view.querySelectorAll('.study-quiz-item')];
    if (quizItems.length !== 85) throw new Error('Expected 85 embedded topic quiz items, got ' + quizItems.length);

    const wrongItem = quizItems[0];
    const qWrongId = wrongItem.getAttribute('data-qid');
    const qWrong = window.QUESTIONS_BANK.find(q => q.id === qWrongId);
    const wrongOptBtn = [...wrongItem.querySelectorAll('.option-btn')]
      .find(b => b.querySelector('.option-text').textContent !== qWrong.correctAnswerText);
    wrongOptBtn.click();
    await new Promise(r => setTimeout(r, 100));

    const rightItem = quizItems[1];
    const qRightId = rightItem.getAttribute('data-qid');
    const qRight = window.QUESTIONS_BANK.find(q => q.id === qRightId);
    const rightOptBtn = [...rightItem.querySelectorAll('.option-btn')]
      .find(b => b.querySelector('.option-text').textContent === qRight.correctAnswerText);
    rightOptBtn.click();
    await new Promise(r => setTimeout(r, 100));

    const storedAfterStudy = JSON.parse(localStorage.getItem('hss103bt_master_bank_v1') || '{}');
    const hasMistakeNotice = Boolean(wrongItem.querySelector('.study-mistakes-notice'));
    const topMistakesCount = document.getElementById('top-mistakes-count').textContent;
    const readinessText = document.getElementById('readiness-percent').textContent;

    // Switch to Mistakes Bank and confirm qWrongId is queued
    document.getElementById('nav-tab-mistakes').click();
    await new Promise(r => setTimeout(r, 150));
    const mistakeStem = document.getElementById('mistakes-question-stem').textContent;

    // Switch back to Study -> Ch 13, toggle Arabic UI, then click Golden Summary CTA
    document.getElementById('nav-tab-study').click();
    await new Promise(r => setTimeout(r, 150));
    document.getElementById('study-ch-btn-13').click();
    await new Promise(r => setTimeout(r, 150));
    document.getElementById('lang-btn-ar').click();
    await new Promise(r => setTimeout(r, 150));
    const arDir = document.documentElement.dir;

    const ctaBtn = document.getElementById('study-launch-practice-cta');
    if (!ctaBtn) throw new Error('Golden Summary CTA button missing');
    ctaBtn.click();
    await new Promise(r => setTimeout(r, 200));

    const practiceActive = !document.getElementById('view-practice').classList.contains('hidden');
    const practiceChapterVal = document.getElementById('practice-chapter-filter').value;
    const practiceCounter = document.getElementById('practice-counter-text').textContent;

    return {
      ploidyBoxCount,
      examDnaBoxCount,
      imgCount: imgs.length,
      brokenImgs,
      lightboxOpened,
      lightboxClosed,
      qWrongId,
      qRightId,
      mistakesIds: storedAfterStudy.mistakesIds || [],
      masteredIds: storedAfterStudy.masteredIds || [],
      hasMistakeNotice,
      topMistakesCount,
      readinessText,
      mistakeMatchesStudyWrong: mistakeStem === qWrong.question,
      arDir,
      practiceActive,
      practiceChapterVal,
      practiceCounter,
      svgCount: document.querySelectorAll('svg').length
    };
  })()`);

  assert.equal(studyRes.ploidyBoxCount, 7, "All 7 Ch 13 subsections must render Layer 3 Ploidy Logic box");
  assert.equal(studyRes.examDnaBoxCount, 7, "All 7 Ch 13 subsections must render Layer 4 JUST Exam DNA box");
  assert.equal(studyRes.brokenImgs.length, 0, `Broken study images: ${studyRes.brokenImgs.join(", ")}`);
  assert.ok(studyRes.imgCount >= 11);
  assert.equal(studyRes.lightboxOpened, true, "Clicking study figure must open lightbox");
  assert.equal(studyRes.lightboxClosed, true, "Clicking lightbox close button must close lightbox");
  assert.ok(studyRes.mistakesIds.includes(studyRes.qWrongId), "Wrong study answer must enter mistakesIds");
  assert.ok(studyRes.masteredIds.includes(studyRes.qRightId), "Correct study answer must enter masteredIds");
  assert.equal(studyRes.hasMistakeNotice, true, "Wrong study answer must display Mistakes sync notice");
  assert.equal(studyRes.topMistakesCount, "1", "Top Mistakes count must update to 1");
  assert.notEqual(studyRes.readinessText, "0.0%", "Readiness % must update after study mastery");
  assert.equal(studyRes.mistakeMatchesStudyWrong, true, "Mistakes Bank must show missed question from Study Mode");
  assert.equal(studyRes.arDir, "rtl", "Arabic toggle must work cleanly in Study Mode Ch 13");
  assert.equal(studyRes.practiceActive, true, "Golden Summary CTA must open Practice Mode");
  assert.equal(studyRes.practiceChapterVal, "13", "Golden Summary CTA must filter Practice Mode to Chapter 13");
  assert.match(studyRes.practiceCounter, /85/, "Chapter 13 Practice session must contain 85 questions");
  assert.equal(studyRes.svgCount, 0, "DOM must contain zero <svg> elements");

  const runtimeErrors = cdp.events.filter(
    (e) =>
      e.method === "Runtime.exceptionThrown" ||
      (e.method === "Runtime.consoleAPICalled" && e.params?.type === "error")
  );
  assert.equal(runtimeErrors.length, 0, `Browser runtime errors: ${JSON.stringify(runtimeErrors)}`);
  console.log("[PASS] Live Study Guide Ch 13 4-layer flow, figures, Mistakes sync, and Practice CTA verified.");
} finally {
  if (cdp) cdp.close();
  if (!proc.killed) proc.kill();
  await new Promise((r) => proc.once("exit", r)).catch(() => {});
  try { fs.rmSync(userDir, { recursive: true, force: true }); } catch {}
}
