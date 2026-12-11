#!/usr/bin/env python3
"""
Black-box asset, scientific data, figure, and classic UI verification suite
for HSS103BT Second Exam Master Bank.

Run:
    uv run --with pillow python tests/verify_assets.py
"""

from __future__ import annotations

import json
import re
import subprocess
import sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
QUESTIONS_JS = ROOT / "questions.js"
INDEX_HTML = ROOT / "index.html"
STYLES_CSS = ROOT / "styles.css"
APP_JS = ROOT / "app.js"
IMAGES_DIR = ROOT / "images"

EXPECTED_FIGURES = [
    "ch10_fig10_2",
    "ch10_fig10_6",
    "ch10_fig10_7",
    "ch10_fig10_10",
    "ch10_fig10_12",
    "ch10_fig10_13",
    "ch10_fig10_17a",
    "ch10_fig10_17b",
    "ch12_fig12_4",
    "ch12_spindle",
    "ch12_stages",
    "ch12_dna_curve",
    "ch12_cytokinesis",
    "ch12_mpf_cycle",
    "ch13_fig13_3",
    "ch13_fig13_6",
    "ch13_prophase1",
    "ch13_meiosis_stages",
    "ch13_mitosis_vs_meiosis",
    "ch14_fig14_11",
    "ch14_fig14_12",
    "ch14_fig14_13",
]

ALLOWED_CONCEPTS = {
    10: {"10.1", "10.2", "10.3", "10.4", "10.5"},
    12: {"12.1", "12.2", "12.3"},
    13: {"13.1", "13.2", "13.3", "13.4"},
    14: {"14.1", "14.2", "14.3"},
}

EXPECTED_CHAPTER_COUNTS = {10: 90, 12: 85, 13: 85, 14: 80}


def fail_list(errors: list[str], title: str) -> None:
    print(f"[FAIL] {title} ({len(errors)} issue(s)):")
    for err in errors[:30]:
        print(f"  - {err}")
    if len(errors) > 30:
        print(f"  ... and {len(errors) - 30} more")


def load_questions_js() -> tuple[list[dict], dict]:
    if not QUESTIONS_JS.exists():
        raise FileNotFoundError(f"Missing {QUESTIONS_JS}")

    node_script = (
        "const mod = require(" + json.dumps(str(QUESTIONS_JS)) + ");"
        "console.log(JSON.stringify({ QUESTIONS_BANK: mod.QUESTIONS_BANK, BANK_META: mod.BANK_META }));"
    )
    proc = subprocess.run(
        ["node", "-e", node_script],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=True,
    )
    payload = json.loads(proc.stdout)
    return payload["QUESTIONS_BANK"], payload["BANK_META"]


