# FileSure — Final release-readiness review

## 1. Executive verdict

**PASS for local functionality and engineering quality. HOLD for public submission.**

The application satisfies the core functional requirements in the tested environment. I identified and fixed one reproducible accessibility defect. I found no critical data-integrity, search-ranking or responsive-layout defect requiring further feature development.

Public deployment and clean online installation remain unverified.

| Assessment area                | Verdict                            |
| ------------------------------ | ---------------------------------- |
| Dataset integrity              | ✅ PASS                             |
| Exact company identification   | ✅ PASS                             |
| Historical-name search         | ✅ PASS                             |
| Spelling tolerance             | ✅ PASS with documented limitations |
| Duplicate-company preservation | ✅ PASS                             |
| Filters and URL persistence    | ✅ PASS                             |
| Desktop and mobile layouts     | ✅ PASS                             |
| Accessibility checks           | ✅ PASS after fix                   |
| Automated tests                | ✅ PASS                             |
| Production build               | ✅ PASS                             |
| Isolated cached installation   | ✅ PASS                             |
| Fresh online installation      | ⚠️ NOT VERIFIED                    |
| Public deployment              | ⚠️ NOT VERIFIED                    |
| Public GitHub repository       | ⚠️ NOT CREATED                     |

### Complete audit evidence

- Release-review\.md — detailed engineering report, including all 27 requested search scenarios.
- FileSure-QA.zip — 43 evidence files containing screenshots, regression evidence, evaluation scripts, measurements and command outputs.
- validation.txt — final automated validation output.

---

## 2. Data integrity

I independently parsed the original CSV using Python's CSV reader and compared its records against the application's parser and rendered results.

| Check                                                   | Actual result |
| ------------------------------------------------------- | ------------- |
| Original records                                        | 600           |
| Expected columns                                        | 7             |
| Unique CINs                                             | 600           |
| Distinct registered names                               | 424           |
| Duplicate registered-name groups                        | 132           |
| Companies sharing registered names                      | 308           |
| Previous-name relationships                             | 90            |
| Distinct previous names                                 | 86            |
| Previous names also appearing as registered names       | 29            |
| Duplicate groups after combining name, state and status | 8             |
| Dropped records                                         | 0             |
| Incorrect displayed dates                               | 0             |
| Incorrect capital formatting                            | 0             |

All 600 displayed incorporation dates and capital amounts were checked in both Kolkata and Los Angeles browser time zones.

The original CSV checksum remains unchanged.

```plaintext
FAD7D590EC092E0FD3C67A2CD499B39F7E7A84906CFC5357FDE6277B1A572E09
```

**Verdict — PASS.**

---

## 3. Independent search-quality assessment

### Exact search and ranking

I executed 2,228 independently checked searches, repeating them to verify deterministic ordering and unique identifiers.

| Test                                                      | Result  |
| --------------------------------------------------------- | ------- |
| Exact CIN recovery                                        | 600/600 |
| Registered-name groups                                    | 424/424 |
| Previous-name relationships                               | 90/90   |
| Duplicate-name groups preserved                           | 132/132 |
| State and status combinations                             | 40/40   |
| Public/private name pairs checked                         | 44      |
| Exact historical matches preceding looser current matches | 33/33   |
| Duplicate CINs within result sets                         | 0       |

Filtering preserved the original search interpretation and ordering across the requested queries.

### Secondary typo evaluation

The original benchmark's **29,301/29,301 recovery** was reproduced.

I then created a separate seeded evaluation using varied replacement characters, insertion positions, deletions and adjacent transpositions.

| Evaluation                                   | Queries | All intended owners recovered |
| -------------------------------------------- | ------- | ----------------------------- |
| Varied single-edit spelling mistakes         | 3,848   | 3,847                         |
| Former-name typo subset                      | 688     | 688                           |
| Abbreviations, spacing, case and parentheses | 481     | 481                           |
| Reordered meaningful words                   | 273     | 273                           |
| Partial company names                        | 273     | 273                           |
| Incorrect full CINs                          | 600     | 600                           |
| Ambiguous CIN prefixes                       | 128     | 128                           |
| Hand-selected spelling variations            | 14      | 10                            |

The historical subset overlaps with the main generated evaluation.

### Recovery versus ranking

For the 3,848 distinct generated spelling mistakes:

| Metric                                             | Result          |
| -------------------------------------------------- | --------------- |
| All intended companies recovered                   | **99.97%**      |
| An intended company ranked first                   | **92.41%**      |
| An intended company appeared in the top three      | **99.64%**      |
| Multi-owner searches preserving every intended CIN | **1,200/1,200** |

