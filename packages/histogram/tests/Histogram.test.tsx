import React from 'react';
import { stripVTControlCharacters } from 'node:util';
import { cleanup, render } from 'ink-testing-library';
import { afterEach, expect, test } from 'vitest';
import { Histogram } from '../src/index.js';

afterEach(cleanup);

test('Count samples in threshold buckets', () => {
  const view = render(<Histogram samples={[2, 5, 5, 10, 11]} thresholds={[5, 10]} width={6} />);
  const frame = stripVTControlCharacters(view.lastFrame() ?? '');
  expect(frame).toContain('≤ 5  3');
  expect(frame).toContain('> 5 and ≤ 10  1');
  expect(frame).toContain('> 10  1');
});

test('handles invalid values and clearing the dataset', () => {
  const view = render(<Histogram samples={[NaN, Infinity]} thresholds={[5, 10]} width={6} />);
  expect(view.lastFrame()).toContain('No data');
  view.rerender(<Histogram samples={[]} thresholds={[5, 10]} width={6} />);
  expect(view.lastFrame()).toContain('No data');
});
