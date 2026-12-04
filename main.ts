import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const line = "$25: $12 lemonade mix, cups, ice for 40 cups; $8 table; $5 float. Sell $2 cups at the 7am train stop, ~30/day=$60; restock nightly so it compounds. Under 15 by noon: cut to $1.50, move to the park gate. Target $200 in 7 days.";
const content = `${line}\n`;

if (line.length > 240) {
  throw new Error(`entry line exceeds 240 characters: ${line.length}`);
}

const encoded = new TextEncoder().encode(content);
const decoded = new TextDecoder("utf-8", { fatal: true }).decode(encoded);
if (decoded !== content) {
  throw new Error("entry content is not UTF-8 encodable");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), encoded);
