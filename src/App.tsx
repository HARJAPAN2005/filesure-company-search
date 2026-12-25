import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronDown, CircleDot, Database, FileWarning, MapPin, RotateCcw, Search, X } from 'lucide-react'
import type { createDirectory, Filters } from './search/index.ts'
import { Results } from './Results.tsx'
import { readSearch, searchUrl, type SearchState } from './searchUrl.ts'

type Directory = ReturnType<typeof createDirectory>
const pageSize = 20

export function App({ directory }: { directory: Directory | null }) {
  return (
    <>
      <header className="site-header">
        <div className="wrap flex items-center justify-between">
          <div className="brand flex items-center">
            <img src="/mark.svg" alt="" width="33" height="33" />FileSure
          </div>
          <span className="sample inline-flex items-center gap-2">
            <Database size={15} aria-hidden /> Sample data
          </span>
        </div>
      </header>
      <main className="wrap">
        <h1>Company Search</h1>
        {directory ? <Workspace directory={directory} /> : (
          <section className="empty panel" role="alert">
            <FileWarning aria-hidden />
            <h2>Company records are unavailable</h2>
            <p>We couldn’t read the sample directory. Refresh the page to try again.</p>
            <button className="action" onClick={() => window.location.reload()}>Refresh page</button>
          </section>
        )}
      </main>
    </>
  )
}

type FilterProps = {
  label: 'State' | 'Status'
  values: string[]
  value?: string
  onChange: (value: string) => void
}

function Filter({ label, values, value, onChange }: FilterProps) {
  const Icon = label === 'State' ? MapPin : CircleDot
  return (
    <label className={`filter control${value ? ' selected' : ''}`}>
      <span className="sr-only">{label}</span>
      <Icon size={17} aria-hidden />
      <select value={value ?? ''} onChange={e => onChange(e.target.value)}>
        <option value="">{label === 'State' ? 'All states' : 'All statuses'}</option>
        {values.map(item => <option key={item}>{item}</option>)}
      </select>
      <ChevronDown size={16} aria-hidden />
    </label>
  )
}

function Workspace({ directory }: { directory: Directory }) {
  const [{ query, filters }, setSearch] = useState(() => readSearch(new URL(location.href), directory))
  const editing = useRef(false)
  const [limit, setLimit] = useState(pageSize)
  const input = useRef<HTMLInputElement>(null)
  const result = useMemo(() => directory.search(query, filters), [directory, query, filters])
  const invalid = result.input === 'too-long' || result.input === 'punctuation'
  const browsing = result.input === 'empty' || result.input === 'whitespace'
  const filtering = Boolean(filters.state || filters.status)

  useEffect(() => {
    function restore() {
      const url = new URL(location.href)
      const next = readSearch(url, directory)
      const cleaned = searchUrl(url, next)
      if (url.href !== cleaned.href) history.replaceState(null, '', cleaned)
      editing.current = false
      setSearch(next)
      setLimit(pageSize)
    }
    restore()
    window.addEventListener('popstate', restore)
    return () => window.removeEventListener('popstate', restore)
  }, [directory])

  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return
      if (event.target instanceof HTMLElement &&
          (event.target.isContentEditable || event.target.closest('input, select, textarea'))) return
      event.preventDefault()
      input.current?.focus()
    }
    window.addEventListener('keydown', focusSearch)
    return () => window.removeEventListener('keydown', focusSearch)
  }, [])

  function update(next: SearchState, typing = false) {
    setLimit(pageSize)
    setSearch(next)
    const url = searchUrl(new URL(location.href), next)
    if (url.href === location.href) return
    // One entry per editing session. Filters, examples and clear actions stand alone.
    if (typing && editing.current) history.replaceState(null, '', url)
    else history.pushState(null, '', url)
    editing.current = typing && Boolean(next.query)
  }

  function changeFilters(next: Filters) {
    update({ query, filters: next })
  }

  function clearQuery() {
    update({ query: '', filters })
    input.current?.focus()
  }

  function clearFilters() {
    changeFilters({})
    input.current?.focus()
  }

  return (
    <>
      <search aria-label="Company directory">
        <div className="controls grid">
          <div className="search-box control flex items-center">
            <Search size={21} aria-hidden />
            <input
              ref={input} type="search" autoComplete="off" spellCheck={false}
              aria-label="Search by company name, former name or company number (CIN)"
              aria-keyshortcuts="/" enterKeyHint="search" aria-invalid={invalid}
              aria-describedby={invalid ? 'search-help' : undefined}
              placeholder="Company name, former name or CIN"
              value={query} onChange={e => update({ query: e.target.value, filters }, true)}
              onBlur={() => { editing.current = false }}
              onKeyDown={e => {
                if (e.nativeEvent.isComposing) return
                if (e.key === 'Enter') editing.current = false
                if (e.key === 'Enter' && window.matchMedia('(pointer: coarse)').matches) {
                  e.currentTarget.blur()
                }
                if (e.key === 'Escape') {
                  e.preventDefault()
                  clearQuery()
                }
              }}
            />
            {query ? (
              <button type="button" className="icon-btn" onClick={clearQuery} aria-label="Clear search">
                <X size={18} aria-hidden />
              </button>
            ) : <kbd aria-hidden>/</kbd>}
          </div>
          <Filter label="State" value={filters.state} values={directory.states}
            onChange={state => changeFilters({ ...filters, state })} />
          <Filter label="Status" value={filters.status} values={directory.statuses}
            onChange={status => changeFilters({ ...filters, status })} />
        </div>
        {browsing && !filtering && (
          <div className="examples flex items-center flex-wrap">
            <span>Try</span>
            {['Manthan Logistics', 'Everline Foods', 'U26441RJ1988PLC100137'].map(example =>
              <button key={example} onClick={() => {
                update({ query: example, filters })
                input.current?.focus()
              }}>{example}</button>
            )}
          </div>
        )}
        {filtering && !result.excludedByFilters && (
          <button className="reset inline-flex items-center gap-1.5" onClick={clearFilters}>
            <RotateCcw size={14} aria-hidden /> Clear filters
          </button>
        )}
      </search>
      <Results query={query} result={result} limit={limit} showMore={() => setLimit(limit + pageSize)}
        clearFilters={clearFilters} clearQuery={clearQuery} />
    </>
  )
}
