import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { VitePWA } from 'vite-plugin-pwa';

// npm run build        -> dist/ (multi-berkas, code-splitting, untuk GitHub Pages)
// npm run build:single -> dist-single/index.html (satu file, bisa diklik dua kali)
export default defineConfig(({ command, mode }) => ({
  base: command === 'serve' ? '/' : './',
  build: { outDir: mode === 'single' ? 'dist-single' : 'dist' },
  plugins: [
    react(),
    ...(mode === 'single' ? [viteSingleFile()] : []),
    VitePWA({
      registerType: 'autoUpdate', injectRegister: false,
      manifest: { name: 'TUNTAS', short_name: 'TUNTAS', description: 'Tata Kelola Sisa Pangan Terukur dan Sirkular', lang: 'id', theme_color: '#1D4ED8', background_color: '#EFF6FF', display: 'standalone', start_url: './', scope: './',
        icons: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }] },
      workbox: { globPatterns: ['**/*.{html,js,css,png,svg}'], maximumFileSizeToCacheInBytes: 6_000_000 },
    }),
  ],
  test: { environment: 'node' },
}));
