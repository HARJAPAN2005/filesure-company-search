# FileSure — Search engine implementation complete

**All 102 automated tests passed.** The project foundation, CSV ingestion, deterministic search engine, filtering, correction metadata and reproducible benchmark are implemented in FileSure-Company-Search.

The original CSV remains byte-for-byte unchanged. No deployment, publishing, Git commit or application UI implementation has been performed.

## 1. Validation summary

| Check                                | Actual result              | Status        |
| ------------------------------------ | -------------------------- | ------------- |
| Clean dependency installation        | 156 packages installed     | ✅ PASS        |
| Automated tests                      | 102/102                    | ✅ PASS        |
| Exact company-number lookups         | 600/600                    | ✅ PASS        |
| Registered-name groups               | 424/424                    | ✅ PASS        |
| Previous-name relationships          | 90/90                      | ✅ PASS        |
| Duplicate-name records preserved     | 308/308                    | ✅ PASS        |
| State and status combinations        | 40/40                      | ✅ PASS        |
| Single-digit CIN correction checks   | 600/600                    | ✅ PASS        |
| Generated name typo regression cases | 1,924/1,924                | ✅ PASS        |
| Extended typo recovery benchmark     | 29,301/29,301              | ✅ PASS        |
| Strict TypeScript                    | Zero errors                | ✅ PASS        |
| ESLint                               | Zero errors or warnings    | ✅ PASS        |
| Production build                     | Successful                 | ✅ PASS        |
| Original CSV integrity               | SHA-256 unchanged          | ✅ PASS        |
| Development module transformation    | All seven modules loaded   | ✅ PASS        |
| Browser preview                      | Local connection timed out | ⚠️ Unverified |

The development server started successfully. Browser rendering remains unverified because the local browser connection timed out. I independently verified the Vite development transformations and production build.

---

# 2. Re-evaluation of `indra` and partial searches

Your observation identified an actual weakness in the original proposed approach.

I examined the normalized vocabulary for conflicts between legitimate prefixes and possible spelling corrections.

| Query    | Legitimate matches | Potential incorrect correction       |
| -------- | ------------------ | ------------------------------------ |
| `indra`  | Indrayani          | India or Infra                       |
| `indr`   | Indrayani          | India or Infra under wider tolerance |
| `indray` | Indrayani          | India or Infra under wider tolerance |
| `aaro`   | Aarohan            | Agro                                 |
| `aaroh`  | Aarohan            | Agro under wider tolerance           |
| `infia`  | No direct match    | Ambiguous between India and Infra    |

### Actual implemented behaviour

| Query    | Results | Current names | Previous names | Corrections |
| -------- | ------- | ------------- | -------------- | ----------- |
| `indra`  | 33      | 28            | 5              | 0           |
| `indr`   | 33      | 28            | 5              | 0           |
| `indray` | 33      | 28            | 5              | 0           |
| `aaro`   | 19      | 17            | 2              | 0           |
| `infia`  | 0       | 0             | 0              | 0           |

**Spelling correction is now a fallback across the entire directory.**

If legitimate direct matches exist, the engine does not introduce spelling corrections.

This also applies when filters exclude those legitimate matches. Filtering cannot silently cause the engine to reinterpret the original query.

---

# 3. Project foundation

## Technology and dependencies

| Technology        | Installed version |
| ----------------- | ----------------- |
| React             | 19.3.1            |
| React DOM         | 19.3.1            |
| TypeScript        | 6.0.3             |
| Vite              | 8.4.2             |
| Vitest            | 4.1.10            |
| Tailwind CSS      | 4.3.5             |
| Lucide React      | 1.31.0            |
| ESLint            | 10.4.0            |
| TypeScript ESLint | 8.65.0            |

The installed Node.js version is `24.19.0`.

The npm registry was inaccessible from the execution environment. I used locally cached npm packages, pinned compatible versions, generated a lockfile and verified a clean offline `npm ci`.

A fresh installation using the public npm registry has not been independently verified.

### Additional dependency decisions

- `@vitejs/plugin-react` provides React integration.
- `@tailwindcss/vite` integrates Tailwind with Vite.
- ESLint and TypeScript ESLint provide static analysis.
- React and Node type packages support strict type checking.

