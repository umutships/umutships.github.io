import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {fileURLToPath} from 'node:url';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {defineConfig} from 'vite';

export default defineConfig({
  // User site at umutships.github.io is served from the domain root.
  base: '/',
  plugins: [react(), tailwindcss(), {
    name: 'english-entrypoint',
    async closeBundle() {
      await mkdir('dist/en', {recursive: true});
      const html = await readFile('dist/index.html', 'utf8');
      // Fail the build loudly if a pattern stops matching (e.g. Vite changes its
      // HTML output), instead of silently shipping an English page with Turkish metadata.
      const swap = (source: string, pattern: string | RegExp, replacement: string): string => {
        const matches = typeof pattern === 'string' ? source.includes(pattern) : pattern.test(source);
        if (!matches) throw new Error(`english-entrypoint: pattern not found in dist/index.html: ${pattern}`);
        return source.replace(pattern, replacement);
      };
      let englishHtml = html;
      englishHtml = swap(englishHtml, '<html lang="tr"', '<html lang="en"');
      englishHtml = swap(englishHtml, '<link rel="canonical" href="https://umutships.github.io/"', '<link rel="canonical" href="https://umutships.github.io/en/"');
      englishHtml = swap(englishHtml, /<meta name="description" content="[^"]*" \/>/, '<meta name="description" content="Explore Umut Yavuz’s software projects, open source work, and interests in Linux and game development." />');
      englishHtml = swap(englishHtml, 'content="tr_TR"', 'content="en_US"');
      englishHtml = swap(englishHtml, 'property="og:url" content="https://umutships.github.io/"', 'property="og:url" content="https://umutships.github.io/en/"');
      await writeFile('dist/en/index.html', englishHtml);
    },
  }],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('.', import.meta.url)),
    },
  },
});
