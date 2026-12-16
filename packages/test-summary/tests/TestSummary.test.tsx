import React from 'react';
import { stripVTControlCharacters } from 'node:util';
import { cleanup, render } from 'ink-testing-library';
import { afterEach, expect, test } from 'vitest';
import { TestSummary } from '../src/index.js';

afterEach(cleanup);

test('Summarize test outcomes and list failing cases', () => {
  const view = render(<TestSummary results={[
    { id: '1', name: 'login', status: 'failed', reason: 'Timeout' },
    { id: '2', name: 'logout', status: 'passed' }
  ]} />);
  const frame = stripVTControlCharacters(view.lastFrame() ?? '');
  expect(frame).toContain('1 passed');
  expect(frame).toContain('1 failed');
  expect(frame).toContain('login');
  expect(frame).toContain('Timeout');
  view.rerender(<TestSummary results={[]} />);
  expect(view.lastFrame()).toContain('No tests');
});
