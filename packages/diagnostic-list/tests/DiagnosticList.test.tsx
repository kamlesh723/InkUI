import React from 'react';
import { stripVTControlCharacters } from 'node:util';
import { cleanup, render } from 'ink-testing-library';
import { afterEach, expect, test } from 'vitest';
import { DiagnosticList } from '../src/index.js';

afterEach(cleanup);

test('Group compiler errors and warnings by source file', () => {
  const view = render(<DiagnosticList diagnostics={[
    { id: 'a', path: 'api.ts', line: 12, column: 4, severity: 'error', message: 'Missing return' },
    { id: 'b', path: 'api.ts', line: 24, severity: 'warning', message: 'Unused import' }
  ]} />);
  const frame = stripVTControlCharacters(view.lastFrame() ?? '');
  expect(frame).toContain('api.ts');
  expect(frame).toContain('12:4 error');
  expect(frame).toContain('24 warning');
  expect(frame).toContain('Unused import');
  view.rerender(<DiagnosticList diagnostics={[]} />);
  expect(view.lastFrame()).toContain('No diagnostics');
});
