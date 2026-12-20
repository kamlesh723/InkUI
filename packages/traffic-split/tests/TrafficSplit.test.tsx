import React from 'react';
import { cleanup, render } from 'ink-testing-library';
import { afterEach, expect, test } from 'vitest';
import { TrafficSplit } from '../src/index.js';

afterEach(cleanup);

test('Compare configured traffic allocation by target', () => {
  expect(render(<TrafficSplit targets={[{ name: 'stable', weight: 90 }, { name: 'canary', weight: 10 }]} />).lastFrame()).toBe(`stable 90.0%
canary 10.0%`);
});

test('handles boundary data and empty input', () => {
  const view = render(<TrafficSplit targets={[{ name: 'stable', weight: 0 }, { name: 'canary', weight: 0 }]} />);
  expect(view.lastFrame()).toBe(`stable N/A
canary N/A`);
  view.rerender(<TrafficSplit targets={[]} />);
  expect(view.lastFrame()).toBe('No targets');
});
