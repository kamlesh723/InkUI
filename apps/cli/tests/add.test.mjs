import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('../dist/cli.js', import.meta.url));

function run(cwd, ...args) {
  const result = spawnSync(process.execPath, [cli, ...args], {
    cwd,
    encoding: 'utf8',
    timeout: 30_000,
  });
  if (result.error) throw result.error;
  assert.equal(result.signal, null);
  return result;
}

test('the built CLI bundles workspace imports', async () => {
  const source = await readFile(cli, 'utf8');
  assert.doesNotMatch(source, /\bfrom\s+['"]@inkui-cli\//);
});

test('add preserves edits, restores missing files, and supports explicit replacement', async (t) => {
  const cwd = await mkdtemp(join(tmpdir(), 'inkui-add-'));
  t.after(() => rm(cwd, { recursive: true, force: true }));
  const ui = join(cwd, 'components', 'ui');
  const component = join(ui, 'spinner', 'Spinner.tsx');
  const index = join(ui, 'spinner', 'index.ts');
  const core = join(ui, '_core.ts');

  const firstAdd = run(cwd, 'add', 'spinner', 'spinner');
  assert.equal(firstAdd.status, 0, firstAdd.stderr);
  assert.match(firstAdd.stdout, /2 component files written/);
  const original = await readFile(component, 'utf8');
  assert.match(original, /from '\.\.\/_core\.js'/);
  await writeFile(component, '// Local component edits');
  await writeFile(core, '// Local theme edits');
  await rm(index);

  const retry = run(cwd, 'add', 'spinner');
  assert.equal(retry.status, 0, retry.stderr);
  assert.match(retry.stdout, /kept existing file/);
  assert.equal(await readFile(component, 'utf8'), '// Local component edits');
  assert.match(await readFile(index, 'utf8'), /Spinner/);

  const replace = run(cwd, 'add', '--overwrite', 'spinner');
  assert.equal(replace.status, 0, replace.stderr);
  assert.equal(await readFile(component, 'utf8'), original);
  assert.equal(await readFile(core, 'utf8'), '// Local theme edits');
});

test('add reports unknown components and destination errors to scripts', async (t) => {
  const cwd = await mkdtemp(join(tmpdir(), 'inkui-add-'));
  t.after(() => rm(cwd, { recursive: true, force: true }));

  const invalid = run(cwd, 'add', 'toString');
  assert.equal(invalid.status, 1);
  assert.match(invalid.stdout, /unknown component/);

  await writeFile(join(cwd, 'components'), 'A file blocks the component directory.');
  const blocked = run(cwd, 'add', 'spinner');
  assert.equal(blocked.status, 1);
  assert.match(blocked.stdout, /Completed with errors/);
});
