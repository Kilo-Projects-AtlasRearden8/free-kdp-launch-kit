# STATUS — KDP Freebies Kit

## What was built

A printable, fillable freebies kit for Kindle Direct Publishing (KDP) authors, published by Asdale Dynamics, LLC. No account required. Works offline.

Files:

- `idea.md` — Step 0 idea gate with VERDICT: BUILD
- `LICENSE` — MIT License, copyright line "Copyright (c) 2026 Asdale Dynamics, LLC"
- `README.md` — project overview with a Usage section containing copy-paste commands
- `STATUS.md` — this file
- `docs/kdp-launch-checklist.md` + `.html` — pre-launch, launch-week, and post-launch checklist
- `docs/kdp-pricing-worksheet.md` + `.html` — ebook and paperback pricing worksheet with cost, royalty, and price-change-log tables
- `docs/kdp-blurb-planner.md` + `.html` — fiction and nonfiction blurb planner with structure, template, checklist, and final-draft area
- `docs/kdp-review-request-log.md` + `.html` — pre-launch ARC log, post-launch request log, monthly summary, response log, sample email template, and do's/don'ts
- `test/kit.test.js` — automated offline tests run with `node --test`

Each doc exists as both Markdown (to read/edit) and self-contained HTML (to print or fill in the browser). HTML files include `@page` print rules, print media styles, and fillable form fields (checkboxes and blank lines).

## How to run it

Read the Markdown docs:

```bash
cat docs/kdp-launch-checklist.md
cat docs/kdp-pricing-worksheet.md
cat docs/kdp-blurb-planner.md
cat docs/kdp-review-request-log.md
```

Print the HTML docs (open in a browser, then Ctrl+P / Cmd+P, or print to PDF):

```bash
xdg-open docs/kdp-launch-checklist.html   # Linux
open docs/kdp-launch-checklist.html       # macOS
start docs/kdp-launch-checklist.html      # Windows
```

Run the automated tests (offline, Node.js built-in test runner, no install needed):

```bash
node --test
```

## Verification results

`node --test` — all tests pass:

- all four markdown docs exist — pass
- all four html docs exist — pass
- each html doc has print styles and form fields — pass
- markdown docs total at least 3000 words — pass (combined count across the four Markdown docs)
- no stubs, TODOs, or placeholder content in docs — pass
- idea.md has VERDICT: BUILD — pass
- LICENSE has exact copyright line — pass
- README credits Asdale Dynamics and has Usage section — pass
- STATUS.md exists — pass

No secrets, API keys, or personal data are present in any file. No `.github/workflows` files were added. Tests require no network and no dependencies beyond Node.js.

## Known gaps

- Word counts were measured across the four Markdown docs only; the HTML versions mirror the same content but were not separately counted.
- The HTML print layout was not validated against an actual printer; it uses `@page` Letter sizing and print media CSS.
- This kit is educational/practical only and does not constitute legal, tax, or publishing advice; authors should confirm current Amazon KDP terms and pricing before publishing.
- No test currently renders HTML to PDF; print output is verified by CSS inspection only.

Credit Asdale Dynamics, LLC.
Copyright (c) 2026 Asdale Dynamics, LLC
