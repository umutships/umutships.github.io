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
      const englishHtml = html
        .replace('<html lang="tr"', '<html lang="en"')
        .replace('https://umutships.github.io/" />\n    <title>', 'https://umutships.github.io/en" />\n    <title>')
        .replace(/<meta name="description" content="[^"]*" \/>/, '<meta name="description" content="Explore Umut Yavuz’s software projects, open source work, and interests in Linux and game development." />')
        .replace('content="tr_TR"', 'content="en_US"')
        .replace('content="https://umutships.github.io/"', 'content="https://umutships.github.io/en"');
      await writeFile('dist/en/index.html', englishHtml);
    },
  }],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('.', import.meta.url)),
    },
  },
});
