// The rulesets that docs/NEW-REPO.md has Deo import: a check that no job is called would block every merge, and a rule
// too many on the badges branch would stop the badges from being redrawn. Run with `npm test`.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';

const ROOT = path.join(import.meta.dirname, '..');
interface Ruleset {
  enforcement: string;
  conditions: { ref_name: { include: string[] } };
  rules: {
    type: string;
    parameters?: { required_approving_review_count?: number; required_status_checks?: { context: string }[] };
  }[];
}
const ruleset = (name: string): Ruleset =>
  JSON.parse(fs.readFileSync(path.join(ROOT, '.github/rulesets', name), 'utf8')) as Ruleset;

test('main asks for checks that run on every pull request, and for no approval', () => {
  const { enforcement, rules } = ruleset('main.json');
  assert.equal(enforcement, 'active');
  const ci = fs.readFileSync(path.join(ROOT, '.github/workflows/ci.yml'), 'utf8').replaceAll('\r\n', '\n');
  const names = [...ci.matchAll(/^ {4}name: (.+)$/gm)].map((m) => m[1]);
  const checks = rules.flatMap((r) => r.parameters?.required_status_checks ?? []).map((c) => c.context);
  assert.ok(checks.length);
  for (const check of checks) assert.ok(names.includes(check), `no job in ci.yml is called "${check}"`);
  assert.equal(rules.find((r) => r.type === 'pull_request')?.parameters?.required_approving_review_count, 0);
});

test('the badges branch can be redrawn, but not deleted', () => {
  const { enforcement, conditions, rules } = ruleset('badges.json');
  assert.equal(enforcement, 'active');
  assert.deepEqual(conditions.ref_name.include, ['refs/heads/badges']);
  assert.deepEqual(
    rules.map((r) => r.type),
    ['deletion'],
  );
});
