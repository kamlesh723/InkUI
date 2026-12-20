import React from 'react';
import { stripVTControlCharacters } from 'node:util';
import { cleanup, render } from 'ink-testing-library';
import { afterEach, expect, test } from 'vitest';
import { DurationDiff } from '../src/index.js';

afterEach(cleanup);

test('Compare stage times with a previous build', () => {
  const view = render(<DurationDiff stages={[{ label: 'Build', beforeMs: 100, afterMs: 120 }, { label: 'Test', beforeMs: 80, afterMs: 60 }]} />);
  expect(stripVTControlCharacters(view.lastFrame() ?? '')).toBe(`Build 120ms (+20ms, +20.0%)
Test 60ms (-20ms, -25.0%)`);
});

test('handles boundary values and clears stale rows', () => {
  const view = render(<DurationDiff stages={[{ label: 'Init', beforeMs: 0, afterMs: 3 }, { label: 'Same', beforeMs: 0, afterMs: 0 }, { label: 'Bad', beforeMs: NaN, afterMs: 0 }]} />);
  expect(stripVTControlCharacters(view.lastFrame() ?? '')).toBe(`Init 3ms (+3ms, no baseline)
Same 0ms (unchanged)`);
  view.rerender(<DurationDiff stages={[]} />);
  expect(view.lastFrame()).toBe('No comparisons');
});
