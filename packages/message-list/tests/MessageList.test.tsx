import React from 'react';
import { render, cleanup } from 'ink-testing-library';
import { afterEach, test, expect, vi } from 'vitest';
import { MessageList } from '../src/index.js';

afterEach(cleanup);
test('anchors history across appends and follows again on Down', async () => {
  const messages = ['one', 'two', 'three'].map(body => ({ id: body, author: 'User', body }));
  const view = render(<MessageList messages={messages} maxVisible={2} />);
  expect(view.lastFrame()).toContain('three');
  await new Promise(resolve => setTimeout(resolve, 50));
  view.stdin.write('\x1b[A');
  await vi.waitFor(() => expect(view.lastFrame()).toContain('one'));
  view.rerender(<MessageList messages={[...messages, { id: '4', author: 'Bot', body: 'four' }]} maxVisible={2} />);
  expect(view.lastFrame()).toContain('one');
  expect(view.lastFrame()).not.toContain('four');
  view.stdin.write('\x1b[B');
  await vi.waitFor(() => expect(view.lastFrame()).toContain('three'));
  view.stdin.write('\x1b[B');
  await vi.waitFor(() => expect(view.lastFrame()).toContain('four'));
  expect(view.lastFrame()).not.toContain('Reading history');
});
test('renders empty state', () => {
  expect(render(<MessageList messages={[]} />).lastFrame()).toContain('No messages yet');
});
