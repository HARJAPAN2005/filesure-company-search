import { readFileSync } from 'node:fs'
import { parseCompanies } from '../src/data.ts'
import { createDirectory, type Filters } from '../src/search/index.ts'

const csv = readFileSync('companies.csv', 'utf8')
const start = performance.now()
const companies = parseCompanies(csv)
const { search } = createDirectory(companies)
console.log(process.version, process.platform, process.arch, companies.length, 'companies')
console.log('CSV parsing and indexing (ms):', (performance.now() - start).toFixed(2))

const cases: [string, Filters?][] = [
  [''], ['   ', { state: 'Telangana', status: 'Active' }],
  ['indra'], ['aaro'], ['Bluepeak Infra India Limited'], ['Bluepeak Infra India Pvt.Ltd.'],
  ['Manthan Logistics'], ['Manthan Logistics', { state: 'Telangana', status: 'Active' }],
  ['Manthan Logistics', { state: 'Delhi' }], ['Logistics Manthan'],
  ['Indrayani Packaging (India) Private Limited'], ['Indrayani Healthcare Private Limited'],
  ['Orchidale Trading Private Limited'], ['Rangoliya Steels Pvt Ltd'], ['Aarohan Foods Pvt Ltd'],
  ['Everline Foods Private Limited'], ['Evrline Foods'], ['Bluepaek Infra India Limited'],
  ['Vasundhara Chemicals'], ['Manthan Logstics'], ['Quillon gro India Private Limited'],
  ['Manthan Packaging'], ['infia'], ['Private Limited'], ['U801'], ['100137'], ['peak soft'],
  ['U26441 RJ 1988 PLC 100137'], ['U26441RJ1988PLC100138'], ['U26441RJ1988PLC100173'],
  ['100001'], ['!!!'], ['x'.repeat(10000)],
]

const warmups = 10
const rounds = 100
const timings = cases.map((): number[] => [])
for (let i = -warmups; i < rounds; i++) {
  for (const [j, [query, filters]] of cases.entries()) {
    const before = performance.now()
    search(query, filters)
    const duration = performance.now() - before
    if (i >= 0) timings[j].push(duration)
  }
}

function percentile(samples: number[], p: number) {
  const sorted = samples.toSorted((a, b) => a - b)
  return sorted[Math.ceil(p * sorted.length) - 1].toFixed(4)
}

console.log('Query | filters | visible/total | first CIN, field, kind, correction | p95 ms')
for (const [i, [q, filters]] of cases.entries()) {
  const result = search(q, filters)
  const hit = result.matches[0]
  const label = result.input === 'valid' ? q : '[' + result.input + ']'
  const match = hit ? [hit.company.company_number, hit.field, hit.kind, hit.correction?.to].join(' ') : '-'
  console.log([label, Object.values(filters ?? {}).join(', '),
    result.filteredTotal + '/' + result.total, match, percentile(timings[i], 0.95)].join(' | '))
}

const all = timings.flat()
console.log(cases.length, 'queries,', warmups, 'warm-up rounds,', all.length, 'timed searches')
console.log('ms: median', percentile(all, 0.5), 'p95', percentile(all, 0.95), 'p99', percentile(all, 0.99))

// Optional recall probe. Count a query only if every owner of its source
// name appears. Equal spellings from different edit positions count separately.
if (process.argv.includes('--sweep')) {
  const originals = new Set(companies.flatMap(c => [c.name, c.old_name]))
  const counts: Record<string, { recovered: number, attempted: number }> = {}
  for (const name of originals) {
    if (!name) continue
    const owners = companies.filter(c => c.name === name || c.old_name === name)
    for (const word of name.split(' ').slice(0, 2)) {
      for (let i = 0; i < word.length; i++) {
        const left = word.slice(0, i), right = word.slice(i + 1)
        const variants = {
          deletion: left + right,
          insertion: left + 'z' + word.slice(i),
          substitution: left + 'z' + right,
          swap: right ? left + right[0] + word[i] + right.slice(1) : word,
        }
        for (const [edit, variant] of Object.entries(variants)) {
          if (word.toLowerCase() === variant.toLowerCase()) continue
          const result = search(name.replace(word, variant))
          const count = counts[edit] ??= { recovered: 0, attempted: 0 }
          count.attempted++
          if (owners.every(c => result.matches.some(m => m.company === c))) count.recovered++
        }
      }
    }
  }
  console.table(counts)
}
