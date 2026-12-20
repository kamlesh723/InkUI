import React from 'react';
import { cleanup, render } from 'ink-testing-library';
import { afterEach, expect, test } from 'vitest';
import { CapacityReport } from '../src/index.js';

afterEach(cleanup);

test('Show deployment headroom against per-resource limits', () => {
  expect(render(<CapacityReport resources={[{ name: 'CPU', used: 6, limit: 8, unit: ' cores' }, { name: 'Memory', used: 17, limit: 16, unit: ' GiB' }]} />).lastFrame()).toBe(`CPU 6/8 cores · 2 cores free
Memory 17/16 GiB · 1 GiB over`);
});

test('handles boundary data and empty input', () => {
  const view = render(<CapacityReport resources={[{ name: 'slots', used: 0, limit: 0 }, { name: 'CPU', used: Infinity, limit: 2 }]} />);
  expect(view.lastFrame()).toBe(`slots 0/0 · at limit
CPU · unknown`);
  view.rerender(<CapacityReport resources={[]} />);
  expect(view.lastFrame()).toBe('No resources');
});
