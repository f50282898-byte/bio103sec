"""
Extract high-resolution Chapter 12 study guide figures from course_materials/ملف الصور - شابتر 12.pdf
into images/study_ch12_*.png without altering existing images/ch12_*.png assets.
"""

from __future__ import annotations

import re
from pathlib import Path

import pymupdf
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
COURSE_DIR = ROOT / "course_materials"
IMAGES_DIR = ROOT / "images"
DPI = 280


def trim_whitespace(img: Image.Image, pad: int = 22, bg_threshold: int = 246) -> Image.Image:
    rgb = img.convert("RGB")
    gray = rgb.convert("L")
    mask = gray.point(lambda p: 255 if p < bg_threshold else 0, mode="L")
    bbox = mask.getbbox()
    if not bbox:
        return rgb
    return ImageOps.expand(rgb.crop(bbox), border=pad, fill=(255, 255, 255))


def render_pdf_page(doc: pymupdf.Document, page_1based: int, dpi: int = DPI) -> Image.Image:
    page = doc[page_1based - 1]
    pix = page.get_pixmap(dpi=dpi, alpha=False)
    return Image.frombytes("RGB", (pix.width, pix.height), pix.samples)


def save_png(img: Image.Image, filename: str) -> tuple[int, int]:
    out = IMAGES_DIR / filename
    img.save(out, format="PNG", optimize=True)
    return img.size

# 1-based page numbers in course_materials/ملف الصور - شابتر 12.pdf
CH12_PAGE_MAP: list[tuple[int, str]] = [
    (3, "study_ch12_fig12_2.png"),
    (6, "study_ch12_fig12_5.png"),
    (7, "study_ch12_fig12_6.png"),
    (11, "study_ch12_fig12_9.png"),
    (12, "study_ch12_fig12_10.png"),
    (13, "study_ch12_fig12_12.png"),
    (14, "study_ch12_fig12_13.png"),
    (15, "study_ch12_fig12_14.png"),
    (18, "study_ch12_fig12_15.png"),
    (19, "study_ch12_fig12_17.png"),
    (20, "study_ch12_fig12_18.png"),
    (21, "study_ch12_fig12_19.png"),
    (22, "study_ch12_fig12_20.png"),
]


def main() -> None:
    IMAGES_DIR.mkdir(parents=True, exist_ok=True)
    pdf_path = COURSE_DIR / "ملف الصور - شابتر 12.pdf"
    doc = pymupdf.open(str(pdf_path))

    # Strip the "© 2018 Pearson Education Ltd." text block directly from Ch 12 PDF content streams
    pearson_pat = re.compile(
        rb"q 1 0 0 1 12\.47\d* 521\.87\d* cm BT /F[A-Z]+ 9 Tf .*? ET Q\s*",
        re.DOTALL,
    )
    for page in doc:
        for xr in page.get_contents():
            raw = doc.xref_stream(xr)
            if b"521.87" in raw:
                new_raw, count = pearson_pat.subn(b"", raw, count=1)
                if count:
                    doc.update_stream(xr, new_raw)

    for page_num, filename in CH12_PAGE_MAP:
        rendered = render_pdf_page(doc, page_num, dpi=DPI)
        trimmed = trim_whitespace(rendered, pad=22)
        w, h = save_png(trimmed, filename)
        print(f"Saved images/{filename} (page {page_num}): {w}x{h}")

    doc.close()


if __name__ == "__main__":
    main()
