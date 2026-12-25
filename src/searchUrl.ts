import { MAX_QUERY_LENGTH, type Filters } from './search/index.ts'
import { prepareName } from './search/names.ts'

export type SearchState = { query: string, filters: Filters }

function shareable(query: string) {
  if (query.length > MAX_QUERY_LENGTH || /[\r\n]/.test(query) || query.includes('\0')) return ''
  return prepareName(query).words.length ? query : ''
}

export function readSearch(url: URL, options: { states: string[], statuses: string[] }): SearchState {
  const params = url.searchParams
  const state = params.get('state') ?? ''
  const status = params.get('status') ?? ''
  const filters: Filters = {}
  if (options.states.includes(state)) filters.state = state
  if (options.statuses.includes(status)) filters.status = status
  return { query: shareable(params.get('q') ?? ''), filters }
}

export function searchUrl(current: URL, { query, filters }: SearchState) {
  const url = new URL(current)
  const values = { q: shareable(query), state: filters.state, status: filters.status }
  for (const [key, value] of Object.entries(values)) {
    if (value) url.searchParams.set(key, value)
    else url.searchParams.delete(key)
  }
  return url
}
