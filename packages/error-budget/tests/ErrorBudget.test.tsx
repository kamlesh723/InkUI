import React from 'react';
import { cleanup, render } from 'ink-testing-library';
import { afterEach, expect, test } from 'vitest';
import { ErrorBudget } from '../src/index.js';

afterEach(cleanup);

test('Show remaining permitted failures for an observation window', () => {
  const view = render(<ErrorBudget failures={3} allowance={10} />);
  expect(view.lastFrame()).toBe(`Failures 3/10 · 7 remaining`);
  view.rerender(<ErrorBudget failures={12} allowance={10} />);
  expect(view.lastFrame()).toBe(`Failures 12/10 · 2 over`);
});
