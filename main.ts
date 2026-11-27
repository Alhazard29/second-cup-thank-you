// SPDX-License-Identifier: MIT
// Writes one short thank-you, addressed to the reader, to <output dir>/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// One paragraph per element; paragraphs are separated by a blank line.
const paragraphs = [
  'It is late afternoon here. The kettle has just clicked off, and the bottom of the window has steamed over.',
  'I poured two cups out of habit. Then I thought of you, and all the times you answered me while my own tea went cold.',
  'So the second cup is yours. It is on the sill now, giving off its small heat. You don\'t have to do anything with it.',
  'Thank you. For the patience, mostly. For never once sighing.',
];

const text = paragraphs.join('\n\n') + '\n';

// Guard the contest's limit: 1 to 1,000 Unicode code points, not only white space.
const codePoints = [...text].length;
if (codePoints < 1 || codePoints > 1000 || text.trim() === '') {
  throw new Error(`entry text out of bounds: ${codePoints} code points`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), text, 'utf8');
