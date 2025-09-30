import { cpSync, existsSync, rmSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const repoRoot = join(__dirname, '..', '..', '..')
const workerDist = join(repoRoot, 'packages', 'rime-worker', 'dist')
const publicDir = join(__dirname, '..', 'public')

if (!existsSync(workerDist)) {
  console.error('Worker bundle not found. Please build @aibuild/rime-worker first (pnpm --filter @aibuild/rime-worker run build).')
  process.exit(1)
}

for (const name of ['ime', 'rime.data', 'rime.js', 'rime.wasm', 'worker.js', 'worker.js.map']) {
  rmSync(join(publicDir, name), { recursive: true, force: true })
}

cpSync(workerDist, publicDir, { recursive: true })

console.log('Synced Rime worker bundle to public/.')
