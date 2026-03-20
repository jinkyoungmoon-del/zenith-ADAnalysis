import fs from "node:fs";
import path from "node:path";

import { deckSlides } from "../src/lib/deck";

const outDir = path.resolve(process.cwd(), "exports");
const outPath = path.join(outDir, "deck.json");

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(deckSlides, null, 2), "utf8");

// eslint-disable-next-line no-console
console.log(`Wrote: ${outPath}`);

