import React from 'react';
import { stripVTControlCharacters } from 'node:util';
import { cleanup, render } from 'ink-testing-library';
import { afterEach, expect, test } from 'vitest';
import { CacheReport } from '../src/index.js';

afterEach(cleanup);

test('Track build cache hits and misses by stage', () => {
  const view = render(<CacheReport entries={[{ label: 'Build', status: 'hit' }, { label: 'Test', status: 'miss' }, { label: 'Deploy', status: 'bypass' }]} />);
  expect(stripVTControlCharacters(view.lastFrame() ?? '')).toBe(`Build hit
Test miss
Deploy bypass
Hit rate 1/2 (50.0%)`);
});

test('handles boundary values and clears stale rows', () => {
  const view = render(<CacheReport entries={[{ label: 'Deploy', status: 'bypass' }]} />);
  expect(stripVTControlCharacters(view.lastFrame() ?? '')).toBe(`Deploy bypass
Hit rate N/A`);
  view.rerender(<CacheReport entries={[]} />);
  expect(view.lastFrame()).toBe('No cache entries');
});
