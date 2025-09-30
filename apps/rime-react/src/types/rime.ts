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
