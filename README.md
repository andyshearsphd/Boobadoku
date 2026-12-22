# Boobadoku

A critter logic puzzle for phones, built on [doku-engine](https://github.com/andyshearsphd/doku-engine). Place one critter in every row, column and colored region, and no two critters may touch, not even at the corners.

**Version: v31** (shown on the front screen), built on doku-engine **1.16.0** (recorded in `engine/VERSION`).

## Who talks

Cunty, Tiddies and Gene talk smack when you find them. A guest critter speaks up half the time when found; otherwise one of the trio does, and the guest gets its turn on a later miss or mark, or (one of the rarest still waiting) on the win screen. Their lines are in `config.js` (`cats`).

## The cast

- **Hosts:** Cunty and Tiddies, a pair of hecklers who answer each other. Gene barges in often and loudly.
- **Board critters (45):** each puzzle gets its own cast. Cunty, Tiddies and Gene are always there; the rest are dealt by tier (`tier` in `config.js`, counts per board size in `casting.mix`). Rare ones only show on 8x8 and up.
- **Places:** puzzles take turns through Indiana, Ohio, Wisconsin and Pennsylvania, each with three or four background scenes and its own critters.
- **Petey:** in Ohio rounds, a wrong guess can bring him in (`gag`).
- **Cameo dogs (11):** a small chance after each round that a visiting dog takes the speech bubble.
- **Sounds:** cats meow, dogs bark. They are synthesized in the browser and were not heard while building, so they need tuning by ear (`audio.voices` in `config.js`).

## Files

| File | What it holds |
| --- | --- |
| `config.js` | Name, colors, critters, host and guest lines, cameos, voices, levels, words |
| `critters.js` | One drawing per critter (dogs, cats, birds, a rat). Cunty and Tiddies match Ruedoku |
| `scenes.js` | The background scenes for each place |
| `assets/` | Home Screen icon (`icon.png`, `icon-512.png`) and the About page photo (`about.jpg`) |
| `engine/` | Pinned copy of doku-engine. Only changed on purpose with `sh tools/sync.sh` from a doku-engine checkout |

## Dark mode

The game starts in dark mode. Settings has a Dark mode switch, and the phone remembers the choice. The dark colors are `theme.dark` in `config.js`, and `theme.mode` is the starting look.

Gene has two drawings: `gene` (underbite, on the board) and `geneyell` (whenever he is talking).

## Versions

The game's own version is `build` in `config.js`. It goes up on every push and is shown under the subtitle on the front screen next to the engine version, so a phone showing an old number has an old copy. The game notices a new build when opened and reloads itself. Do not delete the Home Screen shortcut to update: that can erase saved progress. To move progress, use Settings, Move progress.

## Rules

Same as Ruedoku: 3 lives, a hint, combos, colorblind patterns, undo, a daily puzzle, 96 written levels and then endless ones.

## Do not change

`seed` ("boobadoku-2026") and `title` ("Boobadoku") name the saved progress on the phone. Changing either wipes it and changes every puzzle.

## Notes

- Voice: Cunty and Tiddies are sardonic hecklers, Gene is a social bulldozer. Never tease Mom about her weight, her skill as a dog groomer, her care of her pets, or her mental health.
- Foster critters call the player "Foster Mom".
- Some animals appear as icons only, with no jokes about them. Their handling is set by the owner.
