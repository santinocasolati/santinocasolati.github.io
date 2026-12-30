import { execSync } from 'node:child_process'
import { cpSync, existsSync, readFileSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const [source, only] = process.argv.slice(2)
if (!source) {
  console.error('Usage: npm run demos -- "<folder with the projects>" [slug]')
  process.exit(1)
}

const demos = JSON.parse(readFileSync(resolve(root, 'demos.json'), 'utf8'))
const selected = demos.filter(({ slug }) => !only || slug === only)
if (!selected.length) {
  console.error(`Unknown project "${only}". Known: ${demos.map(({ slug }) => slug).join(', ')}`)
  process.exit(1)
}

for (const { slug, folder, api } of selected) {
  const project = resolve(source, folder)
  const base = `/dev/${slug}/`
  if (!api) console.warn(`${slug}: no "api" in demos.json, the demo will only work with its API running locally.`)

  execSync('npm run build', {
    cwd: project,
    stdio: 'inherit',
    env: { ...process.env, BASE_PATH: base, ...(api && { VITE_API_URL: api }) },
  })

  const built = resolve(project, 'web', 'dist')
  if (!existsSync(resolve(built, 'index.html'))) throw new Error(`${slug}: ${built} has no index.html`)
  const paths = [...readFileSync(resolve(built, 'index.html'), 'utf8').matchAll(/(?:src|href)="(\/[^/"][^"]*)"/g)]
  if (!paths.length || paths.some(([, path]) => !path.startsWith(base))) {
    throw new Error(`${slug}: the build ignores BASE_PATH`)
  }
  const target = resolve(root, 'public', 'dev', slug)
  rmSync(target, { recursive: true, force: true })
  cpSync(built, target, { recursive: true })
  console.log(`${slug}: copied to public/dev/${slug}`)
}
