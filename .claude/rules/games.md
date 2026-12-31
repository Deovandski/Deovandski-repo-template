---
paths:
  - "docs/GAME-ENGINE.md"
  - "game/**"
  - "tools/godot*"
---
# Games

| You want to… | Do this |
|---|---|
| Add a Godot game | Put the project in its own folder (`game/project.godot`). CI's **Godot** job then installs Godot with `node tools/godot.ts`, which installs a download only when its SHA-512 matches the line for it in `tools/godot.sha512`, and checks that the project imports; without a Godot project the job downloads nothing. That file is the one place the Godot version is written: to change it run `node tools/godot.ts --pin <version>`, compare the new lines with the release page on GitHub, and commit them. **Never download Godot in a workflow any other way** (the job fails on a direct download link). To ship a web export with the site, add `node tools/godot.ts --templates web` and the export to the Website workflow before `npm run build`. Sinoi-the-fisherman (`tools/get_godot.py`) and Deo-Scripts (`Python/Get-GodotVerified`) have the same tool in Python: a fix in one goes to the others. |
