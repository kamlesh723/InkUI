import React from 'react';
import { stripVTControlCharacters } from 'node:util';
import { cleanup, render } from 'ink-testing-library';
import { afterEach, expect, test } from 'vitest';
import { RetryHistory } from '../src/index.js';

afterEach(cleanup);

test('Inspect failed attempts and retry delays', () => {
  const view = render(<RetryHistory attempts={[{ status: 'failed', durationMs: 80, detail: 'Timeout' }, { status: 'passed', delayBeforeMs: 100, durationMs: 20 }]} />);
  expect(stripVTControlCharacters(view.lastFrame() ?? '')).toBe(`#1 failed 80ms — Timeout
#2 passed 20ms (+100ms wait)
Work 100ms · Wait 100ms`);
});

test('handles boundary values and clears stale rows', () => {
  const view = render(<RetryHistory attempts={[{ status: 'failed', durationMs: 1, delayBeforeMs: -5 }, { status: 'passed', durationMs: 0 }]} />);
  expect(stripVTControlCharacters(view.lastFrame() ?? '')).toBe(`#1 passed 0ms
Work 0ms · Wait 0ms`);
  view.rerender(<RetryHistory attempts={[]} />);
  expect(view.lastFrame()).toBe('No attempts');
});
