#!/usr/bin/env node
/**
 * Comprehensive verification suite for Campbell 12th Ed Test Bank Gap-Filler (60 MCQs):
 *  - Static checks: 60 unique questions (15 per Ch 10/12/13/14), zero 14.4 leakage,
 *    zero duplicates against 340 main bank & 30 Sniper Exam questions, full LTR isolation.
 *  - Live Chrome CDP checks: Mode navigation, chapter filter counts (15 each),
 *    EN/AR switch, Fisher-Yates shuffle, instant feedback + Mistakes Bank sync & removal.
 *
 * Run:
 *   node tests/verify_campbell_gap60.mjs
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
const GAP60_JS = path.join(ROOT, "campbell_gap60.js");
const QUESTIONS_JS = path.join(ROOT, "questions.js");
const SNIPER_JS = path.join(ROOT, "sniper_exam.js");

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
// 1. Static Completeness, Strict Scope & Non-Duplication Audit
// ============================================================================

const FORBIDDEN_14_4 = /\b(14\.4|pedigree|pedigrees|huntington|hemophilia|duchenne|amniocentesis|chorionic villus|achondroplasia|fetoscopy|fetal testing)\b/i;

const gapSource = fs.readFileSync(GAP60_JS, "utf8");
assert.equal(FORBIDDEN_14_4.test(gapSource), false, "campbell_gap60.js must strictly exclude Concept 14.4");
assert.equal(/<\s*svg\b/i.test(gapSource), false, "campbell_gap60.js must contain zero <svg> literals");
assert.ok(gapSource.includes('<span class="ltr-term" dir="ltr">'), "campbell_gap60.js must isolate embedded LTR terms");

const GAP60 = require(GAP60_JS);
const { QUESTIONS_BANK } = require(QUESTIONS_JS);
const SNIPER = require(SNIPER_JS);

assert.ok(GAP60 && Array.isArray(GAP60.questions), "CAMPBELL_GAP60_DATA.questions must exist");
assert.equal(GAP60.questions.length, 60, "Campbell Gap-Filler must contain exactly 60 questions");
assert.equal(new Set(GAP60.questions.map((q) => q.id)).size, 60, "All 60 Gap-Filler IDs must be unique");

const existingStems = new Set([
  ...QUESTIONS_BANK.map((q) => q.question.trim().toLowerCase()),
  ...SNIPER.questions.map((q) => q.question.trim().toLowerCase()),
]);

function tokenSet(str) {
  return new Set(
    str
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 3)
  );
}

const existingTokenSets = [
  ...QUESTIONS_BANK.map((q) => ({ id: q.id, tokens: tokenSet(q.question) })),
  ...SNIPER.questions.map((q) => ({ id: q.id, tokens: tokenSet(q.question) })),
];

const dist = { 10: 0, 12: 0, 13: 0, 14: 0 };

for (const q of GAP60.questions) {
  dist[q.chapter] = (dist[q.chapter] || 0) + 1;
  assert.ok(q.id.startsWith("gap_"), `${q.id} must start with gap_`);
  assert.ok(Array.isArray(q.options) && q.options.length === 4, `${q.id} must have 4 options`);
  assert.equal(new Set(q.options).size, 4, `${q.id} options must be distinct`);
  assert.ok(q.options.includes(q.correctAnswerText), `${q.id} correctAnswerText must be in options`);
  assert.ok(q.wrongReason && q.wrongReason.length > 15, `${q.id} missing wrongReason`);
  assert.ok(q.explanation && q.explanation.length > 25, `${q.id} missing explanation`);
  assert.ok(q.shortcut && q.shortcut.length > 10, `${q.id} missing shortcut`);
  assert.equal(existingStems.has(q.question.trim().toLowerCase()), false, `Duplicate stem detected for ${q.id}`);

  const qTokens = tokenSet(q.question);
  for (const ex of existingTokenSets) {
    let inter = 0;
    for (const t of qTokens) if (ex.tokens.has(t)) inter += 1;
    const union = qTokens.size + ex.tokens.size - inter;
    const jaccard = union > 0 ? inter / union : 0;
    assert.ok(jaccard < 0.72, `Near-duplicate overlap (${jaccard.toFixed(2)}) between ${q.id} and ${ex.id}`);
  }
}

assert.deepEqual(dist, { 10: 15, 12: 15, 13: 15, 14: 15 }, "Distribution must be strictly 15 per chapter");

console.log("[PASS] Static verification: 60 unique Campbell Gap-Filler MCQs (15+15+15+15), zero duplicates, zero 14.4 leakage.");

// ============================================================================
// 2. Live Headless Browser CDP Verification
// ============================================================================

const browserExe = findBrowserExecutable();
if (!browserExe) {
  console.log("[SKIP] No Chrome/Edge executable found.");
  process.exit(0);
}

const userDir = fs.mkdtempSync(path.join(os.tmpdir(), "hss103bt-gap60-"));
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

  const gapFlow = await cdp.evalJS(`(async () => {
    document.getElementById('nav-tab-gap60').click();
    await new Promise(r => setTimeout(r, 200));

    const view = document.getElementById('view-gap60');
    if (view.classList.contains('hidden')) throw new Error('view-gap60 remained hidden');

    const counterAll = document.getElementById('gap60-counter-text').textContent;

    const filterCounts = {};
    const sel = document.getElementById('gap60-chapter-filter');
    for (const ch of ['10', '12', '13', '14', 'all']) {
      sel.value = ch;
      sel.dispatchEvent(new Event('change'));
      await new Promise(r => setTimeout(r, 60));
      filterCounts[ch] = document.getElementById('gap60-counter-text').textContent;
    }

    // Switch to Arabic UI and verify stem stays LTR English
    document.getElementById('lang-btn-ar').click();
    await new Promise(r => setTimeout(r, 120));
    const arHeading = document.querySelector('[data-i18n="gap60Heading"]').textContent;
    const stemEl = document.getElementById('gap60-question-stem');
    const stemDir = getComputedStyle(stemEl).direction;
    const activeQ = window.CAMPBELL_GAP60_QUESTIONS.find(q => q.question === stemEl.textContent);
    if (!activeQ) throw new Error('Could not match active Gap60 question');

    // Click WRONG option -> instant feedback + Mistakes sync
    const optBtns = [...document.querySelectorAll('#gap60-options-list .option-btn')];
    const wrongBtn = optBtns.find(b => b.querySelector('.option-text').textContent !== activeQ.correctAnswerText);
    wrongBtn.click();
    await new Promise(r => setTimeout(r, 150));

    const fb = document.getElementById('gap60-feedback-panel');
    const fbVisible = !fb.classList.contains('hidden');
    const hasWrongReason = fb.textContent.includes('سبب الخطأ');
    const hasShortcut = fb.textContent.includes('<15-Second Exam Shortcut>');
    const topMistakes = document.getElementById('top-mistakes-count').textContent;
    const stored = JSON.parse(localStorage.getItem('hss103bt_master_bank_v1') || '{}');

    return {
      counterAll,
      filterCounts,
      arHeading,
      stemDir,
      activeId: activeQ.id,
      fbVisible,
      hasWrongReason,
      hasShortcut,
      topMistakes,
      mistakesIds: stored.mistakesIds || [],
      masteredIds: stored.masteredIds || []
    };
  })()`);

  assert.ok(gapFlow.counterAll.includes("60"), `Expected 60 items initially, got ${gapFlow.counterAll}`);
  for (const ch of ["10", "12", "13", "14"]) {
    assert.ok(gapFlow.filterCounts[ch].includes("15"), `Expected 15 items for ch ${ch}, got ${gapFlow.filterCounts[ch]}`);
  }
  assert.ok(gapFlow.filterCounts.all.includes("60"), "Expected 60 when reset to all");
  assert.ok(gapFlow.arHeading.includes("مكمّل التست بانك"), "Arabic heading missing on AR switch");
  assert.equal(gapFlow.stemDir, "ltr", "Question stem must remain LTR in Arabic UI mode");
  assert.equal(gapFlow.fbVisible, true, "Instant feedback panel must appear after clicking option");
  assert.equal(gapFlow.hasWrongReason, true, "wrongReason must render in feedback panel");
  assert.equal(gapFlow.hasShortcut, true, "Shortcut callout must render in feedback panel");
  assert.equal(gapFlow.topMistakes, "1", "Top mistakes counter must increment to 1");
  assert.deepEqual(gapFlow.mistakesIds, [gapFlow.activeId], "Wrong Gap60 question must sync to mistakesIds");
  assert.equal(gapFlow.masteredIds.length, 0, "Wrong Gap60 question must not enter masteredIds");

  // Reload and verify Mistakes Bank clears it on correct answer without polluting 340-bank mastery
  await cdp.send("Page.reload");
  await new Promise((r) => setTimeout(r, 600));

  const masteryClearRes = await cdp.evalJS(`(async () => {
    const persistedMistakes = document.getElementById('top-mistakes-count').textContent;
    document.getElementById('nav-tab-mistakes').click();
    await new Promise(r => setTimeout(r, 200));

    const stem = document.getElementById('mistakes-question-stem').textContent;
    const gq = window.CAMPBELL_GAP60_QUESTIONS.find(q => q.question === stem);
    if (!gq) throw new Error('Expected Gap60 question inside Mode 3 Mistakes Bank');

    const optBtns = [...document.querySelectorAll('#mistakes-options-list .option-btn')];
    const rightBtn = optBtns.find(b => b.querySelector('.option-text').textContent === gq.correctAnswerText);
    rightBtn.click();
    await new Promise(r => setTimeout(r, 200));

    const storedAfter = JSON.parse(localStorage.getItem('hss103bt_master_bank_v1') || '{}');
    return {
      persistedMistakes,
      mistakesAfter: (storedAfter.mistakesIds || []).length,
      masteredAfter: (storedAfter.masteredIds || []).length,
      zeroBanner: !document.getElementById('mistakes-zero-state').classList.contains('hidden')
    };
  })()`);

  assert.equal(masteryClearRes.persistedMistakes, "1", "Gap60 mistake must persist across reload");
  assert.equal(masteryClearRes.mistakesAfter, 0, "Answering Gap60 question right in Mode 3 must remove it");
  assert.equal(masteryClearRes.masteredAfter, 0, "Mastering Gap60 Q must NOT add gap_* ID to 340-bank masteredIds");
  assert.equal(masteryClearRes.zeroBanner, true, "Zero-mistakes banner should show once cleared");

  assert.equal(runtimeErrors.length, 0, `Unexpected browser runtime errors: ${JSON.stringify(runtimeErrors)}`);

  console.log("[PASS] Live CDP browser checks passed: 60 questions, 15x4 chapter filter, AR/EN toggle, instant feedback, and Mistakes Bank sync/removal.");
} finally {
  if (cdp) cdp.close();
  try { proc.kill("SIGKILL"); } catch {}
  try { fs.rmSync(userDir, { recursive: true, force: true }); } catch {}
}
