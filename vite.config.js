import { defineConfig } from 'vite';

// GitHub Pages 项目站点地址：https://zideer.github.io/joye-k1s2/
export default defineConfig({
  base: '/joye-k1s2/',
  server: {
    port: 5175,
    open: false
  },
  preview: {
    port: 4175
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 900
  }
});
