export type Company = Readonly<{
  company_number: string
  name: string
  old_name: string | null
  state: string
  incorporated: string
  status: string
  paid_up_capital_inr: number
}>

const columns = ['company_number', 'name', 'old_name', 'state', 'incorporated', 'status', 'paid_up_capital_inr']

// One field followed by a delimiter. Sticky matching fails at the first malformed
// field instead of silently skipping ahead. A quoted field can span lines.
function* csvRows(text: string) {
  const field = /(?:"((?:[^"]|"")*)"|([^",\r\n]*))(,|\r\n?|\n|$)/y
  let row: string[] = []
  let number = 1
  while (field.lastIndex < text.length || row.length) {
    const match = field.exec(text)
    if (!match) throw new Error(`CSV row ${number}: malformed quotes`)
    const [, quoted, plain, delimiter] = match
    row.push(quoted === undefined ? plain : quoted.replaceAll('""', '"'))
    if (delimiter !== ',') {
      yield row
      number++
      row = []
    }
  }
}

export function parseCompanies(csv: string): Company[] {
  const rows = csvRows(csv.replace(/^\uFEFF/, ''))
  const header = rows.next().value
  if (!header || header.length !== columns.length || columns.some((key, i) => header[i] !== key)) {
    throw new Error(`Expected CSV header ${columns.join(',')}`)
  }

  const companies: Company[] = []
  const seen = new Set<string>()
  for (const row of rows) {
    const at = `CSV row ${companies.length + 2}`
    if (row.length !== columns.length) throw new Error(`${at}: expected ${columns.length} fields`)
    row.forEach((value, i) => {
      if (columns[i] !== 'old_name' && !value.trim()) throw new Error(`${at}: missing ${columns[i]}`)
    })
    const [company_number, name, old, state, incorporated, status, capital] = row
    if (!/^[A-Z]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}$/.test(company_number)) {
      throw new Error(`${at}: invalid company_number`)
    }
    if (seen.has(company_number)) throw new Error(`${at}: duplicate company_number ${company_number}`)
    seen.add(company_number)
    const date = new Date(incorporated)
    if (!/^\d{4}-\d\d-\d\d$/.test(incorporated) || !Number.isFinite(date.getTime()) ||
        date.toISOString().slice(0, 10) !== incorporated) {
      throw new Error(`${at}: invalid incorporated date`)
    }
    if (!/^\d+$/.test(capital) || !Number.isSafeInteger(Number(capital))) {
      throw new Error(`${at}: invalid paid_up_capital_inr`)
    }
    companies.push({
      company_number, name, old_name: old.trim() ? old : null, state, incorporated, status,
      paid_up_capital_inr: Number(capital),
    })
  }
  if (!companies.length) throw new Error('CSV has no company records')
  return companies
}
