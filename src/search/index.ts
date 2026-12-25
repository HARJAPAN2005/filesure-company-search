import type { Company } from '../data.ts'
import { correctName, matchName, prepareName, prepareQuery, type NameKind, type Query } from './names.ts'
import { oneEdit } from './oneEdit.ts'

export type Filters = { state?: string, status?: string }
type InputState = 'empty' | 'whitespace' | 'punctuation' | 'too-long' | 'valid'
type Correction<T extends string> = { type: T, from: string, to: string }

type DirectNameMatch = {
  company: Company
  value: string
  field: 'name' | 'old_name'
  kind: NameKind
  correction: null
}

export type Match = DirectNameMatch | ({ company: Company, value: string } & (
  | { field: null, kind: 'browse', correction: null }
  | { field: 'name' | 'old_name', kind: 'corrected', correction: Correction<'spelling'> }
  | { field: 'company_number', kind: 'exact' | 'prefix' | 'segment', correction: null }
  | { field: 'company_number', kind: 'suggestion', correction: Correction<'identifier'> }
))

export type SearchResult = {
  input: InputState
  matches: Match[]
  total: number
  filteredTotal: number
  excludedByFilters: boolean
}

export const MAX_QUERY_LENGTH = 200

// A full former name beats a partial current name. Within full names, current
// precedes former, then literal spelling breaks ties between normalized names.
const priority: Record<Match['kind'], number> = {
  exact: 0, normalized: 0, tokens: 1, reordered: 2,
  prefix: 3, 'reordered-prefix': 4, substring: 5, 'reordered-substring': 6,
  // These are returned in separate groups, never mixed with direct name matches.
  browse: 0, segment: 0, suggestion: 0, corrected: 0,
}

function compare(a: Match, b: Match) {
  return priority[a.kind] - priority[b.kind]
    || Number(a.field === 'old_name') - Number(b.field === 'old_name')
    || Number(a.kind === 'normalized') - Number(b.kind === 'normalized')
    || a.company.name.localeCompare(b.company.name, 'en')
    || a.company.company_number.localeCompare(b.company.company_number, 'en')
}

// CINs have 21 characters including 15 digits. Allow one missing, extra
// or mistyped character, including in the leading letter.
function looksLikeNumber(text: string) {
  return /^\d+$/.test(text) || /^[A-Z]\d{3}/.test(text) ||
    (/^[A-Z0-9]{20,22}$/.test(text) && text.replace(/\D/g, '').length >= 14)
}

function numberMatches(companies: readonly Company[], number: string): Match[] {
  const hits: Match[] = []
  const suggestions: Match[] = []
  for (const company of companies) {
    const value = company.company_number
    const field = 'company_number'
    if (value === number) return [{ company, field, value, kind: 'exact', correction: null }]
    if (/^\d{6}$/.test(number) && value.endsWith(number)) {
      hits.push({ company, field, value, kind: 'segment', correction: null })
    } else if (number.length >= 4 && value.startsWith(number)) {
      hits.push({ company, field, value, kind: 'prefix', correction: null })
    } else if (number.length >= 20 && number.length <= 22 && oneEdit(number, value)) {
      suggestions.push({ company, field, value, kind: 'suggestion',
        correction: { type: 'identifier', from: number, to: value } })
    }
  }
  return hits.length ? hits : suggestions
}

export function createDirectory(companies: readonly Company[]) {
  const numbers = new Set<string>()
  const words = new Set<string>()
  const names = companies.flatMap(company => {
    if (numbers.has(company.company_number)) throw new Error('Duplicate company_number')
    numbers.add(company.company_number)
    return (['name', 'old_name'] as const).flatMap(field => {
      const value = company[field]
      if (!value) return []
      const name = prepareName(value)
      for (const word of name.words) words.add(word)
      return [{ company, field, value, name }]
    })
  })
  const vocabulary = [...words]

  function directMatches(query: Query) {
    const best = new Map<string, DirectNameMatch>()
    for (const { company, field, value, name } of names) {
      const kind = matchName(query, name)
      if (!kind) continue
      const hit = { company, field, value, kind, correction: null }
      const previous = best.get(company.company_number)
      if (!previous || compare(hit, previous) < 0) best.set(company.company_number, hit)
    }
    return [...best.values()].sort(compare)
  }

  function nameMatches(query: Query): Match[] {
    const direct = directMatches(query)
    if (direct.length) return direct
    const variant = correctName(query, vocabulary)
    if (!variant) return []
    return directMatches(variant.query).map(hit => ({
      ...hit, kind: 'corrected', correction: variant.correction,
    }))
  }

  function search(raw: string, filters: Filters = {}): SearchResult {
    function result(input: InputState, hits: Match[]): SearchResult {
      const matches = hits.filter(({ company }) =>
        (!filters.state || company.state === filters.state) &&
        (!filters.status || company.status === filters.status))
      return { input, matches, total: hits.length, filteredTotal: matches.length,
        excludedByFilters: hits.length > 0 && matches.length === 0 }
    }

    if (raw.length > MAX_QUERY_LENGTH) return result('too-long', [])
    if (!raw.trim()) {
      return result(raw ? 'whitespace' : 'empty', companies.map<Match>(company => ({
        company, value: company.name, field: null, kind: 'browse', correction: null,
      })).sort(compare))
    }
    const query = prepareQuery(raw)
    if (!query.words.length) return result('punctuation', [])
    const compact = raw.toUpperCase().replace(/[\s.\-/]/g, '')
    if (looksLikeNumber(compact)) {
      return result('valid', numberMatches(companies, compact).sort(compare))
    }
    return result('valid', nameMatches(query))
  }

  return {
    states: [...new Set(companies.map(company => company.state))].sort(),
    statuses: [...new Set(companies.map(company => company.status))].sort(),
    search,
  }
}
