import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { CharButton, TextArea } from '../shared-components'
import KanaRows from './kana-rows'
import type { WanaKanaInputRef } from './wana-kana-input'
import WanaKanaInput from './wana-kana-input'

type KanaWriterProps = Readonly<{
  changePage: () => void
}>

export default function KanaWriter({ changePage }: KanaWriterProps) {
  const [latChars, setLatChars] = useState('')
  const [mode, setMode] = useState<'hira' | 'kata'>('hira')
  const wanaKanaRef = useRef<WanaKanaInputRef>(null)

  const onClear = useCallback(() => {
    wanaKanaRef.current?.clear()
    setLatChars('')
  }, [])

  const toggleMode = useCallback(() => {
    setMode((m) => (m === 'hira' ? 'kata' : 'hira'))
  }, [])

  const addChar = useCallback((jpChar: string, latChar: string) => {
    wanaKanaRef.current?.add(jpChar)
    setLatChars((l) => l + latChar)
  }, [])

  useLayoutEffect(() => {
    localStorage.setItem('j:kana:mode', mode)
  }, [mode])

  return (
    <>
      <KanaRows
        mode={mode}
        addChar={addChar}
      />
      <div className="flex flex-col gap-4">
        <div className="flex flex-row justify-center gap-3">
          <div>
            <CharButton
              variant="secondary"
              tabIndex={0}
              onClick={onClear}
            >
              clear
            </CharButton>
          </div>
          <div>
            <CharButton
              variant="secondary"
              tabIndex={0}
              onClick={toggleMode}
            >
              {mode === 'hira' ? 'あ' : 'ア'} ↔{mode === 'kata' ? 'あ' : 'ア'}
            </CharButton>
          </div>
          <div>
            <CharButton
              variant="secondary"
              tabIndex={0}
              onClick={changePage}
            >
              dict
            </CharButton>
          </div>
        </div>
        <div className="flex flex-row justify-center gap-3">
          <WanaKanaInput
            ref={wanaKanaRef}
            mode={mode}
            onLatinChars={setLatChars}
            toggleMode={toggleMode}
          />
          <TextArea
            id="romanji-result"
            className="min-h-48"
            cols={18}
            rows={8}
            readOnly
            autoComplete="off"
            value={latChars}
          />
        </div>
      </div>
    </>
  )
}