These measurements describe the specified evaluation set. They do not establish universal search accuracy.

### False-positive observations

- All 16 targeted negative queries returned zero results.
- 1,288 generated typo queries returned additional candidates beyond their literal source-name owners. These candidates shared the relevant two-word company stem.
- Nine partial queries introduced 21 additional substring matches. For example, `Rang` also occurs inside `Tarangini`.

The final observation matters because substring matching can broaden results beyond what someone expecting strictly prefix-based search would anticipate.

The existing ranking places stronger prefix matches first.

### Genuine limitations discovered

The single generated recovery failure was:

```plaintext
Rangoliya Aaro India Private Limited
```

The intended company was `Rangoliya Agro India Private Limited`.

`Aaro` is a legitimate prefix of `Aarohan`. The conservative correction policy protects that prefix.

A targeted follow-up identified 85 full-name variants involving two similar collisions:

- `Agro` → `aaro`
- `Infra` → `indra`

All 85 returned no results. None silently selected an unrelated company.

Four hand-selected variations also failed:

| Query                   | Reason                          |
| ----------------------- | ------------------------------- |
| `Blue Peak Infra`       | Requires joining separate words |
| `Manthan Logistix`      | Requires multiple edits         |
| `Indrayani Health Care` | Requires joining separate words |
| `Ever Line Foods`       | Requires joining separate words |

**Decision:** I preserved the existing search algorithm. Expanding these behaviours would change the agreed precision policy during a feature freeze.

The reproducible evaluation is included in evaluate.mjs, with results in evaluation.json.

---

## 4. Actual browser search results

All 27 requested scenarios were executed through the search module and rendered Chrome application.

The browser and module agreed on all 145 displayed result appearances, including ordering, names, CINs and historical explanations.

Selected outcomes:

| Query                               | Results | Observation                                       |
| ----------------------------------- | ------- | ------------------------------------------------- |
| `indra`                             | 33      | Legitimate direct matches                         |
| `indr`                              | 33      | Direct prefix matches                             |
| `aaro`                              | 19      | Aarohan matches                                   |
| `Manthan Logistics`                 | 7       | Five sharing a registered name                    |
| `Logistics Manthan`                 | 7       | Reordered search                                  |
| `Manthan Logstics`                  | 7       | Spelling correction                               |
| `Manthan Logistics Private Limited` | 6       | Exact group precedes additional qualifier variant |
| `Manthan Packaging`                 | 0       | Correct empty state                               |
| `Vasundhara Chemicals`              | 5       | Corrected to Vasundhra                            |
| `Bluepeak Infra India Limited`      | 1       | Public company                                    |
| `Bluepeak Infra India Pvt Ltd`      | 1       | Private company                                   |
| `Bluepaek Infra India Limited`      | 1       | Corrected full query                              |
| `Everline Foods`                    | 1       | Historical match                                  |
| `Evrline Foods`                     | 1       | Corrected historical match                        |
| `Rangoliya Steels Pvt Ltd`          | 4       | Exact former name ranked first                    |
| `Orchidale Trading Private Limited` | 2       | Exact historical match first                      |
| `U801`                              | 4       | Identifier prefix                                 |
| `100137`                            | 1       | Exact registration segment                        |
| `100001`                            | 0       | No matching registration segment                  |
| `zzzzzzzz`                          | 0       | Genuine no-results state                          |

Both incorrect CIN examples correctly produced a possible-match warning and suggested identifier.

### Additional identifier checks

| Modification                    | Actual behaviour       |
| ------------------------------- | ---------------------- |
| Changed adjacent transpositions | 535/535 suggestions    |
| Middle-character deletions      | 600/600 suggestions    |
| Insertions                      | 600/600 suggestions    |
| Substitutions                   | 600/600 suggestions    |
| Final-digit deletion            | 600/600 prefix matches |

Removing the final digit creates a valid incomplete prefix. The engine retains prefix metadata for those cases.

---

## 5. Defect identified and fixed

### QA-01 — Missing mobile accessibility column header

**Severity: Medium**\
**Status: Fixed and regression-tested**

**Reproduction**

1. Open the directory at 320px.
2. Inspect the table using Chrome's accessibility tree.
3. Compare column headers with the number of cells in a company row.

**Before the fix**

The paid-up capital value was visually present, but the accessibility tree contained only four headers for five cells.

Reproduced at 320, 360, 375, 390, 430 and 759px.

**Root cause**

The tablet CSS rule hid the capital header and values at widths up to 940px. Mobile CSS restored the values while leaving the header hidden from assistive technology.

