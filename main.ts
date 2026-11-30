// Copy the finished, validated image to the grader's output directory.
import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const source = join(dirname(fileURLToPath(import.meta.url)), 'entry.png');
const info = statSync(source);
const bytes = readFileSync(source);
const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

if (info.size > 1_048_576) {
  throw new Error(`entry.png is ${info.size} bytes; maximum is 1,048,576`);
}
if (
  bytes.length < 24 ||
  !bytes.subarray(0, 8).equals(signature) ||
  bytes.toString('ascii', 12, 16) !== 'IHDR'
) {
  throw new Error('entry.png must be a PNG with a readable IHDR');
}

const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png must be 1024x1024; found ${width}x${height}`);
}

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDirectory, { recursive: true });
copyFileSync(source, join(outputDirectory, 'entry.png'));
