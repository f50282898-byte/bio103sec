"""
Build and audit script for HSS103BT Second Exam Master Bank (`questions.js`).

Reads the canonical 340-question bank:
  course_materials/HSS103BT_Master_Questions_Bank_340_343KB.json
Audits all strict scope, schema, figure-linkage, mock-exam, and R1 scientific
constant invariants, then emits `questions.js` in classic UMD format for both
`file://` browser `<script>` loading and Node.js `require()`.
"""

from __future__ import annotations

import json
import re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC_JSON = ROOT / "course_materials" / "HSS103BT_Master_Questions_Bank_340_343KB.json"
OUT_JS = ROOT / "questions.js"

ALLOWED_CONCEPTS: dict[int, set[str]] = {
    10: {"10.1", "10.2", "10.3", "10.4", "10.5"},
    12: {"12.1", "12.2", "12.3"},
    13: {"13.1", "13.2", "13.3", "13.4"},
    14: {"14.1", "14.2", "14.3"},
}

EXPECTED_CHAPTER_COUNTS = {10: 90, 12: 85, 13: 85, 14: 80}
EXPECTED_MOCK_DIST = {10: 9, 12: 7, 13: 7, 14: 7}
ALLOWED_CATEGORIES = {"past_exam", "figure", "calculation", "conceptual_trap"}

# Out-of-scope Ch 14.4 terms that must NOT appear in any question stem/options
FORBIDDEN_14_4_PATTERNS = [
    r"\bpedigree\b",
    r"\bamniocentesis\b",
    r"\bchorionic villus\b",
    r"\bhuntington\b",
    r"\bachondroplasia\b",
    r"\bphenylketonuria\b",
    r"\bfetal testing\b",
]


def audit_r1_constants(questions: list[dict]) -> list[str]:
    """Run targeted programmatic checks verifying R1 scientific constants hold."""
    errors: list[str] = []
    by_id = {q["id"]: q for q in questions}

    # Check key canonical questions verifying R1 scientific constants
    checks = [
        ("ch10_19", lambda q: "5 indirect ATP" in q["correctAnswerText"] and "7 overall ATP" in q["correctAnswerText"]),
        ("ch10_46", lambda q: q["correctAnswerText"].strip() == "45"),
        ("ch10_47", lambda q: q["correctAnswerText"].strip() == "31"),
        ("ch10_48", lambda q: "4 direct ATP" in q["correctAnswerText"] and "28 indirect ATP" in q["correctAnswerText"]),
        ("ch10_60", lambda q: "O2" in q["correctAnswerText"]),
        ("ch10_90", lambda q: "10 ATP" in q["correctAnswerText"]),
        ("ch12_13", lambda q: "G1" in q["correctAnswerText"]),
        ("ch13_48", lambda q: q["correctAnswerText"].strip() == "8"),
        ("ch14_24", lambda q: q["correctAnswerText"].strip() == "8"),
        ("ch14_25", lambda q: q["correctAnswerText"].strip() == "1"),
    ]
    for qid, pred in checks:
        if qid not in by_id:
            errors.append(f"Missing expected R1 anchor question {qid}")
        elif not pred(by_id[qid]):
            errors.append(
                f"R1 anchor check failed on {qid}: correctAnswerText={by_id[qid]['correctAnswerText']!r}"
            )

    # Scan all questions for known hallucinated constants (e.g. 36/38 ATP instead of 30/32,
    # 3 ATP per NADH instead of 2.5, or Prophase I as half-DNA answer)
    for q in questions:
        qid = q["id"]
        ans = q["correctAnswerText"]
        stem = q["question"]
        stem_lower = stem.lower()
        exp_lower = q["explanation"].lower()

        if "half" in stem_lower and "dna" in stem_lower and "mitotically active" in stem_lower:
            if "g1" not in ans.lower():
                errors.append(f"{qid}: half-DNA question answer must be G1, got {ans!r}")

        if re.search(r"\bAABBCC\b", stem) and "how many" in stem_lower and "gamete" in stem_lower:
            if not re.search(r"\b1\b", ans):
                errors.append(f"{qid}: AABBCC gamete types must be 1, got {ans!r}")

        if "38 atp" in ans.lower() or "36 atp" in ans.lower():
            errors.append(f"{qid}: outdated 36/38 ATP constant found in correctAnswerText: {ans!r}")

        # Ensure no Ch 14.4 leaks in Ch 14 questions (note: ch14_54 Tay-Sachs is verified 14.3)
        if q["chapter"] == 14:
            haystack = f"{q['question']} {' '.join(q['options'])}"
            for pat in FORBIDDEN_14_4_PATTERNS:
                if re.search(pat, haystack, flags=re.IGNORECASE):
                    errors.append(f"{qid}: Ch 14.4 out-of-scope pattern {pat!r} found")

        # Sanity: no contradictory "3 ATP per NADH" claim in explanation
        if "3 atp per nadh" in exp_lower or "2 atp per fadh2" in exp_lower:
            errors.append(f"{qid}: legacy 3/2 ATP per NADH/FADH2 ratio in explanation")

    return errors