I implemented a small, tested CSV reader rather than introducing an additional parsing dependency. It supports quoted fields, escaped quotes, embedded commas, multiline fields and BOM handling.

There are no fuzzy-search libraries, backend services, databases, external APIs or state-management dependencies.

---

# 4. Search architecture

The search engine operates independently of React.

\#chatgpt-mermaid-\_r_833\_{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-size:14px;fill:rgb(255, 255, 255);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_833\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_833\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_833\_ .error-icon{fill:rgba(255, 255, 255, 0.03137254901960784);}#chatgpt-mermaid-\_r_833\_ .error-text{fill:rgb(255, 255, 255);stroke:rgb(255, 255, 255);}#chatgpt-mermaid-\_r_833\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_833\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_833\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_833\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_833\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_833\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_833\_ .marker{fill:rgba(255, 255, 255, 0.4980392156862745);stroke:rgba(255, 255, 255, 0.4980392156862745);}#chatgpt-mermaid-\_r_833\_ .marker.cross{stroke:rgba(255, 255, 255, 0.4980392156862745);}#chatgpt-mermaid-\_r_833\_ svg{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-size:14px;}#chatgpt-mermaid-\_r_833\_ p{margin:0;}#chatgpt-mermaid-\_r_833\_ .label{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:rgb(255, 255, 255);}#chatgpt-mermaid-\_r_833\_ .cluster-label text{fill:rgb(255, 255, 255);}#chatgpt-mermaid-\_r_833\_ .cluster-label span{color:rgb(255, 255, 255);}#chatgpt-mermaid-\_r_833\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_833\_ .label text,#chatgpt-mermaid-\_r_833\_ span{fill:rgb(255, 255, 255);color:rgb(255, 255, 255);}#chatgpt-mermaid-\_r_833\_ .node rect,#chatgpt-mermaid-\_r_833\_ .node circle,#chatgpt-mermaid-\_r_833\_ .node ellipse,#chatgpt-mermaid-\_r_833\_ .node polygon,#chatgpt-mermaid-\_r_833\_ .node path{fill:rgb(26, 40, 61);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_833\_ .rough-node .label text,#chatgpt-mermaid-\_r_833\_ .node .label text,#chatgpt-mermaid-\_r_833\_ .image-shape .label,#chatgpt-mermaid-\_r_833\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_833\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_833\_ .rough-node .label,#chatgpt-mermaid-\_r_833\_ .node .label,#chatgpt-mermaid-\_r_833\_ .image-shape .label,#chatgpt-mermaid-\_r_833\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_833\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_833\_ .root .anchor path{fill:rgba(255, 255, 255, 0.4980392156862745)!important;stroke-width:0;stroke:rgba(255, 255, 255, 0.4980392156862745);}#chatgpt-mermaid-\_r_833\_ .arrowheadPath{fill:rgba(255, 255, 255, 0.4980392156862745);}#chatgpt-mermaid-\_r_833\_ .edgePath .path{stroke:rgba(255, 255, 255, 0.4980392156862745);stroke-width:1px;}#chatgpt-mermaid-\_r_833\_ .flowchart-link{stroke:rgba(255, 255, 255, 0.4980392156862745);fill:none;}#chatgpt-mermaid-\_r_833\_ .edgeLabel{background-color:rgba(24, 24, 24, 1);text-align:center;}#chatgpt-mermaid-\_r_833\_ .edgeLabel p{background-color:rgba(24, 24, 24, 1);}#chatgpt-mermaid-\_r_833\_ .edgeLabel rect{opacity:0.5;background-color:rgba(24, 24, 24, 1);fill:rgba(24, 24, 24, 1);}#chatgpt-mermaid-\_r_833\_ .labelBkg{background-color:rgba(24, 24, 24, 0.5);}#chatgpt-mermaid-\_r_833\_ .cluster rect{fill:rgba(255, 255, 255, 0.03137254901960784);stroke:rgba(255, 255, 255, 0.082);stroke-width:1px;}#chatgpt-mermaid-\_r_833\_ .cluster text{fill:rgb(255, 255, 255);}#chatgpt-mermaid-\_r_833\_ .cluster span{color:rgb(255, 255, 255);}#chatgpt-mermaid-\_r_833\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-size:12px;background:rgba(255, 255, 255, 0.03137254901960784);border:1px solid rgba(255, 255, 255, 0.082);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_833\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(255, 255, 255);}#chatgpt-mermaid-\_r_833\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_833\_ .icon-shape,#chatgpt-mermaid-\_r_833\_ .image-shape{background-color:rgba(24, 24, 24, 1);text-align:center;}#chatgpt-mermaid-\_r_833\_ .icon-shape p,#chatgpt-mermaid-\_r_833\_ .image-shape p{background-color:rgba(24, 24, 24, 1);padding:2px;}#chatgpt-mermaid-\_r_833\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_833\_ .image-shape .label rect{opacity:0.5;background-color:rgba(24, 24, 24, 1);fill:rgba(24, 24, 24, 1);}#chatgpt-mermaid-\_r_833\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_833\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_833\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_833\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_833\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_833\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_833\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_833\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_833\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_833\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_833\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_833\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_833\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_833\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_833\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_833\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_833\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_833\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_833\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_833\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(153, 206, 255);}#chatgpt-mermaid-\_r_833\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(153, 206, 255);}#chatgpt-mermaid-\_r_833\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_833\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_833\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(0, 14, 26);stroke:rgb(26, 62, 95);stroke-width:1px;}#chatgpt-mermaid-\_r_833\_ .node rect,#chatgpt-mermaid-\_r_833\_ .node circle,#chatgpt-mermaid-\_r_833\_ .node ellipse,#chatgpt-mermaid-\_r_833\_ .node polygon,#chatgpt-mermaid-\_r_833\_ .node path{fill:rgb(0, 40, 77);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_833\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_833\_ .mermaid-decision .label-container{fill:rgb(0, 14, 26);stroke:rgb(26, 62, 95);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_833\_ .edgePaths .flowchart-link{stroke:rgba(255, 255, 255, 0.498);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_833\_ .marker{fill:rgba(255, 255, 255, 0.498);stroke:rgba(255, 255, 255, 0.498);}#chatgpt-mermaid-\_r_833\_ :root{--mermaid-font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;}Original CSVParse and validatePrepare names and vocabularyUser queryValidate inputBrowse directoryValidation resultIdentifier or nameExact, segment or prefixIndependent name matchingDirect matchesRank unique companiesConservative correctionApply filtersTyped search resultEmptyInvalid or too longValidIdentifierNameYesNo

