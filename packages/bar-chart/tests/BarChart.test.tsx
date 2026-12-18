import React from 'react';
import { stripVTControlCharacters } from 'node:util';
import { cleanup, render } from 'ink-testing-library';
import { afterEach, expect, test } from 'vitest';
import { BarChart } from '../src/index.js';

afterEach(cleanup);

test('Compare category totals on a common scale', () => {
  const view = render(<BarChart items={[{ label: 'Build', value: 4 }, { label: 'Test', value: 2 }]} width={6} />);
  const frame = stripVTControlCharacters(view.lastFrame() ?? '');
  expect(frame).toContain('██████ Build 4');
  expect(frame).toContain('███    Test 2');
});

test('handles invalid values and clearing the dataset', () => {
  const view = render(<BarChart items={[{ label: 'Missing', value: NaN }]} width={6} />);
  expect(view.lastFrame()).toContain('N/A');
  view.rerender(<BarChart items={[]} width={6} />);
  expect(view.lastFrame()).toContain('No data');
});
