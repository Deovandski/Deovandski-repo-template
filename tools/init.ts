// First step in a repo made from the template: `npm run init -- <repo-name> [--name "Display name"]`.
// Replaces the REPO-NAME placeholder in every text file (links, base path, storage key), optionally the
// "Project name" placeholder, then re-keys the stored translations so they still match the new English.
// The workflows keep the placeholder: they look for it, to tell whether this step was done.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const SKIP_DIRS = new Set(['.git', 'node_modules', 'dist', '_site', '.astro']);
/** Left alone: they talk about the placeholder on purpose (the same list as in ci.yml). */
const SKIP_FILES = new Set([
  'README.md',
  'package-lock.json',
  'tools/init.ts',
  'tools/template-diff.ts',
  'tools/test-new-repo.ts',
]);
const SKIP_PATH = /^\.github\/workflows\//;
const TEXT = /\.(astro|ts|mjs|js|json|md|css|html|yml|yaml|svg|txt)$|^(LICENSE|CLAUDE\.md)$/;

const args = process.argv.slice(2);
const repo = args.find((a) => !a.startsWith('--'));
const nameAt = args.indexOf('--name');
const display = nameAt >= 0 ? args[nameAt + 1] : undefined;
if (!repo || !/^[A-Za-z0-9._-]+$/.test(repo)) {
  console.error('usage: npm run init -- <repo-name> [--name "Display name"]');
  process.exit(2);
}

function* files(dir: string): Generator<string> {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* files(p);
    else if (TEXT.test(e.name)) yield p;
  }
}

let changed = 0;
for (const p of files(ROOT)) {
  const rel = path.relative(ROOT, p).split(path.sep).join('/');
  if (SKIP_FILES.has(rel) || SKIP_PATH.test(rel)) continue;
  const before = fs.readFileSync(p, 'utf8');
  let after = before.replaceAll('REPO-NAME', repo);
  if (display && rel.startsWith('src/')) after = after.replaceAll('Project name', display);
  if (after !== before) {
    fs.writeFileSync(p, after);
    changed++;
    console.log(`  ${rel}`);
  }
}

// The npm package carries the repo's name too.
for (const f of ['package.json', 'package-lock.json']) {
  const p = path.join(ROOT, f),
    before = fs.readFileSync(p, 'utf8');
  const after = before.replaceAll('"name": "deovandski-repo-template-site"', `"name": "${repo.toLowerCase()}-site"`);
  if (after !== before) {
    fs.writeFileSync(p, after);
    changed++;
    console.log(`  ${f}`);
  }
}

// The stored translations hold "Project name" too, in English and as each language says it. The project's own name goes
// in both, so the page titles stay translated.
if (display) {
  const stores = path.join(ROOT, 'content', 'i18n');
  type Store = Record<string, { en: string; t: string }>;
  for (const lang of fs.readdirSync(stores)) {
    const dir = path.join(stores, lang);
    if (!fs.statSync(dir).isDirectory()) continue;
    const shards = (fs.readdirSync(dir, { recursive: true }) as string[])
      .filter((f) => f === '_shared.json' || /^pages[/\\].*\.json$/.test(f))
      .map((f) => ({ p: path.join(dir, f), store: JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) as Store }));
    const word =
      shards.flatMap(({ store }) => Object.values(store)).find((v) => v.en === 'Project name')?.t ?? 'Project name';
    for (const { p, store } of shards) {
      const named = Object.values(store).filter((v) => v.en?.includes('Project name'));
      if (!named.length) continue;
      for (const v of named) {
        v.en = v.en.replaceAll('Project name', () => display);
        v.t = v.t.replaceAll(word, () => display).replaceAll('Project name', () => display);
      }
      fs.writeFileSync(p, JSON.stringify(store, null, 1) + '\n');
      changed++;
    }
  }
}
console.log(`Replaced the placeholders in ${changed} files.`);
execFileSync(process.execPath, [path.join(ROOT, 'tools', 'i18n.ts'), 'rehash'], { stdio: 'inherit' });
console.log(
  "Next: rewrite src/pages/ with the project's content, then `npm run check` and `npm run build`. See README.md.",
);
