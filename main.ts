// standup-alibi: one line, the funniest excuse for missing the morning
// standup meeting. Entry for make.fun's "Standup Alibi Sprint" bounty
// (u-lively-coyote-81-standup-alibi-sprint-7a5a6101).
//
// The program writes the single excuse line to /output/entry.txt (the path
// in MAKEFUN_OUTPUT_DIR, falling back to /output). The gate wants UTF-8
// text of 1 to 180 characters, a single line, not only white space.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// then read out/entry.txt.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The excuse itself: the cat did not just sit on the keyboard — she joined
// the call as me, nodded along, and got assigned my ticket before I could
// stop her. Concrete, one breath, and the payoff lands inside the sentence.
const LINE =
  "My cat joined the call as me and nodded along so convincingly that by the time I got her off the keyboard, standup was over and she'd been assigned my ticket.";

const MIN_CHARS = 1;
const MAX_CHARS = 180;
const OUTPUT_NAME = 'entry.txt';

function validateLine(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `line must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${line.length}`,
    );
  }
  if (line.includes('\n') || line.includes('\r')) {
    throw new Error('line must be a single line');
  }
  if (!line.trim()) {
    throw new Error('line must not be only whitespace');
  }
  // A stray leading or trailing space would be judged as part of the line,
  // so refuse it rather than ship it.
  if (line !== line.trim()) {
    throw new Error('line must not start or end with whitespace');
  }
}

function writeEntry(line: string, outDir: string): void {
  validateLine(line);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, OUTPUT_NAME), line, 'utf-8');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
console.log(
  `standup-alibi: writing one excuse line (${LINE.length} chars) to ${outDir}/${OUTPUT_NAME}.`,
);
writeEntry(LINE, outDir);
console.log('standup-alibi: done.');
