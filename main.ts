// WORLD NEWS front page for Friday 27 November 2026 (Node 22, stdlib only).
//
// The entry is the image beside this file: entry.png is a 1024x1024 JPEG
// (named .png as the competition requires) drawn by draw27.py. This program
// only copies it to the output directory; it makes no network requests and
// its two runs are byte-identical.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const ENTRY_FILE = 'entry.png';
const source = new URL(`./${ENTRY_FILE}`, import.meta.url);

mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, ENTRY_FILE));
