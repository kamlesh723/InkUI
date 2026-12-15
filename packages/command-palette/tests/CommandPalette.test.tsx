import React from 'react';
import { cleanup, render } from 'ink-testing-library';
import { afterEach, expect, test, vi } from 'vitest';
import { CommandPalette } from '../src/index.js';

afterEach(cleanup);
const commands = [
  { id: 'logs', label: 'Open logs', keywords: ['output'], shortcut: 'L' },
  { id: 'retry', label: 'Retry', disabled: true },
  { id: 'quit', label: 'Quit' },
];

function setup(focus = true) {
  const onSelect = vi.fn();
  const onCancel = vi.fn();
  const view = render(<CommandPalette commands={commands} {...{ focus, onSelect, onCancel }} maxVisible={2} />);
  const press = async (input: string) => {
    await new Promise(resolve => setTimeout(resolve, 30));
    view.stdin.write(input);
    await new Promise(resolve => setTimeout(resolve, 30));
  };
  return { ...view, press, onSelect, onCancel };
}

test('scrolls past disabled commands and invokes the visible selection', async () => {
  const view = setup();
  expect(view.lastFrame()).toContain('(disabled)');
  expect(view.lastFrame()).toContain('L');
  await view.press('\x1b[B');
  expect(view.lastFrame()).toContain('Quit');
  await view.press('\r');
  expect(view.onSelect).toHaveBeenCalledWith(commands[2]);
  await view.press('\x1b[A');
  await view.press('\r');
  expect(view.onSelect).toHaveBeenLastCalledWith(commands[0]);
});

test('filters by keyword, handles empty results and edits the query', async () => {
  const view = setup();
  await view.press('otp');
  expect(view.lastFrame()).toContain('Open logs');
  expect(view.lastFrame()).not.toContain('Retry');
  await view.press('z');
  expect(view.lastFrame()).toContain('No matching commands');
  await view.press('\r');
  expect(view.onSelect).not.toHaveBeenCalled();
  await view.press('\x7f');
  await view.press('\r');
  expect(view.onSelect).toHaveBeenCalledWith(commands[0]);
  await view.press('\x1b');
  expect(view.onCancel).toHaveBeenCalledOnce();
});

test('inactive palette ignores input', async () => {
  const view = setup(false);
  await view.press('\r');
  await view.press('\x1b');
  expect(view.onSelect).not.toHaveBeenCalled();
  expect(view.onCancel).not.toHaveBeenCalled();
});
