---
paths:
  - "sync-data*.json"
  - ".github/workflows/sync-data.yml"
---
# Data copied from another repo

One fact has one home. `sync-data.json` says which files this repo copies from which repo; the **Daily copy** workflow compares them once a day (planned for 3:39 AM Central, but GitHub often starts it hours later) and keeps one pull request open with what changed (the template's `copy` part).
- **Never edit a copied file here.** Change it in the repo it belongs to, and the next copy brings it. Add the copied folders to the `paths:` above, so this page is read when one is opened.
- **`npm run data:copy -- --dry-run`** says what would change, `npm run data:copy` brings it, and `npm run data:check` says whether every copy is whole and untouched. Add the last one to `ci.yml` once the first copy is merged.
- **On Windows,** when npm can't find `python3`, call the script yourself: `py tools/Sync-RepoData.py sync-data.json --dry-run`.
- **The `.lock.json` files** beside the config are written by the script. Commit them, and don't edit them.
- **`tools/Sync-RepoData.py` belongs to [Deo-Scripts](https://github.com/Deovandski/Deo-Scripts/tree/main/Python/Sync-RepoData).** Fix it there, then bring the new version here.
