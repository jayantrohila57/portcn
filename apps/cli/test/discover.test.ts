import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const executable = fileURLToPath(new URL('../dist/index.js', import.meta.url));

describe('discover snapshot CLI', () => {
  it.skipIf(process.platform !== 'linux')(
    'exits cleanly when --json output is truncated by head',
    () => {
      const result = spawnSync(
        'sh',
        ['-c', `${JSON.stringify(process.execPath)} ${JSON.stringify(executable)} list --json | head -c 400`],
        { encoding: 'utf8' },
      );
      expect(result.stderr).not.toContain('EPIPE');
      expect(result.status).toBe(0);
      expect(result.stdout.length).toBeGreaterThan(0);
    },
    30_000,
  );
});
