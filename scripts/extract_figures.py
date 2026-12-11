"""
Hybrid crash-proof figure extraction pipeline for HSS103BT Second Exam Master Bank.

Pipeline:
1. Ch 12 & Ch 13 textbook figures (Zero COM):
   Render official vector figure PDFs at 280 DPI via PyMuPDF, strip Pearson footers,
   auto-trim outer whitespace via Pillow, and stack multi-panel composites vertically.
   For ch13_mitosis_vs_meiosis, extract Figure 13.10b (1402x971) directly from
   Meiosis_2027.pptx Slide 37 via python-pptx and stack beneath Figure 13.10a.
2. Past-exam custom labeled figures (Zero COM):
   Render Biology 103 سكند 🔥🐙.pdf pages 41, 109, 148 at 280 DPI and crop strictly
   to the labeled diagram frames (excluding question stems, options, popups, scribbles).
3. Ch 10 & Ch 14 PPTX figures (Isolated COM subprocesses):
   Export slides from Respiration_2027.pptx in one fresh PowerShell COM subprocess,
   then Mendelian Genetics_2027.pptx in a second fresh PowerShell COM subprocess
   (avoiding WPS/PowerPoint multi-file RPC crashes), strip Pearson footers/titles,
   and auto-trim margins via Pillow.
"""

from __future__ import annotations

import io
import os
import re
import subprocess
import tempfile
import time
from pathlib import Path
from typing import Sequence

import pymupdf
from PIL import Image, ImageChops, ImageOps
from pptx import Presentation

ROOT = Path(__file__).resolve().parent.parent
COURSE_DIR = ROOT / "course_materials"
IMAGES_DIR = ROOT / "images"

DPI = 280
SCALE = DPI / 72.0


def trim_whitespace(
    img: Image.Image,
    pad: int = 20,
    bg_threshold: int = 246,
) -> Image.Image:
    """Trim near-white outer margins and re-add uniform pure-white padding."""
    rgb = img.convert("RGB")
    gray = rgb.convert("L")
    # Mask non-white pixels (anything darker than bg_threshold)
    mask = gray.point(lambda p: 255 if p < bg_threshold else 0, mode="L")
    bbox = mask.getbbox()
    if not bbox:
        return rgb
    cropped = rgb.crop(bbox)
    return ImageOps.expand(cropped, border=pad, fill=(255, 255, 255))


def stack_vertical(
    panels: Sequence[Image.Image],
    gap: int = 24,
    pad: int = 20,
    divider: bool = True,
) -> Image.Image:
    """Stack trimmed panels vertically, centered on a clean white canvas."""
    trimmed = [trim_whitespace(p, pad=0) for p in panels]
    max_w = max(p.width for p in trimmed)
    total_h = sum(p.height for p in trimmed) + gap * (len(trimmed) - 1)
    canvas = Image.new("RGB", (max_w + 2 * pad, total_h + 2 * pad), (255, 255, 255))

    y = pad
    for idx, panel in enumerate(trimmed):
        x = pad + (max_w - panel.width) // 2
        canvas.paste(panel, (x, y))
        y += panel.height
        if idx < len(trimmed) - 1:
            if divider:
                div_y = y + gap // 2
                for dx in range(pad, pad + max_w):
                    canvas.putpixel((dx, div_y), (214, 217, 220))
            y += gap
    return canvas


def render_pdf_page(
    doc: pymupdf.Document,
    page_1based: int,
    dpi: int = DPI,
    clip_frac: tuple[float, float, float, float] | None = None,
    strip_bottom_pts: float = 0.0,
    strip_top_pts: float = 0.0,
    mask_rects_pts: Sequence[tuple[float, float, float, float]] = (),
) -> Image.Image:
    """Render a PDF page (1-based) to a PIL RGB Image with optional clipping/masking."""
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
        clip = pymupdf.Rect(
            rect.x0,
            rect.y0 + strip_top_pts,
            rect.x1,
            rect.y1 - strip_bottom_pts,
        )
    pix = page.get_pixmap(dpi=dpi, clip=clip, alpha=False)
    img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    if mask_rects_pts:
        scale = dpi / 72.0
        from PIL import ImageDraw

        draw = ImageDraw.Draw(img)
        for mx0, my0, mx1, my1 in mask_rects_pts:
            px0 = int((mx0 - clip.x0) * scale)
            py0 = int((my0 - clip.y0) * scale)
            px1 = int((mx1 - clip.x0) * scale)
            py1 = int((my1 - clip.y0) * scale)
            draw.rectangle([px0, py0, px1, py1], fill=(255, 255, 255))
    return img


