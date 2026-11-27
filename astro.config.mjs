import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://gabrielaguiar.app',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
})
