import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';

const { selectAffected } = createRequire(import.meta.url)('./validate-affected-policy.cjs');

test('selects a changed app and includes CLI for core dependency changes', () => {
  assert.deepEqual(selectAffected(['apps/cli/src/index.ts']), { full: false, packages: ['portcn'] });
  assert.deepEqual(selectAffected(['apps/docs/content/docs/index.mdx']), { full: false, packages: ['@portcn/docs'] });
  assert.deepEqual(selectAffected(['packages/core/src/index.ts']), {
    full: false,
    packages: ['@portcn/core', 'portcn'],
  });
});
test('falls back for shared, configuration, empty and unknown changes', () => {
  for (const files of [
    [],
    ['pnpm-lock.yaml'],
    ['.github/workflows/ci.yml'],
    ['scripts/x.mjs'],
    ['apps/cli/package.json'],
    ['apps/docs/tsconfig.json'],
    ['packages/core/vitest.config.ts'],
    ['unknown/file'],
  ]) {
    assert.equal(selectAffected(files).full, true, files.join(','));
  }
});
