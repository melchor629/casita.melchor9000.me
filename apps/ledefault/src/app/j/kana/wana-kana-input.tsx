import {
  useCallback,
  useImperativeHandle,
  useLayoutEffect,
  useState,
  type KeyboardEvent,
  type Ref,
} from 'react'
import * as wanakana from 'wanakana'
import { toRomaji } from '../jp-utils'
import { TextArea } from '../shared-components'

export type WanaKanaInputRef = Readonly<{ clear: () => void; add: (jpChar: string) => void }>

type WanaKanaInputProps = Readonly<{
  mode: 'hira' | 'kata'
  onLatinChars: (value: string) => void
  ref: Ref<WanaKanaInputRef>
  toggleMode: () => void
}>

export default function WanaKanaInput({ mode, onLatinChars, ref, toggleMode }: WanaKanaInputProps) {
  const [textArea, setTextArea] = useState<HTMLTextAreaElement | null>(null)

  const onKanaInputChange = useCallback(() => {
    const value = textArea?.value
    const latChars = toRomaji(value ?? '')
    onLatinChars(latChars)
  }, [onLatinChars, textArea])

  useImperativeHandle(
    ref,
    () =>
      Object.freeze({
        clear() {
          textArea!.value = ''
        },
        add(jpChar: string) {
          const [start, end] = [textArea!.selectionStart, textArea!.selectionEnd]
          textArea!.setRangeText(jpChar, start, end, 'end')
        },
      } satisfies WanaKanaInputRef),
    [textArea],
  )

  useLayoutEffect(() => {
    if (textArea == null) {
      return
    }

    if (textArea.hasAttribute('data-wanakana-id')) {
      wanakana.unbind(textArea)
    }
    wanakana.bind(textArea, { IMEMode: mode === 'hira' ? 'toHiragana' : 'toKatakana' })
    textArea.removeEventListener('input', onKanaInputChange, false)
    textArea.removeEventListener('change', onKanaInputChange, false)
    textArea.addEventListener('input', onKanaInputChange, false)
    textArea.addEventListener('change', onKanaInputChange, false)
  }, [mode, onKanaInputChange, textArea])

  return (
    <TextArea
      ref={setTextArea}
      id="jp-writer"
      className="min-h-48"
      cols={18}
      rows={8}
      onKeyUp={useCallback(
        (e: KeyboardEvent<HTMLTextAreaElement>) => {
          if ((e.ctrlKey || e.metaKey) && e.code === 'Space') {
            toggleMode()
          }
        },
        [toggleMode],
      )}
    />
  )
}