## 4.1 CSV ingestion

Source — data.ts

The loader validates:

- Exact expected CSV header.
- Required fields.
- Company-number structure and uniqueness.
- Valid calendar dates.
- Nonnegative, safe integer capital values.
- Column counts.
- Correct quotation syntax.
- Empty datasets.

Missing previous names become `null`.

Original display strings remain available, company numbers remain strings, and search preparation does not mutate source records.

## 4.2 Normalization

Source — names.ts

The engine supports the following transformations.

| Input              | Search interpretation |
| ------------------ | --------------------- |
| `BLUEPEAK`         | `bluepeak`            |
| `Bluepeak   Infra` | `bluepeak infra`      |
| `Pvt Ltd`          | `private limited`     |
| `Pvt. Ltd.`        | `private limited`     |
| `Pvt.Ltd.`         | `private limited`     |
| `(India)`          | `india`               |
| `Bluepeak-Infra`   | `bluepeak infra`      |

The original name is retained separately.

`Private`, `Limited` and `India` remain meaningful search qualifiers.

## 4.3 Ranking behaviour

Source — index.ts

The ranking rules are explicitly defined in a small priority table.

| Priority | Match category                        |
| -------- | ------------------------------------- |
| 0        | Exact or normalized full name         |
| 1        | Complete words in natural order       |
| 2        | Complete words in reordered sequence  |
| 3        | Prefixes in natural order             |
| 4        | Reordered prefixes                    |
| 5        | Substrings of sufficiently long words |
| 6        | Reordered substrings                  |

Within equivalent match categories:

1. Current registered names precede previous names.
2. Literal spelling precedes equivalent normalized spelling.
3. Registered name determines alphabetical order.
4. Company number breaks remaining ties.

This means an exact historical match can outrank a partial current-name match.

Active status and paid-up capital have no influence on relevance.

### Why this is maintainable

