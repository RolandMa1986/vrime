import { LambdaWorker, asyncFS } from '@libreservice/my-worker'

/**
 * Create a Rime client that talks to the Web Worker bundle.
 *
 * @param {string} [workerScript='./worker.js'] - URL of the worker script relative to the consuming app.
 */
export function createRimeClient(workerScript = './worker.js') {
  const worker = new LambdaWorker(workerScript)
  const FS = asyncFS(worker)

  const setIME = worker.register('setIME')
  const setOption = worker.register('setOption')
  const setPageSize = worker.register('setPageSize')
  const deploy = worker.register('deploy')
  const process = worker.register('process')
  const selectCandidateOnCurrentPage = worker.register('selectCandidateOnCurrentPage')
  const changePage = worker.register('changePage')
  const resetUserDirectory = worker.register('resetUserDirectory')

  return {
    worker,
    FS,
    setIME,
    setOption,
    setPageSize,
    deploy,
    process,
    selectCandidateOnCurrentPage,
    changePage,
    resetUserDirectory
  }
}

export default createRimeClient
