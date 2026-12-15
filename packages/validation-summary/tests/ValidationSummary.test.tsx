import React from 'react';
import { cleanup, render } from 'ink-testing-library';
import { afterEach, expect, test } from 'vitest';
import { ValidationSummary } from '../src/index.js';

afterEach(cleanup);

test('renders supplied values and responds when the data clears', () => {
  const view = render(<ValidationSummary issues={[{ id: 'port', field: 'Port', message: 'Invalid number', hint: 'Try 443' }, { id: 'name', field: 'Name', message: 'Required' }]} />);
  expect(view.lastFrame()).toContain('2 validation errors');
  expect(view.lastFrame()).toContain('Invalid number');
  expect(view.lastFrame()).toContain('Try 443');
  expect(view.lastFrame()).toContain('Required');
  expect(view.lastFrame()).not.toContain('undefined');
  view.rerender(<ValidationSummary issues={[]} />);
  expect(view.lastFrame()).not.toContain('2 validation errors');
  expect(view.lastFrame()?.trim()).toBe('');
});
