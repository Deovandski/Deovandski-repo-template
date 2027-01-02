# The security standard

What every public repo of Deovandski's has: who watches the packages, the code and the secrets, and how often a pull request may ask for his time. Deovandski asked for one standard for every project on 2027-01-02. This page is its only copy: other repos link here. GitHub's settings and prices were checked that day; all of it is free for public repos.

Three things decide what is in here:
- **One person merges everything,** so routine updates come once a month, in one pull request per kind. Only a security fix comes right away.
- **Nothing here blocks a merge.** `main` already requires each repo's own checks, and none of this is added to them.
- **GitHub's own tools first.** No outside service gets access to a repo.

## 1. Settings, in every repo (Deo)
All on one page: **Settings › Advanced Security** (`https://github.com/Deovandski/REPO/settings/security_analysis`).

| Setting | | Why |
|---|---|---|
| Private vulnerability reporting | on | SECURITY.md sends people there |
| Dependabot alerts | on | Says when a package in use has a known problem |
| Dependabot malware alerts | on | The same for a package that turns out to be malicious |
| Dependabot security updates | on | Opens the fix by itself, without waiting for the month to end |
| CodeQL analysis (code scanning) | **Set up › Default** | Reads the code and the workflows for mistakes that open a door, on every pull request and once a week |
| Secret Protection and Push protection | on | Finds keys in the repo, and stops a push that holds one |

- **CodeQL reads** TypeScript, JavaScript, Python, C#, Java, Rust and the workflows. It doesn't read GDScript or the template part of an `.astro` file.
- **C# that is only in `legacy/`:** in the CodeQL window, press **Edit** and untick C#. Old originals stay as they are, so findings there are only noise.
- **Left off on purpose:**
  - The ruleset option "Require code scanning results", because it would block merges.
  - "Grouped security updates", because `dependabot.yml` already groups them.
  - Generic patterns and validity checks for secrets, which GitHub only offers to organizations that pay.
- **Don't press "Enable all" in the account's settings.** It also covers the old repos nobody works on, and Dependabot would open pull requests there.

## 2. `.github/dependabot.yml`
Copy [the template's](https://github.com/Deovandski/Deovandski-repo-template/blob/main/.github/dependabot.yml) and keep the blocks the repo has a use for.

| The repo has | Blocks |
|---|---|
| Any workflow | `github-actions` |
| `package.json` | `github-actions`, `npm` |
| .NET projects in use | `github-actions`, `nuget` |
| A Python `requirements.txt` with exact versions (`pillow==13.0.0`) | `github-actions`, `pip` |
| Rust | `github-actions`, `cargo`, `rust-toolchain` |

Every block has the same four things:
- **`interval: monthly`.** Security fixes come from the setting above and don't wait for it.
- **`cooldown` of 7 days.** A new release waits a week, so a hijacked one has time to be noticed and pulled. Security fixes skip this too.
- **A group for small updates.** A new major version of a package gets a pull request of its own, because it can break things. The actions all go in one.
- **A `security` group** (`applies-to: security-updates`), so five fixes are one pull request and not five. The actions don't need one.

Not covered, so look at them by hand:
- **Godot.** Dependabot doesn't know it. Its version is in `tools/godot.sha512`.
- **Gradle files that must match Godot's build template** get no block: they move with Godot.
- **A `requirements.txt` with ranges** (`pillow>=12,<14`) gets a pull request per package, outside the group, that only rewrites the range. HusbandOutWorld got three at once. Write exact versions there.
- **A `requirements.txt` without version numbers** always installs the newest, so there is nothing to update. That's fine for checks, in a job that can only read. Anything that builds or publishes needs version numbers.
- **Packages in `legacy/`.** Never merge a pull request that changes an original. Close it, and dismiss the alert as "Vulnerable code is not actually used".

## 3. Workflows
- **Actions from GitHub (`actions/…`, `github/…`) and Deovandski's own** are used by major version (`actions/checkout@v7`). They take fixes by themselves, so Dependabot only writes for a new major version.
- **Anybody else's action** is used by its full commit, with the version in a comment (`uses: owner/name@<40 characters> # v2.3.1`), because its owner can move a version number to other code. Better still, do without it: `gh` is on every GitHub machine and makes releases too. Dependabot updates a commit, but GitHub sends no alerts for one.
- A repo may be stricter. Sinoi-the-fisherman uses commits everywhere, and Wizard-Deo-Solutions has GitHub's lockfile (`actions.lock`). Both can stay.
- **`permissions: contents: read`** at the top of every workflow. A job that has to write asks for it itself. In `pages.yml` only `deploy` may publish: `build` runs `npm ci`, which is other people's code. `npm test` checks the top of each file.

## 4. In the repo
- A **SECURITY.md** that points to private vulnerability reporting.
- The **Dependabot line in CLAUDE.md**, under "Outside contributions". It says which files its pull requests may touch. One that touches anything else is an outside contribution.

## When something comes in
| What | Who | What to do |
|---|---|---|
| A Dependabot security pull request | Deo | Merge it once the checks pass. This is the one that shouldn't wait |
| The monthly pull requests | Deo | Merge them once the checks pass. When one fails, the repo's project fixes it |
| An alert with no pull request | The repo's project | Often a package inside another package. Use `overrides` in `package.json`, and delete them once they aren't needed |
| A CodeQL finding | The repo's project | Fix it, or dismiss it with a reason |
| A secret that was found | Deo | **Replace the key first, at the service it belongs to.** Deleting it from git isn't enough: assume somebody has it |

Claude can't see the alerts from a cloud session: GitHub answers "not accessible". Deo passes one on, or Claude looks by itself:
- **Packages:** `npm audit` shows most of them.
- **CodeQL:** the program is free to run on public repos, and takes about a minute per language. Get `codeql-bundle-linux64.tar.gz` (about 700 MB) from the newest `codeql-bundle-…` under [codeql-action's releases](https://github.com/github/codeql-action/releases), and unpack it outside the repo. Then, for `javascript`, `actions`, `python` and so on:
  ```
  codeql database create db --language=javascript --source-root=<a fresh clone>
  codeql database analyze db codeql/javascript-queries:codeql-suites/javascript-code-scanning.qls --format=csv --output=findings.csv
  ```
  No lines in the file means no findings. A fresh clone keeps `node_modules/` out of it.

## Left out, and why
- **The dependency review check on pull requests.** The alerts say the same minutes after a merge, and it would be one more check to look after in every repo.
- **Merging Dependabot's pull requests automatically.** Deo merges everything himself.
- **Snyk, Renovate and the like.** They want access to the repos for what GitHub already does.
- **The old repos** (last worked on in 2022 or earlier, the lot-map fork, fakktion and the two old vocaloid-radio apps). Nobody works on them, so alerts there would only be noise.
