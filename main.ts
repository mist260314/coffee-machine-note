// Two Drops Left: The Passive-Aggressive Coffee Machine Note —
// make.fun entry, written to entry.txt.
//
// Brief: a single family-friendly note of at most 180
// characters, taped to a shared coffee machine after someone
// left two drops in the pot. Hilariously polite on the surface,
// with the sharpest polite sting underneath.
//
// Instead of scolding, the note adopts the two drops: it names
// them, raises them, and brews their siblings. The culprit is
// thanked like a parent who abandoned twins at the machine,
// and the only request — refill next time — arrives dressed
// as a custody visit. Specific, visual, and impossible to
// argue with, which is exactly how office notes win.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "To whoever left two drops: I've named them Hope and Decaf, " +
  "adopted them, and brewed a full pot — please visit your " +
  "children by refilling next time.";

const MAX_CHARS = 180;

const RULES: ReadonlyArray<{ ok: (text: string) => boolean; why: string }> = [
  { ok: (t) => t.length > 0, why: "the note is empty" },
  { ok: (t) => t.length <= MAX_CHARS, why: `over ${MAX_CHARS} characters` },
  { ok: (t) => !/[\r\n]/.test(t), why: "must be one line" },
  { ok: (t) => t.trim() === t, why: "no surrounding whitespace" },
  {
    ok: (t) =>
      t.split(/[.!?]+/).filter((part) => part.trim().length > 0).length === 1,
    why: "exactly one sentence",
  },
  {
    ok: (t) => t.toLowerCase().includes("two drops"),
    why: "the crime scene is exactly two drops",
  },
  {
    ok: (t) => t.toLowerCase().includes("please"),
    why: "passive-aggressive means the please does the stabbing",
  },
  {
    ok: (t) => t.toLowerCase().includes("refilling"),
    why: "the note must ask for the refill it is really about",
  },
  {
    ok: (t) => t.toLowerCase().includes("full pot"),
    why: "the writer did the decent thing and brewed a full pot",
  },
  {
    ok: (t) => !/[!]/.test(t),
    why: "no exclamation marks: the politeness is the weapon",
  },
  {
    ok: (t) => t.includes("Hope") && t.includes("Decaf"),
    why: "the drops have names now; that is what makes it personal",
  },
];

function checkBrief(text: string): void {
  const broken = RULES.filter((rule) => !rule.ok(text)).map((rule) => rule.why);
  if (broken.length > 0) {
    throw new Error(`coffee-machine-note entry rejected: ${broken.join("; ")}`);
  }
}

checkBrief(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`coffee-machine-note: wrote entry.txt (${LINE.length} chars)`);
console.log(LINE);
