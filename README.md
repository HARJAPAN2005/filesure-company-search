# FileSure — Company Search

[Open the live directory](https://filesure-company-search-alpha.vercel.app/) · [Compare two active Manthan Logistics companies in Telangana](https://filesure-company-search-alpha.vercel.app/?q=Manthan+Logistics&state=Telangana&status=Active)

Find an Indian company by its registered name, a former name or its company identification number (CIN). The [600 records](companies.csv) are fictional samples supplied for the FileSure assignment.

## Identifying the right company

**308 of the 600 records share a registered name with another company.** Even after filtering Manthan Logistics to Active companies in Telangana, two identical names remain. The incorporation dates (23 Oct 1997 and 05 Dec 2000) and copyable CINs distinguish the two entities.

Desktop rows align the fields for comparison. On phones, each result keeps the full name, CIN, state, status and incorporation date together. A single hint calls out repeated names on specific searches.

<p>
  <img src="docs/images/desktop.png" width="74%" alt="Seven Manthan Logistics results with aligned incorporation dates and CINs">
  <img src="docs/images/mobile.png" width="23%" alt="Two active Telangana companies with the same name and different incorporation dates">
</p>

## Try these searches

| Query | What to look for |
| --- | --- |
| `Manthan Logistics` | Seven results. Filter by Telangana and Active to compare two namesakes, or Delhi to see how to recover hidden matches. |
| `Everline Foods` | Quillon Agro India Private Limited appears with its matching former name. |
| `Bluepaek Infra India Limited` | The correction notice shows “Bluepeak Infra India Limited” and preserves the original input. |
| `U26441RJ1988PLC100137` | One exact match for Bluepeak Infra India Limited. |
| `U26441RJ1988PLC100138` | A possible CIN correction with a warning to check the number. |
| `indra` | Direct Indrayani matches take precedence over spelling guesses. |

Press `/` to focus search and `Esc` to clear it. Copy the browser URL to share a query and its state and status filters. An empty search browses the directory. Punctuation-only input, queries over 200 characters, no matches and matches hidden by filters each have separate recovery guidance.

## How search works

React and TypeScript render the interface. Vite bundles the CSV and the local Inter fonts. At this size, parsing and indexing once in the browser keeps searches local and avoids a backend. Tailwind CSS, responsive table styles and Lucide icons provide the presentation.

1. Normalize case, whitespace, punctuation, `Pvt`, `Ltd` and parentheses around India. Preserve the original display values and legal qualifiers.
2. Match all query words within a single current or former name. Full names lead, followed by complete tokens, prefixes and longer substrings. Natural order wins within each category. Current names win ties with former names. A full historical match beats a loose current match.
3. Only when direct matching finds nothing, consider one insertion, deletion, substitution or adjacent swap in one unknown word. Protect valid prefixes and legal terms. An ambiguous correction produces no guess.
4. Handle CINs separately. Exact numbers, prefixes and six-digit registration segments are direct lookups. A near-complete number one edit away is labelled as a suggestion. Always verify the full CIN.
5. Keep one result per CIN, including all namesakes. Apply both filters after ranking and show 20 results at a time. Status and capital have no influence on relevance.

## Run locally

Use Node.js 24 and npm. Node 22.18 or later on the 22.x line is also supported by the manifest.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite.

| Command | Purpose |
| --- | --- |
| `npm test` | Run the CSV, search, URL and presentation tests |
| `npm run typecheck` | Check strict TypeScript types |
| `npm run lint` | Run ESLint with zero warnings allowed |
| `npm run benchmark` | Time indexing and representative in-memory searches |
| `npm run benchmark -- --sweep` | Generate single edits across the first two words of each name |
| `node scripts/evaluate.mjs` | Run a seeded evaluation with varied edits, ambiguous queries and negative cases |
| `npm run build` | Type-check and write the static application to `dist/` |
| `npm run preview` | Serve the production build locally |

## Project map

- [src/data.ts](src/data.ts) validates the CSV. [src/main.tsx](src/main.tsx) initializes the directory.
- [src/search/](src/search/) contains normalization, one-edit checks and deterministic ranking, independent of React.
- [src/App.tsx](src/App.tsx) and [src/Results.tsx](src/Results.tsx) handle controls and results. [src/presentation.ts](src/presentation.ts) and [src/searchUrl.ts](src/searchUrl.ts) handle match explanations and shareable URLs.
- [tests/](tests/) contains dataset-wide and synthetic regression tests. [scripts/](scripts/) contains the benchmarks and a Chromium accessibility check.

## Trade-offs and review

The generated typo tests measure controlled edits. They cannot predict general search accuracy. For example, `Blue Peak Infra` needs word joining, and `Manthan Logistix` exceeds the edit budget. A valid prefix can also block a correction, as in `Aaro` for `Agro`. A useful next step would be to evaluate word joining against labelled positive and negative searches before relaxing these rules.

During review, the mobile layout showed a capital value whose column header was missing from the accessibility tree. Restricting the column-hiding rule to tablet widths restored the association. The [header check](scripts/verify-headers.mjs) exports `verifyHeaders(page)` for a Playwright Chromium page with the unfiltered directory loaded.

## AI-assisted development

AI assisted with dataset analysis, implementation and testing. Iterative review of real search results, screenshots and browser behaviour guided the ranking decisions and accessibility fix.
