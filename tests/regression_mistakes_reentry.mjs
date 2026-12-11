#!/usr/bin/env node
/**
 * Regression test for Mistakes Bank stale snapshot queue upon re-entering Mode 3
 * after mastering a question and subsequently missing a new question in Practice/Mock.
 *
 * Run:
 *   node tests/regression_mistakes_reentry.mjs
 */

import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const INDEX_HTML = path.join(ROOT, "index.html");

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

const browserExe = findBrowserExecutable();
if (!browserExe) {
  console.log("[SKIP] No Chrome/Edge executable found.");
  process.exit(0);
}

const userDir = fs.mkdtempSync(path.join(os.tmpdir(), "hss103bt-reg-"));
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

  const outcome = await cdp.evalJS(`(async () => {
    // 1. Answer Q1 wrong in Practice
    const stem1 = document.getElementById('practice-question-stem').textContent;
    const q1 = window.QUESTIONS_BANK.find(q => q.question === stem1);
    const wrong1 = [...document.querySelectorAll('#practice-options-list .option-btn')]
      .find(b => b.querySelector('.option-text').textContent !== q1.correctAnswerText);
    wrong1.click();
    await new Promise(r => setTimeout(r, 50));

    // 2. Switch to Mistakes Bank and master Q1
    document.getElementById('nav-tab-mistakes').click();
    await new Promise(r => setTimeout(r, 50));
    const right1 = [...document.querySelectorAll('#mistakes-options-list .option-btn')]
      .find(b => b.querySelector('.option-text').textContent === q1.correctAnswerText);
    right1.click();
    await new Promise(r => setTimeout(r, 50));

    // 3. Switch back to Mistakes Bank after visiting Practice with 0 mistakes -> workspace must hide
    document.getElementById('nav-tab-practice').click();
    await new Promise(r => setTimeout(r, 50));
    document.getElementById('nav-tab-mistakes').click();
    await new Promise(r => setTimeout(r, 50));
    const zeroWorkspaceHidden = document.getElementById('mistakes-drill-workspace').classList.contains('hidden');

    // 4. Switch to Practice, advance to Q2, answer Q2 wrong
    document.getElementById('nav-tab-practice').click();
    await new Promise(r => setTimeout(r, 50));
    document.getElementById('practice-next-btn').click();
    await new Promise(r => setTimeout(r, 50));
    const stem2 = document.getElementById('practice-question-stem').textContent;
    const q2 = window.QUESTIONS_BANK.find(q => q.question === stem2);
    const wrong2 = [...document.querySelectorAll('#practice-options-list .option-btn')]
      .find(b => b.querySelector('.option-text').textContent !== q2.correctAnswerText);
    wrong2.click();
    await new Promise(r => setTimeout(r, 50));

    // 5. Re-enter Mistakes Bank -> must show Q2 (NOT stale mastered Q1)
    document.getElementById('nav-tab-mistakes').click();
    await new Promise(r => setTimeout(r, 50));
    const shownStem = document.getElementById('mistakes-question-stem').textContent;
    const bannerHidden = document.getElementById('mistakes-mastered-banner').classList.contains('hidden');
    return {
      q1Id: q1.id,
      q2Id: q2.id,
      zeroWorkspaceHidden,
      shownMatchesQ2: shownStem === q2.question,
      shownMatchesStaleQ1: shownStem === q1.question,
      bannerHidden
    };
  })()`);

  assert.equal(outcome.zeroWorkspaceHidden, true, "Re-entering Mistakes Bank with 0 mistakes must hide stale drill workspace");
  assert.equal(outcome.shownMatchesQ2, true, `Expected Mistakes Bank to show new mistake ${outcome.q2Id}, but showed stale ${outcome.q1Id}`);
  assert.equal(outcome.bannerHidden, true, "New unmastered drill item must not show stale mastery banner");
  console.log("[PASS] Mistakes Bank re-entry refreshes queue cleanly without stale mastered items.");
} finally {
  if (cdp) cdp.close();
  if (!proc.killed) proc.kill();
  await new Promise((r) => proc.once("exit", r)).catch(() => {});
  try { fs.rmSync(userDir, { recursive: true, force: true }); } catch {}
}