The relevant ranking behaviour can be modified directly in the `priority` table and `compare()` function.

There are no arbitrary weighted similarity percentages or dataset-specific scoring exceptions.

## 4.4 Typo tolerance

Source — oneEdit.ts

The implementation supports:

- Insertion.
- Deletion.
- Substitution.
- Adjacent transposition.

It compares the strings from their first differing character without building a full edit-distance matrix.

The final correction policy is intentionally conservative.

| Condition                                                | Behaviour                            |
| -------------------------------------------------------- | ------------------------------------ |
| Direct matches exist                                     | No fuzzy expansion                   |
| Known vocabulary prefix                                  | Protected from correction            |
| Standalone token shorter than five characters            | No correction                        |
| Three or four-letter token with meaningful exact context | One unambiguous correction permitted |
| Multiple unknown words                                   | No correction                        |
| Multiple equally plausible replacement words             | No correction                        |
| Legal qualifiers                                         | Protected from correction            |
| More than one edit                                       | No correction                        |

This is stricter than the initial proposal allowing two edits for long words. The measured single-edit recovery results support keeping the simpler policy for this iteration.

---

# 5. Company-number safety

Company-number matching follows a separate path.

| Match type                                | Behaviour                              |
| ----------------------------------------- | -------------------------------------- |
| Exact full company number                 | Confirmed exact match                  |
| Formatted company number                  | Normalize permitted separators         |
| Meaningful identifier prefix              | Prefix match                           |
| Exact six-digit registration segment      | Segment match                          |
| 20–22 character candidate with one edit   | Explicit suggestion                    |
| Short, incorrect numeric fragment         | No correction                          |
| Multiple possible full-number corrections | Return separately labelled suggestions |

### Actual correction metadata

For the deliberately mistyped identifier `U26441RJ1988PLC100138`, the engine returned the following metadata.

```json
{
  "field": "company_number",
  "value": "U26441RJ1988PLC100137",
  "kind": "suggestion",
  "correction": {
    "type": "identifier",
    "from": "U26441RJ1988PLC100138",
    "to": "U26441RJ1988PLC100137"
  }
}
```

The returned company is Bluepeak Infra India Limited.

The TypeScript contract requires identifier suggestions to carry correction metadata. The upcoming UI can therefore display an explicit message such as:

> **Possible company number match**\
> We couldn't find U26441RJ1988PLC100138. Did you mean U26441RJ1988PLC100137?

The separate `kind` also prevents a prefix or registration-segment match from being confused with an exact full identifier.

---

# 6. Search result contract

The complete contract is defined in index.ts.

The future React interface will use a small API.

```typescript
const directory = createDirectory(parseCompanies(csv))

const result = directory.search("Manthan Logistics", {
  state: "Telangana",
  status: "Active",
})
```

The actual response characteristics are:

| Property            | Value                        |
| ------------------- | ---------------------------- |
| `input`             | `valid`                      |
| `total`             | 7                            |
| `filteredTotal`     | 2                            |
| `excludedByFilters` | `false`                      |
| `matches`           | Two distinct company records |

Each match retains:

- Original company data.
- Matching field.
- Original matched value.
- Match category.
- Correction metadata when applicable.

### Input and empty-result handling

| Input                       | State         | Result                             |
| --------------------------- | ------------- | ---------------------------------- |
| Empty string                | `empty`       | Browse all 600                     |
| Whitespace only             | `whitespace`  | Browse with active filters         |
| `!!!`                       | `punctuation` | Zero results with validation state |
| `zzzz`                      | `valid`       | Genuine no-result state            |
| `Manthan Logistics` + Delhi | `valid`       | Seven matches excluded by filters  |
| 10,000 characters           | `too-long`    | Immediate validation response      |

The maximum query length is 200 characters.

These states give the upcoming interface enough information to display different recovery messages for incorrect input, unsuccessful searches and restrictive filters.

---

# 7. Actual challenging search results

The following results were obtained by executing the implemented search engine against the original CSV.

Six-digit identifier endings are used below for readability.

