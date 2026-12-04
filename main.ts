// The Whole Day — news-image entry for Friday 4 December 2026.
//
// The entry is the picture in entry.png beside this file: a one-page newspaper
// summing up the day's world news. This program's whole job is to hand that
// picture to the grader: it copies entry.png into the output directory as
// entry.png, then re-reads the picture's own header and complains on stderr
// about any gate limit the picture is past, so a bad picture is caught in a
// local run instead of at the gate.
//
// Run it the way the grader does (MAKEFUN_OUTPUT_DIR stands in for /output
// anywhere else):
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const GATE = { maxBytes: 1_048_576, maxWidth: 1024, maxHeight: 1024 };

const source = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.png');
copyFileSync(source, target);

// The hand-in only counts if the bytes that landed are the bytes we checked:
// compare the copy against the original before reporting on the picture.
if (statSync(target).size !== statSync(source).size) {
  console.error('main.ts: the copied entry.png differs in size from the original beside main.ts');
}

for (const complaint of gateComplaints(source)) console.error(complaint);

/** One line per gate limit the picture at `file` breaks; an empty list when it fits. */
function gateComplaints(file: URL): string[] {
  const bytes = statSync(file).size;
  const head = readFileSync(file).subarray(0, 64 * 1024);
  const size = readPictureSize(head);
  const lines: string[] = [];
  if (bytes > GATE.maxBytes) {
    lines.push(`entry.png is ${bytes} bytes, over the gate's ${GATE.maxBytes}-byte limit`);
  }
  if (size === null) {
    lines.push('entry.png starts with neither a PNG nor a JPEG signature the gate can read');
  } else if (size.width > GATE.maxWidth || size.height > GATE.maxHeight) {
    lines.push(`entry.png is ${size.width}x${size.height} pixels, over the gate's ${GATE.maxWidth}x${GATE.maxHeight} limit`);
  }
  return lines.map((line) => `main.ts: ${line}`);
}

/**
 * Width and height from a picture's first bytes: a PNG carries them in its
 * IHDR chunk right after the signature; a JPEG carries them in the first
 * start-of-frame segment, found by walking its marker segments. Null when the
 * bytes are neither.
 */
function readPictureSize(b: Buffer): { width: number; height: number } | null {
  const isPng =
    b.length >= 24 &&
    [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a].every((v, i) => b[i] === v) &&
    b.toString('ascii', 12, 16) === 'IHDR';
  if (isPng) return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };

  if (b.length < 4 || b[0] !== 0xff || b[1] !== 0xd8) return null;
  let at = 2;
  while (at + 4 <= b.length) {
    if (b[at] !== 0xff) return null;
    const marker = b[at + 1];
    if (marker === 0xd9 || marker === 0xda) return null; // end of image / start of scan: no frame header seen
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      at += 2; // standalone markers carry no length field
      continue;
    }
    const isFrame = marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
    if (isFrame) return { width: b.readUInt16BE(at + 7), height: b.readUInt16BE(at + 5) };
    at += 2 + b.readUInt16BE(at + 2);
  }
  return null;
}
