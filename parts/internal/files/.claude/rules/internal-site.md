---
paths:
  - "site.config.json"
  - "src/pages/**"
  - "src/layouts/**"
  - "tools/llms.ts"
---
# An internal site

This is a tool for Deovandski, not a page for visitors (the template's `internal` part, after vraki-atlas).
- **Hidden:** `"hidden": true` in `site.config.json` puts `noindex` on every page, and the build writes no `llms.txt`, Markdown copies or sitemap. Don't block it in a `robots.txt`: a search engine that can't open a page never sees its `noindex`.
- **Hidden isn't private.** Anybody with the address can open it. Nothing secret goes on it.
- **English only:** no translation work. Text a script shows still lives in the page (`#ui-strings`), so languages can come later: put their codes back in `site.config.json` and their folders in `content/i18n/` (`npm run template:diff` doesn't bring those: copy them from the template).
