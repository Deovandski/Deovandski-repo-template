// Exports the game for the browser into the built site, at /play/.
//
//   node tools/web-game.ts              into _site/play/, after npm run build
//   node tools/web-game.ts build/web    somewhere else, to try it (serve the folder with any web server)
//
// It runs after npm run build and not before: everything in public/ is copied once per language, and Godot's engine
// alone is about 38 MB (10 MB as it travels). Needs Godot with its web templates (node tools/godot.ts --templates web).
// From The-Lenders-of-Vraki, which also shows how to keep big files out of the first download.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ROOT = path.join(import.meta.dirname, '..');
// Where tools/godot.ts puts it: an app on a Mac, one file elsewhere. Also in game-tests.ts: change both.
const editor = process.platform === 'darwin' ? 'Godot.app/Contents/MacOS/Godot' : 'godot';
const GODOT = process.env.GODOT ?? path.join(os.homedir(), 'godot', editor);
const out = path.resolve(ROOT, process.argv[2] ?? '_site/play');

fs.mkdirSync(out, { recursive: true });
const godot = (...args: string[]): string =>
  execFileSync(GODOT, ['--headless', '--path', path.join(ROOT, 'game'), ...args], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'inherit'],
  });
godot('--import');
godot('--export-release', 'Web', path.join(out, 'index.html'));

// Godot can say it's done and still have skipped a file.
for (const file of ['index.html', 'index.js', 'index.wasm', 'index.pck']) {
  const size = fs.statSync(path.join(out, file), { throwIfNoEntry: false })?.size ?? 0;
  if (size < 1000) throw new Error(`The export has no ${file}`);
  console.log(`${file.padEnd(12)} ${(size / 1e6).toFixed(1)} MB`);
}
console.log(`The game is in ${path.relative(ROOT, out)}/`);
