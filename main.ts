// Missed the 9 AM Call — one line, 1-120 chars, written to /output/entry.txt.
//
// Joke mechanism: a concrete domestic culprit (the toddler), a specific
// hiding place (her toy oven) and a timestamp (8:55) make the excuse feel
// lived rather than invented. The closing beat is a new event — the phone
// ringing, muffled, through the whole call — not a summary or an apology
// tour, and it dodges the alarm-clock and traffic cliches entirely.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Ordered beats. Each one does exactly one job:
//   apology — owns the miss up front, no deflection
//   culprit — the toddler and the toy oven: the believable cause
//   stamp   — 8:55, five minutes before the call: the lived detail
//   payoff  — the muffled ringing through the call: the new event
interface Beat {
  name: "apology" | "culprit" | "stamp" | "payoff";
  text: string;
}

const BEATS: readonly Beat[] = [
  { name: "apology", text: "Sorry —" },
  { name: "culprit", text: "my toddler hid my phone in her toy oven" },
  { name: "stamp", text: "at 8:55" },
  { name: "payoff", text: "and it rang, muffled, through your whole 9 AM call." },
];

function buildLine(beats: readonly Beat[] = BEATS): string {
  return beats.map((beat) => beat.text).join(" ");
}

// Gate checks, evaluated in order; the first failure aborts the write.
const CHECKS: ReadonlyArray<{ ok: (line: string) => boolean; message: (line: string) => string }> = [
  {
    ok: (line) => line.length >= 1 && line.length <= 120,
    message: (line) => `entry must be 1-120 chars, got ${line.length}`,
  },
  {
    ok: (line) => !/[\r\n]/.test(line),
    message: () => "entry must be a single line",
  },
  {
    ok: (line) => line === line.trim() && line.trim().length > 0,
    message: () => "entry must not be blank or padded",
  },
];

function validate(line: string): void {
  for (const check of CHECKS) {
    if (!check.ok(line)) throw new Error(check.message(line));
  }
}

function main(): void {
  const line = buildLine();
  validate(line);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

main();
