# -*- coding: utf-8 -*-
"""HTML 슬라이드를 수정 가능한 PPTX로 변환 (컴포넌트 구조 유지)"""
import re
from pathlib import Path

from bs4 import BeautifulSoup
from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RgbColor
from pptx.enum.shapes import MSO_SHAPE

SLIDE_W = Inches(13.333)
SLIDE_H = Inches(7.5)


def clean_text(t: str) -> str:
    if not t:
        return ""
    return re.sub(r"\s+", " ", t).strip()


def extract_text(el) -> str:
    if not el:
        return ""
    if el.name == "i" and el.get("class") and any("fa-" in str(c) for c in el.get("class", [])):
        return ""
    return clean_text(el.get_text(separator=" ", strip=True) if hasattr(el, "get_text") else str(el))


def add_shape(slide, left, top, w, h, fill_rgb=None, no_line=True):
    shp = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(left), Inches(top), Inches(w), Inches(h))
    if fill_rgb:
        shp.fill.solid()
        shp.fill.fore_color.rgb = RgbColor(*fill_rgb)
    if no_line:
        shp.line.fill.background()
    return shp


def add_tb(slide, left, top, w, h, text, size=10, bold=False, color=None):
    if not text:
        return
    tx = slide.shapes.add_textbox(Inches(left), Inches(top), Inches(w), Inches(h))
    tf = tx.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = text[:800]
    p.font.size = Pt(size)
    p.font.bold = bold
    if color:
        p.font.color.rgb = RgbColor.from_string(color.replace("#", ""))


def parse_slide(slide_div):
    """슬라이드에서 구조화된 콘텐츠 추출"""
    data = {"title": "", "subtitle": "", "header_right": "", "body": [], "footer": [], "cards": []}

    # 제목
    for sel in slide_div.select(".text-2xl, .text-3xl"):
        t = extract_text(sel)
        if t and 2 < len(t) < 120:
            data["title"] = t
            break

    # 부제목
    for sel in slide_div.select(".muted"):
        t = extract_text(sel)
        if t and "ZENITH" not in t and len(t) > 5:
            data["subtitle"] = t
            break

    # 카드/섹션
    for card in slide_div.select(".card, .item, .itemAlt, .rounded-xl"):
        texts = [extract_text(p) for p in card.find_all("p") if extract_text(p)]
        if texts:
            data["cards"].append(texts)

    # 본문 p 태그
    for p in slide_div.find_all("p"):
        t = extract_text(p)
        if t and t not in (data["title"], data["subtitle"]) and len(t) > 1:
            data["body"].append(t)

    # 푸터
    for chip in slide_div.select(".chip"):
        t = extract_text(chip)
        if t:
            data["footer"].append(t)

    return data


def main():
    base = Path(__file__).parent
    html_path = base / "zenith-all-slides.html"
    out_path = base / "zenith-all-slides.pptx"

    with open(html_path, "r", encoding="utf-8") as f:
        soup = BeautifulSoup(f.read(), "html.parser")

    slides = soup.find_all("div", class_="slide")
    prs = Presentation()
    prs.slide_width = SLIDE_W
    prs.slide_height = SLIDE_H
    blank = prs.slide_layouts[6]

    for idx, slide_div in enumerate(slides):
        s = prs.slides.add_slide(blank)
        data = parse_slide(slide_div)

        # 좌측 악센트
        add_shape(s, 0, 0, 0.14, 7.5, fill_rgb=(0x0f, 0x17, 0x2a))

        # ZENITH 헤더
        add_tb(s, 0.6, 0.25, 2, 0.3, "ZENITH", size=11, bold=True)
        add_tb(s, 0.6, 0.5, 3, 0.25, "System Renewal", size=8, color="475569")

        # 제목
        add_tb(s, 0.6, 0.9, 10, 0.6, data["title"] or f"Slide {idx + 1}", size=22, bold=True)
        add_tb(s, 0.6, 1.45, 10, 0.4, data["subtitle"], size=9, color="475569")

        # 카드/본문
        y = 2.0
        seen = set()
        for card in data["cards"][:8]:
            for line in card[:3]:
                if line and line not in seen:
                    seen.add(line)
                    add_tb(s, 0.6, y, 12, 0.35, line[:150], size=9)
                    y += 0.32

        for line in data["body"][:15]:
            if line and line not in seen:
                seen.add(line)
                add_tb(s, 0.6, y, 12, 0.35, line[:150], size=9)
                y += 0.32

        # 푸터
        footer_txt = " · ".join(data["footer"][:3])
        if footer_txt:
            add_tb(s, 0.6, 6.7, 10, 0.4, footer_txt[:120], size=8, color="475569")

        # 슬라이드 번호
        add_tb(s, 12.2, 6.85, 1, 0.3, f"{idx + 1} / {len(slides)}", size=8, color="475569")

    prs.save(out_path)
    print(f"저장 완료: {out_path}")


if __name__ == "__main__":
    main()
