import React from 'react';
import { cleanup, render } from 'ink-testing-library';
import { afterEach, expect, test } from 'vitest';
import { ObservationWindow } from '../src/index.js';

afterEach(cleanup);

test('Show time remaining before a rollout can be reviewed', () => {
  const view = render(<ObservationWindow startedAtMs={1000} nowMs={3500} requiredMs={5000} />);
  expect(view.lastFrame()).toBe(`Observed 2500ms · 2500ms remaining`);
  view.rerender(<ObservationWindow startedAtMs={1000} nowMs={6000} requiredMs={5000} />);
  expect(view.lastFrame()).toBe(`Observed 5000ms · complete`);
});
