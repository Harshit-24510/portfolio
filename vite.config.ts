import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { getStats } from './server/stats.mjs'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'portfolio-stats-dev',
      configureServer(server) {
        server.middlewares.use('/api/stats', async (_req, res, next) => {
          try {
            res.setHeader('Content-Type', 'application/json')
            res.setHeader('Cache-Control', 'no-store')
            res.end(JSON.stringify(await getStats()))
          } catch (err) {
            next(err)
          }
        })
      },
    },
  ],
  server: { host: '127.0.0.1', port: Number(process.env.PORT || 5173), strictPort: true },
  build: { target: 'esnext', chunkSizeWarningLimit: 1200 },
})
