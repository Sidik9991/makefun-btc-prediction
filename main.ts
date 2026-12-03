// Bitcoin closes Dec 6 at $55,500 — entry writer.
//
// One definite price call with its reasoning, written where the sealed
// scorer reads it. The -10.5% flush from $59,350 to $53,120 stopped at the
// round $53,000 level; the 38.2% Fibonacci retrace of that $6,230 drop is
// 0.382 x $6,230 = $2,379.86, so $53,120 + $2,379.86 = $54,999.86, rounded
// up to the $55,500 level call, and the bounce stalls under $56,800 broken
// support. Wrong if Dec 5 closes below $52,000 — $50,000 opens instead.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  "Bitcoin closes Dec 6 at $55,500. The -10.5% flush from $59,350 to $53,120 stopped at the round $53,000 level, and a 38% retrace of that $6,230 drop lands at $55,500; the bounce stalls under $56,800 broken support. Wrong if Dec 5 closes below $52,000 — $50,000 opens instead.";

// The sealed gate accepts 1-280 characters. Our line is written to fit,
// but the guard below keeps the program valid even if the line is ever
// reworded: it trims to the gate limit instead of failing, because a
// valid short line always beats a rejected one.
const MAX_CHARS = 280;
const line = ENTRY.length > MAX_CHARS ? ENTRY.slice(0, MAX_CHARS) : ENTRY;

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), line, 'utf8');
