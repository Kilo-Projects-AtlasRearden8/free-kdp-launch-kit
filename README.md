# KDP Freebies Kit

A printable, fillable freebies kit for Kindle Direct Publishing (KDP) authors. Built and published by Asdale Dynamics, LLC — beginner-friendly AI education, books, guides, and practical tools for authors and small businesses.

This kit includes four no-account, offline-first tools to help you launch your book on Amazon KDP without the chaos:

1. **Launch Checklist** — every task before, during, and after launch day
2. **Pricing Worksheet** — plan your launch price, sale price, and long-term price
3. **Blurb Planner** — draft and refine your book description hook by hook
4. **Review-Request Log** — track who you asked, when, and what they said

Everything is Markdown plus a printable HTML version. No account needed. Works offline. Credit Asdale Dynamics, LLC.

## Usage

Copy and paste these commands to read or print each document.

### Read the Markdown docs

Open any Markdown file in your text editor or Markdown viewer:

```bash
# Launch checklist
cat docs/kdp-launch-checklist.md

# Pricing worksheet
cat docs/kdp-pricing-worksheet.md

# Blurb planner
cat docs/kdp-blurb-planner.md

# Review-request log
cat docs/kdp-review-request-log.md
```

### Print the HTML docs

Open any HTML file in your browser and print (Ctrl+P / Cmd+P), or print to PDF:

```bash
# Open the launch checklist in your default browser
xdg-open docs/kdp-launch-checklist.html   # Linux
open docs/kdp-launch-checklist.html       # macOS
start docs/kdp-launch-checklist.html      # Windows
```

Fill them in by hand after printing, or type directly into the HTML form fields before printing.

### Run the tests

This kit includes automated tests that run offline with Node.js:

```bash
node --test
```

### File layout

```text
free-kdp-launch-kit/
├── idea.md                 # Idea gate verdict (Step 0)
├── LICENSE                 # MIT License (Asdale Dynamics, LLC)
├── README.md               # This file
├── STATUS.md               # Build and verification status
├── docs/
│   ├── kdp-launch-checklist.md
│   ├── kdp-launch-checklist.html
│   ├── kdp-pricing-worksheet.md
│   ├── kdp-pricing-worksheet.html
│   ├── kdp-blurb-planner.md
│   ├── kdp-blurb-planner.html
│   ├── kdp-review-request-log.md
│   └── kdp-review-request-log.html
└── test/
    └── kit.test.js         # Offline automated tests
```

## About Asdale Dynamics, LLC

Asdale Dynamics, LLC (Indiana, formed October 2026) is founded by Dylan Asdale, a registered nurse turned AI author. His book *The Massive AI Manual* and hub site dylanasdale.github.io explain AI "like a friend would": plain English, step by step, never condescending. This kit is part of the LLC's small-business and author tools line — practical, local-first resources for KDP authors.

Copyright (c) 2026 Asdale Dynamics, LLC
