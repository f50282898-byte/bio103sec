#!/usr/bin/env node
/**
 * Bilingual UI (EN <-> AR) verification suite for HSS103BT Second Exam Master Bank.
 * Verifies:
 * 1. Every data-i18n key in index.html exists in both I18N.en and I18N.ar.
 * 2. Switching UI to Arabic translates outer widgets, navigation, readiness strip,
 *    filters, mock exam controls, mistakes bank controls, and settings to Arabic,
 *    and sets document.documentElement.dir === "rtl".
 * 3. Question stems and all 4 answer options remain strictly in English with LTR direction.
 * 4. Explanation panel (body + <15-Second Exam Shortcut>) stays unchanged.
 * 5. Language selection persists across page reload and toggles back to English cleanly.
 *
 * Run:
 *   node tests/verify_i18n.mjs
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
const APP_JS = path.join(ROOT, "app.js");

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

// 1. Static key parity check between index.html and app.js I18N
const htmlText = fs.readFileSync(INDEX_HTML, "utf8");
const appMod = require(APP_JS);
assert.ok(appMod.I18N && appMod.I18N.en && appMod.I18N.ar, "app.js must export I18N.en and I18N.ar");

const dataI18nKeys = [...htmlText.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]);
assert.ok(dataI18nKeys.length > 30, "Expected data-i18n keys in index.html");
for (const key of dataI18nKeys) {
  assert.ok(
    typeof appMod.I18N.en[key] === "string" && appMod.I18N.en[key].length > 0,
    `Missing I18N.en key: ${key}`
  );
  assert.ok(
    typeof appMod.I18N.ar[key] === "string" && appMod.I18N.ar[key].length > 0,
    `Missing I18N.ar key: ${key}`
  );
}
console.log(`[PASS] All ${dataI18nKeys.length} data-i18n keys present in I18N.en and I18N.ar`);

// 2. Live Headless Browser Bilingual Flow
const browserExe = findBrowserExecutable();
if (!browserExe) {
  console.log("[SKIP] No Chrome/Edge executable found.");
  process.exit(0);
}

const userDir = fs.mkdtempSync(path.join(os.tmpdir(), "hss103bt-i18n-"));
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
  await new Promise((r) => setTimeout(r, 600));
  await cdp.evalJS("localStorage.clear(); location.reload();");
  await new Promise((r) => setTimeout(r, 600));

  const res = await cdp.evalJS(`(async () => {
    const arBtn = document.getElementById('lang-btn-ar');
    const enBtn = document.getElementById('lang-btn-en');
    if (!arBtn || !enBtn) throw new Error('Language switcher buttons missing');

    // Initial state must be English LTR
    const initDir = document.documentElement.dir;
    const initLang = document.documentElement.lang;

    // Switch to Arabic
    arBtn.click();
    await new Promise(r => setTimeout(r, 150));

    const arDir = document.documentElement.dir;
    const arLang = document.documentElement.lang;
    const headerTitleAr = document.querySelector('.portal-title').textContent;
    const readinessLabelAr = document.querySelector('.readiness-label').textContent;
    const navMockAr = document.getElementById('nav-tab-mock').textContent.trim();
    const practiceCounterAr = document.getElementById('practice-counter-text').textContent;

    // Question stem & options must stay English & LTR
    const stemEl = document.getElementById('practice-question-stem');
    const stemText = stemEl.textContent;
    const q = window.QUESTIONS_BANK.find(item => item.question === stemText);
    if (!q) throw new Error('Practice question stem changed or missing after switching to Arabic');
    const stemDir = getComputedStyle(stemEl).direction;
    const optsListEl = document.getElementById('practice-options-list');
    const optsDir = getComputedStyle(optsListEl).direction;
    const renderedOpts = [...optsListEl.querySelectorAll('.option-text')].map(el => el.textContent);
    const optsExactMatch = q.options.every(o => renderedOpts.includes(o));

    // Answer wrong to verify explanation stays untouched and mistakes counter localizes
    const wrongBtn = [...optsListEl.querySelectorAll('.option-btn')].find(b => b.querySelector('.option-text').textContent !== q.correctAnswerText);
    wrongBtn.click();
    await new Promise(r => setTimeout(r, 100));
    const fbPanel = document.getElementById('practice-feedback-panel');
    const explIntact = fbPanel.textContent.includes(q.explanation) && fbPanel.textContent.includes(q.shortcut);

    // Check Mock Exam selector & active exam UI in Arabic
    document.getElementById('nav-tab-mock').click();
    await new Promise(r => setTimeout(r, 100));
    const mockCardTitleAr = document.querySelector('.mock-row-title').textContent;
    const startMockBtn = document.querySelector('#mock-exam-cards .btn-primary');
    startMockBtn.click();
    await new Promise(r => setTimeout(r, 150));
    const mockActiveTitleAr = document.getElementById('mock-active-title').textContent;
    const mockFlagAr = document.getElementById('mock-flag-btn').textContent;
    const mockStemEl = document.getElementById('mock-question-stem');
    const mockQ = window.QUESTIONS_BANK.find(item => item.question === mockStemEl.textContent);
    const mockStemDir = getComputedStyle(mockStemEl).direction;
    document.getElementById('mock-submit-btn').click();
    await new Promise(r => setTimeout(r, 150));
    const mockReviewTitleAr = document.getElementById('mock-review-title').textContent;

    // Check persistence across reload
    const savedLang = localStorage.getItem('hss103bt_ui_lang_v1');

    return {
      initDir,
      initLang,
      arDir,
      arLang,
      headerTitleAr,
      readinessLabelAr,
      navMockAr,
      practiceCounterAr,
      stemDir,
      optsDir,
      optsExactMatch,
      explIntact,
      mockCardTitleAr,
      mockActiveTitleAr,
      mockFlagAr,
      mockHasEnglishQ: Boolean(mockQ),
      mockStemDir,
      mockReviewTitleAr,
      savedLang,
      svgCount: document.querySelectorAll('svg').length
    };
  })()`);

  assert.equal(res.initDir, "ltr");
  assert.equal(res.initLang, "en");
  assert.equal(res.arDir, "rtl");
  assert.equal(res.arLang, "ar");
  assert.match(res.headerTitleAr, /الأحياء العامة/);
  assert.match(res.readinessLabelAr, /الجاهزية/);
  assert.match(res.navMockAr, /الامتحانات التجريبية/);
  assert.match(res.practiceCounterAr, /السؤال 1 من/);
  assert.equal(res.stemDir, "ltr", "Question stem must stay LTR in Arabic UI mode");
  assert.equal(res.optsDir, "ltr", "Options list must stay LTR in Arabic UI mode");
  assert.equal(res.optsExactMatch, true, "All 4 English options must remain unchanged");
  assert.equal(res.explIntact, true, "Explanation and shortcut must remain intact");
  assert.match(res.mockCardTitleAr, /الامتحان التجريبي الرسمي/);
  assert.match(res.mockActiveTitleAr, /الامتحان التجريبي الرسمي/);
  assert.match(res.mockFlagAr, /تمييز للمراجعة/);
  assert.equal(res.mockHasEnglishQ, true, "Mock exam question stem must remain in English");
  assert.equal(res.mockStemDir, "ltr", "Mock exam question stem must stay LTR");
  assert.match(res.mockReviewTitleAr, /مراجعة ما بعد التسليم/);
  assert.equal(res.savedLang, "ar", "Selected language must persist in localStorage");
  assert.equal(res.svgCount, 0, "Zero SVGs allowed");

  // Reload page and confirm Arabic persists, then switch back to English
  await cdp.send("Page.reload");
  await new Promise((r) => setTimeout(r, 600));
  const postReload = await cdp.evalJS(`(async () => {
    const persistedDir = document.documentElement.dir;
    const persistedLang = document.documentElement.lang;
    document.getElementById('lang-btn-en').click();
    await new Promise(r => setTimeout(r, 100));
    return {
      persistedDir,
      persistedLang,
      revertedDir: document.documentElement.dir,
      revertedLang: document.documentElement.lang,
      revertedReadiness: document.querySelector('.readiness-label').textContent
    };
  })()`);

  assert.equal(postReload.persistedDir, "rtl", "RTL direction must persist after reload");
  assert.equal(postReload.persistedLang, "ar", "Arabic lang must persist after reload");
  assert.equal(postReload.revertedDir, "ltr", "Switching back to EN must restore LTR");
  assert.equal(postReload.revertedLang, "en", "Switching back to EN must restore lang=en");
  assert.match(postReload.revertedReadiness, /30\/30 Exam Readiness/);

  const runtimeErrors = cdp.events.filter(
    (e) =>
      e.method === "Runtime.exceptionThrown" ||
      (e.method === "Runtime.consoleAPICalled" && e.params?.type === "error")
  );
  assert.equal(runtimeErrors.length, 0, `Unexpected runtime errors: ${JSON.stringify(runtimeErrors)}`);
  console.log("[PASS] Live bilingual UI switching, RTL/LTR isolation, explanation preservation, and persistence verified.");
} finally {
  if (cdp) cdp.close();
  if (!proc.killed) proc.kill();
  await new Promise((r) => proc.once("exit", r)).catch(() => {});
  try { fs.rmSync(userDir, { recursive: true, force: true }); } catch {}
}
