import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { parseCompanies } from '../src/data.ts'
import { correctedQuery, duplicateCount, highlights } from '../src/presentation.ts'
import { createDirectory, type Match } from '../src/search/index.ts'
import { readSearch, searchUrl } from '../src/searchUrl.ts'

const directory = createDirectory(parseCompanies(readFileSync('companies.csv', 'utf8')))
const { search } = directory
const base = new URL('https://example.test/search')

function marked(query: string, match = search(query).matches[0]) {
  return highlights(query, match).map(({ start, end }) => match.value.slice(start, end))
}

test.each([
  ['Manthan Logistics', ['Manthan', 'Logistics']],
  ['(MANThAN) [Logis]+*?', ['Manthan', 'Logis']],
  ['Logistics Manth', ['Manth', 'Logistics']],
  ['Manthan Logistics Pvt. Ltd.', ['Manthan', 'Logistics']],
  ['indra', ['Indra']],
  ['Everline Foods', ['Everline', 'Foods']],
  ['Bluepaek Infra India Limited', []],
  ['U26441-RJ 1988PLC100137', ['U26441RJ1988PLC100137']],
  ['u26441', ['U26441']],
  ['100137', ['100137']],
  ['U26441RJ1988PLC100138', ['7']],
  ['', []],
] as const)('marks literal portions of the matched field for %s', (query, expected) => {
  expect(marked(query)).toEqual(expected)
})

test('omits speculative marks for insertions, deletions and swaps', () => {
  for (const query of ['U26441RJ1988PLC1000137', 'U26441RJ1988PLC10137', 'U26441RJ1988PLC100173']) {
    const hit = search(query).matches[0]
    expect(hit.kind).toBe('suggestion')
    expect(marked(query, hit)).toEqual([])
  }
})

test('displays only a known, unambiguously reconstructed spelling correction', () => {
  const query = 'Bluepaek Infra India Limited'
  const match = search(query).matches[0]
  expect(correctedQuery(query, match)).toBe('Bluepeak Infra India Limited')
  expect(correctedQuery('  (BLUEPAEK)  Infra-INDIA Ltd.', match)).toBe('  (Bluepeak)  Infra-INDIA Ltd.')
  expect(correctedQuery('Blue.paek Infra', match)).toBeNull()
  expect(correctedQuery('Bluepaek Bluepaek', match)).toBeNull()
  expect(correctedQuery(query, search('Bluepeak').matches[0])).toBeNull()
})

test('uses the filtered result set and suppresses broad or ambiguous duplicate hints', () => {
  const query = 'Manthan Logistics'
  const hits = search(query).matches
  expect(duplicateCount(query, hits)).toBe(5)
  expect(duplicateCount(query, search(query, { state: 'Telangana', status: 'Active' }).matches)).toBe(2)
  expect(duplicateCount(query, search(query, { state: 'Delhi' }).matches)).toBe(0)
  expect(duplicateCount('', search('').matches)).toBe(0)
  expect(duplicateCount('Manthan', hits)).toBe(0)
  const otherGroup: Match[] = hits.slice(0, 2).map(m => ({
    ...m, company: { ...m.company, name: 'Manthan Logistics Example Limited' },
  }))
  expect(duplicateCount(query, [...otherGroup, ...hits.slice(2)])).toBe(0)
})

test('URL round trip preserves punctuation, filters, paths and unrelated parameters', () => {
  const data = { query: 'A+B & #2? (India)/% मुंबई', filters: { state: 'Telangana', status: 'Active' } }
  const url = searchUrl(new URL('/search?lang=en#top', base), data)
  expect(readSearch(url, directory)).toEqual(data)
  expect(url.searchParams.get('lang')).toBe('en')
  expect(url.pathname).toBe('/search')
  expect(url.hash).toBe('#top')
})

test('clearing filters preserves text and clearing text preserves filters', () => {
  const data = { query: 'Manthan Logistics', filters: { state: 'Telangana', status: 'Active' } }
  const url = searchUrl(base, data)
  expect(url.search).toBe('?q=Manthan+Logistics&state=Telangana&status=Active')
  expect(searchUrl(url, { ...data, filters: {} }).search).toBe('?q=Manthan+Logistics')
  expect(searchUrl(url, { ...data, query: '' }).search).toBe('?state=Telangana&status=Active')
  expect(searchUrl(url, { query: '', filters: {} }).search).toBe('')
})

test('invalid query parameters never survive restoration or serialization', () => {
  for (const query of [' ', '...?!', 'a'.repeat(201), 'x'.repeat(10000), 'a\nb', 'a\0b']) {
    const url = new URL('?state=Unknown&status=Active', base)
    url.searchParams.set('q', query)
    expect(readSearch(url, directory)).toEqual({ query: '', filters: { status: 'Active' } })
    expect(searchUrl(url, { query, filters: {} }).search).toBe('')
  }
  const url = new URL('?q=legal&state=Delhi&status=Unknown', base)
  expect(readSearch(url, directory)).toEqual({ query: 'legal', filters: { state: 'Delhi' } })
})