| #  | Query                                         | Results | Actual outcome                                                    |
| -- | --------------------------------------------- | ------- | ----------------------------------------------------------------- |
| 1  | `indra`                                       | 33      | 28 registered and five former Indrayani names                     |
| 2  | `aaro`                                        | 19      | Aarohan matches without Agro corrections                          |
| 3  | `infia`                                       | 0       | Ambiguous correction rejected                                     |
| 4  | `Bluepeak Infra India Limited`                | 1       | Rajasthan public company, `100137`                                |
| 5  | `Bluepeak Infra India Pvt.Ltd.`               | 1       | Tamil Nadu private company, `150690`                              |
| 6  | `Bluepaek Infra India Limited`                | 1       | Corrected to Bluepeak, `100137`                                   |
| 7  | `Manthan Logistics`                           | 7       | All seven matching legal entities preserved                       |
| 8  | `Logistics Manthan`                           | 7       | Same seven entities through reordered matching                    |
| 9  | `Manthan Logistics Private Limited`           | 6       | Five exact matches, followed by the India variant                 |
| 10 | `Vasundhara Chemicals`                        | 5       | All five Vasundhra Chemicals companies                            |
| 11 | `Manthan Logstics`                            | 7       | All seven Logistics matches recovered                             |
| 12 | `Indrayani Packaging (India) Private Limited` | 2       | Literal Delhi record `106302` first                               |
| 13 | `Indrayani Healthcare Private Limited`        | 5       | Two exact current, two exact former and one broader India variant |
| 14 | `Aarohan Foods Pvt Ltd`                       | 4       | Two normalized registered and two previous-name matches           |
| 15 | `Rangoliya Steels Pvt Ltd`                    | 4       | Three historical matches before a broader current-name variant    |
| 16 | `Everline Foods Private Limited`              | 1       | Quillon Agro India Private Limited, `100411`                      |
| 17 | `Evrline Foods`                               | 1       | Corrected previous-name match, `100411`                           |
| 18 | `Orchidale Trading Private Limited`           | 2       | Exact historical match `167815` ranked first                      |
| 19 | `peak soft`                                   | 4       | Four Bluepeak Software records                                    |
| 20 | `Manthan Packaging`                           | 0       | No manufactured cross-field match                                 |
| 21 | `Quillon gro India Private Limited`           | 2       | Both Quillon Agro India records recovered                         |
| 22 | `U801`                                        | 4       | Four genuine identifier prefixes                                  |
| 23 | `100137`                                      | 1       | Exact registration-segment match                                  |
| 24 | `U26441 RJ 1988 PLC 100137`                   | 1       | Exact formatted identifier match                                  |
| 25 | `U26441RJ1988PLC100138`                       | 1       | Labelled identifier suggestion                                    |
| 26 | `U26441RJ1988PLC100173`                       | 1       | Labelled transposition correction                                 |
| 27 | `100001`                                      | 0       | No unsafe numeric correction                                      |

### A particularly important result

Searching `Manthan Logistics` with Telangana and Active selected produces these two records.

| Field           | Company 1                         | Company 2                         |
| --------------- | --------------------------------- | --------------------------------- |
| Registered name | Manthan Logistics Private Limited | Manthan Logistics Private Limited |
| State           | Telangana                         | Telangana                         |
| Status          | Active                            | Active                            |
| Incorporated    | 23 Oct 1997                       | 5 Dec 2000                        |
| Paid-up capital | ₹4.29 Cr                          | ₹3.28 Cr                          |
| Company number  | `U16488TG1997PTC100685`           | `U98736TG2000PTC157129`           |

This confirms the importance of showing incorporation dates and company numbers in the upcoming interface.

---

# 8. Automated testing

I wrote the regression suites before implementing the search modules. The initial execution failed because the implementation modules did not yet exist.

The completed test suite consists of three files.

| Test file          | Tests   | Coverage                                                      |
| ------------------ | ------- | ------------------------------------------------------------- |
| regression.test.ts | 71      | Original scenarios, spelling, ranking, filters and edge cases |
| dataset.test.ts    | 9       | Dataset-wide correctness and generated variants               |
| synthetic.test.ts  | 22      | Generalization, malformed CSV and ambiguous records           |
| **Total**          | **102** | **All passed**                                                |

The dataset-wide tests independently read the original CSV to establish expected identities and company groups.

They also verify:

- Reversing source order produces the same search ordering.
- Searches leave the original records unchanged.
- Matching through multiple fields does not duplicate a company.
- Financial values and operational status cannot influence genuine ranking ties.
- Existing prefixes remain protected even when filters remove every match.

