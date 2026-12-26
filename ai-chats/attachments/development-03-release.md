```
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