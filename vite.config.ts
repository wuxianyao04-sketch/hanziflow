import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Use relative base so builds work cleanly on localhost, GitHub Pages subpath, or custom domains.
export default defineConfig({
  base: './',
  define: {
    __DATA_VERSION__: JSON.stringify(Date.now().toString(36)),
  },
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
