import { LambdaWorker } from '@libreservice/my-worker'
import type { RimeResult } from './types/rime'

const worker = new LambdaWorker('./worker.js')

const setIMEInternal = worker.register('setIME') as (schemaId: string) => Promise<void>
const processInternal = worker.register('process') as (input: string) => Promise<RimeResult>
const setPageSizeInternal = worker.register('setPageSize') as (size: number) => Promise<void>
const selectCandidateInternal = worker.register('selectCandidateOnCurrentPage') as (index: number) => Promise<string>
const changePageInternal = worker.register('changePage') as (backward: boolean) => Promise<string>
const deployInternal = worker.register('deploy') as () => Promise<void>
const setOptionInternal = worker.register('setOption') as (option: string, value: boolean) => Promise<void>

export async function setSchema(schemaId: string) {
  await setIMEInternal(schemaId)
}

export async function processKey(input: string) {
  return processInternal(input)
}

export async function setPageSize(size: number) {
  await setPageSizeInternal(size)
}

export async function selectCandidate(index: number) {
  const payload = await selectCandidateInternal(index)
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
