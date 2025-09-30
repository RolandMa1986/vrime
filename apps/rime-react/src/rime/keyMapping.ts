import type { KeyboardEvent } from 'react'

export type FallbackAction =
  | { kind: 'insert'; text: string }
  | { kind: 'backspace' }
  | { kind: 'newline' }

export type KeyMapping = {
  rimeKey: string
  fallback: FallbackAction | null
}

const SPECIAL_KEY_MAP: Record<string, string> = {
  Escape: 'Escape',
  Backspace: 'BackSpace',
  Delete: 'Delete',
  Tab: 'Tab',
  Enter: 'Return',
  Home: 'Home',
  End: 'End',
  PageUp: 'Page_Up',
  PageDown: 'Page_Down',
  ArrowUp: 'Up',
  ArrowRight: 'Right',
  ArrowDown: 'Down',
  ArrowLeft: 'Left'
}

const VIRTUAL_KEY_MAP: Record<string, KeyMapping> = {
  '{bksp}': { rimeKey: '{BackSpace}', fallback: { kind: 'backspace' } },
  '{enter}': { rimeKey: '{Return}', fallback: { kind: 'newline' } },
  '{space}': { rimeKey: ' ', fallback: { kind: 'insert', text: ' ' } },
  '，': { rimeKey: '，', fallback: { kind: 'insert', text: '，' } },
  '。': { rimeKey: '。', fallback: { kind: 'insert', text: '。' } }
}

const IGNORED_VIRTUAL_KEYS = new Set(['{shift}', '{lock}', '{tab}'])

export function mapKeyboardEvent(event: KeyboardEvent): KeyMapping | null {
  if (event.ctrlKey || event.metaKey || event.altKey) {
    return null
  }

  const { key } = event

  if (key === 'Shift' || key === 'CapsLock') {
    return null
  }

  if (key.length === 1) {
    return {
      rimeKey: key,
      fallback: { kind: 'insert', text: key }
    }
  }

  if (key === ' ') {
    return {
      rimeKey: ' ',
      fallback: { kind: 'insert', text: ' ' }
    }
  }

  const special = SPECIAL_KEY_MAP[key]
  if (!special) {
    return null
  }

  const fallback: FallbackAction | null = key === 'Backspace'
    ? { kind: 'backspace' }
    : key === 'Enter'
      ? { kind: 'newline' }
      : null

  return {
    rimeKey: `{${special}}`,
    fallback
  }
}

export function mapVirtualKey(button: string): KeyMapping | null {
  if (IGNORED_VIRTUAL_KEYS.has(button)) {
    return null
  }

  const mapped = VIRTUAL_KEY_MAP[button]
  if (mapped) {
    return mapped
  }

  if (button.length === 1) {
    return {
      rimeKey: button,
      fallback: { kind: 'insert', text: button }
    }
  }

  return null
}