def audit_and_transform(raw: dict) -> tuple[dict, list[dict]]:
    questions: list[dict] = raw["questions"]
    summary: dict = raw["summary"]
    errors: list[str] = []

    if len(questions) != 340:
        errors.append(f"Expected 340 questions, got {len(questions)}")

    seen_ids: set[str] = set()
    seen_stems: set[str] = set()
    chapter_counts: Counter[int] = Counter()
    category_counts: Counter[str] = Counter()
    past_exam_count = 0
    mock_map: dict[int, list[str]] = {1: [], 2: [], 3: []}

    cleaned_questions: list[dict] = []

    for idx, q in enumerate(questions):
        qid = q["id"]
        if qid in seen_ids:
            errors.append(f"Duplicate question id: {qid}")
        seen_ids.add(qid)

        norm_stem = re.sub(r"\s+", " ", q["question"]).strip().lower()
        # Note: some figure questions share prefixes only if distinct stems
        if norm_stem in seen_stems:
            errors.append(f"Duplicate normalized question stem at {qid}: {q['question'][:80]}")
        seen_stems.add(norm_stem)

        ch = q["chapter"]
        concept = q["concept"]
        cat = q["category"]
        chapter_counts[ch] += 1
        category_counts[cat] += 1
        if q.get("isPastExam") is True:
            past_exam_count += 1

        if ch not in ALLOWED_CONCEPTS:
            errors.append(f"{qid}: invalid chapter {ch}")
        elif concept not in ALLOWED_CONCEPTS[ch]:
            errors.append(f"{qid}: out-of-scope concept {concept!r} for chapter {ch}")

        if cat not in ALLOWED_CATEGORIES:
            errors.append(f"{qid}: invalid category {cat!r}")

        opts = q["options"]
        if not isinstance(opts, list) or len(opts) != 4 or len(set(opts)) != 4:
            errors.append(f"{qid}: options must be 4 distinct strings, got {opts!r}")

        c_idx = q["correctIndex"]
        if c_idx not in (0, 1, 2, 3):
            errors.append(f"{qid}: invalid correctIndex {c_idx!r}")
        elif opts[c_idx] != q["correctAnswerText"]:
            errors.append(
                f"{qid}: options[correctIndex]={opts[c_idx]!r} != correctAnswerText={q['correctAnswerText']!r}"
            )

        if not str(q.get("explanation", "")).strip():
            errors.append(f"{qid}: empty explanation")
        if not str(q.get("shortcut", "")).strip():
            errors.append(f"{qid}: empty shortcut")

        fig_ref = q.get("figureRef")
        img_path = q.get("imagePath")
        if cat == "figure":
            if not fig_ref or not img_path:
                errors.append(f"{qid}: figure question missing figureRef or imagePath")
            else:
                expected_path = f"images/{fig_ref}.png"
                if img_path != expected_path:
                    errors.append(f"{qid}: imagePath {img_path!r} != {expected_path!r}")
                full_img = ROOT / img_path
                if not full_img.is_file() or full_img.stat().st_size == 0:
                    errors.append(f"{qid}: missing or empty image file {full_img}")
        else:
            if fig_ref is not None or img_path is not None:
                errors.append(f"{qid}: non-figure question has figureRef/imagePath")

        m_exam = q.get("mockExam")
        if m_exam is not None:
            if m_exam not in (1, 2, 3):
                errors.append(f"{qid}: invalid mockExam {m_exam!r}")
            else:
                mock_map[m_exam].append(qid)

        cleaned_questions.append(
            {
                "id": qid,
                "chapter": ch,
                "concept": concept,
                "category": cat,
                "isPastExam": bool(q["isPastExam"]),
                "mockExam": m_exam,
                "figureRef": fig_ref,
                "imagePath": img_path,
                "question": q["question"],
                "options": list(opts),
                "correctIndex": c_idx,
                "correctAnswerText": q["correctAnswerText"],
                "explanation": q["explanation"],
                "shortcut": q["shortcut"],
            }
        )

    if dict(chapter_counts) != EXPECTED_CHAPTER_COUNTS:
        errors.append(f"Chapter counts {dict(chapter_counts)} != {EXPECTED_CHAPTER_COUNTS}")

    if past_exam_count != 185:
        errors.append(f"Expected 185 isPastExam=true, got {past_exam_count}")

    if category_counts["figure"] != 66:
        errors.append(f"Expected 66 figure questions, got {category_counts['figure']}")

    # Audit mock exams against summary.mock_exams and 9/7/7/7 distribution
    by_id = {q["id"]: q for q in cleaned_questions}
    summary_mocks = summary.get("mock_exams", {})
    for m_num in (1, 2, 3):
        key = f"exam_{m_num}"
        ids_from_summary = summary_mocks.get(key, [])
        if len(ids_from_summary) != 30:
            errors.append(f"{key}: expected 30 IDs in summary, got {len(ids_from_summary)}")
        if set(ids_from_summary) != set(mock_map[m_num]):
            errors.append(f"{key}: summary IDs mismatch question mockExam={m_num} tags")
        dist = Counter(by_id[qid]["chapter"] for qid in ids_from_summary)
        if dict(dist) != EXPECTED_MOCK_DIST:
            errors.append(f"{key}: chapter distribution {dict(dist)} != {EXPECTED_MOCK_DIST}")

    # Verify all 22 extracted images exist in images/
    images_dir = ROOT / "images"
    if images_dir.is_dir():
        pngs = sorted(p.name for p in images_dir.glob("*.png"))
        if len(pngs) != 22:
            errors.append(f"Expected 22 PNG files in images/, found {len(pngs)}: {pngs}")
    else:
        errors.append("images/ directory does not exist")

    errors.extend(audit_r1_constants(cleaned_questions))

    if errors:
        raise RuntimeError("Data audit FAILED:\n - " + "\n - ".join(errors))

    bank_meta = {
        "course": "General Biology (HSS103BT)",
        "university": "Jordan University of Science and Technology (JUST)",
        "exam": "Second Exam (2026/2027)",
        "totalQuestions": 340,
        "blueprint": {
            "total": 30,
            "durationMinutes": 40,
            "distribution": {"10": 9, "12": 7, "13": 7, "14": 7},
        },
        "chapterTotals": {"10": 90, "12": 85, "13": 85, "14": 80},
        "mockExams": {
            "1": summary_mocks["exam_1"],
            "2": summary_mocks["exam_2"],
            "3": summary_mocks["exam_3"],
        },
    }

    return bank_meta, cleaned_questions


