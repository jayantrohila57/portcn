import { execFileSync, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { selectAffected } = createRequire(import.meta.url)('./validate-affected-policy.cjs');
const root = fileURLToPath(new URL('..', import.meta.url));
const base = process.argv[2] ?? 'origin/dev';
let selection;
try {
  execFileSync('git', ['rev-parse', '--verify', `${base}^{commit}`], { cwd: root, stdio: 'ignore' });
  const paths = (args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).split('\0').filter(Boolean);
  const changed = paths(['diff', '--name-only', '-z', '--no-renames', base, '--']);
  const untracked = paths(['ls-files', '--others', '--exclude-standard', '-z']);
  selection = selectAffected([...new Set([...changed, ...untracked])]);
} catch {
  selection = { full: true, reason: 'Base or changed-file detection unavailable.' };
}
function run(args) {
  const result = spawnSync('pnpm', args, { cwd: root, stdio: 'inherit' });
  if (result.error || result.status !== 0) process.exit(result.status ?? 1);
}
if (selection.full) {
  process.stdout.write(`Full validation: ${selection.reason}\n`);
  run(['precommit:check']);
} else {
  process.stdout.write(`Affected validation: ${selection.packages.join(', ')}. Full CI remains required.\n`);
  run([
    'exec',
    'turbo',
    'run',
    'lint',
    'check-types',
    'build',
    'test',
    ...selection.packages.map((name) => `--filter=${name}`),
  ]);
  run(['boundaries:check']);
  run(['release:check']);
  run(['docs:check']);
}
