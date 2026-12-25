import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, CircleAlert, Copy, Info, ListFilter, MapPin, SearchX } from 'lucide-react'
import { MAX_QUERY_LENGTH, type Match, type SearchResult } from './search/index.ts'
import { correctedQuery, duplicateCount, highlights } from './presentation.ts'

const dates = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC',
})
const rupees = new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0, minimumFractionDigits: 0,
})
const countLabel = (count: number) => `${count} ${count === 1 ? 'company' : 'companies'}`

type Props = {
  query: string
  result: SearchResult
  limit: number
  showMore: () => void
  clearFilters: () => void
  clearQuery: () => void
}

function emptyMessage({ input, excludedByFilters, total }: SearchResult) {
  if (input === 'too-long') return {
    icon: CircleAlert, title: 'Search is too long',
    advice: `Shorten your search to ${MAX_QUERY_LENGTH} characters or fewer.`,
  }
  if (input === 'punctuation') return {
    icon: CircleAlert, title: 'Enter a name or company number',
    advice: 'Include at least one letter or number in your search.',
  }
  if (excludedByFilters) return {
    icon: ListFilter, title: 'No results with these filters',
    advice: `Clear the filters to review ${total} ${total === 1 ? 'result' : 'results'}.`,
  }
  return {
    icon: SearchX, title: 'No companies found',
    advice: 'Check the spelling, try fewer words or enter the company number.',
  }
}

function explanation(result: SearchResult, query: string) {
  const correction = result.matches[0]?.correction
  if (correction?.type === 'identifier') {
    return `No exact company number found for ${correction.from}. ` + (result.filteredTotal === 1
      ? 'Check the suggested CIN below before using it.'
      : 'Check the suggested CINs below before using one.')
  }
  if (correction?.type === 'spelling') {
    const interpreted = correctedQuery(query, result.matches[0])
    return interpreted ? `Showing results for “${interpreted}”`
      : `Showing results for “${correction.to}” instead of “${correction.from}”.`
  }
  return ''
}

function markedValue(query: string, match: Match) {
  const { value } = match
  const parts = []
  let cursor = 0
  for (const { start, end } of highlights(query, match)) {
    if (start < cursor) continue
    parts.push(value.slice(cursor, start), <mark key={start}>{value.slice(start, end)}</mark>)
    cursor = end
  }
  return [...parts, value.slice(cursor)]
}

