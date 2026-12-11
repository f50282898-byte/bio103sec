"""
Extract high-resolution Chapter 14 study guide figures from course_materials/Mendelian Genetics_2027.pptx
into images/study_ch14_*.png without altering existing images/ch14_fig*.png assets.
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
    stack_vertical,
)

# Slide number -> (output filename, crop kwargs)
STUDY_CH14_SLIDES: list[tuple[int, str, dict[str, float]]] = [
    (6, "study_ch14_fig14_2.png", {"top_frac": 0.020, "bottom_frac": 0.960, "left_frac": 0.25}),
    (11, "study_ch14_fig14_3.png", {"top_frac": 0.020, "bottom_frac": 0.965, "left_frac": 0.20}),
    (17, "study_ch14_fig14_4.png", {"top_frac": 0.040, "bottom_frac": 0.950}),
    (23, "study_ch14_fig14_5.png", {"top_frac": 0.025, "bottom_frac": 0.965, "left_frac": 0.25}),
    (26, "study_ch14_fig14_6.png", {"top_frac": 0.045, "bottom_frac": 0.965}),
    (28, "study_ch14_fig14_7.png", {"top_frac": 0.035, "bottom_frac": 0.965}),
    (30, "study_ch14_fig14_8.png", {"top_frac": 0.025, "bottom_frac": 0.968, "left_frac": 0.19}),
    (36, "study_ch14_fig14_9.png", {"top_frac": 0.035, "bottom_frac": 0.965}),
    (40, "study_ch14_fig14_un02.png", {"top_frac": 0.040, "bottom_frac": 0.950}),
    (46, "study_ch14_fig14_10.png", {"top_frac": 0.020, "bottom_frac": 0.970, "left_frac": 0.22}),
    (62, "study_ch14_fig14_14.png", {"top_frac": 0.040, "bottom_frac": 0.940}),
]


def main() -> None:
    IMAGES_DIR.mkdir(parents=True, exist_ok=True)
    slide_nums = [s for s, _, _ in STUDY_CH14_SLIDES] + [13, 14]

    with tempfile.TemporaryDirectory(prefix="hss103bt_study_ch14_") as tmp_root:
        exported = export_pptx_slides_isolated(
            COURSE_DIR / "Mendelian Genetics_2027.pptx",
            slide_nums,
            Path(tmp_root) / "mendel_study",
        )

        for slide_num, filename, crop_kw in STUDY_CH14_SLIDES:
            img = crop_pptx_slide(exported[slide_num], **crop_kw)
            w, h = save_png(img, filename)
            print(f"Saved images/{filename} (slide {slide_num}): {w}x{h}")

        # Stack Table 14.1a (slide 13) + Table 14.1b (slide 14) vertically
        t13 = crop_pptx_slide(exported[13], top_frac=0.015, bottom_frac=0.965)
        t14 = crop_pptx_slide(exported[14], top_frac=0.015, bottom_frac=0.965)
        table_img = stack_vertical([t13, t14], gap=24, pad=20, divider=True)
        tw, th = save_png(table_img, "study_ch14_table14_1.png")
        print(f"Saved images/study_ch14_table14_1.png (slides 13+14): {tw}x{th}")


if __name__ == "__main__":
    main()
