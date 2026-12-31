# Parts

What only some repos need. `npm run init -- <repo> --parts paper,game` adds the ones you name and then deletes this folder, so a new repo only has what it uses. `npm run parts -- <name>` adds one later.

| Part | What it adds |
|---|---|
| [copy](copy) | Data that belongs to another repo, copied once a day, with one open pull request |
| [game](game) | A Godot game: rules apart from the screens, saves, tests in CI, and a browser version at `/play/` |
| [internal](internal) | For a tool only you use: English only, and hidden from search engines |
| [paper](paper) | A white paper: chapters, an ideas log, open questions, and a check of its links in CI |
| [store](store) | A terms page at `/terms/`, which app stores ask for next to the privacy page |

## How one is made

A folder with `part.json` and `files/`. Everything in `files/` is copied to the same place in the repo, never over a file that is there. In `part.json`:

| Field | What it is |
|---|---|
| `about` | One line, for `npm run parts` |
| `scripts` | Lines for `package.json` |
| `rules` | Rows for the table of rules in CLAUDE.md |
| `edits` | Changes to files every repo has. A line is named by how it starts: `after` and `add` put lines under it, `cut` deletes it. `swap` and `with` change a few words |
| `remove` | Files of the template that this repo won't have |
| `fetch` | Files with a home in another repo, downloaded when the part is added |
| `next` | What is left to do by hand |

The **Parts** workflow makes new repos with these parts, then checks, tests and builds them: on Linux and Windows for a pull request, and on macOS too every night that `main` has moved (the **Nightly** workflow).
