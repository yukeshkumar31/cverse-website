import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { parseSiteContent } from './src/content/load'
import raw from './content/site.content.json'

parseSiteContent(raw)

const csp =
  "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; frame-src 'self' blob:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'"

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'prod-csp',
      transformIndexHtml(html, ctx) {
        if (ctx.server) return html
        return html.replace(
          '</title>',
          `</title>\n    <meta http-equiv="Content-Security-Policy" content="${csp}" />`
        )
      },
    },
    {
      name: 'spa-github-pages-404',
      closeBundle() {
        const dist = resolve(__dirname, 'dist')
        copyFileSync(resolve(dist, 'index.html'), resolve(dist, '404.html'))
      },
    },
  ],
})
