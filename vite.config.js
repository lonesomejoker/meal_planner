import path from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

/**
 * Inlines the small built CSS bundle directly into index.html to eliminate
 * render-blocking stylesheet requests on mobile networks.
 */
function inlineBuiltCss() {
  return {
    name: 'inline-built-css',
    apply: 'build',
    enforce: 'post',
    transformIndexHtml(html, ctx) {
      if (!ctx.bundle) return html
      let updatedHtml = html
      for (const [fileName, chunk] of Object.entries(ctx.bundle)) {
        if (chunk.type === 'asset' && fileName.endsWith('.css')) {
          const escapedPath = fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
          const linkRegex = new RegExp(
            `<link\\s+[^>]*href=["'][^"']*${escapedPath}["'][^>]*>\\s*`,
            'i'
          )
          if (linkRegex.test(updatedHtml)) {
            const cssContent =
              typeof chunk.source === 'string'
                ? chunk.source
                : Buffer.from(chunk.source).toString('utf-8')
            updatedHtml = updatedHtml.replace(
              linkRegex,
              () => `<style>${cssContent}</style>\n    `
            )
            delete ctx.bundle[fileName]
          }
        }
      }
      return updatedHtml
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), inlineBuiltCss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
