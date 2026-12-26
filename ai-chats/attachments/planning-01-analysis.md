# FileSure Company Search — Pre-implementation analysis

## Executive summary

I programmatically inspected all 600 records in `companies.csv`, analysed naming patterns and collisions, tested a basic substring-search baseline, and inspected the public FileSure website.

**The most important finding is that 308 of the 600 companies share their exact registered name with another company.**

This makes company identification just as important as search accuracy. Even a perfectly spelled query can produce five equally valid matches.

| Finding                                    | Actual result |
| ------------------------------------------ | ------------- |
| Total companies                            | 600           |
| Unique company numbers                     | 600           |
| Unique registered names                    | 424           |
| Companies sharing an exact registered name | 308 (51.3%)   |
| Companies with previous names              | 90 (15%)      |
| Unique previous names                      | 86            |
| Previous names also used as current names  | 29            |
| States                                     | 10            |
| Statuses                                   | 4             |
| Company types inferred from identifiers    | 2             |
| Records sharing name, state and status     | 16            |
| Dataset size                               | 61,117 bytes  |

### My recommendation

Build a lightweight, entirely client-side React + TypeScript + Vite application with deterministic search ranking, conservative typo tolerance, and a professionally designed results interface.

The feature that could distinguish this submission is **explaining why each company matched while making similar companies easy to compare**.

No application code has been written. No files have been created or modified.

---

# 1. Dataset audit

## 1.1 Exact schema

The CSV contains seven columns, in the following order.

| Column                | Recommended TypeScript type | Missing | Distinct non-empty values |
| --------------------- | --------------------------- | ------- | ------------------------- |
| `company_number`      | `string`                    | 0       | 600                       |
| `name`                | `string`                    | 0       | 424                       |
| `old_name`            | `string \| null`            | 510     | 86                        |
| `state`               | `string`                    | 0       | 10                        |
| `incorporated`        | ISO date string             | 0       | 584                       |
| `status`              | String union                | 0       | 4                         |
| `paid_up_capital_inr` | `number`                    | 0       | 346                       |

All seven fields are stored as text in the CSV. The types above are the recommended application representations.

### Actual sample record

| Field           | Value                              |
| --------------- | ---------------------------------- |
| Company number  | `U91543WB1991PTC100411`            |
| Registered name | Quillon Agro India Private Limited |
| Previous name   | Everline Foods Pvt Ltd             |
| State           | West Bengal                        |
| Incorporated    | 1991-10-04                         |
| Status          | Active                             |
| Paid-up capital | ₹4,74,00,000                       |

## 1.2 Integrity checks

| Validation                                           | Result  |
| ---------------------------------------------------- | ------- |
| Exactly 600 data records                             | PASS    |
| Exactly seven fields per record                      | PASS    |
| Unique company numbers                               | PASS    |
| Duplicate complete rows                              | 0       |
| Valid calendar dates                                 | 600/600 |
| Positive integer capital values                      | 600/600 |
| Missing required fields                              | 0       |
| Leading or trailing whitespace                       | 0       |
| Repeated internal whitespace                         | 0       |
| Unexpected null placeholders                         | 0       |
| Non-ASCII characters                                 | 0       |
| Company-number year agrees with incorporation year   | 600/600 |
| Company-number state code consistently maps to state | 600/600 |
| Company-number type agrees with legal suffix         | 600/600 |

### Other useful statistics

| Attribute                | Observed value   |
| ------------------------ | ---------------- |
| Earliest incorporation   | 5 January 1985   |
| Latest incorporation     | 17 December 2024 |
| Minimum paid-up capital  | ₹2,00,000        |
| Median paid-up capital   | ₹2,33,00,000     |
| Maximum paid-up capital  | ₹4,99,00,000     |
| Shortest registered name | 20 characters    |
| Longest registered name  | 45 characters    |
| Previous-name length     | 20–37 characters |

### Assessment

The dataset is structurally clean. Most engineering effort should go towards relevance and ambiguity handling.

The missing `old_name` values are expected optional data. Duplicate company names must be preserved as independent records.

---

# 2. Actual dataset distribution

## 2.1 States

| State         | Companies | Percentage |
| ------------- | --------- | ---------- |
| Delhi         | 70        | 11.7%      |
| Uttar Pradesh | 70        | 11.7%      |
| Gujarat       | 67        | 11.2%      |
| Rajasthan     | 65        | 10.8%      |
| Karnataka     | 62        | 10.3%      |
| Maharashtra   | 60        | 10.0%      |
| West Bengal   | 57        | 9.5%       |
| Kerala        | 52        | 8.7%       |
| Tamil Nadu    | 52        | 8.7%       |
| Telangana     | 45        | 7.5%       |
| **Total**     | **600**   | **100%**   |

All 40 possible state-status combinations occur in the dataset.

**Product implication:** A simple alphabetically ordered state dropdown is sufficient. Searchable dropdowns and geographical hierarchies would add unnecessary complexity.

## 2.2 Company statuses

| Status            | Count | Percentage | Suggested visual treatment |
| ----------------- | ----- | ---------- | -------------------------- |
| Active            | 339   | 56.5%      | Green                      |
| Amalgamated       | 91    | 15.2%      | Blue                       |
| Strike Off        | 85    | 14.2%      | Muted red                  |
| Under Liquidation | 85    | 14.2%      | Amber                      |

Every status should have a visible text label alongside its colour.

**Important:** The default should include all statuses. A lawyer or accountant may specifically be investigating a company that has been struck off or amalgamated.

## 2.3 Company types

There is no explicit `company_type` column. However, two consistent patterns occur in the company numbers and registered names.

| Identifier code | Inferred type   | Companies |
| --------------- | --------------- | --------- |
| `PTC`           | Private Limited | 506       |
| `PLC`           | Public Limited  | 94        |

All 506 `PTC` records end in `Private Limited`. All 94 `PLC` records end in `Limited` without `Private`.

**There are no LLP records in this CSV**, despite FileSure's broader product supporting LLPs.

