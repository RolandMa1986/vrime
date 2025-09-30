import { existsSync, rmSync, readdirSync } from 'fs'
import { exit } from 'process'
import { rf, chdirWorkerRoot } from './util.js'
import targetFiles from '../data/target-files.json' assert { type: 'json' }

chdirWorkerRoot()

const imeDir = 'dist/ime'

if (process.env.LIBRESERVICE_CDN) {
  rmSync(imeDir, rf)
  exit(0)
}

if (!existsSync(imeDir)) {
  exit(0)
}

function keepPackage (dir: string, patterns: string[]) {
  for (const name of readdirSync(dir)) {
    const subDir = `${dir}/${name}`
    let keep = false
    const subPatterns: string[] = []
    for (const pattern of patterns) {
      const i = pattern.indexOf('/')
      const base = i >= 0 ? pattern.substring(0, i) : pattern
      if (name === base) {
        keep = true
        if (i >= 0) {
          subPatterns.push(pattern.substring(i + 1))
        }
      }
    }
    if (subPatterns.length) {
      keepPackage(subDir, subPatterns)
    } else if (!keep) {
      rmSync(subDir, rf)
    }
  }
}

keepPackage(imeDir, Object.keys(targetFiles))
