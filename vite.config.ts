import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function liveStatsDevApi(): Plugin {
  return {
    name: 'live-stats-dev-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const rawUrl = req.url || '/'
        if (rawUrl.startsWith('/api/health')) {
          res.statusCode = 200
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: true, dev: true }))
          return
        }
        if (rawUrl.startsWith('/api/stats')) {
          try {
            // @ts-expect-error plain ESM module
            const { getStats } = await import('./lib/fetchStats.mjs')
            const force = rawUrl.includes('refresh=1')
            const data = await getStats({ force })
            res.statusCode = 200
            res.setHeader('Content-Type', 'application/json; charset=utf-8')
            res.end(JSON.stringify(data))
          } catch (err) {
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: String(err) }))
          }
          return
        }
        next()
      })
    },
  }
}

const port = Number(process.env.PORT || process.env.PASEO_PORT || 5173)

export default defineConfig({
  plugins: [react(), tailwindcss(), liveStatsDevApi()],
  server: {
    host: '127.0.0.1',
    port,
  },
  build: { target: 'esnext', chunkSizeWarningLimit: 1200 },
})