I would avoid introducing an LLP search category or company-type filter in this assignment.

---

# 3. Representation of company numbers and old names

## 3.1 Company numbers

Every company number is exactly 21 characters long and follows this observed pattern.

```regex
^U[0-9]{5}[A-Z]{2}[0-9]{4}(PTC|PLC)[0-9]{6}$
```

An actual example is `U63241UP2023PTC100000`.

| Segment | Value    | Observed interpretation     |
| ------- | -------- | --------------------------- |
| 1       | `U`      | Common leading character    |
| 2–6     | `63241`  | Five-digit code             |
| 7–8     | `UP`     | State code                  |
| 9–12    | `2023`   | Incorporation year          |
| 13–15   | `PTC`    | Company type                |
| 16–21   | `100000` | Registration-number segment |

Additional findings from the CSV:

- All 600 full identifiers are unique.
- All 600 final six-digit segments are unique within this dataset.
- All 600 first six-character prefixes are also unique.
- Shorter prefixes can correspond to several companies.

For example, `U801` matches four different identifiers.

The full company number should be the application's primary identity key.

### Recommended search support

| Query                       | Proposed behaviour                |
| --------------------------- | --------------------------------- |
| `U63241UP2023PTC100000`     | Exact identifier match            |
| `u63241up2023ptc100000`     | Same result                       |
| `U63241 UP 2023 PTC 100000` | Ignore formatting spaces          |
| `U63241`                    | Exact prefix match                |
| `100000`                    | Exact registration-segment match  |
| `U63241UP2023PTC100001`     | Possible one-character correction |

The last case must be clearly labelled as a suggested correction.

## 3.2 Previous company names

| Attribute                                     | Count |
| --------------------------------------------- | ----- |
| Companies with a previous name                | 90    |
| Companies without a previous name             | 510   |
| Distinct previous names                       | 86    |
| Repeated previous-name groups                 | 4     |
| Previous names containing `Pvt Ltd`           | 35    |
| Previous names containing `Private Limited`   | 42    |
| Previous names ending in standalone `Limited` | 13    |

I found no multiple-value previous-name fields. Each populated field contains one former company name.

There are no pipe-separated lists, semicolon-separated histories, or embedded lists requiring additional parsing.

### Important alias collision

`Indrayani Healthcare Private Limited` occurs as both a registered name and a previous name.

| Current registered name              | State       | Match relationship |
| ------------------------------------ | ----------- | ------------------ |
| Indrayani Healthcare Private Limited | Maharashtra | Current name       |
| Indrayani Healthcare Private Limited | Kerala      | Current name       |
| Jaldhara Trading Private Limited     | West Bengal | Previous name      |
| Rangoliya Chemicals Private Limited  | Gujarat     | Previous name      |

A user searching this name should be able to discover all four companies and immediately understand the relationship.

This is one of the strongest examples to demonstrate during the project walkthrough.

---

# 4. Duplicate names and naming patterns

## 4.1 Exact duplicate registered names

| Companies sharing one name | Number of name groups | Affected records |
| -------------------------- | --------------------- | ---------------- |
| 2                          | 100                   | 200              |
| 3                          | 24                    | 72               |
| 4                          | 4                     | 16               |
| 5                          | 4                     | 20               |
| **Total**                  | **132**               | **308**          |

The four most repeated exact names are:

- Manthan Logistics Private Limited
- Kaveriya Trading Private Limited
- Devgiri Chemicals Private Limited
- Vasundhra Chemicals Private Limited

Each appears five times.

### How much information is sufficient to distinguish companies?

I measured uniqueness using different combinations of available fields.

| Combination                                           | Distinct combinations | Records still in duplicate groups |
| ----------------------------------------------------- | --------------------- | --------------------------------- |
| Registered name                                       | 424                   | 308                               |
| Registered name + state                               | 571                   | 57                                |
| Registered name + state + status                      | 592                   | 16                                |
| Registered name + state + status + incorporation year | 600                   | 0                                 |
| Company number                                        | 600                   | 0                                 |

**This directly informs the result design.** State, status, and incorporation year should remain visible without requiring the user to open a detail page.

## 4.2 Common prefixes

There are only **25 distinct first words** among all 600 registered names.

The most frequent are:

| Prefix    | Records |
| --------- | ------- |
| Vasundhra | 31      |
| Yashodeep | 30      |
| Devgiri   | 29      |
| Orchidale | 29      |
| Parvatiya | 28      |
| Indrayani | 28      |
| Kaveriya  | 27      |
| Manthan   | 27      |
| Harbourly | 27      |
| Udayan    | 27      |

A query such as `Vasundhra` produces 31 current-name matches and six additional former-name matches.

Consequently, first-word matching alone is insufficient.

## 4.3 Industry-like name tokens

There are exactly 12 distinct second words.

| Token      | Count | Token       | Count |
| ---------- | ----- | ----------- | ----- |
| Chemicals  | 65    | Trading     | 48    |
| Steels     | 61    | Packaging   | 48    |
| Textiles   | 60    | Electricals | 48    |
| Agro       | 54    | Infra       | 47    |
| Healthcare | 53    | Foods       | 41    |
| Software   | 38    | Logistics   | 37    |

These are words in company names. The dataset provides no independently verified industry classification.

I would use these tokens for search relevance while avoiding an invented industry field.

## 4.4 Legal suffixes and punctuation

| Observed ending         | Count |
| ----------------------- | ----- |
| Private Limited         | 331   |
| India Private Limited   | 159   |
| Limited                 | 58    |
| India Limited           | 32    |
| (India) Private Limited | 16    |
| (India) Limited         | 4     |

Every registered name follows one of these six structures after its first two words.

Other findings:

- 20 registered names contain parentheses.
- 191 contain unparenthesized `India`.
- Parentheses are the only punctuation occurring in registered names.
- `Pvt Ltd` occurs exclusively in former names.
- No registered name contains an ampersand, hyphen, apostrophe or full stop.

