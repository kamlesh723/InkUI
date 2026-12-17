import React from 'react';
import { cleanup, render } from 'ink-testing-library';
import { afterEach, expect, test, vi } from 'vitest';
import { TagInput } from '../src/index.js';

afterEach(cleanup);

test('Collect editable tags without a predefined list', async () => {
  const onChange = vi.fn();
  const view = render(<TagInput label="Tags" value={['build']} onChange={onChange} />);
  expect(view.lastFrame()).toContain('[build]');
  await new Promise(resolve => setTimeout(resolve, 50));
  view.stdin.write('\x7f');
  await vi.waitFor(() => expect(onChange).toHaveBeenCalledWith([]));
});

test.each([{ disabled: true }, { focus: false }])('ignores input with %o', async props => {
  const onChange = vi.fn();
  const view = render(<TagInput label="Tags" value={['build']} onChange={onChange} {...props} />);
  await new Promise(resolve => setTimeout(resolve, 50));
  view.stdin.write('\x7f');
  await new Promise(resolve => setTimeout(resolve, 50));
  expect(onChange).not.toHaveBeenCalled();
});

test('commits a new tag with Enter', async () => {
  const onChange = vi.fn();
  const view = render(<TagInput label="Tags" value={['build']} onChange={onChange} />);
  await new Promise(resolve => setTimeout(resolve, 50));
  view.stdin.write('docs');
  await vi.waitFor(() => expect(view.lastFrame()).toContain('docs'));
  view.stdin.write('\r');
  await vi.waitFor(() => expect(onChange).toHaveBeenCalledWith(['build', 'docs']));
});
