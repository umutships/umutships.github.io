import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const htmlPath = path.join(distDir, 'index.html');
const fail = (message) => {
  console.error(`Build verification failed: ${message}`);
  process.exit(1);
};

if (!fs.existsSync(htmlPath)) fail('dist/index.html is missing');

const html = fs.readFileSync(htmlPath, 'utf8');
if (html.includes('/src/main.tsx')) fail('unbundled /src/main.tsx reference remains');

const jsRefs = [...html.matchAll(/(?:src|href)="([^"]+\.js(?:\?[^\"]*)?)"/g)].map((m) => m[1]);
const cssRefs = [...html.matchAll(/href="([^"]+\.css(?:\?[^\"]*)?)"/g)].map((m) => m[1]);
if (jsRefs.length === 0) fail('no JavaScript asset is referenced');
if (cssRefs.length === 0) fail('no CSS asset is referenced');

for (const ref of [...jsRefs, ...cssRefs]) {
  const assetPath = path.join(distDir, decodeURIComponent(ref.split(/[?#]/, 1)[0].replace(/^\//, '')));
  if (!assetPath.startsWith(`${distDir}${path.sep}`) || !fs.existsSync(assetPath) || !fs.statSync(assetPath).isFile()) {
    fail(`referenced asset does not exist: ${ref}`);
  }
}

console.log(`Build verification passed: ${jsRefs.length} JS and ${cssRefs.length} CSS asset(s) exist.`);
