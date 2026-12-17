import React from 'react';
import { cleanup, render } from 'ink-testing-library';
import { afterEach, expect, test, vi } from 'vitest';
import { Toggle } from '../src/index.js';

afterEach(cleanup);

test('Switch a setting on or off', async () => {
  const onChange = vi.fn();
  const view = render(<Toggle label="Telemetry" value={false} onChange={onChange} />);
  expect(view.lastFrame()).toContain('Off');
  await new Promise(resolve => setTimeout(resolve, 50));
  view.stdin.write(' ');
  await vi.waitFor(() => expect(onChange).toHaveBeenCalledWith(true));
});

test.each([{ disabled: true }, { focus: false }])('ignores input with %o', async props => {
  const onChange = vi.fn();
  const view = render(<Toggle label="Telemetry" value={false} onChange={onChange} {...props} />);
  await new Promise(resolve => setTimeout(resolve, 50));
  view.stdin.write(' ');
  await new Promise(resolve => setTimeout(resolve, 50));
  expect(onChange).not.toHaveBeenCalled();
});