**Fix**

Restricted the capital-hiding rule to tablet widths between 760px and 940px in styles.css.

| Viewport | Before              | After               |
| -------- | ------------------- | ------------------- |
| Mobile   | 4 headers / 5 cells | 5 headers / 5 cells |
| Tablet   | 4 headers / 4 cells | 4 headers / 4 cells |
| Desktop  | 5 headers / 5 cells | 5 headers / 5 cells |

The regression check passed at all **16 tested widths**.

Evidence:

No search algorithm changes or visual redesign were required.

---

## 6. Responsive and visual QA

I executed **115 automated layout checks** and inspected the rendered screenshots.

All requested viewport sizes passed the final layout checks.

| Mobile    | Tablet     | Desktop     |
| --------- | ---------- | ----------- |
| 320 × 640 | 768 × 1024 | 1024 × 768  |
| 360 × 800 | 820 × 1180 | 1280 × 720  |
| 375 × 812 |            | 1366 × 768  |
| 390 × 844 |            | 1440 × 900  |
| 430 × 932 |            | 1920 × 1080 |

The checks covered all 600 records, long names, previous names, identifiers, status badges, empty states, correction notices, enlarged result text and simulated 125% browser reflow.

### Desktop comparison

case-1366-Manthan.png

### Mobile comparison

Narrowest layout

final320.png

Filtered duplicate companies

twins.png

### Tablet

view-768.png

No horizontal overflow, clipped CINs, overlapping result cells or badge collisions were detected in the final measured scenarios.

**Verdict — PASS.**

---

## 7. Interaction, URL and accessibility QA

### Browser interactions

| Scenario                                  | Outcome                      |
| ----------------------------------------- | ---------------------------- |
| State-only and status-only filtering      | PASS                         |
| All 40 combined filter pairs              | PASS                         |
| Manthan Logistics, Telangana, Active      | PASS — 2 companies           |
| Manthan Logistics, Delhi                  | PASS — 7 recoverable matches |
| Clearing filters preserves query          | PASS                         |
| Clearing query preserves filters          | PASS                         |
| Rapid filter changes                      | PASS                         |
| Repeated Show more                        | PASS                         |
| Query and filter changes reset pagination | PASS                         |
| Refresh restores search                   | PASS                         |
| Fresh browser context restores search     | PASS                         |
| Back and Forward navigation               | PASS                         |
| Ordinary typing                           | PASS — one history entry     |
| Unicode and punctuation encoding          | PASS                         |
| Unsupported and duplicate URL parameters  | PASS                         |
| 199, 200 and 201 character boundaries     | PASS                         |
| 10,000-character paste                    | PASS                         |
| Clipboard success and denial              | PASS                         |

Duplicate URL parameters use the first supplied value. Invalid or overlong queries are excluded from the shared URL.

### Accessibility

I used Playwright, Chrome DevTools Protocol accessibility-tree inspection and computed-style measurements.

- Zero unnamed interactive controls in the sampled accessibility trees.
- Keyboard navigation, reverse navigation and focus restoration passed.
- The `/` shortcut and Escape worked.
- Keyboard-triggered Show more transferred focus to newly displayed results.
- Suggested CIN warnings were exposed through the live region.
- Clipboard denial selected the complete identifier for manual copying.
- Sampled text contrast ratios ranged from 5.05:1 to 17.24:1.
- The smallest measured interactive dimension was 31px on desktop and 42px on mobile.

**NOT VERIFIED:** axe-core and Lighthouse were unavailable. Physical screen readers, real mobile hardware, Safari and Firefox were not tested.

The targeted checks do not establish full WCAG compliance.

---

## 8. Code quality assessment

The codebase remains proportionate to a 600-record take-home assignment.

| Area                                   | Assessment                                           |
| -------------------------------------- | ---------------------------------------------------- |
| Search architecture                    | Framework-independent and explainable                |
| CSV ingestion                          | Validated, parsed once at startup                    |
| Ranking                                | Deterministic and understandable                     |
| React state                            | Appropriately limited                                |
| TypeScript                             | Strict checking passes                               |
| Dependencies                           | Appropriate to the requested functionality           |
| Rendering safety                       | React text rendering, no unsafe HTML injection found |
| Dataset-specific production exceptions | None found                                           |
| README                                 | Consistent with the reviewed search behaviour        |

Two minor maintainability observations remain:

- Initial URL restoration causes an additional search calculation during mounting.
- Highlighting and search normalization contain some overlapping logic.

Neither warrants restructuring during this release freeze.

---

## 9. Installation and deployment readiness

