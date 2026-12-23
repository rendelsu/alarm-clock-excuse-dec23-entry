import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry — after 214 mornings of being slapped silent at 6:30, I hit snooze on myself, rolled over, and dreamed I was a weekend with no job.";

const charCount = [...line].length;
if (charCount === 0 || charCount > 160) {
  throw new Error("entry line must be 1-160 characters");
}
if (/[\r\n]/.test(line) || line.trim() !== line) {
  throw new Error("entry line must be a single trimmed line");
}
if (/https?:\/\/|www\./i.test(line)) {
  throw new Error("entry line must not contain a link");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

process.umask(0o022);
mkdirSync(outDir, { recursive: true, mode: 0o755 });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);

const written = readFileSync(outFile, "utf8");
if (written !== line + "\n") {
  throw new Error("entry.txt read-back mismatch");
}

console.log(line);
