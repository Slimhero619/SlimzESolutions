import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

const DEFAULT_SITE_URL = 'https://www.slimzenterprise.com'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const siteUrl = (
    env.VITE_SITE_URL ||
    process.env.VITE_SITE_URL ||
    DEFAULT_SITE_URL
  ).replace(/\/+$/, '')

  return {
    appType: 'mpa',
    plugins: [
      react(),
      {
        name: 'inject-site-url',
        transformIndexHtml(html: string) {
          return html.replaceAll('%SITE_URL%', siteUrl)
        },
        closeBundle() {
          for (const file of ['robots.txt', 'sitemap.xml']) {
            const outPath = resolve(process.cwd(), 'dist', file)
            if (existsSync(outPath)) {
              const content = readFileSync(outPath, 'utf8')
              writeFileSync(outPath, content.replaceAll('%SITE_URL%', siteUrl), 'utf8')
            }
          }
        },
      },
    ],
    build: {
      rolldownOptions: {
        input: {
          home: fileURLToPath(new URL('./index.html', import.meta.url)),
          handover: fileURLToPath(new URL('./resources/power-automate-handover/index.html', import.meta.url)),
          demos: fileURLToPath(new URL('./demos/index.html', import.meta.url)),
        },
      },
    },
  }
})