def write_questions_js(bank_meta: dict, questions: list[dict]) -> None:
    meta_json = json.dumps(bank_meta, ensure_ascii=False, indent=2)
    qs_json = json.dumps(questions, ensure_ascii=False, indent=2)

    js_content = (
        "/* Auto-generated by scripts/build_data.py from HSS103BT_Master_Questions_Bank_340_343KB.json */\n"
        "(function (root) {\n"
        f"  const BANK_META = {meta_json};\n\n"
        f"  const QUESTIONS_BANK = {qs_json};\n\n"
        '  if (typeof module !== "undefined" && module.exports) {\n'
        "    module.exports = { QUESTIONS_BANK, BANK_META };\n"
        "  }\n"
        "  if (root) {\n"
        "    root.QUESTIONS_BANK = QUESTIONS_BANK;\n"
        "    root.BANK_META = BANK_META;\n"
        "  }\n"
        '})(typeof window !== "undefined" ? window : globalThis);\n'
    )
    OUT_JS.write_text(js_content, encoding="utf-8")


def main() -> None:
    with SRC_JSON.open("r", encoding="utf-8") as f:
        raw = json.load(f)

    bank_meta, questions = audit_and_transform(raw)
    write_questions_js(bank_meta, questions)

    by_ch = Counter(q["chapter"] for q in questions)
    by_cat = Counter(q["category"] for q in questions)
    print("Audit PASSED:")
    print(f"  Total unique questions: {len(questions)}")
    print(f"  Chapters: {dict(sorted(by_ch.items()))}")
    print(f"  Categories: {dict(sorted(by_cat.items()))}")
    print(f"  Past exam questions: {sum(1 for q in questions if q['isPastExam'])}")
    print(f"  Mock exams: 1={len(bank_meta['mockExams']['1'])}, 2={len(bank_meta['mockExams']['2'])}, 3={len(bank_meta['mockExams']['3'])}")
    print(f"  Output written: {OUT_JS} ({OUT_JS.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
