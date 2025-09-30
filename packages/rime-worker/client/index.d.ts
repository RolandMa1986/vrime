import type { LambdaWorker } from '@libreservice/my-worker'
import type { ASYNC_FS } from '@libreservice/wasm-code'

export type RimeCandidate = {
  text: string
  comment?: string
}

export type RimeCommitted = {
  state: 0
  committed: string
  updatedOptions?: string[]
}

export type RimeAccepted = {
  state: 1
  committed?: string
  head: string
  body: string
  tail: string
  page: number
  isLastPage: boolean
  highlighted: number
  selectLabels?: string[]
  candidates: RimeCandidate[]
  updatedOptions?: string[]
}

export type RimeRejected = {
  state: 2
  updatedSchema?: string
  updatedOptions?: string[]
}

export type RimeUnhandled = {
  state: 3
  updatedOptions?: string[]
}

export type RimeResult = RimeCommitted | RimeAccepted | RimeRejected | RimeUnhandled

export type AsyncFileSystem = ASYNC_FS

export interface RimeClient {
  worker: LambdaWorker
  FS: AsyncFileSystem
  setIME(ime: string): Promise<void>
  setOption(option: string, value: boolean): Promise<void>
  setPageSize(size: number): Promise<void>
  deploy(): Promise<void>
  process(input: string): Promise<RimeResult>
  selectCandidateOnCurrentPage(index: number): Promise<string>
  changePage(backward: boolean): Promise<string>
  resetUserDirectory(): Promise<void>
}

export declare function createRimeClient(workerScript?: string): RimeClient

export default createRimeClient
