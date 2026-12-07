import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'public', 'data');
const STROKE_SRC = path.join(ROOT, 'node_modules', 'hanzi-writer-data');
const STROKE_OUT = path.join(ROOT, 'public', 'hanzi-writer-data');

fs.mkdirSync(STROKE_OUT, { recursive: true });

const indexPath = path.join(DATA_DIR, 'search-index.json');
if (!fs.existsSync(indexPath)) {
  console.warn('search-index.json not found; skipping stroke copy.');
  process.exit(0);
}

const searchIndex = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
let copied = 0;
let missing = 0;

for (const row of searchIndex) {
  const ch = row[0];
  const src = path.join(STROKE_SRC, `${ch}.json`);
  const dst = path.join(STROKE_OUT, `${ch}.json`);
  if (fs.existsSync(src)) {
    if (!fs.existsSync(dst)) {
      fs.copyFileSync(src, dst);
    }
    copied += 1;
  } else {
    missing += 1;
  }
}

console.log(`Stroke bundler ready: ${copied} local stroke files available (${missing} missing).`);
