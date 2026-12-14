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

## 0.1.0 (Captain v8)

One file, no build: [game-kit.js](game-kit.js). Load it from GitHub Pages, and keep a copy in the game for offline tests.

```html
<script src="https://eleveneff.github.io/game-kit/game-kit.js"></script>
```

| Piece | Call |
|---|---|
| Material cache | `GameKit.installMat(game)` then `game.mat(color, opts)` |
| disposeGroup | `GameKit.disposeGroup(group)` |
| Canvas texture cache | `GameKit.canvasTex(game, key, w, h, draw)` |
| Contact shadow | `GameKit.contactShadow(game)` |
| Fog crossfade | `GameKit.fogFade(fog, from, to, seconds)` then `fade.tick(dt)` |
| Wind sway | `GameKit.wind.attach(material)` and `GameKit.wind.tick(dt, paused)` |

MIT. See LICENSE.

## minigame/ and scene/ (ES modules, 0.3.0)
Plain ES modules for three.js mini-games. The page's import map must map `three`. Moved from American Beginnings RPG v4.1.0.
- `minigame/feel.js`: makeFeel, chasePose (minY), turnRoll, chaseCam, rubber. No dependencies.
- `minigame/ride.js`: makeSpring, makeSpeedLines, makeSpray, swellRoll, makeRipples. Needs a kit with `basic(opts)` and `puff(pos, colour, n, opts)`.
- `minigame/clutter.js`: vc, P, M, scatter(parent, material, opts), tuftGeo, rockGeo. Needs 'three' and 'three/addons/BufferGeometryUtils.js'. No clutter in runner or water games.
- `scene/inst-jitter.js`: jitterInst(instancedMesh, amp = 0.06).
- `scene/sky-env.js` (0.4.0): makeSkyEnv(THREE, renderer, opts) builds one shared PMREM. apply(scene) sets scene.environment at intensity 0.30, disposes the previous environment, and sets envMapIntensity on material arrays when the scene has no environmentIntensity. Pass the page's THREE. resetSkyEnv() drops the shared target.
Games vendor a read-only copy (ABRPG: `shared/game-kit/` with VERSION + HASHES). Test: `THREE_PATH=<three.module.js> node --import ./tests/three-hook.mjs tests/minigame.test.mjs`.
