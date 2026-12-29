// HOUSEHUNT — donkeys vs elephants, the house flees your closest stone · 48 ends · 12 rinks · 8 elephant rivals · 6 ice types · 24 shot calls
// Tagline: Donkeys vs elephants on ice — and the target will not sit still.
// Description: A complete top-down curling game, donkeys vs
//   elephants: you throw long-eared grey donkeys, the AI rivals
//   throw big-eared blue-grey elephants with trunks and tusks.
//   One twist: after every stone stops, the house slides
//   AWAY from whichever animal sits closest to the button, leaving a
//   dashed ghost where it used to be. A perfect draw scares the
//   target off; a rival's shot stone can chase the house straight
//   onto yours. Aim with the mouse, choose in-turn or out-turn
//   spin, charge your weight from guard to peel, then sweep your
//   sliding stone to carry it farther and straighter — brush
//   trail, ice spray and all. Eight named elephant rivals (draw artists,
//   freeze specialists, takeout merchants, up to The Housekeeper)
//   throw back with real strategy: draws, guards, freezes and
//   takeouts. A 12-rink campaign (4 ends each, 48 ends in all)
//   runs over 6 ice types — Championship Pebble to Midnight
//   Glass — each with its own friction and curl, seeded frost and
//   slick patches, and a house that flees harder every rink.
//   Hammer, end and score are always on screen; 24 shot calls
//   name every throw. Everything is drawn in code on canvas and
//   every sound is synthesized with WebAudio; zero external
//   assets, fully offline.
// How to play: mouse aims, A/D picks spin, hold Space (or mouse)
//   to charge weight and release to throw, hold mouse/Space while
//   your stone slides to sweep, M opens the campaign map, Q a
//   quick end, N mutes. On-screen buttons mirror every control.
// Screenshots: screenshots/515f81dd-a8f6-43ed-b157-b5c645500682.png (donkeys vs elephants in the
//   house, it just fled +67cm, aim line and weight meter up),
//   screenshots/841e574a-020e-4506-aa9c-b291c28cc30a.png (close-up sweeping a donkey, brush trail carrying a
//   freeze past the elephant guard), 3.png (donkey takeout impact
//   on an elephant, ice spray), 4.png (donkeys-win result card,
//   takeouts, house chases and closest-to-button stats).
// Source outline: game/index.html is a single self-contained
//   file — seeded rink/ice/rival generation, stone physics with
//   friction, curl, sweeping and elastic collisions, the fleeing
//   house, AI shot selection, end scoring and hammer, campaign
//   map and unlocks, HUD, synthesized audio, screenshot presets
//   (?shot=1..4) and a self-test (?test=1, 11 checks).
// This file follows the starter template: it copies game/ and
// screenshots/ into the output directory and writes dossier.json
// with vendor/makefun-game.ts's buildDossier. Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play locally with: node serve.ts  (then open http://localhost:8080)

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { closeSync, lstatSync, openSync, readdirSync, readSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import { DOSSIER_MAX_BYTES, DOSSIER_MAX_IMAGES, DossierError, GAME_PATH_MAX_BYTES, INDEX_HTML_MAX_BYTES, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's own caps: only text_max_bytes shapes the bytes; the others
// refuse an entry the scorer would refuse (more than 4 screenshots or one
// over 256 KiB; more than 993 files in game/ or 48 MiB of game files in
// all, or a path under game/ over 1000 bytes).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(
    join(out, 'dossier.json'),
    buildDossier(out, caps),
  );
  console.log('HOUSEHUNT dossier written to ' + join(out, 'dossier.json'));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  // buildDossier stops at its first refusal; print every one, each path
  // with the cap it is over, and exit 1. A local run is where you read
  // this before you submit.
  console.error(refusalReport(out, 'game', caps, err));
  process.exitCode = 1;
}

// ---- dossier refusals: this block is the same in every make.fun game
// and app kit's main.ts ----

/**
 * Every refusal buildDossier would make of `dir` under `caps`, one line
 * each, where buildDossier itself stops at the first.
 */
function refusalReport(dir: string, gameDir: string, caps: DossierCaps, first: DossierError): string {
  const lines: string[] = [];
  const seen = new Set<string>();
  const add = (line: string) => { if (!seen.has(line)) { seen.add(line); lines.push(line); } };
  add(first.message);
  const maxImages = caps.screenshots?.max ?? DOSSIER_MAX_IMAGES;
  const maxImageBytes = caps.screenshots?.max_bytes ?? 262144;
  const shotsDir = join(dir, 'screenshots');
  let shots: string[] = [];
  try { shots = readdirSync(shotsDir).filter(n => /\.(png|jpe?g|webp)$/i.test(n)).sort(); } catch { /* none */ }
  if (shots.length > maxImages) add(`screenshots: ${shots.length} images, over the cap of ${maxImages}`);
  for (const name of shots) {
    const size = fileSize(join(shotsDir, name));
    if (size > maxImageBytes) add(`screenshots/${name}: ${size} bytes, over the cap of ${maxImageBytes}`);
  }
  let files = 0, bytes = 0;
  const walk = (rel: string) => {
    let entries: string[] = [];
    try { entries = readdirSync(join(dir, rel)); } catch { return; }
    for (const name of entries.sort()) {
      const child = rel ? `${rel}/${name}` : name;
      const st = lstatSync(join(dir, child));
      if (st.isDirectory()) { walk(child); continue; }
      files += 1; bytes += st.size;
      const pathBytes = Buffer.byteLength(child, 'utf8');
      const pathCap = caps.game_path_max_bytes ?? GAME_PATH_MAX_BYTES;
      if (pathBytes > pathCap) add(`${child}: path is ${pathBytes} bytes, over the cap of ${pathCap}`);
      if (child === `${gameDir}/index.html` && st.size > INDEX_HTML_MAX_BYTES)
        add(`${child}: ${st.size} bytes, over the cap of ${INDEX_HTML_MAX_BYTES}`);
    }
  };
  walk(gameDir);
  const fileCap = caps.game_max_files ?? 993;
  const byteCap = caps.game_max_bytes ?? 50331648;
  if (files > fileCap) add(`${gameDir}/: ${files} files, over the cap of ${fileCap}`);
  if (bytes > byteCap) add(`${gameDir}/: ${bytes} bytes, over the cap of ${byteCap}`);
  const dossierCap = caps.dossier_max_bytes ?? DOSSIER_MAX_BYTES;
  add(`dossier cap: ${dossierCap} bytes (text_max_bytes ${caps.text_max_bytes ?? 'default'})`);
  return lines.join('\n');
}

function fileSize(path: string): number {
  const fd = openSync(path, 'r');
  try {
    const buf = Buffer.alloc(1);
    let total = 0, n = 0;
    // readSync returns bytes read; loop only to size files whose stat
    // raced a rewrite, which lstatSync already covers in practice.
    n = readSync(fd, buf, 0, 1, null);
    total += n;
    return lstatSync(path).size;
  } finally {
    closeSync(fd);
  }
}
