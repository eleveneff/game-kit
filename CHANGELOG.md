# Changelog
## 0.4.0 (2026-12-14)
- scene/sky-env.js: makeSkyEnv builds one shared procedural PMREM (intensity 0.30). applySkyEnv disposes the previous scene.environment on swap and walks material arrays when the scene has no environmentIntensity. resetSkyEnv drops the shared target. Tests cover share-once, the swap dispose, the 0.30 default, and a material array.

## 0.3.0 (2026-12-14)
- minigame/clutter.js: vc, P, M (vertex-coloured toon prop helpers), scatter (instanced ground clutter, one draw call, unused slots parked at y=-100), tuftGeo, rockGeo. Moved from American Beginnings RPG v4.1.0 world/minigames/lib.js (its kit.clutter is now a one-line wrapper over scatter).
- scene/inst-jitter.js: jitterInst (deterministic +-6% brightness per instance). Moved from ABRPG world/inst-jitter.js.
- tests/three-hook.mjs also maps 'three/addons/...' (THREE_ADDONS, default: the folder of THREE_PATH). tests/minigame.test.mjs covers both (21 checks).
## 0.2.0 (2026-12-14)
- New ES-module folder minigame/ (plain files, import 'three' through the page's import map, no build), moved from American Beginnings RPG v4.1.0 (its mini-game kit v1.2):
  - minigame/feel.js: makeFeel (input buffer, coyote, hit-stop, shake), chasePose (now with minY, a camera floor over water), turnRoll, chaseCam, bounded rubber-band.
  - minigame/ride.js: makeSpring (damped roll/pitch), makeSpeedLines (pooled streaks, hidden below 60% speed), makeSpray, swellRoll, makeRipples (one pooled additive ring InstancedMesh).
- tests/minigame.test.mjs (node --import ./tests/three-hook.mjs tests/minigame.test.mjs; THREE_PATH points at a three.js ESM file).
- game-kit.js (the UMD Captain helpers) is unchanged.

## 0.1.0 (2026-12-13)
- First real modules, extracted from Captain Adventure v8: material cache, disposeGroup, canvas texture cache, contact-shadow blob, fog crossfade, and the wind-sway shader chunk. One UMD file, no build.

## 0.0.0 (2026-12-07)
- Repo created. Skeleton only; modules land as each game round extracts them (Sunridge round 1 first).
