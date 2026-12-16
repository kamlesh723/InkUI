import React from 'react';
import { stripVTControlCharacters } from 'node:util';
import { cleanup, render } from 'ink-testing-library';
import { afterEach, expect, test } from 'vitest';
import { CoverageReport } from '../src/index.js';

afterEach(cleanup);

test('Compare covered lines against per-file targets', () => {
  const view = render(<CoverageReport entries={[
    { id: 'a', path: 'app.ts', covered: 7, total: 10, target: 80 },
    { id: 'b', path: 'empty.ts', covered: 0, total: 0 }
  ]} />);
  const frame = stripVTControlCharacters(view.lastFrame() ?? '');
  expect(frame).toContain('70.0%');
  expect(frame).toContain('below 80%');
  expect(frame).toContain('empty.ts');
  expect(frame).toContain('N/A');
  view.rerender(<CoverageReport entries={[]} />);
  expect(view.lastFrame()).toContain('No coverage data');
});
