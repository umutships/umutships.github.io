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
if (!html.includes('<link rel="canonical" href="https://umutships.github.io/"')) fail('canonical URL is missing');
if (!html.includes('property="og:image"')) fail('Open Graph image metadata is missing');

const jsonLd = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
if (!jsonLd) fail('JSON-LD Person schema is missing');
try {
  JSON.parse(jsonLd);
} catch {
  fail('JSON-LD is not valid JSON');
}

for (const requiredFile of ['favicon.svg', 'og-image.png', 'robots.txt', 'sitemap.xml']) {
  if (!fs.existsSync(path.join(distDir, requiredFile))) fail(`dist/${requiredFile} is missing`);
}
const sitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
if (!sitemap.includes('<loc>https://umutships.github.io/</loc>')) fail('sitemap canonical URL is missing');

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
