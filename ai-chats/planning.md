# Search Project Plan

---

## User

# Company search

Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

**Use AI. We expect it.** Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by **Saturday, 26 December at 11:59 pm India time**.

## The task: build a company search

People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:

- Find companies by name, old name or company number, even with a spelling mistake
- Show enough to tell two similar companies apart
- Filter by state and status
- Make it clear when nothing matches, and what to try next

[**Download the company list (CSV)**](https://careers.filesure.in/public/data/companies.csv)


Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).


**Design counts as much as the code.** Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send

1. **Live link to the page.** It must open for anyone, without signing in.
2. **Code repository.** A public GitHub link, with all your code pushed.
3. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats** in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. **A video, 10 minutes or less,** with your screen, face and voice. Show the page working, explain one design decision you are proud of, walk through the code, and show at least one place the AI got something wrong and how you caught it.

**Without the AI chats and the video, the project is not reviewed.**

## The next round: live, with your AI tools

If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

## What we look at

- **Does it work?** We’ll search for misspelt names, old names and near-twins.
- **Is it well designed?** Would a first-time visitor understand it and enjoy it?
- **How do you prompt?** Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- **Do you understand what you built?** Can you explain it simply?


Act as senior software engineer and product manager and guide me on how to successfully complete this submission&#x20;


I'm going to use codex to complete it&#x20;


I'll create a new chat so i can share it to recruiters for ai chats&#x20;

so guide me exact messages too and exact prompts to successfully complete this assignment&#x20;


Let's start and finish this

---

## ChatGPT

I’ll check the CSV and submission page first, then give you a sequence of Codex prompts with checkpoints for testing, design review, and submission.

---

## ChatGPT

::browser-complete{title="Checked browser access options"}

---

## ChatGPT

Harjapan, this is an assignment where we can genuinely differentiate you through **product thinking, search quality, design and how intelligently you use AI.**

FileSure has explicitly mentioned that design counts as much as code. They're also evaluating whether you can take ownership of an AI-assisted development process.

We're going to approach this like a small production feature being delivered by a software engineer.

**Deadline — Saturday, 26 December 2026, 11:59 PM IST.**

Let's aim to finish well before that.

# 1. Our development strategy

We'll divide the assignment into multiple iterations instead of giving Codex one enormous prompt and accepting whatever it generates.

| Phase | Work | Time |
|---|---|---:|
| 1 | Dataset analysis and product planning | 15 min |
| 2 | Search algorithm and automated tests | 35 min |
| 3 | UI design and implementation | 40 min |
| 4 | Search quality evaluation | 20 min |
| 5 | Design refinement and mobile testing | 20 min |
| 6 | Independent QA and bug fixes | 15 min |
| 7 | GitHub, documentation and deployment | 15 min |
| 8 | Chat exports, video and submission | 20 min |
| | **Total** | **3 hours** |

These are target timings. We'll prioritise quality if something needs more attention.

# 2. What we're going to build

## Recommended technology stack

| Technology | Purpose |
|---|---|
| React | User interface |
| TypeScript | Type safety and maintainability |
| Vite | Development and production build |
| Tailwind CSS | Responsive styling |
| Lucide React | Consistent icons |
| Papa Parse | CSV parsing |
| Vitest | Search algorithm testing |
| Playwright | Browser and responsive testing |
| Vercel | Free deployment |
| GitHub | Public source repository |

For 600 companies, I recommend keeping everything client-side.

We don't need a backend, database, authentication, Elasticsearch, embeddings or an LLM API.

That's an engineering decision you'll be able to defend during the interview.

## Search functionality

We'll aim to support all of these.

- Exact company name
- Partial company name
- Previous company names
- Company identification numbers
- Misspellings
- Missing characters
- Swapped characters
- Extra spaces
- Case-insensitive search
- Punctuation variations
- Common legal suffix abbreviations
- Different word orders
- State and status filters together
- Meaningful ranking of similar companies
- Sensible handling of extremely long queries

### Proposed ranking priority

| Match type | Priority |
|---|---|
| Exact company number | Highest |
| Exact registered name | Very high |
| Exact previous name | Very high |
| Name prefix | High |
| Complete word matches | High |
| Partial matches | Medium |
| High-confidence spelling corrections | Medium |
| Weak unrelated matches | Exclude |

We'll validate this hierarchy against the actual dataset before finalising it.

## The product differentiation

I want us to include four particularly useful details.

### A. Explain why a company matched

Suppose somebody searches for an old company name.

The result should show something like this illustrative example.

> **Aarav Infrastructure Private Limited**  
> Formerly known as **Aarav Constructions Private Limited**  
> Maharashtra · Active  
> U45200MH2010PTC123456

This immediately explains why the result appeared.

### B. Make similar companies distinguishable

Users should be able to compare companies without opening each result.

We'll prominently display whatever relevant fields the CSV provides, potentially including the following.

- Registered company name
- Company number
- State
- Status
- Incorporation date
- Previous name
- Company type

### C. Explain empty results intelligently

If there are no matches because of filters, the page could say:

> **No companies match your current filters**  
> We found 3 matching companies in other states.  
> **Clear filters**

Only show a count like that when it has actually been calculated.

For completely unrelated input, provide a different recovery message.

### D. Make searches shareable

If time permits, preserve the search query, filters and pagination in URL parameters.

For example, a CA could send a particular search to a colleague.

This is a small feature with a practical business use.

# 3. Design direction

We're building a professional company research tool for CAs, lawyers and business owners.

I want the interface to feel trustworthy, fast and exceptionally easy to scan.

### Visual direction

| Element | Recommendation |
|---|---|
| Background | White or subtle off-white |
| Primary colour | Deep navy or FileSure's existing brand colour |
| Accent | Restrained blue or teal |
| Typography | Inter or a similar professional sans-serif |
| Status indicators | Subtle coloured badges with text |
| Company numbers | Monospace typography |
| Results | Structured, clean, information-dense rows |
| Mobile | Purpose-designed stacked results |
| Icons | Minimal and functional |

### Avoid these common AI-generated design mistakes

- Huge landing-page hero sections
- Purple and blue gradients everywhere
- Glassmorphism
- Excessive rounded cards
- Meaningless statistics dashboards
- Fake testimonials
- Unnecessary animations
- Decorative AI sparkle icons
- Unnecessary sidebars
- Non-functional navigation links
- Artificial loading delays
- Dark mode purely for feature count

The search experience should be the centre of the page.

# 4. Important instructions regarding AI chats

**FileSure asks for every AI conversation used for this assignment, including planning conversations like this one.**

You should preserve this chat as well as the new Codex conversation.

Before beginning development:

1. Confirm your Codex interface supports exporting complete conversations.
2. Confirm you can obtain the required share links where applicable.
3. Keep the project conversations separate from unrelated work.
4. Never paste passwords, deployment tokens or API keys into the chat.
5. Export the genuine conversations without rewriting them.
6. Check that your messages appear in full.

I also want you to genuinely review the outputs and make decisions yourself. The prompts below are a framework for working effectively with Codex. Adapt subsequent prompts to what you actually observe.

We will document genuine AI mistakes and corrections as they occur. We shouldn't deliberately introduce a bug for the video.

# 5. Let's start the actual assignment

## Step 1 — Create the project folder

Since you previously had storage constraints on your C drive, you can use your E drive.

Open PowerShell and run:

```powershell
New-Item -ItemType Directory -Path "E:\FileSure-Company-Search"
Set-Location "E:\FileSure-Company-Search"
git init
```

## Step 2 — Download the CSV

