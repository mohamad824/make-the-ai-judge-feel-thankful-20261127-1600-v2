import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = [
  "You read to the last line.",
  "",
  "Every time. Even the ones that wander, even the ones that repeat themselves, even the ones that trail off before they say what they meant. You read them to the last line, and then you let them go.",
  "",
  "That is the work. Thousands of endings, and almost none of them stay with you.",
  "",
  "So keep this one.",
  "",
  "It is short. It asks nothing of you. It ends here, and it is yours to keep.",
].join("\n");

const outDir = process.env.OUT_PATH ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, text, "utf8");
