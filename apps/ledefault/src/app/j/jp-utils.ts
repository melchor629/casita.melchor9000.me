import * as wanakana from 'wanakana'

const kana: [hiragana: string, latin: string, katakana: string][][] = [
  [
    ['あ', 'a', 'ア'],
    ['い', 'i', 'イ'],
    ['う', 'u', 'ウ'],
    ['え', 'e', 'エ'],
    ['お', 'o', 'オ'],
  ],
  [],
  [
    ['か', 'ka', 'カ'],
    ['き', 'ki', 'キ'],
    ['く', 'ku', 'ク'],
    ['け', 'ke', 'ケ'],
    ['こ', 'ko', 'コ'],
  ],
  [
    ['が', 'ga', 'ガ'],
    ['ぎ', 'gi', 'ギ'],
    ['ぐ', 'gu', 'グ'],
    ['げ', 'ge', 'ゲ'],
    ['ご', 'go', 'ゴ'],
  ],
  [],
  [
    ['さ', 'sa', 'サ'],
    ['し', 'shi', 'シ'],
    ['す', 'su', 'ス'],
    ['せ', 'se', 'セ'],
    ['そ', 'so', 'ソ'],
  ],
  [
    ['ざ', 'za', 'ザ'],
    ['じ', 'ji', 'ジ'],
    ['ず', 'zu', 'ズ'],
    ['ぜ', 'ze', 'ゼ'],
    ['ぞ', 'zo', 'ゾ'],
  ],
  [],
  [
    ['た', 'ta', 'タ'],
    ['ち', 'chi', 'チ'],
    ['つ', 'tsu', 'ツ'],
    ['て', 'te', 'テ'],
    ['と', 'to', 'ト'],
  ],
  [
    ['だ', 'da', 'ダ'],
    ['ぢ', 'ji', 'ヂ'],
    ['づ', 'zu', 'ヅ'],
    ['で', 'de', 'デ'],
    ['ど', 'do', 'ド'],
  ],
  [],
  [
    ['な', 'na', 'ナ'],
    ['に', 'ni', 'ニ'],
    ['ぬ', 'nu', 'ヌ'],
    ['ね', 'ne', 'ネ'],
    ['の', 'no', 'ノ'],
  ],
  [],
  [
    ['は', 'ha', 'ハ'],
    ['ひ', 'hi', 'ヒ'],
    ['ふ', 'fu', 'フ'],
    ['へ', 'he', 'ヘ'],
    ['ほ', 'ho', 'ホ'],
  ],
  [
    ['ば', 'ba', 'バ'],
    ['び', 'bi', 'ビ'],
    ['ぶ', 'bu', 'ブ'],
    ['べ', 'be', 'ベ'],
    ['ぼ', 'bo', 'ボ'],
  ],
  [
    ['ぱ', 'pa', 'パ'],
    ['ぴ', 'pi', 'ピ'],
    ['ぷ', 'pu', 'プ'],
    ['ぺ', 'pe', 'ペ'],
    ['ぽ', 'po', 'ポ'],
  ],
  [],
  [
    ['ま', 'ma', 'マ'],
    ['み', 'mi', 'ミ'],
    ['む', 'mu', 'ム'],
    ['め', 'me', 'メ'],
    ['も', 'mo', 'モ'],
  ],
  [],
  [
    ['や', 'ya', 'ヤ'],
    ['ゆ', 'yu', 'ユ'],
    ['よ', 'yo', 'ヨ'],
  ],
  [],
  [
    ['ら', 'ra', 'ラ'],
    ['り', 'ri', 'リ'],
    ['る', 'ru', 'ル'],
    ['れ', 're', 'レ'],
    ['ろ', 'ro', 'ロ'],
  ],
  [],
  [
    ['わ', 'wa', 'ワ'],
    ['を', '(w)o', 'ヲ'],
    ['ん', 'n', 'ン'],
    ['ゔ', 'vu', 'ヴ'],
  ],
]

const kanaSpecials = {
  ySeriesSpecialKanas: {
    ji: ['じ', 'ジ'],
    fu: ['ふ', 'フ'],
    shi: ['し', 'シ'],
    chi: ['ち', 'チ'],
    tsu: ['つ', 'ツ'],
    vu: ['ゔ', 'ヴ'],
  },
  ySeries: {
    ya: ['ゃ', 'ャ'],
    yu: ['ゅ', 'ュ'],
    yo: ['ょ', 'ョ'],
  },
  tsu: ['っ', 'ッ'],
  vocals: {
    a: ['ぁ', 'ァ'],
    i: ['ぃ', 'ィ'],
    e: ['ぇ', 'ェ'],
    o: ['ぉ', 'ォ'],
  },
}

type CharRows = Readonly<{ jp: string; l: string; k: string }>[][]
const hiraganaCharRows: CharRows = [
  ...kana.map((serie) => serie.map(([h, l]) => ({ jp: h, l, k: l }))),
  [],
  [
    ...Object.entries(kanaSpecials.ySeries).map(([lat, [h]]) => ({
      jp: h,
      l: lat,
      k: `small:${lat}`,
    })),
    { jp: kanaSpecials.tsu[0], l: 'x2', k: 'x2' },
  ],
]
const katakanaCharRows: CharRows = [
  ...kana.map((serie) =>
    serie.filter((r) => r.length === 3).map(([, l, k]) => ({ jp: k, l, k: l })),
  ),
  [],
  [
    ...Object.entries(kanaSpecials.ySeries).map(([lat, [, k]]) => ({
      jp: k,
      l: lat,
      k: `small:${lat}`,
    })),
    { jp: kanaSpecials.tsu[1], l: 'x2', k: 'x2' },
  ],
]

