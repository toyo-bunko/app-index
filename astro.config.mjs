import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

// Published at https://toyobunko-lab.jp/app/. The other applications live in
// sibling folders of the same directory, so every generated asset goes into
// `_index/` and never shares a name with them.
export default defineConfig({
  site: 'https://toyobunko-lab.jp',
  base: '/app',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', assets: '_index' },
  vite: { plugins: [tailwindcss()] },
})
