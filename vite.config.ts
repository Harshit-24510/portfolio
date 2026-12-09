import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: '127.0.0.1',
    port: 26426,
    strictPort: true,
    proxy: {
      '/api': 'http://127.0.0.1:26426',
    },
  },
  build: { target: 'esnext', chunkSizeWarningLimit: 1200 },
})
