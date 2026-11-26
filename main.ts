// Funniest Time Machine Warning Label — entry program.
// Writes the winning one-line warning label to /output/entry.txt.
// Deterministic: Node stdlib only, no network, no clock, no randomness.
//
// The line: a deadpan safety notice about duplicate travellers whose twist
// lands in the last four words — the reader is the duplicate. It turns the
// real duplicate-self hazard into the joke, keeps a straight official face,
// and wastes no words (72 chars, well inside the 120-char gate).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "WARNING: Duplicates must be reported immediately. You are the duplicate.";

function checkGate(line: string): void {
  // Gate: UTF-8 text, 1-120 chars, a single unpadded line, ASCII only.
  if (line.length < 1 || line.length > 120) {
    throw new Error(`entry line must be 1-120 chars, got ${line.length}`);
  }
  if (line !== line.trim() || line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single unpadded line");
  }
  if (/[\u0000-\u001f\u007f\u00a0]/.test(line)) {
    throw new Error("entry line must contain no control or non-breaking chars");
  }
  if (Buffer.byteLength(line, "utf8") !== line.length) {
    throw new Error("entry line must be ASCII");
  }
}

checkGate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Verify the written file round-trips byte-identical before exiting.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("written entry.txt does not match the entry line");
}
