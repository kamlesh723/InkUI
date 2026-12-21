import React from 'react';
import { cleanup, render } from 'ink-testing-library';
import { afterEach, expect, test } from 'vitest';
import { CanaryComparison } from '../src/index.js';

afterEach(cleanup);

test('Compare error rates for stable and canary requests', () => {
  const view = render(<CanaryComparison stable={{ requests: 1000, errors: 10 }} canary={{ requests: 200, errors: 2 }} />);
  expect(view.lastFrame()).toBe(`Stable 1.00% (10/1000)
Canary 1.00% (2/200)
Difference 0.00 pp`);
  view.rerender(<CanaryComparison stable={{ requests: 1000, errors: 10 }} canary={{ requests: 0, errors: 0 }} />);
  expect(view.lastFrame()).toBe(`Stable 1.00% (10/1000)
Canary N/A
Difference N/A`);
});