def export_pptx_slides_isolated(
    pptx_path: Path,
    slide_numbers_1based: Sequence[int],
    out_dir: Path,
) -> dict[int, Path]:
    """
    Export slides from a single .pptx file using an isolated PowerShell COM
    subprocess so WPS/PowerPoint never reuses a COM server across files.
    """
    out_dir.mkdir(parents=True, exist_ok=True)
    abs_pptx = str(pptx_path.resolve()).replace("'", "''")
    abs_out = str(out_dir.resolve()).replace("'", "''")
    slides_literal = ",".join(str(s) for s in slide_numbers_1based)

    ps_script = f"""
$ErrorActionPreference = 'Stop'
$pptxPath = '{abs_pptx}'
$outDir = '{abs_out}'
$slides = @({slides_literal})
$ppt = $null
$pres = $null
try {{
    $ppt = New-Object -ComObject PowerPoint.Application
    $pres = $ppt.Presentations.Open($pptxPath, $true, $false, $false)
    foreach ($s in $slides) {{
        $outPng = Join-Path $outDir ("slide_{{0}}.png" -f $s)
        $pres.Slides.Item($s).Export($outPng, 'PNG', 1920, 1440)
    }}
}} finally {{
    if ($pres) {{ try {{ $pres.Close() }} catch {{}} }}
    if ($ppt) {{ try {{ $ppt.Quit() }} catch {{}} }}
    if ($pres) {{ try {{ [void][System.Runtime.InteropServices.Marshal]::ReleaseComObject($pres) }} catch {{}} }}
    if ($ppt) {{ try {{ [void][System.Runtime.InteropServices.Marshal]::ReleaseComObject($ppt) }} catch {{}} }}
    [System.GC]::Collect()
    [System.GC]::WaitForPendingFinalizers()
}}
"""
    res = subprocess.run(
        ["powershell", "-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", ps_script],
        capture_output=True,
        text=True,
        timeout=120,
    )
    if res.returncode != 0:
        raise RuntimeError(
            f"COM export failed for {pptx_path.name}:\nSTDOUT: {res.stdout}\nSTDERR: {res.stderr}"
        )
    # Brief cool-down for WPS/COM teardown before next isolated subprocess
    time.sleep(1.5)
    return {s: out_dir / f"slide_{s}.png" for s in slide_numbers_1based}


def crop_pptx_slide(
    png_path: Path,
    top_frac: float = 0.045,
    bottom_frac: float = 0.945,
    left_frac: float = 0.0,
    right_frac: float = 1.0,
    pad: int = 22,
) -> Image.Image:
    """Crop slide title/Pearson footer by fraction, then auto-trim outer whitespace."""
    with Image.open(png_path) as im:
        w, h = im.size
        box = (
            int(w * left_frac),
            int(h * top_frac),
            int(w * right_frac),
            int(h * bottom_frac),
        )
        cropped = im.crop(box)
        return trim_whitespace(cropped, pad=pad)


def extract_meiosis_slide37_table() -> Image.Image:
    """Extract self-contained Figure 13.10b (1402x971) from Meiosis_2027.pptx Slide 37."""
    prs = Presentation(str(COURSE_DIR / "Meiosis_2027.pptx"))
    slide = prs.slides[36]  # 0-based Slide 37
    for shape in slide.shapes:
        if hasattr(shape, "image"):
            im = Image.open(io.BytesIO(shape.image.blob)).convert("RGB")
            return trim_whitespace(im, pad=0)
    raise RuntimeError("No embedded image found on Meiosis_2027.pptx Slide 37")


def save_png(img: Image.Image, filename: str) -> tuple[int, int]:
    out = IMAGES_DIR / filename
    img.save(out, format="PNG", optimize=True)
    return img.size