function CompanyRow({ query, match, copied, onCopy }: {
  query: string
  match: Match
  copied: boolean
  onCopy: (number: string, element: HTMLElement) => void
}) {
  const number = useRef<HTMLElement>(null)
  const { company, field, kind } = match
  const cin = company.company_number
  const marked = markedValue(query, match)
  return (
    <tr role="row">
      <th role="rowheader" scope="row">
        <div className="legal-name">{field === 'name' ? marked : company.name}</div>
        {field === 'old_name' && <p className="former">Formerly <strong>{marked}</strong></p>}
        {kind === 'suggestion' && <span className="suggested-label">Suggested CIN</span>}
        <div className="identifier flex items-center">
          <code ref={number}>{field === 'company_number' ? marked : cin}</code>
          <button className="icon-btn copy" data-copied={copied}
            aria-label={`Copy ${kind === 'suggestion' ? 'suggested ' : ''}company number ${cin}`}
            title="Copy company number" onClick={() => onCopy(cin, number.current!)}>
            {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
          </button>
        </div>
      </th>
      <td role="cell" className="state"><MapPin size={14} aria-hidden />{company.state}</td>
      <td role="cell" className="date">
        <span className="mobile-label" aria-hidden>Incorporated</span>
        <time dateTime={company.incorporated}>{dates.format(new Date(company.incorporated))}</time>
      </td>
      <td role="cell" className="status">
        <span className="badge inline-flex items-center" data-status={company.status}>{company.status}</span>
      </td>
      <td role="cell" className="capital">
        <span className="mobile-label" aria-hidden>Paid-up capital</span>
        {rupees.format(company.paid_up_capital_inr)}
      </td>
    </tr>
  )
}

export function Results({ query, result, limit, showMore, clearFilters, clearQuery }: Props) {
  const [announcement, setAnnouncement] = useState('')
  const [feedback, setFeedback] = useState<{ copied?: string, text: string } | null>(null)
  const body = useRef<HTMLTableSectionElement>(null)
  const count = result.filteredTotal
  const visible = Math.min(limit, count)
  const suggested = result.matches[0]?.kind === 'suggestion'
  const heading = suggested ? `${count} possible ${count === 1 ? 'match' : 'matches'}` : countLabel(count)
  const note = explanation(result, query)
  const duplicates = duplicateCount(query, result.matches)
  const hint = duplicates ? `${duplicates} share the same registered name. Compare incorporation dates and CINs.` : ''
  const empty = emptyMessage(result)
  const message = count ? `${heading}. Showing ${visible}. ${note} ${hint}` : `${empty.title}. ${empty.advice}`

  // Only announcements wait for a pause in typing. Results render immediately.
  useEffect(() => {
    const timer = setTimeout(() => setAnnouncement(message), 350)
    return () => clearTimeout(timer)
  }, [message])

  useEffect(() => {
    if (!feedback) return
    const timer = setTimeout(() => setFeedback(null), feedback.copied ? 1800 : 4000)
    return () => clearTimeout(timer)
  }, [feedback])

  async function copy(cin: string, element: HTMLElement) {
    try {
      await navigator.clipboard.writeText(cin)
      setFeedback({ copied: cin, text: 'Company number copied' })
    } catch {
      if (element.isConnected) window.getSelection()?.selectAllChildren(element)
      setFeedback({ text: 'Couldn’t copy automatically. Select and copy the number manually.' })
    }
  }

  return (
    <section className="results" aria-label="Company results">
      <div className="sr-only" role="status" aria-atomic="true">{announcement}</div>
      {count === 0 ? (
        <div className="empty panel">
          <empty.icon aria-hidden />
          <h2>{empty.title}</h2>
          <p id="search-help">{empty.advice}</p>
          <button className="action" onClick={result.excludedByFilters ? clearFilters : clearQuery}>
            {result.excludedByFilters ? 'Clear filters' : 'Clear search'}
          </button>
        </div>
      ) : (
        <>
          {note && (
            <p className={`notice flex items-start gap-2${suggested ? ' caution' : ''}`}>
              {suggested ? <CircleAlert size={18} aria-hidden /> : <Info size={18} aria-hidden />}
              {note}
            </p>
          )}
          <div className="results-bar flex items-center flex-wrap">
            <h2>{heading}</h2>
            {hint && <p className="duplicate-hint">{hint}</p>}
            {count > visible && <span>Showing 1–{visible}</span>}
          </div>
          <div className="panel">
            <table role="table" aria-label={suggested ? 'Possible company number matches' : 'Companies'}>
              <thead role="rowgroup">
                <tr role="row">
                  <th role="columnheader" scope="col">Company name</th>
                  <th role="columnheader" scope="col">State</th>
                  <th role="columnheader" scope="col">Incorporated</th>
                  <th role="columnheader" scope="col">Status</th>
                  <th role="columnheader" scope="col">Paid-up capital</th>
                </tr>
              </thead>
              <tbody role="rowgroup" ref={body}>
                {result.matches.slice(0, limit).map(match =>
                  <CompanyRow key={match.company.company_number} query={query} match={match}
                    copied={feedback?.copied === match.company.company_number} onCopy={copy} />
                )}
              </tbody>
            </table>
            {visible < count && (
              <div className="more flex flex-col items-center gap-2">
                <button className="action" onClick={event => {
                  showMore()
                  if (event.detail === 0) requestAnimationFrame(() => {
                    body.current?.rows[visible]?.querySelector('button')?.focus()
                  })
                }}>Show more <ChevronDown size={16} aria-hidden /></button>
                <span>Showing {visible} of {count}</span>
              </div>
            )}
          </div>
        </>
      )}
      <div role="status" aria-atomic="true">
        {feedback && <div className="toast flex items-center gap-2">
          {feedback.copied ? <Check size={18} aria-hidden /> : <CircleAlert size={18} aria-hidden />}
          {feedback.text}
        </div>}
      </div>
    </section>
  )
}
