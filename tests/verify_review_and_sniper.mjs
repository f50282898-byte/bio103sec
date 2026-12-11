#!/usr/bin/env node
/**
 * Comprehensive verification suite for:
 *  - rapid_review.js (5-tab Rapid High-Speed Final Review + Deadly 15 JUST Traps)
 *  - sniper_exam.js (30-Question JUST Sniper Exam + 10 Inline SVGs + Mistakes Bank Sync)
 *
 * Run:
 *   node tests/verify_review_and_sniper.mjs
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
const RAPID_REVIEW_JS = path.join(ROOT, "rapid_review.js");
const SNIPER_EXAM_JS = path.join(ROOT, "sniper_exam.js");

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
// 1. Static Checks: Rapid Review & Sniper Exam
// ============================================================================

const FORBIDDEN_14_4 = /\b(14\.4|pedigree|pedigrees|huntington|hemophilia|duchenne|amniocentesis|chorionic villus|achondroplasia|fetoscopy|fetal testing)\b/i;

const rapidSource = fs.readFileSync(RAPID_REVIEW_JS, "utf8");
const sniperSource = fs.readFileSync(SNIPER_EXAM_JS, "utf8");

assert.equal(FORBIDDEN_14_4.test(rapidSource), false, "rapid_review.js must strictly exclude Concept 14.4");
assert.equal(FORBIDDEN_14_4.test(sniperSource), false, "sniper_exam.js must strictly exclude Concept 14.4");
assert.ok(rapidSource.includes('<span class="ltr-term" dir="ltr">'), "rapid_review.js must isolate LTR terms");
assert.ok(sniperSource.includes('<span class="ltr-term" dir="ltr">'), "sniper_exam.js must isolate LTR terms");

const RAPID_REVIEW = require(RAPID_REVIEW_JS);
const SNIPER_EXAM = require(SNIPER_EXAM_JS);

assert.ok(RAPID_REVIEW && Array.isArray(RAPID_REVIEW.tabs), "RAPID_REVIEW_DATA.tabs must exist");
assert.deepEqual(
  RAPID_REVIEW.tabs.map((t) => t.id),
  ["ch10", "ch12", "ch13", "ch14", "traps"],
  "Rapid Review must have exactly 5 tabs: ch10, ch12, ch13, ch14, traps"
);
const trapsBlock = RAPID_REVIEW.tabs[4].blocks.find((b) => b.type === "traps");
assert.ok(trapsBlock && Array.isArray(trapsBlock.traps), "Traps block must exist in traps tab");
assert.equal(trapsBlock.traps.length, 15, "Deadly 15 Traps tab must have exactly 15 traps");

assert.ok(SNIPER_EXAM && Array.isArray(SNIPER_EXAM.questions), "SNIPER_EXAM_DATA.questions must exist");
assert.equal(SNIPER_EXAM.questions.length, 30, "Sniper Exam must have exactly 30 questions");
assert.equal(new Set(SNIPER_EXAM.questions.map((q) => q.id)).size, 30, "Sniper Exam IDs must be unique");

const dist = { 10: 0, 12: 0, 13: 0, 14: 0 };
let svgCount = 0;

for (const q of SNIPER_EXAM.questions) {
  dist[q.chapter] = (dist[q.chapter] || 0) + 1;
  assert.ok(Array.isArray(q.options) && q.options.length === 4, `${q.id} must have 4 options`);
  assert.equal(new Set(q.options).size, 4, `${q.id} options must be distinct`);
  assert.ok(q.options.includes(q.answer), `${q.id} answer must match one of its 4 options`);
  assert.ok(q.explanation && q.explanation.length > 25, `${q.id} missing explanation`);
  assert.ok(q.shortcut && q.shortcut.length > 10, `${q.id} missing shortcut`);
  if (q.svgDiagram) {
    assert.ok(q.svgDiagram.includes("<svg") && q.svgDiagram.includes("viewBox="), `${q.id} SVG must have <svg and viewBox`);
    svgCount += 1;
  }
}

assert.deepEqual(dist, { 10: 10, 12: 7, 13: 7, 14: 6 }, "Sniper Exam blueprint must be 10 Ch10 + 7 Ch12 + 7 Ch13 + 6 Ch14");
assert.equal(svgCount, 10, `Expected 10 inline SVG questions in Sniper Exam, got ${svgCount}`);

console.log(
  `[PASS] Static verification: 5 Rapid Review tabs, 15 Deadly Traps, 30 Sniper MCQs (10+7+7+6), 10 SVGs, zero Concept 14.4 leakage.`
);

// ============================================================================
// 2. Live Headless Browser CDP Verification
// ============================================================================

const browserExe = findBrowserExecutable();
if (!browserExe) {
  console.log("[SKIP] No Chrome/Edge executable found.");
  process.exit(0);
}

const userDir = fs.mkdtempSync(path.join(os.tmpdir(), "hss103bt-sniper-"));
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
      if (m) {
        clearTimeout(timer);
        resolve(m[1]);
      }
    });
    proc.once("exit", (code) => {
      clearTimeout(timer);
      reject(new Error(`Browser exited with ${code}`));
    });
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

  const runtimeErrors = [];
  cdp.events.forEach((ev) => {
    if (ev.method === "Runtime.exceptionThrown") runtimeErrors.push(ev.params);
  });

  // Step A: Navigate to Rapid Review, test all 5 tabs + AR/EN toggle
  const reviewCheck = await cdp.evalJS(`(async () => {
    document.getElementById('nav-tab-review').click();
    await new Promise(r => setTimeout(r, 200));
    const view = document.getElementById('view-review');
    if (view.classList.contains('hidden')) throw new Error('view-review remained hidden');

    const tabs = ['ch10', 'ch12', 'ch13', 'ch14', 'traps'];
    const headlines = {};
    for (const tid of tabs) {
      document.getElementById('review-tab-btn-' + tid).click();
      await new Promise(r => setTimeout(r, 80));
      const h = document.querySelector('#review-content-root .review-tab-headline');
      headlines[tid] = h ? h.textContent : '';
    }
    const trapCards = document.querySelectorAll('#review-content-root .review-trap-card').length;

    // Test EN -> AR toggle on Rapid Review
    document.getElementById('lang-btn-ar').click();
    await new Promise(r => setTimeout(r, 100));
    const arHeading = document.querySelector('[data-i18n="reviewHeading"]').textContent;
    const htmlDir = document.documentElement.dir;

    // Launch Sniper Exam directly from Rapid Review CTA
    document.getElementById('review-launch-sniper-btn').click();
    await new Promise(r => setTimeout(r, 250));

    const activeView = document.getElementById('mock-active-subview');
    const paletteBtns = document.querySelectorAll('#mock-palette-grid .palette-btn').length;
    return { headlines, trapCards, arHeading, htmlDir, activeVisible: !activeView.classList.contains('hidden'), paletteBtns };
  })()`);

  assert.equal(reviewCheck.trapCards, 15, "Expected 15 trap cards rendered in traps tab");
  assert.equal(reviewCheck.htmlDir, "rtl", "Expected rtl direction when switching to AR");
  assert.ok(reviewCheck.arHeading.includes("20 دقيقة"), "Expected Arabic heading on AR mode");
  assert.equal(reviewCheck.activeVisible, true, "Expected Sniper Exam to launch directly from Rapid Review CTA");
  assert.equal(reviewCheck.paletteBtns, 30, "Expected 30 palette buttons in active Sniper Exam");
  for (const tid of ["ch10", "ch12", "ch13", "ch14", "traps"]) {
    assert.ok(reviewCheck.headlines[tid].length > 5, `Tab ${tid} headline empty`);
  }

  // Step B: Verify strict exam mode + SVG rendering dimensions + complete exam with 25 correct / 5 wrong
  const sniperFlow = await cdp.evalJS(`(async () => {
    const sniperMap = new Map(window.SNIPER_EXAM_DATA.questions.map(q => [q.id, q]));
    const byStem = new Map(window.SNIPER_EXAM_DATA.questions.map(q => [q.question, q]));

    let svgSeen = 0;
    let maxSvgWidth = 0;
    let feedbackLeaked = false;

    const paletteBtns = () => [...document.querySelectorAll('#mock-palette-grid .palette-btn')];
    for (let i = 0; i < 30; i++) {
      paletteBtns()[i].click();
      await new Promise(r => setTimeout(r, 30));

      const stemText = document.getElementById('mock-question-stem').textContent;
      const sq = byStem.get(stemText);
      if (!sq) throw new Error('Could not match active stem to Sniper question at index ' + i);

      const svgEl = document.querySelector('#mock-figure-box svg');
      if (svgEl) {
        svgSeen += 1;
        const box = svgEl.getBoundingClientRect();
        if (box.width > maxSvgWidth) maxSvgWidth = box.width;
      }

      // Check strict no-feedback mode before and after clicking
      const optBtns = [...document.querySelectorAll('#mock-options-list .option-btn')];
      const wantWrong = i < 5;
      const targetBtn = wantWrong
        ? optBtns.find(b => b.querySelector('.option-text').textContent !== sq.answer)
        : optBtns.find(b => b.querySelector('.option-text').textContent === sq.answer);
      targetBtn.click();
      await new Promise(r => setTimeout(r, 20));

      if (document.querySelector('#mock-active-subview .feedback-panel') ||
          document.querySelector('#mock-options-list .option-correct') ||
          document.querySelector('#mock-options-list .option-wrong')) {
        feedbackLeaked = true;
      }
    }

    document.getElementById('mock-submit-btn').click();
    await new Promise(r => setTimeout(r, 300));

    const verdictText = document.getElementById('mock-review-verdict-banner').textContent;
    const summaryLine = document.getElementById('mock-review-summary-line').textContent;

    document.getElementById('mock-review-filter-wrong').click();
    await new Promise(r => setTimeout(r, 150));
    const wrongCards = document.querySelectorAll('#mock-review-list .question-card').length;

    const stored = JSON.parse(localStorage.getItem('hss103bt_master_bank_v1') || '{}');
    return {
      svgSeen,
      maxSvgWidth,
      feedbackLeaked,
      verdictText,
      summaryLine,
      wrongCards,
      sniperBestScore: stored.sniperBestScore,
      mistakesCount: (stored.mistakesIds || []).length,
      masteredCount: (stored.masteredIds || []).length
    };
  })()`);

  assert.equal(sniperFlow.svgSeen, 10, "Expected all 10 inline SVGs to render inside Sniper Exam");
  assert.ok(sniperFlow.maxSvgWidth > 200, `Expected SVG width > 200px, got ${sniperFlow.maxSvgWidth}`);
  assert.equal(sniperFlow.feedbackLeaked, false, "Strict exam mode leaked feedback during exam");
  assert.ok(sniperFlow.summaryLine.includes("25 / 30"), `Expected 25 / 30 score line, got ${sniperFlow.summaryLine}`);
  assert.ok(sniperFlow.verdictText.includes("25/30"), `Expected verdict text with 25/30, got ${sniperFlow.verdictText}`);
  assert.equal(sniperFlow.wrongCards, 5, "Expected 5 cards in Wrong Answers Only filter");
  assert.equal(sniperFlow.sniperBestScore, 25, "Expected sniperBestScore persisted as 25");
  assert.equal(sniperFlow.mistakesCount, 5, "Expected 5 missed Sniper questions synced to mistakesIds");
  assert.equal(sniperFlow.masteredCount, 0, "Sniper questions must NOT pollute 340-bank masteredIds");

  // Step C: Reload page, verify persistence, then drill & master one Sniper mistake in Mode 3
  await cdp.send("Page.reload", { ignoreCache: false });
  await new Promise((r) => setTimeout(r, 600));

  const mistakesSyncCheck = await cdp.evalJS(`(async () => {
    const topMistakesBefore = document.getElementById('top-mistakes-count').textContent;

    // Check Mock Exam selector displays Sniper best score after reload
    document.getElementById('nav-tab-mock').click();
    await new Promise(r => setTimeout(r, 150));
    const sniperCardText = document.querySelector('.sniper-row-card')?.textContent || '';

    // Go to Mode 3 Mistakes Bank and answer one missed Sniper question correctly
    document.getElementById('nav-tab-mistakes').click();
    await new Promise(r => setTimeout(r, 200));
    const stem = document.getElementById('mistakes-question-stem').textContent;
    const sq = window.SNIPER_EXAM_DATA.questions.find(q => q.question === stem);
    if (!sq) throw new Error('Expected missed Sniper question in Mistakes Bank, got stem: ' + stem);

    const optBtns = [...document.querySelectorAll('#mistakes-options-list .option-btn')];
    const rightBtn = optBtns.find(b => b.querySelector('.option-text').textContent === sq.answer);
    rightBtn.click();
    await new Promise(r => setTimeout(r, 200));

    const storedAfter = JSON.parse(localStorage.getItem('hss103bt_master_bank_v1') || '{}');
    return {
      topMistakesBefore,
      sniperCardHasBest: sniperCardText.includes('25 / 30'),
      mistakesAfterCount: (storedAfter.mistakesIds || []).length,
      masteredAfterCount: (storedAfter.masteredIds || []).length
    };
  })()`);

  assert.equal(mistakesSyncCheck.topMistakesBefore, "5", "Mistakes count should persist across reload");
  assert.equal(mistakesSyncCheck.sniperCardHasBest, true, "Sniper Exam card should show Best Score 25 / 30");
  assert.equal(mistakesSyncCheck.mistakesAfterCount, 4, "Answering Sniper mistake right in Mode 3 must auto-remove it");
  assert.equal(mistakesSyncCheck.masteredAfterCount, 0, "Mastering Sniper Q must NOT add sniper_* ID to main 340 masteredIds");

  assert.equal(runtimeErrors.length, 0, `Unexpected browser runtime errors: ${JSON.stringify(runtimeErrors)}`);

  console.log(
    `[PASS] Live CDP browser checks passed: Rapid Review 5 tabs, EN/AR toggle, Sniper 30Q + 10 SVGs, strict exam mode, 25/30 verdict, localStorage sync & Mode 3 removal.`
  );
} finally {
  if (cdp) cdp.close();
  try { proc.kill("SIGKILL"); } catch {}
  try { fs.rmSync(userDir, { recursive: true, force: true }); } catch {}
}
