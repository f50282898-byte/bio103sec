"""
Extract high-resolution Chapter 13 study guide figures from course_materials/Chapter 13 ملف الصور.pdf
into images/study_ch13_*.png without altering existing images/ch13_*.png assets.
"""

from __future__ import annotations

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


def render_pdf_page(
    doc: pymupdf.Document,
    page_1based: int,
    dpi: int = DPI,
    clip_frac: tuple[float, float, float, float] | None = None,
) -> Image.Image:
    page = doc[page_1based - 1]
    rect = page.rect
    if clip_frac is not None:
        x0, y0, x1, y1 = clip_frac
        clip = pymupdf.Rect(
            rect.x0 + rect.width * x0,
            rect.y0 + rect.height * y0,
            rect.x0 + rect.width * x1,
            rect.y0 + rect.height * y1,
        )
    else:
        clip = rect
    pix = page.get_pixmap(dpi=dpi, clip=clip, alpha=False)
    return Image.frombytes("RGB", (pix.width, pix.height), pix.samples)


def save_png(img: Image.Image, filename: str) -> tuple[int, int]:
    out = IMAGES_DIR / filename
    img.save(out, format="PNG", optimize=True)
    return img.size


# (1-based PDF page number, output filename, optional clip_frac)
CH13_PAGE_MAP: list[tuple[int, str, tuple[float, float, float, float] | None]] = [
    (1, "study_ch13_fig13_1.png", (0.0, 0.0, 1.0, 0.93)),
    (3, "study_ch13_fig13_5.png", None),
    (5, "study_ch13_fig13_4.png", None),
    (6, "study_ch13_fig13_7.png", None),
    (12, "study_ch13_fig13_11.png", None),
    (13, "study_ch13_fig13_12.png", None),
    (14, "study_ch13_fig13_recomb.png", None),
]


def main() -> None:
    IMAGES_DIR.mkdir(parents=True, exist_ok=True)
    pdf_path = COURSE_DIR / "Chapter 13 ملف الصور.pdf"
    doc = pymupdf.open(str(pdf_path))

    for page_num, filename, clip_frac in CH13_PAGE_MAP:
        rendered = render_pdf_page(doc, page_num, dpi=DPI, clip_frac=clip_frac)
        trimmed = trim_whitespace(rendered, pad=22)
        w, h = save_png(trimmed, filename)
        print(f"Saved images/{filename} (page {page_num}): {w}x{h}")

    doc.close()


if __name__ == "__main__":
    main()