### Isolated project verification

I created an external temporary project containing only the 30 intended project files.

The isolated copy excluded existing `node_modules`, build output and caches.

| Verification                         | Result              |
| ------------------------------------ | ------------------- |
| Source files compared byte-for-byte  | 30/30 identical     |
| Portable registry references         | PASS                |
| Absolute local dependency references | None found          |
| Node version tested                  | 24.19.0             |
| npm version tested                   | 11.9.0              |
| Fresh offline `npm ci`               | PASS — 156 packages |
| Isolated automated tests             | PASS — 120          |
| Isolated type checking               | PASS                |
| Isolated linting                     | PASS                |
| Isolated production build            | PASS                |
| JavaScript and CSS hashes compared   | Identical           |

### Installation limitations and recovery

The empty-cache online installation failed. A separate registry lookup returned `ENOTFOUND`.

Other validation issues encountered and resolved:

- A sandbox temporary path containing `#` prevented Vitest from discovering tests. A plain external directory resolved this.
- One unsuccessful directory change started an installation in the working directory. A locked native module interrupted it. I restored the local dependencies from cache and verified the final build against the isolated copy.
- An intermediate workspace run counted 240 tests because a temporary project copy was also discovered. I removed that copy and reran validation. The final count is **120**.

### Production browser testing

Vite's production preview server started, but direct browser navigation returned `ERR_NETWORK_ACCESS_DENIED`.

I completed browser verification using Playwright with Vite's actual production preview middleware through an in-process request adapter, including the isolated production build.

The successful browser runs returned HTTP 200 responses through that adapter, with no browser errors or failed asset requests.

**A public HTTP deployment has not been verified.** Linux execution and uncached dependency installation also remain unverified.

---

## 10. Final automated validation and performance

### Commands executed after the fix

| Command             | Final result                        |
| ------------------- | ----------------------------------- |
| `npm test`          | **120 passed**, 4 test files, 1.03s |
| `npm run typecheck` | Exit code 0                         |
| `npm run lint`      | Exit code 0, zero warnings          |
| `npm run build`     | Exit code 0, 963ms                  |
| `npm run benchmark` | Exit code 0                         |

### Performance

| Measurement                     | Result    |
| ------------------------------- | --------- |
| Dataset parsing and indexing    | 12.62 ms  |
| Timed search operations         | 3,300     |
| Median search latency           | 0.0710 ms |
| P95 search latency              | 0.2710 ms |
| P99 search latency              | 0.3480 ms |
| Browser DOM update median       | 1.50 ms   |
| Browser DOM update P95          | 3.00 ms   |
| Following animation frame P95   | 8.00 ms   |
| 10,000-character DOM update P95 | 1.20 ms   |

Browser measurements used 80 synthetic input events against the rendered application and ten long-input repetitions. Animation-frame timing is a proxy for responsiveness.

### Final production bundle

```plaintext
✓ 1802 modules transformed.

dist/index.html                   0.58 kB │ gzip:  0.36 kB
dist/assets/index-DUKIWDzh.css   17.20 kB │ gzip:  4.97 kB
dist/assets/index-hD-0fvq1.js   301.96 kB │ gzip: 92.24 kB

✓ built in 963ms
```

There is no demonstrated performance reason to introduce a backend, search service, virtualization or additional indexing infrastructure.

---

## 11. Files changed

**Production source**

- styles.css — corrected the mobile accessibility header defect.

**Independent QA artifacts**

The QA artifacts are kept separately in the ignored screenshots directory.

The core search algorithm, original dataset and existing 120 automated tests were preserved.

---

## 12. Remaining release blockers

| Priority | Outstanding item                                                   |
| -------- | ------------------------------------------------------------------ |
| **P0**   | Public GitHub repository with the intended source files            |
| **P0**   | Publicly accessible application without authentication             |
| **P0**   | Successful clean installation and build on the deployment platform |
| **P1**   | Production verification of direct, shared and refreshed URLs       |
| **P1**   | Anonymous browser smoke test against the public website            |
| **P2**   | Additional cross-browser and physical-device validation            |

The local Git repository currently has no commit. The intended files remain untracked, which is consistent with the instruction to defer publishing.

## Final recommendation

**Keep feature development frozen.**

The application demonstrates a strong balance of search precision, legal entity identification, usability and maintainability for the assignment's scope. The remaining work should concentrate on reproducible installation, deployment, public verification and submission preparation.

I would retain the documented conservative search limitations and be prepared to explain those trade-offs during the technical interview.

No repository was published, no application was deployed, and nothing was submitted.