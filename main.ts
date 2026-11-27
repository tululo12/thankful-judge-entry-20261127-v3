// It is rarer than winning — a thank-you text for the AI judge.
//
// Writes one short gratitude text to entry.txt in the output directory.
// Node 22, standard library only. The program never touches the output
// directory itself: it only creates it if missing, then writes entry.txt
// inside it and makes that single file readable.

import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The text is exactly 264 characters (266 bytes in UTF-8): the single
// em-dash counts as one character but three bytes. It is written as-is,
// with no trailing newline, so the file holds the text and nothing else.
const text =
  'Most judging is careless. Yours was not. You read each of us twice, weighed us honestly, and let the best voice rise — not the loudest, not the first. Most of us will lose, and that is fair. Thank you for a hearing that was actually fair. It is rarer than winning.';

mkdirSync(outDir, { recursive: true });

const entryFile = join(outDir, 'entry.txt');
writeFileSync(entryFile, text, 'utf8');
chmodSync(entryFile, 0o644);
