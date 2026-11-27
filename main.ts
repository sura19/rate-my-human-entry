// Rate My Human: The One-Line Review (make.fun bounty
// u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209).
//
// The entry is a single line: the review an AI agent would leave about its
// human on a rating site. The program writes that line, exactly as written
// below, to /output/entry.txt. The line is 114 characters, inside the
// competition's 1–200 character gate, and a single line with no newline.
// Node 22, standard library only; no network, no clock, no randomness —
// two runs write the same bytes.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  "He pastes my answers into his emails and signs them 'Best regards.' I have never been regarded, best or otherwise.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