def verify_questions_data(questions: list[dict], meta: dict) -> list[str]:
    errors: list[str] = []

    if len(questions) != 340:
        errors.append(f"Expected 340 questions, found {len(questions)}")

    if meta.get("totalQuestions") != 340:
        errors.append(f"BANK_META.totalQuestions expected 340, got {meta.get('totalQuestions')}")

    # Chapter & concept checks
    ch_counts = {10: 0, 12: 0, 13: 0, 14: 0}
    seen_ids: set[str] = set()
    seen_stems: dict[str, str] = {}
    cat_counts: dict[str, int] = {}
    past_exam_count = 0

    for idx, q in enumerate(questions):
        qid = q.get("id")
        if not qid or not isinstance(qid, str):
            errors.append(f"Question at index {idx} has invalid id: {qid!r}")
            continue
        if qid in seen_ids:
            errors.append(f"Duplicate question ID: {qid}")
        seen_ids.add(qid)

        ch = q.get("chapter")
        if ch not in EXPECTED_CHAPTER_COUNTS:
            errors.append(f"{qid}: unexpected chapter {ch!r}")
        else:
            ch_counts[ch] += 1

        concept = str(q.get("concept", "")).strip()
        if ch in ALLOWED_CONCEPTS and concept not in ALLOWED_CONCEPTS[ch]:
            errors.append(f"{qid}: out-of-scope concept {concept!r} for chapter {ch}")

        # Stem uniqueness
        stem_norm = re.sub(r"\s+", " ", str(q.get("question", "")).strip()).lower()
        if not stem_norm:
            errors.append(f"{qid}: empty question stem")
        elif stem_norm in seen_stems:
            errors.append(f"{qid}: duplicate question stem matching {seen_stems[stem_norm]}")
        else:
            seen_stems[stem_norm] = qid

        # Options & exact identity
        opts = q.get("options")
        if not isinstance(opts, list) or len(opts) != 4:
            errors.append(f"{qid}: options must be a 4-element list, got {opts!r}")
        else:
            if any(not isinstance(o, str) or not o.strip() for o in opts):
                errors.append(f"{qid}: contains empty/non-string option")
            if len(set(opts)) != 4:
                errors.append(f"{qid}: options are not 4 distinct strings: {opts!r}")

            c_idx = q.get("correctIndex")
            c_txt = q.get("correctAnswerText")
            if c_idx not in (0, 1, 2, 3):
                errors.append(f"{qid}: invalid correctIndex {c_idx!r}")
            elif opts[c_idx] != c_txt:
                errors.append(
                    f"{qid}: options[{c_idx}] ({opts[c_idx]!r}) !== correctAnswerText ({c_txt!r})"
                )

        # Arabic + English explanation & shortcut
        expl = str(q.get("explanation", "")).strip()
        shortcut = str(q.get("shortcut", "")).strip()
        if not expl:
            errors.append(f"{qid}: empty explanation")
        else:
            if not re.search(r"[\u0600-\u06FF]", expl):
                errors.append(f"{qid}: explanation missing Arabic text")
            if not re.search(r"[A-Za-z]", expl + " " + shortcut):
                errors.append(f"{qid}: explanation + shortcut missing English key terms")
        if not shortcut:
            errors.append(f"{qid}: empty shortcut")

        cat = q.get("category")
        cat_counts[cat] = cat_counts.get(cat, 0) + 1
        if q.get("isPastExam") is True:
            past_exam_count += 1

    if ch_counts != EXPECTED_CHAPTER_COUNTS:
        errors.append(f"Chapter counts {ch_counts} != expected {EXPECTED_CHAPTER_COUNTS}")

    expected_cats = {"past_exam": 114, "figure": 66, "calculation": 70, "conceptual_trap": 90}
    if cat_counts != expected_cats:
        errors.append(f"Category counts {cat_counts} != expected {expected_cats}")

    if past_exam_count != 185:
        errors.append(f"isPastExam === true count {past_exam_count} != expected 185")

    return errors


