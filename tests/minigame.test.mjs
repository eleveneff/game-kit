// game-kit minigame tests (plain node, no build): node --import ./tests/three-hook.mjs tests/minigame.test.mjs
import assert from 'node:assert/strict';
import * as THREE from 'three';
import * as F from '../minigame/feel.js';
import * as R from '../minigame/ride.js';
import * as C from '../minigame/clutter.js';
import { jitterInst } from '../scene/inst-jitter.js';
import { makeSkyEnv, applySkyEnv, resetSkyEnv } from '../scene/sky-env.js';
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; console.log('  ok - ' + m); };
// feel
const p = F.chasePose({ x: 2, y: 0.1, speed: 5, top: 10, behind: 7, height: 3, minY: 4 });
ok(p.y === 4 && p.z === -7 && Math.abs(p.k - 0.5) < 1e-9, 'chasePose: minY floors the camera height, k = speed/top');
ok(F.chasePose({ speed: 20, top: 10 }).k === 1 && F.chasePose({}).y === 3.3, 'chasePose: k clamps at 1; defaults unchanged (no minY = old pose)');
ok(F.turnRoll(1, 1) === -0.07 && F.turnRoll(-5, 2) === 0.07 && F.turnRoll(0.5, 0) === 0, 'turnRoll: max ~4 degrees, clamped steer and speed');
ok(F.rubber(30, 1, 10) === 0 && F.rubber(5, 5, 10) === 0 && F.rubber(40, 5, 10) === 0.28 && F.rubber(-40, 5, 10) === -0.28, 'rubber: off at the start and in the dead zone, capped at 0.28');
const calls = []; const ctx = { cam: (...a) => calls.push(a), setFov: f => calls.push(['fov', f]), roll: r => calls.push(['roll', r]) };
F.chaseCam(ctx, { speed: 10, top: 10, roll: 0.03 }); ok(calls.length === 3 && calls[2][1] === 0.03, 'chaseCam: applies pose, fov and roll');
const fl = F.makeFeel(); fl.startHitStop(0.05); ok(fl.tick(0.016) === 0, 'makeFeel: hit-stop freezes dt');
// ride
const s = R.makeSpring(); let v = 0; for (let i = 0; i < 200; i++) v = s.step(1 / 60, 1); ok(Math.abs(v - 1) < 0.01, 'makeSpring settles on its target (k 40, c 8)');
let mx = 0; for (let t = 0; t < 60; t += 0.05) mx = Math.max(mx, Math.abs(R.swellRoll(t))); ok(mx <= 0.022 * 1.4 + 1e-9 && mx > 0.015, 'swellRoll stays within +-1.4 amp');
const root = new THREE.Group(), puffs = []; const kit = { basic: o => new THREE.MeshBasicMaterial(o), puff: (...a) => puffs.push(a) };
const rp = R.makeRipples(kit, root, { n: 4, life: 1 }); ok(root.children.length === 1 && rp.mesh.count === 4, 'makeRipples: one InstancedMesh for the whole pool');
for (let i = 0; i < 6; i++) rp.spawn(i, 0, 0, 2); rp.step(0.5); const m4 = new THREE.Matrix4(), pos = new THREE.Vector3(); rp.mesh.getMatrixAt(0, m4); pos.setFromMatrixPosition(m4);
ok(pos.y === 0 && pos.x === 4, 'makeRipples: the oldest ring is reused when the pool is full');
rp.step(1.0); rp.step(0.1); rp.mesh.getMatrixAt(0, m4); pos.setFromMatrixPosition(m4); ok(pos.y === -100, 'makeRipples: spent rings park at y=-100 (never scaled to 0)');
const sl = R.makeSpeedLines(kit, root, { n: 8 }); sl.update(0, 0, 0, 0.5, 1); ok(!sl.mesh.visible, 'makeSpeedLines: hidden below 60% speed'); sl.update(0, 0, 0, 1, 1); ok(sl.mesh.visible && sl.mesh.material.opacity > 0, 'makeSpeedLines: shown at top speed');
const sp = R.makeSpray(kit, { gap: 0.05 }); sp.step(0.02, 0, 0, 0, 5); sp.step(0.04, 0, 0, 0, 5); sp.step(0.1, 0, 0, 0, 0.5); ok(puffs.length === 1, 'makeSpray: one burst per gap, none when slow');
// clutter
const tg = C.tuftGeo(); ok(tg.attributes.color && !tg.index && tg.attributes.position.count / 3 <= 45, 'tuftGeo: one merged vertex-coloured geometry, ~40 triangles');
const rg = C.rockGeo(0.6); rg.computeBoundingBox(); ok(rg.attributes.color && rg.boundingBox.min.y >= -0.6 * 0.25 - 1e-6, 'rockGeo: vertex-coloured and flat-bottomed');
let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647; const grp = new THREE.Group(), mat = new THREE.MeshLambertMaterial({ vertexColors: true });
const cm = C.scatter(grp, mat, { geo: tg, n: 20, box: [-5, 5, -5, 5], rnd, ok: x => x > 0, y: (x, z) => 2 });
ok(grp.children.length === 1 && cm.isInstancedMesh && cm.count === 20 && cm.userData.noMerge, 'scatter: one InstancedMesh per call, kept out of merges');
let placed = 0, parked = 0, okSide = true; for (let i = 0; i < 20; i++) { cm.getMatrixAt(i, m4); pos.setFromMatrixPosition(m4); if (pos.y === -100) parked++; else { placed++; okSide = okSide && pos.x > 0 && pos.y === 2; } }
ok(placed + parked === 20 && placed > 10 && okSide, 'scatter: honours ok(x, z) and y(x, z); unused slots park at y=-100');
const cm2 = C.scatter(new THREE.Group(), mat, { geo: tg, n: 5, ok: () => false }); cm2.getMatrixAt(0, m4); pos.setFromMatrixPosition(m4); ok(pos.y === -100, 'scatter: nothing allowed means every slot parked, never scaled to 0');
// scene/inst-jitter
const im = new THREE.InstancedMesh(new THREE.BoxGeometry(), mat, 50); jitterInst(im); const cc = new THREE.Color(); let lo = 9, hi = 0; for (let i = 0; i < 50; i++) { im.getColorAt(i, cc); lo = Math.min(lo, cc.r); hi = Math.max(hi, cc.r); }
const im2 = new THREE.InstancedMesh(new THREE.BoxGeometry(), mat, 50); jitterInst(im2); im2.getColorAt(17, cc); const c17 = cc.r; im.getColorAt(17, cc);
ok(lo >= 0.94 - 1e-6 && hi <= 1.06 + 1e-6 && hi - lo > 0.05 && c17 === cc.r, 'jitterInst: +-6% per instance, deterministic by index');
ok(jitterInst(null) === null && jitterInst(grp) === grp, 'jitterInst: ignores non-instanced input');
// sky env
if (typeof document === "undefined") {
  globalThis.document = { createElement() {
    return { width: 256, height: 128, getContext() {
      const g = { fillStyle: "", fillRect() {}, createLinearGradient() { return { addColorStop() {} }; }, createRadialGradient() { return { addColorStop() {} }; } };
      return g;
    } };
  } };
}
resetSkyEnv();
let pmremBuilds = 0;
const SkyTHREE = Object.assign({}, THREE, {
  PMREMGenerator: class {
    compileEquirectangularShader() {}
    fromScene() { pmremBuilds++; return { texture: new THREE.Texture(), dispose() {} }; }
    dispose() {}
  }
});
const skyA = makeSkyEnv(SkyTHREE, {}, { intensity: 0.30 });
const skyB = makeSkyEnv(SkyTHREE, {}, {});
ok(pmremBuilds === 1 && skyA.envMap === skyB.envMap && skyA.intensity === 0.30 && skyB.intensity === 0.30, 'makeSkyEnv: one shared PMREM, intensity 0.30');
const skyScene = new THREE.Scene();
const oldEnv = new THREE.Texture();
let disposedPrev = 0;
oldEnv.dispose = () => { disposedPrev++; };
skyScene.environment = oldEnv;
skyA.apply(skyScene);
ok(disposedPrev === 1 && skyScene.environment === skyA.envMap && skyScene.environmentIntensity === 0.30, 'applySkyEnv: disposes the previous environment and sets 0.30');
skyA.apply(skyScene);
ok(disposedPrev === 1 && skyScene.environment === skyA.envMap, 'applySkyEnv: does not dispose the shared map on a repeat apply');
const matA = { envMapIntensity: 1 }, matB = { envMapIntensity: 2 };
const bare = { environment: null, traverse(fn) { fn({ isMesh: true, material: [matA, matB] }); } };
applySkyEnv(bare, skyA.envMap, 0.30);
ok(bare.environment === skyA.envMap && matA.envMapIntensity === 0.30 && matB.envMapIntensity === 0.30, 'applySkyEnv: material arrays get intensity when the scene has no environmentIntensity');
resetSkyEnv();
console.log('PASSED ' + n);
