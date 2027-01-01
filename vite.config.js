import { defineConfig } from 'vite';
import { existsSync } from 'node:fs';
import { cp, mkdir } from 'node:fs/promises';

// The OpenAI Sites files are only needed when that hosting is set up.
const hasSitesHosting = existsSync('.openai/hosting.json');

// Plain scripts and script-referenced images are not bundled by Vite, so copy them as they are.
const copyStaticFiles = {
  name: 'copy-static-files',
  async writeBundle() {
    for (const file of ['routes.js', 'script.js', 'admin.js', 'customer.js', 'supabase-config.js', 'robots.txt', 'sitemap.xml']) {
      await cp(file, `dist/client/${file}`);
    }
    await cp('images', 'dist/client/images', { recursive: true });
    if (hasSitesHosting) {
      await mkdir('dist/server', { recursive: true });
      await cp('server/index.js', 'dist/server/index.js');
    }
  }
};

export default defineConfig(async () => ({
  plugins: [
    hasSitesHosting && (await import('@openai/sites-vite-plugin')).sites(),
    copyStaticFiles
  ],
  build: {
    outDir: 'dist/client',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: 'index.html',
        admin: 'admin.html',
        customer: 'customer.html'
      }
    }
  }
}));
