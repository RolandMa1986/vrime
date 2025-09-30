import { rmSync } from 'fs'
import fonts from '../fonts.json' assert { type: 'json' }

const rmOptions = { recursive: true, force: true }

if (process.env.LIBRESERVICE_CDN) {
  for (const { files } of fonts) {
    for (const file of files) {
      rmSync(`dist/${file}`, rmOptions)
    }
  }
}
