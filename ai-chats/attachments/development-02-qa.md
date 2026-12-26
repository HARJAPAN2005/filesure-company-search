```
I've manually reviewed the latest desktop, tablet and
mobile screenshots, including the 320px layout.

I'm satisfied with the current design direction.

We are now freezing feature development.

For this iteration, act as an independent senior QA
engineer and software engineering reviewer assessing
whether this project is genuinely ready for submission.

Do not assume that your previous implementation,
automated tests, benchmarks or conclusions are correct.

Re-examine the actual source code, the original dataset
and the running application.

The original assignment is to build a company search
over 600 fictional companies that:

- Finds registered names, old names and company numbers,
  including spelling mistakes.
- Makes similar companies distinguishable.
- Filters by state and status.
- Clearly handles unsuccessful searches.
- Provides an intuitive, polished desktop and mobile
  experience.
- Can run publicly without authentication.

The assignment is approximately three hours in scope.

I want an evidence-based release assessment.

Do not introduce new features, redesign the interface
or perform speculative refactoring.

PHASE 1 — INDEPENDENT AUDIT

Before modifying production code, inspect the current
implementation and identify concrete defects.

For each defect record:

- Severity.
- Reproduction steps.
- Expected behaviour.
- Actual behaviour.
- Root cause.
- Relevant source files.

Preserve the evidence of genuine failures before fixing
them so I can understand the engineering decisions.

1. DATA INTEGRITY

Independently read companies.csv and verify:

- Exactly 600 original data records.
- Exactly seven expected columns.
- Unique company numbers.
- Correct preservation of previous names.
- Correct display of incorporation dates.
- Correct INR paid-up capital formatting.
- No accidental date shifts caused by timezone handling.
- No dropped records.
- No fabricated or modified company information.
- No hardcoded production search results.

Compare the current dataset checksum to the previously
recorded value.

2. SEARCH QUALITY AUDIT

Create independent expected results directly from
the source CSV where feasible.

Do not rely exclusively on the production search
functions to calculate their own expected answers.

Revalidate:

- Every exact company number.
- Every registered-name group.
- Every previous-name relationship.
- All duplicate-name groups.
- All 40 state and status combinations.
- Deterministic ordering.
- Absence of duplicate CINs within result sets.
- Exact current and historical ranking.
- Meaningful public/private company distinctions.

Specifically investigate cases where the ranking engine
might accidentally suppress a correct result because
another company has a legitimate partial match.

Investigate whether exact historical matches are
correctly prioritized above loose current-name matches.

Verify that filters cannot silently reinterpret the
meaning of the original query.

3. ADDITIONAL SEARCH EVALUATION

The previous benchmark reported 100% recovery across
29,301 generated cases.

I understand that this used a controlled set of edits,
including a fixed character for some operations.

I want a more independent assessment of real-world
search behaviour.

Create a reproducible secondary evaluation with:

- Varied replacement characters.
- Insertions at different positions.
- Missing characters.
- Adjacent transpositions.
- Realistic spelling variations.
- Abbreviations.
- Inconsistent spacing.
- Mixed capitalization.
- Parentheses.
- Partial company names.
- Previous-name misspellings.
- Reordered meaningful words.
- Incorrect full company numbers.
- Ambiguous partial identifiers.

Include negative examples where returning unrelated
companies would be misleading.

Separate:

- Whether the intended company was found.
- Whether it appeared near the top.
- Whether equally valid duplicate companies survived.
- Whether unrelated results were introduced.

Report recovery, ranking and false-positive observations
separately.

For inherently ambiguous queries, do not invent a single
correct target.

Do not weaken tests or exclude failed queries solely
to improve reported accuracy.

Distinguish genuine defects from intentional limitations
of the conservative one-edit policy.

4. MANUAL AND BROWSER SEARCH SCENARIOS

Execute the following through the actual rendered
application as well as the search module where practical.

- indra
- indr
- aaro
- Manthan Logistics
- Logistics Manthan
- Manthan Logstics
- Manthan Logistics Private Limited
- Manthan Packaging
- Vasundhara Chemicals
- Bluepeak Infra India Limited
- Bluepeak Infra India Pvt Ltd
- Bluepaek Infra India Limited
- Everline Foods
- Evrline Foods
- Indrayani Healthcare Private Limited
- Rangoliya Steels Pvt Ltd
- Orchidale Trading Private Limited
- Indrayani Packaging (India) Private Limited
- U26441RJ1988PLC100137
- u26441rj1988plc100137
- U26441 RJ 1988 PLC 100137
- U26441RJ1988PLC100138
- U26441RJ1988PLC100173
- U801
- 100137
- 100001
- zzzzzzzz

Check the actual visible company names, company numbers,
result counts, match explanations and ordering.

Verify that a suggested CIN is never represented as
an exact identifier.

5. FILTER AND STATE MANAGEMENT

Test these flows end to end:

- Empty search with all filters.
- State only.
- Status only.
- State and status together.
- Manthan Logistics with Telangana and Active.
- Manthan Logistics with Delhi.
- Clearing filters while preserving the search.
- Clearing the search while preserving filters.
- Changing an example search with active filters.
- Rapidly switching filters.
- Clicking Show more repeatedly.
- Searching after Show more.
- Filtering after Show more.
- Clearing everything and returning to the directory.

Verify that counts, visible records, duplicate-name
hints and pagination remain consistent.

6. SHAREABLE URL BEHAVIOUR

Verify:

- Restoring a search after refresh.
- Opening a generated URL in a new browser context.
- Browser back and forward navigation.
- Searches containing spaces and punctuation.
- Unicode input.
- Empty query parameters.
- Unsupported state and status values.
- Duplicate URL parameters.
- Clearing the query.
- Clearing filters.
- Very long URL query values.

Ensure that the visible interface and URL cannot become
inconsistent during normal interaction.

Check that ordinary typing does not create excessive
browser history entries.

7. INPUT ROBUSTNESS

Test:

- Empty input.
- Whitespace-only input.
- Punctuation-only input.
- Single-character and two-character searches.
- Numeric-only searches.
- Mixed letters and numbers.
- Emoji and Unicode input.
- Special characters used in regular expressions.
- Exactly 199, 200 and 201 characters.
- A 10,000-character paste.
- Rapid typing and deletion.
- Copying and pasting formatted company numbers.

Ensure no crashes, expensive unnecessary computation,
broken highlights, misleading messages, raw HTML
rendering or layout overflow.

Review user-controlled input rendering and confirm
safe React text handling.

8. RESPONSIVE AND VISUAL QA

Inspect the real rendered application at:

- 320 x 640
- 360 x 800
- 375 x 812
- 390 x 844
- 430 x 932
- 768 x 1024
- 820 x 1180
- 1024 x 768
- 1280 x 720
- 1366 x 768
- 1440 x 900
- 1920 x 1080

Use automated layout measurements and visual inspection
where available.

Check:

- Horizontal overflow.
- Text clipping.
- Status badge collisions.
- Long company names.
- Previous-name wrapping.
- CIN visibility.
- Filter dropdown usability.
- Copy-button positioning.
- Empty states.
- Correction notices.
- Duplicate-name hints.
- Browser zoom and enlarged text.
- Layout movement during interaction.

Verify the most important mobile and desktop states
using screenshots.

9. ACCESSIBILITY AND INTERACTION QA

Test actual keyboard navigation.

Verify:

- Tab and Shift+Tab order.
- Visible focus indicators.
- Search keyboard shortcut.
- Input labels.
- Filter labels.
- Example search controls.
- Clear search and clear filter controls.
- Show more.
- Copy CIN.
- Accessible feedback after copying.
- Failed clipboard access.
- Status information without relying on colour.
- Screen-reader announcement strategy.
- Sensible focus after controls disappear.
- Text contrast and interactive target sizes.

Run an automated accessibility check if the necessary
tool is available.

Report the actual tool and results.

Do not claim full WCAG compliance based solely on
automated checks.

10. CODE QUALITY REVIEW

Review the project as if you were the engineer who
will need to change it during a live technical interview.

Inspect for:

- Unnecessary abstractions.
- Duplicated logic.
- Overly complex functions.
- Unused imports and dependencies.
- Dead code.
- Unnecessary state.
- Incorrect React effects or dependencies.
- Unnecessary repeated CSV parsing.
- Unnecessary search computations.
- Weak TypeScript typing.
- Unexplained magic constants.
- Test-only logic inside production code.
- Hardcoded dataset-specific exceptions.
- Fragile browser assumptions.
- Inaccurate comments and README statements.

Identify meaningful improvements without rewriting
working code merely for stylistic preferences.

11. BUILD AND DEPLOYMENT READINESS

The previous installation relied on locally cached
dependencies.

Verify that the project is reproducible outside the
current working directory.

Where possible:

- Create an isolated temporary project copy containing
  only files intended for version control.
- Exclude node_modules, dist and local caches.
- Verify the lockfile contains portable dependency
  references.
- Check for absolute local paths and Windows-specific
  assumptions.
- Verify the required Node.js version.
- Verify compatible dependency versions.
- Run a fresh npm ci.
- Run tests, type checking, linting and production build.
- Serve the actual production build and test it in
  a browser.
- Check browser console errors and failed requests.
- Verify the CSV is correctly included in the production
  application.
- Confirm refresh works with URL parameters.

If network restrictions prevent an online clean install,
report this explicitly.

Do not represent a cached installation as proof of
successful public deployment.

12. PERFORMANCE

Measure relevant performance using the existing
benchmark and actual browser interactions where possible.

Report:

- Dataset preparation time.
- Representative search latency.
- Browser-visible result updates where measurable.
- Production JavaScript and CSS bundle sizes.
- Long-input behaviour.

Avoid unnecessary performance optimization for a
600-record dataset.

PHASE 2 — FIX VERIFIED DEFECTS

After completing the audit, fix reproduced defects
that materially affect correctness, usability,
accessibility or deployment readiness.

Add a regression test for each meaningful logic defect
where practical.

Keep fixes minimal and preserve the existing visual
direction.

Do not manufacture defects or introduce artificial
changes to demonstrate AI mistakes.

Do not change expected outcomes simply to obtain
passing tests.

PHASE 3 — FINAL VERIFICATION

Re-run all relevant validation after fixes:

npm test
npm run typecheck
npm run lint
npm run build
npm run benchmark

Re-run affected browser scenarios.

Provide a final structured report containing:

1. Executive release verdict.
2. Actual checks executed.
3. Defects identified before fixes.
4. Root causes and fixes.
5. Regression evidence.
6. Search quality measurements and limitations.
7. Browser and responsive test results.
8. Accessibility findings.
9. Production build and installation results.
10. Remaining unverified items.
11. Files changed.
12. Any release blockers.

Clearly distinguish PASS, FAIL and NOT VERIFIED.

Use actual observed evidence throughout.

Time-box this review to approximately 20–25 minutes,
prioritizing assignment requirements and reproducible
defects.

Do not publish the repository, deploy the application
or submit anything in this iteration.

Stop after the final release-readiness report.
```