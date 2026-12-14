// Node resolve hook for the game-kit tests: maps the bare 'three' import to a three.js ESM file (THREE_PATH, or the copy vendored in
// American Beginnings RPG next to this repo). Browsers use an import map instead; nothing here ships to a game.
import { register } from 'node:module';
import { pathToFileURL } from 'node:url';
const three = process.env.THREE_PATH || new URL('../../american-beginnings-rpg/vendor/three.module.min.js', import.meta.url).pathname;
register('data:text/javascript,' + encodeURIComponent('const T=' + JSON.stringify(pathToFileURL(three).href) + ';export async function resolve(s,c,n){if(s==="three")return{url:T,shortCircuit:true};return n(s,c);}'));
