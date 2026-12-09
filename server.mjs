import http from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { getStats } from './lib/fetchStats.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DIST = path.join(__dirname, 'dist')
const HOST = process.env.HOST || '127.0.0.1'
const PORT = Number(process.env.PORT || process.env.PASEO_PORT || 26441)

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
}

async function sendFile(res, filePath) {
  const info = await stat(filePath)
  const ext = path.extname(filePath).toLowerCase()
  res.writeHead(200, {
    'content-type': MIME[ext] || 'application/octet-stream',
    'content-length': info.size,
    'cache-control': ext === '.html' ? 'no-cache' : 'public, max-age=3600',
  })
  const buf = await readFile(filePath)
  res.end(buf)
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`)
    const pathname = decodeURIComponent(url.pathname)

    if (pathname === '/api/health') {
      res.writeHead(200, { 'content-type': 'application/json' })
      return res.end(JSON.stringify({ ok: true, port: PORT }))
    }

    if (pathname === '/api/stats') {
      const force = url.searchParams.get('refresh') === '1'
      const data = await getStats({ force })
      res.writeHead(200, {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': force ? 'no-store' : 'public, max-age=60, stale-while-revalidate=240',
        'access-control-allow-origin': '*',
      })
      return res.end(JSON.stringify(data))
    }

    if (!existsSync(DIST)) {
      res.writeHead(503, { 'content-type': 'text/plain' })
      return res.end('Build not found. Run `npm run build` first.')
    }

    const filePath = path.normalize(path.join(DIST, pathname))
    if (!filePath.startsWith(DIST)) {
      res.writeHead(403)
      return res.end('Forbidden')
    }
    if (existsSync(filePath) && (await stat(filePath)).isFile()) {
      return await sendFile(res, filePath)
    }
    // SPA fallback
    return await sendFile(res, path.join(DIST, 'index.html'))
  } catch (err) {
    res.writeHead(500, { 'content-type': 'application/json' })
    res.end(JSON.stringify({ error: String(err && err.message ? err.message : err) }))
  }
})

server.listen(PORT, HOST, () => {
  console.log(`Portfolio running at http://${HOST}:${PORT}`)
})
