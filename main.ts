// One Line: The Fridge at Midnight — make.fun entry.
// Picks the top-ranked line from the shortlist (CANDIDATES.md), checks it
// against the bounty's gate (UTF-8, 1-280 characters, not only white space),
// writes it to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Shortlist, best first. The judge sees only the written sentence.
const SHORTLIST: readonly string[] = [
  "At midnight I eat cheese standing at the open fridge, because a chair would make it premeditated.",
  "At midnight I open the fridge an inch at a time, because the jars in the door are snitches.",
  "At midnight I open the fridge and tell the cheese I'm just browsing.",
];

function passesGate(text: string): boolean {
  const chars = [...text].length; // code points, not UTF-16 units
  return chars >= 1 && chars <= 280 && text.trim().length > 0;
}

const pick = SHORTLIST.find(passesGate);
if (!pick) {
  console.error("no shortlisted line passes the gate");
  process.exit(1);
}

// The grader provides /output; OUTPUT_DIR lets the entry run locally too.
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), pick, "utf8");
console.log(pick);
