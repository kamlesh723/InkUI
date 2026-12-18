import React from 'react';
import { stripVTControlCharacters } from 'node:util';
import { cleanup, render } from 'ink-testing-library';
import { afterEach, expect, test } from 'vitest';
import { PercentileSummary } from '../src/index.js';

afterEach(cleanup);

test('Report median and tail latency from raw samples', () => {
  const view = render(<PercentileSummary samples={[20, 10, 30, 40, 120]} unit="ms" />);
  const frame = stripVTControlCharacters(view.lastFrame() ?? '');
  expect(frame).toContain('Samples 5');
  expect(frame).toContain('p50 30ms');
  expect(frame).toContain('p95 120ms');
  expect(frame).toContain('p99 120ms');
});

test('handles invalid values and clearing the dataset', () => {
  const view = render(<PercentileSummary samples={[NaN, 42]} unit="ms" />);
  expect(view.lastFrame()).toContain('p50 42ms');
  view.rerender(<PercentileSummary samples={[]} unit="ms" />);
  expect(view.lastFrame()).toContain('No data');
});
