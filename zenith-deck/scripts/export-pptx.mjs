import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync, execSync } from "node:child_process";

import PptxGenJS from "pptxgenjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

const deckModulePath = path.join(projectRoot, "src", "lib", "deck.ts");

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}

function mmToIn(mm) {
  return mm / 25.4;
}

function theme() {
  return {
    bg: "FFFFFF",
    text: "0F172A",
    muted: "64748B",
    line: "E2E8F0",
    blue: "2563EB",
    blue2: "1D4ED8",
    green: "16A34A",
    orange: "F97316",
  };
}

function layout16x9(pptx) {
  // 13.333 x 7.5 in (wide)
  pptx.layout = "LAYOUT_WIDE";
}

function addHeader(pptx, slide, title, subtitle) {
  const c = theme();
  slide.addText(title, {
    x: 0.65,
    y: 0.45,
    w: 12.0,
    h: 0.6,
    fontFace: "Malgun Gothic",
    fontSize: 28,
    bold: true,
    color: c.text,
  });
  if (subtitle) {
    slide.addText(subtitle, {
      x: 0.65,
      y: 1.05,
      w: 12.0,
      h: 0.6,
      fontFace: "Malgun Gothic",
      fontSize: 14,
      color: c.muted,
    });
  }
  // top accent line
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 13.333,
    h: 0.08,
    fill: { color: c.blue },
    line: { color: c.blue },
  });
}

function addFooter(slide, leftText, rightText) {
  const c = theme();
  slide.addText(leftText ?? "", {
    x: 0.65,
    y: 7.18,
    w: 8.5,
    h: 0.25,
    fontFace: "Malgun Gothic",
    fontSize: 9,
    color: c.muted,
  });
  slide.addText(rightText ?? "", {
    x: 9.2,
    y: 7.18,
    w: 3.5,
    h: 0.25,
    fontFace: "Malgun Gothic",
    fontSize: 9,
    color: c.muted,
    align: "right",
  });
}

function addBadge(pptx, slide, text, x, y, color = "E2E8F0", textColor = "334155") {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w: Math.max(1.0, Math.min(4.2, 0.18 * text.length + 0.6)),
    h: 0.35,
    fill: { color: "FFFFFF" },
    line: { color },
    radius: 0.18,
  });
  slide.addText(text, {
    x: x + 0.15,
    y: y + 0.08,
    w: 4.0,
    h: 0.25,
    fontFace: "Malgun Gothic",
    fontSize: 10,
    color: textColor,
  });
}

function addCard(pptx, slide, { kicker, title, body }, x, y, w, h) {
  const c = theme();
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    fill: { color: "FFFFFF" },
    line: { color: c.line },
    radius: 0.18,
  });

  if (kicker) {
    slide.addText(kicker, {
      x: x + 0.25,
      y: y + 0.18,
      w: w - 0.5,
      h: 0.22,
      fontFace: "Malgun Gothic",
      fontSize: 11,
      bold: true,
      color: c.blue2,
    });
  }

  slide.addText(title, {
    x: x + 0.25,
    y: y + (kicker ? 0.43 : 0.22),
    w: w - 0.5,
    h: 0.32,
    fontFace: "Malgun Gothic",
    fontSize: 14,
    bold: true,
    color: c.text,
  });

  slide.addText(body, {
    x: x + 0.25,
    y: y + (kicker ? 0.80 : 0.60),
    w: w - 0.5,
    h: h - 0.95,
    fontFace: "Malgun Gothic",
    fontSize: 11,
    color: c.muted,
    valign: "top",
  });
}

