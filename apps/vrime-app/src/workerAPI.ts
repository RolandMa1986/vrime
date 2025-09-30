import { createRimeClient } from '@aibuild/rime-worker/client'

const {
  worker,
  FS,
  resetUserDirectory,
  setOption,
  setPageSize,
  deploy,
  process,
  selectCandidateOnCurrentPage,
  changePage,
  setIME
} = createRimeClient('./worker.js')

export {
  worker,
  FS,
  resetUserDirectory,
  setOption,
  setPageSize,
  deploy,
  process,
  selectCandidateOnCurrentPage,
  changePage,
  setIME
}
