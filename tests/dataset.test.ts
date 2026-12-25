import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { parseCompanies } from '../src/data.ts'
import { createDirectory, type SearchResult } from '../src/search/index.ts'

const raw = readFileSync('companies.csv', 'utf8')
// Independent oracle for this specific, unquoted source file.
const rows = raw.trimEnd().split(/\r?\n/).slice(1).map(line => {
  const [id, name, old, state, date, status, capital] = line.split(',')
  return { id, name, old, state, date, status, capital }
})
const companies = parseCompanies(raw)
const directory = createDirectory(companies)
const { search } = directory

function ids(result: SearchResult) {
  const values = result.matches.map(m => m.company.company_number)
  expect(new Set(values).size).toBe(values.length)
  return values
}

test('source shape, identities and every display field survive ingestion', () => {
  expect(raw).not.toContain('"')
  expect(rows).toHaveLength(600)
  expect(new Set(rows.map(r => r.id.slice(-6))).size).toBe(600)
  expect(companies).toEqual(rows.map(r => ({
    company_number: r.id, name: r.name, old_name: r.old || null, state: r.state,
    incorporated: r.date, status: r.status, paid_up_capital_inr: Number(r.capital),
  })))
})

test('every exact CIN identifies one uncorrected company', () => {
  for (const { id } of rows) {
    const result = search(id)
    expect(ids(result)).toEqual([id])
    expect(result.matches[0]).toMatchObject({ field: 'company_number', kind: 'exact', correction: null })
  }
})

test('all 424 literal groups lead, including 308 records with shared names', () => {
  const names = new Set(rows.map(r => r.name))
  expect(names.size).toBe(424)
  let shared = 0
  for (const name of names) {
    const group = rows.filter(r => r.name === name).map(r => r.id).sort()
    if (group.length > 1) shared += group.length
    const result = search(name)
    expect(ids(result).slice(0, group.length).sort(), name).toEqual(group)
    expect(result.matches.slice(0, group.length).every(m => m.field === 'name' && m.kind === 'exact')).toBe(true)
    const abbreviated = name.replace('Private', 'Pvt.').replace('Limited', 'Ltd.')
    expect(ids(search(abbreviated)), abbreviated).toEqual(expect.arrayContaining(group))
  }
  expect(shared).toBe(308)
})

test('all 90 former-name relationships are searchable and explained', () => {
  const former = rows.filter(r => r.old)
  expect(former).toHaveLength(90)
  for (const { id, old } of former) {
    const result = search(old)
    expect(ids(result)).toContain(id)
    expect(result.matches.find(m => m.company.company_number === id)).toMatchObject({
      field: 'old_name', value: old, correction: null,
    })
  }
})

test('derived choices and every filter combination agree with the source', () => {
  const states = [...new Set(rows.map(r => r.state))].sort()
  const statuses = [...new Set(rows.map(r => r.status))].sort()
  expect(states.length * statuses.length).toBe(40)
  expect(directory.states).toEqual(states)
  expect(directory.statuses).toEqual(statuses)
  for (const state of [...states, undefined]) {
    for (const status of [...statuses, undefined]) {
      const expected = rows.filter(r => (!state || r.state === state) && (!status || r.status === status))
      const result = search('  ', { state, status })
      expect(result.total).toBe(600)
      expect(result.filteredTotal).toBe(expected.length)
      expect(ids(result).sort()).toEqual(expected.map(r => r.id).sort())
    }
  }
})

test('actual prefixes are never replaced by similar dictionary words', () => {
  for (const q of ['indr', 'indra', 'indray', 'aaro', 'aaroh']) {
    const expected = rows.filter(r => [r.name, r.old].some(s => s.toLowerCase().startsWith(q)))
    const result = search(q)
    expect(ids(result).sort(), q).toEqual(expected.map(r => r.id).sort())
    expect(result.matches.every(m => m.correction === null)).toBe(true)
  }
})

test('stable order independent of input order, with no duplicate CINs or mutations', () => {
  const reversed = createDirectory([...companies].reverse())
  const before = JSON.stringify(companies)
  for (const query of ['', 'Nilgirica', 'Logistics', 'Indra', 'Kaveria Trading', 'Manthan Logistics', 'Pvt Ltd']) {
    const first = ids(search(query))
    expect(ids(reversed.search(query))).toEqual(first)
    expect(ids(search(query))).toEqual(first)
  }
  expect(JSON.stringify(companies)).toBe(before)
})

test('four deterministic internal typos per distinct current and previous name recover every owner', () => {
  const sources = new Set(rows.flatMap(r => [r.name, r.old]).filter(Boolean))
  let checked = 0
  for (const name of sources) {
    const group = rows.filter(r => r.name === name || r.old === name).map(r => r.id)
    // Change an internal character, away from both word boundaries.
    const [a, b, c, ...rest] = name
    const tail = rest.join('')
    for (const variant of [a+'x'+b+c+tail, a+c+tail, a+'x'+c+tail, a+c+b+tail]) {
      const result = search(variant)
      expect(ids(result), variant).toEqual(expect.arrayContaining(group))
      // Deleting a repeated initial letter can produce a genuine substring.
      if (name.toLowerCase().endsWith(variant.toLowerCase())) {
        expect(result.matches.every(m => m.kind === 'substring' && !m.correction), variant).toBe(true)
      } else {
        expect(result.matches.every(m => m.correction?.type === 'spelling'), variant).toBe(true)
      }
      checked++
    }
  }
  expect(checked).toBe(1924)
}, 20000)

test('one wrong final digit always yields a suggestion, never an exact CIN', () => {
  for (const { id } of rows) {
    const query = id.slice(0, -1) + ((Number(id.at(-1)) + 1) % 10)
    const result = search(query)
    expect(ids(result)).toEqual([id])
    expect(result.matches[0]).toMatchObject({
      field: 'company_number', kind: 'suggestion',
      correction: { type: 'identifier', from: query, to: id },
    })
  }
})
