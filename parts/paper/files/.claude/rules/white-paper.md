---
paths:
  - "docs/white-paper/**"
  - "tools/ideas-log.ts"
---
# The white paper

`docs/white-paper/` holds what the project is meant to be, before and while it is built (the template's `paper` part, after The-Lenders-of-Vraki and Sinoi the Fisherman).
- **Decided** means Deovandski said it, and his words are in the ideas log. Treat it as settled.
- **Proposed** means an agent drafted it and he hasn't ruled on it. Don't build on it as if it were settled, and never turn one into the other by yourself.
- **Every idea is kept,** also the ones that were cut, with why: one file per topic in `ideas/` (its README says how). `npm run paper` prints them as one log.
- **Every question that waits for him** is in `open-questions.md`. When he answers, the answer goes into its chapter and the ideas log, and the question leaves that page.
- **A new chapter** is `<nn>-<name>.md`, with a row in README.md's table.
- **Research** goes in `research/`, one file per question, named `YYYY-MM-DD-<slug>.md`, with its sources.
- `npm run paper:check` fails on a row that isn't right and on a link that goes nowhere. The **White paper** workflow runs it.
