import { access, cp, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const repoRoot = fileURLToPath(new URL('../', import.meta.url));
const distPath = path.join(repoRoot, 'dist');
const builtIndex = path.join(distPath, 'index.html');

try {
  await access(builtIndex);
} catch {
  console.error('Build output was not found. Run npm run build first.');
  process.exit(1);
}

// Refresh only generated root-publish files; source code remains untouched.
await rm(path.join(repoRoot, 'assets'), { recursive: true, force: true });
await rm(path.join(repoRoot, 'index.html'), { force: true });
await cp(distPath, repoRoot, { recursive: true, force: true });
await writeFile(path.join(repoRoot, '.nojekyll'), '');

console.log('Built site copied to the repository root for GitHub Pages.');