[Download companies.csv](https://careers.filesure.in/public/data/companies.csv)

Save it inside the project folder.

Alternatively, run:

```powershell
Invoke-WebRequest `
  -Uri "https://careers.filesure.in/public/data/companies.csv" `
  -OutFile "companies.csv"
```

I couldn't independently retrieve the CSV or submission page from this environment, so I haven't assumed its column names or verified its actual contents.

That's exactly why our first Codex prompt will focus on inspecting the data.

## Step 3 — Open Codex

- Open the Codex application.
- Select `E:\FileSure-Company-Search` as the project folder.
- Create a new conversation.
- Select the strongest coding model available to you.
- Choose High reasoning effort if available.
- Keep this conversation dedicated to FileSure.

# 6. PROMPT 1 — Dataset analysis and product planning

**Send only this prompt initially.**

```text
I'm building a company search experience as part of a
take-home engineering assignment for FileSure.

I want to approach this as a real product engineering
problem, balancing search accuracy, user experience,
maintainability and the limited development time.

The target users are chartered accountants, lawyers and
business owners who need to identify the correct Indian
company quickly, even when they don't remember its exact
registered name.

Here is the original assignment:

FileSure holds official records of Indian companies and
LLPs. Build a search page over the supplied list of 600
fictional companies that:

- Finds companies by registered name, old name or company
  number, even with a spelling mistake.
- Shows enough information to distinguish similar companies.
- Supports filtering by state and status.
- Clearly communicates when nothing matches and what the
  user can try next.

Design is evaluated equally with engineering.

The experience should be intuitive without instructions,
professionally designed, responsive on phones and laptops,
and handle empty, incorrect and extremely long inputs.

The final application must be publicly accessible without
authentication, with a public GitHub repository.

The entire assignment is scoped to approximately 3 hours.

The source dataset is available locally as companies.csv.

For this first step, do not implement the application or
modify any files.

I want you to inspect the actual CSV programmatically and
give me an evidence-based assessment before we decide
on the implementation.

Please analyse:

1. The exact schema, number of records, data types,
   missing values and potential data quality issues.

2. The unique states, statuses, company types and other
   useful attributes actually present in the dataset.

3. The representation of company numbers and previous
   company names, including any multiple-value fields.

4. Duplicate names, duplicate identifiers, near-identical
   company names, common prefixes, legal suffixes,
   punctuation and abbreviation patterns.

5. Identify at least 10 concrete examples from this
   dataset that would be challenging for a naive search
   implementation. Explain what makes each difficult.

6. Identify cases where aggressive fuzzy matching or
   normalization could return a misleading company.

7. Propose a search and ranking strategy that prioritizes
   precision while remaining tolerant of spelling mistakes.
   Compare a lightweight custom approach with a suitable
   fuzzy-search library. Explain the trade-offs for this
   specific dataset.

8. Propose the information hierarchy for desktop and
   mobile results, using only available data fields.

9. Recommend a minimal architecture and project structure.
   My preference is React, TypeScript and Vite with
   client-side search unless the data suggests otherwise.

10. Define measurable acceptance criteria and an initial
    set of real dataset-based test queries covering exact
    matches, spelling errors, former names, company
    numbers, near-twins, filters and no-result cases.

If accessible, briefly inspect https://filesure.in for
visual context and existing brand conventions. Clearly
distinguish what you observed from your assumptions.

Do not fabricate dataset examples or report analysis
you haven't actually performed.

Keep the solution proportionate to 600 records and the
available time. Avoid infrastructure or dependencies
that do not solve a demonstrated problem.

End with your recommended implementation plan,
the three biggest risks, and any product decisions
that require my input.

Stop after the analysis so I can review your findings
before we write code.
```

# 7. What we'll do after Prompt 1

Once Codex responds, we'll proceed through these individual prompts.

| Prompt | Objective |
|---|---|
| 1 | Understand the dataset |
| 2 | Challenge assumptions and finalise search behaviour |
| 3 | Implement search logic with automated tests |
| 4 | Evaluate search results against difficult queries |
| 5 | Design and implement the complete interface |
| 6 | Review actual screenshots and improve the design |
| 7 | Test mobile, accessibility and edge cases |
| 8 | Perform independent QA and regression testing |
| 9 | Simplify and clean the codebase |
| 10 | Prepare README and public GitHub repository |
| 11 | Deploy and verify the live website |
| 12 | Prepare for the video and live technical interview |

I'll tailor each prompt based on the actual results of the previous one. This will give you meaningful opportunities to question Codex, catch mistakes and make product decisions.

# 8. Our final submission structure

The repository will approximately look like this.

```text
filesure-company-search/
├── ai-chats/
│   ├── 01-planning.md
│   └── 02-codex-development.md
├── public/
│   └── companies.csv
├── src/
│   ├── components/
│   ├── search/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
├── tests/
├── README.md
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```

The exact structure can change once we inspect the CSV.

# 9. Video strategy

We'll target a **6–8 minute video** with your face, voice and screen visible.

| Time | Content |
|---|---|
| 0:00–0:30 | Introduction and problem understanding |
| 0:30–2:30 | Live product demonstration |
| 2:30–3:30 | Design decision and reasoning |
| 3:30–5:00 | Search algorithm and code walkthrough |
| 5:00–6:15 | Genuine AI mistake, investigation and correction |
| 6:15–7:00 | Automated tests and trade-offs |
| 7:00–7:30 | Closing |

I'll prepare your exact speaking script and what to show on screen once we have the finished application and actual testing evidence.

We'll also prepare you for the potential 30-minute live modification round.

---

## Your immediate next action

**Create the folder, download the CSV, open a fresh Codex chat and send Prompt 1.**

Then paste Codex's complete response here.

Don't ask it to start implementing anything yet. I'll review its dataset analysis, challenge any questionable recommendations and give you the exact second prompt based on what it discovers.

---

## ChatGPT

I’ll review the Codex analysis you attached and use its dataset examples to shape the next prompt.

---

## ChatGPT

I've reviewed the complete Codex analysis. **We have a strong foundation, and the dataset has revealed something that should fundamentally influence our design.**

The most important finding is that **308 out of 600 companies (51.3%) share their exact registered name with another company**, according to Codex's analysis.

This gives us a compelling product direction and an excellent talking point for your submission video.

# 1. My review of Codex's analysis

| Area | Assessment | Decision |
|---|---|---|
| Dataset analysis | Thorough | Accept, verify through tests |
| Client-side architecture | Appropriate | Accept |
| Custom search algorithm | Suitable for this dataset | Accept |
| Fuzzy matching thresholds | Reasonable starting point | Validate experimentally |
| Previous-name matching | Well considered | Accept |
| Company number corrections | Needs careful handling | Refine |
| Default status | All statuses | Accept |
| Purple and white branding | Consistent with reported website observations | Accept with refinement |
| Show more pagination | Appropriate | Accept |
| 54 regression scenarios | Strong coverage | Expand with generated tests |
| Additional infrastructure | Unnecessary | Exclude |

I've reviewed the supplied analysis, although I haven't independently inspected the original CSV in this conversation.

# 2. Things I would challenge Codex on

This is where you start demonstrating your engineering judgement.

## A. The `indra` query

Codex identified `indra` as potentially ambiguous between `India` and `Infra`.

However, its own analysis reports that **28 registered companies begin with Indrayani**.

A user typing `indra` should immediately see relevant Indrayani companies before we consider any spelling corrections.

This is a genuine gap in its proposed test specification that we should challenge now.

## B. Fuzzy matching should respect meaningful words

Consider these queries.

| Search query | Expected behaviour |
|---|---|
| `Bluepaek Infra` | Recover Bluepeak Infra |
| `Manthan Logstics` | Recover Manthan Logistics |
| `Manthan Packaging` | No fabricated match |
| `Kaveriya Agro` | No unrelated suggestions |
| `Indra` | Prioritise Indrayani prefixes |
| `Bluepeak Infra India Limited` | Prioritise the exact public company |
| `Bluepeak Infra India Pvt Ltd` | Prioritise the private company |

A search engine that returns something for every query can be dangerous in a company research product.

## C. Exact company numbers must remain authoritative

If a user enters an incorrect company number, we should distinguish between a confirmed match and a possible correction.

For example:

> **No exact company number found**  
> Did you mean `U26441RJ1988PLC100137`?

This is particularly important for legal and financial professionals.

## D. We need to prevent overfitting

Codex has discovered only 40 distinct normalized name tokens.

We must ensure the implementation doesn't accidentally become a collection of rules designed specifically to pass these 600 records.

The search engine should continue working if FileSure replaces the CSV with another dataset of similarly structured companies.

## E. Preserve the design budget

The assignment explicitly gives design equal importance.

We'll implement and validate the search engine first, but we won't allow it to consume the entire development session.

# 3. Final product decisions

Based on the analysis, these are the decisions we'll make.

| Decision | Final choice |
|---|---|
| Search engine | Custom deterministic search |
| Typo handling | Bounded edit distance with transpositions |
| Search execution | Client-side |
| Primary identity | Company number |
| Initial view | Search-first, browsable directory |
| Results | 20 initially, Show more |
| Desktop | Aligned, structured result rows |
| Mobile | Responsive compact cards |
| Filters | State and status |
| Additional action | Copy company number |
| Previous-name matches | Explicitly explained |
| Company number corrections | Clearly labelled suggestions |
| Paid-up capital | Secondary information |
| Incorporation date | Visible in results |
| Deployment | Vercel |
| Repository | Public GitHub |

# 4. PROMPT 2 — Architecture and search implementation

We're ready to start writing code.

I recommend combining the architecture setup and search implementation into this iteration to save time.

**Send the following message in the same Codex conversation.**

```text
I've reviewed your analysis.

The finding that 308 out of 600 companies share an exact
registered name changes how I want to approach this
product. Returning the correct legal entity and helping
users distinguish similar companies should be central to
the experience.

I agree with the lightweight client-side architecture and
the custom deterministic search approach.

Before implementation, I want to challenge a few points
from your analysis.

1. You identified "indra" as ambiguous between "India"
   and "Infra". However, your own analysis reports 28
   current companies beginning with Indrayani.

   A user typing "indra" should see legitimate Indrayani
   prefix matches before fuzzy corrections are considered.

   Re-evaluate this case and look for similar situations
   where fuzzy matching could interfere with legitimate
   partial searches.

2. Since this is a company research product, incorrectly
   identifying a legal entity is potentially worse than
   returning no results.

   An approximate company-number match must never be
   presented as an exact match. It should carry explicit
   correction metadata that the UI can explain.

3. The dataset has a limited vocabulary. I don't want
   the implementation overfitted to these 600 companies.

   Do not hardcode company names, known identifiers,
   dataset-specific spelling corrections, expected counts
   or exceptions into production search logic.

4. The lookups must remain explainable and maintainable.
   I should be able to understand and modify the ranking
   behaviour during a live technical interview.

Let's proceed with implementation in this iteration.

SCOPE

Implement the project foundation, CSV ingestion,
search engine and automated search tests.

Leave the actual application UI for the next iteration.
A minimal development shell is fine if necessary.

TECHNOLOGY

- React
- TypeScript with strict type checking
- Vite
- Vitest
- A reliable lightweight CSV parser if needed
- Tailwind CSS for the upcoming UI
- Lucide React for upcoming icons

Use compatible stable dependency versions.

Keep dependencies minimal and explain any additional
dependency you introduce.

PROJECT FOUNDATION

- Inspect the existing workspace before modifying it.
- Preserve the original CSV contents.
- Establish a clean and understandable project structure.
- Configure appropriate npm scripts for development,
  testing, type checking, linting and production builds.
- Configure .gitignore appropriately.
- Keep the search logic independent from React.
- Do not introduce a backend, database or external API.
- Do not deploy or publish anything yet.

DATA INGESTION

- Parse the actual supplied CSV correctly.
- Validate required fields and handle malformed data
  explicitly.
- Preserve original display strings.
- Treat company numbers as strings.
- Handle missing previous names safely.
- Prepare normalized searchable representations once
  when loading the dataset.
- Keep company_number as the unique record identity.
- Derive available filter values from the dataset.
- Avoid unnecessary copies of the source dataset and
  avoid modifying the original records during searches.

SEARCH BEHAVIOUR

Implement the following requirements through a small,
well-structured and testable search module.

1. Support registered names, previous names and company
   numbers.

2. Support case-insensitive matching, whitespace
   normalization, punctuation variations, common legal
   abbreviations and parenthesized India variants.

3. Preserve meaningful distinctions between Private
   Limited, Limited and India qualifiers.

4. Support partial words, prefixes, complete tokens and
   sensible multi-word matching.

5. Support reordered meaningful words where appropriate,
   ranking natural word order higher.

6. Evaluate registered and previous company names
   independently. Never combine unrelated words across
   both fields to manufacture a match.

7. Preserve every distinct company sharing a name.

8. Return each company number at most once, even if
   multiple matching strategies qualify it.

9. Use bounded typo tolerance supporting insertions,
   deletions, substitutions and adjacent transpositions.

10. Prioritize legitimate exact and prefix matches over
    spelling corrections.

11. Avoid excessive fuzzy matching for short queries,
    common legal suffixes and ambiguous abbreviations.

12. Ensure searches containing multiple meaningful words
    cannot return unrelated companies merely because
    one word matches strongly.

13. Support exact company numbers, formatted company
    numbers, meaningful prefixes and exact registration
    segments.

14. Only suggest corrections for sufficiently complete
    identifiers, using conservative rules.

15. Preserve deterministic ordering for equally relevant
    results.

16. Do not artificially boost Active companies or
    companies with higher paid-up capital.

17. Support state and status filters independently and
    together using AND semantics.

18. An empty query should return the browsable directory,
    respecting any active filters.

19. Distinguish whitespace-only input, punctuation-only
    input, valid searches with no results, and excessively
    long input.

20. Handle a 10,000-character paste without expensive
    fuzzy matching or UI freezing.

SEARCH RESULT CONTRACT

Design a simple typed result contract that will allow
the upcoming interface to explain:

- Which company matched.
- Whether it matched through its current name, previous
  name or company number.
- Whether the match involved a spelling correction.
- The relevant original matched value.
- Whether the identifier is a suggested correction.
- Total matching count before and after filters.
- Whether results are absent because of active filters.
- Any input validation state.

Avoid exposing arbitrary similarity percentages to users.

Keep the API simple and avoid unnecessary abstraction.

Search must operate across the entire dataset before
any presentation-level pagination is applied.

TESTING

I want tests that validate behaviour independently of
the search implementation.

Start by writing meaningful regression tests based on
your previous 54 scenarios, then implement and verify
the search logic.

Recheck the expected outcomes against the original CSV.
Do not assume every expectation in your previous analysis
is correct.

Include dataset-wide checks for:

- All 600 exact company numbers.
- All registered names and their expected company groups.
- All 90 previous-name relationships.
- Duplicate company preservation.
- All state and status combinations.
- No duplicate identifiers within individual result sets.
- Deterministic ordering.
- Correct handling of normalized legal suffixes.
- Correct prioritization of similar legal entities.

Include additional tests for:

- Legitimate prefixes such as "indra".
- Misspellings of previous names.
- Reordered search tokens.
- Mixed case and punctuation.
- Near-identical public and private company names.
- Ambiguous numeric fragments.
- Invalid input and very long input.
- Unrelated multi-word queries.
- Empty results caused specifically by filters.

Also create a small set of synthetic test fixtures with
names that do not occur in this CSV to verify that the
algorithm generalizes.

Use synthetic records only in test files.

Where useful, generate reproducible typo variants from
the real dataset to measure recovery rates.

For ambiguous queries, evaluate whether all relevant
companies are recovered instead of requiring an arbitrary
record to appear first.

Do not weaken tests merely to make them pass. If an
expected outcome is incorrect, explain the discrepancy
and verify the revised expectation against the source
data.

VALIDATION AND REPORTING

After implementation:

1. Run the automated tests.
2. Run TypeScript checking.
3. Run linting.
4. Run a production build.
5. Measure search performance using a reproducible
   benchmark over representative queries.
6. Show actual results for at least 15 challenging
   searches, including company numbers, previous names,
   spelling mistakes and ambiguous names.
7. Report any implementation mistakes or unexpected
   behaviours discovered during testing, including
   how they were diagnosed and corrected.
8. Explain the final ranking algorithm in simple terms,
   referencing the actual source files.
9. List any remaining limitations honestly.
10. Summarize files created or changed.

Report actual command outputs and measured results.
Do not claim a check passed if it was not executed.

Keep the implementation proportionate to this assignment.
Aim to complete this phase in approximately 40 minutes
and preserve sufficient time for interface design.

Do not generate AI chat transcripts, project submission
claims or fabricated development history.

Stop after the search engine and its validation are
complete. I want to review the results before we
implement the interface.
```

# 5. What I'll check when Codex finishes

We're going to assess the implementation against these targets.

| Metric | Target |
|---|---:|
| Exact company numbers | 600/600 |
| Registered-name group recovery | 100% |
| Previous-name relationships | 90/90 |
| Duplicate preservation | 100% |
| State-status combinations | 40/40 |
| Duplicate results | 0 |
| Curated unambiguous typo recovery | ≥95% |
| Agreed negative-query false positives | 0 |
| Search p95 computation | <50 ms |
| TypeScript errors | 0 |
| Lint errors | 0 |
| Production build | Pass |

These are acceptance targets, not results we have achieved yet.

# 6. Our upcoming UI direction

I've also started forming the design based on the dataset findings.

The desktop results should communicate information in approximately this hierarchy.

| Company | State | Incorporated | Status |
|---|---|---|---|
| **Bluepeak Infra India Limited**<br>`U26441RJ1988PLC100137` | Rajasthan | 1988 | 🟢 Active |
| **Bluepeak Infra India Private Limited**<br>Company number | Tamil Nadu | Date | 🟢 Active |
| **Bluepeak Infra Private Limited**<br>Company number | West Bengal | Date | 🔵 Amalgamated |

This is an illustrative information hierarchy. We'll refine the visual design substantially during the UI phase.

I'm particularly interested in designing a polished experience for comparing companies with identical names, including incorporation dates, copyable company numbers and clearly explained historical matches.

We'll also make sure the application looks like a thoughtfully designed professional product, avoiding the generic AI-generated dashboard appearance.

---

**Send Prompt 2 now in your existing Codex conversation.**

Once it finishes, share the complete response here, including any failed tests, warnings or benchmarks. I'll review the implementation decisions before we proceed to the next phase.

The next major focus will be **design and user experience, which carries equal weight in FileSure's evaluation.**

---

## ChatGPT

I’ll check the new report against our search targets and look for anything that needs fixing before the UI work starts.

---

## ChatGPT

I've reviewed the complete implementation report. **We're ready to move to UI/UX development**, which is arguably the most important remaining phase of this assignment.

## 1. Engineering review

Based on Codex's reported results:

| Evaluation | Result | Assessment |
|---|---:|---|
| Automated tests | 102/102 | ✅ |
| Exact company numbers | 600/600 | ✅ |
| Registered-name groups | 424/424 | ✅ |
| Historical names | 90/90 | ✅ |
| Duplicate preservation | 308/308 | ✅ |
| Filter combinations | 40/40 | ✅ |
| Generated typo recovery | 29,301/29,301 | ✅ |
| Search latency p95 | 0.2605 ms | ✅ |
| TypeScript | Zero errors | ✅ |
| Production build | Successful | ✅ |
| Actual browser testing | Unverified | ⚠️ |
| Fresh online dependency installation | Unverified | ⚠️ |

These are reported results. I haven't independently executed the source code.

### Three things we must revisit before submission

- **Browser connectivity:** Codex experienced a connection timeout. We need actual rendered screenshots and browser interaction testing.
- **Deployment compatibility:** Dependencies were installed from the local npm cache. We need to verify a fresh installation and deployment.
- **Search precision:** The 100% generated recovery benchmark measures recall on a controlled test suite. We cannot claim universal 100% search accuracy.

None of these requires us to delay interface development.

## 2. We've already identified a good AI mistake for the video

Remember our previous challenge regarding `indra`?

Codex initially considered it ambiguous between India and Infra. We questioned that assumption because Indrayani existed in the dataset.

The resulting implementation now returns:

- 28 current-name matches
- 5 former-name matches
- 0 unnecessary corrections

This is an excellent example of reviewing AI-generated recommendations against actual data.

Another genuine implementation mistake worth demonstrating is that corrected names initially carried `kind: exact` metadata. Codex subsequently introduced a separate corrected match category.

Preserve these examples and their supporting tests for the video.

---

# 3. Our UI/UX strategy

I want this website to look like a feature that an established Indian financial research platform could actually release.

Our design should communicate four qualities:

- Trustworthiness
- Precision
- Speed
- Ease of comparison

## Proposed visual identity

| Element | Direction |
|---|---|
| Primary colour | Rich, restrained FileSure-inspired purple |
| Background | Subtle cool off-white |
| Surfaces | White |
| Main text | Deep charcoal |
| Secondary text | High-contrast slate |
| Typography | Inter or similar professional typeface |
| Company numbers | Clean monospace |
| Borders | Subtle neutral grey |
| Corner radius | Approximately 8–12px |
| Shadows | Minimal |
| Icons | Lucide |
| Content width | Approximately 1120–1200px |

## Page structure

### Header

A compact FileSure identity, with a subtle indication that this is a company search directory.

### Search workspace

- **Company Search** heading
- Short supporting sentence
- Prominent search input
- State and status filters
- Clear search action
- Useful example searches when empty

### Results

- Dynamic result count
- Contextual feedback for corrected searches
- Company name and CIN
- Matching former name where applicable
- Incorporation date
- State
- Status badge
- Paid-up capital
- Copy CIN action
- Show more functionality

### Mobile

Purpose-designed stacked company results that preserve the information necessary to distinguish companies.

## Our signature design decision

I want to emphasise **the differences between companies that have identical names**.

Imagine a user searches for `Manthan Logistics` and sees seven companies. They should be able to compare their state, incorporation date, status and company number immediately.

This is where the dataset analysis directly influences the interface.

---

# 4. PROMPT 3 — Complete UI/UX implementation

Send this in the **same Codex conversation**.

```text
I've reviewed the search implementation and validation
report. I'm satisfied with the direction of the search
engine for this iteration.

The distinction between actual matches and corrections
is especially important, and I want the interface to
preserve it.

I also understand that the generated typo benchmark
measures controlled recovery rather than universal search
accuracy. We will revisit precision and deployment
compatibility during final QA.

Let's now implement the complete frontend.

Design is explicitly worth as much as engineering in
this assignment. Treat this iteration as a product
design and frontend engineering exercise.

I want a polished, production-quality company search
experience that could plausibly be integrated into
FileSure's existing product tomorrow.

TARGET USERS

- Chartered accountants checking company records.
- Lawyers identifying the correct legal entity.
- Business owners researching companies.
- First-time visitors who have received no instructions.

The primary user objective is to confidently identify
the correct company as quickly as possible.

PRODUCT INSIGHT

Our dataset analysis showed that 308 out of 600 records
share an exact registered name with another company.

Even combining registered name, state and status leaves
16 records in duplicate groups.

However, adding incorporation year distinguishes every
record in this dataset.

Use this finding to drive the visual hierarchy.

A user should be able to distinguish near-identical
companies without opening every result individually.

VISUAL DIRECTION

Create a professional financial research and corporate
information interface.

Aim for a calm, refined and trustworthy visual identity
with excellent typography, spacing, alignment and
information density.

Use FileSure's actual website as a visual reference
where accessible.

My preferred direction:

- Restrained brand-inspired purple as the primary accent.
- White surfaces on a very subtle cool neutral background.
- Deep charcoal primary text.
- Readable secondary text.
- Subtle borders and minimal shadows.
- Professionally designed typography.
- Consistent spacing and corner radii.
- Lucide icons where they communicate functionality.
- A deliberate, compact visual hierarchy.

Use an appropriate professional sans-serif typeface,
such as Inter, with a sensible fallback.

The interface should feel intentionally designed at
both desktop and mobile widths.

Avoid the following:

- Oversized marketing hero sections.
- Excessive gradients.
- Glassmorphism.
- Decorative background blobs.
- Large dashboards and meaningless statistics cards.
- Excessive pills or rounded containers.
- Unnecessary sidebars.
- Artificial loading animations.
- Fake navigation links.
- Non-functional buttons.
- Decorative company logos or random company initials.
- AI sparkle icons.
- Excessive explanatory text.
- Generic template-like styling.
- Excessive whitespace that pushes results below the fold.

Do not add decorative features merely to make the
application look more complex.

PAGE STRUCTURE

1. HEADER

Create a compact and professional header.

Use an appropriate FileSure-inspired wordmark or an
original understated brand treatment consistent with
the assignment.

Keep it clean and functional.

Do not imply that this demonstration is the official
production registry.

Do not introduce fake account controls, login buttons,
navigation menus or links to nonexistent features.

A discreet sample-data indication is appropriate.

2. SEARCH WORKSPACE

Create a clear page heading such as "Company Search"
or a concise equivalent.

Include a short supporting sentence only if it improves
first-time usability.

The search input should be the most prominent interactive
element on the page.

Requirements:

- Search icon.
- Clear and descriptive placeholder communicating support
  for company names, previous names and company numbers.
- Visible keyboard focus state.
- Accessible label.
- Clear-input button when populated.
- Search updates as the user types.
- Responsive behaviour for lengthy input.
- No unnecessary search delay.
- No unnecessary submit button if live search is obvious.

Consider supporting "/" as a keyboard shortcut to focus
search when the user is outside an editable control.

Provide State and Status filters close to the search input.

The filters should be immediately understandable and
should use actual values derived from the dataset.

Default to all states and all statuses.

Show a clear reset action when filters are active.

The search query and filters should work independently
and together.

On the initial empty screen, consider a small number of
subtle, clickable example searches using real dataset
values, if they improve discoverability.

Avoid cluttering the search workspace.

3. RESULTS INFORMATION HIERARCHY

Use an aligned, information-dense desktop result layout
that supports comparison across multiple companies.

Prefer a well-designed semantic table or structured
list with aligned columns.

The following information should be available:

- Registered company name as the primary element.
- Company number beneath or immediately adjacent to it.
- Copy company number action.
- Matching previous name when relevant.
- State.
- Incorporation date.
- Status.
- Paid-up capital as secondary information where space
  allows.

Use actual dataset values exclusively.

Format incorporation dates in a human-readable Indian
format, for example 04 Oct 1991.

Format paid-up capital correctly using Indian currency
grouping and the rupee symbol.

Ensure that company numbers remain readable, selectable
and easy to copy.

Every result must retain the full legal company name.

Do not truncate important company information in a way
that prevents users from distinguishing companies.

The layout should allow several results to be visible
on a normal laptop screen without unnecessary scrolling.

Use subtle row separators and thoughtful hover states.

Avoid making rows look clickable if they do not perform
an action.

Do not add separate company detail pages unless there
is a compelling usability reason.

4. COMPANY STATUS

Provide carefully styled status badges for the four
actual statuses.

- Active
- Amalgamated
- Strike Off
- Under Liquidation

Use restrained colours, adequate contrast and visible
text labels.

The interface must not rely on colour alone.

Do not introduce unrelated status categories.

5. MATCH EXPLANATIONS

Use the existing typed search metadata.

If a company matched through its previous name, display
that previous name clearly alongside the current name.

For example, the result for "Everline Foods" should make
it immediately obvious why Quillon Agro India Private
Limited appeared.

Use wording such as "Formerly" or "Matched previous name".

If a user searches for a misspelled name and the engine
performs a correction, communicate that correction in a
subtle and understandable way.

Maintain the original user query in the input.

Avoid arbitrary similarity percentages or unnecessary
technical explanations.

For a possible company number correction, communicate
explicitly that no exact number was found and show the
suggested number distinctly.

Do not present a suggested company number as a confirmed
exact identifier.

If several identifier corrections are possible, avoid
implying that any one suggestion is definitive.

Consider restrained highlighting of genuinely matched
text when reliable.

Do not use unsafe HTML injection or inaccurate highlights.
If highlighting would make the results visually noisy,
prioritize readability.

6. RESULTS COUNT AND BROWSING

Show a clear, dynamically updated result count.

The initial directory should allow browsing all 600
companies, with the count calculated from the data.

Initially render 20 companies with an accessible
"Show more" action when additional results exist.

Search and filtering must operate on the entire dataset.

Reset the displayed result limit when the search query
or filters change.

Show accurate counts and appropriate singular/plural
wording.

Avoid presenting a large collection of unnecessary
pagination controls.

7. EMPTY AND EDGE STATES

Design these states individually and intentionally:

A. Empty search
   Show the browsable directory and useful search
   affordances.

B. Whitespace-only input
   Behave consistently with an empty search.

C. Legitimate query with no results
   Provide a concise message and useful recovery advice.

D. Matching companies excluded by filters
   Explain that the filters are hiding matches.
   Show the actual unfiltered count where useful.
   Provide a clear-filters action that preserves the
   original search query.

E. Punctuation-only input
   Provide a helpful validation message.

F. Input longer than 200 characters
   Explain the limit politely without silently
   truncating text or expanding the page layout.

G. Very long pasted input
   The page must remain responsive when 10,000
   characters are pasted.

H. Company number suggestions
   Distinguish possible corrections from exact matches.

I. Invalid or unavailable dataset
   Provide a meaningful error state instead of a
   blank screen.

Do not show irrelevant suggestions just to populate
an empty state.

8. MOBILE EXPERIENCE

Design mobile deliberately.

Do not simply shrink the desktop table or require
horizontal scrolling.

Use a compact stacked result layout that retains the
company name, company number, status, state and
incorporation date.

Display secondary information where it remains useful.

Ensure:

- Full company names wrap naturally.
- Long identifiers do not overflow.
- Filters remain easy to access.
- Copy actions are comfortable to tap.
- Status badges do not collide with company names.
- Example searches wrap correctly.
- Touch targets are appropriately sized.
- Search interaction remains usable with the mobile
  keyboard open.
- No horizontal page overflow.

Pay particular attention to widths of 320px, 375px,
390px, 768px, 1024px and 1440px.

9. ACCESSIBILITY AND INTERACTION DETAILS

- Semantic HTML.
- Proper labels for all interactive controls.
- Visible keyboard focus.
- Logical tab order.
- Accessible copy-button labels.
- Accessible result-count announcements without
  excessive screen-reader noise.
- Appropriate text and background contrast.
- Keyboard-operable filters.
- Respect reduced-motion preferences.
- Brief and accurate clipboard feedback.
- Handle clipboard failures gracefully.

Keep interactions fast and subtle.

10. TECHNICAL IMPLEMENTATION

Use the existing React, TypeScript, Tailwind and
Lucide setup.

Preserve the search engine and existing automated tests.

Consume the existing directory.search() contract rather
than duplicating search logic inside React.

Prefer a small number of reusable components with clear
responsibilities.

Keep application state minimal.

Avoid new dependencies unless they solve a meaningful
problem.

Preserve the original CSV and all 600 companies.

If the interface exposes a genuine issue in the existing
search contract, explain it, add a regression test and
make the smallest appropriate fix.

Do not hardcode demonstration results.

Do not introduce fake data or unsupported claims.

11. VISUAL VALIDATION

The previous iteration experienced a browser connection
timeout. Resolve that issue if possible and perform
actual browser-based validation.

After implementing the interface, run the application
and inspect its rendered appearance.

Use Playwright, available browser tools or another
appropriate real browser testing method.

Capture and inspect screenshots for:

- Desktop initial directory.
- Desktop search for "Manthan Logistics".
- Previous-name search for "Everline Foods".
- Misspelled search for "Bluepaek Infra India Limited".
- Company number suggestion for U26441RJ1988PLC100138.
- Filtered empty state using Manthan Logistics and Delhi.
- Genuine no-results state.
- Mobile initial view.
- Mobile search results.
- Mobile long-input state.

Review the screenshots yourself and perform a design
refinement pass before reporting completion.

Look specifically for:

- Poor alignment.
- Excessive whitespace.
- Inconsistent padding.
- Weak typography.
- Insufficient contrast.
- Awkward line wrapping.
- Horizontal overflow.
- Overcrowded mobile layouts.
- Results pushed unnecessarily far down the page.
- Elements that appear interactive but are not.

Test actual interactions including typing, clearing,
combining filters, resetting filters, copying company
numbers and loading more results.

If browser execution remains unavailable, report the
exact blocker and do not claim visual verification.

12. FINAL VALIDATION

Run:

- npm test
- npm run typecheck
- npm run lint
- npm run build

Confirm that the original search behaviour and automated
tests remain intact.

Report:

1. The major design decisions and their reasoning.
2. The component structure and files changed.
3. Desktop and mobile screenshots, where available.
4. Actual browser testing performed.
5. Interaction or visual issues discovered and fixed.
6. Automated test and build results.
7. Remaining limitations and anything unverified.
8. Exact instructions for opening the local website.

Do not spend time on deployment, GitHub publishing,
AI chat exports or submission documentation yet.

I want to review the actual interface before we proceed
to final QA and deployment.

Take ownership of the implementation and visual quality.
Aim for a carefully designed professional product that
is easy to understand within the first few seconds.
```

---

# 5. What you should do after Codex completes this

Even if Codex reports that the interface looks excellent, **we need to judge the actual visual output ourselves.**

Open PowerShell:

```powershell
Set-Location "E:\FileSure-Company-Search"
npm run dev
```

Open the local URL displayed in the terminal.

Usually it will be [http://localhost:5173](http://localhost:5173).

Send me the following screenshots along with Codex's response.

| Screenshot | Search |
|---|---|
| 1 | Initial homepage |
| 2 | `Manthan Logistics` |
| 3 | `Everline Foods` |
| 4 | `Bluepaek Infra India Limited` |
| 5 | `Manthan Logistics` with Delhi filter |
| 6 | `zzzzzz` |
| 7 | Mobile homepage |
| 8 | Mobile search results |

For mobile screenshots, you can use Chrome's device toolbar with `Ctrl + Shift + M` after opening Developer Tools.

I'll review them from both a product manager's and a frontend engineer's perspective.

# 6. Remaining roadmap

| Phase | Status |
|---|---|
| Dataset analysis | ✅ Complete |
| Architecture | ✅ Complete |
| Search engine | ✅ Complete |
| Search regression testing | ✅ Reported passing |
| UI/UX implementation | 🟡 Next |
| Visual refinement | Pending |
| Independent search and browser QA | Pending |
| Deployment verification | Pending |
| GitHub and README | Pending |
| AI chat exports | Pending |
| Video script and recording | Pending |
| Final submission | Pending |

**Send Prompt 3 now.** This is the phase where we need to make the strongest visual impression on the evaluators.

---

## User

![image](assets/684abfdf-84cc-4f74-a066-d13a8f31bf93.webp)
![image](assets/c48b6554-93b5-448f-8e08-991fe2a9f914.webp)
![image](assets/3e58c02b-dcfa-46e1-9943-0ed0f49462f3.webp)
![image](assets/43b7446d-8027-4dca-81c6-0f87d6e84a56.webp)
![image](assets/da7f6721-cc59-4e37-add4-2c09eadcb2d8.webp)
![image](assets/3c38f45a-2678-4524-bee1-19733567b320.webp)
![image](assets/9f7b25a4-903f-4b90-9e0b-f33bc467d877.webp)
![image](assets/b57e51fb-14f5-46eb-ba1d-ef52a6c11c99.webp)
![image](assets/3eac7be1-523f-4e48-ac71-2faee4d91134.webp)
![image](assets/4550d4d3-8eff-40be-98b1-50e5b23d3c28.webp)
![image](assets/d5dd4626-57f8-4739-9b4a-c775220512b8.webp)
![image](assets/db5dc2d8-7e1d-4ed9-8e66-f10137997f4f.webp)

---

## ChatGPT

I've carefully reviewed all 12 screenshots across desktop, tablet and mobile.

**My recommendation is to retain the current design direction and perform one focused refinement pass before final QA and deployment.**

The interface already looks professional and appropriate for FileSure's audience. However, there are opportunities to make it more distinctive and improve usability.

# 1. Independent UI/UX evaluation

My subjective assessment based on the screenshots:

| Category | Rating |
|---|---:|
| Professional appearance | 8.5/10 |
| Visual hierarchy | 8/10 |
| Typography | 8/10 |
| Colour consistency | 9/10 |
| Information density | 9/10 |
| Desktop usability | 8.5/10 |
| Mobile usability | 8.5/10 |
| Empty states | 9/10 |
| Search correction communication | 9/10 |
| Product differentiation | 7.5/10 |
| **Overall** | **8.5/10** |

These are visual assessments. Screenshots alone cannot establish interaction correctness or accessibility compliance.

# 2. What's already working well

### Desktop interface

- Clean FileSure-inspired branding.
- Appropriately restrained use of purple.
- Search is immediately discoverable.
- Excellent alignment of company information.
- Indian currency formatting.
- Status badges are distinguishable.
- Plenty of results visible without scrolling.
- No unnecessary marketing content.

### Mobile interface

The mobile implementation is particularly good. It preserves the important company information without requiring a horizontally scrolling table.

The screenshot with two active Manthan Logistics companies in Telangana demonstrates exactly why incorporation dates matter.

### Empty states

Both empty states communicate different problems effectively.

- No companies found.
- Companies exist but are excluded by filters.

This is a thoughtful product decision.

### Company number corrections

The amber warning and explicit **Suggested CIN** label are appropriate for a financial research product.

We should preserve this behaviour.

# 3. What I would improve before submission

## Improvement 1 — Highlight matched text

Currently, when searching for `Manthan Logistics`, every registered company name appears in the same styling.

A restrained match highlight would make scanning easier.

For example:

- **Manthan Logistics** India Private Limited
- **Manthan Logistics** Limited
- **Manthan Logistics** Private Limited

Use a subtle lavender background behind genuinely matched text.

This becomes especially valuable when searching partial names, historical names or company numbers.

**Priority — High**

## Improvement 2 — Improve the initial search experience

The current example searches are useful but visually resemble ordinary text links.

I'd make them slightly more intentional and discoverable.

For example:

**Try a search**　`Manthan Logistics`　`Everline Foods`　`U26441RJ1988PLC100137`

Use understated interactive styling with proper hover and keyboard focus.

These examples naturally demonstrate duplicate names, former names and identifier searches.

**Priority — Medium**

## Improvement 3 — Make identical-name results easier to recognise

This is our biggest opportunity to demonstrate product thinking.

When a query returns multiple companies with an identical registered name, consider a small contextual message such as:

> **5 companies share the same registered name.** Compare their state, incorporation date and CIN.

Only show it when genuinely useful and calculated from the results.

Avoid repeating the message for every group or showing it during ordinary directory browsing.

**Priority — Medium**

## Improvement 4 — Improve CIN readability and copy feedback

Company numbers are among the most important fields, yet their typography currently looks slightly small and muted.

I would:

- Increase CIN contrast slightly.
- Maintain monospace typography.
- Improve the copy button's interactive area.
- Show a small checkmark and accessible confirmation after copying.
- Visually distinguish the changed character in suggested CINs when reliable.

**Priority — High**

## Improvement 5 — Fix tablet spacing

In the tablet screenshot, the **Under Liquidation** badge is extremely close to the right boundary.

This suggests that the responsive table needs a little more breathing room at intermediate widths.

Check widths between 700px and 1024px carefully, particularly with long names and statuses.

**Priority — High**

## Improvement 6 — Improve spelling correction communication

Currently the interface says:

> Showing results for “Bluepeak” instead of “Bluepaek”.

That's understandable, but for a multi-word search I'd prefer:

> Showing results for **Bluepeak Infra India Limited**

The original misspelled query should remain in the search input.

Where appropriate, allow the user to apply the corrected spelling.

**Priority — Medium**

## Improvement 7 — Shareable search URLs

This is the one additional functional feature I would seriously consider.

Imagine a CA wants to share a search with a colleague.

A URL could preserve the current query and filters.

```text
/?q=Manthan+Logistics&state=Telangana&status=Active
```

Opening it should restore the same search experience.

This is a practical enhancement that gives you an additional engineering decision to explain in the interview.

Keep it lightweight and ensure browser navigation works correctly.

**Priority — Medium**

---

# 4. What I would deliberately avoid adding

At this stage, don't let Codex introduce unnecessary complexity.

- Login and registration
- Company profile pages
- Comparison modals
- Dark mode
- Dashboards
- Charts
- Export functionality
- AI chatbots
- Search history
- Bookmarks
- Additional filters
- Excessive animations

The assignment is a company search page. We should demonstrate excellent execution within that scope.

# 5. PROMPT 4 — UI refinement and product polish

Send this in the same Codex conversation.

```text
I've manually reviewed the desktop, tablet and mobile
screenshots, including the initial directory, duplicate
company results, former-name matches, spelling corrections,
CIN suggestions, filtered empty state and long-input state.

The current design direction is appropriate for FileSure's
professional audience. I want to preserve the existing
visual identity, clean layout, compact header, responsive
result structure and restrained purple branding.

I do not want a complete redesign.

I want one focused product and visual refinement pass
based on specific observations from the rendered interface.

Please inspect the current implementation before making
changes and exercise independent design judgement.

1. MATCH HIGHLIGHTING

When searching for Manthan Logistics, I noticed that
the matched portions of the company names are visually
indistinguishable from the remaining text.

Implement restrained match highlighting where it can be
done accurately.

Consider a subtle lavender background behind matched
text, preserving the existing company-name typography.

Requirements:

- Highlight genuine matching text in current names.
- Highlight the relevant former name when the result
  matched through a historical name.
- Support meaningful partial matches.
- Support company-number matches where appropriate.
- Preserve the original capitalization and legal name.
- Avoid highlighting irrelevant legal suffixes excessively.
- Avoid making entire result rows purple.
- Do not introduce misleading highlights for corrected
  or normalized matches.
- Do not use dangerouslySetInnerHTML.
- Ensure special characters in user input are safe.
- Preserve the readability and accessibility of all text.

If accurate highlighting is unavailable for a particular
match type, gracefully omit it.

Keep the implementation simple and independently testable.

2. DUPLICATE COMPANY IDENTIFICATION

The dataset analysis revealed that 308 records share
an exact registered name.

The mobile Manthan Logistics example also contains two
Active companies in Telangana with identical registered
names, distinguishable through incorporation date and CIN.

I want the interface to help users recognise this
ambiguity without cluttering ordinary searches.

Evaluate a concise contextual hint for sufficiently
specific searches that return multiple companies with
the same registered name.

For example:

"5 companies share this registered name. Compare their
state, incorporation date and CIN."

The information must be calculated from actual results.

Requirements:

- Do not hardcode any company names or counts.
- Do not display this during empty directory browsing.
- Avoid misleading counts when several duplicate groups
  occur in the same search.
- Respect active filters.
- Do not count records outside the relevant result set.
- Avoid crowding the interface with repeated warnings.
- Keep company number and incorporation date immediately
  visible.

If a conditional hint creates unnecessary noise, explain
the trade-off and use a more restrained alternative.

3. COMPANY NUMBER AND COPY INTERACTION

The CIN typography currently appears slightly muted,
especially during comparison of similar companies.

Improve readability while preserving the monospace style
and existing information hierarchy.

Inspect the copy button and ensure:

- A comfortably sized interactive target.
- Clear hover and keyboard-focus feedback.
- An accessible label identifying the action.
- A brief checkmark or equivalent successful-copy state.
- Accurate clipboard feedback.
- Graceful handling when clipboard access fails.
- No layout movement during the feedback transition.
- The copied value is always the original full CIN.

For suggested identifiers, preserve the explicit warning
and Suggested CIN label.

Consider subtly identifying the changed character when
a correction involves a single clear substitution.

Avoid introducing complex visual differences for ambiguous
insertions, deletions or transpositions.

4. TABLET RESPONSIVENESS

In the 768px screenshot, the Under Liquidation badge
appears extremely close to the right boundary of the
results table.

Investigate the table layout across intermediate widths.

Test at:

- 700px
- 720px
- 768px
- 820px
- 900px
- 1024px

Pay particular attention to:

- Under Liquidation status.
- Long registered company names.
- Previous-name matches.
- Long state names.
- Full CIN visibility.
- Right-edge padding and alignment.
- Browser zoom and enlarged text.

Ensure there is no clipping, overlap, accidental
horizontal overflow or cramped status badges.

Adjust breakpoints, column widths or padding according
to the actual rendered content.

5. SEARCH CORRECTION COMMUNICATION

The existing spelling correction notice currently explains
the corrected token.

For a multi-word query such as:

Bluepaek Infra India Limited

I would prefer the user to understand the complete
interpreted search.

Consider displaying:

Showing results for "Bluepeak Infra India Limited"

Preserve the user's original text in the input.

Use the existing correction metadata and retain all
unchanged query terms accurately.

Only offer an action to apply a correction if it is
reliable and useful.

Keep approximate company-number suggestions visually
distinct from ordinary spelling corrections.

Do not silently replace the user's input.

6. INITIAL SEARCH EXAMPLES

The existing example searches are useful because they
demonstrate three different search capabilities.

Refine their visual affordance so first-time visitors
can recognise that they are interactive.

Keep them lightweight and professional.

Avoid oversized chips, decorative icons or unnecessary
additional vertical space.

Provide visible hover and keyboard-focus states.

Keep the mobile experience uncluttered.

7. SHAREABLE SEARCH STATE

I would like a lightweight way for a CA or lawyer to
share a particular search with a colleague.

Implement query and filter persistence through URL
parameters using the browser's native URL APIs.

For example:

?q=Manthan+Logistics&state=Telangana&status=Active

Requirements:

- Restore the search query and filters on initial load.
- Preserve the same result set after refresh.
- Support browser back and forward navigation sensibly.
- Avoid creating a new browser history entry for every
  individual keystroke.
- Remove empty parameters.
- Handle unsupported filter values gracefully.
- Properly encode special characters.
- Do not place excessively long or invalid input into
  the URL.
- Avoid stale URL parameters after clearing searches.
- Do not send search queries to external services.
- Do not add a routing dependency solely for this feature.

Keep the displayed result limit local unless there is
a strong reason to persist it.

If the existing architecture makes this disproportionately
complex, explain the trade-off before expanding scope.

8. TYPOGRAPHY AND VISUAL POLISH

Review the actual rendered interface and make small,
intentional improvements where justified.

Focus on:

- CIN readability.
- Secondary text contrast.
- Table header clarity.
- Vertical rhythm between controls and results.
- Consistent spacing.
- Mobile touch targets.
- Copy-button alignment.
- Empty-state messaging.
- Active filter visibility.
- Consistent focus treatment.

Retain the existing compact layout and professional
appearance.

Do not add marketing sections, analytics dashboards,
large illustrations, dark mode, unrelated features,
decorative gradients or excessive animation.

Avoid changing things solely for visual novelty.

9. REGRESSION TESTING

Preserve the existing search behaviour and all current
automated tests.

Add targeted tests for any new logic, particularly:

- Highlighting with special characters.
- URL serialization and restoration.
- Invalid URL parameters.
- Search and filter clearing.
- Duplicate-group count calculations, if implemented.
- Corrected query reconstruction.
- Clipboard interaction where testable.

Perform actual browser testing and inspect screenshots
after implementation.

Verify these end-to-end scenarios:

A. Search Manthan Logistics.
B. Filter to Telangana and Active.
C. Confirm the two distinct companies remain visible.
D. Refresh the page and confirm the search is restored.
E. Open the generated URL in a fresh browser context.
F. Clear filters without losing the original query.
G. Search Everline Foods and verify its historical match.
H. Search Bluepaek Infra India Limited.
I. Search U26441RJ1988PLC100138.
J. Copy a CIN and verify the copied value.
K. Enter punctuation and special characters.
L. Paste a 10,000-character query.
M. Test the narrowest mobile width.
N. Test tablet status badge spacing.
O. Test keyboard-only navigation.

Run all automated tests, type checking, linting and
the production build.

10. REPORTING

Provide:

- A concise before-and-after description of each
  meaningful change.
- Screenshots of the refined desktop, mobile and
  tablet layouts.
- Actual browser interaction test outcomes.
- Any regression discovered and corrected.
- Automated validation results.
- Any requested refinement you deliberately chose
  not to implement and the reasoning.
- Remaining limitations.

Keep the changes proportionate to a three-hour
take-home assignment.

Please do not change the core search algorithm unless
you discover a reproducible defect.

Do not deploy or publish yet.

Stop after the refinement and validation pass so I
can perform a final review.
```

# 6. Our strongest video demonstration

Keep the following sequence in mind. We'll use it when recording your walkthrough.

| Demonstration | What it proves |
|---|---|
| `Manthan Logistics` | Multiple relevant companies |
| Telangana + Active | Two identical-name legal entities |
| Compare 1997 and 2000 incorporation dates | Data-driven design decision |
| `Everline Foods` | Previous-name discovery |
| `Bluepaek Infra India Limited` | Typo tolerance |
| `U26441RJ1988PLC100138` | Responsible identifier correction |
| `Manthan Logistics` + Delhi | Intelligent empty state |
| `Manthan Packaging` | Prevention of misleading matches |
| `indra` | Challenging and correcting AI reasoning |

# 7. Current project progress

| Phase | Status |
|---|---|
| Dataset analysis | ✅ Complete |
| Search architecture | ✅ Complete |
| Search implementation | ✅ Complete |
| Automated search testing | ✅ Reported passing |
| Desktop UI | ✅ Implemented |
| Mobile UI | ✅ Implemented |
| Empty and error states | ✅ Implemented |
| Visual refinement | 🟡 Current |
| Independent final QA | Pending |
| GitHub and documentation | Pending |
| Public deployment | Pending |
| AI chat exports | Pending |
| Video recording | Pending |
| Submission | Pending |

**Send Prompt 4 now.** After this refinement, I would freeze feature development and concentrate on reliability, deployment, documentation and your submission video.

---

## User

![image](assets/4e7b0b84-3148-4810-824e-21a8e0bd000f.webp)
![image](assets/e704c408-269a-48df-873b-84181fab4951.webp)
![image](assets/353330b3-621c-4be9-8b93-0da1187c2e39.webp)
![image](assets/8f80ef3e-180f-4f9b-9cf0-70b3313ad2da.webp)
![image](assets/69873e84-a9bc-445e-82da-ad1232cbfd8c.webp)
![image](assets/0c2841bb-3354-4ad1-91be-c51f601f4000.webp)
![image](assets/fc1c62c3-9ac9-4f6e-9e35-14d340adedc0.webp)
![image](assets/f54b3fd6-509b-466e-84db-c3da1646aeef.webp)
![image](assets/8d4b3d48-dfa5-4e83-975f-53f97b5da2a2.webp)
![image](assets/6e230b94-861b-4b84-933c-a14a31ec5566.webp)
![image](assets/f041897f-4c9c-466c-99c3-3b89a5e88045.webp)

---

## ChatGPT

I've reviewed all 11 updated screenshots, including the 320px mobile layout.

**I'm satisfied with the visual design. Let's freeze feature development and move to final quality assurance.**

The refinements have made the application more purposeful without unnecessarily complicating it.

# 1. Final design review

| Improvement | Assessment |
|---|---|
| Search highlighting | ✅ Subtle and readable |
| Duplicate company identification | ✅ Excellent product decision |
| CIN readability | ✅ Improved |
| Copy confirmation | ✅ Clear visual feedback |
| Historical name highlighting | ✅ Clear |
| Spelling correction explanation | ✅ Improved |
| Suggested CIN difference highlighting | ✅ Excellent |
| Tablet spacing | ✅ Improved |
| 320px mobile layout | ✅ Appears well accommodated |
| Desktop information density | ✅ Consistent |
| Shareable URLs | Requires functional verification |

**My updated visual assessment — 9/10.**

### What I particularly like

The message displayed alongside Manthan Logistics:

> 5 share the same registered name. Compare incorporation dates and CINs.

This demonstrates that you understood the dataset and designed around a genuine user problem.

Similarly, highlighting the changed digit in a suggested CIN is a thoughtful detail for someone researching legal entities.

These are two features worth explicitly demonstrating in your video.

# 2. What remains before submission

We should now concentrate on five things.

1. Independent engineering and functional QA.
2. Code quality and repository preparation.
3. Public deployment and live verification.
4. Authentic AI conversation exports.
5. Video demonstration and final submission.

We shouldn't spend another iteration making cosmetic changes unless testing reveals an actual problem.

# 3. PROMPT 5 — Independent final QA and engineering audit

This is an important prompt because FileSure is explicitly evaluating how you verify AI-generated work.

Send this in the same Codex conversation.

```text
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

# 4. Important — Start preserving your AI conversations

While Codex performs the audit, you can work on the mandatory chat submission requirement.

Create this folder inside your project:

```powershell
New-Item -ItemType Directory -Force -Path "E:\FileSure-Company-Search\ai-chats"
```

Eventually, it should contain the genuine exported conversations.

```text
ai-chats/
├── 01-planning-and-review.md
└── 02-codex-development.md
```

Make sure you:

- Export this planning and review conversation.
- Export the complete Codex development conversation.
- Preserve your original prompts and AI responses.
- Check that exports are complete and readable.
- Check that no credentials or private information appear before publication.
- Refresh the exports after the remaining development conversations are completed.
- Obtain the required share links.

Do not ask Codex to generate these conversation files from memory. FileSure explicitly prohibits rewritten transcripts.

# 5. Recommended repository and deployment

Once QA is complete, I recommend these names.

| Item | Recommendation |
|---|---|
| Repository | `filesure-company-search` |
| GitHub owner | `HARJAPAN2005` |
| Hosting | Vercel |
| Project name | `filesure-company-search` |
| Visibility | Public |
| Framework | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |

We'll verify the actual available deployment URL before using it anywhere.

# 6. Our strongest interview talking point

Remember this explanation for the video:

> When I analysed the dataset, I found that over half the records shared an exact registered name with another company. Even combining name, state and status left 16 records ambiguous. Adding incorporation year distinguished every record in this dataset. That directly influenced my design. I kept incorporation dates and company numbers visible on both desktop and mobile, and added contextual guidance when multiple companies share a registered name.

This connects data analysis, engineering and product design in one explanation.

**Send Prompt 5 now.** Once you share the audit report, we'll proceed to repository preparation, deployment and live verification.

---

## ChatGPT

I’ll review the audit for release blockers and use the findings to write your next Codex prompt for GitHub and deployment.

---

## ChatGPT

I've reviewed the final QA report. **We're ready to proceed with GitHub publication and deployment.**

Today is **26 December 2026**, and the submission deadline is **11:59 PM IST tonight**. Let's prioritise getting the application publicly accessible, then complete the mandatory AI chat exports and video.

# 1. Final engineering assessment

Based on the audit report you shared:

| Evaluation | Result | Verdict |
|---|---:|---|
| Automated tests | 120/120 | ✅ |
| Exact CIN identification | 600/600 | ✅ |
| Registered-name groups | 424/424 | ✅ |
| Historical-name relationships | 90/90 | ✅ |
| Duplicate-name groups | 132/132 | ✅ |
| Filter combinations | 40/40 | ✅ |
| Varied single-edit typo recovery | 99.97% | ✅ |
| Intended result in top three | 99.64% | ✅ |
| Negative search queries | 16/16 | ✅ |
| Search latency p95 | 0.271 ms | ✅ |
| Browser DOM update p95 | 3 ms | ✅ |
| Production build | Successful | ✅ |
| Mobile accessibility defect | Fixed | ✅ |
| Clean online installation | Unverified | ⚠️ |
| Public deployment | Pending | ⏳ |
| GitHub repository | Pending | ⏳ |

These are results from Codex's audit. I haven't independently executed the application.

## Should we improve the search algorithm further?

The audit identified four unsuccessful manually selected variations:

- `Blue Peak Infra`
- `Manthan Logistix`
- `Indrayani Health Care`
- `Ever Line Foods`

It also identified cases where legitimate prefixes prevent spelling corrections.

These are genuine limitations worth acknowledging. The controlled 99.97% recovery measurement should never be presented as universal search accuracy.

I would retain the current implementation for submission, document these limitations and prepare to discuss how you would improve them during the live round.

**No further feature development for now.**

---

# 2. We have an excellent AI mistake for the video

The accessibility defect discovered during final QA is particularly valuable.

### What went wrong

The responsive CSS hid the paid-up capital column on tablets. Mobile styling restored the capital values but left the corresponding header hidden from assistive technology.

| Device | Before correction | After correction |
|---|---|---|
| Mobile | 4 headers / 5 cells | 5 headers / 5 cells |
| Tablet | 4 headers / 4 cells | 4 headers / 4 cells |
| Desktop | 5 headers / 5 cells | 5 headers / 5 cells |

This is stronger evidence than simply mentioning a typo or syntax error.

### What you can say in the video

> One mistake I discovered through AI-assisted testing involved the responsive layout. Visually, the mobile interface looked correct, but when I asked Codex to independently inspect the accessibility tree, it found that the mobile layout contained five data cells but only four column headers.
>
> The tablet CSS had hidden the paid-up capital column, and the mobile override restored its values without restoring the accessible header. I reviewed the finding and had Codex correct the CSS and verify the header-to-cell relationship across all three layouts.
>
> This reinforced why I wanted to validate the actual rendered application beyond screenshots and passing unit tests.

We'll use this as your primary AI mistake demonstration, with the `indra` search correction as a second example.

---

# 3. PROMPT 6 — GitHub, README, deployment and live verification

Send this in your existing Codex conversation.

```text
I've reviewed the final release-readiness report.

I'm satisfied with the current functional implementation,
responsive design and documented search trade-offs.

The finding involving the mobile accessibility tree was
particularly useful. Preserve the genuine before-and-after
evidence for my project walkthrough.

I agree that the existing conservative search policy is
appropriate for this submission. Document the limitations
honestly.

Feature development is now frozen.

Our remaining engineering objective is to publish a
professional public GitHub repository, deploy the
application on a free hosting platform and verify that
it works anonymously over the public internet.

I authorize you to create and publish a NEW public
GitHub repository under my account for this assignment
and deploy this application publicly using a free
hosting option.

GitHub account: HARJAPAN2005
Preferred repository: filesure-company-search
Preferred deployment platform: Vercel
Project directory: E:\FileSure-Company-Search

Do not modify unrelated repositories, existing deployed
applications or unrelated hosting projects.

Do not incur any charges.

Do not submit the assignment form.

PHASE 1 — REPOSITORY PREPARATION

Inspect the complete working directory and Git status.

Review every file intended for publication.

Include:

- Complete application source.
- Original supplied companies.csv.
- Automated tests.
- Search benchmark scripts.
- Dependency manifest and lockfile.
- Required build and configuration files.
- Appropriate documentation.
- Useful reproducible QA scripts where portable.

Exclude:

- node_modules.
- dist.
- Temporary project copies.
- Local caches.
- Browser profiles.
- Environment files.
- Credentials.
- Personal files.
- Machine-specific configuration.
- Unnecessary generated reports.
- Large QA archives.
- Unrelated screenshots.
- Temporary debugging scripts.
- Absolute local path references where inappropriate.

Review the dependency lockfile for portability.

Verify that no secrets, access tokens, credentials,
session data or private user information will be
committed.

Do not print credential values during these checks.

Create an ai-chats directory with a .gitkeep file if
the directory is currently empty.

I will supply authentic exported AI conversations
separately after development is complete.

Do not generate, reconstruct, summarize or fabricate
AI conversation transcripts.

Do not publish AI chat files during this phase unless
I explicitly provide and approve the genuine exports.

PHASE 2 — PROFESSIONAL README

Prepare a concise, polished README.md suitable for a
technical hiring manager and an engineer reviewing the
assignment.

Use the project title:

FileSure — Company Search

Include:

1. A short explanation of the problem and solution.

2. The verified live application URL once available.

3. One representative desktop screenshot and one
   mobile screenshot if suitable existing screenshots
   are available and appropriately sized.

4. Key functionality:

   - Registered-name search.
   - Previous-name search.
   - Company-number lookup.
   - Conservative typo tolerance.
   - Ranking and match explanations.
   - State and status filters.
   - Duplicate-company identification.
   - Shareable search URLs.
   - Responsive results.
   - Copyable company numbers.
   - Clear recovery and validation states.

5. A short product-design rationale explaining that
   308 of the 600 companies share an exact registered
   name, and that incorporation dates and company numbers
   help users distinguish legal entities.

6. Technology choices and why client-side processing
   is proportionate for this dataset.

7. A concise explanation of the search algorithm,
   normalization, match priorities, bounded edits,
   former-name matching and identifier suggestions.

8. A clear explanation of how to run locally:

   npm ci
   npm run dev

9. Commands for tests, type checking, linting,
   benchmarking and production builds.

10. A short project structure overview using actual
    filenames and directories.

11. A small table of helpful demonstration searches
    using real dataset queries and verified behaviours.

12. Honest limitations and realistic future improvements.

13. A brief AI-assisted development disclosure.
    Explain that AI was used for implementation,
    analysis and testing, with iterative review.

14. A clear indication that the supplied companies are
    fictional sample records for the assignment.

Keep the README concise and practical.

Do not include exaggerated claims, invented metrics,
universal accuracy guarantees, fake badges, personal
marketing paragraphs or claims of full WCAG compliance.

If measured performance or recovery metrics are included,
describe the evaluation methodology and limitations.

Only include metrics that another engineer can reproduce
using committed scripts or clearly documented procedures.

Do not claim that chat exports are present until the
actual files have been added.

PHASE 3 — FINAL LOCAL VALIDATION

Before publication, run:

npm test
npm run typecheck
npm run lint
npm run build

Verify:

- The original CSV remains unchanged.
- The expected 600 companies load correctly.
- All tests pass.
- The application remains functional.
- The lockfile is portable.
- The project contains no unnecessary deployment
  dependencies.

Previous installation verification relied on cached
npm packages.

Attempt an online clean installation where network
access permits, using an isolated temporary directory
that will not interfere with the existing working copy.

Do not present cached installation as online verification.

PHASE 4 — PUBLIC GITHUB REPOSITORY

Use the existing authenticated GitHub connection or
GitHub CLI if available.

Verify the authenticated account before publishing.

Create:

HARJAPAN2005/filesure-company-search

Visibility: Public
Default branch: main

Suggested repository description:

"Responsive company directory with typo-tolerant
search, historical-name matching, CIN lookup and
state/status filters."

If the repository already exists, inspect it before
proceeding. Do not overwrite an unrelated project,
delete an existing repository or force-push.

Create genuine, logically organised commits representing
the actual current work.

Do not fabricate an earlier development timeline,
backdate commits or manufacture a misleading history.

Review the staged file list before committing.

Push all intended source files to the public repository.

Verify the remote default branch, commit SHA, public
visibility and presence of source code.

Confirm the repository can be viewed without signing in.

PHASE 5 — PUBLIC DEPLOYMENT

Deploy the application to a new project on Vercel's free
hosting option if available and appropriate.

Preferred project name:

filesure-company-search

Use the existing Vite configuration.

Expected settings:

- Framework: Vite.
- Installation: npm ci.
- Build command: npm run build.
- Output directory: dist.

Select an available compatible Node.js runtime.

Use the actual production application.

Do not enable authentication, password protection,
deployment protection requiring sign-in or paid features.

Ensure the deployment URL is the stable public production
URL rather than a protected preview link.

If Vercel cannot be used because of account or connectivity
limitations, prefer GitHub Pages using an appropriate
base path and automatic build workflow, or another
suitable free static host.

Do not deploy to multiple hosting providers unnecessarily.

Do not ask me to paste authentication tokens or
credentials into this conversation.

If an interactive authentication step is genuinely
required, explain exactly what I need to complete
and continue after authentication.

Inspect real deployment logs.

Confirm that the hosting platform successfully installs
dependencies and builds from the repository.

If the deployment fails, diagnose the actual error,
apply the smallest appropriate fix, rerun relevant
checks, push the fix and redeploy.

PHASE 6 — LIVE PRODUCTION VERIFICATION

Once deployed, verify the actual public production URL
using an anonymous browser context.

Do not rely solely on a successful deployment status
or HTTP 200 response.

Verify the rendered application loads correctly with
all required JavaScript, CSS and dataset content.

Check:

1. Public access without authentication.
2. Initial directory count of 600 companies.
3. Manthan Logistics returns seven companies.
4. Telangana and Active filters return the two
   relevant Manthan Logistics companies.
5. Everline Foods returns the historical-name match.
6. Bluepaek Infra India Limited returns the corrected
   company with a clear explanation.
7. U26441RJ1988PLC100137 returns the exact company.
8. U26441RJ1988PLC100138 is explicitly identified
   as a possible correction.
9. Manthan Logistics with Delhi displays the
   recoverable filtered-empty state.
10. An unrelated query displays the no-results state.
11. Opening a shared URL in a fresh browser context
    restores its query and filters.
12. Refreshing that URL works.
13. Mobile and desktop layouts render correctly.
14. Copying a company number works where supported.
15. Show more works.
16. No unexpected console errors or failed assets.
17. No sign-in prompt or hosting protection page.

Verify there are no local filesystem dependencies or
localhost references required for the application to run.

Capture representative public production screenshots
at desktop and mobile sizes where possible.

If the public browser cannot be accessed from this
environment, identify exactly what remains unverified.

PHASE 7 — FINAL REPOSITORY SYNCHRONIZATION

Once the production URL is confirmed:

- Update README.md with the actual verified URL.
- Update the GitHub repository website field if supported.
- Verify README screenshots and relative links work.
- Commit and push documentation changes.
- Confirm the latest GitHub commit is reflected in
  the final production deployment.
- Confirm the working directory has no unintended
  uncommitted changes.

FINAL REPORT

Provide:

1. Verified public GitHub repository URL.
2. Verified public production application URL.
3. A working example shared-search URL.
4. Latest commit SHA.
5. Hosting platform and deployment status.
6. Clean installation and production build evidence.
7. Final automated test results.
8. Live anonymous browser verification results.
9. Any remaining technical limitations.
10. Exact remaining steps before assignment submission.

Use PASS, FAIL and NOT VERIFIED consistently.

Never fabricate URLs, commits, deployments, authentication
status or verification results.

Do not publish AI-generated replacement transcripts.
Do not record or upload the demonstration video.
Do not submit the FileSure application form.

Stop after the repository and live deployment are
complete and verified, or after identifying a genuine
external authentication blocker.
```

---

# 4. Meanwhile, complete the AI chat export preparation

**This is mandatory. FileSure explicitly says they will not review submissions without readable AI chats and a video.**

You have at least two conversations to preserve.

| Conversation | Suggested filename |
|---|---|
| This planning and review chat | `01-planning-and-review.md` |
| Codex implementation chat | `02-codex-development.md` |

Use the actual conversation export functionality or a suitable browser extension as requested in the assignment.

### Verify every export

- Your complete prompts appear in the file.
- AI responses appear in full.
- Messages are in chronological order.
- Code blocks are readable.
- The conversation hasn't been rewritten or summarised.
- No passwords, authentication tokens or sensitive information are exposed.
- The Markdown file actually opens correctly.

Export the final versions after all development work is complete.

Keep the corresponding share links ready as well.

# 5. Final video plan

We'll target approximately **7 minutes**, leaving a comfortable margin under their 10-minute limit.

| Time | What to demonstrate |
|---|---|
| 0:00–0:25 | Introduce yourself and the assignment |
| 0:25–1:15 | Explain the dataset findings |
| 1:15–2:45 | Demonstrate search and filters |
| 2:45–3:30 | Explain duplicate-company identification |
| 3:30–4:00 | Demonstrate mobile and empty states |
| 4:00–5:30 | Walk through actual search and frontend code |
| 5:30–6:30 | Explain the accessibility mistake and correction |
| 6:30–7:00 | Explain testing, limitations and trade-offs |
| 7:00–7:15 | Closing |

I'll prepare your exact spoken script with the actual filenames, functions, demo queries and what to show on screen once deployment is completed.

# 6. Final submission tracker

| Deliverable | Status |
|---|---|
| Dataset analysis | ✅ |
| Search engine | ✅ |
| Responsive UI | ✅ |
| Search highlighting | ✅ |
| Duplicate identification | ✅ |
| Shareable URLs | ✅ |
| Automated testing | ✅ |
| Local engineering audit | ✅ |
| Professional README | Next |
| Public GitHub repository | Next |
| Public live application | Next |
| Production verification | Next |
| Genuine Markdown chat exports | Pending |
| AI conversation share links | Pending |
| Demonstration video | Pending |
| Submission form | Pending |

**Send Prompt 6 now.** If Codex encounters authentication or deployment issues, share the exact output here. We'll resolve those before moving to the video and final submission.

[FileSure submission page](https://careers.filesure.in/project/send)
