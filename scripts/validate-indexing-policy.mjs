import { readFile } from 'node:fs/promises';

const expected = process.argv[2];
if (!['noindex', 'indexable'].includes(expected)) throw new Error('Usage: node scripts/validate-indexing-policy.mjs <noindex|indexable>');

for (const file of ['dist/index.html', 'dist/es/index.html', 'dist/404.html', 'dist/services/index.html', 'dist/es/servicios/index.html']) {
  const html = await readFile(file, 'utf8');
  const hasNoindex = html.includes('name="robots" content="noindex');
  const mustRemainNoindex = file.endsWith('404.html') || file.includes('/services/index.html') || file.includes('/es/servicios/index.html');
  if (mustRemainNoindex ? !hasNoindex : expected === 'noindex' ? !hasNoindex : hasNoindex) {
    throw new Error(`Unexpected robots directive in ${file}`);
  }
}
console.log(`Indexing policy validated: ${expected}`);