Synthetic records exist exclusively in test files.

## 8.1 Generated typo recovery

The extended benchmark generated reproducible edits across the first two words of distinct current and previous names.

For each generated query, recovery required **every company belonging to the original name to appear in the results**.

| Edit operation         | Attempted  | Recovered  |
| ---------------------- | ---------- | ---------- |
| Deletion               | 7,609      | 7,609      |
| Insertion              | 7,609      | 7,609      |
| Substitution           | 7,590      | 7,590      |
| Adjacent transposition | 6,493      | 6,493      |
| **Total**              | **29,301** | **29,301** |

**Measured recovery rate: 100% on this generated suite.**

This is a controlled recall measurement. It does not establish universal search accuracy or real-world precision. Insertions and substitutions use a fixed character, and repeated spellings generated from different edit positions are counted as separate trials.

---

# 9. Performance benchmark

Source — benchmark.ts

The benchmark runs against the real dataset using Node.js.

| Measurement                | Actual result |
| -------------------------- | ------------- |
| Companies                  | 600           |
| Representative queries     | 33            |
| Warm-up rounds             | 10            |
| Measured rounds            | 100           |
| Total timed searches       | 3,300         |
| CSV parsing and indexing   | 11.93 ms      |
| Median search latency      | 0.0710 ms     |
| 95th percentile latency    | 0.2605 ms     |
| 99th percentile latency    | 0.3352 ms     |
| 10,000-character input p95 | 0.0004 ms     |

### Selected per-query measurements

| Query                           | p95 latency |
| ------------------------------- | ----------- |
| Exact formatted CIN             | 0.0089 ms   |
| `indra`                         | 0.1145 ms   |
| `Manthan Logistics`             | 0.0805 ms   |
| `Evrline Foods`                 | 0.3201 ms   |
| `Vasundhara Chemicals`          | 0.1738 ms   |
| `Private Limited` — 506 results | 0.3783 ms   |
| Empty directory — 600 results   | 0.2754 ms   |

The search computation is comfortably within the proposed 50 ms target on this machine.

These measurements exclude React rendering, browser layout and mobile-device performance.

There is currently no demonstrated need for a worker, server-side search, caching layer or search debounce.

---

# 10. Implementation mistakes discovered and corrected

I encountered several genuine failures during development.

| Problem discovered                                    | Diagnosis and correction                                                                                                                                                                   |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Vite configuration failed to load                     | Windows native path resolution produced an `EPERM` error. Configured Vite and Vitest to use native configuration loading.                                                                  |
| `Pvt.Ltd.` returned no results                        | Removing full stops joined both abbreviations. Added normalization for the joined legal abbreviation.                                                                                      |
| `infia` returned 51 Infra matches                     | The engine excluded legal qualifiers before checking correction ambiguity. It now checks all plausible replacements first.                                                                 |
| 132 deletion cases were missed                        | The original four-character correction threshold prevented recovery of shortened words such as `gro`. Added tightly constrained contextual correction.                                     |
| Corrected names could carry `kind: exact`             | A corrected query was compared as though originally entered correctly. Introduced a separate typed `corrected` match category.                                                             |
| Reordered partial words tied incorrectly              | Partial matching previously ignored word order. Added distinct ordered and reordered prefix categories.                                                                                    |
| Numeric brand names could be mistaken for identifiers | Tightened identifier detection and verified synthetic `A2Z Circuits` searches.                                                                                                             |
| `peak soft` returned no records                       | Prefix-only matching missed meaningful internal substrings. Added lower-priority substring matching with a minimum length.                                                                 |
| Generated `Arohan` test expected correction           | Source inspection confirmed `Arohan` is already a substring of `Aarohan`. The test now explicitly verifies direct substring metadata while preserving the complete expected company group. |
| TypeScript rejected the browse result category        | An inferred string lost its literal type during sorting. Added explicit result typing.                                                                                                     |

### Clarification of earlier expectations

The original analysis counted exact relationships in some examples. The complete search can also include relevant lower-ranked alternatives.

For example:

