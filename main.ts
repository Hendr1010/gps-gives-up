// Where the GPS Finally Gives Up — writes the one line a GPS says out loud at
// the moment it finally stops trying to place you, to /output/entry.txt.
// The line is 77 characters: the device confesses it knew the destination was
// behind the driver an hour ago and was quietly waiting for the driver to
// notice — a small act of betrayal in the flat, passive-aggressive voice of
// navigation software. That angle is absent from the field (ignored turns,
// guessing since the second roundabout, fake arrivals, clocks and witnesses
// dominate), and 77 bytes beats almost every strong line seen (60-138 chars)
// on the size tie-break.
// Node 22 standard library only; MAKEFUN_OUTPUT_DIR stands in for /output
// outside the grader. Run: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your destination was behind you an hour ago. I was waiting for you to notice.";

// The gate only accepts 1-200 characters of non-blank UTF-8 text on a single
// line, so refuse to write anything that would fail it instead of submitting
// an invalid entry. The line is plain ASCII, so its byte length equals its
// character length (77) — short text also wins the size tie-break. A
// double space would read as a typo in the device's flat voice, so reject it.
const GATE_MAX = 200;

if (LINE.length < 1 || LINE.length > GATE_MAX || !/\S/.test(LINE)) {
  throw new Error(`line is ${LINE.length} characters; the gate needs 1-${GATE_MAX}`);
}
if (LINE.includes("  ")) {
  throw new Error("line must not contain a double space");
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}
if (LINE !== LINE.trim()) {
  throw new Error("line must not start or end with whitespace");
}
if (Buffer.byteLength(LINE, "utf8") !== LINE.length) {
  throw new Error("line must be plain ASCII so bytes equal characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