def main() -> None:
    IMAGES_DIR.mkdir(parents=True, exist_ok=True)
    results: list[tuple[str, tuple[int, int]]] = []

    # ------------------------------------------------------------------
    # 1. Past-Exam Custom Labeled Figures (Zero COM)
    # ------------------------------------------------------------------
    exam_pdf = pymupdf.open(str(COURSE_DIR / "Biology 103 سكند 🔥🐙.pdf"))

    # ch10_fig10_2: Page 148 — ecosystem energy flow (A top, B bottom, C, D)
    # Exclude top stem/header, left dark monitor bezel, and right password popup
    im_10_2 = render_pdf_page(exam_pdf, 148, dpi=DPI, clip_frac=(0.040, 0.118, 0.620, 0.942))
    results.append(("ch10_fig10_2.png", save_png(im_10_2, "ch10_fig10_2.png")))

    # ch10_fig10_6: Page 41 — clean 4-stage A, B, C, D diagram without stem/options
    im_10_6 = render_pdf_page(exam_pdf, 41, dpi=DPI, clip_frac=(0.095, 0.142, 0.950, 0.688))
    results.append(("ch10_fig10_6.png", save_png(im_10_6, "ch10_fig10_6.png")))

    # ch12_dna_curve: Page 109 — DNA per nucleus Regions I-V
    # Straighten slight tilt (-1.1 deg) and crop tightly above cyan scribble below First cycle
    im_12_dna_raw = render_pdf_page(exam_pdf, 109, dpi=DPI, clip_frac=(0.110, 0.105, 0.736, 0.688))
    im_12_dna_rot = im_12_dna_raw.rotate(-1.1, resample=Image.Resampling.BICUBIC, expand=False, fillcolor=(235, 235, 235))
    w_d, h_d = im_12_dna_rot.size
    im_12_dna = im_12_dna_rot.crop((int(w_d * 0.012), int(h_d * 0.018), int(w_d * 0.990), int(h_d * 0.947)))
    results.append(("ch12_dna_curve.png", save_png(im_12_dna, "ch12_dna_curve.png")))
    exam_pdf.close()

    # ------------------------------------------------------------------
    # 2. Ch 12 Textbook Figures (Zero COM, from ملف الصور - شابتر 12.pdf)
    # ------------------------------------------------------------------
    ch12_pdf = pymupdf.open(str(COURSE_DIR / "ملف الصور - شابتر 12.pdf"))
    # Strip the "© 2018 Pearson Education Ltd." text block directly from Ch 12 PDF content streams
    # in memory so bottom-margin labels ("microfilaments", "metaphase.") render 100% intact.
    pearson_pat = re.compile(rb"q 1 0 0 1 12\.47\d* 521\.87\d* cm BT /F[A-Z]+ 9 Tf .*? ET Q\s*", re.DOTALL)
    for page in ch12_pdf:
        for xr in page.get_contents():
            raw = ch12_pdf.xref_stream(xr)
            if b"521.87" in raw:
                new_raw, count = pearson_pat.subn(b"", raw, count=1)
                if count:
                    ch12_pdf.update_stream(xr, new_raw)

    im_12_4 = trim_whitespace(render_pdf_page(ch12_pdf, 5), pad=22)
    results.append(("ch12_fig12_4.png", save_png(im_12_4, "ch12_fig12_4.png")))

    # MANDATORY composite: Page 8 (Fig 12.7c: Aster & Centromere) + Page 9 (Fig 12.7d: Centrosome, Kinetochore/Nonkinetochore MTs)
    p8 = render_pdf_page(ch12_pdf, 8)
    p9 = render_pdf_page(ch12_pdf, 9)
    p10 = render_pdf_page(ch12_pdf, 10)

    im_12_spindle = stack_vertical([p8, p9], gap=24, pad=20, divider=True)
    results.append(("ch12_spindle.png", save_png(im_12_spindle, "ch12_spindle.png")))

    im_12_stages = stack_vertical([p8, p9, p10], gap=24, pad=20, divider=True)
    results.append(("ch12_stages.png", save_png(im_12_stages, "ch12_stages.png")))

    p12 = render_pdf_page(ch12_pdf, 12)
    p13 = render_pdf_page(ch12_pdf, 13)
    im_12_cyto = stack_vertical([p12, p13], gap=24, pad=20, divider=True)
    results.append(("ch12_cytokinesis.png", save_png(im_12_cyto, "ch12_cytokinesis.png")))

    p16 = render_pdf_page(ch12_pdf, 16)
    p17 = render_pdf_page(ch12_pdf, 17)
    im_12_mpf = stack_vertical([p16, p17], gap=24, pad=20, divider=True)
    results.append(("ch12_mpf_cycle.png", save_png(im_12_mpf, "ch12_mpf_cycle.png")))
    ch12_pdf.close()

    # ------------------------------------------------------------------
    # 3. Ch 13 Textbook Figures (Zero COM, from Chapter 13 ملف الصور.pdf + Slide 37 blob)
    # ------------------------------------------------------------------
    ch13_pdf = pymupdf.open(str(COURSE_DIR / "Chapter 13 ملف الصور.pdf"))

    im_13_3 = trim_whitespace(render_pdf_page(ch13_pdf, 2), pad=22)
    results.append(("ch13_fig13_3.png", save_png(im_13_3, "ch13_fig13_3.png")))

    im_13_6 = trim_whitespace(render_pdf_page(ch13_pdf, 4), pad=22)
    results.append(("ch13_fig13_6.png", save_png(im_13_6, "ch13_fig13_6.png")))

    c13_p7 = render_pdf_page(ch13_pdf, 7)
    c13_p8 = render_pdf_page(ch13_pdf, 8)
    im_13_pro1 = stack_vertical([c13_p7, c13_p8], gap=24, pad=20, divider=True)
    results.append(("ch13_prophase1.png", save_png(im_13_pro1, "ch13_prophase1.png")))

    c13_p9 = render_pdf_page(ch13_pdf, 9)
    c13_p10 = render_pdf_page(ch13_pdf, 10)
    im_13_stages = stack_vertical([c13_p9, c13_p10], gap=24, pad=20, divider=True)
    results.append(("ch13_meiosis_stages.png", save_png(im_13_stages, "ch13_meiosis_stages.png")))

    c13_p11 = render_pdf_page(ch13_pdf, 11)
    fig13_10b = extract_meiosis_slide37_table()
    im_13_vs = stack_vertical([c13_p11, fig13_10b], gap=24, pad=20, divider=True)
    results.append(("ch13_mitosis_vs_meiosis.png", save_png(im_13_vs, "ch13_mitosis_vs_meiosis.png")))
    ch13_pdf.close()

    # ------------------------------------------------------------------
    # 4. Ch 10 & Ch 14 PPTX Figures (Fresh Isolated COM Subprocess Per File)
    # ------------------------------------------------------------------
    with tempfile.TemporaryDirectory(prefix="hss103bt_pptx_") as tmp_root:
        tmp_path = Path(tmp_root)

        # Subprocess 1: Respiration_2027.pptx
        resp_slides = export_pptx_slides_isolated(
            COURSE_DIR / "Respiration_2027.pptx",
            [18, 25, 27, 31, 42, 43],
            tmp_path / "resp",
        )
        # Note: Slide 18=Fig 10.7, Slide 25=Fig 10.10, Slide 27=Fig 10.11/10.12,
        # Slide 31=Fig 10.15 (ETC & Chemiosmosis), Slide 43=Fig 10.17b (Lactic acid -> ch10_fig10_17a),
        # Slide 42=Fig 10.17a (Alcohol -> ch10_fig10_17b)
        results.append((
            "ch10_fig10_7.png",
            save_png(crop_pptx_slide(resp_slides[18], top_frac=0.055, bottom_frac=0.94), "ch10_fig10_7.png"),
        ))
        results.append((
            "ch10_fig10_10.png",
            save_png(crop_pptx_slide(resp_slides[25], top_frac=0.055, bottom_frac=0.94), "ch10_fig10_10.png"),
        ))
        results.append((
            "ch10_fig10_12.png",
            save_png(crop_pptx_slide(resp_slides[27], top_frac=0.020, bottom_frac=0.955, left_frac=0.22), "ch10_fig10_12.png"),
        ))
        results.append((
            "ch10_fig10_13.png",
            save_png(crop_pptx_slide(resp_slides[31], top_frac=0.10, bottom_frac=0.94), "ch10_fig10_13.png"),
        ))
        results.append((
            "ch10_fig10_17a.png",
            save_png(crop_pptx_slide(resp_slides[43], top_frac=0.055, bottom_frac=0.895), "ch10_fig10_17a.png"),
        ))
        results.append((
            "ch10_fig10_17b.png",
            save_png(crop_pptx_slide(resp_slides[42], top_frac=0.055, bottom_frac=0.895), "ch10_fig10_17b.png"),
        ))

        # Subprocess 2: Mendelian Genetics_2027.pptx
        mendel_slides = export_pptx_slides_isolated(
            COURSE_DIR / "Mendelian Genetics_2027.pptx",
            [51, 56, 60],
            tmp_path / "mendel",
        )
        results.append((
            "ch14_fig14_11.png",
            save_png(crop_pptx_slide(mendel_slides[51], top_frac=0.032, bottom_frac=0.96), "ch14_fig14_11.png"),
        ))
        results.append((
            "ch14_fig14_12.png",
            save_png(crop_pptx_slide(mendel_slides[56], top_frac=0.04, bottom_frac=0.95), "ch14_fig14_12.png"),
        ))
        results.append((
            "ch14_fig14_13.png",
            save_png(crop_pptx_slide(mendel_slides[60], top_frac=0.030, bottom_frac=0.967, left_frac=0.13), "ch14_fig14_13.png"),
        ))

    print(f"Extracted {len(results)} figures successfully:")
    for name, (w, h) in results:
        print(f"  images/{name}: {w}x{h}")


if __name__ == "__main__":
    main()
