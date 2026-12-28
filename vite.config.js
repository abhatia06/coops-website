import { copyFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const projectRoot = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'copy-github-pages-cname',
      closeBundle() {
        copyFileSync(resolve(projectRoot, 'CNAME'), resolve(projectRoot, 'dist', 'CNAME'));
      },
    },
  ],
  base: './',
  publicDir: 'images',
});