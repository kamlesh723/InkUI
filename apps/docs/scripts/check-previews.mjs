import { readFileSync } from 'node:fs';
import ts from 'typescript';
import assert from 'node:assert/strict';

const read = path => readFileSync(path, 'utf8');
const file = ts.createSourceFile('registry.ts', read('../cli/src/registry.ts'), ts.ScriptTarget.Latest);
const registry = file.statements.filter(ts.isVariableStatement)
  .flatMap(stmt => [...stmt.declarationList.declarations])
  .find(decl => decl.name.getText(file) === 'REGISTRY');
const components = registry.initializer.properties.map(prop => prop.name.text).filter(id => id !== 'hooks');
const { pages } = JSON.parse(read('content/components/meta.json'));
assert.deepEqual(pages.sort(), components.sort(), 'The gallery must list every CLI component exactly once');
for (const id of components) {
  const html = read(`.next/server/app/docs/components/${id}.html`);
  assert.ok(html.includes(`data-preview="${id}"`), `Missing rendered preview for ${id}`);
}
const monitor = read('.next/server/app/docs/getting-started/build-monitor.html');
assert.ok(monitor.includes('data-preview="build-monitor"'), 'Missing build monitor preview');
console.log(`Verified ${components.length} component previews and the build monitor preview`);
