import { spawn, spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const enabled = process.platform === 'linux' && spawnSync('ss', ['--version'], { stdio: 'ignore' }).status === 0;

describe.skipIf(!enabled)('live project discovery', () => {
  it('reports the same real checkout listener in JSON, default and verbose views', async () => {
    const directory = mkdtempSync(path.join(tmpdir(), 'portcn-project-test-'));
    const cli = path.resolve('dist/index.js');
    const git = (...args: string[]) => {
      const result = spawnSync('git', args, { cwd: directory, encoding: 'utf8', timeout: 5000 });
      if (result.status !== 0) throw new Error(`git fixture failed: ${result.stderr}`);
    };
    let child: ReturnType<typeof spawn> | undefined;
    try {
      git('init', '-q');
      writeFileSync(path.join(directory, 'fixture.txt'), 'fixture\n');
      git('add', 'fixture.txt');
      git('-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.test', 'commit', '-qm', 'fixture');
      child = spawn(
        process.execPath,
        ['-e', 'require("node:net").createServer().listen(0,"127.0.0.1",function(){console.log(this.address().port)})'],
        {
          cwd: directory,
          stdio: ['ignore', 'pipe', 'pipe'],
        },
      );
      const listener = child;
      const port = await new Promise<number>((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error('fixture listener did not start')), 5000);
        listener.once('error', (error) => {
          clearTimeout(timer);
          reject(error);
        });
        listener.stdout?.once('data', (data: Buffer) => {
          clearTimeout(timer);
          resolve(Number(data.toString().trim()));
        });
      });
      expect(port).toBeGreaterThan(0);
      const run = (...args: string[]) => {
        const result = spawnSync(process.execPath, [cli, 'discover', 'project', '--project', directory, ...args], {
          encoding: 'utf8',
          timeout: 15000,
          maxBuffer: 8 * 1024 * 1024,
        });
        expect(result.status, result.stderr).toBe(0);
        return result.stdout;
      };
      const json = JSON.parse(run('--json')) as {
        projectDiscovery: {
          summary: { projectListenerBindings: number };
          runtimes: Array<{ pid: number; processRole: string; ports: Array<{ port: number }> }>;
        };
      };
      const runtime = json.projectDiscovery.runtimes.find((item) => item.pid === listener.pid);
      expect(runtime?.processRole).toBe('application-server');
      expect(runtime?.ports.map((item) => item.port)).toContain(port);
      expect(json.projectDiscovery.summary.projectListenerBindings).toBe(1);
      for (const output of [run(), run('--verbose')]) {
        expect(output).toContain(`PID ${listener.pid}`);
        expect(output).toContain(String(port));
        expect(output).toContain('1 project binding(s).');
      }
    } finally {
      if (child && child.exitCode === null && child.signalCode === null) {
        const exited = new Promise<void>((resolve) => child?.once('exit', () => resolve()));
        child.kill('SIGTERM');
        await exited;
      }
      rmSync(directory, { recursive: true, force: true });
    }
  }, 30000);
});
