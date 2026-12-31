# Save format

A saved game is one JSON object: the whole state the rules work on (`g` in `game/scripts/sim/`). Version **1** (`SaveFile.VERSION`).

## Where it is

| File | What it is |
| --- | --- |
| `user://REPO-NAME/now.json` | The running game. Written every 30 seconds, and when the game closes or goes to the background |

In a browser, `user://` is the browser's own storage (IndexedDB), and every Godot game at the same web address shares it. That is why the folder has this game's name. A file is written to a `.tmp` first and then renamed, so a crash never leaves half a save.

## What's in it

| Key | What it is |
| --- | --- |
| `version` | The format |
| `saved_at` | When it was written, in seconds since 1970. The time since then is played at once when the game opens |
| `seconds` | How long the game has run |
| `count`, `presses` | The placeholder game's own |

## Versions

| Version | What changed | How an older one is opened |
| --- | --- | --- |
| 1 | The first | |

## Changing it

- **A new key** that is read with a default (`g.get("key", …)`) needs no new version.
- **Anything an older save can't be read with** raises `SaveFile.VERSION`. Turn the old form into the new one in `SaveFile.checked()`, keep a real old save in `game/tests/` with a test that opens it, and add a line above.
- **Save which sentence it was, never the sentence:** an id and its values. Then an old save can be read in another language, and a reworded text is reworded there too.
