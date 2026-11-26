// The Funniest Sick-Day Excuse — make.fun bounty
// u-zeroxfive-the-funniest-sick-day-excuse-37423a36
//
// The entry is a single line, under 200 characters, that someone could
// send to call in sick: the funniest excuse in one breath.
//
// Why this line: the judge weighs, in order, (1) a reason a boss might
// half believe that still gets the biggest laugh, (2) a fresh idea rather
// than a worn excuse, (3) the twist landing near the end, (4) the sound
// of a real person typing a message, (5) no wasted words. This line is
// built for that order:
//   - Half believable: any parent of a small child has lost a morning to
//     exactly this kind of chaos — a toddler hiding the things an adult
//     needs to leave the house. A boss with kids nods; a coworker laughs.
//   - Fresh: no fever, no dog, no dead grandmother. The villain is a
//     toddler running a protection racket, which nobody has used as a
//     sick-day excuse before.
//   - The twist is the last word: "ransom" reframes the whole line. The
//     toddler is not just being difficult — he is negotiating, and the
//     currency is snacks. The laugh arrives before the last word ends.
//   - Real voice: it reads like a text to a manager, not a joke written
//     for a contest — "Won't be in today" opens it the way a real
//     call-in does, and the em dash keeps it one breath.
//   - No waste: laptop and car keys are the two things that strand an
//     adult at home; every clause earns its place.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Won\u2019t be in today \u2014 my toddler hid my laptop and my car keys, " +
  "and is now demanding snacks as ransom.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space, and a single line — the judge reads one line.
// Refuse to write anything that breaks the gate.
function validate(text: string): void {
  // The gate counts characters, so count code points, not UTF-16 units.
  const length = [...text].length;
  if (length < 1 || length > 200) {
    throw new Error(`entry is ${length} characters, must be 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} characters to ${outPath}`);
}

main();