This makes a small, intentional normalization policy practical.

---

# 5. Challenging real dataset examples

The following examples are drawn from actual records. Misspelled queries are deliberately constructed test inputs against those records.

| #  | Example                                     | Why a naive search struggles                                                                                                        |
| -- | ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| 1  | `Manthan Logistics Private Limited`         | Five companies have this exact name. Two are Active in Telangana.                                                                   |
| 2  | `Vasundhra Chemicals Private Limited`       | Five companies share the name and all five are Active.                                                                              |
| 3  | `Yashodeep Agro Private Limited`            | Four exact matches, including two Active companies in Delhi and two in Rajasthan.                                                   |
| 4  | `Bluepeak Infra India Limited`              | A separate `Bluepeak Infra India Private Limited` exists. Removing legal suffixes creates ambiguity.                                |
| 5  | `Chandika Textiles`                         | Three companies lack `India` and two contain `India`.                                                                               |
| 6  | `Indrayani Packaging India Private Limited` | Another company uses `(India)` instead of `India`. Both are Active.                                                                 |
| 7  | `Everline Foods Private Limited`            | The stored previous name is `Everline Foods Pvt Ltd`, belonging to Quillon Agro India Private Limited.                              |
| 8  | `Indrayani Healthcare Private Limited`      | Two current-name matches and two former-name matches.                                                                               |
| 9  | `Aarohan Foods Pvt Ltd`                     | Two companies have this previous name, while two others have the expanded current name.                                             |
| 10 | `Rangoliya Steels Pvt Ltd`                  | Three historical matches emerge after expanding abbreviations. One uses `Pvt Ltd` and two use `Private Limited`.                    |
| 11 | `Orchidale Trading Private Limited`         | An exact former name of Udayan Chemicals India Private Limited competes with a current `Orchidale Trading (India) Private Limited`. |
| 12 | `Bluepaek Infra India Limited`              | Adjacent character transposition prevents ordinary substring matching.                                                              |
| 13 | `Vasundhara Chemicals`                      | A plausible extra vowel changes the actual spelling `Vasundhra`.                                                                    |
| 14 | `Manthan Packaging`                         | No such name exists, but combining one company's current and former names can incorrectly manufacture a match.                      |
| 15 | `100001`                                    | No exact registration segment exists. Two different companies have segments one digit away.                                         |

## 5.1 Measured baseline performance

I ran a case-insensitive substring check independently against the registered name, previous name and company number.

| Query                            | Actual substring results | Desired behaviour                                  |
| -------------------------------- | ------------------------ | -------------------------------------------------- |
| `Bluepeak Infra India Limited`   | 1                        | Correct                                            |
| `Manthan Logistics`              | 7                        | Preserve all seven                                 |
| `Everline Foods Private Limited` | 0                        | Recover the former-name match                      |
| `Girnar Infra India Limited`     | 0                        | Recover the parenthesized name                     |
| `Bluepaek Infra India Limited`   | 0                        | Recover the intended company                       |
| `Vasundhara Chemicals`           | 0                        | Recover five relevant companies                    |
| `Rangoliya Steels Pvt Ltd`       | 1                        | Recognize the two expanded historical variants too |
| `U26441RJ1988PLC100138`          | 0                        | Suggest the actual identifier ending in `137`      |

These are measured baseline results. The proposed improved search has not been implemented or benchmarked.

---

# 6. Where aggressive normalization becomes dangerous

## 6.1 Removing too much information

I measured how many distinct current names survive progressively more aggressive normalization.

| Normalization applied                   | Distinct names remaining |
| --------------------------------------- | ------------------------ |
| Original registered names               | 424                      |
| Treat `(India)` and `India` identically | 417                      |
| Additionally remove legal suffixes      | 371                      |
| Additionally remove `India`             | 260                      |

Removing all these qualifiers reduces 424 distinct registered names to 260 search keys.

Under the most aggressive normalization, **517 of 600 companies belong to groups containing multiple records**.

### Recommendation

Maintain separate representations for:

- The original registered name used for display.
- A normalized full name used for matching.
- A simplified name used for broader candidate discovery.

An exact match against the full name must retain its ranking advantage.

## 6.2 Private and public companies

These three companies actually exist.

| Registered name                      | State       | Status      |
| ------------------------------------ | ----------- | ----------- |
| Bluepeak Infra India Limited         | Rajasthan   | Active      |
| Bluepeak Infra India Private Limited | Tamil Nadu  | Active      |
| Bluepeak Infra Private Limited       | West Bengal | Amalgamated |

A user explicitly entering `Bluepeak Infra India Limited` has supplied meaningful legal information.

Removing `Private`, `Limited` and `India` would make all three indistinguishable to the ranking algorithm.

## 6.3 Previous-name collisions

I found 29 distinct previous names that exactly match a registered name elsewhere.

After expanding `Pvt Ltd` and normalizing parentheses, this rises to **49 distinct overlapping names**, affecting 53 previous-name records.

Historical matches need their own visible explanation.

## 6.4 Combining unrelated name fields

Consider this actual record.

| Field          | Value                               |
| -------------- | ----------------------------------- |
| Company number | `U56181UP1985PTC179871`             |
| Current name   | Nilgirica Packaging Private Limited |
| Previous name  | Manthan Healthcare Pvt Ltd          |

A search algorithm that concatenates the two fields and requires every query word to appear somewhere could return this company for `Manthan Packaging`.

That company name does not exist in the dataset.

**Each name must be evaluated independently.** A company can qualify through either field, but individual query tokens should not be assembled across unrelated names.

## 6.5 Company-number corrections

Consider these actual records.

| Company                                  | Registration segment |
| ---------------------------------------- | -------------------- |
| Chandika Textiles Private Limited        | `100000`             |
| Udayan Electricals India Private Limited | `110001`             |

The nonexistent query `100001` is one substitution away from both.

Automatically selecting either company would be misleading.

For abbreviated numeric searches, I recommend exact matching only. Typo correction should be reserved for sufficiently complete company numbers.

