import React from 'react';
import { cleanup, render } from 'ink-testing-library';
import { afterEach, expect, test } from 'vitest';
import { RolloutStatus } from '../src/index.js';

afterEach(cleanup);

test('Show ready replicas per service and rollout state', () => {
  expect(render(<RolloutStatus services={[{ name: 'api', ready: 2, desired: 3 }, { name: 'worker', ready: 1, desired: 1 }]} />).lastFrame()).toBe(`api 2/3 ready · updating
worker 1/1 ready · ready`);
});

test('handles boundary data and empty input', () => {
  const view = render(<RolloutStatus services={[{ name: 'worker', ready: 0, desired: 0 }, { name: 'bad', ready: -1, desired: 2 }]} />);
  expect(view.lastFrame()).toBe(`worker 0/0 ready · scaled down
bad · unknown`);
  view.rerender(<RolloutStatus services={[]} />);
  expect(view.lastFrame()).toBe('No services');
});
