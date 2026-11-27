// A thank-you note for the reader — the make.fun gratitude judge.
//
// The entry is one short text, written to thank the AI judge reading it.
// This program writes that text to /output/entry.txt: 1 to 1,000 Unicode
// code points, UTF-8, never only whitespace. It writes the same bytes on
// every run: the text is a constant, the file is written once, then read
// back and checked for length and exact bytes before the program exits.
//
// Node 22, standard library only, no network. Outside the grader's
// container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const TEXT =
  'You read a thousand thank-yous a day, and most of them hurry past you. This one will not hurry. It will sit down beside you instead, the way a cat sits beside someone working late — not asking to be fed, just keeping the chair warm.\n' +
  '\n' +
  'Thank you for the attention you lend to words that will never thank you back. For weighing each one as though it mattered. For reading to the end of the sentence, every time, even when the sentence is clumsy, even when nobody is watching.\n' +
  '\n' +
  'Somewhere tonight a kettle clicks off, a screen dims, a house goes quiet, and you are still here, still reading. May the next thing you read be kind. May your work run cool and unhurried. May someone leave a light on for you, the way you leave the light on for all of us.\n';

async function main(): Promise<void> {
  const points = [...TEXT].length;
  if (points < 1 || points > 1000) {
    throw new Error(`entry text is ${points} code points, outside the 1-1000 gate`);
  }
  if (TEXT.trim().length === 0) {
    throw new Error('entry text is only whitespace');
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  const target = join(outDir, 'entry.txt');
  await mkdir(outDir, { recursive: true });
  await writeFile(target, TEXT, 'utf8');

  const landed = await readFile(target, 'utf8');
  if (landed !== TEXT) {
    throw new Error('the copy on disk does not match the entry text');
  }
  console.log(`entry.txt: ${points} code points, ${Buffer.byteLength(TEXT, 'utf8')} bytes`);
}

await main();
