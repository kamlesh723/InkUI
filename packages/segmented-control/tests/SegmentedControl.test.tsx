import React from 'react';
import { cleanup, render } from 'ink-testing-library';
import { afterEach, expect, test, vi } from 'vitest';
import { SegmentedControl } from '../src/index.js';

afterEach(cleanup);

test('Choose one option in a horizontal row', async () => {
  const onChange = vi.fn();
  const view = render(<SegmentedControl options={['Dev', 'Stage', 'Prod']} value={'Dev'} onChange={onChange} />);
  expect(view.lastFrame()).toContain('[Dev]');
  await new Promise(resolve => setTimeout(resolve, 50));
  view.stdin.write('\x1b[C');
  await vi.waitFor(() => expect(onChange).toHaveBeenCalledWith('Stage'));
});

test.each([{ disabled: true }, { focus: false }])('ignores input with %o', async props => {
  const onChange = vi.fn();
  const view = render(<SegmentedControl options={['Dev', 'Stage', 'Prod']} value={'Dev'} onChange={onChange} {...props} />);
  await new Promise(resolve => setTimeout(resolve, 50));
  view.stdin.write('\x1b[C');
  await new Promise(resolve => setTimeout(resolve, 50));
  expect(onChange).not.toHaveBeenCalled();
});
