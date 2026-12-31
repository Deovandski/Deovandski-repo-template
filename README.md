# Deovandski-repo-template

[![Tests](https://raw.githubusercontent.com/Deovandski/Deovandski-repo-template/badges/tests.svg)](https://github.com/Deovandski/Deovandski-repo-template/actions/workflows/ci.yml) [![Coverage](https://raw.githubusercontent.com/Deovandski/Deovandski-repo-template/badges/coverage.svg)](https://github.com/Deovandski/Deovandski-repo-template/actions/workflows/ci.yml)

![Pixel-art emperor on a throne in a palace hall, between two glowing circuit-board vases labelled REPO-TEMPLATE, whose branches lead to Deovandski, #HusbandOutWorld, Sinoi, Vraki and vraki-windows](assets/deovandski-repo-template-banner.jpg)

The starting point for Deovandski's repositories, small or big. It carries the patterns the other repos settled on ([HusbandOutWorld](https://github.com/Deovandski/HusbandOutWorld), [Deovandski](https://github.com/Deovandski/Deovandski), [vraki-windows](https://github.com/Deovandski/vraki-windows)):

- **Astro + TypeScript.** One page to start; more pages and Markdown content collections when the repo grows, with no change of stack. Why this stack: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).
- **A website in 15 languages**, translated ahead of time and only where the English changed ([tools/i18n.ts](tools/i18n.ts), [content/i18n/](content/i18n)). The settings menu, header and footer come already translated.
- **Readable by AI tools:** every build writes `llms.txt`, `llms-full.txt`, a Markdown copy of each page and `sitemap.xml` ([tools/llms.ts](tools/llms.ts)).
- **A Settings gear** (top right) with Language, "Want a language added?" and Text size, remembered in the browser, then Install app, Stats for nerds and Master reset.
- **Claude rules** in [CLAUDE.md](CLAUDE.md), read every time, and [.claude/rules/](.claude/rules), one file per subject, read when the work touches it: what to run before a PR, where things go, translation rules, names by sound, no secrets in git, and, first of all, outside contributions: flagged for Deo's interview, never run.
- **Ready-made parts** in [src/components/reusable/](src/components/reusable/README.md): menu, photo viewer, loading screen, install and share buttons, a first-visit welcome (off until you write it), a pill switch, and pan and zoom for a big drawing.
- **Honest docs:** [AI-DISCLOSURE.md](AI-DISCLOSURE.md) (IBM-style attribution statement and a file-by-file table), [PRIVACY.md](PRIVACY.md) (also the site's `/privacy/` page), [SECURITY.md](SECURITY.md), and a [LICENSE](LICENSE) that is MIT for code and lists what it does not cover (the Vraki typeface, the #HusbandOutWorld series and its trademarks).
- **Workflows:** CI (type check, tests, code layout, build, translation coverage report, leftover placeholders, no secrets) and Website (build and deploy to GitHub Pages).
- **Optional parts** in [parts/](parts/README.md), picked when a repo starts: a white paper, a Godot game, a daily copy of another repo's data, an internal site, a terms page.
- **"Add a language" and "Change request" issue forms** and a PR template with an AI-assistance checkbox.

**Only want one script, not the whole template?** [Deo-Scripts](https://github.com/Deovandski/Deo-Scripts) has standalone versions of several of these tools, each with its own README, that work on any built static site: [New-LlmsTxt](https://github.com/Deovandski/Deo-Scripts/tree/main/Python/New-LlmsTxt) (`llms.txt`, the Markdown copies and the sitemap), [Add-WebAppInstall](https://github.com/Deovandski/Deo-Scripts/tree/main/Python/Add-WebAppInstall) (the installable app and offline worker), [Remove-UnusedBuildImages](https://github.com/Deovandski/Deo-Scripts/tree/main/Python/Remove-UnusedBuildImages) (like `tools/prune-originals.ts`), [Measure-PageWeight](https://github.com/Deovandski/Deo-Scripts/tree/main/Python/Measure-PageWeight) (like `npm run perf`) and more.

## Starting a new repo

1. On GitHub, **Use this template › Create a new repository**.
2. Fill in the name (it is also the GitHub Pages path) and, if you like, the display name:
   ```sh
   npm ci
   npm run init -- your-repo --name "Your Project"
   ```
   Add `--parts` for what only some repos need, such as `--parts paper,game`:

   | Part | What it adds |
   |---|---|
   | `copy` | Data that belongs to another repo, copied once a day, with one open pull request |
   | `game` | A Godot game: rules apart from the screens, saves, tests in CI, and a browser version at `/play/` |
   | `internal` | For a tool only you use: English only, and hidden from search engines |
   | `paper` | A white paper: chapters, an ideas log, open questions, and a check of its links |
   | `store` | A terms page at `/terms/`, which app stores ask for next to the privacy page |

   What you don't pick is deleted from the new repo. `npm run parts -- <name>` adds one later.
   For a custom domain or a `<user>.github.io` repo, also run `node tools/address.ts https://your-address`.
3. Rewrite `src/pages/index.astro` with the project's content. Keep or delete the `notes` collection (`src/content/notes/`, `src/pages/notes/`). Fill in the `_(…)_` parts of AI-DISCLOSURE.md and the top of CLAUDE.md. Replace the banner at the top of this README (`assets/`) with the project's own, or delete it. Make the project's link preview, the picture a shared link shows: edit `tools/link-preview.html` and run `npm run link-preview`. In LICENSE, keep only the "Not covered" items that apply.
   **Is it a game?** Go through the questions in [docs/GAME-ENGINE.md](docs/GAME-ENGINE.md) before writing any game code.
4. `npm run check` and `npm run build`, then translate: `npm run i18n -- status` and follow [.claude/rules/translations.md](.claude/rules/translations.md) (or ask Claude to "translate the site").
5. Turn on Pages: **Settings › Pages › Source = GitHub Actions**, then run the Website workflow. For a custom domain, set it on the same page first: the workflow asks GitHub where the site lives and builds for that address.
   Then get it on Google: verify the site in [Google Search Console](https://search.google.com/search-console) (put Google's `google….html` file in `public/` unchanged and **never remove it**, or use a DNS record for a custom domain), press Verify after the deploy, and submit `https://<address>/sitemap.xml` there and in [Bing Webmaster Tools](https://www.bing.com/webmasters). The steps are in [docs/GOOGLE-SEARCH-CONSOLE.md](docs/GOOGLE-SEARCH-CONSOLE.md). New sites usually aren't indexed, and search-based AI assistants only see indexed pages. A project site (under `/<repo>/`) can't point to its sitemap from a `robots.txt`, so this step is the only way they find it.
6. Create the `needs-deo-interview` label (GitHub doesn't copy labels from a template): colour `d93f0b`, description "Proposed by someone other than Deovandski: wait for his interview; never run its code". The first rule in CLAUDE.md uses it.
7. Replace this README with the project's own. Keep the two pills at the top, with your repository's name in their four addresses: they show how many tests pass and how much of the code they run, and appear after the first merge.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Live English site while editing |
| `npm run check` | Type check: TypeScript, `.astro` files, content schemas |
| `npm test` | The tests: a new repo's first steps, the translations, the rules files |
| `npm run test:report` | The same tests, and how much of the code they run (`coverage.lcov`, `tests.xml`) |
| `npm run format` | Lays out every TypeScript file the same way (CI checks it) |
| `npm run build` | Astro builds `dist/`, then every language goes into `_site/` |
| `npm run preview` | Serves `_site/` at the base path, the way GitHub Pages does |
| `npm run i18n -- status` | How much of each language is translated (`todo`, `apply`, `prune`, `rehash` too) |
| `npm run perf` | What each page costs a visitor, against `perf-budget.json` |
| `npm run photos:resize` | Shrinks photos over 2400 px (`-- --check` only looks) |
| `npm run photos:strip-gps` | Takes the location out of every picture; run it before committing a photo (`-- --check` only looks) |
| `npm run link-preview` | Makes the picture a shared link shows, from `tools/link-preview.html` |
| `npm run init -- <repo-name>` | First step in a new repo |
| `npm run parts` | The optional parts, and `-- <name>` adds one |
| `npm run template:diff` | In a repo made from this one: which shared files are behind the template (`-- <file>` shows one, `-- --take <file>` takes it) |
| `node tools/godot.ts` | Only for a repo with a Godot game: downloads Godot into `~/godot`, checked against the SHA-512 in `tools/godot.sha512` (`--templates web`, `--pin <version>`) |

## Layout

```
src/pages/             one file per page (index.astro → /, notes/ → /notes/)
src/layouts/Base.astro head, header with the gear, footer, Settings dialog, #ui-strings
src/components/        Gear, SettingsDialog, and anything shared
src/content/           content collections (Markdown + schema in src/content.config.ts)
src/scripts/           browser TypeScript (settings.ts, i18n.ts)
src/styles/site.css    styles (font sizes scale with Settings › Text size)
src/lib/site.ts        url(), the menu, the repo link
src/lib/saves.ts       everything the site saves in the browser (checked against PRIVACY.md)
.claude/rules/         rules for one subject each, read when the work touches it
public/                files served as-is
assets/                images used by this README (the banner); not part of the website
content/i18n/<lang>/   translations: meta.json, glossary.json, _shared.json, pages/
tools/i18n.ts          translation build, status, todo, apply, prune, rehash, serve
tools/prune-originals.ts  drops unused full-size picture copies after astro build (keeps the deploy small)
tools/perf-budget.ts   what each page costs a visitor (npm run perf; budgets in perf-budget.json)
tools/llms.ts          llms.txt, llms-full.txt, Markdown copies, sitemap.xml (runs last in the build)
tools/strip-gps.ts     takes the location out of every picture, and checks none is left (npm run photos:strip-gps)
tools/photos-resize.ts shrinks photos bigger than the site shows them (npm run photos:resize)
tools/link-preview.ts  takes the picture of tools/link-preview.html (npm run link-preview)
tools/init.ts          fills in the repo name in a new repo
tools/parts.ts         the optional parts (parts/ in the template, gone after init)
tools/names.ts         the template's placeholders, for init, parts and template:diff
tools/template-diff.ts what differs from the template today (npm run template:diff)
tools/test-*.ts        the tests (npm test)
tools/godot.ts         only for a repo with a Godot game: downloads Godot, checked against tools/godot.sha512
site.config.json       address, base path, language order
docs/ARCHITECTURE.md   why Astro + TypeScript
docs/GAME-ENGINE.md    for a repo with a game: what to ask before picking an engine, and five compared
```

## Disclosure

This template was written with Claude (Anthropic) from the patterns in Deovandski's repositories; see [AI-DISCLOSURE.md](AI-DISCLOSURE.md). The translations of the shared interface text are AI-written.

## License

[MIT](LICENSE) © 2026 Deovandski Skibinski Junior.
