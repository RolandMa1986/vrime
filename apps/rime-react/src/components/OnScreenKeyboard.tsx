import { useEffect, useMemo, useRef } from 'react'
import Keyboard from 'simple-keyboard'
import type { KeyboardOptions } from 'simple-keyboard'
import 'simple-keyboard/build/css/index.css'

const BASE_LAYOUT = {
  default: [
    '` 1 2 3 4 5 6 7 8 9 0 - = {bksp}',
    'q w e r t y u i o p [ ]',
    "a s d f g h j k l ; '",
    '{enter} z x c v b n m , . {space}'
  ]
}

type Props = {
  onKeyPress: (button: string) => void
}

export function OnScreenKeyboard({ onKeyPress }: Props) {
  const containerClass = useMemo(() => `simple-keyboard-instance-${Math.random().toString(36).slice(2)}`, [])
  const keyboardRef = useRef<Keyboard | null>(null)

  useEffect(() => {
    const options: KeyboardOptions = {
      layout: BASE_LAYOUT,
      onKeyPress: (button: string) => onKeyPress(button),
      theme: 'hg-theme-default simple-keyboard-main'
    }

    keyboardRef.current = new Keyboard(`.${containerClass}`, options)

    return () => {
      keyboardRef.current?.destroy()
      keyboardRef.current = null
    }
  }, [containerClass, onKeyPress])

  return <div className={`simple-keyboard ${containerClass}`} />
}
