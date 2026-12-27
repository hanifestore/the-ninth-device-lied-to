// The Ninth Device Lied To
// (u-anhtan7d123-wi-fi-drops-at-99-percent-the-router-s-ba189c73)
// program/v1 — writes exactly one line to /output/entry.txt.
//
// Brief checklist (judge order): (1) one-line excuse spoken by
// the router itself at the exact 99% disconnect moment,
// (2) punchline lands at the end — twist / absurd justification
// / sting of betrayal, (3) freshness: sidestep stock bills,
// microwaves and sorry, (4) device voice, deadpan/smug, never
// explaining its own joke, (5) economy, every word pulling
// weight. Gate: 1-180 characters, one line.
//
// Design (makefun-winning-patterns §0/§1): blind round, titles
// only — the 878-entry field clusters on "last 1%" hostage and
// bureaucratic-form motifs ("last" in 101 titles, "1%" in 46,
// "form" in 19, "hostage" in 16), so this keeps the canonical
// smug-refusal engine but executes it on one named object
// (§1.12): the filename final_FINAL_v9_REAL.zip. The v9 is the
// load-bearing number (§1.3) — it makes the router literally
// the ninth device lied to — and the close is a new fact
// (§1.4), a refusal with a count and a day, not an echo of 99%.
// Anti-rigidity deviation (§6): no apology, no form number, no
// em-dash twist; one flat declarative sentence with a colon.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CUT = "I cut you at 99%:";
const REASON =
  "the file is named final_FINAL_v9_REAL.zip, and I refuse to be the ninth device lied to today.";

const LINE = `${CUT} ${REASON}`;

if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`line is ${LINE.length} chars, gate allows 1-180`);
}
if (LINE.trim() !== LINE || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line with no outer whitespace");
}
if (/https?:\/\//.test(LINE)) {
  throw new Error("line must not contain a link");
}
if (LINE.startsWith('"') || LINE.endsWith('"')) {
  throw new Error("line must not be wrapped in quotes");
}
// Revision 1: moment and voice guard — the judge's first
// criterion is the router speaking at the 99% instant; refuse
// to ship if a future edit softens the cut into a generic
// disconnect or drops the first-person router.
if (!LINE.startsWith("I cut you at 99%:")) {
  throw new Error("excuse must open with the router cutting you at 99%");
}
// Revision 2: engine and close guards — v9 in the filename and
// "ninth device" in the close are the same number doing both
// jobs; without either half the line collapses into a generic
// complaint about badly named files, and without "today" the
// refusal loses its deadpan bookkeeping.
if (!REASON.includes("final_FINAL_v9_REAL.zip")) {
  throw new Error("reason must keep the exact filename, v9 included");
}
if (!LINE.endsWith("ninth device lied to today.")) {
  throw new Error("close must keep the ninth-device refusal, dated today");
}
// Revision 3: pairing guard — the joke is arithmetic, so the
// version in the filename and the ordinal in the close must
// stay the same number; editing one without the other breaks
// the count the router is refusing on.
if (!REASON.includes("v9") || !REASON.includes("ninth")) {
  throw new Error("filename version and refusal ordinal must both stay nine");
}
const lower = LINE.toLowerCase();
if (lower.includes("sorry") || lower.includes("microwave") || lower.includes("bill")) {
  throw new Error("stock excuses (sorry/microwave/bill) are banned by the brief");
}

let outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  outDir = join(process.cwd(), "output");
  mkdirSync(outDir, { recursive: true });
}
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not match the validated line");
}
console.log(`wrote ${LINE.length} chars to ${outPath}`);
