import { expect, test } from 'vitest'
import { parseCompanies, type Company } from '../src/data.ts'
import { createDirectory } from '../src/search/index.ts'

const header = 'company_number,name,old_name,state,incorporated,status,paid_up_capital_inr'
const row = 'U12345DL2020PTC000123,"Maple, ""Oak"" Pvt Ltd",,Delhi,2020-02-29,Active,0'

test('CSV supports BOM, escaped quotes, commas, newlines, blanks and leading zeroes', () => {
  const [record] = parseCompanies('\uFEFF' + header + '\r\n' + row.replace(',,Delhi', ',"Old\nOak",Delhi') + '\r\n')
  expect(record).toMatchObject({
    company_number: 'U12345DL2020PTC000123', name: 'Maple, "Oak" Pvt Ltd',
    old_name: 'Old\nOak', paid_up_capital_inr: 0,
  })
})

test.each([
  ['', /header|empty/i], [header, /records|empty/i],
  [header.replace('old_name', 'alias') + '\n' + row, /header/i],
  [header + '\n' + row + '\n' + row, /duplicate/i],
  [header + '\n' + row.replace('2020-02-29', '2021-02-29'), /incorporated/i],
  [header + '\n' + row.replace('Active', '  '), /status/i],
  [header + '\n' + row.replace('U12345DL2020PTC000123', ''), /company_number/i],
  [header + '\n' + row.replace('Active,0', 'Active,-1'), /paid_up_capital_inr/i],
  [header + '\n' + row.replace('Active,0', 'Active,'), /paid_up_capital_inr/i],
  [header + '\n' + row + ',extra', /columns|fields/i],
  [header + '\n' + row.slice(0, -2), /columns|fields/i],
  [header + '\n' + row.replace('Ltd"', 'Ltd'), /quote|malformed/i],
  [header + '\n' + row.replace('Delhi', 'De"lhi'), /quote|malformed/i],
] as const)('rejects invalid CSV %#', (csv, reason) => {
  expect(() => parseCompanies(csv)).toThrow(reason)
})

function record(name: string, segment: string, old_name: string | null = null): Company {
  return { company_number: 'U12345DL2020PTC' + segment, name, old_name,
    incorporated: '2020-02-29', status: 'Dormant', state: 'Odisha', paid_up_capital_inr: 100 }
}

const first = record('Copper Ridge Labs Private Limited', '000123', 'Velvet Orchard Limited')
const second = record('Ridge Copper Labs Private Limited', '000125')
const third = record('Copper Ridgeway Limited', '000128')
const { search } = createDirectory([third, second, first])

test('natural order wins, a prefix ranks after complete tokens and words cannot be reused', () => {
  expect(search('Copper Ridge').matches.map(m => m.company)).toEqual([first, second, third])
  expect(search('Ridge Copper').matches[0].company).toBe(second)
  expect(search('Copper Copper').total).toBe(0)
  expect(search('Orchard Copper').total).toBe(0)
  expect(search('Coppr Rigde').total).toBe(0)
  expect(search('Velvte Orchard').matches[0]).toMatchObject({ company: first, field: 'old_name' })
})

test('a real short prefix blocks fuzzy expansion, even after filters', () => {
  const { search } = createDirectory([record('Atlas Solar Limited', '100001'),
    { ...record('Atlaa Water Limited', '100002'), state: 'Punjab' }])
  expect(search('Atlas').total).toBe(1)
  expect(search('Atlas', { state: 'Punjab' })).toMatchObject({ total: 1, filteredTotal: 0, excludedByFilters: true })
  expect(search('Atl').matches.every(m => !m.correction)).toBe(true)
})

test('ambiguous number suggestions cannot become exact even after filtering', () => {
  const ambiguous = search('U12345DL2020PTC000120')
  expect(ambiguous.total).toBe(3)
  expect(ambiguous.matches.every(m => m.kind === 'suggestion' && m.correction?.type === 'identifier')).toBe(true)
  expect(search('000120').total).toBe(0)
  expect(search('000123').matches[0].company).toBe(first)
  expect(search('U12345DL2020PTC000123').total).toBe(1)
})

test('true ties ignore financial and operational status', () => {
  const richer = { ...record(first.name, '000999'), status: 'Active', paid_up_capital_inr: 9999999 }
  const directory = createDirectory([richer, first])
  expect(directory.search(first.name).matches.map(m => m.company)).toEqual([first, richer])
  expect(directory.statuses).toEqual(['Active', 'Dormant'])
  expect(directory.states).toEqual(['Odisha'])
})

test('one CIN appears once when both names qualify, and duplicate input IDs are rejected', () => {
  const both = record('Amber Mineral Works Ltd', '000412', 'Amber Mineral Services Ltd')
  expect(createDirectory([both]).search('Amber Mineral').matches).toHaveLength(1)
  expect(() => createDirectory([first, first])).toThrow(/duplicate/i)
})

test('partial words respect order, and numeric brand names remain searchable', () => {
  const brand = record('A2Z Circuits Private Limited', '000802')
  const { search } = createDirectory([first, second, brand])
  expect(search('Ridg Copp').matches[0].company).toBe(second)
  expect(search('Copp Ridg').matches[0].company).toBe(first)
  expect(search('A2Z Circuits').matches[0].company).toBe(brand)
  expect(search('A2Z').matches[0].company).toBe(brand)
})

test('avoid short, ambiguous word corrections even with context', () => {
  const { search } = createDirectory([record('Cobalt Park Limited', '000234'),
    record('Cobalt Past Limited', '000236'),
    record('Cobalt Part Limited', '000235')])
  expect(search('Cobalt Par').total).toBe(2)
  expect(search('Cobalt Pat').total).toBe(0)
  expect(search('Cobalt Parx').total).toBe(0)
})

test('registration segments can repeat and suggestions keep their label when filtered', () => {
  const other = { ...first, company_number: 'U12345MH2020PTC000123', state: 'Maharashtra' }
  const { search } = createDirectory([first, second, other])
  expect(search('000123').total).toBe(2)
  const filtered = search('U12345DL2020PTC000120', { state: 'Odisha' })
  expect(filtered.matches.every(m => m.correction?.type === 'identifier')).toBe(true)
  expect(filtered.filteredTotal).toBe(2)
  expect(search(first.company_number, { state: 'Maharashtra' })).toMatchObject({
    total: 1, filteredTotal: 0, excludedByFilters: true,
  })
})
