import { memo } from 'react'
import { hiraganaCharRows, katakanaCharRows } from '../jp-utils'
import KanaCharacter from './kana-character'

type KanaRowProps = Readonly<{
  addChar: (jpChar: string, latChar: string) => void
  row: ReadonlyArray<readonly [jp: string, lat: string]>
}>

/**
 * Renders a row of kata characters
 */
function KanaRow({ addChar, row }: KanaRowProps) {
  return (
    <div className="flex flex-row justify-center gap-2">
      {row.map(([jp, lat]) => (
        <KanaCharacter
          key={lat}
          addChar={addChar}
          jp={jp}
          lat={lat}
        />
      ))}
    </div>
  )
}

type KanaRowsProps = Readonly<{
  addChar: (jpChar: string, latChar: string) => void
  mode: 'kata' | 'hira'
}>

/**
 * Renders the kata rows.
 *
 * @param props
 */
const KanaRows = memo(function KanaRows({ addChar, mode }: KanaRowsProps) {
  const charRows = mode === 'hira' ? hiraganaCharRows : katakanaCharRows
  return (
    <div className="flex flex-col flex-wrap gap-2 md:max-h-screen">
      {charRows.map((row, i) => (
        <KanaRow
          key={row.length ? row[0][1] : `space-${charRows[i - 1][0][1]}`}
          addChar={addChar}
          row={row}
        />
      ))}
    </div>
  )
})

export default KanaRows
