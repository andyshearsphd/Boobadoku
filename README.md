# Boobadoku

A critter logic puzzle for phones, built on [doku-engine](https://github.com/andyshearsphd/doku-engine). Place one critter in every row, column and colored region, and no two critters may touch, not even at the corners.

**Version: v72** (shown on the front screen), built on doku-engine **1.38.0** (recorded in `engine/VERSION`).

## Who talks

Cunty and Tiddies talk smack when you find them. A guest critter speaks up half the time when found; otherwise one of the two does, and the guest gets its turn on a later miss or mark. The win screen has one line: a Rarity who never spoke that round, else a Good one who never spoke, else the trio. Their lines are in `config.js` (`cats`).

## Special events

All in `config.js`. Put the word after `#` in the web address (in a new tab) to see one early:

- `#xmas`: the Christmas note, until its button is tapped, once per phone. Reset progress brings it back.
- `#news`: Tiddies tells what is new, once per phone, the next time the game is opened. For the next update, change its words and its `id` in `notes`.
- `#petrified`: Petrified Forest, only on levels 123, 234, 345, 456, 567, 678, 789 and 891, with anyone already in the album. The look opens level 123.
- `#christmas`: every December 25, with snow. 3 hints and 1 rescue.
- `#birthday`, `#anniversary`, `#mothersday`: 3 hints and 1 rescue each.
- `#streak`: every 7 dailies in a row, 3 hints, then 6, then 10, then over again. Gift hints are kept until used.
- `#fifty`, `#hundred`: every 50 levels. A rescue follows each one, which gives one life back after losing (it has no preview).
- `#puppies`: the puppy party, level 250, 500 and so on. Maggie, their mom, says hello first. `#puppypicture`: the screen after it.
- `#reunion`: level 200, 400 and so on, every foster on one screen.
- `#petey`: Petey gets out. About 1 win in 8 on Ohio rounds; catching him 6 times in 11 is worth 2 hints (the test link gives none).
- `#whodidit`, `#dinner`: the first two mini games. They take turns every 133 levels: Who Did It? on 133, 399, 665 and so on, Dinner Rush on 266, 532, 798 and so on. In Dinner Rush a wrong food costs a point (never below zero).
- `#bathday`, `#bed`: the other two, on a cycle of their own that starts on 199: Bath Day on 199, 465, 731 and 997, Room on the Bed on 332, 598 and 864, and so on after that. In all four, two stars or better gives 1 hint, once per game (the test links give none). The album page plays them again.
- `#parade`: ten rounds in a row with three stars.
- Poke the face on the front screen 13 times to see Cunty give up.

Level 1000 brings the Roast of Mom, then Dad's letter and photo, then the credits (`#thousand` shows it early). The words are in the `every: 1000` milestone in `config.js`. After that, the album page can play it again.

The link preview is `assets/share.jpg` (1200x630) with the `og:` tags in `index.html`; the Home Screen icon is `assets/icon.png`. When either picture changes, raise its `?i=` number so apps fetch it again.

The Album button on the front screen fills in as critters are found. It has three sections: Babies, Foster babies and Petamours (`group` on a critter). The lives are fish, bones, strawberries or stars depending on who leads the board (`kind`, `icons.lives`). Finding everybody (the puppies come at level 250) brings the Everybody Parade, called by Cunty and Tiddies, then 3 hints and 1 rescue. `#everybody` shows the parade early; its script is `album.parade` in `config.js`.

Backgrounds (`scenes.js`): a sunny day in light mode, night in dark mode. The bright stars are real, placed by right ascension and declination for the time and direction each scene names (`lst`, `az`).

Drawings: tongues are always tucked in, under the mouth line. Zack holds his right wing (our left) out a little, as he did (`wingOut`).

## The cast

- **Hosts:** Cunty and Tiddies, a pair of hecklers who answer each other.
- **Board critters:** each puzzle gets its own cast. Cunty and Tiddies are always there; the rest are dealt by tier (`tier` in `config.js`, counts per board size in `casting.mix`). Rare ones only show on 8x8 and up.
- **Places:** puzzles take turns through Indiana, Ohio, Wisconsin and Pennsylvania, each with its own background scenes and critters. Every Ohio board keeps one spot for a random foster of any rarity (`wild: "foster"`), Victor included.
- **Petey:** in Ohio rounds, a wrong guess can bring him in (`gag`).
- **Cameo dogs (11):** a small chance after each round that a visiting dog takes the speech bubble.
- **Sounds:** cats meow, dogs bark. They are synthesized in the browser and were not heard while building, so they need tuning by ear (`audio.voices` in `config.js`).

## Files

| File | What it holds |
| --- | --- |
| `config.js` | Name, colors, critters, host and guest lines, cameos, voices, levels, words |
| `critters.js` | One drawing per critter (dogs, cats, birds, a rat, a ferret). Cunty and Tiddies match Ruedoku |
| `scenes.js` | The background scenes for each place |
| `original.js` | Gene's Original setting: does nothing unless it is chosen |
| `minis-bed.js`, `minis-bath.js` | Room on the Bed (shapes, wishes, lines, and 66 nights made by `tools/make-nights.js`) and Bath Day (who bathes, how they behave, lines). They borrow the base style in `minis.js` |
| `minis.js` | The first two mini games: foods, orders, excuses, crimes, clues and their style. `tools/make-clues.js` works out the clues again after a drawing changes |
| `assets/` | Home Screen icon (`icon.png`, `icon-512.png`) and the About page photo (`about.jpg`) |
| `engine/` | Pinned copy of doku-engine. Only changed on purpose with `sh tools/sync.sh` from a doku-engine checkout |

## Dark mode

The game starts in dark mode. Settings has a Dark mode switch, and the phone remembers the choice. The dark colors are `theme.dark` in `config.js`, and `theme.mode` is the starting look.

Gene is on the album page only (`tier: "album"`), unless his setting is changed (Off at first). Sometimes: he turns up now and then on Indiana boards (`visit`). Original: everything he used to do comes back, word for word (`original.js`).

## Versions

The game's own version is `build` in `config.js`. It goes up on every push and is shown under the subtitle on the front screen next to the engine version, so a phone showing an old number has an old copy. The game notices a new build when opened and reloads itself. Do not delete the Home Screen shortcut to update: that can erase saved progress. To move progress, use Settings, Move progress.

## Rules

Same as Ruedoku: 3 lives, a hint, combos, colorblind patterns, undo, a daily puzzle, 96 written levels and then endless ones.

## Do not change

`seed` ("boobadoku-2026") and `title` ("Boobadoku") name the saved progress on the phone. Changing either wipes it and changes every puzzle.

## Notes

- Voice: Cunty and Tiddies are sardonic hecklers. Never tease Mom about her weight, her skill as a dog groomer, her care of her pets, or her mental health.
- Foster critters call the player "Foster Mom".
- Some animals appear as icons only, with no jokes about them. Their handling is set by the owner.
