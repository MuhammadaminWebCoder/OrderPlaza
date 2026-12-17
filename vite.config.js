import { copyFileSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './': the built site works from any folder or sub-path (GitHub Pages, a plain server, a zip).
// Built code goes to dist/static so it never mixes with the renders, videos and models in public/assets.
// Port: 8765, or whatever PORT says when that one is taken.
const port = Number(process.env.PORT) || 8765;

// The Blender model (blender/3d) is a second page. Its models and sky are loaded by name at run time, so the build
// does not see them: they are copied next to the page as they are.
const real3d = {
  name: 'real3d-files',
  apply: 'build',
  writeBundle({ dir }) {
    const from = resolve('blender/3d'), to = resolve(dir, 'blender/3d');
    mkdirSync(to, { recursive: true });
    for (const f of readdirSync(from)) if (/\.(glb|hdr)$/.test(f)) copyFileSync(resolve(from, f), resolve(to, f));
  },
};

// their sizes, for the page's loading bar
const real3dSizes = Object.fromEntries(['scene.glb', 'interiors.glb'].map(f => [f, statSync(resolve('blender/3d', f)).size]));

export default defineConfig({
  base: './',
  plugins: [react(), real3d],
  define: { __REAL3D_SIZES__: JSON.stringify(real3dSizes) },
  server: { port },
  preview: { port },
  build: {
    assetsDir: 'static',
    target: 'es2020',
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      input: { index: resolve('index.html'), real3d: resolve('blender/3d/index.html') },
      output: {
        // three.js in its own long-cached chunk; it is only fetched when the 3D maket comes into view. The add-ons
        // that only the Blender page uses stay with that page
        manualChunks: id => (/node_modules[\\/]three[\\/]build/.test(id) ? 'three' : undefined),
      },
    },
  },
});