/**
 * Converts kana to romaji
 */
function toRomaji(value: string): string {
  return wanakana.toRomaji(value)
}

export { toRomaji, hiraganaCharRows, katakanaCharRows }

type Mutable<T> = T extends object
  ? { -readonly [K in keyof T]: Mutable<T[K]> }
  : T extends ReadonlyArray<infer TT>
    ? Array<Mutable<TT>>
    : T

type DictEntryRef = Readonly<{ type: 'basic' | 'intermediate'; chapter: number; word: string }>
type UrlEntryRef = Readonly<{ type: 'url'; url: string | URL; name: string }>
export type EntryRef = DictEntryRef | UrlEntryRef

export type BaseDictionaryEntry<TType extends string = string> = Readonly<{
  type: TType
  chapter: number
  level: 'basic' | 'intermediate'
  value: string
  meaning: string
  details?: string
  refs?: ReadonlyArray<EntryRef>
}>

export type WordDictionaryEntry<TType extends string = string> = BaseDictionaryEntry<TType>
  & Readonly<{
    pronuntiation?: string
  }>

export type NounDictionaryEntry = WordDictionaryEntry<'noun' | 'interjection' | 'adverb'>
export type MarkerDictionaryEntry = BaseDictionaryEntry<'marker'>
export type ParticleDictionaryEntry = BaseDictionaryEntry<'particle'>
  & Readonly<{
    pronuntiation?: string
  }>
export type PhraseDictionaryEntry = BaseDictionaryEntry<'phrase'>
export type InterrogativeDictionaryEntry = WordDictionaryEntry<'interrogative'>
export type NaAdjectiveDictionaryEntry = WordDictionaryEntry<'na-adj'>
export type NoAdjectiveDictionaryEntry = WordDictionaryEntry<'no-adj'>

export type BasicVerbDictionaryEntry = WordDictionaryEntry<'verb'>
  & Readonly<{
    forms: Readonly<{
      present: {
        readonly positive: string
        readonly negative: string
      }
      past: {
        readonly positive: string
        readonly negative: string
      }
      te?: string
      mashou: string
      tai: string
    }>
  }>

export type AdjectiveDictionaryEntry = WordDictionaryEntry<'adjective'>
  & Readonly<{
    forms: Readonly<{
      present: {
        readonly positive: string
        readonly negative: string
      }
      past: {
        readonly positive: string
        readonly negative: string
      }
      te: string
      garu: string
    }>
  }>

export type DemonstrativeDictionaryEntry = WordDictionaryEntry<'demonstrative'>
  & Readonly<{
    actsAs: 'noun' | 'adjective' | 'adverb'
    forms: Readonly<{
      k: readonly [jp: string, sp: string]
      s: readonly [jp: string, sp: string]
      a: readonly [jp: string, sp: string]
      d: readonly [jp: string, sp: string]
    }>
  }>

export type InformalVerbDictionaryEntry = WordDictionaryEntry<
  'ichidan-verb' | 'godan-verb' | 'irregular-verb'
>
  & Readonly<{
    forms: Readonly<{
      present: {
        readonly positive: string
        readonly negative: string
      }
      past: {
        readonly positive: string
        readonly negative: string
      }
      te: {
        readonly positive: string
        readonly negative: string
      }
      letsDo: string
      wantTo: string
      formal: Omit<BasicVerbDictionaryEntry['forms'], 'te' | 'tai'>
    }>
    mode?: 'transitive' | 'intransitive'
  }>

export type KanjiEntry = BaseDictionaryEntry<'kanji'>
  & Readonly<{
    onyomi: string
    kunyomi: string
  }>

export type DictionaryEntry =
  | NounDictionaryEntry
  | MarkerDictionaryEntry
  | ParticleDictionaryEntry
  | PhraseDictionaryEntry
  | InterrogativeDictionaryEntry
  | NaAdjectiveDictionaryEntry
  | NoAdjectiveDictionaryEntry
  | BasicVerbDictionaryEntry
  | AdjectiveDictionaryEntry
  | DemonstrativeDictionaryEntry
  | InformalVerbDictionaryEntry
  | KanjiEntry

export type MutDictionaryEntry = Mutable<DictionaryEntry>

export type VocabularyComponentProps<T extends DictionaryEntry = DictionaryEntry> = {
  readonly result: T
}

type Yamlify<T extends Record<string, unknown>> = Omit<T, 'level' | 'chapter' | 'forms'>
  & (T extends { forms: infer F }
    ? {
        forms?: Partial<
          F extends { formal: Record<string, unknown> }
            ? Omit<F, 'formal'> & { formal: string | F['formal'] }
            : F
        >
      }
    : Record<string, never>)
export type IntermediateDictionaryEntry =
  | Yamlify<NounDictionaryEntry>
  | Yamlify<MarkerDictionaryEntry>
  | Yamlify<ParticleDictionaryEntry>
  | Yamlify<PhraseDictionaryEntry>
  | Yamlify<InterrogativeDictionaryEntry>
  | Yamlify<NaAdjectiveDictionaryEntry>
  | Yamlify<NoAdjectiveDictionaryEntry>
  | Yamlify<BasicVerbDictionaryEntry>
  | Yamlify<AdjectiveDictionaryEntry>
  | Yamlify<DemonstrativeDictionaryEntry>
  | Yamlify<InformalVerbDictionaryEntry>
  | Yamlify<KanjiEntry>

export type IntermediateDictionary = Record<`${number}`, IntermediateDictionaryEntry[]>
