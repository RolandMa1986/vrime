import { useCallback, useMemo, useRef } from 'react'
import type { ChangeEvent, KeyboardEvent as ReactKeyboardEvent } from 'react'
import { OnScreenKeyboard } from './components/OnScreenKeyboard'
import { useRime } from './hooks/useRime'
import { mapKeyboardEvent, mapVirtualKey } from './rime/keyMapping'
import { defaultSchemaId, schemaOptions } from './rime/schemas'
import type { SchemaOption } from './rime/schemas'
import './styles.css'

function formatSchemaLabel(option: SchemaOption) {
  return option.group ? `${option.group} · ${option.name}` : option.name
}

export default function App() {
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const {
    schemaId,
    setSchemaId,
    text,
    composition,
    initializing,
    error,
    sendKey,
    chooseCandidate,
    goToNextPage,
    goToPreviousPage,
    clearText,
    asciiMode,
    simplified,
    toggleAsciiMode,
    toggleSimplification
  } = useRime({ initialSchema: defaultSchemaId })

  const options = useMemo<SchemaOption[]>(() => schemaOptions.slice(), [])

  const handleKeyDown = useCallback((event: ReactKeyboardEvent<HTMLTextAreaElement>) => {
    const mapping = mapKeyboardEvent(event)
    if (!mapping) {
      return
    }
    event.preventDefault()
    void sendKey(mapping)
  }, [sendKey])

  const handleVirtualKey = useCallback((button: string) => {
    const mapping = mapVirtualKey(button)
    if (!mapping) {
      return
    }
    void sendKey(mapping)
    textareaRef.current?.focus()
  }, [sendKey])

  return (
    <div className="app">
      <header className="app__header">
        <h1>Rime React Demo</h1>
        <p>
          A minimal React 18 integration of <code>@aibuild/rime-worker</code> with{' '}
          <code>simple-keyboard</code>.
        </p>
      </header>

      <section className="app__controls">
        <label className="control">
          <span>Schema</span>
          <select
            value={schemaId}
            onChange={(event: ChangeEvent<HTMLSelectElement>) => setSchemaId(event.target.value)}
            disabled={initializing}
          >
            {options.map((option: SchemaOption) => (
              <option key={option.id} value={option.id}>
                {formatSchemaLabel(option)}
              </option>
            ))}
          </select>
        </label>
        <div className="app__switchers" role="group" aria-label="输入选项">
          <button
            type="button"
            className="switch-toggle"
            aria-pressed={asciiMode}
            onClick={toggleAsciiMode}
            disabled={initializing}
          >
            <span className={`switch-toggle__option${!asciiMode ? ' is-selected' : ''}`}>中</span>
            <span className="switch-toggle__divider">/</span>
            <span className={`switch-toggle__option${asciiMode ? ' is-selected' : ''}`}>英</span>
          </button>
          <button
            type="button"
            className="switch-toggle"
            aria-pressed={simplified}
            onClick={toggleSimplification}
            disabled={initializing}
          >
            <span className={`switch-toggle__option${simplified ? ' is-selected' : ''}`}>简</span>
            <span className="switch-toggle__divider">/</span>
            <span className={`switch-toggle__option${!simplified ? ' is-selected' : ''}`}>繁</span>
          </button>
        </div>
        <button type="button" className="button" onClick={clearText}>
          Clear text
        </button>
        {initializing && <span className="status">Loading schema…</span>}
        {error && <span className="status status--error">{error}</span>}
      </section>

      <section className="app__editor">
        <textarea
          ref={textareaRef}
          className="editor"
          value={text}
          onKeyDown={handleKeyDown}
          readOnly
          placeholder="Focus here and start typing."
        />
        {composition && (
          <div className="composition">
            <div className="composition__preview">
              <span className="composition__head">{composition.head}</span>
              <span className="composition__body">{composition.body}</span>
              <span className="composition__tail">{composition.tail}</span>
            </div>
            <div className="composition__candidates">
              {composition.candidates.map((candidate, index) => (
                <button
                  key={`${candidate.text}-${index}`}
                  type="button"
                  className={`candidate${index === composition.highlighted ? ' candidate--active' : ''}`}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    void chooseCandidate(index)
                    textareaRef.current?.focus()
                  }}
                >
                  <span className="candidate__label">
                    {composition.selectLabels[index] ?? index + 1}
                  </span>
                  <span className="candidate__text">{candidate.text}</span>
                  {candidate.comment && (
                    <span className="candidate__comment">{candidate.comment}</span>
                  )}
                </button>
              ))}
            </div>
            <div className="composition__actions">
              <button
                type="button"
                className="button"
                disabled={composition.page === 0}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  void goToPreviousPage()
                  textareaRef.current?.focus()
                }}
              >
                Previous
              </button>
              <span className="composition__page">
                Page {composition.page + 1}
              </span>
              <button
                type="button"
                className="button"
                disabled={composition.isLastPage}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  void goToNextPage()
                  textareaRef.current?.focus()
                }}
              >
                Next
              </button>
            </div>
          </div>
        )}
      </section>

      <section className="app__keyboard">
        <h2>On-screen keyboard</h2>
        <p>Tap keys below or use your hardware keyboard.</p>
        <OnScreenKeyboard onKeyPress={handleVirtualKey} />
      </section>
    </div>
  )
}
