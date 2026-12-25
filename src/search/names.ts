import { oneEdit } from './oneEdit.ts'

const qualifiers = new Set(['private', 'limited', 'india'])

export function prepareName(value: string) {
  const literal = value.normalize('NFKC').trim().toLowerCase().replace(/\s+/g, ' ')
  const expanded = literal.replace(/\bpvt\.?ltd\b/g, 'private limited')
  const words = (expanded.replace(/[.'’]/g, '').match(/[\p{L}\p{M}\p{N}]+/gu) ?? [])
    .map(word => word === 'pvt' ? 'private' : word === 'ltd' ? 'limited' : word)
  return { literal, words, normalized: words.join(' ') }
}

export function prepareQuery(value: string) {
  const name = prepareName(value)
  // Reserve longer words first so a short prefix cannot take their only slot.
  const order = name.words.map((_, i) => i).sort((a, b) => name.words[b].length - name.words[a].length)
  return { ...name, order }
}

type Name = ReturnType<typeof prepareName>
export type Query = ReturnType<typeof prepareQuery>
export type NameKind = 'exact' | 'normalized' | 'tokens' | 'reordered' |
  'prefix' | 'reordered-prefix' | 'substring' | 'reordered-substring'

export function matchName(query: Query, target: Name): NameKind | null {
  if (target.literal === query.literal) return 'exact'
  if (target.normalized === query.normalized) return 'normalized'
  const { words } = query
  if (words.length > target.words.length) return null
  // An explicit public legal ending is meaningful. "Limited" alone is broad.
  if (words.length > 1 && words.at(-1) === 'limited' && !words.includes('private') &&
      target.words.includes('private')) return null

  const positions: number[] = []
  let partial: 'prefix' | 'substring' | undefined
  for (const i of query.order) {
    const token = words[i]
    let index = target.words.findIndex((word, j) => word === token && !positions.includes(j))
    if (index === -1) {
      if (qualifiers.has(token)) return null
      index = target.words.findIndex((word, j) => word.startsWith(token) && !positions.includes(j))
      if (index === -1 && token.length >= 4) {
        index = target.words.findIndex((word, j) =>
          !qualifiers.has(word) && word.includes(token) && !positions.includes(j))
        partial = 'substring'
      }
      if (index === -1) return null
      partial ??= 'prefix'
    }
    positions[i] = index
  }
  const ordered = positions.every((p, i) => i === 0 || p > positions[i - 1])
  if (partial === 'substring') return ordered ? 'substring' : 'reordered-substring'
  if (partial === 'prefix') return ordered ? 'prefix' : 'reordered-prefix'
  return ordered ? 'tokens' : 'reordered'
}

// Only one unknown word may change. Known prefixes and legal terms are protected.
export function correctName(query: Query, vocabulary: readonly string[]) {
  const unknown = query.words.filter(word => !vocabulary.some(v => v.startsWith(word)))
  if (unknown.length !== 1) return null
  const from = unknown[0]
  const context = query.words.some(w => w.length >= 4 && !qualifiers.has(w) && vocabulary.includes(w))
  if (from.length < (context ? 3 : 5) || qualifiers.has(from)) return null
  // Check ambiguity before excluding qualifiers. Otherwise a typo resembling
  // both an industry and a qualifier would silently select the industry.
  const candidates = vocabulary.filter(word => oneEdit(from, word))
  const [to] = candidates
  if (candidates.length !== 1 || to.length < 4 || qualifiers.has(to)) return null
  const words = query.words.map(word => word === from ? to : word)
  return { query: prepareQuery(words.join(' ')), correction: { type: 'spelling' as const, from, to } }
}
