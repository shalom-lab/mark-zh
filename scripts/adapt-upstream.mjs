import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = process.argv[2];
if (!root) throw new Error('Usage: node scripts/adapt-upstream.mjs <upstream checkout>');

async function adaptfile(name, expected, replacement) {
  const path = join(root, name);
  const current = await readFile(path, 'utf8');
  const first = current.indexOf(expected);
  if (first < 0 || current.indexOf(expected, first + expected.length) >= 0) {
    throw new Error(`Upstream layout changed: review ${name} before deploying`);
  }
  await writeFile(path, current.replace(expected, replacement));
}

await adaptfile('src/main.tsx', "basename: '/markmuse'",
  "basename: '/mark-zh'");
await adaptfile('public/404.html', '/markmuse/index.html', '/mark-zh/');
