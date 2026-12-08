# game-kit

Shared, versioned code kit for John's kids' learning games:
- Princess Explorer (eleveneff/princess-explorer)
- Captain Adventure (eleveneff/captain-adventure)
- American Beginnings RPG (eleveneff/american-beginnings-rpg)

## Rule
Never rewrite common code per game or mini-game. Improve the kit first, log it in CHANGELOG.md, then sync a read-only copy into each game's `shared/` folder (with VERSION and a hash list). Each game's LESSONS says: check `shared/` first.

## Planned modules (from the Dec 7, 2026 audit)
1. chars: character kit (people and animals; game-specific looks layered on top)
2. lesson: question gate, teach-it, practice, recap (pay tables as data; the after-miss policy is configurable)
3. zone: kingdom/zone enter, leave and gate
4. wallet: coin and save helpers (wraps existing save keys, never renames them)
5. minigame shell + match (roster, match state, scoreboard, recap, outfit on/off)
6. input/pause: one controls map (W fwd, Z back, A left, S right, arrows), clearHeld, one world-paused check
7. test harness: shots, draw-count baselines, walkthrough, live md5 check
8. props/scene/interior helpers

Seeded from the RPG mini-game kit v1 (lib, feel, sfx, runner) and Captain's CAKit port. The global is `GameKit`, with `CAKit` kept as an alias.
