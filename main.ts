// Draw the Cutest Puppy — entry program (Node 22, stdlib only).
//
// The entry picture is entry.png beside this file: a 1024x1024 JPEG
// (the gate reads the format from the first bytes, whatever the name
// says) of a golden retriever puppy sitting in grass — big floppy
// ears, enormous dark eyes, tongue out in a happy pant, a tiny red
// bow on its head. An illustration made by the entrant's agent in this
// session with its image tool; the brief asks for a drawing, and this
// is honestly an illustration, not a photo passed off as a drawing.
//
// The program copies it to /output/entry.png, byte-identical on every
// run: no network, no clock, no randomness.
//
// Local check (outside the grader container):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const SRC = new URL('./entry.png', import.meta.url);
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Gate limits (RULES.txt): at most 1 MiB, at most 1024x1024 pixels.
const MAX_BYTES = 1024 * 1024;
const MAX_SIDE = 1024;

const bytes = readFileSync(SRC);
if (bytes.length < 1024) {
  throw new Error(`entry.png is only ${bytes.length} bytes — too small to be a real picture`);
}
if (bytes.length > MAX_BYTES) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the ${MAX_BYTES}-byte cap`);
}

// JPEG magic is FF D8 FF; PNG magic is the 8-byte PNG signature.
const isJpeg = bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng = bytes.length >= 24 && pngMagic.every((v, i) => bytes[i] === v);
if (!isJpeg && !isPng) {
  throw new Error('entry.png is neither a JPEG nor a PNG (checked its first bytes)');
}

// Pixel size from the PNG IHDR chunk or the JPEG frame header.
function pictureDims(buf: Buffer): { width: number; height: number } {
  if (isPng) {
    const w = ((buf[16]! << 24) | (buf[17]! << 16) | (buf[18]! << 8) | buf[19]!) >>> 0;
    const h = ((buf[20]! << 24) | (buf[21]! << 16) | (buf[22]! << 8) | buf[23]!) >>> 0;
    return { width: w, height: h };
  }
  let at = 2;
  while (at + 9 <= buf.length && buf[at] === 0xff) {
    const marker = buf[at + 1]!;
    if (marker === 0xff) {
      at += 1;
    } else if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      at += 2;
    } else if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { width: (buf[at + 7]! << 8) | buf[at + 8]!, height: (buf[at + 5]! << 8) | buf[at + 6]! };
    } else if (marker === 0xd9 || marker === 0xda) {
      break;
    } else {
      at += 2 + ((buf[at + 2]! << 8) | buf[at + 3]!);
    }
  }
  throw new Error('no JPEG frame header found in entry.png');
}

const dims = pictureDims(bytes);
if (dims.width < 1 || dims.height < 1 || dims.width > MAX_SIDE || dims.height > MAX_SIDE) {
  throw new Error(`entry.png is ${dims.width}x${dims.height}, outside the 1x1..${MAX_SIDE}x${MAX_SIDE} range`);
}

mkdirSync(OUT_DIR, { recursive: true });
const dest = join(OUT_DIR, 'entry.png');
copyFileSync(SRC, dest);

// The copy must be the same picture, byte for byte — a partial or
// altered copy is refused here instead of reaching the gate.
const copied = readFileSync(dest);
if (!copied.equals(bytes)) {
  throw new Error('copy differs from the source — refusing a corrupted entry.png');
}
console.log(`wrote ${dest} (${bytes.length} bytes, ${dims.width}x${dims.height})`);
