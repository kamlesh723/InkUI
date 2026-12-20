import React from 'react';
import { stripVTControlCharacters } from 'node:util';
import { cleanup, render } from 'ink-testing-library';
import { afterEach, expect, test } from 'vitest';
import { StageTimeline } from '../src/index.js';

afterEach(cleanup);

test('See overlapping build stages on a shared time axis', () => {
  const view = render(<StageTimeline stages={[{ label: 'Build', startMs: 0, durationMs: 60 }, { label: 'Test', startMs: 30, durationMs: 60 }]} width={9} />);
  expect(stripVTControlCharacters(view.lastFrame() ?? '')).toBe(`Build ██████··· 60ms
Test ···██████ 60ms
Elapsed 90ms`);
});

test('handles boundary values and clears stale rows', () => {
  const view = render(<StageTimeline stages={[{ label: 'Idle', startMs: 0, durationMs: 0 }, { label: 'Bad', startMs: -1, durationMs: 3 }]} width={0} />);
  expect(stripVTControlCharacters(view.lastFrame() ?? '')).toBe(`Idle · 0ms
Elapsed 0ms`);
  view.rerender(<StageTimeline stages={[]} />);
  expect(view.lastFrame()).toBe('No stages');
});