---

# 7. Recommended search and ranking strategy

## 7.1 Search principles

The search should follow five rules.

1. Exact identifiers have the highest confidence.
2. Explicitly supplied name qualifiers influence ranking.
3. Former-name matches remain discoverable and explained.
4. Fuzzy matching is a fallback.
5. A genuine empty result is preferable to an unrelated suggestion.

## 7.2 Normalization

Apply consistent normalization to both indexed names and user queries.

| User input or pattern                      | Proposed treatment                         |
| ------------------------------------------ | ------------------------------------------ |
| `BLUEPEAK`                                 | Case-insensitive comparison                |
| `  Bluepeak   Infra  `                     | Trim and collapse whitespace               |
| `Pvt Ltd`                                  | Expand to `Private Limited`                |
| `Pvt. Ltd.`                                | Remove abbreviation punctuation and expand |
| `Ltd`                                      | Expand to `Limited`                        |
| `(India)`                                  | Allow equivalent `India` matching          |
| Extra formatting spaces in company numbers | Remove before identifier comparison        |

Preserve the original strings for display.

Avoid automatically deleting `India`, `Private` or `Limited` from the primary search representation.

## 7.3 Ranking hierarchy

I would use ordered match categories instead of an opaque overall percentage.

| Priority | Match category                                      |
| -------- | --------------------------------------------------- |
| 1        | Exact full company number                           |
| 2        | Exact registered name                               |
| 3        | Exact normalized registered name                    |
| 4        | Exact or normalized previous name                   |
| 5        | Exact company-number prefix or registration segment |
| 6        | Registered-name phrase or complete token match      |
| 7        | Previous-name phrase or complete token match        |
| 8        | Strong spelling-corrected registered-name match     |
| 9        | Strong spelling-corrected previous-name match       |

Within each category, prefer:

- Greater coverage of meaningful query words.
- Matching word order.
- Fewer spelling corrections.
- Agreement with explicitly supplied qualifiers.
- Deterministic alphabetical and company-number ordering for genuine ties.

A company's operational status or capital should not artificially improve its search relevance.

An exact historical match should also outrank a loose current-name resemblance.

## 7.4 Typo tolerance

My proposed starting thresholds are:

| Token length   | Allowed correction                                   |
| -------------- | ---------------------------------------------------- |
| 1–3 characters | Exact or prefix only                                 |
| 4–5 characters | At most one edit, with additional context            |
| 6–8 characters | At most one edit                                     |
| 9+ characters  | Up to two edits when supported by other exact tokens |

An edit can be an insertion, deletion, substitution or adjacent transposition.

These thresholds should be tested and adjusted against actual failures.

### Why token-level matching is particularly suitable here

The normalized dataset contains only **40 distinct name tokens**, including legal qualifiers.

I generated single-edit variants of this vocabulary in memory to examine ambiguity. Among the generated variants, only two forms overlapped between different vocabulary words.

Both involved `India` and `Infra`.

For example, `indra` could be a spelling error for either word.

This provides strong evidence for a controlled, token-based approach. It also shows why ambiguous corrections should require supporting context.

## 7.5 Company-number search

Handle company numbers separately from ordinary name searching.

| Input                                | Behaviour                              |
| ------------------------------------ | -------------------------------------- |
| Complete exact number                | Return the matching record             |
| Valid partial prefix                 | Return matching prefixes               |
| Exact six-digit registration segment | Return the matching record             |
| Nearly complete number with one edit | Show a clearly labelled possible match |
| Ambiguous short numeric typo         | Avoid automatic correction             |
| Unrelated number                     | Show no results                        |

I also checked the identifier set for overlapping single-edit corrections using shared subsequences. The full identifiers are sufficiently separated in this dataset to support conservative one-edit recovery.

## 7.6 Custom implementation versus Fuse.js

