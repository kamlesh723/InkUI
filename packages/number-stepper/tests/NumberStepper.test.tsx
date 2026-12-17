import React from 'react';
import { cleanup, render } from 'ink-testing-library';
import { afterEach, expect, test, vi } from 'vitest';
import { NumberStepper } from '../src/index.js';

afterEach(cleanup);

test('Adjust a bounded integer with arrow keys', async () => {
  const onChange = vi.fn();
  const view = render(<NumberStepper label="Retries" min={0} max={4} value={3} onChange={onChange} />);
  expect(view.lastFrame()).toContain('Retries');
  await new Promise(resolve => setTimeout(resolve, 50));
  view.stdin.write('\x1b[A');
  await vi.waitFor(() => expect(onChange).toHaveBeenCalledWith(4));
});

test.each([{ disabled: true }, { focus: false }])('ignores input with %o', async props => {
  const onChange = vi.fn();
  const view = render(<NumberStepper label="Retries" min={0} max={4} value={3} onChange={onChange} {...props} />);
  await new Promise(resolve => setTimeout(resolve, 50));
  view.stdin.write('\x1b[A');
  await new Promise(resolve => setTimeout(resolve, 50));
  expect(onChange).not.toHaveBeenCalled();
});
