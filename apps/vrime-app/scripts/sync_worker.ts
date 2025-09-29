import { cpSync, existsSync, rmSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const repoRoot = join(__dirname, '..', '..', '..')
const workerDist = join(repoRoot, 'packages/rime-worker/dist')
const publicDir = join(__dirname, '..', 'public')

if (!existsSync(workerDist)) {
  console.error('Worker bundle not found. Please build @aibuild/rime-worker first.')
  process.exit(1)
}

rmSync(join(publicDir, 'ime'), { recursive: true, force: true })
rmSync(join(publicDir, 'rime.data'), { force: true })
rmSync(join(publicDir, 'rime.js'), { force: true })
rmSync(join(publicDir, 'rime.wasm'), { force: true })
rmSync(join(publicDir, 'worker.js'), { force: true })
rmSync(join(publicDir, 'worker.js.map'), { force: true })

cpSync(workerDist, publicDir, { recursive: true })
