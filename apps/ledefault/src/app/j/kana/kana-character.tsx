import { useCallback, useLayoutEffect, useRef, useState, type SyntheticEvent } from 'react'
import { CharButton } from '../shared-components'

type KanaCharacterProps = Readonly<{
  addChar: (jp: string, lat: string) => void
  jp: string
  lat: string
}>

export default function KanaCharacter({ addChar, jp, lat }: KanaCharacterProps) {
  const [text, setText] = useState(jp)
  const buttonRef = useRef<HTMLButtonElement>(null)

  const click = useCallback(() => {
    addChar(jp, lat)
  }, [addChar, jp, lat])

  const renderLatChar = useCallback(() => {
    setText(lat)
  }, [lat])

  const renderJpChar = useCallback(
    (e: SyntheticEvent<HTMLButtonElement>) => {
      if (document.activeElement !== e.target) {
        setText(jp)
      }
    },
    [jp],
  )

  useLayoutEffect(() => {
    const { current: button } = buttonRef
    button
      ?.animate(
        [
          { transform: 'scale(1)', opacity: 1 },
          { transform: 'scale(0.5)', opacity: 0 },
        ],
        { duration: 125, easing: 'ease-in-out' },
      )
      .finished.then(() => setText(jp))
      .then(
        () =>
          button?.animate(
            [
              { transform: 'scale(0.5)', opacity: 0 },
              { transform: 'scale(1)', opacity: 1 },
            ],
            { duration: 125, easing: 'ease-in-out' },
          ).finished,
      )
      .catch(() => {})
  }, [jp])

  return (
    <CharButton
      ref={buttonRef}
      type="button"
      className="w-12 px-0"
      tab-index="1"
      onClick={click}
      onPointerEnter={renderLatChar}
      onPointerLeave={renderJpChar}
      onFocus={renderLatChar}
      onBlur={renderJpChar}
    >
      {text}
    </CharButton>
  )
}