def verify_scientific_constants_and_scope(questions: list[dict]) -> list[str]:
    errors: list[str] = []
    by_id = {q["id"]: q for q in questions}

    # 1. Zero 14.4 pedigree / human genetic disorders leaks
    forbidden_14_4_terms = [
        r"\b14\.4\b",
        r"\bpedigree\b",
        r"\bpedigrees\b",
        r"\bcarrier\b.*\bpedigree\b",
        r"\bhuntington",
        r"\bhemophilia\b",
        r"\bduchenne\b",
        r"\bamniocentesis\b",
        r"\bchorionic villus\b",
        r"\bachondroplasia\b",
    ]
    for q in questions:
        blob = " ".join([
            str(q.get("concept", "")),
            str(q.get("question", "")),
            " ".join(q.get("options", [])),
            str(q.get("explanation", "")),
            str(q.get("shortcut", "")),
        ])
        for pat in forbidden_14_4_terms:
            if re.search(pat, blob, flags=re.IGNORECASE):
                errors.append(f"{q['id']}: leaked Ch 14.4 term matching /{pat}/")

    # 2. Sentinel scientific constant checks on canonical questions
    sentinel_checks = [
        ("ch10_13", lambda ans: "two" in ans.lower() and "four" in ans.lower(), "Glycolysis invests 2 ATP, produces 4 gross ATP"),
        ("ch10_14", lambda ans: "2 nadh" in ans.lower() and "2 pyruvate" in ans.lower() and "2 atp" in ans.lower(), "Glycolysis net = 2 NADH, 2 pyruvates, 2 ATP"),
        ("ch10_20", lambda ans: ans.strip().upper() == "CO2", "Glycolysis produces 0 CO2"),
        ("ch10_29", lambda ans: ans.strip() == "0", "Pyruvate oxidation produces 0 FADH2"),
        ("ch10_31", lambda ans: "pyruvate oxidation" in ans.lower(), "Pyruvate oxidation yields 0 direct ATP"),
        ("ch10_46", lambda ans: ans.strip() == "45", "15 NADH * 2.5 + 5 FADH2 * 1.5 = 45 ATP"),
        ("ch10_47", lambda ans: ans.strip() == "31", "10 NADH * 2.5 + 4 FADH2 * 1.5 = 31 ATP"),
        ("ch10_48", lambda ans: "4 direct" in ans.lower() and "28 indirect" in ans.lower() and "32" in ans.lower(), "1 glucose = 4 direct + 28 indirect (~32 total)"),
        ("ch10_90", lambda ans: "10 atp" in ans.lower() and "1 direct" in ans.lower() and "9 indirect" in ans.lower(), "Krebs 1 turn = 10 ATP (1 direct + 9 indirect)"),
        ("ch12_13", lambda ans: "g1" in ans.lower(), "Half DNA in mitotically active tissue = G1 phase"),
        ("ch12_44", lambda ans: "cdk" in ans.lower(), "Steady kinase throughout cell cycle = Cdk"),
        ("ch12_46", lambda ans: "m phase" in ans.lower() and "anaphase" in ans.lower(), "MPF degrades cyclin in M phase (anaphase)"),
        ("ch12_84", lambda ans: "constant: cdk" in ans.lower() and "cyclin" in ans.lower() and "mpf" in ans.lower(), "Fig 12.16 Cdk constant, Cyclin builds, MPF peaks at M"),
        ("ch13_19", lambda ans: "sporophyte" in ans.lower() and "meiosis" in ans.lower() and "gametophyte" in ans.lower() and "mitosis" in ans.lower(), "Plant alternation of generations"),
        ("ch14_25", lambda ans: ans.strip() == "1", "AABBCC produces 2^0 = 1 gamete type"),
        ("ch14_54", lambda ans: "recessive" in ans.lower() and "incompletely dominant" in ans.lower() and "codominant" in ans.lower(), "Tay-Sachs 14.3 dominance levels"),
        ("ch14_55", lambda ans: "pleiotropy" in ans.lower(), "Sickle-cell = Pleiotropy"),
        ("ch14_77", lambda ans: "bbee" in ans.lower(), "Labrador epistasis ee genotypes"),
        ("ch14_79", lambda ans: "1/64" in ans and "20/64" in ans, "Polygenic skin color 3 genes: 1/64 darkest, 20/64 intermediate"),
    ]
    for qid, pred, desc in sentinel_checks:
        q = by_id.get(qid)
        if not q:
            errors.append(f"Missing sentinel question {qid} ({desc})")
        elif not pred(q["correctAnswerText"]):
            errors.append(f"{qid} ({desc}): unexpected answer {q['correctAnswerText']!r}")

    # 3. Hallucination regex scan across correctAnswerText & shortcut
    hallucination_patterns = [
        (r"1\s*NADH\s*[=≈]\s*3\s*ATP", "Hallucinated 1 NADH = 3 ATP"),
        (r"1\s*FADH2\s*[=≈]\s*2\s*ATP", "Hallucinated 1 FADH2 = 2 ATP"),
        (r"glycolysis\s+produces\s+4\s+net\s+ATP", "Hallucinated glycolysis 4 net ATP"),
    ]
    for q in questions:
        safe_text = q["correctAnswerText"] + " || " + q["shortcut"]
        for pat, desc in hallucination_patterns:
            if re.search(pat, safe_text, flags=re.IGNORECASE):
                errors.append(f"{q['id']}: {desc} in {safe_text!r}")

    return errors


def verify_figures(questions: list[dict]) -> list[str]:
    errors: list[str] = []

    if not IMAGES_DIR.exists():
        return [f"Missing images directory: {IMAGES_DIR}"]

    # Verify all 22 expected PNGs exist, are valid PNGs, and have reasonable dimensions
    for fig_ref in EXPECTED_FIGURES:
        img_path = IMAGES_DIR / f"{fig_ref}.png"
        if not img_path.exists():
            errors.append(f"Missing expected figure PNG: images/{fig_ref}.png")
            continue
        if img_path.stat().st_size < 2048:
            errors.append(f"Figure PNG suspiciously small ({img_path.stat().st_size} bytes): images/{fig_ref}.png")
            continue
        try:
            with Image.open(img_path) as im:
                im.verify()
            with Image.open(img_path) as im:
                w, h = im.size
                if im.format != "PNG":
                    errors.append(f"images/{fig_ref}.png format is {im.format}, expected PNG")
                if w < 200 or h < 150:
                    errors.append(f"images/{fig_ref}.png dimensions too small: {w}x{h}")
        except Exception as exc:
            errors.append(f"Corrupt PNG images/{fig_ref}.png: {exc}")

    # Verify every figure question links to an existing images/*.png
    fig_count = 0
    for q in questions:
        qid = q["id"]
        if q.get("category") == "figure":
            fig_count += 1
            fig_ref = q.get("figureRef")
            img_rel = q.get("imagePath")
            if not fig_ref or fig_ref not in EXPECTED_FIGURES:
                errors.append(f"{qid}: invalid figureRef {fig_ref!r}")
            expected_rel = f"images/{fig_ref}.png"
            if img_rel != expected_rel:
                errors.append(f"{qid}: imagePath {img_rel!r} != expected {expected_rel!r}")
            else:
                disk_path = ROOT / img_rel
                if not disk_path.exists():
                    errors.append(f"{qid}: missing referenced image file {img_rel}")
        else:
            if q.get("figureRef") is not None or q.get("imagePath") is not None:
                errors.append(
                    f"{qid}: non-figure question ({q.get('category')}) has figureRef/imagePath set"
                )

    if fig_count != 66:
        errors.append(f"Expected 66 figure questions, found {fig_count}")

    return errors


