import fs from 'node:fs'
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

function contentBlogPlugin(): Plugin {
  return {
    name: 'galaxy-content-blog',
    configureServer(server) {
      server.middlewares.use('/content/blog', (req, res, next) => {
        const reqPath = (req.url || '').split('?')[0].replace(/^\/+/, '')
        if (!reqPath || !reqPath.endsWith('.mdx') || reqPath.includes('..')) {
          return next()
        }
        const filePath = path.join(process.cwd(), 'content', 'blog', reqPath)
        if (!fs.existsSync(filePath)) {
          res.statusCode = 404
          res.end('Not found')
          return
        }
        res.setHeader('Content-Type', 'text/markdown; charset=utf-8')
        res.end(fs.readFileSync(filePath, 'utf8'))
      })
    },
    closeBundle() {
      const srcDir = path.join(process.cwd(), 'content', 'blog')
      const outDir = path.join(process.cwd(), 'dist', 'content', 'blog')
      if (!fs.existsSync(srcDir)) return
      fs.mkdirSync(outDir, { recursive: true })
      fs.cpSync(srcDir, outDir, { recursive: true })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), contentBlogPlugin()],
})
