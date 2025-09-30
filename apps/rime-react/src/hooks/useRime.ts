import { useCallback, useEffect, useRef, useState } from 'react'
import { changeCandidatePage, processKey, selectCandidate, setOption, setPageSize, setSchema } from '../rimeWorker'
import type { RimeResult } from '@aibuild/rime-worker/client'
import type { FallbackAction, KeyMapping } from '../rime/keyMapping'

export type CompositionState = {
  head: string
  body: string
  tail: string
  candidates: {
    text: string
    comment?: string
  }[]
  highlighted: number
  page: number
  isLastPage: boolean
  selectLabels: string[]
}

type UseRimeOptions = {
  initialSchema: string
  pageSize?: number
}

export function useRime(options: UseRimeOptions) {
  const { initialSchema, pageSize = 7 } = options
  const [schemaId, setSchemaId] = useState<string>(initialSchema)
  const [text, setText] = useState<string>('')
  const [composition, setComposition] = useState<CompositionState | null>(null)
  const [initializing, setInitializing] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [asciiMode, setAsciiMode] = useState<boolean>(false)
  const [simplified, setSimplified] = useState<boolean>(true)

  const pageSizeApplied = useRef(false)

  const applyFallback = useCallback((action: FallbackAction | null | undefined) => {
    if (!action) {
      return
    }
    setText((prev: string) => {
      switch (action.kind) {
        case 'insert':
          return prev + action.text
        case 'newline':
          return prev + '\n'
        case 'backspace':
          return prev.slice(0, -1)
        default:
          return prev
      }
    })
  }, [])

  const syncOptions = useCallback((updatedOptions?: string[]) => {
    if (!updatedOptions?.length) {
      return
    }
    for (const option of updatedOptions) {
      if (option === 'ascii_mode') {
        setAsciiMode(true)
      } else if (option === '!ascii_mode') {
        setAsciiMode(false)
      } else if (option === 'simplification') {
        setSimplified(true)
      } else if (option === '!simplification') {
        setSimplified(false)
      }
    }
  }, [])

  const handleResult = useCallback((result: RimeResult, fallback?: FallbackAction | null) => {
    syncOptions(result.updatedOptions)
    if (result.state === 0) {
      setText((prev: string) => prev + result.committed)
      setComposition(null)
      return
    }

    if (result.state === 1) {
      setComposition({
        head: result.head,
        body: result.body,
        tail: result.tail,
        candidates: result.candidates,
        highlighted: result.highlighted,
        page: result.page,
        isLastPage: result.isLastPage,
        selectLabels: result.selectLabels ?? []
      })
      if (result.committed) {
        setText((prev: string) => prev + result.committed)
      }
      return
    }

    if (result.state === 2) {
      setComposition(null)
      if (result.updatedSchema) {
        const [nextSchema] = result.updatedSchema.split('/')
        setSchemaId(nextSchema)
      }
      return
    }

    if (result.state === 3) {
      setComposition(null)
      applyFallback(fallback)
    }
  }, [applyFallback, syncOptions])

  useEffect(() => {
    let cancelled = false

    async function bootstrap() {
      setInitializing(true)
      setError(null)
      try {
        if (!pageSizeApplied.current) {
          await setPageSize(pageSize)
          pageSizeApplied.current = true
        }
        await setSchema(schemaId)
        if (!cancelled) {
          setComposition(null)
        }
      } catch (err) {
        if (!cancelled) {
          const message = err instanceof Error ? err.message : String(err)
          setError(message)
        }
      } finally {
        if (!cancelled) {
          setInitializing(false)
        }
      }
    }

    bootstrap()

    return () => {
      cancelled = true
    }
  }, [schemaId, pageSize])

  const sendKey = useCallback(async ({ rimeKey, fallback }: KeyMapping) => {
    setError(null)
    try {
      const result = await processKey(rimeKey)
      handleResult(result, fallback)
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      setError(message)
    }
  }, [handleResult])

  const chooseCandidate = useCallback(async (index: number) => {
    setError(null)
    try {
      const result = await selectCandidate(index)
      handleResult(result, null)
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      setError(message)
    }
  }, [handleResult])

  const goToPage = useCallback(async (backward: boolean) => {
    setError(null)
    try {
      const result = await changeCandidatePage(backward)
      handleResult(result, null)
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      setError(message)
    }
  }, [handleResult])

  const toggleAsciiMode = useCallback(async () => {
    setError(null)
    const next = !asciiMode
    try {
      await setOption('ascii_mode', next)
      setAsciiMode(next)
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      setError(message)
    }
  }, [asciiMode])

  const toggleSimplification = useCallback(async () => {
    setError(null)
    const next = !simplified
    try {
      await setOption('simplification', next)
      setSimplified(next)
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      setError(message)
    }
  }, [simplified])

  const clearText = useCallback(() => {
    setError(null)
    setText('')
    setComposition(null)
    void processKey('{Escape}').then((result) => {
      handleResult(result, null)
    }).catch((err) => {
      const message = err instanceof Error ? err.message : String(err)
      setError(message)
    })
  }, [handleResult])

  const updateSchema = useCallback((nextSchema: string) => {
    setSchemaId(nextSchema)
    setComposition(null)
  }, [])

  return {
    schemaId,
    setSchemaId: updateSchema,
    text,
    composition,
    initializing,
    error,
    sendKey,
    chooseCandidate,
    goToNextPage: () => goToPage(false),
    goToPreviousPage: () => goToPage(true),
    clearText,
    asciiMode,
    simplified,
    toggleAsciiMode,
    toggleSimplification
  }
}
