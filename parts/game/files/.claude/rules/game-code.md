---
paths:
  - "game/**"
  - "docs/SAVE_FORMAT.md"
  - "tools/game-tests.ts"
  - "tools/web-game.ts"
---
# How the game is put together

The template's `game` part, laid out like The-Lenders-of-Vraki. What it shows at first (a number and a button) is a placeholder. **Deovandski decides the engine and the game first:** go through [docs/GAME-ENGINE.md](../../docs/GAME-ENGINE.md).

| Folder in `game/` | What's in it |
|---|---|
| `scripts/sim/` | The rules: functions over one Dictionary, `g`, which is also the save. No screen, no clock, no files |
| `scripts/autoload/` | The clock (`Game`) and where the save is (`Saves`) |
| `scripts/ui/`, `scenes/` | The screens. They read `Game.g` and ask the rules to change it, through `Game.act()` |
| `tests/` | `test_<name>.gd` checks rules without a screen, `smoke.tscn` opens the game |

- **A screen never changes `g` itself.** Then a test can play everything a player can, and years pass in a moment.
- **The clock is the real one,** not the frames: a browser stops drawing a hidden tab.
- **`npm run game:test`** before every PR that touches the game. CI's Godot job runs the same. Every core plays a different test, and each test has a `user://` folder of its own, so no test meets another's saves or yours.
- **`npm run game:web`**, after `npm run build`, puts the browser version at `/play/`. The Website workflow does it on every deploy. `/play/` has one copy for every language.
- **Saves:** [docs/SAVE_FORMAT.md](../../docs/SAVE_FORMAT.md) is kept in step with the code, and says when the version goes up. What the game saves is named in PRIVACY.md. The site's Master reset doesn't touch it.
- **Commit the `.import` files** Godot writes next to pictures and sounds, and the `.uid` files next to scripts. `.godot/` stays out of git.
- **Translating the game's texts, sounds, people and weather** are solved in The-Lenders-of-Vraki (`tools/game-i18n.ts`, `tools/sounds.ts`): look there first.