function renderMermaidToSvg({ code, outDir, name }) {
  ensureDir(outDir);
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "zenith-mmd-"));
  const inFile = path.join(tmpDir, `${name}.mmd`);
  const outFile = path.join(outDir, `${name}.svg`);
  // Workaround for mermaid-cli parsing edge cases:
  // Parentheses inside node labels like `[리드(DB)]` can break the flowchart parser.
  // Keep structural parentheses (e.g. `Z((...))`) untouched.
  let sanitized = code.replace(/\[([^\]]+)\]/g, (m, inner) => {
    const cleaned = inner.replace(/[()]/g, "");
    return `[${cleaned}]`;
  });
  // Mermaid CLI (flowchart parser) is strict about color functions in classDef.
  // Replace RGBA usages used for subtle fills with simple HEX equivalents.
  sanitized = sanitized
    .replaceAll("fill:rgba(37,99,235,.08)", "fill:#EFF6FF")
    .replaceAll("stroke:rgba(37,99,235,.35)", "stroke:#93C5FD")
    .replaceAll("fill:rgba(22,163,74,.08)", "fill:#F0FDF4")
    .replaceAll("stroke:rgba(22,163,74,.35)", "stroke:#86EFAC");
  fs.writeFileSync(inFile, sanitized, "utf8");

  // Use mermaid-cli's mmdc (installed via @mermaid-js/mermaid-cli)
  const mmdc = path.join(projectRoot, "node_modules", ".bin", process.platform === "win32" ? "mmdc.cmd" : "mmdc");
  if (process.platform === "win32") {
    try {
      const cmdLine = `"${mmdc}" -i "${inFile}" -o "${outFile}" -b transparent`;
      execSync(cmdLine, { stdio: ["ignore", "pipe", "pipe"], windowsHide: true });
    } catch (e) {
      const stderr = e?.stderr ? e.stderr.toString() : "";
      const stdout = e?.stdout ? e.stdout.toString() : "";
      throw new Error(`mmdc failed.\nstdout:\n${stdout}\nstderr:\n${stderr}`);
    }
  } else {
    try {
      execFileSync(mmdc, ["-i", inFile, "-o", outFile, "-b", "transparent"], {
        stdio: ["ignore", "pipe", "pipe"],
      });
    } catch (e) {
      const stderr = e?.stderr ? e.stderr.toString() : "";
      const stdout = e?.stdout ? e.stdout.toString() : "";
      throw new Error(`mmdc failed.\nstdout:\n${stdout}\nstderr:\n${stderr}`);
    }
  }

  fs.rmSync(tmpDir, { recursive: true, force: true });
  return outFile;
}

async function loadSlides() {
  // Import TS module through Next's TS transpile is not available here.
  // We do a very small, safe extraction by reading a generated JSON alongside if present,
  // otherwise we fall back to parsing via dynamic import in ts-node-less manner by duplicating source.
  // Practical approach: keep the data in deck.ts and also export JSON for tooling.

  const jsonPath = path.join(projectRoot, "exports", "deck.json");
  if (fs.existsSync(jsonPath)) {
    return JSON.parse(fs.readFileSync(jsonPath, "utf8"));
  }

  throw new Error(
    `deck.json not found. Run: npm run export:deck-json (creates ${jsonPath}).\nSource file: ${deckModulePath}`,
  );
}

function addDiagramBlock(pptx, slide, svgPath, x, y, w, h) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    fill: { color: "FFFFFF" },
    line: { color: theme().line },
    radius: 0.18,
  });
  slide.addImage({ path: svgPath, x: x + 0.15, y: y + 0.15, w: w - 0.3, h: h - 0.3 });
}

