import type { Match } from './search/index.ts'
import { prepareName } from './search/names.ts'

const legal = new Set(['private', 'limited', 'pvt', 'ltd', 'llp'])
const wordPattern = /[\p{L}\p{M}\p{N}]+/gu
type Range = { start: number, end: number }

// Offsets always refer to the original matched field. User input is never a pattern.
export function highlights(query: string, match: Match): Range[] {
  const { value, kind } = match
  if (kind === 'browse' || kind === 'corrected') return []
  if (match.field === 'company_number') {
    if (kind === 'suggestion') {
      const { from } = match.correction
      if (from.length !== value.length) return []
      const changes = [...value].flatMap((char, i) =>
        char === from[i] ? [] : [{ start: i, end: i + 1 }])
      return changes.length === 1 ? changes : []
    }
    const compact = query.toUpperCase().replace(/[\s.\-/]/g, '')
    const start = kind === 'segment' ? value.length - compact.length : 0
    return value.startsWith(compact, start) ? [{ start, end: start + compact.length }] : []
  }

  const words = [...value.matchAll(wordPattern)]
  const ranges: Range[] = []
  for (const term of prepareName(query).words) {
    if (term.length < 2 || legal.has(term)) continue
    const candidates = words.filter(([word]) => {
      const text = word.toLowerCase()
      return !legal.has(text) && (text.startsWith(term) ||
        (kind.includes('substring') && term.length >= 4 && text.includes(term)))
    })
    // Normalization or several possible spans can make attribution unreliable.
    if (candidates.length !== 1) continue
    const word = candidates[0]
    const start = word.index + word[0].toLowerCase().indexOf(term)
    if (value.slice(start, start + term.length).toLowerCase() === term) {
      ranges.push({ start, end: start + term.length })
    }
  }
  return ranges.sort((a, b) => a.start - b.start)
}

export function correctedQuery(query: string, match: Match) {
  const correction = match.correction
  if (correction?.type !== 'spelling') return null
  const { from, to } = correction
  const locations = [...query.matchAll(wordPattern)].filter(([word]) => word.toLowerCase() === from)
  if (locations.length !== 1) return null
  const start = locations[0].index
  const replacement = match.value.match(wordPattern)?.find(word => word.toLowerCase() === to) ?? to
  return query.slice(0, start) + replacement + query.slice(start + from.length)
}

// One count is only useful when it unambiguously describes one group.
export function duplicateCount(query: string, matches: Match[]) {
  if (matches.length < 2 || matches[0].field !== 'name') return 0
  const terms = prepareName(query).words.filter(word => word.length >= 3 && !legal.has(word))
  if (terms.length < 2) return 0
  const counts = new Map<string, number>()
  for (const { company } of matches) {
    counts.set(company.name, (counts.get(company.name) ?? 0) + 1)
  }
  const repeated = [...counts.values()].filter(count => count > 1)
  return repeated.length === 1 ? repeated[0] : 0
}