- `Indrayani Healthcare Private Limited` produces four exact relationships and one broader India variant.
- `Rangoliya Steels Pvt Ltd` produces three historical matches and one broader registered-name variant.
- `Manthan Logistics Private Limited` produces five literal matches and one additional India variant.

The tests verify that the stronger matches occupy the leading positions.

---

# 11. Actual final command outputs

### Automated tests

```plaintext
> vitest run --configLoader native

RUN  v4.1.10 E:/FileSure-Company-Search

Test Files  3 passed (3)
     Tests  102 passed (102)
  Duration  1.05s

test exit code 0
```

### TypeScript checking

```plaintext
> tsc --noEmit

typecheck exit code 0
```

### Linting

```plaintext
> eslint . --max-warnings 0

lint exit code 0
```

### Production build

```plaintext
vite v8.4.2 building client environment for production...
✓ 20 modules transformed.

dist/index.html                   0.40 kB │ gzip:  0.27 kB
dist/assets/index-nkAqg09b.css    4.19 kB │ gzip:  1.40 kB
dist/assets/index-SvZkrFxe.js   285.96 kB │ gzip: 86.46 kB

✓ built in 1.15s
build exit code 0
```

### Dataset integrity

The SHA-256 checksum before and after implementation was identical.

```plaintext
FAD7D590EC092E0FD3C67A2CD499B39F7E7A84906CFC5357FDE6277B1A572E09
```

---

# 12. Files created

All project files are under `E:\FileSure-Company-Search`.

### Core implementation

| File       | Responsibility                                                |
| ---------- | ------------------------------------------------------------- |
| data.ts    | CSV ingestion, validation and company types                   |
| index.ts   | Search API, ranking, identifiers, filters and result metadata |
| names.ts   | Normalization, token matching and correction policy           |
| oneEdit.ts | Bounded edit comparison                                       |
| main.tsx   | Minimal development shell                                     |
| styles.css | Tailwind integration                                          |

### Configuration and documentation

| File              | Responsibility                                   |
| ----------------- | ------------------------------------------------ |
| package.json      | Dependencies and npm scripts                     |
| package-lock.json | Reproducible dependency versions                 |
| tsconfig.json     | Strict TypeScript configuration                  |
| vite.config.ts    | React and Tailwind integration                   |
| eslint.config.js  | Linting rules                                    |
| index.html        | HTML entry point                                 |
| .gitignore        | Dependency, cache and build exclusions           |
| README.md         | Local setup, search contract and relevance rules |

The three test files and benchmark script are linked in their respective sections above.

### Available commands

```powershell
npm run dev
npm test
npm run test:watch
npm run typecheck
npm run lint
npm run build
npm run preview
npm run benchmark
npm run benchmark -- --sweep
```

---

# 13. Remaining limitations

1. **One-edit correction policy.** Multiple spelling mistakes and multiple unknown words are deliberately unsupported to protect precision.
2. **Conservative ambiguous corrections.** When more than one vocabulary word is a plausible correction, the engine declines to guess.
3. **Dataset-specific schema.** The CSV reader validates the supplied seven-column structure and CIN format. Supporting LLP identifiers or different datasets would require extending ingestion rules.
4. **Limited abbreviation dictionary.** Common private and limited abbreviations are supported. Wider legal abbreviations and phonetic matching remain outside this iteration.
5. **Generated recovery is not a precision guarantee.** The negative and synthetic tests establish important safeguards, but real user behaviour would provide additional relevance evidence.
6. **Browser and mobile performance remain unverified.** The measured timings cover the standalone search engine.
7. **Fresh online installation remains unverified.** The execution environment required offline dependency installation.

---

## Final engineering assessment

The foundation is ready for interface development.

The most important guarantees are now enforced through automated tests:

- Legitimate prefixes take precedence over spelling corrections.
- Distinct legal entities survive duplicate-name searches.
- Historical relationships remain visible and explainable.
- Company-number suggestions cannot masquerade as exact matches.
- Filters cannot manufacture alternative search interpretations.
- Production search contains no hardcoded company names, known identifiers, expected dataset counts or company-specific corrections.

**I recommend preserving the search engine in its current state while designing the interface around its result contract.** The next iteration should concentrate on visual hierarchy, comparing near-identical entities, correction explanations, responsive layouts and recovery states.

I have stopped at the requested implementation boundary. No public release or submission has been made.