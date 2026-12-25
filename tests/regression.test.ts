import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { parseCompanies } from '../src/data.ts'
import { createDirectory, type SearchResult } from '../src/search/index.ts'

const { search } = createDirectory(parseCompanies(readFileSync('companies.csv', 'utf8')))
const segments = (result: SearchResult) =>
  result.matches.map(m => m.company.company_number.slice(-6)).sort()

// The final six digits are unique in this fixture. Check their uniqueness separately.
const manthan = '100685 104110 125756 137675 147813 157129 175761'
const chemicals = '109316 112741 133291 155485 165897'
const trading = '100274 101370 129592 155348 161650 165760'
const textiles = '100000 101781 176720 181515 181652'

test.each([
  ['A01', 'Bluepeak Infra India Limited', '100137'],
  ['A02', 'bluepeak infra india limited', '100137'],
  ['A03', '  Bluepeak   Infra India Limited  ', '100137'],
  ['B01', 'Bluepaek Infra India Limited', '100137'],
  ['B05', 'Girnar Infra India Limited', '103562'],
  ['B07', 'Bluepeak Infra India Pvt Ltd', '150690'],
  ['mixed', 'bLuEpEaK, InFra (India) PVT. LTD.', '150690'],
  ['joined abbreviation', 'Bluepeak Infra India Pvt.Ltd.', '150690'],
  ['public', 'Manthan Logistics Ltd', '137675'],
  ['private', 'Kaveriya Trading India Private Limited', '100274'],
])('%s ranks %s first', (_, query, segment) => {
  const first = search(query).matches[0]
  expect(first.company.company_number.slice(-6)).toBe(segment)
  expect(first.field).toBe('name')
  expect(first.correction?.type ?? null).toBe(query.startsWith('Bluepaek') ? 'spelling' : null)
  if (first.correction) expect(first.kind).not.toBe('exact')
})

test.each([
  ['A04', 'Manthan Logistics', manthan],
  ['A06', 'Vasundhra Chemicals Private Limited', chemicals],
  ['A07', 'Kaveriya Trading', trading],
  ['A08', 'Chandika Textiles', textiles],
  ['A09', 'Bluepeak Software', '101507 108357 126441 157677'],
  ['B02', 'Vasundhara Chemicals', chemicals],
  ['B03', 'Manthan Logstics', manthan],
  ['B04', 'Chandkia Textiles', textiles],
  ['B06', 'Kaveria Trading', trading],
  ['reordered', 'Logistics Manthan', manthan],
  ['partial', 'Manth Logi', manthan],
  ['inside a word', 'peak soft', '101507 108357 126441 157677'],
])('%s recovers the whole group for %s', (id, query, expected) => {
  const result = search(query)
  expect(segments(result)).toEqual(expected.split(' '))
  for (const hit of result.matches) {
    expect(hit.correction?.type ?? null).toBe(id.startsWith('B') ? 'spelling' : null)
  }
})

test('A05 all five exact twins precede variants', () => {
  const name = 'Manthan Logistics Private Limited'
  const hits = search(name).matches
  expect(hits.slice(0, 5).map(m => m.company.name)).toEqual(Array(5).fill(name))
})

test('B08 literal parentheses break a normalized tie in either direction', () => {
  for (const [query, first] of [
    ['Indrayani Packaging (India) Private Limited', '106302'],
    ['Indrayani Packaging India Private Limited', '165623'],
  ]) {
    const result = search(query)
    expect(segments(result)).toEqual(['106302', '165623'])
    expect(result.matches[0].company.company_number.slice(-6)).toBe(first)
  }
})

test.each([
  ['C01', 'Everline Foods Pvt Ltd', '100411'],
  ['C02', 'Everline Foods Private Limited', '100411'],
  ['C03', 'Evrline Foods', '100411'],
  ['C07', 'Orchidale Trading Private Limited', '167815'],
  ['C08', 'Parvatiya Logistics', '111097'],
])('%s explains the former name for %s', (id, query, segment) => {
  const hit = search(query).matches[0]
  expect(hit.company.company_number.slice(-6)).toBe(segment)
  expect(hit.field).toBe('old_name')
  expect(hit.value).toBe(hit.company.old_name)
  expect(hit.correction?.type ?? null).toBe(id === 'C03' ? 'spelling' : null)
})

test.each([
  ['C04', 'Indrayani Healthcare Private Limited', ['107398', '142059'], ['127948', '178227']],
  ['C05', 'Aarohan Foods Pvt Ltd', ['124112', '168500'], ['152471', '178638']],
  ['C06', 'Rangoliya Steels Pvt Ltd', [], ['142196', '155348', '157266']],
] as const)('%s current and historical groups for %s', (_, query, current, former) => {
  const hits = search(query).matches
  const top = hits.slice(0, current.length + former.length)
  expect(top.map(m => m.field)).toEqual([...current.map(() => 'name'), ...former.map(() => 'old_name')])
  expect(top.slice(0, current.length).map(m => m.company.company_number.slice(-6)).sort()).toEqual(current)
  expect(top.slice(current.length).map(m => m.company.company_number.slice(-6)).sort()).toEqual(former)
})

