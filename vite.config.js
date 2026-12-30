import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { meta } from './src/content/meta.js'

// GitHub Pages can't rewrite URLs, so every route needs its own index.html
function staticRoutes() {
  let outDir
  return {
    name: 'static-routes',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const template = readFileSync(resolve(outDir, 'index.html'), 'utf8')
      const render = (profile) => {
        const title = meta[profile].title.en
        const description = meta[profile].description.en
        return template
          .replace('data-profile="home"', `data-profile="${profile}"`)
          .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
          .replace('name="description" content=""', `name="description" content="${description}"`)
          .replace('property="og:title" content=""', `property="og:title" content="${title}"`)
          .replace('property="og:description" content=""', `property="og:description" content="${description}"`)
      }
      for (const profile of ['dev', 'game']) {
        mkdirSync(resolve(outDir, profile), { recursive: true })
        writeFileSync(resolve(outDir, profile, 'index.html'), render(profile))
      }
      writeFileSync(resolve(outDir, 'index.html'), render('home'))
      writeFileSync(resolve(outDir, '404.html'), render('home'))
    },
  }
}

function demoPages() {
  return {
    name: 'demo-pages',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const [path, query] = req.url.split('?')
        const slug = path.match(/^\/dev\/([\w-]+)(\/?)$/)
        if (!slug) return next()
        const file = resolve(server.config.publicDir, 'dev', slug[1], 'index.html')
        if (!existsSync(file)) return next()
        if (!slug[2]) {
          res.writeHead(302, { location: `${path}/${query ? `?${query}` : ''}` })
          return res.end()
        }
        res.setHeader('content-type', 'text/html; charset=utf-8')
        res.end(readFileSync(file))
      })
    },
  }
}

export default defineConfig({
  base: `${process.env.BASE_PATH ?? ''}/`,
  plugins: [vue(), tailwindcss(), staticRoutes(), demoPages()],
})
