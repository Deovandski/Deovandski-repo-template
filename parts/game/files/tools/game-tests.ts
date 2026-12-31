// Runs the game's tests (game/tests/), one per core at a time, and says which failed. CI runs it too.
//
//   node tools/game-tests.ts                all of them
//   node tools/game-tests.ts saves smoke    only those
//
// test_<name>.gd runs without a screen and prints "<NAME> OK" at the end; <name>.tscn is a scene that does the same.
// Each has a user:// folder of its own, so tests side by side never meet each other's saves, or yours.
// Needs Godot (node tools/godot.ts). GODOT names another Godot than the one it installs. From The-Lenders-of-Vraki.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const GAME = path.join(import.meta.dirname, '..', 'game');
// Where tools/godot.ts puts it: an app on a Mac, one file elsewhere. Also in web-game.ts: change both.
const editor = process.platform === 'darwin' ? 'Godot.app/Contents/MacOS/Godot' : 'godot';
const GODOT = process.env.GODOT ?? path.join(os.homedir(), 'godot', editor);
const MINUTES = 2;

const all = fs.readdirSync(path.join(GAME, 'tests')).flatMap((file) => {
  const unit = file.match(/^test_(\w+)\.gd$/)?.[1];
  if (unit) return [{ name: unit, run: ['-s', `res://tests/${file}`] }];
  const scene = file.match(/^(\w+)\.tscn$/)?.[1];
  return scene ? [{ name: scene, run: [`res://tests/${file}`] }] : [];
});
const named = process.argv.slice(2);
const tests = named.length ? all.filter((t) => named.includes(t.name)) : all;
if (!tests.length) throw new Error(`No such test. There are: ${all.map((t) => t.name).join(', ')}`);

function godot(run: string[], env = process.env): Promise<{ code: number | null; out: string }> {
  return new Promise((resolve) => {
    const options = { timeout: MINUTES * 60_000, killSignal: 'SIGKILL', env } as const;
    const child = spawn(GODOT, ['--headless', '--path', GAME, ...run], options);
    let out = '';
    const read = (d: Buffer): void => {
      out += d.toString();
      // A scene whose script is broken would stay open until the time is up.
      if (out.includes('SCRIPT ERROR')) setTimeout(() => child.kill('SIGKILL'), 500);
    };
    child.stdout.on('data', read);
    child.stderr.on('data', read);
    child.on('error', (e) => resolve({ code: 1, out: e.message }));
    child.on('close', (code) => resolve({ code, out }));
  });
}

const imported = await godot(['--import']);
if (imported.code !== 0 || imported.out.includes('SCRIPT ERROR')) {
  console.log(imported.out);
  throw new Error('The project does not import.');
}

const homes = fs.mkdtempSync(path.join(os.tmpdir(), 'game-tests-'));
process.on('exit', () => fs.rmSync(homes, { recursive: true, force: true, maxRetries: 5 }));

let failed = 0;
const waiting = [...tests];
await Promise.all(
  Array.from({ length: Math.max(2, os.cpus().length) }, async () => {
    for (let t = waiting.shift(); t; t = waiting.shift()) {
      const began = Date.now();
      const home = path.join(homes, t.name);
      fs.mkdirSync(home);
      // Where Godot keeps user://: in APPDATA on Windows, in HOME on a Mac, in XDG_DATA_HOME on Linux.
      const { code, out } = await godot(t.run, { ...process.env, APPDATA: home, HOME: home, XDG_DATA_HOME: home });
      const good = code === 0 && out.includes(`${t.name.toUpperCase()} OK`) && !out.includes('SCRIPT ERROR');
      if (!good) {
        failed++;
        console.log(`\n---- ${t.name} ----\n${out.trimEnd()}\n`);
      }
      console.log(`${good ? 'ok  ' : 'FAIL'}  ${t.name} (${Math.round((Date.now() - began) / 1000)} s)`);
    }
  }),
);
console.log(failed ? `${failed} of ${tests.length} failed.` : `All ${tests.length} passed.`);
process.exitCode = failed ? 1 : 0;