const bluepeak = 'U26441RJ1988PLC100137'
test.each([
  ['D01', 'U63241UP2023PTC100000', '100000', 'exact'],
  ['D02', bluepeak.toLowerCase(), '100137', 'exact'],
  ['D03', 'U26441 RJ 1988 PLC 100137', '100137', 'exact'],
  ['formatted', 'U26441-RJ-1988-PLC-100137', '100137', 'exact'],
  ['D04', '100137', '100137', 'segment'],
  ['D05', 'U801', '102055 126989 147950 165760', 'prefix'],
])('%s uncorrected number %s', (_, query, expected, kind) => {
  const result = search(query)
  expect(segments(result)).toEqual(expected.split(' '))
  for (const hit of result.matches) {
    expect(hit).toMatchObject({ field: 'company_number', value: hit.company.company_number, kind, correction: null })
  }
})

test.each([
  ['D06', 'U26441RJ1988PLC100138'],
  ['D07', 'U26441RJ1988PLC100173'],
  ['deletion', 'U2644RJ1988PLC100137'],
  ['insertion', 'U264411RJ1988PLC100137'],
])('%s labels a suggested CIN for %s', (_, query) => {
  const result = search(query)
  expect(segments(result)).toEqual(['100137'])
  expect(result.matches[0]).toMatchObject({
    field: 'company_number', kind: 'suggestion', value: bluepeak,
    correction: { type: 'identifier', from: query, to: bluepeak },
  })
})

test.each([
  ['E01', '', 'Telangana', '', 45],
  ['E02', '', '', 'Active', 339],
  ['E03', '', 'Telangana', 'Active', 24],
  ['E04', 'Manthan Logistics', 'Telangana', 'Active', 2],
  ['E05', 'Manthan Logistics', 'Kerala', 'Amalgamated', 1],
  ['E06', 'Manthan Logistics', 'Delhi', '', 0],
  ['E07', 'Kaveriya Trading', 'Karnataka', 'Active', 1],
  ['E08', 'Yashodeep Agro Private Limited', 'Delhi', 'Active', 2],
  ['E09', 'Vasundhra Chemicals', 'Kerala', 'Active', 1],
  ['E10', 'Chandika Textiles', 'Uttar Pradesh', '', 2],
] as const)('%s filters %s by %s and %s', (_, query, state, status, count) => {
  const result = search(query, { state: state || undefined, status: status || undefined })
  expect(result.filteredTotal).toBe(count)
  expect(result.matches).toHaveLength(count)
  expect(result.total).toBe(query === 'Manthan Logistics' ? 7 : search(query).matches.length)
  expect(result.excludedByFilters).toBe(count === 0)
})

test.each([
  ['D08', '100001'], ['D09', 'U00000DL2000PTC000000'], ['short numeric', '1000'],
  ['two errors', 'U26441RJ1988PLC100199'], ['F03', 'zzzz'], ['F04', 'Manthan Packaging'],
  ['F05', 'Chandika Chemicals'], ['F06', 'Kaveriya Agro'], ['unrelated', 'Bluepeak Lunar'],
])('%s no invented result for %s', (_, query) => {
  expect(search(query, { status: 'Active' })).toMatchObject({
    input: 'valid', matches: [], total: 0, filteredTotal: 0, excludedByFilters: false,
  })
})

test.each([
  ['F01', '', 'empty', 600], ['F02', ' \t \n ', 'whitespace', 600],
  ['F07', '!!!@@@###', 'punctuation', 0], ['F08', 'x'.repeat(10000), 'too-long', 0],
  ['F09', 'Private Limited', 'valid', 506],
] as const)('%s input state', (_, query, input, total) => {
  const result = search(query)
  expect(result).toMatchObject({ input, total, filteredTotal: total, excludedByFilters: false })
  expect(result.matches).toHaveLength(total)
  expect(result.matches.every(m => !m.correction)).toBe(true)
})

test('F10 indra retrieves only Indrayani prefixes, current names first', () => {
  const hits = search('indra').matches
  expect(hits).toHaveLength(33)
  expect(hits.every(m => m.value.startsWith('Indrayani') && !m.correction)).toBe(true)
  expect(hits.slice(0, 28).every(m => m.field === 'name')).toBe(true)
  expect(hits.slice(28).every(m => m.field === 'old_name')).toBe(true)
})

test('do not guess between a qualifier and another one-edit candidate', () => {
  expect(search('infia').total).toBe(0)
  expect(search('Bluepeak infia').total).toBe(0)
})

test('short deletion needs an exact distinctive word and an unambiguous longer target', () => {
  for (const query of ['gro', 'aro', 'ago']) {
    expect(search(query).total).toBe(0)
    expect(search(query + ' Private Limited').total).toBe(0)
    const hits = search('Quillon ' + query + ' India Private Limited')
    expect(segments(hits)).toEqual(['100411', '158499'])
    expect(hits.matches.every(m => m.correction?.to === 'agro')).toBe(true)
  }
})

test('a missing final digit is a real prefix, never a confirmed identifier', () => {
  expect(search(bluepeak.slice(0, -1)).matches[0]).toMatchObject({ kind: 'prefix', correction: null })
})

test('short substrings cannot flood a search and known prefixes come first', () => {
  expect(search('eak').total).toBe(0)
  const hits = search('rang').matches
  expect(hits[0].value).toMatch(/^Rangoliya/)
  expect(hits.every(m => m.correction === null)).toBe(true)
})
