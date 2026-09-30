import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://gabrielaguiar.pages.dev',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
})