async function main() {
  const slides = await loadSlides();
  const outDir = path.join(projectRoot, "exports");
  const diagDir = path.join(outDir, "diagrams");
  ensureDir(outDir);
  ensureDir(diagDir);

  const pptx = new PptxGenJS();
  layout16x9(pptx);

  pptx.author = "Product Owner";
  pptx.company = "Zenith";
  pptx.subject = "Zenith 시스템 리뉴얼 방향";

  // 10 slides fixed order
  for (let i = 0; i < slides.length; i++) {
    const s = slides[i];
    const slide = pptx.addSlide();
    slide.background = { color: theme().bg };

    if (i === 0) {
      // Title slide (centered, big)
      slide.addShape(pptx.ShapeType.rect, {
        x: 0,
        y: 0,
        w: 13.333,
        h: 7.5,
        fill: { color: "FFFFFF" },
        line: { color: "FFFFFF" },
      });
      slide.addText("Zenith 시스템 리뉴얼 방향", {
        x: 0.8,
        y: 2.25,
        w: 11.7,
        h: 0.9,
        fontFace: "Malgun Gothic",
        fontSize: 44,
        bold: true,
        color: theme().text,
        align: "center",
      });
      slide.addText("Zenith System Renewal Strategy", {
        x: 0.8,
        y: 3.05,
        w: 11.7,
        h: 0.5,
        fontFace: "Malgun Gothic",
        fontSize: 18,
        color: theme().muted,
        align: "center",
      });

      addBadge(pptx, slide, "Version 1.0", 4.6, 3.75, theme().line, theme().blue2);
      addBadge(pptx, slide, "Author: Product Owner", 6.1, 3.75);
      addBadge(pptx, slide, "Date: 2026-03-12", 8.2, 3.75);

      // One architecture diagram as hero
      const m0 = s.mermaid?.[0];
      if (m0?.code) {
        const svg = renderMermaidToSvg({
          code: m0.code,
          outDir: diagDir,
          name: `s${i + 1}-0`,
        });
        addDiagramBlock(pptx, slide, svg, 1.25, 4.35, 10.85, 2.7);
      }
      addFooter(slide, "Zenith Renewal • Strategy Deck", `Slide ${i + 1}`);
      continue;
    }

    addHeader(pptx, slide, s.title, s.subtitle);

    // badges
    let bx = 0.65;
    const by = 1.55;
    (s.badges ?? []).slice(0, 3).forEach((b) => {
      addBadge(pptx, slide, b.label, bx, by, theme().line, theme().muted);
      bx += Math.max(1.2, Math.min(3.8, 0.18 * b.label.length + 0.75)) + 0.18;
    });

    // Diagrams left column
    const diagrams = s.mermaid ?? [];
    const leftX = 0.65;
    const leftY = 2.05;
    const leftW = 8.1;
    const leftH = 4.9;

    if (diagrams.length === 1) {
      const svg = renderMermaidToSvg({
        code: diagrams[0].code,
        outDir: diagDir,
        name: `s${i + 1}-0`,
      });
      addDiagramBlock(pptx, slide, svg, leftX, leftY, leftW, leftH);
    } else if (diagrams.length >= 2) {
      const svg1 = renderMermaidToSvg({
        code: diagrams[0].code,
        outDir: diagDir,
        name: `s${i + 1}-0`,
      });
      const svg2 = renderMermaidToSvg({
        code: diagrams[1].code,
        outDir: diagDir,
        name: `s${i + 1}-1`,
      });
      addDiagramBlock(pptx, slide, svg1, leftX, leftY, leftW, 2.35);
      addDiagramBlock(pptx, slide, svg2, leftX, leftY + 2.55, leftW, 2.35);
    } else {
      slide.addShape(pptx.ShapeType.roundRect, {
        x: leftX,
        y: leftY,
        w: leftW,
        h: leftH,
        fill: { color: "FFFFFF" },
        line: { color: theme().line },
        radius: 0.18,
      });
      slide.addText("다이어그램 없음", {
        x: leftX,
        y: leftY + 2.25,
        w: leftW,
        h: 0.5,
        fontFace: "Malgun Gothic",
        fontSize: 14,
        color: theme().muted,
        align: "center",
      });
    }

    // Cards right column
    const cards = s.cards ?? [];
    const rightX = 8.95;
    const rightY = 2.05;
    const rightW = 3.75;
    const gap = 0.18;

    if (cards.length) {
      const rows = Math.min(4, cards.length);
      const cardH = (4.9 - gap * (rows - 1)) / rows;
      for (let r = 0; r < rows; r++) {
        addCard(pptx, slide, cards[r], rightX, rightY + r * (cardH + gap), rightW, cardH);
      }
    } else {
      slide.addShape(pptx.ShapeType.roundRect, {
        x: rightX,
        y: rightY,
        w: rightW,
        h: 4.9,
        fill: { color: "FFFFFF" },
        line: { color: theme().line },
        radius: 0.18,
      });
      slide.addText("요약", {
        x: rightX + 0.25,
        y: rightY + 0.2,
        w: rightW - 0.5,
        h: 0.3,
        fontFace: "Malgun Gothic",
        fontSize: 14,
        bold: true,
        color: theme().text,
      });
      slide.addText("이 슬라이드는 다이어그램 중심으로 구성되었습니다.", {
        x: rightX + 0.25,
        y: rightY + 0.6,
        w: rightW - 0.5,
        h: 1.2,
        fontFace: "Malgun Gothic",
        fontSize: 11,
        color: theme().muted,
      });
    }

    addFooter(slide, "Zenith Renewal • Architecture Visualization", `Slide ${i + 1}`);
  }

  const outPath = path.join(outDir, "Zenith_System_Renewal_Strategy.pptx");
  await pptx.writeFile({ fileName: outPath });
  // eslint-disable-next-line no-console
  console.log(`PPTX generated: ${outPath}`);
}

main().catch((e) => {
  // eslint-disable-next-line no-console
  console.error(e);
  process.exit(1);
});

