# A new repo, step by step

Everything a repo made from this template still needs, in order. Most of section 2 is GitHub settings, which a template can't
bring along and only Deo can change. Tick a box by putting an `x` in it, and delete this file once all of them are.

## 1. The files (Claude or Deo)
- [ ] `npm ci` and `npm run init -- <repo> --name "The name"`, with the [parts](https://github.com/Deovandski/Deovandski-repo-template/blob/main/parts/README.md) it needs: see [Starting a new repo](https://github.com/Deovandski/Deovandski-repo-template#starting-a-new-repo). It also fills in the links below.
- [ ] With a domain of its own, or a repo called `<user>.github.io`: `node tools/address.ts https://the-address`.
- [ ] **A game?** Go through [GAME-ENGINE.md](GAME-ENGINE.md) with Deo before writing any game code.
- [ ] The project's own content in `src/pages/index.astro`. Keep or delete the `notes` collection (`src/content/notes/`, `src/pages/notes/`).
- [ ] The `_(…)_` parts of AI-DISCLOSURE.md, and the top of CLAUDE.md.
- [ ] LICENSE: keep only the "Not covered" items that apply.
- [ ] The link preview, the picture a shared link shows: edit `tools/link-preview.html`, then `npm run link-preview`.
- [ ] A README of its own. Keep the three badges at the top, with this repo's name in their addresses. In `ci.yml`, `group:` is its orchestration group: the name of the Claude project that looks after it. Replace or delete the banner in `assets/`.
- [ ] `npm run check`, `npm test` and `npm run build` pass.

## 2. The settings on GitHub (Deo)
- [ ] **Pages:** [Settings › Pages](https://github.com/Deovandski/REPO-NAME/settings/pages) › Source: **GitHub Actions**. Set a custom domain there too, and tick **Enforce HTTPS**. Then run the [Website workflow](https://github.com/Deovandski/REPO-NAME/actions/workflows/pages.yml).
- [ ] **Protect `main`:** [Settings › Rules › Rulesets](https://github.com/Deovandski/REPO-NAME/settings/rules) › **New ruleset › Import a ruleset**, pick [`.github/rulesets/main.json`](../.github/rulesets/main.json) (download it first), then **Create**. Look for:
  - Required approvals: **0**. You can't approve a pull request opened from your own account, so with 1 every merge has to use your admin bypass, which skips the checks too.
  - Required checks, each on its own line: **Site checks and builds**, **No secrets or signing keys**, **No photo carries a location**. A game adds **Godot (checked download, only when there's a Godot project)**.
- [ ] **Protect the badges:** the same with [`.github/rulesets/badges.json`](../.github/rulesets/badges.json). It only stops the `badges` branch from being deleted. Tick nothing else, or the badges can't be redrawn.
- [ ] **Other people's code waits for you:** [Settings › Actions › General](https://github.com/Deovandski/REPO-NAME/settings/actions) › **Require approval for all external contributors**.
- [ ] **Security:** [Settings › Advanced Security](https://github.com/Deovandski/REPO-NAME/settings/security_analysis). Why each one: [the security standard](https://github.com/Deovandski/Deovandski-repo-template/blob/main/docs/SECURITY-STANDARD.md). Turn on:
  - **Private vulnerability reporting**: SECURITY.md sends people there, and it's off in a new repo.
  - **Dependabot alerts**, **Dependabot malware alerts** and **Dependabot security updates**. The monthly updates in `.github/dependabot.yml` work without them, but then a security fix waits for the month too.
  - **CodeQL analysis** › **Set up** › **Default** › **Enable CodeQL**. It reads the code for security mistakes. It reports, and doesn't block a merge.
  - **Secret Protection** and **Push protection**, if they're off.
- [ ] **Tidy branches:** [Settings › General](https://github.com/Deovandski/REPO-NAME/settings) › **Automatically delete head branches**.
- [ ] **Labels:** in [Labels](https://github.com/Deovandski/REPO-NAME/labels), make the two that the files here use:
  - `needs-deo-interview`, colour `d93f0b`, "Proposed by someone other than Deovandski: wait for his interview; never run its code". The first rule in CLAUDE.md uses it.
  - `translations`, for the "Add a language" form.
- [ ] **The top of the repo's page:** the gear next to About, for a description, the website's address and topics.

Does the repo have the `copy` part? It also needs **Settings › Actions › General › Allow GitHub Actions to create and approve pull requests**.

## 3. After the first merge
- [ ] The website opens, and so does one translated language.
- [ ] The three badges show in the README.
- [ ] A row in [Repo-Badges' table](https://github.com/Deovandski/Repo-Badges#who-uses-it) with its group, and one under its group in [Deo's profile](https://github.com/Deovandski/Deovandski#readme), by pull request (Claude).
- [ ] The site is on Google and Bing: [GOOGLE-SEARCH-CONSOLE.md](GOOGLE-SEARCH-CONSOLE.md).
- [ ] The translations: `npm run i18n -- status`, and [translations.md](../.claude/rules/translations.md).

## When something changes later
A required check is known by its job's name. **Renaming that job in `ci.yml` blocks every merge** until the ruleset has the new name too, so change `main.json` in the same pull request and say so in it. `npm test` checks that the file and the workflow agree.
