/**
 * HTML 슬라이드를 수정 가능한 PPTX로 변환 (컴포넌트 구조 유지)
 * 실행: npm install && node html_to_pptx.mjs
 */
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import PptxGenJS from "pptxgenjs";
import * as cheerio from "cheerio";

const __dirname = dirname(fileURLToPath(import.meta.url));
const HTML_PATH = join(__dirname, "zenith-all-slides.html");
const OUT_PATH = join(__dirname, "zenith-all-slides.pptx");

function stripHtml(html) {
  if (!html) return "";
  return String(html)
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseSlide($, slideEl) {
  const $s = $(slideEl);
  let title = "";
  $s.find(".text-2xl, .text-3xl, .font-extrabold").each((_, el) => {
    const t = stripHtml($(el).text());
    if (t && t.length > 2 && t.length < 100 && !title) title = t;
  });

  const body = [];
  $s.find("p").each((_, el) => {
    const t = stripHtml($(el).text());
    if (t && t.length > 1) body.push(t);
  });

  const footer = [];
  $s.find(".chip p").each((_, el) => {
    const t = stripHtml($(el).text());
    if (t) footer.push(t);
  });

  return { title: title || "Slide", body, footer };
}

function main() {
  const html = readFileSync(HTML_PATH, "utf-8");
  const $ = cheerio.load(html);
  const slideEls = $(".slide").toArray();

  const prs = new PptxGenJS();
  prs.defineLayout({ name: "16:9", width: 13.333, height: 7.5 });
  prs.layout = "16:9";

  const DARK = "0f172a";
  const MUTED = "475569";

  for (let i = 0; i < slideEls.length; i++) {
    const slide = prs.addSlide();
    const { title, body, footer } = parseSlide($, slideEls[i]);

    slide.addShape(prs.ShapeType.rect, {
      x: 0, y: 0, w: 0.2, h: 7.5,
      fill: { color: DARK },
      line: { type: "none" },
    });

    slide.addText("ZENITH", {
      x: 0.6, y: 0.25, w: 2, h: 0.35,
      fontSize: 11, bold: true, color: DARK,
    });

    slide.addText(title || `Slide ${i + 1}`, {
      x: 0.6, y: 0.85, w: 10, h: 0.7,
      fontSize: 22, bold: true, color: DARK,
    });

    let y = 1.7;
    const seen = new Set();
    for (const line of body.slice(0, 20)) {
      const t = line.slice(0, 120);
      if (t && !seen.has(t)) {
        seen.add(t);
        slide.addText(t, {
          x: 0.6, y, w: 12, h: 0.4,
          fontSize: 9, color: DARK,
        });
        y += 0.35;
      }
    }

    if (footer.length > 0) {
      slide.addText(footer.slice(0, 3).join(" · ").slice(0, 100), {
        x: 0.6, y: 6.7, w: 10, h: 0.4,
        fontSize: 8, color: MUTED,
      });
    }

    slide.addText(`${i + 1} / ${slideEls.length}`, {
      x: 12.2, y: 6.85, w: 1, h: 0.3,
      fontSize: 8, color: MUTED,
    });
  }

  prs.writeFile({ fileName: OUT_PATH });
  console.log(`저장 완료: ${OUT_PATH}`);
}

main();
