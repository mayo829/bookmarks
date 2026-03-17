import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './',
  optimizeDeps: {
    // Vite's pre-bundler breaks @xenova/transformers WASM loading — exclude it
    // so the package is loaded as-is via native ESM at runtime.
    exclude: ['@xenova/transformers'],
  },
  build: {
    chunkSizeWarningLimit: 1000,
  },
})
