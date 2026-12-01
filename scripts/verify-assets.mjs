import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { ARTWORK } from '../src/content/locations.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let count = 0;

function readWebpDimensions(buffer) {
  if (buffer.length < 30) throw new Error('WebP header is too short');
  if (buffer.toString('ascii', 0, 4) !== 'RIFF') {
    throw new Error('Missing RIFF header');
  }
  if (buffer.toString('ascii', 8, 12) !== 'WEBP') {
    throw new Error('Missing WEBP signature');
  }

  const chunk = buffer.toString('ascii', 12, 16);
  if (chunk === 'VP8X') {
    return {
      width: 1 + buffer.readUIntLE(24, 3),
      height: 1 + buffer.readUIntLE(27, 3),
    };
  }
  if (chunk === 'VP8 ') {
    return {
      width: buffer.readUInt16LE(26) & 0x3fff,
      height: buffer.readUInt16LE(28) & 0x3fff,
    };
  }
  if (chunk === 'VP8L') {
    const bits = buffer.readUInt32LE(21);
    return {
      width: (bits & 0x3fff) + 1,
      height: ((bits >> 14) & 0x3fff) + 1,
    };
  }

  throw new Error(`Unsupported WebP chunk "${chunk}"`);
}

for (const [name, publicPath] of Object.entries(ARTWORK)) {
  const filePath = path.join(root, 'public', publicPath.replace(/^\/+/, ''));
  const info = await stat(filePath).catch(() => null);
  if (!info?.isFile()) {
    throw new Error(`Missing artwork "${name}": ${filePath}`);
  }
  if (info.size < 1000) {
    throw new Error(`Artwork "${name}" is unexpectedly small: ${info.size} bytes`);
  }

  const header = await readFile(filePath);
  const { width, height } = readWebpDimensions(header);
  if (width < 1000 || height < 700) {
    throw new Error(`Artwork "${name}" dimensions are too small: ${width}x${height}`);
  }
  count += 1;
  console.log(`ok ${name.padEnd(20)} ${width}x${height} ${(info.size / 1024).toFixed(0)} KiB`);
}

console.log(`\nVerified ${count}/${Object.keys(ARTWORK).length} WebP artwork files.`);
