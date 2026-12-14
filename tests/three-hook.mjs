// Node resolve hook for the game-kit tests: maps the bare 'three' import (and 'three/addons/...') to a three.js ESM copy (THREE_PATH, or
// the copy vendored in American Beginnings RPG next to this repo; addons from THREE_ADDONS or the same folder). Browsers use an import
// map instead; nothing here ships to a game.
import { register } from 'node:module';
import { pathToFileURL } from 'node:url';
const three = process.env.THREE_PATH || new URL('../../american-beginnings-rpg/vendor/three.module.min.js', import.meta.url).pathname;
const addons = pathToFileURL(process.env.THREE_ADDONS || three.replace(/[^/]*$/, '')).href.replace(/\/?$/, '/');
register('data:text/javascript,' + encodeURIComponent('const T=' + JSON.stringify(pathToFileURL(three).href) + ',A=' + JSON.stringify(addons) + ';export async function resolve(s,c,n){if(s==="three")return{url:T,shortCircuit:true};if(s.startsWith("three/addons/"))return{url:A+s.slice(13),shortCircuit:true};return n(s,c);}'));