Fuse.js is a reasonable alternative. Its documented capabilities include approximate string matching, configurable thresholds, weighted fields and match scoring. [Fuse.js](https://www.fusejs.io/fuzzy-search.html?utm_source=chatgpt.com)

| Consideration                 | Custom token matching | Fuse.js                                |
| ----------------------------- | --------------------- | -------------------------------------- |
| Initial development speed     | Moderate              | Fast                                   |
| Exact-match control           | Excellent             | Requires additional ranking logic      |
| Legal suffix handling         | Explicit              | Requires preprocessing                 |
| Previous-name explanation     | Straightforward       | Requires match metadata and processing |
| Company-number safety         | Dedicated logic       | Should still use dedicated logic       |
| Typo tolerance                | Explicit edit rules   | Built in                               |
| Explainability                | High                  | Requires interpreting scores           |
| Additional runtime dependency | None                  | One                                    |
| Suitability for 600 records   | Excellent             | Excellent                              |

### My recommendation

**Use a lightweight custom matcher with bounded edit distance and transposition support.**

The reasons are specific to this dataset:

- Only 600 records.
- Only 40 normalized name tokens.
- High rates of exact name duplication.
- Predictable legal-name structures.
- A separate identifier matching policy is necessary anyway.
- Search ranking decisions can be explained during an interview.

Fuse.js would be my fallback if the custom approach starts consuming too much of the three-hour budget.

I would avoid Elasticsearch, embeddings, vector databases, external APIs and LLM-based search.

---

# 8. Product design and information hierarchy

## 8.1 FileSure visual context

I opened and visually inspected [FileSure's public homepage](https://www.filesure.in/?utm_source=chatgpt.com).

### Observed

- Purple FileSure wordmark and primary actions.
- Dark navy, bold sans-serif headings.
- White backgrounds with subtle lavender and peach gradients.
- Restrained borders and rounded search containers.
- A prominent central search experience.
- Suggested example searches beneath the input.
- Company and director search modes.
- Detailed company-record views that expose incorporation and capital information. [filesure.in](https://www.filesure.in/?utm_source=chatgpt.com)

### Proposed adaptation

I would retain the visual relationship with FileSure while designing a more compact interface for repeated professional lookups.

The following colours are recommendations based on visual inspection, not verified official brand tokens.

| Purpose                | Suggested colour |
| ---------------------- | ---------------- |
| Primary purple         | `#A855B5`        |
| Accessible dark purple | `#7E338C`        |
| Primary text           | `#172333`        |
| Secondary text         | `#64748B`        |
| Page background        | `#FAFAFC`        |
| Borders                | `#E5E7EB`        |
| Result surfaces        | `#FFFFFF`        |

All final foreground/background combinations should be contrast-tested.

## 8.2 Initial screen

I would use a compact header with FileSure-inspired branding, followed by a prominent heading.

> **Find a company**
>
> Search 600 companies by registered name, former name or CIN.

The search input should be the most prominent interactive element.

Suggested example queries:

- `Manthan Logistics`
- `Everline Foods`
- `U26441RJ1988PLC100137`

These three examples demonstrate duplicate names, previous names and identifier search.

A discreet label should identify the directory as containing fictional demonstration data.

## 8.3 Desktop results

I recommend an aligned, table-like list with subtle row separation.

A real example for `Manthan Logistics`.

**7 companies found**

| Company                                                            | State     | Status      | Incorporated | Paid-up capital |
| ------------------------------------------------------------------ | --------- | ----------- | ------------ | --------------- |
| **Manthan Logistics Private Limited**<br>\`U16488TG1997PTC100685\` | Telangana | Active      | 23 Oct 1997  | ₹4.29 Cr        |
| **Manthan Logistics Private Limited**<br>\`U98736TG2000PTC157129\` | Telangana | Active      | 5 Dec 2000   | ₹3.28 Cr        |
| **Manthan Logistics Private Limited**<br>\`U41667KA1994PTC104110\` | Karnataka | Active      | 25 Apr 1994  | ₹6 L            |
| **Manthan Logistics Limited**<br>\`U10105KL2018PLC137675\`         | Kerala    | Amalgamated | 17 Feb 2018  | ₹3.03 Cr        |

*Four of the seven actual matching records are shown here for illustration.*

### Result hierarchy

1. **Registered company name** — highest visual prominence.
2. **Company number** — always visible with an optional copy action.
3. **Previous name** — highlighted when responsible for the match.
4. **State and status** — easy to scan across results.
5. **Incorporation date** — particularly valuable for identical names.
6. **Paid-up capital** — secondary financial information.

Avoid generic company logos, invented addresses, directors and decorative industry icons.

## 8.4 Former-name result

For a user searching `Everline Foods`, the result should communicate:

> **Quillon Agro India Private Limited**\
> Previously known as **Everline Foods Pvt Ltd**\
> `U91543WB1991PTC100411`
>
> West Bengal · Active\
> Incorporated 4 Oct 1991 · Paid-up capital ₹4.74 Cr

This makes an otherwise surprising result understandable immediately.

## 8.5 Mobile results

On phones, use stacked result cards instead of a horizontally scrolling table.

| Order | Information                         |
| ----- | ----------------------------------- |
| 1     | Full registered name                |
| 2     | Status badge                        |
| 3     | Former name when matched            |
| 4     | Full company number and copy action |
| 5     | State and incorporation date        |
| 6     | Paid-up capital                     |

The two filters should remain readily accessible beneath the search input.

The longest registered name is 45 characters. Allow wrapping without ellipses that could hide distinguishing legal qualifiers.

## 8.6 Empty and exceptional states

| Situation                    | Proposed behaviour                                        |
| ---------------------------- | --------------------------------------------------------- |
| Empty input                  | Show examples and a browsable directory                   |
| Whitespace-only input        | Treat as empty                                            |
| One-character query          | Avoid fuzzy matching and excessive results                |
| No matching name             | Suggest checking spelling or using fewer words            |
| Results excluded by filters  | Explain and offer to clear filters                        |
| Possible spelling correction | Display the corrected interpretation                      |
| Extremely long input         | Stop expensive matching and show a helpful length message |
| Punctuation-only input       | Request a company name or number                          |
| Data-loading failure         | Show a separate error message with retry                  |

### Example no-result copy

> **No companies found for “Manthan Packaging”**
>
> Check the spelling, try a shorter company name, or search using the company number.
>
> **Clear search**

For a filter-related failure:

> **No companies match these filters**
>
> We found 7 companies for “Manthan Logistics” across all states and statuses.
>
> **Clear filters**

This distinction helps users understand how to recover.

---

# 9. Minimal architecture

## Recommended stack

| Concern           | Choice                                 |
| ----------------- | -------------------------------------- |
| Frontend          | React                                  |
| Language          | TypeScript                             |
| Build tooling     | Vite                                   |
| Styling           | Plain CSS with design variables        |
| Search            | Pure TypeScript functions              |
| CSV ingestion     | Build-time parsing or small CSV parser |
| State management  | React hooks                            |
| Automated testing | Vitest                                 |
| Hosting           | Vercel or Render Static Site           |
| Version control   | Public GitHub repository               |

No backend or database is necessary for this dataset.

### Data-loading approach

Keep the original CSV as the source of truth. Parse it once, validate the required fields, and create normalized search representations in memory.

The supplied file contains no quoted fields or embedded commas, so a tightly scoped parser with structural validation is feasible. A proper CSV parser becomes preferable if future datasets require general CSV support.

## Proposed project structure

| Path                            | Responsibility                            |
| ------------------------------- | ----------------------------------------- |
| `companies.csv`                 | Original supplied dataset                 |
| `src/App.tsx`                   | Page composition and search state         |
| `src/main.tsx`                  | Application entry point                   |
| `src/types.ts`                  | Company and match types                   |
| `src/data.ts`                   | CSV loading and validation                |
| `src/search/normalize.ts`       | Name normalization                        |
| `src/search/search.ts`          | Candidate matching, filtering and ranking |
| `src/search/distance.ts`        | Bounded typo comparison                   |
| `src/search/search.test.ts`     | Dataset-based relevance tests             |
| `src/components/SearchBar.tsx`  | Search input and clear action             |
| `src/components/Filters.tsx`    | State and status controls                 |
| `src/components/Results.tsx`    | Responsive company results                |
| `src/components/EmptyState.tsx` | Empty and unsuccessful searches           |
| `src/styles.css`                | Visual system and responsive layout       |
| `README.md`                     | Setup, trade-offs, testing and deployment |

### Application flow

\#chatgpt-mermaid-\_r_7jf\_{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-size:14px;fill:rgb(255, 255, 255);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_7jf\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_7jf\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_7jf\_ .error-icon{fill:rgba(255, 255, 255, 0.03137254901960784);}#chatgpt-mermaid-\_r_7jf\_ .error-text{fill:rgb(255, 255, 255);stroke:rgb(255, 255, 255);}#chatgpt-mermaid-\_r_7jf\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_7jf\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_7jf\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_7jf\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_7jf\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_7jf\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_7jf\_ .marker{fill:rgba(255, 255, 255, 0.4980392156862745);stroke:rgba(255, 255, 255, 0.4980392156862745);}#chatgpt-mermaid-\_r_7jf\_ .marker.cross{stroke:rgba(255, 255, 255, 0.4980392156862745);}#chatgpt-mermaid-\_r_7jf\_ svg{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-size:14px;}#chatgpt-mermaid-\_r_7jf\_ p{margin:0;}#chatgpt-mermaid-\_r_7jf\_ .label{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:rgb(255, 255, 255);}#chatgpt-mermaid-\_r_7jf\_ .cluster-label text{fill:rgb(255, 255, 255);}#chatgpt-mermaid-\_r_7jf\_ .cluster-label span{color:rgb(255, 255, 255);}#chatgpt-mermaid-\_r_7jf\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_7jf\_ .label text,#chatgpt-mermaid-\_r_7jf\_ span{fill:rgb(255, 255, 255);color:rgb(255, 255, 255);}#chatgpt-mermaid-\_r_7jf\_ .node rect,#chatgpt-mermaid-\_r_7jf\_ .node circle,#chatgpt-mermaid-\_r_7jf\_ .node ellipse,#chatgpt-mermaid-\_r_7jf\_ .node polygon,#chatgpt-mermaid-\_r_7jf\_ .node path{fill:rgb(26, 40, 61);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_7jf\_ .rough-node .label text,#chatgpt-mermaid-\_r_7jf\_ .node .label text,#chatgpt-mermaid-\_r_7jf\_ .image-shape .label,#chatgpt-mermaid-\_r_7jf\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_7jf\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_7jf\_ .rough-node .label,#chatgpt-mermaid-\_r_7jf\_ .node .label,#chatgpt-mermaid-\_r_7jf\_ .image-shape .label,#chatgpt-mermaid-\_r_7jf\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_7jf\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_7jf\_ .root .anchor path{fill:rgba(255, 255, 255, 0.4980392156862745)!important;stroke-width:0;stroke:rgba(255, 255, 255, 0.4980392156862745);}#chatgpt-mermaid-\_r_7jf\_ .arrowheadPath{fill:rgba(255, 255, 255, 0.4980392156862745);}#chatgpt-mermaid-\_r_7jf\_ .edgePath .path{stroke:rgba(255, 255, 255, 0.4980392156862745);stroke-width:1px;}#chatgpt-mermaid-\_r_7jf\_ .flowchart-link{stroke:rgba(255, 255, 255, 0.4980392156862745);fill:none;}#chatgpt-mermaid-\_r_7jf\_ .edgeLabel{background-color:rgba(24, 24, 24, 1);text-align:center;}#chatgpt-mermaid-\_r_7jf\_ .edgeLabel p{background-color:rgba(24, 24, 24, 1);}#chatgpt-mermaid-\_r_7jf\_ .edgeLabel rect{opacity:0.5;background-color:rgba(24, 24, 24, 1);fill:rgba(24, 24, 24, 1);}#chatgpt-mermaid-\_r_7jf\_ .labelBkg{background-color:rgba(24, 24, 24, 0.5);}#chatgpt-mermaid-\_r_7jf\_ .cluster rect{fill:rgba(255, 255, 255, 0.03137254901960784);stroke:rgba(255, 255, 255, 0.082);stroke-width:1px;}#chatgpt-mermaid-\_r_7jf\_ .cluster text{fill:rgb(255, 255, 255);}#chatgpt-mermaid-\_r_7jf\_ .cluster span{color:rgb(255, 255, 255);}#chatgpt-mermaid-\_r_7jf\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-size:12px;background:rgba(255, 255, 255, 0.03137254901960784);border:1px solid rgba(255, 255, 255, 0.082);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_7jf\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(255, 255, 255);}#chatgpt-mermaid-\_r_7jf\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_7jf\_ .icon-shape,#chatgpt-mermaid-\_r_7jf\_ .image-shape{background-color:rgba(24, 24, 24, 1);text-align:center;}#chatgpt-mermaid-\_r_7jf\_ .icon-shape p,#chatgpt-mermaid-\_r_7jf\_ .image-shape p{background-color:rgba(24, 24, 24, 1);padding:2px;}#chatgpt-mermaid-\_r_7jf\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_7jf\_ .image-shape .label rect{opacity:0.5;background-color:rgba(24, 24, 24, 1);fill:rgba(24, 24, 24, 1);}#chatgpt-mermaid-\_r_7jf\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_7jf\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_7jf\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_7jf\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_7jf\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_7jf\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_7jf\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7jf\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_7jf\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_7jf\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_7jf\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7jf\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_7jf\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_7jf\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7jf\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_7jf\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_7jf\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7jf\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_7jf\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7jf\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(153, 206, 255);}#chatgpt-mermaid-\_r_7jf\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(153, 206, 255);}#chatgpt-mermaid-\_r_7jf\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_7jf\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_7jf\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(0, 14, 26);stroke:rgb(26, 62, 95);stroke-width:1px;}#chatgpt-mermaid-\_r_7jf\_ .node rect,#chatgpt-mermaid-\_r_7jf\_ .node circle,#chatgpt-mermaid-\_r_7jf\_ .node ellipse,#chatgpt-mermaid-\_r_7jf\_ .node polygon,#chatgpt-mermaid-\_r_7jf\_ .node path{fill:rgb(0, 40, 77);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_7jf\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_7jf\_ .mermaid-decision .label-container{fill:rgb(0, 14, 26);stroke:rgb(26, 62, 95);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_7jf\_ .edgePaths .flowchart-link{stroke:rgba(255, 255, 255, 0.498);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_7jf\_ .marker{fill:rgba(255, 255, 255, 0.498);stroke:rgba(255, 255, 255, 0.498);}#chatgpt-mermaid-\_r_7jf\_ :root{--mermaid-font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;}Original CSVParse and validatePrepare searchable recordsSearch inputQuery typeIdentifier matchingCurrent and former namematchingTypo fallback if neededRank and deduplicate by CINApply state and status filtersResults or recovery messageCompany numberCompany name

For rendering, I would initially show 20 results with a **Show more** action. Search and filtering should always operate on the entire dataset.

---

# 10. Measurable acceptance criteria

These are proposed release requirements. They have not yet been tested against an implementation.

## 10.1 Search correctness

| Requirement                      | Acceptance target                                                     |
| -------------------------------- | --------------------------------------------------------------------- |
| Exact full company-number lookup | 600/600 correct at rank one                                           |
| Exact registered-name lookup     | All expected records retrieved for all 424 distinct names             |
| Previous-name lookup             | All 90 historical relationships discoverable                          |
| Duplicate preservation           | All 308 affected records preserved                                    |
| Duplicate rendering              | No repeated company number in one result set                          |
| Current versus previous name     | Exact current-name matches ranked above equivalent historical matches |
| Typo tolerance                   | At least 95% top-three success on a curated, unambiguous typo suite   |
| Negative queries                 | Zero unrelated results on the agreed negative-test suite              |
| State filter                     | Every returned company satisfies selected state                       |
| Status filter                    | Every returned company satisfies selected status                      |
| Combined filters                 | Correct results for all 40 state-status combinations                  |

For queries representing several equally valid companies, evaluate recall across the relevant result group instead of requiring one arbitrary company to rank first.

## 10.2 User experience and performance

| Requirement              | Proposed target                                               |
| ------------------------ | ------------------------------------------------------------- |
| Search computation       | Under 50 ms at the 95th percentile on the test laptop         |
| Visible result update    | Under 150 ms during ordinary typing                           |
| Responsive layout        | Verified at 320, 375, 768 and 1440 px                         |
| Horizontal page overflow | None                                                          |
| Long input               | 10,000-character paste handled without freezing or crashing   |
| Keyboard navigation      | Search, clear, filters and controls operable                  |
| Accessibility            | Visible focus, labelled inputs, readable status text          |
| Console errors           | None during tested flows                                      |
| Public access            | Works in a signed-out private browser window                  |
| Repository               | Public, with reproducible installation and build instructions |

Because the longest stored name is 45 characters, a generous query limit of 150–200 characters is sufficient. Overlong input should receive clear feedback rather than silent truncation.

---

# 11. Initial dataset-based regression test suite

The expected outcomes below are based on verified records. The typo inputs and proposed ranking behaviours are test specifications.

## A. Exact and partial registered names

| ID  | Query                                 | Expected outcome                        |
| --- | ------------------------------------- | --------------------------------------- |
| A01 | `Bluepeak Infra India Limited`        | `U26441RJ1988PLC100137` first           |
| A02 | `bluepeak infra india limited`        | Same result                             |
| A03 | `  Bluepeak   Infra India Limited  `  | Same result                             |
| A04 | `Manthan Logistics`                   | Seven matching companies                |
| A05 | `Manthan Logistics Private Limited`   | Five exact matches in the highest group |
| A06 | `Vasundhra Chemicals Private Limited` | Five exact matches                      |
| A07 | `Kaveriya Trading`                    | Six matching companies                  |
| A08 | `Chandika Textiles`                   | Five matching companies                 |
| A09 | `Bluepeak Software`                   | Four matching companies                 |

## B. Spelling mistakes and normalization

| ID  | Query                                         | Expected outcome                                                            |
| --- | --------------------------------------------- | --------------------------------------------------------------------------- |
| B01 | `Bluepaek Infra India Limited`                | Bluepeak Infra India Limited first                                          |
| B02 | `Vasundhara Chemicals`                        | Recover the five Vasundhra Chemicals companies                              |
| B03 | `Manthan Logstics`                            | Recover Manthan Logistics group                                             |
| B04 | `Chandkia Textiles`                           | Recover Chandika Textiles group                                             |
| B05 | `Girnar Infra India Limited`                  | Girnar Infra (India) Limited                                                |
| B06 | `Kaveria Trading`                             | Recover Kaveriya Trading group                                              |
| B07 | `Bluepeak Infra India Pvt Ltd`                | Tamil Nadu company ending `150690` first                                    |
| B08 | `Indrayani Packaging (India) Private Limited` | Delhi company ending `106302` first, retain the unparenthesized alternative |

## C. Former names

| ID  | Query                                  | Expected outcome                                                          |
| --- | -------------------------------------- | ------------------------------------------------------------------------- |
| C01 | `Everline Foods Pvt Ltd`               | Quillon Agro India Private Limited, `100411`                              |
| C02 | `Everline Foods Private Limited`       | Same result through abbreviation normalization                            |
| C03 | `Evrline Foods`                        | Same result through typo correction                                       |
| C04 | `Indrayani Healthcare Private Limited` | Two current and two exact historical matches prominently surfaced         |
| C05 | `Aarohan Foods Pvt Ltd`                | Two normalized current and two historical matches                         |
| C06 | `Rangoliya Steels Pvt Ltd`             | Three normalized historical matches                                       |
| C07 | `Orchidale Trading Private Limited`    | Exact former-name match `167815` ahead of loose current-name alternatives |
| C08 | `Parvatiya Logistics`                  | Aarohan Steels Private Limited, `111097`                                  |

## D. Company numbers

| ID  | Query                       | Expected outcome                              |
| --- | --------------------------- | --------------------------------------------- |
| D01 | `U63241UP2023PTC100000`     | Chandika Textiles Private Limited             |
| D02 | `u26441rj1988plc100137`     | Bluepeak Infra India Limited                  |
| D03 | `U26441 RJ 1988 PLC 100137` | Same result                                   |
| D04 | `100137`                    | Same result through registration segment      |
| D05 | `U801`                      | Four prefix matches                           |
| D06 | `U26441RJ1988PLC100138`     | Labelled correction to `100137`               |
| D07 | `U26441RJ1988PLC100173`     | Labelled transposition correction to `100137` |
| D08 | `100001`                    | No automatic fuzzy selection                  |
| D09 | `U00000DL2000PTC000000`     | No matching company                           |

## E. Filters and near-identical companies

| ID  | Search                         | Filters              | Expected count  |
| --- | ------------------------------ | -------------------- | --------------- |
| E01 | Empty                          | Telangana            | 45              |
| E02 | Empty                          | Active               | 339             |
| E03 | Empty                          | Telangana + Active   | 24              |
| E04 | Manthan Logistics              | Telangana + Active   | 2               |
| E05 | Manthan Logistics              | Kerala + Amalgamated | 1               |
| E06 | Manthan Logistics              | Delhi                | 0               |
| E07 | Kaveriya Trading               | Karnataka + Active   | 1               |
| E08 | Yashodeep Agro Private Limited | Delhi + Active       | 2 exact matches |
| E09 | Vasundhra Chemicals            | Kerala + Active      | 1               |
| E10 | Chandika Textiles              | Uttar Pradesh        | 2               |

## F. Negative and robustness tests

| ID  | Query                      | Expected outcome                                     |
| --- | -------------------------- | ---------------------------------------------------- |
| F01 | Empty string               | Initial directory                                    |
| F02 | Whitespace only            | Initial directory                                    |
| F03 | `zzzz`                     | No results                                           |
| F04 | `Manthan Packaging`        | No fabricated cross-field match                      |
| F05 | `Chandika Chemicals`       | No unrelated company suggested                       |
| F06 | `Kaveriya Agro`            | No unrelated company suggested                       |
| F07 | `!!!@@@###`                | Helpful invalid-input state                          |
| F08 | 10,000 repeated characters | Responsive length-validation state                   |
| F09 | `Private Limited`          | Broad-query handling without claiming a unique match |
| F10 | `indra`                    | Avoid silently choosing between `India` and `Infra`  |

This gives us **54 initial test scenarios**, in addition to dataset-wide automated checks.

---

# 12. Features I would deliberately exclude

Given the three-hour constraint and equal emphasis on design and engineering, I would exclude:

- Authentication and user accounts.
- Backend services and databases.
- AI-generated search suggestions.
- Vector or semantic search.
- Company logos and artificial company information.
- Separate company profile pages.
- Additional industry or financial filters.
- Dark mode.
- Export functionality.
- Complex animations.
- Search-history persistence.
- Large component libraries.

A small copy-CIN action, matched-text highlighting, and intelligent empty states would provide more practical value within the available time.

---

# 13. Recommended implementation plan

## Three-hour development budget

| Phase                | Work                                                          | Time        |
| -------------------- | ------------------------------------------------------------- | ----------- |
| 1. Foundation        | Vite setup, types, CSV loading and validation                 | 15 min      |
| 2. Search engine     | Normalization, matching, identifier handling and ranking      | 40 min      |
| 3. Search validation | Automated regression tests and threshold adjustments          | 20 min      |
| 4. Desktop interface | Visual design, search controls and results                    | 40 min      |
| 5. Mobile experience | Responsive cards, empty states and accessibility              | 25 min      |
| 6. QA                | Real queries, edge cases, keyboard and responsive checks      | 20 min      |
| 7. Delivery          | Public GitHub repository, README, deployment and verification | 20 min      |
| **Total**            |                                                               | **180 min** |

I would document the analysis, prompting decisions, failures discovered during testing, and subsequent improvements as we proceed. That will provide genuine evidence of how AI was used and verified throughout the assignment.

## Three biggest risks

| Risk                                                          | Severity | Mitigation                                                                                                 |
| ------------------------------------------------------------- | -------- | ---------------------------------------------------------------------------------------------------------- |
| **Returning the wrong legal entity**                          | Critical | Preserve exact qualifiers, separate identifiers from names, explain corrections and retain all duplicates. |
| **Hiding relevant former-name matches**                       | High     | Search historical names independently and display the matching former name prominently.                    |
| **Spending too much time on search at the expense of design** | High     | Time-box the ranking engine, protect the UI development budget and avoid unnecessary infrastructure.       |

## Product decisions for your review

| Decision              | My recommendation                                                 |
| --------------------- | ----------------------------------------------------------------- |
| Search implementation | Custom deterministic token matching with bounded typo tolerance   |
| Initial screen        | Search-first interface with example queries and browsable results |
| Visual identity       | FileSure-inspired purple and white professional directory         |
| Default status        | All statuses                                                      |
| Ambiguous results     | Show every relevant company with distinguishing information       |
| Company-number typo   | Clearly labelled suggestions for nearly complete numbers          |
| Results presentation  | Aligned desktop rows and mobile cards                             |
| Deployment            | Vercel static hosting with a public GitHub repository             |

No additional dataset information is required before implementation.

**My strongest recommendation is to build the experience around confident company identification.** The discovery that 51.3% of companies share an exact registered name gives us a concrete, evidence-backed reason for almost every important search and design decision.

That is also a compelling engineering story to explain to FileSure during evaluation.

I have stopped at the analysis stage as requested. The workspace remains unchanged.