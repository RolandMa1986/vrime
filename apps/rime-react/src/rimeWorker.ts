import createRimeClient from '@aibuild/rime-worker/client'
import type { RimeResult } from '@aibuild/rime-worker/client'

const {
  setIME,
  process,
  setPageSize: setPageSizeInternal,
  selectCandidateOnCurrentPage,
  changePage: changePageInternal,
  deploy: deployInternal,
  setOption: setOptionInternal
} = createRimeClient('./worker.js')

export async function setSchema(schemaId: string) {
  await setIME(schemaId)
}

export async function processKey(input: string) {
  return process(input)
}

export async function setPageSize(size: number) {
  await setPageSizeInternal(size)
}

export async function selectCandidate(index: number) {
  const payload = await selectCandidateOnCurrentPage(index)
  return JSON.parse(payload) as RimeResult
}

export async function changeCandidatePage(backward: boolean) {
  const payload = await changePageInternal(backward)
  return JSON.parse(payload) as RimeResult
}

export async function deploy() {
  await deployInternal()
}

export async function setOption(option: string, value: boolean) {
  await setOptionInternal(option, value)
}
