#!/usr/bin/env node
/**
 * Black-box application logic & live file:// headless browser integration suite
 * for HSS103BT Second Exam Master Bank.
 *
 * Run:
 *   node tests/verify_app.mjs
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

const QUESTIONS_JS = path.join(ROOT, "questions.js");
const APP_JS = path.join(ROOT, "app.js");
const INDEX_HTML = path.join(ROOT, "index.html");

let passed = 0;
let failed = 0;

async function test(name, fn) {
  try {
    await fn();
    passed += 1;
    console.log(`[PASS] ${name}`);
  } catch (err) {
    failed += 1;
    console.error(`[FAIL] ${name}`);
    console.error("  ", err && err.stack ? err.stack : err);
  }
}

function pickFn(obj, candidates, label) {
  for (const name of candidates) {
    if (obj && typeof obj[name] === "function") return obj[name];
  }
  throw new Error(`Missing expected BioMasterApp export for ${label} (tried: ${candidates.join(", ")})`);
}

// ============================================================================
// 1. Data Layer & Mock Blueprint Checks (questions.js)
// ============================================================================

let QUESTIONS_BANK;
let BANK_META;

await test("questions.js exports 340 unique questions & valid BANK_META", () => {
  assert.ok(fs.existsSync(QUESTIONS_JS), `Missing ${QUESTIONS_JS}`);
  const mod = require(QUESTIONS_JS);
  QUESTIONS_BANK = mod.QUESTIONS_BANK;
  BANK_META = mod.BANK_META;

  assert.ok(Array.isArray(QUESTIONS_BANK), "QUESTIONS_BANK must be an array");
  assert.equal(QUESTIONS_BANK.length, 340, "QUESTIONS_BANK must have 340 questions");
  assert.ok(BANK_META && BANK_META.mockExams, "BANK_META.mockExams must exist");
});

await test("Mock Exams 1, 2, 3 each have 30 unique IDs (9 Ch10 + 7 Ch12 + 7 Ch13 + 7 Ch14)", () => {
  const byId = new Map(QUESTIONS_BANK.map((q) => [q.id, q]));
  const expectedDist = { 10: 9, 12: 7, 13: 7, 14: 7 };

  for (const examId of [1, 2, 3]) {
    const ids = BANK_META.mockExams[examId] || BANK_META.mockExams[String(examId)];
    assert.ok(Array.isArray(ids), `mockExams[${examId}] must be an array`);
    assert.equal(ids.length, 30, `Mock Exam ${examId} must have 30 questions`);
    assert.equal(new Set(ids).size, 30, `Mock Exam ${examId} must not contain duplicate IDs`);

    const dist = { 10: 0, 12: 0, 13: 0, 14: 0 };
    for (const id of ids) {
      const q = byId.get(id);
      assert.ok(q, `Mock Exam ${examId} references unknown question ID: ${id}`);
      dist[q.chapter] = (dist[q.chapter] || 0) + 1;
    }
    assert.deepEqual(dist, expectedDist, `Mock Exam ${examId} chapter distribution mismatch`);
  }
});

// ============================================================================
// 2. Pure Engine Logic Checks (app.js)
// ============================================================================

let appMod;

await test("app.js loads in Node and exports BioMasterApp pure engine", () => {
  assert.ok(fs.existsSync(APP_JS), `Missing ${APP_JS}`);
  const loaded = require(APP_JS);
  appMod = loaded && loaded.BioMasterApp ? loaded.BioMasterApp : loaded;
  assert.ok(appMod && typeof appMod === "object", "app.js must export BioMasterApp in Node");
});

await test("Fisher-Yates shuffler randomizes order cleanly without mutating source array", () => {
  const shuffle = pickFn(appMod, ["fisherYatesShuffle", "shuffleArray", "shuffle"], "Fisher-Yates shuffle");
  const source = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const snapshot = [...source];

  const seenOrders = new Set();
  for (let i = 0; i < 12; i += 1) {
    const res = shuffle(source);
    assert.deepEqual(source, snapshot, "Source array must NEVER be mutated by shuffle");
    assert.equal(res.length, source.length, "Shuffled array must preserve length");
    assert.deepEqual([...res].sort((a, b) => a - b), snapshot, "Shuffled array must preserve exact elements");
    seenOrders.add(res.join(","));
  }
  assert.ok(seenOrders.size >= 4, `Expected multiple distinct random permutations, got ${seenOrders.size}`);

  // Deterministic RNG support check if 2nd arg accepted
  const fixedZero = shuffle([1, 2, 3, 4], () => 0);
  assert.equal(fixedZero.length, 4);
});

await test("Option-identity grading is strictly case-sensitive across shuffled options (GG x Gg vs Gg x Gg)", () => {
  const shuffle = pickFn(appMod, ["fisherYatesShuffle", "shuffleArray", "shuffle"], "shuffle");
  const gradeOption = pickFn(appMod, ["gradeOption", "isOptionCorrect", "checkAnswer"], "option grader");
  const byId = new Map(QUESTIONS_BANK.map((q) => [q.id, q]));

  const caseTargets = ["ch14_11", "ch14_20", "ch14_21"];
  for (const qid of caseTargets) {
    const q = byId.get(qid);
    assert.ok(q, `Missing test question ${qid}`);

    for (let trial = 0; trial < 10; trial += 1) {
      const shuffledOpts = shuffle(q.options);
      assert.equal(shuffledOpts.length, 4);

      for (const opt of shuffledOpts) {
        const text = typeof opt === "string" ? opt : opt.text;
        const expected = text === q.correctAnswerText;
        assert.equal(
          Boolean(gradeOption(q, text)),
          expected,
          `${qid}: grading(${JSON.stringify(text)}) must be ${expected}`
        );
      }

      // Specifically assert lowercase/wrong-case sibling is NOT treated as correct
      if (qid === "ch14_11") {
        assert.ok(shuffledOpts.some((o) => (typeof o === "string" ? o : o.text) === "GG x Gg"));
        assert.ok(shuffledOpts.some((o) => (typeof o === "string" ? o : o.text) === "Gg x Gg"));
        assert.equal(q.correctAnswerText, "Gg x Gg");
        assert.equal(Boolean(gradeOption(q, "GG x Gg")), false, "GG x Gg must be FALSE for ch14_11");
        assert.equal(Boolean(gradeOption(q, "Gg x Gg")), true, "Gg x Gg must be TRUE for ch14_11");
      }
    }
  }
});

await test("Exact 70% / 20% / 10% Readiness formula across all edge cases", () => {
  const computeReadiness = pickFn(
    appMod,
    ["computeReadiness", "calculateReadiness", "getReadiness"],
    "Readiness calculator"
  );

  const makeState = (masteredCount, mistakesCount, mockBestScores) => ({
    version: 1,
    masteredIds: QUESTIONS_BANK.slice(0, masteredCount).map((q) => q.id),
    mistakesIds: QUESTIONS_BANK.slice(masteredCount, masteredCount + mistakesCount).map((q) => q.id),
    mockBestScores,
    mockAttempts: { "1": null, "2": null, "3": null },
  });

  const approx = (actual, expected, msg) => {
    assert.ok(Math.abs(actual - expected) < 0.05, `${msg}: got ${actual}, expected ${expected}`);
  };

  // Case 1: 0 attempted, 0 mocks => 0%
  const r0 = computeReadiness(makeState(0, 0, { "1": null, "2": null, "3": null }), QUESTIONS_BANK);
  approx(r0.total ?? r0.readiness ?? r0.percent, 0, "0 attempted readiness");

  // Case 2: 50 mastered, 10 mistakes, 0 mocks
  // coverage = (50/340)*70 = 10.2941, clearance = (50/60)*20 = 16.6667, mock = 0 => 26.9608
  const rPartial = computeReadiness(makeState(50, 10, { "1": null, "2": null, "3": null }), QUESTIONS_BANK);
  approx(rPartial.total ?? rPartial.readiness ?? rPartial.percent, (50 / 340) * 70 + (50 / 60) * 20, "Partial mastery + mistakes");

  // Case 3: 340 mastered, 0 mistakes, 0 mocks => exactly 90%
  const r340 = computeReadiness(makeState(340, 0, { "1": null, "2": null, "3": null }), QUESTIONS_BANK);
  approx(r340.total ?? r340.readiness ?? r340.percent, 90, "340 mastered, 0 mistakes, 0 mocks");

  // Case 4: 340 mastered, 0 mistakes, all 3 mocks at 29/30 (96.67% < 97%) => < 100%
  const r29 = computeReadiness(makeState(340, 0, { "1": 29, "2": 29, "3": 29 }), QUESTIONS_BANK);
  const v29 = r29.total ?? r29.readiness ?? r29.percent;
  approx(v29, 90 + (29 / 30) * 10, "340 mastered + 29/30 mocks (<97%)");
  assert.ok(v29 < 100, "29/30 avg (96.67%) must NOT round up to 100%");

  // Case 5: 340 mastered, 0 mistakes, all 3 mocks >= 97% (30, 29, 29 => 88/90 = 97.78%) => 100%
  const r97 = computeReadiness(makeState(340, 0, { "1": 30, "2": 29, "3": 29 }), QUESTIONS_BANK);
  approx(r97.total ?? r97.readiness ?? r97.percent, 100, "340 mastered + >=97% avg mocks");

  // Case 6: 340 mastered, 0 mistakes, all 3 mocks 30/30 => 100%
  const r100 = computeReadiness(makeState(340, 0, { "1": 30, "2": 30, "3": 30 }), QUESTIONS_BANK);
  approx(r100.total ?? r100.readiness ?? r100.percent, 100, "340 mastered + 30/30 mocks");
});

await test("Unified Mistakes Bank disjointness, Mock grading/monotonicity & State sanitization", () => {
  const sanitizeState = pickFn(appMod, ["sanitizeState", "normalizeState"], "state sanitizer");
  const applyOutcome = pickFn(
    appMod,
    ["applyPracticeAnswer", "applyAnswerOutcome", "recordAnswerOutcome", "updateMasteryState"],
    "answer outcome updater"
  );
  const applyDrill = appMod.applyMistakeDrillAnswer || applyOutcome;
  const createDrillQueue = appMod.createMistakesDrillQueue;
  const submitMock = pickFn(
    appMod,
    ["gradeMockExam", "gradeAndRecordMockExam", "submitMockExam"],
    "mock exam grader"
  );

  // Sanitization test: invalid IDs, duplicates, overlapping mastered & mistakes, out-of-range scores
  const dirty = {
    version: 1,
    masteredIds: ["ch10_01", "ch10_01", "fake_999", "ch10_02"],
    mistakesIds: ["ch10_02", "ch12_01", "nonexistent_id"],
    mockBestScores: { "1": 45, "2": -5, "3": "not-a-num" },
    mockAttempts: { "1": "bad", "2": null, "3": null },
  };
  const clean = sanitizeState(dirty, QUESTIONS_BANK);
  assert.deepEqual(clean.mistakesIds, ["ch10_02", "ch12_01"]);
  assert.deepEqual(clean.masteredIds, ["ch10_01"], "mistakesIds must take precedence over masteredIds");
  assert.equal(clean.mockBestScores["1"], 30, "mockBestScores must clamp >30 to 30");
  assert.equal(clean.mockBestScores["2"], 0, "mockBestScores must clamp <0 to 0");
  assert.equal(clean.mockBestScores["3"], null, "non-numeric mockBestScores must become null");

  // Practice wrong -> adds to mistakesIds, removes from masteredIds
  let s = applyOutcome(clean, "ch10_01", false);
  assert.ok(s.mistakesIds.includes("ch10_01"), "Wrong answer must add to mistakesIds");
  assert.ok(!s.masteredIds.includes("ch10_01"), "Wrong answer must remove from masteredIds");

  // Mistakes drill / Practice correct -> adds to masteredIds, removes from mistakesIds
  s = applyOutcome(s, "ch10_01", true);
  assert.ok(!s.mistakesIds.includes("ch10_01"), "Correct answer must remove from mistakesIds");
  assert.ok(s.masteredIds.includes("ch10_01"), "Correct answer must add to masteredIds");

  // Verify strict disjointness
  const overlap = s.masteredIds.filter((id) => s.mistakesIds.includes(id));
  assert.equal(overlap.length, 0, "masteredIds and mistakesIds must remain disjoint");

  // Mistakes Drill snapshot queue invariant: mastering queue[0] must NOT mutate queue or shift queue[1]
  if (createDrillQueue) {
    let drillState = applyOutcome(s, "ch10_01", false);
    drillState = applyOutcome(drillState, "ch10_02", false);
    const queue = createDrillQueue(drillState, QUESTIONS_BANK, "all");
    assert.ok(queue.length >= 2, "Snapshot queue must have >= 2 items");
    const firstId = queue[0].id;
    const secondId = queue[1].id;
    drillState = applyDrill(drillState, firstId, true);
    assert.ok(!drillState.mistakesIds.includes(firstId), "Mastered drill item must be removed from mistakesIds");
    assert.equal(queue[0].id, firstId, "Snapshot queue[0] must remain intact");
    assert.equal(queue[1].id, secondId, "Snapshot queue[1] must not shift when item 0 is mastered");
    s = drillState;
  }

  // Mock Exam 1 submission: 20 correct, 5 wrong, 5 unanswered => score 20, monotonic best score
  const exam1Ids = BANK_META.mockExams[1] || BANK_META.mockExams["1"];
  const byId = new Map(QUESTIONS_BANK.map((q) => [q.id, q]));
  const makeSubmissions = (correctCount, wrongCount) =>
    exam1Ids.map((qid, idx) => {
      const q = byId.get(qid);
      const wrongOpt = q.options.find((o) => o !== q.correctAnswerText);
      let chosenText = null;
      if (idx < correctCount) chosenText = q.correctAnswerText;
      else if (idx < correctCount + wrongCount) chosenText = wrongOpt;
      return { questionId: qid, options: [...q.options], chosenText };
    });

  const createDefaultState = pickFn(appMod, ["createDefaultState"], "default state");
  const mockBaseState = createDefaultState();

  const resHigh = submitMock(mockBaseState, 1, makeSubmissions(24, 4), 600, QUESTIONS_BANK);
  const stateAfterHigh = resHigh.state || resHigh;
  assert.equal(stateAfterHigh.mockBestScores["1"], 24);
  for (let i = 0; i < 24; i += 1) {
    assert.ok(stateAfterHigh.masteredIds.includes(exam1Ids[i]));
    assert.ok(!stateAfterHigh.mistakesIds.includes(exam1Ids[i]));
  }
  for (let i = 24; i < 30; i += 1) {
    assert.ok(stateAfterHigh.mistakesIds.includes(exam1Ids[i]), "Wrong and unanswered mock items must enter mistakesIds");
    assert.ok(!stateAfterHigh.masteredIds.includes(exam1Ids[i]));
  }

  // Higher retake (score 30) updates mockBestScores["1"] to 30
  const resPerfect = submitMock(stateAfterHigh, 1, makeSubmissions(30, 0), 500, QUESTIONS_BANK);
  const stateAfterPerfect = resPerfect.state || resPerfect;
  assert.equal(stateAfterPerfect.mockBestScores["1"], 30, "Higher retake must update mockBestScores");

  // Lower retake (score 20) must NOT lower mockBestScores["1"] from 30
  const resLow = submitMock(stateAfterPerfect, 1, makeSubmissions(20, 10), 400, QUESTIONS_BANK);
  const stateAfterLow = resLow.state || resLow;
  assert.equal(stateAfterLow.mockBestScores["1"], 30, "mockBestScores must be monotonic");
});

await test("Export/Import JSON validator rejects malformed JSON cleanly", () => {
  const parseImport = pickFn(
    appMod,
    ["parseImportedProgress", "importProgressJson", "validateImportJson"],
    "import JSON parser"
  );
  const badResult = parseImport("{ bad json", QUESTIONS_BANK);
  assert.equal(badResult.ok, false, "Malformed JSON must fail cleanly without throwing");
  assert.ok(badResult.error, "Malformed JSON must return an error message");

  const validJson = JSON.stringify({
    version: 1,
    masteredIds: ["ch10_01", "ch12_01"],
    mistakesIds: ["ch12_01", "ch13_01"],
    mockBestScores: { "1": 28, "2": null, "3": 30 },
  });
  const goodResult = parseImport(validJson, QUESTIONS_BANK);
  assert.equal(goodResult.ok, true);
  assert.deepEqual(goodResult.state.masteredIds, ["ch10_01"]);
  assert.deepEqual(goodResult.state.mistakesIds, ["ch12_01", "ch13_01"]);
});

// ============================================================================
// 3. Live Headless Browser file:// Integration Smoke Check (Chrome / Edge CDP)
// ============================================================================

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
    try {
      this.ws.close();
    } catch {}
  }
}

const browserExe = findBrowserExecutable();

if (!browserExe) {
  console.log("[SKIP] Live headless browser smoke test: neither Chrome nor Edge executable found.");
} else {
  await test(`Live file:// browser smoke test via ${path.basename(browserExe)} CDP`, async () => {
    assert.ok(fs.existsSync(INDEX_HTML), `Missing ${INDEX_HTML}`);
    const userDir = fs.mkdtempSync(path.join(os.tmpdir(), "hss103bt-cdp-"));
    const fileUrl = pathToFileURL(INDEX_HTML).href;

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
        const timer = setTimeout(() => reject(new Error("Timed out launching headless browser")), 10000);
        proc.stderr.on("data", (chunk) => {
          const m = chunk.toString().match(/DevTools listening on (ws:\/\/[^\s]+)/);
          if (m) {
            clearTimeout(timer);
            resolve(m[1]);
          }
        });
        proc.once("exit", (code) => {
          clearTimeout(timer);
          reject(new Error(`Browser exited early with code ${code}`));
        });
      });

      const port = new URL(wsBrowserUrl).port;
      const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      const pageTarget = targets.find((t) => t.type === "page") || targets[0];
      assert.ok(pageTarget && pageTarget.webSocketDebuggerUrl, "No CDP page target found");

      cdp = new CDPClient(pageTarget.webSocketDebuggerUrl);
      await cdp.connect();
      await cdp.send("Page.enable");
      await cdp.send("Runtime.enable");
      await cdp.send("Log.enable");

      // Navigate directly to file:///.../index.html
      await cdp.send("Page.navigate", { url: fileUrl });
      await new Promise((r) => setTimeout(r, 700));

      // Verify zero runtime/console errors on boot
      const runtimeErrors = cdp.events.filter(
        (e) =>
          e.method === "Runtime.exceptionThrown" ||
          (e.method === "Runtime.consoleAPICalled" && e.params?.type === "error")
      );
      assert.equal(
        runtimeErrors.length,
        0,
        `Browser console/runtime errors on file:// boot: ${JSON.stringify(runtimeErrors)}`
      );

      // Verify clean initial state & header readiness
      await cdp.evalJS(`localStorage.clear(); location.reload();`);
      await new Promise((r) => setTimeout(r, 600));

      const bootCheck = await cdp.evalJS(`(() => {
        return {
          bankLen: Array.isArray(window.QUESTIONS_BANK) ? window.QUESTIONS_BANK.length : 0,
          hasMeta: Boolean(window.BANK_META),
          svgCount: document.querySelectorAll('svg').length,
          bodyText: document.body.innerText
        };
      })()`);
      assert.equal(bootCheck.bankLen, 340, "window.QUESTIONS_BANK must have 340 questions in browser");
      assert.ok(bootCheck.hasMeta, "window.BANK_META must exist in browser");
      assert.equal(bootCheck.svgCount, 0, "DOM must contain ZERO <svg> elements");
      assert.match(bootCheck.bodyText, /0\.0%|0%/, "Initial readiness must show 0%");

      // Test Breakdown toggle
      await cdp.evalJS(`(() => {
        const btn = [...document.querySelectorAll('button')].find(b => /breakdown/i.test(b.textContent));
        if (!btn) throw new Error('Breakdown button not found');
        btn.click();
      })()`);
      await new Promise((r) => setTimeout(r, 200));
      const breakdownText = await cdp.evalJS(`document.body.innerText`);
      assert.match(breakdownText, /90/);
      assert.match(breakdownText, /85/);
      assert.match(breakdownText, /80/);

      // Filter Practice to Figure Questions and verify real PNG loads + Lightbox opens & closes
      const figRes = await cdp.evalJS(`(async () => {
        const selects = [...document.querySelectorAll('select')];
        for (const sel of selects) {
          const figOpt = [...sel.options].find(o => o.value === 'figure' || /figure/i.test(o.text));
          if (figOpt) {
            sel.value = figOpt.value;
            sel.dispatchEvent(new Event('change', { bubbles: true }));
            break;
          }
        }
        await new Promise(r => setTimeout(r, 250));
        const img = [...document.querySelectorAll('img')].find(i => i.getAttribute('src')?.includes('images/'));
        if (!img) throw new Error('No figure <img> rendered in figure filter');
        if (!img.complete) await new Promise(r => { img.onload = r; img.onerror = r; });
        const loaded = img.complete && img.naturalWidth > 0;
        const src = img.getAttribute('src');
        img.click();
        await new Promise(r => setTimeout(r, 150));
        const modal = document.getElementById('lightbox-modal');
        const modalVisible = Boolean(modal && !modal.classList.contains('hidden') && getComputedStyle(modal).display !== 'none');
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
        await new Promise(r => setTimeout(r, 150));
        const modalClosed = Boolean(modal && modal.classList.contains('hidden') && getComputedStyle(modal).display === 'none');
        return { loaded, src, modalVisible, modalClosed };
      })()`);
      assert.equal(figRes.loaded, true, `Figure image failed to load: ${figRes.src}`);
      assert.equal(figRes.modalVisible, true, "Clicking figure must open #lightbox-modal");
      assert.equal(figRes.modalClosed, true, "Pressing Escape must close #lightbox-modal");

      // Reset filter to All, pick WRONG option on current question, verify instant feedback + Mistakes Bank update
      const practiceWrongRes = await cdp.evalJS(`(async () => {
        for (const sel of document.querySelectorAll('select')) {
          const allOpt = [...sel.options].find(o => o.value === 'all' || /^all/i.test(o.text.trim()));
          if (allOpt) {
            sel.value = allOpt.value;
            sel.dispatchEvent(new Event('change', { bubbles: true }));
          }
        }
        await new Promise(r => setTimeout(r, 200));
        const stemEl = document.getElementById('practice-question-stem') || document.body;
        const stem = stemEl.innerText || stemEl.textContent;
        const q = window.QUESTIONS_BANK.find(item => stem.includes(item.question));
        if (!q) throw new Error('Could not match active question in DOM');
        const optContainer = document.getElementById('practice-options-list') || document;
        const btns = [...optContainer.querySelectorAll('button')].filter(b =>
          q.options.some(opt => b.textContent.includes(opt))
        );
        const stripRe = new RegExp('^[A-D][.):]\\\\s*', 'i');
        const stripLabel = (s) => s.replace(stripRe, '').trim();
        const wrongBtn = btns.find(b => stripLabel(b.textContent) !== q.correctAnswerText && b.textContent.trim() !== q.correctAnswerText);
        if (!wrongBtn) throw new Error('Could not locate a wrong option button for ' + q.id);
        wrongBtn.click();
        await new Promise(r => setTimeout(r, 200));
        const stored = JSON.parse(localStorage.getItem('hss103bt_master_bank_v1') || '{}');
        return {
          qid: q.id,
          mistakes: stored.mistakesIds || [],
          hasShortcut: document.body.innerText.includes(q.shortcut)
        };
      })()`);
      assert.ok(practiceWrongRes.mistakes.includes(practiceWrongRes.qid), "Wrong practice answer must persist to mistakesIds");
      assert.equal(practiceWrongRes.hasShortcut, true, "Instant feedback must render <15s shortcut");

      // Switch to Mistakes Bank, answer the mistaken question CORRECTLY, verify auto-removal banner
      const mistakesClearRes = await cdp.evalJS(`(async () => {
        const tabBtn = document.getElementById('nav-tab-mistakes') || [...document.querySelectorAll('button')].find(b => /mistakes/i.test(b.textContent));
        if (!tabBtn) throw new Error('Mistakes Bank mode button not found');
        tabBtn.click();
        await new Promise(r => setTimeout(r, 250));
        const stemEl = document.getElementById('mistakes-question-stem') || document.body;
        const stem = stemEl.innerText || stemEl.textContent;
        const q = window.QUESTIONS_BANK.find(item => stem.includes(item.question));
        if (!q) throw new Error('Could not match question in Mistakes Drill');
        const optContainer = document.getElementById('mistakes-options-list') || document;
        const stripRe = new RegExp('^[A-D][.):]\\\\s*', 'i');
        const stripLabel = (s) => s.replace(stripRe, '').trim();
        const rightBtn = [...optContainer.querySelectorAll('button')].find(b => {
          const t = b.textContent.trim();
          return t === q.correctAnswerText || stripLabel(t) === q.correctAnswerText;
        });
        if (!rightBtn) throw new Error('Could not locate correct option button in Mistakes Drill');
        rightBtn.click();
        await new Promise(r => setTimeout(r, 200));
        const stored = JSON.parse(localStorage.getItem('hss103bt_master_bank_v1') || '{}');
        return {
          bannerPresent: document.body.innerText.includes('تم إتقان السؤال وحذفه من قائمة الأخطاء'),
          mistakesCount: (stored.mistakesIds || []).length,
          masteredHasQ: (stored.masteredIds || []).includes(q.id)
        };
      })()`);
      assert.equal(mistakesClearRes.bannerPresent, true, "Mistakes Drill must show mastery removal Arabic banner");
      assert.equal(mistakesClearRes.mistakesCount, 0, "Mistakes count must drop to 0 after mastery");
      assert.equal(mistakesClearRes.masteredHasQ, true, "Mastered question must enter masteredIds");

      // Switch to Mock Exams, start Mock 1, verify no feedback during exam, submit exam, verify Wrong Answers filter
      const mockRes = await cdp.evalJS(`(async () => {
        const mockTab = document.getElementById('nav-tab-mock') || [...document.querySelectorAll('button')].find(b => /mock/i.test(b.textContent));
        if (!mockTab) throw new Error('Mock Exams tab not found');
        mockTab.click();
        await new Promise(r => setTimeout(r, 200));
        const cardsRoot = document.getElementById('mock-exam-cards') || document;
        const startRe = new RegExp('start|begin|take|exam\\\\s*1', 'i');
        const startBtn = [...cardsRoot.querySelectorAll('button')].find(b => !/review/i.test(b.textContent) && startRe.test(b.textContent));
        if (!startBtn) throw new Error('Start Exam 1 button not found');
        startBtn.click();
        await new Promise(r => setTimeout(r, 250));

        const stemEl = document.getElementById('mock-question-stem') || document.body;
        const stem = stemEl.innerText || stemEl.textContent;
        const q = window.QUESTIONS_BANK.find(item => stem.includes(item.question));
        if (!q) throw new Error('Active Mock 1 question not found');
        const optContainer = document.getElementById('mock-options-list') || document;
        const stripRe = new RegExp('^[A-D][.):]\\\\s*', 'i');
        const stripLabel = (s) => s.replace(stripRe, '').trim();
        const rightBtn = [...optContainer.querySelectorAll('button')].find(b => {
          const t = b.textContent.trim();
          return t === q.correctAnswerText || stripLabel(t) === q.correctAnswerText;
        });
        if (rightBtn) rightBtn.click();
        await new Promise(r => setTimeout(r, 150));
        const leakedDuringExam = document.body.innerText.includes(q.shortcut);

        const submitBtn = document.getElementById('mock-submit-btn') || [...document.querySelectorAll('button')].find(b => b.textContent.includes('إنهاء وتسليم الامتحان'));
        if (!submitBtn) throw new Error('Submit Exam button not found');
        submitBtn.click();
        await new Promise(r => setTimeout(r, 250));
        const postSubmitText = document.body.innerText;

        const wrongOnlyBtn = document.getElementById('mock-review-filter-wrong') || [...document.querySelectorAll('button')].find(b => /Wrong Answers Only/i.test(b.textContent));
        if (!wrongOnlyBtn) throw new Error('Wrong Answers Only review button not found');
        wrongOnlyBtn.click();
        await new Promise(r => setTimeout(r, 150));
        const reviewList = document.getElementById('mock-review-list');
        const wrongReviewCards = reviewList ? reviewList.querySelectorAll('.question-card').length : 0;
        const wrongReviewText = reviewList ? reviewList.innerText : '';
        const excludedCorrectFromWrongFilter = !wrongReviewText.includes(q.question);
        const stored = JSON.parse(localStorage.getItem('hss103bt_master_bank_v1') || '{}');
        return {
          leakedDuringExam,
          hasScore: new RegExp('/ ?30').test(postSubmitText),
          wrongReviewCards,
          excludedCorrectFromWrongFilter,
          mistakesAfterMock: (stored.mistakesIds || []).length,
          bestScore1: stored.mockBestScores ? stored.mockBestScores['1'] : null
        };
      })()`);
      assert.equal(mockRes.leakedDuringExam, false, "Mock Exam must NOT reveal shortcut/explanation before submission");
      assert.equal(mockRes.hasScore, true, "Mock Exam submission must show score / 30");
      assert.equal(mockRes.wrongReviewCards, 29, "Wrong Answers Only review must render strictly 29 missed/unanswered cards");
      assert.equal(mockRes.excludedCorrectFromWrongFilter, true, "Wrong Answers Only review must exclude the 1 correct question");
      assert.equal(mockRes.bestScore1, 1, "Mock 1 score with 1 correct and 29 unanswered must be 1");
      assert.equal(mockRes.mistakesAfterMock, 29, "29 unanswered questions in Mock 1 must enter Mistakes Bank");

      // Double-Confirmation Reset (via Settings tab)
      const resetRes = await cdp.evalJS(`(async () => {
        const settingsTab = document.getElementById('nav-tab-settings');
        if (settingsTab) settingsTab.click();
        await new Promise(r => setTimeout(r, 150));
        const step1 = document.getElementById('settings-reset-step1-btn') || [...document.querySelectorAll('button')].find(b => /Reset All Progress/i.test(b.textContent));
        if (!step1) throw new Error('Reset All Progress button not found');
        step1.click();
        await new Promise(r => setTimeout(r, 150));
        const step2 = document.getElementById('settings-reset-confirm-btn') || [...document.querySelectorAll('button')].find(b => /Confirm Permanent Reset/i.test(b.textContent));
        if (!step2) throw new Error('Confirm Permanent Reset button not found');
        step2.click();
        await new Promise(r => setTimeout(r, 200));
        const stored = JSON.parse(localStorage.getItem('hss103bt_master_bank_v1') || 'null');
        return {
          storedEmpty: !stored || ((stored.masteredIds || []).length === 0 && (stored.mistakesIds || []).length === 0),
          bodyText: document.body.innerText
        };
      })()`);
      assert.equal(resetRes.storedEmpty, true, "Double-confirmation reset must clear persisted mastery/mistakes");
      assert.match(resetRes.bodyText, /0\.0%|0%/, "Readiness must reset to 0%");

      // Confirm zero runtime/console errors throughout entire session
      const allRuntimeErrors = cdp.events.filter(
        (e) =>
          e.method === "Runtime.exceptionThrown" ||
          (e.method === "Runtime.consoleAPICalled" && e.params?.type === "error")
      );
      assert.equal(
        allRuntimeErrors.length,
        0,
        `Runtime errors during browser flow: ${JSON.stringify(allRuntimeErrors)}`
      );
    } finally {
      if (cdp) cdp.close();
      if (!proc.killed) proc.kill();
      await new Promise((r) => proc.once("exit", r)).catch(() => {});
      try {
        fs.rmSync(userDir, { recursive: true, force: true });
      } catch {}
    }
  });
}

console.log(`\nSummary: ${passed} passed, ${failed} failed.`);
if (failed > 0) process.exit(1);
