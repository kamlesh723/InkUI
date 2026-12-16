import React from 'react';
import { render, cleanup } from 'ink-testing-library';
import { afterEach, test, expect, vi } from 'vitest';
import { MessageComposer } from '../src/index.js';

afterEach(cleanup);
test('edits controlled multiline drafts and submits the exact value', async () => {
  const onChange = vi.fn();
  const onSubmit = vi.fn();
  const props = { onChange, onSubmit };
  const view = render(<MessageComposer value="hello" {...props} />);
  await new Promise(resolve => setTimeout(resolve, 50));
  view.stdin.write('\r');
  await vi.waitFor(() => expect(onChange).toHaveBeenCalledWith('hello\n'));
  view.rerender(<MessageComposer value={'hello\n🌱'} {...props} />);
  onChange.mockClear();
  view.stdin.write('\x7f');
  await vi.waitFor(() => expect(onChange).toHaveBeenCalledWith('hello\n'));
  view.stdin.write('\x13');
  await vi.waitFor(() => expect(onSubmit).toHaveBeenCalledWith('hello\n🌱'));
});
test('does not send a blank draft or capture inactive input', async () => {
  const props = { onChange: vi.fn(), onSubmit: vi.fn() };
  const view = render(<MessageComposer value=" " {...props} />);
  await new Promise(resolve => setTimeout(resolve, 50));
  view.stdin.write('\x13');
  view.rerender(<MessageComposer value="" {...props} focus={false} />);
  view.stdin.write('x');
  await new Promise(resolve => setTimeout(resolve, 50));
  expect(props.onSubmit).not.toHaveBeenCalled();
  expect(props.onChange).not.toHaveBeenCalled();
});
