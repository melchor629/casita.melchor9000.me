import CircularProgress from '@melchor629/ui/CircularProgress'
import { Suspense, use, useCallback, useLayoutEffect, useMemo, useRef } from 'react'
import type { KanjiEntry, VocabularyComponentProps } from '../jp-utils'
import { NaisTable } from '../shared-components'
import JapaneseWithRomaji from './japanese-with-romaji'

const svgCache = new Map<string, Promise<string>>()

const getSvgPromise = (key: string) =>
  fetch(`https://parsimonhi.github.io/animCJK/svgsJa/${key.charCodeAt(0)}.svg`, {
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
  }).then((res) => res.text())

const KanjiStrokeSvg = ({ isOpen, value }: Readonly<{ value: string; isOpen: boolean }>) => {
  const promise = useMemo(() => svgCache.getOrInsertComputed(value, getSvgPromise), [value])
  const svg = use(promise)
  const ref = useRef<HTMLDivElement>(null)

  const getStrokeAnimations = useCallback(
    () =>
      Iterator.from(
        ref.current?.querySelectorAll<SVGPathElement>('svg path[clip-path]') ?? [],
      ).flatMap((el) => el.getAnimations()),
    [],
  )

  const onRestartAnimation = useCallback(() => {
    const anims = getStrokeAnimations().toArray()
    for (const anim of anims.toReversed()) {
      if (anim.playState === 'running') {
        anim.pause()
      }

      console.log(anim.playState)
      anim.updatePlaybackRate(-5)
      anim.play()
    }

    Promise.all(anims.map((anim) => anim.finished))
      .then((anims) =>
        anims.forEach((anim) => {
          anim.updatePlaybackRate(1)
          anim.play()
        }),
      )
      .catch(() => {})
  }, [getStrokeAnimations])

  useLayoutEffect(() => {
    for (const anim of getStrokeAnimations()) {
      if (anim.playState === 'running') {
        anim.finish()
        anim.updatePlaybackRate(1)
      }

      if (isOpen) {
        anim.play()
      }
    }
  }, [isOpen, getStrokeAnimations])

  return (
    <div
      className="cursor-pointer"
      ref={ref}
      dangerouslySetInnerHTML={{ __html: svg }}
      title={`Draw stroke order of the kanji ${value} with animation`}
      onClick={onRestartAnimation}
      onKeyUp={useCallback(
        (e) => {
          if (e.code === 'Space' || e.code === 'Enter') {
            onRestartAnimation()
          }
        },
        [onRestartAnimation],
      )}
      aria-label={`Draw stroke order of the kanji ${value} with animation`}
      role="button"
      tabIndex={-1}
    />
  )
}

/**
 * Renders the readings of the kanji
 *
 * @param props Props
 * @returns Rendered html
 */
const KanjiReadings = ({
  isOpen,
  result: { kunyomi, onyomi, value },
}: VocabularyComponentProps<KanjiEntry> & { readonly isOpen: boolean }) => (
  <>
    <div className="mb-2 flex justify-center">
      <div className="size-20 rounded-md bg-white lg:size-32">
        <Suspense fallback={<CircularProgress />}>
          <KanjiStrokeSvg
            isOpen={isOpen}
            value={value}
          />
        </Suspense>
      </div>
    </div>
    <NaisTable>
      <tbody>
        <tr>
          <th className="w-20">on-yomi</th>
          <td>
            {useMemo(
              () => (
                <JapaneseWithRomaji value={onyomi} />
              ),
              [onyomi],
            )}
          </td>
        </tr>
        <tr>
          <th className="w-20">kun-yomi</th>
          <td>
            {useMemo(
              () => (
                <JapaneseWithRomaji value={kunyomi} />
              ),
              [kunyomi],
            )}
          </td>
        </tr>
      </tbody>
    </NaisTable>
  </>
)

export default KanjiReadings
