"""
Extract high-resolution Chapter 10 study guide figures from course_materials/Respiration_2027.pptx
into images/study_ch10_*.png without altering existing images/ch10_fig*.png assets.
"""

from __future__ import annotations

import tempfile
from pathlib import Path

from extract_figures import (
    COURSE_DIR,
    IMAGES_DIR,
    crop_pptx_slide,
    export_pptx_slides_isolated,
    save_png,
)


STUDY_SLIDE_MAP: list[tuple[int, str, dict[str, float]]] = [
    (9, "study_ch10_fig10_3.png", {"top_frac": 0.05, "bottom_frac": 0.94}),
    (12, "study_ch10_fig10_4.png", {"top_frac": 0.05, "bottom_frac": 0.94}),
    (13, "study_ch10_fig10_5.png", {"top_frac": 0.05, "bottom_frac": 0.94}),
    (17, "study_ch10_fig10_6_full.png", {"top_frac": 0.05, "bottom_frac": 0.94}),
    (21, "study_ch10_fig10_9a.png", {"top_frac": 0.03, "bottom_frac": 0.94}),
    (22, "study_ch10_fig10_9b.png", {"top_frac": 0.03, "bottom_frac": 0.94}),
    (23, "study_ch10_fig10_8.png", {"top_frac": 0.05, "bottom_frac": 0.94}),
    (28, "study_ch10_fig10_12_steps.png", {"top_frac": 0.03, "bottom_frac": 0.95}),
    (32, "study_ch10_fig10_13_energy.png", {"top_frac": 0.03, "bottom_frac": 0.99}),
    (35, "study_ch10_fig10_14.png", {"top_frac": 0.04, "bottom_frac": 0.96}),
    (38, "study_ch10_fig10_16.png", {"top_frac": 0.05, "bottom_frac": 0.94}),
    (47, "study_ch10_fig10_18.png", {"top_frac": 0.015, "bottom_frac": 0.97}),
]


def main() -> None:
    IMAGES_DIR.mkdir(parents=True, exist_ok=True)
    slide_nums = [s for s, _, _ in STUDY_SLIDE_MAP]

    with tempfile.TemporaryDirectory(prefix="hss103bt_study_ch10_") as tmp_root:
        exported = export_pptx_slides_isolated(
            COURSE_DIR / "Respiration_2027.pptx",
            slide_nums,
            Path(tmp_root) / "resp_study",
        )
        for slide_num, filename, crop_kw in STUDY_SLIDE_MAP:
            img = crop_pptx_slide(exported[slide_num], **crop_kw)
            w, h = save_png(img, filename)
            print(f"Saved images/{filename}: {w}x{h}")


if __name__ == "__main__":
    main()