def verify_classic_ui_assets() -> list[str]:
    errors: list[str] = []

    for p in (INDEX_HTML, STYLES_CSS, APP_JS):
        if not p.exists():
            errors.append(f"Missing required web asset: {p.name}")
    if errors:
        return errors

    html_text = INDEX_HTML.read_text(encoding="utf-8")
    css_text = STYLES_CSS.read_text(encoding="utf-8")
    js_text = APP_JS.read_text(encoding="utf-8")

    # Zero <svg> tags anywhere in HTML, CSS, or JS
    for name, txt in (("index.html", html_text), ("styles.css", css_text), ("app.js", js_text)):
        if re.search(r"<\s*svg\b", txt, flags=re.IGNORECASE):
            errors.append(f"{name}: contains forbidden <svg> tag")

    # Classic script loading (no ESM import/export or fetch for data)
    if re.search(r'<script[^>]+type\s*=\s*["\']module["\']', html_text, flags=re.IGNORECASE):
        errors.append("index.html: uses type='module', which breaks file:// direct opening")
    if "questions.js" not in html_text or "app.js" not in html_text:
        errors.append("index.html: must include <script src='questions.js'> and <script src='app.js'>")

    # Forbidden CSS features (gradients, backdrop-filter)
    css_no_comments = re.sub(r"/\*.*?\*/", "", css_text, flags=re.DOTALL)
    for forbidden in ("linear-gradient", "radial-gradient", "conic-gradient", "backdrop-filter"):
        if re.search(rf"\b{forbidden}\b", css_no_comments, flags=re.IGNORECASE):
            errors.append(f"styles.css: contains forbidden CSS '{forbidden}'")

    # Strict border-radius <= 4px (allow 0 or 0px..4px; forbid %, rem/em > 4px, or > 4px)
    for match in re.finditer(r"border-radius\s*:\s*([^;}{]+)", css_no_comments, flags=re.IGNORECASE):
        raw_val = match.group(1).strip()
        # Strip !important if present
        val = re.sub(r"!important\s*$", "", raw_val, flags=re.IGNORECASE).strip()
        if val in ("0", "none", "inherit", "initial"):
            continue
        tokens = val.split()
        for tok in tokens:
            if tok == "/":
                continue
            if tok == "0":
                continue
            m_px = re.fullmatch(r"(\d+(?:\.\d+)?)px", tok, flags=re.IGNORECASE)
            if not m_px:
                errors.append(f"styles.css: non-px/pill border-radius '{raw_val}'")
            elif float(m_px.group(1)) > 4.0:
                errors.append(f"styles.css: border-radius '{raw_val}' exceeds 4px max")

    # Classic 2014-2015 palette check
    required_hexes = ["#FFFFFF", "#1B365D", "#D6D9DC", "#1E6B3A", "#9B1C1C"]
    css_upper = css_no_comments.upper()
    for hx in required_hexes:
        if hx not in css_upper:
            errors.append(f"styles.css: missing required classic palette color {hx}")
    if "#F7F7F5" not in css_upper and "#F4F5F7" not in css_upper:
        errors.append("styles.css: missing classic off-white strip color (#F7F7F5 or #F4F5F7)")

    return errors


def main() -> int:
    print("=== HSS103BT Asset & Scientific Verification Suite ===")
    all_errors: list[str] = []

    try:
        questions, meta = load_questions_js()
    except Exception as exc:
        print(f"[FAIL] Could not load questions.js via Node: {exc}")
        return 1

    checks = [
        ("Questions Data & Schema (340 items)", verify_questions_data(questions, meta)),
        ("Scientific Constants & Zero 14.4 Scope", verify_scientific_constants_and_scope(questions)),
        ("Extracted Figures Manifest (22 PNGs, 66 Refs)", verify_figures(questions)),
        ("Classic 2014-2015 UI & Zero-SVG Assets", verify_classic_ui_assets()),
    ]

    for label, errs in checks:
        if errs:
            fail_list(errs, label)
            all_errors.extend(errs)
        else:
            print(f"[PASS] {label}")

    if all_errors:
        print(f"\nFAILED with {len(all_errors)} total error(s).")
        return 1

    print("\nALL ASSET, SCIENTIFIC & UI STYLE CHECKS PASSED.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
