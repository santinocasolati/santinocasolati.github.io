import { execFileSync, execSync } from 'node:child_process'
import { rmSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const index = resolve(root, '.git', 'deploy-index')
const git = (...args) =>
  execFileSync('git', [`--git-dir=${resolve(root, '.git')}`, `--work-tree=${resolve(root, 'dist')}`, ...args], {
    cwd: resolve(root, 'dist'),
    env: { ...process.env, GIT_INDEX_FILE: index },
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'inherit'],
  }).trim()

execSync('npm run build', { cwd: root, stdio: 'inherit' })
git('fetch', 'origin', 'main')
rmSync(index, { force: true })
git('add', '--all', '--force')
const commit = git('commit-tree', git('write-tree'), '-p', 'origin/main', '-m', 'Publish site')
git('push', 'origin', `${commit}:refs/heads/main`)
console.log(`Published ${commit.slice(0, 7)}`)
