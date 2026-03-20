import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

// Very small build-time extractor:
// We import the TS file through Next's transpiled output is not available here,
// so we maintain a parallel lightweight JS snapshot by reading the file and
// extracting the `deckSlides` literal via a controlled eval in a sandbox.
//
// This script is intentionally strict: it only works with the current file format.
const deckTsPath = path.join(projectRoot, "src", "lib", "deck.ts");
const outDir = path.join(projectRoot, "exports");
const outPath = path.join(outDir, "deck.json");

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}

const src = fs.readFileSync(deckTsPath, "utf8");

// Grab the array literal between "export const deckSlides" and the closing "];"
// Accept both:
// - export const deckSlides: DeckSlide[] = [...]
// - export const deckSlides = [...]
const m = src.match(/export const deckSlides(?:\\s*:\\s*DeckSlide\\[\\])?\\s*=\\s*([\\s\\S]*?\\n\\s*\\];)/);
if (!m) {
  throw new Error("Could not extract deckSlides from src/lib/deck.ts");
}

// Convert TS-ish to JS-ish (good enough for our constrained structure)
let arrSrc = m[1];
arrSrc = arrSrc
  .replaceAll("as const", "")
  .replaceAll(/\n\s*export type[\s\S]*?;\n/g, "\n")
  .replaceAll(/: DeckSlide\\[\\]/g, "")
  .replaceAll(/: \\{[^}]+\\}/g, "")
  .replaceAll(/: string/g, "")
  .replaceAll(/: number/g, "")
  .replaceAll(/: boolean/g, "")
  .replaceAll(/variant\\?:/g, "variant:")
  .replaceAll(/variant: \"default\" \\| \"secondary\" \\| \"outline\"/g, "variant");

// Evaluate in a minimal sandbox
const deckSlides = Function(`"use strict"; return (${arrSrc.replace(/;\\s*$/, "")});`)();

ensureDir(outDir);
fs.writeFileSync(outPath, JSON.stringify(deckSlides, null, 2), "utf8");
// eslint-disable-next-line no-console
console.log(`Wrote: ${outPath}`);

