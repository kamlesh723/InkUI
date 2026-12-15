import React from 'react';
import { cleanup, render } from 'ink-testing-library';
import { afterEach, expect, test } from 'vitest';
import { ReviewSummary } from '../src/index.js';

afterEach(cleanup);

test('renders supplied values and responds when the data clears', () => {
  const view = render(<ReviewSummary fields={[{ id: 'token', label: 'Token', value: 'secret123', sensitive: true }, { id: 'flag', label: 'Retries', value: 0 }]} />);
  expect(view.lastFrame()).toContain('[hidden]');
  expect(view.lastFrame()).toContain('Retries');
  expect(view.lastFrame()).toContain('0');
  expect(view.lastFrame()).not.toContain('secret123');
  view.rerender(<ReviewSummary fields={[]} />);
  expect(view.lastFrame()).not.toContain('[hidden]');
  expect(view.lastFrame()?.trim()).toContain('No settings to review');
});
